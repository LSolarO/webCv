import { afterEach, describe, expect, it, vi } from "vitest";
import { isEmailConfigured, sendBookingEmails } from "@/lib/email";

describe("email (Resend)", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const sample = {
    visitorName: "Ana",
    visitorEmail: "ana@acme.cl",
    summary: "Entrevista: Ana (ACME)",
    description: "Solicitud: CONTRATACIÓN",
    start: "2026-01-20T13:00:00.000Z",
    timeZone: "America/Santiago",
  };

  it("detecta configuración de Resend", () => {
    expect(isEmailConfigured({})).toBe(false);
    expect(isEmailConfigured({ RESEND_API_KEY: "re_123" })).toBe(true);
  });

  it("omite el envío si falta RESEND_API_KEY", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const res = await sendBookingEmails(sample, {});
    expect(res.sent).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("envía confirmación al visitante y aviso al dueño", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const res = await sendBookingEmails(sample, {
      RESEND_API_KEY: "re_test",
      RESEND_FROM_EMAIL: "Leonel <agenda@lsdev.cl>",
      NOTIFY_TO_EMAIL: "leonel@lsdev.cl",
      MEETING_URL: "https://meet.google.com/abc-defg-hij",
    });

    expect(res.sent).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const firstBody = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(firstBody.to).toEqual(["ana@acme.cl"]);
    expect(firstBody.text).toContain("https://meet.google.com/abc-defg-hij");
  });

  it("no lanza excepción si Resend responde con error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 403, text: async () => "forbidden" }),
    );
    const res = await sendBookingEmails(sample, {
      RESEND_API_KEY: "re_test",
    });
    expect(res.sent).toBe(false);
  });
});
