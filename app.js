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

    // Render KaTeX on lesson description (which may contain $...$) and formulas list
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
                <div class="equation-math">${f.name}:${f.equation}</div>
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
    printFormulasBtn.addEvent
