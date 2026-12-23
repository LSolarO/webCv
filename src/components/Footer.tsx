import { LsMark } from "./BrandLogo";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <LsMark className="h-6 w-6 shrink-0" />
          <span>
            © {new Date().getFullYear()} Leonel Solar Ortiz · <strong className="text-ink">lsdev.cl</strong> · Soluciones Tecnológicas
          </span>
        </div>
        <span>Datos de contacto y referencias se entregan en la reunión.</span>
      </div>
    </footer>
  );
}
