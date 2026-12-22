export interface BookingConfig {
  timeZone: string;
  workStart: number;
  workEnd: number;
  slotMinutes: number;
  daysAhead: number;
  minNoticeHours: number;
}

export interface Slot {
  start: string; // ISO UTC
  end: string; // ISO UTC
}

export interface Busy {
  start: string;
  end: string;
}

export function getConfig(env: NodeJS.ProcessEnv = process.env): BookingConfig {
  const num = (v: string | undefined, d: number) => {
    const n = Number(v);
    return Number.isFinite(n) && v !== undefined && v !== "" ? n : d;
  };
  return {
    timeZone: env.BOOKING_TIMEZONE || "America/Santiago",
    workStart: num(env.BOOKING_WORK_START, 10),
    workEnd: num(env.BOOKING_WORK_END, 18),
    slotMinutes: num(env.BOOKING_SLOT_MINUTES, 30),
    daysAhead: num(env.BOOKING_DAYS_AHEAD, 10),
    minNoticeHours: num(env.BOOKING_MIN_NOTICE_HOURS, 24),
  };
}

/** Offset (ms) de la zona horaria respecto a UTC en el instante dado. */
function tzOffsetMs(utcMs: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(utcMs));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour"),
    get("minute"),
    get("second"),
  );
  return asUtc - utcMs;
}

/** Convierte una hora local (en timeZone) a instante UTC. */
export function zonedToUtc(
  y: number,
  m: number,
  d: number,
  h: number,
  min: number,
  timeZone: string,
): Date {
  const guess = Date.UTC(y, m - 1, d, h, min);
  const first = guess - tzOffsetMs(guess, timeZone);
  const second = guess - tzOffsetMs(first, timeZone);
  return new Date(second);
}

function localParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return {
    y: Number(get("year")),
    m: Number(get("month")),
    d: Number(get("day")),
    weekday: get("weekday"),
  };
}

/** Genera slots en horario laboral (L–V) y descarta los ocupados. */
export function generateSlots(
  now: Date,
  busy: Busy[],
  cfg: BookingConfig,
): Slot[] {
  const slots: Slot[] = [];
  const earliest = now.getTime() + cfg.minNoticeHours * 3_600_000;
  const busyRanges = busy.map((b) => [
    new Date(b.start).getTime(),
    new Date(b.end).getTime(),
  ]);
  const slotMs = cfg.slotMinutes * 60_000;

  for (let i = 0; i <= cfg.daysAhead; i++) {
    const probe = new Date(now.getTime() + i * 86_400_000);
    const { y, m, d, weekday } = localParts(probe, cfg.timeZone);
    if (weekday === "Sat" || weekday === "Sun") continue;

    const dayStart = zonedToUtc(y, m, d, cfg.workStart, 0, cfg.timeZone).getTime();
    const dayEnd = zonedToUtc(y, m, d, cfg.workEnd, 0, cfg.timeZone).getTime();

    for (let t = dayStart; t + slotMs <= dayEnd; t += slotMs) {
      if (t < earliest) continue;
      const overlaps = busyRanges.some(([bs, be]) => t < be && t + slotMs > bs);
      if (overlaps) continue;
      slots.push({
        start: new Date(t).toISOString(),
        end: new Date(t + slotMs).toISOString(),
      });
    }
  }
  return slots;
}

export function isSlotAvailable(slots: Slot[], startIso: string): Slot | undefined {
  const t = new Date(startIso).getTime();
  if (Number.isNaN(t)) return undefined;
  return slots.find((s) => new Date(s.start).getTime() === t);
}
