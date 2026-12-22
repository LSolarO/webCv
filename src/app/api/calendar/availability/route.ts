import { NextResponse } from "next/server";
import { getBusy } from "@/lib/google-calendar";
import { isCalendarConfigured } from "@/lib/google-calendar";
import { generateSlots, getConfig } from "@/lib/slots";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(`avail:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: "Demasiadas solicitudes." }, { status: 429 });
  }
  try {
    const cfg = getConfig();
    const now = new Date();
    const max = new Date(now.getTime() + (cfg.daysAhead + 1) * 86_400_000);
    const busy = await getBusy(now.toISOString(), max.toISOString());
    const slots = generateSlots(now, busy, cfg);
    return NextResponse.json({
      mode: isCalendarConfigured() ? "live" : "demo",
      timeZone: cfg.timeZone,
      slotMinutes: cfg.slotMinutes,
      slots,
    });
  } catch (e) {
    console.error("availability error", e);
    return NextResponse.json(
      { error: "No se pudo consultar la disponibilidad." },
      { status: 502 },
    );
  }
}
