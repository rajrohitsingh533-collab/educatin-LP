import { Counter } from "@/components/Counter";
import { STATS } from "@/lib/data";

export function Stats() {
  return (
    <section className="relative isolate overflow-hidden py-20">
      <div className="absolute inset-0 -z-10 bg-grad-brand" />
      <div className="absolute inset-0 -z-10 grid-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -left-20 top-10 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -right-20 bottom-10 -z-10 h-72 w-72 rounded-full bg-accent-400/30 blur-3xl" />

      <div className="container-tight">
        <div className="mx-auto max-w-3xl text-center text-white" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
            Numbers that speak
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            15 years. One mission. Countless careers built.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                data-reveal
                data-reveal-delay={i * 80}
                className="relative overflow-hidden rounded-3xl bg-white/10 p-6 text-white ring-1 ring-white/20 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/15"
              >
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-white/10 blur-2xl" />
                <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="relative mt-5 text-4xl font-extrabold tabular-nums">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="relative mt-1 text-sm font-medium text-white/80">
                  {s.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
