import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import StoredImage from '../common/StoredImage';

export default function Lightbox({
  images,
  activeIndex,
  title,
  onClose,
  onChangeIndex,
}) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && images.length > 0;

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        event.target?.isContentEditable
      ) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === 'function'
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const safeIndex = Math.min(activeIndex, images.length - 1);
  const currentSrc = images[safeIndex];
  const hasMultiple = images.length > 1;

  const handlePrev = (e) => {
    e.stopPropagation();
    onChangeIndex((safeIndex - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    onChangeIndex((safeIndex + 1) % images.length);
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photo lightbox`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#070d0a]/95 p-4 text-[#f2ede2] backdrop-blur-md transition-opacity sm:p-6"
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate font-editorial text-xl font-semibold text-white sm:text-2xl">
            {title}
          </p>
          <p className="text-xs tracking-wider text-[#c8cfc6] uppercase">
            Photo {safeIndex + 1} of {images.length}
          </p>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#d4af6a] hover:text-[#d4af6a]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex flex-1 items-center justify-center py-4">
        {hasMultiple && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photograph"
            className="absolute left-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white transition hover:border-[#d4af6a] hover:text-[#d4af6a] sm:left-4"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        <figure
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[76vh] max-w-5xl items-center justify-center"
        >
          <StoredImage
            src={currentSrc}
            alt={`${title} — photograph ${safeIndex + 1} of ${images.length}`}
            className="max-h-[76vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
          />
        </figure>

        {hasMultiple && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photograph"
            className="absolute right-1 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white transition hover:border-[#d4af6a] hover:text-[#d4af6a] sm:right-4"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      {/* Thumbnail Strip / Counter */}
      <div
        className="flex items-center justify-center gap-2 overflow-x-auto py-1"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple &&
          images.map((src, idx) => (
            <button
              key={`${src.slice(0, 24)}-${idx}`}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={`View photograph ${idx + 1}`}
              aria-current={idx === safeIndex ? 'true' : undefined}
              className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg border transition ${
                idx === safeIndex
                  ? 'border-[#d4af6a] ring-2 ring-[#d4af6a]/50'
                  : 'border-white/15 opacity-55 hover:opacity-90'
              }`}
            >
              <StoredImage
                src={src}
                alt=""
                className="h-full w-full object-cover"
              />
            </button>
          ))}
      </div>
    </div>
  );
}
