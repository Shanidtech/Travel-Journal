import { useSelector } from 'react-redux';
import { selectAllTrips } from '../features/trips/tripSelectors';

export default function HomePage() {
  const trips = useSelector(selectAllTrips);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs tracking-[0.25em] text-[var(--accent-gold)] uppercase">
        Wanderleaf Editorial Journal
      </p>
      <h1 className="font-editorial mt-3 text-4xl font-semibold sm:text-5xl">
        Journeys Worth Remembering
      </h1>
      <p className="mt-3 max-w-2xl text-sm text-[var(--text-secondary)]">
        Foundation initialized with {trips.length} curated stories in Redux.
      </p>
    </main>
  );
}
