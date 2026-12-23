import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Leonel Solar Ortiz — Desarrollador Full Stack DevOps",
  description:
    "Consultoría TI, auditorías, CI/CD, migraciones legacy y desarrollo Full Stack. +15 años liderando plataformas de alto tráfico.",
  openGraph: {
    title: "Leonel Solar Ortiz — Desarrollador Full Stack DevOps",
    description:
      "Consultoría TI, CI/CD, migraciones legacy y desarrollo Full Stack.",
    type: "website",
    locale: "es_CL",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
