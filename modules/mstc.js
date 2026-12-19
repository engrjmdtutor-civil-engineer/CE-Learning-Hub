MODULE_GROUPS.mstc = [
  //==========================================
  // COURSE 6: REINFORCED CONCRETE DESIGN
  // ==========================================
  {
    id: "mstc-01",
    course: "concrete",
    moduleNumber: "Module 01",
    title: "Design of Singlys Reinforced Beam",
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
  }
];
