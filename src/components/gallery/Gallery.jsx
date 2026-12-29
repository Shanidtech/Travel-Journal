import { Camera, Expand } from 'lucide-react';
import { handleImageError } from '../../utils/images';

export default function Gallery({ images, title, place, country, onOpenImage }) {
  if (!Array.isArray(images) || images.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-12 text-center">
        <Camera className="mx-auto h-8 w-8 text-[var(--accent-gold)]" />
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          No photographs have been added to this dispatch gallery yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-editorial text-2xl font-semibold sm:text-3xl">
          Visual Archive
        </h2>
        <span className="editorial-badge">
          {images.length} {images.length === 1 ? 'Photograph' : 'Photographs'}
        </span>
      </div>

      <div
        className={`grid gap-4 ${
          images.length === 1
            ? 'grid-cols-1'
            : images.length === 2
              ? 'sm:grid-cols-2'
              : 'sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {images.map((src, index) => (
          <button
            key={`${src.slice(0, 30)}-${index}`}
            type="button"
            onClick={() => onOpenImage(index)}
            aria-label={`Open photograph ${index + 1} of ${images.length} in fullscreen viewer`}
            className="editorial-card group relative overflow-hidden text-left"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--bg-muted)]">
              <img
                src={src}
                alt={`${title} in ${place}, ${country} — photo ${index + 1}`}
                onError={handleImageError}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <span className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100 group-focus-visible:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
