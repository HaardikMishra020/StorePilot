"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

import { authApi } from "@/lib/api";
import { saveAuth } from "@/lib/auth";

import {
  Store,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const schema = z
  .object({
    firm_name: z.string().min(1, "Firm name is required"),
    name: z.string().min(1, "Your name is required"),
    email: z.string().email("Invalid email"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(/[a-zA-Z]/, "Password must contain at least one letter"),
    confirm_password: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const qc = useQueryClient();

  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);

    try {
      const res = await authApi.register({
        firm_name: data.firm_name,
        name: data.name,
        email: data.email,
        password: data.password,
      });

      qc.clear();

      saveAuth(res.access_token, res.user);

      const firm = res.user.organization?.name || res.user.name;

      toast.success(`Welcome to ${firm}!`);

      router.push("/dashboard");
    } catch (err: unknown) {
      const msg =
        (err as {
          response?: {
            data?: {
              detail?: string;
            };
          };
        })?.response?.data?.detail || "Registration failed";

      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-white via-brand-50 to-brand-100 px-6 py-10">

      {/* Decorative background */}

      <div className="absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-brand-200/40 blur-3xl" />

      <div className="absolute bottom-[-100px] right-[-80px] h-[360px] w-[360px] rounded-full bg-brand-300/30 blur-3xl" />

      <div className="relative z-10 w-full max-w-lg">

        {/* Header */}

        <div className="mb-8 text-center">

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-xl shadow-brand-600/25 ring-8 ring-brand-100">

            <Store className="text-white" size={34} />

          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
            StorePilot
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
            Create your workspace and start managing inventory, billing and
            business operations in minutes.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">

            <span className="rounded-full border border-brand-100 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur">
              Inventory
            </span>

            <span className="rounded-full border border-brand-100 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur">
              Billing
            </span>

            <span className="rounded-full border border-brand-100 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur">
              Cloud Sync
            </span>

          </div>

        </div>

        {/* Card */}

        <div className="rounded-3xl border border-white/70 bg-white/85 p-8 shadow-2xl backdrop-blur-xl">

          <div className="mb-8">

            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">

              <Sparkles size={14} />

              Get Started

            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Create your StorePilot account
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Set up your business workspace and start using StorePilot today.
            </p>

          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >
                        {/* Firm Name */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Firm Name
              </label>

              <input
                type="text"
                {...register("firm_name")}
                placeholder="e.g. Acme Traders"
                autoComplete="organization"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"
              />

              {errors.firm_name && (
                <p className="mt-2 text-xs font-medium text-red-500">
                  {errors.firm_name.message}
                </p>
              )}
            </div>

            {/* Owner Name */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Your Name
              </label>

              <input
                type="text"
                {...register("name")}
                placeholder="John Doe"
                autoComplete="name"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"
              />

              {errors.name && (
                <p className="mt-2 text-xs font-medium text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                {...register("email")}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"
              />

              {errors.email && (
                <p className="mt-2 text-xs font-medium text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPw ? "text" : "password"}
                  {...register("password")}
                  placeholder="Minimum 8 characters"
                  autoComplete="new-password"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 pr-12 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                >
                  {showPw ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

              {errors.password && (
                <p className="mt-2 text-xs font-medium text-red-500">
                  {errors.password.message}
                </p>
              )}

              <p className="mt-2 text-xs text-slate-400">
                Use at least 8 characters with letters and numbers.
              </p>

            </div>

            {/* Confirm Password */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Confirm Password
              </label>

              <div className="relative">

                <input
                  type={showConfirmPw ? "text" : "password"}
                  {...register("confirm_password")}
                  placeholder="Repeat your password"
                  autoComplete="new-password"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 pr-12 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPw(!showConfirmPw)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                >
                  {showConfirmPw ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

              {errors.confirm_password && (
                <p className="mt-2 text-xs font-medium text-red-500">
                  {errors.confirm_password.message}
                </p>
              )}
            </div>
                        {/* Create Account Button */}

            <button
              type="submit"
              disabled={loading}
              className="group mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-600/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <svg
                    className="h-5 w-5 animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-20"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />

                    <path
                      className="opacity-100"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4A4 4 0 008 12H4z"
                    />
                  </svg>

                  Creating account...
                </>
              ) : (
                <>
                  Create Account

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>

            {/* Divider */}

            <div className="relative py-2">

              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>

              <div className="relative flex justify-center">

                <span className="bg-white px-4 text-xs font-medium uppercase tracking-wider text-slate-400">
                  Already have an account?
                </span>

              </div>

            </div>

            <Link
              href="/login"
              className="group flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
            >
              Sign In

              <ArrowRight
                size={17}
                className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </form>

          {/* Security */}

          <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50/70 p-4">

            <div className="flex items-start gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">

                <ShieldCheck
                  size={20}
                  className="text-brand-600"
                />

              </div>

              <div>

                <h3 className="text-sm font-semibold text-slate-800">
                  Secure & Private
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Your data is securely encrypted and only accessible to your
                  organization.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-8 text-center">

          <p className="text-sm text-slate-500">
            Already trusted by growing businesses.
          </p>

          <p className="mt-2 text-xs text-slate-400">
            StorePilot © {new Date().getFullYear()}
          </p>

        </div>

      </div>

    </main>
  );
}