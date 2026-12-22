import { describe, expect, it } from "vitest";
import {
  generateSlots,
  getConfig,
  isSlotAvailable,
  zonedToUtc,
} from "@/lib/slots";
import { rateLimit, resetRateLimit } from "@/lib/rate-limit";
import { parseBooking } from "@/lib/validation";

const cfg = getConfig({} as NodeJS.ProcessEnv);

describe("slots", () => {
  it("convierte hora de Santiago a UTC (verano UTC-3)", () => {
    expect(zonedToUtc(2026, 1, 15, 10, 0, "America/Santiago").toISOString()).toBe(
      "2026-01-15T13:00:00.000Z",
    );
  });

  it("convierte hora de Santiago a UTC (invierno UTC-4)", () => {
    expect(zonedToUtc(2026, 7, 15, 10, 0, "America/Santiago").toISOString()).toBe(
      "2026-07-15T14:00:00.000Z",
    );
  });

  it("no genera slots en fin de semana ni fuera de horario", () => {
    const now = new Date("2026-01-12T12:00:00Z"); // lunes
    const slots = generateSlots(now, [], cfg);
    expect(slots.length).toBeGreaterThan(0);
    for (const s of slots) {
      const local = new Date(s.start).toLocaleString("en-US", {
        timeZone: cfg.timeZone,
        weekday: "short",
        hour: "numeric",
        hourCycle: "h23",
      });
      expect(local).not.toMatch(/^(Sat|Sun)/);
      const hour = Number(local.split(",")[1]);
      expect(hour).toBeGreaterThanOrEqual(cfg.workStart);
      expect(hour).toBeLessThan(cfg.workEnd);
    }
  });

  it("respeta el aviso mínimo y los horarios ocupados", () => {
    const now = new Date("2026-01-12T12:00:00Z");
    const free = generateSlots(now, [], cfg);
    const min = now.getTime() + cfg.minNoticeHours * 3_600_000;
    expect(free.every((s) => new Date(s.start).getTime() >= min)).toBe(true);

    const target = free[0];
    const busy = [{ start: target.start, end: target.end }];
    const after = generateSlots(now, busy, cfg);
    expect(isSlotAvailable(after, target.start)).toBeUndefined();
    expect(isSlotAvailable(free, target.start)).toBeDefined();
  });
});

describe("rate-limit", () => {
  it("bloquea al superar el límite y se reinicia por ventana", () => {
    resetRateLimit();
    expect(rateLimit("k", 2, 1000, 0)).toBe(true);
    expect(rateLimit("k", 2, 1000, 1)).toBe(true);
    expect(rateLimit("k", 2, 1000, 2)).toBe(false);
    expect(rateLimit("k", 2, 1000, 1001)).toBe(true);
  });
});

describe("validation", () => {
  const base = {
    branch: "hiring",
    answers: {
      company: "ACME",
      role: "Otro",
      modality: "Remoto",
      stack: "Otro",
      name: "Ana",
      email: "ana@acme.cl",
    },
    slotStart: "2026-01-20T13:00:00.000Z",
  };

  it("acepta una reserva válida", () => {
    expect(parseBooking(base).ok).toBe(true);
  });

  it("rechaza honeypot lleno y respuestas incompletas", () => {
    expect(parseBooking({ ...base, website: "spam" }).ok).toBe(false);
    expect(
      parseBooking({ ...base, answers: { ...base.answers, email: "x" } }).ok,
    ).toBe(false);
  });
});
