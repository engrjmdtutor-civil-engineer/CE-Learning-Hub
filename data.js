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
  },
  {
    id: "pssom-16",
    course: "strength",
    title: "Thermal Stress in a Constrained A-36 Steel Bar: Compatibility & Stress Solver",
    summary: "Interactive solver calculating thermal stress, support reactions, and superposition compatibility for constrained steel bars with step-by-step derivations.",
    url: "solvers/pssom-16.html",
    openInNewTab: false
  },
  {
    id: "pssom-17",
    course: "strength",
    title: "Thermal & Axial Forces in Three-Post Rigid Beam Solver",
    summary: "Interactive solver computing axial forces, deflections, and compatibility for steel and aluminum posts under load and temperature change.",
    url: "solvers/pssom-17.html",
    openInNewTab: false
  }
];

const hasOwnCourse = (key) => Object.prototype.hasOwnProperty.call(COURSES, key);

function buildDataIndexes(modules, solvers) {
  if (hasOwnCourse("all")) {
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
      if (typeof item.course !== "string" || item.course === "all" || !hasOwnCourse(item.course)) {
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
  return Object.keys(groupsObj)
    .sort()
    .map((key) => {
      const arr = groupsObj[key];
      const len = Array.isArray(arr) ? arr.length : 0;
      const firstId = len > 0 && arr[0]?.id ? String(arr[0].id) : "";
      const lastId = len > 0 && arr[len - 1]?.id ? String(arr[len - 1].id) : "";
      return `${key}:${len}:${firstId}:${lastId}`;
    })
    .join("|");
}

function getCourseCacheKey(courseKey) {
  const key = String(courseKey || "all").trim() || "all";
  const dir = COURSE_MODULE_PATHS[key] || `modules/${key}/`;
  const list = Array.isArray(MODULE_GROUPS?.[key]) ? MODULE_GROUPS[key] : null;
  return `${key}::${dir}::${list ? list.length : 0}`;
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
  return COURSES_BY_ID.get(String(courseId ?? "").trim()) || null;
}

function getModuleById(moduleId) {
  return MODULES_BY_ID?.get(String(moduleId ?? "").trim()) || null;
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

  COURSE_PAYLOAD_CACHE.clear();
  for (const courseKey of Object.keys(groupsObj)) {
    if (Array.isArray(groupsObj[courseKey])) {
      COURSE_PAYLOAD_CACHE.set(getCourseCacheKey(courseKey), groupsObj[courseKey]);
    }
  }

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

  ({
    DATA_BY_ID,
    MODULES_BY_ID,
    SOLVERS_BY_ID,
    MODULES_BY_COURSE,
    SOLVERS_BY_COURSE,
    MODULE_SEARCH_INDEX,
    SOLVER_SEARCH_INDEX
  } = exported);

  if (typeof window !== "undefined") {
    Object.assign(window, exported);
  }
  return DATA_INDEXES;
}

function loadCourseModuleGroup(courseKey) {
  const key = String(courseKey ?? "").trim();
  if (!key || key === "all" || !hasOwnCourse(key)) {
    return Promise.resolve([]);
  }

  if (Array.isArray(MODULE_GROUPS[key])) {
    refreshHubDataIndexes();
    return Promise.resolve(MODULE_GROUPS[key]);
  }

  if (typeof document === "undefined" || !document.head) {
    return Promise.resolve([]);
  }

  if (COURSE_MODULE_PROMISES.has(key)) {
    return COURSE_MODULE_PROMISES.get(key);
  }

  const fallbackSrc = COURSE_SCRIPT_FALLBACKS[key] || `modules/${encodeURIComponent(key)}.js`;
  const existingScript =
    document.querySelector(`script[data-course-key="${key}"]`) ||
    document.querySelector(`script[src="${fallbackSrc}"]`) ||
    document.querySelector(`script[src$="/${fallbackSrc}"]`);

  const promise = new Promise((resolve) => {
    const finish = (event) => {
      const loadedArray = Array.isArray(MODULE_GROUPS[key]) ? MODULE_GROUPS[key] : null;
      const isError = event?.type === "error" || !loadedArray;

      if (isError) {
        COURSE_MODULE_PROMISES.delete(key);
        console.error(`Unable to load course module data for "${key}" from ${fallbackSrc}.`);
      }

      refreshHubDataIndexes(Boolean(loadedArray));
      resolve(loadedArray || []);
    };

    if (existingScript && existingScript.dataset.moduleStatus !== "error") {
      if (Array.isArray(MODULE_GROUPS[key])) {
        existingScript.dataset.moduleStatus = "loaded";
        finish();
        return;
      }
      if (existingScript.dataset.moduleStatus === "loaded") {
        finish({ type: "error" });
        return;
      }
      existingScript.addEventListener(
        "load",
        () => {
          existingScript.dataset.moduleStatus = "loaded";
          finish();
        },
        { once: true }
      );
      existingScript.addEventListener(
        "error",
        (ev) => {
          existingScript.dataset.moduleStatus = "error";
          finish(ev);
        },
        { once: true }
      );
      return;
    }

    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement("script");
    script.src = fallbackSrc;
    script.async = false;
    script.dataset.courseKey = key;
    script.dataset.moduleStatus = "loading";
    script.dataset.moduleDir = COURSE_MODULE_PATHS[key] || `modules/${key}/`;
    script.onload = () => {
      script.dataset.moduleStatus = "loaded";
      finish();
    };
    script.onerror = (ev) => {
      script.dataset.moduleStatus = "error";
      finish(ev);
    };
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

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    refreshHubDataIndexes();
  });
}
