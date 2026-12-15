const COURSES = {
  strength: "Strength of Materials",
  steel: "Steel Design"
};

const MODULES_DATA = [
  // ==========================================
  // COURSE 1: STRENGTH OF MATERIALS
  // ==========================================
  {
    id: "som-03",
    course: "strength",
    moduleNumber: "Module 03",
    title: "Bending Stress, Moment of Inertia & Transfer Formula",
    youtubeId: "vuDJr9ZRRTM",
    description: "Walks through a sample problem comparing two built-up cross sections subjected to a given bending moment to determine which section produces the lower maximum bending stress. Covers symmetry and centroidal distance to the extreme fiber, composite moment of inertia via the transfer formula (parallel axis theorem), and flexural stress evaluation for beam sizing and allowable stress checks.",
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
  {
    id: "som-02",
    course: "strength",
    moduleNumber: "Module 02",
    title: "Axial Deformation & Hooke's Law",
    youtubeId: "M7lc1UVf-VE", // Replace with your ENGR. JMD YouTube Video ID
    description:
      "Elastic stress-strain relationships, Hooke's Law, total elongation of prismatic and stepped bars, and thermal strain effects.",
    formulas: [
      {
        name: "Axial Elastic Elongation",
        equation: "δ = Σ (P · L) / (A · E)",
        note: "L = segment length (mm), E = Modulus of Elasticity (MPa; Steel ≈ 200,000 MPa)"
      },
      {
        name: "Normal Strain",
        equation: "ε = δ / L",
        note: "Dimensionless ratio of deformation to original gauge length"
      },
      {
        name: "Thermal Deformation",
        equation: "δ_T = α · ΔT · L",
        note: "α = coefficient of thermal expansion (/°C), ΔT = temperature change (°C)"
      }
    ]
  },
  {
    id: "som-03",
    course: "strength",
    moduleNumber: "Module 03",
    title: "Beam Bending & Flexural Stress",
    youtubeId: "ysz5S6PUM-U", // Replace with your ENGR. JMD YouTube Video ID
    description:
      "Pure bending assumptions, locating the neutral axis, moment of inertia, and computing maximum tension and compression flexural stresses.",
    formulas: [
      {
        name: "Flexural Stress Formula",
        equation: "σ_b = (M · y) / I",
        note: "M = internal bending moment (N·mm), y = distance from neutral axis (mm), I = moment of inertia (mm⁴)"
      },
      {
        name: "Maximum Extreme Fiber Stress",
        equation: "σ_max = (M · c) / I = M / S",
        note: "c = distance to farthest fiber (mm), S = I / c = elastic section modulus (mm³)"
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
  },
  {
    id: "stl-02",
    course: "steel",
    moduleNumber: "Module 02",
    title: "Staggered Bolt Holes & Block Shear Rupture",
    youtubeId: "aqz-KE-bpKQ", // Replace with your ENGR. JMD YouTube Video ID
    description:
      "Evaluating critical zigzag failure paths using the s²/4g rule and checking combined shear-tension block shear tear-out capacity.",
    formulas: [
      {
        name: "Staggered Net Width Rule",
        equation: "w_n = w_g - Σ d_h + Σ (s² / 4g)",
        note: "s = longitudinal pitch spacing (mm), g = transverse gauge spacing (mm)"
      },
      {
        name: "Block Shear Nominal Strength",
        equation: "R_n = 0.60 F_u A_nv + U_bs F_u A_nt ≤ 0.60 F_y A_gv + U_bs F_u A_nt",
        note: "φ = 0.75 (LRFD); U_bs = 1.0 for uniform tension stress distribution"
      }
    ]
  },
  {
    id: "stl-03",
    course: "steel",
    moduleNumber: "Module 03",
    title: "Compression Members & Euler Column Buckling",
    youtubeId: "ScMzIvxBSi4", // Replace with your ENGR. JMD YouTube Video ID
    description:
      "Effective length factors (K), governing slenderness ratio (KL/r), elastic vs. inelastic flexural buckling stress (F_cr), and compressive design strength.",
    formulas: [
      {
        name: "Slenderness Ratio",
        equation: "λ = (K · L) / r",
        note: "K = effective length factor, L = unbraced length (mm), r = governing radius of gyration (mm)"
      },
      {
        name: "Elastic Critical Buckling Stress",
        equation: "F_e = (π² · E) / (KL / r)²",
        note: "Euler buckling threshold separating inelastic and elastic column behavior"
      },
      {
        name: "Nominal Compressive Strength",
        equation: "P_n = F_cr · A_g   (φ_c = 0.90 LRFD)",
        note: "Use inelastic F_cr when KL/r ≤ 4.71√(E/F_y); use 0.877 F_e when KL/r > 4.71√(E/F_y)"
      }
    ]
  }
];
