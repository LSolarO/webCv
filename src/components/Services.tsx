"use client";

import { motion } from "framer-motion";
import { GitBranch, RefreshCw, Rocket, Search } from "lucide-react";
import { services } from "@/content/site";
import Reveal from "./Reveal";

const icons = { search: Search, git: GitBranch, refresh: RefreshCw, rocket: Rocket };

export default function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-6xl px-5 py-16">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-brand">Servicios</p>
        <h2 className="mt-1 text-3xl font-bold tracking-tight">Cómo puedo ayudar a tu empresa</h2>
      </Reveal>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {services.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-zinc-200 bg-white p-6 transition-shadow hover:border-brand hover:shadow-lg hover:shadow-sky-100"
            >
              <Icon className="h-6 w-6 text-brand" />
              <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{s.text}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
