"use client";

import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { telLink, waLink } from "@/lib/utils";
import { useInquiry } from "@/lib/inquiry-context";

export function MobileStickyBar() {
  const { openInquiry } = useInquiry();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-white/95 px-3 py-2 backdrop-blur-xl sm:hidden dark:border-ink-800 dark:bg-ink-950/95">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={telLink()}
          className="flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-emerald-50 py-2 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <a
          href={waLink()}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-green-500 py-2 text-xs font-bold text-white shadow-soft"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openInquiry("mobile-bar")}
          className="flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-grad-brand py-2 text-xs font-bold text-white shadow-glow"
        >
          <Sparkles className="h-4 w-4" />
          Enquire
        </button>
      </div>
    </div>
  );
}
