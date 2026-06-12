"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS } from "@/lib/data";
import { useInquiry } from "@/lib/inquiry-context";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openInquiry } = useInquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "border-b border-mint-200/80 bg-mint-100/95 shadow-[0_8px_30px_-15px_rgba(15,23,42,0.12)] backdrop-blur-xl"
            : "border-b border-transparent bg-mint-100",
        )}
      >
        <div className="container-tight flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-4">
          <Logo />

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-ink-700 transition hover:text-brand-700"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">

            <button
              type="button"
              onClick={() => openInquiry("navbar")}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(16,185,129,0.55)] transition hover:-translate-y-0.5 hover:bg-brand-700 sm:px-5"
            >
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">Enquire Now</span>
              <span className="sm:hidden">Enquire</span>
            </button>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/70 text-ink-800 ring-1 ring-mint-200 transition hover:bg-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink-950/60 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-mint-50 p-6 shadow-2xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white ring-1 ring-mint-200"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav
                className="flex flex-col gap-1 overflow-y-auto"
                aria-label="Mobile"
              >
                {NAV_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-4 py-3 text-base font-semibold text-ink-800 transition hover:bg-mint-100 hover:text-brand-700"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openInquiry("navbar");
                  }}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-3 text-sm font-bold text-white shadow-glow transition hover:bg-brand-700"
                >
                  <Sparkles className="h-4 w-4" />
                  Enquire Now
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
