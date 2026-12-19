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
];
