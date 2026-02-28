import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { venues } from "@/lib/data";

const eventTypes = [
  { label: "Wedding", icon: "favorite", slug: "wedding" },
  { label: "Party", icon: "celebration", slug: "party" },
  { label: "Corporate", icon: "business_center", slug: "corporate" },
  { label: "Meeting", icon: "groups", slug: "meeting" },
  { label: "Christmas", icon: "ac_unit", slug: "christmas" },
  { label: "Team Building", icon: "diversity_3", slug: "team-building" },
];

const steps = [
  {
    icon: "search",
    title: "Search",
    desc: "Browse hundreds of stunning venues across Scandinavia filtered by type, capacity and budget.",
  },
  {
    icon: "event_available",
    title: "Book",
    desc: "Choose your date, send a request to the host, and receive confirmation — all online.",
  },
  {
    icon: "celebration",
    title: "Celebrate",
    desc: "Show up and enjoy your event! Every venue is verified and reviewed by real guests.",
  },
];

export default function HomePage() {
  const featured = venues.slice(0, 3);

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col">
      <Header />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-emerald-500/5 dark:from-primary/5 dark:to-transparent" />
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-36 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6">
              Find the perfect <span className="text-primary">venue</span> for
              your event
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-xl leading-relaxed">
              Discover and book unique spaces for weddings, parties, corporate
              events, and more — all in one place.
            </p>

            {/* Search bar */}
            <form
              action="/venues"
              method="GET"
              className="flex flex-col sm:flex-row gap-3 bg-white dark:bg-surface-dark rounded-2xl p-2 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-white/10 max-w-2xl">
              <div className="flex items-center gap-3 flex-1 px-4">
                <span
                  className="material-symbols-outlined text-primary text-xl"
                  aria-hidden="true">
                  search
                </span>
                <input
                  name="q"
                  type="text"
                  placeholder="Search venues or cities..."
                  className="w-full py-3 bg-transparent outline-none text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400"
                />
              </div>
              <button
                type="submit"
                className="bg-primary text-white font-bold px-8 py-3.5 rounded-xl hover:bg-primary-hover transition-colors text-sm">
                Search
              </button>
            </form>

            {/* Quick links */}
            <div className="flex flex-wrap gap-2 mt-6">
              {["Stockholm", "Wedding", "Under $100/hr", "50+ Guests"].map(
                (tag) => (
                  <Link
                    key={tag}
                    href={`/venues?q=${encodeURIComponent(tag)}`}
                    className="px-4 py-2 text-xs font-semibold rounded-full bg-white/80 dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-primary/30 hover:text-primary transition-colors">
                    {tag}
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Event Types ── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-extrabold mb-2">Browse by event type</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-10">
          Whatever you&apos;re planning, we have the space.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {eventTypes.map(({ label, icon, slug }) => (
            <Link
              key={slug}
              href={`/venues?type=${slug}`}
              className="group flex flex-col items-center gap-3 bg-white dark:bg-surface-dark rounded-2xl p-6 border border-slate-200 dark:border-white/10 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all text-center">
              <span
                className="material-symbols-outlined text-3xl text-primary group-hover:scale-110 transition-transform"
                aria-hidden="true">
                {icon}
              </span>
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Venues ── */}
      <section className="bg-white dark:bg-surface-dark/50 border-y border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-extrabold mb-2">Featured venues</h2>
              <p className="text-slate-500 dark:text-slate-400">
                Hand-picked spaces loved by hosts and guests.
              </p>
            </div>
            <Link
              href="/venues"
              className="hidden sm:flex items-center gap-1 text-sm font-bold text-primary hover:text-primary-hover transition-colors">
              View all
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((venue) => (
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
                  <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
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
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/venues"
              className="inline-flex items-center gap-1 text-sm font-bold text-primary">
              View all venues
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-extrabold text-center mb-3">
          How it works
        </h2>
        <p className="text-center text-slate-500 dark:text-slate-400 mb-14 max-w-lg mx-auto">
          Booking a venue has never been easier. Three simple steps and
          you&apos;re set.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map(({ icon, title, desc }, i) => (
            <div key={title} className="text-center">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                <span
                  className="material-symbols-outlined text-3xl text-primary"
                  aria-hidden="true">
                  {icon}
                </span>
              </div>
              <div className="text-xs font-bold text-primary mb-2">
                Step {i + 1}
              </div>
              <h3 className="text-xl font-extrabold mb-2">{title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gradient-to-br from-primary to-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              Have a great space? List it on Venuu
            </h2>
            <p className="text-white/80 text-lg leading-relaxed">
              Earn money by renting out your venue. Join hundreds of hosts
              already growing their business with us.
            </p>
          </div>
          <Link
            href="/list-venue"
            className="shrink-0 bg-white text-primary font-bold px-10 py-4 rounded-2xl text-lg hover:bg-slate-100 transition-colors shadow-lg">
            List your venue
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
