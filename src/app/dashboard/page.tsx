"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { getOwnerVenues, getOwnerBookings } from "@/lib/data";

export default function DashboardPage() {
  const { user } = useAuth();
  if (!user) return null;

  const myVenues = getOwnerVenues(user.id);
  const myBookings = getOwnerBookings(user.id);

  const pendingBookings = myBookings.filter((b) => b.status === "pending");
  const confirmedBookings = myBookings.filter((b) => b.status === "confirmed");
  const completedBookings = myBookings.filter((b) => b.status === "completed");
  const totalRevenue = myBookings
    .filter((b) => b.status === "confirmed" || b.status === "completed")
    .reduce((sum, b) => sum + b.totalPrice, 0);
  const avgRating =
    myVenues.reduce((sum, v) => sum + v.rating, 0) / (myVenues.length || 1);

  const stats = [
    {
      label: "Active venues",
      value: myVenues.length,
      icon: "apartment",
      color: "text-primary bg-primary/10",
    },
    {
      label: "Pending bookings",
      value: pendingBookings.length,
      icon: "pending_actions",
      color: "text-amber-600 bg-amber-50 dark:bg-amber-900/20",
    },
    {
      label: "Confirmed bookings",
      value: confirmedBookings.length,
      icon: "event_available",
      color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20",
    },
    {
      label: "Total revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: "payments",
      color: "text-blue-600 bg-blue-50 dark:bg-blue-900/20",
    },
    {
      label: "Avg. rating",
      value: avgRating.toFixed(1),
      icon: "star",
      color: "text-amber-500 bg-amber-50 dark:bg-amber-900/20",
    },
    {
      label: "Completed events",
      value: completedBookings.length,
      icon: "celebration",
      color: "text-purple-600 bg-purple-50 dark:bg-purple-900/20",
    },
  ];

  return (
    <div className="text-slate-900 dark:text-slate-100">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold mb-1">
          Welcome back, {user.name}!
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Here&apos;s what&apos;s happening across your venues.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {stats.map(({ label, value, icon, color }) => (
          <div
            key={label}
            className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`size-10 rounded-xl flex items-center justify-center ${color}`}>
                <span
                  className="material-symbols-outlined text-xl"
                  aria-hidden="true">
                  {icon}
                </span>
              </div>
            </div>
            <p className="text-2xl font-extrabold">{value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Recent bookings */}
      <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden mb-8">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/10">
          <h2 className="font-bold text-lg">Recent Bookings</h2>
          <Link
            href="/dashboard/bookings"
            className="text-primary text-sm font-semibold hover:text-primary/80 transition-colors">
            View all &rarr;
          </Link>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          {myBookings.slice(0, 5).map((booking) => {
            const statusColors: Record<string, string> = {
              pending:
                "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
              confirmed:
                "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
              completed:
                "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
              cancelled:
                "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
            };
            return (
              <div
                key={booking.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <div className="size-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-primary"
                    aria-hidden="true">
                    event
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">
                    {booking.guestName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {booking.venueName} &bull; {booking.date}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full capitalize ${statusColors[booking.status] ?? ""}`}>
                    {booking.status}
                  </span>
                  <p className="text-sm font-bold mt-1">
                    ${booking.totalPrice.toLocaleString()}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/dashboard/venues"
          className="flex items-center gap-4 p-5 bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 hover:border-primary/40 transition-all group">
          <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-primary text-xl"
              aria-hidden="true">
              apartment
            </span>
          </div>
          <div>
            <p className="font-bold text-sm group-hover:text-primary transition-colors">
              Manage Venues
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {myVenues.length} venues listed
            </p>
          </div>
        </Link>
        <Link
          href="/dashboard/bookings"
          className="flex items-center gap-4 p-5 bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 hover:border-primary/40 transition-all group">
          <div className="size-12 bg-amber-50 dark:bg-amber-900/20 rounded-xl flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-amber-600 text-xl"
              aria-hidden="true">
              pending_actions
            </span>
          </div>
          <div>
            <p className="font-bold text-sm group-hover:text-primary transition-colors">
              Pending Bookings
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {pendingBookings.length} awaiting review
            </p>
          </div>
        </Link>
        <Link
          href="/list-venue"
          className="flex items-center gap-4 p-5 bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 hover:border-primary/40 transition-all group">
          <div className="size-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-emerald-600 text-xl"
              aria-hidden="true">
              add_business
            </span>
          </div>
          <div>
            <p className="font-bold text-sm group-hover:text-primary transition-colors">
              Add New Venue
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              List a new space
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
