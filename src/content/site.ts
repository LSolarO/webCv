export const services = [
  {
    icon: "search",
    title: "Auditoría técnica y arquitectura",
    text: "Diagnóstico de cuellos de botella, seguridad perimetral (Cloudflare WAF, hardening), observabilidad con logs centralizados y deuda técnica.",
  },
  {
    icon: "git",
    title: "Montaje de CI/CD y DevOps",
    text: "Flujos Git con Pull/Merge Requests obligatorios, pruebas automatizadas, Docker y despliegues controlados con rollback seguro.",
  },
  {
    icon: "refresh",
    title: "Migraciones de sistemas legacy",
    text: "Transición planificada con análisis de riesgos y tiempos, sin frenar la operación. Experiencia liderando los cambios de plataforma de Emol.com y soychile.cl.",
  },
  {
    icon: "rocket",
    title: "Nuevos proyectos web e internos",
    text: "Desarrollo Full Stack de punta a punta, integraciones con ERPs, pasarelas de pago y APIs en tiempo real.",
  },
] as const;

export const values = [
  {
    n: "01",
    title: "Confiabilidad antes que velocidad ciega",
    text: "CI/CD, pruebas automatizadas, code review obligatorio y rollback seguro. Tu negocio no sufre caídas en producción.",
  },
  {
    n: "02",
    title: "Ingeniería orientada a impacto de negocio",
    text: "Arquitectura escalable y foco en métricas reales, no en tecnología por moda.",
  },
  {
    n: "03",
    title: "Criterio senior y mejora continua",
    text: "Post-mortems sin culpables, observabilidad e IA aplicada con criterio para acelerar entregas.",
  },
] as const;

export const metrics = [
  { value: "+15", label: "años de experiencia" },
  { value: "+100.000", label: "usuarios concurrentes" },
  { value: "−40%", label: "tiempos de respuesta" },
  { value: "−60%", label: "defectos en producción" },
  { value: "+25%", label: "conversión de ventas" },
  { value: "19 + 3", label: "diarios y radios operados" },
] as const;

export const experience = [
  {
    period: "2021 – 2026",
    role: "Jefe de Desarrollo Web",
    org: "Gestión de Medios Regionales (GMR)",
    points: [
      "Lideré el cambio de plataforma de soychile.cl, del levantamiento a producción.",
      "Operación y evolución de 19 diarios regionales y 3 radios nacionales.",
      "Estandaricé Docker, GitLab CI, PM2/Nginx, ELK y Cloudflare con code review obligatorio.",
    ],
  },
  {
    period: "2010 – 2021",
    role: "Ingeniero de Desarrollo de Software",
    org: "El Mercurio S.A.P.",
    points: [
      "Líder del cambio de plataforma de Emol.com y del proyecto en tiempo real «Relatos en Vivo».",
      "Portales El Mercurio Campo, Legal, Premium y La Segunda Online (C#/.NET, SQL Server).",
      "Pruebas unitarias e integrales, code reviews y control de versiones.",
    ],
  },
  {
    period: "2009 – 2010",
    role: "Analista Programador / Sistemas",
    org: "Creattiva Internet · In-nova",
    points: [
      "PHP/MySQL, C# .NET y SharePoint 2010.",
      "Administración de servidores Red Hat / CentOS para webhosting.",
    ],
  },
] as const;

export const education = [
  "Ingeniería en Ejecución Informática — UCINF (Titulado)",
  "Análisis de Sistemas — UCINF (Titulado)",
  "IA y productividad (Google) · IA con ChatGPT y Prompts efectivos · Protección de datos (SENCE)",
] as const;
