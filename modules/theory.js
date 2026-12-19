MODULE_GROUPS.theory = [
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
  }
];
