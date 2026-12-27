const COURSES = {
  strength: "Strength of Materials",
  steel: "Steel Design",
  hydraulics: "Hydraulics",
  statics: "Statics of Rigid Bodies",
  theory: "Theory of Structures",
  concrete: "Reinforced Concrete Design",
  mstc: "MSTC"
};

// Canonical directory pointers for modules/<course>/ payloads (preserved alongside legacy script fallbacks)
const COURSE_MODULE_PATHS = Object.freeze({
  strength: "modules/strength-of-materials/",
  steel: "modules/steel-design/",
  hydraulics: "modules/hydraulics/",
  statics: "modules/statics/",
  theory: "modules/theory-of-structures/",
  concrete: "modules/reinforced-concrete/",
  mstc: "modules/mstc/"
});

const COURSE_SCRIPT_FALLBACKS = Object.freeze({
  strength: "modules/strength.js",
  steel: "modules/steel.js",
  hydraulics: "modules/hydraulics.js",
  statics: "modules/statics.js",
  theory: "modules/theory.js",
  concrete: "modules/concrete.js",
  mstc: "modules/mstc.js"
});

// Course files (e.g., modules/strength.js or modules/strength-of-materials/) assign MODULE_GROUPS.strength = [ ... ];
const MODULE_GROUPS = {};

// Deduplicated promise/cache hooks shared with app.js
const COURSE_MODULE_PROMISES = new Map();
const SOLVER_ROUTE_PROMISES = new Map();
const COURSE_PAYLOAD_CACHE = new Map();

const COURSES_BY_ID = new Map(Object.entries(COURSES));
const COURSE_SEARCH_INDEX = new Map(
  Object.entries(COURSES).map(([id, label]) => [
    id,
    `${id} ${label}`.toLowerCase()
  ])
);

