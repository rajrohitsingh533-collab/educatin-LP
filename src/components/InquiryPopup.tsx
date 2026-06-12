"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { inquirySchema, type InquiryValues } from "@/lib/schemas";
import { useInquiry } from "@/lib/inquiry-context";
import { COURSES } from "@/lib/data";

export function InquiryPopup() {
  const router = useRouter();
  const { open, closeInquiry, preset } = useInquiry();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    setValue,
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      course: preset?.course ?? "",
      mode: "online",
      message: "",
    },
  });

  useEffect(() => {
    if (open && preset?.course) setValue("course", preset.course);
  }, [open, preset, setValue]);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => reset(), 200);
      return () => clearTimeout(t);
    }
  }, [open, reset]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeInquiry();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, closeInquiry]);

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1100));
    closeInquiry();
    router.push("/thank-you");
  };

  return (
    <AnimatePresence>

      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-modal="true"
          role="dialog"
          aria-labelledby="inquiry-title"
        >
          <motion.div
            className="absolute inset-0 bg-ink-950/70 backdrop-blur-md"
            onClick={closeInquiry}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 240, damping: 24 }}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-t-3xl bg-white shadow-2xl ring-1 ring-ink-200 sm:rounded-3xl dark:bg-ink-900 dark:ring-ink-700"
          >
            <div className="grid sm:grid-cols-[1.05fr_1fr]">
              {/* Left panel — promo */}
              <div className="relative hidden overflow-hidden bg-grad-brand p-8 text-white sm:block">
                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
                <div className="absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-accent-400/30 blur-3xl" />
                <div className="relative space-y-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                    <Sparkles className="h-3.5 w-3.5" />
                    Free 1-on-1 Counseling
                  </div>
                  <h3 className="text-3xl font-bold leading-tight">
                    Start your journey to a top rank.
                  </h3>
                  <p className="text-white/85">
                    Tell us your goal. We&apos;ll match you with the right batch,
                    mentor and study plan within 24 hours.
                  </p>
                  <ul className="space-y-3 text-sm">
                    {[
                      "Personalized course recommendation",
                      "Fee + scholarship eligibility check",
                      "Demo class invite — online or centre",
                      "No spam. Zero obligation.",
                    ].map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-emerald-300" />
                        <span className="text-white/90">{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur">
                    <ShieldCheck className="h-5 w-5 text-emerald-300" />
                    <p className="text-xs text-white/80">
                      Your details are end-to-end encrypted. We never share them.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right panel — form */}
              <div className="relative p-6 sm:p-8">
                <button
                  type="button"
                  onClick={closeInquiry}
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink-100 text-ink-700 transition hover:bg-ink-200 dark:bg-ink-800 dark:text-ink-200 dark:hover:bg-ink-700"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>

                {!isSubmitSuccessful ? (
                  <>
                    <h2
                      id="inquiry-title"
                      className="text-2xl font-bold text-ink-900 dark:text-ink-50"
                    >
                      Get a free counselling call
                    </h2>
                    <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
                      Fill in your details — we&apos;ll call you in under 4
                      hours.
                    </p>

                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      className="mt-6 space-y-4"
                      noValidate
                    >
                      <Field
                        label="Full Name"
                        icon={<User className="h-4 w-4" />}
                        error={errors.name?.message}
                      >
                        <input
                          {...register("name")}
                          className="input pl-10"
                          placeholder="e.g. Aarav Mehta"
                          autoComplete="name"
                        />
                      </Field>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                          label="Mobile"
                          icon={<Phone className="h-4 w-4" />}
                          error={errors.phone?.message}
                        >
                          <input
                            {...register("phone")}
                            className="input pl-10"
                            placeholder="+91 98765 43210"
                            inputMode="tel"
                            autoComplete="tel"
                          />
                        </Field>

                        <Field
                          label="Email"
                          icon={<Mail className="h-4 w-4" />}
                          error={errors.email?.message}
                        >
                          <input
                            {...register("email")}
                            className="input pl-10"
                            placeholder="you@example.com"
                            type="email"
                            autoComplete="email"
                          />
                        </Field>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="label" htmlFor="course">
                            Course Interested In
                          </label>
                          <select
                            id="course"
                            {...register("course")}
                            className="input appearance-none"
                          >
                            <option value="">Select a course</option>
                            {COURSES.map((c) => (
                              <option key={c.slug} value={c.title}>
                                {c.title}
                              </option>
                            ))}
                          </select>
                          {errors.course?.message && (
                            <p className="mt-1 text-xs text-rose-500">
                              {errors.course.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="label">Learning Mode</label>
                          <div
                            role="radiogroup"
                            className="grid grid-cols-3 gap-1 rounded-2xl bg-ink-100 p-1 dark:bg-ink-800"
                          >
                            {(["online", "offline", "hybrid"] as const).map(
                              (m) => (
                                <label
                                  key={m}
                                  className="flex cursor-pointer items-center justify-center rounded-xl px-2 py-2 text-xs font-semibold capitalize text-ink-600 transition has-[:checked]:bg-white has-[:checked]:text-brand-700 has-[:checked]:shadow-sm dark:text-ink-300 dark:has-[:checked]:bg-ink-900 dark:has-[:checked]:text-brand-300"
                                >
                                  <input
                                    {...register("mode")}
                                    type="radio"
                                    value={m}
                                    className="sr-only"
                                  />
                                  {m}
                                </label>
                              ),
                            )}
                          </div>
                          {errors.mode?.message && (
                            <p className="mt-1 text-xs text-rose-500">
                              {errors.mode.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <Field
                        label="Message (optional)"
                        icon={<MessageSquare className="h-4 w-4" />}
                        error={errors.message?.message}
                      >
                        <textarea
                          {...register("message")}
                          rows={3}
                          className="input resize-none pl-10 pt-3"
                          placeholder="Tell us what you'd like to know…"
                        />
                      </Field>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Submitting…
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4" />
                            Request Free Counseling
                          </>
                        )}
                      </button>
                      <p className="text-center text-xs text-ink-500">
                        By submitting, you agree to our terms. We&apos;ll never
                        spam you.
                      </p>
                    </form>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex h-full flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="relative mb-5">
                      <div className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-400/40" />
                      <div className="relative grid h-20 w-20 place-items-center rounded-full bg-emerald-500 text-white shadow-lg">
                        <CheckCircle2 className="h-10 w-10" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-ink-900 dark:text-ink-50">
                      You&apos;re in! 🎉
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-ink-600 dark:text-ink-300">
                      Our counselor will call you within 4 hours. Watch your
                      phone — and check WhatsApp for your prep kit.
                    </p>
                    <button
                      type="button"
                      onClick={closeInquiry}
                      className="btn-secondary mt-6"
                    >
                      Close
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  icon,
  error,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-400">
            {icon}
          </span>
        )}
        {children}
      </div>
      {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
    </div>
  );
}
