import { configureStore } from '@reduxjs/toolkit';
import tripsReducer from '../features/trips/tripsSlice';
import { saveToStorage, STORAGE_KEYS } from '../utils/storage';

export const store = configureStore({
  reducer: {
    trips: tripsReducer,
  },
});

let previousTrips = store.getState().trips.items;
store.subscribe(() => {
  const currentTrips = store.getState().trips.items;
  if (currentTrips !== previousTrips) {
    previousTrips = currentTrips;
    saveToStorage(STORAGE_KEYS.TRIPS, currentTrips);
  }
});
