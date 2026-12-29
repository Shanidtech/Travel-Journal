import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  ArrowUpRight,
  Award,
  Calendar,
  Compass,
  Globe,
  Heart,
  MapPin,
  Plus,
  Star,
} from 'lucide-react';
import {
  selectDetailedStats,
  selectTravelStats,
} from '../features/trips/tripSelectors';

export default function StatsPage() {
  const stats = useSelector(selectTravelStats);
  const details = useSelector(selectDetailedStats);

  const kpis = [
    {
      label: 'Total Trips',
      value: stats.totalTrips,
      icon: Compass,
    },
    {
      label: 'Countries Visited',
      value: stats.uniqueCountries,
      icon: Globe,
    },
    {
      label: 'Unique Destinations',
      value: stats.uniqueDestinations,
      icon: MapPin,
    },
    {
      label: 'Unique Travel Days',
      value: stats.totalDays,
      icon: Calendar,
    },
    {
      label: 'Average Rating',
      value: `${stats.averageRating} / 5`,
      icon: Star,
    },
    {
      label: 'Favourite Trips',
      value: stats.favoriteCount,
      icon: Heart,
    },
  ];

  return (
    <main className="editorial-container py-12 sm:py-16">
      <header className="mb-10 border-b border-[var(--border-subtle)] pb-8">
        <p className="text-xs font-semibold tracking-[0.24em] text-[var(--accent-gold)] uppercase">
          Archive Analytics
        </p>
        <h1 className="font-editorial mt-2 text-4xl font-semibold sm:text-5xl">
          Travel Statistics
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          Dynamic insights computed directly from your recorded journeys,
          including deduplicated travel days, category balance, and top-rated
          dispatches.
        </p>
      </header>

      {stats.totalTrips === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-16 text-center">
          <Compass className="mx-auto h-10 w-10 text-[var(--accent-gold)]" />
          <h2 className="font-editorial mt-4 text-3xl font-semibold">
            No travel data to analyze yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            Record your first journey to unlock dynamic country counts, travel
            day totals, and category breakdowns.
          </p>
          <Link to="/add" className="btn-primary mt-6">
            <Plus className="h-4 w-4" />
            <span>Add Your First Trip</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-10">
          {/* KPI Grid */}
          <section
            aria-label="Key travel metrics"
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
          >
            {kpis.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="editorial-card p-5">
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-[var(--accent-gold)]" />
                  </div>
                  <p className="font-editorial mt-3 text-3xl font-semibold text-[var(--text-primary)]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[11px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </section>

          {/* Breakdowns */}
          <section className="grid gap-6 lg:grid-cols-2">
            {/* Trips by Category */}
            <div className="editorial-card p-6 sm:p-7">
              <h2 className="font-editorial text-2xl font-semibold">
                Trips by Category
              </h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Distribution across travel styles
              </p>

              <div className="mt-6 space-y-4">
                {details.categoryBreakdown.map((item) => (
                  <div key={item.category} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[var(--text-primary)]">
                        {item.category}
                      </span>
                      <span className="text-[var(--text-muted)]">
                        {item.count} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-muted)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent-gold)] transition-all duration-500"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Countries Visited */}
            <div className="editorial-card p-6 sm:p-7">
              <h2 className="font-editorial text-2xl font-semibold">
                Countries Visited
              </h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Dispatches grouped by nation
              </p>

              <div className="mt-6 space-y-4">
                {details.countryBreakdown.map((item) => (
                  <div key={item.country} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[var(--text-primary)]">
                        {item.country}
                      </span>
                      <span className="text-[var(--text-muted)]">
                        {item.count} {item.count === 1 ? 'trip' : 'trips'} (
                        {item.percentage}%)
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-muted)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-500"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Activity by Year & Highlights */}
          <section className="grid gap-6 lg:grid-cols-12">
            {/* Yearly Activity */}
            <div className="editorial-card p-6 sm:p-7 lg:col-span-6">
              <h2 className="font-editorial text-2xl font-semibold">
                Travel Activity by Year
              </h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Number of journeys started per year
              </p>

              <div className="mt-6 flex items-end gap-4 pt-4">
                {details.yearlyActivity.map((item) => {
                  const maxCount = Math.max(
                    ...details.yearlyActivity.map((y) => y.count),
                    1
                  );
                  const heightPct = Math.max(
                    18,
                    Math.round((item.count / maxCount) * 100)
                  );
                  return (
                    <div
                      key={item.year}
                      className="flex flex-1 flex-col items-center gap-2"
                    >
                      <span className="text-xs font-semibold text-[var(--accent-gold)]">
                        {item.count}
                      </span>
                      <div className="flex h-36 w-full max-w-14 items-end rounded-xl bg-[var(--bg-muted)] p-1.5">
                        <div
                          className="w-full rounded-lg bg-[var(--accent-gold)] transition-all duration-500"
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-[var(--text-secondary)]">
                        {item.year}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Highlights */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              {details.highestRatedTrip && (
                <div className="editorial-card flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase">
                      <Award className="h-4 w-4" />
                      Highest-Rated Dispatch
                    </p>
                    <h3 className="font-editorial mt-2 text-2xl font-semibold">
                      {details.highestRatedTrip.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {details.highestRatedTrip.place},{' '}
                      {details.highestRatedTrip.country} •{' '}
                      {details.highestRatedTrip.rating}.0 / 5
                    </p>
                  </div>

                  <Link
                    to={`/trip/${details.highestRatedTrip.id}`}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase hover:opacity-80"
                  >
                    <span>Read Story</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}

              {details.mostVisitedCountry && (
                <div className="editorial-card flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-[var(--accent-gold)] uppercase">
                      <Globe className="h-4 w-4" />
                      Most Visited Country
                    </p>
                    <h3 className="font-editorial mt-2 text-2xl font-semibold">
                      {details.mostVisitedCountry.country}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {details.mostVisitedCountry.count}{' '}
                      {details.mostVisitedCountry.count === 1
                        ? 'recorded journey'
                        : 'recorded journeys'}{' '}
                      ({details.mostVisitedCountry.percentage}% of your archive)
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
