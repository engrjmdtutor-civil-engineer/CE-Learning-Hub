MODULE_GROUPS.theory = [
  //==========================================
  // COURSE 5: THEORY OF STRUCTURES
  // ==========================================
  {
    id: "tos-01",
    course: "theory",
    moduleNumber: "Module 01",
    title: "Analysis of Statically Determinate Beams Part 1",
    youtubeId: "SS8cUZIRZiA",
    description:
      "Determines support reactions for pin-and-roller beams under vertical and inclined point loads using planar equilibrium and force components.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Static Equilibrium Equations (2D Planar)",
        equation: "$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M_z = 0$",
        note: "$F_x, F_y$ in $\\text{kN}$ or $\\text{N}$; $M_z$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$."
      },
      {
        name: "Resultant Support Reaction & Inclination",
        equation: "$R_A = \\sqrt{R_{Ax}^2 + R_{Ay}^2}, \\qquad \\theta = \\tan^{-1}\\!\\left(\\dfrac{R_{Ay}}{R_{Ax}}\\right)$",
        note: "$R_A, R_{Ax}, R_{Ay}$ in $\\text{kN}$ or $\\text{N}$; $\\theta$ in degrees or $\\text{rad}$."
      }
    ]
  },
  {
    id: "tos-02",
    course: "theory",
    moduleNumber: "Module 02",
    title: "Analysis of Statically Determinate Beams Part 2",
    youtubeId: "oeAxB3dJztA",
    description:
      "Solves reactions for beams with inclined point loads, couples, and uniform distributed loads, including fixed-support cantilevers.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Uniformly Distributed Load Resultant",
        equation: "$W = w L, \\qquad \\bar{x} = \\dfrac{L}{2}$",
        note: "$W$ in $\\text{kN}$ or $\\text{N}$; $w$ in $\\text{kN}/\\text{m}$ or $\\text{N}/\\text{mm}$; $L, \\bar{x}$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Fixed-Support Moment Equilibrium",
        equation: "$\\sum M_A = M_A + w L \\left(\\dfrac{L}{2}\\right) + P L = 0$",
        note: "$M_A$ and load moments in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$; $P$ in $\\text{kN}$ or $\\text{N}$; $L$ in $\\text{m}$ or $\\text{mm}$."
      }
    ]
  },
  {
    id: "tos-03",
    course: "theory",
    moduleNumber: "Module 03",
    title: "Calculation of Reactions Using Integral Calculus",
    youtubeId: "R-k9q28U1_4",
    description:
      "Finds beam reactions under parabolic area loads using geometric centroid formulas and integral calculus with vertical strips.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "nth-Degree Area & Centroid Formula",
        equation: "$A = \\dfrac{b h}{n + 1}, \\qquad \\bar{x} = \\dfrac{b}{n + 2}$",
        note: "$A$ in $\\text{kN}$ or $\\text{N}$; degree $n$; $b, \\bar{x}$ in $\\text{m}$ or $\\text{mm}$; peak $h$ in $\\text{kN}/\\text{m}$."
      },
      {
        name: "Calculus Resultant & Moment Arm Integral",
        equation: "$W_R = \\int_0^b w(x) \\, dx, \\qquad M_R = \\int_0^b d(x) \\, w(x) \\, dx$",
        note: "$W_R$ in $\\text{kN}$, $M_R$ in $\\text{kN}\\cdot\\text{m}$, $w(x)$ in $\\text{kN}/\\text{m}$, $x, d(x)$ in $\\text{m}$."
      }
    ]
  },
  {
    id: "tos-04",
    course: "theory",
    moduleNumber: "Module 04",
    title: "Beam Deflection: Double Integration Method Part 1",
    youtubeId: "GLWdrgCyCh4",
    description:
      "Derives the elastic-curve differential equation from bending mechanics and small-angle curvature, noting double-integration pros and limits.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Curvature & Flexural Differential Equation",
        equation: "$\\dfrac{1}{\\rho} = \\dfrac{M}{E I}, \\qquad E I \\dfrac{d^2 y}{dx^2} = M(x)$",
        note: "$\\rho, y$ in $\\text{mm}$ or $\\text{m}$; $M(x)$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$; $E$ in $\\text{MPa}$; $I$ in $\\text{mm}^4$."
      },
      {
        name: "Integrated Slope and Deflection Equations",
        equation: "$E I \\dfrac{dy}{dx} = \\int M(x) \\, dx + C_1, \\qquad E I y = \\iint M(x) \\, dx \\, dx + C_1 x + C_2$",
        note: "Slope $\\dfrac{dy}{dx}$ in $\\text{rad}$; $y$ in $\\text{mm}$ or $\\text{m}$; $C_1, C_2$ from boundary conditions."
      }
    ]
  },
  {
    id: "tos-05",
    course: "theory",
    moduleNumber: "Module 05",
    title: "Beam Deflection: Double Integration Method Part 2",
    youtubeId: "lMLQe-Uq5Cw",
    description:
      "Applies double integration to a point-loaded beam to find flexural rigidity, integration constants, elastic curve, and left-support slope.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Rectangular Section Moment of Inertia & Flexural Rigidity",
        equation: "$I = \\dfrac{b h^3}{12}, \\qquad \\text{Flexural Rigidity} = E I$",
        note: "$b, h$ in $\\text{mm}$, $I$ in $\\text{mm}^4$, $E$ in $\\text{MPa}$ ($\\text{N}/\\text{mm}^2$), $E I$ in $\\text{N}\\cdot\\text{mm}^2$."
      },
      {
        name: "Beam Slope Relation",
        equation: "$\\theta = \\dfrac{dy}{dx} \\approx \\tan\\theta$",
        note: "$\\theta$ in $\\text{rad}$ ($180^\\circ/\\pi$ to convert to degrees)."
      }
    ]
  },
  {
    id: "tos-06",
    course: "theory",
    moduleNumber: "Module 06",
    title: "Beam Deflection: Double Integration Method Part 3",
    youtubeId: "CMzLeOVbUC4",
    description:
      "Continues the double-integration beam example for right-support slope, midspan deflection, zero-slope location, and peak deflection.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Condition for Maximum Deflection Location",
        equation: "$\\dfrac{dy}{dx} = 0 \\implies y = y_{\\max}$",
        note: "$y_{\\max}, y$ in $\\text{mm}$ or $\\text{m}$ at $x$ ($\\text{m}$ or $\\text{mm}$) where $\\dfrac{dy}{dx} = 0$ ($\\text{rad}$)."
      },
      {
        name: "Deflection & Slope via Double Integration",
        equation: "$E I y = \\iint M(x) \\, dx \\, dx + C_1 x + C_2, \\qquad E I y' = \\int M(x) \\, dx + C_1$",
        note: "$y$ in $\\text{mm}$, $y'$ in $\\text{rad}$, $M(x)$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$, $E I$ in $\\text{N}\\cdot\\text{mm}^2$."
      }
    ]
  },
  {
    id: "tos-07",
    course: "theory",
    moduleNumber: "Module 07",
    title: "Area Moment Method Example 1 Part 1",
    youtubeId: "PTb_5s7EZL4",
    description:
      "Uses area-moment on an overhanging beam: elastic curve sketch, moment diagrams by parts, parabolic curves, deviations, and support slopes.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Tangential Deviation (Second Area-Moment Theorem)",
        equation: "$t_{BA} = \\int_A^B \\dfrac{M \\bar{x}}{E I} \\, dx = -\\dfrac{\\sum (A_i \\bar{x}_i)}{E I}$",
        note: "$t_{BA}$ in $\\text{mm}$ or $\\text{m}$; $A_i$ moment area; $\\bar{x}_i$ to $B$ in $\\text{m}$ or $\\text{mm}$; $E$ in $\\text{MPa}$; $I$ in $\\text{mm}^4$."
      },
      {
        name: "First Area-Moment Theorem (Slope Change)",
        equation: "$\\theta_B = \\theta_A + \\int_A^B \\dfrac{M}{E I} \\, dx$",
        note: "$\\theta_A, \\theta_B$ in $\\text{rad}$; $M$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$; $E$ in $\\text{MPa}$; $I$ in $\\text{mm}^4$."
      }
    ]
  },
  {
    id: "tos-08",
    course: "theory",
    moduleNumber: "Module 08",
    title: "Area Moment Method Example 1 Part 2",
    youtubeId: "EIRgjxy2Ltk",
    description:
      "Computes deflections at target points via first and second area-moment theorems, tangential deviations, and elastic-curve proportions.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "First Area-Moment Theorem (Change in Slope)",
        equation: "$\\theta_{BA} = \\theta_B - \\theta_A = \\int_A^B \\dfrac{M}{E I} \\, dx = \\dfrac{\\text{Area}_{AB}}{E I}$",
        note: "$\\theta_{BA}$ in $\\text{rad}$; $M$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$; $E$ in $\\text{MPa}$ or $\\text{kPa}$; $I$ in $\\text{mm}^4$ or $\\text{m}^4$; $x$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Second Area-Moment Theorem (Tangential Deviation)",
        equation: "$t_{BA} = \\int_A^B \\dfrac{M \\bar{x}}{E I} \\, dx = \\dfrac{\\sum (A_i \\bar{x}_i)}{E I}$",
        note: "$t_{BA}$ in $\\text{mm}$ or $\\text{m}$; $A_i$ moment area; $\\bar{x}_i$ from $B$ in $\\text{m}$ or $\\text{mm}$; $E$ in $\\text{MPa}$; $I$ in $\\text{mm}^4$."
      }
    ]
  },
  {
    id: "tos-09",
    course: "theory",
    moduleNumber: "Module 09",
    title: "Area Moment Method Example 1 Part 3",
    youtubeId: "heYPGF4yiO0",
    description:
      "Continues overhanging-beam area-moment analysis to locate zero slope and determine maximum deflection magnitude and position.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Maximum Deflection Slope Condition",
        equation: "$\\theta_M = \\theta_A + \\dfrac{\\text{Area}_{AM}}{E I} = 0$",
        note: "$\\theta_M, \\theta_A$ in $\\text{rad}$; $\\text{Area}_{AM}$ in $\\text{kN}\\cdot\\text{m}^2$; $E$ in $\\text{MPa}$; $I$ in $\\text{mm}^4$."
      },
      {
        name: "Parabolic Spandrel Area and Centroid",
        equation: "$A_{\\text{spandrel}} = \\dfrac{b h}{n + 1}, \\qquad \\bar{x}_{\\text{base}} = \\dfrac{b}{n + 2}$",
        note: "Degree $n$ ($n = 2$ quadratic); consistent $b, h$ ($\\text{m}$ or $\\text{mm}$ and $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$)."
      }
    ]
  },
  {
    id: "tos-10",
    course: "theory",
    moduleNumber: "Module 10",
    title: "Area Moment Method Example 2 (Non-Prismatic Beam)",
    youtubeId: "RMslEJbQzmE",
    description:
      "Solves reactions, slope, and deflection for a stepped-$I$ non-prismatic beam using moment diagrams by parts and area-moment.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Non-Prismatic Tangential Deviation",
        equation: "$t_{BA} = \\sum \\left(\\dfrac{A_i \\bar{x}_i}{E I_i}\\right)$",
        note: "$t_{BA}$ in $\\text{mm}$ or $\\text{m}$; $A_i$ area; $\\bar{x}_i$ in $\\text{m}$ or $\\text{mm}$; $E$ in $\\text{MPa}$; $I_i$ in $\\text{mm}^4$."
      },
      {
        name: "Small-Angle Slope Relation",
        equation: "$\\theta_A \\approx \\dfrac{t_{BA}}{L_{AB}}$",
        note: "$\\theta_A$ in $\\text{rad}$; consistent $t_{BA}, L_{AB}$ ($\\text{m}$ or $\\text{mm}$)."
      }
    ]
  },
  {
    id: "tos-11",
    course: "theory",
    moduleNumber: "Module 11",
    title: "Area Moment Method Example 2 (Non-Prismatic Beam)",
    youtubeId: "6EeMtl1khIY",
    description:
      "Walks through non-prismatic beam deflection across varying-$EI$ segments using moment diagrams by parts and area-moment.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Moment Diagram by Parts (Concentrated & Uniform Load)",
        equation: "$M_{\\text{point}} = P x, \\qquad M_{\\text{UDL}} = \\dfrac{w x^2}{2}$",
        note: "$M$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$; $P$ in $\\text{kN}$ or $\\text{N}$; $w$ in $\\text{kN}/\\text{m}$; $x$ in $\\text{m}$ or $\\text{mm}$."
      },
      {
        name: "Deflection via Tangential Deviation & Geometry",
        equation: "$y_C = x_C \\theta_A - t_{CA}$",
        note: "$y_C, t_{CA}$ in $\\text{mm}$ or $\\text{m}$; $x_C$ in $\\text{m}$ or $\\text{mm}$; $\\theta_A$ in $\\text{rad}$."
      }
    ]
  },
  {
    id: "tos-12",
    course: "theory",
    moduleNumber: "Module 12",
    title: "Conjugate Beam Method Example 1",
    youtubeId: "6Y3Mnp74Nzk",
    description:
      "Finds slopes and deflections under point and uniform loads by taking shear and moment on an $M/EI$-loaded conjugate beam.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Conjugate Beam Slope Theorem",
        equation: "$\\theta_{\\text{real}} = V_{\\text{conjugate}}$",
        note: "Real slope $\\theta_{\\text{real}}$ ($\\text{rad}$) equals conjugate shear $V_{\\text{conjugate}}$ under $\\dfrac{M}{E I}$."
      },
      {
        name: "Conjugate Beam Deflection Theorem",
        equation: "$\\Delta_{\\text{real}} = M_{\\text{conjugate}}$",
        note: "Real deflection $\\Delta_{\\text{real}}$ ($\\text{mm}$ or $\\text{m}$) equals conjugate moment $M_{\\text{conjugate}}$ under $\\dfrac{M}{E I}$."
      }
    ]
  },
  {
    id: "tos-13",
    course: "theory",
    moduleNumber: "Module 13",
    title: "Conjugate Beam Method Example 3 — Non-Prismatic Beam",
    youtubeId: "rw0v9JVNnYQ",
    description:
      "Applies conjugate beam to a non-prismatic beam to solve reactions, midspan slope, and midspan deflection.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Curvature Load Intensity on Conjugate Beam",
        equation: "$w_{\\text{conj}}(x) = \\dfrac{M(x)}{E I(x)}$",
        note: "$w_{\\text{conj}}$ in $\\text{kN}/(\\text{m}\\cdot\\text{kN}\\cdot\\text{m}^2)$ or $\\text{rad}/\\text{m}$; $M(x)$ in $\\text{kN}\\cdot\\text{m}$; $E I(x)$ in $\\text{kN}\\cdot\\text{m}^2$ or $\\text{N}\\cdot\\text{mm}^2$."
      },
      {
        name: "Conjugate Beam Equilibrium (Slope & Deflection)",
        equation: "$\\theta = V_{\\text{conj}}, \\qquad y = M_{\\text{conj}}$",
        note: "$\\theta$ in $\\text{rad}$ and $y$ in $\\text{mm}$ or $\\text{m}$ from internal conjugate shear and moment."
      }
    ]
  },
  {
    id: "tos-14",
    course: "theory",
    moduleNumber: "Module 14",
    title: "Virtual Work Method Example 3 (Non-Prismatic Beams)",
    youtubeId: "94VtkEfw0as",
    description:
      "Uses unit-load virtual work to find deflection on a non-prismatic beam by segmenting stiffness/load zones and integrating $M m / (EI)$.",
    credits: "Video credit: ReIgnite Review Center via YouTube.",
    formulas: [
      {
        name: "Virtual Work Deflection Integral (Flexure)",
        equation: "$1 \\cdot \\Delta = \\sum \\int_0^L \\dfrac{M(x) \\, m(x)}{E I(x)} \\, dx$",
        note: "$\\Delta$ in $\\text{mm}$ or $\\text{m}$; $M(x)$ in $\\text{kN}\\cdot\\text{m}$ or $\\text{N}\\cdot\\text{mm}$; virtual $m(x)$; $E$ in $\\text{MPa}$; $I(x)$ in $\\text{mm}^4$ or $\\text{m}^4$."
      }
    ]
  }
];
