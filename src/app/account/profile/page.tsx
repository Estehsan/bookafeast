"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth";

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [saved, setSaved] = useState(false);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");

  if (!user) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, phone });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="text-slate-900 dark:text-slate-100 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold mb-1">Profile</h1>
        <p className="text-slate-500 dark:text-slate-400">
          Manage your personal information.
        </p>
      </div>

      {/* Avatar */}
      <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 mb-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <span className="text-3xl font-extrabold text-primary">
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h2 className="text-lg font-extrabold">{user.name}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {user.email}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 flex items-center gap-1">
              <span
                className="material-symbols-outlined text-xs"
                aria-hidden="true">
                calendar_month
              </span>
              Member since {user.joinedDate || "2024"}
            </p>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      <form
        onSubmit={handleSave}
        className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6">
        <h2 className="text-lg font-extrabold mb-5">Personal Information</h2>
        <div className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-bold mb-1.5">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-bold mb-1.5">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-bold mb-1.5">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +1 234 567 8910"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6 pt-5 border-t border-slate-100 dark:border-white/5">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-primary text-white font-bold px-6 py-2.5 rounded-xl text-sm hover:bg-primary-hover transition-colors">
            <span
              className="material-symbols-outlined text-lg"
              aria-hidden="true">
              save
            </span>
            Save Changes
          </button>
          {saved && (
            <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <span
                className="material-symbols-outlined text-base"
                aria-hidden="true">
                check_circle
              </span>
              Saved successfully
            </span>
          )}
        </div>
      </form>

      {/* Account Info */}
      <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 mt-6">
        <h2 className="text-lg font-extrabold mb-4">Account</h2>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-white/5">
            <span className="text-slate-500 dark:text-slate-400">
              Account Type
            </span>
            <span className="font-bold capitalize">{user.role}</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-white/5">
            <span className="text-slate-500 dark:text-slate-400">Username</span>
            <span className="font-bold">{user.username || "—"}</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-slate-500 dark:text-slate-400">
              Member Since
            </span>
            <span className="font-bold">{user.joinedDate || "2024"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
