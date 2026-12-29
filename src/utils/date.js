/**
 * Format ISO date string (YYYY-MM-DD) into a refined editorial format.
 */
export function formatEditorialDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

/**
 * Format a start and end date range concisely.
 */
export function formatDateRange(startDate, endDate) {
  if (!startDate && !endDate) return '';
  if (!endDate || startDate === endDate) return formatEditorialDate(startDate);
  return `${formatEditorialDate(startDate)} — ${formatEditorialDate(endDate)}`;
}

/**
 * Calculate inclusive number of days between two ISO dates.
 */
export function calculateTripDays(startDate, endDate) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;
  const diff = Math.max(0, end.getTime() - start.getTime());
  return Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
}
