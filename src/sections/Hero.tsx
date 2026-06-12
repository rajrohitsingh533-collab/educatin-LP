"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, PlayCircle, Star } from "lucide-react";
import { useInquiry } from "@/lib/inquiry-context";

export function Hero() {
  const { openInquiry } = useInquiry();

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-mint-100 pb-20 pt-10 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      {/* very subtle mesh accent */}
      <div className="absolute inset-0 -z-10 bg-grad-mesh opacity-50" />

      {/* dotted scribble — top left */}
      <DotScribble className="absolute left-4 top-10 hidden h-16 w-20 text-accent-400 sm:block sm:left-10 sm:top-16 lg:left-14 lg:top-12" />

      <div className="container-tight grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* LEFT — copy */}
        <div className="relative order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700"
          >
            <SparkStar className="h-4 w-4 text-brand-600" />
            Start your favourite course
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-5 text-balance text-4xl font-extrabold leading-[1.06] tracking-tight text-ink-900 sm:text-5xl lg:text-[60px]"
          >
            Now learning from anywhere, and build your{" "}
            <span className="relative inline-block">
              <span className="text-brand-700">bright career.</span>
              <svg
                viewBox="0 0 220 12"
                className="absolute -bottom-2 left-0 h-3 w-full text-brand-500"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M3 8 Q 60 1 110 5 T 217 4"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M5 11 Q 55 6 110 9 T 215 8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity=".5"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-600 sm:text-lg"
          >
            Join 25,000+ students mastering JEE, NEET, UPSC, SSC, Banking,
            Railway and Computer Courses with India&apos;s most trusted
            coaching institute — online, offline, and on your phone.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() => openInquiry("hero-enroll")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-brand-700"
            >
              Start a Course
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => openInquiry("hero-counsel")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-ink-900 ring-1 ring-ink-200 transition hover:-translate-y-0.5 hover:bg-mint-50"
            >
              <PlayCircle className="h-5 w-5 text-brand-600" />
              Free Counseling
            </button>
          </motion.div>

          {/* trust row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <div className="flex -space-x-3">
              {[
                "/image/avatar-women-44.jpg",
                "/image/avatar-men-32.jpg",
                "/image/avatar-women-68.jpg",
                "/image/avatar-men-76.jpg",
              ].map((src) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full ring-2 ring-mint-100"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
                <span className="ml-1 text-sm font-bold text-ink-900">4.9</span>
              </div>
              <p className="text-xs text-ink-600">
                12,480+ verified Google reviews
              </p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT — student cutout + badges */}
        <div className="relative order-1 mx-auto w-full max-w-[460px] lg:order-2 lg:max-w-[460px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative mx-auto aspect-[2/3] w-full max-w-[420px]"
          >
            {/* soft mint halo circle behind cutout */}
            <div className="pointer-events-none absolute inset-x-[6%] top-[6%] -z-10 aspect-square rounded-full bg-gradient-to-br from-brand-200 via-mint-200 to-mint-100" />
            <div className="pointer-events-none absolute inset-x-[12%] bottom-0 -z-10 h-1/3 rounded-[50%] bg-brand-300/40 blur-2xl" />

            {/* student PNG cutout */}
            <Image
              src="/image/hero-student.png"
              alt="Smiling student with books and backpack"
              fill
              className="object-contain object-bottom drop-shadow-[0_25px_25px_rgba(15,23,42,0.18)]"
              priority
              sizes="(min-width: 1024px) 420px, 80vw"
            />
          </motion.div>

          {/* Circular green badge — courses count */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="absolute -left-2 top-10 hidden sm:block lg:-left-6 lg:top-16"
          >
            <div className="relative">
              <div className="grid h-28 w-28 place-items-center rounded-full bg-brand-600 text-center text-white shadow-glow">
                <div>
                  <BookOpen className="mx-auto h-5 w-5 text-brand-200" />
                  <p className="mt-1 text-xl font-extrabold leading-none">9+</p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-100">
                    Programs
                  </p>
                </div>
              </div>
              {/* hand-drawn underline under badge */}
              <svg
                viewBox="0 0 120 14"
                className="mx-auto mt-1 h-3 w-24 text-brand-500"
                fill="none"
                aria-hidden
              >
                <path
                  d="M3 8 Q 30 2 60 6 T 117 6"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>

          {/* Rating chip — top right */}
          <motion.div
            initial={{ opacity: 0, x: 20, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="absolute -right-1 top-6 sm:-right-3 lg:-right-6"
          >
            <div className="flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2 shadow-card ring-1 ring-mint-200">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-accent-100">
                <Star className="h-4 w-4 fill-accent-500 text-accent-500" />
              </div>
              <div className="leading-tight">
                <p className="text-sm font-extrabold text-ink-900">4.9</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-500">
                  Rating (12K)
                </p>
              </div>
            </div>
          </motion.div>

          {/* Curved arrow — between badge and photo */}
          <svg
            aria-hidden
            className="absolute left-24 top-32 hidden h-14 w-14 text-accent-500 lg:block"
            viewBox="0 0 60 60"
            fill="none"
          >
            <path
              d="M8 50 Q 5 25 25 18"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M19 15 L 26 18 L 23 25"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>

          {/* small floating "Live now" pill — bottom of photo */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="absolute -bottom-2 right-2 sm:bottom-4 sm:right-4"
          >
            <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-card ring-1 ring-mint-200">
              <span className="relative grid h-2 w-2 place-items-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-rose-500/60" />
                <span className="relative h-2 w-2 rounded-full bg-rose-500" />
              </span>
              <p className="text-xs font-semibold text-ink-800">
                Live classes now
              </p>
            </div>
          </motion.div>

          {/* up-arrow scribble — top right */}
          <svg
            aria-hidden
            className="absolute -top-2 right-14 hidden h-12 w-12 text-brand-500 sm:block"
            viewBox="0 0 50 50"
            fill="none"
          >
            <path
              d="M25 45 Q 25 25 25 8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M17 16 L 25 8 L 33 16"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ---------- decorative bits ---------- */

function SparkStar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path
        d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M5 19l4-4M15 9l4-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DotScribble({ className = "" }: { className?: string }) {
  // deterministic opacities so SSR + CSR match
  const opacities = [0.5, 0.85, 0.6, 1, 0.7, 0.55, 0.9, 0.45, 0.8, 0.65];
  return (
    <svg viewBox="0 0 80 64" className={className} fill="none" aria-hidden>
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 5 }).map((_, col) => {
          const i = (row * 5 + col) % opacities.length;
          return (
            <line
              key={`${row}-${col}`}
              x1={col * 14 + 4}
              y1={row * 9 + 4}
              x2={col * 14 + 12}
              y2={row * 9 + 4}
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              opacity={opacities[i]}
            />
          );
        }),
      )}
    </svg>
  );
}
