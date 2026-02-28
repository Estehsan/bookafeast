import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const stats = [
  { value: "5,000+", label: "Venues listed" },
  { value: "50,000+", label: "Events hosted" },
  { value: "12", label: "Countries" },
  { value: "4.8", label: "Average rating" },
];

const team = [
  {
    name: "Ella Nordström",
    role: "CEO & Co-founder",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB9IZMaly5FVB7nBRvHyW168dCYQZ53kWXRADle5VIkqTtz2whP-1vItgmvf-5NF8zhn0bw2TRvrmJkmbpht6XOrFfJLdG2uw6cVxA41oO7CMPTgjbqcB709FiVgZTp0QGwk9Ci4xH9gCaUEJne9zD0Q5q2B82lHCku7J1mBp5m6tXk3fP70XRIOfztH2GT09LId_cZsLd3nVbMH8i8yHoHsY1lqAJFyIEhDE6RtB1lROnu2V6xZEFgIYLxUKZdAz0iGRR1I4iaiR0",
  },
  {
    name: "Marcus Andersson",
    role: "CTO",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB9IZMaly5FVB7nBRvHyW168dCYQZ53kWXRADle5VIkqTtz2whP-1vItgmvf-5NF8zhn0bw2TRvrmJkmbpht6XOrFfJLdG2uw6cVxA41oO7CMPTgjbqcB709FiVgZTp0QGwk9Ci4xH9gCaUEJne9zD0Q5q2B82lHCku7J1mBp5m6tXk3fP70XRIOfztH2GT09LId_cZsLd3nVbMH8i8yHoHsY1lqAJFyIEhDE6RtB1lROnu2V6xZEFgIYLxUKZdAz0iGRR1I4iaiR0",
  },
  {
    name: "Sofia Lindqvist",
    role: "Head of Design",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB9IZMaly5FVB7nBRvHyW168dCYQZ53kWXRADle5VIkqTtz2whP-1vItgmvf-5NF8zhn0bw2TRvrmJkmbpht6XOrFfJLdG2uw6cVxA41oO7CMPTgjbqcB709FiVgZTp0QGwk9Ci4xH9gCaUEJne9zD0Q5q2B82lHCku7J1mBp5m6tXk3fP70XRIOfztH2GT09LId_cZsLd3nVbMH8i8yHoHsY1lqAJFyIEhDE6RtB1lROnu2V6xZEFgIYLxUKZdAz0iGRR1I4iaiR0",
  },
  {
    name: "Lars Eriksen",
    role: "Head of Growth",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB9IZMaly5FVB7nBRvHyW168dCYQZ53kWXRADle5VIkqTtz2whP-1vItgmvf-5NF8zhn0bw2TRvrmJkmbpht6XOrFfJLdG2uw6cVxA41oO7CMPTgjbqcB709FiVgZTp0QGwk9Ci4xH9gCaUEJne9zD0Q5q2B82lHCku7J1mBp5m6tXk3fP70XRIOfztH2GT09LId_cZsLd3nVbMH8i8yHoHsY1lqAJFyIEhDE6RtB1lROnu2V6xZEFgIYLxUKZdAz0iGRR1I4iaiR0",
  },
];

const values = [
  {
    icon: "diversity_3",
    title: "Community First",
    body: "We believe great events bring people together. Our platform is built to foster connections between hosts and organizers.",
  },
  {
    icon: "eco",
    title: "Sustainability",
    body: "We champion eco-friendly venues and sustainable event practices across Scandinavia and beyond.",
  },
  {
    icon: "verified",
    title: "Trust & Safety",
    body: "Every venue is verified by our team. Secure payments and clear policies protect both hosts and guests.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-primary/5 dark:bg-primary/10 py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-primary font-bold text-sm uppercase tracking-widest">
              About Venuu
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-6">
              Making every event
              <br />
              unforgettable
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
              Founded in Helsinki in 2018, Venuu is the leading Nordic venue
              marketplace connecting event organizers with extraordinary spaces.
              From intimate meetings to grand celebrations, we help bring your
              vision to life.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="max-w-7xl mx-auto px-6 -mt-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-6 text-center shadow-lg shadow-slate-200/50 dark:shadow-none">
                <div className="text-3xl font-extrabold text-primary mb-1">
                  {value}
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold mb-4">Our values</h2>
            <p className="text-slate-600 dark:text-slate-400">
              The principles that guide everything we do.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map(({ icon, title, body }) => (
              <div
                key={title}
                className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-200 dark:border-white/10 p-8 text-center">
                <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <span
                    className="material-symbols-outlined text-3xl text-primary"
                    aria-hidden="true">
                    {icon}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-3">{title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="bg-slate-50 dark:bg-background-dark/60 py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-extrabold mb-4">Meet the team</h2>
              <p className="text-slate-600 dark:text-slate-400">
                The people behind Venuu.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {team.map(({ name, role, image }) => (
                <div key={name} className="text-center">
                  <div className="relative size-32 rounded-full overflow-hidden mx-auto mb-4 bg-slate-200">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      className="object-cover"
                      sizes="128px"
                    />
                  </div>
                  <h3 className="font-bold">{name}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
