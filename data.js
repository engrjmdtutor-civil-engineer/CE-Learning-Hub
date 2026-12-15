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
        equation: "f_b = M * c / I_x",
        note: "f_b in MPa (N/mm^2), M in N·mm (convert kN·m by multiplying by 10^6), c in mm from neutral axis to extreme fiber, and I_x in mm^4; consistent with NSCP and AISC flexural stress conventions."
      },
      {
        name: "General Bending Stress at Any Fiber",
        equation: "f_b(y) = M * y / I_x",
        note: "f_b(y) in MPa, M in N·mm, y in mm measured from the centroidal neutral axis to any point across the depth, and I_x in mm^4."
      },
      {
        name: "Transfer Formula (Parallel Axis Theorem)",
        equation: "I_x = sum(I_gx + A * d^2)",
        note: "I_x and I_gx in mm^4, A in mm^2, and d in mm perpendicular distance between the individual sub-area centroid and the overall section neutral axis."
      },
      {
        name: "Centroidal Moment of Inertia of a Rectangle",
        equation: "I_gx = b * h^3 / 12",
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
    title: "Tension Members: Gross & Net Area",
    youtubeId: "jNQXAC9IVRw", // Replace with your ENGR. JMD YouTube Video ID
    description:
      "Limit states of tensile yielding in the gross section and tensile rupture in the net section, including standard bolt hole clearances and shear lag factor (U).",
    formulas: [
      {
        name: "Net Area (Non-Staggered Holes)",
        equation: "A_n = A_g - Σ (d_h · t)",
        note: "d_h = bolt diameter + 2 mm standard hole clearance (NSCP/AISC metric)"
      },
      {
        name: "Effective Net Area",
        equation: "A_e = U · A_n",
        note: "U = shear lag reduction factor (U = 1.0 when all elements are connected)"
      },
      {
        name: "LRFD Tensile Yielding & Rupture",
        equation: "φP_n = 0.90 F_y A_g   |   φP_n = 0.75 F_u A_e",
        note: "Control capacity is the smaller of gross yielding and net section fracture"
      }
    ]
  }
];
