const COURSES = {
  strength: "Strength of Materials",
  steel: "Steel Design",
  hydraulics: "Hydraulics",
  statics:"Statics of Rigid Bodies",
  theory:"Theory of Structures",
  concrete:"Reinforced Concrete Design"
};

const MODULES_DATA = [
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
  },

  // ==========================================
  // COURSE 2: STEEL DESIGN (NSCP / AISC)
  // ==========================================
  {
    id: "stl-01",
    course: "steel",
    moduleNumber: "Tension Members",
    title: "Tension Members — Yielding and Rupture",
    youtubeId: "ZlFOQvpyIDw",
    description:
      "Introduces the analysis and design of steel tension members governed by two fundamental limit states: yielding of the gross cross section and rupture of the effective net section. Covers the LRFD resistance factors, the calculation of gross and effective net areas, and the shear lag factor U applied to members with connection eccentricity in accordance with NSCP/AISC provisions.",
    formulas: [
      {
        name: "Gross Section Yielding Strength (LRFD)",
        equation: "$\\phi_t P_n = \\phi_t F_y A_g$",
        note: "$\\phi_t P_n$ in $\\text{N}$ or $\\text{kN}$ ($1\\text{ kN} = 1,000\\text{ N}$), $F_y$ in $\\text{MPa}$, $A_g$ in $\\text{mm}^2$, and $\\phi_t = 0.90$ per NSCP/AISC."
      },
      {
        name: "Net Section Rupture Strength (LRFD)",
        equation: "$\\phi_t P_n = \\phi_t F_u A_e$",
        note: "$\\phi_t P_n$ in $\\text{N}$ or $\\text{kN}$, $F_u$ in $\\text{MPa}$, effective net area $A_e$ in $\\text{mm}^2$, and $\\phi_t = 0.75$ per NSCP/AISC."
      }
    ]
  },
  {
    id: "stl-02",
    course: "steel",
    moduleNumber: "Tension Members",
    title: "Staggered Fasteners — Critical Net Area",
    youtubeId: "UKvchkGGBks",
    description:
      "Covers staggered bolt connections in steel tension members, focusing on the critical net area along the weakest fracture path. Demonstrates the application of the pitch-gage adjustment term s^2/4g to account for diagonal failure lines, evaluates competing paths to identify the governing net section, and verifies connection safety against tensile rupture in accordance with NSCP/AISC provisions.",
    formulas: [
      {
        name: "Net Width — Staggered Fasteners",
        equation: "$w_n = w_g - \\sum d + \\sum \\dfrac{s^2}{4g}$",
        note: "$w_n$ in $\\text{mm}$; $w_g$ = gross width in $\\text{mm}$; $d$ = bolt hole diameter in $\\text{mm}$; $s$ = longitudinal pitch between consecutive holes in $\\text{mm}$; $g$ = transverse gage between fastener lines in $\\text{mm}$."
      },
      {
        name: "Critical Net Area",
        equation: "$A_n = w_n \\cdot t$",
        note: "$A_n$ in $\\text{mm}^2$; $w_n$ = net width in $\\text{mm}$; $t$ = plate thickness in $\\text{mm}$. Evaluate every plausible failure path and use the smallest $A_n$."
      },
      {
        name: "Pitch-Gage Adjustment Term",
        equation: "$\\Delta = \\dfrac{s^2}{4g}$",
        note: "Added to the net width for each diagonal segment in a staggered path; reflects the additional shear resistance along the inclined failure plane. $s$ and $g$ in $\\text{mm}$."
      },
      {
        name: "Nominal Tensile Rupture Strength",
        equation: "$P_n = F_u A_e$",
        note: "$P_n$ in $\\text{N}$; $F_u$ = specified minimum tensile strength in $\\text{MPa}$; $A_e$ = effective net area in $\\text{mm}^2$. In NSCP/AISC, $A_e = U A_n$, where $U$ is the shear lag factor."
      }
    ]
  },
  {
    id: "stl-03",
    course: "steel",
    moduleNumber: "Tension Members",
    title: "Block Shear",
    youtubeId: "Z3-rhHSQ4Tg",
    description:
      "Examines block shear failure in bolted steel connections, where a block of material tears out along a combined tension plane and shear plane. Covers the identification of governing failure paths, the calculation of gross and net areas for both tension and shear planes, and the application of the AISC/NSCP block shear strength equation to ensure connection safety.",
    formulas: [
      {
        name: "Block Shear Nominal Strength (AISC/NSCP)",
        equation: "$R_n = 0.6F_u A_{nv} + U_{bs} F_u A_{nt} \\leq 0.6F_y A_{gv} + U_{bs} F_u A_{nt}$",
        note: "$R_n$ in $\\text{N}$; $F_u$ = tensile strength in $\\text{MPa}$; $F_y$ = yield strength in $\\text{MPa}$; $A_{nv}$ = net shear area in $\\text{mm}^2$; $A_{nt}$ = net tension area in $\\text{mm}^2$; $A_{gv}$ = gross shear area in $\\text{mm}^2$; $U_{bs}$ = reduction coefficient for block shear (1.0 for uniform stress, 0.5 for non-uniform stress)."
      },
      {
        name: "Design Block Shear Strength (LRFD)",
        equation: "$\\phi R_n = 0.75 \\, R_n$",
        note: "$\\phi = 0.75$ for block shear rupture; compare the design strength with the required strength $R_u$ in $\\text{N}$."
      },
      {
        name: "Gross Shear Area",
        equation: "$A_{gv} = L_v \\, t$",
        note: "$L_v$ = length of the shear plane parallel to the load in $\\text{mm}$; $t$ = plate thickness in $\\text{mm}$."
      },
      {
        name: "Net Shear Area",
        equation: "$A_{nv} = A_{gv} - n \\, d_h \\, t$",
        note: "$n$ = number of shear planes with holes; $d_h$ = hole diameter in $\\text{mm}$; for staggered holes, use the minimum net section."
      },
      {
        name: "Net Tension Area",
        equation: "$A_{nt} = A_{gt} - n \\, d_h \\, t$",
        note: "$A_{gt} = L_t \\, t$ = gross tension area in $\\text{mm}^2$; $L_t$ = length of the tension plane perpendicular to the load in $\\text{mm}$."
      }
    ]
  },
  {
    id: "stl-04",
    course: "steel",
    moduleNumber: "Compression Members",
    title: "Compression Members — Flexural Buckling",
    youtubeId: "OgN6BOiSgzY",
    description:
      "Introduces the analysis and design of steel compression members governed by flexural buckling and material yielding. Covers the effective length factor K, the slenderness ratio KL/r, the radius of gyration, and the evaluation of the elastic buckling stress Fe and critical buckling stress Fcr for both inelastic and elastic ranges. Verifies the LRFD design compressive strength against the required strength in accordance with NSCP/AISC provisions.",
    formulas: [
      {
        name: "Euler Critical Buckling Load",
        equation: "$P_{cr} = \\dfrac{\\pi^2 E I}{(K L)^2}$",
        note: "$P_{cr}$ in $\\text{N}$; $E$ = modulus of elasticity of steel, $200{,}000\\text{ MPa}$; $I$ = moment of inertia about the buckling axis in $\\text{mm}^4$; $K$ = effective length factor; $L$ = unbraced length in $\\text{mm}$."
      },
      {
        name: "Slenderness Ratio",
        equation: "$\\lambda = \\dfrac{K L}{r}$",
        note: "$\\lambda$ dimensionless; $K L$ = effective length in $\\text{mm}$; $r$ = radius of gyration in $\\text{mm}$. Use the larger of $KL_x/r_x$ and $KL_y/r_y$ to govern."
      },
      {
        name: "Radius of Gyration",
        equation: "$r = \\sqrt{\\dfrac{I}{A_g}}$",
        note: "$r$ in $\\text{mm}$; $I$ = moment of inertia about the axis considered in $\\text{mm}^4$; $A_g$ = gross cross-sectional area in $\\text{mm}^2$."
      },
      {
        name: "Elastic Buckling Stress",
        equation: "$F_e = \\dfrac{\\pi^2 E}{(K L / r)^2}$",
        note: "$F_e$ in $\\text{MPa}$; $E = 200{,}000\\text{ MPa}$; $K L / r$ = slenderness ratio."
      },
      {
        name: "Critical Flexural Buckling Stress — Inelastic Range",
        equation: "$F_{cr} = \\left(0.658^{F_y / F_e}\\right) F_y \\quad \\text{for} \\quad \\dfrac{F_y}{F_e} \\leq 2.25$",
        note: "$F_{cr}$ in $\\text{MPa}$; $F_y$ = specified minimum yield stress in $\\text{MPa}$; $F_e$ = elastic buckling stress in $\\text{MPa}$."
      },
      {
        name: "Critical Flexural Buckling Stress — Elastic Range",
        equation: "$F_{cr} = 0.877 F_e \\quad \\text{for} \\quad \\dfrac{F_y}{F_e} > 2.25$",
        note: "Applies when the column is slender and buckling occurs in the elastic range; $F_{cr}$ and $F_e$ in $\\text{MPa}$."
      },
      {
        name: "Design Compressive Strength (LRFD)",
        equation: "$\\phi_c P_n = \\phi_c F_{cr} A_g$",
        note: "$\\phi_c P_n$ in $\\text{N}$ or $\\text{kN}$ ($1\\text{ kN} = 1,000\\text{ N}$); $\\phi_c = 0.90$ for compression members per NSCP/AISC; $F_{cr}$ in $\\text{MPa}$; $A_g$ = gross area in $\\text{mm}^2$."
      }
    ]
  },
  {
    id: "stl-05",
    course: "steel",
    moduleNumber: "Compression Members",
    title: "Compression Members — Sample Problems (Part 1)",
    youtubeId: "2UJnkCCrcf4",
    description:
      "Presents the first set of worked sample problems on the design of steel compression members using NSCP/AISC provisions. Applies the flexural buckling equations to determine the effective length, slenderness ratio, elastic and critical buckling stresses, and the LRFD design compressive strength for given column sections. Includes checks for slender compression elements and identification of the governing limit state.",
    formulas: [
      {
        name: "Effective Width of Slender Compression Elements",
        equation: "$b_e = 1.92\\,t\\sqrt{\\dfrac{E}{f}}\\left[1 - \\dfrac{0.38}{b/t}\\sqrt{\\dfrac{E}{f}}\\right] \\leq b$",
        note: "$b_e$ = effective width in $\\text{mm}$; $b$ = flat width in $\\text{mm}$; $t$ = element thickness in $\\text{mm}$; $f$ = computed elastic compressive stress in $\\text{MPa}$; $E = 200{,}000\\text{ MPa}$."
      }
    ]
  },
  {
    id: "stl-06",
    course: "steel",
    moduleNumber: "Compression Members",
    title: "Compression Members — Sample Problems (Part 2)",
    youtubeId: "UOE27UTY-FE",
    description:
      "Presents worked sample problems on the design of steel compression members using NSCP/AISC provisions. Applies the flexural buckling equations to determine the effective length, slenderness ratio, elastic and critical buckling stresses, and the LRFD design compressive strength for given column sections. Includes checks for local buckling of slender elements and selection of the governing limit state.",
    formulas: [
      {
        name: "Effective Net Area for Slender Compression Elements",
        equation: "$A_e = A_g - \\sum (b - b_e)\\,t$",
        note: "$A_e$ = effective area in $\\text{mm}^2$; $A_g$ = gross area in $\\text{mm}^2$; $b$ and $b_e$ in $\\text{mm}$; $t$ in $\\text{mm}$. Replace $A_g$ with $A_e$ in the design strength equation when local buckling governs."
      }
    ]
  },
  {
    id: "stl-07",
    course: "steel",
    moduleNumber: "Compression Members",
    title: "Design of Compression Members",
    youtubeId: "Cxd6B3i4g_0",
    description:
      "Explains structural steel compression member design using AISC column load tables and manual trial-and-error procedures under LRFD. Covers determining factored axial load, assuming an initial critical buckling stress to estimate required gross area, checking slenderness and local width-to-thickness stability limits, and verifying elastic or inelastic flexural buckling design strength against required strength per AISC/NSCP conventions.",
    formulas: [
      {
        name: "Initial Required Gross Area (Trial Design)",
        equation: "$A_{g,\\text{req}} = \\dfrac{P_u}{\\phi_c F_{cr,\\text{assumed}}}$",
        note: "$A_{g,\\text{req}}$ in $\\text{mm}^2$, factored compressive load $P_u$ in $\\text{N}$ or $\\text{kN}$ ($1\\text{ kN} = 1,000\\text{ N}$), assumed buckling stress $F_{cr,\\text{assumed}}$ in $\\text{MPa}$ (typically $50\\%\\text{--}70\\%$ of $F_y$), and $\\phi_c = 0.90$ per AISC/NSCP LRFD."
      },
      {
        name: "Slenderness Ratio Limit",
        equation: "$\\dfrac{K L}{r} \\leq 200$",
        note: "$K$ = effective length factor, $L$ = unbraced length in $\\text{mm}$, and $r$ = governing radius of gyration in $\\text{mm}$."
      }
    ]
  },
  {
    id: "stl-08",
    course: "steel",
    moduleNumber: "Beams",
    title: "Analysis of Beams — Concept",
    youtubeId: "-FV0dOjKEHs",
    description:
      "Introduces the fundamental behavior and analysis of steel beams under flexure, including section classification as compact, noncompact, or slender, the yielding and lateral-torsional buckling limit states, and the determination of nominal and design flexural strength using NSCP 2015 provisions.",
    formulas: [
      {
        name: "Elastic Flexural Stress",
        equation: "$f_b = \\dfrac{M c}{I_x}$",
        note: "$f_b$ in $\\text{MPa}$; $M$ in $\\text{N}\\cdot\\text{mm}$; $c$ = distance from neutral axis to extreme fiber in $\\text{mm}$; $I_x$ = moment of inertia about the bending axis in $\\text{mm}^4$."
      },
      {
        name: "Plastic Moment",
        equation: "$M_p = F_y Z_x$",
        note: "$M_p$ in $\\text{N}\\cdot\\text{mm}$; $F_y$ = specified minimum yield stress in $\\text{MPa}$; $Z_x$ = plastic section modulus about the bending axis in $\\text{mm}^3$."
      },
      {
        name: "Nominal Flexural Strength — Compact Section, Full Bracing",
        equation: "$M_n = M_p = F_y Z_x \\quad \\text{for} \\quad L_b \\leq L_p$",
        note: "$M_n$ in $\\text{N}\\cdot\\text{mm}$; $L_b$ = unbraced length in $\\text{mm}$; $L_p$ = limiting laterally unbraced length for plastic behavior in $\\text{mm}$."
      },
      {
        name: "Nominal Flexural Strength — Inelastic Lateral-Torsional Buckling",
        equation: "$M_n = C_b \\left[ M_p - (M_p - 0.7F_y S_x)\\left(\\dfrac{L_b - L_p}{L_r - L_p}\\right) \\right] \\leq M_p \\quad \\text{for} \\quad L_p < L_b \\leq L_r$",
        note: "$C_b$ = moment gradient factor; $S_x$ = elastic section modulus in $\\text{mm}^3$; $L_r$ = limiting unbraced length for elastic buckling in $\\text{mm}$."
      },
      {
        name: "Nominal Flexural Strength — Elastic Lateral-Torsional Buckling",
        equation: "$M_n = F_{cr} S_x \\leq M_p \\quad \\text{for} \\quad L_b > L_r$",
        note: "$F_{cr}$ = critical buckling stress in $\\text{MPa}$, $F_{cr} = \\dfrac{C_b \\pi^2 E}{(L_b/r_{ts})^2} \\sqrt{1 + 0.078 \\dfrac{J c}{S_x h_o}\\left(\\dfrac{L_b}{r_{ts}}\\right)^2}$; $r_{ts}$ = effective radius of gyration in $\\text{mm}$; $J$ = torsional constant in $\\text{mm}^4$; $h_o$ = distance between flange centroids in $\\text{mm}$."
      },
      {
        name: "Design Flexural Strength (LRFD)",
        equation: "$\\phi_b M_n = 0.90 M_n$",
        note: "$\\phi_b M_n$ in $\\text{N}\\cdot\\text{mm}$; $\\phi_b = 0.90$ for flexure per NSCP 2015/AISC 360."
      },
      {
        name: "Limiting Unbraced Lengths",
        equation: "$L_p = 1.76 r_y \\sqrt{\\dfrac{E}{F_y}}, \\qquad L_r = 1.95 r_{ts} \\dfrac{E}{0.7F_y}\\sqrt{\\dfrac{Jc}{S_x h_o} + \\sqrt{\\left(\\dfrac{Jc}{S_x h_o}\\right)^2 + 6.76\\left(\\dfrac{0.7F_y}{E}\\right)^2}}$",
        note: "$L_p$ and $L_r$ in $\\text{mm}$; $r_y$ = radius of gyration about the minor axis in $\\text{mm}$; $E = 200{,}000\\text{ MPa}$."
      }
    ]
  },
  {
    id: "stl-09",
    course: "steel",
    moduleNumber: "Beams",
    title: "Analysis of Beams — Sample Problem 1",
    youtubeId: "06tabFHfkHg",
    description:
      "Presents a worked sample problem on the analysis of steel beams using NSCP 2015, covering section classification, the determination of nominal flexural strength for a compact section, and verification of the available design strength against the required flexural strength.",
    formulas: [
      {
        name: "Required Flexural Strength",
        equation: "$M_u \\leq \\phi_b M_n$",
        note: "$M_u$ = factored moment in $\\text{N}\\cdot\\text{mm}$; $\\phi_b M_n$ = design flexural strength in $\\text{N}\\cdot\\text{mm}$; $\\phi_b = 0.90$."
      },
      {
        name: "Elastic Section Modulus",
        equation: "$S_x = \\dfrac{I_x}{c}$",
        note: "$S_x$ in $\\text{mm}^3$; $I_x$ in $\\text{mm}^4$; $c$ = distance from neutral axis to extreme fiber in $\\text{mm}$."
      },
      {
        name: "Flexural Stress Check",
        equation: "$f_b = \\dfrac{M}{S_x} \\leq F_b$",
        note: "$f_b$ in $\\text{MPa}$; $M$ in $\\text{N}\\cdot\\text{mm}$; $S_x$ in $\\text{mm}^3$; $F_b$ = allowable flexural stress in $\\text{MPa}$ where allowable-stress design is used."
      }
    ]
  },
  {
    id: "stl-10",
    course: "steel",
    moduleNumber: "Beams",
    title: "Analysis of Beams — Sample Problem 2",
    youtubeId: "ewWoly4_OcE",
    description:
      "Presents a second worked sample problem on the analysis of steel beams using NSCP 2015, including the evaluation of lateral-torsional buckling, calculation of limiting unbraced lengths, determination of the moment gradient factor, and selection of the governing flexural strength for a beam with given bracing conditions.",
    formulas: [
      {
        name: "Moment Gradient Factor",
        equation: "$C_b = \\dfrac{12.5 M_{max}}{2.5M_{max} + 3M_A + 4M_B + 3M_C} \\leq 3.0$",
        note: "$M_{max}$ = absolute maximum moment in the unbraced segment in $\\text{N}\\cdot\\text{mm}$; $M_A$, $M_B$, $M_C$ = moments at quarter, midpoint, and three-quarter points in $\\text{N}\\cdot\\text{mm}$."
      }
    ]
  },
  {
    id: "stl-11",
    course: "steel",
    moduleNumber: "Beams",
    title: "Design of Beams — Shear and Deflection",
    youtubeId: "zhXtEiSHUhA",
    description:
      "Covers the design of steel beams using NSCP 2015, including flexural proportioning, shear strength verification, and deflection checks. Applies limit state equations for shear yielding and rupture, computes beam deflection under service loads, and compares the result with serviceability deflection limits.",
    formulas: [
      {
        name: "Required Section Modulus",
        equation: "$S_{req} = \\dfrac{M_u}{\\phi_b F_y}$",
        note: "$S_{req}$ in $\\text{mm}^3$; $M_u$ in $\\text{N}\\cdot\\text{mm}$; $\\phi_b = 0.90$; $F_y$ in $\\text{MPa}$. Applicable to compact sections with adequate lateral bracing."
      },
      {
        name: "Beam Shear Stress",
        equation: "$f_v = \\dfrac{V}{A_w}$",
        note: "$f_v$ in $\\text{MPa}$; $V$ = shear force in $\\text{N}$; $A_w = d t_w$ = web area in $\\text{mm}^2$; $d$ = overall depth in $\\text{mm}$; $t_w$ = web thickness in $\\text{mm}$."
      },
      {
        name: "Nominal Shear Strength",
        equation: "$V_n = 0.6 F_y A_w C_v$",
        note: "$V_n$ in $\\text{N}$; $F_y$ in $\\text{MPa}$; $A_w$ in $\\text{mm}^2$; $C_v$ = web shear buckling coefficient (1.0 for compact webs)."
      },
      {
        name: "Design Shear Strength (LRFD)",
        equation: "$\\phi_v V_n = 1.0 V_n$",
        note: "$\\phi_v V_n$ in $\\text{N}$; $\\phi_v = 1.0$ for shear yielding per NSCP 2015/AISC 360."
      },
      {
        name: "Beam Deflection — Uniformly Distributed Load",
        equation: "$\\delta_{max} = \\dfrac{5 w L^4}{384 E I}$",
        note: "$\\delta_{max}$ in $\\text{mm}$; $w$ = service uniform load in $\\text{N}/\\text{mm}$; $L$ = span in $\\text{mm}$; $E = 200{,}000\\text{ MPa}$; $I$ in $\\text{mm}^4$."
      },
      {
        name: "Beam Deflection — Concentrated Load at Midspan",
        equation: "$\\delta_{max} = \\dfrac{P L^3}{48 E I}$",
        note: "$\\delta_{max}$ in $\\text{mm}$; $P$ = service point load in $\\text{N}$; $L$ in $\\text{mm}$; $E$ in $\\text{MPa}$; $I$ in $\\text{mm}^4$."
      },
      {
        name: "Serviceability Deflection Limit",
        equation: "$\\delta_{allow} = \\dfrac{L}{360} \\quad \\text{or} \\quad \\dfrac{L}{240}$",
        note: "$\\delta_{allow}$ in $\\text{mm}$; $L$ = span in $\\text{mm}$. Use $L/360$ where deflections may affect nonstructural elements and $L/240$ for typical roof or floor beams, per NSCP 2015."
      }
    ]
  },
  {
    id: "stl-12",
    course: "steel",
    moduleNumber: "Base Plates",
    title: "Design of Base Plates — Concepts",
    youtubeId: "iHbHzZmpPDk",
    description:
      "Introduces the concepts and design of steel column base plates using NSCP 2015, covering the bearing strength of the concrete foundation, required plate area and dimensions, plate thickness for cantilever bending, and the treatment of axial load and moment transfer through the base plate.",
    formulas: [
      {
        name: "Design Bearing Strength of Concrete Foundation",
        equation: "$\\phi_c P_p = \\phi_c 0.85 f'_c A_1 \\sqrt{\\dfrac{A_2}{A_1}} \\leq \\phi_c 0.85 f'_c A_1 (2)$",
        note: "$\\phi_c P_p$ in $\\text{N}$; $\\phi_c = 0.65$ for bearing on concrete; $f'_c$ = concrete compressive strength in $\\text{MPa}$; $A_1$ = base plate area in $\\text{mm}^2$; $A_2$ = maximum supporting area in $\\text{mm}^2$; $\\sqrt{A_2/A_1} \\leq 2$."
      },
      {
        name: "Required Base Plate Area",
        equation: "$A_{1,req} = \\dfrac{P_u}{q_{max}}$",
        note: "$A_{1,req}$ in $\\text{mm}^2$; $P_u$ = factored axial load in $\\text{N}$; $q_{max}$ = design bearing pressure in $\\text{MPa}$."
      },
      {
        name: "Bearing Pressure under Axial Load and Moment",
        equation: "$q_{max,min} = \\dfrac{P}{A} \\pm \\dfrac{M}{S}$",
        note: "$q_{max,min}$ in $\\text{MPa}$; $P$ in $\\text{N}$; $A$ = base plate area in $\\text{mm}^2$; $M$ in $\\text{N}\\cdot\\text{mm}$; $S$ = elastic section modulus of the base plate area in $\\text{mm}^3$."
      },
      {
        name: "Plate Thickness for Cantilever Bending",
        equation: "$t_p = \\sqrt{\\dfrac{4 M_{pl}}{\\phi_b F_y}}$",
        note: "$t_p$ in $\\text{mm}$; $M_{pl} = \\dfrac{q l^2}{2}$ = cantilever moment per unit width in $(\\text{N}\\cdot\\text{mm})/\\text{mm}$; $q$ in $\\text{MPa}$; $l$ = cantilever projection in $\\text{mm}$; $\\phi_b = 0.90$; $F_y$ in $\\text{MPa}$."
      },
      {
        name: "Anchor Rod Tension from Moment",
        equation: "$T_u = \\dfrac{M_u}{d} - \\dfrac{P_u}{2}$",
        note: "$T_u$ in $\\text{N}$; $M_u$ in $\\text{N}\\cdot\\text{mm}$; $d$ = distance between anchor rods in $\\text{mm}$; $P_u$ in $\\text{N}$. Use when the base plate is subjected to axial compression plus moment."
      }
    ]
  },

  // ==========================================
  // COURSE 3: HYDRAULICS
  // ==========================================
  {
    id: "hyd-01",
    course: "hydraulics",
    moduleNumber: "Chapter 1",
    title: "Properties of Fluids Part I",
    youtubeId: "MMxUz22bzxk",
    description:
      "Introduces fluid mechanics branches (hydrostatics, kinematics, and fluid dynamics), physical quantities, SI/English units, dimensional homogeneity, problem-solving habits, and core fluid properties including density, unit weight, specific gravity, ideal gas behavior, bulk modulus of elasticity, viscosity, and capillarity.",
    formulas: [
      {
        name: "Mass Density",
        equation: "$\\rho = \\dfrac{m}{V}$",
        note: "$\\rho$ in $\\text{kg}/\\text{m}^3$ (standard water $\\approx 1,000\\text{ kg}/\\text{m}^3$), mass $m$ in $\\text{kg}$, and volume $V$ in $\\text{m}^3$."
      },
      {
        name: "Specific Weight (Unit Weight)",
        equation: "$\\gamma = \\dfrac{W}{V} = \\rho g$",
        note: "$\\gamma$ in $\\text{N}/\\text{m}^3$ or $\\text{kN}/\\text{m}^3$ (standard water $\\approx 9,810\\text{ N}/\\text{m}^3 = 9.81\\text{ kN}/\\text{m}^3$), weight $W$ in $\\text{N}$ or $\\text{kN}$, and $g \\approx 9.81\\text{ m}/\\text{s}^2$."
      },
      {
        name: "Specific Gravity",
        equation: "$SG = \\dfrac{\\rho}{\\rho_w} = \\dfrac{\\gamma}{\\gamma_w}$",
        note: "Dimensionless ratio relative to pure water ($SG = 1.00$ for water, $\\approx 1.03$ for seawater, and $\\approx 13.55$ for mercury as noted in the lecture)."
      },
      {
        name: "Bulk Modulus of Elasticity",
        equation: "$E_v = -\\dfrac{\\Delta p}{\\Delta V / V}$",
        note: "$E_v$ and pressure change $\\Delta p$ in $\\text{Pa}$ ($\\text{N}/\\text{m}^2$), with volume change $\\Delta V$ and original volume $V$ in $\\text{m}^3$."
      },
      {
        name: "Kinematic Viscosity",
        equation: "$\\nu = \\dfrac{\\mu}{\\rho}$",
        note: "$\\nu$ in $\\text{m}^2/\\text{s}$, dynamic viscosity $\\mu$ in $\\text{N}\\cdot\\text{s}/\\text{m}^2$ ($\\text{Pa}\\cdot\\text{s}$), and density $\\rho$ in $\\text{kg}/\\text{m}^3$."
      },
      {
        name: "Capillary Rise / Depression",
        equation: "$h = \\dfrac{4 \\sigma \\cos\\theta}{\\gamma d}$",
        note: "$h$ and tube diameter $d$ in $\\text{m}$, surface tension $\\sigma$ in $\\text{N}/\\text{m}$, contact angle $\\theta$ ($\\theta = 0^\\circ$ for water), and unit weight $\\gamma$ in $\\text{N}/\\text{m}^3$."
      }
    ]
  },
  {
    id: "hyd-02",
    course: "hydraulics",
    moduleNumber: "Chapter 1",
    title: "Properties of Fluids Part II",
    youtubeId: "9eOW2m8SxlQ",
    description:
      "Presents worked sample problems on fluid properties, applying the density, specific weight, specific gravity, viscosity, bulk modulus, and capillarity formulas to solve for unknown fluid quantities. Covers unit conversions, interpretation of specific gravity values for common fluids, and verification of computed properties against standard reference values.",
    formulas: [
      {
        name: "Dynamic Viscosity",
        equation: "$\\tau = \\mu \\dfrac{dv}{dy}$",
        note: "$\\tau$ = shear stress in $\\text{Pa}$ ($\\text{N}/\\text{m}^2$); $\\mu$ = dynamic viscosity in $\\text{Pa}\\cdot\\text{s}$ ($\\text{N}\\cdot\\text{s}/\\text{m}^2$); $dv/dy$ = velocity gradient in $1/\\text{s}$."
      }
    ]
  },
  {
    id: "hyd-03",
    course: "hydraulics",
    moduleNumber: "Chapter 2",
    title: "Static Pressure Variations Part 1",
    youtubeId: "_dLMtbY2YhM",
    description:
      "Introduces static pressure variations in fluids, covering hydrostatic equilibrium, Pascal's Law, and the variation of pressure with depth. Explains the relationship between absolute and gage pressure, pressure head, and the use of barometers to measure atmospheric pressure.",
    formulas: [
      {
        name: "Hydrostatic Pressure",
        equation: "$p = \\gamma h$",
        note: "$p$ in $\\text{Pa}$ ($\\text{N}/\\text{m}^2$); $\\gamma$ = unit weight of fluid in $\\text{N}/\\text{m}^3$; $h$ = depth below free surface in $\\text{m}$."
      },
      {
        name: "Pressure Variation with Depth",
        equation: "$\\Delta p = \\gamma \\Delta h$",
        note: "$\\Delta p$ in $\\text{Pa}$; $\\Delta h$ = change in elevation in $\\text{m}$; pressure increases with depth and decreases with elevation."
      },
      {
        name: "Absolute and Gage Pressure",
        equation: "$p_{abs} = p_{gage} + p_{atm}$",
        note: "All pressures in $\\text{Pa}$ or $\\text{kPa}$; $p_{atm} \\approx 101.325\\text{ kPa}$ at standard conditions."
      },
      {
        name: "Pressure Head",
        equation: "$h = \\dfrac{p}{\\gamma}$",
        note: "$h$ in $\\text{m}$; $p$ in $\\text{Pa}$; $\\gamma$ in $\\text{N}/\\text{m}^3$. Expresses pressure as an equivalent column height of fluid."
      },
      {
        name: "Pascal's Law",
        equation: "$p_1 = p_2$",
        note: "Pressure applied to an enclosed fluid is transmitted undiminished to every portion of the fluid and the walls of the container."
      },
      {
        name: "Hydrostatic Equilibrium (Differential Form)",
        equation: "$\\dfrac{dp}{dz} = -\\rho g$",
        note: "$p$ in $\\text{Pa}$; $z$ = elevation in $\\text{m}$; $\\rho$ in $\\text{kg}/\\text{m}^3$; $g \\approx 9.81\\text{ m}/\\text{s}^2$. The negative sign indicates pressure decreases with increasing elevation."
      },
      {
        name: "Barometric Pressure",
        equation: "$p_{atm} = \\gamma h$",
        note: "$p_{atm}$ in $\\text{Pa}$; $\\gamma$ = unit weight of barometer fluid (mercury $\\approx 133.3\\text{ kN}/\\text{m}^3$) in $\\text{N}/\\text{m}^3$; $h$ = height of fluid column in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-04",
    course: "hydraulics",
    moduleNumber: "Chapter 2",
    title: "Static Pressure Variations Part 2 — Manometers",
    youtubeId: "PB-_zXdCpUA",
    description:
      "Covers the analysis of manometers for measuring pressure, including simple, differential, and inclined manometers. Applies the manometer equation to determine pressure differences between points in a fluid system and explains the role of manometric fluid specific gravity in pressure measurement.",
    formulas: [
      {
        name: "Manometer Equation (General)",
        equation: "$p_A + \\sum \\gamma_i h_i = p_B$",
        note: "$p_A$ and $p_B$ in $\\text{Pa}$; $\\gamma_i$ in $\\text{N}/\\text{m}^3$; $h_i$ in $\\text{m}$. Add terms for downward pressure increase and subtract for upward pressure decrease along the continuous fluid path."
      },
      {
        name: "Simple U-Tube Manometer",
        equation: "$p_A + \\gamma_1 h_1 - \\gamma_2 h_2 = p_B$",
        note: "$p_A$ and $p_B$ in $\\text{Pa}$; $\\gamma_1$ and $\\gamma_2$ in $\\text{N}/\\text{m}^3$; $h_1$ and $h_2$ in $\\text{m}$. Use the same reference elevation when tracing between the two points."
      },
      {
        name: "Differential Manometer",
        equation: "$\\Delta p = (\\gamma_{man} - \\gamma_{fluid}) h$",
        note: "$\\Delta p$ in $\\text{Pa}$; $\\gamma_{man}$ = unit weight of manometric fluid in $\\text{N}/\\text{m}^3$; $\\gamma_{fluid}$ = unit weight of flowing fluid in $\\text{N}/\\text{m}^3$; $h$ = manometer deflection in $\\text{m}$."
      },
      {
        name: "Inclined Manometer",
        equation: "$p = \\gamma L \\sin\\theta$",
        note: "$p$ in $\\text{Pa}$; $\\gamma$ in $\\text{N}/\\text{m}^3$; $L$ = length along the inclined tube in $\\text{m}$; $\\theta$ = angle of inclination from the horizontal."
      },
      {
        name: "Piezometer",
        equation: "$p = \\gamma h$",
        note: "$p$ in $\\text{Pa}$; $\\gamma$ in $\\text{N}/\\text{m}^3$; $h$ = height of liquid column in $\\text{m}$. Suitable for measuring positive gage pressure in liquids."
      }
    ]
  },
  {
    id: "hyd-05",
    course: "hydraulics",
    moduleNumber: "Chapter 2",
    title: "Static Pressure Variations Part 3 — Manometers",
    youtubeId: "d6fLEBPiJZ8",
    description:
      "Presents worked sample problems on manometers, applying the manometer equation to multi-fluid systems and differential manometer configurations. Covers step-by-step pressure tracing through connected tubes and verification of computed pressure differences between points in a fluid system.",
    formulas: [
      {
        name: "Pressure Difference",
        equation: "$\\Delta p = p_A - p_B$",
        note: "$\\Delta p$ in $\\text{Pa}$; positive value indicates higher pressure at point $A$."
      }
    ]
  },
  {
    id: "hyd-06",
    course: "hydraulics",
    moduleNumber: "Chapter 2",
    title: "Static Pressure Variations Part 4",
    youtubeId: "xiVP8rEj6hE",
    description:
      "Presents additional worked sample problems on manometers, applying the manometer equation to multi-fluid systems, differential manometers, and inclined manometer configurations. Covers step-by-step pressure tracing through connected tubes, identification of manometric versus flowing fluid densities, and verification of computed pressure differences between points in a fluid system.",
    formulas: []
  },
  {
    id: "hyd-07",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Surfaces Part 1",
    youtubeId: "9sH8VccJSEA",
    description:
      "Introduces the concept of hydrostatic force on plane and curved surfaces, covering the derivation of the total force formula and the location of the center of pressure. Explains the horizontal and vertical components of force on curved surfaces and the direction of the resultant force.",
    formulas: [
      {
        name: "Total Hydrostatic Force on a Plane Surface",
        equation: "$F = \\gamma \\bar{h} A$",
        note: "$F$ in $\\text{N}$; $\\gamma$ = unit weight of fluid in $\\text{N}/\\text{m}^3$; $\\bar{h}$ = depth from free surface to the centroid of the area in $\\text{m}$; $A$ = submerged area in $\\text{m}^2$."
      },
      {
        name: "Center of Pressure — Inclined Plane Surface",
        equation: "$y_p = \\bar{y} + \\dfrac{I_{cg}}{A \\bar{y}}$",
        note: "$y_p$ and $\\bar{y}$ in $\\text{m}$ measured along the incline from the free surface to the center of pressure and centroid respectively; $I_{cg}$ = moment of inertia about the centroidal axis parallel to the free surface in $\\text{m}^4$; $A$ in $\\text{m}^2$."
      },
      {
        name: "Center of Pressure — Vertical Plane Surface",
        equation: "$h_p = \\bar{h} + \\dfrac{I_{cg}}{A \\bar{h}}$",
        note: "$h_p$ and $\\bar{h}$ in $\\text{m}$; $I_{cg}$ in $\\text{m}^4$; $A$ in $\\text{m}^2$. The center of pressure is always below the centroid."
      },
      {
        name: "Horizontal Component on a Curved Surface",
        equation: "$F_H = \\gamma \\bar{h} A_v$",
        note: "$F_H$ in $\\text{N}$; $A_v$ = vertical projection of the curved surface in $\\text{m}^2$; $\\bar{h}$ = depth to the centroid of the projected area in $\\text{m}$."
      },
      {
        name: "Vertical Component on a Curved Surface",
        equation: "$F_V = \\gamma V$",
        note: "$F_V$ in $\\text{N}$; $V$ = volume of real or imaginary liquid directly above the curved surface in $\\text{m}^3$; $\\gamma$ in $\\text{N}/\\text{m}^3$."
      },
      {
        name: "Resultant Hydrostatic Force",
        equation: "$F_R = \\sqrt{F_H^2 + F_V^2}$",
        note: "$F_R$, $F_H$, and $F_V$ in $\\text{N}$."
      },
      {
        name: "Direction of Resultant Force",
        equation: "$\\theta = \\tan^{-1}\\left(\\dfrac{F_V}{F_H}\\right)$",
        note: "$\\theta$ in degrees measured from the horizontal; the resultant acts through the center of curvature for a circular arc."
      },
      {
        name: "Moment of Inertia — Rectangle",
        equation: "$I_{cg} = \\dfrac{b h^3}{12}$",
        note: "$I_{cg}$ in $\\text{m}^4$; $b$ = base width in $\\text{m}$; $h$ = height in $\\text{m}$, with the axis passing through the centroid parallel to $b$."
      },
      {
        name: "Moment of Inertia — Circle",
        equation: "$I_{cg} = \\dfrac{\\pi d^4}{64}$",
        note: "$I_{cg}$ in $\\text{m}^4$; $d$ = diameter in $\\text{m}$; the axis passes through the center."
      }
    ]
  },
  {
    id: "hyd-08",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Surfaces Part 2",
    youtubeId: "c0Nhu2hwaIA",
    description: "Solves sample problems on hydrostatic forces acting on plane submerged surfaces, covering resultant force magnitude via unit weight, centroidal depth, and area, eccentricity and center-of-pressure location with proper reference benchmarks, inclined plates, hinged flood gates with moment equilibrium including gate weight, and support reactions.",
    formulas: [
      {
        name: "Eccentricity of Center of Pressure",
        equation: "$e = \\dfrac{I_g}{A \\bar{y}}$",
        note: "$e$ in $\\text{m}$ measured from the centroid to the center of pressure along the plane, centroidal moment of inertia $I_g$ in $\\text{m}^4$, area $A$ in $\\text{m}^2$, and inclined centroidal depth $\\bar{y}$ in $\\text{m}$."
      },
      {
        name: "Inclined Depth and Vertical Depth Relation",
        equation: "$\\bar{h} = \\bar{y} \\sin\\theta$",
        note: "$\\bar{h}$ and $\\bar{y}$ in $\\text{m}$, and $\\theta$ is the inclination angle of the plane relative to the liquid surface or horizontal."
      },
      {
        name: "Rotational Equilibrium About a Hinge",
        equation: "$\\sum M_{\\text{hinge}} = 0$",
        note: "Sum moments in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{m}$ about the hinge using perpendicular moment arms for hydrostatic force, gate weight, and restraining forces."
      }
    ]
  },
  {
    id: "hyd-09",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Surfaces Part 3",
    youtubeId: "ADNTtcW51Uo",
    description: "Continues worked problems on plane and curved submerged surfaces, solving for seawater hydrostatic force, smooth-wall and pinned-hinge reactions, horizontal and vertical components on quarter-circular and cylindrical curved gates, composite area centroids via Varignon's theorem, and moment equilibrium about the circle center.",
    formulas: [
      {
        name: "Varignon's Theorem for Composite Centroid",
        equation: "$\\bar{x} = \\dfrac{\\sum (A_i x_i)}{\\sum A_i}$",
        note: "$\\bar{x}$ and sub-area centroid distances $x_i$ in $\\text{m}$ from a common reference axis, with sub-areas $A_i$ in $\\text{m}^2$."
      }
    ]
  },
  {
    id: "hyd-10",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force in a Plane surface with two layers of fluids",
    youtubeId: "7QMJztMDu8g",
    description: "Determines the combined resultant hydrostatic force and its vertical location from the tank top on a vertical plane wall holding layered oil above water. Covers pressure head conversion to an equivalent water head, individual layer forces and centers of pressure, and Varignon's theorem for the combined resultant.",
    formulas: [
      {
        name: "Equivalent Liquid Pressure Head",
        equation: "$\\gamma_A h_A = \\gamma_B h_B$",
        note: "$\\gamma_A$ and $\\gamma_B$ in $\\text{kN}/\\text{m}^3$ or $\\text{N}/\\text{m}^3$ (or proportional densities $\\rho$ / specific gravities $SG$), and heights $h_A, h_B$ in $\\text{m}$."
      },
      {
        name: "Resultant Force and Line of Action (Varignon's Theorem)",
        equation: "$F_R = F_1 + F_2, \\qquad y_p = \\dfrac{F_1 d_1 + F_2 d_2}{F_1 + F_2}$",
        note: "$F_1, F_2, F_R$ in $\\text{kN}$ or $\\text{N}$, and distances $d_1, d_2, y_p$ in $\\text{m}$ measured from the top reference."
      }
    ]
  },
  {
    id: "hyd-11",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force in an Inclined Surface Sample Problem ",
    youtubeId: "JcvPxMKOR0c",
    description: "Solves a static equilibrium problem for a uniform submerged swamp gate of given mass, width, and water depth to determine the equilibrium inclination angle theta. Demonstrates expressing hydrostatic force, moment arm, and gate weight moment in terms of theta and verifying root validity against gate geometry.",
    formulas: [
      {
        name: "Gate Weight Force",
        equation: "$W = m g$",
        note: "$W$ in $\\text{N}$ or $\\text{kN}$ ($1\\text{ kN} = 1,000\\text{ N}$), mass $m$ in $\\text{kg}$ or $\\text{Mg}$ ($1\\text{ Mg} = 1,000\\text{ kg}$), and $g = 9.81\\text{ m}/\\text{s}^2$."
      }
    ]
  },
  {
    id: "hyd-12",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Curve Surfaces Problem 1",
    youtubeId: "sSqnBTKjkNs",
    description: "Solves curved-surface hydrostatic force problems per unit length for a submerged cylinder and a radial tainter gate. Covers canceling equal-and-opposite horizontal projections, partitioning combined fluid-above and fluid-below volumes into elementary shapes, and computing resultant force magnitude.",
    formulas: [
      {
        name: "Circular Sector Area",
        equation: "$A_{\\text{sector}} = \\dfrac{\\alpha}{360^\\circ} \\pi R^2$",
        note: "$A_{\\text{sector}}$ in $\\text{m}^2$, included central angle $\\alpha$ in degrees, and radius $R$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-13",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Curve Surfaces Problem 2",
    youtubeId: "YhNMKbruraY",
    description: "Solves for the horizontal and vertical hydrostatic force components per meter of length on a submerged cylinder exposed to water above and below. Demonstrates horizontal projection cancellation on symmetric opposing faces, combining case-2 and case-3 fluid areas, and summing elementary areas to find vertical force.",
    formulas: [
      {
        name: "Composite Area Summation",
        equation: "$A_{\\text{total}} = \\sum A_i$",
        note: "$A_{\\text{total}}$ and component areas $A_i$ (semicircle, triangle, rectangle) in $\\text{m}^2$."
      }
    ]
  },
  {
    id: "hyd-14",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Curve Surfaces Problem 3",
    youtubeId: "7jmHO9EYvDs",
    description: "Solves a curved-surface gate problem involving a submerged semicircular plate with water above and below to find resultant hydrostatic force, hinge reaction, and smooth-support reaction. Covers net vertical force from overlapping fluid volumes, horizontal projection force, centroidal moment arms, and planar equilibrium.",
    formulas: [
      {
        name: "Semicircle Centroidal Offset",
        equation: "$\\bar{x} = \\dfrac{4 R}{3 \\pi}$",
        note: "$\\bar{x}$ in $\\text{m}$ measured from the diametral base of a semicircle of radius $R$ in $\\text{m}$."
      },
      {
        name: "Static Equilibrium Equations",
        equation: "$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Forces in $\\text{kN}$ or $\\text{N}$ and moments in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{m}$ applied to the free-body diagram of the gate."
      }
    ]
  },
  {
    id: "hyd-15",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Curve Surfaces Problem 4",
    youtubeId: "htJ8OVWWCZM",
    description: "Analyzes a submerged quarter-circular gate pinned at one end and resting on a smooth support to determine resultant hydrostatic force and pin support reaction. Covers horizontal projection area, spandrel volume via square minus quarter-circle area, composite centroid from Varignon's theorem, and equilibrium equations.",
    formulas: [
      {
        name: "Composite Centroid (Difference of Areas)",
        equation: "$A_{\\text{net}} \\bar{x} = A_1 x_1 - A_2 x_2$",
        note: "$A_{\\text{net}}, A_1, A_2$ in $\\text{m}^2$, and centroidal distances $\\bar{x}, x_1, x_2$ in $\\text{m}$ measured from a common reference line."
      },
      {
        name: "Resultant Pin Reaction Magnitude",
        equation: "$R_A = \\sqrt{A_x^2 + A_y^2}$",
        note: "$R_A$, horizontal component $A_x$, and vertical component $A_y$ in $\\text{kN}$ or $\\text{N}$."
      }
    ]
  },
  {
    id: "hyd-16",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Analysis of Gravity Dams Part 1",
    youtubeId: "Wt9jhcHX0Rc",
    description: "Introduces gravity dam stability analysis under hydrostatic, self-weight, and uplift forces, covering heel and toe conventions, horizontal and vertical resultant reactions, resultant location via Varignon's theorem, factors of safety against sliding and overturning, and foundation unit pressure for middle-third versus outside-middle-third cases.",
    formulas: [
      {
        name: "Hydrostatic Force on Dam Face",
        equation: "$F_H = \\gamma_w \\bar{h} A$",
        note: "$F_H$ in $\\text{kN}$ or $\\text{N}$, $\\gamma_w$ in $\\text{kN/m}^3$ or $\\text{N/m}^3$ ($9.81\\text{ kN/m}^3$ for water), $\\bar{h}$ in $\\text{m}$ from water surface to area centroid, and area $A$ in $\\text{m}^2$ per unit length ($1\\text{ m}$ width)."
      },
      {
        name: "Self-Weight of Dam Section",
        equation: "$W = \\gamma_c V$",
        note: "$W$ in $\\text{kN}$ or $\\text{N}$, concrete unit weight $\\gamma_c$ in $\\text{kN/m}^3$ or $\\text{N/m}^3$ (commonly $23.5\\text{ kN/m}^3$ to $24\\text{ kN/m}^3$), and volume $V$ in $\\text{m}^3$ per unit width."
      },
      {
        name: "Resultant Location from Toe",
        equation: "$\\bar{x} = \\dfrac{RM - OM}{R_Y}$",
        note: "$\\bar{x}$ in $\\text{m}$ measured from the toe, righting moment $RM$ and overturning moment $OM$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{m}$, and vertical resultant $R_Y$ in $\\text{kN}$ or $\\text{N}$."
      },
      {
        name: "Factor of Safety Against Sliding",
        equation: "$FS_{\\text{sliding}} = \\dfrac{\\mu R_Y}{R_X}$",
        note: "Dimensionless ratio; $\\mu$ is coefficient of static friction, $R_Y$ is vertical resultant in $\\text{kN}$ or $\\text{N}$, and $R_X$ is horizontal resultant in $\\text{kN}$ or $\\text{N}$."
      },
      {
        name: "Factor of Safety Against Overturning",
        equation: "$FS_{\\text{overturning}} = \\dfrac{RM}{OM}$",
        note: "Dimensionless ratio of stabilizing righting moment $RM$ to destabilizing overturning moment $OM$ about the toe (in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{m}$)."
      },
      {
        name: "Eccentricity & Middle-Third Foundation Pressure (Case 1)",
        equation: "$e = \\left| \\dfrac{b}{2} - \\bar{x} \\right|, \\qquad q = \\dfrac{R_Y}{b}\\left(1 \\pm \\dfrac{6e}{b}\\right)$",
        note: "Applies when $e \\leq b/6$ (trapezoidal distribution); $e$ and base width $b$ in $\\text{m}$, $R_Y$ in $\\text{kN}$, and $q$ in $\\text{kPa}$ ($\\text{kN/m}^2$)."
      },
      {
        name: "Triangular Foundation Pressure (Case 2)",
        equation: "$q_{\\max} = \\dfrac{2 R_Y}{3 \\bar{x}}$",
        note: "Applies when $e > b/6$ (triangular distribution with zero pressure over part of the base); $R_Y$ in $\\text{kN}$, $\\bar{x}$ in $\\text{m}$ measured from the toe, and $q_{\\max}$ in $\\text{kPa}$ ($\\text{kN/m}^2$)."
      }
    ]
  }
  ,{
    id: "hyd-17",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Analysis of Gravity Dams Part 2",
    youtubeId: "n2nJYLBGKlg",
    description: "Solves a worked sample problem for a triangular gravity dam with a vertical upstream face, water flush with the top, given concrete density and base friction coefficient, determining horizontal water force, dam weight, resultant position and eccentricity, factors of safety against sliding and overturning, and Case 1 foundation pressures.",
    formulas: []
  },
  {
    id: "hyd-18",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 1",
    youtubeId: "lpZilyI1Xhw",
    description: "Introduces Archimedes' principle and the equilibrium of floating and submerged bodies in fluids, distinguishing downward weight from upward buoyant force, relating displaced fluid volume to submerged volume, and establishing how buoyant force governs depth of flotation and immersion.",
    formulas: [
      {
        name: "Buoyant Force",
        equation: "$F_B = \\gamma_f V_{\\text{sub}}$",
        note: "$F_B$ in $\\text{kN}$ or $\\text{N}$, fluid specific weight $\\gamma_f$ in $\\text{kN/m}^3$ or $\\text{N/m}^3$, and submerged or displaced fluid volume $V_{\\text{sub}}$ in $\\text{m}^3$."
      },
      {
        name: "Weight of Body",
        equation: "$W = \\gamma_b V_b = \\rho_b g V_b$",
        note: "$W$ in $\\text{kN}$ or $\\text{N}$, body unit weight $\\gamma_b$ in $\\text{kN/m}^3$ or $\\text{N/m}^3$, density $\\rho_b$ in $\\text{kg/m}^3$, $g = 9.81\\text{ m/s}^2$, and total body volume $V_b$ in $\\text{m}^3$."
      },
      {
        name: "Vertical Equilibrium for Floating Body",
        equation: "$\\sum F_y = 0 \\implies F_B = W$",
        note: "Upward buoyant force $F_B$ balances downward weight $W$ in $\\text{kN}$ or $\\text{N}$ when a body floats in static equilibrium."
      }
    ]
  },
  {
    id: "hyd-19",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 2",
    youtubeId: "9BfZSQw_ut8",
    description: "Analyzes a flat-bottom container carrying a steel block to determine equilibrium floating depth in two configurations: with the block resting inside the container and with the block suspended beneath it so both container and steel experience buoyancy.",
    formulas: [
      {
        name: "Volume from Weight and Unit Weight",
        equation: "$V = \\dfrac{W}{\\gamma}$",
        note: "$V$ in $\\text{m}^3$, weight $W$ in $\\text{kN}$ or $\\text{N}$, and material unit weight $\\gamma$ in $\\text{kN/m}^3$ or $\\text{N/m}^3$."
      }
    ]
  },
  {
    id: "hyd-20",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 3",
    youtubeId: "a6a1g-WCbaA",
    description: "Determines the total height, specific gravity, and weight of a prismatic wooden block floating in water and in a second liquid of known specific gravity from the measured heights projecting above each liquid surface.",
    formulas: [
      {
        name: "Floating Equilibrium in a Liquid",
        equation: "$SG_b \\gamma_w A h = SG_f \\gamma_w A (h - h_{\\text{proj}})$",
        note: "$SG_b$ and $SG_f$ are dimensionless specific gravities of block and fluid, $\\gamma_w = 9.81\\text{ kN/m}^3$, plan area $A$ in $\\text{m}^2$, total height $h$ in $\\text{m}$, and protruding height $h_{\\text{proj}}$ in $\\text{m}$."
      },
      {
        name: "Specific Gravity from Flotation Depth Ratio",
        equation: "$SG_b = SG_f \\left(1 - \\dfrac{h_{\\text{proj}}}{h}\\right)$",
        note: "Dimensionless specific gravity $SG_b$ of a floating uniform prism with total height $h$ in $\\text{m}$ and height above fluid surface $h_{\\text{proj}}$ in $\\text{m}$ ($SG_f = 1.00$ for water)."
      }
    ]
  },
  {
    id: "hyd-21",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 4",
    youtubeId: "uH1wA2EINCE",
    description: "Solves buoyancy problems involving a block floating across two immiscible liquid layers and an inclined wooden beam hinged at one end in water, applying vertical force equilibrium and moment equilibrium about the hinge to find submerged depth and inclination angle.",
    formulas: [
      {
        name: "Multi-Layer Buoyant Force Equilibrium",
        equation: "$W = \\sum (\\gamma_i V_{\\text{sub},i})$",
        note: "$W$ in $\\text{kN}$ or $\\text{N}$, $\\gamma_i = SG_i \\gamma_w$ in $\\text{kN/m}^3$ or $\\text{N/m}^3$ for each liquid layer $i$, and $V_{\\text{sub},i}$ in $\\text{m}^3$ is the volume submerged in layer $i$."
      },
      {
        name: "Inclined Geometry Relation",
        equation: "$\\sin\\theta = \\dfrac{h_{\\text{hinge}}}{L - x}$",
        note: "$\\theta$ is inclination angle, $h_{\\text{hinge}}$ is vertical height from water surface to hinge in $\\text{m}$, $L$ is beam length in $\\text{m}$, and $x$ is submerged length along the beam in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-22",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 5",
    youtubeId: "H2f79AY9VMQ",
    description: "Analyzes a solid cylinder submerged or floating in a cylindrical container of liquid where immersing the body raises the liquid surface elevation, solving for the resulting liquid height and submerged depth from force balance and volume displacement.",
    formulas: [
      {
        name: "Liquid Level Rise in Confined Container",
        equation: "$\\Delta h = \\dfrac{V_{\\text{sub}}}{A_{\\text{tank}} - A_{\\text{body}}}$",
        note: "$\\Delta h$ is liquid surface rise in $\\text{m}$ or $\\text{mm}$, $V_{\\text{sub}}$ is submerged volume in $\\text{m}^3$ or $\\text{mm}^3$, and $A_{\\text{tank}}, A_{\\text{body}}$ are horizontal cross-sectional areas in $\\text{m}^2$ or $\\text{mm}^2$."
      }
    ]
  },
  {
    id: "hyd-23",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 6",
    youtubeId: "8C4LzB0aiUs",
    description: "Calculates the submerged depth of a horizontal cylindrical log floating in water from its diameter, length, and specific gravity by equating weight to buoyant force, solving for the circular segment area and central angle, and applying right-triangle trigonometry.",
    formulas: [
      {
        name: "Horizontal Cylinder Flotation Balance",
        equation: "$SG_b \\gamma_w \\left(\\dfrac{\\pi D^2}{4}\\right) L = \\gamma_w A_{\\text{sub}} L$",
        note: "$SG_b$ is dimensionless specific gravity of the log, $\\gamma_w = 9.81\\text{ kN/m}^3$, diameter $D$ and length $L$ in $\\text{m}$, and submerged cross-sectional area $A_{\\text{sub}}$ in $\\text{m}^2$."
      },
      {
        name: "Circular Sector and Triangle Area",
        equation: "$A_{\\text{sector}} = \\dfrac{1}{2} R^2 \\theta_{\\text{rad}}, \\qquad A_{\\triangle} = \\dfrac{1}{2} R^2 \\sin\\theta$",
        note: "Radius $R = D/2$ in $\\text{m}$, central angle $\\theta_{\\text{rad}}$ in $\\text{rad}$, and $\\theta$ in degrees for the included angle between radii."
      },
      {
        name: "Submerged Depth of Horizontal Cylinder",
        equation: "$d = R \\pm R \\cos\\left(\\dfrac{\\theta}{2}\\right)$",
        note: "$d$ and radius $R$ in $\\text{m}$; use plus when the submerged portion exceeds a semicircle ($d > R$) and minus when less than a semicircle ($d < R$)."
      }
    ]
  },
  {
    id: "hyd-24",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Stability Part 1",
    youtubeId: "Kdl4f9TQlOE",
    description: "Introduces the stability of floating bodies in fluid mechanics, covering stable, unstable, and neutral equilibrium, center of gravity versus center of buoyancy, the metacenter and metacentric height, rolling versus pitching, righting and overturning couple moments, and formulas for metacentric height and moment calculations.",
    formulas: [
      {
        name: "Metacentric Height",
        equation: "$MG = MB_o \\pm GB_o$",
        note: "$MG$, $MB_o$, and $GB_o$ in $\\text{m}$; $MB_o$ is distance from metacenter $M$ to initial center of buoyancy $B_o$, and $GB_o$ is vertical distance between center of gravity $G$ and $B_o$."
      },
      {
        name: "General Metacenter-to-Buoyancy Distance",
        equation: "$MB_o = \\dfrac{I}{V_{\\text{sub}}}$",
        note: "$MB_o$ in $\\text{m}$, plan moment of inertia $I$ in $\\text{m}^4$ about the inclination axis (rolling by default), and submerged volume $V_{\\text{sub}}$ in $\\text{m}^3$."
      },
      {
        name: "Rectangular Floating Body Metacentric Distance",
        equation: "$MB_o = \\dfrac{B^2}{12 D}\\left(1 + \\dfrac{\\tan^2\\theta}{2}\\right)$",
        note: "$MB_o$, beam width $B$ (perpendicular to rolling axis), and draft $D$ in $\\text{m}$, with tilt angle $\\theta$ in degrees or radians ($\\theta = 0$ in upright position)."
      },
      {
        name: "Righting or Overturning Couple Moment",
        equation: "$RM\\text{ or }OM = W \\cdot MG \\sin\\theta$",
        note: "Moment in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{m}$, floating body weight $W = F_B$ in $\\text{kN}$ or $\\text{N}$, metacentric height $MG$ in $\\text{m}$, and tilt angle $\\theta$."
      }
    ]
  },
  {
    id: "hyd-25",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Stability Part 2",
    youtubeId: "SemYxGblnBs",
    description: "Solves a rectangular scow stability problem in seawater to determine initial upright metacentric height and the righting or overturning moment when tilted until one side reaches the point of submergence, using draft, center of gravity elevation, buoyancy equilibrium, and tilted geometry.",
    formulas: [
      {
        name: "Center-of-Gravity to Initial Buoyancy Distance",
        equation: "$GB_o = \\left|y_G - y_{B_o}\\right|$",
        note: "$GB_o$, center of gravity elevation $y_G$, and upright center of buoyancy elevation $y_{B_o}$ measured from the bottom in $\\text{m}$ (for rectangular draft $D$, $y_{B_o} = D/2$)."
      }
    ]
  },
  {
    id: "hyd-26",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Stability Part 3",
    youtubeId: "HMFClfyWqDw",
    description: "Solves two stability of floating bodies problems: finding the maximum height of a square-base wooden block for upright stable equilibrium in salt water, and determining the buoyant force, stability check, and righting moment of a cubic wooden block tilted to submergence edge.",
    formulas: [
      {
        name: "Neutral Stability Boundary Condition",
        equation: "$MB_o = GB_o$",
        note: "Threshold between stable equilibrium ($MB_o > GB_o$) and unstable equilibrium ($MB_o < GB_o$) used to find maximum upright height for stability."
      },
      {
        name: "Flotation Draft from Specific Gravity",
        equation: "$D = \\dfrac{SG_b}{SG_f} H$",
        note: "Draft $D$ and total height $H$ in $\\text{m}$ or $\\text{cm}$, dimensionless block specific gravity $SG_b$, and fluid specific gravity $SG_f$."
      }
    ]
  },
  {
    id: "hyd-27",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Thin-Walled Pressure Vessels",
    youtubeId: "gjuG81KzV2s",
    description: "Covers stress analysis in thin-walled pressure vessels and fluid containers, deriving tangential (hoop) stress, longitudinal stress, spherical shell stress, and wood stave pipe hoop spacing, followed by sample problems on pipe wall stress and hoop tensions under hydrostatic pressure.",
    formulas: [
      {
        name: "Tangential (Hoop) Stress in Cylinder",
        equation: "$\\sigma_t = \\dfrac{p D}{2 t}$",
        note: "$\\sigma_t$ and internal pressure $p$ in $\\text{kPa}$ or $\\text{MPa}$ ($1\\text{ MPa} = 1,000\\text{ kPa}$), inner diameter $D$ in $\\text{m}$ or $\\text{mm}$, and wall thickness $t$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Longitudinal Stress in Cylinder",
        equation: "$\\sigma_l = \\dfrac{p D}{4 t}$",
        note: "$\\sigma_l$ and pressure $p$ in $\\text{kPa}$ or $\\text{MPa}$, inner diameter $D$ in $\\text{m}$ or $\\text{mm}$, and wall thickness $t$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Wall Stress in Spherical Shell",
        equation: "$\\sigma = \\dfrac{p D}{4 t}$",
        note: "$\\sigma$ and internal pressure $p$ in $\\text{kPa}$ or $\\text{MPa}$, inner diameter $D$ in $\\text{m}$ or $\\text{mm}$, and wall thickness $t$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Spacing of Tension Hoops",
        equation: "$s = \\dfrac{2 \\sigma_h A_h}{p D}$",
        note: "Hoop spacing $s$ and diameter $D$ in $\\text{m}$, allowable hoop stress $\\sigma_h$ in $\\text{kPa}$ or $\\text{MPa}$, hoop cross-sectional area $A_h$ in $\\text{m}^2$ or $\\text{mm}^2$, and pressure $p$ in $\\text{kPa}$ or $\\text{MPa}$."
      }
    ]
  },
  {
    id: "hyd-28",
    course: "hydraulics",
    moduleNumber: "Chapter 4",
    title: "Relative Equilibrium of Fluids — Rectilinear Motion Part 1",
    youtubeId: "vjL6vJpudZ8",
    description:
      "Introduces relative equilibrium of fluids in accelerating vessels across horizontal and inclined planes. Explains the observer frame of reference, reverse effective force ($ma$) and triangle-law equilibrium, free-surface tilt derivation, and horizontal/vertical acceleration components on an inclined plane.",
    formulas: [
      {
        name: "Horizontal Rectilinear Motion Tilt",
        equation: "$\\tan\\theta = \\dfrac{a}{g}$",
        note: "$\\theta$ is the free-surface inclination angle with the horizontal, $a$ is constant horizontal acceleration in $\\text{m}/\\text{s}^2$, and $g$ is gravitational acceleration in $\\text{m}/\\text{s}^2$."
      },
      {
        name: "Inclined Plane Rectilinear Motion Tilt",
        equation: "$\\tan\\theta = \\dfrac{a_h}{g \\pm a_v}$",
        note: "$a_h$ and $a_v$ are horizontal and vertical acceleration components in $\\text{m}/\\text{s}^2$, with $+a_v$ for upward motion and $-a_v$ for downward motion relative to gravity."
      },
      {
        name: "Reverse Effective Force Magnitude",
        equation: "$F_{\\text{ref}} = m a$",
        note: "$F_{\\text{ref}}$ in $\\text{N}$, mass $m$ in $\\text{kg}$, and acceleration $a$ in $\\text{m}/\\text{s}^2$, acting opposite to the direction of acceleration in relative equilibrium."
      }
    ]
  },
  {
    id: "hyd-29",
    course: "hydraulics",
    moduleNumber: "Chapter 4",
    title: "Relative Equilibrium of Fluids — Rectilinear Motion Part 2",
    youtubeId: "mvQujMtvEto",
    description:
      "Solves a step-by-step rectilinear motion problem for an open rectangular water tank mounted on a moving truck. Covers finding the maximum horizontal acceleration without spillage using free-surface tilt symmetry, computing the accelerating force on the fluid mass, and determining the volume of water spilled when acceleration exceeds the non-spill limit.",
    formulas: [
      {
        name: "Symmetric Non-Spillage Tilt Geometry",
        equation: "$\\tan\\theta = \\dfrac{y}{L/2}$",
        note: "$y$ is the maximum rise/drop at the tank end from the initial level in $\\text{m}$, and $L$ is the tank length along the motion direction in $\\text{m}$."
      },
      {
        name: "Volume of Liquid Spilled",
        equation: "$V_{\\text{spill}} = V_{\\text{initial}} - V_{\\text{final}}$",
        note: "$V_{\\text{spill}}$, $V_{\\text{initial}}$, and $V_{\\text{final}}$ in $\\text{m}^3$; can also be evaluated via void/air volume change $V_{\\text{air,final}} - V_{\\text{air,initial}}$."
      }
    ]
  },
  {
    id: "hyd-30",
    course: "hydraulics",
    moduleNumber: "Chapter 4",
    title: "Relative Equilibrium of Fluids — Rectilinear Motion Part 3",
    youtubeId: "xYvrHSo6vvw",
    description:
      "Covers multiple rectilinear motion cases on an open and closed rectangular tank in a single comprehensive problem. Determines maximum non-spillage acceleration, accelerating force on the water mass, spilled volumes across distinct acceleration regimes, and total hydrostatic force on the rear wall of a full closed accelerating tank.",
    formulas: []
  },
  {
    id: "hyd-31",
    course: "hydraulics",
    moduleNumber: "Chapter 4",
    title: "Relative Equilibrium of Fluids — Rectilinear Motion Part 4",
    youtubeId: "gEUj-e-zCkA",
    description:
      "Solves a horizontally accelerated closed cylindrical tank completely filled with a liquid of specific gravity $0.82$. Computes the imaginary pressure head at the rear end, total hydrostatic forces on the rear and front circular end walls, and the net force required to accelerate the liquid mass.",
    formulas: []
  },
  {
    id: "hyd-32",
    course: "hydraulics",
    moduleNumber: "Chapter 4",
    title: "Relative Equilibrium of Fluids — Rectilinear Motion Part 5",
    youtubeId: "-BEO0edotiA",
    description:
      "Solves a closed rectangular tank partially filled with water undergoing horizontal acceleration. Determines the acceleration needed for the free surface to touch the bottom of the front wall via air-volume conservation, pressure at the bottom of the rear wall, and vertical liquid forces on the top and bottom of the tank.",
    formulas: []
  },
  {
    id: "hyd-33",
    course: "hydraulics",
    moduleNumber: "Chapter 4",
    title: "Relative Equilibrium of Fluids — Rectilinear Motion Part 6",
    youtubeId: "wV3oUohy2BQ",
    description:
      "Demonstrates direct calculation of the fluid free-surface inclination angle for a container accelerated along an inclined plane. Compares upward and downward motion along a $15^\\circ$ incline using horizontal and vertical acceleration components.",
    formulas: [
      {
        name: "Acceleration Components Along Incline",
        equation: "$a_h = a\\cos\\alpha, \\quad a_v = a\\sin\\alpha$",
        note: "$a$ is acceleration magnitude along the incline in $\\text{m}/\\text{s}^2$ and $\\alpha$ is the incline angle with the horizontal."
      }
    ]
  },
  {
    id: "hyd-34",
    course: "hydraulics",
    moduleNumber: "Chapter 4",
    title: "Relative Equilibrium of Fluids — Rectilinear Motion Part 7",
    youtubeId: "pxsNcjVLrhM",
    description:
      "Solves a horizontal rectilinear motion problem for an open trapezoidal tank accelerated at $4.5\\text{ m}/\\text{s}^2$. Checks the maximum non-spillage acceleration, computes initial trapezoidal air volume and final triangular void volume using trigonometry and law of sines, and finds the spilled water volume.",
    formulas: [
      {
        name: "Triangle Area with Included Angle",
        equation: "$A_{\\triangle} = \\dfrac{1}{2} a_s b_s \\sin\\gamma$",
        note: "$A_{\\triangle}$ in $\\text{m}^2$, $a_s$ and $b_s$ are adjacent sides in $\\text{m}$, and $\\gamma$ is the included angle."
      }
    ]
  },
  {
    id: "hyd-35",
    course: "hydraulics",
    moduleNumber: "Chapter 4",
    title: "Relative Equilibrium of Fluids — Vertical Motion and Rotating Vessels",
    youtubeId: "pbIPOt89wuo",
    description:
      "Covers vertical acceleration pressure variation and forced vortex paraboloid formation in rotating vessels with worked problems. Includes vertical motion pressure formulas, paraboloid height equation, non-spillage volume relation, unit conversions between $\\text{rad}/\\text{s}$ and $\\text{RPM}$, uncovered bottom area, and side wall force in a closed rotating cylinder.",
    formulas: [
      {
        name: "Pressure Under Vertical Acceleration",
        equation: "$p = \\gamma h \\left(1 \\pm \\dfrac{a_v}{g}\\right)$",
        note: "$p$ in $\\text{kPa}$, $\\gamma$ in $\\text{kN}/\\text{m}^3$, liquid depth $h$ in $\\text{m}$, $a_v$ in $\\text{m}/\\text{s}^2$ ($+$ for upward acceleration, $-$ for downward acceleration), and $g = 9.81\\text{ m}/\\text{s}^2$."
      },
      {
        name: "Paraboloid Height in Rotating Vessel",
        equation: "$y = \\dfrac{\\omega^2 r^2}{2g}$",
        note: "$y$ is paraboloid height from vertex to rim in $\\text{m}$, $\\omega$ is angular speed in $\\text{rad}/\\text{s}$ ($\\omega = \\dfrac{2\\pi N}{60}$ with $N$ in $\\text{RPM}$), $r$ is radial distance in $\\text{m}$, and $g = 9.81\\text{ m}/\\text{s}^2$."
      },
      {
        name: "Non-Spillage Height Relation in Cylinder",
        equation: "$\\bar{y} = \\dfrac{y}{2}$",
        note: "$\\bar{y}$ is initial air/freeboard depth above liquid in $\\text{m}$ and $y$ is paraboloid height in $\\text{m}$ at the onset of spilling."
      },
      {
        name: "Parabola Squared Property",
        equation: "$\\dfrac{x^2}{y} = \\dfrac{r_{\\text{unc}}^2}{h_{\\text{unc}}}$",
        note: "Relates radial coordinate $x$ and height $y$ in $\\text{m}$ along the paraboloid to find uncovered bottom radius $r_{\\text{unc}}$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-36",
    course: "hydraulics",
    moduleNumber: "Chapter 5",
    title: "Fundamentals of Fluid Flow Part 1",
    youtubeId: "h1JLrt0essw",
    description: "Covers volumetric, mass, and weight flow rates, the continuity equation for incompressible fluids, total energy head components including velocity, pressure, and elevation heads, hydraulic and energy grade lines, fluid power and machine efficiency, and worked sample problems.",
    formulas: [
      {
        name: "Volumetric Flow Rate (Discharge)",
        equation: "$Q = A V$",
        note: "Discharge $Q$ is in $\\text{m}^3/\\text{s}$, cross-sectional area $A$ is in $\\text{m}^2$, and mean flow velocity $V$ is in $\\text{m/s}$."
      },
      {
        name: "Mass and Weight Flow Rates",
        equation: "$\\dot{m} = \\rho Q, \\quad \\dot{W} = \\gamma Q$",
        note: "Mass flow rate $\\dot{m}$ is in $\\text{kg/s}$ with density $\\rho$ in $\\text{kg/m}^3$; weight flow rate $\\dot{W}$ is in $\\text{N/s}$ with unit weight $\\gamma$ in $\\text{N/m}^3$."
      },
      {
        name: "Continuity Equation",
        equation: "$Q_1 = Q_2 \\implies A_1 V_1 = A_2 V_2$",
        note: "Applies to steady flow of an incompressible fluid between sections $1$ and $2$ with areas $A_1, A_2$ in $\\text{m}^2$ and velocities $V_1, V_2$ in $\\text{m/s}$."
      },
      {
        name: "Total Energy Head",
        equation: "$E = \\dfrac{V^2}{2g} + \\dfrac{p}{\\gamma} + z$",
        note: "Total energy head $E$ is in $\\text{m}$, comprising velocity head $V^2/(2g)$, pressure head $p/\\gamma$ with gauge pressure $p$ in $\\text{kPa}$ and $\\gamma$ in $\\text{kN/m}^3$, and elevation head $z$ in $\\text{m}$ with $g = 9.81\\text{ m/s}^2$."
      },
      {
        name: "Fluid Power and Efficiency",
        equation: "$P = \\gamma Q E, \\quad \\eta = \\dfrac{P_{\\text{out}}}{P_{\\text{in}}} \\times 100\\%$",
        note: "Power $P$ is in $\\text{W}$ (where $1\\text{ W} = 1\\text{ N}\\cdot\\text{m/s}$ and $1\\text{ hp} = 746\\text{ W}$), with $\\gamma$ in $\\text{N/m}^3$, $Q$ in $\\text{m}^3/\\text{s}$, and head $E$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-37",
    course: "hydraulics",
    moduleNumber: "Chapter 5",
    title: "Fundamentals of Fluid Flow Part 2",
    youtubeId: "Wgsq4pSgHko",
    description: "Applies Bernoulli's energy theorem with friction head loss, pump head added, and turbine head extracted across open channels, pressurized pipelines, suction pumps, turbines, and siphons through comprehensive worked problems.",
    formulas: [
      {
        name: "Bernoulli's Energy Equation with Losses, Pump, and Turbine",
        equation: "$\\dfrac{p_1}{\\gamma} + \\dfrac{V_1^2}{2g} + z_1 - h_L + h_a - h_e = \\dfrac{p_2}{\\gamma} + \\dfrac{V_2^2}{2g} + z_2$",
        note: "All head terms are in $\\text{m}$, with head loss $h_L$, pump head added $h_a$, turbine head extracted $h_e$, gauge pressure $p$ in $\\text{kPa}$, unit weight $\\gamma$ in $\\text{kN/m}^3$, velocity $V$ in $\\text{m/s}$, and elevation $z$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-38",
    course: "hydraulics",
    moduleNumber: "Chapter 5",
    title: "Head Loss in Pipes Part 1",
    youtubeId: "AnKKp-SGaN8",
    description: "Introduces major friction head losses in pipes using the Darcy-Weisbach, Manning, and Hazen-Williams equations, hydraulic radius and hydraulic diameter for non-circular or annular sections, and worked sample problems.",
    formulas: [
      {
        name: "Darcy-Weisbach Head Loss (General and Circular)",
        equation: "$h_L = \\dfrac{f L V^2}{2 g D} = \\dfrac{0.0826 f L Q^2}{D^5}$",
        note: "Head loss $h_L$ and pipe length $L$ are in $\\text{m}$, friction factor $f$ is dimensionless, velocity $V$ is in $\\text{m/s}$, discharge $Q$ is in $\\text{m}^3/\\text{s}$, diameter $D$ is in $\\text{m}$, and $g = 9.81\\text{ m/s}^2$."
      },
      {
        name: "Hydraulic Radius and Hydraulic Diameter",
        equation: "$R_h = \\dfrac{A}{P_w}, \\quad D_h = 4 R_h$",
        note: "Hydraulic radius $R_h$ and hydraulic diameter $D_h$ are in $\\text{m}$, flow cross-sectional area $A$ is in $\\text{m}^2$, and wetted perimeter $P_w$ is in $\\text{m}$."
      },
      {
        name: "Manning Head Loss Equation (Circular Pipe)",
        equation: "$h_L = \\dfrac{10.29 n^2 L Q^2}{D^{16/3}}$",
        note: "Head loss $h_L$ and length $L$ are in $\\text{m}$, Manning roughness coefficient $n$ is dimensionless, discharge $Q$ is in $\\text{m}^3/\\text{s}$, and diameter $D$ is in $\\text{m}$."
      },
      {
        name: "Hazen-Williams Head Loss Equation (Circular Pipe)",
        equation: "$h_L = \\dfrac{10.64 L Q^{1.85}}{C^{1.85} D^{4.87}}$",
        note: "Head loss $h_L$ and length $L$ are in $\\text{m}$, discharge $Q$ is in $\\text{m}^3/\\text{s}$, Hazen-Williams coefficient $C$ is dimensionless, and diameter $D$ is in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-39",
    course: "hydraulics",
    moduleNumber: "Chapter 5",
    title: "Head Losses in Pipes Part 2",
    youtubeId: "bMkzLYx1o-E",
    description: "Solves multi-stage pipeline flow problems combining Darcy-Weisbach and Hazen-Williams major friction losses with Bernoulli's energy equation to find gravity tank discharge, pump delivered horsepower, and hydroelectric turbine power output.",
    formulas: [
      {
        name: "Pump Delivered Power",
        equation: "$P_{\\text{pump}} = \\gamma Q h_a$",
        note: "Power $P_{\\text{pump}}$ is in $\\text{W}$ (convert to $\\text{hp}$ via $1\\text{ hp} = 746\\text{ W}$), with unit weight $\\gamma$ in $\\text{N/m}^3$, discharge $Q$ in $\\text{m}^3/\\text{s}$, and head added $h_a$ in $\\text{m}$."
      },
      {
        name: "Turbine Output Power with Efficiency",
        equation: "$P_{\\text{out}} = \\eta \\gamma Q h_e$",
        note: "Turbine output power $P_{\\text{out}}$ is in $\\text{W}$ (or $\\text{kW}$), efficiency $\\eta$ is expressed as a decimal, $\\gamma$ is in $\\text{N/m}^3$, $Q$ is in $\\text{m}^3/\\text{s}$, and head extracted $h_e$ is in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-40",
    course: "hydraulics",
    moduleNumber: "Chapter 6",
    title: "Device Coefficients and Orifice Part 1",
    youtubeId: "bwcpVMRkiJo",
    description:
      "Introduces fluid flow measurement concepts for orifices and small openings, covering theoretical versus actual velocity, area, and discharge, vena contracta contraction, device coefficients, Torricelli's theorem derived from Bernoulli's energy equation, and equivalent head differences across various tank and pressure conditions.",
    formulas: [
      {
        name: "Theoretical Velocity (Torricelli's Theorem)",
        equation: "$V_t = \\sqrt{2 g H}$",
        note: "$V_t$ in $\\text{m/s}$, acceleration due to gravity $g = 9.81\\text{ m/s}^2$, and equivalent head difference $H$ in $\\text{m}$."
      },
      {
        name: "Actual Velocity & Coefficient of Velocity",
        equation: "$V_a = C_v V_t$",
        note: "$V_a$ and $V_t$ in $\\text{m/s}$, and $C_v$ is the dimensionless coefficient of velocity."
      },
      {
        name: "Actual Area & Coefficient of Contraction",
        equation: "$A_c = C_c A_t$",
        note: "$A_c$ (area at vena contracta) and theoretical orifice area $A_t$ in $\\text{m}^2$, with dimensionless coefficient of contraction $C_c$."
      },
      {
        name: "Actual Discharge & Coefficient of Discharge",
        equation: "$Q_a = C_d A_t V_t = C_c C_v A_t \\sqrt{2 g H}$",
        note: "$Q_a$ in $\\text{m}^3/\\text{s}$, $A_t$ in $\\text{m}^2$, $H$ in $\\text{m}$, and discharge coefficient $C_d = C_c C_v$."
      }
    ]
  },
  {
    id: "hyd-41",
    course: "hydraulics",
    moduleNumber: "Chapter 6",
    title: "Device Coefficients and Orifice Part 2",
    youtubeId: "0pSdgvcw5LY",
    description:
      "Demonstrates step-by-step solutions for orifice discharge problems involving given device coefficients and pressurized tank boundaries. Covers computing orifice area and theoretical velocity, applying Bernoulli's energy equation with pressure heads in kPa and specific weight in kN/m³ or N/m³, and converting discharge between m³/s and L/s.",
    formulas: [
      {
        name: "Bernoulli Energy Head Balance",
        equation: "$\\dfrac{p_1}{\\gamma} + z_1 + \\dfrac{V_1^2}{2 g} = \\dfrac{p_2}{\\gamma} + z_2 + \\dfrac{V_2^2}{2 g}$",
        note: "Pressure $p$ in $\\text{kPa}$ with $\\gamma$ in $\\text{kN/m}^3$ (or $p$ in $\\text{Pa}$ with $\\gamma$ in $\\text{N/m}^3$), elevation $z$ in $\\text{m}$, and velocity $V$ in $\\text{m/s}$."
      },
      {
        name: "Discharge Unit Conversion (Cubic Meters per Second to Liters per Second)",
        equation: "$Q_{\\text{L/s}} = 1000\\, Q_{\\text{m}^3/\\text{s}}$",
        note: "$Q_{\\text{L/s}}$ in $\\text{L/s}$ and $Q_{\\text{m}^3/\\text{s}}$ in $\\text{m}^3/\\text{s}$."
      }
    ]
  },
  {
    id: "hyd-42",
    course: "hydraulics",
    moduleNumber: "Chapter 6",
    title: "Device Coefficients and Orifice Part 3",
    youtubeId: "tPt5W2GwPWg",
    description:
      "Solves a horizontal orifice jet trajectory problem under a constant head to find the horizontal distance where the jet strikes the ground below the orifice. Compares kinematic vertical/horizontal motion equations with the projectile trajectory equation and explains velocity components, inclination angle, and coordinate origin selection.",
    formulas: [
      {
        name: "Vertical Fall Time from Rest",
        equation: "$t = \\sqrt{\\dfrac{2 y}{g}}$",
        note: "Time $t$ in $\\text{s}$, vertical drop $y$ in $\\text{m}$, and $g = 9.81\\text{ m/s}^2$ for zero initial vertical velocity."
      },
      {
        name: "Horizontal Jet Range",
        equation: "$x = V_x t$",
        note: "$x$ in $\\text{m}$, horizontal velocity $V_x$ in $\\text{m/s}$, and flight time $t$ in $\\text{s}$."
      },
      {
        name: "Projectile Trajectory Equation",
        equation: "$y = x \\tan\\theta - \\dfrac{g x^2}{2 V_0^2 \\cos^2\\theta}$",
        note: "Coordinates $x$ and $y$ in $\\text{m}$ relative to the launch origin, initial resultant speed $V_0$ in $\\text{m/s}$, launch angle $\\theta$ above horizontal, and $g = 9.81\\text{ m/s}^2$."
      }
    ]
  },
  {
    id: "hyd-43",
    course: "hydraulics",
    moduleNumber: "Chapter 7",
    title: "Fluid Flow in Pipes (Introduction)",
    youtubeId: "OnLLS-p_g8E",
    description:
      "Introduces Chapter 7 fluid flow in pressurized closed conduits versus open channels, covering Reynolds number, laminar versus turbulent flow regimes, hydraulic radius for circular and non-circular sections, and steady flow concepts. Explains major head losses due to pipe friction using the Darcy-Weisbach, Manning, and Hazen-Williams equations alongside minor head losses from bends, valves, contractions, expansions, and fittings, while contrasting board exam problem-solving with water supply design considerations.",
    formulas: [
      {
        name: "Reynolds Number (Circular & General Conduits)",
        equation: "$Re = \\dfrac{\\rho v D}{\\mu} = \\dfrac{v D}{\\nu} = \\dfrac{\\rho v (4R)}{\\mu}$",
        note: "Dimensionless; fluid density $\\rho$ in $\\text{kg}/\\text{m}^3$, mean velocity $v$ in $\\text{m}/\\text{s}$, pipe diameter $D$ in $\\text{m}$, hydraulic radius $R$ in $\\text{m}$, dynamic viscosity $\\mu$ in $\\text{N}\\cdot\\text{s}/\\text{m}^2$, and kinematic viscosity $\\nu$ in $\\text{m}^2/\\text{s}$. Laminar flow typically occurs for $Re < 2,000$ and turbulent flow for $Re > 2,000$."
      },
      {
        name: "Minor Head Loss (Fittings, Valves & Enlargements/Contractions)",
        equation: "$h_m = K \\dfrac{v^2}{2g}, \\quad h_{se} = \\dfrac{(v_1 - v_2)^2}{2g}$",
        note: "Minor head loss $h_m$ and sudden enlargement head loss $h_{se}$ in $\\text{m}$, velocities $v, v_1, v_2$ in $\\text{m}/\\text{s}$, $g \\approx 9.81\\text{ m}/\\text{s}^2$, and loss coefficient $K$ (dimensionless)."
      }
    ]
  },
  {
    id: "hyd-44",
    course: "hydraulics",
    moduleNumber: "Chapter 7",
    title: "Pipes in Series and in Parallel Part 1",
    youtubeId: "U_-Z8VYlTZo",
    description:
      "Covers governing continuity and energy/head loss principles for pipes connected in series and in parallel, then walks through worked sample problems using the Darcy-Weisbach formula. Demonstrates finding an unknown pipe diameter under a given total head loss in series, and solving branched series-parallel pipe networks between junctions or reservoirs for individual pipe discharges and total head loss.",
    formulas: [
      {
        name: "Pipes in Series — Continuity & Head Loss",
        equation: "$Q_{\\text{total}} = Q_1 = Q_2 = Q_3, \\quad h_{f,\\text{total}} = h_{f1} + h_{f2} + h_{f3}$",
        note: "Discharge $Q$ in $\\text{m}^3/\\text{s}$ (or $\\text{L}/\\text{s}$ with $1\\text{ m}^3/\\text{s} = 1,000\\text{ L}/\\text{s}$) and head losses $h_f$ in $\\text{m}$."
      },
      {
        name: "Pipes in Parallel — Continuity & Head Loss",
        equation: "$Q_A = Q_B = Q_1 + Q_2 + Q_3, \\quad h_{f,AB} = h_{f1} = h_{f2} = h_{f3}$",
        note: "Discharges $Q$ in $\\text{m}^3/\\text{s}$ or $\\text{L}/\\text{s}$, and equal head losses $h_f$ in $\\text{m}$ across parallel branches between junctions $A$ and $B$."
      }
    ]
  },
  {
    id: "hyd-45",
    course: "hydraulics",
    moduleNumber: "Chapter 7",
    title: "Pipes in Series and in Parallel Part 2",
    youtubeId: "fPy5stidM1Y",
    description:
      "Presents additional worked pipe network sample problems combining series and parallel branches under Darcy-Weisbach friction loss. Shows how to label pipes, write junction discharge and loop/series head loss equations, express head losses in terms of unknown discharges, solve simultaneous equations for flow in each pipe, and compute total head loss across the network.",
    formulas: []
  },
  {
    id: "hyd-46",
    course: "hydraulics",
    moduleNumber: "Chapter 7",
    title: "Three-Reservoir Problems Concepts with Solution",
    youtubeId: "5gl4aKaeH9w",
    description:
      "Explains energy grade line and piezometric/energy head relationships at a common junction connecting three reservoirs at different elevations, including determining flow directions, neglecting junction velocity head for approximate analysis, and revising flow assumptions when needed. Solves sample problems for pipe discharges, junction pressure/energy head, and unknown reservoir water surface elevation using continuity and Darcy-Weisbach head loss equations.",
    formulas: [
      {
        name: "Reservoir & Junction Energy Head",
        equation: "$E_{\\text{res}} = z_{\\text{res}}, \\quad E_J = z_J + \\dfrac{p_J}{\\gamma} + \\dfrac{v_J^2}{2g} \\approx z_J + \\dfrac{p_J}{\\gamma}$",
        note: "Energy heads $E_{\\text{res}}, E_J$ and elevation $z$ in $\\text{m}$, pressure $p_J$ in $\\text{kPa}$, unit weight of water $\\gamma \\approx 9.81\\text{ kN}/\\text{m}^3$, and velocity $v_J$ in $\\text{m}/\\text{s}$."
      },
      {
        name: "Pipe Head Loss Between Reservoir and Junction",
        equation: "$h_{fi} = |E_{\\text{res},i} - E_J| = 0.0826 \\dfrac{f_i L_i Q_i^2}{D_i^5}$",
        note: "$h_{fi}$, elevation/energy difference, and length $L_i$ in $\\text{m}$, diameter $D_i$ in $\\text{m}$, discharge $Q_i$ in $\\text{m}^3/\\text{s}$, and friction factor $f_i$ (dimensionless)."
      }
    ]
  },
  {
    id: "hyd-47",
    course: "hydraulics",
    moduleNumber: "Chapter 7",
    title: "The Hardy Cross Method for Designing Looped Pipes",
    youtubeId: "EZQivEreMKQ",
    description:
      "Introduces iterative Hardy Cross analysis for looped water distribution pipe networks using conservation of mass at junctions and zero algebraic sum of head losses around closed loops. Covers pipe resistance coefficients for Darcy-Weisbach and Hazen-Williams, tabular iteration, sign conventions for clockwise versus counter-clockwise flow corrections, and updating shared boundary pipes across adjacent loops.",
    formulas: [
      {
        name: "Head Loss Resistance Formulation",
        equation: "$h_f = K Q^n, \\quad K_{\\text{DW}} = \\dfrac{0.0826 f L}{D^5}, \\quad K_{\\text{HW}} = \\dfrac{10.67 L}{C^{1.85} D^{4.87}}$",
        note: "$h_f$ and length $L$ in $\\text{m}$, diameter $D$ in $\\text{m}$, discharge $Q$ in $\\text{m}^3/\\text{s}$, exponent $n = 2$ for Darcy-Weisbach ($f$ dimensionless) and $n = 1.85$ for Hazen-Williams ($C$ roughness coefficient)."
      },
      {
        name: "Hardy Cross Flow Correction",
        equation: "$\\Delta Q = -\\dfrac{\\sum K_i Q_{a,i} |Q_{a,i}|^{n-1}}{n \\sum K_i |Q_{a,i}|^{n-1}}$",
        note: "Correction $\\Delta Q$ and assumed flow $Q_a$ in $\\text{m}^3/\\text{s}$; numerator uses algebraic sign convention (clockwise positive, counter-clockwise negative) and denominator sums absolute magnitudes."
      },
      {
        name: "Iteratively Corrected Pipe Discharge",
        equation: "$Q_{\\text{new}} = Q_a + \\Delta Q_{\\text{net}}$",
        note: "Flow rates $Q_{\\text{new}}, Q_a$, and net loop correction $\\Delta Q_{\\text{net}}$ in $\\text{m}^3/\\text{s}$ (add correction for clockwise flow, subtract for counter-clockwise flow, and combine corrections for pipes shared by adjacent loops)."
      }
    ]
  },
  {
    id: "hyd-48",
    course: "hydraulics",
    moduleNumber: "Chapter 8",
    title: "Open Channel and Most Efficient Section Part 1",
    youtubeId: "tpokTATbU3A",
    description: "Introduces open channel flow concepts for free-surface, gravity-driven conduits such as canals, ditches, and drainage channels. Covers uniform versus non-uniform flow, specific energy, energy grade line and bed slope relationships, head loss via Darcy-Weisbach, Chezy, and Manning equations, hydraulic radius and wetted perimeter, average boundary shear stress, and calculus derivation of the most efficient rectangular cross section.",
    formulas: [
      {
        name: "Specific Energy",
        equation: "$E_s = d + \\dfrac{V^2}{2g}$",
        note: "Specific energy $E_s$ and flow depth $d$ in $\\text{m}$, mean velocity $V$ in $\\text{m}/\\text{s}$, and gravitational acceleration $g = 9.81\\text{ m}/\\text{s}^2$."
      },
      {
        name: "Chezy Formula",
        equation: "$V = C \\sqrt{R S}$",
        note: "Velocity $V$ in $\\text{m}/\\text{s}$, Chezy coefficient $C$ in $\\text{m}^{1/2}/\\text{s}$, hydraulic radius $R$ in $\\text{m}$, and slope $S$."
      },
      {
        name: "Average Boundary Shear Stress",
        equation: "$\\tau_0 = \\gamma R S_0$",
        note: "Boundary shear stress $\\tau_0$ in $\\text{Pa}$ ($\\text{N}/\\text{m}^2$), unit weight $\\gamma$ in $\\text{N}/\\text{m}^3$ ($9,810\\text{ N}/\\text{m}^3$ for water), hydraulic radius $R$ in $\\text{m}$, and bed slope $S_0$."
      },
      {
        name: "Most Efficient Rectangular Cross Section",
        equation: "$b = 2d$",
        note: "Channel base width $b$ and flow depth $d$ in $\\text{m}$, minimizing wetted perimeter $P = b + 2d$ for a given flow area $A$."
      }
    ]
  },
  {
    id: "hyd-49",
    course: "hydraulics",
    moduleNumber: "Chapter 8",
    title: "Open Channel and Most Efficient Section Part 2",
    youtubeId: "Kxl0BulpTQQ",
    description: "Summarizes geometric efficiency criteria for trapezoidal, triangular, 90-degree V-notch, circular, and semicircular open channels—highlighting the semicircle as the most efficient section—and solves a step-by-step uniform flow sample problem for a rectangular concrete open channel to determine velocity, discharge, and boundary shear stress.",
    formulas: [
      {
        name: "Maximum Discharge & Velocity Depth in Circular Conduits",
        equation: "$d_{\\max Q} = 0.938 D, \\quad d_{\\max V} = 0.82 D$",
        note: "Flow depths $d_{\\max Q}$ and $d_{\\max V}$ in $\\text{m}$ relative to conduit diameter $D$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-50",
    course: "hydraulics",
    moduleNumber: "Chapter 8",
    title: "Open Channel and Most Efficient Section Part 3",
    youtubeId: "CSZO6SB6vOQ",
    description: "Solves two uniform open-channel flow problems involving trapezoidal concrete-lined canals using side-slope geometry, wetted area and wetted perimeter calculations, Manning's equation for discharge and channel slope, specific energy head, and average boundary shear stress.",
    formulas: [
      {
        name: "Trapezoidal Flow Area",
        equation: "$A = \\dfrac{b + T}{2} y = \\left(b + z y\\right) y$",
        note: "Area $A$ in $\\text{m}^2$, bottom width $b$ in $\\text{m}$, top water width $T$ in $\\text{m}$, flow depth $y$ in $\\text{m}$, and horizontal-to-vertical side slope ratio $z$ ($H:1V$)."
      },
      {
        name: "Trapezoidal Wetted Perimeter & Hydraulic Radius",
        equation: "$P = b + 2 y \\sqrt{1 + z^2}, \\quad R = \\dfrac{A}{P}$",
        note: "Wetted perimeter $P$ and hydraulic radius $R$ in $\\text{m}$, bottom width $b$ in $\\text{m}$, flow depth $y$ in $\\text{m}$, and side slope ratio $z$."
      }
    ]
  },
  {
    id: "hyd-51",
    course: "hydraulics",
    moduleNumber: "Chapter 8",
    title: "Open Channel and Most Efficient Section Part 4",
    youtubeId: "1WHa8Fsv2qk",
    description: "Solves a partially full circular sewer pipe uniform flow problem at three-fourths full area using circular sector and triangle geometry to find the central angle, wetted perimeter, hydraulic radius, flow velocity, and discharge via Manning's equation.",
    formulas: [
      {
        name: "Circular Conduit Area & Partially Full Water Area",
        equation: "$A_{\\text{full}} = \\pi r^2, \\quad A_w = \\dfrac{3}{4} A_{\\text{full}}$",
        note: "Full area $A_{\\text{full}}$ and water area $A_w$ in $\\text{m}^2$, and pipe radius $r$ in $\\text{m}$."
      },
      {
        name: "Circular Wetted Perimeter & Central Angle Relation",
        equation: "$P_w = 2 \\pi r \\left(\\dfrac{360^\\circ - 2\\theta}{360^\\circ}\\right)$",
        note: "Wetted perimeter $P_w$ in $\\text{m}$, radius $r$ in $\\text{m}$, and half-angle $\\theta$ in degrees ($^\\circ$) measured from the vertical centerline to the water surface edge."
      }
    ]
  }
  ,
  // ==========================================
  // COURSE 4: STATICS OF RIGID BODIES
  // ==========================================
  {
    id: "srb-01",
    course: "statics",
    moduleNumber: "Module 01",
    title: "Effective Study Methods for Statics & Mechanics",
    youtubeId: "TjPFZaMe2yw",
    description: "Applies cognitive science principles from a TED-Ed study guide on active recall, interleaving, and spaced repetition to retaining statics and mechanics of materials problem-solving workflows, equilibrium equations, and design checks in kN, N, mm, and MPa.",
    formulas: [
      {
        name: "Static Equilibrium (2D Force & Moment)",
        equation: "$\\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum M_O = 0$",
        note: "Forces in $\\text{kN}$ or $\\text{N}$ and moments in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$ must hold across interleaved problem types during active recall."
      },
      {
        name: "Axial Normal Stress",
        equation: "$\\sigma = \\dfrac{P}{A}$",
        note: "Normal stress $\\sigma$ in $\\text{MPa}$ ($\\text{N/mm}^2$), axial load $P$ in $\\text{N}$, and cross-sectional area $A$ in $\\text{mm}^2$."
      }
    ]
  },
  //==========================================
  // COURSE 5: THEORY OF STRUCTURES
  // ==========================================
  {
    id: "tos-01",
    course: "theory",
    moduleNumber: "Module 01",
    title: "ANALYSIS OF STATICALLY DETERMINATE BEAMS PART 1",
    youtubeId: "SS8cUZIRZiA",
    description: "Covers determining support reactions of statically determinate beams with pin and roller supports under vertical and inclined concentrated loads using equilibrium equations and force components. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Static Equilibrium Equations (2D Planar)",
        equation: "$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M_z = 0$",
        note: "Forces $F_x$ and $F_y$ in $\\text{kN}$ or $\\text{N}$, and moment $M_z$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$."
      },
      {
        name: "Resultant Support Reaction & Inclination",
        equation: "$R_A = \\sqrt{R_{Ax}^2 + R_{Ay}^2}, \\qquad \\theta = \\tan^{-1}\\!\\left(\\dfrac{R_{Ay}}{R_{Ax}}\\right)$",
        note: "Resultant reaction $R_A$ and components $R_{Ax}, R_{Ay}$ in $\\text{kN}$ or $\\text{N}$, with angle $\\theta$ in degrees or $\\text{rad}$."
      }
    ]
  },
  {
    id: "tos-02",
    course: "theory",
    moduleNumber: "Module 02",
    title: "ANALYSIS OF STATICALLY DETERMINATE BEAMS PART 2",
    youtubeId: "oeAxB3dJztA",
    description: "Demonstrates solving support reactions for beams subjected to inclined point loads, concentrated couples, and uniformly distributed loads, including fixed-support cantilever beams. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Uniformly Distributed Load Resultant",
        equation: "$W = w L, \\qquad \\bar{x} = \\dfrac{L}{2}$",
        note: "Resultant force $W$ in $\\text{kN}$ or $\\text{N}$, uniform load intensity $w$ in $\\text{kN}/\\text{m}$ or $\\text{N}/\\text{mm}$, and span/load length $L$ and centroid $\\bar{x}$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Fixed-Support Moment Equilibrium",
        equation: "$\\sum M_A = M_A + w L \\left(\\dfrac{L}{2}\\right) + P L = 0$",
        note: "Fixed moment $M_A$ and load moments in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$, load $P$ in $\\text{kN}$ or $\\text{N}$, and length $L$ in $\\text{m}$ or $\\text{mm}$."
      }
    ]
  },
  {
    id: "tos-03",
    course: "theory",
    moduleNumber: "Module 03",
    title: "CALCULATION OF REACTIONS USING INTEGRAL CALCULUS?",
    youtubeId: "R-k9q28U1_4",
    description: "Explains finding beam reactions under parabolic area loads using both geometric area-centroid formulas and integral calculus with differential vertical strips. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "nth-Degree Area & Centroid Formula",
        equation: "$A = \\dfrac{b h}{n + 1}, \\qquad \\bar{x} = \\dfrac{b}{n + 2}$",
        note: "Area $A$ in $\\text{kN}$ or $\\text{N}$, curve degree $n$, base $b$ and centroid $\\bar{x}$ in $\\text{m}$ or $\\text{mm}$, and peak intensity $h$ in $\\text{kN}/\\text{m}$."
      },
      {
        name: "Calculus Resultant & Moment Arm Integral",
        equation: "$W_R = \\int_0^b w(x) \\, dx, \\qquad M_R = \\int_0^b d(x) \\, w(x) \\, dx$",
        note: "Resultant load $W_R$ in $\\text{kN}$, moment $M_R$ in $\\text{kN}\\cdot\\text{m}$, distributed load $w(x)$ in $\\text{kN}/\\text{m}$, and coordinates $x, d(x)$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "tos-04",
    course: "theory",
    moduleNumber: "Module 04",
    title: "Beam Deflection: Double Integration Method Part 1",
    youtubeId: "GLWdrgCyCh4",
    description: "Derives the differential equation of the elastic curve from bending mechanics and small-angle curvature assumptions, and reviews advantages and limitations of the double integration method. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Curvature & Flexural Differential Equation",
        equation: "$\\dfrac{1}{\\rho} = \\dfrac{M}{E I}, \\qquad E I \\dfrac{d^2 y}{dx^2} = M(x)$",
        note: "Radius of curvature $\\rho$ and deflection $y$ in $\\text{mm}$ or $\\text{m}$, moment $M(x)$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$, modulus $E$ in $\\text{MPa}$, and moment of inertia $I$ in $\\text{mm}^4$."
      },
      {
        name: "Integrated Slope and Deflection Equations",
        equation: "$E I \\dfrac{dy}{dx} = \\int M(x) \\, dx + C_1, \\qquad E I y = \\iint M(x) \\, dx \\, dx + C_1 x + C_2$",
        note: "Slope $\\dfrac{dy}{dx}$ in $\\text{rad}$, deflection $y$ in $\\text{mm}$ or $\\text{m}$, and integration constants $C_1, C_2$ evaluated from boundary conditions."
      }
    ]
  },
  {
    id: "tos-05",
    course: "theory",
    moduleNumber: "Module 05",
    title: "Beam Deflection: Double Integration Method Part 2",
    youtubeId: "lMLQe-Uq5Cw",
    description: "Applies the double integration method to a beam with a concentrated load to compute flexural rigidity, integration constants, the elastic curve equation, and the slope at the left support. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Rectangular Section Moment of Inertia & Flexural Rigidity",
        equation: "$I = \\dfrac{b h^3}{12}, \\qquad \\text{Flexural Rigidity} = E I$",
        note: "Width $b$, height $h$, and moment of inertia $I$ in $\\text{mm}$ and $\\text{mm}^4$, modulus $E$ in $\\text{MPa}$ ($\\text{N}/\\text{mm}^2$), and $E I$ in $\\text{N}\\cdot\\text{mm}^2$."
      },
      {
        name: "Beam Slope Relation",
        equation: "$\\theta = \\dfrac{dy}{dx} \\approx \\tan\\theta$",
        note: "Slope $\\theta$ in $\\text{rad}$ (convertible to degrees via $\\dfrac{180^\\circ}{\\pi}$)."
      }
    ]
  },
  {
    id: "tos-06",
    course: "theory",
    moduleNumber: "Module 06",
    title: "Beam Deflection: Double Integration Method Part 3",
    youtubeId: "CMzLeOVbUC4",
    description: "Continues the double integration beam example to solve for slope at the right support, midspan deflection, location of maximum deflection where slope is zero, and peak deflection magnitude. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Condition for Maximum Deflection Location",
        equation: "$\\dfrac{dy}{dx} = 0 \\implies y = y_{\\max}$",
        note: "Maximum deflection $y_{\\max}$ and deflection $y$ in $\\text{mm}$ or $\\text{m}$, occurring at position $x$ in $\\text{m}$ or $\\text{mm}$ where slope $\\dfrac{dy}{dx}$ ($\\text{rad}$) is zero."
      },
      {
        name: "Deflection & Slope via Double Integration",
        equation: "$E I y = \\iint M(x) \\, dx \\, dx + C_1 x + C_2, \\qquad E I y' = \\int M(x) \\, dx + C_1$",
        note: "Deflection $y$ in $\\text{mm}$, slope $y'$ in $\\text{rad}$, moment $M(x)$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$, and $E I$ in $\\text{N}\\cdot\\text{mm}^2$."
      }
    ]
  },
  {
    id: "tos-07",
    course: "theory",
    moduleNumber: "Module 07",
    title: "Area Moment Method Example 1 Part 1",
    youtubeId: "PTb_5s7EZL4",
    description: "Introduces the area-moment method on a beam with overhangs by sketching the elastic curve, constructing moment diagrams by parts, using parabolic curve equations, and finding tangential deviation and support slopes. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Tangential Deviation (Second Area-Moment Theorem)",
        equation: "$t_{BA} = \\int_A^B \\dfrac{M \\bar{x}}{E I} \\, dx = -\\dfrac{\\sum (A_i \\bar{x}_i)}{E I}$",
        note: "Tangential deviation $t_{BA}$ in $\\text{mm}$ or $\\text{m}$, moment diagram area $A_i$, centroidal distance $\\bar{x}_i$ to point $B$ in $\\text{m}$ or $\\text{mm}$, $E$ in $\\text{MPa}$, and $I$ in $\\text{mm}^4$."
      },
      {
        name: "First Area-Moment Theorem (Slope Change)",
        equation: "$\\theta_B = \\theta_A + \\int_A^B \\dfrac{M}{E I} \\, dx$",
        note: "Slopes $\\theta_A, \\theta_B$ in $\\text{rad}$, bending moment $M$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$, $E$ in $\\text{MPa}$, and $I$ in $\\text{mm}^4$."
      }
    ]
  },
  {
    id: "tos-08",
    course: "theory",
    moduleNumber: "Module 08",
    title: "Area Moment Method Example 1 Part 2",
    youtubeId: "EIRgjxy2Ltk",
    description: "Demonstrates how to compute beam deflections at specific points using the first and second area-moment theorems by evaluating tangential deviations and applying ratio-and-proportion geometry to the elastic curve. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "First Area-Moment Theorem (Change in Slope)",
        equation: "$\\theta_{BA} = \\theta_B - \\theta_A = \\int_A^B \\dfrac{M}{E I} \\, dx = \\dfrac{\\text{Area}_{AB}}{E I}$",
        note: "$\\theta_{BA}$ in $\\text{rad}$, moment $M$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$, modulus of elasticity $E$ in $\\text{MPa}$ or $\\text{kPa}$, moment of inertia $I$ in $\\text{mm}^4$ or $\\text{m}^4$, and $x$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Second Area-Moment Theorem (Tangential Deviation)",
        equation: "$t_{BA} = \\int_A^B \\dfrac{M \\bar{x}}{E I} \\, dx = \\dfrac{\\sum (A_i \\bar{x}_i)}{E I}$",
        note: "$t_{BA}$ in $\\text{mm}$ or $\\text{m}$, moment diagram area $A_i$, centroidal distance $\\bar{x}_i$ from point $B$ to the centroid of each segment in $\\text{m}$ or $\\text{mm}$, $E$ in $\\text{MPa}$, and $I$ in $\\text{mm}^4$."
      }
    ]
  },
  {
    id: "tos-09",
    course: "theory",
    moduleNumber: "Module 09",
    title: "Area Moment Method Example 1 Part 3",
    youtubeId: "heYPGF4yiO0",
    description: "Continues the overhanging beam deflection analysis using the area-moment method to locate where the beam slope equals zero and determine the maximum deflection magnitude and position. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Maximum Deflection Slope Condition",
        equation: "$\\theta_M = \\theta_A + \\dfrac{\\text{Area}_{AM}}{E I} = 0$",
        note: "Maximum deflection occurs where the slope $\\theta_M$ vanishes ($\\text{rad}$); $\\theta_A$ in $\\text{rad}$, $\\text{Area}_{AM}$ in $\\text{kN}\\cdot\\text{m}^2$, $E$ in $\\text{MPa}$, and $I$ in $\\text{mm}^4$."
      },
      {
        name: "Parabolic Spandrel Area and Centroid",
        equation: "$A_{\\text{spandrel}} = \\dfrac{b h}{n + 1}, \\qquad \\bar{x}_{\\text{base}} = \\dfrac{b}{n + 2}$",
        note: "For a curve of degree $n$ ($n = 2$ for a quadratic parabola), base $b$ and height $h$ in consistent units ($\\text{m}$ or $\\text{mm}$, and $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$)."
      }
    ]
  },
  {
    id: "tos-10",
    course: "theory",
    moduleNumber: "Module 10",
    title: "Area Moment Method Example 2 (Non Prismatic Beam)",
    youtubeId: "RMslEJbQzmE",
    description: "Solves for support reactions, slope, and deflection of a non-prismatic beam with stepped moment of inertia using moment diagrams by parts and the area-moment method. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Non-Prismatic Tangential Deviation",
        equation: "$t_{BA} = \\sum \\left(\\dfrac{A_i \\bar{x}_i}{E I_i}\\right)$",
        note: "$t_{BA}$ in $\\text{mm}$ or $\\text{m}$, segment moment-diagram area $A_i$, centroidal moment arm $\\bar{x}_i$ in $\\text{m}$ or $\\text{mm}$, $E$ in $\\text{MPa}$, and segment moment of inertia $I_i$ in $\\text{mm}^4$."
      },
      {
        name: "Small-Angle Slope Relation",
        equation: "$\\theta_A \\approx \\dfrac{t_{BA}}{L_{AB}}$",
        note: "$\\theta_A$ in $\\text{rad}$, tangential deviation $t_{BA}$ and span length $L_{AB}$ in consistent length units ($\\text{m}$ or $\\text{mm}$)."
      }
    ]
  },
  {
    id: "tos-11",
    course: "theory",
    moduleNumber: "Module 11",
    title: "AREA MOMENT METHOD EXAMPLE 2 (NON PRISMATIC BEAM)",
    youtubeId: "6EeMtl1khIY",
    description: "Walks through non-prismatic beam deflection analysis using moment diagrams by parts and area-moment relationships across regions with varying flexural rigidity. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Moment Diagram by Parts (Concentrated & Uniform Load)",
        equation: "$M_{\\text{point}} = P x, \\qquad M_{\\text{UDL}} = \\dfrac{w x^2}{2}$",
        note: "Moments $M$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$, concentrated load $P$ in $\\text{kN}$ or $\\text{N}$, uniform load $w$ in $\\text{kN}/\\text{m}$, and distance $x$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Deflection via Tangential Deviation & Geometry",
        equation: "$y_C = x_C \\theta_A - t_{CA}$",
        note: "Deflection $y_C$ and tangential deviation $t_{CA}$ in $\\text{mm}$ or $\\text{m}$, distance $x_C$ in $\\text{m}$ or $\\text{mm}$, and slope $\\theta_A$ in $\\text{rad}$."
      }
    ]
  },
  {
    id: "tos-12",
    course: "theory",
    moduleNumber: "Module 12",
    title: "CONJUGATE BEAM METHOD EXAMPLE 1",
    youtubeId: "6Y3Mnp74Nzk",
    description: "Explains the conjugate beam method for determining slopes and deflections of a beam under combined point and uniformly distributed loads by analyzing shear and bending moment on the $M/EI$-loaded conjugate beam. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Conjugate Beam Slope Theorem",
        equation: "$\\theta_{\\text{real}} = V_{\\text{conjugate}}$",
        note: "Real beam slope $\\theta_{\\text{real}}$ in $\\text{rad}$ equals the shear force $V_{\\text{conjugate}}$ on the conjugate beam loaded with $\\dfrac{M}{E I}$."
      },
      {
        name: "Conjugate Beam Deflection Theorem",
        equation: "$\\Delta_{\\text{real}} = M_{\\text{conjugate}}$",
        note: "Real beam deflection $\\Delta_{\\text{real}}$ in $\\text{mm}$ or $\\text{m}$ equals the bending moment $M_{\\text{conjugate}}$ on the conjugate beam loaded with $\\dfrac{M}{E I}$."
      }
    ]
  },
  {
    id: "tos-13",
    course: "theory",
    moduleNumber: "Module 13",
    title: "CONJUGATE BEAM METHOD EXAMPLE 3 - NON PRISMATIC BEAM",
    youtubeId: "rw0v9JVNnYQ",
    description: "Applies the conjugate beam method to a non-prismatic beam with varying moment of inertia to solve for support reactions, midspan slope, and midspan deflection. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Curvature Load Intensity on Conjugate Beam",
        equation: "$w_{\\text{conj}}(x) = \\dfrac{M(x)}{E I(x)}$",
        note: "Distributed load intensity $w_{\\text{conj}}$ in $\\text{kN}/(\\text{m}\\cdot\\text{kN}\\cdot\\text{m}^2)$ or $\\text{rad}/\\text{m}$, real bending moment $M(x)$ in $\\text{kN}\\cdot\\text{m}$, and flexural rigidity $E I(x)$ in $\\text{kN}\\cdot\\text{m}^2$ or $\\text{N}\\cdot\\text{mm}^2$."
      },
      {
        name: "Conjugate Beam Equilibrium (Slope & Deflection)",
        equation: "$\\theta = V_{\\text{conj}}, \\qquad y = M_{\\text{conj}}$",
        note: "Slope $\\theta$ in $\\text{rad}$ and deflection $y$ in $\\text{mm}$ or $\\text{m}$ obtained directly from internal shear and moment in the conjugate beam."
      }
    ]
  },
  {
    id: "tos-14",
    course: "theory",
    moduleNumber: "Module 14",
    title: "VIRTUAL WORK METHOD EXAMPLE 3 (NON-PRISMATIC BEAMS)",
    youtubeId: "94VtkEfw0as",
    description: "Demonstrates the unit-load virtual work method for finding deflection at a specified cross section of a non-prismatic beam by segmenting regions with load and stiffness changes and integrating $M m / (EI)$. Created by ReIgnite Review Center; credits to ReIgnite Review Center for this lecture tutorial.",
    credits: "Video credit: ReIgnite Review Center via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Virtual Work Deflection Integral (Flexure)",
        equation: "$1 \\cdot \\Delta = \\sum \\int_0^L \\dfrac{M(x) \\, m(x)}{E I(x)} \\, dx$",
        note: "Deflection $\\Delta$ in $\\text{mm}$ or $\\text{m}$, real bending moment $M(x)$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$, virtual moment due to unit load $m(x)$, $E$ in $\\text{MPa}$, and $I(x)$ in $\\text{mm}^4$ or $\\text{m}^4$."
      }
    ]
  },
  //==========================================
  // COURSE 6: REINFORCED CONCRETE DESIGN
  // ==========================================
  {
    id: "rcd-01",
    course: "concrete",
    moduleNumber: "Module 01",
    title: "Design of Singly Reinforced Beams",
    youtubeId: "D5NzOWUxazA",
    description:
      "Covers strain and stress conditions for tension-controlled, transition-zone, and compression-controlled singly reinforced concrete beams, load combinations, and step-by-step flexural design and maximum reinforcement ratio calculations under NSCP provisions. Video created by Reignite Review Center (Reignite Review); credited to the original creator for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Balanced Steel Ratio",
        equation: "$\\rho_b = \\dfrac{0.85 \\beta_1 f'_c}{f_y} \\left(\\dfrac{600}{600 + f_y}\\right) \\left(\\dfrac{d_t}{d}\\right)$",
        note: "$f'_c$ and $f_y$ in $\\text{MPa}$, $d_t$ and $d$ in $\\text{mm}$, and $\\beta_1$ is the concrete stress-block depth factor."
      },
      {
        name: "Maximum Steel Ratio (Tension-Controlled)",
        equation: "$\\rho_{\\max, TC} = \\dfrac{0.85 \\beta_1 f'_c}{f_y} \\left(\\dfrac{3}{8}\\right) \\left(\\dfrac{d_t}{d}\\right)$",
        note: "Corresponds to outermost tension reinforcement strain $\\varepsilon_t \\ge 0.005$ and $\\phi = 0.90$."
      },
      {
        name: "Maximum Steel Ratio (Transition Limit)",
        equation: "$\\rho_{\\max, tr} = \\dfrac{0.85 \\beta_1 f'_c}{f_y} \\left(\\dfrac{3}{7}\\right) \\left(\\dfrac{d_t}{d}\\right)$",
        note: "Corresponds to outermost tension reinforcement strain $\\varepsilon_t = 0.004$."
      },
      {
        name: "Required Reinforcement Ratio from Moment Strength",
        equation: "$\\rho = \\dfrac{0.85 f'_c}{f_y} \\left(1 - \\sqrt{1 - \\dfrac{2 R_n}{0.85 f'_c}}\\right)$",
        note: "Coefficient of resistance $R_n = \\dfrac{M_u}{\\phi b d^2}$ in $\\text{MPa}$, with $M_u$ in $\\text{N}\\cdot\\text{mm}$, $b$ and $d$ in $\\text{mm}$, and $A_s = \\rho b d$ in $\\text{mm}^2$."
      },
      {
        name: "Design Flexural Strength",
        equation: "$\\phi M_n = \\phi A_s f_y \\left(d - \\dfrac{a}{2}\\right)$",
        note: "$\\phi M_n$ in $\\text{N}\\cdot\\text{mm}$ (divide by $10^6$ for $\\text{kN}\\cdot\\text{m}$), $A_s$ in $\\text{mm}^2$, $f_y$ in $\\text{MPa}$, $d$ in $\\text{mm}$, and equivalent stress block depth $a = \\dfrac{A_s f_y}{0.85 f'_c b}$ in $\\text{mm}$."
      }
    ]
  },
  {
    id: "rcd-02",
    course: "concrete",
    moduleNumber: "Module 02",
    title: "How to Analyze Singly-Reinforced Beams (Part 1 of 2)",
    youtubeId: "v61REXxiZ6Y",
    description:
      "Demonstrates flexural capacity analysis of singly reinforced rectangular concrete beams with single and multiple reinforcement layers, covering equilibrium ($C = T$), neutral axis depth, steel stress checks, strength reduction factors, and design moment calculation under NSCP provisions. Video created by Reignite Review Center (Reignite Review); credited to the original creator for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Equilibrium of Internal Forces (Yielding Steel)",
        equation: "$0.85 f'_c a b = A_s f_y$",
        note: "$f'_c$ and $f_y$ in $\\text{MPa}$, $a$ and $b$ in $\\text{mm}$, and $A_s$ in $\\text{mm}^2$."
      },
      {
        name: "Neutral Axis Depth and Stress Block Relation",
        equation: "$c = \\dfrac{a}{\\beta_1}, \\qquad a_{\\max} = \\beta_1 \\left(\\dfrac{3}{8} d_t\\right)$",
        note: "$c$, $a$, $a_{\\max}$, and $d_t$ in $\\text{mm}$, with $E_s = 200,000\\text{ MPa}$."
      },
      {
        name: "Steel Stress and Outermost Tension Strain",
        equation: "$f_s = 600 \\left(\\dfrac{d - c}{c}\\right), \\qquad \\varepsilon_t = 0.003 \\left(\\dfrac{d_t - c}{c}\\right)$",
        note: "$f_s$ in $\\text{MPa}$ (capped at $f_y$), $d$, $d_t$, and $c$ in $\\text{mm}$, and $\\varepsilon_t$ dimensionless."
      },
      {
        name: "Transition Strength Reduction Factor",
        equation: "$\\phi = 0.65 + 0.25 \\left(\\dfrac{\\varepsilon_t - f_y / E_s}{0.005 - f_y / E_s}\\right)$",
        note: "Applies when $\\varepsilon_t$ lies between $f_y / E_s$ and $0.005$."
      },
      {
        name: "Design Moment Capacity",
        equation: "$M_u = \\phi M_n = \\phi A_s f_s \\left(d - \\dfrac{a}{2}\\right)$",
        note: "$M_u$ and $\\phi M_n$ in $\\text{N}\\cdot\\text{mm}$ (or $\\text{kN}\\cdot\\text{m}$ when converted by $10^{-6}$), with $f_s = f_y$ when tension reinforcement yields."
      }
    ]
  },
  {
    id: "rcd-03",
    course: "concrete",
    moduleNumber: "Module 03",
    title: "How to Analyze Singly-Reinforced Beams (Part 2 of 2)",
    youtubeId: "6i0RvCpdmug",
    description:
      "Works through additional singly reinforced beam analysis problems covering tension-controlled, transition-zone, and compression-controlled cases for single and multiple rebar layers, including non-yielding steel recomputation, service and factored loads, and flexural strength checks under NSCP provisions. Video created by Reignite Review Center (Reignite Review); credited to the original creator for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Non-Yielding Steel Force Equilibrium",
        equation: "$0.85 f'_c (\\beta_1 c) b = A_s \\left[600 \\left(\\dfrac{d - c}{c}\\right)\\right]$",
        note: "Used to solve for neutral axis depth $c$ in $\\text{mm}$ when actual steel stress $f_s < f_y$."
      },
      {
        name: "Tension Reinforcement Strain",
        equation: "$\\varepsilon_t = 0.003 \\left(\\dfrac{d_t - c}{c}\\right)$",
        note: "$d_t$ and $c$ in $\\text{mm}$; compare $\\varepsilon_t$ against $f_y / E_s$ and $0.005$ to identify compression-controlled, transition, or tension-controlled behavior."
      },
      {
        name: "Nominal and Design Moment Strength",
        equation: "$M_n = A_s f_s \\left(d - \\dfrac{a}{2}\\right), \\qquad \\phi M_n = \\phi M_n$",
        note: "$M_n$ and $\\phi M_n$ in $\\text{N}\\cdot\\text{mm}$ (or $\\text{kN}\\cdot\\text{m}$), $A_s$ in $\\text{mm}^2$, $f_s$ in $\\text{MPa}$, and $d$ and $a$ in $\\text{mm}$."
      },
      {
        name: "Factored Load Combination",
        equation: "$w_u = 1.2 w_D + 1.6 w_L$",
        note: "$w_u$, $w_D$, and $w_L$ in $\\text{kN}/\\text{m}$ for uniform dead and live loads."
      }
    ]
  },
  {
    id: "rcd-04",
    course: "concrete",
    moduleNumber: "Module 04",
    title: "Design of Doubly Reinforced Beams",
    youtubeId: "nML7Te9tj9w",
    description:
      "Presents the design of doubly reinforced concrete beams when applied moment exceeds singly reinforced capacity or beam depth is restricted, covering excess moment ($M_{n2}$), tension and compression steel areas ($A_s$ and $A'_s$), displaced concrete consideration, and bar spacing checks under NSCP provisions. Video created by Reignite Review Center (Reignite Review); credited to the original creator for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Doubly Reinforced Design Moment Equation",
        equation: "$M_u = \\phi (M_{n1} + M_{n2})$",
        note: "$M_u$, $\\phi M_{n1}$, and $\\phi M_{n2}$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$, with $\\phi = 0.90$ for tension-controlled sections."
      },
      {
        name: "Primary and Secondary Nominal Moments",
        equation: "$M_{n1} = 0.85 f'_c a_{\\max} b \\left(d - \\dfrac{a_{\\max}}{2}\\right), \\qquad M_{n2} = A_{s2} f_y (d - d')$",
        note: "$f'_c$ and $f_y$ in $\\text{MPa}$; $a_{\\max}$, $b$, $d$, and $d'$ in $\\text{mm}$; $A_{s2}$ in $\\text{mm}^2$."
      },
      {
        name: "Compression Steel Stress and Area (With Displaced Concrete)",
        equation: "$f'_s = 600 \\left(\\dfrac{c - d'}{c}\\right), \\qquad A'_s (f'_s - 0.85 f'_c) = A_{s2} f_y$",
        note: "If $f'_s \\ge f_y$, set compression steel stress to $f_y$; $A'_s$ and $A_{s2}$ in $\\text{mm}^2$, $c$ and $d'$ in $\\text{mm}$."
      },
      {
        name: "Total Required Tension Steel Area",
        equation: "$A_s = A_{s1} + A_{s2}$",
        note: "$A_s$, $A_{s1}$ (governed by $a_{\\max}$), and $A_{s2}$ in $\\text{mm}^2$."
      }
    ]
  },
  {
    id: "rcd-05",
    course: "concrete",
    moduleNumber: "Module 05",
    title: "How to Analyze Doubly Reinforced Beams (Part 2)",
    youtubeId: "bphaZIu2Wy8",
    description:
      "Walks through analysis of a doubly reinforced rectangular concrete beam with two layers of tension steel, covering force equilibrium, compression and tension steel stress checks, neutral axis recomputation, transition strength reduction factor, and ultimate moment capacity under NSCP provisions. Video created by Reignite Review Center (Reignite Review); credited to the original creator for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Horizontal Force Equilibrium (Yielding Assumption)",
        equation: "$0.85 f'_c a b + A'_s f_y = A_s f_y$",
        note: "$f'_c$ and $f_y$ in $\\text{MPa}$, $a$ and $b$ in $\\text{mm}$, and $A'_s$ and $A_s$ in $\\text{mm}^2$."
      },
      {
        name: "Compression and Tension Steel Stress Checks",
        equation: "$f'_s = 600 \\left(\\dfrac{c - d'}{c}\\right), \\qquad f_s = 600 \\left(\\dfrac{d - c}{c}\\right)$",
        note: "$f'_s$ and $f_s$ in $\\text{MPa}$, with $c$, $d'$, and $d$ in $\\text{mm}$; cap yielded stress at $f_y$."
      },
      {
        name: "Outermost Tension Steel Strain",
        equation: "$\\varepsilon_t = 0.003 \\left(\\dfrac{d_t - c}{c}\\right)$",
        note: "$d_t$ and $c$ in $\\text{mm}$; compare against $f_y / E_s$ and $0.005$ to determine $\\phi$."
      },
      {
        name: "Ultimate Moment Capacity",
        equation: "$\\phi M_n = \\phi \\left[0.85 f'_c a b \\left(d - \\dfrac{a}{2}\\right) + A'_s f'_s (d - d')\\right]$",
        note: "$\\phi M_n$ in $\\text{N}\\cdot\\text{mm}$ (divide by $10^6$ for $\\text{kN}\\cdot\\text{m}$), using actual $f'_s$ (capped at $f_y$) and $a = \\beta_1 c$ in $\\text{mm}$."
      }
    ]
  },
  {
    id: "rcd-06",
    course: "concrete",
    moduleNumber: "Module 06",
    title: "How to Analyze Doubly Reinforced Beams — Multi-Layer & Stress Check",
    youtubeId: "BsexgjTpW3E",
    description:
      "Reinforces analysis of doubly reinforced concrete beams with multiple reinforcement layers and partial yielding checks, demonstrating how to solve for neutral axis depth $c$, evaluate $\\varepsilon_t$ and $\\phi$, and compute nominal and ultimate flexural strength under NSCP provisions. Video created by Reignite Review Center (Reignite Review); credited to the original creator for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Equilibrium with Non-Yielding Tension Steel",
        equation: "$0.85 f'_c (\\beta_1 c) b + A'_s f_y = A_s \\left[600 \\left(\\dfrac{d - c}{c}\\right)\\right]$",
        note: "Applies when compression steel yields ($f'_s \\ge f_y$) and tension steel stress is $f_s < f_y$; $c$, $b$, and $d$ in $\\text{mm}$."
      },
      {
        name: "Transition Zone Reduction Factor",
        equation: "$\\phi = 0.65 + 0.25 \\left(\\dfrac{\\varepsilon_t - f_y / E_s}{0.005 - f_y / E_s}\\right)$",
        note: "Used when $f_y / E_s < \\varepsilon_t < 0.005$, with $\\varepsilon_t = 0.003 \\left(\\dfrac{d_t - c}{c}\\right)$."
      },
      {
        name: "Ultimate Moment Capacity",
        equation: "$\\phi M_n = \\phi (M_{n1} + M_{n2})$",
        note: "$\\phi M_n$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{kN}\\cdot\\text{m}$, where $M_{n1} = 0.85 f'_c a b \\left(d - \\dfrac{a}{2}\\right)$ and $M_{n2} = A'_s f'_s (d - d')$."
      }
    ]
  },
  {
    id: "rcd-07",
    course: "concrete",
    moduleNumber: "Module 07",
    title: "How to Analyze Doubly Reinforced Beams (Part 3)",
    youtubeId: "9La6-1JM7FY",
    description:
      "Solves a doubly reinforced simply supported beam problem with two layers of tension reinforcement and non-yielding tension steel, covering $d_t$ geometry, force equilibrium, stress checks, transition $\\phi$ factor, nominal moments ($M_{n1}$ and $M_{n2}$), ultimate moment capacity, and maximum concentrated live load under NSCP provisions. Video created by Reignite Review Center (Reignite Review); credited to the original creator for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Outermost Tension Effective Depth",
        equation: "$d_t = d + \\dfrac{s_{\\text{clear}}}{2} + \\dfrac{d_b}{2}$",
        note: "$d_t$, $d$, clear layer spacing $s_{\\text{clear}}$, and bar diameter $d_b$ in $\\text{mm}$."
      },
      {
        name: "Secondary Nominal Moment",
        equation: "$M_{n2} = A'_s f'_s (d - d')$",
        note: "$M_{n2}$ in $\\text{N}\\cdot\\text{mm}$ (divide by $10^6$ for $\\text{kN}\\cdot\\text{m}$), $A'_s$ in $\\text{mm}^2$, $f'_s$ in $\\text{MPa}$ (capped at $f_y$), and $d$ and $d'$ in $\\text{mm}$."
      },
      {
        name: "Ultimate Moment Capacity",
        equation: "$\\phi M_n = \\phi \\left[0.85 f'_c a b \\left(d - \\dfrac{a}{2}\\right) + M_{n2}\\right]$",
        note: "$\\phi M_n$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{kN}\\cdot\\text{m}$, with $a = \\beta_1 c$ in $\\text{mm}$ and $\\phi$ evaluated from $\\varepsilon_t$."
      },
      {
        name: "Factored Moment with Dead and Concentrated Live Load",
        equation: "$M_u = 1.2 M_D + 1.6 M_L \\le \\phi M_n$",
        note: "$M_u$, $M_D$, and $M_L$ in $\\text{kN}\\cdot\\text{m}$ for service dead and concentrated live loads."
      }
    ]
  },
  {
    id: "rcd-08",
    course: "concrete",
    moduleNumber: "Module 08",
    title: "Analysis of Doubly Reinforced Triangular Beam",
    youtubeId: "CY-4IzfPYS8",
    description:
      "Demonstrates flexural capacity analysis of a doubly reinforced triangular concrete beam, using section geometry and similar triangles to relate compression block width and depth ($a$), checking compression and tension steel yielding, and computing centroid moment arms and nominal moment capacity under NSCP provisions. Video created by Reignite Review Center (Reignite Review); credited to the original creator for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Triangular Compression Block Force Equilibrium",
        equation: "$0.85 f'_c A_c + A'_s f_y = A_s f_y$",
        note: "For a triangle of base width $x$ and height $a$ (in $\\text{mm}$), $A_c = \\dfrac{1}{2} x a$ in $\\text{mm}^2$, with $f'_c$ and $f_y$ in $\\text{MPa}$ and $A'_s$ and $A_s$ in $\\text{mm}^2$."
      },
      {
        name: "Centroid Distance from Extreme Compression Fiber (Triangle)",
        equation: "$\\bar{y} = \\dfrac{2}{3} a$",
        note: "$\\bar{y}$ and compression block height $a$ in $\\text{mm}$."
      },
      {
        name: "Primary and Secondary Nominal Moments",
        equation: "$M_{n1} = 0.85 f'_c A_c \\left(d - \\dfrac{2}{3} a\\right), \\qquad M_{n2} = A'_s f'_s (d - d')$",
        note: "$M_{n1}$ and $M_{n2}$ in $\\text{N}\\cdot\\text{mm}$ (divide by $10^6$ for $\\text{kN}\\cdot\\text{m}$), with $d$ and $d'$ in $\\text{mm}$."
      },
      {
        name: "Total Nominal Moment Capacity",
        equation: "$M_n = M_{n1} + M_{n2}$",
        note: "$M_n$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{kN}\\cdot\\text{m}$."
      }
    ]
  },
  {
    id: "rcd-09",
    course: "concrete",
    moduleNumber: "Module 09",
    title: "How to Analyze Doubly Reinforced Beams (Part 4)",
    youtubeId: "YixEI1PdjvY",
    description: "Walks through analyzing a doubly reinforced concrete beam with a triangular cross section to determine its nominal moment capacity using SI units and NSCP strength design principles. Created by Reignite Review Center (Reignite Review on YouTube); video credit to Reignite Review Center for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Equilibrium of Axial Forces",
        equation: "$C_c + C_s = T$",
        note: "Equates concrete compression force $C_c$ (in $\\text{N}$) and compression steel force $C_s$ (in $\\text{N}$) to tension steel force $T$ (in $\\text{N}$)."
      },
      {
        name: "Triangular Compression Block Centroid",
        equation: "$\\bar{y} = \\frac{2}{3}a$",
        note: "Locates the centroid distance $\\bar{y}$ (in $\\text{mm}$) from the extreme compression fiber for a triangular compression block of depth $a$ (in $\\text{mm}$)."
      },
      {
        name: "Nominal Moment Capacity",
        equation: "$M_n = M_{n1} + M_{n2} = C_c(d - \\bar{y}) + A_s' f_s'(d - d')$",
        note: "Combines concrete moment contribution $M_{n1}$ and compression steel couple $M_{n2}$ to find nominal moment $M_n$ (in $\\text{N\\cdot mm}$ or $\\text{kN\\cdot m}$), where $d$ and $d'$ are in $\\text{mm}$, $A_s'$ is in $\\text{mm}^2$, and $f_s'$ is in $\\text{MPa}$."
      }
    ]
  },
  {
    id: "rcd-10",
    course: "concrete",
    moduleNumber: "Module 10",
    title: "Design and Analysis of One-Way Slab (Part 1)",
    youtubeId: "OBqglSn6mLI",
    description: "Introduces reinforced concrete slabs, one-way versus two-way span classification, and minimum one-way slab thickness requirements per NSCP 2015 with worked examples. Created by Reignite Review Center (Reignite Review on YouTube); video credit to Reignite Review Center for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "One-Way Slab Aspect Ratio Criterion",
        equation: "$\\frac{L}{S} \\ge 2.0$",
        note: "Classifies a rectangular slab supported on four sides as acting one-way when long span $L$ (in $\\text{m}$) divided by short span $S$ (in $\\text{m}$) is at least $2.0$."
      },
      {
        name: "Yield Strength Modification Factor",
        equation: "$h_{\\min, \\text{mod}} = h_{\\min}\\left(0.4 + \\frac{f_y}{700}\\right)$",
        note: "Modifies NSCP minimum thickness $h_{\\min}$ (in $\\text{mm}$) for reinforcing steel yield strength $f_y$ (in $\\text{MPa}$) other than $420\\text{ MPa}$."
      }
    ]
  },
  {
    id: "rcd-11",
    course: "concrete",
    moduleNumber: "Module 11",
    title: "Design and Analysis of One-Way Slabs (Part 2)",
    youtubeId: "SgZa8-AfP-E",
    description: "Covers NSCP 2015 approximate moment coefficient conditions, span and support face terminology, and positive and negative design moment equations for continuous one-way slabs. Created by Reignite Review Center (Reignite Review on YouTube); video credit to Reignite Review Center for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Adjacent Span Length Limit",
        equation: "$L_{\\text{longer}} \\le 1.2 L_{\\text{shorter}}$",
        note: "Checks that the longer of two adjacent spans (in $\\text{m}$) does not exceed the shorter span (in $\\text{m}$) by more than $20\\%$ for NSCP coefficient applicability."
      },
      {
        name: "Live-to-Dead Load Ratio Limit",
        equation: "$L \\le 3D$",
        note: "Requires factored or service live load $L$ (in $\\text{kPa}$) to not exceed three times dead load $D$ (in $\\text{kPa}$) for approximate moment coefficients."
      },
      {
        name: "Approximate Design Moment",
        equation: "$M_u = \\frac{w_u \\ell_n^2}{c}$",
        note: "Computes factored moment $M_u$ (in $\\text{kN\\cdot m}$ per $\\text{m}$ width) from factored load $w_u$ (in $\\text{kN/m}$), clear span $\\ell_n$ (in $\\text{m}$), and NSCP moment denominator $c$."
      }
    ]
  },
  {
    id: "rcd-12",
    course: "concrete",
    moduleNumber: "Module 12",
    title: "Design and Analysis of One-Way Slabs (Part 3)",
    youtubeId: "QYI_C-zPoJI",
    description: "Demonstrates how to compute factored loads on a 1 m design strip, determine clear spans, and evaluate ultimate bending moments at supports and midspans for continuous one-way slabs. Created by Reignite Review Center (Reignite Review on YouTube); video credit to Reignite Review Center for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Factored Strip Load",
        equation: "$w_u = 1.2 D(1\\text{ m}) + 1.6 L(1\\text{ m})$",
        note: "Calculates factored load $w_u$ (in $\\text{kN/m}$) across a $1\\text{ m}$ slab strip from dead load $D$ (in $\\text{kPa}$) and live load $L$ (in $\\text{kPa}$)."
      },
      {
        name: "Average Adjacent Clear Span",
        equation: "$\\ell_{n, \\text{avg}} = \\frac{\\ell_{n1} + \\ell_{n2}}{2}$",
        note: "Evaluates average clear span $\\ell_{n, \\text{avg}}$ (in $\\text{m}$) of adjacent clear spans $\\ell_{n1}$ and $\\ell_{n2}$ (in $\\text{m}$) for negative support moments."
      }
    ]
  },
  {
    id: "rcd-13",
    course: "concrete",
    moduleNumber: "Module 13",
    title: "Design and Analysis One-Way Slab (Part 4)",
    youtubeId: "4mfpoCHUZIo",
    description: "Explains flexural reinforcement design, bar spacing calculations, maximum spacing checks, and shrinkage and temperature reinforcement detailing for one-way slabs per NSCP 2015. Created by Reignite Review Center (Reignite Review on YouTube); video credit to Reignite Review Center for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Flexural Resistance Coefficient",
        equation: "$R_n = \\frac{M_u}{\\phi b d^2}$",
        note: "Computes nominal resistance factor $R_n$ (in $\\text{MPa}$) using factored moment $M_u$ (in $\\text{N\\cdot mm}$), strength reduction factor $\\phi$, strip width $b = 1000\\text{ mm}$, and effective depth $d$ (in $\\text{mm}$)."
      },
      {
        name: "Reinforcement Spacing for 1 m Strip",
        equation: "$s = \\frac{1000 A_b}{A_s}$",
        note: "Determines center-to-center bar spacing $s$ (in $\\text{mm}$) for a $1000\\text{ mm}$ strip from single-bar area $A_b$ (in $\\text{mm}^2$) and required steel area $A_s$ (in $\\text{mm}^2$)."
      },
      {
        name: "Maximum Main Bar Spacing",
        equation: "$s_{\\max} = \\min(3h, 450\\text{ mm})$",
        note: "Limits maximum spacing $s_{\\max}$ (in $\\text{mm}$) of main flexural bars in one-way slabs based on slab thickness $h$ (in $\\text{mm}$)."
      }
    ]
  },
  {
    id: "rcd-14",
    course: "concrete",
    moduleNumber: "Module 14",
    title: "Shear Strength in Reinforced Concrete Beams Part 1",
    youtubeId: "jM_Ry1Ko_ZI",
    description: "Presents NSCP 2015 one-way beam shear design principles, critical shear sections, concrete and stirrup shear capacities, axial force modifiers, and stirrup spacing limits. Created by Reignite Review Center (Reignite Review on YouTube); video credit to Reignite Review Center for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "One-Way Shear Design Inequality",
        equation: "$V_u \\le \\phi V_n = \\phi(V_c + V_s)$",
        note: "Ensures factored shear $V_u$ (in $\\text{N}$) does not exceed design shear strength $\\phi V_n$ (in $\\text{N}$), combining concrete shear $V_c$ (in $\\text{N}$) and steel shear $V_s$ (in $\\text{N}$)."
      },
      {
        name: "Simplified Concrete Shear Strength",
        equation: "$V_c = 0.17\\lambda\\sqrt{f_c'}\\,b_w d$",
        note: "Estimates concrete shear capacity $V_c$ (in $\\text{N}$) for nonprestressed members without axial force using lightweight factor $\\lambda$, concrete strength $f_c'$ (in $\\text{MPa}$), web width $b_w$ (in $\\text{mm}$), and effective depth $d$ (in $\\text{mm}$)."
      },
      {
        name: "Vertical Stirrup Shear Strength",
        equation: "$V_s = \\frac{A_v f_{yt} d}{s}$",
        note: "Calculates shear contribution $V_s$ (in $\\text{N}$) of vertical stirrups with leg area $A_v$ (in $\\text{mm}^2$), stirrup yield strength $f_{yt}$ (in $\\text{MPa}$), effective depth $d$ (in $\\text{mm}$), and spacing $s$ (in $\\text{mm}$)."
      }
    ]
  },
  {
    id: "rcd-15",
    course: "concrete",
    moduleNumber: "Module 15",
    title: "Shear Strength in Reinforced Concrete Beams Part 2",
    youtubeId: "XdpsYDAEWlc",
    description: "Solves a complete reinforced concrete beam shear problem in SI units, covering self-weight and factored shear at critical section d, section adequacy, stirrup spacing, and distance where stirrups are no longer required. Created by Reignite Review Center (Reignite Review on YouTube); video credit to Reignite Review Center for educational reference.",
    credits: "Video credit: Reignite Review Center (Reignite Review) via YouTube. Shared for educational reference.",
    formulas: [
      {
        name: "Beam Self-Weight per Unit Length",
        equation: "$w_{sw} = \\gamma_c b_w h$",
        note: "Computes beam self-weight $w_{sw}$ (in $\\text{kN/m}$) from concrete unit weight $\\gamma_c$ (in $\\text{kN/m}^3$), width $b_w$ (in $\\text{m}$), and overall height $h$ (in $\\text{m}$)."
      },
      {
        name: "Upper Limit on Stirrup Shear Strength",
        equation: "$V_{s, \\max} = 0.67\\sqrt{f_c'}\\,b_w d$",
        note: "Checks section adequacy in $\\text{N}$ using concrete compressive strength $f_c'$ (in $\\text{MPa}$), web width $b_w$ (in $\\text{mm}$), and effective depth $d$ (in $\\text{mm}$)."
      }
    ]
  }
];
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
  }
];

