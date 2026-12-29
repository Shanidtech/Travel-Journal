import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ImagePlus,
  MapPin,
  Sparkles,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { TRIP_CATEGORIES } from '../../data/sampleTrips';
import { useImageUpload } from '../../hooks/useImageUpload';
import {
  SAMPLE_LOCAL_IMAGES,
  isValidImageSource,
} from '../../utils/images';
import { formatDateRange } from '../../utils/date';
import StoredImage from '../common/StoredImage';
import {
  validateStep1,
  validateStep2,
  validateStep3,
  validateTripForm,
} from '../../utils/validation';

const STEPS = [
  { id: 1, label: 'Basic Info', subtitle: 'Destination & dates' },
  { id: 2, label: 'Photographs', subtitle: 'Cover & gallery' },
  { id: 3, label: 'Travel Story', subtitle: 'Narrative & moments' },
  { id: 4, label: 'Review & Save', subtitle: 'Final dispatch check' },
];

const EMPTY_VALUES = {
  title: '',
  place: '',
  country: '',
  category: TRIP_CATEGORIES[0],
  startDate: '',
  endDate: '',
  rating: 5,
  coverImage: '',
  gallery: [],
  description: '',
  moments: '',
  story: '',
};

export default function TripForm({
  initialValues = null,
  submitLabel = 'Save Trip',
  onSubmit,
  onCancel,
}) {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState(() => ({
    ...EMPTY_VALUES,
    ...initialValues,
    gallery: Array.isArray(initialValues?.gallery)
      ? initialValues.gallery
      : [],
  }));
  const [errors, setErrors] = useState({});
  const [coverUrlInput, setCoverUrlInput] = useState(
    initialValues?.coverImage?.startsWith('http')
      ? initialValues.coverImage
      : ''
  );
  const [galleryUrlInput, setGalleryUrlInput] = useState('');
  const [dragTarget, setDragTarget] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const coverFileRef = useRef(null);
  const galleryFileRef = useRef(null);
  const { isUploading, uploadSingleFile, uploadMultipleFiles } =
    useImageUpload();

  const updateField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateCurrentStep = (targetStep = step) => {
    let stepErrors = {};
    if (targetStep === 1) stepErrors = validateStep1(values);
    if (targetStep === 2) stepErrors = validateStep2(values);
    if (targetStep === 3) stepErrors = validateStep3(values);

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateCurrentStep(step)) return;
    setStep((prev) => Math.min(4, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStepClick = (targetStep) => {
    if (targetStep <= step) {
      setErrors({});
      setStep(targetStep);
      return;
    }
    if (validateCurrentStep(step)) {
      setStep(targetStep);
    }
  };

  const handleApplyCoverUrl = () => {
    const trimmed = coverUrlInput.trim();
    if (!isValidImageSource(trimmed)) {
      setErrors((prev) => ({
        ...prev,
        coverImage: 'Please enter a valid http(s):// or /images/ image URL.',
      }));
      return;
    }
    updateField('coverImage', trimmed);
  };

  const handleAddGalleryUrl = () => {
    const trimmed = galleryUrlInput.trim();
    if (!isValidImageSource(trimmed)) {
      setErrors((prev) => ({
        ...prev,
        gallery: 'Please enter a valid http(s):// or /images/ image URL.',
      }));
      return;
    }
    if (!values.gallery.includes(trimmed)) {
      updateField('gallery', [...values.gallery, trimmed]);
    }
    setGalleryUrlInput('');
  };

  const handleCoverFiles = async (fileList) => {
    const file = fileList?.[0];
    if (!file) return;
    try {
      const idbRef = await uploadSingleFile(file);
      updateField('coverImage', idbRef);
      setCoverUrlInput('');
    } catch (err) {
      setErrors((prev) => ({ ...prev, coverImage: err.message }));
    }
  };

  const handleGalleryFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;
    try {
      const uploadedRefs = await uploadMultipleFiles(files);
      if (uploadedRefs.length > 0) {
        updateField('gallery', [...values.gallery, ...uploadedRefs]);
      }
      if (uploadedRefs.length < files.length) {
        setErrors((prev) => ({
          ...prev,
          gallery:
            'Some files were skipped (only image files under 4 MB are supported).',
        }));
      }
    } catch (err) {
      setErrors((prev) => ({ ...prev, gallery: err.message }));
    }
  };

  const handleRemoveGalleryItem = (indexToRemove) => {
    updateField(
      'gallery',
      values.gallery.filter((_, idx) => idx !== indexToRemove)
    );
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    const allErrors = validateTripForm(values);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      if (allErrors.title || allErrors.place || allErrors.country || allErrors.startDate || allErrors.endDate || allErrors.rating) {
        setStep(1);
      } else if (allErrors.coverImage || allErrors.gallery) {
        setStep(2);
      } else {
        setStep(3);
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const normalizedGallery =
        values.gallery.length > 0
          ? values.gallery
          : [values.coverImage];

      await onSubmit({
        ...values,
        title: values.title.trim(),
        place: values.place.trim(),
        country: values.country.trim(),
        rating: Number(values.rating),
        description:
          values.description.trim() ||
          values.story.trim().slice(0, 140),
        moments: values.moments.trim(),
        story: values.story.trim(),
        gallery: normalizedGallery,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleFinalSubmit} noValidate className="space-y-8">
      {/* Progress Stepper */}
      <nav aria-label="Form progress">
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STEPS.map((item) => {
            const isActive = step === item.id;
            const isCompleted = step > item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleStepClick(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                    isActive
                      ? 'border-[var(--accent-gold)] bg-[var(--bg-elevated)] shadow-sm'
                      : isCompleted
                        ? 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-gold)]/50'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 opacity-75'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      isCompleted
                        ? 'bg-[var(--accent-gold)] text-[#0d1713]'
                        : isActive
                          ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
                          : 'bg-[var(--bg-muted)] text-[var(--text-muted)]'
                    }`}
                  >
                    {isCompleted ? <Check className="h-3.5 w-3.5" /> : item.id}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-semibold text-[var(--text-primary)]">
                      {item.label}
                    </span>
                    <span className="block truncate text-[11px] text-[var(--text-muted)]">
                      {item.subtitle}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Step Content */}
      <div className="editorial-card p-6 sm:p-8">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-editorial text-2xl font-semibold sm:text-3xl">
                Basic Information
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Where did you travel, when did you go, and how did it feel?
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="trip-title"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase"
                >
                  Trip Title *
                </label>
                <input
                  id="trip-title"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.title)}
                  aria-describedby={errors.title ? 'trip-title-error' : undefined}
                  value={values.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  placeholder="e.g. Misty Morning Tea in Arashiyama"
                  className="editorial-input"
                />
                {errors.title && (
                  <p id="trip-title-error" role="alert" className="mt-1.5 text-xs text-red-500">
                    {errors.title}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="trip-place"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase"
                >
                  Destination / Place *
                </label>
                <input
                  id="trip-place"
                  type="text"
                  value={values.place}
                  onChange={(e) => updateField('place', e.target.value)}
                  placeholder="e.g. Kyoto"
                  className="editorial-input"
                />
                {errors.place && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.place}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="trip-country"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase"
                >
                  Country *
                </label>
                <input
                  id="trip-country"
                  type="text"
                  value={values.country}
                  onChange={(e) => updateField('country', e.target.value)}
                  placeholder="e.g. Japan"
                  className="editorial-input"
                />
                {errors.country && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.country}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="trip-category"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase"
                >
                  Category *
                </label>
                <select
                  id="trip-category"
                  value={values.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  className="editorial-input"
                >
                  {TRIP_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.category}
                  </p>
                )}
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Rating (1–5) *
                </span>
                <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2">
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const active = Number(values.rating) >= starValue;
                    return (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => updateField('rating', starValue)}
                        aria-label={`Rate ${starValue} out of 5`}
                        className="rounded-md p-1 transition hover:scale-110"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            active
                              ? 'fill-[var(--accent-gold)] text-[var(--accent-gold)]'
                              : 'text-[var(--text-muted)]'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-auto text-xs font-semibold text-[var(--text-secondary)]">
                    {values.rating}/5
                  </span>
                </div>
                {errors.rating && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.rating}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="trip-start"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase"
                >
                  Start Date *
                </label>
                <input
                  id="trip-start"
                  type="date"
                  value={values.startDate}
                  onChange={(e) => updateField('startDate', e.target.value)}
                  className="editorial-input"
                />
                {errors.startDate && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.startDate}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="trip-end"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase"
                >
                  End Date *
                </label>
                <input
                  id="trip-end"
                  type="date"
                  value={values.endDate}
                  onChange={(e) => updateField('endDate', e.target.value)}
                  className="editorial-input"
                />
                {errors.endDate && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.endDate}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div>
              <h2 className="font-editorial text-2xl font-semibold sm:text-3xl">
                Photographs
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Choose a cover photograph and optional gallery images from local
                files, image URLs, or curated sample artwork.
              </p>
            </div>

            {/* Cover Photo Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Cover Photograph *
                </label>
                {values.coverImage && (
                  <button
                    type="button"
                    onClick={() => updateField('coverImage', '')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-red-500 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove cover
                  </button>
                )}
              </div>

              {values.coverImage ? (
                <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]">
                  <StoredImage
                    src={values.coverImage}
                    alt="Selected cover preview"
                    className="aspect-[16/9] max-h-80 w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragTarget('cover');
                  }}
                  onDragLeave={() => setDragTarget(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragTarget(null);
                    handleCoverFiles(e.dataTransfer.files);
                  }}
                  onClick={() => coverFileRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      coverFileRef.current?.click();
                    }
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
                    dragTarget === 'cover'
                      ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)]/10'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-gold)]/60'
                  }`}
                >
                  <Upload className="h-7 w-7 text-[var(--accent-gold)]" />
                  <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                    {isUploading
                      ? 'Saving image to local storage...'
                      : 'Drag & drop a cover image, or click to browse'}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    PNG, JPG, WebP, or SVG up to 4 MB
                  </p>
                </div>
              )}

              <input
                ref={coverFileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleCoverFiles(e.target.files)}
              />

              {/* Cover URL Input */}
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="url"
                  value={coverUrlInput}
                  onChange={(e) => setCoverUrlInput(e.target.value)}
                  placeholder="Or paste an image URL (https://...)"
                  aria-label="Cover image URL"
                  className="editorial-input flex-1"
                />
                <button
                  type="button"
                  onClick={handleApplyCoverUrl}
                  className="btn-secondary shrink-0"
                >
                  Use URL
                </button>
              </div>

              {/* Sample Local Images Picker */}
              <div>
                <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                  Or select from sample destination artwork:
                </p>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                  {SAMPLE_LOCAL_IMAGES.slice(0, 5).map((sample) => {
                    const selected = values.coverImage === sample.path;
                    return (
                      <button
                        key={sample.path}
                        type="button"
                        onClick={() => updateField('coverImage', sample.path)}
                        className={`group overflow-hidden rounded-xl border text-left transition ${
                          selected
                            ? 'border-[var(--accent-gold)] ring-2 ring-[var(--accent-gold)]/40'
                            : 'border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/50'
                        }`}
                      >
                        <img
                          src={sample.path}
                          alt={sample.label}
                          className="aspect-[16/10] w-full object-cover"
                        />
                        <span className="block truncate px-2 py-1 text-[10px] font-medium text-[var(--text-secondary)]">
                          {sample.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {errors.coverImage && (
                <p className="text-xs text-red-500">{errors.coverImage}</p>
              )}
            </div>

            {/* Gallery Section */}
            <div className="space-y-4 border-t border-[var(--border-subtle)] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Gallery Photographs (Optional)
                </label>
                <button
                  type="button"
                  onClick={() => galleryFileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
                >
                  <ImagePlus className="h-3.5 w-3.5" />
                  Add local files
                </button>
              </div>

              <input
                ref={galleryFileRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleGalleryFiles(e.target.files)}
              />

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragTarget('gallery');
                }}
                onDragLeave={() => setDragTarget(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragTarget(null);
                  handleGalleryFiles(e.dataTransfer.files);
                }}
                className={`rounded-xl border border-dashed p-4 transition ${
                  dragTarget === 'gallery'
                    ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)]/10'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]'
                }`}
              >
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="url"
                    value={galleryUrlInput}
                    onChange={(e) => setGalleryUrlInput(e.target.value)}
                    placeholder="Add gallery photo URL (https://...)"
                    aria-label="Gallery image URL"
                    className="editorial-input flex-1"
                  />
                  <button
                    type="button"
                    onClick={handleAddGalleryUrl}
                    className="btn-secondary shrink-0"
                  >
                    Add Photo
                  </button>
                </div>
                <p className="mt-2 text-center text-[11px] text-[var(--text-muted)]">
                  You can also drop multiple image files directly here.
                </p>
              </div>

              {values.gallery.length > 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {values.gallery.map((imgSrc, idx) => (
                    <div
                      key={`${imgSrc.slice(0, 32)}-${idx}`}
                      className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]"
                    >
                      <StoredImage
                        src={imgSrc}
                        alt={`Gallery item ${idx + 1}`}
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveGalleryItem(idx)}
                        aria-label={`Remove gallery image ${idx + 1}`}
                        className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {errors.gallery && (
                <p className="text-xs text-red-500">{errors.gallery}</p>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-editorial text-2xl font-semibold sm:text-3xl">
                Travel Story
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Write the narrative of your journey and capture small moments
                worth remembering.
              </p>
            </div>

            <div>
              <label
                htmlFor="trip-description"
                className="mb-1.5 block text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase"
              >
                Editorial Summary (Optional)
              </label>
              <input
                id="trip-description"
                type="text"
                value={values.description}
                onChange={(e) => updateField('description', e.target.value)}
                placeholder="A concise one-line summary for cards and previews..."
                className="editorial-input"
              />
            </div>

            <div>
              <label
                htmlFor="trip-story"
                className="mb-1.5 block text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase"
              >
                Travel Story *
              </label>
              <textarea
                id="trip-story"
                rows={7}
                required
                aria-invalid={Boolean(errors.story)}
                aria-describedby={errors.story ? 'trip-story-error' : undefined}
                value={values.story}
                onChange={(e) => updateField('story', e.target.value)}
                placeholder="Describe the atmosphere, people, light, and experiences that defined this journey..."
                className="editorial-input resize-y leading-relaxed"
              />
              {errors.story && (
                <p id="trip-story-error" role="alert" className="mt-1.5 text-xs text-red-500">
                  {errors.story}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="trip-moments"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                Memorable Moments (Optional)
              </label>
              <textarea
                id="trip-moments"
                rows={3}
                value={values.moments}
                onChange={(e) => updateField('moments', e.target.value)}
                placeholder="e.g. Sharing roasted hojicha with a ceramicist near Philosopher's Path..."
                className="editorial-input resize-y"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-editorial text-2xl font-semibold sm:text-3xl">
                Review &amp; Save Dispatch
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Confirm every detail before publishing to your travel journal.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <StoredImage
                src={values.coverImage}
                alt={values.title}
                className="aspect-[16/9] max-h-72 w-full object-cover"
              />
              <div className="space-y-4 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="editorial-badge">{values.category}</span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent-gold)]">
                    <Star className="h-4 w-4 fill-[var(--accent-gold)]" />
                    {values.rating}/5
                  </span>
                </div>

                <h3 className="font-editorial text-3xl font-semibold">
                  {values.title}
                </h3>

                <p className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                  <MapPin className="h-4 w-4 text-[var(--accent-gold)]" />
                  {values.place}, {values.country} •{' '}
                  {formatDateRange(values.startDate, values.endDate)}
                </p>

                {values.description && (
                  <p className="text-sm italic text-[var(--text-muted)]">
                    {values.description}
                  </p>
                )}

                <p className="whitespace-pre-line text-sm leading-relaxed text-[var(--text-secondary)]">
                  {values.story}
                </p>

                {values.moments && (
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                    <p className="text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
                      Memorable Moment
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {values.moments}
                    </p>
                  </div>
                )}

                {values.gallery.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                      Gallery ({values.gallery.length})
                    </p>
                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                      {values.gallery.map((src, idx) => (
                        <StoredImage
                          key={`${src.slice(0, 24)}-${idx}`}
                          src={src}
                          alt={`Review gallery ${idx + 1}`}
                          className="aspect-square w-full rounded-lg object-cover"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          {step === 1 ? (
            <button type="button" onClick={onCancel} className="btn-secondary">
              Cancel
            </button>
          ) : (
            <button type="button" onClick={handleBack} className="btn-secondary">
              <ArrowLeft className="h-4 w-4" />
              <span>Previous Step</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          {step < 4 ? (
            <button type="button" onClick={handleNext} className="btn-primary">
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary disabled:opacity-60"
            >
              <Check className="h-4 w-4" />
              <span>{isSubmitting ? 'Saving...' : submitLabel}</span>
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
