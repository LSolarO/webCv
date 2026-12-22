export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-6 text-xs text-stone sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Leonel Solar Ortiz · Desarrollador Full Stack DevOps</span>
        <span>Datos de contacto y referencias se entregan en la reunión.</span>
      </div>
    </footer>
  );
}
