"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/utils";

export function WhatsAppButton() {
  const [showTip, setShowTip] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowTip(true), 1800);
    const t2 = setTimeout(() => setShowTip(false), 8000);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);

  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-24 right-5 z-40 sm:bottom-8 sm:right-8"
    >
      <span className="absolute inset-0 -z-10 animate-pulse-ring rounded-full bg-emerald-400/40" />
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_15px_40px_-10px_rgba(16,185,129,0.55)] transition-transform group-hover:scale-110">
        <MessageCircle className="h-7 w-7" />
      </span>

      <div
        className={`pointer-events-none absolute bottom-1/2 right-full mr-3 translate-y-1/2 whitespace-nowrap rounded-2xl bg-ink-900 px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 dark:bg-white dark:text-ink-900 ${
          showTip
            ? "translate-x-0 opacity-100"
            : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
        }`}
      >
        Chat With Counselor
        <span className="absolute right-[-4px] top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-ink-900 dark:bg-white" />
      </div>
    </a>
  );
}
