import { values } from "@/content/site";
import Reveal from "./Reveal";

export default function Values() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-wider text-brand">Cómo trabajo</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">Tres principios no negociables</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.n} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-zinc-200 bg-white p-6">
                <div className="font-mono text-sm text-brand">{v.n}</div>
                <h3 className="mt-2 text-lg font-bold leading-snug">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
