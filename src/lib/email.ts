export interface BookingEmailPayload {
  visitorName: string;
  visitorEmail: string;
  summary: string;
  description: string;
  start: string;
  timeZone: string;
}

export function isEmailConfigured(
  env: Record<string, string | undefined> = process.env,
): boolean {
  return Boolean(env.RESEND_API_KEY);
}

function formatDateTime(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("es-CL", {
    timeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(iso));
}

async function postResend(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to?: string;
    subject: string;
    text: string;
  },
): Promise<boolean> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error("Resend API error:", res.status, body);
    return false;
  }
  return true;
}

/**
 * Envía confirmación al visitante y aviso opcional al dueño vía Resend.
 * Nunca lanza excepción para no invalidar una reserva ya creada en Calendar.
 */
export async function sendBookingEmails(
  data: BookingEmailPayload,
  env: Record<string, string | undefined> = process.env,
): Promise<{ sent: boolean }> {
  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) return { sent: false };

  const from = env.RESEND_FROM_EMAIL || "Leonel Solar <agenda@lsdev.cl>";
  const when = formatDateTime(data.start, data.timeZone);
  const meetLine = env.MEETING_URL
    ? `Enlace de la reunión: ${env.MEETING_URL}`
    : "Recibirás el enlace de videollamada previo a la reunión.";

  const visitorText = [
    `Hola ${data.visitorName},`,
    "",
    `Tu reunión de 30 minutos con Leonel Solar Ortiz quedó confirmada para el ${when} (${data.timeZone}).`,
    meetLine,
    "",
    "Resumen enviado:",
    data.description,
    "",
    "—",
    "Leonel Solar Ortiz · Desarrollador Full Stack DevOps (https://lsdev.cl)",
  ].join("\n");

  try {
    const okVisitor = await postResend(apiKey, {
      from,
      to: [data.visitorEmail],
      reply_to: env.NOTIFY_TO_EMAIL || undefined,
      subject: `Reunión confirmada: ${when}`,
      text: visitorText,
    });

    if (env.NOTIFY_TO_EMAIL) {
      await postResend(apiKey, {
        from,
        to: [env.NOTIFY_TO_EMAIL],
        reply_to: data.visitorEmail,
        subject: `Nueva agenda: ${data.summary} (${when})`,
        text: `Nueva reunión agendada para el ${when}.\n\n${data.description}`,
      });
    }

    return { sent: okVisitor };
  } catch (e) {
    console.error("sendBookingEmails failed:", e);
    return { sent: false };
  }
}
