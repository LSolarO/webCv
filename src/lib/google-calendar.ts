import { JWT } from "google-auth-library";
import type { Busy } from "./slots";

const BASE = "https://www.googleapis.com/calendar/v3";
const SCOPES = ["https://www.googleapis.com/auth/calendar"];

export function isCalendarConfigured(env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(
    env.GOOGLE_CLIENT_EMAIL && env.GOOGLE_PRIVATE_KEY && env.GOOGLE_CALENDAR_ID,
  );
}

function client(): JWT {
  return new JWT({
    email: process.env.GOOGLE_CLIENT_EMAIL,
    key: (process.env.GOOGLE_PRIVATE_KEY ?? "").replace(/\\n/g, "\n"),
    scopes: SCOPES,
  });
}

export async function getBusy(timeMin: string, timeMax: string): Promise<Busy[]> {
  if (!isCalendarConfigured()) return [];
  const calendarId = process.env.GOOGLE_CALENDAR_ID as string;
  const res = await client().request<{
    calendars: Record<string, { busy: Busy[] }>;
  }>({
    url: `${BASE}/freeBusy`,
    method: "POST",
    data: { timeMin, timeMax, items: [{ id: calendarId }] },
  });
  return res.data.calendars?.[calendarId]?.busy ?? [];
}

export interface NewEvent {
  summary: string;
  description: string;
  start: string;
  end: string;
  timeZone: string;
}

export async function createEvent(
  ev: NewEvent,
): Promise<{ id: string; htmlLink?: string }> {
  if (!isCalendarConfigured()) {
    // Modo demo: no se crea nada real.
    return { id: `demo-${Date.now()}` };
  }
  const calendarId = encodeURIComponent(process.env.GOOGLE_CALENDAR_ID as string);
  const res = await client().request<{ id: string; htmlLink?: string }>({
    url: `${BASE}/calendars/${calendarId}/events`,
    method: "POST",
    data: {
      summary: ev.summary,
      description: ev.description,
      start: { dateTime: ev.start, timeZone: ev.timeZone },
      end: { dateTime: ev.end, timeZone: ev.timeZone },
    },
  });
  return res.data;
}
