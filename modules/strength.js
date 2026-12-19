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
      "Reviews the fundamental principles of force mechanics required for strength of materials, including vector resolution, resultant of concurrent coplanar forces, moment of a force about a point, free-body diagrams, and the equations of static equilibrium for rigid bodies.",
    formulas: [
      {
        name: "Resultant of Concurrent Coplanar Forces",
        equation: "$R = \\sqrt{\\left(\\sum F_x\\right)^2 + \\left(\\sum F_y\\right)^2}$",
        note: "$R$ in $\\text{N}$; $\\sum F_x$ and $\\sum F_y$ are algebraic sums of force components in $\\text{N}$."
      },
      {
        name: "Direction of Resultant",
        equation: "$\\theta = \\tan^{-1}\\left(\\dfrac{|\\sum F_y|}{|\\sum F_x|}\\right)$",
        note: "$\\theta$ in degrees; quadrant is determined from the signs of $\\sum F_x$ and $\\sum F_y$."
      },
      {
        name: "Force Components",
        equation: "$F_x = F \\cos\\theta, \\qquad F_y = F \\sin\\theta$",
        note: "$F$ in $\\text{N}$; $\\theta$ = angle of force from the horizontal in degrees."
      },
      {
        name: "Moment of a Force about a Point",
        equation: "$M_O = F d$",
        note: "$M_O$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{N}\\cdot\\text{m}$; $F$ in $\\text{N}$; $d$ = perpendicular distance from point $O$ to the line of action in $\\text{mm}$ or $\\text{m}$."
      },
      {
        name: "Equations of Static Equilibrium",
        equation: "$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Applicable to a rigid body in static equilibrium under coplanar forces; moments may be summed about any convenient point."
      },
      {
        name: "Resultant of Parallel Forces",
        equation: "$R = \\sum F, \\qquad x_R = \\dfrac{\\sum M_O}{R}$",
        note: "$R$ in $\\text{N}$; $x_R$ = location of resultant from reference point $O$ in $\\text{mm}$ or $\\text{m}$; $\\sum M_O$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{N}\\cdot\\text{m}$."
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
      "Continues the review of force mechanics with worked sample problems on the resultant and direction of concurrent force systems, moments about a point, support reactions, and the application of equilibrium equations to determine unknown forces in statically determinate systems.",
    formulas: [
      {
        name: "Moment Equilibrium about a Point",
        equation: "$\\sum M_A = 0$",
        note: "$M_A$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{N}\\cdot\\text{m}$; choose point $A$ to eliminate one unknown reaction."
      },
      {
        name: "Simply Supported Beam Reactions — Point Load",
        equation: "$R_A = \\dfrac{P b}{L}, \\qquad R_B = \\dfrac{P a}{L}$",
        note: "$R_A$ and $R_B$ in $\\text{N}$; $P$ in $\\text{N}$; $a$ and $b$ = distances from supports to the load in $\\text{mm}$ or $\\text{m}$; $L = a + b$ in $\\text{mm}$ or $\\text{m}$."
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
      "Presents an additional worked sample problem on force mechanics, applying equilibrium equations, moment summation, and force resolution to solve for unknown reactions and internal forces in a statically determinate structure.",
    formulas: []
  },
  {
    id: "som-04",
    course: "strength",
    moduleNumber: "Chapter 2",
    title: "Normal Stress",
    youtubeId: "2349IyLFgHc",
    description:
      "Covers worked sample problems on normal stress, applying the average normal stress formula to axially loaded members, evaluating stress on inclined planes, and verifying allowable stress and factor of safety.",
    formulas: [
      {
        name: "Average Normal Stress",
        equation: "$\\sigma = \\dfrac{P}{A}$",
        note: "$\\sigma$ in $\\text{MPa}$; $P$ = axial force in $\\text{N}$; $A$ = cross-sectional area in $\\text{mm}^2$. Tension is positive, compression is negative."
      },
      {
        name: "Normal Stress on an Inclined Plane",
        equation: "$\\sigma_\\theta = \\sigma \\cos^2\\theta$",
        note: "$\\sigma_\\theta$ and $\\sigma$ in $\\text{MPa}$; $\\theta$ in degrees measured from the plane normal to the cross section."
      },
      {
        name: "Shear Stress on an Inclined Plane",
        equation: "$\\tau_\\theta = \\sigma \\sin\\theta \\cos\\theta$",
        note: "$\\tau_\\theta$ and $\\sigma$ in $\\text{MPa}$; $\\theta$ in degrees."
      },
      {
        name: "Maximum In-Plane Shear Stress",
        equation: "$\\tau_{max} = \\dfrac{\\sigma}{2}$",
        note: "Occurs at $\\theta = 45^\\circ$; $\\tau_{max}$ and $\\sigma$ in $\\text{MPa}$."
      },
      {
        name: "Factor of Safety",
        equation: "$FS = \\dfrac{\\sigma_{fail}}{\\sigma_{allow}}$",
        note: "Dimensionless; $\\sigma_{fail}$ and $\\sigma_{allow}$ in $\\text{MPa}$. Use yield or ultimate stress as appropriate."
      },
      {
        name: "Axial Deformation",
        equation: "$\\delta = \\dfrac{P L}{A E}$",
        note: "$\\delta$ in $\\text{mm}$; $P$ in $\\text{N}$; $L$ in $\\text{mm}$; $A$ in $\\text{mm}^2$; $E$ in $\\text{MPa}$."
      },
      {
        name: "Normal Strain",
        equation: "$\\epsilon = \\dfrac{\\delta}{L}$",
        note: "Dimensionless; $\\delta$ and $L$ in $\\text{mm}$."
      },
      {
        name: "Hooke's Law — Uniaxial",
        equation: "$\\sigma = E \\epsilon$",
        note: "$\\sigma$ and $E$ in $\\text{MPa}$; $\\epsilon$ dimensionless."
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
      "Introduces shear stress in materials and connections, covering average shear stress, single and double shear in bolted or pinned connections, punching shear, and the state of shear stress on inclined planes.",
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
        note: "$\\tau$ in $\\text{MPa}$; $P$ in $\\text{N}$; $A_b$ in $\\text{mm}^2$. Two shear planes share the load."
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
        note: "$\\tau$ and $G$ in $\\text{MPa}$; $\\gamma$ dimensionless."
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
      "Presents worked sample problems on normal, shear, and bearing stress in axially loaded members and bolted or pinned connections. Includes evaluation of stress on inclined planes, identification of the critical stress component, and verification of allowable stress and factor of safety.",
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
      "Covers worked sample problems on axial deformation of prismatic and stepped members under axial loads. Applies the axial deformation formula to single and multi-segment bars, evaluates normal strain and stress from deformation, and verifies compatibility of displacements in connected members.",
    formulas: [
      {
        name: "Total Axial Deformation — Multi-Segment Bar",
        equation: "$\\delta_{total} = \\sum \\dfrac{P_i L_i}{A_i E_i}$",
        note: "$\\delta_{total}$ in $\\text{mm}$; sum over each segment with constant $P_i$, $L_i$, $A_i$, and $E_i$; use tension positive and compression negative."
      },
      {
        name: "Axial Stiffness",
        equation: "$k = \\dfrac{A E}{L}$",
        note: "$k$ in $\\text{N}/\\text{mm}$; $A$ in $\\text{mm}^2$; $E$ in $\\text{MPa}$; $L$ in $\\text{mm}$. Relation: $P = k \\delta$."
      },
      {
        name: "Poisson's Ratio",
        equation: "$\\nu = -\\dfrac{\\varepsilon_{lat}}{\\varepsilon_{long}}$",
        note: "$\\nu$ dimensionless; $\\varepsilon_{lat}$ and $\\varepsilon_{long}$ are lateral and longitudinal strains."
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
      "Presents a worked sample problem on axial deformation involving a stepped or compound bar under concentrated axial loads. Determines the internal axial force in each segment, computes individual and total deformations, and applies compatibility to verify the displacement of the loaded point.",
    formulas: [
      {
        name: "Internal Axial Force by Sectioning",
        equation: "$P_{internal} = \\sum F_{axial}$",
        note: "$P_{internal}$ in $\\text{N}$; sum forces on one side of the cut using the free-body diagram."
      },
      {
        name: "Compatibility of Displacements",
        equation: "$\\sum \\delta_i = \\delta_{specified} \\quad \\text{or} \\quad \\sum \\delta_i = 0$",
        note: "Use for rigid bars or linked members; $\\delta_i$ in $\\text{mm}$; include geometry relations when the bar rotates."
      },
      {
        name: "Normal Stress Check",
        equation: "$\\sigma = \\dfrac{P}{A} \\leq \\sigma_{allow}$",
        note: "$\\sigma$ and $\\sigma_{allow}$ in $\\text{MPa}$; $P$ in $\\text{N}$; $A$ in $\\text{mm}^2$."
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
      "Covers the analysis of statically indeterminate axially loaded members and thermal stresses using equilibrium, compatibility, and force-displacement relations. Includes superposition of mechanical and thermal deformations, solution of restrained bars with temperature changes, and determination of thermal stress in fully or partially restrained members.",
    formulas: [
      {
        name: "Compatibility Equation — General",
        equation: "$\\delta_{total} = \\sum \\dfrac{P_i L_i}{A_i E_i} + \\sum \\alpha_i L_i \\Delta T_i = \\delta_{support}$",
        note: "$\\delta_{total}$ in $\\text{mm}$; for a bar restrained at both ends with no gap, $\\delta_{support} = 0$; $\\alpha$ in $1/\\text{°C}$; $\\Delta T$ in $\\text{°C}$."
      },
      {
        name: "Thermal Deformation",
        equation: "$\\delta_T = \\alpha L \\Delta T$",
        note: "$\\delta_T$ in $\\text{mm}$; $\\alpha$ = coefficient of thermal expansion in $1/\\text{°C}$; $L$ in $\\text{mm}$; $\\Delta T$ in $\\text{°C}$."
      },
      {
        name: "Thermal Stress — Fully Restrained Bar",
        equation: "$\\sigma_T = -E \\alpha \\Delta T$",
        note: "$\\sigma_T$ in $\\text{MPa}$; negative indicates compression when $\\Delta T$ is positive and the bar is fully restrained; $E$ in $\\text{MPa}$; $\\alpha$ in $1/\\text{°C}$."
      },
      {
        name: "Thermal Stress — Partially Restrained Bar",
        equation: "$\\sigma = E\\left(\\alpha \\Delta T - \\dfrac{\\delta}{L}\\right)$",
        note: "$\\sigma$ in $\\text{MPa}$; $\\delta$ = actual elongation in $\\text{mm}$; $L$ in $\\text{mm}$; $E$ in $\\text{MPa}$."
      },
      {
        name: "Reaction for a Bar with a Gap",
        equation: "$R = A E\\left(\\alpha \\Delta T - \\dfrac{\\delta_{gap}}{L}\\right) \\quad \\text{for} \\quad \\alpha L \\Delta T > \\delta_{gap}$",
        note: "$R$ in $\\text{N}$; $\\delta_{gap}$ in $\\text{mm}$; $A$ in $\\text{mm}^2$; $E$ in $\\text{MPa}$; $L$ in $\\text{mm}$. Contact occurs only when thermal expansion exceeds the gap."
      },
      {
        name: "Superposition of Deformations",
        equation: "$\\delta = \\delta_P + \\delta_T = \\dfrac{P L}{A E} + \\alpha L \\Delta T$",
        note: "$\\delta$ in $\\text{mm}$; use consistent sign convention for mechanical and thermal effects."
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
      "Introduces the fundamental concepts of bending in beams, including internal shear force and bending moment, differential relationships between load, shear, and moment, the flexure formula, and the moment-curvature relationship. Covers section modulus and the distribution of bending stress across the depth of a beam.",
    formulas: [
      {
        name: "Internal Shear Force",
        equation: "$V = \\sum F_y$",
        note: "$V$ in $\\text{N}$; sum of transverse forces on one side of the section using the free-body diagram and sign convention."
      },
      {
        name: "Internal Bending Moment",
        equation: "$M = \\sum M_{section}$",
        note: "$M$ in $\\text{N}\\cdot\\text{mm}$; sum of moments about the section on one side of the cut."
      },
      {
        name: "Differential Relationships",
        equation: "$\\dfrac{dV}{dx} = -w, \\qquad \\dfrac{dM}{dx} = V$",
        note: "$V$ in $\\text{N}$; $M$ in $\\text{N}\\cdot\\text{mm}$; $w$ = distributed load in $\\text{N}/\\text{mm}$; $x$ in $\\text{mm}$."
      },
      {
        name: "Flexure Formula",
        equation: "$\\sigma = -\\dfrac{M y}{I}$",
        note: "$\\sigma$ in $\\text{MPa}$; $M$ in $\\text{N}\\cdot\\text{mm}$; $y$ in $\\text{mm}$ from the neutral axis; $I$ in $\\text{mm}^4$. The sign depends on the chosen sign convention."
      },
      {
        name: "Maximum Bending Stress",
        equation: "$\\sigma_{max} = \\dfrac{M c}{I} = \\dfrac{M}{S}$",
        note: "$\\sigma_{max}$ in $\\text{MPa}$; $c$ = distance from neutral axis to extreme fiber in $\\text{mm}$; $S$ = section modulus in $\\text{mm}^3$."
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
    description: "Presents a sample problem on constructing shear and moment diagrams using the function method, where shear and moment equations are derived as functions of position x along the beam. Covers beam sectioning, equilibrium of free-body diagrams, integration of the load-shear-moment relationships, and plotting of the resulting diagrams.",
    formulas: [
      {
        name: "Shear Function",
        equation: "$V(x) = \\sum F_y$",
        note: "$V(x)$ in N; sum of vertical forces to the left (or right) of the section at position $x$ in mm, using the free-body diagram and consistent sign convention."
      },
      {
        name: "Moment Function",
        equation: "$M(x) = \\sum M_{\\text{section}}$",
        note: "$M(x)$ in N·mm; sum of moments about the section at position $x$ in mm, taken from the free-body diagram."
      },
      {
        name: "Load-Shear Relationship",
        equation: "$\\dfrac{dV}{dx} = -w(x)$",
        note: "$V$ in N; $w(x)$ = distributed load in N/mm at position $x$ in mm; positive $w$ acts downward."
      },
      {
        name: "Shear-Moment Relationship",
        equation: "$\\dfrac{dM}{dx} = V(x)$",
        note: "$M$ in N·mm; $V$ in N; $x$ in mm."
      },
      {
        name: "Equilibrium Equations (Beam)",
        equation: "$\\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Applied to the free-body diagram of the beam or of a cut segment; moments in N·mm."
      }
    ]
  },
  {
    id: "som-12",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Shear and Moment Diagram — Function and Area Methods Problem 2",
    youtubeId: "U6uBznIRr38",
    description: "Demonstrates the construction of shear and moment diagrams using both the function method and the area method on the same beam problem. Covers derivation of shear and moment equations, evaluation of areas under the load and shear diagrams, and verification that both methods produce identical diagrams.",
    formulas: [
      {
        name: "Change in Shear (Area Method)",
        equation: "$V_2 - V_1 = \\text{area under load diagram}$",
        note: "$V_1$ and $V_2$ in N; area under the load diagram between points 1 and 2 in N; use consistent sign convention for load."
      },
      {
        name: "Change in Moment (Area Method)",
        equation: "$M_2 - M_1 = \\text{area under shear diagram}$",
        note: "$M_1$ and $M_2$ in N·mm; area under the shear diagram between points 1 and 2 in N·mm."
      },
      {
        name: "Concentrated Load Effect on Shear",
        equation: "$\\Delta V = -P$",
        note: "$\\Delta V$ in N; $P$ = concentrated load in N; the shear diagram jumps by the magnitude of the load at its point of application."
      },
      {
        name: "Concentrated Moment Effect on Moment",
        equation: "$\\Delta M = M_0$",
        note: "$\\Delta M$ in N·mm; $M_0$ = concentrated moment in N·mm; the moment diagram jumps by the magnitude of the applied moment."
      }
    ]
  },
  {
    id: "som-13",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Shear and Moment Diagram — Area Method Problem 1",
    youtubeId: "oFlHq01Ozcg",
    description: "Presents a sample problem on constructing shear and moment diagrams exclusively by the area method. Covers calculation of support reactions, construction of the shear diagram by accumulating areas under the load diagram, and construction of the moment diagram by accumulating areas under the shear diagram, with checks at concentrated loads and moments.",
    formulas: [
      {
        name: "Area Under Load Diagram — Uniform Load",
        equation: "$\\Delta V = -w L$",
        note: "$\\Delta V$ in N; $w$ = uniform load in N/mm; $L$ = length of loaded segment in mm. Negative sign follows the convention that downward load reduces shear."
      },
      {
        name: "Area Under Load Diagram — Triangular Load",
        equation: "$\\Delta V = -\\dfrac{1}{2} w_0 L$",
        note: "$\\Delta V$ in N; $w_0$ = peak triangular load in N/mm; $L$ = base length in mm."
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
      "Presents a sample problem on constructing shear and moment diagrams using the area method. Covers computation of support reactions from equilibrium, construction of the shear diagram by accumulating areas under the load diagram and applying jumps at concentrated loads, construction of the moment diagram by accumulating areas under the shear diagram and applying jumps at concentrated moments, and verification of closure at the ends of the beam.",
    formulas: [
      {
        name: "Support Reactions from Equilibrium",
        equation: "$\\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Applied to the free-body diagram of the entire beam before constructing the diagrams; forces in N, moments in N·mm."
      },
      {
        name: "Diagram Closure Check",
        equation: "$V_{\\text{end}} = 0, \\qquad M_{\\text{end}} = 0$",
        note: "For a simply supported beam with no applied end moment, the shear and moment diagrams must close to zero at the right end; values in N and N·mm."
      }
    ]
  },
  {
    id: "som-15",
    course: "strength",
    moduleNumber: "Chapter 5",
    title: "Flexure Formula Part 1",
    youtubeId: "6MwB7ha18uc",
    description: "Introduces the flexure formula for bending stress in beams, covering its derivation from the moment-curvature relationship, the assumption that plane sections remain plane, the linear distribution of strain and stress across the depth, and the location of the neutral axis at the centroid. Explains the roles of moment of inertia, distance from the neutral axis, and section modulus in determining maximum bending stress.",
    formulas: [
      {
        name: "Strain Distribution",
        equation: "$\\varepsilon = -\\dfrac{y}{\\rho}$",
        note: "$\\varepsilon$ dimensionless; $y$ in mm from neutral axis; $\\rho$ in mm."
      },
      {
        name: "Neutral Axis at Centroid",
        equation: "$\\int_A y \\, dA = 0$",
        note: "Condition that locates the neutral axis at the centroid of the cross section; $y$ in mm from the neutral axis; $A$ in mm²."
      }
    ]
  },
  {
    id: "som-16",
    course: "strength",
    moduleNumber: "Chapter 5",
    title: "Flexure Formula Part 2",
    youtubeId: "umZuUjfp3Js",
    description: "Presents sample problems applying the flexure formula to determine bending stresses in beams with various cross sections. Covers calculation of centroid and moment of inertia for built-up and composite sections, evaluation of maximum tensile and compressive bending stresses, and verification against allowable stresses.",
    formulas: [
      {
        name: "Centroid of Composite Section",
        equation: "$\\bar{y} = \\dfrac{\\sum A_i y_i}{\\sum A_i}$",
        note: "$\\bar{y}$ in mm from reference axis; $A_i$ in mm²; $y_i$ in mm = distance from reference axis to centroid of sub-area $i$."
      },
      {
        name: "Transfer Formula (Parallel Axis Theorem)",
        equation: "$I_x = \\sum (I_{gx} + A d^2)$",
        note: "$I_x$ and $I_{gx}$ in mm⁴; $A$ in mm²; $d$ in mm = perpendicular distance between sub-area centroid and overall neutral axis."
      },
      {
        name: "Required Section Modulus",
        equation: "$S_{req} = \\dfrac{M}{\\sigma_{allow}}$",
        note: "$S_{req}$ in mm³; $M$ in N·mm; $\\sigma_{allow}$ = allowable bending stress in MPa."
      },
      {
        name: "Bending Stress Check",
        equation: "$\\sigma_{max} \\leq \\sigma_{allow}$",
        note: "$\\sigma_{max}$ and $\\sigma_{allow}$ in MPa; verify that the computed maximum bending stress does not exceed the allowable value."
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
      "Walks through a sample problem comparing two built-up cross sections subjected to a given bending moment to determine which section produces the lower maximum bending stress. Covers symmetry and centroidal distance to the extreme fiber, composite moment of inertia via the transfer formula (parallel axis theorem), and flexural stress evaluation for beam sizing and allowable stress checks.",
    formulas: [
      {
        name: "Centroidal Moment of Inertia of a Rectangle",
        equation: "$I_{gx} = \\dfrac{b h^3}{12}$",
        note: "$I_{gx}$ in $\\text{mm}^4$, $b$ in $\\text{mm}$ width parallel to bending axis $x$, and $h$ in $\\text{mm}$ depth perpendicular to bending axis $x$."
      }
    ]
  }
];
