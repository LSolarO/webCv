export type Branch = "consulting" | "hiring";

export type StepKind = "choice" | "text" | "name" | "email";

export interface Step {
  id: string;
  prompt: string;
  kind: StepKind;
  options?: string[];
  optional?: boolean;
  label: string;
}

export const BRANCH_OPTIONS: { value: Branch; label: string }[] = [
  { value: "consulting", label: "Busco Consultoría TI / un proyecto" },
  { value: "hiring", label: "Soy de Selección / quiero contratar a Leonel" },
];

export const STEPS: Record<Branch, Step[]> = {
  consulting: [
    {
      id: "need",
      label: "Necesidad",
      prompt: "¿Qué tipo de apoyo necesitas?",
      kind: "choice",
      options: [
        "Auditoría técnica",
        "Montaje de CI/CD y DevOps",
        "Migración de sistema legacy",
        "Nuevo proyecto web o interno",
      ],
    },
    {
      id: "context",
      label: "Contexto",
      prompt: "¿Cuál es el contexto actual?",
      kind: "choice",
      options: [
        "Sistema en producción con problemas",
        "Proyecto desde cero",
        "Equipo sin flujo de despliegue ordenado",
        "Aún no lo tengo claro",
      ],
    },
    {
      id: "urgency",
      label: "Urgencia",
      prompt: "¿Qué urgencia tiene?",
      kind: "choice",
      options: ["Inmediata (< 2 semanas)", "Este mes", "Exploratoria (1–3 meses)"],
    },
    {
      id: "pain",
      label: "Objetivo",
      prompt: "Cuéntame en una frase el objetivo o el dolor principal (opcional).",
      kind: "text",
      optional: true,
    },
    { id: "name", label: "Nombre", prompt: "¿Cómo te llamas?", kind: "name" },
    {
      id: "company",
      label: "Empresa",
      prompt: "¿De qué empresa o proyecto eres?",
      kind: "text",
    },
    {
      id: "email",
      label: "Correo",
      prompt: "¿A qué correo te envío la confirmación?",
      kind: "email",
    },
  ],
  hiring: [
    {
      id: "company",
      label: "Empresa",
      prompt: "¿De qué empresa o consultora de selección eres?",
      kind: "text",
    },
    {
      id: "role",
      label: "Rol",
      prompt: "¿Qué tipo de rol buscan?",
      kind: "choice",
      options: [
        "Full Stack Senior",
        "Tech Lead / Jefatura",
        "Arquitectura y DevOps",
        "Otro",
      ],
    },
    {
      id: "modality",
      label: "Modalidad",
      prompt: "¿Qué modalidad de trabajo ofrecen?",
      kind: "choice",
      options: ["Remoto", "Híbrido", "Presencial"],
    },
    {
      id: "stack",
      label: "Stack",
      prompt: "¿Cuál es el stack principal del equipo?",
      kind: "choice",
      options: [
        "React / Next.js",
        "Vue 3",
        "Node.js / TypeScript",
        ".NET / C#",
        "Otro",
      ],
    },
    { id: "name", label: "Nombre", prompt: "¿Cómo te llamas?", kind: "name" },
    {
      id: "email",
      label: "Correo",
      prompt: "¿A qué correo te envío la confirmación?",
      kind: "email",
    },
  ],
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Devuelve un mensaje de error o null si la respuesta es válida. */
export function validateAnswer(step: Step, raw: string | undefined): string | null {
  const value = (raw ?? "").trim();
  if (!value) return step.optional ? null : "Esta respuesta es obligatoria.";
  if (value.length > 500) return "Máximo 500 caracteres.";
  if (step.kind === "choice" && !step.options?.includes(value)) {
    return "Selecciona una de las opciones.";
  }
  if (step.kind === "email" && !EMAIL_RE.test(value)) {
    return "Ingresa un correo válido.";
  }
  if (step.kind === "name" && value.length < 2) {
    return "Ingresa tu nombre.";
  }
  return null;
}

export function validateAllAnswers(
  branch: Branch,
  answers: Record<string, string>,
): string | null {
  for (const step of STEPS[branch]) {
    const err = validateAnswer(step, answers[step.id]);
    if (err) return `${step.label}: ${err}`;
  }
  return null;
}

export function summarize(branch: Branch, answers: Record<string, string>): string {
  const title =
    branch === "consulting" ? "CONSULTORÍA TI" : "CONTRATACIÓN / SELECCIÓN";
  const lines = STEPS[branch]
    .filter((s) => (answers[s.id] ?? "").trim() !== "")
    .map((s) => `- ${s.label}: ${answers[s.id].trim()}`);
  return [`Solicitud: ${title}`, ...lines, "", "Agendado vía webCv (asistente)."].join(
    "\n",
  );
}
