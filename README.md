# webCv — Sitio Profesional, Consultoría TI & Agenda Inteligente

**Titular:** Leonel Solar Ortiz — Ingeniero en Ejecución Informática | Desarrollador Full Stack DevOps

## Propósito del Proyecto
Plataforma web orientada a **dos audiencias claras**:
1. **Clientes de Consultoría TI:** Empresas y startups que necesitan auditorías, montaje de CI/CD, migraciones legacy, integraciones complejas o nuevos proyectos web/internos.
2. **Cazatalentos / Reclutadores Tech:** Equipos de selección que evalúan perfil técnico senior (+15 años), liderazgo de plataformas de alto tráfico (`Emol.com`, `soychile.cl`) y cultura de ingeniería.

## Stack Tecnológico Aprobado
- **Frontend:** React + Next.js (App Router, TypeScript)
- **Backend / API:** Node.js + TypeScript (Next.js Route Handlers + integración Google Calendar API)
- **Estilos:** Tailwind CSS (basado en tokens definidos en [DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md))
- **Chatbot:** Flujo guiado determinista (Opción A) con bifurcación por audiencia y agendamiento directo en Google Calendar
- **CI/CD & Hosting:** GitHub Actions (lint, typecheck, tests, build) + Vercel (previews por PR + producción en `main`) + `Dockerfile` listo para futura migración a VPS con Nginx

## Estructura Documental
- [PRD — Definición del Producto y Flujos](./docs/PRD.md)
- [Matriz de Skills y Trayectoria](./docs/SKILLS_MATRIX.md)
- [Sistema de Diseño y Paletas](./docs/DESIGN_SYSTEM.md)
- [Arquitectura y Pipeline CI/CD](./docs/ARCHITECTURE_CICD.md)
