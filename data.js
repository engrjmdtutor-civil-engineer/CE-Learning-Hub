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
    summary: "Calculate support reactions and force components with step-by-step SI equilibrium equations.",
    url: "solvers/ssb-01.html",
    openInNewTab: false
  },
  {
    id: "ssb-02",
    course: "statics",
    title: "Simply Supported Beam: Uniformly Distributed Load (UDL)",
    summary: "Determine support reactions for a simply supported beam carrying a UDL using step-by-step SI equilibrium.",
    url: "solvers/ssb-02.html",
    openInNewTab: false
  },
  {
    id: "ssb-03",
    course: "statics",
    title: "Simply Supported Beam: Combined UDL and Point Load",
    summary: "Solve for support reactions under combined uniform and point loads with step-by-step SI equilibrium.",
    url: "solvers/ssb-03.html",
    openInNewTab: false
  },
  {
    id: "frame-01",
    course: "statics",
    title: "Frame Analysis: Problem 1",
    summary: "Solve for external reactions and member forces in a rigid frame using equilibrium equations.",
    url: "solvers/frame-01.html",
    openInNewTab: false
  },
  {
    id: "frame-02",
    course: "statics",
    title: "Frame Analysis: Problem 2",
    summary: "Compute support reactions and internal pin forces in a multi-member frame via step-by-step equilibrium.",
    url: "solvers/frame-02.html",
    openInNewTab: false
  },
  {
    id: "frame-03",
    course: "statics",
    title: "Frame Analysis: Problem 3",
    summary: "Analyze a structural frame to determine support reactions and internal member forces step by step.",
    url: "solvers/frame-03.html",
    openInNewTab: false
  },
  {
    id: "internalforce-01",
    course: "statics",
    title: "IF1: Internal Forces — Cantilever Beam with UVL",
    summary: "Find internal normal, shear, and bending moment resultants in a cantilever beam under a uniformly varying load.",
    url: "solvers/internalforce-01.html",
    openInNewTab: false
  },
  {
    id: "internalforce-02",
    course: "statics",
    title: "IF2: Internal Forces — Suspended Crane Boom",
    summary: "Calculate support reactions and internal resultant forces at a specified section of a suspended crane boom.",
    url: "solvers/internalforce-02.html",
    openInNewTab: false
  },
  {
    id: "internalforce-03",
    course: "statics",
    title: "IF3: Internal Forces — Beam Section in a Frame",
    summary: "Determine internal normal, shear, and moment resultants at a beam cross section within a frame.",
    url: "solvers/internalforce-03.html",
    openInNewTab: false
  },
  {
    id: "internalforce-04",
    course: "statics",
    title: "IF4: Internal Forces — Beam with Internal Hinge",
    summary: "Solve for support reactions and internal resultant forces in a compound beam with an internal hinge.",
    url: "solvers/internalforce-04.html",
    openInNewTab: false
  },
  {
    id: "internalforce-05",
    course: "statics",
    title: "IF5: Internal Forces — Frame Problem 1",
    summary: "Calculate reactions and internal resultant forces at a designated cross section in a frame.",
    url: "solvers/internalforce-05.html",
    openInNewTab: false
  },
  {
    id: "internalforce-06",
    course: "statics",
    title: "IF6: Internal Forces — Frame Problem 2",
    summary: "Determine reactions and internal normal, shear, and moment resultants in a structural frame.",
    url: "solvers/internalforce-06.html",
    openInNewTab: false
  },
  {
    id: "internalforce-07",
    course: "statics",
    title: "IF7: Internal Forces — Metal Stud Punch",
    summary: "Evaluate mechanical equilibrium and internal resultant forces acting on a metal stud punch.",
    url: "solvers/internalforce-07.html",
    openInNewTab: false
  },
  {
    id: "psrcd-01",
    course: "concrete",
    title: "CE Past Board: RC Cantilever Beam Design",
    summary: "Step-by-step reinforced concrete design solver for a cantilever beam from a CE board exam problem.",
    url: "solvers/psrcd-01.html",
    openInNewTab: false
  },
  {
    id: "pssteel-01",
    course: "steel",
    title: "CE Past Board: Eccentric Welded Connection",
    summary: "Step-by-step steel design solver for an eccentric welded connection from a CE board exam problem.",
    url: "solvers/pssteel-01.html",
    openInNewTab: false
  },
  {
    id: "pssom-01",
    course: "strength",
    title: "Normal Stress P1: Maximum Average Stress in a Bar",
    summary: "Solve for the maximum average normal stress in an axially loaded bar.",
    url: "solvers/pssom-01.html",
    openInNewTab: false
  },
  {
    id: "pssom-02",
    course: "strength",
    title: "Normal Stress P2: Axially Loaded Rod",
    summary: "Calculate the average normal stress developed in a rod under axial loading.",
    url: "solvers/pssom-02.html",
    openInNewTab: false
  },
  {
    id: "pssom-03",
    course: "strength",
    title: "Normal Stress P3: Load Placement Within Stress Limits",
    summary: "Determine the permissible load location while keeping material normal stress within allowable limits.",
    url: "solvers/pssom-03.html",
    openInNewTab: false
  },
  {
    id: "pssom-04",
    course: "strength",
    title: "Shear Stress P1: Support Pin in a Beam",
    summary: "Determine the average shear stress acting on a pin supporting a loaded beam.",
    url: "solvers/pssom-04.html",
    openInNewTab: false
  },
  {
    id: "pssom-05",
    course: "strength",
    title: "Shear Stress P2: Stress Along Shear Planes",
    summary: "Calculate the average shear stress developed along specified shear planes.",
    url: "solvers/pssom-05.html",
    openInNewTab: false
  },
  {
    id: "pssom-06",
    course: "strength",
    title: "Stress P1: Stresses in a wood block",
    summary: "Calculate the average compressive abd shear stress developed along specified planes.",
    url: "solvers/pssom-06.html",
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
    const byId = kind === "module" ? modulesById : solversById;
    const byCourse = kind === "module" ? modulesByCourse : solversByCourse;
    const searchIndex =
      kind === "module" ? moduleSearchIndex : solverSearchIndex;

    items.forEach((item, index) => {
      if (!item || typeof item.id !== "string" || !item.id.trim()) {
        throw new Error(
          `${kind} at index ${index} must have a non-empty string id.`
        );
      }
      if (allById.has(item.id)) {
        throw new Error(
          `Duplicate data id "${item.id}" across modules and solvers.`
        );
      }
      if (
        typeof item.course !== "string" ||
        item.course === "all" ||
        !Object.prototype.hasOwnProperty.call(COURSES, item.course)
      ) {
        throw new Error(`${kind} "${item.id}" has an invalid course key.`);
      }

      allById.set(item.id, item);
      byId.set(item.id, item);

      if (!byCourse.has(item.course)) byCourse.set(item.course, []);
      byCourse.get(item.course).push(item);

      const courseText = `${item.course} ${COURSES[item.course]}`;
      const formulaFields = Array.isArray(item.formulas)
        ? item.formulas.filter(Boolean).flatMap((formula) => [
            formula.name,
            formula.equation,
            formula.note
          ])
        : [];
      const searchableFields =
        kind === "module"
          ? [item.title, item.moduleNumber, item.description, courseText, ...formulaFields]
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

function refreshHubDataIndexes() {
  const groups =
    typeof MODULE_GROUPS === "object" && MODULE_GROUPS !== null
      ? Object.values(MODULE_GROUPS).filter(Array.isArray)
      : [];

  MODULES_DATA = groups.flat();
  DATA_INDEXES = buildDataIndexes(MODULES_DATA, SOLVERS_DATA);
  DATA_BY_ID = DATA_INDEXES.allById;
  MODULES_BY_ID = DATA_INDEXES.modulesById;
  SOLVERS_BY_ID = DATA_INDEXES.solversById;
  MODULES_BY_COURSE = DATA_INDEXES.modulesByCourse;
  SOLVERS_BY_COURSE = DATA_INDEXES.solversByCourse;
  MODULE_SEARCH_INDEX = DATA_INDEXES.moduleSearchIndex;
  SOLVER_SEARCH_INDEX = DATA_INDEXES.solverSearchIndex;

  window.MODULES_DATA = MODULES_DATA;
  window.DATA_INDEXES = DATA_INDEXES;
  window.DATA_BY_ID = DATA_BY_ID;
  window.MODULES_BY_ID = MODULES_BY_ID;
  window.SOLVERS_BY_ID = SOLVERS_BY_ID;
  window.MODULES_BY_COURSE = MODULES_BY_COURSE;
  window.SOLVERS_BY_COURSE = SOLVERS_BY_COURSE;
  window.MODULE_SEARCH_INDEX = MODULE_SEARCH_INDEX;
  window.SOLVER_SEARCH_INDEX = SOLVER_SEARCH_INDEX;

  return DATA_INDEXES;
}

document.addEventListener("DOMContentLoaded", () => {
  refreshHubDataIndexes();
});
