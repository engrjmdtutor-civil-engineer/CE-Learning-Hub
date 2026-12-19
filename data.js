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
    title: "Simply Supported Beam Support Reactions",
    summary: "Interactive SI solver for reactions, force components, and step-by-step equilibrium.",
    url: "solvers/ssb-01.html",
    openInNewTab: false
  },
  {
    id: "ssb-02",
    course: "statics",
    title: "Simply Supported Beam with Uniformly Distributed Load",
    summary: "Interactive SI solver for reactions, force components, and step-by-step equilibrium.",
    url: "solvers/ssb-02.html",
    openInNewTab: false
  },
  {
    id: "ssb-03",
    course: "statics",
    title: "Simply Supported Beam with UDL and Point Load",
    summary: "Interactive SI solver for reactions, force components, and step-by-step equilibrium.",
    url: "solvers/ssb-03.html",
    openInNewTab: false
  },
  {
    id: "frame-01",
    course: "statics",
    title: "Analysis of Frame Sample Problem 1",
    summary: "Interactive solver for reactions, and internal forces using equilibrium equations",
    url: "solvers/frame-01.html",
    openInNewTab: false
  },
  {
    id: "frame-02",
    course: "statics",
    title: "Analysis of Frame Sample Problem 2",
    summary: "Interactive solver for reactions, and internal forces using equilibrium equations",
    url: "solvers/frame-02.html",
    openInNewTab: false
  },
  {
    id: "frame-03",
    course: "statics",
    title: "Analysis of Frame Sample Problem 3",
    summary: "Interactive solver for reactions, and internal forces using equilibrium equations",
    url: "solvers/frame-03.html",
    openInNewTab: false
  },
  {
    id: "internalforce-01",
    course: "statics",
    title: "IF1: Internal Resultant Forces in a Cantilever Beam with UVL",
    summary: "Interactive solver for reactions, and internal forces using equilibrium equations",
    url: "solvers/internalforce-01.html",
    openInNewTab: false
  },
  {
    id: "internalforce-02",
    course: "statics",
    title: "IF2: Internal Resultant Forces in a Boom of a Suspended Crane",
    summary: "Interactive solver for reactions, and internal forces using equilibrium equations",
    url: "solvers/internalforce-02.html",
    openInNewTab: false
  },
  {
    id: "internalforce-03",
    course: "statics",
    title: "IF3: Internal Resultant Forces in the Cross Section of Beam in a Frame",
    summary: "Interactive solver for reactions, and internal forces using equilibrium equations",
    url: "solvers/internalforce-03.html",
    openInNewTab: false
  },
  {
    id: "internalforce-04",
    course: "statics",
    title: "IF4: Internal Resultant Forces in a Beam with Internal Hinge",
    summary: "Interactive solver for reactions, and internal forces using equilibrium equations",
    url: "solvers/internalforce-04.html",
    openInNewTab: false
  },
  {
    id: "internalforce-05",
    course: "statics",
    title: "IF5: Internal Resultant Forces in a Frame Problem 1",
    summary: "Interactive solver for reactions, and internal forces using equilibrium equations",
    url: "solvers/internalforce-05.html",
    openInNewTab: false
  },
  {
    id: "internalforce-06",
    course: "statics",
    title: "IF6: Internal Resultant Forces in a Frame Problem 2",
    summary: "Interactive solver for reactions, and internal forces using equilibrium equations",
    url: "solvers/internalforce-06.html",
    openInNewTab: false
  },
  {
    id: "internalforce-07",
    course: "statics",
    title: "IF7: Internal Resultant Forces in a Metal Stud Punch",
    summary: "Interactive solver for reactions, and internal forces using equilibrium equations",
    url: "solvers/internalforce-07.html",
    openInNewTab: false
  },
  {
    id: "psrcd-01",
    course: "concrete",
    title: "CE Past Board: Cantiliver Beam Design",
    summary: "Interactive solver for Reinforced Concrete Design",
    url: "solvers/psrcd-01.html",
    openInNewTab: false
  },
  {
    id: "pssteel-01",
    course: "steel",
    title: "CE Past Board: Eccentric Welded Connection",
    summary: "Interactive solver for Principles of Steel Design",
    url: "solvers/pssteel-01.html",
    openInNewTab: false
  },
  {
    id: "pssom-01",
    course: "strength",
    title: "P1: Normal Stress",
    summary: "Solve for Maximum Average Normal Stress in a bar under axial loading.",
    url: "solvers/pssom-01.html",
    openInNewTab: false
  },
  {
    id: "pssom-02",
    course: "strength",
    title: "P2: Normal Stress",
    summary: "Solve for normal stress in a rod under axial loading.",
    url: "solvers/pssom-02.html",
    openInNewTab: false
  },
  {
    id: "pssom-03",
    course: "strength",
    title: "P3: Normal Stress",
    summary: "Solve for the location of a load while managing stress in the material",
    url: "solvers/pssom-03.html",
    openInNewTab: false
  },
  {
    id: "pssom-04",
    course: "strength",
    title: "P1: Shear Stress",
    summary: "Determining shear stress in a pin that supports the beam",
    url: "solvers/pssom-04.html",
    openInNewTab: false
  },
  {
    id: "pssom-05",
    course: "strength",
    title: "P2: Shear Stress",
    summary: "Determining shear stress developed along the shear planes",
    url: "solvers/pssom-05.html",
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
