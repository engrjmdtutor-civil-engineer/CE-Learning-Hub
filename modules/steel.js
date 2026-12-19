MODULE_GROUPS.steel = [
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
      "Analyzes and designs steel tension members for gross-section yielding and net-section rupture, covering LRFD resistance factors, gross/effective net areas, and shear lag factor U per NSCP/AISC.",
    formulas: [
      {
        name: "Gross Section Yielding Strength (LRFD)",
        equation: "$\\phi_t P_n = \\phi_t F_y A_g$",
        note: "$\\phi_t P_n$ in $\\text{N}$ or $\\text{kN}$ ($1\\text{ kN} = 1{,}000\\text{ N}$); $F_y$ in $\\text{MPa}$; $A_g$ in $\\text{mm}^2$; $\\phi_t = 0.90$ per NSCP/AISC."
      },
      {
        name: "Net Section Rupture Strength (LRFD)",
        equation: "$\\phi_t P_n = \\phi_t F_u A_e$",
        note: "$\\phi_t P_n$ in $\\text{N}$ or $\\text{kN}$; $F_u$ in $\\text{MPa}$; $A_e$ = effective net area in $\\text{mm}^2$; $\\phi_t = 0.75$ per NSCP/AISC."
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
      "Evaluates critical net area along staggered bolt paths using the $s^2/4g$ pitch-gage adjustment, comparing failure lines to check tensile rupture per NSCP/AISC.",
    formulas: [
      {
        name: "Net Width — Staggered Fasteners",
        equation: "$w_n = w_g - \\sum d + \\sum \\dfrac{s^2}{4g}$",
        note: "$w_n, w_g$ = net and gross widths in $\\text{mm}$; $d$ = hole diameter in $\\text{mm}$; $s$ = longitudinal pitch in $\\text{mm}$; $g$ = transverse gage in $\\text{mm}$."
      },
      {
        name: "Critical Net Area",
        equation: "$A_n = w_n \\cdot t$",
        note: "$A_n$ in $\\text{mm}^2$; $w_n$ in $\\text{mm}$; $t$ = plate thickness in $\\text{mm}$ (evaluate all plausible paths and take the minimum $A_n$)."
      },
      {
        name: "Pitch-Gage Adjustment Term",
        equation: "$\\Delta = \\dfrac{s^2}{4g}$",
        note: "Added per diagonal segment in a staggered path; $s, g$ in $\\text{mm}$."
      },
      {
        name: "Nominal Tensile Rupture Strength",
        equation: "$P_n = F_u A_e$",
        note: "$P_n$ in $\\text{N}$; $F_u$ = minimum tensile strength in $\\text{MPa}$; $A_e = U A_n$ in $\\text{mm}^2$ ($U$ = shear lag factor per NSCP/AISC)."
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
      "Examines block shear tear-out along combined tension and shear planes in bolted connections, computing gross/net areas and AISC/NSCP block shear strength.",
    formulas: [
      {
        name: "Block Shear Nominal Strength (AISC/NSCP)",
        equation: "$R_n = 0.6F_u A_{nv} + U_{bs} F_u A_{nt} \\leq 0.6F_y A_{gv} + U_{bs} F_u A_{nt}$",
        note: "$R_n$ in $\\text{N}$; $F_u, F_y$ in $\\text{MPa}$; $A_{nv}, A_{gv}$ = net and gross shear areas in $\\text{mm}^2$; $A_{nt}$ = net tension area in $\\text{mm}^2$; $U_{bs} = 1.0$ (uniform stress) or $0.5$ (non-uniform)."
      },
      {
        name: "Design Block Shear Strength (LRFD)",
        equation: "$\\phi R_n = 0.75 \\, R_n$",
        note: "$\\phi = 0.75$ for block shear rupture; check $\\phi R_n \\geq R_u$ (in $\\text{N}$)."
      },
      {
        name: "Gross Shear Area",
        equation: "$A_{gv} = L_v \\, t$",
        note: "$L_v$ = shear-plane length parallel to load in $\\text{mm}$; $t$ = plate thickness in $\\text{mm}$."
      },
      {
        name: "Net Shear Area",
        equation: "$A_{nv} = A_{gv} - n \\, d_h \\, t$",
        note: "$n$ = number of shear planes with holes; $d_h$ = hole diameter in $\\text{mm}$ (use minimum net section if staggered)."
      },
      {
        name: "Net Tension Area",
        equation: "$A_{nt} = A_{gt} - n \\, d_h \\, t$",
        note: "$A_{gt} = L_t \\, t$ = gross tension area in $\\text{mm}^2$; $L_t$ = tension-plane length perpendicular to load in $\\text{mm}$."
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
      "Covers flexural buckling and yielding of steel columns: effective length factor K, slenderness ratio KL/r, inelastic/elastic critical stress Fcr, and LRFD capacity per NSCP/AISC.",
    formulas: [
      {
        name: "Euler Critical Buckling Load",
        equation: "$P_{cr} = \\dfrac{\\pi^2 E I}{(K L)^2}$",
        note: "$P_{cr}$ in $\\text{N}$; $E = 200{,}000\\text{ MPa}$; $I$ in $\\text{mm}^4$; $K$ = effective length factor; $L$ = unbraced length in $\\text{mm}$."
      },
      {
        name: "Slenderness Ratio",
        equation: "$\\lambda = \\dfrac{K L}{r}$",
        note: "Dimensionless; $K L$ in $\\text{mm}$; $r$ = radius of gyration in $\\text{mm}$ (governed by the larger of $KL_x/r_x$ and $KL_y/r_y$)."
      },
      {
        name: "Radius of Gyration",
        equation: "$r = \\sqrt{\\dfrac{I}{A_g}}$",
        note: "$r$ in $\\text{mm}$; $I$ in $\\text{mm}^4$; $A_g$ = gross area in $\\text{mm}^2$."
      },
      {
        name: "Elastic Buckling Stress",
        equation: "$F_e = \\dfrac{\\pi^2 E}{(K L / r)^2}$",
        note: "$F_e$ in $\\text{MPa}$; $E = 200{,}000\\text{ MPa}$; $K L / r$ = slenderness ratio."
      },
      {
        name: "Critical Flexural Buckling Stress — Inelastic Range",
        equation: "$F_{cr} = \\left(0.658^{F_y / F_e}\\right) F_y \\quad \\text{for} \\quad \\dfrac{F_y}{F_e} \\leq 2.25$",
        note: "$F_{cr}, F_y, F_e$ in $\\text{MPa}$."
      },
      {
        name: "Critical Flexural Buckling Stress — Elastic Range",
        equation: "$F_{cr} = 0.877 F_e \\quad \\text{for} \\quad \\dfrac{F_y}{F_e} > 2.25$",
        note: "Applies to slender columns in elastic buckling; $F_{cr}, F_e$ in $\\text{MPa}$."
      },
      {
        name: "Design Compressive Strength (LRFD)",
        equation: "$\\phi_c P_n = \\phi_c F_{cr} A_g$",
        note: "$\\phi_c P_n$ in $\\text{N}$ or $\\text{kN}$ ($1\\text{ kN} = 1{,}000\\text{ N}$); $\\phi_c = 0.90$ per NSCP/AISC; $F_{cr}$ in $\\text{MPa}$; $A_g$ in $\\text{mm}^2$."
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
      "Solves NSCP/AISC column problems for effective length, slenderness ratio, buckling stresses, slender-element effective width, and LRFD design compressive strength.",
    formulas: [
      {
        name: "Effective Width of Slender Compression Elements",
        equation: "$b_e = 1.92\\,t\\sqrt{\\dfrac{E}{f}}\\left[1 - \\dfrac{0.38}{b/t}\\sqrt{\\dfrac{E}{f}}\\right] \\leq b$",
        note: "$b_e, b$ = effective and flat widths in $\\text{mm}$; $t$ = thickness in $\\text{mm}$; $f$ = elastic compressive stress in $\\text{MPa}$; $E = 200{,}000\\text{ MPa}$."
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
      "Continues NSCP/AISC column problems, checking local buckling of slender elements via effective area Ae and computing governing LRFD compressive strength.",
    formulas: [
      {
        name: "Effective Net Area for Slender Compression Elements",
        equation: "$A_e = A_g - \\sum (b - b_e)\\,t$",
        note: "$A_e, A_g$ in $\\text{mm}^2$; $b, b_e, t$ in $\\text{mm}$ (substitute $A_e$ for $A_g$ in $\\phi_c P_n$ when local buckling governs)."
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
      "Designs steel columns using AISC load tables and trial-and-error LRFD selection: estimating required gross area, checking slenderness/local stability, and verifying capacity.",
    formulas: [
      {
        name: "Initial Required Gross Area (Trial Design)",
        equation: "$A_{g,\\text{req}} = \\dfrac{P_u}{\\phi_c F_{cr,\\text{assumed}}}$",
        note: "$A_{g,\\text{req}}$ in $\\text{mm}^2$; $P_u$ in $\\text{N}$ or $\\text{kN}$ ($1\\text{ kN} = 1{,}000\\text{ N}$); $F_{cr,\\text{assumed}}$ in $\\text{MPa}$ (typically $50\\%\\text{--}70\\%$ of $F_y$); $\\phi_c = 0.90$."
      },
      {
        name: "Slenderness Ratio Limit",
        equation: "$\\dfrac{K L}{r} \\leq 200$",
        note: "$K$ = effective length factor; $L$ = unbraced length in $\\text{mm}$; $r$ = governing radius of gyration in $\\text{mm}$."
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
      "Covers steel beam flexural behavior per NSCP 2015: compact/noncompact/slender classification, yielding and lateral-torsional buckling limit states, and LRFD flexural strength.",
    formulas: [
      {
        name: "Elastic Flexural Stress",
        equation: "$f_b = \\dfrac{M c}{I_x}$",
        note: "$f_b$ in $\\text{MPa}$; $M$ in $\\text{N}\\cdot\\text{mm}$; $c$ = distance to extreme fiber in $\\text{mm}$; $I_x$ in $\\text{mm}^4$."
      },
      {
        name: "Plastic Moment",
        equation: "$M_p = F_y Z_x$",
        note: "$M_p$ in $\\text{N}\\cdot\\text{mm}$; $F_y$ in $\\text{MPa}$; $Z_x$ = plastic section modulus in $\\text{mm}^3$."
      },
      {
        name: "Nominal Flexural Strength — Compact Section, Full Bracing",
        equation: "$M_n = M_p = F_y Z_x \\quad \\text{for} \\quad L_b \\leq L_p$",
        note: "$M_n$ in $\\text{N}\\cdot\\text{mm}$; $L_b$ = unbraced length in $\\text{mm}$; $L_p$ = plastic limiting unbraced length in $\\text{mm}$."
      },
      {
        name: "Nominal Flexural Strength — Inelastic Lateral-Torsional Buckling",
        equation: "$M_n = C_b \\left[ M_p - (M_p - 0.7F_y S_x)\\left(\\dfrac{L_b - L_p}{L_r - L_p}\\right) \\right] \\leq M_p \\quad \\text{for} \\quad L_p < L_b \\leq L_r$",
        note: "$C_b$ = moment gradient factor; $S_x$ = elastic section modulus in $\\text{mm}^3$; $L_r$ = elastic buckling limiting length in $\\text{mm}$."
      },
      {
        name: "Nominal Flexural Strength — Elastic Lateral-Torsional Buckling",
        equation: "$M_n = F_{cr} S_x \\leq M_p \\quad \\text{for} \\quad L_b > L_r$",
        note: "$F_{cr} = \\dfrac{C_b \\pi^2 E}{(L_b/r_{ts})^2} \\sqrt{1 + 0.078 \\dfrac{J c}{S_x h_o}\\left(\\dfrac{L_b}{r_{ts}}\\right)^2}$ in $\\text{MPa}$; $r_{ts}, h_o$ in $\\text{mm}$; $J$ in $\\text{mm}^4$."
      },
      {
        name: "Design Flexural Strength (LRFD)",
        equation: "$\\phi_b M_n = 0.90 M_n$",
        note: "$\\phi_b M_n$ in $\\text{N}\\cdot\\text{mm}$; $\\phi_b = 0.90$ per NSCP 2015 / AISC 360."
      },
      {
        name: "Limiting Unbraced Lengths",
        equation: "$L_p = 1.76 r_y \\sqrt{\\dfrac{E}{F_y}}, \\qquad L_r = 1.95 r_{ts} \\dfrac{E}{0.7F_y}\\sqrt{\\dfrac{Jc}{S_x h_o} + \\sqrt{\\left(\\dfrac{Jc}{S_x h_o}\\right)^2 + 6.76\\left(\\dfrac{0.7F_y}{E}\\right)^2}}$",
        note: "$L_p, L_r, r_y$ in $\\text{mm}$; $E = 200{,}000\\text{ MPa}$."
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
      "Solves a NSCP 2015 steel beam problem covering section compactness classification, nominal flexural strength calculation, and LRFD design capacity verification.",
    formulas: [
      {
        name: "Required Flexural Strength",
        equation: "$M_u \\leq \\phi_b M_n$",
        note: "$M_u, \\phi_b M_n$ in $\\text{N}\\cdot\\text{mm}$; $\\phi_b = 0.90$."
      },
      {
        name: "Elastic Section Modulus",
        equation: "$S_x = \\dfrac{I_x}{c}$",
        note: "$S_x$ in $\\text{mm}^3$; $I_x$ in $\\text{mm}^4$; $c$ = distance to extreme fiber in $\\text{mm}$."
      },
      {
        name: "Flexural Stress Check",
        equation: "$f_b = \\dfrac{M}{S_x} \\leq F_b$",
        note: "$f_b, F_b$ in $\\text{MPa}$; $M$ in $\\text{N}\\cdot\\text{mm}$; $S_x$ in $\\text{mm}^3$ (for allowable-stress checks)."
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
      "Solves a NSCP 2015 beam problem involving lateral-torsional buckling, limiting unbraced lengths Lp and Lr, moment gradient factor Cb, and governing flexural capacity.",
    formulas: [
      {
        name: "Moment Gradient Factor",
        equation: "$C_b = \\dfrac{12.5 M_{max}}{2.5M_{max} + 3M_A + 4M_B + 3M_C} \\leq 3.0$",
        note: "$M_{max}$ = peak moment and $M_A, M_B, M_C$ = quarter-, mid-, and three-quarter-point moments in $\\text{N}\\cdot\\text{mm}$."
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
      "Designs steel beams per NSCP 2015: sizing section modulus for flexure, verifying web shear strength, and checking service-load deflections against allowable limits.",
    formulas: [
      {
        name: "Required Section Modulus",
        equation: "$S_{req} = \\dfrac{M_u}{\\phi_b F_y}$",
        note: "$S_{req}$ in $\\text{mm}^3$; $M_u$ in $\\text{N}\\cdot\\text{mm}$; $\\phi_b = 0.90$; $F_y$ in $\\text{MPa}$ (for laterally braced compact sections)."
      },
      {
        name: "Beam Shear Stress",
        equation: "$f_v = \\dfrac{V}{A_w}$",
        note: "$f_v$ in $\\text{MPa}$; $V$ in $\\text{N}$; $A_w = d t_w$ = web area in $\\text{mm}^2$ ($d, t_w$ in $\\text{mm}$)."
      },
      {
        name: "Nominal Shear Strength",
        equation: "$V_n = 0.6 F_y A_w C_v$",
        note: "$V_n$ in $\\text{N}$; $F_y$ in $\\text{MPa}$; $A_w$ in $\\text{mm}^2$; $C_v = 1.0$ for compact webs."
      },
      {
        name: "Design Shear Strength (LRFD)",
        equation: "$\\phi_v V_n = 1.0 V_n$",
        note: "$\\phi_v V_n$ in $\\text{N}$; $\\phi_v = 1.0$ for shear yielding per NSCP 2015 / AISC 360."
      },
      {
        name: "Beam Deflection — Uniformly Distributed Load",
        equation: "$\\delta_{max} = \\dfrac{5 w L^4}{384 E I}$",
        note: "$\\delta_{max}, L$ in $\\text{mm}$; $w$ = service uniform load in $\\text{N}/\\text{mm}$; $E = 200{,}000\\text{ MPa}$; $I$ in $\\text{mm}^4$."
      },
      {
        name: "Beam Deflection — Concentrated Load at Midspan",
        equation: "$\\delta_{max} = \\dfrac{P L^3}{48 E I}$",
        note: "$\\delta_{max}, L$ in $\\text{mm}$; $P$ = service point load in $\\text{N}$; $E$ in $\\text{MPa}$; $I$ in $\\text{mm}^4$."
      },
      {
        name: "Serviceability Deflection Limit",
        equation: "$\\delta_{allow} = \\dfrac{L}{360} \\quad \\text{or} \\quad \\dfrac{L}{240}$",
        note: "$\\delta_{allow}, L$ in $\\text{mm}$ ($L/360$ when supporting brittle finishes; $L/240$ for typical floor/roof beams per NSCP 2015)."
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
      "Covers NSCP 2015 steel column base plate design: concrete foundation bearing strength, required plate dimensions, cantilever bending thickness, and moment/anchor-rod transfer.",
    formulas: [
      {
        name: "Design Bearing Strength of Concrete Foundation",
        equation: "$\\phi_c P_p = \\phi_c 0.85 f'_c A_1 \\sqrt{\\dfrac{A_2}{A_1}} \\leq \\phi_c 0.85 f'_c A_1 (2)$",
        note: "$\\phi_c P_p$ in $\\text{N}$; $\\phi_c = 0.65$; $f'_c$ in $\\text{MPa}$; $A_1, A_2$ = plate and supporting areas in $\\text{mm}^2$ ($\\sqrt{A_2/A_1} \\leq 2$)."
      },
      {
        name: "Required Base Plate Area",
        equation: "$A_{1,req} = \\dfrac{P_u}{q_{max}}$",
        note: "$A_{1,req}$ in $\\text{mm}^2$; $P_u$ in $\\text{N}$; $q_{max}$ = design bearing pressure in $\\text{MPa}$."
      },
      {
        name: "Bearing Pressure under Axial Load and Moment",
        equation: "$q_{max,min} = \\dfrac{P}{A} \\pm \\dfrac{M}{S}$",
        note: "$q_{max,min}$ in $\\text{MPa}$; $P$ in $\\text{N}$; $A$ in $\\text{mm}^2$; $M$ in $\\text{N}\\cdot\\text{mm}$; $S$ = plate section modulus in $\\text{mm}^3$."
      },
      {
        name: "Plate Thickness for Cantilever Bending",
        equation: "$t_p = \\sqrt{\\dfrac{4 M_{pl}}{\\phi_b F_y}}$",
        note: "$t_p$ in $\\text{mm}$; $M_{pl} = \\dfrac{q l^2}{2}$ in $(\\text{N}\\cdot\\text{mm})/\\text{mm}$; $q$ in $\\text{MPa}$; $l$ = projection in $\\text{mm}$; $\\phi_b = 0.90$; $F_y$ in $\\text{MPa}$."
      },
      {
        name: "Anchor Rod Tension from Moment",
        equation: "$T_u = \\dfrac{M_u}{d} - \\dfrac{P_u}{2}$",
        note: "$T_u, P_u$ in $\\text{N}$; $M_u$ in $\\text{N}\\cdot\\text{mm}$; $d$ = anchor-rod spacing in $\\text{mm}$."
      }
    ]
  }
];
