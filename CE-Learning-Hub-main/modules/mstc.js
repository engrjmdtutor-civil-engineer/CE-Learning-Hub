MODULE_GROUPS.mstc = [
  //==========================================
  // COURSE 6: REINFORCED CONCRETE DESIGN
  // ==========================================
  {
    id: "mstc-01",
    course: "mstc",
    moduleNumber: "Part 1",
    title: "CE Past Board Exams (MSTC) | Looks Familiar Problems (Part 1)",
    youtubeId: "2EUtTR5qo6E",
    description: "Reviews 15 civil engineering licensure board exam refresher problems across applied mathematics, surveying, transportation and highway engineering, and construction management, covering geometry and trigonometry, probability, circular curves, benefit-cost ratio, equipment production, total resistance, tape corrections, horizontal distance from zenith angles, and queueing delays. Credits to Engr. JM for this video.",
    formulas: [
      {
        name: "Horizontal Distance from Slope & Zenith Angle",
        equation: "$D_H = S \\sin z$",
        note: "Horizontal distance $D_H$ and slope distance $S$ in $\\text{m}$, with zenith angle $z$ in degrees ($^\\circ$)."
      },
      {
        name: "Tape Correction for Actual Length",
        equation: "$L_{\\text{actual}} = L_{\\text{measured}} \\left(\\dfrac{L'}{L}\\right)$",
        note: "Actual and measured lengths $L_{\\text{actual}}, L_{\\text{measured}}$ in $\\text{m}$, actual tape length $L'$ in $\\text{m}$, and nominal tape length $L$ in $\\text{m}$."
      },
      {
        name: "Total Resistance (Grade & Rolling)",
        equation: "$R_T = R_r + R_g = (r_r \\pm 10 G) W$",
        note: "Total resistance $R_T$ and weight $W$ in $\\text{kg}$ or $\\text{kN}$, rolling resistance factor $r_r$ in $\\text{kg}/\\text{t}$ (or $\\text{kN}/\\text{kN}$), and grade $G$ in percent ($\\text{\\%}$)."
      },
      {
        name: "Equipment Production Rate",
        equation: "$Q = V_c \\cdot N_c \\cdot E$",
        note: "Production $Q$ in $\\text{m}^3/\\text{h}$ (LCM/h), volume per cycle $V_c$ in $\\text{m}^3$, cycles per hour $N_c$ in $\\text{cycles}/\\text{h}$, and job efficiency factor $E$ (dimensionless)."
      },
      {
        name: "Benefit-Cost Ratio",
        equation: "$B/C = \\dfrac{PW_{\\text{benefits}}}{PW_{\\text{costs}}} = \\dfrac{EUAB}{EUAC}$",
        note: "Present worth $PW$ and equivalent uniform annual values $EUAB, EUAC$ in monetary units at discount rate $i$ over project life $n$."
      }
    ]
  }
];
