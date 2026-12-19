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
  }
];
