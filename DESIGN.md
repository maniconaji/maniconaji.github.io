# DESIGN.md — Visual System for `maniconaji.github.io`

Visual direction: **Scientific Monograph & Data Atlas** — clean, sober, European technical-report aesthetic tailored for an Environmental Data Analyst in Vienna / DACH.

## 1. Brand Color Palette (Synced with LaTeX CV)

### Core Brand Hex Tokens
| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Deep Navy | `--brand-navy` | `#154360` | Primary buttons, strong structure, dark theme foundation |
| Steel Blue | `--brand-blue` | `#2471A3` | Role title, active nav links, primary links, hover borders |
| Ice Field | `--brand-ice` | `#F4F9FA` | Subtle section bands and blue skill pills (light mode) |
| Tech Green | `--brand-green` | `#008F4C` | Verified metrics, impact bullets, LinkedIn CTA, collection tags |
| Forest Green | `--brand-forest` | `#006938` | Green hover states and green pill text (light mode) |
| Mint Tint | `--brand-mint` | `#F5FFFA` | Subtle green pill backgrounds (light mode) |

### Light vs. Dark Surfaces
- **Light mode:** Page `#FFFFFF`, Subtle band `#F4F9FA`, Card `#FFFFFF`, Main text `#10202D`, Muted `#4A5D6E`, Soft border `#D7E4EC`.
- **Dark mode (`html.dark`):** Page `#091822`, Subtle band `#0E2230`, Card `#11293A`, Main text `#EDF4F8`, Muted `#9CB4C4`, Soft border `#1E3B4F`, Blue accent `#6BB5E0`, Green accent `#4CC38A`.
- Both themes must stay fully reactive via CSS custom properties (never hardcode dark-only backgrounds on content sections).

## 2. Typography
- **Display / Section Headings (`h1`, `h2`, `.font-serif-display`):** `Source Serif 4` (weights 500, 600, 700), `letter-spacing: -0.02em`, `text-wrap: balance`.
- **Body, UI & Subheadings:** `IBM Plex Sans` (weights 400, 500, 600, 700), tabular numerals (`font-feature-settings: "tnum" 1`).
- **Technical Data / Dates / Metrics (`.mono`):** `IBM Plex Mono` (weights 400, 500) — use **only** for genuine technical metadata (dates, `R² = 0.74`, `EPSG:3034`), never as decorative labels.
- **Line length:** Cap body prose around `62ch–65ch`.

## 3. Layout & Component Rules
- **Container:** Centered `max-w-5xl` (`1024px`) with consistent `px-5 sm:px-8` horizontal padding.
- **Alignment:** Left-aligned editorial rhythm across Hero, sections, lists, and 2-column Contact footer.
- **Border-radius hierarchy:**
  - `6px` (`rounded-md`) for tags/pills
  - `8px` (`rounded-lg`) for buttons and filter controls
  - `12px` (`rounded-xl`) for content plates, portrait frame, and lightbox container
- **Borders over shadows:** Use crisp `1px solid var(--border-soft)` frames (`.plate-frame`) with subtle border-color transitions on hover instead of heavy SaaS drop shadows or card-floating `translateY` lifts.
- **Cartography & charts:** Always render maps and charts with `object-contain` on a clean white canvas (`bg-white p-2` / `p-2.5`) so embedded map titles, legends, and insets are never clipped.
- **Multi-page structure:**
  - `index.html`: Hero (with compact portrait `215px`) → Selected Work showcase → Editorial index of dedicated pages → Contact footer. Keep Home free of duplicated Experience/Education blocks.
  - `experience.html`: Experience timeline + Internships + Education + Languages/Work permit.
  - `projects.html`: Category filters with counts → Wide 2-column featured top project + 2-column project grid + Lightbox.
  - `gallery.html`: Collection filters (`Highlights (10)` default + per-repository collections) → 2-column atlas plates + Lightbox.
  - `stack.html`: Editorial 4-row domain matrix with horizontal dividers.

## 4. Anti-Cliché Checklist (Do Not Add)
- No tracked-out `ALL-CAPS` eyebrow labels above headings.
- No single colored/italicized accent word inside a heading.
- No arbitrary skill percentage bars (`95%`, `90%`).
- No decorative motivational quote bands or stock/Unsplash photos when real project outputs exist.
- No redundant hover lift animations (`translateY(-6px)`) on every card.
