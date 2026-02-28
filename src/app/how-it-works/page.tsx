import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const forOrganizers = [
  {
    icon: "manage_search",
    title: "Browse & filter",
    body: "Explore thousands of hand-picked venues filtered by capacity, equipment, event type, and location.",
  },
  {
    icon: "mark_chat_unread",
    title: "Contact hosts",
    body: "Send a free inquiry directly to the venue host. Ask questions, request a quote, or schedule a tour.",
  },
  {
    icon: "event_available",
    title: "Book securely",
    body: "Confirm the date and pay safely through our platform. Your booking is protected by our guarantee.",
  },
  {
    icon: "reviews",
    title: "Share your experience",
    body: "After your event, leave a review to help the community and future organizers make great choices.",
  },
];

const forHosts = [
  {
    icon: "add_business",
    title: "Create your listing",
    body: "Add photos, describe your space, set pricing, and define availability. It takes about 5 minutes.",
  },
  {
    icon: "notifications_active",
    title: "Receive inquiries",
    body: "Get notified instantly when organizers contact you. Review details and respond at your own pace.",
  },
  {
    icon: "handshake",
    title: "Accept & host",
    body: "Confirm bookings, prepare your space, and create amazing experiences for your guests.",
  },
  {
    icon: "payments",
    title: "Get paid",
    body: "Receive secure payments directly to your account after each successful event.",
  },
];

const faqs = [
  {
    q: "Is it free to list a venue?",
    a: "Yes! Listing is completely free. We only charge a small service fee when you receive a confirmed booking.",
  },
  {
    q: "How does payment work?",
    a: "Payments are processed securely through our platform. Organizers pay when booking, and hosts receive funds after the event.",
  },
  {
    q: "Can I cancel a booking?",
    a: "Cancellation policies vary by venue. Each listing shows the host's cancellation terms before you book.",
  },
  {
    q: "How are venues verified?",
    a: "Our team reviews every listing for quality. Venues meeting our standards earn a Verified badge for extra trust.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary/5 dark:bg-primary/10 py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
              How Venuu works
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
              Whether you&apos;re planning an event or renting out your space,
              Venuu makes the process simple, transparent, and secure.
            </p>
          </div>
        </section>

        {/* For Organizers */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <span className="text-primary font-bold text-sm uppercase tracking-widest">
              For event organizers
            </span>
            <h2 className="text-3xl font-extrabold mt-3 mb-4">
              Find and book the perfect venue
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Four simple steps from inspiration to celebration.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forOrganizers.map(({ icon, title, body }, i) => (
              <div
                key={title}
                className="relative bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 text-center">
                <div className="absolute -top-3 -left-3 size-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-extrabold">
                  {i + 1}
                </div>
                <div className="size-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span
                    className="material-symbols-outlined text-2xl text-primary"
                    aria-hidden="true">
                    {icon}
                  </span>
                </div>
                <h3 className="font-bold mb-2">{title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {body}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/venues"
              className="inline-flex bg-primary text-white font-bold px-8 py-3.5 rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
              Start browsing venues
            </Link>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-px bg-slate-200 dark:bg-white/10" />
        </div>

        {/* For Hosts */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <span className="text-primary font-bold text-sm uppercase tracking-widest">
              For venue hosts
            </span>
            <h2 className="text-3xl font-extrabold mt-3 mb-4">
              Turn your space into revenue
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              List for free and start earning in minutes.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forHosts.map(({ icon, title, body }, i) => (
              <div
                key={title}
                className="relative bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 text-center">
                <div className="absolute -top-3 -left-3 size-8 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full flex items-center justify-center text-sm font-extrabold">
                  {i + 1}
                </div>
                <div className="size-14 bg-slate-100 dark:bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span
                    className="material-symbols-outlined text-2xl text-slate-700 dark:text-slate-300"
                    aria-hidden="true">
                    {icon}
                  </span>
                </div>
                <h3 className="font-bold mb-2">{title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {body}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/list-venue"
              className="inline-flex bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold px-8 py-3.5 rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors">
              List your venue free
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-slate-50 dark:bg-background-dark/60 py-24 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-extrabold mb-4">
                Frequently asked questions
              </h2>
            </div>
            <div className="space-y-4">
              {faqs.map(({ q, a }) => (
                <details
                  key={q}
                  className="group bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-white/10 overflow-hidden">
                  <summary className="flex items-center justify-between p-5 cursor-pointer font-bold text-sm list-none">
                    {q}
                    <span
                      className="material-symbols-outlined text-slate-400 group-open:rotate-180 transition-transform"
                      aria-hidden="true">
                      expand_more
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