function buildDataIndexes(modules, solvers) {
  if (Object.prototype.hasOwnProperty.call(COURSES, "all")) {
    throw new Error('"all" is reserved for the all-courses filter.');
  }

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
      const searchableFields =
        kind === "module"
          ? [
              item.title,
              item.description,
              item.moduleNumber,
              courseText,
              ...(Array.isArray(item.formulas)
                ? item.formulas.flatMap((formula) => [
                    formula.name,
                    formula.equation,
                    formula.note
                  ])
                : [])
            ]
          : [item.title, item.summary, courseText];
      searchIndex.set(
        item.id,
        searchableFields.map((value) => String(value ?? "").toLowerCase())
      );
    });
  }

  addItems(modules, "module");
  addItems(solvers, "solver");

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

const DATA_INDEXES = buildDataIndexes(MODULES_DATA, SOLVERS_DATA);
const DATA_BY_ID = DATA_INDEXES.allById;
const MODULES_BY_ID = DATA_INDEXES.modulesById;
const SOLVERS_BY_ID = DATA_INDEXES.solversById;
const MODULES_BY_COURSE = DATA_INDEXES.modulesByCourse;
const SOLVERS_BY_COURSE = DATA_INDEXES.solversByCourse;
const MODULE_SEARCH_INDEX = DATA_INDEXES.moduleSearchIndex;
const SOLVER_SEARCH_INDEX = DATA_INDEXES.solverSearchIndex;
