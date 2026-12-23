import BrandLogo from "./BrandLogo";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="group flex items-center gap-2">
          <BrandLogo />
        </a>
        <nav className="flex items-center gap-5 text-xs text-zinc-600">
          <a className="hidden hover:text-brand sm:inline" href="#servicios">Servicios</a>
          <a className="hidden hover:text-brand sm:inline" href="#stack">Stack</a>
          <a className="hidden hover:text-brand sm:inline" href="#trayectoria">Trayectoria</a>
          <a
            href="#agenda"
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-3.5 py-2 font-semibold text-white transition-colors hover:bg-brand"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Agendar reunión
          </a>
        </nav>
      </div>
    </header>
  );
}
