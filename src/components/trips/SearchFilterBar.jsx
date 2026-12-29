import { useDispatch, useSelector } from 'react-redux';
import { LayoutGrid, ListOrdered, Search, X } from 'lucide-react';
import { TRIP_CATEGORIES } from '../../data/sampleTrips';
import {
  clearFilters,
  setCategoryFilter,
  setSearchQuery,
} from '../../features/trips/tripsSlice';
import { selectTripFilters } from '../../features/trips/tripSelectors';

export default function SearchFilterBar({
  viewMode,
  onViewModeChange,
  totalResults,
}) {
  const dispatch = useDispatch();
  const filters = useSelector(selectTripFilters);

  const hasActiveFilter =
    filters.searchQuery.trim() !== '' ||
    filters.category !== 'All' ||
    filters.startDate !== '' ||
    filters.endDate !== '';

  const categories = ['All', ...TRIP_CATEGORIES];

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 lg:max-w-md">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="search"
            value={filters.searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            placeholder="Search by title, destination, or country..."
            aria-label="Search trips"
            className="editorial-input pl-10"
          />
        </div>

        {/* View Toggle & Count */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-[var(--text-muted)]">
            Showing {totalResults} {totalResults === 1 ? 'journey' : 'journeys'}
          </span>

          <div
            role="group"
            aria-label="View mode"
            className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                viewMode === 'grid'
                  ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('timeline')}
              aria-pressed={viewMode === 'timeline'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                viewMode === 'timeline'
                  ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <ListOrdered className="h-3.5 w-3.5" />
              <span>Timeline</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((category) => {
          const isActive = filters.category === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => dispatch(setCategoryFilter(category))}
              aria-pressed={isActive}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                isActive
                  ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#0d1713]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]/50 hover:text-[var(--text-primary)]'
              }`}
            >
              {category}
            </button>
          );
        })}

        {hasActiveFilter && (
          <button
            type="button"
            onClick={() => dispatch(clearFilters())}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--accent-gold)] transition hover:bg-[var(--bg-muted)]"
          >
            <X className="h-3.5 w-3.5" />
            <span>Clear filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