const SOLVERS_DATA = [
  {
    id: "ssb-01",
    course: "statics",
    title: "Simply Supported Beam: Concentrated Load Reactions",
    summary: "Calculate support reactions for a simply supported beam carrying a concentrated load using SI equilibrium equations.",
    url: "solvers/ssb-01.html",
    openInNewTab: false
  },
  {
    id: "ssb-02",
    course: "statics",
    title: "Simply Supported Beam: Full-Span UDL Reactions",
    summary: "Calculate support reactions for a beam with a full-span uniformly distributed load using step-by-step SI equilibrium.",
    url: "solvers/ssb-02.html",
    openInNewTab: false
  },
  {
    id: "ssb-03",
    course: "statics",
    title: "Simply Supported Beam: UDL and Point Load Reactions",
    summary: "Determine support reactions for a simply supported beam carrying both a uniformly distributed load and a point load.",
    url: "solvers/ssb-03.html",
    openInNewTab: false
  },
  {
    id: "frame-01",
    course: "statics",
    title: "Frame Analysis: Link DE Force and Pin C Reactions",
    summary: "Analyze a rigid frame to determine the force in link DE and the horizontal and vertical components of pin C reactions.",
    url: "solvers/frame-01.html",
    openInNewTab: false
  },
  {
    id: "frame-02",
    course: "statics",
    title: "Frame Analysis: Member and Support Force Components",
    summary: "Determine support reactions and individual member force components using free-body equilibrium.",
    url: "solvers/frame-02.html",
    openInNewTab: false
  },
  {
    id: "frame-03",
    course: "statics",
    title: "Frame Analysis: Support Reactions and Two-Force Links",
    summary: "Calculate vertical support reactions and forces in two-force vertical members and other frame links.",
    url: "solvers/frame-03.html",
    openInNewTab: false
  },
  {
    id: "internalforce-01",
    course: "statics",
    title: "Cantilever Beam: Internal Forces at Section C",
    summary: "Calculate the normal force, shear force, and bending moment at section C of a cantilever beam under a uniformly varying load.",
    url: "solvers/internalforce-01.html",
    openInNewTab: false
  },
  {
    id: "internalforce-02",
    course: "statics",
    title: "Crane Boom: Internal Forces at Section E",
    summary: "Determine the resultant normal force, shear force, and bending moment at section E of a suspended crane boom.",
    url: "solvers/internalforce-02.html",
    openInNewTab: false
  },
  {
    id: "internalforce-03",
    course: "statics",
    title: "Pin-Connected Beam: Internal Forces at Section G",
    summary: "Calculate the normal force, shear force, and bending moment at section G of pin-connected beam AE.",
    url: "solvers/internalforce-03.html",
    openInNewTab: false
  },
  {
    id: "internalforce-04",
    course: "statics",
    title: "Compound Beam: Internal Forces at Sections D and E",
    summary: "Analyze a compound beam to determine resultant internal normal force, shear force, and bending moment at sections D and E.",
    url: "solvers/internalforce-04.html",
    openInNewTab: false
  },
  {
    id: "internalforce-05",
    course: "statics",
    title: "Pulley Frame: Internal Forces at Section C",
    summary: "Determine support reactions and the normal force, shear force, and bending moment at section C of a pulley-loaded frame.",
    url: "solvers/internalforce-05.html",
    openInNewTab: false
  },
  {
    id: "internalforce-06",
    course: "statics",
    title: "Frame Analysis: Internal Forces at Section D",
    summary: "Calculate the resultant normal force, shear force, and bending moment at section D of a structural frame.",
    url: "solvers/internalforce-06.html",
    openInNewTab: false
  },
  {
    id: "internalforce-07",
    course: "statics",
    title: "Metal Stud Punch: Internal Forces at Section D",
    summary: "Analyze pin A and the short link to determine the internal normal force, shear force, and bending moment at section D.",
    url: "solvers/internalforce-07.html",
    openInNewTab: false
  },
  {
    id: "psrcd-01",
    course: "concrete",
    title: "Cantilever Beam: Flexural Reinforcement Design",
    summary: "Determine the required tension reinforcement area, bar count, and single-layer spacing for a reinforced concrete cantilever beam.",
    url: "solvers/psrcd-01.html",
    openInNewTab: false
  },
  {
    id: "pssteel-01",
    course: "steel",
    title: "Eccentric Welded Bracket Connection",
    summary: "Calculate direct shear, flexural weld shear from the eccentric moment, resultant force per unit length, and the required fillet-weld throat thickness.",
    url: "solvers/pssteel-01.html",
    openInNewTab: false
  },
  {
    id: "pssom-01",
    course: "strength",
    title: "Axially Loaded Bar: Maximum Normal Stress",
    summary: "Determine segment axial forces and the maximum average normal stress in a stepped bar under axial loading.",
    url: "solvers/pssom-01.html",
    openInNewTab: false
  },
  {
    id: "pssom-02",
    course: "strength",
    title: "Two-Rod Suspension: Average Normal Stress",
    summary: "Use joint equilibrium and axial force relations to calculate the average tensile normal stress in suspended rods.",
    url: "solvers/pssom-02.html",
    openInNewTab: false
  },
  {
    id: "pssom-03",
    course: "strength",
    title: "Load Position: Equal Normal Stress in Member AC",
    summary: "Find the interior load position at which the average compressive stress at support C equals the tensile stress in tie rod AB.",
    url: "solvers/pssom-03.html",
    openInNewTab: false
  },
  {
    id: "pssom-04",
    course: "strength",
    title: "Beam Pins: Double-Shear and Single-Shear Stress",
    summary: "Determine beam equilibrium and the average shear stress in double-shear pin A and single-shear pin B.",
    url: "solvers/pssom-04.html",
    openInNewTab: false
  },
  {
    id: "pssom-05",
    course: "strength",
    title: "Wood Joint: Average Shear Stress",
    summary: "Calculate direct shear along planes a-a and b-b in a wood joint.",
    url: "solvers/pssom-05.html",
    openInNewTab: false
  },
  {
    id: "pssom-06",
    course: "strength",
    title: "Inclined Timber Joint: Bearing and Shear Stress",
    summary: "Calculate axial-force components and the average bearing and shear stresses on the inclined and horizontal faces of a notched timber joint.",
    url: "solvers/pssom-06.html",
    openInNewTab: false
  },
  {
    id: "pssom-07",
    course: "strength",
    title: "Control Arm Pins: Required Diameters",
    summary: "Calculate the minimum steel pin diameters at single-shear joint A and double-shear support C using allowable shear stress.",
    url: "solvers/pssom-07.html",
    openInNewTab: false
  },
  {
    id: "pssom-08",
    course: "strength",
    title: "LRFD Tension Rod: Required Bar Size",
    summary: "Size uniform bar AB using LRFD factored equilibrium, allowable tension, and the required cross-sectional area.",
    url: "solvers/pssom-08.html",
    openInNewTab: false
  },
  {
    id: "pssom-09",
    course: "strength",
    title: "Two-Member Frame: Required Pin Diameters",
    summary: "Analyze frame-member equilibrium and calculate pin diameters for double shear at C and single shear at D.",
    url: "solvers/pssom-09.html",
    openInNewTab: false
  },
  {
    id: "pssom-10",
    course: "strength",
    title: "Timber Beam: Bearing Plate Length Design",
    summary: "Determine the required bearing plate length for a timber beam on brickwork using allowable bearing stress.",
    url: "solvers/pssom-10.html",
    openInNewTab: false
  },
  {
    id: "pssom-11",
    course: "strength",
    title: "Axial Displacement: Aluminum Tube & Steel Rod Assembly",
    summary: "Interactive solver computing axial displacement and internal forces in a concentric tube-rod assembly.",
    url: "solvers/pssom-11.html",
    openInNewTab: false
  },
  {
    id: "pssom-12",
    course: "strength",
    title: "Axial Displacement: Rigid Beam on Two Short Posts",
    summary: "Interactive Strength of Materials solver calculating post reactions, axial shortening, and point displacement.",
    url: "solvers/pssom-12.html",
    openInNewTab: false
  },
  {
    id: "pssom-13",
    course: "strength",
    title: "Statically Indeterminate Steel Rod with End Gap",
    summary: "Interactive solver computing support reactions, compatibility, and gap closure for a steel rod fixed at one end.",
    url: "solvers/pssom-13.html",
    openInNewTab: false
  },
  {
    id: "pssom-14",
    course: "strength",
    title: "Composite Aluminum Post with Brass Core: Axial Stress & Compatibility Solver",
    summary: "Interactive solver computing load sharing, axial shortening, and average compressive stresses in concentric aluminum-brass posts with step-by-step derivations.",
    url: "solvers/pssom-14.html",
    openInNewTab: false
  },
  {
    id: "pssom-15",
    course: "strength",
    title: "Statically Indeterminate Axial System: Rigid Member & Three Steel Bars",
    summary: "Interactive solver computing bar forces, elongations, and compatibility for three steel hangers supporting a rigid beam with step-by-step derivations.",
    url: "solvers/pssom-15.html",
    openInNewTab: false
  }
];

