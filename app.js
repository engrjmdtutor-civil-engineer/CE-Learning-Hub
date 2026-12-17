document.addEventListener("DOMContentLoaded", () => {
  let selectedCourse = "all";
  let searchQuery = "";

  // Derive the initial active view from the DOM, falling back to "lectures".
  let activeView = (() => {
    const activeNav = document.querySelector(".nav-btn.active");
    if (activeNav && activeNav.dataset.view) return activeNav.dataset.view;
    const activeSection = document.querySelector(".view-section.active");
    if (activeSection && activeSection.id.startsWith("view-")) {
      return activeSection.id.slice(5);
    }
    return "lectures";
  })();

  // Safe references
  const courseLabels =
    typeof COURSES === "object" && COURSES !== null && !Array.isArray(COURSES)
      ? COURSES
      : {};
  const modules = Array.isArray(MODULES_DATA) ? MODULES_DATA : [];
  let activeModuleId = null;

  // Cache state for Formula Sheets
  let formulaCacheKey = null;
  let formulaMathRendered = false;

  // DOM Elements
  const navButtons = document.querySelectorAll(".nav-btn");
  const viewSections = document.querySelectorAll(".view-section");
  const courseTabsContainer = document.querySelector(".course-tabs");
  const searchInput = document.getElementById("searchInput");
  const solverSearchInputEl = document.getElementById("solverSearchInput");

  const moduleListEl = document.getElementById("moduleList");
  const moduleCountEl = document.getElementById("moduleCount");
  const youtubePlayer = document.getElementById("youtubePlayer");
  const activeCourseBadge = document.getElementById("activeCourseBadge");
  const activeModuleNum = document.getElementById("activeModuleNum");
  const activeLessonTitle = document.getElementById("activeLessonTitle");
  const activeLessonDesc = document.getElementById("activeLessonDesc");
  const activeLessonFormulas = document.getElementById("activeLessonFormulas");

  const formulaSheetsContainer = document.getElementById("formulaSheetsContainer");
  const formulaEmptyEl = document.getElementById("formulaEmpty");
  const printFormulasBtn = document.getElementById("printFormulasBtn");

  const axialResult = document.getElementById("axialResult");
  const steelResult = document.getElementById("steelResult");
  [axialResult, steelResult].forEach((el) => {
    if (el) el.setAttribute("aria-live", "polite");
  });

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const getModuleFormulas = (moduleObj) =>
    Array.isArray(moduleObj?.formulas) ? moduleObj.formulas : [];

  const getSolvers = () =>
    Array.isArray(typeof SOLVERS_DATA !== "undefined" ? SOLVERS_DATA : null)
      ? SOLVERS_DATA
      : [];

  function getSafeSolverUrl(value) {
    const raw = String(value || "").trim();
    if (!raw || raw.startsWith("#")) return "#";

    try {
      const url = new URL(raw, window.location.href);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        console.error("Ignoring unsupported problem solver URL:", raw);
        return "#";
      }
      return url.href;
    } catch (error) {
      console.error("Ignoring invalid problem solver URL:", raw, error);
      return "#";
    }
  }

  function renderMath(targetEl) {
    if (typeof window.renderMathInElement === "function" && targetEl) {
      window.renderMathInElement(targetEl, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        throwOnError: false
      });
    }
  }

  function getFilterSignature() {
    return `${selectedCourse}::${searchQuery}`;
  }

  // Filter Helper
  function getFilteredModules() {
    return modules.filter((mod) => {
      const matchesCourse =
        selectedCourse === "all" || mod.course === selectedCourse;
      if (!matchesCourse) return false;
      if (!searchQuery) return true;

      const q = searchQuery;
      const inTitle = (mod.title || "").toLowerCase().includes(q);
      const inDesc = (mod.description || "").toLowerCase().includes(q);
      const inModule = (mod.moduleNumber || "").toLowerCase().includes(q);
      const inCourse =
        (mod.course || "").toLowerCase().includes(q) ||
        (courseLabels[mod.course] || "").toLowerCase().includes(q);
      const inFormulas = getModuleFormulas(mod).some(
        (f) =>
          (f.name || "").toLowerCase().includes(q) ||
          (f.equation || "").toLowerCase().includes(q) ||
          (f.note || "").toLowerCase().includes(q)
      );

      return inTitle || inDesc || inModule || inCourse || inFormulas;
    });
  }

  // 1. Top View Switcher
  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetView = btn.dataset.view;
      if (!targetView) return;
      const targetSection = document.getElementById(`view-${targetView}`);
      if (!targetSection) return;

      activeView = targetView;

      navButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("active", isCurrent);
        b.setAttribute("aria-pressed", String(isCurrent));
      });

      viewSections.forEach((section) => {
        section.classList.toggle("active", section === targetSection);
      });

      if (targetView === "formulas") {
        ensureFormulaSheets(getFilteredModules());
      } else if (targetView === "calculators") {
        renderSolverSubjectTabs();
        renderSolverCards();
        renderMath(targetSection);
      } else if (targetView === "home") {
        renderMath(targetSection);
      }
    });
  });

  // 2. Course Filter Tabs
  function renderCourseTabs() {
    if (!courseTabsContainer) return;

    const entries = [
      { key: "all", label: "All Courses" },
      ...Object.entries(courseLabels).map(([key, label]) => ({ key, label }))
    ];

    if (!entries.some((entry) => entry.key === selectedCourse)) {
      selectedCourse = "all";
    }

    courseTabsContainer.innerHTML = entries
      .map(
        ({ key, label }) =>
          `<button type="button" class="course-tab ${
            key === selectedCourse ? "active" : ""
          }" data-course="${esc(key)}" aria-pressed="${
            key === selectedCourse
          }">${esc(label)}</button>`
      )
      .join("");
  }

  if (courseTabsContainer) {
    courseTabsContainer.addEventListener("click", (e) => {
      const tab = e.target.closest(".course-tab");
      if (!tab || !courseTabsContainer.contains(tab)) return;
      if (selectedCourse === tab.dataset.course) return;

      selectedCourse = tab.dataset.course;
      courseTabsContainer.querySelectorAll(".course-tab").forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-pressed", String(isActive));
      });
      renderForFilterChange();
    });
  }

  // 3. Keyword Search (debounced)
  let searchTimer = null;
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        const nextQuery = searchInput.value.trim().toLowerCase();
        if (nextQuery === searchQuery) return;
        searchQuery = nextQuery;
        renderForFilterChange();
      }, 150);
    });
  }
  window.addEventListener("pagehide", () => {
    clearTimeout(searchTimer);
  });

  // 4. Render Active Video & Details
  function loadLesson(moduleObj) {
    if (!moduleObj) {
      activeModuleId = null;
      if (youtubePlayer) youtubePlayer.src = "about:blank";
      if (activeCourseBadge) activeCourseBadge.textContent = "Course";
      if (activeModuleNum) activeModuleNum.textContent = "Module --";
      if (activeLessonTitle) activeLessonTitle.textContent = "No Module Selected";
      if (activeLessonDesc) {
        activeLessonDesc.textContent =
          "Select or add a module to watch the lecture and review key equations.";
      }
      if (activeLessonFormulas) activeLessonFormulas.innerHTML = "";
      return;
    }

    const nextId = String(moduleObj.id);
    const sameModule = activeModuleId === nextId;
    activeModuleId = nextId;

    if (youtubePlayer && !sameModule) {
      if (moduleObj.youtubeId) {
        youtubePlayer.src = `https://www.youtube.com/embed/${encodeURIComponent(
          moduleObj.youtubeId
        )}?rel=0`;
      } else {
        youtubePlayer.src = "about:blank";
      }
    }

    if (activeCourseBadge) {
      activeCourseBadge.textContent =
        courseLabels[moduleObj.course] || moduleObj.course || "—";
    }
    if (activeModuleNum) activeModuleNum.textContent = moduleObj.moduleNumber || "";
    if (activeLessonTitle) activeLessonTitle.textContent = moduleObj.title || "";
    if (activeLessonDesc) activeLessonDesc.textContent = moduleObj.description || "";

    if (activeLessonFormulas) {
      activeLessonFormulas.innerHTML = getModuleFormulas(moduleObj)
        .map(
          (f) =>
            `<li><strong>${esc(f.name)}:</strong> ${esc(f.equation)} — <em>${esc(
              f.note
            )}</em></li>`
        )
        .join("");
    }

    renderMath(activeLessonDesc);
    renderMath(activeLessonFormulas);
  }

  function setActiveModuleItem(targetItem) {
    if (!moduleListEl || !targetItem) return;
    moduleListEl.querySelectorAll(".module-item").forEach((el) => {
      el.classList.toggle("active", el === targetItem);
    });
  }

  // 5. Render Sequential Syllabus List
  function renderModuleList(filtered) {
    if (moduleCountEl) {
      moduleCountEl.textContent = `${filtered.length} Video${
        filtered.length === 1 ? "" : "s"
      }`;
    }

    if (!moduleListEl) return;

    if (filtered.length === 0) {
      moduleListEl.innerHTML = `<p style="padding:18px;color:#475569;">No modules match your search filter.</p>`;
      loadLesson(null);
      return;
    }

    const activeStillVisible = filtered.some(
      (m) => String(m.id) === activeModuleId
    );
    if (!activeStillVisible) {
      loadLesson(filtered[0]);
    }

    moduleListEl.innerHTML = filtered
      .map(
        (mod) => `
        <button type="button" class="module-item ${
          String(mod.id) === activeModuleId ? "active" : ""
        }" data-id="${esc(mod.id)}">
          <span class="module-item-top">
            <span>${esc(courseLabels[mod.course] || mod.course || "—")}</span>
            <span>${esc(mod.moduleNumber || "")}</span>
          </span>
          <span class="module-item-title">${esc(mod.title || "")}</span>
        </button>
      `
      )
      .join("");

    if (!moduleListEl.dataset.delegated) {
      moduleListEl.dataset.delegated = "1";
      moduleListEl.addEventListener("click", (e) => {
        const item = e.target.closest(".module-item");
        if (!item || !moduleListEl.contains(item)) return;

        const chosen = modules.find((m) => String(m.id) === item.dataset.id);
        if (!chosen) return;

        setActiveModuleItem(item);
        loadLesson(chosen);
      });
    }
  }

  // 6. Render Companion Formula Sheets (Lazy + Cached)
  function ensureFormulaSheets(filtered) {
    if (!formulaSheetsContainer) return;

    const currentKey = getFilterSignature();
    if (formulaCacheKey === currentKey && formulaMathRendered) {
      return;
    }

    if (filtered.length === 0) {
      formulaSheetsContainer.innerHTML = "";
      if (formulaEmptyEl) formulaEmptyEl.hidden = false;
      formulaCacheKey = currentKey;
      formulaMathRendered = true;
      return;
    }

    if (formulaEmptyEl) formulaEmptyEl.hidden = true;

    formulaSheetsContainer.innerHTML = filtered
      .map(
        (mod) => `
        <article class="formula-card">
          <div class="meta-tags">
            <span class="badge badge-blue">${esc(
              courseLabels[mod.course] || mod.course || "—"
            )}</span>
            <span class="badge badge-yellow">${esc(mod.moduleNumber || "")}</span>
          </div>
          <h3>${esc(mod.title || "")}</h3>
          ${getModuleFormulas(mod)
            .map(
              (f) => `
              <div class="equation-block">
                <div class="equation-math">${esc(f.name)}: ${esc(f.equation)}</div>
                <div class="equation-note">${esc(f.note)}</div>
              </div>
            `
            )
            .join("")}
        </article>
      `
      )
      .join("");

    renderMath(formulaSheetsContainer);
    formulaCacheKey = currentKey;
    formulaMathRendered = true;
  }

  function renderForFilterChange() {
    const filtered = getFilteredModules();
    renderModuleList(filtered);

    formulaCacheKey = null;
    formulaMathRendered = false;
    if (activeView === "formulas") {
      ensureFormulaSheets(filtered);
    }
  }

  if (printFormulasBtn) {
    printFormulasBtn.addEventListener("click", () => {
      ensureFormulaSheets(getFilteredModules());
      renderMath(formulaSheetsContainer);
      window.print();
    });
  }

  // 7. Optional Calculator 1: Axial Stress & Elongation
  const axialCalcForm = document.getElementById("axialCalcForm");
  if (axialCalcForm && axialResult) {
    axialCalcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const P_kN = parseFloat(document.getElementById("axialP").value);
      const A_mm2 = parseFloat(document.getElementById("axialA").value);
      const L_m = parseFloat(document.getElementById("axialL").value);
      const E_GPa = parseFloat(document.getElementById("axialE").value);

      if (
        !Number.isFinite(P_kN) ||
        !Number.isFinite(A_mm2) ||
        !Number.isFinite(L_m) ||
        !Number.isFinite(E_GPa) ||
        A_mm2 <= 0 ||
        E_GPa <= 0 ||
        L_m <= 0
      ) {
        axialResult.innerHTML =
          "<strong>Error:</strong> Enter valid numeric values. Area (A), length (L), and Modulus (E) must be greater than zero.";
        axialResult.classList.add("visible");
        return;
      }

      const P_N = P_kN * 1000;
      const L_mm = L_m * 1000;
      const E_MPa = E_GPa * 1000;

      const sigma_MPa = P_N / A_mm2;
      const delta_mm = (P_N * L_mm) / (A_mm2 * E_MPa);

      axialResult.innerHTML = `
        <strong>Self-Check Results:</strong><br/>
        &bull; Normal Stress ($\\sigma = P / A$): <strong>${sigma_MPa.toFixed(2)} MPa</strong><br/>
        &bull; Axial Elongation ($\\delta = PL / AE$): <strong>${delta_mm.toFixed(3)} mm</strong>
      `;
      axialResult.classList.add("visible");
      renderMath(axialResult);
    });
  }

  // 8. Optional Calculator 2: Steel Tension Net Area & LRFD Yielding
  const steelCalcForm = document.getElementById("steelCalcForm");
  if (steelCalcForm && steelResult) {
    steelCalcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const Ag = parseFloat(document.getElementById("steelAg").value);
      const t = parseFloat(document.getElementById("steelT").value);
      const db = parseFloat(document.getElementById("steelDb").value);
      const Fy = parseFloat(document.getElementById("steelFy").value);

      const nRaw = document.getElementById("steelN").value.trim();
      const nNum = Number(nRaw);
      const nValid = nRaw !== "" && Number.isInteger(nNum) && nNum >= 0;

      if (
        !Number.isFinite(Ag) ||
        !Number.isFinite(t) ||
        !Number.isFinite(db) ||
        !Number.isFinite(Fy) ||
        !nValid ||
        Ag <= 0 ||
        t <= 0 ||
        db <= 0 ||
        Fy <= 0
      ) {
        steelResult.innerHTML =
          "<strong>Error:</strong> Enter valid numeric values. Gross area, thickness, bolt diameter, and yield strength must be positive; bolt count must be a non-negative whole number.";
        steelResult.classList.add("visible");
        return;
      }

      const dh = db + 2;
      const An = Ag - nNum * (dh * t);
      if (An <= 0) {
        steelResult.innerHTML =
          "<strong>Error:</strong> The calculated net area must be greater than zero. Check the gross area, hole count, bolt diameter, and plate thickness.";
        steelResult.classList.add("visible");
        return;
      }
      const phiPn_kN = (0.9 * Fy * Ag) / 1000;

      steelResult.innerHTML = `
        <strong>Self-Check Results:</strong><br/>
        &bull; Effective Hole Diameter ($d_h = d_b + 2\\text{ mm}$): <strong>${dh.toFixed(1)} mm</strong><br/>
        &bull; Net Cross-Sectional Area ($A_n$): <strong>${An.toFixed(1)} mm&sup2;</strong><br/>
        &bull; LRFD Gross Yielding Capacity ($\\phi P_n = 0.90 F_y A_g$): <strong>${phiPn_kN.toFixed(2)} kN</strong>
      `;
      steelResult.classList.add("visible");
      renderMath(steelResult);
    });
  }

  // 9. Problem Solvers: Subject Picker -> Open Solver HTML
  const solverSubjectTabsEl = document.getElementById("solverSubjectTabs");
  const solverCardsContainerEl = document.getElementById("solverCardsContainer");
  const calculatorEmptyEl = document.getElementById("calculatorEmpty");
  let selectedSolverCourse = "all";
  let solverSearchQuery = "";

  // Solver search box (debounced, same pattern as the main searchInput)
  let solverSearchTimer = null;
  if (solverSearchInputEl) {
    solverSearchInputEl.addEventListener("input", () => {
      clearTimeout(solverSearchTimer);
      solverSearchTimer = setTimeout(() => {
        const next = solverSearchInputEl.value.trim().toLowerCase();
        if (next === solverSearchQuery) return;
        solverSearchQuery = next;
        renderSolverCards();
      }, 150);
    });
  }
  window.addEventListener("pagehide", () => {
    clearTimeout(solverSearchTimer);
  });

  function renderSolverSubjectTabs() {
    if (!solverSubjectTabsEl) return;

    const subjects = [
      { key: "all", label: "All Subjects" },
      ...Object.entries(courseLabels).map(([key, label]) => ({ key, label }))
    ];

    if (!subjects.some((s) => s.key === selectedSolverCourse)) {
      selectedSolverCourse = "all";
    }

    solverSubjectTabsEl.innerHTML = subjects
      .map(
        ({ key, label }) =>
          `<button type="button" class="course-tab ${
            key === selectedSolverCourse ? "active" : ""
          }" data-solver-course="${esc(key)}" aria-pressed="${
            key === selectedSolverCourse
          }">${esc(label)}</button>`
      )
      .join("");
  }

  if (solverSubjectTabsEl) {
    solverSubjectTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-solver-course]");
      if (!btn || !solverSubjectTabsEl.contains(btn)) return;

      const nextCourse = btn.dataset.solverCourse;
      if (nextCourse === selectedSolverCourse) return;

      selectedSolverCourse = nextCourse;
      solverSubjectTabsEl
        .querySelectorAll("[data-solver-course]")
        .forEach((tab) => {
          const isActive = tab === btn;
          tab.classList.toggle("active", isActive);
          tab.setAttribute("aria-pressed", String(isActive));
        });
      renderSolverCards();
    });
  }

  function renderSolverCards() {
    if (!solverCardsContainerEl) return;

    const solvers = getSolvers();
    const matching = solvers.filter((solver) => {
      const matchesCourse =
        selectedSolverCourse === "all" || solver.course === selectedSolverCourse;
      if (!matchesCourse) return false;
      if (!solverSearchQuery) return true;

      const q = solverSearchQuery;
      const courseName = courseLabels[solver.course] || "";
      return (
        (solver.title || "").toLowerCase().includes(q) ||
        (solver.summary || "").toLowerCase().includes(q) ||
        (solver.course || "").toLowerCase().includes(q) ||
        courseName.toLowerCase().includes(q)
      );
    });

    if (matching.length === 0) {
      solverCardsContainerEl.innerHTML = "";
      if (calculatorEmptyEl) calculatorEmptyEl.hidden = false;
      return;
    }

    if (calculatorEmptyEl) calculatorEmptyEl.hidden = true;

    solverCardsContainerEl.innerHTML = matching
      .map((solver) => {
        const targetAttr = solver.openInNewTab
          ? ` target="_blank" rel="noopener noreferrer"`
          : "";
        const courseText =
          courseLabels[solver.course] || solver.course || "General";
        const badgeClass =
          solver.course === "steel" ? "badge-yellow" : "badge-blue";

        return `
          <article class="calc-card">
            <div class="calc-header">
              <span class="badge ${badgeClass}">${esc(courseText)}</span>
              <h3>${esc(solver.title || "Problem Solver")}</h3>
              <p class="formula-ref">${esc(solver.summary || "")}</p>
            </div>
            <a href="${esc(
              getSafeSolverUrl(solver.url)
            )}" class="btn-primary"${targetAttr}>Open Problem Solver</a>
          </article>
        `;
      })
      .join("");

    renderMath(solverCardsContainerEl);
  }

  // Initial Load
  renderCourseTabs();
  const initialFiltered = getFilteredModules();
  if (initialFiltered.length > 0) {
    const initialMod =
      initialFiltered.find((m) => String(m.id) === activeModuleId) ||
      initialFiltered[0];
    loadLesson(initialMod);
  }
  renderModuleList(initialFiltered);
  renderSolverSubjectTabs();
  renderSolverCards();

  // FIX: populate formula sheets when the page loads with the Formulas view
  // already active (derived from the DOM at the top of this file).
  if (activeView === "formulas") {
    ensureFormulaSheets(initialFiltered);
  }

  // Typeset static HTML math on startup
  renderMath(document.body);
  window.addEventListener("load", () => {
    renderMath(document.body);
  });
});
