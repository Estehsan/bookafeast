import Link from "next/link";

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Discover: [
    { label: "Wedding Venues", href: "/venues?type=wedding" },
    { label: "Party Spaces", href: "/venues?type=party" },
    { label: "Meeting Rooms", href: "/venues?type=meeting" },
    { label: "Team Building", href: "/venues?type=corporate" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "List Your Venue", href: "/list-venue" },
  ],
  Support: [
    { label: "Help Center", href: "#" },
    { label: "Safety", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2 text-primary">
            <span
              className="material-symbols-outlined text-3xl"
              aria-hidden="true">
              account_balance
            </span>
            <span className="text-xl font-extrabold text-white">Venuu</span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            The world&apos;s most beautiful event spaces at your fingertips.
            From Scandinavian lofts to historic ballrooms.
          </p>
          <div className="flex gap-3">
            <Link
              href="#"
              aria-label="Visit our website"
              className="size-10 rounded-full bg-white/10 flex items-center justify-center text-slate-300 hover:bg-primary hover:text-white transition-colors">
              <span
                className="material-symbols-outlined text-xl"
                aria-hidden="true">
                public
              </span>
            </Link>
            <Link
              href="#"
              aria-label="Follow us on Instagram"
              className="size-10 rounded-full bg-white/10 flex items-center justify-center text-slate-300 hover:bg-primary hover:text-white transition-colors">
              <span
                className="material-symbols-outlined text-xl"
                aria-hidden="true">
                camera
              </span>
            </Link>
          </div>
        </div>
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h5 className="font-bold mb-6 text-white">{heading}</h5>
            <ul className="space-y-4 text-sm">
              {links.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} Venuu Inc. All rights reserved.
      </div>
    </footer>
  );
}