function buildDataIndexes(modules, solvers) {
  if (Object.prototype.hasOwnProperty.call(COURSES, "all")) {
    throw new Error('"all" is reserved for the all-courses filter.');
  }

  const safeModules = Array.isArray(modules) ? modules : [];
  const safeSolvers = Array.isArray(solvers) ? solvers : [];

  const allById = new Map();
  const modulesById = new Map();
  const solversById = new Map();
  const modulesByCourse = new Map();
  const solversByCourse = new Map();
  const moduleSearchIndex = new Map();
  const solverSearchIndex = new Map();

  function addItems(items, kind) {
    const isModule = kind === "module";
    const byId = isModule ? modulesById : solversById;
    const byCourse = isModule ? modulesByCourse : solversByCourse;
    const searchIndex = isModule ? moduleSearchIndex : solverSearchIndex;

    items.forEach((item, index) => {
      if (!item || typeof item.id !== "string" || !item.id.trim()) {
        throw new Error(`${kind} at index ${index} must have a non-empty string id.`);
      }
      const normalizedId = item.id.trim();
      if (normalizedId !== item.id) item.id = normalizedId;
      if (allById.has(normalizedId)) {
        throw new Error(`Duplicate data id "${normalizedId}" across modules and solvers.`);
      }
      if (
        typeof item.course !== "string" ||
        item.course === "all" ||
        !Object.prototype.hasOwnProperty.call(COURSES, item.course)
      ) {
        throw new Error(`${kind} "${normalizedId}" has an invalid course key.`);
      }

      allById.set(normalizedId, item);
      byId.set(normalizedId, item);

      let courseBucket = byCourse.get(item.course);
      if (!courseBucket) {
        courseBucket = [];
        byCourse.set(item.course, courseBucket);
      }
      courseBucket.push(item);

      const courseText = `${item.course} ${COURSES[item.course]}`;
      const searchableFields = isModule
        ? [
            item.title,
            item.moduleNumber,
            item.description,
            courseText,
            ...(Array.isArray(item.formulas)
              ? item.formulas.filter(Boolean).flatMap((f) => [f.name, f.equation, f.note])
              : [])
          ]
        : [item.title, item.summary, courseText];

      searchIndex.set(
        item.id,
        searchableFields.map((value) => String(value ?? "").toLowerCase())
      );
    });
  }

  addItems(safeModules, "module");
  addItems(safeSolvers, "solver");

  return {
    allById,
    modulesById,
    solversById,
    modulesByCourse,
    solversByCourse,
    moduleSearchIndex,
    solverSearchIndex
  };
}

let MODULES_DATA = [];
let DATA_INDEXES;
let DATA_BY_ID;
let MODULES_BY_ID;
let SOLVERS_BY_ID;
let MODULES_BY_COURSE;
let SOLVERS_BY_COURSE;
let MODULE_SEARCH_INDEX;
let SOLVER_SEARCH_INDEX;
let _indexedModuleGroupCount = -1;
let _indexedModuleGroupSignature = "";

function getModuleGroupsSignature(groupsObj) {
  if (typeof groupsObj !== "object" || groupsObj === null) return "";
  const keys = Object.keys(groupsObj).sort();
  return keys
    .map((key) => {
      const arr = groupsObj[key];
      return `${key}:${Array.isArray(arr) ? arr.length : 0}`;
    })
    .join("|");
}

function getCourseCacheKey(courseKey) {
  const key = String(courseKey || "all").trim() || "all";
  const dir = COURSE_MODULE_PATHS[key] || `modules/${key}/`;
  const list = Array.isArray(MODULE_GROUPS?.[key]) ? MODULE_GROUPS[key] : null;
  const count = list ? list.length : 0;
  return `${key}::${dir}::${count}`;
}

