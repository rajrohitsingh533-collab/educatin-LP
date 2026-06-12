"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote, Trophy } from "lucide-react";
import { RESULTS } from "@/lib/data";

export function Results() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section
      id="results"
      className="section bg-gradient-to-b from-white to-brand-50/40 dark:from-ink-950 dark:to-brand-950/20"
    >
      <div className="container-tight">
        <div
          className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
          data-reveal
        >
          <div className="max-w-2xl">
            <span className="section-eyebrow">
              <Trophy className="h-3.5 w-3.5" />
              Top Results 2024
            </span>
            <h2 className="section-title mt-4">
              Real students. Real ranks.{" "}
              <span className="gradient-text">Real results.</span>
            </h2>
            <p className="mt-4 text-ink-600 dark:text-ink-300">
              Hundreds of toppers every year — these are just the latest faces
              from a long list of champions.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => scroll(-1)}
              className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft ring-1 ring-ink-200 hover:bg-brand-50 dark:bg-ink-900 dark:ring-ink-700"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => scroll(1)}
              className="grid h-11 w-11 place-items-center rounded-full bg-grad-brand text-white shadow-glow"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="scrollbar-hide mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [-webkit-overflow-scrolling:touch]"
        >
          {RESULTS.map((r, i) => (
            <article
              key={r.name + i}
              data-reveal
              data-reveal-delay={i * 40}
              className="relative w-[280px] flex-none snap-start overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-100 transition hover:-translate-y-1 sm:w-[320px] dark:bg-ink-900 dark:ring-ink-800"
            >
              <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-mint-200 to-brand-100 dark:from-brand-900/40 dark:to-pink-900/40">
                <Image
                  src={r.photo}
                  alt={r.name}
                  fill
                  className="object-cover"
                  sizes="320px"
                />
                <div className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-grad-warm px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-soft">
                  <Trophy className="h-3 w-3" />
                  {r.rank}
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm font-semibold text-brand-700 dark:text-brand-300">
                  {r.exam}
                </p>
                <h3 className="mt-1 text-lg font-bold text-ink-900 dark:text-ink-50">
                  {r.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-600 dark:text-ink-300">
                  Score: {r.score}
                </p>
                <div className="mt-4 rounded-2xl bg-ink-50 p-3 dark:bg-ink-800">
                  <Quote className="h-4 w-4 text-brand-500" />
                  <p className="mt-1 text-xs leading-relaxed text-ink-700 dark:text-ink-200">
                    {r.quote}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
