"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { createBooking } from "@/lib/data";

// ── Calendar helpers ──────────────────────────────────────────────────────────

const DAY_LABELS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"] as const;
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

/** Monday = 0 … Sunday = 6 */
function dayOfWeekMon(year: number, month: number, day: number) {
  return (new Date(year, month, day).getDay() + 6) % 7;
}

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

function toIso(y: number, m: number, d: number) {
  return `${y}-${pad(m + 1)}-${pad(d)}`;
}

// ── Types ─────────────────────────────────────────────────────────────────────

interface BookingSidebarProps {
  venueId: string;
  venueName: string;
  venueImage: string;
  pricePerHour: number;
  maxGuests: number;
  sitting: number | null;
  standing: number | null;
  responseTime: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function BookingSidebar({
  venueId,
  venueName,
  venueImage,
  pricePerHour,
  maxGuests,
  sitting,
  standing,
  responseTime,
}: BookingSidebarProps) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  // Calendar state
  const today = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  // Form state
  const [date, setDate] = useState("");
  const [otherDates, setOtherDates] = useState(false);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [guests, setGuests] = useState("");
  const [eventType, setEventType] = useState("");
  const [notes, setNotes] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const eventTypes = [
    "Wedding",
    "Birthday Party",
    "Corporate Event",
    "Meeting",
    "Team Building",
    "Christmas Party",
    "Private Dinner",
    "Workshop",
    "Other",
  ];

  // ── Calendar grid computation ───────────────────────────────────────────────

  const calendarDays = useMemo(() => {
    const total = daysInMonth(viewYear, viewMonth);
    const startDow = dayOfWeekMon(viewYear, viewMonth, 1);

    // Previous month fill
    const prevMonth = viewMonth === 0 ? 11 : viewMonth - 1;
    const prevYear = viewMonth === 0 ? viewYear - 1 : viewYear;
    const prevTotal = daysInMonth(prevYear, prevMonth);

    const cells: { day: number; month: number; year: number; outside: boolean }[] = [];

    for (let i = startDow - 1; i >= 0; i--) {
      cells.push({ day: prevTotal - i, month: prevMonth, year: prevYear, outside: true });
    }
    for (let d = 1; d <= total; d++) {
      cells.push({ day: d, month: viewMonth, year: viewYear, outside: false });
    }
    // Next month fill to complete the 6-row grid
    const remaining = 42 - cells.length;
    const nextMonth = viewMonth === 11 ? 0 : viewMonth + 1;
    const nextYear = viewMonth === 11 ? viewYear + 1 : viewYear;
    for (let d = 1; d <= remaining; d++) {
      cells.push({ day: d, month: nextMonth, year: nextYear, outside: true });
    }

    return cells;
  }, [viewYear, viewMonth]);

