"use client";

import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/auth";
import { getCustomerBookings, getCustomerUpcomingBookings } from "@/lib/data";

export default function AccountPage() {
  const { user } = useAuth();
  if (!user) return null;

  const allBookings = getCustomerBookings(user.id);
  const upcoming = getCustomerUpcomingBookings(user.id);
  const pending = allBookings.filter((b) => b.status === "pending").length;
  const confirmed = allBookings.filter((b) => b.status === "confirmed").length;
  const completed = allBookings.filter((b) => b.status === "completed").length;
  const totalSpent = allBookings
    .filter((b) => b.status !== "cancelled")
    .reduce((sum, b) => sum + b.totalPrice, 0);

  return (
    <div className="text-slate-900 dark:text-slate-100">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold mb-1">
          Welcome back, {user.name}!
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Here&apos;s an overview of your bookings and activity.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: "Total Bookings",
            value: allBookings.length,
            icon: "calendar_month",
            color: "text-primary",
          },
          {
            label: "Pending",
            value: pending,
            icon: "pending_actions",
            color: "text-amber-500",
          },
          {
            label: "Confirmed",
            value: confirmed,
            icon: "event_available",
            color: "text-emerald-500",
          },
          {
            label: "Total Spent",
            value: `$${totalSpent.toLocaleString()}`,
            icon: "payments",
            color: "text-blue-500",
          },
        ].map(({ label, value, icon, color }) => (
          <div
            key={label}
            className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-5">
            <div className="flex items-center gap-3 mb-3">
              <span
                className={`material-symbols-outlined text-2xl ${color}`}
                aria-hidden="true">
                {icon}
              </span>
            </div>
            <p className="text-2xl font-extrabold">{value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Upcoming Bookings */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold">Upcoming Bookings</h2>
          <Link
            href="/account/bookings"
            className="text-sm font-bold text-primary hover:text-primary-hover transition-colors">
            View all
          </Link>
        </div>
        {upcoming.length === 0 ? (
          <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-10 text-center">
            <span
              className="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-600 mb-3 block"
              aria-hidden="true">
              event_busy
            </span>
            <p className="text-slate-500 dark:text-slate-400 font-medium mb-3">
              No upcoming bookings
            </p>
            <Link
              href="/venues"
              className="inline-flex items-center gap-2 bg-primary text-white font-bold px-6 py-2.5 rounded-xl text-sm hover:bg-primary-hover transition-colors">
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true">
                search
              </span>
              Browse Venues
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {upcoming.slice(0, 3).map((booking) => (
              <div
                key={booking.id}
                className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
                <div className="flex flex-col sm:flex-row">
                  <div className="relative w-full sm:w-40 h-32 sm:h-auto shrink-0">
                    <Image
                      src={booking.venueImage}
                      alt={booking.venueName}
                      fill
                      className="object-cover"
                      sizes="160px"
                    />
                  </div>
                  <div className="flex-1 p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-base">
                          {booking.venueName}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {booking.date} · {booking.startTime} –{" "}
                          {booking.endTime}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full capitalize ${
                          booking.status === "pending"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
                            : booking.status === "confirmed"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400"
                              : "bg-slate-100 text-slate-600"
                        }`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <span
                          className="material-symbols-outlined text-base"
                          aria-hidden="true">
                          groups
                        </span>
                        {booking.guests} guests
                      </span>
                      <span className="flex items-center gap-1">
                        <span
                          className="material-symbols-outlined text-base"
                          aria-hidden="true">
                          celebration
                        </span>
                        {booking.eventType}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        ${booking.totalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4">
        <Link
          href="/venues"
          className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 hover:border-primary/30 hover:shadow-lg transition-all group">
          <span
            className="material-symbols-outlined text-3xl text-primary mb-3 block group-hover:scale-110 transition-transform"
            aria-hidden="true">
            search
          </span>
          <h3 className="font-bold mb-1">Browse Venues</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Discover the perfect space for your event
          </p>
        </Link>
        <Link
          href="/account/bookings"
          className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 hover:border-primary/30 hover:shadow-lg transition-all group">
          <span
            className="material-symbols-outlined text-3xl text-primary mb-3 block group-hover:scale-110 transition-transform"
            aria-hidden="true">
            calendar_month
          </span>
          <h3 className="font-bold mb-1">My Bookings</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            View and manage all your reservations
          </p>
        </Link>
        <Link
          href="/account/profile"
          className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 hover:border-primary/30 hover:shadow-lg transition-all group">
          <span
            className="material-symbols-outlined text-3xl text-primary mb-3 block group-hover:scale-110 transition-transform"
            aria-hidden="true">
            person
          </span>
          <h3 className="font-bold mb-1">Profile</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Update your personal information
          </p>
        </Link>
      </div>
    </div>
  );
}
