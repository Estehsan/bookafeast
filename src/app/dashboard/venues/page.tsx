"use client";

import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { getOwnerVenues, getVenueBookings } from "@/lib/data";

export default function DashboardVenuesPage() {
  const { user } = useAuth();
  if (!user) return null;

  const myVenues = getOwnerVenues(user.id);

  return (
    <div className="text-slate-900 dark:text-slate-100">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold mb-1">My Venues</h1>
          <p className="text-slate-500 dark:text-slate-400">
            {myVenues.length} venues listed
          </p>
        </div>
        <Link
          href="/list-venue"
          className="flex items-center gap-2 bg-primary text-white font-bold px-5 py-2.5 rounded-xl hover:bg-primary-hover transition-colors text-sm">
          <span
            className="material-symbols-outlined text-lg"
            aria-hidden="true">
            add
          </span>
          Add Venue
        </Link>
      </div>

      <div className="space-y-4">
        {myVenues.map((venue) => {
          const venueBookings = getVenueBookings(venue.id);
          const pending = venueBookings.filter(
            (b) => b.status === "pending",
          ).length;
          const confirmed = venueBookings.filter(
            (b) => b.status === "confirmed",
          ).length;

          return (
            <div
              key={venue.id}
              className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden">
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="relative w-full md:w-64 h-48 md:h-auto shrink-0">
                  <Image
                    src={venue.image}
                    alt={venue.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 256px"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h2 className="text-lg font-bold">{venue.name}</h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {venue.address}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-primary/10 px-2.5 py-1 rounded-lg shrink-0">
                      <span
                        className="material-symbols-outlined text-sm text-primary"
                        aria-hidden="true">
                        star
                      </span>
                      <span className="text-xs font-bold">{venue.rating}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        ({venue.reviewCount})
                      </span>
                    </div>
                  </div>

                  {/* Venue type tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {venue.type.map((t) => (
                      <span
                        key={t}
                        className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-0.5 rounded-full capitalize">
                        {t}
                      </span>
                    ))}
                    {venue.venueType.map((vt) => (
                      <span
                        key={vt}
                        className="bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        {vt}
                      </span>
                    ))}
                  </div>

                  {/* Key stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-white/5">
                      <p className="text-lg font-extrabold">
                        {venue.capacity.sitting ?? "—"}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Sitting
                      </p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-white/5">
                      <p className="text-lg font-extrabold">
                        {venue.capacity.standing ?? "—"}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Standing
                      </p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-white/5">
                      <p className="text-lg font-extrabold">
                        ${venue.pricePerHour}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Per hour
                      </p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-white/5">
                      <p className="text-lg font-extrabold">
                        {venueBookings.length}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Total bookings
                      </p>
                    </div>
                  </div>

                  {/* Quick feature badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {venue.foodAndDrink.ownFoodAllowed && (
                      <span className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-xs font-medium px-2.5 py-1 rounded-lg">
                        <span
                          className="material-symbols-outlined text-xs"
                          aria-hidden="true">
                          lunch_dining
                        </span>
                        Own food OK
                      </span>
                    )}
                    {venue.foodAndDrink.ownDrinksAllowed && (
                      <span className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-xs font-medium px-2.5 py-1 rounded-lg">
                        <span
                          className="material-symbols-outlined text-xs"
                          aria-hidden="true">
                          local_bar
                        </span>
                        Own drinks OK
                      </span>
                    )}
                    {venue.technology.speakers && (
                      <span className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-xs font-medium px-2.5 py-1 rounded-lg">
                        <span
                          className="material-symbols-outlined text-xs"
                          aria-hidden="true">
                          speaker
                        </span>
                        Speakers
                      </span>
                    )}
                    {venue.technology.microphone && (
                      <span className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-xs font-medium px-2.5 py-1 rounded-lg">
                        <span
                          className="material-symbols-outlined text-xs"
                          aria-hidden="true">
                          mic
                        </span>
                        Microphone
                      </span>
                    )}
                    {venue.features.lateEventsAllowed && (
                      <span className="flex items-center gap-1 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 text-xs font-medium px-2.5 py-1 rounded-lg">
                        <span
                          className="material-symbols-outlined text-xs"
                          aria-hidden="true">
                          nightlife
                        </span>
                        Late events
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/dashboard/venues/edit?id=${venue.id}`}
                      className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary transition-colors flex items-center gap-1 bg-slate-100 dark:bg-white/10 px-3 py-1.5 rounded-lg">
                      <span
                        className="material-symbols-outlined text-base"
                        aria-hidden="true">
                        edit
                      </span>
                      Edit
                    </Link>
                    <Link
                      href={`/venues/${venue.id}`}
                      className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
                      <span
                        className="material-symbols-outlined text-base"
                        aria-hidden="true">
                        visibility
                      </span>
                      View listing
                    </Link>
                    {pending > 0 && (
                      <Link
                        href="/dashboard/bookings"
                        className="text-sm font-semibold text-amber-600 hover:text-amber-500 transition-colors flex items-center gap-1">
                        <span
                          className="material-symbols-outlined text-base"
                          aria-hidden="true">
                          pending_actions
                        </span>
                        {pending} pending
                      </Link>
                    )}
                    {confirmed > 0 && (
                      <span className="text-sm text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                        <span
                          className="material-symbols-outlined text-base"
                          aria-hidden="true">
                          event_available
                        </span>
                        {confirmed} upcoming
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
