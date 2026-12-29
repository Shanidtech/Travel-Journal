import { createSelector } from '@reduxjs/toolkit';

export const selectAllTrips = (state) => state.trips.items;
export const selectTripFilters = (state) => state.trips.filters;

export const selectTripById = (tripId) =>
  createSelector([selectAllTrips], (trips) =>
    trips.find((trip) => trip.id === tripId) || null
  );

export const selectFavoriteTrips = createSelector([selectAllTrips], (trips) =>
  trips.filter((trip) => trip.isFavorite)
);

export const selectFilteredTrips = createSelector(
  [selectAllTrips, selectTripFilters],
  (trips, filters) => {
    const query = (filters.searchQuery || '').trim().toLowerCase();

    const filtered = trips.filter((trip) => {
      const title = (trip.title || '').toLowerCase();
      const place = (trip.place || '').toLowerCase();
      const country = (trip.country || '').toLowerCase();
      const startDate = trip.startDate || '';
      const endDate = trip.endDate || startDate;

      if (query) {
        const matchesQuery =
          title.includes(query) ||
          place.includes(query) ||
          country.includes(query);
        if (!matchesQuery) return false;
      }

      if (filters.category && filters.category !== 'All') {
        if (trip.category !== filters.category) return false;
      }

      if (filters.startDate && endDate && endDate < filters.startDate) {
        return false;
      }

      if (filters.endDate && startDate && startDate > filters.endDate) {
        return false;
      }

      return true;
    });

    const sorted = [...filtered];
    switch (filters.sortBy) {
      case 'oldest':
        sorted.sort((a, b) =>
          (a.startDate || '').localeCompare(b.startDate || '')
        );
        break;
      case 'highest':
        sorted.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
        break;
      case 'lowest':
        sorted.sort((a, b) => Number(a.rating || 0) - Number(b.rating || 0));
        break;
      case 'alphabetical':
        sorted.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
        break;
      case 'newest':
      default:
        sorted.sort((a, b) =>
          (b.startDate || '').localeCompare(a.startDate || '')
        );
        break;
    }

    return sorted;
  }
);

/**
 * Merge overlapping trip date ranges so unique travel days are not double-counted.
 */
function calculateUniqueTravelDays(trips) {
  const intervals = trips
    .map((trip) => {
      const start = new Date(`${trip.startDate}T00:00:00`).getTime();
      const end = new Date(`${trip.endDate || trip.startDate}T00:00:00`).getTime();
      if (Number.isNaN(start) || Number.isNaN(end)) return null;
      return [Math.min(start, end), Math.max(start, end)];
    })
    .filter(Boolean)
    .sort((a, b) => a[0] - b[0]);

  if (intervals.length === 0) return 0;

  const merged = [intervals[0]];
  const ONE_DAY_MS = 1000 * 60 * 60 * 24;

  for (let i = 1; i < intervals.length; i += 1) {
    const [start, end] = intervals[i];
    const last = merged[merged.length - 1];
    if (start <= last[1] + ONE_DAY_MS) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  return merged.reduce(
    (sum, [start, end]) => sum + Math.floor((end - start) / ONE_DAY_MS) + 1,
    0
  );
}

export const selectTravelStats = createSelector([selectAllTrips], (trips) => {
  const totalTrips = trips.length;
  const uniqueCountries = new Set(
    trips.map((t) => (t.country || '').trim().toLowerCase()).filter(Boolean)
  ).size;
  const uniqueDestinations = new Set(
    trips.map((t) => (t.place || '').trim().toLowerCase()).filter(Boolean)
  ).size;

  const totalDays = calculateUniqueTravelDays(trips);

  const averageRating =
    totalTrips > 0
      ? Number(
          (
            trips.reduce((sum, trip) => sum + Number(trip.rating || 0), 0) /
            totalTrips
          ).toFixed(1)
        )
      : 0;

  const favoriteCount = trips.filter((trip) => trip.isFavorite).length;

  return {
    totalTrips,
    uniqueCountries,
    uniqueDestinations,
    totalDays,
    averageRating,
    favoriteCount,
  };
});

export const selectDetailedStats = createSelector([selectAllTrips], (trips) => {
  const total = trips.length;
  if (total === 0) {
    return {
      categoryBreakdown: [],
      countryBreakdown: [],
      yearlyActivity: [],
      highestRatedTrip: null,
      mostVisitedCountry: null,
    };
  }

  const categoryMap = new Map();
  const countryMap = new Map();
  const yearMap = new Map();

  for (const trip of trips) {
    const cat = trip.category || 'Other';
    categoryMap.set(cat, (categoryMap.get(cat) || 0) + 1);

    const country = (trip.country || '').trim();
    if (country) {
      countryMap.set(country, (countryMap.get(country) || 0) + 1);
    }

    const year = (trip.startDate || '').slice(0, 4);
    if (/^\d{4}$/.test(year)) {
      yearMap.set(year, (yearMap.get(year) || 0) + 1);
    }
  }

  const categoryBreakdown = Array.from(categoryMap.entries())
    .map(([category, count]) => ({
      category,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count);

  const countryBreakdown = Array.from(countryMap.entries())
    .map(([country, count]) => ({
      country,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count);

  const yearlyActivity = Array.from(yearMap.entries())
    .map(([year, count]) => ({ year, count }))
    .sort((a, b) => a.year.localeCompare(b.year));

  const highestRatedTrip = [...trips].sort((a, b) => {
    const ratingDiff = Number(b.rating || 0) - Number(a.rating || 0);
    if (ratingDiff !== 0) return ratingDiff;
    return (b.startDate || '').localeCompare(a.startDate || '');
  })[0];

  const mostVisitedCountry =
    countryBreakdown.length > 0 ? countryBreakdown[0] : null;

  return {
    categoryBreakdown,
    countryBreakdown,
    yearlyActivity,
    highestRatedTrip,
    mostVisitedCountry,
  };
});
