"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { ReactNode, useEffect } from "react";

const navItems = [
  { href: "/account", icon: "dashboard", label: "Overview" },
  { href: "/account/bookings", icon: "calendar_month", label: "My Bookings" },
  { href: "/account/profile", icon: "person", label: "Profile" },
];

export default function AccountLayout({ children }: { children: ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [isLoading, user, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark font-display">
        <span
          className="material-symbols-outlined text-4xl text-primary animate-spin"
          aria-hidden="true">
          progress_activity
        </span>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background-dark font-display flex">
      {/* ── Sidebar ── */}
      <aside className="w-64 bg-white dark:bg-surface-dark border-r border-slate-200 dark:border-white/10 flex flex-col fixed inset-y-0 left-0 z-30">
        {/* Logo */}
        <div className="flex items-center gap-2 px-6 py-5 border-b border-slate-200 dark:border-white/10">
          <Link href="/" className="flex items-center gap-2 text-primary">
            <span
              className="material-symbols-outlined text-2xl"
              aria-hidden="true">
              account_balance
            </span>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              Venuu
            </span>
          </Link>
          <span className="ml-auto text-[10px] font-bold uppercase bg-primary/10 text-primary px-2 py-0.5 rounded-full">
            Customer
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ href, icon, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5"
                }`}>
                <span
                  className="material-symbols-outlined text-xl"
                  aria-hidden="true">
                  {icon}
                </span>
                {label}
              </Link>
            );
          })}

          {/* Browse venues quick link */}
          <div className="pt-4 mt-4 border-t border-slate-200 dark:border-white/10">
            <Link
              href="/venues"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
              <span
                className="material-symbols-outlined text-xl"
                aria-hidden="true">
                search
              </span>
              Browse Venues
            </Link>
          </div>
        </nav>

        {/* User section */}
        <div className="border-t border-slate-200 dark:border-white/10 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="relative size-10 rounded-full overflow-hidden shrink-0">
              <Image
                src={user.avatar}
                alt={user.name}
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-sm truncate">{user.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {user.email}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors py-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/10">
            <span
              className="material-symbols-outlined text-lg"
              aria-hidden="true">
              logout
            </span>
            Sign out
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main className="flex-1 ml-64 min-h-screen">
        <div className="px-8 py-8">{children}</div>
      </main>
    </div>
  );
}
