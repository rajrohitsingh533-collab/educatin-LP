import {
  Briefcase,
  Compass,
  FileCheck2,
  GraduationCap,
  LineChart,
  MessageCircleQuestion,
  Users,
  Video,
} from "lucide-react";
import { FEATURES } from "@/lib/data";

const ICONS = {
  GraduationCap,
  Users,
  MessageCircleQuestion,
  FileCheck2,
  Video,
  LineChart,
  Compass,
  Briefcase,
} as const;

export function WhyChooseUs() {
  return (
    <section className="section bg-gradient-to-b from-white via-brand-50/30 to-white dark:from-ink-950 dark:via-brand-950/10 dark:to-ink-950">
      <div className="container-tight">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <span className="section-eyebrow">Why Educatin</span>
          <h2 className="section-title mt-4">
            Eight reasons we&apos;re{" "}
            <span className="gradient-text">India&apos;s most loved</span>{" "}
            coaching institute.
          </h2>
          <p className="mt-4 text-ink-600 dark:text-ink-300">
            Every system in our institute is engineered for one outcome —
            making sure you walk in nervous and walk out unstoppable.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => {
            const Icon = (ICONS as Record<string, React.ComponentType<{ className?: string }>>)[f.icon] ?? GraduationCap;
            return (
              <div
                key={f.title}
                data-reveal
                data-reveal-delay={i * 50}
                className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-soft ring-1 ring-ink-100 transition hover:-translate-y-1 hover:shadow-glow dark:bg-ink-900 dark:ring-ink-800"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-grad-brand opacity-0 blur-2xl transition group-hover:opacity-10" />
                <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition group-hover:bg-grad-brand group-hover:text-white group-hover:ring-transparent dark:bg-brand-950/40 dark:text-brand-300 dark:ring-brand-900/60">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="relative mt-5 text-base font-bold text-ink-900 dark:text-ink-50">
                  {f.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
