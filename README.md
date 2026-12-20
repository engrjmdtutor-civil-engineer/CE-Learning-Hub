# Civil Engineering Learning Hub

**Live Site:** https://engrjmdtutor-civil-engineer.github.io/CE-Learning-Hub/

A free static learning hub for civil engineering students and board exam reviewees, offering sequential video lectures, print-ready formula sheets, KaTeX equations, and interactive SI problem solvers.

## What's Inside

* **Lectures & Modules (`modules/*.js`, `data.js`):** Course-organized YouTube lectures with course tabs and keyword search. Course data and KaTeX are loaded on demand when opening content views.
* **Formula Sheets:** Metric equations and notes formatted for clean print-to-PDF export.
* **Interactive Problem Solvers (`solvers/*.html`):** Browser-based SI calculators and equilibrium solvers, including beam-reaction tools with SVG free-body diagrams.
* **Search & Indexing:** Root `robots.txt` and `sitemap.xml` files for search-engine discovery of the hub and standalone solvers.

## Repository Layout

* `index.html` — Main hub markup, metadata, KaTeX assets, and view containers.
* `styles.css` — Navy, white, and yellow theme styles, including print rules.
* `data.js` — Course definitions, index builders, and solver metadata.
* `app.js` — View switching, on-demand course and KaTeX loading, filtering, debounced search, chunked rendering, and calculators.
* `modules/` — Per-course module files (for example, `modules/strength.js`).
* `solvers/` — Standalone interactive HTML solvers (for example, `solvers/ssb-01.html`, `solvers/ssb-02.html`).
* `assets/` — Static media such as `assets/favicon.png` and `assets/profile.jpg`.
