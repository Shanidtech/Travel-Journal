import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Compass } from 'lucide-react';
import { editTrip } from '../features/trips/tripsSlice';
import {
  selectAllTrips,
  selectTripById,
} from '../features/trips/tripSelectors';
import { useToast } from '../hooks/useToast';
import { cleanupUnreferencedImages } from '../services/imageStorage';
import TripForm from '../components/forms/TripForm';

export default function EditTripPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const trip = useSelector(selectTripById(id));
  const allTrips = useSelector(selectAllTrips);

  if (!trip) {
    return (
      <main className="editorial-container flex min-h-[65vh] flex-col items-center justify-center py-16 text-center">
        <Compass className="h-10 w-10 text-[var(--accent-gold)]" />
        <p className="mt-4 text-xs font-semibold tracking-[0.24em] text-[var(--accent-gold)] uppercase">
          Dispatch Not Found
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold sm:text-4xl">
          Cannot edit this journey
        </h1>
        <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
          No trip with ID &ldquo;{id}&rdquo; exists in your journal. It may have
          been removed.
        </p>
        <Link to="/" className="btn-primary mt-6">
          Return to Journal
        </Link>
      </main>
    );
  }

  const handleUpdateTrip = (formData) => {
    const previousRefs = [trip.coverImage, ...(trip.gallery || [])];
    const updatedTrip = {
      ...trip,
      ...formData,
      id: trip.id,
      isFavorite: Boolean(trip.isFavorite),
    };

    const updatedTrips = allTrips.map((t) =>
      t.id === trip.id ? updatedTrip : t
    );

    dispatch(editTrip(updatedTrip));
    cleanupUnreferencedImages(previousRefs, updatedTrips);
    showToast(`Updated "${updatedTrip.title}"`, { type: 'success' });
    navigate(`/trip/${trip.id}`);
  };

  return (
    <main className="editorial-container py-12 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <Link
          to={`/trip/${trip.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase transition hover:opacity-80"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Story</span>
        </Link>

        <header className="mt-4 mb-8">
          <p className="text-xs font-semibold tracking-[0.24em] text-[var(--accent-gold)] uppercase">
            Edit Dispatch
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-semibold sm:text-5xl">
            {trip.title}
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Update details, photographs, or narrative for {trip.place},{' '}
            {trip.country}.
          </p>
        </header>

        <TripForm
          initialValues={trip}
          submitLabel="Save Changes"
          onSubmit={handleUpdateTrip}
          onCancel={() => navigate(`/trip/${trip.id}`)}
        />
      </div>
    </main>
  );
}
