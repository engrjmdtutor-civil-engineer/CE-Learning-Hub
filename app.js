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
