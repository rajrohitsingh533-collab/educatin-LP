import { TRUST_LOGOS } from "@/lib/data";

export function TrustedBy() {
  return (
    <section className="border-y border-ink-100 bg-white/60 py-12 dark:border-ink-800/60 dark:bg-ink-950/40">
      <div className="container-tight">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-ink-500 dark:text-ink-400">
          Trusted by 4,000+ partners, schools & universities
        </p>

        <div className="relative mt-8 overflow-hidden mask-fade-x">
          <div className="flex w-max items-center gap-12 animate-marquee">
            {[...TRUST_LOGOS, ...TRUST_LOGOS].map((logo, i) => (
              <LogoChip key={`${logo}-${i}`} text={logo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoChip({ text }: { text: string }) {
  return (
    <div className="group flex items-center gap-2 whitespace-nowrap rounded-2xl px-5 py-3 transition hover:bg-brand-50 dark:hover:bg-brand-950/40">
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-grad-brand text-white shadow-soft transition group-hover:rotate-3">
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
        >
          <path
            d="M4 12l8-6 8 6-8 6-8-6z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="text-sm font-bold uppercase tracking-wide text-ink-700 transition group-hover:text-brand-700 dark:text-ink-200 dark:group-hover:text-brand-300">
        {text}
      </span>
    </div>
  );
}
