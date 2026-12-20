document.addEventListener("DOMContentLoaded", () => {
  // Ensure MODULE_GROUPS populated by deferred course scripts are indexed before reading
  if (typeof refreshHubDataIndexes === "function") {
    refreshHubDataIndexes();
  }

  const FORMULA_INITIAL_BATCH = 24;
  const FORMULA_CHUNK_SIZE = 24;
  const LARGE_PRINT_THRESHOLD = 40;
  const SEARCH_DEBOUNCE_MS = 100;
  const INTENT_PREFETCH_MS = 100;

  let selectedCourse = "all";
  let searchQuery = "";

  // Derive the initial active view from the DOM, falling back to "home".
  let activeView = (() => {
    const activeNav = document.querySelector(".nav-btn.active");
    if (activeNav && activeNav.dataset.view) return activeNav.dataset.view;
    const activeSection = document.querySelector(".view-section.active");
    if (activeSection && activeSection.id.startsWith("view-")) {
      return activeSection.id.slice(5);
    }
    return "home";
  })();

  // Safe references & precomputed data.js maps/caches
  const courseLabels =
    typeof COURSES === "object" && COURSES !== null && !Array.isArray(COURSES)
      ? COURSES
      : {};
  let modules =
    typeof MODULES_DATA !== "undefined" && Array.isArray(MODULES_DATA)
      ? MODULES_DATA
      : [];
  const solvers =
    typeof SOLVERS_DATA !== "undefined" && Array.isArray(SOLVERS_DATA)
      ? SOLVERS_DATA
      : [];

  const asMap = (ref) => (ref instanceof Map ? ref : null);
  let moduleById =
    typeof MODULES_BY_ID !== "undefined" && MODULES_BY_ID instanceof Map
      ? MODULES_BY_ID
      : new Map(modules.map((m) => [String(m.id), m]));
  let modulesByCourse = asMap(
    typeof MODULES_BY_COURSE !== "undefined" ? MODULES_BY_COURSE : null
  );
  let moduleSearchIndex = asMap(
    typeof MODULE_SEARCH_INDEX !== "undefined" ? MODULE_SEARCH_INDEX : null
  );
  const solversByCourse = asMap(
    typeof SOLVERS_BY_COURSE !== "undefined" ? SOLVERS_BY_COURSE : null
  );
  const solverSearchIndex = asMap(
    typeof SOLVER_SEARCH_INDEX !== "undefined" ? SOLVER_SEARCH_INDEX : null
  );

  // Deduplicated in-memory & promise caches for course modules/<course>/ scripts and nested solvers
  const externalModuleCache =
    typeof COURSE_MODULE_PROMISES !== "undefined" && COURSE_MODULE_PROMISES instanceof Map
      ? COURSE_MODULE_PROMISES
      : new Map();
  const externalSolverCache =
    typeof SOLVER_ROUTE_PROMISES !== "undefined" && SOLVER_ROUTE_PROMISES instanceof Map
      ? SOLVER_ROUTE_PROMISES
      : new Map();
  const prefetchedUrls = new Set();
  const intentTimers = new WeakMap();

  let activeModuleId = null;
  let lecturesInitialized = false;
  let solversInitialized = false;
  let lastModuleListSignature = null;
  let lastSolverListSignature = null;

  // Cache & chunked-render state for Formula Sheets
  let formulaCacheKey = null;
  let formulaRenderedCount = 0;
  let formulaTotalCount = 0;
  let formulaBatchFrameId = null;
  let formulaBatchToken = 0;
  let formulaAutoContinue = true;

  // Per-formula / per-module KaTeX HTML cache
  const katexHtmlCache = new Map();

  // DOM Elements
  const mainEl = document.querySelector("main");
  const controlsBarEl = document.querySelector(".controls-bar");
  const navButtons = document.querySelectorAll(".nav-btn");
  const viewSections = document.querySelectorAll(".view-section");
  const courseTabsContainer = document.querySelector(".course-tabs");
  const searchInput = document.getElementById("searchInput");
  const solverSearchInputEl = document.getElementById("solverSearchInput");

  const moduleListEl = document.getElementById("moduleList");
  const moduleCountEl = document.getElementById("moduleCount");
  const youtubePlayer = document.getElementById("youtubePlayer");
  const videoWrapperEl = youtubePlayer ? youtubePlayer.closest(".video-wrapper") : null;
  const activeCourseBadge = document.getElementById("activeCourseBadge");
  const activeModuleNum = document.getElementById("activeModuleNum");
  const activeLessonTitle = document.getElementById("activeLessonTitle");
  const activeLessonDesc = document.getElementById("activeLessonDesc");
  const activeLessonFormulas = document.getElementById("activeLessonFormulas");

  const formulaSheetsContainer = document.getElementById("formulaSheetsContainer");
  const formulaEmptyEl = document.getElementById("formulaEmpty");
  const printFormulasBtn = document.getElementById("printFormulasBtn");

  // Batching bar created inside #view-formulas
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
    formulaLoadMoreBtn.textContent = "Show All Remaining";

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

  const reducedMotionQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  const prefersReducedMotion = () => Boolean(reducedMotionQuery?.matches);

  const getModuleFormulas = (moduleObj) =>
    Array.isArray(moduleObj?.formulas) ? moduleObj.formulas : [];

  function syncPrecomputedIndexes() {
    if (typeof refreshHubDataIndexes === "function") {
      refreshHubDataIndexes();
    }
    modules =
      typeof MODULES_DATA !== "undefined" && Array.isArray(MODULES_DATA)
        ? MODULES_DATA
        : [];
    moduleById =
      typeof MODULES_BY_ID !== "undefined" && MODULES_BY_ID instanceof Map
        ? MODULES_BY_ID
        : new Map(modules.map((module) => [String(module.id), module]));
    modulesByCourse = asMap(
      typeof MODULES_BY_COURSE !== "undefined" ? MODULES_BY_COURSE : null
    );
    moduleSearchIndex = asMap(
      typeof MODULE_SEARCH_INDEX !== "undefined" ? MODULE_SEARCH_INDEX : null
    );
  }

  // Deduplicated promise-cached loader/prefetcher for modules/<course>/ scripts
  function ensureCourseModuleLoaded(courseKey) {
    const key = String(courseKey || "").trim();
    if (!key || key === "all") return Promise.resolve(true);

    if (
      typeof MODULE_GROUPS === "object" &&
      MODULE_GROUPS !== null &&
      Array.isArray(MODULE_GROUPS[key])
    ) {
      syncPrecomputedIndexes();
      return Promise.resolve(true);
    }

    if (externalModuleCache.has(key)) {
      return externalModuleCache.get(key);
    }

    if (typeof loadCourseModuleGroup === "function") {
      const p = Promise.resolve(loadCourseModuleGroup(key))
        .then(() => {
          syncPrecomputedIndexes();
          return true;
        })
        .catch(() => false);
      externalModuleCache.set(key, p);
      return p;
    }

    const scriptPath = `modules/${encodeURIComponent(key)}.js`;
    const existingScript = document.querySelector(`script[src$="${scriptPath}"]`);
    if (existingScript) {
      const p = new Promise((resolve) => {
        if (
          typeof MODULE_GROUPS === "object" &&
          MODULE_GROUPS !== null &&
          Array.isArray(MODULE_GROUPS[key])
        ) {
          syncPrecomputedIndexes();
          resolve(true);
          return;
        }
        existingScript.addEventListener(
          "load",
          () => {
            syncPrecomputedIndexes();
            resolve(true);
          },
          { once: true }
        );
        existingScript.addEventListener("error", () => resolve(false), { once: true });
      });
      externalModuleCache.set(key, p);
      return p;
    }

    const promise = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = scriptPath;
      script.defer = true;
      script.onload = () => {
        syncPrecomputedIndexes();
        resolve(true);
      };
      script.onerror = () => resolve(false);
      document.head.appendChild(script);
    });

    externalModuleCache.set(key, promise);
    return promise;
  }

  function ensureCourseModulesLoaded() {
    return Promise.all(
      Object.keys(courseLabels).map((courseKey) => ensureCourseModuleLoaded(courseKey))
    ).then(() => {
      syncPrecomputedIndexes();
    });
  }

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

  // Deduplicated same-origin solver route prefetching with promise cache
  function prefetchSolverUrl(rawHref) {
    if (!rawHref || rawHref === "#") return Promise.resolve(false);
    try {
      const targetUrl = new URL(rawHref, window.location.href);
      if (targetUrl.origin !== window.location.origin) return Promise.resolve(false);
      if (!/\.html?$/i.test(targetUrl.pathname)) return Promise.resolve(false);

      const key = targetUrl.href;
      if (externalSolverCache.has(key)) {
        return externalSolverCache.get(key);
      }

      if (!prefetchedUrls.has(key)) {
        prefetchedUrls.add(key);
        const link = document.createElement("link");
        link.rel = "prefetch";
        link.href = key;
        link.as = "document";
        document.head.appendChild(link);
      }

      const promise = Promise.resolve(true);
      externalSolverCache.set(key, promise);
      return promise;
    } catch {
      return Promise.resolve(false);
    }
  }

  function prefetchCourseSolvers(courseKey) {
    const list =
      !courseKey || courseKey === "all"
        ? solvers.slice(0, 6)
        : (solversByCourse?.get(courseKey) ||
            solvers.filter((s) => s.course === courseKey)).slice(0, 6);

    for (let i = 0; i < list.length; i += 1) {
      const url = getSafeSolverUrl(list[i]?.url);
      if (url !== "#") prefetchSolverUrl(url);
    }
  }

  function scheduleIntentPrefetch(el, callback) {
    if (!el || typeof callback !== "function") return;
    const prev = intentTimers.get(el);
    if (prev) clearTimeout(prev);

    const timerId = window.setTimeout(() => {
      intentTimers.delete(el);
      callback();
    }, INTENT_PREFETCH_MS);

    intentTimers.set(el, timerId);

    const cancel = () => {
      const pending = intentTimers.get(el);
      if (pending) {
        clearTimeout(pending);
        intentTimers.delete(el);
      }
    };
    el.addEventListener("pointerleave", cancel, { once: true });
    el.addEventListener("focusout", cancel, { once: true });
  }

  const KATEX_DELIMITERS = [
    { left: "$$", right: "$$", display: true },
    { left: "$", right: "$", display: false },
    { left: "\\(", right: "\\)", display: false },
    { left: "\\[", right: "\\]", display: true }
  ];
  let katexAssetsPromise = null;

  function renderMath(targetEl) {
    if (typeof window.renderMathInElement === "function" && targetEl) {
      window.renderMathInElement(targetEl, {
        delimiters: KATEX_DELIMITERS,
        throwOnError: false
      });
    }
  }

  function ensureMathAssetsLoaded() {
    if (typeof window.renderMathInElement === "function") {
      return Promise.resolve(true);
    }
    if (katexAssetsPromise) return katexAssetsPromise;

    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css";
    stylesheet.crossOrigin = "anonymous";
    const stylesheetPromise = new Promise((resolve) => {
      stylesheet.onload = () => resolve(true);
      stylesheet.onerror = () => {
        console.error("Unable to load KaTeX styles.");
        resolve(false);
      };
      document.head.appendChild(stylesheet);
    });

    const loadScript = (src) =>
      new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = src;
        script.crossOrigin = "anonymous";
        script.onload = () => resolve(true);
        script.onerror = () => {
          console.error("Unable to load KaTeX script:", src);
          resolve(false);
        };
        document.head.appendChild(script);
      });

    katexAssetsPromise = Promise.all([
      stylesheetPromise,
      loadScript("https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js")
    ])
      .then(() =>
        loadScript(
          "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js"
        )
      )
      .then(() => typeof window.renderMathInElement === "function");

    return katexAssetsPromise;
  }

  // Render & cache KaTeX HTML per formula/module key so repeat switches avoid re-typesetting
  function getRenderedFormulaBlockHtml(moduleId, formulaIdx, formulaObj) {
    const modKey = String(moduleId ?? "mod");
    const name = String(formulaObj?.name ?? "");
    const equation = String(formulaObj?.equation ?? "");
    const note = String(formulaObj?.note ?? "");
    const cacheKey = `${modKey}::${formulaIdx}::${name}::${equation}::${note}`;

    if (katexHtmlCache.has(cacheKey)) {
      return katexHtmlCache.get(cacheKey);
    }

    const rawHtml = `
      <div class="equation-block" data-katex-cached="1">
        <div class="equation-math">${esc(name)}: ${esc(equation)}</div>
        <div class="equation-note">${esc(note)}</div>
      </div>
    `;

    if (typeof window.renderMathInElement !== "function") {
      return rawHtml;
    }

    const scratch = document.createElement("div");
    scratch.innerHTML = rawHtml;
    renderMath(scratch);
    const compiled = scratch.innerHTML;
    katexHtmlCache.set(cacheKey, compiled);
    return compiled;
  }

  function getRenderedLessonFormulasHtml(moduleObj) {
    const modKey = String(moduleObj?.id ?? "mod");
    const formulas = getModuleFormulas(moduleObj);
    const cacheKey = `lesson-list::${modKey}::${formulas.length}`;

    if (katexHtmlCache.has(cacheKey)) {
      return katexHtmlCache.get(cacheKey);
    }

    const rawHtml = formulas
      .map(
        (f) =>
          `<li><strong>${esc(f.name)}:</strong> ${esc(f.equation)} — <em>${esc(
            f.note
          )}</em></li>`
      )
      .join("");

    if (typeof window.renderMathInElement !== "function") {
      return rawHtml;
    }

    const scratch = document.createElement("ul");
    scratch.innerHTML = rawHtml;
    renderMath(scratch);
    const compiled = scratch.innerHTML;
    katexHtmlCache.set(cacheKey, compiled);
    return compiled;
  }

  function getRenderedModuleCardHtml(mod) {
    const modKey = String(mod?.id ?? "");
    const formulas = getModuleFormulas(mod);
    const cardCacheKey = `formula-card::${modKey}::${mod?.course ?? ""}::${
      mod?.moduleNumber ?? ""
    }::${mod?.title ?? ""}::${formulas.length}`;

    if (katexHtmlCache.has(cardCacheKey)) {
      return katexHtmlCache.get(cardCacheKey);
    }

    const equationsHtml = formulas
      .map((f, idx) => getRenderedFormulaBlockHtml(modKey, idx, f))
      .join("");

    const html = `
      <article class="formula-card" data-module-id="${esc(modKey)}">
        <div class="meta-tags">
          <span class="badge badge-blue">${esc(
            courseLabels[mod.course] || mod.course || "—"
          )}</span>
          <span class="badge badge-yellow">${esc(mod.moduleNumber || "")}</span>
        </div>
        <h3>${esc(mod.title || "")}</h3>
        ${equationsHtml}
      </article>
    `;

    if (typeof window.renderMathInElement === "function") {
      katexHtmlCache.set(cardCacheKey, html);
    }
    return html;
  }

  // Match against pre-normalized lowercase strings (from data.js index or cached fallback)
  const normalizedFallbackCache = new WeakMap();

  function getFallbackNormalizedStrings(item, fallbackParts) {
    if (item && typeof item === "object" && normalizedFallbackCache.has(item)) {
      return normalizedFallbackCache.get(item);
    }
    const normalized = fallbackParts
      .filter(Boolean)
      .map((part) => String(part).toLowerCase());
    if (item && typeof item === "object") {
      normalizedFallbackCache.set(item, normalized);
    }
    return normalized;
  }

  function matchesSearch(query, indexedFields, fallbackParts, itemRef = null) {
    if (indexedFields) {
      if (Array.isArray(indexedFields)) {
        return indexedFields.some((field) => field.includes(query));
      }
      if (typeof indexedFields === "string") {
        return indexedFields.includes(query);
      }
    }
    const normalized = getFallbackNormalizedStrings(itemRef, fallbackParts);
    return normalized.some((field) => field.includes(query));
  }

  function getFilterSignature() {
    return `${selectedCourse}::${searchQuery}`;
  }

  function getFilteredModules() {
    const candidates =
      selectedCourse === "all"
        ? modules
        : modulesByCourse?.get(selectedCourse) ||
          modules.filter((m) => m.course === selectedCourse);

    if (!searchQuery) return candidates;

    return candidates.filter((module) =>
      matchesSearch(
        searchQuery,
        moduleSearchIndex?.get(String(module.id)),
        [
          module.title,
          module.description,
          module.moduleNumber,
          module.course,
          courseLabels[module.course],
          ...getModuleFormulas(module).flatMap((f) => [f.name, f.equation, f.note])
        ],
        module
      )
    );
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
      formulaStatusEl.textContent = `Showing ${formulaRenderedCount} of ${formulaTotalCount} sheets (loading the rest).`;
      formulaLoadMoreBtn.hidden = false;
      formulaLoadMoreBtn.textContent = `Show Remaining (${remaining})`;
    }
  }

  function buildFormulaCardHtml(mod) {
    return getRenderedModuleCardHtml(mod);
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

    if (activeView === "formulas" && typeof window.renderMathInElement === "function") {
      const cards = formulaSheetsContainer.querySelectorAll(".formula-card");
      for (let i = startIdx; i < endIdx; i += 1) {
        if (!cards[i].querySelector("[data-katex-cached='1'] .katex")) {
          renderMath(cards[i]);
        }
      }
    }

    updateFormulaBatchBar();

    if (
      formulaRenderedCount < filtered.length &&
      formulaAutoContinue &&
      activeView === "formulas"
    ) {
      formulaBatchFrameId = requestAnimationFrame(() => {
        appendFormulaBatch(filtered, formulaRenderedCount, FORMULA_CHUNK_SIZE, token);
      });
    } else {
      formulaBatchFrameId = null;
    }
  }

  function triggerViewEntrance(section) {
    if (!section || prefersReducedMotion()) return;
    section.classList.remove("view-enter");
    section.classList.add("view-enter");
    window.clearTimeout(section._viewEnterTimer);
    section._viewEnterTimer = window.setTimeout(() => {
      section.classList.remove("view-enter");
    }, 180);
  }

  function scrollToViewAnchor(section) {
    const behavior = prefersReducedMotion() ? "auto" : "smooth";

    if (mainEl) {
      const mainTop = mainEl.getBoundingClientRect().top + window.scrollY;
      const targetTop = Math.max(0, mainTop - 8);
      if (window.scrollY > targetTop || (section && section.id === "view-home")) {
        window.scrollTo({ top: targetTop, behavior });
      }
      return;
    }

    window.scrollTo({ top: 0, behavior });
  }

  function syncControlsBarVisibility(targetView) {
    if (!controlsBarEl) return;
    controlsBarEl.hidden = targetView === "home" || targetView === "calculators";
  }

  function applyImmediateNavState(targetView) {
    navButtons.forEach((b) => {
      const isMatch = b.dataset.view === targetView;
      b.classList.toggle("active", isMatch);
      b.setAttribute("aria-pressed", String(isMatch));
    });
  }

  function applyImmediateCoursePillState(targetCourse) {
    if (!courseTabsContainer) return;
    courseTabsContainer.querySelectorAll(".course-tab").forEach((t) => {
      const isActive = t.dataset.course === targetCourse;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-pressed", String(isActive));
    });
  }

  function ensureLecturesViewReady(filtered = getFilteredModules()) {
    const sig = getFilterSignature();
    if (!lecturesInitialized) {
      lecturesInitialized = true;
      lastModuleListSignature = sig;
      if (filtered.length > 0 && !activeModuleId) {
        loadLesson(filtered[0]);
      }
      renderModuleList(filtered);
      return;
    }

    if (lastModuleListSignature !== sig) {
      lastModuleListSignature = sig;
      renderModuleList(filtered);
    }
  }

  function ensureSolversViewReady() {
    const sig = `${selectedSolverCourse}::${solverSearchQuery}`;
    if (!solversInitialized) {
      solversInitialized = true;
      lastSolverListSignature = sig;
      renderSolverSubjectTabs();
      renderSolverCards();
      return;
    }

    if (lastSolverListSignature !== sig) {
      lastSolverListSignature = sig;
      renderSolverCards();
    }
  }

  // 1. Top View Switcher
  function activateViewByName(targetView, { scrollToTop = false, animate = false } = {}) {
    const targetSection = document.getElementById(`view-${targetView}`);
    if (!targetSection) return false;

    const viewChanged = activeView !== targetView;
    activeView = targetView;

    // Apply active pill/section state immediately before secondary work
    applyImmediateNavState(targetView);
    syncControlsBarVisibility(targetView);

    viewSections.forEach((section) => {
      const isActive = section === targetSection;
      section.classList.toggle("active", isActive);
      if (!isActive) {
        section.classList.remove("view-enter");
        window.clearTimeout(section._viewEnterTimer);
      }
    });

    if (animate || viewChanged) {
      triggerViewEntrance(targetSection);
    }

    if (scrollToTop) {
      scrollToViewAnchor(targetSection);
    }

    if (targetView === "formulas") {
      formulaAutoContinue = true;
      Promise.all([ensureCourseModulesLoaded(), ensureMathAssetsLoaded()]).then(() => {
        if (activeView === "formulas") {
          ensureFormulaSheets(getFilteredModules());
        }
      });
    } else {
      cancelFormulaBatch();
      if (targetView === "lectures") {
        Promise.all([ensureCourseModulesLoaded(), ensureMathAssetsLoaded()]).then(() => {
          if (activeView === "lectures") {
            ensureLecturesViewReady();
          }
        });
      } else if (targetView === "calculators") {
        ensureMathAssetsLoaded().then(() => {
          if (activeView === "calculators") ensureSolversViewReady();
        });
      } else if (targetView === "home" && !targetSection.dataset.mathRendered) {
        targetSection.dataset.mathRendered = "1";
        renderMath(targetSection);
      }
    }

    return true;
  }

  function prefetchNeighboringViews(sourceBtn) {
    const viewName = sourceBtn?.dataset?.view;
    if (!viewName) return;

    if (viewName === "lectures" || viewName === "formulas") {
      const groups = (sourceBtn.dataset.moduleGroups || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const targets = groups.length > 0 ? groups : Object.keys(courseLabels);
      targets.slice(0, 3).forEach((courseKey) => {
        ensureCourseModuleLoaded(courseKey);
      });
    } else if (viewName === "calculators") {
      prefetchCourseSolvers("all");
    }
  }

  navButtons.forEach((btn) => {
    const triggerPrefetch = () => scheduleIntentPrefetch(btn, () => prefetchNeighboringViews(btn));
    btn.addEventListener("pointerenter", triggerPrefetch);
    btn.addEventListener("focusin", triggerPrefetch);

    btn.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || !btn.dataset.view) return;
      applyImmediateNavState(btn.dataset.view);
    });

    btn.addEventListener("click", () => {
      if (!btn.dataset.view) return;
      const viewName = btn.dataset.view;
      applyImmediateNavState(viewName);
      const nextHash = `#view-${viewName}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      } else {
        activateViewByName(viewName, { scrollToTop: true, animate: true });
      }
    });
  });

  const handleHashChange = () => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash.startsWith("view-")) {
      activateViewByName(hash.slice(5), { scrollToTop: true, animate: true });
    }
  };
  window.addEventListener("hashchange", handleHashChange);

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

  function prefetchNeighborCourseTabs(activeTab) {
    if (!courseTabsContainer || !activeTab) return;
    const tabs = Array.from(courseTabsContainer.querySelectorAll(".course-tab"));
    const idx = tabs.indexOf(activeTab);
    const candidates = [activeTab, tabs[idx - 1], tabs[idx + 1]].filter(Boolean);
    candidates.forEach((tab) => {
      const courseKey = tab.dataset.course;
      if (courseKey && courseKey !== "all") {
        ensureCourseModuleLoaded(courseKey);
      }
    });
  }

  if (courseTabsContainer) {
    const handleCourseIntent = (e) => {
      const tab = e.target.closest(".course-tab");
      if (!tab || !courseTabsContainer.contains(tab)) return;
      scheduleIntentPrefetch(tab, () => prefetchNeighborCourseTabs(tab));
    };
    courseTabsContainer.addEventListener("pointerenter", handleCourseIntent, true);
    courseTabsContainer.addEventListener("focusin", handleCourseIntent);

    courseTabsContainer.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const tab = e.target.closest(".course-tab");
      if (!tab || !courseTabsContainer.contains(tab)) return;
      applyImmediateCoursePillState(tab.dataset.course);
    });

    courseTabsContainer.addEventListener("click", (e) => {
      const tab = e.target.closest(".course-tab");
      if (!tab || !courseTabsContainer.contains(tab)) return;
      const nextCourse = tab.dataset.course;
      applyImmediateCoursePillState(nextCourse);
      if (selectedCourse === nextCourse) return;

      selectedCourse = nextCourse;
      if (nextCourse && nextCourse !== "all") {
        ensureCourseModuleLoaded(nextCourse);
      }
      renderForFilterChange();
    });
  }

  // 3. Keyword Search (debounced 100ms against pre-normalized strings)
  let searchTimer = null;
  let solverSearchTimer = null;

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        const nextQuery = searchInput.value.trim().toLowerCase();
        if (nextQuery === searchQuery) return;
        searchQuery = nextQuery;
        renderForFilterChange();
      }, SEARCH_DEBOUNCE_MS);
    });
  }

  // 4. Click-to-Load Video Poster & Active Lesson Details
  let activePosterVideoId = null;

  function clearVideoPoster() {
    if (!videoWrapperEl) return;
    const posterBtn = videoWrapperEl.querySelector(".video-poster-btn");
    if (posterBtn) posterBtn.remove();
    activePosterVideoId = null;
  }

  function showVideoPoster(moduleObj) {
    if (!youtubePlayer || !videoWrapperEl) return;
    const videoId = String(moduleObj?.youtubeId || "").trim();

    if (!videoId) {
      clearVideoPoster();
      if (youtubePlayer.getAttribute("src") !== "about:blank") {
        youtubePlayer.src = "about:blank";
      }
      return;
    }

    // Avoid background iframe reloads when module/video hasn't changed
    const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?rel=0`;
    if (youtubePlayer.dataset.loadedVideoId === videoId) {
      clearVideoPoster();
      return;
    }

    if (activePosterVideoId === videoId && videoWrapperEl.querySelector(".video-poster-btn")) {
      return;
    }

    if (youtubePlayer.getAttribute("src") !== "about:blank") {
      youtubePlayer.src = "about:blank";
    }
    delete youtubePlayer.dataset.loadedVideoId;
    activePosterVideoId = videoId;

    let posterBtn = videoWrapperEl.querySelector(".video-poster-btn");
    if (!posterBtn) {
      posterBtn = document.createElement("button");
      posterBtn.type = "button";
      posterBtn.className = "video-poster-btn";
      posterBtn.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;margin:0;cursor:pointer;background:#0a192f center/cover no-repeat;display:flex;align-items:center;justify-content:center;";
      videoWrapperEl.appendChild(posterBtn);
    }

    const titleText = moduleObj?.title || "Lecture Video";
    posterBtn.setAttribute("aria-label", `Play lecture video: ${titleText}`);
    posterBtn.style.backgroundImage = `linear-gradient(rgba(10,25,47,0.28),rgba(10,25,47,0.45)),url("https://i.ytimg.com/vi/${encodeURIComponent(
      videoId
    )}/hqdefault.jpg")`;
    posterBtn.innerHTML = `<span style="background:#facc15;color:#0a192f;font-weight:800;padding:10px 18px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,0.35);">&#9654; Watch Lecture</span>`;

    posterBtn.onclick = () => {
      youtubePlayer.dataset.loadedVideoId = videoId;
      youtubePlayer.src = `${embedUrl}&autoplay=1`;
      clearVideoPoster();
    };
  }

  function loadLesson(moduleObj) {
    if (!moduleObj) {
      activeModuleId = null;
      clearVideoPoster();
      if (youtubePlayer) {
        delete youtubePlayer.dataset.loadedVideoId;
        youtubePlayer.src = "about:blank";
      }
      if (activeCourseBadge) activeCourseBadge.textContent = "Course";
      if (activeModuleNum) activeModuleNum.textContent = "Module --";
      if (activeLessonTitle) activeLessonTitle.textContent = "No Module Selected";
      if (activeLessonDesc) {
        activeLessonDesc.textContent =
          "Pick a module to watch the lecture and review its key equations.";
      }
      if (activeLessonFormulas) activeLessonFormulas.innerHTML = "";
      return;
    }

    const nextId = String(moduleObj.id);
    const sameModule = activeModuleId === nextId;
    activeModuleId = nextId;

    if (youtubePlayer && !sameModule) {
      showVideoPoster(moduleObj);
    }

    if (activeCourseBadge) {
      activeCourseBadge.textContent =
        courseLabels[moduleObj.course] || moduleObj.course || "—";
    }
    if (activeModuleNum) activeModuleNum.textContent = moduleObj.moduleNumber || "";
    if (activeLessonTitle) activeLessonTitle.textContent = moduleObj.title || "";
    if (activeLessonDesc) {
      activeLessonDesc.textContent = moduleObj.description || "";
      renderMath(activeLessonDesc);
    }

    if (activeLessonFormulas) {
      activeLessonFormulas.innerHTML = getRenderedLessonFormulasHtml(moduleObj);
      if (!activeLessonFormulas.querySelector(".katex")) {
        renderMath(activeLessonFormulas);
      }
    }
  }

  function setActiveModuleItem(targetItem) {
    if (!moduleListEl || !targetItem) return;
    moduleListEl.querySelectorAll(".module-item").forEach((el) => {
      el.classList.toggle("active", el === targetItem);
    });
  }

  // 5. Render Sequential Syllabus List
  function renderModuleList(filtered) {
    lastModuleListSignature = getFilterSignature();

    if (moduleCountEl) {
      moduleCountEl.textContent = `${filtered.length} Video${
        filtered.length === 1 ? "" : "s"
      }`;
    }

    if (!moduleListEl) return;

    if (filtered.length === 0) {
      moduleListEl.innerHTML = `<p style="padding:18px;color:#334155;">No modules match your search.</p>`;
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
      moduleListEl.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        const item = e.target.closest(".module-item");
        if (!item || !moduleListEl.contains(item)) return;
        setActiveModuleItem(item);
      });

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

  // 6. Render Companion Formula Sheets (Chunked + KaTeX-Cached)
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
      if (
        formulaRenderedCount < filtered.length &&
        formulaAutoContinue &&
        formulaBatchFrameId === null
      ) {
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
    if (!formulaSheetsContainer.querySelector("[data-katex-cached='1'] .katex")) {
      renderMath(formulaSheetsContainer);
    }
    updateFormulaBatchBar();
  }

  if (formulaLoadMoreBtn) {
    formulaLoadMoreBtn.addEventListener("click", () => {
      formulaAutoContinue = true;
      flushAllFormulaSheets(getFilteredModules());
    });
  }

  function renderForFilterChange() {
    const filtered = getFilteredModules();
    if (activeView === "lectures" || lecturesInitialized) {
      lecturesInitialized = true;
      renderModuleList(filtered);
    }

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
          `Print ${filtered.length} modules across all courses?`
        );
        if (!ok) return;
      }
      ensureFormulaSheets(filtered, { renderAllNow: true });
      window.print();
    });
  }

  // 7. Optional Calculator 1: Axial Stress & Elongation
  const axialCalcForm = document.getElementById("axialCalcForm");
  if (axialCalcForm && axialResult) {
    axialCalcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const P_kN = parseFloat(document.getElementById("axialP")?.value ?? "");
      const A_mm2 = parseFloat(document.getElementById("axialA")?.value ?? "");
      const L_m = parseFloat(document.getElementById("axialL")?.value ?? "");
      const E_GPa = parseFloat(document.getElementById("axialE")?.value ?? "");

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
          "<strong>Error:</strong> Enter valid numbers. Area (A), length (L), and modulus (E) must be greater than zero.";
        axialResult.classList.add("visible");
        return;
      }

      const P_N = P_kN * 1000;
      const L_mm = L_m * 1000;
      const E_MPa = E_GPa * 1000;

      const sigma_MPa = P_N / A_mm2;
      const delta_mm = (P_N * L_mm) / (A_mm2 * E_MPa);

      axialResult.innerHTML = `
        <strong>Results:</strong><br/>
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
      const Ag = parseFloat(document.getElementById("steelAg")?.value ?? "");
      const t = parseFloat(document.getElementById("steelT")?.value ?? "");
      const db = parseFloat(document.getElementById("steelDb")?.value ?? "");
      const Fy = parseFloat(document.getElementById("steelFy")?.value ?? "");

      const nRaw = (document.getElementById("steelN")?.value ?? "").trim();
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
          "<strong>Error:</strong> Enter positive numbers for gross area, thickness, bolt diameter, and yield strength, and a non-negative whole number for bolt count.";
        steelResult.classList.add("visible");
        return;
      }

      const dh = db + 2;
      const An = Ag - nNum * (dh * t);
      if (An <= 0) {
        steelResult.innerHTML =
          "<strong>Error:</strong> Net area must be greater than zero. Check your gross area, hole count, bolt diameter, and thickness.";
        steelResult.classList.add("visible");
        return;
      }
      const phiPn_kN = (0.9 * Fy * Ag) / 1000;

      steelResult.innerHTML = `
        <strong>Results:</strong><br/>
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

  if (solverCardsContainerEl && !solverCardsContainerEl.dataset.prefetchBound) {
    solverCardsContainerEl.dataset.prefetchBound = "1";
    const handleSolverPrefetch = (event) => {
      const target = event.target?.closest?.(".calc-card a[href], a.solver-open-btn[href]");
      if (!target || !solverCardsContainerEl.contains(target)) return;
      scheduleIntentPrefetch(target, () => prefetchSolverUrl(target.getAttribute("href")));
    };
    solverCardsContainerEl.addEventListener("pointerenter", handleSolverPrefetch, true);
    solverCardsContainerEl.addEventListener("focusin", handleSolverPrefetch);
  }

  if (solverSearchInputEl) {
    solverSearchInputEl.addEventListener("input", () => {
      clearTimeout(solverSearchTimer);
      solverSearchTimer = setTimeout(() => {
        const next = solverSearchInputEl.value.trim().toLowerCase();
        if (next === solverSearchQuery) return;
        solverSearchQuery = next;
        renderSolverCards();
      }, SEARCH_DEBOUNCE_MS);
    });
  }

  const cleanupOnPageHide = () => {
    clearTimeout(searchTimer);
    clearTimeout(solverSearchTimer);
    cancelFormulaBatch();
    viewSections.forEach((section) => window.clearTimeout(section._viewEnterTimer));
    window.removeEventListener("hashchange", handleHashChange);
  };
  window.addEventListener("pagehide", cleanupOnPageHide, { once: true });

  function applyImmediateSolverPillState(targetCourse) {
    if (!solverSubjectTabsEl) return;
    solverSubjectTabsEl.querySelectorAll("[data-solver-course]").forEach((tab) => {
      const isActive = tab.dataset.solverCourse === targetCourse;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-pressed", String(isActive));
    });
  }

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
    const handleSolverSubjectIntent = (e) => {
      const btn = e.target.closest("[data-solver-course]");
      if (!btn || !solverSubjectTabsEl.contains(btn)) return;
      scheduleIntentPrefetch(btn, () => prefetchCourseSolvers(btn.dataset.solverCourse));
    };
    solverSubjectTabsEl.addEventListener("pointerenter", handleSolverSubjectIntent, true);
    solverSubjectTabsEl.addEventListener("focusin", handleSolverSubjectIntent);

    solverSubjectTabsEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const btn = e.target.closest("[data-solver-course]");
      if (!btn || !solverSubjectTabsEl.contains(btn)) return;
      applyImmediateSolverPillState(btn.dataset.solverCourse);
    });

    solverSubjectTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-solver-course]");
      if (!btn || !solverSubjectTabsEl.contains(btn)) return;

      const nextCourse = btn.dataset.solverCourse;
      applyImmediateSolverPillState(nextCourse);
      if (nextCourse === selectedSolverCourse) return;

      selectedSolverCourse = nextCourse;
      renderSolverCards();
    });
  }

  function renderSolverCards() {
    if (!solverCardsContainerEl) return;

    const sig = `${selectedSolverCourse}::${solverSearchQuery}`;
    if (lastSolverListSignature === sig && solverCardsContainerEl.childElementCount > 0) {
      return;
    }
    lastSolverListSignature = sig;

    const candidates =
      selectedSolverCourse === "all"
        ? solvers
        : solversByCourse?.get(selectedSolverCourse) ||
          solvers.filter((s) => s.course === selectedSolverCourse);

    const matching = solverSearchQuery
      ? candidates.filter((solver) =>
          matchesSearch(
            solverSearchQuery,
            solverSearchIndex?.get(String(solver.id)),
            [
              solver.title,
              solver.summary,
              solver.course,
              courseLabels[solver.course]
            ],
            solver
          )
        )
      : candidates;

    if (matching.length === 0) {
      solverCardsContainerEl.innerHTML = "";
      if (calculatorEmptyEl) calculatorEmptyEl.hidden = false;
      return;
    }

    if (calculatorEmptyEl) calculatorEmptyEl.hidden = true;

    const fragment = document.createDocumentFragment();
    const wrapper = document.createElement("div");
    wrapper.innerHTML = matching
      .map((solver) => {
        const solverKey = String(solver.id ?? solver.url ?? solver.title ?? "");
        const cardCacheKey = `solver-card::${solverKey}::${solver.course ?? ""}::${
          solver.title ?? ""
        }::${solver.summary ?? ""}`;

        if (katexHtmlCache.has(cardCacheKey)) {
          return katexHtmlCache.get(cardCacheKey);
        }

        const targetAttr = solver.openInNewTab
          ? ` target="_blank" rel="noopener noreferrer"`
          : "";
        const courseText =
          courseLabels[solver.course] || solver.course || "General";
        const badgeClass =
          solver.course === "steel" ? "badge-yellow" : "badge-blue";

        const rawCard = `
          <article class="calc-card" data-solver-id="${esc(solverKey)}">
            <div class="calc-header">
              <span class="badge ${badgeClass}">${esc(courseText)}</span>
              <h3>${esc(solver.title || "Problem Solver")}</h3>
              <p class="formula-ref">${esc(solver.summary || "")}</p>
            </div>
            <a href="${esc(
              getSafeSolverUrl(solver.url)
            )}" class="btn-primary solver-open-btn"${targetAttr}>Open Solver</a>
          </article>
        `;

        if (typeof window.renderMathInElement === "function") {
          const scratch = document.createElement("div");
          scratch.innerHTML = rawCard;
          renderMath(scratch);
          const compiled = scratch.innerHTML;
          katexHtmlCache.set(cardCacheKey, compiled);
          return compiled;
        }

        return rawCard;
      })
      .join("");

    while (wrapper.firstElementChild) {
      fragment.appendChild(wrapper.firstElementChild);
    }

    solverCardsContainerEl.replaceChildren(fragment);
  }

  // Initial Load: build course tabs once and only initialize the active view
  renderCourseTabs();
  syncControlsBarVisibility(activeView);

  const initialHash = window.location.hash.replace(/^#/, "");
  if (
    initialHash.startsWith("view-") &&
    activateViewByName(initialHash.slice(5), { scrollToTop: true })
  ) {
    return;
  }

  if (activeView === "lectures") {
    Promise.all([ensureCourseModulesLoaded(), ensureMathAssetsLoaded()]).then(() => {
      if (activeView === "lectures") ensureLecturesViewReady();
    });
  } else if (activeView === "formulas") {
    Promise.all([ensureCourseModulesLoaded(), ensureMathAssetsLoaded()]).then(() => {
      if (activeView === "formulas") ensureFormulaSheets(getFilteredModules());
    });
  } else if (activeView === "calculators") {
    ensureMathAssetsLoaded().then(() => {
      if (activeView === "calculators") ensureSolversViewReady();
    });
  } else {
    const homeEl = document.getElementById("view-home");
    if (homeEl && !homeEl.dataset.mathRendered) {
      homeEl.dataset.mathRendered = "1";
      renderMath(homeEl);
    }
  }
});
