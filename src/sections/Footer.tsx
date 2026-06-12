"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Youtube,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { NAV_LINKS, COURSES } from "@/lib/data";
import { newsletterSchema, type NewsletterValues } from "@/lib/schemas";
import { CONTACT_EMAIL, mailLink, waLink } from "@/lib/utils";

const SOCIALS = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: MessageCircle, href: waLink(), label: "WhatsApp" },
] as const;

export function Footer() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <footer className="relative isolate overflow-hidden border-t border-ink-100 bg-gradient-to-b from-white to-brand-50/40 dark:border-ink-800 dark:from-ink-950 dark:to-brand-950/20">
      <div className="absolute -top-32 left-1/4 -z-10 h-72 w-72 rounded-full bg-brand-300/20 blur-3xl" />
      <div className="absolute -bottom-32 right-1/4 -z-10 h-72 w-72 rounded-full bg-accent-300/20 blur-3xl" />

      <div className="container-tight py-16">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* brand */}
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-600 dark:text-ink-300">
              India&apos;s most trusted coaching institute — built by toppers,
              loved by students, recommended by parents.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {SOCIALS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-2xl bg-white ring-1 ring-ink-200 transition hover:bg-grad-brand hover:text-white hover:ring-transparent dark:bg-ink-900 dark:ring-ink-800"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* quick links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-ink-50">
              Quick links
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-ink-600 transition hover:text-brand-700 dark:text-ink-300 dark:hover:text-brand-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* courses */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-ink-50">
              Courses
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {COURSES.slice(0, 7).map((c) => (
                <li key={c.slug}>
                  <a
                    href={`#courses`}
                    className="text-ink-600 transition hover:text-brand-700 dark:text-ink-300 dark:hover:text-brand-300"
                  >
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* newsletter */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-ink-50">
              Stay in the loop
            </h4>
            <p className="mt-3 text-sm text-ink-600 dark:text-ink-300">
              Weekly tips, strategy notes & batch openings — straight to your
              inbox. No spam.
            </p>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3">
              <div className="flex items-center gap-2 rounded-full bg-white p-1.5 shadow-soft ring-1 ring-ink-200 dark:bg-ink-900 dark:ring-ink-700">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ink-50 text-ink-500 dark:bg-ink-800">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  {...register("email")}
                  className="w-full bg-transparent text-sm placeholder-ink-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-label="Subscribe"
                  className="grid h-9 w-9 place-items-center rounded-full bg-grad-brand text-white shadow-glow transition hover:scale-105 disabled:opacity-50"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {errors.email?.message && (
                <p className="text-xs text-rose-500">{errors.email.message}</p>
              )}
              {sent && (
                <p className="inline-flex items-center gap-1.5 text-xs text-emerald-600">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Subscribed! Check your inbox.
                </p>
              )}
            </form>
            <p className="mt-4 text-xs text-ink-500">
              Or reach us at{" "}
              <a
                href={mailLink()}
                className="font-semibold text-brand-700 hover:underline dark:text-brand-300"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink-100 pt-6 text-xs text-ink-500 sm:flex-row dark:border-ink-800">
          <p>
            © {new Date().getFullYear()} Educatin Learning Pvt. Ltd. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-brand-700">
              Privacy
            </a>
            <a href="#terms" className="hover:text-brand-700">
              Terms
            </a>
            <a href="#refund" className="hover:text-brand-700">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