function getModuleCacheKey(moduleObjOrId) {
  const mod =
    typeof moduleObjOrId === "object" && moduleObjOrId !== null
      ? moduleObjOrId
      : MODULES_BY_ID?.get(String(moduleObjOrId ?? ""));
  if (!mod) return `module::${String(moduleObjOrId ?? "")}`;
  const formulaCount = Array.isArray(mod.formulas) ? mod.formulas.length : 0;
  return `module::${mod.course || ""}::${mod.id}::${mod.youtubeId || ""}::${formulaCount}`;
}

function getSolverCacheKey(solverOrId) {
  const solver =
    typeof solverOrId === "object" && solverOrId !== null
      ? solverOrId
      : SOLVERS_BY_ID?.get(String(solverOrId ?? ""));
  if (!solver) return `solver::${String(solverOrId ?? "")}`;
  return `solver::${solver.course || ""}::${solver.id}::${solver.url || ""}`;
}

function getCourseById(courseId) {
  const key = String(courseId ?? "").trim();
  return COURSES_BY_ID.get(key) || null;
}

function getModuleById(moduleId) {
  const key = String(moduleId ?? "").trim();
  return MODULES_BY_ID?.get(key) || null;
}

function getModulesByCourse(courseKey) {
  const key = String(courseKey ?? "all").trim();
  if (!key || key === "all") return MODULES_DATA;
  return MODULES_BY_COURSE?.get(key) || [];
}

function getSolversByCourse(courseKey) {
  const key = String(courseKey ?? "all").trim();
  if (!key || key === "all") return SOLVERS_DATA;
  return SOLVERS_BY_COURSE?.get(key) || [];
}

function refreshHubDataIndexes(force = false) {
  const groupsObj =
    typeof MODULE_GROUPS === "object" && MODULE_GROUPS !== null ? MODULE_GROUPS : {};
  const groups = Object.values(groupsObj).filter(Array.isArray);
  const signature = getModuleGroupsSignature(groupsObj);

  if (
    !force &&
    DATA_INDEXES &&
    groups.length === _indexedModuleGroupCount &&
    signature === _indexedModuleGroupSignature
  ) {
    return DATA_INDEXES;
  }

  _indexedModuleGroupCount = groups.length;
  _indexedModuleGroupSignature = signature;
  MODULES_DATA = groups.flat();
  DATA_INDEXES = buildDataIndexes(MODULES_DATA, SOLVERS_DATA);

  Object.keys(groupsObj).forEach((courseKey) => {
    if (Array.isArray(groupsObj[courseKey])) {
      COURSE_PAYLOAD_CACHE.set(getCourseCacheKey(courseKey), groupsObj[courseKey]);
    }
  });

  const exported = {
    MODULES_DATA,
    SOLVERS_DATA,
    DATA_INDEXES,
    COURSES_BY_ID,
    COURSE_SEARCH_INDEX,
    COURSE_MODULE_PATHS,
    COURSE_MODULE_PROMISES,
    SOLVER_ROUTE_PROMISES,
    COURSE_PAYLOAD_CACHE,
    DATA_BY_ID: DATA_INDEXES.allById,
    MODULES_BY_ID: DATA_INDEXES.modulesById,
    SOLVERS_BY_ID: DATA_INDEXES.solversById,
    MODULES_BY_COURSE: DATA_INDEXES.modulesByCourse,
    SOLVERS_BY_COURSE: DATA_INDEXES.solversByCourse,
    MODULE_SEARCH_INDEX: DATA_INDEXES.moduleSearchIndex,
    SOLVER_SEARCH_INDEX: DATA_INDEXES.solverSearchIndex,
    getCourseById,
    getModuleById,
    getModulesByCourse,
    getSolversByCourse,
    getCourseCacheKey,
    getModuleCacheKey,
    getSolverCacheKey,
    loadCourseModuleGroup,
    prefetchSolverEntry
  };

  DATA_BY_ID = exported.DATA_BY_ID;
  MODULES_BY_ID = exported.MODULES_BY_ID;
  SOLVERS_BY_ID = exported.SOLVERS_BY_ID;
  MODULES_BY_COURSE = exported.MODULES_BY_COURSE;
  SOLVERS_BY_COURSE = exported.SOLVERS_BY_COURSE;
  MODULE_SEARCH_INDEX = exported.MODULE_SEARCH_INDEX;
  SOLVER_SEARCH_INDEX = exported.SOLVER_SEARCH_INDEX;

  if (typeof window !== "undefined") {
    Object.assign(window, exported);
  }
  return DATA_INDEXES;
}

