MODULE_GROUPS.strength = [
  // ==========================================
  // COURSE 1: STRENGTH OF MATERIALS
  // ==========================================
  {
    id: "som-01",
    course: "strength",
    moduleNumber: "Chapter 1",
    title: "Review of Force Mechanics — Part 1",
    youtubeId: "_AGMTnr8BwI",
    description:
      "Reviews core force mechanics for strength of materials: vector resolution, coplanar concurrent resultants, moments about a point, free-body diagrams, and rigid-body static equilibrium.",
    formulas: [
      {
        name: "Resultant of Concurrent Coplanar Forces",
        equation: "$R = \\sqrt{\\left(\\sum F_x\\right)^2 + \\left(\\sum F_y\\right)^2}$",
        note: "$R$ in $\\text{N}$; $\\sum F_x, \\sum F_y$ = algebraic sums of force components in $\\text{N}$."
      },
      {
        name: "Direction of Resultant",
        equation: "$\\theta = \\tan^{-1}\\left(\\dfrac{|\\sum F_y|}{|\\sum F_x|}\\right)$",
        note: "$\\theta$ in degrees; quadrant determined from the signs of $\\sum F_x$ and $\\sum F_y$."
      },
      {
        name: "Force Components",
        equation: "$F_x = F \\cos\\theta, \\qquad F_y = F \\sin\\theta$",
        note: "$F$ in $\\text{N}$; $\\theta$ = angle from the horizontal in degrees."
      },
      {
        name: "Moment of a Force about a Point",
        equation: "$M_O = F d$",
        note: "$M_O$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{N}\\cdot\\text{m}$; $F$ in $\\text{N}$; $d$ = perpendicular distance from $O$ to line of action in $\\text{mm}$ or $\\text{m}$."
      },
      {
        name: "Equations of Static Equilibrium",
        equation: "$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Applies to a rigid body in coplanar static equilibrium; moments may be summed about any point."
      },
      {
        name: "Resultant of Parallel Forces",
        equation: "$R = \\sum F, \\qquad x_R = \\dfrac{\\sum M_O}{R}$",
        note: "$R$ in $\\text{N}$; $x_R$ = resultant location from reference point $O$ in $\\text{mm}$ or $\\text{m}$; $\\sum M_O$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{N}\\cdot\\text{m}$."
      }
    ]
  },
  {
    id: "som-02",
    course: "strength",
    moduleNumber: "Chapter 1",
    title: "Review of Force Mechanics — Part 2",
    youtubeId: "VE-997ycH04",
    description:
      "Continues force mechanics with worked problems on concurrent force resultants, moments about a point, support reactions, and static equilibrium in determinate systems.",
    formulas: [
      {
        name: "Moment Equilibrium about a Point",
        equation: "$\\sum M_A = 0$",
        note: "$M_A$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{N}\\cdot\\text{m}$; sum moments at $A$ to eliminate one unknown reaction."
      },
      {
        name: "Simply Supported Beam Reactions — Point Load",
        equation: "$R_A = \\dfrac{P b}{L}, \\qquad R_B = \\dfrac{P a}{L}$",
        note: "$R_A, R_B, P$ in $\\text{N}$; $a, b$ = distances from supports to load in $\\text{mm}$ or $\\text{m}$; $L = a + b$ in $\\text{mm}$ or $\\text{m}$."
      }
    ]
  },
  {
    id: "som-03",
    course: "strength",
    moduleNumber: "Chapter 1",
    title: "Review of Force Mechanics — Part 3",
    youtubeId: "Blb5ZMMkCi4",
    description:
      "Solves an additional force-mechanics problem using equilibrium equations, moment summation, and force resolution to find reactions and internal forces.",
    formulas: []
  },
  {
    id: "som-04",
    course: "strength",
    moduleNumber: "Chapter 2",
    title: "Normal Stress",
    youtubeId: "2349IyLFgHc",
    description:
      "Solves normal-stress problems for axially loaded members, evaluates stresses on inclined planes, and checks allowable stress and factor of safety.",
    formulas: [
      {
        name: "Average Normal Stress",
        equation: "$\\sigma = \\dfrac{P}{A}$",
        note: "$\\sigma$ in $\\text{MPa}$; $P$ = axial force in $\\text{N}$ ($+$ tension, $-$ compression); $A$ = cross-sectional area in $\\text{mm}^2$."
      },
      {
        name: "Normal Stress on an Inclined Plane",
        equation: "$\\sigma_\\theta = \\sigma \\cos^2\\theta$",
        note: "$\\sigma_\\theta, \\sigma$ in $\\text{MPa}$; $\\theta$ in degrees from the plane normal to the cross section."
      },
      {
        name: "Shear Stress on an Inclined Plane",
        equation: "$\\tau_\\theta = \\sigma \\sin\\theta \\cos\\theta$",
        note: "$\\tau_\\theta, \\sigma$ in $\\text{MPa}$; $\\theta$ in degrees."
      },
      {
        name: "Maximum In-Plane Shear Stress",
        equation: "$\\tau_{max} = \\dfrac{\\sigma}{2}$",
        note: "Occurs at $\\theta = 45^\\circ$; $\\tau_{max}, \\sigma$ in $\\text{MPa}$."
      },
      {
        name: "Factor of Safety",
        equation: "$FS = \\dfrac{\\sigma_{fail}}{\\sigma_{allow}}$",
        note: "Dimensionless; $\\sigma_{fail}$ (yield or ultimate) and $\\sigma_{allow}$ in $\\text{MPa}$."
      },
      {
        name: "Axial Deformation",
        equation: "$\\delta = \\dfrac{P L}{A E}$",
        note: "$\\delta, L$ in $\\text{mm}$; $P$ in $\\text{N}$; $A$ in $\\text{mm}^2$; $E$ in $\\text{MPa}$."
      },
      {
        name: "Normal Strain",
        equation: "$\\epsilon = \\dfrac{\\delta}{L}$",
        note: "Dimensionless; $\\delta, L$ in $\\text{mm}$."
      },
      {
        name: "Hooke's Law — Uniaxial",
        equation: "$\\sigma = E \\epsilon$",
        note: "$\\sigma, E$ in $\\text{MPa}$; $\\epsilon$ dimensionless."
      }
    ]
  },
  {
    id: "som-05",
    course: "strength",
    moduleNumber: "Chapter 2",
    title: "Shear Stress",
    youtubeId: "DR7qytTKk08",
    description:
      "Introduces average shear stress, single and double shear in bolted or pinned joints, punching shear, and shear stress on inclined planes.",
    formulas: [
      {
        name: "Average Shear Stress",
        equation: "$\\tau = \\dfrac{V}{A}$",
        note: "$\\tau$ in $\\text{MPa}$; $V$ = internal shear force in $\\text{N}$; $A$ = shear area in $\\text{mm}^2$."
      },
      {
        name: "Shear Stress in a Single-Shear Bolt",
        equation: "$\\tau = \\dfrac{P}{A_b}, \\qquad A_b = \\dfrac{\\pi d^2}{4}$",
        note: "$\\tau$ in $\\text{MPa}$; $P$ in $\\text{N}$; $d$ = bolt diameter in $\\text{mm}$; $A_b$ in $\\text{mm}^2$."
      },
      {
        name: "Shear Stress in a Double-Shear Bolt",
        equation: "$\\tau = \\dfrac{P}{2 A_b}$",
        note: "$\\tau$ in $\\text{MPa}$; $P$ in $\\text{N}$; $A_b$ in $\\text{mm}^2$ across two shear planes."
      },
      {
        name: "Punching Shear Stress",
        equation: "$\\tau = \\dfrac{P}{\\pi d t}$",
        note: "$\\tau$ in $\\text{MPa}$; $P$ in $\\text{N}$; $d$ = punch diameter in $\\text{mm}$; $t$ = plate thickness in $\\text{mm}$."
      },
      {
        name: "Shear Strain",
        equation: "$\\gamma = \\dfrac{\\delta_s}{L}$",
        note: "Dimensionless; $\\delta_s$ = shear displacement in $\\text{mm}$; $L$ in $\\text{mm}$."
      },
      {
        name: "Shear Modulus",
        equation: "$\\tau = G \\gamma$",
        note: "$\\tau, G$ in $\\text{MPa}$; $\\gamma$ dimensionless."
      }
    ]
  },
  {
    id: "som-06",
    course: "strength",
    moduleNumber: "Chapter 2",
    title: "Stress — Sample Problems",
    youtubeId: "17ietwS6kjo",
    description:
      "Solves worked problems on normal, shear, and bearing stress in axially loaded members and bolted/pinned connections, checking critical stress and factor of safety.",
    formulas: [
      {
        name: "Bearing Stress",
        equation: "$\\sigma_b = \\dfrac{P}{d t}$",
        note: "$\\sigma_b$ in $\\text{MPa}$; $P$ in $\\text{N}$; $d$ = bolt or pin diameter in $\\text{mm}$; $t$ = plate thickness in $\\text{mm}$."
      }
    ]
  },
  {
    id: "som-07",
    course: "strength",
    moduleNumber: "Chapter 3",
    title: "Axial Deformation Part 1",
    youtubeId: "KHRjxtb7tNs",
    description:
      "Solves axial deformation problems for prismatic and multi-segment bars, relates strain and stress to elongation, and checks displacement compatibility.",
    formulas: [
      {
        name: "Total Axial Deformation — Multi-Segment Bar",
        equation: "$\\delta_{total} = \\sum \\dfrac{P_i L_i}{A_i E_i}$",
        note: "$\\delta_{total}$ in $\\text{mm}$; sum constant segments ($P_i, L_i, A_i, E_i$) with $+$ tension and $-$ compression."
      },
      {
        name: "Axial Stiffness",
        equation: "$k = \\dfrac{A E}{L}$",
        note: "$k$ in $\\text{N}/\\text{mm}$; $A$ in $\\text{mm}^2$; $E$ in $\\text{MPa}$; $L$ in $\\text{mm}$ ($P = k \\delta$)."
      },
      {
        name: "Poisson's Ratio",
        equation: "$\\nu = -\\dfrac{\\varepsilon_{lat}}{\\varepsilon_{long}}$",
        note: "$\\nu$ dimensionless; $\\varepsilon_{lat}, \\varepsilon_{long}$ = lateral and longitudinal strains."
      }
    ]
  },
  {
    id: "som-08",
    course: "strength",
    moduleNumber: "Chapter 3",
    title: "Axial Deformation Part 2",
    youtubeId: "NW69CD4AH6k",
    description:
      "Analyzes a stepped compound bar under concentrated axial loads to determine segment forces, individual and total elongations, and point displacement.",
    formulas: [
      {
        name: "Internal Axial Force by Sectioning",
        equation: "$P_{internal} = \\sum F_{axial}$",
        note: "$P_{internal}$ in $\\text{N}$; sum axial forces on one side of the cut free-body diagram."
      },
      {
        name: "Compatibility of Displacements",
        equation: "$\\sum \\delta_i = \\delta_{specified} \\quad \\text{or} \\quad \\sum \\delta_i = 0$",
        note: "$\\delta_i$ in $\\text{mm}$; include geometric ratios when a rigid bar rotates."
      },
      {
        name: "Normal Stress Check",
        equation: "$\\sigma = \\dfrac{P}{A} \\leq \\sigma_{allow}$",
        note: "$\\sigma, \\sigma_{allow}$ in $\\text{MPa}$; $P$ in $\\text{N}$; $A$ in $\\text{mm}^2$."
      }
    ]
  },
  {
    id: "som-09",
    course: "strength",
    moduleNumber: "Chapter 3",
    title: "Statically Indeterminate Axially Loaded Members and Thermal Stresses",
    youtubeId: "FHdnyfuhOFg",
    description:
      "Analyzes statically indeterminate axial members and thermal stresses via equilibrium, compatibility, and superposition in fully or partially restrained bars.",
    formulas: [
      {
        name: "Compatibility Equation — General",
        equation: "$\\delta_{total} = \\sum \\dfrac{P_i L_i}{A_i E_i} + \\sum \\alpha_i L_i \\Delta T_i = \\delta_{support}$",
        note: "$\\delta_{total}$ in $\\text{mm}$ ($\\delta_{support} = 0$ if fully fixed); $\\alpha$ in $1/\\text{°C}$; $\\Delta T$ in $\\text{°C}$."
      },
      {
        name: "Thermal Deformation",
        equation: "$\\delta_T = \\alpha L \\Delta T$",
        note: "$\\delta_T, L$ in $\\text{mm}$; $\\alpha$ = thermal expansion coefficient in $1/\\text{°C}$; $\\Delta T$ in $\\text{°C}$."
      },
      {
        name: "Thermal Stress — Fully Restrained Bar",
        equation: "$\\sigma_T = -E \\alpha \\Delta T$",
        note: "$\\sigma_T, E$ in $\\text{MPa}$; $\\alpha$ in $1/\\text{°C}$; negative denotes compression when $\\Delta T > 0$."
      },
      {
        name: "Thermal Stress — Partially Restrained Bar",
        equation: "$\\sigma = E\\left(\\alpha \\Delta T - \\dfrac{\\delta}{L}\\right)$",
        note: "$\\sigma, E$ in $\\text{MPa}$; $\\delta$ = actual elongation in $\\text{mm}$; $L$ in $\\text{mm}$."
      },
      {
        name: "Reaction for a Bar with a Gap",
        equation: "$R = A E\\left(\\alpha \\Delta T - \\dfrac{\\delta_{gap}}{L}\\right) \\quad \\text{for} \\quad \\alpha L \\Delta T > \\delta_{gap}$",
        note: "$R$ in $\\text{N}$; $\\delta_{gap}, L$ in $\\text{mm}$; $A$ in $\\text{mm}^2$; $E$ in $\\text{MPa}$ (contact requires $\\alpha L \\Delta T > \\delta_{gap}$)."
      },
      {
        name: "Superposition of Deformations",
        equation: "$\\delta = \\delta_P + \\delta_T = \\dfrac{P L}{A E} + \\alpha L \\Delta T$",
        note: "$\\delta$ in $\\text{mm}$; keep signs consistent between mechanical and thermal deformations."
      }
    ]
  },
  {
    id: "som-10",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Bending",
    youtubeId: "jDWpJmU1HAg",
    description:
      "Introduces beam bending: internal shear and moment, load-shear-moment differential relations, the flexure formula, section modulus, and curvature.",
    formulas: [
      {
        name: "Internal Shear Force",
        equation: "$V = \\sum F_y$",
        note: "$V$ in $\\text{N}$; sum transverse forces on one side of the cut using sign convention."
      },
      {
        name: "Internal Bending Moment",
        equation: "$M = \\sum M_{section}$",
        note: "$M$ in $\\text{N}\\cdot\\text{mm}$; sum moments about the cut section on one side."
      },
      {
        name: "Differential Relationships",
        equation: "$\\dfrac{dV}{dx} = -w, \\qquad \\dfrac{dM}{dx} = V$",
        note: "$V$ in $\\text{N}$; $M$ in $\\text{N}\\cdot\\text{mm}$; $w$ = distributed load in $\\text{N}/\\text{mm}$; $x$ in $\\text{mm}$."
      },
      {
        name: "Flexure Formula",
        equation: "$\\sigma = -\\dfrac{M y}{I}$",
        note: "$\\sigma$ in $\\text{MPa}$; $M$ in $\\text{N}\\cdot\\text{mm}$; $y$ = distance from neutral axis in $\\text{mm}$; $I$ in $\\text{mm}^4$."
      },
      {
        name: "Maximum Bending Stress",
        equation: "$\\sigma_{max} = \\dfrac{M c}{I} = \\dfrac{M}{S}$",
        note: "$\\sigma_{max}$ in $\\text{MPa}$; $c$ = distance to extreme fiber in $\\text{mm}$; $S$ = section modulus in $\\text{mm}^3$."
      },
      {
        name: "Section Modulus",
        equation: "$S = \\dfrac{I}{c}$",
        note: "$S$ in $\\text{mm}^3$; $I$ in $\\text{mm}^4$; $c$ in $\\text{mm}$."
      },
      {
        name: "Moment-Curvature Relationship",
        equation: "$\\dfrac{1}{\\rho} = \\dfrac{M}{E I}$",
        note: "$\\rho$ = radius of curvature in $\\text{mm}$; $M$ in $\\text{N}\\cdot\\text{mm}$; $E$ in $\\text{MPa}$; $I$ in $\\text{mm}^4$."
      }
    ]
  },
  {
    id: "som-11",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Shear and Moment Diagram — Function Method Problem 1",
    youtubeId: "E3Fzp-yJ02U",
    description:
      "Constructs shear and moment diagrams via the function method by sectioning the beam, deriving $V(x)$ and $M(x)$ from equilibrium, and plotting curves.",
    formulas: [
      {
        name: "Shear Function",
        equation: "$V(x) = \\sum F_y$",
        note: "$V(x)$ in $\\text{N}$; sum vertical forces to one side of the cut at $x$ ($\\text{mm}$)."
      },
      {
        name: "Moment Function",
        equation: "$M(x) = \\sum M_{\\text{section}}$",
        note: "$M(x)$ in $\\text{N}\\cdot\\text{mm}$; sum moments about the cut section at $x$ ($\\text{mm}$)."
      },
      {
        name: "Load-Shear Relationship",
        equation: "$\\dfrac{dV}{dx} = -w(x)$",
        note: "$V$ in $\\text{N}$; $w(x)$ = downward distributed load in $\\text{N}/\\text{mm}$; $x$ in $\\text{mm}$."
      },
      {
        name: "Shear-Moment Relationship",
        equation: "$\\dfrac{dM}{dx} = V(x)$",
        note: "$M$ in $\\text{N}\\cdot\\text{mm}$; $V$ in $\\text{N}$; $x$ in $\\text{mm}$."
      },
      {
        name: "Equilibrium Equations (Beam)",
        equation: "$\\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Applied to the full beam or cut segment; forces in $\\text{N}$, moments in $\\text{N}\\cdot\\text{mm}$."
      }
    ]
  },
  {
    id: "som-12",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Shear and Moment Diagram — Function and Area Methods Problem 2",
    youtubeId: "U6uBznIRr38",
    description:
      "Constructs shear and moment diagrams using both function and area methods on one beam, verifying identical results across equations and diagram areas.",
    formulas: [
      {
        name: "Change in Shear (Area Method)",
        equation: "$V_2 - V_1 = \\text{area under load diagram}$",
        note: "$V_1, V_2$ and load-diagram area between points 1 and 2 in $\\text{N}$."
      },
      {
        name: "Change in Moment (Area Method)",
        equation: "$M_2 - M_1 = \\text{area under shear diagram}$",
        note: "$M_1, M_2$ and shear-diagram area between points 1 and 2 in $\\text{N}\\cdot\\text{mm}$."
      },
      {
        name: "Concentrated Load Effect on Shear",
        equation: "$\\Delta V = -P$",
        note: "$\\Delta V, P$ in $\\text{N}$; downward point load $P$ causes a downward jump in $V$."
      },
      {
        name: "Concentrated Moment Effect on Moment",
        equation: "$\\Delta M = M_0$",
        note: "$\\Delta M, M_0$ in $\\text{N}\\cdot\\text{mm}$; concentrated moment $M_0$ causes an abrupt jump in $M$."
      }
    ]
  },
  {
    id: "som-13",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Shear and Moment Diagram — Area Method Problem 1",
    youtubeId: "oFlHq01Ozcg",
    description:
      "Builds shear and moment diagrams strictly via the area method by finding support reactions, accumulating load and shear areas, and checking point jumps.",
    formulas: [
      {
        name: "Area Under Load Diagram — Uniform Load",
        equation: "$\\Delta V = -w L$",
        note: "$\\Delta V$ in $\\text{N}$; $w$ = uniform load in $\\text{N}/\\text{mm}$; $L$ = loaded length in $\\text{mm}$."
      },
      {
        name: "Area Under Load Diagram — Triangular Load",
        equation: "$\\Delta V = -\\dfrac{1}{2} w_0 L$",
        note: "$\\Delta V$ in $\\text{N}$; $w_0$ = peak load intensity in $\\text{N}/\\text{mm}$; $L$ = base length in $\\text{mm}$."
      }
    ]
  },
  {
    id: "som-14",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Shear and Moment Diagram — Area Method Problem 2",
    youtubeId: "cKAFMrVtCrk",
    description:
      "Solves support reactions and constructs shear and moment diagrams via the area method, applying jumps at concentrated loads/moments and checking end closure.",
    formulas: [
      {
        name: "Support Reactions from Equilibrium",
        equation: "$\\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Applied to the full-beam free-body diagram; forces in $\\text{N}$, moments in $\\text{N}\\cdot\\text{mm}$."
      },
      {
        name: "Diagram Closure Check",
        equation: "$V_{\\text{end}} = 0, \\qquad M_{\\text{end}} = 0$",
        note: "Diagrams must close to zero at the free/simply supported end (values in $\\text{N}$ and $\\text{N}\\cdot\\text{mm}$)."
      }
    ]
  },
  {
    id: "som-15",
    course: "strength",
    moduleNumber: "Chapter 5",
    title: "Flexure Formula Part 1",
    youtubeId: "6MwB7ha18uc",
    description:
      "Derives the flexure formula from curvature, plane-section assumptions, linear strain/stress distribution, and centroidal neutral axis location.",
    formulas: [
      {
        name: "Strain Distribution",
        equation: "$\\varepsilon = -\\dfrac{y}{\\rho}$",
        note: "$\\varepsilon$ dimensionless; $y$ = distance from neutral axis in $\\text{mm}$; $\\rho$ = radius of curvature in $\\text{mm}$."
      },
      {
        name: "Neutral Axis at Centroid",
        equation: "$\\int_A y \\, dA = 0$",
        note: "Locates the neutral axis at the section centroid; $y$ in $\\text{mm}$, $A$ in $\\text{mm}^2$."
      }
    ]
  },
  {
    id: "som-16",
    course: "strength",
    moduleNumber: "Chapter 5",
    title: "Flexure Formula Part 2",
    youtubeId: "umZuUjfp3Js",
    description:
      "Applies the flexure formula to composite and built-up sections to find centroid, moment of inertia, peak tensile/compressive stresses, and allowable limits.",
    formulas: [
      {
        name: "Centroid of Composite Section",
        equation: "$\\bar{y} = \\dfrac{\\sum A_i y_i}{\\sum A_i}$",
        note: "$\\bar{y}, y_i$ in $\\text{mm}$ from reference axis; $A_i$ = sub-area in $\\text{mm}^2$."
      },
      {
        name: "Transfer Formula (Parallel Axis Theorem)",
        equation: "$I_x = \\sum (I_{gx} + A d^2)$",
        note: "$I_x, I_{gx}$ in $\\text{mm}^4$; $A$ in $\\text{mm}^2$; $d$ = distance between sub-area centroid and neutral axis in $\\text{mm}$."
      },
      {
        name: "Required Section Modulus",
        equation: "$S_{req} = \\dfrac{M}{\\sigma_{allow}}$",
        note: "$S_{req}$ in $\\text{mm}^3$; $M$ in $\\text{N}\\cdot\\text{mm}$; $\\sigma_{allow}$ in $\\text{MPa}$."
      },
      {
        name: "Bending Stress Check",
        equation: "$\\sigma_{max} \\leq \\sigma_{allow}$",
        note: "$\\sigma_{max}, \\sigma_{allow}$ in $\\text{MPa}$; maximum stress must not exceed allowable stress."
      }
    ]
  },
  {
    id: "som-17",
    course: "strength",
    moduleNumber: "Chapter 5",
    title: "Bending Stress, Moment of Inertia & Transfer Formula",
    youtubeId: "vuDJr9ZRRTM",
    description:
      "Compares two built-up sections under bending using centroidal extreme-fiber distance, the parallel axis theorem, and flexural stress checks.",
    formulas: [
      {
        name: "Centroidal Moment of Inertia of a Rectangle",
        equation: "$I_{gx} = \\dfrac{b h^3}{12}$",
        note: "$I_{gx}$ in $\\text{mm}^4$; $b$ = width parallel to $x$-axis in $\\text{mm}$; $h$ = depth perpendicular to $x$-axis in $\\text{mm}$."
      }
    ]
  }
];
