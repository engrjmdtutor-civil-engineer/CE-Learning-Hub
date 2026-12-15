const COURSES = {
  strength: "Strength of Materials",
  steel: "Steel Design"
};

const MODULES_DATA = [
  // ==========================================
  // COURSE 1: STRENGTH OF MATERIALS
  // ==========================================
  {
    id: "som-02",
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
        note: "$R$ in N; $\\sum F_x$ and $\\sum F_y$ are algebraic sums of force components in N."
      },
      {
        name: "Direction of Resultant",
        equation: "$\\theta = \\tan^{-1}\\left(\\dfrac{|\\sum F_y|}{|\\sum F_x|}\\right)$",
        note: "$\\theta$ in degrees; quadrant is determined from the signs of $\\sum F_x$ and $\\sum F_y$."
      },
      {
        name: "Force Components",
        equation: "$F_x = F \\cos\\theta, \\qquad F_y = F \\sin\\theta$",
        note: "$F$ in N; $\\theta$ = angle of force from the horizontal in degrees."
      },
      {
        name: "Moment of a Force about a Point",
        equation: "$M_O = F d$",
        note: "$M_O$ in N·mm or N·m; $F$ in N; $d$ = perpendicular distance from point $O$ to the line of action in mm or m."
      },
      {
        name: "Equations of Static Equilibrium",
        equation: "$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Applicable to a rigid body in static equilibrium under coplanar forces; moments may be summed about any convenient point."
      },
      {
        name: "Resultant of Parallel Forces",
        equation: "$R = \\sum F, \\qquad x_R = \\dfrac{\\sum M_O}{R}$",
        note: "$R$ in N; $x_R$ = location of resultant from reference point $O$ in mm or m; $\\sum M_O$ in N·mm or N·m."
      }
    ]
  }
  ,{
    id: "som-03",
    course: "strength",
    moduleNumber: "Chapter 1",
    title: "Review of Force Mechanics — Part 2: Sample Problems",
    youtubeId: "VE-997ycH04",
    description:
      "Continues the review of force mechanics with worked sample problems on the resultant and direction of concurrent force systems, moments about a point, support reactions, and the application of equilibrium equations to determine unknown forces in statically determinate systems.",
    formulas: [
      {
        name: "Resultant of Concurrent Coplanar Forces",
        equation: "$R = \\sqrt{\\left(\\sum F_x\\right)^2 + \\left(\\sum F_y\\right)^2}$",
        note: "$R$ in N; $\\sum F_x$ and $\\sum F_y$ in N."
      },
      {
        name: "Equilibrium Equations",
        equation: "$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Use with a complete free-body diagram; moments in N·mm or N·m."
      },
      {
        name: "Moment Equilibrium about a Point",
        equation: "$\\sum M_A = 0$",
        note: "$M_A$ in N·mm or N·m; choose point $A$ to eliminate one unknown reaction."
      },
      {
        name: "Simply Supported Beam Reactions — Point Load",
        equation: "$R_A = \\dfrac{P b}{L}, \\qquad R_B = \\dfrac{P a}{L}$",
        note: "$R_A$ and $R_B$ in N; $P$ in N; $a$ and $b$ = distances from supports to the load in mm or m; $L = a + b$ in mm or m."
      },
      {
        name: "Force Components",
        equation: "$F_x = F \\cos\\theta, \\qquad F_y = F \\sin\\theta$",
        note: "$F$ in N; $\\theta$ in degrees from the horizontal."
      },
      {
        name: "Resultant of Parallel Forces",
        equation: "$R = \\sum F, \\qquad x_R = \\dfrac{\\sum M_O}{R}$",
        note: "$R$ in N; $x_R$ in mm or m; $\\sum M_O$ in N·mm or N·m."
      }
    ]
  }
  ,{
    id: "som-04",
    course: "strength",
    moduleNumber: "Chapter 1",
    title: "Review of Force Mechanics — Sample Problem 3",
    youtubeId: "Blb5ZMMkCi4",
    description:
      "Presents an additional worked sample problem on force mechanics, applying equilibrium equations, moment summation, and force resolution to solve for unknown reactions and internal forces in a statically determinate structure.",
    formulas: [
      {
        name: "Equilibrium Equations",
        equation: "$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Apply to the free-body diagram of the entire structure or a selected part."
      },
      {
        name: "Moment of a Force about a Point",
        equation: "$M_O = F d$",
        note: "$M_O$ in N·mm or N·m; $F$ in N; $d$ in mm or m."
      },
      {
        name: "Resultant of Concurrent Forces",
        equation: "$R = \\sqrt{\\left(\\sum F_x\\right)^2 + \\left(\\sum F_y\\right)^2}$",
        note: "$R$ in N; $\\sum F_x$ and $\\sum F_y$ in N."
      },
      {
        name: "Moment Equilibrium about a Joint",
        equation: "$\\sum M_A = 0$",
        note: "$M_A$ in N·mm or N·m; select $A$ to eliminate an unknown force that passes through $A$."
      },
      {
        name: "Force Resolution",
        equation: "$F_x = F \\cos\\theta, \\qquad F_y = F \\sin\\theta$",
        note: "$F$ in N; $\\theta$ in degrees."
      }
    ]
  }
  ,{
    id: "som-05",
    course: "strength",
    moduleNumber: "Chapter 2",
    title: "Normal Stress — Sample Problems",
    youtubeId: "2349IyLFgHc",
    description:
      "Covers worked sample problems on normal stress, applying the average normal stress formula to axially loaded members, evaluating stress on inclined planes, and verifying allowable stress and factor of safety.",
    formulas: [
      {
        name: "Average Normal Stress",
        equation: "$\\sigma = \\dfrac{P}{A}$",
        note: "$\\sigma$ in MPa; $P$ = axial force in N; $A$ = cross-sectional area in mm². Tension is positive, compression is negative."
      },
      {
        name: "Normal Stress on an Inclined Plane",
        equation: "$\\sigma_\\theta = \\sigma \\cos^2\\theta$",
        note: "$\\sigma_\\theta$ and $\\sigma$ in MPa; $\\theta$ in degrees measured from the plane normal to the cross section."
      },
      {
        name: "Shear Stress on an Inclined Plane",
        equation: "$\\tau_\\theta = \\sigma \\sin\\theta \\cos\\theta$",
        note: "$\\tau_\\theta$ and $\\sigma$ in MPa; $\\theta$ in degrees."
      },
      {
        name: "Maximum In-Plane Shear Stress",
        equation: "$\\tau_{max} = \\dfrac{\\sigma}{2}$",
        note: "Occurs at $\\theta = 45^\\circ$; $\\tau_{max}$ and $\\sigma$ in MPa."
      },
      {
        name: "Factor of Safety",
        equation: "$FS = \\dfrac{\\sigma_{fail}}{\\sigma_{allow}}$",
        note: "Dimensionless; $\\sigma_{fail}$ and $\\sigma_{allow}$ in MPa. Use yield or ultimate stress as appropriate."
      },
      {
        name: "Axial Deformation",
        equation: "$\\delta = \\dfrac{P L}{A E}$",
        note: "$\\delta$ in mm; $P$ in N; $L$ in mm; $A$ in mm²; $E$ in MPa."
      },
      {
        name: "Normal Strain",
        equation: "$\\epsilon = \\dfrac{\\delta}{L}$",
        note: "Dimensionless; $\\delta$ and $L$ in mm."
      },
      {
        name: "Hooke's Law — Uniaxial",
        equation: "$\\sigma = E \\epsilon$",
        note: "$\\sigma$ and $E$ in MPa; $\\epsilon$ dimensionless."
      }
    ]
  }
  ,{
    id: "som-06",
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
        note: "$\\tau$ in MPa; $V$ = internal shear force in N; $A$ = shear area in mm²."
      },
      {
        name: "Shear Stress in a Single-Shear Bolt",
        equation: "$\\tau = \\dfrac{P}{A_b}, \\qquad A_b = \\dfrac{\\pi d^2}{4}$",
        note: "$\\tau$ in MPa; $P$ in N; $d$ = bolt diameter in mm; $A_b$ in mm²."
      },
      {
        name: "Shear Stress in a Double-Shear Bolt",
        equation: "$\\tau = \\dfrac{P}{2 A_b}$",
        note: "$\\tau$ in MPa; $P$ in N; $A_b$ in mm². Two shear planes share the load."
      },
      {
        name: "Punching Shear Stress",
        equation: "$\\tau = \\dfrac{P}{\\pi d t}$",
        note: "$\\tau$ in MPa; $P$ in N; $d$ = punch diameter in mm; $t$ = plate thickness in mm."
      },
      {
        name: "Shear Stress on an Inclined Plane under Axial Load",
        equation: "$\\tau_\\theta = \\dfrac{\\sigma}{2}\\sin 2\\theta$",
        note: "$\\tau_\\theta$ and $\\sigma = P/A$ in MPa; $\\theta$ in degrees; maximum at $\\theta = 45^\\circ$."
      },
      {
        name: "Shear Strain",
        equation: "$\\gamma = \\dfrac{\\delta_s}{L}$",
        note: "Dimensionless; $\\delta_s$ = shear displacement in mm; $L$ in mm."
      },
      {
        name: "Shear Modulus",
        equation: "$\\tau = G \\gamma$",
        note: "$\\tau$ and $G$ in MPa; $\\gamma$ dimensionless."
      }
    ]
  }   ,{
    id: "som-07",
    course: "strength",
    moduleNumber: "Chapter 2",
    title: "Stress — Sample Problems",
    youtubeId: "17ietwS6kjo",
    description:
      "Presents worked sample problems on normal, shear, and bearing stress in axially loaded members and bolted or pinned connections. Includes evaluation of stress on inclined planes, identification of the critical stress component, and verification of allowable stress and factor of safety.",
    formulas: [
      {
        name: "Average Normal Stress",
        equation: "$\\sigma = \\dfrac{P}{A}$",
        note: "$\\sigma$ in MPa; $P$ = axial force in N; $A$ = cross-sectional area in mm². Tension is positive and compression is negative."
      },
      {
        name: "Average Shear Stress",
        equation: "$\\tau = \\dfrac{V}{A}$",
        note: "$\\tau$ in MPa; $V$ = internal shear force in N; $A$ = shear area in mm²."
      },
      {
        name: "Bearing Stress",
        equation: "$\\sigma_b = \\dfrac{P}{d t}$",
        note: "$\\sigma_b$ in MPa; $P$ in N; $d$ = bolt or pin diameter in mm; $t$ = plate thickness in mm."
      },
      {
        name: "Normal Stress on an Inclined Plane",
        equation: "$\\sigma_\\theta = \\sigma \\cos^2\\theta$",
        note: "$\\sigma_\\theta$ and $\\sigma$ in MPa; $\\theta$ in degrees measured from the normal to the cross section."
      },
      {
        name: "Shear Stress on an Inclined Plane",
        equation: "$\\tau_\\theta = \\sigma \\sin\\theta \\cos\\theta = \\dfrac{\\sigma}{2}\\sin 2\\theta$",
        note: "$\\tau_\\theta$ and $\\sigma$ in MPa; maximum shear stress occurs at $\\theta = 45^\\circ$."
      },
      {
        name: "Allowable Stress",
        equation: "$\\sigma_{allow} = \\dfrac{\\sigma_{fail}}{FS}$",
        note: "$\\sigma_{allow}$ and $\\sigma_{fail}$ in MPa; $FS$ = factor of safety, dimensionless. Use yield or ultimate stress as appropriate."
      }
    ]
  }
  ,{
    id: "som-08",
    course: "strength",
    moduleNumber: "Chapter 3",
    title: "Axial Deformation — Sample Problems",
    youtubeId: "KHRjxtb7tNs",
    description:
      "Covers worked sample problems on axial deformation of prismatic and stepped members under axial loads. Applies the axial deformation formula to single and multi-segment bars, evaluates normal strain and stress from deformation, and verifies compatibility of displacements in connected members.",
    formulas: [
      {
        name: "Axial Deformation",
        equation: "$\\delta = \\dfrac{P L}{A E}$",
        note: "$\\delta$ in mm; $P$ in N; $L$ in mm; $A$ in mm²; $E$ in MPa."
      },
      {
        name: "Total Axial Deformation — Multi-Segment Bar",
        equation: "$\\delta_{total} = \\sum \\dfrac{P_i L_i}{A_i E_i}$",
        note: "$\\delta_{total}$ in mm; sum over each segment with constant $P_i$, $L_i$, $A_i$, and $E_i$; use tension positive and compression negative."
      },
      {
        name: "Normal Strain",
        equation: "$\\varepsilon = \\dfrac{\\delta}{L}$",
        note: "$\\varepsilon$ dimensionless; $\\delta$ and $L$ in mm."
      },
      {
        name: "Hooke's Law — Uniaxial",
        equation: "$\\sigma = E \\varepsilon$",
        note: "$\\sigma$ and $E$ in MPa; $\\varepsilon$ dimensionless."
      },
      {
        name: "Axial Stiffness",
        equation: "$k = \\dfrac{A E}{L}$",
        note: "$k$ in N/mm; $A$ in mm²; $E$ in MPa; $L$ in mm. Relation: $P = k \\delta$."
      },
      {
        name: "Poisson's Ratio",
        equation: "$\\nu = -\\dfrac{\\varepsilon_{lat}}{\\varepsilon_{long}}$",
        note: "$\\nu$ dimensionless; $\\varepsilon_{lat}$ and $\\varepsilon_{long}$ are lateral and longitudinal strains."
      }
    ]
  }
  ,{
    id: "som-09",
    course: "strength",
    moduleNumber: "Chapter 3",
    title: "Axial Deformation — Sample Problem",
    youtubeId: "NW69CD4AH6k",
    description:
      "Presents a worked sample problem on axial deformation involving a stepped or compound bar under concentrated axial loads. Determines the internal axial force in each segment, computes individual and total deformations, and applies compatibility to verify the displacement of the loaded point.",
    formulas: [
      {
        name: "Axial Deformation",
        equation: "$\\delta = \\dfrac{P L}{A E}$",
        note: "$\\delta$ in mm; $P$ in N; $L$ in mm; $A$ in mm²; $E$ in MPa."
      },
      {
        name: "Total Deformation",
        equation: "$\\delta_{total} = \\sum \\delta_i = \\sum \\dfrac{P_i L_i}{A_i E_i}$",
        note: "$\\delta_{total}$ in mm; sum segment deformations with consistent sign convention."
      },
      {
        name: "Internal Axial Force by Sectioning",
        equation: "$P_{internal} = \\sum F_{axial}$",
        note: "$P_{internal}$ in N; sum forces on one side of the cut using the free-body diagram."
      },
      {
        name: "Compatibility of Displacements",
        equation: "$\\sum \\delta_i = \\delta_{specified} \\quad \\text{or} \\quad \\sum \\delta_i = 0$",
        note: "Use for rigid bars or linked members; $\\delta_i$ in mm; include geometry relations when the bar rotates."
      },
      {
        name: "Normal Stress Check",
        equation: "$\\sigma = \\dfrac{P}{A} \\leq \\sigma_{allow}$",
        note: "$\\sigma$ and $\\sigma_{allow}$ in MPa; $P$ in N; $A$ in mm²."
      },
      {
        name: "Normal Strain",
        equation: "$\\varepsilon = \\dfrac{\\delta}{L}$",
        note: "$\\varepsilon$ dimensionless; $\\delta$ and $L$ in mm."
      }
    ]
  }
  ,{
    id: "som-10",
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
        note: "$\\delta_{total}$ in mm; for a bar restrained at both ends with no gap, $\\delta_{support} = 0$; $\\alpha$ in 1/°C; $\\Delta T$ in °C."
      },
      {
        name: "Thermal Deformation",
        equation: "$\\delta_T = \\alpha L \\Delta T$",
        note: "$\\delta_T$ in mm; $\\alpha$ = coefficient of thermal expansion in 1/°C; $L$ in mm; $\\Delta T$ in °C."
      },
      {
        name: "Mechanical Deformation",
        equation: "$\\delta_P = \\dfrac{P L}{A E}$",
        note: "$\\delta_P$ in mm; $P$ in N; $L$ in mm; $A$ in mm²; $E$ in MPa."
      },
      {
        name: "Thermal Stress — Fully Restrained Bar",
        equation: "$\\sigma_T = -E \\alpha \\Delta T$",
        note: "$\\sigma_T$ in MPa; negative indicates compression when $\\Delta T$ is positive and the bar is fully restrained; $E$ in MPa; $\\alpha$ in 1/°C."
      },
      {
        name: "Thermal Stress — Partially Restrained Bar",
        equation: "$\\sigma = E\\left(\\alpha \\Delta T - \\dfrac{\\delta}{L}\\right)$",
        note: "$\\sigma$ in MPa; $\\delta$ = actual elongation in mm; $L$ in mm; $E$ in MPa."
      },
      {
        name: "Reaction for a Bar with a Gap",
        equation: "$R = A E\\left(\\alpha \\Delta T - \\dfrac{\\delta_{gap}}{L}\\right) \\quad \\text{for} \\quad \\alpha L \\Delta T > \\delta_{gap}$",
        note: "$R$ in N; $\\delta_{gap}$ in mm; $A$ in mm²; $E$ in MPa; $L$ in mm. Contact occurs only when thermal expansion exceeds the gap."
      },
      {
        name: "Superposition of Deformations",
        equation: "$\\delta = \\delta_P + \\delta_T = \\dfrac{P L}{A E} + \\alpha L \\Delta T$",
        note: "$\\delta$ in mm; use consistent sign convention for mechanical and thermal effects."
      }
    ]
  }
  ,{
    id: "som-11",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Bending Concepts",
    youtubeId: "jDWpJmU1HAg",
    description:
      "Introduces the fundamental concepts of bending in beams, including internal shear force and bending moment, differential relationships between load, shear, and moment, the flexure formula, and the moment-curvature relationship. Covers section modulus and the distribution of bending stress across the depth of a beam.",
    formulas: [
      {
        name: "Internal Shear Force",
        equation: "$V = \\sum F_y$",
        note: "$V$ in N; sum of transverse forces on one side of the section using the free-body diagram and sign convention."
      },
      {
        name: "Internal Bending Moment",
        equation: "$M = \\sum M_{section}$",
        note: "$M$ in N·mm; sum of moments about the section on one side of the cut."
      },
      {
        name: "Differential Relationships",
        equation: "$\\dfrac{dV}{dx} = -w, \\qquad \\dfrac{dM}{dx} = V$",
        note: "$V$ in N; $M$ in N·mm; $w$ = distributed load in N/mm; $x$ in mm."
      },
      {
        name: "Flexure Formula",
        equation: "$\\sigma = -\\dfrac{M y}{I}$",
        note: "$\\sigma$ in MPa; $M$ in N·mm; $y$ in mm from the neutral axis; $I$ in mm⁴. The sign depends on the chosen sign convention."
      },
      {
        name: "Maximum Bending Stress",
        equation: "$\\sigma_{max} = \\dfrac{M c}{I} = \\dfrac{M}{S}$",
        note: "$\\sigma_{max}$ in MPa; $c$ = distance from neutral axis to extreme fiber in mm; $S$ = section modulus in mm³."
      },
      {
        name: "Section Modulus",
        equation: "$S = \\dfrac{I}{c}$",
        note: "$S$ in mm³; $I$ in mm⁴; $c$ in mm."
      },
      {
        name: "Moment-Curvature Relationship",
        equation: "$\\dfrac{1}{\\rho} = \\dfrac{M}{E I}$",
        note: "$\\rho$ = radius of curvature in mm; $M$ in N·mm; $E$ in MPa; $I$ in mm⁴."
      }
    ]
  }  ,{
    id: "som-12",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Shear and Moment Diagram — Function Method (Sample Problem 1)",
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
        name: "Equilibrium Equations",
        equation: "$\\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Applied to the free-body diagram of the beam or of a cut segment; moments in N·mm."
      }
    ]
  }
  ,{
    id: "som-13",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Shear and Moment Diagram — Function and Area Methods (Sample Problem)",
    youtubeId: "U6uBznIRr38",
    description: "Demonstrates the construction of shear and moment diagrams using both the function method and the area method on the same beam problem. Covers derivation of shear and moment equations, evaluation of areas under the load and shear diagrams, and verification that both methods produce identical diagrams.",
    formulas: [
      {
        name: "Shear Function (Function Method)",
        equation: "$V(x) = \\sum F_y$",
        note: "$V(x)$ in N; sum of vertical forces to one side of the section at position $x$ in mm."
      },
      {
        name: "Moment Function (Function Method)",
        equation: "$M(x) = \\sum M_{\\text{section}}$",
        note: "$M(x)$ in N·mm; sum of moments about the section at position $x$ in mm."
      },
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
  }
  ,{
    id: "som-14",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Shear and Moment Diagram — Area Method (Sample Problem)",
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
      },
      {
        name: "Area Under Shear Diagram — Change in Moment",
        equation: "$\\Delta M = \\text{area of shear diagram}$",
        note: "$\\Delta M$ in N·mm; area computed from the shear diagram between two points in mm."
      },
      {
        name: "Concentrated Load Jump in Shear",
        equation: "$V_{\\text{after}} = V_{\\text{before}} - P$",
        note: "$V_{\\text{after}}$ and $V_{\\text{before}}$ in N; $P$ in N; the shear diagram drops by $P$ at the load point for a downward load."
      },
      {
        name: "Concentrated Moment Jump in Moment",
        equation: "$M_{\\text{after}} = M_{\\text{before}} + M_0$",
        note: "$M_{\\text{after}}$ and $M_{\\text{before}}$ in N·mm; $M_0$ in N·mm; the moment diagram jumps by the magnitude of the applied moment."
      },
      {
        name: "Equilibrium Check",
        equation: "$\\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Used to compute reactions before constructing the diagrams; forces in N; moments in N·mm."
      }
    ]
  }
  ,{
    id: "som-15",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Flexure Formula Concept — Bending Stress",
    youtubeId: "6MwB7ha18uc",
    description: "Introduces the flexure formula for bending stress in beams, covering its derivation from the moment-curvature relationship, the assumption that plane sections remain plane, the linear distribution of strain and stress across the depth, and the location of the neutral axis at the centroid. Explains the roles of moment of inertia, distance from the neutral axis, and section modulus in determining maximum bending stress.",
    formulas: [
      {
        name: "Flexure Formula",
        equation: "$\\sigma = -\\dfrac{M y}{I}$",
        note: "$\\sigma$ in MPa; $M$ in N·mm; $y$ = distance from neutral axis in mm (positive upward); $I$ = moment of inertia about the neutral axis in mm⁴."
      },
      {
        name: "Maximum Bending Stress",
        equation: "$\\sigma_{max} = \\dfrac{M c}{I} = \\dfrac{M}{S}$",
        note: "$\\sigma_{max}$ in MPa; $c$ = distance from neutral axis to extreme fiber in mm; $S$ = section modulus in mm³."
      },
      {
        name: "Section Modulus",
        equation: "$S = \\dfrac{I}{c}$",
        note: "$S$ in mm³; $I$ in mm⁴; $c$ in mm."
      },
      {
        name: "Moment-Curvature Relationship",
        equation: "$\\dfrac{1}{\\rho} = \\dfrac{M}{E I}$",
        note: "$\\rho$ = radius of curvature in mm; $M$ in N·mm; $E$ in MPa; $I$ in mm⁴."
      },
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
  }
  ,{
    id: "som-16",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Flexure Formula — Sample Problems",
    youtubeId: "umZuUjfp3Js",
    description: "Presents sample problems applying the flexure formula to determine bending stresses in beams with various cross sections. Covers calculation of centroid and moment of inertia for built-up and composite sections, evaluation of maximum tensile and compressive bending stresses, and verification against allowable stresses.",
    formulas: [
      {
        name: "Flexure Formula",
        equation: "$\\sigma = -\\dfrac{M y}{I}$",
        note: "$\\sigma$ in MPa; $M$ in N·mm; $y$ in mm from neutral axis; $I$ in mm⁴."
      },
      {
        name: "Maximum Bending Stress",
        equation: "$\\sigma_{max} = \\dfrac{M c}{I}$",
        note: "$\\sigma_{max}$ in MPa; $c$ = distance from neutral axis to extreme fiber in mm; $M$ in N·mm; $I$ in mm⁴."
      },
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
  }  ,{
    id: "som-17",
    course: "strength",
    moduleNumber: "Chapter 4",
    title: "Area Method — Shear and Moment Diagram Sample Problem",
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
        name: "Change in Shear from Uniform Load",
        equation: "$\\Delta V = -w L$",
        note: "$\\Delta V$ in N; $w$ = uniform load in N/mm; $L$ = length of loaded segment in mm. Downward load reduces shear in the area-method sign convention."
      },
      {
        name: "Change in Shear from Triangular Load",
        equation: "$\\Delta V = -\\dfrac{1}{2} w_0 L$",
        note: "$\\Delta V$ in N; $w_0$ = peak triangular load in N/mm; $L$ = base length in mm."
      },
      {
        name: "Change in Moment from Shear Diagram Area",
        equation: "$\\Delta M = \\text{area under shear diagram}$",
        note: "$\\Delta M$ in N·mm; area is computed between two sections along the beam using the shear diagram in N and the segment length in mm."
      },
      {
        name: "Jump in Shear at a Concentrated Load",
        equation: "$V_{\\text{after}} = V_{\\text{before}} - P$",
        note: "$V_{\\text{after}}$ and $V_{\\text{before}}$ in N; $P$ = downward concentrated load in N."
      },
      {
        name: "Jump in Moment at a Concentrated Moment",
        equation: "$M_{\\text{after}} = M_{\\text{before}} + M_0$",
        note: "$M_{\\text{after}}$ and $M_{\\text{before}}$ in N·mm; $M_0$ = applied concentrated moment in N·mm."
      },
      {
        name: "Diagram Closure Check",
        equation: "$V_{\\text{end}} = 0, \\qquad M_{\\text{end}} = 0$",
        note: "For a simply supported beam with no applied end moment, the shear and moment diagrams must close to zero at the right end; values in N and N·mm."
      }
    ]
  },{
    id: "som-01",
    course: "strength",
    moduleNumber: "Chapter 5",
    title: "Bending Stress, Moment of Inertia & Transfer Formula",
    youtubeId: "vuDJr9ZRRTM",
    description:
      "Walks through a sample problem comparing two built-up cross sections subjected to a given bending moment to determine which section produces the lower maximum bending stress. Covers symmetry and centroidal distance to the extreme fiber, composite moment of inertia via the transfer formula (parallel axis theorem), and flexural stress evaluation for beam sizing and allowable stress checks.",
    formulas: [
      {
        name: "Maximum Bending Stress (Flexure Formula)",
        equation: "$f_b = \\dfrac{M c}{I_x}$",
        note: "$f_b$ in MPa (N/mm²), $M$ in N·mm (convert kN·m by multiplying by $10^6$), $c$ in mm from neutral axis to extreme fiber, and $I_x$ in mm⁴; consistent with NSCP and AISC flexural stress conventions."
      },
      {
        name: "General Bending Stress at Any Fiber",
        equation: "$f_b(y) = \\dfrac{M y}{I_x}$",
        note: "$f_b(y)$ in MPa, $M$ in N·mm, $y$ in mm measured from the centroidal neutral axis to any point across the depth, and $I_x$ in mm⁴."
      },
      {
        name: "Transfer Formula (Parallel Axis Theorem)",
        equation: "$I_x = \\sum (I_{gx} + A d^2)$",
        note: "$I_x$ and $I_{gx}$ in mm⁴, $A$ in mm², and $d$ in mm perpendicular distance between the individual sub-area centroid and the overall section neutral axis."
      },
      {
        name: "Centroidal Moment of Inertia of a Rectangle",
        equation: "$I_{gx} = \\dfrac{b h^3}{12}$",
        note: "$I_{gx}$ in mm⁴, $b$ in mm width parallel to bending axis $x$, and $h$ in mm depth perpendicular to bending axis $x$."
      }
    ]
  }

  // ==========================================
  // COURSE 2: STEEL DESIGN (NSCP / AISC)
  // ==========================================
  ,{
    id: "stl-01",
    course: "steel",
    moduleNumber: "Tension Members",
    title: "Tension Members — Yielding and Rupture",
    youtubeId: "ZlFOQvpyIDw",
    description:
      "Introduces the analysis and design of steel tension members governed by two fundamental limit states: yielding of the gross cross section and rupture of the effective net section. Covers the LRFD resistance factors, the calculation of gross and effective net areas, and the shear lag factor $U$ applied to members with connection eccentricity in accordance with NSCP/AISC provisions.",
    formulas: [
      {
        name: "Gross Section Yielding Strength (LRFD)",
        equation: "$\\phi_t P_n = \\phi_t F_y A_g$",
        note: "$\\phi_t P_n$ in N or kN (1 kN = 1,000 N), $F_y$ in MPa, $A_g$ in mm², and $\\phi_t = 0.90$ per NSCP/AISC."
      },
      {
        name: "Net Section Rupture Strength (LRFD)",
        equation: "$\\phi_t P_n = \\phi_t F_u A_e$",
        note: "$\\phi_t P_n$ in N or kN, $F_u$ in MPa, effective net area $A_e$ in mm², and $\\phi_t = 0.75$ per NSCP/AISC."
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
      "Covers staggered bolt connections in steel tension members, focusing on the critical net area along the weakest fracture path. Demonstrates the application of the pitch-gage adjustment term $s^2/4g$ to account for diagonal failure lines, evaluates competing paths to identify the governing net section, and verifies connection safety against tensile rupture in accordance with NSCP/AISC provisions.",
    formulas: [
      {
        name: "Net Width — Staggered Fasteners",
        equation: "$w_n = w_g - \\sum d + \\sum \\dfrac{s^2}{4g}$",
        note: "$w_n$ in mm; $w_g$ = gross width in mm; $d$ = bolt hole diameter in mm; $s$ = longitudinal pitch between consecutive holes in mm; $g$ = transverse gage between fastener lines in mm."
      },
      {
        name: "Critical Net Area",
        equation: "$A_n = w_n \\cdot t$",
        note: "$A_n$ in mm²; $w_n$ = net width in mm; $t$ = plate thickness in mm. Evaluate every plausible failure path and use the smallest $A_n$."
      },
      {
        name: "Pitch-Gage Adjustment Term",
        equation: "$\\Delta = \\dfrac{s^2}{4g}$",
        note: "Added to the net width for each diagonal segment in a staggered path; reflects the additional shear resistance along the inclined failure plane. $s$ and $g$ in mm."
      },
      {
        name: "Nominal Tensile Rupture Strength",
        equation: "$P_n = F_u A_e$",
        note: "$P_n$ in N; $F_u$ = specified minimum tensile strength in MPa; $A_e$ = effective net area in mm². In NSCP/AISC, $A_e = U A_n$, where $U$ is the shear lag factor."
      },
      {
        name: "Design Tensile Strength (LRFD)",
        equation: "$\\phi_t P_n = \\phi_t F_u A_e$",
        note: "$\\phi_t = 0.75$ for tensile rupture; use $\\phi_t = 0.90$ for tensile yielding in the gross section. Compare all limit states and adopt the smallest design strength."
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
        note: "$R_n$ in N; $F_u$ = tensile strength in MPa; $F_y$ = yield strength in MPa; $A_{nv}$ = net shear area in mm²; $A_{nt}$ = net tension area in mm²; $A_{gv}$ = gross shear area in mm²; $U_{bs}$ = reduction coefficient for block shear (1.0 for uniform stress, 0.5 for non-uniform stress)."
      },
      {
        name: "Design Block Shear Strength (LRFD)",
        equation: "$\\phi R_n = 0.75 \\, R_n$",
        note: "$\\phi = 0.75$ for block shear rupture; compare the design strength with the required strength $R_u$ in N."
      },
      {
        name: "Gross Shear Area",
        equation: "$A_{gv} = L_v \\, t$",
        note: "$L_v$ = length of the shear plane parallel to the load in mm; $t$ = plate thickness in mm."
      },
      {
        name: "Net Shear Area",
        equation: "$A_{nv} = A_{gv} - n \\, d_h \\, t$",
        note: "$n$ = number of shear planes with holes; $d_h$ = hole diameter in mm; for staggered holes, use the minimum net section."
      },
      {
        name: "Net Tension Area",
        equation: "$A_{nt} = A_{gt} - n \\, d_h \\, t$",
        note: "$A_{gt} = L_t \\, t$ = gross tension area in mm²; $L_t$ = length of the tension plane perpendicular to the load in mm."
      }
    ]
  }  ,{
    id: "stl-04",
    course: "steel",
    moduleNumber: "Compression Members",
    title: "Compression Members — Flexural Buckling",
    youtubeId: "OgN6BOiSgzY",
    description:
      "Introduces the analysis and design of steel compression members governed by flexural buckling and material yielding. Covers the effective length factor $K$, the slenderness ratio $KL/r$, the radius of gyration, and the evaluation of the elastic buckling stress $F_e$ and critical buckling stress $F_{cr}$ for both inelastic and elastic ranges. Verifies the LRFD design compressive strength $\\phi_c F_{cr} A_g$ against the required strength in accordance with NSCP/AISC provisions.",
    formulas: [
      {
        name: "Euler Critical Buckling Load",
        equation: "$P_{cr} = \\dfrac{\\pi^2 E I}{(K L)^2}$",
        note: "$P_{cr}$ in N; $E$ = modulus of elasticity of steel, 200,000 MPa; $I$ = moment of inertia about the buckling axis in mm⁴; $K$ = effective length factor; $L$ = unbraced length in mm."
      },
      {
        name: "Slenderness Ratio",
        equation: "$\\lambda = \\dfrac{K L}{r}$",
        note: "$\\lambda$ dimensionless; $K L$ = effective length in mm; $r$ = radius of gyration in mm. Use the larger of $KL_x/r_x$ and $KL_y/r_y$ to govern."
      },
      {
        name: "Radius of Gyration",
        equation: "$r = \\sqrt{\\dfrac{I}{A_g}}$",
        note: "$r$ in mm; $I$ = moment of inertia about the axis considered in mm⁴; $A_g$ = gross cross-sectional area in mm²."
      },
      {
        name: "Elastic Buckling Stress",
        equation: "$F_e = \\dfrac{\\pi^2 E}{(K L / r)^2}$",
        note: "$F_e$ in MPa; $E = 200{,}000$ MPa; $K L / r$ = slenderness ratio."
      },
      {
        name: "Critical Flexural Buckling Stress — Inelastic Range",
        equation: "$F_{cr} = \\left(0.658^{F_y / F_e}\\right) F_y \\quad \\text{for} \\quad \\dfrac{F_y}{F_e} \\leq 2.25$",
        note: "$F_{cr}$ in MPa; $F_y$ = specified minimum yield stress in MPa; $F_e$ = elastic buckling stress in MPa."
      },
      {
        name: "Critical Flexural Buckling Stress — Elastic Range",
        equation: "$F_{cr} = 0.877 F_e \\quad \\text{for} \\quad \\dfrac{F_y}{F_e} > 2.25$",
        note: "Applies when the column is slender and buckling occurs in the elastic range; $F_{cr}$ and $F_e$ in MPa."
      },
      {
        name: "Design Compressive Strength (LRFD)",
        equation: "$\\phi_c P_n = \\phi_c F_{cr} A_g$",
        note: "$\\phi_c P_n$ in N or kN (1 kN = 1,000 N); $\\phi_c = 0.90$ for compression members per NSCP/AISC; $F_{cr}$ in MPa; $A_g$ = gross area in mm²."
      }
    ]
  }  ,{
    id: "stl-05",
    course: "steel",
    moduleNumber: "Compression Members",
    title: "Compression Members — Sample Problems (Part 1)",
    youtubeId: "2UJnkCCrcf4",
    description:
      "Presents the first set of worked sample problems on the design of steel compression members using NSCP/AISC provisions. Applies the flexural buckling equations to determine the effective length, slenderness ratio, elastic and critical buckling stresses, and the LRFD design compressive strength for given column sections. Includes checks for slender compression elements and identification of the governing limit state.",
    formulas: [
      {
        name: "Euler Critical Buckling Load",
        equation: "$P_{cr} = \\dfrac{\\pi^2 E I}{(K L)^2}$",
        note: "$P_{cr}$ in N; $E$ = modulus of elasticity of steel, 200,000 MPa; $I$ = moment of inertia about the buckling axis in mm⁴; $K$ = effective length factor; $L$ = unbraced length in mm."
      },
      {
        name: "Slenderness Ratio",
        equation: "$\\lambda = \\dfrac{K L}{r}$",
        note: "$\\lambda$ dimensionless; $K L$ = effective length in mm; $r$ = radius of gyration in mm. Use the larger of $KL_x/r_x$ and $KL_y/r_y$ to govern."
      },
      {
        name: "Radius of Gyration",
        equation: "$r = \\sqrt{\\dfrac{I}{A_g}}$",
        note: "$r$ in mm; $I$ = moment of inertia about the axis considered in mm⁴; $A_g$ = gross cross-sectional area in mm²."
      },
      {
        name: "Elastic Buckling Stress",
        equation: "$F_e = \\dfrac{\\pi^2 E}{(K L / r)^2}$",
        note: "$F_e$ in MPa; $E = 200{,}000$ MPa; $K L / r$ = slenderness ratio."
      },
      {
        name: "Critical Flexural Buckling Stress — Inelastic Range",
        equation: "$F_{cr} = \\left(0.658^{F_y / F_e}\\right) F_y \\quad \\text{for} \\quad \\dfrac{F_y}{F_e} \\leq 2.25$",
        note: "$F_{cr}$ in MPa; $F_y$ = specified minimum yield stress in MPa; $F_e$ = elastic buckling stress in MPa."
      },
      {
        name: "Critical Flexural Buckling Stress — Elastic Range",
        equation: "$F_{cr} = 0.877 F_e \\quad \\text{for} \\quad \\dfrac{F_y}{F_e} > 2.25$",
        note: "Applies when the column is slender and buckling occurs in the elastic range; $F_{cr}$ and $F_e$ in MPa."
      },
      {
        name: "Design Compressive Strength (LRFD)",
        equation: "$\\phi_c P_n = \\phi_c F_{cr} A_g$",
        note: "$\\phi_c P_n$ in N or kN (1 kN = 1,000 N); $\\phi_c = 0.90$ for compression members per NSCP/AISC; $F_{cr}$ in MPa; $A_g$ = gross area in mm²."
      },
      {
        name: "Effective Width of Slender Compression Elements",
        equation: "$b_e = 1.92\\,t\\sqrt{\\dfrac{E}{f}}\\left[1 - \\dfrac{0.38}{b/t}\\sqrt{\\dfrac{E}{f}}\\right] \\leq b$",
        note: "$b_e$ = effective width in mm; $b$ = flat width in mm; $t$ = element thickness in mm; $f$ = computed elastic compressive stress in MPa; $E = 200{,}000$ MPa."
      }
    ]
  } ,{
    id: "stl-06",
    course: "steel",
    moduleNumber: "Compression Members",
    title: "Compression Members — Sample Problems (Part 2)",
    youtubeId: "UOE27UTY-FE",
    description:
      "Presents worked sample problems on the design of steel compression members using NSCP/AISC provisions. Applies the flexural buckling equations to determine the effective length, slenderness ratio, elastic and critical buckling stresses, and the LRFD design compressive strength for given column sections. Includes checks for local buckling of slender elements and selection of the governing limit state.",
    formulas: [
      {
        name: "Euler Critical Buckling Load",
        equation: "$P_{cr} = \\dfrac{\\pi^2 E I}{(K L)^2}$",
        note: "$P_{cr}$ in N; $E$ = modulus of elasticity of steel, 200,000 MPa; $I$ = moment of inertia about the buckling axis in mm⁴; $K$ = effective length factor; $L$ = unbraced length in mm."
      },
      {
        name: "Slenderness Ratio",
        equation: "$\\lambda = \\dfrac{K L}{r}$",
        note: "$\\lambda$ dimensionless; $K L$ = effective length in mm; $r$ = radius of gyration in mm. Use the larger of $KL_x/r_x$ and $KL_y/r_y$ to govern."
      },
      {
        name: "Radius of Gyration",
        equation: "$r = \\sqrt{\\dfrac{I}{A_g}}$",
        note: "$r$ in mm; $I$ = moment of inertia about the axis considered in mm⁴; $A_g$ = gross cross-sectional area in mm²."
      },
      {
        name: "Elastic Buckling Stress",
        equation: "$F_e = \\dfrac{\\pi^2 E}{(K L / r)^2}$",
        note: "$F_e$ in MPa; $E = 200{,}000$ MPa; $K L / r$ = slenderness ratio."
      },
      {
        name: "Critical Flexural Buckling Stress — Inelastic Range",
        equation: "$F_{cr} = \\left(0.658^{F_y / F_e}\\right) F_y \\quad \\text{for} \\quad \\dfrac{F_y}{F_e} \\leq 2.25$",
        note: "$F_{cr}$ in MPa; $F_y$ = specified minimum yield stress in MPa; $F_e$ = elastic buckling stress in MPa."
      },
      {
        name: "Critical Flexural Buckling Stress — Elastic Range",
        equation: "$F_{cr} = 0.877 F_e \\quad \\text{for} \\quad \\dfrac{F_y}{F_e} > 2.25$",
        note: "Applies when the column is slender and buckling occurs in the elastic range; $F_{cr}$ and $F_e$ in MPa."
      },
      {
        name: "Design Compressive Strength (LRFD)",
        equation: "$\\phi_c P_n = \\phi_c F_{cr} A_g$",
        note: "$\\phi_c P_n$ in N or kN (1 kN = 1,000 N); $\\phi_c = 0.90$ for compression members per NSCP/AISC; $F_{cr}$ in MPa; $A_g$ = gross area in mm²."
      },
      {
        name: "Effective Width of Slender Compression Elements",
        equation: "$b_e = 1.92\\,t\\sqrt{\\dfrac{E}{f}}\\left[1 - \\dfrac{0.38}{b/t}\\sqrt{\\dfrac{E}{f}}\\right] \\leq b$",
        note: "$b_e$ = effective width in mm; $b$ = flat width in mm; $t$ = element thickness in mm; $f$ = computed elastic compressive stress in MPa; $E = 200{,}000$ MPa. Use the reduced effective area $A_e$ when slender elements are present."
      },
      {
        name: "Effective Net Area for Slender Compression Elements",
        equation: "$A_e = A_g - \\sum (b - b_e)\\,t$",
        note: "$A_e$ = effective area in mm²; $A_g$ = gross area in mm²; $b$ and $b_e$ in mm; $t$ in mm. Replace $A_g$ with $A_e$ in the design strength equation when local buckling governs."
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
      },
      {
        name: "Elastic Buckling Stress (Euler)",
        equation: "$F_e = \\dfrac{\\pi^2 E}{(KL/r)^2}$",
        note: "$F_e$ in $\\text{MPa}$, modulus of elasticity $E$ in $\\text{MPa}$ ($E = 200,000\\text{ MPa}$ for structural steel), and $KL/r$ dimensionless."
      },
      {
        name: "LRFD Compressive Design Strength",
        equation: "$\\phi_c P_n = \\phi_c F_{cr} A_g$",
        note: "$\\phi_c P_n$ in $\\text{N}$ or $\\text{kN}$, $\\phi_c = 0.90$, $F_{cr}$ in $\\text{MPa}$, and $A_g$ in $\\text{mm}^2$; verify $\\phi_c P_n \\geq P_u$."
      }
    ]
  }  ,{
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
        note: "$f_b$ in MPa; $M$ in N·mm; $c$ = distance from neutral axis to extreme fiber in mm; $I_x$ = moment of inertia about the bending axis in mm⁴."
      },
      {
        name: "Plastic Moment",
        equation: "$M_p = F_y Z_x$",
        note: "$M_p$ in N·mm; $F_y$ = specified minimum yield stress in MPa; $Z_x$ = plastic section modulus about the bending axis in mm³."
      },
      {
        name: "Nominal Flexural Strength — Compact Section, Full Bracing",
        equation: "$M_n = M_p = F_y Z_x \\quad \\text{for} \\quad L_b \\leq L_p$",
        note: "$M_n$ in N·mm; $L_b$ = unbraced length in mm; $L_p$ = limiting laterally unbraced length for plastic behavior in mm."
      },
      {
        name: "Nominal Flexural Strength — Inelastic Lateral-Torsional Buckling",
        equation: "$M_n = C_b \\left[ M_p - (M_p - 0.7F_y S_x)\\left(\\dfrac{L_b - L_p}{L_r - L_p}\\right) \\right] \\leq M_p \\quad \\text{for} \\quad L_p < L_b \\leq L_r$",
        note: "$C_b$ = moment gradient factor; $S_x$ = elastic section modulus in mm³; $L_r$ = limiting unbraced length for elastic buckling in mm."
      },
      {
        name: "Nominal Flexural Strength — Elastic Lateral-Torsional Buckling",
        equation: "$M_n = F_{cr} S_x \\leq M_p \\quad \\text{for} \\quad L_b > L_r$",
        note: "$F_{cr}$ = critical buckling stress in MPa, $F_{cr} = \\dfrac{C_b \\pi^2 E}{(L_b/r_{ts})^2} \\sqrt{1 + 0.078 \\dfrac{J c}{S_x h_o}\\left(\\dfrac{L_b}{r_{ts}}\\right)^2}$; $r_{ts}$ = effective radius of gyration in mm; $J$ = torsional constant in mm⁴; $h_o$ = distance between flange centroids in mm."
      },
      {
        name: "Design Flexural Strength (LRFD)",
        equation: "$\\phi_b M_n = 0.90 M_n$",
        note: "$\\phi_b M_n$ in N·mm; $\\phi_b = 0.90$ for flexure per NSCP 2015/AISC 360."
      },
      {
        name: "Limiting Unbraced Lengths",
        equation: "$L_p = 1.76 r_y \\sqrt{\\dfrac{E}{F_y}}, \\qquad L_r = 1.95 r_{ts} \\dfrac{E}{0.7F_y}\\sqrt{\\dfrac{Jc}{S_x h_o} + \\sqrt{\\left(\\dfrac{Jc}{S_x h_o}\\right)^2 + 6.76\\left(\\dfrac{0.7F_y}{E}\\right)^2}}$",
        note: "$L_p$ and $L_r$ in mm; $r_y$ = radius of gyration about the minor axis in mm; $E = 200{,}000$ MPa."
      }
    ]
  }
  ,{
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
        note: "$M_u$ = factored moment in N·mm; $\\phi_b M_n$ = design flexural strength in N·mm; $\\phi_b = 0.90$."
      },
      {
        name: "Elastic Section Modulus",
        equation: "$S_x = \\dfrac{I_x}{c}$",
        note: "$S_x$ in mm³; $I_x$ in mm⁴; $c$ = distance from neutral axis to extreme fiber in mm."
      },
      {
        name: "Flexural Stress Check",
        equation: "$f_b = \\dfrac{M}{S_x} \\leq F_b$",
        note: "$f_b$ in MPa; $M$ in N·mm; $S_x$ in mm³; $F_b$ = allowable flexural stress in MPa where allowable-stress design is used."
      },
      {
        name: "Nominal Flexural Strength — Compact Section",
        equation: "$M_n = M_p = F_y Z_x$",
        note: "$M_n$ in N·mm; $F_y$ in MPa; $Z_x$ = plastic section modulus in mm³."
      },
      {
        name: "Design Flexural Strength (LRFD)",
        equation: "$\\phi_b M_n = 0.90 F_y Z_x$",
        note: "$\\phi_b M_n$ in N·mm; $\\phi_b = 0.90$ per NSCP 2015/AISC 360."
      }
    ]
  }
  ,{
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
        note: "$M_{max}$ = absolute maximum moment in the unbraced segment in N·mm; $M_A$, $M_B$, $M_C$ = moments at quarter, midpoint, and three-quarter points in N·mm."
      },
      {
        name: "Limiting Laterally Unbraced Length for Plastic Behavior",
        equation: "$L_p = 1.76 r_y \\sqrt{\\dfrac{E}{F_y}}$",
        note: "$L_p$ in mm; $r_y$ in mm; $E = 200{,}000$ MPa; $F_y$ in MPa."
      },
      {
        name: "Limiting Laterally Unbraced Length for Elastic Buckling",
        equation: "$L_r = 1.95 r_{ts} \\dfrac{E}{0.7F_y}\\sqrt{\\dfrac{Jc}{S_x h_o} + \\sqrt{\\left(\\dfrac{Jc}{S_x h_o}\\right)^2 + 6.76\\left(\\dfrac{0.7F_y}{E}\\right)^2}}$",
        note: "$L_r$ in mm; $r_{ts}$ = effective radius of gyration in mm; $J$ = torsional constant in mm⁴; $h_o$ = distance between flange centroids in mm."
      },
      {
        name: "Nominal Flexural Strength — Inelastic LTB",
        equation: "$M_n = C_b \\left[ M_p - (M_p - 0.7F_y S_x)\\left(\\dfrac{L_b - L_p}{L_r - L_p}\\right) \\right] \\leq M_p$",
        note: "Applies for $L_p < L_b \\leq L_r$; $M_n$ and $M_p$ in N·mm; $L_b$ in mm."
      },
      {
        name: "Nominal Flexural Strength — Elastic LTB",
        equation: "$M_n = F_{cr} S_x \\leq M_p$",
        note: "Applies for $L_b > L_r$; $F_{cr}$ in MPa; $S_x$ in mm³; $M_p$ in N·mm."
      },
      {
        name: "Design Flexural Strength (LRFD)",
        equation: "$\\phi_b M_n = 0.90 M_n$",
        note: "$\\phi_b M_n$ in N·mm; compare with the required flexural strength $M_u$ in N·mm."
      }
    ]
  }
  ,{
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
        note: "$S_{req}$ in mm³; $M_u$ in N·mm; $\\phi_b = 0.90$; $F_y$ in MPa. Applicable to compact sections with adequate lateral bracing."
      },
      {
        name: "Beam Shear Stress",
        equation: "$f_v = \\dfrac{V}{A_w}$",
        note: "$f_v$ in MPa; $V$ = shear force in N; $A_w = d t_w$ = web area in mm²; $d$ = overall depth in mm; $t_w$ = web thickness in mm."
      },
      {
        name: "Nominal Shear Strength",
        equation: "$V_n = 0.6 F_y A_w C_v$",
        note: "$V_n$ in N; $F_y$ in MPa; $A_w$ in mm²; $C_v$ = web shear buckling coefficient (1.0 for compact webs)."
      },
      {
        name: "Design Shear Strength (LRFD)",
        equation: "$\\phi_v V_n = 1.0 V_n$",
        note: "$\\phi_v V_n$ in N; $\\phi_v = 1.0$ for shear yielding per NSCP 2015/AISC 360."
      },
      {
        name: "Beam Deflection — Uniformly Distributed Load",
        equation: "$\\delta_{max} = \\dfrac{5 w L^4}{384 E I}$",
        note: "$\\delta_{max}$ in mm; $w$ = service uniform load in N/mm; $L$ = span in mm; $E = 200{,}000$ MPa; $I$ in mm⁴."
      },
      {
        name: "Beam Deflection — Concentrated Load at Midspan",
        equation: "$\\delta_{max} = \\dfrac{P L^3}{48 E I}$",
        note: "$\\delta_{max}$ in mm; $P$ = service point load in N; $L$ in mm; $E$ in MPa; $I$ in mm⁴."
      },
      {
        name: "Serviceability Deflection Limit",
        equation: "$\\delta_{allow} = \\dfrac{L}{360} \\quad \\text{or} \\quad \\dfrac{L}{240}$",
        note: "$\\delta_{allow}$ in mm; $L$ = span in mm. Use $L/360$ where deflections may affect nonstructural elements and $L/240$ for typical roof or floor beams, per NSCP 2015."
      }
    ]
  }
  ,{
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
        note: "$\\phi_c P_p$ in N; $\\phi_c = 0.65$ for bearing on concrete; $f'_c$ = concrete compressive strength in MPa; $A_1$ = base plate area in mm²; $A_2$ = maximum supporting area in mm²; $\\sqrt{A_2/A_1} \\leq 2$."
      },
      {
        name: "Required Base Plate Area",
        equation: "$A_{1,req} = \\dfrac{P_u}{q_{max}}$",
        note: "$A_{1,req}$ in mm²; $P_u$ = factored axial load in N; $q_{max}$ = design bearing pressure in MPa."
      },
      {
        name: "Bearing Pressure under Axial Load and Moment",
        equation: "$q_{max,min} = \\dfrac{P}{A} \\pm \\dfrac{M}{S}$",
        note: "$q_{max,min}$ in MPa; $P$ in N; $A$ = base plate area in mm²; $M$ in N·mm; $S$ = elastic section modulus of the base plate area in mm³."
      },
      {
        name: "Plate Thickness for Cantilever Bending",
        equation: "$t_p = \\sqrt{\\dfrac{4 M_{pl}}{\\phi_b F_y}}$",
        note: "$t_p$ in mm; $M_{pl} = \\dfrac{q l^2}{2}$ = cantilever moment per unit width in N·mm/mm; $q$ in MPa; $l$ = cantilever projection in mm; $\\phi_b = 0.90$; $F_y$ in MPa."
      },
      {
        name: "Anchor Rod Tension from Moment",
        equation: "$T_u = \\dfrac{M_u}{d} - \\dfrac{P_u}{2}$",
        note: "$T_u$ in N; $M_u$ in N·mm; $d$ = distance between anchor rods in mm; $P_u$ in N. Use when the base plate is subjected to axial compression plus moment."
      }
    ]
  }
];
