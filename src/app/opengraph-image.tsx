import { ImageResponse } from "next/og";

export const alt = "Leonel Solar Ortiz — Desarrollador Full Stack DevOps | lsdev.cl";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #090D1A 0%, #0F172A 60%, #111C33 100%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg viewBox="0 0 120 120" width="96" height="96" fill="none">
            <defs>
              <linearGradient id="og" x1="16" y1="18" x2="104" y2="102" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#10F5A4" />
                <stop offset="50%" stopColor="#0EA5E9" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="114" height="114" rx="26" fill="#0B1120" stroke="#1E293B" strokeWidth="2.5" />
            <path d="M72 34L88 18M81 40L97 24M92 43L99 36" stroke="url(#og)" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M36 98L48 86M46 101L55 92" stroke="url(#og)" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M31 30V66C31 73.5 36.5 79 44 79H71" stroke="url(#og)" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="72" cy="79" r="5" fill="url(#og)" />
            <path d="M78 39H62C54.5 39 49 44 49 51C49 58 54.5 62 63 63.5L73 65.5C82 67 87 71.5 87 79C87 86.5 81 92 72 92H54" stroke="url(#og)" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M59 47L65 51.5L59 56M68 56H75" stroke="url(#og)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
              lsdev.cl
            </div>
            <div style={{ fontSize: 18, color: "#94A3B8", letterSpacing: 2 }}>
              SOLUCIONES TECNOLÓGICAS
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.1 }}>
            Leonel Solar Ortiz
          </div>
          <div style={{ fontSize: 30, color: "#38BDF8", fontWeight: 600 }}>
            Consultor TI · Desarrollador Full Stack DevOps
          </div>
          <div style={{ fontSize: 22, color: "#CBD5E1", maxWidth: 920 }}>
            Auditorías técnicas, CI/CD, migraciones legacy y plataformas de alto tráfico (+15 años).
          </div>
        </div>

        <div style={{ display: "flex", gap: 36, fontSize: 20, color: "#10F5A4", fontWeight: 700 }}>
          <span>+100.000 usuarios concurrentes</span>
          <span>−40% latencia</span>
          <span>−60% defectos</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
