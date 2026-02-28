import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const benefits = [
  {
    icon: "visibility",
    title: "Get discovered",
    body: "Reach thousands of event planners actively searching for spaces like yours. Our SEO and marketing bring you qualified leads.",
  },
  {
    icon: "payments",
    title: "Secure payments",
    body: "Get paid safely through our platform. We handle invoicing, refunds, and payment protection so you can focus on hosting.",
  },
  {
    icon: "analytics",
    title: "Powerful analytics",
    body: "Track views, booking requests, and revenue with a real-time dashboard. Understand your audience and optimize your listing.",
  },
  {
    icon: "calendar_month",
    title: "Easy calendar",
    body: "Sync your availability with Google Calendar. Accept or decline booking requests with one click from any device.",
  },
  {
    icon: "support_agent",
    title: "Dedicated support",
    body: "Our host success team is available 7 days a week to help you optimize your listing and resolve any issues.",
  },
  {
    icon: "verified_user",
    title: "Verified badge",
    body: "Complete your profile to earn a Verified Host badge, boosting your credibility and visibility in search results.",
  },
];

const steps = [
  {
    num: "1",
    title: "Create your listing",
    body: "Add photos, describe your space, set your price, and define availability. It takes about 5 minutes.",
  },
  {
    num: "2",
    title: "Receive inquiries",
    body: "Event organizers browse and send you booking requests. Review details and ask follow-up questions.",
  },
  {
    num: "3",
    title: "Accept & earn",
    body: "Confirm bookings, host amazing events, and get paid securely. Build your reputation with reviews.",
  },
];

export default function ListVenuePage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-slate-900 dark:bg-slate-950 overflow-hidden">
          <div
            className="absolute inset-0 bg-primary/10 blur-[120px] pointer-events-none"
            aria-hidden="true"
          />
          <div className="max-w-4xl mx-auto px-6 py-24 text-center relative z-10">
            <span className="text-primary font-bold text-sm uppercase tracking-widest">
              For venue owners
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4 mb-6">
              Turn your space into income
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto">
              List your venue for free and reach thousands of event planners
              across Scandinavia. No subscription fees — pay only when you get a
              booking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="bg-primary text-white font-bold px-8 py-4 rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
                Start listing — it&apos;s free
              </Link>
              <a
                href="#how-it-works"
                className="bg-white/10 text-white font-bold px-8 py-4 rounded-xl border border-white/10 hover:bg-white/20 transition-all">
                Learn more
              </a>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold mb-4">
              Why hosts love Venuu
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Everything you need to manage your venue business.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map(({ icon, title, body }) => (
              <div
                key={title}
                className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all">
                <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <span
                    className="material-symbols-outlined text-primary"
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
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="bg-slate-50 dark:bg-background-dark/60 py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-extrabold mb-4">
                How listing works
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Three simple steps to start earning.
              </p>
            </div>
            <div className="space-y-8">
              {steps.map(({ num, title, body }) => (
                <div
                  key={num}
                  className="flex items-start gap-6 bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6">
                  <div className="size-12 bg-primary text-white rounded-full flex items-center justify-center text-lg font-extrabold shrink-0">
                    {num}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">{title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-24 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold mb-4">
              Ready to get started?
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Join 2,000+ hosts already earning on Venuu. Listing is always
              free.
            </p>
            <Link
              href="/register"
              className="inline-flex bg-primary text-white font-bold px-10 py-4 rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
              Create your free listing
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
