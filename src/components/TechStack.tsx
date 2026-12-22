"use client";

import { motion } from "framer-motion";
import {
  siDocker,
  siDotnet,
  siGithubactions,
  siGitlab,
  siGooglecloud,
  siAmazonwebservices,
  siCloudflare,
  siLinux,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siReact,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";
import Reveal from "./Reveal";

const items: { name: string; icon: SimpleIcon }[] = [
  { name: "TypeScript", icon: siTypescript },
  { name: "React", icon: siReact },
  { name: "Next.js", icon: siNextdotjs },
  { name: "Vue 3", icon: siVuedotjs },
  { name: "Node.js", icon: siNodedotjs },
  { name: ".NET / C#", icon: siDotnet },
  { name: "PHP", icon: siPhp },
  { name: "Docker", icon: siDocker },
  { name: "GitHub Actions", icon: siGithubactions },
  { name: "GitLab CI", icon: siGitlab },
  { name: "MySQL", icon: siMysql },
  { name: "PostgreSQL", icon: siPostgresql },
  { name: "Nginx", icon: siNginx },
  { name: "Linux", icon: siLinux },
  { name: "AWS", icon: siAmazonwebservices },
  { name: "Google Cloud", icon: siGooglecloud },
  { name: "Cloudflare", icon: siCloudflare },
];

export default function TechStack() {
  return (
    <section id="stack" className="border-y border-zinc-200 bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-wider text-stone">
            Ecosistema tecnológico & lenguajes
          </p>
        </Reveal>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {items.map(({ name, icon }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              whileHover={{ y: -3, scale: 1.04 }}
              className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold shadow-sm"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill={`#${icon.hex}`}
                role="img"
                aria-label={name}
              >
                <path d={icon.path} />
              </svg>
              {name}
            </motion.div>
          ))}
        </div>
        <p className="mt-4 text-xs text-stone">
          También: Vue 2, Angular, Laravel/Symfony, SQL Server, Oracle, Azure, ELK,
          Jest/Vitest/xUnit.
        </p>
      </div>
    </section>
  );
}
