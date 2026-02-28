"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const { login, user } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // If already logged in, redirect based on role
  if (user) {
    router.replace(user.role === "owner" ? "/dashboard" : "/account");
    return null;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const result = login(username, password);
    if (result.success) {
      router.push(result.role === "owner" ? "/dashboard" : "/account");
    } else {
      setError(result.error ?? "Login failed");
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
            <h1 className="text-2xl font-extrabold mb-2">Welcome back</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Sign in to manage your venues, bookings and more.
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

            {/* Error */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 mb-4 flex items-center gap-2">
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

            {/* Login form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="login-username"
                  className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1.5">
                  Username
                </label>
                <input
                  id="login-username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="login-password"
                    className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                    Password
                  </label>
                  <Link
                    href="#"
                    className="text-xs text-primary font-semibold hover:text-primary/80 transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
                Sign in
              </button>
            </form>

            {/* Demo hints */}
            <div className="mt-4 p-3 bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/20 space-y-1.5">
              <p className="text-xs text-slate-600 dark:text-slate-400 text-center">
                <span className="font-bold text-primary">Owner Demo:</span>{" "}
                <code className="bg-primary/10 px-1.5 py-0.5 rounded font-mono text-primary">
                  edwin
                </code>{" "}
                /{" "}
                <code className="bg-primary/10 px-1.5 py-0.5 rounded font-mono text-primary">
                  admin
                </code>
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 text-center">
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  Customer Demo:
                </span>{" "}
                <code className="bg-blue-100 dark:bg-blue-900/30 px-1.5 py-0.5 rounded font-mono text-blue-600 dark:text-blue-400">
                  sarah
                </code>{" "}
                /{" "}
                <code className="bg-blue-100 dark:bg-blue-900/30 px-1.5 py-0.5 rounded font-mono text-blue-600 dark:text-blue-400">
                  pass123
                </code>
              </p>
            </div>
          </div>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-primary font-semibold hover:text-primary/80 transition-colors">
              Sign up for free
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
