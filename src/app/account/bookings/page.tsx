"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/auth";
import { getCustomerBookings, updateBookingStatus } from "@/lib/data";
import type { Booking } from "@/lib/data";

// ── Helpers ───────────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: Booking["status"] }) {
  const styles: Record<string, string> = {
    pending:
      "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    confirmed:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
    completed:
      "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  };
  return (
    <span
      className={`text-xs font-bold px-2.5 py-1 rounded-full capitalize ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}

function statusDotColor(status: Booking["status"]) {
  switch (status) {
    case "pending":
      return "bg-amber-400";
    case "confirmed":
      return "bg-emerald-500";
    case "completed":
      return "bg-blue-400";
    case "cancelled":
      return "bg-red-400";
    default:
      return "bg-slate-400";
  }
}

function statusBg(status: Booking["status"]) {
  switch (status) {
    case "pending":
      return "bg-amber-50 dark:bg-amber-900/10";
    case "confirmed":
      return "bg-emerald-50 dark:bg-emerald-900/10";
    case "completed":
      return "bg-blue-50 dark:bg-blue-900/10";
    case "cancelled":
      return "bg-red-50 dark:bg-red-900/10";
    default:
      return "";
  }
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function isSameDay(dateStr: string, year: number, month: number, day: number) {
  const d = new Date(dateStr);
  return (
    d.getFullYear() === year && d.getMonth() === month && d.getDate() === day
  );
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

/** 0 = Mon .. 6 = Sun (ISO week) */
function getFirstDayOfWeek(year: number, month: number) {
  const d = new Date(year, month, 1).getDay();
  return d === 0 ? 6 : d - 1;
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function BookingsPage() {
  const { user } = useAuth();
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  // All hooks called above — safe to early-return below
  const allBookings = useMemo(
    () => (user ? getCustomerBookings(user.id) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user?.id, version],
  );

  // Build map: "YYYY-MM-DD" -> Booking[]
  const bookingsByDate = useMemo(() => {
    const map: Record<string, Booking[]> = {};
    for (const b of allBookings) {
      (map[b.date] ??= []).push(b);
    }
    return map;
  }, [allBookings]);

  if (!user) return null;

  // Calendar grid
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDow = getFirstDayOfWeek(currentYear, currentMonth);
  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
  const daysInPrev = getDaysInMonth(prevYear, prevMonth);

  // Leading days from previous month
  const leadingDays = Array.from({ length: firstDow }, (_, i) => ({
    day: daysInPrev - firstDow + i + 1,
    month: prevMonth,
    year: prevYear,
    isCurrentMonth: false,
  }));

  // Days in current month
  const currentDays = Array.from({ length: daysInMonth }, (_, i) => ({
    day: i + 1,
    month: currentMonth,
    year: currentYear,
    isCurrentMonth: true,
  }));

  // Trailing days
  const totalCells = leadingDays.length + currentDays.length;
  const trailingCount = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
  const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
  const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;
  const trailingDays = Array.from({ length: trailingCount }, (_, i) => ({
    day: i + 1,
    month: nextMonth,
    year: nextYear,
    isCurrentMonth: false,
  }));

  const calendarDays = [...leadingDays, ...currentDays, ...trailingDays];

  function dateKey(y: number, m: number, d: number) {
    return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }

  const isToday = (y: number, m: number, d: number) =>
    today.getFullYear() === y &&
    today.getMonth() === m &&
    today.getDate() === d;

  // Bookings to show in the list (selected day, or all for this month)
  const listBookings = selectedDate
    ? bookingsByDate[selectedDate] || []
    : allBookings
        .filter((b) => {
          const d = new Date(b.date);
          return (
            d.getMonth() === currentMonth && d.getFullYear() === currentYear
          );
        })
        .sort((a, b) => a.date.localeCompare(b.date));

  const navigateMonth = (delta: number) => {
    let m = currentMonth + delta;
    let y = currentYear;
    if (m < 0) {
      m = 11;
      y--;
    }
    if (m > 11) {
      m = 0;
      y++;
    }
    setCurrentMonth(m);
    setCurrentYear(y);
    setSelectedDate(null);
  };

  const goToToday = () => {
    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
    setSelectedDate(null);
  };

  const handleCancel = (id: string) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      updateBookingStatus(id, "cancelled");
      setVersion((n) => n + 1);
    }
  };

  return (
    <div className="text-slate-900 dark:text-slate-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-extrabold mb-1">My Bookings</h1>
          <p className="text-slate-500 dark:text-slate-400">
            {selectedDate
              ? `Showing bookings for ${new Date(selectedDate + "T00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}`
              : `${MONTHS[currentMonth]} ${currentYear} · ${listBookings.length} booking${listBookings.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <Link
          href="/venues"
          className="inline-flex items-center gap-2 bg-primary text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-primary-hover transition-colors">
          <span
            className="material-symbols-outlined text-lg"
            aria-hidden="true">
            add
          </span>
          New Booking
        </Link>
      </div>

      {/* Main split layout */}
      <div className="grid lg:grid-cols-[340px_1fr] gap-6">
        {/* ─── LEFT: Booking list ─── */}
        <div className="order-2 lg:order-1">
          <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
              <h2 className="font-extrabold text-sm">
                {selectedDate ? "Bookings on this day" : "This month"}
              </h2>
              {selectedDate && (
                <button
                  onClick={() => setSelectedDate(null)}
                  className="text-xs font-bold text-primary hover:text-primary-hover transition-colors">
                  Show all
                </button>
              )}
            </div>

            {listBookings.length === 0 ? (
              <div className="p-8 text-center">
                <span
                  className="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-600 mb-3 block"
                  aria-hidden="true">
                  event_busy
                </span>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-3">
                  No bookings{selectedDate ? " on this day" : " this month"}
                </p>
                <Link
                  href="/venues"
                  className="inline-flex items-center gap-2 bg-primary/10 text-primary font-bold px-4 py-2 rounded-xl text-xs hover:bg-primary/20 transition-colors">
                  Browse Venues
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-white/5 max-h-[600px] overflow-y-auto">
                {listBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className={`p-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer ${statusBg(booking.status)}`}>
                    <div className="flex gap-3">
                      {/* Venue thumb */}
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                        <Image
                          src={booking.venueImage}
                          alt={booking.venueName}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-sm truncate">
                            {booking.venueName}
                          </h3>
                          <StatusBadge status={booking.status} />
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
                          <span
                            className="material-symbols-outlined text-xs"
                            aria-hidden="true">
                            calendar_today
                          </span>
                          {new Date(booking.date + "T00:00").toLocaleDateString(
                            "en-US",
                            { month: "short", day: "numeric" },
                          )}
                          <span className="mx-0.5">·</span>
                          {booking.startTime} – {booking.endTime}
                        </p>
                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-0.5">
                            <span
                              className="material-symbols-outlined text-xs"
                              aria-hidden="true">
                              groups
                            </span>
                            {booking.guests}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-0.5">
                            <span
                              className="material-symbols-outlined text-xs"
                              aria-hidden="true">
                              celebration
                            </span>
                            {booking.eventType}
                          </span>
                          <span className="text-xs font-extrabold text-primary ml-auto">
                            ${booking.totalPrice.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* Actions row */}
                    <div className="flex items-center gap-2 mt-3 pl-17">
                      {(booking.status === "pending" ||
                        booking.status === "confirmed") && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCancel(booking.id);
                          }}
                          className="px-3 py-1.5 text-xs font-bold text-red-600 border border-red-200 dark:border-red-800/30 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                          Cancel
                        </button>
                      )}
                      <Link
                        href={`/venues/${booking.venueId || "1"}`}
                        className="px-3 py-1.5 text-xs font-bold text-primary border border-primary/20 rounded-lg hover:bg-primary/5 transition-colors">
                        View Venue
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ─── RIGHT: Calendar ─── */}
        <div className="order-1 lg:order-2">
          <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
            {/* Calendar header */}
            <div className="px-5 py-4 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="font-extrabold text-lg">
                  {MONTHS[currentMonth]} {currentYear}
                </h2>
                <button
                  onClick={goToToday}
                  className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-lg hover:bg-primary/20 transition-colors">
                  Today
                </button>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => navigateMonth(-1)}
                  className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                  aria-label="Previous month">
                  <span
                    className="material-symbols-outlined text-lg"
                    aria-hidden="true">
                    chevron_left
                  </span>
                </button>
                <button
                  onClick={() => navigateMonth(1)}
                  className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                  aria-label="Next month">
                  <span
                    className="material-symbols-outlined text-lg"
                    aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>

            {/* Day-of-week headers */}
            <div className="grid grid-cols-7 border-b border-slate-100 dark:border-white/5">
              {DAYS.map((d) => (
                <div
                  key={d}
                  className="py-3 text-center text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  {d}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7">
              {calendarDays.map(({ day, month, year, isCurrentMonth }, idx) => {
                const key = dateKey(year, month, day);
                const dayBookings = bookingsByDate[key] || [];
                const hasBookings = dayBookings.length > 0;
                const todayCell = isToday(year, month, day);
                const isSelected = selectedDate === key;
                const activeCount = dayBookings.filter(
                  (b) => b.status !== "cancelled",
                ).length;

                return (
                  <button
                    key={idx}
                    onClick={() => {
                      if (isCurrentMonth)
                        setSelectedDate(isSelected ? null : key);
                    }}
                    className={`
                      relative min-h-[90px] p-2 border-b border-r border-slate-100 dark:border-white/5 text-left transition-all
                      ${!isCurrentMonth ? "opacity-40" : "hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"}
                      ${isSelected ? "bg-primary/5 dark:bg-primary/10 ring-2 ring-primary ring-inset" : ""}
                      ${hasBookings && isCurrentMonth && !isSelected ? statusBg(dayBookings[0].status) : ""}
                    `}
                    disabled={!isCurrentMonth}>
                    {/* Day number */}
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`
                        inline-flex items-center justify-center text-sm font-bold w-7 h-7 rounded-full
                        ${todayCell ? "bg-primary text-white" : ""}
                        ${isSelected && !todayCell ? "text-primary" : ""}
                      `}>
                        {day}
                      </span>
                      {activeCount > 0 && (
                        <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 flex items-center gap-0.5">
                          <span
                            className="material-symbols-outlined text-xs"
                            aria-hidden="true">
                            event
                          </span>
                          {activeCount}
                        </span>
                      )}
                    </div>

                    {/* Booking indicators */}
                    {hasBookings && isCurrentMonth && (
                      <div className="space-y-0.5">
                        {dayBookings.slice(0, 2).map((b) => (
                          <div key={b.id} className="flex items-center gap-1">
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${statusDotColor(b.status)}`}
                            />
                            <span className="text-[10px] font-semibold truncate text-slate-600 dark:text-slate-400">
                              {b.eventType}
                            </span>
                          </div>
                        ))}
                        {dayBookings.length > 2 && (
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
                            +{dayBookings.length - 2} more
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="px-5 py-3 border-t border-slate-100 dark:border-white/5 flex flex-wrap items-center gap-4">
              {[
                { label: "Confirmed", color: "bg-emerald-500" },
                { label: "Pending", color: "bg-amber-400" },
                { label: "Completed", color: "bg-blue-400" },
                { label: "Cancelled", color: "bg-red-400" },
              ].map(({ label, color }) => (
                <span
                  key={label}
                  className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className={`w-2 h-2 rounded-full ${color}`} />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Month summary cards */}
          <div className="grid grid-cols-4 gap-3 mt-4">
            {[
              {
                label: "Total",
                value: listBookings.length,
                icon: "calendar_month",
                color: "text-primary",
              },
              {
                label: "Confirmed",
                value: allBookings.filter((b) => {
                  const d = new Date(b.date);
                  return (
                    d.getMonth() === currentMonth &&
                    d.getFullYear() === currentYear &&
                    b.status === "confirmed"
                  );
                }).length,
                icon: "event_available",
                color: "text-emerald-500",
              },
              {
                label: "Pending",
                value: allBookings.filter((b) => {
                  const d = new Date(b.date);
                  return (
                    d.getMonth() === currentMonth &&
                    d.getFullYear() === currentYear &&
                    b.status === "pending"
                  );
                }).length,
                icon: "pending_actions",
                color: "text-amber-500",
              },
              {
                label: "Revenue",
                value: `$${listBookings.reduce((s, b) => s + (b.status !== "cancelled" ? b.totalPrice : 0), 0).toLocaleString()}`,
                icon: "payments",
                color: "text-blue-500",
              },
            ].map(({ label, value, icon, color }) => (
              <div
                key={label}
                className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/10 p-3 text-center">
                <span
                  className={`material-symbols-outlined text-xl ${color} mb-1 block`}
                  aria-hidden="true">
                  {icon}
                </span>
                <p className="text-lg font-extrabold">{value}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