  const todayIso = toIso(today.getFullYear(), today.getMonth(), today.getDate());

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear((y) => y - 1); setViewMonth(11); }
    else setViewMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear((y) => y + 1); setViewMonth(0); }
    else setViewMonth((m) => m + 1);
  };

  const selectDay = (cell: (typeof calendarDays)[0]) => {
    const iso = toIso(cell.year, cell.month, cell.day);
    // Don't allow past dates
    if (iso < todayIso) return;
    setDate(iso);
    // Navigate calendar if user clicked outside-month day
    if (cell.outside) {
      setViewYear(cell.year);
      setViewMonth(cell.month);
    }
  };

  // ── Pricing estimate ────────────────────────────────────────────────────────

  const estimatedHours =
    startTime && endTime
      ? Math.max(
          1,
          (parseInt(endTime.split(":")[0]) * 60 +
            parseInt(endTime.split(":")[1]) -
            parseInt(startTime.split(":")[0]) * 60 -
            parseInt(startTime.split(":")[1])) /
            60,
        )
      : 0;
  const estimatedTotal = estimatedHours * pricePerHour;

  // ── Validation helpers ──────────────────────────────────────────────────────

  const guestsValid = guests !== "" && parseInt(guests) >= 1 && parseInt(guests) <= maxGuests;
  const dateValid = date !== "" && date >= todayIso;

  // ── Submit ──────────────────────────────────────────────────────────────────

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    if (user?.role === "owner") {
      setError("Owners cannot book venues. Please log in with a customer account.");
      return;
    }
    if (!date || !startTime || !endTime || !guests || !eventType) {
      setError("Please fill in all fields.");
      return;
    }

    createBooking({
      venueId,
      venueName,
      venueImage,
      customerId: user!.id,
      guestName: user!.name,
      guestEmail: user!.email,
      date,
      startTime,
      endTime,
      guests: parseInt(guests),
      eventType,
      notes,
      status: "pending",
      totalPrice: Math.round(estimatedTotal),
    });

    setSuccess(true);
    setError("");
  };

  // ── Success state ───────────────────────────────────────────────────────────

  if (success) {
    return (
      <div className="sticky top-24 bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 shadow-lg shadow-slate-200/50 dark:shadow-none text-center">
        <span
          className="material-symbols-outlined text-5xl text-emerald-500 mb-3 block"
          aria-hidden="true">
          check_circle
        </span>
        <h3 className="text-xl font-extrabold mb-2">Inquiry Sent!</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          Your request has been sent to the host. You&apos;ll receive a
          confirmation soon.
        </p>
        <div className="bg-slate-50 dark:bg-white/5 rounded-xl p-4 text-sm text-left space-y-1.5 mb-5">
          <p>
            <span className="font-bold">Date:</span> {date}
          </p>
          <p>
            <span className="font-bold">Time:</span> {startTime} – {endTime}
          </p>
          <p>
            <span className="font-bold">Guests:</span> {guests}
          </p>
          <p>
            <span className="font-bold">Event:</span> {eventType}
          </p>
          {estimatedTotal > 0 && (
            <p>
              <span className="font-bold">Estimated Total:</span> $
              {Math.round(estimatedTotal).toLocaleString()}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <button
            onClick={() => router.push("/account/bookings")}
            className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary-hover transition-colors text-sm">
            View My Bookings
          </button>
          <button
            onClick={() => {
              setSuccess(false);
              setDate("");
              setStartTime("");
              setEndTime("");
              setGuests("");
              setEventType("");
              setNotes("");
            }}
            className="w-full border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 font-bold py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-sm">
            Book Again
          </button>
        </div>
      </div>
    );
  }

  // ── Main render ─────────────────────────────────────────────────────────────

  return (
    <div className="sticky top-24 bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-200/50 dark:shadow-none overflow-hidden">
      {/* ── Header ── */}
      <div className="px-6 pt-6 pb-4">
        <h2 className="text-xl font-extrabold text-primary mb-1">Contact the venue</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Select date</p>
      </div>

      {/* ── Inline Calendar ── */}
      <div className="px-4 pb-2">
        <div className="border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden">
          {/* Month navigation */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-white/5">
            <button
              type="button"
              onClick={prevMonth}
              className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
              aria-label="Previous month">
              <span className="material-symbols-outlined text-lg" aria-hidden="true">chevron_left</span>
            </button>
            <span className="text-sm font-extrabold">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={nextMonth}
              className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
              aria-label="Next month">
              <span className="material-symbols-outlined text-lg" aria-hidden="true">chevron_right</span>
            </button>
          </div>

          {/* Day-of-week header */}
          <div className="grid grid-cols-7 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5">
            {DAY_LABELS.map((d) => (
              <div key={d} className="text-center py-2 text-[10px] font-bold uppercase text-slate-400 dark:text-slate-500">
                {d}
              </div>
            ))}
          </div>

          {/* Day cells */}
          <div className="grid grid-cols-7">
            {calendarDays.map((cell, i) => {
              const iso = toIso(cell.year, cell.month, cell.day);
              const isSelected = iso === date;
              const isToday = iso === todayIso;
              const isPast = iso < todayIso;
              const isOutside = cell.outside;

              return (
                <button
                  key={i}
                  type="button"
                  disabled={isPast}
                  onClick={() => selectDay(cell)}
                  className={`
                    relative py-2.5 text-center text-sm font-medium transition-colors
                    ${isPast ? "text-slate-300 dark:text-slate-600 cursor-not-allowed" : ""}
                    ${isOutside && !isPast ? "text-slate-400 dark:text-slate-500" : ""}
                    ${!isOutside && !isPast && !isSelected ? "text-slate-800 dark:text-slate-200 hover:bg-primary/10" : ""}
                    ${isSelected ? "bg-slate-200 dark:bg-white/15 text-slate-900 dark:text-white font-bold rounded-lg" : ""}
                    ${isToday && !isSelected ? "font-bold text-primary" : ""}
                  `}>
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Availability note ── */}
      <div className="px-6 py-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="material-symbols-outlined text-sm" aria-hidden="true">info</span>
        Availability by request
      </div>

      {/* ── Booking Form ── */}
      <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-0">
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-sm font-medium px-4 py-3 rounded-xl mb-3">
            {error}
          </div>
        )}

        <div className="border border-slate-200 dark:border-white/10 rounded-xl divide-y divide-slate-200 dark:divide-white/10">
          {/* Date row */}
          <div className="flex items-center px-4 py-3 gap-3">
            <span className="material-symbols-outlined text-lg text-slate-400" aria-hidden="true">calendar_today</span>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Date</p>
              <p className={`text-sm font-bold ${date ? "text-slate-900 dark:text-white" : "text-slate-400"}`}>
                {date || "Select a date"}
              </p>
            </div>
            {dateValid && (
              <span className="material-symbols-outlined text-lg text-primary" aria-hidden="true">check</span>
            )}
            <label className="flex items-center gap-2 ml-2 cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={otherDates}
                onChange={(e) => setOtherDates(e.target.checked)}
                className="size-4 rounded border-slate-300 text-primary focus:ring-primary/30 accent-primary"
              />
              <span className="text-xs text-slate-500 dark:text-slate-400 leading-tight">
                Other dates<br />possible
              </span>
            </label>
          </div>

          {/* Time row */}
          <div className="flex items-center px-4 py-3 gap-3">
            <span className="material-symbols-outlined text-lg text-slate-400" aria-hidden="true">schedule</span>
            <div className="flex-1 grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="booking-start" className="sr-only">Start time</label>
                <input
                  id="booking-start"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  placeholder="Start time"
                  className="w-full bg-transparent text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
                />
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-lg text-slate-400" aria-hidden="true">schedule</span>
                <label htmlFor="booking-end" className="sr-only">End time</label>
                <input
                  id="booking-end"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  placeholder="End time"
                  className="w-full bg-transparent text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Guests row */}
          <div className="flex items-center px-4 py-3 gap-3">
            <span className="material-symbols-outlined text-lg text-slate-400" aria-hidden="true">groups</span>
            <div className="flex-1 min-w-0">
              <label htmlFor="booking-guests" className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 block">
                Number of guests (max. {maxGuests})
              </label>
              <input
                id="booking-guests"
                type="number"
                min={1}
                max={maxGuests}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                placeholder="0"
                className="w-full bg-transparent text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
              />
            </div>
            {guestsValid && (
              <span className="material-symbols-outlined text-lg text-primary" aria-hidden="true">check</span>
            )}
          </div>

          {/* Event type row */}
          <div className="flex items-center px-4 py-3 gap-3">
            <span className="material-symbols-outlined text-lg text-slate-400" aria-hidden="true">sell</span>
            <div className="flex-1 min-w-0">
              <label htmlFor="booking-event" className="sr-only">Event type</label>
              <select
                id="booking-event"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full bg-transparent text-sm font-medium text-slate-900 dark:text-white outline-none appearance-none cursor-pointer">
                <option value="">Event type</option>
                {eventTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <span className="material-symbols-outlined text-lg text-slate-400" aria-hidden="true">expand_more</span>
          </div>
        </div>

        {/* Notes (collapsed behind a toggle) */}
        <details className="pt-3">
          <summary className="text-xs text-slate-500 dark:text-slate-400 cursor-pointer hover:text-primary transition-colors font-medium">
            + Add a message to the host
          </summary>
          <textarea
            id="booking-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Special requirements, questions..."
            className="mt-2 w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none resize-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          />
        </details>

        {/* Estimate */}
        {estimatedTotal > 0 && (
          <div className="pt-3">
            <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                Estimated total ({estimatedHours.toFixed(1)}h)
              </p>
              <p className="text-xl font-extrabold text-primary">
                ${Math.round(estimatedTotal).toLocaleString()}
              </p>
            </div>
          </div>
        )}

        {/* Send Inquiry button */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-amber-400 hover:bg-amber-500 text-white font-extrabold py-4 rounded-xl transition-colors shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2 text-base">
            <span className="material-symbols-outlined text-lg" aria-hidden="true">mail</span>
            Send inquiry
          </button>
        </div>
      </form>

      {/* Quick info */}
      <div className="px-6 pb-6 space-y-2 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm text-primary" aria-hidden="true">schedule</span>
          Host responds {responseTime}
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm text-primary" aria-hidden="true">verified</span>
          Booking protected by Venuu guarantee
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm text-primary" aria-hidden="true">credit_card</span>
          Pay directly to venue — no extra fees
        </div>
      </div>
    </div>
  );
}
