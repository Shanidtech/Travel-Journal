import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Compass } from 'lucide-react';
import { selectTravelStats } from '../../features/trips/tripSelectors';

export default function Footer() {
  const stats = useSelector(selectTravelStats);

  return (
    <footer className="mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="editorial-container py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-[var(--text-primary)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent-gold)]/40 bg-[var(--bg-elevated)] text-[var(--accent-gold)]">
                <Compass className="h-4 w-4" />
              </span>
              <span className="font-editorial text-xl font-semibold">
                Wanderleaf
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              An editorial travel journal for slow journeys, quiet mornings, and
              stories worth keeping on paper and screen.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase">
              Journal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/" className="transition hover:text-[var(--text-primary)]">
                  All Dispatches
                </Link>
              </li>
              <li>
                <Link to="/add" className="transition hover:text-[var(--text-primary)]">
                  Record New Journey
                </Link>
              </li>
              <li>
                <Link
                  to="/favorites"
                  className="transition hover:text-[var(--text-primary)]"
                >
                  Favourite Places
                </Link>
              </li>
              <li>
                <Link
                  to="/stats"
                  className="transition hover:text-[var(--text-primary)]"
                >
                  Travel Statistics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase">
              Archive Summary
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              Currently preserving{' '}
              <span className="font-semibold text-[var(--text-primary)]">
                {stats.totalTrips}
              </span>{' '}
              {stats.totalTrips === 1 ? 'journey' : 'journeys'} across{' '}
              <span className="font-semibold text-[var(--text-primary)]">
                {stats.uniqueCountries}
              </span>{' '}
              {stats.uniqueCountries === 1 ? 'country' : 'countries'}.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Wanderleaf Travel Journal. All stories stored locally.</p>
          <p>Editorial Edition • React 19 &amp; Redux Toolkit</p>
        </div>
      </div>
    </footer>
  );
}
