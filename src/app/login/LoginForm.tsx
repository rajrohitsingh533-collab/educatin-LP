"use client";

import Link from "next/link";
import { useState } from "react";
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
} from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { SocialAuthButtons } from "@/components/SocialAuthButtons";
import { loginSchema, type LoginValues } from "@/lib/schemas";

export function LoginForm() {
  const [show, setShow] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: true },
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 900));
  };

  return (
    <AuthShell
      side="login"
      title="Welcome back 👋"
      subtitle="Sign in to continue your prep journey."
      footer={
        <>
          New to Educatin?{" "}
          <Link
            href="/signup"
            className="font-semibold text-brand-700 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      {isSubmitSuccessful ? (
        <SuccessState />
      ) : (
        <>
          <SocialAuthButtons label="Login" />

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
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
              label="Password"
              icon={<Lock className="h-4 w-4" />}
              hint={
                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-brand-700 hover:underline"
                >
                  Forgot password?
                </Link>
              }
              error={errors.password?.message}
            >
              <input
                {...register("password")}
                type={show ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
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

            <label className="flex select-none items-center gap-2 text-sm text-ink-700">
              <input
                {...register("remember")}
                type="checkbox"
                className="h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500"
              />
              Keep me signed in on this device
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full text-base"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing you in…
                </>
              ) : (
                <>
                  Sign in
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
  hint,
  error,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  hint?: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-sm font-medium text-ink-800">{label}</label>
        {hint}
      </div>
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
      <h3 className="text-xl font-bold text-ink-900">You&apos;re signed in.</h3>
      <p className="mt-2 text-sm text-ink-600">
        Redirecting you to your dashboard…
      </p>
      <Link
        href="/"
        className="btn-primary mt-6 inline-flex"
      >
        Go to dashboard
        <ArrowRight className="h-4 w-4" />
      </Link>
    </motion.div>
  );
}
