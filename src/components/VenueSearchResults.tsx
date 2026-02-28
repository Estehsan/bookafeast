"use client";

import { useState, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { Venue } from "@/lib/data";

const VenuesMapView = dynamic(() => import("@/components/VenuesMapView"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center">
      <span className="material-symbols-outlined text-3xl text-slate-400 animate-pulse">
        map
      </span>
    </div>
  ),
});

// ── Haversine distance in km ──────────────────────────────────────────────────

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ── Props ─────────────────────────────────────────────────────────────────────

interface Props {
  venues: Venue[];
  activeType: string;
  activeCity: string;
}

export default function VenueSearchResults({
  venues,
  activeType,
  activeCity,
}: Props) {
  const [view, setView] = useState<"grid" | "map">("grid");
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);

  // Sort by distance when user location is available
  const sortedVenues = useMemo(() => {
    if (!userLocation) return venues;
    return [...venues].sort(
      (a, b) =>
        haversineKm(userLocation.lat, userLocation.lng, a.lat, a.lng) -
        haversineKm(userLocation.lat, userLocation.lng, b.lat, b.lng),
    );
  }, [venues, userLocation]);

  const distanceFor = useCallback(
    (v: Venue) => {
      if (!userLocation) return null;
      return haversineKm(userLocation.lat, userLocation.lng, v.lat, v.lng);
    },
    [userLocation],
  );

  const handleNearMe = useCallback(() => {
    if (userLocation) {
      setUserLocation(null);
      setLocError(null);
      return;
    }
    if (!navigator.geolocation) {
      setLocError("Geolocation is not supported by your browser");
      return;
    }
    setLocating(true);
    setLocError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setLocating(false);
        setView("map");
      },
      (err) => {
        setLocError(
          err.code === 1
            ? "Location permission denied"
            : "Could not get your location",
        );
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000 },
    );
  }, [userLocation]);

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      {/* ── Toolbar ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          <span className="font-bold text-slate-900 dark:text-white">
            {sortedVenues.length}
          </span>{" "}
          venues found
          {activeType && (
            <span>
              {" "}
              for <span className="font-semibold capitalize">{activeType}</span>
            </span>
          )}
          {activeCity && (
            <span>
              {" "}
              in <span className="font-semibold">{activeCity}</span>
            </span>
          )}
          {userLocation && (
            <span className="ml-2 text-primary font-semibold">
              · Sorted by distance
            </span>
          )}
        </p>

        <div className="flex items-center gap-2">
          {/* Near Me */}
          <button
            onClick={handleNearMe}
            disabled={locating}
            className={`inline-flex items-center gap-1.5 text-sm font-bold px-4 py-2 rounded-xl border transition-colors ${
              userLocation
                ? "bg-primary text-white border-primary"
                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-primary hover:text-primary"
            }`}>
            <span
              className="material-symbols-outlined text-base"
              aria-hidden="true">
              {locating
                ? "my_location"
                : userLocation
                  ? "location_on"
                  : "near_me"}
            </span>
            {locating ? "Locating..." : userLocation ? "Near me ✓" : "Near me"}
          </button>

          {/* View Toggle */}
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-1 border border-slate-200 dark:border-white/10">
            <button
              onClick={() => setView("grid")}
              className={`flex items-center gap-1.5 text-sm font-bold px-3 py-1.5 rounded-lg transition-colors ${
                view === "grid"
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              }`}>
              <span
                className="material-symbols-outlined text-base"
                aria-hidden="true">
                grid_view
              </span>
              Grid
            </button>
            <button
              onClick={() => setView("map")}
              className={`flex items-center gap-1.5 text-sm font-bold px-3 py-1.5 rounded-lg transition-colors ${
                view === "map"
                  ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
              }`}>
              <span
                className="material-symbols-outlined text-base"
                aria-hidden="true">
                map
              </span>
              Map
            </button>
          </div>
        </div>
      </div>

      {locError && (
        <div className="mb-6 flex items-center gap-2 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400 px-4 py-3 rounded-xl">
          <span
            className="material-symbols-outlined text-base"
            aria-hidden="true">
            error
          </span>
          {locError}
        </div>
      )}

      {/* ── Content ── */}
      {sortedVenues.length === 0 ? (
        <div className="text-center py-24">
          <span
            className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-600 mb-4 block"
            aria-hidden="true">
            search_off
          </span>
          <h3 className="text-xl font-bold mb-2">No venues found</h3>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            Try adjusting your filters or search term.
          </p>
          <Link
            href="/venues"
            className="inline-flex items-center gap-2 bg-primary text-white font-bold px-6 py-3 rounded-xl hover:bg-primary-hover transition-colors">
            Clear all filters
          </Link>
        </div>
      ) : view === "map" ? (
        <div className="h-[600px] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10">
          <VenuesMapView venues={sortedVenues} userLocation={userLocation} />
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedVenues.map((venue) => {
            const dist = distanceFor(venue);
            return (
              <Link
                key={venue.id}
                href={`/venues/${venue.id}`}
                className="group bg-white dark:bg-surface-dark rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={venue.image}
                    alt={venue.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold text-slate-900">
                    From ${venue.pricePerHour}/hr
                  </div>
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    {venue.type.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="bg-primary/90 text-white text-xs font-bold px-2.5 py-1 rounded-full capitalize">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                      {venue.name}
                    </h3>
                    <div className="flex items-center gap-1 bg-primary/10 px-2.5 py-1 rounded-lg shrink-0">
                      <span
                        className="material-symbols-outlined text-sm text-primary"
                        aria-hidden="true">
                        star
                      </span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {venue.rating}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        ({venue.reviewCount})
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mb-3">
                    <span
                      className="material-symbols-outlined text-base"
                      aria-hidden="true">
                      location_on
                    </span>
                    {venue.location}
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <span
                          className="material-symbols-outlined text-base"
                          aria-hidden="true">
                          groups
                        </span>
                        Up to {venue.guests}
                      </span>
                      <span className="flex items-center gap-1">
                        <span
                          className="material-symbols-outlined text-base"
                          aria-hidden="true">
                          verified
                        </span>
                        {venue.amenities.length} amenities
                      </span>
                    </div>
                    {dist !== null && (
                      <span className="flex items-center gap-1 text-primary font-bold">
                        <span
                          className="material-symbols-outlined text-base"
                          aria-hidden="true">
                          straighten
                        </span>
                        {dist < 10 ? dist.toFixed(1) : Math.round(dist)} km
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
