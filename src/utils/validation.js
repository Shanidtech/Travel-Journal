import { isValidImageSource } from './images';

export function validateStep1(values) {
  const errors = {};

  if (!values.title.trim()) {
    errors.title = 'Trip title is required.';
  } else if (values.title.trim().length < 3) {
    errors.title = 'Trip title must be at least 3 characters.';
  }

  if (!values.place.trim()) {
    errors.place = 'Destination / place is required.';
  }

  if (!values.country.trim()) {
    errors.country = 'Country is required.';
  }

  if (!values.category.trim()) {
    errors.category = 'Please select a category.';
  }

  if (!values.startDate) {
    errors.startDate = 'Start date is required.';
  }

  if (!values.endDate) {
    errors.endDate = 'End date is required.';
  } else if (values.startDate && values.endDate < values.startDate) {
    errors.endDate = 'End date cannot be before the start date.';
  }

  const numericRating = Number(values.rating);
  if (
    Number.isNaN(numericRating) ||
    numericRating < 1 ||
    numericRating > 5
  ) {
    errors.rating = 'Rating must be between 1 and 5.';
  }

  return errors;
}

export function validateStep2(values) {
  const errors = {};

  if (!values.coverImage.trim()) {
    errors.coverImage = 'A cover photograph is required.';
  } else if (!isValidImageSource(values.coverImage)) {
    errors.coverImage =
      'Enter a valid image URL (https://...), local sample, or uploaded file.';
  }

  const invalidGallery = (values.gallery || []).some(
    (item) => !isValidImageSource(item)
  );
  if (invalidGallery) {
    errors.gallery = 'One or more gallery image URLs are invalid.';
  }

  return errors;
}

export function validateStep3(values) {
  const errors = {};

  if (!values.story.trim()) {
    errors.story = 'Your travel story is required.';
  } else if (values.story.trim().length < 20) {
    errors.story = 'Please write at least 20 characters for your travel story.';
  }

  return errors;
}

export function validateTripForm(values) {
  return {
    ...validateStep1(values),
    ...validateStep2(values),
    ...validateStep3(values),
  };
}
