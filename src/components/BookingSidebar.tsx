"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { createBooking } from "@/lib/data";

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

  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [guests, setGuests] = useState("");
  const [eventType, setEventType] = useState("");
  const [notes, setNotes] = useState("");
  const [showForm, setShowForm] = useState(false);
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

  const handleRequestToBook = () => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    if (user?.role === "owner") {
      setError(
        "Owners cannot book venues. Please log in with a customer account.",
      );
      return;
    }
    setShowForm(true);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!date || !startTime || !endTime || !guests || !eventType) {
      setError("Please fill in all fields.");
      return;
    }

    createBooking({
      venueId,
      venueName,
      venueImage,
      customerId: user.id,
      guestName: user.name,
      guestEmail: user.email,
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
    setShowForm(false);
    setError("");
  };

  if (success) {
    return (
      <div className="sticky top-24 bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 shadow-lg shadow-slate-200/50 dark:shadow-none text-center">
        <span
          className="material-symbols-outlined text-5xl text-emerald-500 mb-3 block"
          aria-hidden="true">
          check_circle
        </span>
        <h3 className="text-xl font-extrabold mb-2">Booking Requested!</h3>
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
          <p>
            <span className="font-bold">Estimated Total:</span> $
            {Math.round(estimatedTotal).toLocaleString()}
          </p>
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

  return (
    <div className="sticky top-24 bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 shadow-lg shadow-slate-200/50 dark:shadow-none space-y-6">
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-extrabold text-primary">
          ${pricePerHour}
        </span>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          /hour
        </span>
      </div>

      {/* Quick capacity badges */}
      <div className="flex flex-wrap gap-2">
        {sitting && (
          <span className="bg-slate-100 dark:bg-white/10 text-xs font-bold px-2.5 py-1 rounded-lg">
            <span
              className="material-symbols-outlined text-xs align-middle mr-1"
              aria-hidden="true">
              chair
            </span>
            {sitting} sitting
          </span>
        )}
        {standing && (
          <span className="bg-slate-100 dark:bg-white/10 text-xs font-bold px-2.5 py-1 rounded-lg">
            <span
              className="material-symbols-outlined text-xs align-middle mr-1"
              aria-hidden="true">
              group
            </span>
            {standing} standing
          </span>
        )}
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-sm font-medium px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {showForm ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label
              htmlFor="booking-date"
              className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
              Date
            </label>
            <input
              id="booking-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="booking-start"
                className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Start
              </label>
              <input
                id="booking-start"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
                className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
            </div>
            <div>
              <label
                htmlFor="booking-end"
                className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                End
              </label>
              <input
                id="booking-end"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
                className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="booking-guests"
              className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
              Guests
            </label>
            <input
              id="booking-guests"
              type="number"
              min={1}
              max={maxGuests}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              placeholder={`Max ${maxGuests}`}
              required
              className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>
          <div>
            <label
              htmlFor="booking-event"
              className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
              Event Type
            </label>
            <select
              id="booking-event"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              required
              className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
              <option value="">Select event type</option>
              {eventTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="booking-notes"
              className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
              Notes (optional)
            </label>
            <textarea
              id="booking-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Special requirements, questions..."
              className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none resize-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>

          {estimatedTotal > 0 && (
            <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-4 text-center">
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                Estimated total ({estimatedHours.toFixed(1)}h)
              </p>
              <p className="text-2xl font-extrabold text-primary">
                ${Math.round(estimatedTotal).toLocaleString()}
              </p>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
            Submit Booking Request
          </button>
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="w-full border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 font-bold py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-sm">
            Cancel
          </button>
        </form>
      ) : (
        <>
          <div className="space-y-3">
            <div>
              <label
                htmlFor="booking-date-preview"
                className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Date
              </label>
              <input
                id="booking-date-preview"
                type="date"
                className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white outline-none"
                readOnly
                tabIndex={-1}
                onClick={handleRequestToBook}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="booking-start-preview"
                  className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  Start time
                </label>
                <input
                  id="booking-start-preview"
                  type="time"
                  className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white outline-none"
                  readOnly
                  tabIndex={-1}
                />
              </div>
              <div>
                <label
                  htmlFor="booking-end-preview"
                  className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  End time
                </label>
                <input
                  id="booking-end-preview"
                  type="time"
                  className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white outline-none"
                  readOnly
                  tabIndex={-1}
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="booking-guests-preview"
                className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Guests
              </label>
              <input
                id="booking-guests-preview"
                type="number"
                placeholder={`Max ${maxGuests}`}
                className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
                readOnly
                tabIndex={-1}
              />
            </div>
          </div>

          <button
            onClick={handleRequestToBook}
            className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
            Request to Book
          </button>
          <button className="w-full border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 font-bold py-4 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
            Contact Host
          </button>
        </>
      )}

      {/* Quick info */}
      <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-sm text-primary"
            aria-hidden="true">
            schedule
          </span>
          Host responds {responseTime}
        </div>
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-sm text-primary"
            aria-hidden="true">
            verified
          </span>
          Booking protected by Venuu guarantee
        </div>
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-sm text-primary"
            aria-hidden="true">
            credit_card
          </span>
          Pay directly to venue — no extra fees
        </div>
      </div>
    </div>
  );
}
