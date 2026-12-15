# AGENTS.md — `maniconaji.github.io`

Universal rules for editing and maintaining Manuel Huerta Quian's personal portfolio (`https://maniconaji.github.io/`).

## Stack & Deployment
- Static multi-page site deployed on **GitHub Pages** (`index.html`, `experience.html`, `projects.html`, `gallery.html`, `stack.html`).
- Keep the site lightweight using static **HTML, CSS (`assets/css/site.css`), and vanilla JavaScript (`assets/js/site.js`)**. Do **not** introduce `npm`, `yarn`, bundlers, or frontend frameworks.
- Shared navigation, footer, translations (`EN` / `DE`), project data, gallery data, dark/light theme, and lightbox live in `assets/js/site.js`.

## Source of Truth & Content Rules
- **Content source of truth:** `D:\main\Jobs\jobs_AI\LinkedIn\perfil-maestro-linkedin.md` (keep portfolio 100% aligned with it).
- **Primary positioning:** `Environmental Data Analyst` — core axis **Python, SQL, Power BI, Automated ETL & Machine Learning + ESG Reporting (CSRD/ESRS) & Energy Systems**, with **Geospatial/GIS** as a technical differentiator (not a GIS-only portfolio).
- **Bilingual parity (`EN` / `DE`):** Every user-facing text change must be updated in **both** `TRANSLATIONS.en` and `TRANSLATIONS.de` (and `en`/`de` fields in `PROJECTS` / `GALLERY`) inside `assets/js/site.js`.
- **Hard content constraints (never violate):**
  - **Austria title compliance:** In German (`DE`), use `Umweltverfahrenstechnik` / `Umweltverfahrenstechniker` for Manuel's degree/profile (never claim the protected Austrian title *Ingenieur* as a current title; the historical Chilean role at CCTVAL may keep `Projektingenieur – Datenanalyse & Digitalisierung`).
  - **Contact:** Only Email (`manuel.huerta@gmx.at`), LinkedIn (`https://www.linkedin.com/in/manuel-huerta-quian/`), and GitHub (`https://github.com/maniconaji`). Do **not** add a downloadable CV PDF or Xing link.
  - **Relocation period (`Sep 2022 – Dec 2024`):** Do **not** include an employer name or job title.
  - **UTFSM degree:** Mention thesis grade (`100/100, Highest Distinction`), never publish the overall grade (`72/100`).
  - **Hochschule Burgenland M.Sc.:** Only list current/completed coursework; do not add pending modules (e.g., OpenLCA/UMBE).
  - **Metrics:** Never invent or round metrics; verify against `perfil-maestro-linkedin.md`.

## Assets & Metadata
- Optimize new map/chart images before adding them to `assets/img/showcase/` (prefer compressed `.jpg` ≤ 1400px wide for large PNGs; keep crisp small PNGs/GIFs with `loading="lazy"`).
- Preserve Open Graph tags (`og:image` → `https://maniconaji.github.io/assets/img/og-portfolio.png`, `1200×630`) across all HTML pages.
- Follow `DESIGN.md` for all visual, typographic, and layout decisions.
