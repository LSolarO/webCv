import { education, experience } from "@/content/site";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="trayectoria" className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-brand">Trayectoria</p>
        <h2 className="mt-1 text-3xl font-bold tracking-tight">Experiencia que respalda el trabajo</h2>
      </Reveal>
      <ol className="mt-8 space-y-6 border-l-2 border-zinc-200 pl-6">
        {experience.map((e, i) => (
          <Reveal key={e.org} delay={i * 0.06}>
            <li className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-brand ring-2 ring-brand/30" />
              <div className="font-mono text-xs text-stone">{e.period}</div>
              <h3 className="text-lg font-bold">{e.role}</h3>
              <div className="text-sm font-semibold text-brand">{e.org}</div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-600">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          </Reveal>
        ))}
      </ol>
      <Reveal>
        <div className="mt-10 rounded-2xl border border-zinc-200 bg-paper p-5">
          <h3 className="text-sm font-bold">Formación y certificaciones</h3>
          <ul className="mt-2 space-y-1 text-sm text-zinc-600">
            {education.map((x) => (
              <li key={x}>• {x}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
