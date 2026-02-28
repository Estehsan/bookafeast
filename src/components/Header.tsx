"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary">
          <span
            className="material-symbols-outlined text-4xl"
            aria-hidden="true">
            account_balance
          </span>
          <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Venuu
          </span>
        </Link>
        <nav
          className="hidden md:flex items-center gap-10"
          aria-label="Main navigation">
          <Link
            href="/venues"
            className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors">
            Find Venues
          </Link>
          <Link
            href="/how-it-works"
            className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors">
            How It Works
          </Link>
          <Link
            href="/about"
            className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors">
            About
          </Link>
          <Link
            href="/list-venue"
            className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
            List your venue
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                href={user.role === "owner" ? "/dashboard" : "/account"}
                className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors">
                <span
                  className="material-symbols-outlined text-xl"
                  aria-hidden="true">
                  {user.role === "owner" ? "dashboard" : "person"}
                </span>
                {user.role === "owner" ? "Dashboard" : "My Account"}
              </Link>
              <div className="flex items-center gap-2 pl-3 ml-2 border-l border-slate-200 dark:border-white/15">
                <div className="w-9 h-9 rounded-full bg-primary/15 text-primary flex items-center justify-center text-sm font-extrabold">
                  {user.name.charAt(0)}
                </div>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 hidden lg:block">
                  {user.name}
                </span>
                <button
                  onClick={logout}
                  className="text-sm font-bold px-3 py-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors ml-1"
                  title="Sign out">
                  <span
                    className="material-symbols-outlined text-lg"
                    aria-hidden="true">
                    logout
                  </span>
                </button>
              </div>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-bold px-5 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                Log in
              </Link>
              <Link
                href="/register"
                className="bg-primary text-white text-sm font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-hover hover:shadow-primary/30 transition-all">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
