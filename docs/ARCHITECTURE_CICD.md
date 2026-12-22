# Arquitectura Técnica & Pipeline CI/CD (`webCv`)

## 1. Arquitectura de la Aplicación
```text
webCv/
├── .github/
│   └── workflows/
│       ├── ci.yml          # Lint, Typecheck, Unit Tests, Build en cada PR
│       └── pipeline.yml    # Orquesta CI + deploy Vercel (Preview en PR / Production en main)
├── src/
│   ├── app/                # Next.js App Router (Páginas y API Route Handlers)
│   │   ├── api/
│   │   │   ├── calendar/availability/route.ts   # Consulta freebusy en Google Calendar
│   │   │   └── calendar/book/route.ts           # Valida datos y crea evento + Meet
│   │   └── page.tsx
│   ├── components/
│   │   ├── Hero/
│   │   ├── Services/
│   │   ├── Values/
│   │   ├── ExperienceMatrix/
│   │   └── BookingChatbot/ # Chatbot Opción A (flujo determinista + selector horario)
│   └── lib/
│       ├── google-calendar.ts
│       ├── chatbot-flow.ts # Máquina de estados del flujo guiado
│       └── validation.ts   # Esquemas Zod + sanitización
├── tests/                  # Vitest / Jest (flujo chatbot, validaciones, API)
├── Dockerfile              # Listo para despliegue futuro en VPS + Nginx
└── package.json
```

## 2. Flujo de Trabajo Git & CI/CD
- **Ramas:**
  - `main`: Protegida. Solo recibe código vía Pull Request aprobado con checks en verde.
  - `feat/*`, `fix/*`, `docs/*`: Ramas de trabajo por funcionalidad.
- **CI (Integración Continua en GitHub Actions):**
  1. `npm ci`
  2. `npm run lint` (ESLint)
  3. `npm run typecheck` (`tsc --noEmit`)
  4. `npm test` (Vitest)
  5. `npm run build` (Next.js production build)
- **CD (Despliegue Continuo):**
  - Cada PR genera una **Preview URL** automática en Vercel para revisión visual.
  - Merge a `main` dispara despliegue automático a **Producción**.

## 3. Seguridad y Anti-Spam en Agenda
- Validación estricta de payloads en backend con `zod`.
- Rate limiting por IP en `/api/calendar/*` para evitar abuso de la agenda.
- Secretos de Google Calendar (`GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_CALENDAR_ID`) gestionados exclusivamente mediante variables de entorno en GitHub Secrets / Vercel (nunca en el código).

