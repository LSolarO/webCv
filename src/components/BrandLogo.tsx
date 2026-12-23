import { useId } from "react";

export function LsMark({
  className = "h-9 w-9",
  withBadge = true,
}: {
  className?: string;
  withBadge?: boolean;
}) {
  const gradId = useId();
  const bgId = useId();

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="16" y1="18" x2="104" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10F5A4" />
          <stop offset="50%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id={bgId} x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#090D1A" />
        </linearGradient>
      </defs>

      {withBadge && (
        <rect
          x="3"
          y="3"
          width="114"
          height="114"
          rx="26"
          fill={`url(#${bgId})`}
          stroke="#1E293B"
          strokeWidth="2.5"
        />
      )}

      {/* Trazos diagonales superiores */}
      <path
        d="M72 34L88 18M81 40L97 24M92 43L99 36"
        stroke={`url(#${gradId})`}
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Trazos diagonales inferiores */}
      <path
        d="M36 98L48 86M46 101L55 92"
        stroke={`url(#${gradId})`}
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Monograma L + nodo de circuito */}
      <path
        d="M31 30V66C31 73.5 36.5 79 44 79H71"
        stroke={`url(#${gradId})`}
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="79" r="5" fill={`url(#${gradId})`} />

      {/* Monograma S */}
      <path
        d="M78 39H62C54.5 39 49 44 49 51C49 58 54.5 62 63 63.5L73 65.5C82 67 87 71.5 87 79C87 86.5 81 92 72 92H54"
        stroke={`url(#${gradId})`}
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Prompt terminal >_ */}
      <path
        d="M59 47L65 51.5L59 56M68 56H75"
        stroke={`url(#${gradId})`}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BrandLogo({ showTagline = false }: { showTagline?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LsMark className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
      <span className="flex flex-col leading-tight">
        <span className="flex items-center gap-1.5 text-sm font-bold tracking-tight text-ink">
          Leonel Solar Ortiz
          <span className="hidden font-mono text-xs font-semibold text-brand sm:inline">
            · lsdev.cl
          </span>
        </span>
        {showTagline ? (
          <span className="text-[11px] font-medium tracking-wide text-stone">
            Soluciones Tecnológicas · Full Stack DevOps
          </span>
        ) : (
          <span className="hidden text-[11px] text-zinc-500 sm:inline">
            Desarrollador Full Stack DevOps
          </span>
        )}
      </span>
    </span>
  );
}