function loadCourseModuleGroup(courseKey) {
  const key = String(courseKey ?? "").trim();
  if (!key || key === "all" || !Object.prototype.hasOwnProperty.call(COURSES, key)) {
    return Promise.resolve([]);
  }

  if (Array.isArray(MODULE_GROUPS[key])) {
    refreshHubDataIndexes();
    return Promise.resolve(MODULE_GROUPS[key]);
  }

  if (COURSE_MODULE_PROMISES.has(key)) {
    return COURSE_MODULE_PROMISES.get(key);
  }

  const fallbackSrc = COURSE_SCRIPT_FALLBACKS[key] || `modules/${encodeURIComponent(key)}.js`;
  const existingScript =
    document.querySelector(`script[src="${fallbackSrc}"]`) ||
    document.querySelector(`script[src$="/${fallbackSrc}"]`);

  const promise = new Promise((resolve) => {
    const finish = (event) => {
      if (event?.type === "error") {
        COURSE_MODULE_PROMISES.delete(key);
        console.error(`Unable to load course module data for "${key}" from ${fallbackSrc}.`);
      }
      refreshHubDataIndexes();
      resolve(Array.isArray(MODULE_GROUPS[key]) ? MODULE_GROUPS[key] : []);
    };

    if (existingScript) {
      if (Array.isArray(MODULE_GROUPS[key])) {
        finish();
        return;
      }
      existingScript.addEventListener("load", finish, { once: true });
      existingScript.addEventListener("error", finish, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = fallbackSrc;
    script.defer = true;
    script.dataset.moduleDir = COURSE_MODULE_PATHS[key] || `modules/${key}/`;
    script.onload = finish;
    script.onerror = finish;
    document.head.appendChild(script);
  });

  COURSE_MODULE_PROMISES.set(key, promise);
  return promise;
}

function prefetchSolverEntry(solverOrId) {
  const solver =
    typeof solverOrId === "object" && solverOrId !== null
      ? solverOrId
      : SOLVERS_BY_ID?.get(String(solverOrId ?? ""));
  if (!solver || !solver.url) return Promise.resolve(null);

  const key = getSolverCacheKey(solver);
  if (SOLVER_ROUTE_PROMISES.has(key)) {
    return SOLVER_ROUTE_PROMISES.get(key);
  }

  const promise = Promise.resolve(solver);
  SOLVER_ROUTE_PROMISES.set(key, promise);
  return promise;
}

document.addEventListener("DOMContentLoaded", () => {
  refreshHubDataIndexes();
});
```[cite: 2]

### Updated `app.js`
```javascript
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

  const asMap = (ref) => (ref instanceof Map ? ref : null);
  const readArrayGlobal = (ref) => (typeof ref !== "undefined" && Array.isArray(ref) ? ref : []);

  const readModuleGlobals = () => {
    const list = readArrayGlobal(typeof MODULES_DATA !== "undefined" ? MODULES_DATA : undefined);
    const byId =
      typeof MODULES_BY_ID !== "undefined" && MODULES_BY_ID instanceof Map
        ? MODULES_BY_ID
        : new Map(list.map((module) => [String(module.id), module]));
    return {
      modules: list,
      moduleById: byId,
      modulesByCourse: asMap(typeof MODULES_BY_COURSE !== "undefined" ? MODULES_BY_COURSE : null),
      moduleSearchIndex: asMap(
        typeof MODULE_SEARCH_INDEX !== "undefined" ? MODULE_SEARCH_INDEX : null
      )
    };
  };

  // Safe references & precomputed data.js maps/caches
  const courseLabels =
    typeof COURSES === "object" && COURSES !== null && !Array.isArray(COURSES) ? COURSES : {};
  let { modules, moduleById, modulesByCourse, moduleSearchIndex } = readModuleGlobals();
  const solvers = readArrayGlobal(typeof SOLVERS_DATA !== "undefined" ? SOLVERS_DATA : undefined);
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
  const normalizedFallbackCache = new WeakMap();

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

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const formulaSignature = (formulas) =>
    formulas
      .map((f) => `${f?.name ?? ""}|${f?.equation ?? ""}|${f?.note ?? ""}`)
      .join("||");

  const reducedMotionQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  const prefersReducedMotion = () => Boolean(reducedMotionQuery?.matches);

  const getModuleFormulas = (moduleObj) =>
    Array.isArray(moduleObj?.formulas) ? moduleObj.formulas : [];

  const getCourseLabel = (courseKey, fallback = "—") =>
    courseLabels[courseKey] || courseKey || fallback;

  const filterByCourse = (items, courseKey, map) => {
    if (!courseKey || courseKey === "all") return items;
    return map?.get(courseKey) || items.filter((item) => item.course === courseKey);
  };

  function syncPrecomputedIndexes() {
    if (typeof refreshHubDataIndexes === "function") {
      refreshHubDataIndexes();
    }
    ({ modules, moduleById, modulesByCourse, moduleSearchIndex } = readModuleGlobals());
  }

  const hasCourseGroup = (courseKey) =>
    typeof MODULE_GROUPS === "object" &&
    MODULE_GROUPS !== null &&
    Array.isArray(MODULE_GROUPS[courseKey]);

  // Deduplicated promise-cached loader/prefetcher for modules/<course>/ scripts
  function ensureCourseModuleLoaded(courseKey) {
    const key = String(courseKey || "").trim();
    if (!key || key === "all") return Promise.resolve(true);

    if (hasCourseGroup(key)) {
      syncPrecomputedIndexes();
      return Promise.resolve(true);
    }

    if (externalModuleCache.has(key)) {
      return externalModuleCache.get(key);
    }

    if (typeof loadCourseModuleGroup === "function") {
      const promise = Promise.resolve(loadCourseModuleGroup(key))
        .then(() => {
          syncPrecomputedIndexes();
          return hasCourseGroup(key);
        })
        .catch(() => {
          externalModuleCache.delete(key);
          return false;
        });
      externalModuleCache.set(key, promise);
      return promise;
    }

    const scriptPath = `modules/${encodeURIComponent(key)}.js`;
    const existingScript = document.querySelector(`script[src$="${scriptPath}"]`);
    const promise = new Promise((resolve) => {
      const finish = (ok) => {
        if (!ok) externalModuleCache.delete(key);
        if (ok) syncPrecomputedIndexes();
        resolve(ok);
      };

      if (existingScript) {
        if (hasCourseGroup(key)) {
          finish(true);
          return;
        }
        existingScript.addEventListener("load", () => finish(true), { once: true });
        existingScript.addEventListener("error", () => finish(false), { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = scriptPath;
      script.defer = true;
      script.onload = () => finish(true);
      script.onerror = () => finish(false);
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
    const list = filterByCourse(solvers, courseKey, solversByCourse).slice(0, 6);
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

  function loadScriptAsset(src) {
    return new Promise((resolve) => {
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

    katexAssetsPromise = Promise.all([
      stylesheetPromise,
      loadScriptAsset("https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js")
    ])
      .then(() =>
        loadScriptAsset(
          "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js"
        )
      )
      .then(() => typeof window.renderMathInElement === "function");

    return katexAssetsPromise;
  }

  function compileMathHtml(rawHtml, wrapperTag = "div", cacheKey = null) {
    if (typeof window.renderMathInElement !== "function") {
      return rawHtml;
    }
    const scratch = document.createElement(wrapperTag);
    scratch.innerHTML = rawHtml;
    renderMath(scratch);
    const compiled = scratch.innerHTML;
    if (cacheKey) {
      katexHtmlCache.set(cacheKey, compiled);
    }
    return compiled;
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
    return compileMathHtml(rawHtml, "div", cacheKey);
  }

  function getRenderedLessonFormulasHtml(moduleObj) {
    const modKey = String(moduleObj?.id ?? "mod");
    const formulas = getModuleFormulas(moduleObj);
    const cacheKey = `lesson-list::${modKey}::${formulaSignature(formulas)}`;

    if (katexHtmlCache.has(cacheKey)) {
      return katexHtmlCache.get(cacheKey);
    }

    const rawHtml = formulas
      .map(
        (f) =>
          `<li><strong>${esc(f.name)}:</strong> ${esc(f.equation)} — <em>${esc(f.note)}</em></li>`
      )
      .join("");
    return compileMathHtml(rawHtml, "ul", cacheKey);
  }

  function getRenderedModuleCardHtml(mod) {
    const modKey = String(mod?.id ?? "");
    const formulas = getModuleFormulas(mod);
    const cardCacheKey = `formula-card::${modKey}::${mod?.course ?? ""}::${
      mod?.moduleNumber ?? ""
    }::${mod?.title ?? ""}::${formulaSignature(formulas)}`;

    if (katexHtmlCache.has(cardCacheKey)) {
      return katexHtmlCache.get(cardCacheKey);
    }

    const equationsHtml = formulas
      .map((f, idx) => getRenderedFormulaBlockHtml(modKey, idx, f))
      .join("");

    const html = `
      <article class="formula-card" data-module-id="${esc(modKey)}">
        <div class="meta-tags">
          <span class="badge badge-blue">${esc(getCourseLabel(mod.course))}</span>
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
  function getFallbackNormalizedStrings(item, fallbackParts) {
    if (item && typeof item === "object" && normalizedFallbackCache.has(item)) {
      return normalizedFallbackCache.get(item);
    }
    const normalized = fallbackParts.filter(Boolean).map((part) => String(part).toLowerCase());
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
    return getFallbackNormalizedStrings(itemRef, fallbackParts).some((field) =>
      field.includes(query)
    );
  }

  const getFilterSignature = () => `${selectedCourse}::${searchQuery}`;

  function getFilteredModules() {
    const candidates = filterByCourse(modules, selectedCourse, modulesByCourse);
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
      .map(getRenderedModuleCardHtml)
      .join("");

    while (wrapper.firstElementChild) {
      fragment.appendChild(wrapper.firstElementChild);
    }

    formulaSheetsContainer.appendChild(fragment);
    formulaRenderedCount = endIdx;

    if (activeView === "formulas" && typeof window.renderMathInElement === "function") {
      const cards = formulaSheetsContainer.querySelectorAll(".formula-card");
      for (let i = startIdx; i < endIdx; i += 1) {
        if (cards[i] && !cards[i].querySelector("[data-katex-cached='1'] .katex")) {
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
      if (window.scrollY > targetTop || section?.id === "view-home") {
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

  function setActiveButtonAttr(container, attrName, activeValue) {
    if (!container) return;
    container.querySelectorAll(`[${attrName}]`).forEach((tab) => {
      const isActive = tab.getAttribute(attrName) === activeValue;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-pressed", String(isActive));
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

  function activateViewContent(targetView) {
    if (targetView === "formulas") {
      formulaAutoContinue = true;
      Promise.all([ensureCourseModulesLoaded(), ensureMathAssetsLoaded()]).then(() => {
        if (activeView === "formulas") ensureFormulaSheets(getFilteredModules());
      });
      return;
    }

    cancelFormulaBatch();

    if (targetView === "lectures") {
      Promise.all([ensureCourseModulesLoaded(), ensureMathAssetsLoaded()]).then(() => {
        if (activeView === "lectures") ensureLecturesViewReady();
      });
    } else if (targetView === "calculators") {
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
  }

  // 1. Top View Switcher
  function activateViewByName(targetView, { scrollToTop = false, animate = false } = {}) {
    const targetSection = document.getElementById(`view-${targetView}`);
    if (!targetSection) return false;

    const viewChanged = activeView !== targetView;
    activeView = targetView;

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

    activateViewContent(targetView);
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

  let suppressNextHashChangeView = null;

  navButtons.forEach((btn) => {
    const triggerPrefetch = () => scheduleIntentPrefetch(btn, () => prefetchNeighboringViews(btn));
    btn.addEventListener("pointerenter", triggerPrefetch);
    btn.addEventListener("focusin", triggerPrefetch);

    btn.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || !btn.dataset.view) return;
      applyImmediateNavState(btn.dataset.view);
    });

    btn.addEventListener("click", (e) => {
      if (!btn.dataset.view) return;
      e.preventDefault();
      const viewName = btn.dataset.view;
      applyImmediateNavState(viewName);
      const nextHash = `#view-${viewName}`;
      if (window.location.hash !== nextHash) {
        suppressNextHashChangeView = viewName;
        window.history.replaceState(null, "", nextHash);
      }
      activateViewByName(viewName, { scrollToTop: true, animate: true });
    });
  });

  const handleHashChange = () => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash.startsWith("view-")) {
      const viewName = hash.slice(5);
      if (suppressNextHashChangeView === viewName) {
        suppressNextHashChangeView = null;
        return;
      }
      activateViewByName(viewName, { scrollToTop: true, animate: true });
    }
  };
  window.addEventListener("hashchange", handleHashChange);

  function renderTabButtons(container, attrName, activeKey, firstLabel) {
    if (!container) return activeKey;

    const entries = [
      { key: "all", label: firstLabel },
      ...Object.entries(courseLabels).map(([key, label]) => ({ key, label }))
    ];
    const resolvedKey = entries.some((entry) => entry.key === activeKey) ? activeKey : "all";

    container.innerHTML = entries
      .map(
        ({ key, label }) =>
          `<button type="button" class="course-tab ${
            key === resolvedKey ? "active" : ""
          }" ${attrName}="${esc(key)}" aria-pressed="${key === resolvedKey}">${esc(label)}</button>`
      )
      .join("");

    return resolvedKey;
  }

  function bindTabInteractions(container, attrName, { getActive, onIntent, onSelect }) {
    if (!container) return;
    const selector = `[${attrName}]`;

    const handleIntent = (e) => {
      const tab = e.target.closest(selector);
      if (!tab || !container.contains(tab)) return;
      scheduleIntentPrefetch(tab, () => onIntent(tab));
    };
    container.addEventListener("pointerenter", handleIntent, true);
    container.addEventListener("focusin", handleIntent);

    container.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const tab = e.target.closest(selector);
      if (!tab || !container.contains(tab)) return;
      setActiveButtonAttr(container, attrName, tab.getAttribute(attrName));
    });

    container.addEventListener("click", (e) => {
      const tab = e.target.closest(selector);
      if (!tab || !container.contains(tab)) return;
      const nextKey = tab.getAttribute(attrName);
      setActiveButtonAttr(container, attrName, nextKey);
      if (nextKey === getActive()) return;
      onSelect(nextKey);
    });
  }

  // 2. Course Filter Tabs
  function renderCourseTabs() {
    selectedCourse = renderTabButtons(
      courseTabsContainer,
      "data-course",
      selectedCourse,
      "All Courses"
    );
  }

  function prefetchNeighborCourseTabs(activeTab) {
    if (!courseTabsContainer || !activeTab) return;
    const tabs = Array.from(courseTabsContainer.querySelectorAll(".course-tab"));
    const idx = tabs.indexOf(activeTab);
    [activeTab, tabs[idx - 1], tabs[idx + 1]].filter(Boolean).forEach((tab) => {
      const courseKey = tab.dataset.course;
      if (courseKey && courseKey !== "all") {
        ensureCourseModuleLoaded(courseKey);
      }
    });
  }

  bindTabInteractions(courseTabsContainer, "data-course", {
    getActive: () => selectedCourse,
    onIntent: prefetchNeighborCourseTabs,
    onSelect: (nextCourse) => {
      selectedCourse = nextCourse;
      if (nextCourse && nextCourse !== "all") {
        ensureCourseModuleLoaded(nextCourse);
      }
      renderForFilterChange();
    }
  });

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
    videoWrapperEl.querySelector(".video-poster-btn")?.remove();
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
      videoWrapperEl.appendChild(posterBtn);
    }

    const titleText = moduleObj?.title || "Lecture Video";
    posterBtn.setAttribute("aria-label", `Play lecture video: ${titleText}`);
    posterBtn.style.backgroundImage = `linear-gradient(rgba(10,25,47,0.28),rgba(10,25,47,0.45)),url("https://i.ytimg.com/vi/${encodeURIComponent(
      videoId
    )}/hqdefault.jpg")`;
    posterBtn.innerHTML = `<span class="video-poster-label">&#9654; Watch Lecture</span>`;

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

    if (activeCourseBadge) activeCourseBadge.textContent = getCourseLabel(moduleObj.course);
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
      moduleCountEl.textContent = `${filtered.length} Video${filtered.length === 1 ? "" : "s"}`;
    }

    if (!moduleListEl) return;

    if (filtered.length === 0) {
      moduleListEl.innerHTML = `<p class="module-empty-state">No modules match your search.</p>`;
      loadLesson(null);
      return;
    }

    if (!filtered.some((m) => String(m.id) === activeModuleId)) {
      loadLesson(filtered[0]);
    }

    moduleListEl.innerHTML = filtered
      .map(
        (mod) => `
        <button type="button" class="module-item ${
          String(mod.id) === activeModuleId ? "active" : ""
        }" data-id="${esc(mod.id)}">
          <span class="module-item-top">
            <span>${esc(getCourseLabel(mod.course))}</span>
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
      formulaSheetsContainer.querySelectorAll(".formula-card").forEach((card) => {
        if (!card.querySelector(".katex")) renderMath(card);
      });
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

    appendFormulaBatch(filtered, 0, FORMULA_INITIAL_BATCH, formulaBatchToken);
  }

  function flushAllFormulaSheets(filtered) {
    if (!formulaSheetsContainer) return;
    cancelFormulaBatch();
    formulaCacheKey = getFilterSignature();
    formulaTotalCount = filtered.length;
    formulaSheetsContainer.innerHTML = filtered.map(getRenderedModuleCardHtml).join("");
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
        if (!window.confirm(`Print ${filtered.length} modules across all courses?`)) return;
      }
      ensureFormulaSheets(filtered, { renderAllNow: true });
      window.print();
    });
  }

  // 7. Problem Solvers: Subject Picker -> Open Solver HTML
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

  function renderSolverSubjectTabs() {
    selectedSolverCourse = renderTabButtons(
      solverSubjectTabsEl,
      "data-solver-course",
      selectedSolverCourse,
      "All Subjects"
    );
  }

  bindTabInteractions(solverSubjectTabsEl, "data-solver-course", {
    getActive: () => selectedSolverCourse,
    onIntent: (btn) => prefetchCourseSolvers(btn.dataset.solverCourse),
    onSelect: (nextCourse) => {
      selectedSolverCourse = nextCourse;
      renderSolverCards();
    }
  });

  function renderSolverCards() {
    if (!solverCardsContainerEl) return;

    const sig = `${selectedSolverCourse}::${solverSearchQuery}`;
    if (lastSolverListSignature === sig && solverCardsContainerEl.childElementCount > 0) {
      return;
    }
    lastSolverListSignature = sig;

    const candidates = filterByCourse(solvers, selectedSolverCourse, solversByCourse);
    const matching = solverSearchQuery
      ? candidates.filter((solver) =>
          matchesSearch(
            solverSearchQuery,
            solverSearchIndex?.get(String(solver.id)),
            [solver.title, solver.summary, solver.course, courseLabels[solver.course]],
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

    const cardsHtml = matching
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
        const courseText = getCourseLabel(solver.course, "General");
        const badgeClass = solver.course === "steel" ? "badge-yellow" : "badge-blue";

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
        return compileMathHtml(rawCard, "div", cardCacheKey);
      })
      .join("");

    const fragment = document.createDocumentFragment();
    const wrapper = document.createElement("div");
    wrapper.innerHTML = cardsHtml;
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

  activateViewContent(activeView);
});
