import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Compass, Heart } from 'lucide-react';
import { deleteTrip } from '../features/trips/tripsSlice';
import {
  selectAllTrips,
  selectFavoriteTrips,
} from '../features/trips/tripSelectors';
import { useToast } from '../hooks/useToast';
import { cleanupUnreferencedImages } from '../services/imageStorage';
import TripCard from '../components/trips/TripCard';
import ConfirmModal from '../components/common/ConfirmModal';

export default function FavoritesPage() {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const allTrips = useSelector(selectAllTrips);
  const favoriteTrips = useSelector(selectFavoriteTrips);
  const [tripToDelete, setTripToDelete] = useState(null);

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
    <main className="editorial-container py-12 sm:py-16">
      <header className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.24em] text-[var(--accent-gold)] uppercase">
            Curated Keepsakes
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-semibold sm:text-5xl">
            Favourite Destinations
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
            Journeys you marked as unforgettable—saved across sessions for quick
            revisiting.
          </p>
        </div>

        <div className="editorial-badge self-start sm:self-auto">
          <Heart className="h-3.5 w-3.5 fill-[var(--accent-gold)] text-[var(--accent-gold)]" />
          <span>
            {favoriteTrips.length}{' '}
            {favoriteTrips.length === 1 ? 'Saved Story' : 'Saved Stories'}
          </span>
        </div>
      </header>

      {favoriteTrips.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-16 text-center">
          <Heart className="mx-auto h-10 w-10 text-[var(--accent-gold)]" />
          <h2 className="font-editorial mt-4 text-3xl font-semibold">
            No favourite journeys yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            Tap the heart icon on any trip card or story page to build your
            personal collection of favourite places.
          </p>
          <Link to="/#explore" className="btn-primary mt-6">
            <Compass className="h-4 w-4" />
            <span>Explore Trips</span>
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favoriteTrips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              onRequestDelete={setTripToDelete}
            />
          ))}
        </div>
      )}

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
