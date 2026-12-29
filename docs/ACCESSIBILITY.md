# Accessibility Documentation

## Implemented Measures

- **Skip Navigation:** `App.jsx` provides a `Skip to main content` link (`sr-only focus:not-sr-only`) targeting `#main-content`.
- **Semantic Landmarks:** Pages use `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, and `<footer>` with clear heading hierarchy (`h1` -> `h2` -> `h3`).
- **Keyboard & Dialogs:**
  - `ConfirmModal` and `Lightbox` use `role="dialog"`, `aria-modal="true"`, `Tab` / `Shift+Tab` focus trapping, `Escape` key dismissal, background scroll locking (`document.body.style.overflow = 'hidden'`), and focus restoration on close.
  - `Lightbox` supports `ArrowLeft` / `ArrowRight` while ignoring key events inside form inputs.
- **Forms & Validation:** All inputs have explicit `<label htmlFor>` associations, `required` attributes, `aria-invalid`, `aria-describedby`, and `role="alert"` error messages.
- **Toast Announcements:** `ToastContext` renders inside an `aria-live="polite"` region.
- **Motion & Contrast:** `src/index.css` includes `@media (prefers-reduced-motion: reduce)` and visible `:focus-visible` outlines.
