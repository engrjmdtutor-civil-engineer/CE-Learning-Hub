MODULE_GROUPS.hydraulics = [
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
      "Introduces fluid mechanics branches (hydrostatics, kinematics, and dynamics), SI/English units, dimensional homogeneity, problem-solving habits, and core properties: density, unit weight, specific gravity, ideal gas behavior, bulk modulus, viscosity, and capillarity.",
    formulas: [
      {
        name: "Mass Density",
        equation: "$\\rho = \\dfrac{m}{V}$",
        note: "$\\rho$ in $\\text{kg}/\\text{m}^3$ (water $\\approx 1,000\\text{ kg}/\\text{m}^3$), mass $m$ in $\\text{kg}$, volume $V$ in $\\text{m}^3$."
      },
      {
        name: "Specific Weight (Unit Weight)",
        equation: "$\\gamma = \\dfrac{W}{V} = \\rho g$",
        note: "$\\gamma$ in $\\text{N}/\\text{m}^3$ or $\\text{kN}/\\text{m}^3$ (water $\\approx 9,810\\text{ N}/\\text{m}^3 = 9.81\\text{ kN}/\\text{m}^3$), weight $W$ in $\\text{N}$ or $\\text{kN}$, $g \\approx 9.81\\text{ m}/\\text{s}^2$."
      },
      {
        name: "Specific Gravity",
        equation: "$SG = \\dfrac{\\rho}{\\rho_w} = \\dfrac{\\gamma}{\\gamma_w}$",
        note: "Dimensionless ratio to pure water ($SG = 1.00$ for water, $\\approx 1.03$ for seawater, $\\approx 13.55$ for mercury per lecture)."
      },
      {
        name: "Bulk Modulus of Elasticity",
        equation: "$E_v = -\\dfrac{\\Delta p}{\\Delta V / V}$",
        note: "$E_v$ and $\\Delta p$ in $\\text{Pa}$ ($\\text{N}/\\text{m}^2$); volume change $\\Delta V$ and initial volume $V$ in $\\text{m}^3$."
      },
      {
        name: "Kinematic Viscosity",
        equation: "$\\nu = \\dfrac{\\mu}{\\rho}$",
        note: "$\\nu$ in $\\text{m}^2/\\text{s}$, dynamic viscosity $\\mu$ in $\\text{N}\\cdot\\text{s}/\\text{m}^2$ ($\\text{Pa}\\cdot\\text{s}$), density $\\rho$ in $\\text{kg}/\\text{m}^3$."
      },
      {
        name: "Capillary Rise / Depression",
        equation: "$h = \\dfrac{4 \\sigma \\cos\\theta}{\\gamma d}$",
        note: "$h$ and tube diameter $d$ in $\\text{m}$, surface tension $\\sigma$ in $\\text{N}/\\text{m}$, contact angle $\\theta$ ($0^\\circ$ for water), unit weight $\\gamma$ in $\\text{N}/\\text{m}^3$."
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
      "Works through sample problems on fluid properties—density, unit weight, specific gravity, viscosity, bulk modulus, and capillarity—covering unit conversions, specific gravity checks, and reference comparisons.",
    formulas: [
      {
        name: "Dynamic Viscosity",
        equation: "$\\tau = \\mu \\dfrac{dv}{dy}$",
        note: "$\\tau$ = shear stress ($\\text{Pa}$ or $\\text{N}/\\text{m}^2$); $\\mu$ = dynamic viscosity ($\\text{Pa}\\cdot\\text{s}$ or $\\text{N}\\cdot\\text{s}/\\text{m}^2$); $dv/dy$ = velocity gradient ($1/\\text{s}$)."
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
      "Covers hydrostatic equilibrium, Pascal's Law, and pressure variation with depth, including absolute versus gage pressure, pressure head, and barometric pressure measurement.",
    formulas: [
      {
        name: "Hydrostatic Pressure",
        equation: "$p = \\gamma h$",
        note: "$p$ in $\\text{Pa}$ ($\\text{N}/\\text{m}^2$); $\\gamma$ = unit weight ($\\text{N}/\\text{m}^3$); $h$ = depth below free surface ($\\text{m}$)."
      },
      {
        name: "Pressure Variation with Depth",
        equation: "$\\Delta p = \\gamma \\Delta h$",
        note: "$\\Delta p$ in $\\text{Pa}$; $\\Delta h$ = elevation change ($\\text{m}$). Pressure rises with depth and falls with elevation."
      },
      {
        name: "Absolute and Gage Pressure",
        equation: "$p_{abs} = p_{gage} + p_{atm}$",
        note: "Pressures in $\\text{Pa}$ or $\\text{kPa}$; $p_{atm} \\approx 101.325\\text{ kPa}$ at standard conditions."
      },
      {
        name: "Pressure Head",
        equation: "$h = \\dfrac{p}{\\gamma}$",
        note: "$h$ in $\\text{m}$, $p$ in $\\text{Pa}$, $\\gamma$ in $\\text{N}/\\text{m}^3$ (equivalent fluid column height)."
      },
      {
        name: "Pascal's Law",
        equation: "$p_1 = p_2$",
        note: "Pressure applied to an enclosed fluid transmits undiminished throughout the fluid and container walls."
      },
      {
        name: "Hydrostatic Equilibrium (Differential Form)",
        equation: "$\\dfrac{dp}{dz} = -\\rho g$",
        note: "$p$ in $\\text{Pa}$, elevation $z$ in $\\text{m}$, $\\rho$ in $\\text{kg}/\\text{m}^3$, $g \\approx 9.81\\text{ m}/\\text{s}^2$. Negative sign reflects decreasing pressure with elevation."
      },
      {
        name: "Barometric Pressure",
        equation: "$p_{atm} = \\gamma h$",
        note: "$p_{atm}$ in $\\text{Pa}$; $\\gamma$ = barometer fluid unit weight (mercury $\\approx 133.3\\text{ kN}/\\text{m}^3$); $h$ = column height ($\\text{m}$)."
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
      "Analyzes simple, differential, and inclined manometers using the manometer equation, highlighting how manometric fluid specific gravity governs pressure-difference readings.",
    formulas: [
      {
        name: "Manometer Equation (General)",
        equation: "$p_A + \\sum \\gamma_i h_i = p_B$",
        note: "$p_A, p_B$ in $\\text{Pa}$, $\\gamma_i$ in $\\text{N}/\\text{m}^3$, $h_i$ in $\\text{m}$. Add for downward steps; subtract for upward steps."
      },
      {
        name: "Simple U-Tube Manometer",
        equation: "$p_A + \\gamma_1 h_1 - \\gamma_2 h_2 = p_B$",
        note: "$p_A, p_B$ in $\\text{Pa}$, $\\gamma_1, \\gamma_2$ in $\\text{N}/\\text{m}^3$, $h_1, h_2$ in $\\text{m}$ using a common reference datum."
      },
      {
        name: "Differential Manometer",
        equation: "$\\Delta p = (\\gamma_{man} - \\gamma_{fluid}) h$",
        note: "$\\Delta p$ in $\\text{Pa}$; $\\gamma_{man}$ and $\\gamma_{fluid}$ = manometric and flowing fluid unit weights ($\\text{N}/\\text{m}^3$); $h$ = deflection ($\\text{m}$)."
      },
      {
        name: "Inclined Manometer",
        equation: "$p = \\gamma L \\sin\\theta$",
        note: "$p$ in $\\text{Pa}$, $\\gamma$ in $\\text{N}/\\text{m}^3$, inclined tube length $L$ in $\\text{m}$, tilt angle $\\theta$ from horizontal."
      },
      {
        name: "Piezometer",
        equation: "$p = \\gamma h$",
        note: "$p$ in $\\text{Pa}$, $\\gamma$ in $\\text{N}/\\text{m}^3$, column height $h$ in $\\text{m}$. For positive gage liquid pressure."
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
      "Solves manometer problems for multi-fluid and differential setups by tracing pressure step-by-step across connected tubes and verifying pressure differences.",
    formulas: [
      {
        name: "Pressure Difference",
        equation: "$\\Delta p = p_A - p_B$",
        note: "$\\Delta p$ in $\\text{Pa}$; positive values indicate higher pressure at $A$."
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
      "Solves additional multi-fluid, differential, and inclined manometer problems, focusing on tube pressure tracing, fluid-density pairing, and pressure-difference checks.",
    formulas: []
  },
  {
    id: "hyd-07",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Surfaces Part 1",
    youtubeId: "9sH8VccJSEA",
    description:
      "Derives hydrostatic force magnitude and center-of-pressure location on plane surfaces, and breaks curved-surface forces into horizontal, vertical, and resultant components.",
    formulas: [
      {
        name: "Total Hydrostatic Force on a Plane Surface",
        equation: "$F = \\gamma \\bar{h} A$",
        note: "$F$ in $\\text{N}$, $\\gamma$ in $\\text{N}/\\text{m}^3$, centroid depth $\\bar{h}$ in $\\text{m}$, submerged area $A$ in $\\text{m}^2$."
      },
      {
        name: "Center of Pressure — Inclined Plane Surface",
        equation: "$y_p = \\bar{y} + \\dfrac{I_{cg}}{A \\bar{y}}$",
        note: "$y_p, \\bar{y}$ in $\\text{m}$ along the incline from free surface; $I_{cg}$ = centroidal moment of inertia ($\\text{m}^4$); $A$ in $\\text{m}^2$."
      },
      {
        name: "Center of Pressure — Vertical Plane Surface",
        equation: "$h_p = \\bar{h} + \\dfrac{I_{cg}}{A \\bar{h}}$",
        note: "$h_p, \\bar{h}$ in $\\text{m}$, $I_{cg}$ in $\\text{m}^4$, $A$ in $\\text{m}^2$. Center of pressure lies below the centroid."
      },
      {
        name: "Horizontal Component on a Curved Surface",
        equation: "$F_H = \\gamma \\bar{h} A_v$",
        note: "$F_H$ in $\\text{N}$; $A_v$ = vertical projection area ($\\text{m}^2$); $\\bar{h}$ = depth to projected centroid ($\\text{m}$)."
      },
      {
        name: "Vertical Component on a Curved Surface",
        equation: "$F_V = \\gamma V$",
        note: "$F_V$ in $\\text{N}$; $V$ = real or imaginary liquid volume directly above surface ($\\text{m}^3$); $\\gamma$ in $\\text{N}/\\text{m}^3$."
      },
      {
        name: "Resultant Hydrostatic Force",
        equation: "$F_R = \\sqrt{F_H^2 + F_V^2}$",
        note: "$F_R, F_H, F_V$ in $\\text{N}$."
      },
      {
        name: "Direction of Resultant Force",
        equation: "$\\theta = \\tan^{-1}\\left(\\dfrac{F_V}{F_H}\\right)$",
        note: "$\\theta$ in degrees from horizontal; passes through center of curvature for circular arcs."
      },
      {
        name: "Moment of Inertia — Rectangle",
        equation: "$I_{cg} = \\dfrac{b h^3}{12}$",
        note: "$I_{cg}$ in $\\text{m}^4$, width $b$ in $\\text{m}$, height $h$ in $\\text{m}$ about centroidal axis parallel to $b$."
      },
      {
        name: "Moment of Inertia — Circle",
        equation: "$I_{cg} = \\dfrac{\\pi d^4}{64}$",
        note: "$I_{cg}$ in $\\text{m}^4$, diameter $d$ in $\\text{m}$ about center axis."
      }
    ]
  },
  {
    id: "hyd-08",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Surfaces Part 2",
    youtubeId: "c0Nhu2hwaIA",
    description:
      "Solves plane submerged-surface problems covering resultant force, eccentricity and center-of-pressure benchmarks, inclined plates, hinged flood gates with weight moments, and reactions.",
    formulas: [
      {
        name: "Eccentricity of Center of Pressure",
        equation: "$e = \\dfrac{I_g}{A \\bar{y}}$",
        note: "$e$ in $\\text{m}$ from centroid along plane, $I_g$ in $\\text{m}^4$, $A$ in $\\text{m}^2$, inclined centroid depth $\\bar{y}$ in $\\text{m}$."
      },
      {
        name: "Inclined Depth and Vertical Depth Relation",
        equation: "$\\bar{h} = \\bar{y} \\sin\\theta$",
        note: "$\\bar{h}, \\bar{y}$ in $\\text{m}$; $\\theta$ = plane inclination relative to liquid surface or horizontal."
      },
      {
        name: "Rotational Equilibrium About a Hinge",
        equation: "$\\sum M_{\\text{hinge}} = 0$",
        note: "Sum moments ($\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{m}$) about the hinge for hydrostatic, weight, and restraint forces."
      }
    ]
  },
  {
    id: "hyd-09",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Surfaces Part 3",
    youtubeId: "ADNTtcW51Uo",
    description:
      "Covers seawater force problems, wall and hinge reactions, curved quarter-circular and cylindrical gates, composite centroids via Varignon's theorem, and moment equilibrium.",
    formulas: [
      {
        name: "Varignon's Theorem for Composite Centroid",
        equation: "$\\bar{x} = \\dfrac{\\sum (A_i x_i)}{\\sum A_i}$",
        note: "$\\bar{x}, x_i$ in $\\text{m}$ from a common axis; sub-areas $A_i$ in $\\text{m}^2$."
      }
    ]
  },
  {
    id: "hyd-10",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on a Plane Surface with Two Fluid Layers",
    youtubeId: "7QMJztMDu8g",
    description:
      "Finds the combined hydrostatic force and line of action on a vertical wall holding oil over water using equivalent head conversion, layer forces, and Varignon's theorem.",
    formulas: [
      {
        name: "Equivalent Liquid Pressure Head",
        equation: "$\\gamma_A h_A = \\gamma_B h_B$",
        note: "$\\gamma_A, \\gamma_B$ in $\\text{kN}/\\text{m}^3$ or $\\text{N}/\\text{m}^3$ (proportional to $\\rho$ or $SG$), heights $h_A, h_B$ in $\\text{m}$."
      },
      {
        name: "Resultant Force and Line of Action (Varignon's Theorem)",
        equation: "$F_R = F_1 + F_2, \\qquad y_p = \\dfrac{F_1 d_1 + F_2 d_2}{F_1 + F_2}$",
        note: "$F_1, F_2, F_R$ in $\\text{kN}$ or $\\text{N}$; distances $d_1, d_2, y_p$ in $\\text{m}$ from top reference."
      }
    ]
  },
  {
    id: "hyd-11",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force in an Inclined Surface Sample Problem",
    youtubeId: "JcvPxMKOR0c",
    description:
      "Solves for the equilibrium angle $\\theta$ of a uniform submerged swamp gate by expressing hydrostatic and weight moments in terms of $\\theta$ and checking geometric validity.",
    formulas: [
      {
        name: "Gate Weight Force",
        equation: "$W = m g$",
        note: "$W$ in $\\text{N}$ or $\\text{kN}$ ($1\\text{ kN} = 1,000\\text{ N}$), mass $m$ in $\\text{kg}$ or $\\text{Mg}$ ($1\\text{ Mg} = 1,000\\text{ kg}$), $g = 9.81\\text{ m}/\\text{s}^2$."
      }
    ]
  },
  {
    id: "hyd-12",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Curved Surfaces Problem 1",
    youtubeId: "sSqnBTKjkNs",
    description:
      "Computes unit-length curved-surface forces on a submerged cylinder and radial tainter gate by canceling opposing horizontal projections and partitioning fluid volumes.",
    formulas: [
      {
        name: "Circular Sector Area",
        equation: "$A_{\\text{sector}} = \\dfrac{\\alpha}{360^\\circ} \\pi R^2$",
        note: "$A_{\\text{sector}}$ in $\\text{m}^2$, central angle $\\alpha$ in degrees, radius $R$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-13",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Curved Surfaces Problem 2",
    youtubeId: "YhNMKbruraY",
    description:
      "Finds horizontal and vertical forces per meter on a submerged cylinder with water above and below by canceling symmetric projections and summing elementary areas.",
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
    title: "Hydrostatic Force on Curved Surfaces Problem 3",
    youtubeId: "7jmHO9EYvDs",
    description:
      "Solves for resultant force, hinge reaction, and support reaction on a semicircular gate with water on both sides using net fluid volumes, moment arms, and equilibrium.",
    formulas: [
      {
        name: "Semicircle Centroidal Offset",
        equation: "$\\bar{x} = \\dfrac{4 R}{3 \\pi}$",
        note: "$\\bar{x}$ in $\\text{m}$ from diametral base for radius $R$ in $\\text{m}$."
      },
      {
        name: "Static Equilibrium Equations",
        equation: "$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M = 0$",
        note: "Forces in $\\text{kN}$ or $\\text{N}$, moments in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{m}$ on the gate free-body diagram."
      }
    ]
  },
  {
    id: "hyd-15",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Hydrostatic Force on Curved Surfaces Problem 4",
    youtubeId: "htJ8OVWWCZM",
    description:
      "Analyzes a pinned quarter-circular gate on a smooth support to find resultant force and pin reaction using spandrel volume subtraction, composite centroids, and equilibrium.",
    formulas: [
      {
        name: "Composite Centroid (Difference of Areas)",
        equation: "$A_{\\text{net}} \\bar{x} = A_1 x_1 - A_2 x_2$",
        note: "$A_{\\text{net}}, A_1, A_2$ in $\\text{m}^2$; centroid distances $\\bar{x}, x_1, x_2$ in $\\text{m}$ from a common reference."
      },
      {
        name: "Resultant Pin Reaction Magnitude",
        equation: "$R_A = \\sqrt{A_x^2 + A_y^2}$",
        note: "$R_A, A_x, A_y$ in $\\text{kN}$ or $\\text{N}$."
      }
    ]
  },
  {
    id: "hyd-16",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Analysis of Gravity Dams Part 1",
    youtubeId: "Wt9jhcHX0Rc",
    description:
      "Covers gravity dam stability under water, self-weight, and uplift: heel/toe conventions, resultant location, sliding and overturning safety factors, and base pressures.",
    formulas: [
      {
        name: "Hydrostatic Force on Dam Face",
        equation: "$F_H = \\gamma_w \\bar{h} A$",
        note: "$F_H$ in $\\text{kN}$ or $\\text{N}$, $\\gamma_w$ in $\\text{kN}/\\text{m}^3$ or $\\text{N}/\\text{m}^3$ ($9.81\\text{ kN}/\\text{m}^3$), $\\bar{h}$ in $\\text{m}$, area $A$ in $\\text{m}^2$ per unit length."
      },
      {
        name: "Self-Weight of Dam Section",
        equation: "$W = \\gamma_c V$",
        note: "$W$ in $\\text{kN}$ or $\\text{N}$, concrete unit weight $\\gamma_c$ ($23.5$–$24\\text{ kN}/\\text{m}^3$), volume $V$ in $\\text{m}^3$ per unit width."
      },
      {
        name: "Resultant Location from Toe",
        equation: "$\\bar{x} = \\dfrac{RM - OM}{R_Y}$",
        note: "$\\bar{x}$ in $\\text{m}$ from toe; righting/overturning moments $RM, OM$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{m}$; $R_Y$ in $\\text{kN}$ or $\\text{N}$."
      },
      {
        name: "Factor of Safety Against Sliding",
        equation: "$FS_{\\text{sliding}} = \\dfrac{\\mu R_Y}{R_X}$",
        note: "Dimensionless; friction coefficient $\\mu$, vertical resultant $R_Y$, horizontal resultant $R_X$ ($\\text{kN}$ or $\\text{N}$)."
      },
      {
        name: "Factor of Safety Against Overturning",
        equation: "$FS_{\\text{overturning}} = \\dfrac{RM}{OM}$",
        note: "Dimensionless ratio of righting moment $RM$ to overturning moment $OM$ about the toe."
      },
      {
        name: "Eccentricity & Middle-Third Foundation Pressure (Case 1)",
        equation: "$e = \\left| \\dfrac{b}{2} - \\bar{x} \\right|, \\qquad q = \\dfrac{R_Y}{b}\\left(1 \\pm \\dfrac{6e}{b}\\right)$",
        note: "For $e \\leq b/6$ (trapezoidal); $e, b$ in $\\text{m}$, $R_Y$ in $\\text{kN}$, $q$ in $\\text{kPa}$ ($\\text{kN}/\\text{m}^2$)."
      },
      {
        name: "Triangular Foundation Pressure (Case 2)",
        equation: "$q_{\\max} = \\dfrac{2 R_Y}{3 \\bar{x}}$",
        note: "For $e > b/6$ (partial-base triangular); $R_Y$ in $\\text{kN}$, $\\bar{x}$ in $\\text{m}$ from toe, $q_{\\max}$ in $\\text{kPa}$ ($\\text{kN}/\\text{m}^2$)."
      }
    ]
  },
  {
    id: "hyd-17",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Analysis of Gravity Dams Part 2",
    youtubeId: "n2nJYLBGKlg",
    description:
      "Works through a triangular gravity dam example with a vertical upstream face, computing water force, self-weight, eccentricity, sliding/overturning factors, and Case 1 pressures.",
    formulas: []
  },
  {
    id: "hyd-18",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 1",
    youtubeId: "lpZilyI1Xhw",
    description:
      "Introduces Archimedes' principle and floating/submerged equilibrium, linking displaced volume and buoyant force to flotation depth and immersion.",
    formulas: [
      {
        name: "Buoyant Force",
        equation: "$F_B = \\gamma_f V_{\\text{sub}}$",
        note: "$F_B$ in $\\text{kN}$ or $\\text{N}$, fluid unit weight $\\gamma_f$ in $\\text{kN}/\\text{m}^3$ or $\\text{N}/\\text{m}^3$, submerged volume $V_{\\text{sub}}$ in $\\text{m}^3$."
      },
      {
        name: "Weight of Body",
        equation: "$W = \\gamma_b V_b = \\rho_b g V_b$",
        note: "$W$ in $\\text{kN}$ or $\\text{N}$, $\\gamma_b$ in $\\text{kN}/\\text{m}^3$ or $\\text{N}/\\text{m}^3$, $\\rho_b$ in $\\text{kg}/\\text{m}^3$, $g = 9.81\\text{ m}/\\text{s}^2$, $V_b$ in $\\text{m}^3$."
      },
      {
        name: "Vertical Equilibrium for Floating Body",
        equation: "$\\sum F_y = 0 \\implies F_B = W$",
        note: "Buoyant force $F_B$ equals weight $W$ ($\\text{kN}$ or $\\text{N}$) in static floating equilibrium."
      }
    ]
  },
  {
    id: "hyd-19",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 2",
    youtubeId: "9BfZSQw_ut8",
    description:
      "Finds equilibrium draft for a flat-bottom container carrying a steel block—both resting inside and suspended below so both experience buoyancy.",
    formulas: [
      {
        name: "Volume from Weight and Unit Weight",
        equation: "$V = \\dfrac{W}{\\gamma}$",
        note: "$V$ in $\\text{m}^3$, weight $W$ in $\\text{kN}$ or $\\text{N}$, unit weight $\\gamma$ in $\\text{kN}/\\text{m}^3$ or $\\text{N}/\\text{m}^3$."
      }
    ]
  },
  {
    id: "hyd-20",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 3",
    youtubeId: "a6a1g-WCbaA",
    description:
      "Determines height, specific gravity, and weight of a prismatic wood block from its protruding heights in water and a second liquid.",
    formulas: [
      {
        name: "Floating Equilibrium in a Liquid",
        equation: "$SG_b \\gamma_w A h = SG_f \\gamma_w A (h - h_{\\text{proj}})$",
        note: "$SG_b, SG_f$ dimensionless, $\\gamma_w = 9.81\\text{ kN}/\\text{m}^3$, plan area $A$ in $\\text{m}^2$, height $h$ and protruding height $h_{\\text{proj}}$ in $\\text{m}$."
      },
      {
        name: "Specific Gravity from Flotation Depth Ratio",
        equation: "$SG_b = SG_f \\left(1 - \\dfrac{h_{\\text{proj}}}{h}\\right)$",
        note: "Dimensionless $SG_b$ for a uniform prism with height $h$ and exposed height $h_{\\text{proj}}$ in $\\text{m}$ ($SG_f = 1.00$ for water)."
      }
    ]
  },
  {
    id: "hyd-21",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 4",
    youtubeId: "uH1wA2EINCE",
    description:
      "Solves buoyancy across two immiscible liquid layers and a hinged inclined beam in water using force and hinge-moment equilibrium.",
    formulas: [
      {
        name: "Multi-Layer Buoyant Force Equilibrium",
        equation: "$W = \\sum (\\gamma_i V_{\\text{sub},i})$",
        note: "$W$ in $\\text{kN}$ or $\\text{N}$, $\\gamma_i = SG_i \\gamma_w$ ($\\text{kN}/\\text{m}^3$ or $\\text{N}/\\text{m}^3$), submerged volume $V_{\\text{sub},i}$ in $\\text{m}^3$."
      },
      {
        name: "Inclined Geometry Relation",
        equation: "$\\sin\\theta = \\dfrac{h_{\\text{hinge}}}{L - x}$",
        note: "Tilt $\\theta$, hinge height above water $h_{\\text{hinge}}$, length $L$, and submerged length $x$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-22",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 5",
    youtubeId: "H2f79AY9VMQ",
    description:
      "Calculates liquid-level rise and submerged depth when a cylinder is immersed in a confined cylindrical tank.",
    formulas: [
      {
        name: "Liquid Level Rise in Confined Container",
        equation: "$\\Delta h = \\dfrac{V_{\\text{sub}}}{A_{\\text{tank}} - A_{\\text{body}}}$",
        note: "$\\Delta h$ in $\\text{m}$ or $\\text{mm}$, $V_{\\text{sub}}$ in $\\text{m}^3$ or $\\text{mm}^3$, horizontal areas $A_{\\text{tank}}, A_{\\text{body}}$ in $\\text{m}^2$ or $\\text{mm}^2$."
      }
    ]
  },
  {
    id: "hyd-23",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Buoyancy Part 6",
    youtubeId: "8C4LzB0aiUs",
    description:
      "Finds the draft of a floating horizontal log from flotation balance, circular segment geometry, central angle, and right-triangle trigonometry.",
    formulas: [
      {
        name: "Horizontal Cylinder Flotation Balance",
        equation: "$SG_b \\gamma_w \\left(\\dfrac{\\pi D^2}{4}\\right) L = \\gamma_w A_{\\text{sub}} L$",
        note: "Dimensionless $SG_b$, $\\gamma_w = 9.81\\text{ kN}/\\text{m}^3$, diameter $D$ and length $L$ in $\\text{m}$, submerged area $A_{\\text{sub}}$ in $\\text{m}^2$."
      },
      {
        name: "Circular Sector and Triangle Area",
        equation: "$A_{\\text{sector}} = \\dfrac{1}{2} R^2 \\theta_{\\text{rad}}, \\qquad A_{\\triangle} = \\dfrac{1}{2} R^2 \\sin\\theta$",
        note: "Radius $R = D/2$ in $\\text{m}$, central angle $\\theta_{\\text{rad}}$ in $\\text{rad}$, $\\theta$ in degrees."
      },
      {
        name: "Submerged Depth of Horizontal Cylinder",
        equation: "$d = R \\pm R \\cos\\left(\\dfrac{\\theta}{2}\\right)$",
        note: "$d, R$ in $\\text{m}$; use $+$ if $d > R$ (over half-full) and $-$ if $d < R$ (under half-full)."
      }
    ]
  },
  {
    id: "hyd-24",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Stability Part 1",
    youtubeId: "Kdl4f9TQlOE",
    description:
      "Introduces floating-body stability: equilibrium types, centers of gravity and buoyancy, metacenter and metacentric height, rolling versus pitching, and couple moments.",
    formulas: [
      {
        name: "Metacentric Height",
        equation: "$MG = MB_o \\pm GB_o$",
        note: "$MG, MB_o, GB_o$ in $\\text{m}$; $MB_o$ = metacenter to initial buoyancy center; $GB_o$ = vertical spacing between $G$ and $B_o$."
      },
      {
        name: "General Metacenter-to-Buoyancy Distance",
        equation: "$MB_o = \\dfrac{I}{V_{\\text{sub}}}$",
        note: "$MB_o$ in $\\text{m}$, waterplane moment of inertia $I$ in $\\text{m}^4$ (rolling by default), submerged volume $V_{\\text{sub}}$ in $\\text{m}^3$."
      },
      {
        name: "Rectangular Floating Body Metacentric Distance",
        equation: "$MB_o = \\dfrac{B^2}{12 D}\\left(1 + \\dfrac{\\tan^2\\theta}{2}\\right)$",
        note: "$MB_o$, beam $B$, and draft $D$ in $\\text{m}$; tilt $\\theta$ ($\\theta = 0$ upright)."
      },
      {
        name: "Righting or Overturning Couple Moment",
        equation: "$RM\\text{ or }OM = W \\cdot MG \\sin\\theta$",
        note: "Moment in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{m}$, weight $W = F_B$ in $\\text{kN}$ or $\\text{N}$, $MG$ in $\\text{m}$, tilt $\\theta$."
      }
    ]
  },
  {
    id: "hyd-25",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Stability Part 2",
    youtubeId: "SemYxGblnBs",
    description:
      "Solves a rectangular scow stability problem in seawater for upright metacentric height and righting/overturning moment at edge submergence.",
    formulas: [
      {
        name: "Center-of-Gravity to Initial Buoyancy Distance",
        equation: "$GB_o = \\left|y_G - y_{B_o}\\right|$",
        note: "$GB_o, y_G, y_{B_o}$ in $\\text{m}$ from bottom (for rectangular draft $D$, $y_{B_o} = D/2$)."
      }
    ]
  },
  {
    id: "hyd-26",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Stability Part 3",
    youtubeId: "HMFClfyWqDw",
    description:
      "Solves two block stability problems: maximum upright height for a square wood block in salt water, and buoyancy, stability, and moment for a tilted cube.",
    formulas: [
      {
        name: "Neutral Stability Boundary Condition",
        equation: "$MB_o = GB_o$",
        note: "Boundary between stable ($MB_o > GB_o$) and unstable ($MB_o < GB_o$) upright equilibrium."
      },
      {
        name: "Flotation Draft from Specific Gravity",
        equation: "$D = \\dfrac{SG_b}{SG_f} H$",
        note: "Draft $D$ and height $H$ in $\\text{m}$ or $\\text{cm}$; dimensionless specific gravities $SG_b, SG_f$."
      }
    ]
  },
  {
    id: "hyd-27",
    course: "hydraulics",
    moduleNumber: "Chapter 3",
    title: "Thin-Walled Pressure Vessels",
    youtubeId: "gjuG81KzV2s",
    description:
      "Covers hoop, longitudinal, and spherical shell stresses plus wood-stave pipe hoop spacing, with sample problems on pipe wall stress and hoop tension.",
    formulas: [
      {
        name: "Tangential (Hoop) Stress in Cylinder",
        equation: "$\\sigma_t = \\dfrac{p D}{2 t}$",
        note: "$\\sigma_t, p$ in $\\text{kPa}$ or $\\text{MPa}$ ($1\\text{ MPa} = 1,000\\text{ kPa}$); inner diameter $D$ and thickness $t$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Longitudinal Stress in Cylinder",
        equation: "$\\sigma_l = \\dfrac{p D}{4 t}$",
        note: "$\\sigma_l, p$ in $\\text{kPa}$ or $\\text{MPa}$; inner diameter $D$ and thickness $t$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Wall Stress in Spherical Shell",
        equation: "$\\sigma = \\dfrac{p D}{4 t}$",
        note: "$\\sigma, p$ in $\\text{kPa}$ or $\\text{MPa}$; inner diameter $D$ and thickness $t$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Spacing of Tension Hoops",
        equation: "$s = \\dfrac{2 \\sigma_h A_h}{p D}$",
        note: "Spacing $s$ and diameter $D$ in $\\text{m}$; $\\sigma_h, p$ in $\\text{kPa}$ or $\\text{MPa}$; hoop area $A_h$ in $\\text{m}^2$ or $\\text{mm}^2$."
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
      "Introduces accelerating fluid vessels on horizontal and inclined planes, covering observer frames, reverse effective force ($ma$), free-surface tilt, and acceleration components.",
    formulas: [
      {
        name: "Horizontal Rectilinear Motion Tilt",
        equation: "$\\tan\\theta = \\dfrac{a}{g}$",
        note: "Surface tilt $\\theta$ from horizontal; horizontal acceleration $a$ and gravity $g$ in $\\text{m}/\\text{s}^2$."
      },
      {
        name: "Inclined Plane Rectilinear Motion Tilt",
        equation: "$\\tan\\theta = \\dfrac{a_h}{g \\pm a_v}$",
        note: "$a_h, a_v$ in $\\text{m}/\\text{s}^2$; use $+a_v$ for upward and $-a_v$ for downward acceleration."
      },
      {
        name: "Reverse Effective Force Magnitude",
        equation: "$F_{\\text{ref}} = m a$",
        note: "$F_{\\text{ref}}$ in $\\text{N}$, mass $m$ in $\\text{kg}$, acceleration $a$ in $\\text{m}/\\text{s}^2$, opposite to motion."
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
      "Solves an open truck-mounted water tank problem for maximum non-spill acceleration, accelerating force, and spilled volume above the limit.",
    formulas: [
      {
        name: "Symmetric Non-Spillage Tilt Geometry",
        equation: "$\\tan\\theta = \\dfrac{y}{L/2}$",
        note: "End rise/drop $y$ and tank length $L$ in $\\text{m}$ along the direction of motion."
      },
      {
        name: "Volume of Liquid Spilled",
        equation: "$V_{\\text{spill}} = V_{\\text{initial}} - V_{\\text{final}}$",
        note: "Volumes in $\\text{m}^3$; equivalently $V_{\\text{air,final}} - V_{\\text{air,initial}}$."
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
      "Evaluates open and closed rectangular tanks across acceleration regimes for non-spill limits, accelerating force, spilled volume, and rear-wall force.",
    formulas: []
  },
  {
    id: "hyd-31",
    course: "hydraulics",
    moduleNumber: "Chapter 4",
    title: "Relative Equilibrium of Fluids — Rectilinear Motion Part 4",
    youtubeId: "gEUj-e-zCkA",
    description:
      "Solves a horizontally accelerated full closed cylinder ($SG = 0.82$) for rear pressure head, end-wall forces, and net accelerating force.",
    formulas: []
  },
  {
    id: "hyd-32",
    course: "hydraulics",
    moduleNumber: "Chapter 4",
    title: "Relative Equilibrium of Fluids — Rectilinear Motion Part 5",
    youtubeId: "-BEO0edotiA",
    description:
      "Solves a partially filled closed tank under horizontal acceleration for front-wall contact acceleration, rear-bottom pressure, and top/bottom vertical forces.",
    formulas: []
  },
  {
    id: "hyd-33",
    course: "hydraulics",
    moduleNumber: "Chapter 4",
    title: "Relative Equilibrium of Fluids — Rectilinear Motion Part 6",
    youtubeId: "wV3oUohy2BQ",
    description:
      "Calculates free-surface tilt directly for upward and downward acceleration along a $15^\\circ$ incline using horizontal and vertical components.",
    formulas: [
      {
        name: "Acceleration Components Along Incline",
        equation: "$a_h = a\\cos\\alpha, \\quad a_v = a\\sin\\alpha$",
        note: "Acceleration $a$ in $\\text{m}/\\text{s}^2$; incline angle $\\alpha$ from horizontal."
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
      "Solves an open trapezoidal tank accelerated at $4.5\\text{ m}/\\text{s}^2$ for non-spill check, initial/final void volumes, and spilled water.",
    formulas: [
      {
        name: "Triangle Area with Included Angle",
        equation: "$A_{\\triangle} = \\dfrac{1}{2} a_s b_s \\sin\\gamma$",
        note: "$A_{\\triangle}$ in $\\text{m}^2$, adjacent sides $a_s, b_s$ in $\\text{m}$, included angle $\\gamma$."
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
      "Covers vertical acceleration pressures and forced-vortex paraboloids, including $\\text{rad}/\\text{s}$–$\\text{RPM}$ conversion, non-spill height, uncovered bottom area, and wall force.",
    formulas: [
      {
        name: "Pressure Under Vertical Acceleration",
        equation: "$p = \\gamma h \\left(1 \\pm \\dfrac{a_v}{g}\\right)$",
        note: "$p$ in $\\text{kPa}$, $\\gamma$ in $\\text{kN}/\\text{m}^3$, depth $h$ in $\\text{m}$, $a_v$ in $\\text{m}/\\text{s}^2$ ($+$ up, $-$ down), $g = 9.81\\text{ m}/\\text{s}^2$."
      },
      {
        name: "Paraboloid Height in Rotating Vessel",
        equation: "$y = \\dfrac{\\omega^2 r^2}{2g}$",
        note: "$y, r$ in $\\text{m}$; $\\omega = \\dfrac{2\\pi N}{60}$ ($\\text{rad}/\\text{s}$, $N$ in $\\text{RPM}$); $g = 9.81\\text{ m}/\\text{s}^2$."
      },
      {
        name: "Non-Spillage Height Relation in Cylinder",
        equation: "$\\bar{y} = \\dfrac{y}{2}$",
        note: "Initial freeboard $\\bar{y}$ and paraboloid height $y$ in $\\text{m}$ at spill onset."
      },
      {
        name: "Parabola Squared Property",
        equation: "$\\dfrac{x^2}{y} = \\dfrac{r_{\\text{unc}}^2}{h_{\\text{unc}}}$",
        note: "Coordinates $x, y$ and uncovered bottom radius $r_{\\text{unc}}$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-36",
    course: "hydraulics",
    moduleNumber: "Chapter 5",
    title: "Fundamentals of Fluid Flow Part 1",
    youtubeId: "h1JLrt0essw",
    description:
      "Covers volumetric, mass, and weight flow rates, continuity, total energy head, hydraulic/energy grade lines, fluid power, and efficiency with worked examples.",
    formulas: [
      {
        name: "Volumetric Flow Rate (Discharge)",
        equation: "$Q = A V$",
        note: "$Q$ in $\\text{m}^3/\\text{s}$, area $A$ in $\\text{m}^2$, mean velocity $V$ in $\\text{m}/\\text{s}$."
      },
      {
        name: "Mass and Weight Flow Rates",
        equation: "$\\dot{m} = \\rho Q, \\quad \\dot{W} = \\gamma Q$",
        note: "$\\dot{m}$ in $\\text{kg}/\\text{s}$ ($\\rho$ in $\\text{kg}/\\text{m}^3$); $\\dot{W}$ in $\\text{N}/\\text{s}$ ($\\gamma$ in $\\text{N}/\\text{m}^3$)."
      },
      {
        name: "Continuity Equation",
        equation: "$Q_1 = Q_2 \\implies A_1 V_1 = A_2 V_2$",
        note: "Steady incompressible flow between sections $1$ and $2$; $A$ in $\\text{m}^2$, $V$ in $\\text{m}/\\text{s}$."
      },
      {
        name: "Total Energy Head",
        equation: "$E = \\dfrac{V^2}{2g} + \\dfrac{p}{\\gamma} + z$",
        note: "$E, z$ in $\\text{m}$; gage $p$ in $\\text{kPa}$; $\\gamma$ in $\\text{kN}/\\text{m}^3$; $g = 9.81\\text{ m}/\\text{s}^2$."
      },
      {
        name: "Fluid Power and Efficiency",
        equation: "$P = \\gamma Q E, \\quad \\eta = \\dfrac{P_{\\text{out}}}{P_{\\text{in}}} \\times 100\\%$",
        note: "$P$ in $\\text{W}$ ($1\\text{ W} = 1\\text{ N}\\cdot\\text{m}/\\text{s}$, $1\\text{ hp} = 746\\text{ W}$); $\\gamma$ in $\\text{N}/\\text{m}^3$, $Q$ in $\\text{m}^3/\\text{s}$, $E$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-37",
    course: "hydraulics",
    moduleNumber: "Chapter 5",
    title: "Fundamentals of Fluid Flow Part 2",
    youtubeId: "Wgsq4pSgHko",
    description:
      "Applies Bernoulli's equation with friction loss, pump head, and turbine head across open channels, pipelines, suction pumps, turbines, and siphons.",
    formulas: [
      {
        name: "Bernoulli's Energy Equation with Losses, Pump, and Turbine",
        equation: "$\\dfrac{p_1}{\\gamma} + \\dfrac{V_1^2}{2g} + z_1 - h_L + h_a - h_e = \\dfrac{p_2}{\\gamma} + \\dfrac{V_2^2}{2g} + z_2$",
        note: "Heads $h_L, h_a, h_e, z$ in $\\text{m}$; gage $p$ in $\\text{kPa}$; $\\gamma$ in $\\text{kN}/\\text{m}^3$; $V$ in $\\text{m}/\\text{s}$."
      }
    ]
  },
  {
    id: "hyd-38",
    course: "hydraulics",
    moduleNumber: "Chapter 5",
    title: "Head Loss in Pipes Part 1",
    youtubeId: "AnKKp-SGaN8",
    description:
      "Introduces Darcy-Weisbach, Manning, and Hazen-Williams pipe friction losses, hydraulic radius and diameter for non-circular/annular sections, and sample problems.",
    formulas: [
      {
        name: "Darcy-Weisbach Head Loss (General and Circular)",
        equation: "$h_L = \\dfrac{f L V^2}{2 g D} = \\dfrac{0.0826 f L Q^2}{D^5}$",
        note: "$h_L, L, D$ in $\\text{m}$, dimensionless $f$, $V$ in $\\text{m}/\\text{s}$, $Q$ in $\\text{m}^3/\\text{s}$, $g = 9.81\\text{ m}/\\text{s}^2$."
      },
      {
        name: "Hydraulic Radius and Hydraulic Diameter",
        equation: "$R_h = \\dfrac{A}{P_w}, \\quad D_h = 4 R_h$",
        note: "$R_h, D_h, P_w$ in $\\text{m}$; flow area $A$ in $\\text{m}^2$."
      },
      {
        name: "Manning Head Loss Equation (Circular Pipe)",
        equation: "$h_L = \\dfrac{10.29 n^2 L Q^2}{D^{16/3}}$",
        note: "$h_L, L, D$ in $\\text{m}$, dimensionless $n$, $Q$ in $\\text{m}^3/\\text{s}$."
      },
      {
        name: "Hazen-Williams Head Loss Equation (Circular Pipe)",
        equation: "$h_L = \\dfrac{10.64 L Q^{1.85}}{C^{1.85} D^{4.87}}$",
        note: "$h_L, L, D$ in $\\text{m}$, dimensionless $C$, $Q$ in $\\text{m}^3/\\text{s}$."
      }
    ]
  },
  {
    id: "hyd-39",
    course: "hydraulics",
    moduleNumber: "Chapter 5",
    title: "Head Losses in Pipes Part 2",
    youtubeId: "bMkzLYx1o-E",
    description:
      "Solves multi-stage pipelines pairing Darcy-Weisbach and Hazen-Williams losses with Bernoulli's equation for tank discharge, pump power, and turbine output.",
    formulas: [
      {
        name: "Pump Delivered Power",
        equation: "$P_{\\text{pump}} = \\gamma Q h_a$",
        note: "$P_{\\text{pump}}$ in $\\text{W}$ ($1\\text{ hp} = 746\\text{ W}$); $\\gamma$ in $\\text{N}/\\text{m}^3$, $Q$ in $\\text{m}^3/\\text{s}$, $h_a$ in $\\text{m}$."
      },
      {
        name: "Turbine Output Power with Efficiency",
        equation: "$P_{\\text{out}} = \\eta \\gamma Q h_e$",
        note: "$P_{\\text{out}}$ in $\\text{W}$ or $\\text{kW}$, decimal $\\eta$, $\\gamma$ in $\\text{N}/\\text{m}^3$, $Q$ in $\\text{m}^3/\\text{s}$, $h_e$ in $\\text{m}$."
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
      "Introduces orifice flow measurement: theoretical vs. actual velocity/area/discharge, vena contracta, device coefficients, Torricelli's theorem, and head differences.",
    formulas: [
      {
        name: "Theoretical Velocity (Torricelli's Theorem)",
        equation: "$V_t = \\sqrt{2 g H}$",
        note: "$V_t$ in $\\text{m}/\\text{s}$, $g = 9.81\\text{ m}/\\text{s}^2$, equivalent head difference $H$ in $\\text{m}$."
      },
      {
        name: "Actual Velocity & Coefficient of Velocity",
        equation: "$V_a = C_v V_t$",
        note: "$V_a, V_t$ in $\\text{m}/\\text{s}$; dimensionless $C_v$."
      },
      {
        name: "Actual Area & Coefficient of Contraction",
        equation: "$A_c = C_c A_t$",
        note: "Vena contracta area $A_c$ and theoretical area $A_t$ in $\\text{m}^2$; dimensionless $C_c$."
      },
      {
        name: "Actual Discharge & Coefficient of Discharge",
        equation: "$Q_a = C_d A_t V_t = C_c C_v A_t \\sqrt{2 g H}$",
        note: "$Q_a$ in $\\text{m}^3/\\text{s}$, $A_t$ in $\\text{m}^2$, $H$ in $\\text{m}$, $C_d = C_c C_v$."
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
      "Solves orifice discharge problems with pressurized boundaries using Bernoulli's equation, device coefficients, and $\\text{m}^3/\\text{s}$ to $\\text{L}/\\text{s}$ conversions.",
    formulas: [
      {
        name: "Bernoulli Energy Head Balance",
        equation: "$\\dfrac{p_1}{\\gamma} + z_1 + \\dfrac{V_1^2}{2 g} = \\dfrac{p_2}{\\gamma} + z_2 + \\dfrac{V_2^2}{2 g}$",
        note: "$p$ in $\\text{kPa}$ with $\\gamma$ in $\\text{kN}/\\text{m}^3$ (or $\\text{Pa}$ with $\\text{N}/\\text{m}^3$); $z$ in $\\text{m}$, $V$ in $\\text{m}/\\text{s}$."
      },
      {
        name: "Discharge Unit Conversion (Cubic Meters per Second to Liters per Second)",
        equation: "$Q_{\\text{L/s}} = 1000\\, Q_{\\text{m}^3/\\text{s}}$",
        note: "$Q_{\\text{L/s}}$ in $\\text{L}/\\text{s}$, $Q_{\\text{m}^3/\\text{s}}$ in $\\text{m}^3/\\text{s}$."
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
      "Finds horizontal jet landing distance under constant head, comparing vertical/horizontal kinematics with projectile trajectory equations and origin choices.",
    formulas: [
      {
        name: "Vertical Fall Time from Rest",
        equation: "$t = \\sqrt{\\dfrac{2 y}{g}}$",
        note: "$t$ in $\\text{s}$, drop $y$ in $\\text{m}$, $g = 9.81\\text{ m}/\\text{s}^2$ (zero initial vertical velocity)."
      },
      {
        name: "Horizontal Jet Range",
        equation: "$x = V_x t$",
        note: "$x$ in $\\text{m}$, $V_x$ in $\\text{m}/\\text{s}$, flight time $t$ in $\\text{s}$."
      },
      {
        name: "Projectile Trajectory Equation",
        equation: "$y = x \\tan\\theta - \\dfrac{g x^2}{2 V_0^2 \\cos^2\\theta}$",
        note: "$x, y$ in $\\text{m}$ from launch origin, speed $V_0$ in $\\text{m}/\\text{s}$, angle $\\theta$ above horizontal, $g = 9.81\\text{ m}/\\text{s}^2$."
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
      "Introduces closed-conduit flow: Reynolds number, laminar vs. turbulent regimes, hydraulic radius, major friction losses, minor fitting losses, and exam vs. design context.",
    formulas: [
      {
        name: "Reynolds Number (Circular & General Conduits)",
        equation: "$Re = \\dfrac{\\rho v D}{\\mu} = \\dfrac{v D}{\\nu} = \\dfrac{\\rho v (4R)}{\\mu}$",
        note: "Dimensionless; $\\rho$ in $\\text{kg}/\\text{m}^3$, $v$ in $\\text{m}/\\text{s}$, $D, R$ in $\\text{m}$, $\\mu$ in $\\text{N}\\cdot\\text{s}/\\text{m}^2$, $\\nu$ in $\\text{m}^2/\\text{s}$. Typically laminar for $Re < 2,000$; turbulent for $Re > 2,000$."
      },
      {
        name: "Minor Head Loss (Fittings, Valves & Enlargements/Contractions)",
        equation: "$h_m = K \\dfrac{v^2}{2g}, \\quad h_{se} = \\dfrac{(v_1 - v_2)^2}{2g}$",
        note: "$h_m, h_{se}$ in $\\text{m}$; $v, v_1, v_2$ in $\\text{m}/\\text{s}$; $g \\approx 9.81\\text{ m}/\\text{s}^2$; dimensionless $K$."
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
      "Applies continuity and Darcy-Weisbach head loss to series and parallel pipes, solving for unknown diameters and branched network discharges/head losses.",
    formulas: [
      {
        name: "Pipes in Series — Continuity & Head Loss",
        equation: "$Q_{\\text{total}} = Q_1 = Q_2 = Q_3, \\quad h_{f,\\text{total}} = h_{f1} + h_{f2} + h_{f3}$",
        note: "$Q$ in $\\text{m}^3/\\text{s}$ or $\\text{L}/\\text{s}$ ($1\\text{ m}^3/\\text{s} = 1,000\\text{ L}/\\text{s}$); $h_f$ in $\\text{m}$."
      },
      {
        name: "Pipes in Parallel — Continuity & Head Loss",
        equation: "$Q_A = Q_B = Q_1 + Q_2 + Q_3, \\quad h_{f,AB} = h_{f1} = h_{f2} = h_{f3}$",
        note: "$Q$ in $\\text{m}^3/\\text{s}$ or $\\text{L}/\\text{s}$; equal $h_f$ in $\\text{m}$ between junctions $A$ and $B$."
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
      "Works through additional series-parallel pipe networks with Darcy-Weisbach losses, solving simultaneous flow equations and total head loss.",
    formulas: []
  },
  {
    id: "hyd-46",
    course: "hydraulics",
    moduleNumber: "Chapter 7",
    title: "Three-Reservoir Problems Concepts with Solution",
    youtubeId: "5gl4aKaeH9w",
    description:
      "Analyzes three-reservoir junctions using energy grade lines, flow-direction checks, continuity, and Darcy-Weisbach losses to find discharges, junction head, or reservoir elevation.",
    formulas: [
      {
        name: "Reservoir & Junction Energy Head",
        equation: "$E_{\\text{res}} = z_{\\text{res}}, \\quad E_J = z_J + \\dfrac{p_J}{\\gamma} + \\dfrac{v_J^2}{2g} \\approx z_J + \\dfrac{p_J}{\\gamma}$",
        note: "$E, z$ in $\\text{m}$, $p_J$ in $\\text{kPa}$, $\\gamma \\approx 9.81\\text{ kN}/\\text{m}^3$, $v_J$ in $\\text{m}/\\text{s}$."
      },
      {
        name: "Pipe Head Loss Between Reservoir and Junction",
        equation: "$h_{fi} = |E_{\\text{res},i} - E_J| = 0.0826 \\dfrac{f_i L_i Q_i^2}{D_i^5}$",
        note: "$h_{fi}, L_i, D_i$ in $\\text{m}$; $Q_i$ in $\\text{m}^3/\\text{s}$; dimensionless $f_i$."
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
      "Covers iterative Hardy Cross loop balancing using Darcy-Weisbach or Hazen-Williams resistance, sign conventions, and updates for shared pipes.",
    formulas: [
      {
        name: "Head Loss Resistance Formulation",
        equation: "$h_f = K Q^n, \\quad K_{\\text{DW}} = \\dfrac{0.0826 f L}{D^5}, \\quad K_{\\text{HW}} = \\dfrac{10.67 L}{C^{1.85} D^{4.87}}$",
        note: "$h_f, L, D$ in $\\text{m}$, $Q$ in $\\text{m}^3/\\text{s}$; $n = 2$ (Darcy-Weisbach, $f$), $n = 1.85$ (Hazen-Williams, $C$)."
      },
      {
        name: "Hardy Cross Flow Correction",
        equation: "$\\Delta Q = -\\dfrac{\\sum K_i Q_{a,i} |Q_{a,i}|^{n-1}}{n \\sum K_i |Q_{a,i}|^{n-1}}$",
        note: "$\\Delta Q, Q_a$ in $\\text{m}^3/\\text{s}$; numerator uses signed flow (CW $+$, CCW $-$), denominator uses magnitudes."
      },
      {
        name: "Iteratively Corrected Pipe Discharge",
        equation: "$Q_{\\text{new}} = Q_a + \\Delta Q_{\\text{net}}$",
        note: "$Q_{\\text{new}}, Q_a, \\Delta Q_{\\text{net}}$ in $\\text{m}^3/\\text{s}$ (combine adjacent-loop corrections on shared pipes)."
      }
    ]
  },
  {
    id: "hyd-48",
    course: "hydraulics",
    moduleNumber: "Chapter 8",
    title: "Open Channel and Most Efficient Section Part 1",
    youtubeId: "tpokTATbU3A",
    description:
      "Introduces open-channel flow: specific energy, energy/bed slopes, Darcy-Weisbach/Chezy/Manning equations, shear stress, and deriving the best rectangular section.",
    formulas: [
      {
        name: "Specific Energy",
        equation: "$E_s = d + \\dfrac{V^2}{2g}$",
        note: "$E_s, d$ in $\\text{m}$, $V$ in $\\text{m}/\\text{s}$, $g = 9.81\\text{ m}/\\text{s}^2$."
      },
      {
        name: "Chezy Formula",
        equation: "$V = C \\sqrt{R S}$",
        note: "$V$ in $\\text{m}/\\text{s}$, $C$ in $\\text{m}^{1/2}/\\text{s}$, $R$ in $\\text{m}$, dimensionless slope $S$."
      },
      {
        name: "Average Boundary Shear Stress",
        equation: "$\\tau_0 = \\gamma R S_0$",
        note: "$\\tau_0$ in $\\text{Pa}$ ($\\text{N}/\\text{m}^2$), $\\gamma$ in $\\text{N}/\\text{m}^3$ ($9,810\\text{ N}/\\text{m}^3$), $R$ in $\\text{m}$, bed slope $S_0$."
      },
      {
        name: "Most Efficient Rectangular Cross Section",
        equation: "$b = 2d$",
        note: "Base width $b$ and depth $d$ in $\\text{m}$, minimizing wetted perimeter $P = b + 2d$ for a given area $A$."
      }
    ]
  },
  {
    id: "hyd-49",
    course: "hydraulics",
    moduleNumber: "Chapter 8",
    title: "Open Channel and Most Efficient Section Part 2",
    youtubeId: "Kxl0BulpTQQ",
    description:
      "Compares efficiency across trapezoidal, triangular, $90^\\circ$ V-notch, circular, and semicircular channels, and solves a rectangular concrete uniform-flow example.",
    formulas: [
      {
        name: "Maximum Discharge & Velocity Depth in Circular Conduits",
        equation: "$d_{\\max Q} = 0.938 D, \\quad d_{\\max V} = 0.82 D$",
        note: "Depths $d_{\\max Q}, d_{\\max V}$ in $\\text{m}$ relative to diameter $D$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "hyd-50",
    course: "hydraulics",
    moduleNumber: "Chapter 8",
    title: "Open Channel and Most Efficient Section Part 3",
    youtubeId: "CSZO6SB6vOQ",
    description:
      "Solves two trapezoidal concrete-canal problems using side slopes, wetted area/perimeter, Manning's equation, specific energy, and average shear stress.",
    formulas: [
      {
        name: "Trapezoidal Flow Area",
        equation: "$A = \\dfrac{b + T}{2} y = \\left(b + z y\\right) y$",
        note: "$A$ in $\\text{m}^2$; bottom width $b$, top width $T$, depth $y$ in $\\text{m}$; side slope $z$ ($H:1V$)."
      },
      {
        name: "Trapezoidal Wetted Perimeter & Hydraulic Radius",
        equation: "$P = b + 2 y \\sqrt{1 + z^2}, \\quad R = \\dfrac{A}{P}$",
        note: "$P, R, b, y$ in $\\text{m}$; side slope $z$."
      }
    ]
  },
  {
    id: "hyd-51",
    course: "hydraulics",
    moduleNumber: "Chapter 8",
    title: "Open Channel and Most Efficient Section Part 4",
    youtubeId: "1WHa8Fsv2qk",
    description:
      "Solves a three-fourths-full circular sewer uniform-flow problem using circular geometry for central angle, perimeter, hydraulic radius, velocity, and Manning discharge.",
    formulas: [
      {
        name: "Circular Conduit Area & Partially Full Water Area",
        equation: "$A_{\\text{full}} = \\pi r^2, \\quad A_w = \\dfrac{3}{4} A_{\\text{full}}$",
        note: "$A_{\\text{full}}, A_w$ in $\\text{m}^2$; radius $r$ in $\\text{m}$."
      },
      {
        name: "Circular Wetted Perimeter & Central Angle Relation",
        equation: "$P_w = 2 \\pi r \\left(\\dfrac{360^\\circ - 2\\theta}{360^\\circ}\\right)$",
        note: "$P_w, r$ in $\\text{m}$; half-angle $\\theta$ in degrees from vertical centerline to water edge."
      }
    ]
  }
];
