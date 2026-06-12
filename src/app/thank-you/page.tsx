import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  mailLink,
  telLink,
  waLink,
} from "@/lib/utils";

export const metadata: Metadata = {
  title: "Thank You",
  description:
    "Your inquiry has been received — our counselor will reach out within 4 hours.",
  robots: { index: false, follow: true },
};

const STEPS = [
  {
    icon: Phone,
    title: "Counselor will call you",
    desc: "Expect a call from our admissions team within the next 4 hours.",
    tone: "from-brand-500 to-brand-700",
  },
  {
    icon: Mail,
    title: "Confirmation email",
    desc: "We've sent a copy of your inquiry + prep kit to your inbox.",
    tone: "from-accent-500 to-accent-600",
  },
  {
    icon: Sparkles,
    title: "Personalized plan",
    desc: "Get a custom study plan, batch options & scholarship eligibility.",
    tone: "from-emerald-500 to-teal-600",
  },
];

export default function ThankYouPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-mint-100">
      {/* mesh + soft blobs */}
      <div className="absolute inset-0 -z-10 bg-grad-mesh opacity-60" />
      <div className="absolute -left-24 top-32 -z-10 h-72 w-72 rounded-full bg-brand-300/30 blur-3xl" />
      <div className="absolute -right-20 top-10 -z-10 h-80 w-80 rounded-full bg-accent-300/30 blur-3xl" />

      {/* minimal header */}
      <header className="container-tight flex items-center justify-between py-5">
        <Logo />
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-700 ring-1 ring-mint-200 transition hover:bg-mint-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Home
        </Link>
      </header>

      <main className="container-tight pb-20 pt-6 sm:pt-12">
        {/* Hero confirmation */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="relative mx-auto grid h-24 w-24 place-items-center sm:h-28 sm:w-28">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-400/40" />
            <span className="absolute inset-2 animate-pulse-ring rounded-full bg-emerald-400/30 [animation-delay:400ms]" />
            <span className="relative grid h-24 w-24 place-items-center rounded-full bg-grad-brand text-white shadow-glow sm:h-28 sm:w-28">
              <CheckCircle2 className="h-12 w-12 sm:h-14 sm:w-14" />
            </span>
          </div>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            Inquiry received
          </div>

          <h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            Thank you!{" "}
            <span className="relative inline-block">
              <span className="text-brand-700">We&apos;ve got it.</span>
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
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-base text-ink-600 sm:text-lg">
            Your inquiry has been recorded. A counselor will reach out within{" "}
            <span className="inline-flex items-center gap-1 font-semibold text-ink-900">
              <Clock className="h-4 w-4 text-brand-600" />4 hours
            </span>{" "}
            to help you pick the right batch, mode and scholarship.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={waLink("Hi! I just filled out the inquiry form.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_15px_40px_-10px_rgba(16,185,129,0.55)] transition hover:-translate-y-0.5 hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-ink-900 ring-1 ring-ink-200 transition hover:-translate-y-0.5 hover:bg-mint-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </section>

        {/* What happens next */}
        <section className="mx-auto mt-16 max-w-5xl">
          <h2 className="text-center text-sm font-bold uppercase tracking-[0.2em] text-ink-500">
            What happens next
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-card ring-1 ring-mint-200 transition hover:-translate-y-1 hover:shadow-glow"
                >
                  <span className="absolute -right-8 -top-8 grid h-20 w-20 place-items-center rounded-full bg-mint-50 text-3xl font-extrabold text-brand-300/70">
                    {i + 1}
                  </span>
                  <div
                    className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-soft ${s.tone}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-ink-900">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact / reassurance */}
        <section className="mx-auto mt-12 max-w-3xl rounded-3xl bg-white p-6 shadow-card ring-1 ring-mint-200 sm:p-8">
          <p className="text-center text-sm font-semibold uppercase tracking-wider text-ink-500">
            Can&apos;t wait? Reach us directly
          </p>
          <div className="mt-4 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
            <a
              href={telLink()}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-800 transition hover:text-brand-700"
            >
              <Phone className="h-4 w-4 text-brand-600" />
              {CONTACT_PHONE}
            </a>
            <span className="hidden h-4 w-px bg-ink-200 sm:block" />
            <a
              href={mailLink()}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-800 transition hover:text-brand-700"
            >
              <Mail className="h-4 w-4 text-brand-600" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
