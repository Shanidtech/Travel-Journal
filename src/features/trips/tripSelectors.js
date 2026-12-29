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
    const query = filters.searchQuery.trim().toLowerCase();

    const filtered = trips.filter((trip) => {
      if (query) {
        const matchesQuery =
          trip.title.toLowerCase().includes(query) ||
          trip.place.toLowerCase().includes(query) ||
          trip.country.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      if (filters.category && filters.category !== 'All') {
        if (trip.category !== filters.category) return false;
      }

      if (filters.startDate && trip.endDate < filters.startDate) {
        return false;
      }

      if (filters.endDate && trip.startDate > filters.endDate) {
        return false;
      }

      return true;
    });

    const sorted = [...filtered];
    switch (filters.sortBy) {
      case 'oldest':
        sorted.sort((a, b) => a.startDate.localeCompare(b.startDate));
        break;
      case 'highest':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'lowest':
        sorted.sort((a, b) => a.rating - b.rating);
        break;
      case 'alphabetical':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => b.startDate.localeCompare(a.startDate));
        break;
    }

    return sorted;
  }
);

export const selectTravelStats = createSelector([selectAllTrips], (trips) => {
  const totalTrips = trips.length;
  const uniqueCountries = new Set(
    trips.map((t) => t.country.trim().toLowerCase()).filter(Boolean)
  ).size;
  const uniqueDestinations = new Set(
    trips.map((t) => t.place.trim().toLowerCase()).filter(Boolean)
  ).size;

  const totalDays = trips.reduce((acc, trip) => {
    const start = new Date(trip.startDate);
    const end = new Date(trip.endDate);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return acc;
    }
    const diffMs = Math.max(0, end.getTime() - start.getTime());
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
    return acc + days;
  }, 0);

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
