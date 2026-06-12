"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HelpCircle, Plus, Search } from "lucide-react";
import { FAQS } from "@/lib/data";

export function FAQ() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return FAQS;
    return FAQS.filter(
      (f) =>
        f.q.toLowerCase().includes(term) || f.a.toLowerCase().includes(term),
    );
  }, [q]);

  return (
    <section className="section">
      <div className="container-tight grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div data-reveal>
          <span className="section-eyebrow">
            <HelpCircle className="h-3.5 w-3.5" />
            FAQs
          </span>
          <h2 className="section-title mt-4">
            Got questions? <span className="gradient-text">We&apos;ve got you.</span>
          </h2>
          <p className="mt-4 text-ink-600 dark:text-ink-300">
            Everything you need to know about admissions, fees, mode of
            learning and faculty support.
          </p>

          <div className="mt-6 flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-soft ring-1 ring-ink-100 dark:bg-ink-900 dark:ring-ink-800">
            <Search className="h-4 w-4 text-ink-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search FAQs…"
              className="w-full bg-transparent text-sm placeholder-ink-400 focus:outline-none"
              aria-label="Search FAQs"
            />
          </div>
        </div>

        <div className="space-y-3" data-reveal data-reveal-delay={100}>
          {filtered.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-ink-100 dark:bg-ink-900 dark:ring-ink-800"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-ink-900 dark:text-ink-50">
                    {item.q}
                  </span>
                  <span
                    className={`grid h-9 w-9 flex-none place-items-center rounded-full transition ${isOpen ? "rotate-45 bg-grad-brand text-white" : "bg-ink-50 text-ink-700 dark:bg-ink-800 dark:text-ink-200"}`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-sm leading-relaxed text-ink-700 dark:text-ink-300">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="rounded-3xl bg-ink-50 p-10 text-center text-sm text-ink-600 dark:bg-ink-900 dark:text-ink-300">
              No FAQs matched <span className="font-semibold">“{q}”</span>.
              Try “fees”, “online” or “refund”.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
