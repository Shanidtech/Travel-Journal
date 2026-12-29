import { useDispatch, useSelector } from 'react-redux';
import {
  ArrowUpDown,
  Calendar,
  LayoutGrid,
  ListOrdered,
  Search,
  X,
} from 'lucide-react';
import { TRIP_CATEGORIES } from '../../data/sampleTrips';
import {
  clearFilters,
  setCategoryFilter,
  setDateFilter,
  setSearchQuery,
  setSortBy,
} from '../../features/trips/tripsSlice';
import { selectTripFilters } from '../../features/trips/tripSelectors';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'highest', label: 'Highest rating' },
  { value: 'lowest', label: 'Lowest rating' },
  { value: 'alphabetical', label: 'Alphabetical (A–Z)' },
];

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
    filters.endDate !== '' ||
    filters.sortBy !== 'newest';

  const categories = ['All', ...TRIP_CATEGORIES];

  return (
    <div className="space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-6">
      {/* Row 1: Search + View Mode */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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

      {/* Row 2: Date Range & Sorting */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label
            htmlFor="filter-start-date"
            className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase"
          >
            <Calendar className="h-3 w-3 text-[var(--accent-gold)]" />
            From Date
          </label>
          <input
            id="filter-start-date"
            type="date"
            value={filters.startDate}
            onChange={(e) =>
              dispatch(setDateFilter({ startDate: e.target.value }))
            }
            className="editorial-input py-2 text-xs"
          />
        </div>

        <div>
          <label
            htmlFor="filter-end-date"
            className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase"
          >
            <Calendar className="h-3 w-3 text-[var(--accent-gold)]" />
            To Date
          </label>
          <input
            id="filter-end-date"
            type="date"
            value={filters.endDate}
            onChange={(e) =>
              dispatch(setDateFilter({ endDate: e.target.value }))
            }
            className="editorial-input py-2 text-xs"
          />
        </div>

        <div>
          <label
            htmlFor="filter-sort"
            className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase"
          >
            <ArrowUpDown className="h-3 w-3 text-[var(--accent-gold)]" />
            Sort By
          </label>
          <select
            id="filter-sort"
            value={filters.sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
            className="editorial-input py-2 text-xs"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 3: Category Pills & Active Filter Clear */}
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
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--accent-gold)] transition hover:bg-[var(--bg-muted)]"
          >
            <X className="h-3.5 w-3.5" />
            <span>Clear all filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
