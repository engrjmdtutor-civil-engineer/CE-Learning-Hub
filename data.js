const COURSES = {
  // In COURSES:
  strength: "Strength of Materials",
  steel: "Steel Design"
  hydraulics: "Hydraulics"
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
    title: "Review of Force Mechanics — Part 2: Sample Problems",
    youtubeId: "VE-997ycH04",
    description:
      "Continues the review of force mechanics with worked sample problems on the resultant and direction of concurrent force systems, moments about a point, support reactions, and the application of equilibrium equations to determine unknown forces in statically determinate systems.",
    formulas: [
      {
        name: "Resultant of Concurrent Coplanar Forces",
        equation: "$R = \\sqrt{\\left(\\sum F_x\\right)^2 + \\left(\\sum F_y\\right)^2}$",
        note: "$R$ in $\\text{N}$; $\\sum F_x$ and $\\sum F_y$ in $\\text{N}$."
      },
      {
        name: "Equilibrium Equations",
        equation: "$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Use with a complete free-body diagram; moments in $\\text{N}\\cdot\\text{mm}$ or $\\text{N}\\cdot\\text{m}$."
      },
      {
        name: "Moment Equilibrium about a Point",
        equation: "$\\sum M_A = 0$",
        note: "$M_A$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{N}\\cdot\\text{m}$; choose point $A$ to eliminate one unknown reaction."
      },
      {
        name: "Simply Supported Beam Reactions — Point Load",
        equation: "$R_A = \\dfrac{P b}{L}, \\qquad R_B = \\dfrac{P a}{L}$",
        note: "$R_A$ and $R_B$ in $\\text{N}$; $P$ in $\\text{N}$; $a$ and $b$ = distances from supports to the load in $\\text{mm}$ or $\\text{m}$; $L = a + b$ in $\\text{mm}$ or $\\text{m}$."
      },
      {
        name: "Force Components",
        equation: "$F_x = F \\cos\\theta, \\qquad F_y = F \\sin\\theta$",
        note: "$F$ in $\\text{N}$; $\\theta$ in degrees from the horizontal."
      },
      {
        name: "Resultant of Parallel Forces",
        equation: "$R = \\sum F, \\qquad x_R = \\dfrac{\\sum M_O}{R}$",
        note: "$R$ in $\\text{N}$; $x_R$ in $\\text{mm}$ or $\\text{m}$; $\\sum M_O$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{N}\\cdot\\text{m}$."
      }
    ]
  },
  {
    id: "som-03",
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
        note: "$M_O$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{N}\\cdot\\text{m}$; $F$ in $\\text{N}$; $d$ in $\\text{mm}$ or $\\text{m}$."
      },
      {
        name: "Resultant of Concurrent Forces",
        equation: "$R = \\sqrt{\\left(\\sum F_x\\right)^2 + \\left(\\sum F_y\\right)^2}$",
        note: "$R$ in $\\text{N}$; $\\sum F_x$ and $\\sum F_y$ in $\\text{N}$."
      },
      {
        name: "Moment Equilibrium about a Joint",
        equation: "$\\sum M_A = 0$",
        note: "$M_A$ in $\\text{N}\\cdot\\text{mm}$ or $\\text{N}\\cdot\\text{m}$; select $A$ to eliminate an unknown force that passes through $A$."
      },
      {
        name: "Force Resolution",
        equation: "$F_x = F \\cos\\theta, \\qquad F_y = F \\sin\\theta$",
        note: "$F$ in $\\text{N}$; $\\theta$ in degrees."
      }
    ]
  },
  {
    id: "som-04",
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
        name: "Shear Stress on an Inclined Plane under Axial Load",
        equation: "$\\tau_\\theta = \\dfrac{\\sigma}{2}\\sin 2\\theta$",
        note: "$\\tau_\\theta$ and $\\sigma = P/A$ in $\\text{MPa}$; $\\theta$ in degrees; maximum at $\\theta = 45^\\circ$."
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
        name: "Average Normal Stress",
        equation: "$\\sigma = \\dfrac{P}{A}$",
        note: "$\\sigma$ in $\\text{MPa}$; $P$ = axial force in $\\text{N}$; $A$ = cross-sectional area in $\\text{mm}^2$. Tension is positive and compression is negative."
      },
      {
        name: "Average Shear Stress",
        equation: "$\\tau = \\dfrac{V}{A}$",
        note: "$\\tau$ in $\\text{MPa}$; $V$ = internal shear force in $\\text{N}$; $A$ = shear area in $\\text{mm}^2$."
      },
      {
        name: "Bearing Stress",
        equation: "$\\sigma_b = \\dfrac{P}{d t}$",
        note: "$\\sigma_b$ in $\\text{MPa}$; $P$ in $\\text{N}$; $d$ = bolt or pin diameter in $\\text{mm}$; $t$ = plate thickness in $\\text{mm}$."
      },
      {
        name: "Normal Stress on an Inclined Plane",
        equation: "$\\sigma_\\theta = \\sigma \\cos^2\\theta$",
        note: "$\\sigma_\\theta$ and $\\sigma$ in $\\text{MPa}$; $\\theta$ in degrees measured from the normal to the cross section."
      },
      {
        name: "Shear Stress on an Inclined Plane",
        equation: "$\\tau_\\theta = \\sigma \\sin\\theta \\cos\\theta = \\dfrac{\\sigma}{2}\\sin 2\\theta$",
        note: "$\\tau_\\theta$ and $\\sigma$ in $\\text{MPa}$; maximum shear stress occurs at $\\theta = 45^\\circ$."
      },
      {
        name: "Allowable Stress",
        equation: "$\\sigma_{allow} = \\dfrac{\\sigma_{fail}}{FS}$",
        note: "$\\sigma_{allow}$ and $\\sigma_{fail}$ in $\\text{MPa}$; $FS$ = factor of safety, dimensionless. Use yield or ultimate stress as appropriate."
      }
    ]
  },
  {
    id: "som-07",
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
        note: "$\\delta$ in $\\text{mm}$; $P$ in $\\text{N}$; $L$ in $\\text{mm}$; $A$ in $\\text{mm}^2$; $E$ in $\\text{MPa}$."
      },
      {
        name: "Total Axial Deformation — Multi-Segment Bar",
        equation: "$\\delta_{total} = \\sum \\dfrac{P_i L_i}{A_i E_i}$",
        note: "$\\delta_{total}$ in $\\text{mm}$; sum over each segment with constant $P_i$, $L_i$, $A_i$, and $E_i$; use tension positive and compression negative."
      },
      {
        name: "Normal Strain",
        equation: "$\\varepsilon = \\dfrac{\\delta}{L}$",
        note: "$\\varepsilon$ dimensionless; $\\delta$ and $L$ in $\\text{mm}$."
      },
      {
        name: "Hooke's Law — Uniaxial",
        equation: "$\\sigma = E \\varepsilon$",
        note: "$\\sigma$ and $E$ in $\\text{MPa}$; $\\varepsilon$ dimensionless."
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
    title: "Axial Deformation — Sample Problem",
    youtubeId: "NW69CD4AH6k",
    description:
      "Presents a worked sample problem on axial deformation involving a stepped or compound bar under concentrated axial loads. Determines the internal axial force in each segment, computes individual and total deformations, and applies compatibility to verify the displacement of the loaded point.",
    formulas: [
      {
        name: "Axial Deformation",
        equation: "$\\delta = \\dfrac{P L}{A E}$",
        note: "$\\delta$ in $\\text{mm}$; $P$ in $\\text{N}$; $L$ in $\\text{mm}$; $A$ in $\\text{mm}^2$; $E$ in $\\text{MPa}$."
      },
      {
        name: "Total Deformation",
        equation: "$\\delta_{total} = \\sum \\delta_i = \\sum \\dfrac{P_i L_i}{A_i E_i}$",
        note: "$\\delta_{total}$ in $\\text{mm}$; sum segment deformations with consistent sign convention."
      },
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
      },
      {
        name: "Normal Strain",
        equation: "$\\varepsilon = \\dfrac{\\delta}{L}$",
        note: "$\\varepsilon$ dimensionless; $\\delta$ and $L$ in $\\text{mm}$."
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
        name: "Mechanical Deformation",
        equation: "$\\delta_P = \\dfrac{P L}{A E}$",
        note:
