"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PlayCircle, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section bg-gradient-to-b from-white via-mint-50 to-white dark:from-ink-950 dark:via-pink-950/10 dark:to-ink-950"
    >
      <div className="container-tight">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <span className="section-eyebrow">Testimonials</span>
          <h2 className="section-title mt-4">
            Loved by students.{" "}
            <span className="gradient-text-warm">Trusted by parents.</span>
          </h2>
          <p className="mt-4 text-ink-600 dark:text-ink-300">
            Honest reviews from the people who matter most — the ones doing the
            work every day.
          </p>
        </div>

        {/* Video testimonial highlight */}
        <div
          className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-3xl bg-grad-brand p-1 shadow-glow"
          data-reveal
        >
          <div className="grid grid-cols-1 overflow-hidden rounded-[22px] bg-white sm:grid-cols-[1.2fr_1fr] dark:bg-ink-900">
            <div className="relative aspect-video sm:aspect-auto">
              <Image
                src="/image/testimonials-bg.jpg"
                alt="Video testimonial thumbnail"
                fill
                className="object-cover"
                sizes="(min-width: 640px) 460px, 90vw"
              />
              <div className="absolute inset-0 grid place-items-center bg-ink-950/40">
                <button
                  type="button"
                  className="group flex items-center gap-3 rounded-full bg-white/90 px-5 py-3 text-sm font-bold text-ink-900 backdrop-blur transition hover:bg-white"
                >
                  <PlayCircle className="h-6 w-6 text-brand-700 transition group-hover:scale-110" />
                  Watch student stories
                </button>
              </div>
            </div>
            <div className="flex flex-col justify-center p-8">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mt-3 text-xl font-semibold leading-snug text-ink-900 dark:text-ink-50">
                &ldquo;I went from average ranks to AIR 27. The mentors here
                truly invest in you.&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <Image
                  src="/image/avatar-men-32.jpg"
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full ring-2 ring-white dark:ring-ink-900"
                />
                <div>
                  <p className="text-sm font-bold text-ink-900 dark:text-ink-50">
                    Aarav Mehta
                  </p>
                  <p className="text-xs text-ink-500">
                    AIR 27 · JEE Advanced 2024
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* grid of reviews */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.article
              key={t.name + i}
              data-reveal
              data-reveal-delay={i * 60}
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-card ring-1 ring-ink-100 dark:bg-ink-900 dark:ring-ink-800"
            >
              <Quote className="absolute right-4 top-4 h-12 w-12 text-brand-100 dark:text-brand-950" />
              <div className="relative flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="relative mt-4 text-sm leading-relaxed text-ink-700 dark:text-ink-200">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="relative mt-5 flex items-center gap-3 border-t border-ink-100 pt-4 dark:border-ink-800">
                <Image
                  src={t.photo}
                  alt={t.name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-ink-900 dark:text-ink-50">
                    {t.name}
                  </p>
                  <p className="text-xs text-ink-500">{t.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
