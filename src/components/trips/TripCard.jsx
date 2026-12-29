import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  Calendar,
  Eye,
  Heart,
  MapPin,
  Pencil,
  Star,
  Trash2,
} from 'lucide-react';
import { toggleFavorite } from '../../features/trips/tripsSlice';
import { useToast } from '../../hooks/useToast';
import { calculateTripDays, formatDateRange } from '../../utils/date';
import { handleImageError } from '../../utils/images';

export default function TripCard({ trip, onRequestDelete }) {
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const days = calculateTripDays(trip.startDate, trip.endDate);

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(trip.id));
    showToast(
      trip.isFavorite
        ? `Removed "${trip.title}" from favourites`
        : `Saved "${trip.title}" to favourites`,
      { type: 'info', duration: 2500 }
    );
  };

  return (
    <article className="editorial-card group flex flex-col overflow-hidden">
      {/* Cover Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-muted)]">
        <Link to={`/trip/${trip.id}`} className="block h-full w-full">
          <img
            src={trip.coverImage}
            alt={`${trip.place}, ${trip.country}`}
            onError={handleImageError}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="pointer-events-auto rounded-full border border-white/15 bg-[#0d1713]/75 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#f2ede2] uppercase backdrop-blur-sm">
            {trip.category}
          </span>
          <button
            type="button"
            onClick={handleToggleFavorite}
            aria-label={
              trip.isFavorite ? 'Remove from favourites' : 'Add to favourites'
            }
            aria-pressed={trip.isFavorite}
            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0d1713]/75 text-[#f2ede2] backdrop-blur-sm transition hover:border-[#d4af6a] active:scale-90"
          >
            <Heart
              className={`h-4 w-4 transition ${
                trip.isFavorite
                  ? 'fill-[#d4af6a] text-[#d4af6a]'
                  : 'text-[#f2ede2]'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-gold)]">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            {trip.place}, {trip.country}
          </span>
          <span
            className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]"
            aria-label={`Rated ${trip.rating} out of 5`}
          >
            <Star className="h-3.5 w-3.5 fill-[var(--accent-gold)] text-[var(--accent-gold)]" />
            {trip.rating}.0
          </span>
        </div>

        <Link to={`/trip/${trip.id}`} className="mt-2.5 block">
          <h3 className="font-editorial text-2xl leading-snug font-semibold text-[var(--text-primary)] transition group-hover:text-[var(--accent-gold)]">
            {trip.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
          {trip.description || trip.story}
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <Calendar className="h-3.5 w-3.5 shrink-0" />
          <span>{formatDateRange(trip.startDate, trip.endDate)}</span>
          <span aria-hidden="true">•</span>
          <span>
            {days} {days === 1 ? 'day' : 'days'}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <Link
            to={`/trip/${trip.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--accent-gold)] uppercase transition hover:opacity-80"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Story</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <Link
              to={`/edit/${trip.id}`}
              aria-label={`Edit ${trip.title}`}
              className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
            >
              <Pencil className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => onRequestDelete?.(trip)}
              aria-label={`Delete ${trip.title}`}
              className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-red-500/10 hover:text-red-500"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
