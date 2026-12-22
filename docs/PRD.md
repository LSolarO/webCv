# PRD — Definición del Producto (`webCv`)

## 1. Identidad Pública y Privacidad
- **Nombre público:** Leonel Solar Ortiz
- **Datos excluidos deliberadamente de la web y del repositorio público:**
  - RUT
  - Dirección / comuna exacta
  - Teléfonos personales
  - Nombres y teléfonos de referencias laborales
  - Cartas de presentación dirigidas a empresas específicas
- **Entrega de datos de contacto:** Se comparten únicamente después de agendar una reunión confirmada o durante la llamada.

---

## 2. Audiencias y Propuesta de Valor

### Audiencia A: Clientes de Consultoría TI
- **Servicios ofrecidos:**
  1. **Auditorías Técnicas & Arquitectura:** Diagnóstico de cuellos de botella, seguridad perimetral (Cloudflare/hardening), observabilidad (ELK) y deuda técnica.
  2. **Montaje de CI/CD & DevOps:** Flujos Git con ramas por funcionalidad, PRs/MRs obligatorios, pruebas automatizadas, Docker y despliegues con rollback seguro.
  3. **Migraciones Legacy:** Transición controlada de sistemas antiguos a arquitecturas modernas (ej. experiencia liderando migraciones en `Emol.com` y `soychile.cl`, -40% tiempos de respuesta).
  4. **Nuevos Proyectos Web o Sistemas Internos:** Desarrollo Full Stack end-to-end, integraciones con ERPs, pasarelas de pago y APIs en tiempo real.

### Audiencia B: Cazatalentos / Empresas Contratantes
- **Objetivo:** Validar rápidamente senioridad (+15 años), capacidad de liderazgo técnico (equipos, 19 diarios regionales y 3 radios nacionales), dominio de stack moderno y métricas comprobables.

---

## 3. Pilares / Valores de Trabajo (Aprobados)
1. **Confiabilidad antes que velocidad ciega:** CI/CD, pruebas automatizadas, code review obligatorio y rollback seguro. El cliente no sufre caídas en producción.
2. **Ingeniería orientada a impacto de negocio:** Arquitectura escalable (+100.000 usuarios concurrentes) y foco en métricas reales (+25% conversión, -40% latencia, -60% defectos en producción).
3. **Criterio senior y mejora continua:** Post-mortems sin culpables, observabilidad centralizada e incorporación práctica de IA para acelerar entregas.

---

## 4. Flujo del Chatbot de Calificación y Agenda (Opción A — Determinista)

### Paso 1: Bifurcación Inicial
El asistente inicia con una pregunta única de clasificación:
- **Opción 1:** *"Busco Consultoría TI / Desarrollar un proyecto"*
- **Opción 2:** *"Soy de Selección / Busco contratar para una empresa"*

### Paso 2A: Rama Consultoría TI (4–5 preguntas)
1. **Tipo de necesidad:** Auditoría TI / Montaje CI/CD / Migración Legacy / Proyecto Web o Interno.
2. **Contexto actual:** ¿Sistema existente con problemas, proyecto desde cero o equipo sin flujo de despliegue?
3. **Urgencia / Plazo estimado:** Inmediato (< 2 semanas) / Este mes / Exploratorio (1–3 meses).
4. **Objetivo principal o dolor técnico:** Campo breve opcional (ej. "caídas en producción", "integrar ERP", "automatizar deploys").
5. **Datos de la reunión:** Nombre, empresa y correo electrónico corporativo.

### Paso 2B: Rama Contratación / Talento (4–5 preguntas)
1. **Empresa o Consultora de Selección:** Nombre de la organización.
2. **Rol / Enfoque buscado:** Full Stack Senior / Tech Lead / Arquitectura & DevOps / Otro.
3. **Modalidad de trabajo:** Remoto / Híbrido / Presencial.
4. **Stack principal del equipo:** Selección múltiple rápida (React, Vue 3, Node.js, TypeScript, .NET, Docker/CI-CD, Otro).
5. **Datos de la entrevista:** Nombre del reclutador y correo electrónico.

### Paso 3: Agendamiento en Google Calendar
- Consulta disponibilidad real en Google Calendar (`freebusy`) para los próximos días hábiles (zona horaria `America/Santiago`, duración estándar: 30 min).
- El usuario selecciona día y bloque horario.
- El backend crea el evento en Google Calendar con enlace de Google Meet y adjunta en la descripción el **resumen estructurado de las respuestas** del chatbot.
