import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VenueSearchResults from "@/components/VenueSearchResults";
import { venues } from "@/lib/data";

const eventTypes = [
  { label: "All", value: "" },
  { label: "Wedding", value: "wedding" },
  { label: "Party", value: "party" },
  { label: "Corporate", value: "corporate" },
  { label: "Meeting", value: "meeting" },
  { label: "Unique", value: "unique" },
];

const cities = [
  "All Cities",
  "Stockholm",
  "Gothenburg",
  "Malmö",
  "Uppsala",
  "Västerås",
  "Norrköping",
];

export default async function VenuesPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; city?: string; q?: string }>;
}) {
  const params = await searchParams;
  const activeType = params.type ?? "";
  const activeCity = params.city ?? "";
  const query = params.q ?? "";

  const filtered = venues.filter((v) => {
    if (activeType && !v.type.includes(activeType)) return false;
    if (activeCity && v.city.toLowerCase() !== activeCity.toLowerCase())
      return false;
    if (
      query &&
      !v.name.toLowerCase().includes(query.toLowerCase()) &&
      !v.location.toLowerCase().includes(query.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* ── Search Header ── */}
        <section className="bg-white dark:bg-background-dark/60 border-b border-slate-200 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <h1 className="text-3xl font-extrabold mb-6">
              Find your perfect venue
            </h1>
            <form
              className="flex flex-col md:flex-row gap-3"
              method="GET"
              action="/venues">
              <div className="flex-1 flex items-center gap-3 bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10">
                <span
                  className="material-symbols-outlined text-primary"
                  aria-hidden="true">
                  search
                </span>
                <input
                  name="q"
                  defaultValue={query}
                  type="text"
                  placeholder="Search by name or location..."
                  className="bg-transparent w-full outline-none text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400"
                />
              </div>
              <select
                name="type"
                defaultValue={activeType}
                className="bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white outline-none">
                {eventTypes.map(({ label, value }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <select
                name="city"
                defaultValue={activeCity}
                className="bg-slate-50 dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white outline-none">
                {cities.map((c) => (
                  <option key={c} value={c === "All Cities" ? "" : c}>
                    {c}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="bg-primary text-white font-bold px-8 py-3 rounded-xl hover:bg-primary-hover transition-colors">
                Search
              </button>
            </form>
          </div>
        </section>

        {/* ── Results (client component with map toggle + near me) ── */}
        <VenueSearchResults
          venues={filtered}
          activeType={activeType}
          activeCity={activeCity}
        />
      </main>

      <Footer />
    </div>
  );
}
