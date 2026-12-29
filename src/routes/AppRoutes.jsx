import { Route, Routes } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import AddTripPage from '../pages/AddTripPage';
import TripDetailsPage from '../pages/TripDetailsPage';
import EditTripPage from '../pages/EditTripPage';
import FavoritesPage from '../pages/FavoritesPage';
import StatsPage from '../pages/StatsPage';
import NotFoundPage from '../pages/NotFoundPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/add" element={<AddTripPage />} />
      <Route path="/trip/:id" element={<TripDetailsPage />} />
      <Route path="/edit/:id" element={<EditTripPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/stats" element={<StatsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
