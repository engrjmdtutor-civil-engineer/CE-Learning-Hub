const COURSES = {
  strength: "Strength of Materials",
  steel: "Steel Design"
};

const MODULES_DATA = [
  // ==========================================
  // COURSE 1: STRENGTH OF MATERIALS
  // ==========================================
  {
    id: "som-01",
    course: "strength",
    moduleNumber: "Chapter 1",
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
  }    ,{
    id: "stl-04",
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
  }  ,{
    id: "stl-05",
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
    id: "stl-06",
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
  }
];
