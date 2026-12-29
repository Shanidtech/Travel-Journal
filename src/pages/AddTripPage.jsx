import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import { addTrip } from '../features/trips/tripsSlice';
import { useToast } from '../hooks/useToast';
import TripForm from '../components/forms/TripForm';

function createTripId(place) {
  const slug = place
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${slug || 'trip'}-${Date.now().toString(36)}`;
}

export default function AddTripPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleCreateTrip = (formData) => {
    const newTrip = {
      ...formData,
      id: createTripId(formData.place),
      isFavorite: false,
    };

    dispatch(addTrip(newTrip));
    showToast(`Saved "${newTrip.title}" to your journal`, { type: 'success' });
    navigate(`/trip/${newTrip.id}`);
  };

  return (
    <main className="editorial-container py-12 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase transition hover:opacity-80"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Journal</span>
        </Link>

        <header className="mt-4 mb-8">
          <p className="text-xs font-semibold tracking-[0.24em] text-[var(--accent-gold)] uppercase">
            New Dispatch
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-semibold sm:text-5xl">
            Record a New Journey
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Document your destination, photographs, and travel story in four
            guided steps.
          </p>
        </header>

        <TripForm
          submitLabel="Publish Journey"
          onSubmit={handleCreateTrip}
          onCancel={() => navigate('/')}
        />
      </div>
    </main>
  );
}
