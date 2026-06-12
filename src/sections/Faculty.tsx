import Image from "next/image";
import { Facebook, GraduationCap, Linkedin, Twitter, Youtube } from "lucide-react";
import { FACULTY } from "@/lib/data";

export function Faculty() {
  return (
    <section id="faculty" className="section">
      <div className="container-tight">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <span className="section-eyebrow">
            <GraduationCap className="h-3.5 w-3.5" />
            Meet the Mentors
          </span>
          <h2 className="section-title mt-4">
            Faculty who&apos;ve cracked these exams —{" "}
            <span className="gradient-text">now they&apos;ll teach you to.</span>
          </h2>
          <p className="mt-4 text-ink-600 dark:text-ink-300">
            Hand-picked from the top 1%. Trained relentlessly. Held to one
            standard: your success.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACULTY.map((f, i) => (
            <article
              key={f.name}
              data-reveal
              data-reveal-delay={i * 60}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-100 transition hover:-translate-y-1 hover:shadow-glow dark:bg-ink-900 dark:ring-ink-800"
            >
              <div className="relative h-72 w-full overflow-hidden bg-gradient-to-br from-mint-200 via-brand-100 to-mint-100 dark:from-brand-900/40 dark:via-indigo-900/40 dark:to-blue-900/40">
                <Image
                  src={f.photo}
                  alt={f.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 350px, 90vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />

                <div className="absolute inset-x-4 bottom-4 flex translate-y-2 items-center gap-2 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                  {[Linkedin, Twitter, Youtube, Facebook].map((Icon, idx) => (
                    <a
                      key={idx}
                      href="#"
                      aria-label="social"
                      className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink-800 backdrop-blur hover:bg-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-ink-900 dark:text-ink-50">
                  {f.name}
                </h3>
                <p className="text-sm font-semibold text-brand-700 dark:text-brand-300">
                  {f.subject}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-ink-50 px-2.5 py-1 text-ink-700 ring-1 ring-ink-200 dark:bg-ink-800 dark:text-ink-200 dark:ring-ink-700">
                    {f.qual}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-900/60">
                    {f.exp} experience
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
