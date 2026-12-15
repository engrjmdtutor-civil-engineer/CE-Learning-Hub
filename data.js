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
    title: "Simple Normal Stress & Direct Shear Stress",
    youtubeId: "dQw4w9WgXcQ", // Replace with your ENGR. JMD YouTube Video ID
    description:
      "Introduction to internal resisting forces, average normal stress under axial loads, single and double shear in pins/bolts, and bearing stress on contact surfaces.",
    formulas: [
      {
        name: "Average Normal Stress",
        equation: "σ = P / A",
        note: "P = internal axial force (N), A = cross-sectional area (mm²), σ in MPa"
      },
      {
        name: "Average Direct Shear Stress",
        equation: "τ = V / A_v",
        note: "V = shear force (N); multiply A_v by 2 for double shear connections"
      },
      {
        name: "Bearing Stress",
        equation: "σ_b = P / (t · d)",
        note: "t = plate thickness (mm), d = bolt or pin diameter (mm)"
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
