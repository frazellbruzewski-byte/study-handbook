/* ============================================================
   data/ch9.js — 第九章 方差分析（9.1~9.2）
   零基础精简框架版：无本校课件且历年未见真题，按教材目录补全
   每节：intuition / triggers / definition / formulas / mnemonics /
         sop / examples / pitfalls / quiz / examIds
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};
window.PROB_DATA.sections = window.PROB_DATA.sections || {};
(function () {
  var S = window.PROB_DATA.sections;

  S["9.1"] = {
    id: "9.1",
    title: "单因素试验的方差分析",
    heat: "🧭",
    tier: "none",
    badgeLabel: "未见真题",
    freq: 0,
    chapter: "ch9",
    hasCourseware: false,
    lowFreqNote: true,
    filled: true,
    intuition: [
      "**明明是要比较 3 个以上总体的「均值」有没有差异，为什么叫「方差分析（ANOVA）」？** 想一下农学试验：拿 4 种肥料种小麦，产量高低参差不齐——这些波动来自两部分：**「不同肥料带来的组间波动 $S_A$」** 和 **「同一肥料下纯属随机的组内误差波动 $S_E$」**。把总波动拆开比一比：如果组间平均波动 $MS_A$ 远远大于组内误差平均波动 $MS_E$（即 $F=MS_A/MS_E$ 很大），就说明不同肥料的均值真的有显著差别！",
      "**两个黄金分解式撑起整节：** 平方和分解 **$S_T=S_A+S_E$**，自由度分解 **$n-1=(r-1)+(n-r)$**（$r$ 是水平数，$n$ 是总试验次数）。",
      "**为什么不能两两做一堆 $t$ 检验？** 组数一多，两两做 $t$ 检验会让整体犯第 I 类错误的概率急剧膨胀，所以一次用单右侧 $F$ 检验全盘搞定！",
      "**复习定位：** 本节无本校课件，历年期末卷与综合练习题均**未见真题**；记住平方和/自由度分解、ANOVA 表和单右侧 $F$ 检验公式即可速通。"
    ],
    triggers: [
      {
        kw: "比较一个因素 $A$ 的 $r$ 个水平（$r\\ge 3$）对指标均值有无显著影响",
        action: "建单因素方差分析表：算 $S_T=S_A+S_E$，用单右侧 $F=MS_A/MS_E\\ge F_\\alpha(r-1,n-r)$ 检验",
        formula: "$F=\\dfrac{MS_A}{MS_E}=\\dfrac{S_A/(r-1)}{S_E/(n-r)}\\sim F(r-1,n-r)$"
      },
      {
        kw: "已知部分 ANOVA 表数据（如 $S_T,S_A,n,r$），补全表格并做 $F$ 检验",
        action: "用 $S_E=S_T-S_A$、$df_A=r-1$、$df_E=n-r$、$MS=SS/df$ 逐格补全，最后算 $F=MS_A/MS_E$",
        formula: "$S_T=S_A+S_E,\\qquad n-1=(r-1)+(n-r)$"
      },
      {
        kw: "单因素方差分析中求未知参数 $\\mu,\\mu_i,\\alpha_i,\\sigma^2$ 的无偏点估计",
        action: "直接用总均值、组内均值及误差均方 $MS_E$",
        formula: "$\\hat{\\mu}=\\bar{X},\\;\\hat{\\mu}_i=\\bar{X}_{i\\cdot},\\;\\hat{\\alpha}_i=\\bar{X}_{i\\cdot}-\\bar{X},\\;\\hat{\\sigma}^2=MS_E=\\dfrac{S_E}{n-r}$"
      }
    ],
    definition: "<b>说明：</b>无本校课件，按教材目录精简补全（未见真题）。<br>考察单因素 $A$ 的 $r$ 个水平 $A_1,\\dots,A_r$，在水平 $A_i$ 下独立试验 $n_i$ 次（总次数 $n=\\sum_{i=1}^{r}n_i$）。<br><b>数学模型</b>：$X_{ij}=\\mu+\\alpha_i+\\varepsilon_{ij}\\;(i=1,\\dots,r,\\;j=1,\\dots,n_i)$，其中 $\\mu$ 为总平均，$\\alpha_i=\\mu_i-\\mu$ 为水平效应（满足 $\\sum_{i=1}^{r}n_i\\alpha_i=0$），随机误差 $\\varepsilon_{ij}\\stackrel{\\text{i.i.d.}}{\\sim}N(0,\\sigma^2)$（要求<b>正态性、独立性、方差齐性</b>）。<br><b>检验假设</b>：$H_0:\\alpha_1=\\cdots=\\alpha_r=0$（等价于 $\\mu_1=\\cdots=\\mu_r$），$H_1:\\alpha_1,\\dots,\\alpha_r$ 不全为零。<br><b>统计特征</b>：恒有 $S_E/\\sigma^2\\sim\\chi^2(n-r)$；$H_0$ 成立时 $S_A/\\sigma^2\\sim\\chi^2(r-1)$ 且与 $S_E$ 独立，故 $F=\\dfrac{S_A/(r-1)}{S_E/(n-r)}\\sim F(r-1,n-r)$，拒绝域为单右侧 $F\\ge F_\\alpha(r-1,n-r)$。",
    formulas: [
      {
        tex: "$S_T=S_A+S_E,\\qquad n-1=(r-1)+(n-r)$",
        pre: "单因素平方和分解与自由度分解",
        note: "$S_T=\\sum\\sum(X_{ij}-\\bar{X})^2$，$S_A=\\sum_{i=1}^{r}n_i(\\bar{X}_{i\\cdot}-\\bar{X})^2$（组间），$S_E=\\sum\\sum(X_{ij}-\\bar{X}_{i\\cdot})^2$（组内误差）。"
      },
      {
        tex: "$MS_A=\\dfrac{S_A}{r-1},\\quad MS_E=\\dfrac{S_E}{n-r},\\quad F=\\dfrac{MS_A}{MS_E}\\sim F(r-1,n-r),\\quad W=\\{F\\ge F_\\alpha(r-1,n-r)\\}$",
        pre: "单因素方差分析 $F$ 统计量与单右侧拒绝域",
        note: "当 $H_0$ 不成立时 $E(MS_A)=\\sigma^2+\\frac{1}{r-1}\\sum n_i\\alpha_i^2>\\sigma^2=E(MS_E)$，所以只看右尾！"
      },
      {
        tex: "$\\hat{\\mu}=\\bar{X},\\quad \\hat{\\mu}_i=\\bar{X}_{i\\cdot},\\quad \\hat{\\alpha}_i=\\bar{X}_{i\\cdot}-\\bar{X},\\quad \\hat{\\sigma}^2=MS_E=\\dfrac{S_E}{n-r}$",
        pre: "未知参数的无偏点估计",
        note: "无论 $H_0$ 是否成立，$MS_E$ 始终是随机误差方差 $\\sigma^2$ 的无偏估计。"
      }
    ],
    mnemonics: [
      "**「总 = 组间 + 误差（$S_T=S_A+S_E$），自由度也同步拆（$n-1=(r-1)+(n-r)$）」**。",
      "**「均方 = 平方和除以自由度，组间除误差得 $F$，永远只看右尾」**。"
    ],
    sop: [
      "**① 明确 $r$ 与 $n$**：数清因素水平个数 $r$ 和总观测数 $n$，写出自由度 $df_A=r-1$、$df_E=n-r$。",
      "**② 算平方和与均方**：计算 $S_A,S_E$（或利用 $S_E=S_T-S_A$），分别除以自由度得 $MS_A,MS_E$。",
      "**③ 算 $F$ 判右尾**：算出 $F=MS_A/MS_E$，与 $F_\\alpha(r-1,n-r)$ 比较并给出因素是否显著的结论。"
    ],
    examples: [
      {
        stem: "对 3 种饲料（$r=3$）的增重效果进行单因素方差分析，共测 $n=15$ 头猪，算得总平方和 $S_T=120$，组间平方和 $S_A=72$。在 $\\alpha=0.05$ 下检验不同饲料对增重均值有无显著影响？（已知 $F_{0.05}(2,12)=3.89$）",
        hint: "先用 $S_E=S_T-S_A$ 算出误差平方和，再按自由度 $r-1=2,\\;n-r=12$ 算均方与 $F$ 值。",
        steps: [
          "**第 1 步：补全平方和与自由度。** $S_E=S_T-S_A=120-72=48$；自由度 $df_A=3-1=2$，$df_E=15-3=12$。",
          "**第 2 步：算均方与 $F$ 统计量。** $MS_A=\\dfrac{72}{2}=36$，$MS_E=\\dfrac{48}{12}=4$，故 $F=\\dfrac{36}{4}=9.0$。",
          "**第 3 步：对比右尾拒绝域下结论。** 拒绝域为 $F\\ge F_{0.05}(2,12)=3.89$。因 $9.0\\ge 3.89$，落入拒绝域，拒绝 $H_0$，认为不同饲料对增重均值有显著影响。"
        ],
        solution: "$MS_A=36,\\;MS_E=4,\\;F=9.0\\ge 3.89$，拒绝 $H_0$，不同饲料增重有显著差异。",
        answer: "$F=9.0$；拒绝 $H_0$，不同饲料对增重有显著影响"
      }
    ],
    pitfalls: [
      "**误把单因素 ANOVA 做成双侧检验**：即使 $H_1$ 是均值不全相等，因为 $E(MS_A)\\ge E(MS_E)$，拒绝域恒为单右侧 $F\\ge F_\\alpha(r-1,n-r)$。",
      "**自由度 $r-1$ 与 $n-r$ 顺序放反**：分子是组间（$r-1$），分母是组内误差（$n-r$），查表时顺序绝不能颠倒。"
    ],
    quiz: [
      {
        q: "在单因素方差分析中，因素 $A$ 有 $r=4$ 个水平，总试验次数为 $n=24$，则检验统计量 $F=MS_A/MS_E$ 在 $H_0$ 下服从（　）。",
        type: "single",
        options: [
          "$F(4,24)$",
          "$F(3,20)$",
          "$F(20,3)$",
          "$F(3,23)$"
        ],
        answer: "B",
        explain: "组间自由度 $r-1=3$，组内误差自由度 $n-r=24-4=20$，故服从 $F(3,20)$。",
        kind: "单因素 ANOVA 自由度"
      },
      {
        q: "单因素方差分析中，若总离差平方和 $S_T=90$，误差平方和 $S_E=54$，则因素 $A$ 的组间平方和 $S_A$ 等于 ______。",
        type: "fill",
        answer: "36",
        explain: "由平方和分解式 $S_T=S_A+S_E$ 得 $S_A=90-54=36$。",
        kind: "平方和分解"
      },
      {
        q: "单因素方差分析的前提假定包括各水平下的随机误差独立、正态且方差齐性（方差相等）。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "误差项 $\\varepsilon_{ij}\\stackrel{\\text{i.i.d.}}{\\sim}N(0,\\sigma^2)$ 正是正态性、独立性与方差齐性三大前提。",
        kind: "方差分析假定"
      }
    ],
    examIds: []
  };

  S["9.2"] = {
    id: "9.2",
    title: "双因素试验的方差分析",
    heat: "🧭",
    tier: "none",
    badgeLabel: "未见真题",
    freq: 0,
    chapter: "ch9",
    hasCourseware: false,
    lowFreqNote: true,
    filled: true,
    intuition: [
      "**同时考察两个因素（比如「肥料品种 $A$」和「灌溉方式 $B$」）时，就升级成双因素方差分析。**",
      "**核心分水岭：每组搭配 $(A_i,B_j)$ 做 1 次试验还是重复做 $c\\ge 2$ 次试验？**<br>① **无重复试验（每搭配 1 次）**：没多余数据测「交互作用」，假定两因素各自独立起作用，总波动拆成 3 块：$S_T=S_A+S_B+S_E$；<br>② **等重复试验（每搭配做 $c\\ge 2$ 次）**：能检验「交互作用 $A\\times B$」（比如某肥料只有在滴灌下才大丰收、漫灌下反而减产，这就是 1+1≠2 的交互效应！），总波动拆成 4 块：$S_T=S_A+S_B+S_{A\\times B}+S_E$！",
      "**复习定位：** 本节无本校课件，历年期末卷与综合练习题均**未见真题**；对比记住「无重复 vs 等重复」的平方和分解与自由度公式即可。"
    ],
    triggers: [
      {
        kw: "双因素无重复试验（$A$ 有 $r$ 水平，$B$ 有 $s$ 水平，每组合做 1 次）",
        action: "不考虑交互作用，分解为 $S_T=S_A+S_B+S_E$，误差自由度 $(r-1)(s-1)$，分别用 $F_A,F_B$ 检验",
        formula: "$rs-1=(r-1)+(s-1)+(r-1)(s-1)$"
      },
      {
        kw: "双因素等重复试验（每组合重复 $c\\ge 2$ 次，需检验交互作用 $A\\times B$）",
        action: "分解出交互项 $S_{A\\times B}$（自由度 $(r-1)(s-1)$）与纯误差 $S_E$（自由度 $rs(c-1)$），做 3 个右尾 $F$ 检验",
        formula: "$rsc-1=(r-1)+(s-1)+(r-1)(s-1)+rs(c-1)$"
      }
    ],
    definition: "<b>说明：</b>无本校课件，按教材目录精简补全（未见真题）。<br>考察因素 $A$（$r$ 个水平）与因素 $B$（$s$ 个水平）对试验指标的影响：<br><b>一、双因素等重复试验（每水平组合重复 $c\\ge 2$ 次，总数 $rsc$）</b><br>模型 $X_{ijk}=\\mu+\\alpha_i+\\beta_j+\\gamma_{ij}+\\varepsilon_{ijk}$（$\\gamma_{ij}$ 为交互效应，$\\varepsilon_{ijk}\\stackrel{\\text{i.i.d.}}{\\sim}N(0,\\sigma^2)$）。平方和分解 $S_T=S_A+S_B+S_{A\\times B}+S_E$，误差均方 $MS_E=\\dfrac{S_E}{rs(c-1)}$，可同时检验主效应 $A,B$ 与交互效应 $A\\times B$。<br><br><b>二、双因素无重复试验（每水平组合做 $1$ 次，总数 $rs$）</b><br>假定无交互作用，模型 $X_{ij}=\\mu+\\alpha_i+\\beta_j+\\varepsilon_{ij}$。平方和分解 $S_T=S_A+S_B+S_E$，误差均方 $MS_E=\\dfrac{S_E}{(r-1)(s-1)}$，仅检验主效应 $A,B$。",
    formulas: [
      {
        tex: "$S_T=S_A+S_B+S_{A\\times B}+S_E,\\qquad rsc-1=(r-1)+(s-1)+(r-1)(s-1)+rs(c-1)$",
        pre: "一、双因素等重复试验分解式（每组合重复 $c\\ge 2$ 次）",
        note: "$F_A=\\frac{MS_A}{MS_E},\\;F_B=\\frac{MS_B}{MS_E},\\;F_{AB}=\\frac{MS_{A\\times B}}{MS_E}$，分母自由度均为 $rs(c-1)$，均取单右侧拒绝域。"
      },
      {
        tex: "$S_T=S_A+S_B+S_E,\\qquad rs-1=(r-1)+(s-1)+(r-1)(s-1)$",
        pre: "二、双因素无重复试验分解式（每组合 $1$ 次，无交互项）",
        note: "$F_A=\\frac{MS_A}{MS_E}\\sim F(r-1,(r-1)(s-1))$，$F_B=\\frac{MS_B}{MS_E}\\sim F(s-1,(r-1)(s-1))$。"
      }
    ],
    mnemonics: [
      "**「无重复看 3 块（无交互），等重复看 4 块（多交互）」**。",
      "**「无重复误差自由度 $(r-1)(s-1)$；等重复把 $(r-1)(s-1)$ 给交互，纯误差拿到 $rs(c-1)$」**。"
    ],
    sop: [
      "**① 先判重复次数 $c$**：$c=1$ 走无重复（3 项分解）；$c\\ge 2$ 走等重复（4 项分解，含交互 $A\\times B$）。",
      "**② 核对自由度总和**：确认各部分自由度之和等于总试验次数减 $1$（$rs-1$ 或 $rsc-1$）。",
      "**③ 统一除以 $MS_E$ 做右尾 $F$ 检验**：分子分别取 $MS_A,MS_B$（及 $MS_{A\\times B}$），分母一律用 $MS_E$。"
    ],
    examples: [
      {
        stem: "在双因素等重复试验中，因素 $A$ 有 $r=3$ 个水平，因素 $B$ 有 $s=4$ 个水平，每个组合下重复试验 $c=2$ 次。已知 $S_A=40,\\;S_B=60,\\;S_{A\\times B}=36,\\;S_E=48$，求各自由度及交互作用的 $F_{AB}$ 观测值。",
        hint: "总试验数 $rsc=24$，交互自由度 $(r-1)(s-1)$，误差自由度 $rs(c-1)$。",
        steps: [
          "**第 1 步：算各部分自由度。** $df_A=3-1=2$，$df_B=4-1=3$，$df_{AB}=(3-1)(4-1)=6$，$df_E=3\\times 4\\times(2-1)=12$。核对总和：$2+3+6+12=23=24-1$ ✓。",
          "**第 2 步：算均方与 $F_{AB}$。** $MS_{AB}=\\dfrac{36}{6}=6$，$MS_E=\\dfrac{48}{12}=4$，故 $F_{AB}=\\dfrac{6}{4}=1.5$（服从 $F(6,12)$）。"
        ],
        solution: "自由度依次为 $2,3,6,12$，$F_{AB}=1.5$。",
        answer: "$df_A=2,df_B=3,df_{AB}=6,df_E=12$；$F_{AB}=1.5$"
      }
    ],
    pitfalls: [
      "**无重复试验里硬塞交互作用**：每组合只有 1 个数据，交互项和误差项混在一起无法拆分，所以无重复试验必须假定无交互作用。",
      "**等重复试验误差自由度算错**：每组合 $c$ 次损失 1 个自由度，共 $rs$ 组，故误差自由度是 $rs(c-1)$，不是 $(r-1)(s-1)(c-1)$！"
    ],
    quiz: [
      {
        q: "双因素无重复试验中，因素 $A$ 有 $3$ 个水平、因素 $B$ 有 $5$ 个水平，则误差项 $S_E$ 的自由度为 ______。",
        type: "fill",
        answer: "8",
        explain: "无重复试验误差自由度为 $(r-1)(s-1)=(3-1)(5-1)=8$。",
        kind: "无重复误差自由度"
      },
      {
        q: "双因素等重复试验（$r=3,s=4,c=3$）中，随机误差项 $S_E$ 的自由度为（　）。",
        type: "single",
        options: [
          "$6$",
          "$12$",
          "$24$",
          "$35$"
        ],
        answer: "C",
        explain: "等重复试验误差自由度为 $rs(c-1)=3\\times 4\\times(3-1)=24$。",
        kind: "等重复误差自由度"
      },
      {
        q: "只有在双因素等重复试验（每水平组合至少重复 $2$ 次）下，才能检验两因素之间的交互作用 $A\\times B$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "无重复试验将交互效应与误差混在一起，无法单独分离检验交互作用。",
        kind: "交互作用前提"
      }
    ],
    examIds: []
  };
})();
