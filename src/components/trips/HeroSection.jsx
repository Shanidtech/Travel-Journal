import { Link } from 'react-router-dom';
import { ArrowDownRight, Feather } from 'lucide-react';
import { HERO_IMAGE, handleImageError } from '../../utils/images';

export default function HeroSection() {
  const scrollToExplore = () => {
    const el = document.getElementById('explore');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative isolate min-h-[78vh] overflow-hidden border-b border-[var(--border-subtle)] bg-[#0d1713] text-[#f2ede2] sm:min-h-[84vh]">
      <img
        src={HERO_IMAGE}
        alt="Layered mountain ridges at golden hour"
        onError={handleImageError}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0d1713] via-[#0d1713]/55 to-[#0d1713]/30"
      />

      <div className="editorial-container flex min-h-[78vh] flex-col justify-end py-16 sm:min-h-[84vh] sm:py-24">
        <div className="max-w-3xl">
          <p className="hero-enter text-xs font-semibold tracking-[0.28em] text-[#d4af6a] uppercase">
            Field Notes &amp; Dispatches
          </p>
          <h1 className="font-editorial hero-enter-delay-1 mt-4 text-4xl leading-[1.06] font-semibold tracking-tight text-[#fdfbf7] sm:text-6xl lg:text-7xl">
            Every road leaves a story worth keeping.
          </h1>
          <p className="hero-enter-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[#d7ddd5] sm:text-lg">
            Collect your destinations, photographs, and quiet observations in an
            editorial archive designed for thoughtful travelers.
          </p>

          <div className="hero-enter-delay-2 mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToExplore}
              className="inline-flex items-center gap-2 rounded-full bg-[#d4af6a] px-6 py-3 text-sm font-semibold text-[#0d1713] transition hover:bg-[#e0be7c] active:scale-95"
            >
              <span>Explore Trips</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>
            <Link
              to="/add"
              className="inline-flex items-center gap-2 rounded-full border border-[#f2ede2]/30 bg-[#13221c]/70 px-6 py-3 text-sm font-medium text-[#f2ede2] backdrop-blur-sm transition hover:border-[#d4af6a] hover:text-[#d4af6a]"
            >
              <Feather className="h-4 w-4" />
              <span>Add Your Story</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
