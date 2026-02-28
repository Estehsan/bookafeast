import Header from "@/components/Header";
import Footer from "@/components/Footer";

const contactMethods = [
  {
    icon: "mail",
    title: "Email us",
    detail: "hello@venuu.com",
    description: "We typically reply within 2 hours.",
  },
  {
    icon: "call",
    title: "Call us",
    detail: "+46 8 123 4567",
    description: "Mon–Fri, 9:00–18:00 CET",
  },
  {
    icon: "location_on",
    title: "Visit us",
    detail: "Kungsgatan 44, Stockholm",
    description: "Book a meeting in advance.",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary/5 dark:bg-primary/10 py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-extrabold mb-4">Get in touch</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Have a question, feedback, or partnership idea? We&apos;d love to
              hear from you.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-extrabold mb-8">
                Send us a message
              </h2>
              <form className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="c-first"
                      className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1.5">
                      First name
                    </label>
                    <input
                      id="c-first"
                      type="text"
                      placeholder="Anna"
                      className="w-full bg-white dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-last"
                      className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1.5">
                      Last name
                    </label>
                    <input
                      id="c-last"
                      type="text"
                      placeholder="Lindqvist"
                      className="w-full bg-white dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="c-email"
                    className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1.5">
                    Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-white dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-subject"
                    className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1.5">
                    Subject
                  </label>
                  <select
                    id="c-subject"
                    className="w-full bg-white dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white outline-none">
                    <option>General inquiry</option>
                    <option>Partnership</option>
                    <option>Technical support</option>
                    <option>Billing</option>
                    <option>Press & Media</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="c-message"
                    className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="c-message"
                    rows={5}
                    placeholder="How can we help?"
                    className="w-full bg-white dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-primary text-white font-bold px-8 py-3.5 rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
                  Send message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-extrabold mb-8">
                Other ways to reach us
              </h2>
              {contactMethods.map(({ icon, title, detail, description }) => (
                <div
                  key={title}
                  className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 flex items-start gap-4">
                  <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <span
                      className="material-symbols-outlined text-primary"
                      aria-hidden="true">
                      {icon}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{title}</h3>
                    <p className="text-sm font-semibold text-primary mb-0.5">
                      {detail}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {description}
                    </p>
                  </div>
                </div>
              ))}

              {/* FAQ teaser */}
              <div className="bg-slate-50 dark:bg-background-dark/60 rounded-2xl p-6 mt-8">
                <h3 className="font-bold mb-2">Looking for quick answers?</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Check out our Help Center for frequently asked questions about
                  bookings, payments, and hosting.
                </p>
                <a
                  href="#"
                  className="text-sm text-primary font-semibold hover:text-primary/80 transition-colors flex items-center gap-1">
                  Visit Help Center
                  <span
                    className="material-symbols-outlined text-base"
                    aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
