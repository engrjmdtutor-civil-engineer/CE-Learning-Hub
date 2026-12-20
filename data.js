const COURSES = {
  strength: "Strength of Materials",
  steel: "Steel Design",
  hydraulics: "Hydraulics",
  statics: "Statics of Rigid Bodies",
  theory: "Theory of Structures",
  concrete: "Reinforced Concrete Design",
  mstc: "MSTC"
};

// Course files (e.g., modules/strength.js) assign MODULE_GROUPS.strength = [ ... ];
const MODULE_GROUPS = {};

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

function refreshHubDataIndexes(force = false) {
  const groups =
    typeof MODULE_GROUPS === "object" && MODULE_GROUPS !== null
      ? Object.values(MODULE_GROUPS).filter(Array.isArray)
      : [];

  if (!force && DATA_INDEXES && groups.length === _indexedModuleGroupCount) {
    return DATA_INDEXES;
  }

  _indexedModuleGroupCount = groups.length;
  MODULES_DATA = groups.flat();
  DATA_INDEXES = buildDataIndexes(MODULES_DATA, SOLVERS_DATA);

  const exported = {
    MODULES_DATA,
    DATA_INDEXES,
    DATA_BY_ID: DATA_INDEXES.allById,
    MODULES_BY_ID: DATA_INDEXES.modulesById,
    SOLVERS_BY_ID: DATA_INDEXES.solversById,
    MODULES_BY_COURSE: DATA_INDEXES.modulesByCourse,
    SOLVERS_BY_COURSE: DATA_INDEXES.solversByCourse,
    MODULE_SEARCH_INDEX: DATA_INDEXES.moduleSearchIndex,
    SOLVER_SEARCH_INDEX: DATA_INDEXES.solverSearchIndex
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

document.addEventListener("DOMContentLoaded", () => {
  refreshHubDataIndexes();
});
