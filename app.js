document.addEventListener("DOMContentLoaded", () => {
  const FORMULA_INITIAL_BATCH = 24;
  const FORMULA_CHUNK_SIZE = 24;
  const LARGE_PRINT_THRESHOLD = 40;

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

  // Cache & chunked-render state for Formula Sheets
  let formulaCacheKey = null;
  let formulaRenderedCount = 0;
  let formulaTotalCount = 0;
  let formulaBatchFrameId = null;
  let formulaBatchToken = 0;
  let formulaAutoContinue = true;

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

  // Batching bar created inside #view-formulas (no HTML edit required)
  const formulasSectionEl = document.getElementById("view-formulas");
  let formulaBatchBarEl = null;
  let formulaStatusEl = null;
  let formulaLoadMoreBtn = null;

  if (formulasSectionEl && formulaSheetsContainer) {
    formulaBatchBarEl = document.createElement("div");
    formulaBatchBarEl.className = "formula-batch-bar no-print";
    formulaBatchBarEl.hidden = true;

    formulaStatusEl = document.createElement("span");
    formulaStatusEl.className = "formula-status";
    formulaStatusEl.setAttribute("aria-live", "polite");

    formulaLoadMoreBtn = document.createElement("button");
    formulaLoadMoreBtn.type = "button";
    formulaLoadMoreBtn.className = "btn-secondary";
    formulaLoadMoreBtn.textContent = "Load Remaining Formula Sheets";

    formulaBatchBarEl.append(formulaStatusEl, formulaLoadMoreBtn);
    formulaSheetsContainer.insertAdjacentElement("afterend", formulaBatchBarEl);
  }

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
  const solvers = getSolvers();
  const moduleById =
    typeof MODULES_BY_ID !== "undefined" && MODULES_BY_ID instanceof Map
      ? MODULES_BY_ID
      : new Map(modules.map((m) => [String(m.id), m]));
  const modulesByCourse =
    typeof MODULES_BY_COURSE !== "undefined" && MODULES_BY_COURSE instanceof Map
      ? MODULES_BY_COURSE
      : null;
  const moduleSearchIndex =
    typeof MODULE_SEARCH_INDEX !== "undefined" && MODULE_SEARCH_INDEX instanceof Map
      ? MODULE_SEARCH_INDEX
      : null;
  const solversByCourse =
    typeof SOLVERS_BY_COURSE !== "undefined" && SOLVERS_BY_COURSE instanceof Map
      ? SOLVERS_BY_COURSE
      : null;
  const solverSearchIndex =
    typeof SOLVER_SEARCH_INDEX !== "undefined" && SOLVER_SEARCH_INDEX instanceof Map
      ? SOLVER_SEARCH_INDEX
      : null;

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
    const candidates =
      selectedCourse === "all"
        ? modules
        : modulesByCourse?.get(selectedCourse) ||
          modules.filter((m) => m.course === selectedCourse);

    if (!searchQuery) return candidates;

    return candidates.filter((module) => {
      const indexed = moduleSearchIndex?.get(String(module.id));
      if (indexed) {
        return indexed.some((field) => field.includes(searchQuery));
      }
      const hay = [
        module.title,
        module.description,
        module.moduleNumber,
        module.course,
        courseLabels[module.course],
        ...getModuleFormulas(module).flatMap((f) => [f.name, f.equation, f.note])
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(searchQuery);
    });
  }

  function cancelFormulaBatch() {
    formulaBatchToken += 1;
    if (formulaBatchFrameId !== null) {
      cancelAnimationFrame(formulaBatchFrameId);
      formulaBatchFrameId = null;
    }
  }

  function updateFormulaBatchBar() {
    if (!formulaBatchBarEl || !formulaStatusEl || !formulaLoadMoreBtn) return;

    if (formulaTotalCount === 0) {
      formulaBatchBarEl.hidden = true;
      return;
    }

    formulaBatchBarEl.hidden = false;
    const remaining = Math.max(0, formulaTotalCount - formulaRenderedCount);

    if (remaining === 0) {
      formulaStatusEl.textContent = `Showing all ${formulaTotalCount} formula sheets.`;
      formulaLoadMoreBtn.hidden = true;
    } else {
      formulaStatusEl.textContent = `Showing ${formulaRenderedCount} of ${formulaTotalCount} formula sheets (rendering remaining in background).`;
      formulaLoadMoreBtn.hidden = false;
      formulaLoadMoreBtn.textContent = `Render Remaining (${remaining})`;
    }
  }

  function buildFormulaCardHtml(mod) {
    return `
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
    `;
  }

  function appendFormulaBatch(filtered, startIdx, count, token) {
    if (token !== formulaBatchToken || !formulaSheetsContainer) return;

    const endIdx = Math.min(filtered.length, startIdx + count);
    if (startIdx >= endIdx) {
      formulaBatchFrameId = null;
      updateFormulaBatchBar();
      return;
    }

    const fragment = document.createDocumentFragment();
    const wrapper = document.createElement("div");
    wrapper.innerHTML = filtered
      .slice(startIdx, endIdx)
      .map(buildFormulaCardHtml)
      .join("");

    while (wrapper.firstElementChild) {
      fragment.appendChild(wrapper.firstElementChild);
    }

    formulaSheetsContainer.appendChild(fragment);
    formulaRenderedCount = endIdx;

    // Typeset only the newly added cards (only while Formulas view is active or printing).
    if (activeView === "formulas") {
      const cards = formulaSheetsContainer.querySelectorAll(".formula-card");
      for (let i = startIdx; i < endIdx; i += 1) {
        renderMath(cards[i]);
      }
    }

    updateFormulaBatchBar();

    if (formulaRenderedCount < filtered.length && formulaAutoContinue && activeView === "formulas") {
      formulaBatchFrameId = requestAnimationFrame(() => {
        appendFormulaBatch(filtered, formulaRenderedCount, FORMULA_CHUNK_SIZE, token);
      });
    } else {
      formulaBatchFrameId = null;
    }
  }

  // 1. Top View Switcher
  function activateViewByName(targetView, { scrollToTop = false } = {}) {
    const targetSection = document.getElementById(`view-${targetView}`);
    if (!targetSection) return false;

    activeView = targetView;

    navButtons.forEach((b) => {
      const isMatch = b.dataset.view === targetView;
      b.classList.toggle("active", isMatch);
      b.setAttribute("aria-pressed", String(isMatch));
    });

    viewSections.forEach((section) => {
      section.classList.toggle("active", section === targetSection);
    });

    if (targetView === "formulas") {
      formulaAutoContinue = true;
      ensureFormulaSheets(getFilteredModules());
    } else {
      cancelFormulaBatch();
      if (targetView === "calculators") {
        renderSolverSubjectTabs();
        renderSolverCards();
        renderMath(targetSection);
      } else if (targetView === "home") {
        renderMath(targetSection);
      }
    }

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    return true;
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetView = btn.dataset.view;
      if (!targetView) return;
      activateViewByName(targetView);
    });
  });

  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash.startsWith("view-")) {
      activateViewByName(hash.slice(5), { scrollToTop: true });
    }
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
    cancelFormulaBatch();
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

        const chosen = moduleById.get(String(item.dataset.id));
        if (!chosen) return;

        setActiveModuleItem(item);
        loadLesson(chosen);
      });
    }
  }

  // 6. Render Companion Formula Sheets (Chunked + Cached)
  function ensureFormulaSheets(filtered, { renderAllNow = false } = {}) {
    if (!formulaSheetsContainer) return;

    const currentKey = getFilterSignature();
    formulaTotalCount = filtered.length;

    if (filtered.length === 0) {
      cancelFormulaBatch();
      formulaSheetsContainer.innerHTML = "";
      if (formulaEmptyEl) formulaEmptyEl.hidden = false;
      updateFormulaBatchBar();
      formulaCacheKey = currentKey;
      formulaRenderedCount = 0;
      return;
    }

    if (formulaEmptyEl) formulaEmptyEl.hidden = true;

    if (renderAllNow) {
      flushAllFormulaSheets(filtered);
      return;
    }

    if (formulaCacheKey === currentKey && formulaRenderedCount > 0) {
      const cards = formulaSheetsContainer.querySelectorAll(".formula-card");
      for (let i = 0; i < cards.length; i += 1) {
        if (!cards[i].querySelector(".katex")) {
          renderMath(cards[i]);
        }
      }
      updateFormulaBatchBar();
      if (formulaRenderedCount < filtered.length && formulaAutoContinue && formulaBatchFrameId === null) {
        const token = formulaBatchToken;
        formulaBatchFrameId = requestAnimationFrame(() => {
          appendFormulaBatch(filtered, formulaRenderedCount, FORMULA_CHUNK_SIZE, token);
        });
      }
      return;
    }

    cancelFormulaBatch();
    formulaCacheKey = currentKey;
    formulaRenderedCount = 0;
    formulaSheetsContainer.innerHTML = "";

    const token = formulaBatchToken;
    appendFormulaBatch(filtered, 0, FORMULA_INITIAL_BATCH, token);
  }

  function flushAllFormulaSheets(filtered) {
    if (!formulaSheetsContainer) return;
    cancelFormulaBatch();
    formulaCacheKey = getFilterSignature();
    formulaTotalCount = filtered.length;
    formulaSheetsContainer.innerHTML = filtered.map(buildFormulaCardHtml).join("");
    formulaRenderedCount = filtered.length;
    renderMath(formulaSheetsContainer);
    updateFormulaBatchBar();
  }

  if (formulaLoadMoreBtn) {
    formulaLoadMoreBtn.addEventListener("click", () => {
      const filtered = getFilteredModules();
      formulaAutoContinue = true;
      flushAllFormulaSheets(filtered);
    });
  }

  function renderForFilterChange() {
    const filtered = getFilteredModules();
    renderModuleList(filtered);

    cancelFormulaBatch();
    formulaCacheKey = null;
    formulaRenderedCount = 0;
    if (activeView === "formulas") {
      ensureFormulaSheets(filtered);
    }
  }

  if (printFormulasBtn) {
    printFormulasBtn.addEventListener("click", () => {
      const filtered = getFilteredModules();
      if (selectedCourse === "all" && filtered.length > LARGE_PRINT_THRESHOLD) {
        const ok = window.confirm(
          `You are about to print ${filtered.length} modules across all courses. Continue?`
        );
        if (!ok) return;
      }
      // Ensure all cards are rendered and math is typeset (flush any lazy/batched queue)
      ensureFormulaSheets(filtered, { renderAllNow: true });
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

    const candidates =
      selectedSolverCourse === "all"
        ? solvers
        : solversByCourse?.get(selectedSolverCourse) ||
          solvers.filter((s) => s.course === selectedSolverCourse);

    const matching = solverSearchQuery
      ? candidates.filter((solver) => {
          const indexed = solverSearchIndex?.get(String(solver.id));
          if (indexed) {
            return indexed.some((field) => field.includes(solverSearchQuery));
          }
          const hay = [solver.title, solver.summary, solver.course, courseLabels[solver.course]]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          return hay.includes(solverSearchQuery);
        })
      : candidates;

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
    loadLesson(initialFiltered[0]);
  }
  renderModuleList(initialFiltered);
  renderSolverSubjectTabs();
  renderSolverCards();

  // Support direct #view-* hash links on initial load
  const initialHash = window.location.hash.replace(/^#/, "");
  if (initialHash.startsWith("view-")) {
    activateViewByName(initialHash.slice(5), { scrollToTop: true });
  } else if (activeView === "formulas") {
    ensureFormulaSheets(initialFiltered);
  }

  // Typeset static HTML math on startup
  renderMath(document.body);
  window.addEventListener("load", () => {
    renderMath(document.body);
  });
});
