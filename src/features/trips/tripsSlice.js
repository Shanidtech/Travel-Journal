import { createSlice } from '@reduxjs/toolkit';
import { sampleTrips } from '../../data/sampleTrips';
import { loadFromStorage, STORAGE_KEYS } from '../../utils/storage';

function loadInitialTrips() {
  const stored = loadFromStorage(STORAGE_KEYS.TRIPS, null);
  if (Array.isArray(stored)) {
    return stored;
  }
  return sampleTrips;
}

const initialState = {
  items: loadInitialTrips(),
  filters: {
    searchQuery: '',
    category: 'All',
    startDate: '',
    endDate: '',
    sortBy: 'newest',
  },
};

const tripsSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    addTrip: (state, action) => {
      state.items.unshift(action.payload);
    },
    updateTrip: (state, action) => {
      const idx = state.items.findIndex((trip) => trip.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = { ...state.items[idx], ...action.payload };
      }
    },
    deleteTrip: (state, action) => {
      state.items = state.items.filter((trip) => trip.id !== action.payload);
    },
    toggleFavorite: (state, action) => {
      const trip = state.items.find((item) => item.id === action.payload);
      if (trip) {
        trip.isFavorite = !trip.isFavorite;
      }
    },
    setSearchQuery: (state, action) => {
      state.filters.searchQuery = action.payload;
    },
    setCategoryFilter: (state, action) => {
      state.filters.category = action.payload;
    },
    setDateFilter: (state, action) => {
      const { startDate, endDate } = action.payload;
      if (startDate !== undefined) state.filters.startDate = startDate;
      if (endDate !== undefined) state.filters.endDate = endDate;
    },
    setSortBy: (state, action) => {
      state.filters.sortBy = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {
        searchQuery: '',
        category: 'All',
        startDate: '',
        endDate: '',
        sortBy: 'newest',
      };
    },
    resetToSampleTrips: (state) => {
      state.items = sampleTrips;
    },
  },
});

export const {
  addTrip,
  updateTrip,
  deleteTrip,
  toggleFavorite,
  setSearchQuery,
  setCategoryFilter,
  setDateFilter,
  setSortBy,
  clearFilters,
  resetToSampleTrips,
} = tripsSlice.actions;

export const editTrip = updateTrip;

export default tripsSlice.reducer;
