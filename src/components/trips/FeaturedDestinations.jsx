import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import { selectAllTrips } from '../../features/trips/tripSelectors';
import { formatDateRange } from '../../utils/date';
import { handleImageError } from '../../utils/images';

export default function FeaturedDestinations() {
  const allTrips = useSelector(selectAllTrips);

  if (allTrips.length === 0) return null;

  const featured = [...allTrips]
    .sort((a, b) => {
      if (a.isFavorite !== b.isFavorite) return a.isFavorite ? -1 : 1;
      return b.rating - a.rating;
    })
    .slice(0, 3);

  const [leadTrip, ...secondaryTrips] = featured;

  return (
    <section
      aria-labelledby="featured-heading"
      className="editorial-container py-16 sm:py-20"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.24em] text-[var(--accent-gold)] uppercase">
            Editor&apos;s Selection
          </p>
          <h2
            id="featured-heading"
            className="font-editorial mt-2 text-3xl font-semibold sm:text-4xl"
          >
            Featured Dispatches
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)]">
          Highlighted journeys from your archive, selected from your highest
          rated and favourited stories.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Lead Feature */}
        {leadTrip && (
          <Link
            to={`/trip/${leadTrip.id}`}
            className="editorial-card group relative flex min-h-[380px] flex-col justify-end overflow-hidden lg:col-span-7 lg:min-h-[460px]"
          >
            <img
              src={leadTrip.coverImage}
              alt={`${leadTrip.place}, ${leadTrip.country}`}
              onError={handleImageError}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0d1713]/95 via-[#0d1713]/45 to-transparent"
            />
            <div className="relative z-10 p-6 text-[#f2ede2] sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-full border border-[#d4af6a]/40 bg-[#13221c]/80 px-3 py-1 font-semibold tracking-wider text-[#d4af6a] uppercase">
                  {leadTrip.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#e5dcc9]">
                  <Star className="h-3.5 w-3.5 fill-[#d4af6a] text-[#d4af6a]" />
                  {leadTrip.rating}/5
                </span>
              </div>
              <h3 className="font-editorial mt-3 text-3xl font-semibold text-white sm:text-4xl">
                {leadTrip.title}
              </h3>
              <p className="mt-2 line-clamp-2 max-w-xl text-sm text-[#d7ddd5]">
                {leadTrip.description}
              </p>
              <div className="mt-4 flex items-center justify-between text-xs text-[#c8cfc6]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#d4af6a]" />
                  {leadTrip.place}, {leadTrip.country} •{' '}
                  {formatDateRange(leadTrip.startDate, leadTrip.endDate)}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#d4af6a]">
                  Read Story <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Secondary Features */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {secondaryTrips.map((trip) => (
            <Link
              key={trip.id}
              to={`/trip/${trip.id}`}
              className="editorial-card group relative flex min-h-[218px] flex-1 flex-col justify-end overflow-hidden"
            >
              <img
                src={trip.coverImage}
                alt={`${trip.place}, ${trip.country}`}
                onError={handleImageError}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0d1713]/95 via-[#0d1713]/45 to-transparent"
              />
              <div className="relative z-10 p-6 text-[#f2ede2]">
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#d4af6a] uppercase">
                  {trip.category} • {trip.country}
                </span>
                <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-white">
                  {trip.title}
                </h3>
                <div className="mt-2 flex items-center justify-between text-xs text-[#c8cfc6]">
                  <span>{trip.place}</span>
                  <span className="inline-flex items-center gap-1 text-[#d4af6a]">
                    Open <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
