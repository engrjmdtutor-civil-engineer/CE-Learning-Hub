MODULE_GROUPS.concrete = [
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
    youtubeId: "BsexgjTpW3E",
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
