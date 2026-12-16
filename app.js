document.addEventListener("DOMContentLoaded", () => {
  let selectedCourse = "all";
  let searchQuery = "";

  // Safe references
  const courseLabels =
    typeof COURSES === "object" && COURSES !== null ? COURSES : {};
  const modules = Array.isArray(MODULES_DATA) ? MODULES_DATA : [];
  let activeModuleId = modules.length > 0 ? modules[0].id : null;

  // DOM Elements
  const navButtons = document.querySelectorAll(".nav-btn");
  const viewSections = document.querySelectorAll(".view-section");
  const courseTabsContainer = document.querySelector(".course-tabs");
  const searchInput = document.getElementById("searchInput");

  const moduleListEl = document.getElementById("moduleList");
  const moduleCountEl = document.getElementById("moduleCount");
  const youtubePlayer = document.getElementById("youtubePlayer");
  const activeCourseBadge = document.getElementById("activeCourseBadge");
  const activeModuleNum = document.getElementById("activeModuleNum");
  const activeLessonTitle = document.getElementById("activeLessonTitle");
  const activeLessonDesc = document.getElementById("activeLessonDesc");
  const activeLessonFormulas = document.getElementById("activeLessonFormulas");

  const formulaSheetsContainer = document.getElementById("formulaSheetsContainer");
  const printFormulasBtn = document.getElementById("printFormulasBtn");

  // KaTeX Auto-Render Helper for Dynamic DOM Updates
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

  // 1. Top View Switcher (Lectures / Formula Sheets / Calculators)
  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      navButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const targetView = btn.dataset.view;
      viewSections.forEach((section) => {
        const isTarget = section.id === `view-${targetView}`;
        section.classList.toggle("active", isTarget);
        if (isTarget) renderMath(section);
      });
    });
  });

  // 2. Course Filter Tabs (Built dynamically from COURSES, preserving "All Courses")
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
          `<button type="button" class="course-tab ${key === selectedCourse ? "active" : ""}" data-course="${key}">${label}</button>`
      )
      .join("");

    courseTabsContainer.querySelectorAll(".course-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        selectedCourse = tab.dataset.course;
        renderCourseTabs();
        renderAll();
      });
    });
  }

  // 3. Keyword Search
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderAll();
    });
  }

  // Filter Helper
  function getFilteredModules() {
    return modules.filter((mod) => {
      const matchesCourse =
        selectedCourse === "all" || mod.course === selectedCourse;
      if (!matchesCourse) return false;
      if (!searchQuery) return true;

      const inTitle = (mod.title || "").toLowerCase().includes(searchQuery);
      const inDesc = (mod.description || "").toLowerCase().includes(searchQuery);
      const inModule = (mod.moduleNumber || "").toLowerCase().includes(searchQuery);
      const inFormulas =
        Array.isArray(mod.formulas) &&
        mod.formulas.some(
          (f) =>
            (f.name || "").toLowerCase().includes(searchQuery) ||
            (f.equation || "").toLowerCase().includes(searchQuery) ||
            (f.note || "").toLowerCase().includes(searchQuery)
        );

      return inTitle || inDesc || inModule || inFormulas;
    });
  }

  // 4. Render Active Video & Details
  function loadLesson(moduleObj) {
    if (!moduleObj) {
      activeModuleId = null;
      if (youtubePlayer) youtubePlayer.removeAttribute("src");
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

    activeModuleId = moduleObj.id;

    if (youtubePlayer) {
      youtubePlayer.src = moduleObj.youtubeId
        ? `https://www.youtube.com/embed/${moduleObj.youtubeId}?rel=0`
        : "";
    }
    if (activeCourseBadge) {
      activeCourseBadge.textContent = courseLabels[moduleObj.course] || moduleObj.course;
    }
    if (activeModuleNum) activeModuleNum.textContent = moduleObj.moduleNumber || "";
    if (activeLessonTitle) activeLessonTitle.textContent = moduleObj.title || "";
    if (activeLessonDesc) activeLessonDesc.textContent = moduleObj.description || "";

    if (activeLessonFormulas) {
      activeLessonFormulas.innerHTML = (moduleObj.formulas || [])
        .map(
          (f) =>
            `<li><strong>${f.name}:</strong> ${f.equation} — <em>${f.note}</em></li>`
        )
        .join("");
    }

    // Render KaTeX on lesson description and formulas list
    renderMath(activeLessonDesc);
    renderMath(activeLessonFormulas);
  }

  // 5. Render Sequential Syllabus List
  function renderModuleList(filtered) {
    if (moduleCountEl) {
      moduleCountEl.textContent = `${filtered.length} Video${filtered.length === 1 ? "" : "s"}`;
    }

    if (!moduleListEl) return;

    if (filtered.length === 0) {
      moduleListEl.innerHTML = `<p style="padding:18px;color:#475569;">No modules match your search filter.</p>`;
      loadLesson(null);
      return;
    }

    // Ensure active module is valid within filtered view BEFORE rendering active class
    if (!filtered.some((m) => m.id === activeModuleId)) {
      loadLesson(filtered[0]);
    }

    moduleListEl.innerHTML = filtered
      .map(
        (mod) => `
        <button type="button" class="module-item ${mod.id === activeModuleId ? "active" : ""}" data-id="${mod.id}">
          <div class="module-item-top">
            <span>${courseLabels[mod.course] || mod.course}</span>
            <span>${mod.moduleNumber || ""}</span>
          </div>
          <div class="module-item-title">${mod.title || ""}</div>
        </button>
      `
      )
      .join("");

    moduleListEl.querySelectorAll(".module-item").forEach((item) => {
      item.addEventListener("click", () => {
        const chosen = modules.find((m) => m.id === item.dataset.id);
        loadLesson(chosen);
        renderModuleList(filtered);
      });
    });
  }

  // 6. Render Companion Formula Sheets
  function renderFormulaSheets(filtered) {
    if (!formulaSheetsContainer) return;

    if (filtered.length === 0) {
      formulaSheetsContainer.innerHTML = `<p>No formula sheets match your current filter.</p>`;
      return;
    }

    formulaSheetsContainer.innerHTML = filtered
      .map(
        (mod) => `
        <article class="formula-card">
          <div class="meta-tags">
            <span class="badge badge-blue">${courseLabels[mod.course] || mod.course}</span>
            <span class="badge badge-yellow">${mod.moduleNumber || ""}</span>
          </div>
          <h3>${mod.title || ""}</h3>
          ${(mod.formulas || [])
            .map(
              (f) => `
              <div class="equation-block">
                <div class="equation-math">${f.name}: ${f.equation}</div>
                <div class="equation-note">${f.note}</div>
              </div>
            `
            )
            .join("")}
        </article>
      `
      )
      .join("");

    renderMath(formulaSheetsContainer);
  }

  function renderAll() {
    const filtered = getFilteredModules();
    renderModuleList(filtered);
    renderFormulaSheets(filtered);
  }

  // Print Formula Sheet Button
  if (printFormulasBtn) {
    printFormulasBtn.addEventListener("click", () => {
      renderMath(formulaSheetsContainer);
      window.print();
    });
  }

  // 7. Calculator 1: Axial Stress & Elongation
  const axialCalcForm = document.getElementById("axialCalcForm");
  const axialResult = document.getElementById("axialResult");

  if (axialCalcForm && axialResult) {
    axialCalcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const P_kN = parseFloat(document.getElementById("axialP").value);
      const A_mm2 = parseFloat(document.getElementById("axialA").value);
      const L_m = parseFloat(document.getElementById("axialL").value);
      const E_GPa = parseFloat(document.getElementById("axialE").value);

      if (
        !Number.isFinite(P_kN) || !Number.isFinite(A_mm2) || !Number.isFinite(L_m) || !Number.isFinite(E_GPa) ||
        A_mm2 <= 0 || E_GPa <= 0 || L_m < 0
      ) {
        axialResult.innerHTML =
          "<strong>Error:</strong> Enter valid numeric values. Area (A) and Modulus (E) must be greater than zero.";
        axialResult.classList.add("visible");
        return;
      }

      // Unit conversions: P (kN -> N), L (m -> mm), E (GPa -> MPa = N/mm²)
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

  // 8. Calculator 2: Steel Tension Net Area & LRFD Yielding
  const steelCalcForm = document.getElementById("steelCalcForm");
  const steelResult = document.getElementById("steelResult");

  if (steelCalcForm && steelResult) {
    steelCalcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const Ag = parseFloat(document.getElementById("steelAg").value);
      const t = parseFloat(document.getElementById("steelT").value);
      const db = parseFloat(document.getElementById("steelDb").value);
      const n = parseInt(document.getElementById("steelN").value, 10);
      const Fy = parseFloat(document.getElementById("steelFy").value);

      if (
        !Number.isFinite(Ag) || !Number.isFinite(t) || !Number.isFinite(db) || !Number.isFinite(Fy) ||
        Ag <= 0 || t <= 0 || db < 0 || n < 0 || Fy <= 0
      ) {
        steelResult.innerHTML =
          "<strong>Error:</strong> Enter valid numeric values. Gross area, thickness, and yield strength must be positive; bolt count and diameter must be non-negative.";
        steelResult.classList.add("visible");
        return;
      }

      const dh = db + 2; // Standard 2 mm clearance in metric steel design
      const An = Ag - n * (dh * t);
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

  // Initial Load
  renderCourseTabs();
  if (modules.length > 0) {
    loadLesson(modules[0]);
  }
  renderAll();

  // Render any static LaTeX already present in index.html
  renderMath(document.body);
});
