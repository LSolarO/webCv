import { describe, expect, it } from "vitest";
import {
  BRANCH_OPTIONS,
  STEPS,
  summarize,
  validateAllAnswers,
  validateAnswer,
} from "@/lib/chatbot-flow";

describe("chatbot-flow", () => {
  it("tiene dos ramas iniciales", () => {
    expect(BRANCH_OPTIONS.map((b) => b.value)).toEqual(["consulting", "hiring"]);
  });

  it("valida opciones de elección", () => {
    const step = STEPS.consulting[0];
    expect(validateAnswer(step, "inventada")).not.toBeNull();
    expect(validateAnswer(step, step.options![0])).toBeNull();
  });

  it("permite omitir pasos opcionales pero no obligatorios", () => {
    const pain = STEPS.consulting.find((s) => s.id === "pain")!;
    const name = STEPS.consulting.find((s) => s.id === "name")!;
    expect(validateAnswer(pain, "")).toBeNull();
    expect(validateAnswer(name, "")).not.toBeNull();
  });

  it("valida correos", () => {
    const email = STEPS.hiring.find((s) => s.id === "email")!;
    expect(validateAnswer(email, "no-es-correo")).not.toBeNull();
    expect(validateAnswer(email, "a@b.cl")).toBeNull();
  });

  it("valida el set completo y resume", () => {
    const answers = {
      company: "ACME",
      role: "Full Stack Senior",
      modality: "Remoto",
      stack: "Vue 3",
      name: "Ana",
      email: "ana@acme.cl",
    };
    expect(validateAllAnswers("hiring", answers)).toBeNull();
    expect(validateAllAnswers("hiring", { ...answers, email: "x" })).toMatch(/Correo/);
    expect(summarize("hiring", answers)).toContain("CONTRATACIÓN");
  });
});
