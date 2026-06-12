"use client";

import Image from "next/image";
import { CheckCircle2, Download, PlayCircle } from "lucide-react";
import { useInquiry } from "@/lib/inquiry-context";

const BULLETS = [
  {
    title: "Exclusive 1-on-1 Coaching",
    desc: "Dedicated mentor per student, custom study plan, weekly review.",
  },
  {
    title: "Master-Certified Faculty",
    desc: "IITians, MBBS/MD doctors and ex-civil servants under one roof.",
  },
  {
    title: "Adaptive Practice Engine",
    desc: "AI-curated daily practice that strengthens your weakest topics.",
  },
  {
    title: "Live + Recorded Library",
    desc: "Unlimited replays, doubt clinics and topic deep-dives 24×7.",
  },
];

export function About() {
  const { openInquiry } = useInquiry();

  return (
    <section id="about" className="section">
      <div className="container-tight grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative" data-reveal>
          {/* photo */}
          <div className="absolute inset-x-6 inset-y-10 -z-10 rounded-[44%] bg-grad-brand opacity-80 blur-2xl" />
          <div className="relative mx-auto max-w-md overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-mint-200 to-brand-100 p-2 shadow-glow dark:from-brand-900/40 dark:to-blue-900/40">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="/image/about-image.jpg"
                alt="Confident student"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 460px, 90vw"
              />
            </div>
          </div>

          <svg
            aria-hidden
            className="absolute -bottom-4 -left-2 hidden h-16 w-16 text-accent-400 sm:block"
            viewBox="0 0 60 60"
            fill="none"
          >
            <path
              d="M5 50 Q30 5 55 50"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div data-reveal data-reveal-delay={100}>
          <span className="section-eyebrow">About Educatin</span>
          <h2 className="section-title mt-4">
            Coaching by{" "}
            <span className="gradient-text">skilled advisors</span> who&apos;ve
            been in your shoes.
          </h2>
          <p className="mt-4 text-ink-600 dark:text-ink-300">
            For 15+ years, Educatin has been the home of India&apos;s most
            ambitious learners. Our mentors are alumni of the very exams you&apos;re
            preparing for — they know the syllabus, the traps and the timing
            tricks that move the needle.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {BULLETS.map((b) => (
              <li
                key={b.title}
                className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-ink-100 dark:bg-ink-900 dark:ring-ink-800"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-emerald-500" />
                <div>
                  <p className="text-sm font-semibold text-ink-900 dark:text-ink-50">
                    {b.title}
                  </p>
                  <p className="mt-1 text-xs text-ink-600 dark:text-ink-300">
                    {b.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openInquiry("hero-counsel")}
              className="btn-primary"
            >
              <PlayCircle className="h-4 w-4" />
              Book Free Demo
            </button>
            <a href="#brochure" className="btn-secondary">
              <Download className="h-4 w-4" />
              Download Brochure
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
