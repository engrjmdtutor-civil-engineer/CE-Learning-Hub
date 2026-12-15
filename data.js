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
    moduleNumber: "Module 01",
    title: "Bending Stress, Moment of Inertia & Transfer Formula",
    youtubeId: "vuDJr9ZRRTM",
    description:
      "Walks through a sample problem comparing two built-up cross sections subjected to a given bending moment to determine which section produces the lower maximum bending stress. Covers symmetry and centroidal distance to the extreme fiber, composite moment of inertia via the transfer formula (parallel axis theorem), and flexural stress evaluation for beam sizing and allowable stress checks.",
    formulas: [
      {
        name: "Maximum Bending Stress (Flexure Formula)",
        equation: "$f_b = \\dfrac{M c}{I_x}$",
        note: "f_b in MPa (N/mm^2), M in N·mm (convert kN·m by multiplying by 10^6), c in mm from neutral axis to extreme fiber, and I_x in mm^4; consistent with NSCP and AISC flexural stress conventions."
      },
      {
        name: "General Bending Stress at Any Fiber",
        equation: "$f_b(y) = \\dfrac{M y}{I_x}$",
        note: "f_b(y) in MPa, M in N·mm, y in mm measured from the centroidal neutral axis to any point across the depth, and I_x in mm^4."
      },
      {
        name: "Transfer Formula (Parallel Axis Theorem)",
        equation: "$I_x = \\sum (I_{gx} + A d^2)$",
        note: "I_x and I_gx in mm^4, A in mm^2, and d in mm perpendicular distance between the individual sub-area centroid and the overall section neutral axis."
      },
      {
        name: "Centroidal Moment of Inertia of a Rectangle",
        equation: "$I_{gx} = \\dfrac{b h^3}{12}$",
        note: "I_gx in mm^4, b in mm (width parallel to bending axis x), and h in mm (depth perpendicular to bending axis x)."
      }
    ]
  },

  // ==========================================
  // COURSE 2: STEEL DESIGN (NSCP / AISC)
  // ==========================================
  {
    id: "stl-01",
    course: "steel",
    moduleNumber: "Module 01",
    title: "Steel Design Lecture (Video ID: Pj5AyFlWIDM)",
    youtubeId: "Pj5AyFlWIDM",
    description:
      "Steel Design lecture covering structural steel member analysis and design principles using SI metric units and NSCP/AISC provisions. Video metadata and transcript could not be retrieved from the link, so review and refine the module title, summary, and equations once confirmed.",
    formulas: [
      {
        name: "Gross Section Yielding Strength (LRFD)",
        equation: "$\\phi P_n = \\phi_t F_y A_g$",
        note: "phi * P_n and F_y * A_g in N or kN (1 kN = 1,000 N), F_y in MPa, A_g in mm^2, and phi_t = 0.90 per NSCP/AISC."
      },
      {
        name: "Net Section Rupture Strength (LRFD)",
        equation: "$\\phi P_n = \\phi_t F_u A_e$",
        note: "phi * P_n in N or kN, F_u in MPa, effective net area A_e in mm^2, and phi_t = 0.75 per NSCP/AISC."
      }
    ]
  }
];
