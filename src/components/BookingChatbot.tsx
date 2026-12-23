"use client";

import { track } from "@vercel/analytics";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, CalendarCheck, Loader2, Send, User } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BRANCH_OPTIONS,
  STEPS,
  validateAnswer,
  type Branch,
} from "@/lib/chatbot-flow";
import Reveal from "./Reveal";

interface Msg {
  from: "bot" | "user";
  text: string;
}
interface SlotDto {
  start: string;
  end: string;
}
type Phase = "branch" | "questions" | "slots" | "booking" | "done";

const TZ = "America/Santiago";
const dayFmt = new Intl.DateTimeFormat("es-CL", {
  timeZone: TZ,
  weekday: "long",
  day: "numeric",
  month: "long",
});
const timeFmt = new Intl.DateTimeFormat("es-CL", {
  timeZone: TZ,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export default function BookingChatbot() {
  const [phase, setPhase] = useState<Phase>("branch");
  const [branch, setBranch] = useState<Branch | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "bot",
      text: "Hola, soy el asistente de Leonel. ¿Cuál es el motivo de tu contacto?",
    },
  ]);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [slots, setSlots] = useState<SlotDto[]>([]);
  const [mode, setMode] = useState<"live" | "demo">("demo");
  const [day, setDay] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [booked, setBooked] = useState<SlotDto | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  const steps = branch ? STEPS[branch] : [];
  const step = phase === "questions" ? steps[stepIdx] : undefined;

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, phase, day]);

  const days = useMemo(() => {
    const map = new Map<string, SlotDto[]>();
    for (const s of slots) {
      const k = dayFmt.format(new Date(s.start));
      map.set(k, [...(map.get(k) ?? []), s]);
    }
    return map;
  }, [slots]);

  const push = (...m: Msg[]) => setMessages((prev) => [...prev, ...m]);

  function chooseBranch(b: Branch, label: string) {
    track("chatbot_branch", { branch: b });
    setBranch(b);
    setPhase("questions");
    setStepIdx(0);
    push({ from: "user", text: label }, { from: "bot", text: STEPS[b][0].prompt });
  }

  async function loadSlots() {
    setPhase("slots");
    push({
      from: "bot",
      text: "Gracias. Busco horarios disponibles en el calendario de Leonel…",
    });
    try {
      const res = await fetch("/api/calendar/availability");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSlots(data.slots);
      setMode(data.mode);
      const first = data.slots[0]
        ? dayFmt.format(new Date(data.slots[0].start))
        : null;
      setDay(first);
      push({
        from: "bot",
        text: data.slots.length
          ? "Elige un día y un horario (hora de Santiago, 30 min):"
          : "No hay horarios disponibles por ahora. Intenta más tarde.",
      });
    } catch (e) {
      push({
        from: "bot",
        text: e instanceof Error && e.message ? e.message : "Error al consultar horarios.",
      });
    }
  }

  function submitAnswer(value: string) {
    if (!step) return;
    const err = validateAnswer(step, value);
    if (err) return setError(err);
    setError(null);
    const clean = value.trim();
    const next = { ...answers, [step.id]: clean };
    setAnswers(next);
    setInput("");
    push({ from: "user", text: clean || "(omitido)" });
    if (stepIdx + 1 < steps.length) {
      setStepIdx(stepIdx + 1);
      push({ from: "bot", text: steps[stepIdx + 1].prompt });
    } else {
      void loadSlots();
    }
  }

  async function book(slot: SlotDto) {
    if (!branch) return;
    setPhase("booking");
    push({
      from: "user",
      text: `${dayFmt.format(new Date(slot.start))}, ${timeFmt.format(new Date(slot.start))}`,
    });
    try {
      const res = await fetch("/api/calendar/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ branch, answers, slotStart: slot.start, website: honeypot }),
      });
      const data = await res.json();
      if (!res.ok) {
        push({ from: "bot", text: data.error ?? "No se pudo agendar." });
        if (res.status === 409) void loadSlots();
        else setPhase("slots");
        return;
      }
      setBooked(slot);
      setPhase("done");
      track("meeting_booked", { branch });
      push({
        from: "bot",
        text: "¡Listo! Tu reunión quedó agendada. Leonel compartirá los datos de contacto durante la reunión.",
      });
    } catch {
      push({ from: "bot", text: "Error de red. Intenta nuevamente." });
      setPhase("slots");
    }
  }

  return (
    <section id="agenda" className="bg-paper">
      <div className="mx-auto max-w-3xl px-5 py-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-wider text-brand">Agenda</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">Agenda una reunión de 30 minutos</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Responde unas preguntas breves para que Leonel llegue con contexto.
          </p>
        </Reveal>

        <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-bold">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Asistente de agenda
            </div>
            <span className="font-mono text-xs text-stone">
              Google Calendar{mode === "demo" && phase !== "branch" ? " · demo" : ""}
            </span>
          </div>

          <div ref={scroller} className="max-h-[420px] min-h-[260px] space-y-3 overflow-y-auto p-4">
            <AnimatePresence initial={false}>
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-2 ${m.from === "user" ? "flex-row-reverse" : ""}`}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper">
                    {m.from === "bot" ? <Bot className="h-3.5 w-3.5 text-brand" /> : <User className="h-3.5 w-3.5" />}
                  </span>
                  <div
                    className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${
                      m.from === "bot" ? "bg-paper text-ink" : "bg-brand text-white"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {phase === "booking" && (
              <div className="flex items-center gap-2 text-xs text-stone">
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Agendando…
              </div>
            )}
          </div>

          <div className="border-t border-zinc-200 p-4">
            {/* Honeypot invisible para bots */}
            <input
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
              name="website"
            />

            {phase === "branch" && (
              <div className="grid gap-2 sm:grid-cols-2">
                {BRANCH_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    onClick={() => chooseBranch(o.value, o.label)}
                    className="rounded-lg border border-zinc-200 px-3 py-2.5 text-left text-sm font-medium transition hover:border-brand hover:bg-sky-50"
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            )}

            {step?.kind === "choice" && (
              <div className="grid gap-2 sm:grid-cols-2">
                {step.options!.map((o) => (
                  <button
                    key={o}
                    onClick={() => submitAnswer(o)}
                    className="rounded-lg border border-zinc-200 px-3 py-2.5 text-left text-sm font-medium transition hover:border-brand hover:bg-sky-50"
                  >
                    {o}
                  </button>
                ))}
              </div>
            )}

            {step && step.kind !== "choice" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitAnswer(input);
                }}
                className="flex gap-2"
              >
                <input
                  autoFocus
                  type={step.kind === "email" ? "email" : "text"}
                  value={input}
                  maxLength={500}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={step.optional ? "Opcional — Enter para omitir" : "Escribe tu respuesta"}
                  className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-brand"
                />
                <button
                  type="submit"
                  aria-label="Enviar"
                  className="rounded-lg bg-brand px-3 text-white transition hover:bg-brand-dark"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}

            {phase === "slots" && slots.length > 0 && (
              <div className="space-y-3">
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {[...days.keys()].map((d) => (
                    <button
                      key={d}
                      onClick={() => setDay(d)}
                      className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize transition ${
                        d === day ? "border-brand bg-brand text-white" : "border-zinc-200 hover:border-brand"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {(day ? days.get(day) ?? [] : []).map((s) => (
                    <button
                      key={s.start}
                      onClick={() => book(s)}
                      className="rounded-lg border border-zinc-200 py-2 font-mono text-xs transition hover:border-brand hover:bg-sky-50"
                    >
                      {timeFmt.format(new Date(s.start))}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {phase === "done" && booked && (
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                <CalendarCheck className="h-5 w-5" />
                {dayFmt.format(new Date(booked.start))} · {timeFmt.format(new Date(booked.start))} (Santiago)
              </div>
            )}

            {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
