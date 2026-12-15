document.addEventListener("DOMContentLoaded", () => {
  let selectedCourse = "all";
  let searchQuery = "";
  let activeModuleId = MODULES_DATA[0].id;

  // DOM Elements
  const navButtons = document.querySelectorAll(".nav-btn");
  const viewSections = document.querySelectorAll(".view-section");
  const courseTabs = document.querySelectorAll(".course-tab");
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

  // 1. Top View Switcher (Lectures / Formula Sheets / Calculators)
  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      navButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const targetView = btn.dataset.view;
      viewSections.forEach((section) => {
        section.classList.toggle("active", section.id === `view-${targetView}`);
      });
    });
  });

  // 2. Course Filter Tabs
  courseTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      courseTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      selectedCourse = tab.dataset.course;
      renderAll();
    });
  });

  // 3. Keyword Search
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderAll();
  });

  // Filter Helper
  function getFilteredModules() {
    return MODULES_DATA.filter((mod) => {
      const matchesCourse = selectedCourse === "all" || mod.course === selectedCourse;
      if (!matchesCourse) return false;

      if (!searchQuery) return true;

      const inTitle = mod.title.toLowerCase().includes(searchQuery);
      const inDesc = mod.description.toLowerCase().includes(searchQuery);
      const inModule = mod.moduleNumber.toLowerCase().includes(searchQuery);
      const inFormulas = mod.formulas.some(
        (f) =>
          f.name.toLowerCase().includes(searchQuery) ||
          f.equation.toLowerCase().includes(searchQuery) ||
          f.note.toLowerCase().includes(searchQuery)
      );

      return inTitle || inDesc || inModule || inFormulas;
    });
  }

  // 4. Render Active Video & Details
  function loadLesson(moduleObj) {
    if (!moduleObj) return;
    activeModuleId = moduleObj.id;

    youtubePlayer.src = `https://www.youtube.com/embed/${moduleObj.youtubeId}?rel=0`;
    activeCourseBadge.textContent = COURSES[moduleObj.course];
    activeModuleNum.textContent = moduleObj.moduleNumber;
    activeLessonTitle.textContent = moduleObj.title;
    activeLessonDesc.textContent = moduleObj.description;

    activeLessonFormulas.innerHTML = moduleObj.formulas
      .map((f) => `<li><strong>${f.name}:</strong> ${f.equation} — <em>${f.note}</em></li>`)
      .join("");
  }

  // 5. Render Sequential Syllabus List
  function renderModuleList(filtered) {
    moduleCountEl.textContent = `${filtered.length} Module${filtered.length === 1 ? "" : "s"}`;

    if (filtered.length === 0) {
      moduleListEl.innerHTML = `<p style="padding:18px;color:#475569;">No modules match your search filter.</p>`;
      return;
    }

    // Ensure active module is valid within filtered view
    if (!filtered.some((m) => m.id === activeModuleId)) {
      loadLesson(filtered[0]);
    }

    moduleListEl.innerHTML = filtered
      .map(
        (mod) => `
        <button class="module-item ${mod.id === activeModuleId ? "active" : ""}" data-id="${mod.id}">
          <div class="module-item-top">
            <span>${COURSES[mod.course]}</span>
            <span>${mod.moduleNumber}</span>
          </div>
          <div class="module-item-title">${mod.title}</div>
        </button>
      `
      )
      .join("");

    document.querySelectorAll(".module-item").forEach((item) => {
      item.addEventListener("click", () => {
        const chosen = MODULES_DATA.find((m) => m.id === item.dataset.id);
        loadLesson(chosen);
        renderModuleList(filtered);
      });
    });
  }

  // 6. Render Companion Formula Sheets
  function renderFormulaSheets(filtered) {
    if (filtered.length === 0) {
      formulaSheetsContainer.innerHTML = `<p>No formula sheets match your current filter.</p>`;
      return;
    }

    formulaSheetsContainer.innerHTML = filtered
      .map(
        (mod) => `
        <article class="formula-card">
          <div class="meta-tags">
            <span class="badge badge-blue">${COURSES[mod.course]}</span>
            <span class="badge badge-yellow">${mod.moduleNumber}</span>
          </div>
          <h3>${mod.title}</h3>
          ${mod.formulas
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
  }

  function renderAll() {
    const filtered = getFilteredModules();
    renderModuleList(filtered);
    renderFormulaSheets(filtered);
  }

  // Print Formula Sheet Button
  printFormulasBtn.addEventListener("click", () => {
    window.print();
  });

  // 7. Calculator 1: Axial Stress & Elongation
  const axialCalcForm = document.getElementById("axialCalcForm");
  const axialResult = document.getElementById("axialResult");

  axialCalcForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const P_kN = parseFloat(document.getElementById("axialP").value);
    const A_mm2 = parseFloat(document.getElementById("axialA").value);
    const L_m = parseFloat(document.getElementById("axialL").value);
    const E_GPa = parseFloat(document.getElementById("axialE").value);

    if (A_mm2 <= 0 || E_GPa <= 0) {
      axialResult.innerHTML = "<strong>Error:</strong> Area (A) and Modulus (E) must be greater than zero.";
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
      &bull; Normal Stress (&sigma; = P / A): <strong>${sigma_MPa.toFixed(2)} MPa</strong><br/>
      &bull; Axial Elongation (&delta; = PL / AE): <strong>${delta_mm.toFixed(3)} mm</strong>
    `;
    axialResult.classList.add("visible");
  });

  // 8. Calculator 2: Steel Tension Net Area & LRFD Yielding
  const steelCalcForm = document.getElementById("steelCalcForm");
  const steelResult = document.getElementById("steelResult");

  steelCalcForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const Ag = parseFloat(document.getElementById("steelAg").value);
    const t = parseFloat(document.getElementById("steelT").value);
    const db = parseFloat(document.getElementById("steelDb").value);
    const n = parseInt(document.getElementById("steelN").value, 10);
    const Fy = parseFloat(document.getElementById("steelFy").value);

    const dh = db + 2; // Standard 2 mm clearance in metric steel design
    const An = Ag - n * (dh * t);
    const phiPn_kN = (0.9 * Fy * Ag) / 1000;

    steelResult.innerHTML = `
      <strong>Self-Check Results:</strong><br/>
      &bull; Effective Hole Diameter (d<sub>h</sub> = d<sub>b</sub> + 2 mm): <strong>${dh.toFixed(1)} mm</strong><br/>
      &bull; Net Cross-Sectional Area (A<sub>n</sub>): <strong>${An.toFixed(1)} mm&sup2;</strong><br/>
      &bull; LRFD Gross Yielding Capacity (&phi;P<sub>n</sub> = 0.90 F<sub>y</sub> A<sub>g</sub>): <strong>${phiPn_kN.toFixed(2)} kN</strong>
    `;
    steelResult.classList.add("visible");
  });

  // Initial Load
  loadLesson(MODULES_DATA[0]);
  renderAll();
});
