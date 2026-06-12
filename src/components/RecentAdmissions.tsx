"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";

type Item = { name: string; city: string; course: string; ago: string };

const ITEMS: Item[] = [
  { name: "Ananya R.", city: "Bengaluru", course: "JEE Advanced", ago: "2 min ago" },
  { name: "Rohan M.", city: "Mumbai", course: "NEET Dropper", ago: "6 min ago" },
  { name: "Sneha P.", city: "Delhi", course: "UPSC Foundation", ago: "12 min ago" },
  { name: "Karthik V.", city: "Chennai", course: "Banking PO", ago: "18 min ago" },
  { name: "Diya S.", city: "Kolkata", course: "CUET", ago: "23 min ago" },
  { name: "Aman K.", city: "Patna", course: "SSC CGL", ago: "28 min ago" },
];

export function RecentAdmissions() {
  const [idx, setIdx] = useState(-1);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (closed) return;
    const start = setTimeout(() => setIdx(0), 4000);
    return () => clearTimeout(start);
  }, [closed]);

  useEffect(() => {
    if (closed || idx < 0) return;
    const hide = setTimeout(() => setIdx(-1), 5000);
    const next = setTimeout(
      () => setIdx((i) => (i + 1) % ITEMS.length),
      10000,
    );
    return () => {
      clearTimeout(hide);
      clearTimeout(next);
    };
  }, [idx, closed]);

  if (closed) return null;
  const cur = idx >= 0 ? ITEMS[idx] : null;

  return (
    <div className="pointer-events-none fixed bottom-24 left-3 z-30 sm:bottom-8 sm:left-6">
      <AnimatePresence>
        {cur && (
          <motion.div
            key={idx}
            initial={{ y: 16, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            className="pointer-events-auto flex max-w-xs items-center gap-3 rounded-2xl bg-white/95 p-3 shadow-card ring-1 ring-ink-100 backdrop-blur-xl dark:bg-ink-900/95 dark:ring-ink-800"
          >
            <span className="grid h-10 w-10 flex-none place-items-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-900/60">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-ink-900 dark:text-ink-50">
                {cur.name} from {cur.city}
              </p>
              <p className="truncate text-xs text-ink-600 dark:text-ink-300">
                Enrolled in <span className="font-medium">{cur.course}</span>
              </p>
              <p className="text-[10px] font-medium uppercase tracking-wide text-ink-400">
                {cur.ago}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setClosed(true)}
              aria-label="Dismiss"
              className="grid h-7 w-7 flex-none place-items-center rounded-full text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
