import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Compass, Plus } from 'lucide-react';
import {
  clearFilters,
  deleteTrip,
} from '../features/trips/tripsSlice';
import {
  selectAllTrips,
  selectFilteredTrips,
  selectTravelStats,
} from '../features/trips/tripSelectors';
import { useToast } from '../hooks/useToast';
import { cleanupUnreferencedImages } from '../services/imageStorage';
import HeroSection from '../components/trips/HeroSection';
import FeaturedDestinations from '../components/trips/FeaturedDestinations';
import SearchFilterBar from '../components/trips/SearchFilterBar';
import TripCard from '../components/trips/TripCard';
import TripTimeline from '../components/trips/TripTimeline';
import ConfirmModal from '../components/common/ConfirmModal';

export default function HomePage() {
  const location = useLocation();
  const [selectedViewMode, setSelectedViewMode] = useState(null);
  const [tripToDelete, setTripToDelete] = useState(null);

  const viewMode =
    selectedViewMode ??
    (location.hash === '#timeline-anchor' ? 'timeline' : 'grid');

  const dispatch = useDispatch();
  const { showToast } = useToast();

  const allTrips = useSelector(selectAllTrips);
  const filteredTrips = useSelector(selectFilteredTrips);
  const stats = useSelector(selectTravelStats);

  useEffect(() => {
    if (location.hash === '#timeline-anchor' || location.hash === '#explore') {
      const el = document.getElementById('explore');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  const handleConfirmDelete = () => {
    if (!tripToDelete) return;
    const candidateRefs = [
      tripToDelete.coverImage,
      ...(tripToDelete.gallery || []),
    ];
    const remainingTrips = allTrips.filter((t) => t.id !== tripToDelete.id);
    dispatch(deleteTrip(tripToDelete.id));
    cleanupUnreferencedImages(candidateRefs, remainingTrips);
    showToast(`Deleted "${tripToDelete.title}"`, { type: 'success' });
    setTripToDelete(null);
  };

  return (
    <main>
      <HeroSection />

      <FeaturedDestinations />

      {/* Dynamic Travel Summary Strip */}
      <section
        aria-label="Travel statistics summary"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
      >
        <div className="editorial-container grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
          <div>
            <p className="font-editorial text-3xl font-semibold text-[var(--accent-gold)] sm:text-4xl">
              {stats.totalTrips}
            </p>
            <p className="mt-1 text-xs tracking-wider text-[var(--text-muted)] uppercase">
              Recorded Trips
            </p>
          </div>
          <div>
            <p className="font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              {stats.uniqueCountries}
            </p>
            <p className="mt-1 text-xs tracking-wider text-[var(--text-muted)] uppercase">
              Countries Visited
            </p>
          </div>
          <div>
            <p className="font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              {stats.totalDays}
            </p>
            <p className="mt-1 text-xs tracking-wider text-[var(--text-muted)] uppercase">
              Days on the Road
            </p>
          </div>
          <div>
            <p className="font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              {stats.averageRating}
            </p>
            <p className="mt-1 text-xs tracking-wider text-[var(--text-muted)] uppercase">
              Average Rating
            </p>
          </div>
        </div>
      </section>

      {/* Explore & Timeline Collection */}
      <section id="explore" className="editorial-container py-16 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[var(--accent-gold)] uppercase">
              The Collection
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold sm:text-4xl">
              Explore Your Journeys
            </h2>
          </div>
          <Link to="/add" className="btn-secondary self-start sm:self-auto">
            <Plus className="h-4 w-4 text-[var(--accent-gold)]" />
            <span>New Entry</span>
          </Link>
        </div>

        <SearchFilterBar
          viewMode={viewMode}
          onViewModeChange={setSelectedViewMode}
          totalResults={filteredTrips.length}
        />

        <div className="mt-10" id="timeline-anchor">
          {allTrips.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-16 text-center">
              <Compass className="mx-auto h-10 w-10 text-[var(--accent-gold)]" />
              <h3 className="font-editorial mt-4 text-2xl font-semibold">
                Your journal is waiting for its first story
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
                Begin your archive by recording a destination, date, and
                memorable photographs.
              </p>
              <Link to="/add" className="btn-primary mt-6">
                <Plus className="h-4 w-4" />
                <span>Add Your First Trip</span>
              </Link>
            </div>
          ) : filteredTrips.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-14 text-center">
              <h3 className="font-editorial text-2xl font-semibold">
                No matching journeys found
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Try adjusting your search keywords or clearing active category
                filters.
              </p>
              <button
                type="button"
                onClick={() => dispatch(clearFilters())}
                className="btn-secondary mt-5"
              >
                Clear All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  onRequestDelete={setTripToDelete}
                />
              ))}
            </div>
          ) : (
            <TripTimeline trips={filteredTrips} />
          )}
        </div>
      </section>

      <ConfirmModal
        isOpen={Boolean(tripToDelete)}
        title="Delete Journey"
        message={
          tripToDelete
            ? `Are you sure you want to permanently remove "${tripToDelete.title}" (${tripToDelete.place}, ${tripToDelete.country}) from your travel journal?`
            : ''
        }
        confirmLabel="Delete Trip"
        onConfirm={handleConfirmDelete}
        onCancel={() => setTripToDelete(null)}
      />
    </main>
  );
}
