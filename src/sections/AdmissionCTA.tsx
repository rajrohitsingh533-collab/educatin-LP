"use client";

import { motion } from "framer-motion";
import { CalendarClock, Flame, MessageCircle, Sparkles } from "lucide-react";
import { useInquiry } from "@/lib/inquiry-context";
import { waLink } from "@/lib/utils";

export function AdmissionCTA() {
  const { openInquiry } = useInquiry();

  return (
    <section className="section">
      <div className="container-tight">
        <motion.div
          data-reveal
          className="relative isolate overflow-hidden rounded-[2.5rem] bg-grad-brand p-1 shadow-glow"
        >
          <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-6 py-12 sm:px-12 sm:py-16">
            {/* decorative */}
            <div className="absolute -right-20 -top-16 h-72 w-72 rounded-full bg-accent-400/40 blur-3xl" />
            <div className="absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-pink-400/30 blur-3xl" />
            <div className="absolute inset-0 grid-bg opacity-10" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div className="text-white">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur">
                  <Flame className="h-3.5 w-3.5 text-accent-300" />
                  Limited Seats Available
                </div>
                <h2 className="mt-5 text-balance text-3xl font-extrabold leading-tight sm:text-5xl">
                  Admissions Open For{" "}
                  <span className="bg-gradient-to-r from-amber-200 to-pink-200 bg-clip-text text-transparent">
                    New Batch
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">
                  Book your free demo, get a personalized plan, and secure your
                  scholarship today. New batches start{" "}
                  <span className="font-semibold text-white">15th June</span>.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openInquiry("admission-cta")}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    <Sparkles className="h-4 w-4" />
                    Book Free Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => openInquiry("admission-cta")}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-white/20"
                  >
                    <CalendarClock className="h-4 w-4" />
                    Get Free Counseling
                  </button>
                  <a
                    href={waLink("I'd like to book a demo class.")}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-600"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* right card */}
              <div className="relative" data-reveal data-reveal-delay={150}>
                <div className="glass-card relative space-y-4 rounded-3xl bg-white/10 p-6 text-white ring-1 ring-white/20">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                      This week only
                    </p>
                    <span className="rounded-full bg-accent-400 px-2 py-0.5 text-[10px] font-bold text-ink-900">
                      LIVE
                    </span>
                  </div>
                  <p className="text-4xl font-extrabold">
                    Up to{" "}
                    <span className="bg-gradient-to-r from-amber-200 to-pink-200 bg-clip-text text-transparent">
                      100% Scholarship
                    </span>
                  </p>
                  <ul className="space-y-2 text-sm text-white/85">
                    <li>• Merit-based, instant result</li>
                    <li>• 30-minute online test</li>
                    <li>• Valid across all programs</li>
                  </ul>
                  <button
                    type="button"
                    onClick={() => openInquiry("admission-cta")}
                    className="w-full rounded-2xl bg-white px-4 py-3 text-sm font-bold text-brand-700 transition hover:bg-amber-100"
                  >
                    Take Scholarship Test
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
