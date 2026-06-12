import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { Logo } from "./Logo";

type Props = {
  side: "login" | "signup";
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
};

const PERKS: Record<Props["side"], string[]> = {
  login: [
    "Pick up exactly where you left off",
    "Continue your mock tests & doubt history",
    "Sync across mobile, tablet and desktop",
  ],
  signup: [
    "Free demo classes — online or at centre",
    "Personalized study plan within 24 hours",
    "Instant scholarship eligibility test",
  ],
};

export function AuthShell({ side, title, subtitle, children, footer }: Props) {
  const perks = PERKS[side];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white">
      {/* mobile header */}
      <header className="container-tight flex items-center justify-between py-5 lg:hidden">
        <Logo />
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full bg-ink-50 px-3 py-1.5 text-xs font-semibold text-ink-700 hover:bg-ink-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Home
        </Link>
      </header>

      <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl gap-0 px-4 pb-12 sm:px-6 lg:min-h-screen lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-10">
        {/* Brand panel */}
        <aside className="relative hidden overflow-hidden rounded-[2.5rem] bg-grad-brand text-white shadow-glow lg:flex lg:flex-col lg:justify-between lg:p-10">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute -bottom-16 -left-20 h-72 w-72 rounded-full bg-accent-400/30 blur-3xl" />
          <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:24px_24px]" />

          <div className="relative">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-white/90 transition hover:text-white"
              aria-label="Back to home"
            >
              <Logo invert />
            </Link>
            <div className="mt-10 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              {side === "login"
                ? "Welcome back, learner"
                : "Start your prep journey"}
            </div>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight">
              {side === "login" ? (
                <>
                  Your goal is{" "}
                  <span className="bg-gradient-to-r from-amber-200 to-pink-200 bg-clip-text text-transparent">
                    one login away.
                  </span>
                </>
              ) : (
                <>
                  Join 25,000+{" "}
                  <span className="bg-gradient-to-r from-amber-200 to-pink-200 bg-clip-text text-transparent">
                    ambitious learners.
                  </span>
                </>
              )}
            </h2>
            <p className="mt-3 max-w-md text-white/85">
              {side === "login"
                ? "Mock tests, mentor chats, dashboards — pick up right where you left off."
                : "Create your free account and unlock demo classes, scholarships and a personalized study plan."}
            </p>

            <ul className="mt-8 space-y-3">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-emerald-300" />
                  <span className="text-white/90">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-10 flex items-center gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur">
            <ShieldCheck className="h-6 w-6 flex-none text-emerald-300" />
            <p className="text-xs text-white/85">
              Bank-grade encryption. Your data never leaves our servers. We
              don&apos;t sell or share — period.
            </p>
          </div>
        </aside>

        {/* Form panel */}
        <section className="relative flex flex-col justify-center">
          <div className="absolute -top-10 right-0 -z-10 h-56 w-56 rounded-full bg-brand-200/40 blur-3xl lg:hidden" />
          <div className="absolute bottom-0 left-0 -z-10 h-56 w-56 rounded-full bg-accent-200/40 blur-3xl lg:hidden" />

          <div className="mx-auto w-full max-w-md">
            <h1 className="text-balance text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-ink-600 sm:text-base">{subtitle}</p>

            <div className="mt-8">{children}</div>

            <p className="mt-8 text-center text-sm text-ink-600">{footer}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
