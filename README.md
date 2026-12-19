# ENGR. JMD — Civil Engineering Lecture & Formula Hub

**Live Site:** [https://engrjmdtutor-civil-engineer.github.io/engr-jmd-hub/](https://engrjmdtutor-civil-engineer.github.io/engr-jmd-hub/)[cite: 3]

A free static learning portal for civil engineering students and board exam reviewees, featuring sequential video lectures, print-ready formula sheets, KaTeX-rendered equations, and interactive SI problem solvers[cite: 3, 5, 8].

## What's Inside

* **Courses & Lectures (`modules/*.js`, `data.js`):** Organized sequentially by course and module with embedded YouTube lectures, keyword search, and course tabs[cite: 3, 5, 6].
* **Formula Sheets:** Clean metric equations and notes with print-to-PDF support[cite: 3, 5].
* **Interactive Problem Solvers (`solvers/*.html`):** Browser-based SI calculators and equilibrium solvers (including beam reaction solvers with SVG free-body diagrams)[cite: 3, 4, 8].
* **Search & Indexing Files:** `robots.txt` and `sitemap.xml` in the repository root to help search engines discover the hub and standalone solvers.

## Repository Layout

* `index.html` — Main hub layout, metadata, KaTeX setup, and view containers[cite: 3, 5]
* `styles.css` — Dark navy, white, and yellow theme plus print styles[cite: 3, 5, 7]
* `data.js` — Course registry, index builders, and solver metadata[cite: 3, 4, 6]
* `app.js` — Navigation, filtering, search, rendering, and calculator logic[cite: 3, 5]
* `modules/` — Per-course module data files (e.g., `modules/strength.js`)[cite: 6]
* `solvers/` — Standalone interactive HTML solvers (e.g., `solvers/beam-solver.html`, `solvers/SSB-UDL.html`)[cite: 3, 4]
* `assets/` — Static assets such as `assets/favicon.png` and `assets/profile.jpg`

## Note on Search Visibility

GitHub repository pages (`github.com/...`) often outrank new GitHub Pages sites at first because repositories already have strong domain authority. To help the **live site** appear first when people search:

1. Keep the live GitHub Pages URL at the top of this `README.md` (already done above) and link it in your YouTube, Facebook, and LinkedIn bios[cite: 3].
2. Submit `https://engrjmdtutor-civil-engineer.github.io/engr-jmd-hub/` and `sitemap.xml` in **Google Search Console**, and keep `robots.txt` updated[cite: 3].
3. Use clear, topic-specific `<title>` tags and descriptions on `index.html` and each file in `solvers/`[cite: 3].
