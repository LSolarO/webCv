import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const SITE_URL = "https://www.lsdev.cl";
const TITLE = "Leonel Solar Ortiz — Consultor TI & Desarrollador Full Stack DevOps";
const DESCRIPTION =
  "Consultor TI en Chile y Desarrollador Full Stack DevOps con +15 años de experiencia. Auditorías técnicas, montaje de CI/CD, migraciones legacy (Emol.com, soychile.cl) y nuevos proyectos web.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Consultor TI Chile",
    "Consultoría TI",
    "Desarrollador Full Stack DevOps",
    "Arquitectura Web",
    "Montaje CI/CD",
    "Migración Legacy",
    "Auditoría Técnica TI",
    "React Next.js Node.js TypeScript",
    "Leonel Solar Ortiz",
    "lsdev.cl",
  ],
  authors: [{ name: "Leonel Solar Ortiz", url: SITE_URL }],
  creator: "Leonel Solar Ortiz",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "lsdev.cl — Leonel Solar Ortiz",
    type: "website",
    locale: "es_CL",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Leonel Solar Ortiz",
      url: SITE_URL,
      jobTitle: "Consultor TI y Desarrollador Full Stack DevOps",
      description: DESCRIPTION,
      alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad UCINF" },
      knowsAbout: [
        "Consultoría TI",
        "DevOps y CI/CD",
        "TypeScript",
        "React",
        "Next.js",
        "Vue 3",
        "Node.js",
        "C# .NET Core",
        "Docker",
        "Migración de sistemas legacy",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "lsdev.cl — Soluciones Tecnológicas (Leonel Solar Ortiz)",
      url: SITE_URL,
      description: DESCRIPTION,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: [{ "@type": "Country", name: "Chile" }, "Remoto"],
      serviceType: [
        "Consultoría TI",
        "Auditoría técnica y arquitectura",
        "Montaje de CI/CD y DevOps",
        "Migraciones de sistemas legacy",
        "Desarrollo web Full Stack",
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
