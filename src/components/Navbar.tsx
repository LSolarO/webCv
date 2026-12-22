export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
          <span className="text-sm font-bold tracking-tight">Leonel Solar Ortiz</span>
          <span className="hidden text-xs text-zinc-400 sm:inline">
            | Desarrollador Full Stack DevOps
          </span>
        </a>
        <nav className="flex items-center gap-5 text-xs text-zinc-600">
          <a className="hidden hover:text-brand sm:inline" href="#servicios">Servicios</a>
          <a className="hidden hover:text-brand sm:inline" href="#stack">Stack</a>
          <a className="hidden hover:text-brand sm:inline" href="#trayectoria">Trayectoria</a>
          <a
            href="#agenda"
            className="rounded-lg bg-ink px-3.5 py-1.5 font-semibold text-white transition-colors hover:bg-brand"
          >
            Agendar reunión
          </a>
        </nav>
      </div>
    </header>
  );
}
