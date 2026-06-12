import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Educatin — home"
    >
      <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-2xl bg-grad-brand shadow-[0_8px_20px_-8px_rgba(16,185,129,0.55)] transition-transform duration-300 group-hover:-rotate-6">
        {/* open book */}
        <svg viewBox="0 0 32 32" className="h-5 w-5 text-white" aria-hidden>
          <path
            d="M3 8a1 1 0 0 1 1.3-1l9 3 .7-.4v15.2l-.6.4-9.7-3.2A1 1 0 0 1 3 21V8Z"
            fill="currentColor"
            opacity=".95"
          />
          <path
            d="M29 8a1 1 0 0 0-1.3-1l-9 3-.7-.4v15.2l.6.4 9.7-3.2A1 1 0 0 0 29 21V8Z"
            fill="currentColor"
          />
          <circle cx="26" cy="22" r="1.6" fill="#fbbf24" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-lg font-extrabold tracking-tight",
            invert ? "text-white" : "text-ink-900",
          )}
        >
          Edu<span className="text-brand-600">catin</span>
        </span>
        <span
          className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.2em]",
            invert ? "text-white/70" : "text-ink-500",
          )}
        >
          Learn · Grow · Achieve
        </span>
      </span>
    </Link>
  );
}
