# Sistema de Diseño & Paletas de Color (`webCv`)

## 1. Análisis de las Referencias Adjuntas

### Referencia A (Minimalista / Editorial Multi-Dispositivo)
- **Sensación:** Limpieza, credibilidad corporativa, lectura cómoda, foco en presentación ordenada de contenido.
- **Colores extraídos:**
  - Blanco Puro: `#FFFFFF`
  - Gris Papel / Superficie suave: `#F4F4F5`
  - Gris Grafito / Carbón: `#2B2B2B`
  - Negro Suave (Texto principal): `#18181B`
  - Gris Piedra (Bordes y subtítulos): `#71717A`

### Referencia B (Tech / SaaS Moderno Dark + Azul Eléctrico)
- **Sensación:** Innovación, ingeniería de alto nivel, modernidad, métricas y tecnología en tiempo real.
- **Colores extraídos:**
  - Midnight Navy (Fondo principal): `#06091B`
  - Deep Indigo (Fondo secundario / tarjetas): `#0D1333`
  - Electric Blue (Acento primario / Highlights): `#0A84FF`
  - Cyan Glow (Acento secundario / Gráficos): `#38BDF8`
  - Glass Ice (Tarjetas translúcidas): `rgba(255, 255, 255, 0.08)` con borde `rgba(255, 255, 255, 0.14)`
  - Blanco Hielo (Títulos): `#F8FAFC`
  - Slate Muted (Texto secundario): `#94A3B8`

---

## 2. Propuesta Visual Seleccionada: "Clean Studio Corporativo + Motion & Tech Icons"

- **Base:** Limpieza editorial de la Referencia A (`#FFFFFF` y `#F4F4F5`) con tipografía Carbón (`#2B2B2B` / `#18181B`) y acento Azul Corporativo (`#0284C7`) con hover `#0369A1`.
- **Micro-animaciones (Framer Motion / CSS Transitions):**
  - Entrada progresiva (`fade-up`) al hacer scroll en secciones clave.
  - Elevación sutil (`translateY(-2px)` + sombra suave) en tarjetas de servicios y casos de éxito.
  - Indicador de estado en vivo (pulso sutil verde/azul) en el widget del Chatbot y disponibilidad de agenda.
  - Transiciones fluidas entre pasos del Chatbot determinista.
- **Iconografía de Lenguajes y Stack (SVG / `lucide-react` + `simple-icons`):**
  - Badges interactivos con iconos oficiales SVG para: **TypeScript**, **React / Next.js**, **Vue 3**, **Node.js**, **C# / .NET**, **PHP**, **Docker**, **GitLab / GitHub Actions**, **SQL Server / MySQL**, **AWS / Azure / GCP** y **Cloudflare**.

---

## 3. Tipografía Recomendada
- **Títulos / Display:** `Plus Jakarta Sans` o `Inter` (Bold/ExtraBold, tracking ajustado `-0.02em`).
- **Cuerpo:** `Inter` (Regular/Medium, `line-height: 1.6`).
- **Métricas / Código / CI-CD:** `JetBrains Mono` (para badges técnicos, pipelines y cifras de rendimiento).
