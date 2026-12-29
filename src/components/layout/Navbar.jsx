import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Compass,
  Heart,
  Menu,
  Monitor,
  Moon,
  Plus,
  Sun,
  X,
} from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { selectFavoriteTrips } from '../../features/trips/tripSelectors';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const locationKey = `${location.pathname}${location.hash}`;
  const [openLocationKey, setOpenLocationKey] = useState(null);
  const mobileOpen = openLocationKey === locationKey;

  const { themeMode, toggleTheme } = useTheme();
  const favoriteCount = useSelector(selectFavoriteTrips).length;

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpenLocationKey(null);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleSectionLink = (sectionId) => {
    setOpenLocationKey(null);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const ThemeIcon =
    themeMode === 'dark' ? Moon : themeMode === 'light' ? Sun : Monitor;
  const themeLabel =
    themeMode === 'dark'
      ? 'Dark theme'
      : themeMode === 'light'
        ? 'Light theme'
        : 'System theme';

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-[var(--accent-gold)]'
        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="editorial-container flex h-18 items-center justify-between gap-4"
      >
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[var(--text-primary)] transition hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--accent-gold)]/40 bg-[var(--bg-elevated)] text-[var(--accent-gold)]">
            <Compass className="h-4.5 w-4.5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-editorial text-xl font-semibold tracking-wide">
              Wanderleaf
            </span>
            <span className="text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
              Travel Journal
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <button
            type="button"
            onClick={() => handleSectionLink('explore')}
            className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Explore
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('timeline-anchor')}
            className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Timeline
          </button>
          <NavLink to="/favorites" className={navLinkClass}>
            <span className="inline-flex items-center gap-1.5">
              Favourites
              {favoriteCount > 0 && (
                <span className="rounded-full bg-[var(--bg-muted)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--accent-gold)]">
                  {favoriteCount}
                </span>
              )}
            </span>
          </NavLink>
          <NavLink to="/stats" className={navLinkClass}>
            Statistics
          </NavLink>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch theme (current: ${themeLabel})`}
            title={`Theme: ${themeLabel} (click to cycle)`}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
          >
            <ThemeIcon className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            <span className="capitalize">{themeMode}</span>
          </button>

          <Link to="/add" className="btn-primary">
            <Plus className="h-4 w-4" />
            <span>Add Trip</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch theme (current: ${themeLabel})`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-gold)]"
          >
            <ThemeIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setOpenLocationKey((prev) =>
                prev === locationKey ? null : locationKey
              )
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <button
              type="button"
              onClick={() => handleSectionLink('explore')}
              className="text-left text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Explore
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('timeline-anchor')}
              className="text-left text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Timeline
            </button>
            <NavLink to="/favorites" className={navLinkClass}>
              <span className="inline-flex items-center gap-2">
                <Heart className="h-4 w-4" />
                Favourites ({favoriteCount})
              </span>
            </NavLink>
            <NavLink to="/stats" className={navLinkClass}>
              Statistics
            </NavLink>
            <Link to="/add" className="btn-primary mt-2 w-full justify-center">
              <Plus className="h-4 w-4" />
              <span>Add Trip</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
