import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="size-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <span
            className="material-symbols-outlined text-5xl text-primary"
            aria-hidden="true">
            explore_off
          </span>
        </div>
        <h1 className="text-6xl font-extrabold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-3">Page not found</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex bg-primary text-white font-bold px-6 py-3 rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
            Back to home
          </Link>
          <Link
            href="/venues"
            className="inline-flex border border-slate-200 dark:border-white/10 font-bold px-6 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
            Browse venues
          </Link>
        </div>
      </div>
    </div>
  );
}
