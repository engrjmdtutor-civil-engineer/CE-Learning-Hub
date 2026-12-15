const COURSES = {
  strength: "Strength of Materials",
  steel: "Steel Design"
};

const MODULES_DATA = [
  // ==========================================
  // COURSE 1: STRENGTH OF MATERIALS
  // ==========================================
  {
    id: "som-01",
    course: "strength",
    moduleNumber: "Chapter 1",
    title: "Bending Stress, Moment of Inertia & Transfer Formula",
    youtubeId: "vuDJr9ZRRTM",
    description:
      "Walks through a sample problem comparing two built-up cross sections subjected to a given bending moment to determine which section produces the lower maximum bending stress. Covers symmetry and centroidal distance to the extreme fiber, composite moment of inertia via the transfer formula (parallel axis theorem), and flexural stress evaluation for beam sizing and allowable stress checks.",
    formulas: [
      {
        name: "Maximum Bending Stress (Flexure Formula)",
        equation: "$f_b = \\dfrac{M c}{I_x}$",
        note: "$f_b$ in $\\text{MPa}$ ($\\text{N}/\\text{mm}^2$), $M$ in $\\text{N}\\cdot\\text{mm}$ (convert $\\text{kN}\\cdot\\text{m}$ by multiplying by $10^6$), $c$ in $\\text{mm}$ from neutral axis to extreme fiber, and $I_x$ in $\\text{mm}^4$; consistent with NSCP and AISC flexural stress conventions."
      },
      {
        name: "General Bending Stress at Any Fiber",
        equation: "$f_b(y) = \\dfrac{M y}{I_x}$",
        note: "$f_b(y)$ in $\\text{MPa}$, $M$ in $\\text{N}\\cdot\\text{mm}$, $y$ in $\\text{mm}$ measured from the centroidal neutral axis to any point across the depth, and $I_x$ in $\\text{mm}^4$."
      },
      {
        name: "Transfer Formula (Parallel Axis Theorem)",
        equation: "$I_x = \\sum (I_{gx} + A d^2)$",
        note: "$I_x$ and $I_{gx}$ in $\\text{mm}^4$, $A$ in $\\text{mm}^2$, and $d$ in $\\text{mm}$ perpendicular distance between the individual sub-area centroid and the overall section neutral axis."
      },
      {
        name: "Centroidal Moment of Inertia of a Rectangle",
        equation: "$I_{gx} = \\dfrac{b h^3}{12}$",
        note: "$I_{gx}$ in $\\text{mm}^4$, $b$ in $\\text{mm}$ width parallel to bending axis $x$, and $h$ in $\\text{mm}$ depth perpendicular to bending axis $x$."
      }
    ]
  },

  // ==========================================
  // COURSE 2: STEEL DESIGN (NSCP / AISC)
  // ==========================================
  {
    id: "stl-01",
    course: "steel",
    moduleNumber: "Analysis of Tension Members",
    title: "Steel Design Lecture",
    youtubeId: "ZlFOQvpyIDw",
    description:
      "Steel Design lecture covering structural steel member analysis and design principles using SI metric units and NSCP/AISC provisions. Video metadata and transcript could not be retrieved from the link, so review and refine the module title, summary, and equations once confirmed.",
    formulas: [
      {
        name: "Gross Section Yielding Strength (LRFD)",
        equation: "$\\phi P_n = \\phi_t F_y A_g$",
        note: "$\\phi P_n$ and $\\phi_t F_y A_g$ in $\\text{N}$ or $\\text{kN}$ ($1\\text{ kN} = 1,000\\text{ N}$), $F_y$ in $\\text{MPa}$, $A_g$ in $\\text{mm}^2$, and $\\phi_t = 0.90$ per NSCP/AISC."
      },
      {
        name: "Net Section Rupture Strength (LRFD)",
        equation: "$\\phi P_n = \\phi_t F_u A_e$",
        note: "$\\phi P_n$ in $\\text{N}$ or $\\text{kN}$, $F_u$ in $\\text{MPa}$, effective net area $A_e$ in $\\text{mm}^2$, and $\\phi_t = 0.75$ per NSCP/AISC."
      }
    ]
  }  ,{
    id: "stl-02",
    course: "steel",
    moduleNumber: "Analysis of Tension Members",
    title: "Staggered Fasteners — Critical Net Area",
    youtubeId: "UKvchkGGBks",
    description: "This lecture covers staggered bolt connections in steel tension members, focusing on the critical net area along the weakest fracture path. It demonstrates the application of the pitch-gage adjustment term $s^2/4g$ to account for diagonal failure lines, evaluates competing paths to identify the governing net section, and verifies connection safety against tensile rupture in accordance with NSCP/AISC provisions.",
    formulas: [
      {
        name: "Net Width — Staggered Fasteners",
        equation: "$w_n = w_g - \\sum d + \\sum \\frac{s^2}{4g}$",
        note: "$w_n$ = net width (mm); $w_g$ = gross width (mm); $d$ = bolt hole diameter (mm); $s$ = longitudinal pitch between consecutive holes (mm); $g$ = transverse gage between fastener lines (mm)."
      },
      {
        name: "Critical Net Area",
        equation: "$A_n = w_n \\cdot t$",
        note: "$A_n$ = net cross-sectional area (mm²); $t$ = plate thickness (mm). Evaluate every plausible failure path and use the smallest $A_n$."
      },
      {
        name: "Pitch-Gage Adjustment Term (s²/4g)",
        equation: "$\\Delta = \\frac{s^2}{4g}$",
        note: "Added to the net width for each diagonal segment in a staggered path; reflects the additional shear resistance along the inclined failure plane."
      },
      {
        name: "Nominal Tensile Rupture Strength",
        equation: "$P_n = F_u A_e$",
        note: "$P_n$ = nominal rupture strength (N); $F_u$ = specified minimum tensile strength (MPa); $A_e$ = effective net area (mm²). In NSCP/AISC, $A_e = U A_n$, where $U$ is the shear lag factor."
      },
      {
        name: "Design Tensile Strength (LRFD)",
        equation: "$\\phi_t P_n = \\phi_t F_u A_e$",
        note: "$\\phi_t = 0.75$ for tensile rupture; use $\\phi_t = 0.90$ for tensile yielding in the gross section. Compare all limit states and adopt the smallest design strength."
      }
    ]
  }  ,{
    id: "stl-05",
    course: "steel",
    moduleNumber: "Analysis of Tension Members",
    title: "Block Shear",
    youtubeId: "Z3-rhHSQ4Tg",
    description: "This lecture examines block shear failure in bolted steel connections, where a block of material tears out along a combined tension plane and shear plane. It covers the identification of governing failure paths, the calculation of gross and net areas for both tension and shear planes, and the application of the AISC/NSCP block shear strength equation to ensure connection safety.",
    formulas: [
      {
        name: "Block Shear Nominal Strength (AISC/NSCP)",
        equation: "$R_n = 0.6F_u A_{nv} + U_{bs} F_u A_{nt} \\leq 0.6F_y A_{gv} + U_{bs} F_u A_{nt}$",
        note: "$R_n$ = nominal block shear strength (N); $F_u$ = tensile strength (MPa); $F_y$ = yield strength (MPa); $A_{nv}$ = net shear area (mm²); $A_{nt}$ = net tension area (mm²); $A_{gv}$ = gross shear area (mm²); $U_{bs}$ = reduction coefficient for block shear (1.0 for uniform stress, 0.5 for non-uniform stress)."
      },
      {
        name: "Design Block Shear Strength (LRFD)",
        equation: "$\\phi R_n = 0.75 \\, R_n$",
        note: "$\\phi = 0.75$ for block shear rupture; compare the design strength with the required strength $R_u$ (N)."
      },
      {
        name: "Gross Shear Area",
        equation: "$A_{gv} = L_v \\, t$",
        note: "$L_v$ = length of the shear plane parallel to the load (mm); $t$ = plate thickness (mm)."
      },
      {
        name: "Net Shear Area",
        equation: "$A_{nv} = A_{gv} - n \\, d_h \\, t$",
        note: "$n$ = number of shear planes with holes; $d_h$ = hole diameter (mm); for staggered holes, use the minimum net section."
      },
      {
        name: "Net Tension Area",
        equation: "$A_{nt} = A_{gt} - n \\, d_h \\, t$",
        note: "$A_{gt} = L_t \\, t$ = gross tension area (mm²); $L_t$ = length of the tension plane perpendicular to the load (mm)."
      }
    ]
  }
];
