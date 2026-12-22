import { z } from "zod";
import { validateAllAnswers } from "./chatbot-flow";

export const bookingSchema = z.object({
  branch: z.enum(["consulting", "hiring"]),
  answers: z.record(z.string(), z.string().max(500)),
  slotStart: z.string().datetime(),
  // Honeypot: debe venir vacío.
  website: z.string().max(0).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export function parseBooking(
  body: unknown,
): { ok: true; data: BookingInput } | { ok: false; error: string } {
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: "Datos inválidos." };
  const err = validateAllAnswers(parsed.data.branch, parsed.data.answers);
  if (err) return { ok: false, error: err };
  return { ok: true, data: parsed.data };
}

