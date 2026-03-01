"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth";

export default function RegisterPage() {
  const router = useRouter();
  const { register, user } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "owner">("customer");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) {
    router.replace(user.role === "owner" ? "/dashboard" : "/account");
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!agreed) {
      setError("Please agree to the terms.");
      return;
    }
    setLoading(true);
    try {
      const result = await register({
        password,
        name: `${firstName} ${lastName}`.trim(),
        email,
        role,
      });
      if (result.success) {
        router.push(result.role === "owner" ? "/dashboard" : "/account");
      } else {
        setError(result.error ?? "Registration failed");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 text-primary mb-6">
              <span
                className="material-symbols-outlined text-4xl"
                aria-hidden="true">
                account_balance
              </span>
              <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                Venuu
              </span>
            </div>
            <h1 className="text-2xl font-extrabold mb-2">
              Create your account
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Join thousands of event organizers finding perfect venues.
            </p>
          </div>

          <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-8 shadow-lg shadow-slate-200/50 dark:shadow-none">
            {/* Social login */}
            <div className="space-y-3 mb-6">
              <button className="w-full flex items-center justify-center gap-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <span
                  className="material-symbols-outlined text-xl"
                  aria-hidden="true">
                  g_mobiledata
                </span>
                Continue with Google
              </button>
              <button className="w-full flex items-center justify-center gap-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <span
                  className="material-symbols-outlined text-xl"
                  aria-hidden="true">
                  smartphone
                </span>
                Continue with Apple
              </button>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-slate-200 dark:bg-white/10" />
              <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">
                or
              </span>
              <div className="flex-1 h-px bg-slate-200 dark:bg-white/10" />
            </div>

            {/* Email register */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-red-500 text-lg"
                    aria-hidden="true">
                    error
                  </span>
                  <span className="text-sm text-red-700 dark:text-red-400 font-medium">
                    {error}
                  </span>
                </div>
              )}

              {/* Role selector */}
              <div>
                <label className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-2">
                  I want to
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole("customer")}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-semibold transition-all ${role === "customer" ? "border-primary bg-primary/5 text-primary ring-2 ring-primary/20" : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5"}`}>
                    <span
                      className="material-symbols-outlined text-lg"
                      aria-hidden="true">
                      search
                    </span>
                    Book venues
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("owner")}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-semibold transition-all ${role === "owner" ? "border-primary bg-primary/5 text-primary ring-2 ring-primary/20" : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5"}`}>
                    <span
                      className="material-symbols-outlined text-lg"
                      aria-hidden="true">
                      storefront
                    </span>
                    List my venue
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="reg-first"
                    className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1.5">
                    First name
                  </label>
                  <input
                    id="reg-first"
                    type="text"
                    placeholder="Anna"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-last"
                    className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1.5">
                    Last name
                  </label>
                  <input
                    id="reg-last"
                    type="text"
                    placeholder="Lindqvist"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="reg-email"
                  className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1.5">
                  Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label
                  htmlFor="reg-password"
                  className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1.5">
                  Password
                </label>
                <input
                  id="reg-password"
                  type="password"
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>

              <div className="flex items-start gap-3 pt-1">
                <input
                  id="reg-terms"
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 size-4 rounded accent-primary"
                />
                <label
                  htmlFor="reg-terms"
                  className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  I agree to the{" "}
                  <Link href="#" className="text-primary font-semibold">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="#" className="text-primary font-semibold">
                    Privacy Policy
                  </Link>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed">
                {loading ? "Creating account…" : "Create account"}
              </button>
            </form>
          </div>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-primary font-semibold hover:text-primary/80 transition-colors">
              Log in
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
