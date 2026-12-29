import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpDown, Calendar, MapPin, Star } from 'lucide-react';
import { formatDateRange } from '../../utils/date';
import { handleImageError } from '../../utils/images';

export default function TripTimeline({ trips }) {
  const [order, setOrder] = useState('newest');

  const orderedTrips = useMemo(() => {
    const copy = [...trips];
    copy.sort((a, b) =>
      order === 'newest'
        ? b.startDate.localeCompare(a.startDate)
        : a.startDate.localeCompare(b.startDate)
    );
    return copy;
  }, [trips, order]);

  return (
    <div id="timeline-anchor" className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[var(--text-secondary)]">
          Chronological dispatch log ({orderedTrips.length}{' '}
          {orderedTrips.length === 1 ? 'entry' : 'entries'})
        </p>
        <button
          type="button"
          onClick={() =>
            setOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))
          }
          className="btn-secondary py-2 text-xs"
        >
          <ArrowUpDown className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
          <span>{order === 'newest' ? 'Newest First' : 'Oldest First'}</span>
        </button>
      </div>

      <div className="relative pl-6 md:pl-0">
        {/* Vertical Timeline Line */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2 w-px bg-[var(--border-subtle)] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-10">
          {orderedTrips.map((trip, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={trip.id}
                className="relative grid items-center gap-6 md:grid-cols-2"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-6 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg-primary)] bg-[var(--accent-gold)] md:left-1/2 md:-translate-x-1/2"
                />

                <div
                  className={`${
                    isLeft ? 'md:pr-10' : 'md:col-start-2 md:pl-10'
                  }`}
                >
                  <article className="editorial-card group overflow-hidden p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-gold)]">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDateRange(trip.startDate, trip.endDate)}
                      </span>
                      <span className="editorial-badge">{trip.category}</span>
                    </div>

                    <div className="mt-4 overflow-hidden rounded-xl bg-[var(--bg-muted)]">
                      <Link to={`/trip/${trip.id}`}>
                        <img
                          src={trip.coverImage}
                          alt={`${trip.place}, ${trip.country}`}
                          onError={handleImageError}
                          className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        />
                      </Link>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                        {trip.place}, {trip.country}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--text-primary)]">
                        <Star className="h-3.5 w-3.5 fill-[var(--accent-gold)] text-[var(--accent-gold)]" />
                        {trip.rating}.0
                      </span>
                    </div>

                    <Link to={`/trip/${trip.id}`} className="mt-2 block">
                      <h3 className="font-editorial text-2xl font-semibold text-[var(--text-primary)] transition group-hover:text-[var(--accent-gold)]">
                        {trip.title}
                      </h3>
                    </Link>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {trip.story}
                    </p>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
