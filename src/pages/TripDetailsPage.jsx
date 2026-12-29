import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  ArrowLeft,
  Calendar,
  Compass,
  Heart,
  MapPin,
  Pencil,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react';
import { deleteTrip, toggleFavorite } from '../features/trips/tripsSlice';
import { selectTripById } from '../features/trips/tripSelectors';
import { useToast } from '../hooks/useToast';
import { calculateTripDays, formatDateRange } from '../utils/date';
import { FALLBACK_IMAGE } from '../utils/images';
import { cleanupUnreferencedImages } from '../services/imageStorage';
import { selectAllTrips } from '../features/trips/tripSelectors';
import StoredImage from '../components/common/StoredImage';
import Gallery from '../components/gallery/Gallery';
import Lightbox from '../components/gallery/Lightbox';
import ConfirmModal from '../components/common/ConfirmModal';

export default function TripDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const trip = useSelector(selectTripById(id));
  const allTrips = useSelector(selectAllTrips);

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const galleryImages = useMemo(() => {
    if (!trip) return [];
    const list = Array.isArray(trip.gallery) ? trip.gallery.filter(Boolean) : [];
    if (list.length > 0) return list;
    return trip.coverImage ? [trip.coverImage] : [];
  }, [trip]);

  if (!trip) {
    return (
      <main className="editorial-container flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
        <Compass className="h-11 w-11 text-[var(--accent-gold)]" />
        <p className="mt-4 text-xs font-semibold tracking-[0.25em] text-[var(--accent-gold)] uppercase">
          Dispatch Unavailable
        </p>
        <h1 className="font-editorial mt-2 text-4xl font-semibold sm:text-5xl">
          This journey could not be found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
          No travel story matches ID &ldquo;{id}&rdquo;. It may have been
          deleted or moved from your archive.
        </p>
        <Link to="/" className="btn-primary mt-7">
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Journal</span>
        </Link>
      </main>
    );
  }

  const days = calculateTripDays(trip.startDate, trip.endDate);
  const coverSrc = trip.coverImage || FALLBACK_IMAGE;

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(trip.id));
    showToast(
      trip.isFavorite
        ? `Removed "${trip.title}" from favourites`
        : `Saved "${trip.title}" to favourites`,
      { type: 'info', duration: 2500 }
    );
  };

  const handleConfirmDelete = () => {
    const candidateRefs = [trip.coverImage, ...(trip.gallery || [])];
    const remainingTrips = allTrips.filter((t) => t.id !== trip.id);
    dispatch(deleteTrip(trip.id));
    cleanupUnreferencedImages(candidateRefs, remainingTrips);
    showToast(`Deleted "${trip.title}"`, { type: 'success' });
    setDeleteModalOpen(false);
    navigate('/');
  };

  return (
    <main>
      {/* Full-Width Cinematic Cover */}
      <section className="relative isolate min-h-[58vh] overflow-hidden border-b border-[var(--border-subtle)] bg-[#0d1713] text-[#f2ede2] sm:min-h-[66vh]">
        <StoredImage
          src={coverSrc}
          alt={`${trip.title} — ${trip.place}, ${trip.country}`}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0d1713] via-[#0d1713]/55 to-[#0d1713]/25"
        />

        <div className="editorial-container flex min-h-[58vh] flex-col justify-between py-8 sm:min-h-[66vh] sm:py-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm transition hover:border-[#d4af6a] hover:text-[#d4af6a]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Journal</span>
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleFavorite}
                aria-pressed={trip.isFavorite}
                aria-label={
                  trip.isFavorite
                    ? 'Remove from favourites'
                    : 'Add to favourites'
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:border-[#d4af6a]"
              >
                <Heart
                  className={`h-3.5 w-3.5 ${
                    trip.isFavorite ? 'fill-[#d4af6a] text-[#d4af6a]' : ''
                  }`}
                />
                <span>{trip.isFavorite ? 'Favourited' : 'Favourite'}</span>
              </button>

              <Link
                to={`/edit/${trip.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:border-[#d4af6a]"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </Link>

              <button
                type="button"
                onClick={() => setDeleteModalOpen(true)}
                aria-label={`Delete ${trip.title}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-red-400/35 bg-red-950/50 px-4 py-2 text-xs font-semibold text-red-200 backdrop-blur-sm transition hover:bg-red-700/70"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Delete</span>
              </button>
            </div>
          </div>

          <div className="max-w-3xl pt-12">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full border border-[#d4af6a]/45 bg-[#13221c]/85 px-3 py-1 font-semibold tracking-wider text-[#d4af6a] uppercase">
                {trip.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[#f2ede2]">
                <Star className="h-3.5 w-3.5 fill-[#d4af6a] text-[#d4af6a]" />
                {trip.rating}.0 / 5
              </span>
            </div>

            <h1 className="font-editorial mt-4 text-4xl leading-[1.08] font-semibold text-white sm:text-5xl lg:text-6xl">
              {trip.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#d7ddd5]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#d4af6a]" />
                {trip.place}, {trip.country}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#d4af6a]" />
                {formatDateRange(trip.startDate, trip.endDate)} ({days}{' '}
                {days === 1 ? 'day' : 'days'})
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Article Body */}
      <article className="editorial-container py-14 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8">
          {trip.description && (
            <p className="font-editorial border-l-2 border-[var(--accent-gold)] pl-5 text-2xl leading-relaxed italic text-[var(--text-primary)] sm:text-3xl">
              {trip.description}
            </p>
          )}

          {trip.story && (
            <div className="space-y-5 text-base leading-[1.85] text-[var(--text-secondary)] sm:text-lg">
              {trip.story.split(/\n+/).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}

          {trip.moments && (
            <aside className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-7">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase">
                <Sparkles className="h-4 w-4" />
                Memorable Moment
              </p>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-primary)]">
                {trip.moments}
              </p>
            </aside>
          )}
        </div>

        {/* Visual Archive Gallery */}
        <section
          aria-label="Trip photo gallery"
          className="mx-auto mt-16 max-w-5xl border-t border-[var(--border-subtle)] pt-12"
        >
          <Gallery
            images={galleryImages}
            title={trip.title}
            place={trip.place}
            country={trip.country}
            onOpenImage={setLightboxIndex}
          />
        </section>
      </article>

      <Lightbox
        images={galleryImages}
        activeIndex={lightboxIndex}
        title={trip.title}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Journey"
        message={`Are you sure you want to permanently remove "${trip.title}" (${trip.place}, ${trip.country}) from your travel journal?`}
        confirmLabel="Delete Trip"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteModalOpen(false)}
      />
    </main>
  );
}
