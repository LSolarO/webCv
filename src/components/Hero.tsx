"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { metrics } from "@/content/site";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:pt-20">
      <div className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-paper px-3 py-1 font-mono text-xs text-zinc-700"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          +15 años · Emol.com · soychile.cl · GMR
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl"
        >
          Desarrollador Full Stack DevOps para{" "}
          <span className="text-brand">sistemas críticos</span>.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600"
        >
          Ayudo a empresas a migrar sistemas legacy, automatizar despliegues sin
          caídas e integrar plataformas de alto tráfico. Consultoría TI,
          auditorías, CI/CD y nuevos proyectos web.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-7 flex flex-wrap gap-3"
        >
          <a
            href="#agenda"
            className="group inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            Consultar / Agendar con el asistente
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#trayectoria"
            className="rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold transition hover:bg-paper"
          >
            Ver trayectoria
          </a>
        </motion.div>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 + i * 0.06 }}
            whileHover={{ y: -3 }}
            className="rounded-xl border border-zinc-200 bg-paper p-4 transition-colors hover:border-brand"
          >
            <div className="text-xl font-extrabold">{m.value}</div>
            <div className="mt-0.5 text-xs text-zinc-600">{m.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
