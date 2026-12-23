import { NextResponse } from "next/server";
import { summarize } from "@/lib/chatbot-flow";
import { sendBookingEmails } from "@/lib/email";
import {
  createEvent,
  getBusy,
  isCalendarConfigured,
} from "@/lib/google-calendar";
import { rateLimit } from "@/lib/rate-limit";
import { generateSlots, getConfig, isSlotAvailable } from "@/lib/slots";
import { parseBooking } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(`book:${ip}`, 5, 60 * 60_000)) {
    return NextResponse.json({ error: "Demasiadas solicitudes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const parsed = parseBooking(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }
  const { branch, answers, slotStart } = parsed.data;

  try {
    const cfg = getConfig();
    const now = new Date();
    const max = new Date(now.getTime() + (cfg.daysAhead + 1) * 86_400_000);
    const busy = await getBusy(now.toISOString(), max.toISOString());
    const slot = isSlotAvailable(generateSlots(now, busy, cfg), slotStart);
    if (!slot) {
      return NextResponse.json(
        { error: "Ese horario ya no está disponible. Elige otro." },
        { status: 409 },
      );
    }

    const who = answers.name.trim();
    const org = (answers.company ?? "").trim();
    const kind = branch === "consulting" ? "Consultoría TI" : "Entrevista";
    const summary = `${kind}: ${who}${org ? ` (${org})` : ""}`;
    const description = `${summarize(branch, answers)}\n\nContacto: ${answers.email.trim()}`;

    const event = await createEvent({
      summary,
      description,
      start: slot.start,
      end: slot.end,
      timeZone: cfg.timeZone,
    });

    const emailResult = await sendBookingEmails({
      visitorName: who,
      visitorEmail: answers.email.trim(),
      summary,
      description,
      start: slot.start,
      timeZone: cfg.timeZone,
    });

    return NextResponse.json({
      ok: true,
      mode: isCalendarConfigured() ? "live" : "demo",
      eventId: event.id,
      emailSent: emailResult.sent,
      start: slot.start,
      end: slot.end,
    });
  } catch (e) {
    console.error("booking error", e);
    return NextResponse.json(
      { error: "No se pudo agendar. Intenta nuevamente." },
      { status: 502 },
    );
  }
}
