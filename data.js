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
    title: "Simply Supported Beam: Support Reactions",
    summary: "Find support reactions and force components using SI equilibrium equations.",
    url: "solvers/ssb-01.html",
    openInNewTab: false
  },
  {
    id: "ssb-02",
    course: "statics",
    title: "Simply Supported Beam: Uniformly Distributed Load (UDL)",
    summary: "Find support reactions under a UDL using step-by-step SI equilibrium.",
    url: "solvers/ssb-02.html",
    openInNewTab: false
  },
  {
    id: "ssb-03",
    course: "statics",
    title: "Simply Supported Beam: Combined UDL and Point Load",
    summary: "Find support reactions under combined uniform and point loads using SI equilibrium.",
    url: "solvers/ssb-03.html",
    openInNewTab: false
  },
  {
    id: "frame-01",
    course: "statics",
    title: "Frame Analysis: Problem 1",
    summary: "Calculate external reactions and member forces in a rigid frame using equilibrium.",
    url: "solvers/frame-01.html",
    openInNewTab: false
  },
  {
    id: "frame-02",
    course: "statics",
    title: "Frame Analysis: Problem 2",
    summary: "Calculate support reactions and internal pin forces in a multi-member frame.",
    url: "solvers/frame-02.html",
    openInNewTab: false
  },
  {
    id: "frame-03",
    course: "statics",
    title: "Frame Analysis: Problem 3",
    summary: "Determine support reactions and internal member forces in a structural frame.",
    url: "solvers/frame-03.html",
    openInNewTab: false
  },
  {
    id: "internalforce-01",
    course: "statics",
    title: "IF1: Internal Forces — Cantilever Beam with UVL",
    summary: "Find internal normal, shear, and bending moment resultants under a uniformly varying load.",
    url: "solvers/internalforce-01.html",
    openInNewTab: false
  },
  {
    id: "internalforce-02",
    course: "statics",
    title: "IF2: Internal Forces — Suspended Crane Boom",
    summary: "Find support reactions and internal resultant forces at a section of a suspended crane boom.",
    url: "solvers/internalforce-02.html",
    openInNewTab: false
  },
  {
    id: "internalforce-03",
    course: "statics",
    title: "IF3: Internal Forces — Beam Section in a Frame",
    summary: "Find internal normal, shear, and moment resultants at a beam cross section in a frame.",
    url: "solvers/internalforce-03.html",
    openInNewTab: false
  },
  {
    id: "internalforce-04",
    course: "statics",
    title: "IF4: Internal Forces — Beam with Internal Hinge",
    summary: "Find support reactions and internal resultant forces in a compound beam with an internal hinge.",
    url: "solvers/internalforce-04.html",
    openInNewTab: false
  },
  {
    id: "internalforce-05",
    course: "statics",
    title: "IF5: Internal Forces — Frame Problem 1",
    summary: "Find reactions and internal resultant forces at a specified frame cross section.",
    url: "solvers/internalforce-05.html",
    openInNewTab: false
  },
  {
    id: "internalforce-06",
    course: "statics",
    title: "IF6: Internal Forces — Frame Problem 2",
    summary: "Find reactions and internal normal, shear, and moment resultants in a structural frame.",
    url: "solvers/internalforce-06.html",
    openInNewTab: false
  },
  {
    id: "internalforce-07",
    course: "statics",
    title: "IF7: Internal Forces — Metal Stud Punch",
    summary: "Analyze equilibrium and internal resultant forces acting on a metal stud punch.",
    url: "solvers/internalforce-07.html",
    openInNewTab: false
  },
  {
    id: "psrcd-01",
    course: "concrete",
    title: "CE Past Board: RC Cantilever Beam Design",
    summary: "Step-by-step reinforced concrete cantilever beam design from a past CE board exam problem.",
    url: "solvers/psrcd-01.html",
    openInNewTab: false
  },
  {
    id: "pssteel-01",
    course: "steel",
    title: "CE Past Board: Eccentric Welded Connection",
    summary: "Step-by-step eccentric welded connection design from a past CE board exam problem.",
    url: "solvers/pssteel-01.html",
    openInNewTab: false
  },
  {
    id: "pssom-01",
    course: "strength",
    title: "SOM1: Normal Stress - Maximum Average Stress in a Bar",
    summary: "Find the maximum average normal stress in an axially loaded bar.",
    url: "solvers/pssom-01.html",
    openInNewTab: false
  },
  {
    id: "pssom-02",
    course: "strength",
    title: "SOM2: Normal Stress - Axially Loaded Rod",
    summary: "Find the average normal stress in a rod under axial load.",
    url: "solvers/pssom-02.html",
    openInNewTab: false
  },
  {
    id: "pssom-03",
    course: "strength",
    title: "SOM3: Normal Stress - Load Placement Within Stress Limits",
    summary: "Find the allowable load position while keeping normal stress within design limits.",
    url: "solvers/pssom-03.html",
    openInNewTab: false
  },
  {
    id: "pssom-04",
    course: "strength",
    title: "SOM4: Shear Stress - Support Pin in a Beam",
    summary: "Find the average shear stress on a pin supporting a loaded beam.",
    url: "solvers/pssom-04.html",
    openInNewTab: false
  },
  {
    id: "pssom-05",
    course: "strength",
    title: "SOM5: Shear Stress - Stress Along Shear Planes",
    summary: "Find the average shear stress along specified shear planes.",
    url: "solvers/pssom-05.html",
    openInNewTab: false
  },
  {
    id: "pssom-06",
    course: "strength",
    title: "SOM6: Stress - Stresses in a Wood Block",
    summary: "Calculate average compressive and shear stresses along specified planes.",
    url: "solvers/pssom-06.html",
    openInNewTab: false
  },
  {
    id: "pssom-07",
    course: "strength",
    title: "SOM7: Stress - Stress in a Pin",
    summary: "Determine the required pin diameter based on allowable stresses.",
    url: "solvers/pssom-07.html",
    openInNewTab: false
  },
  {
    id: "pssom-08",
    course: "strength",
    title: "SOM8: Stress - Stress in a Rod",
    summary: "Determine the required rod diameter based on allowable stresses.",
    url: "solvers/pssom-08.html",
    openInNewTab: false
  },
  {
    id: "pssom-09",
    course: "strength",
    title: "SOM9: Stress - Stress in a Pin Supports of a Frame",
    summary: "Determine the required pin-support diameter based on allowable stresses.",
    url: "solvers/pssom-09.html",
    openInNewTab: false
  },
  {
    id: "pssom-10",
    course: "strength",
    title: "SOM10: Stress - Stress in Base Plates of a Beam",
    summary: "Determine the required length of base plates supporting a beam based on allowable stresses.",
    url: "solvers/pssom-10.html",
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

  Object.assign(window, exported);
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
