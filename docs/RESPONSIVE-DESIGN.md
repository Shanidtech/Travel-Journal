# Responsive Design

## Target Breakpoints

| Viewport | Width | Layout Behaviour |
| :--- | :--- | :--- |
| **Mobile** | `375px` | Single-column trip cards, stacked search/date/sort controls, hamburger mobile drawer (`#mobile-nav-menu`), single-column timeline |
| **Tablet** | `768px` (`sm`/`md`) | 2-column trip card grid, 3-column date/sort row, 2-column stats breakdowns, alternating 2-column timeline |
| **Desktop** | `1280px` (`lg`/`xl`) | Full inline navbar, asymmetric 12-column featured dispatches, 3-column trip grid, 6-column KPI strip |

## Overflow & Media Protection
- `body` and root container enforce `overflow-x-hidden`.
- Images use `object-cover` (and `object-contain` inside `Lightbox`) with consistent aspect ratios (`aspect-[16/10]`, `aspect-[16/9]`).
