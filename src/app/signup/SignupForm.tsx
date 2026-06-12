"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Phone,
  User,
} from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { SocialAuthButtons } from "@/components/SocialAuthButtons";
import { signupSchema, type SignupValues } from "@/lib/schemas";
import { cn } from "@/lib/utils";

export function SignupForm() {
  const [show, setShow] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirm: "",
      terms: undefined as unknown as true,
    },
  });

  const pwd = watch("password") ?? "";
  const strength = useMemo(() => scorePassword(pwd), [pwd]);

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1100));
  };

  return (
    <AuthShell
      side="signup"
      title="Create your account"
      subtitle="Two minutes to set up — a lifetime to use."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-brand-700 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      {isSubmitSuccessful ? (
        <SuccessState />
      ) : (
        <>
          <SocialAuthButtons label="Sign up" />

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <Field
              label="Full Name"
              icon={<User className="h-4 w-4" />}
              error={errors.name?.message}
            >
              <input
                {...register("name")}
                autoComplete="name"
                placeholder="e.g. Aarav Mehta"
                className="input pl-10"
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Email"
                icon={<Mail className="h-4 w-4" />}
                error={errors.email?.message}
              >
                <input
                  {...register("email")}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="input pl-10"
                />
              </Field>

              <Field
                label="Mobile"
                icon={<Phone className="h-4 w-4" />}
                error={errors.phone?.message}
              >
                <input
                  {...register("phone")}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  className="input pl-10"
                />
              </Field>
            </div>

            <Field
              label="Password"
              icon={<Lock className="h-4 w-4" />}
              error={errors.password?.message}
            >
              <input
                {...register("password")}
                type={show ? "text" : "password"}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                className="input pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700"
              >
                {show ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </Field>

            {pwd.length > 0 && <StrengthMeter score={strength} />}

            <Field
              label="Confirm Password"
              icon={<Lock className="h-4 w-4" />}
              error={errors.confirm?.message}
            >
              <input
                {...register("confirm")}
                type={show ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                className="input pl-10"
              />
            </Field>

            <label className="flex select-none items-start gap-2 text-sm text-ink-700">
              <input
                {...register("terms")}
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500"
              />
              <span>
                I agree to the{" "}
                <a
                  href="#terms"
                  className="font-semibold text-brand-700 hover:underline"
                >
                  terms
                </a>{" "}
                and{" "}
                <a
                  href="#privacy"
                  className="font-semibold text-brand-700 hover:underline"
                >
                  privacy policy
                </a>
                .
              </span>
            </label>
            {errors.terms?.message && (
              <p className="-mt-3 text-xs text-rose-500">
                {errors.terms.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full text-base"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating your account…
                </>
              ) : (
                <>
                  Create account
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </>
      )}
    </AuthShell>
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
      <label className="mb-1.5 block text-sm font-medium text-ink-800">
        {label}
      </label>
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

function scorePassword(p: string) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p) || p.length >= 12) s++;
  return s;
}

function StrengthMeter({ score }: { score: number }) {
  const labels = ["Too weak", "Weak", "Okay", "Strong", "Excellent"];
  const colors = [
    "bg-rose-400",
    "bg-orange-400",
    "bg-amber-400",
    "bg-emerald-400",
    "bg-emerald-500",
  ];
  return (
    <div>
      <div className="flex gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn(
              "h-1.5 flex-1 rounded-full bg-ink-100 transition",
              i < score && colors[score],
            )}
          />
        ))}
      </div>
      <p className="mt-1 text-xs text-ink-500">
        Strength: <span className="font-semibold">{labels[score]}</span>
      </p>
    </div>
  );
}

function SuccessState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl bg-emerald-50 p-8 text-center ring-1 ring-emerald-200"
    >
      <div className="relative mx-auto mb-4 grid h-16 w-16 place-items-center">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-400/40" />
        <span className="relative grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-white shadow-lg">
          <CheckCircle2 className="h-8 w-8" />
        </span>
      </div>
      <h3 className="text-xl font-bold text-ink-900">
        Account created 🎉
      </h3>
      <p className="mt-2 text-sm text-ink-600">
        We&apos;ve sent a verification email. Check your inbox to activate your
        account.
      </p>
      <Link href="/login" className="btn-primary mt-6 inline-flex">
        Continue to login
        <ArrowRight className="h-4 w-4" />
      </Link>
    </motion.div>
  );
}
