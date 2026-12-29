import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <p className="text-xs tracking-[0.25em] text-[var(--accent-gold)] uppercase">
        404 — Off the Map
      </p>
      <h1 className="font-editorial mt-3 text-4xl font-semibold sm:text-5xl">
        This page could not be found
      </h1>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">
        The trail you followed does not exist in this journal.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-medium text-[var(--bg-primary)] transition hover:opacity-90"
      >
        Return Home
      </Link>
    </main>
  );
}
