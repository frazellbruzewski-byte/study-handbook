/* ============================================================
   data/ch10.js — 第十章 线性回归分析（10.1~10.3）
   零基础精简框架版：无本校课件且历年未见真题，按教材目录补全
   每节：intuition / triggers / definition / formulas / mnemonics /
         sop / examples / pitfalls / quiz / examIds
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};
window.PROB_DATA.sections = window.PROB_DATA.sections || {};
(function () {
  var S = window.PROB_DATA.sections;

  S["10.1"] = {
    id: "10.1",
    title: "一元线性回归分析",
    heat: "🧭",
    tier: "none",
    badgeLabel: "未见真题",
    freq: 0,
    chapter: "ch10",
    hasCourseware: false,
    lowFreqNote: true,
    filled: true,
    intuition: [
      "**回归分析 = 给散点图「画一条最贴合的直线 $\\hat{y}=\\hat{a}+\\hat{b}x$」，用来解释和预测！** 怎么算「最贴合」？让所有点到直线的**竖直误差平方和最小**——这就是大名鼎鼎的**最小二乘法**，而且画出来的回归直线必然穿过样本重心 $(\\bar{x},\\bar{y})$！",
      "**画完直线别急着用，得先验它灵不灵（显著性检验 $H_0:b=0$）！** 如果真斜率 $b=0$，说明 $x$ 和 $y$ 根本没线性关系。检验有三种写法——$F$ 检验、$t$ 检验、相关系数 $r$ 检验——在一元回归里它们**100% 等价**，而且恒有 **$F=t^2$**！",
      "**两个极易混的区间（必懂直觉）：** 给定新的 $x_0$，估计「**平均水平 $E(y_0)$**」用置信区间（根号里是 $\\frac{1}{n}+\\frac{(x_0-\\bar{x})^2}{L_{xx}}$）；预测「**单个新个体 $y_0$**」用预测区间（根号里**多加了一个 $1$**，因为单个个体还自带一份随机误差 $\\varepsilon_0$，所以更宽！）。",
      "**复习定位：** 本节无本校课件，历年期末卷与综合练习题均**未见真题**；记住最小二乘公式、$L_{yy}=U+Q$ 分解与自由度 $n-2$ 即可速通。"
    ],
    triggers: [
      {
        kw: "求一元线性回归方程 $\\hat{y}=\\hat{a}+\\hat{b}x$（已知 $L_{xx},L_{xy},\\bar{x},\\bar{y}$）",
        action: "先算斜率 $\\hat{b}=L_{xy}/L_{xx}$，再算截距 $\\hat{a}=\\bar{y}-\\hat{b}\\bar{x}$",
        formula: "$\\hat{b}=\\dfrac{L_{xy}}{L_{xx}},\\qquad \\hat{a}=\\bar{y}-\\hat{b}\\bar{x}$"
      },
      {
        kw: "检验回归方程是否显著（$H_0:b=0,\\;H_1:b\\ne 0$）",
        action: "用 $F=\\frac{U/1}{Q/(n-2)}\\ge F_\\alpha(1,n-2)$，或等价用 $t=\\frac{\\hat{b}}{\\hat{\\sigma}/\\sqrt{L_{xx}}}$（$|t|\\ge t_{\\alpha/2}(n-2)$），或 $|r|\\ge r_\\alpha(n-2)$",
        formula: "$L_{yy}=U+Q,\\quad U=\\hat{b}L_{xy},\\quad F=\\dfrac{U}{Q/(n-2)}=t^2$"
      },
      {
        kw: "区分 $x_0$ 处「回归值（均值）置信区间」与「单个观测值预测区间」",
        action: "单值预测区间在根号里比均值置信区间多一个「$1+$」，因此更宽",
        formula: "$\\text{均值：}\\hat{y}_0\\pm t_{\\alpha/2}(n-2)\\hat{\\sigma}\\sqrt{\\dfrac{1}{n}+\\dfrac{(x_0-\\bar{x})^2}{L_{xx}}}$；$\\text{单值加 }1+$"
      }
    ],
    definition: "<b>说明：</b>无本校课件，按教材目录精简补全（未见真题）。<br><b>一、数学模型</b>：$y_i=a+bx_i+\\varepsilon_i$，$\\varepsilon_i\\stackrel{\\text{i.i.d.}}{\\sim}N(0,\\sigma^2)\\;(i=1,\\dots,n)$。<br><b>二、最小二乘估计</b>：记 $L_{xx}=\\sum(x_i-\\bar{x})^2,\\;L_{yy}=\\sum(y_i-\\bar{y})^2,\\;L_{xy}=\\sum(x_i-\\bar{x})(y_i-\\bar{y})$，使残差平方和最小得 $\\hat{b}=\\dfrac{L_{xy}}{L_{xx}},\\;\\hat{a}=\\bar{y}-\\hat{b}\\bar{x}$；记残差平方和 $Q=\\sum(y_i-\\hat{y}_i)^2=L_{yy}-\\hat{b}L_{xy}$，则 $\\sigma^2$ 的无偏估计为 $\\hat{\\sigma}^2=\\dfrac{Q}{n-2}$（估计 $a,b$ 两个参数故自由度 $n-2$）。<br><b>三、显著性检验与预测控制</b>：$L_{yy}=U+Q$（回归平方和 $U=\\hat{b}L_{xy}$），$F/t/r$ 三种检验完全等价；利用预测区间可反解自变量 $x_0$ 的控制范围。",
    formulas: [
      {
        tex: "$\\hat{b}=\\dfrac{L_{xy}}{L_{xx}},\\qquad \\hat{a}=\\bar{y}-\\hat{b}\\bar{x},\\qquad \\hat{\\sigma}^2=\\dfrac{Q}{n-2}=\\dfrac{L_{yy}-\\hat{b}L_{xy}}{n-2}$",
        pre: "最小二乘估计与误差方差 $\\sigma^2$ 的无偏估计",
        note: "经验回归直线必过点 $(\\bar{x},\\bar{y})$；残差自由度是 $n-2$。"
      },
      {
        tex: "$F=\\dfrac{U/1}{Q/(n-2)}\\sim F(1,n-2),\\qquad t=\\dfrac{\\hat{b}}{\\hat{\\sigma}/\\sqrt{L_{xx}}}\\sim t(n-2),\\qquad r=\\dfrac{L_{xy}}{\\sqrt{L_{xx}L_{yy}}}$",
        pre: "三种等价显著性检验（$H_0:b=0$）",
        note: "恒有 $F=t^2$、$t=\\dfrac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}$，决定系数 $R^2=r^2=\\dfrac{U}{L_{yy}}$。"
      },
      {
        tex: "$\\text{斜率 }b:\\;\\hat{b}\\pm t_{\\alpha/2}(n-2)\\dfrac{\\hat{\\sigma}}{\\sqrt{L_{xx}}};\\qquad \\text{单值预测 }y_0:\\;\\hat{y}_0\\pm t_{\\alpha/2}(n-2)\\hat{\\sigma}\\sqrt{1+\\dfrac{1}{n}+\\dfrac{(x_0-\\bar{x})^2}{L_{xx}}}$",
        pre: "斜率置信区间与新观测值 $y_0$ 的 $1-\\alpha$ 预测区间",
        note: "若求条件均值 $E(y_0)=a+bx_0$ 的置信区间，把根号里的「$1+$」去掉即可；$x_0$ 越接近 $\\bar{x}$，区间越窄（精度越高）。"
      }
    ],
    mnemonics: [
      "**「先算斜率 $\\hat{b}=L_{xy}/L_{xx}$，再拉截距过重心 $(\\bar{x},\\bar{y})$」**。",
      "**「一元回归自由度 $n-2$，三检合一 $F=t^2$，单值预测根号多加 1」**。"
    ],
    sop: [
      "**① 算离差与系数**：求出 $\\bar{x},\\bar{y},L_{xx},L_{yy},L_{xy}$，立得 $\\hat{b},\\hat{a}$ 与回归方程 $\\hat{y}=\\hat{a}+\\hat{b}x$。",
      "**② 做显著性检验**：算 $U=\\hat{b}L_{xy},\\;Q=L_{yy}-U,\\;\\hat{\\sigma}^2=Q/(n-2)$，用 $F=U/\\hat{\\sigma}^2$ 与 $F_\\alpha(1,n-2)$ 对比。",
      "**③ 预测与区间**：代入 $x_0$ 得 $\\hat{y}_0$，分清「均值置信区间」还是「单值预测区间」套公式。"
    ],
    examples: [
      {
        stem: "已知 $n=10$ 组观测数据算得 $\\bar{x}=5,\\;\\bar{y}=12,\\;L_{xx}=20,\\;L_{yy}=100,\\;L_{xy}=40$。求经验回归方程 $\\hat{y}=\\hat{a}+\\hat{b}x$ 及显著性检验的 $F$ 统计量值。",
        hint: "直接套 $\\hat{b}=L_{xy}/L_{xx}$、$U=\\hat{b}L_{xy}$、$Q=L_{yy}-U$、自由度 $n-2=8$。",
        steps: [
          "**第 1 步：求回归方程。** $\\hat{b}=\\dfrac{40}{20}=2$，$\\hat{a}=12-2\\times 5=2$，故经验回归方程为 $\\hat{y}=2+2x$。",
          "**第 2 步：算平方和分解。** 回归平方和 $U=\\hat{b}L_{xy}=2\\times 40=80$，残差平方和 $Q=L_{yy}-U=100-80=20$。",
          "**第 3 步：算 $F$ 统计量。** 残差自由度 $n-2=8$，$\\hat{\\sigma}^2=\\dfrac{20}{8}=2.5$，故 $F=\\dfrac{80/1}{2.5}=32$（服从 $F(1,8)$）。"
        ],
        solution: "$\\hat{y}=2+2x$，$U=80,\\;Q=20,\\;F=32$。",
        answer: "$\\hat{y}=2+2x$；$F=32$"
      }
    ],
    pitfalls: [
      "**把残差自由度写成 $n-1$**：一元回归估计了 $a,b$ 两个参数，残差自由度必须是 $n-2$！",
      "**预测新个体漏掉根号里的「$1+$」**：估计均值无 $1+$，预测单个新观测值必须带 $1+$。"
    ],
    quiz: [
      {
        q: "在一元线性回归中，有 $n=12$ 组样本数据，则残差方差无偏估计 $\\hat{\\sigma}^2=Q/df$ 的自由度 $df$ 为 ______。",
        type: "fill",
        answer: "10",
        explain: "一元线性回归残差自由度为 $n-2=12-2=10$。",
        kind: "残差自由度"
      },
      {
        q: "一元线性回归方程显著性检验的 $F$ 统计量与 $t$ 统计量恒满足关系（　）。",
        type: "single",
        options: [
          "$F=t$",
          "$F=t^2$",
          "$F=\\sqrt{t}$",
          "$F=2t$"
        ],
        answer: "B",
        explain: "由 $t(n-2)^2\\sim F(1,n-2)$，一元线性回归中 $F$ 检验与 $t$ 检验完全等价且恒有 $F=t^2$。",
        kind: "F 与 t 检验等价性"
      },
      {
        q: "在同样的自变量 $x_0$ 和置信水平下，单个新观测值 $y_0$ 的预测区间比条件均值 $E(y_0)$ 的置信区间更宽。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "预测单个新观测值需额外计入单个新误差 $\\varepsilon_0$ 的方差 $\\sigma^2$（根号里多加了 $1$），故区间更宽。",
        kind: "置信区间与预测区间对比"
      }
    ],
    examIds: []
  };

  S["10.2"] = {
    id: "10.2",
    title: "可线性化的一元非线性回归",
    heat: "🧭",
    tier: "none",
    badgeLabel: "未见真题",
    freq: 0,
    chapter: "ch10",
    hasCourseware: false,
    lowFreqNote: true,
    filled: true,
    intuition: [
      "**现实里的数据往往不是一条直线，而是曲线（比如细菌指数增长、药物双曲线衰减）怎么办？** 绝招叫「**变量代换拉直法**」——对 $x$ 或 $y$ 取对数 $\\ln$ 或取倒数 $1/x$，把弯曲线硬生生「掰直」成 $Y=A+BX$，直接套 10.1 节最小二乘法算出 $\\hat{A},\\hat{B}$，最后反解回原参数 $a,b$！",
      "**三类最常见曲线一眼看出代换：** 见指数 $e^{bx}$ 对 $y$ 取 $\\ln$；见幂函数 $ax^b$ 对 $x,y$ **同时取 $\\ln$**；见倒数 $1/x$ 就令 $X=1/x$！",
      "**复习定位：** 本节无本校课件，历年期末卷与综合练习题均**未见真题**；看懂 7 种标准曲线代换表即可速通。"
    ],
    triggers: [
      {
        kw: "指数曲线 $y=ae^{bx}$ 或 $y=ab^x$",
        action: "两边取自然对数：令 $Y=\\ln y,\\;X=x$ 化为 $Y=A+BX$，算完后反解 $a=e^A$（后者 $b=e^B$）",
        formula: "$\\ln y=\\ln a+bx\\;\\text{或}\\;\\ln y=\\ln a+(\\ln b)x$"
      },
      {
        kw: "幂函数曲线 $y=ax^b$",
        action: "两边同时取自然对数：令 $Y=\\ln y,\\;X=\\ln x$，反解 $a=e^A,\\;b=B$",
        formula: "$\\ln y=\\ln a+b\\ln x$"
      },
      {
        kw: "双曲线 $y=a+\\frac{b}{x}$、倒数型 $y=\\frac{x}{ax+b}$ 或 S 型 $y=\\frac{1}{a+be^{-x}}$",
        action: "分别取倒数变直线：$(y,1/x)$、$(1/y,1/x)$、$(1/y,e^{-x})$",
        formula: "$\\dfrac{1}{y}=a+b\\cdot\\dfrac{1}{x};\\qquad \\dfrac{1}{y}=a+be^{-x}$"
      }
    ],
    definition: "<b>说明：</b>无本校课件，按教材目录精简补全（未见真题）。<br>处理一元非线性回归分两步：<b>一、模型的确定</b>（结合散点图形状与专业机理选定曲线族）；<b>二、系数的估计</b>（通过变量代换 $(X,Y)$ 化为线性方程 $Y=A+BX$，用 10.1 节最小二乘法求出 $\\hat{A},\\hat{B}$，再还原出原模型系数 $\\hat{a},\\hat{b}$）。",
    formulas: [
      {
        tex: "$y=ae^{bx}\\xrightarrow{Y=\\ln y,\\;X=x}\\ln y=\\ln a+bx\\quad(a=e^A,\\;b=B)$",
        pre: "指数曲线（$e$ 底）线性化代换",
        note: "若为 $y=ab^x$，同样令 $Y=\\ln y,\\;X=x$，得 $\\ln y=\\ln a+(\\ln b)x$，反解 $a=e^A,\\;b=e^B$。"
      },
      {
        tex: "$y=ax^b\\xrightarrow{Y=\\ln y,\\;X=\\ln x}\\ln y=\\ln a+b\\ln x\\quad(a=e^A,\\;b=B)$",
        pre: "幂函数曲线（双对数）线性化代换",
        note: "若为对数曲线 $y=a+b\\ln x$，只需令 $Y=y,\\;X=\\ln x$，$a=A,\\;b=B$。"
      },
      {
        tex: "$y=\\dfrac{x}{ax+b}\\xrightarrow{Y=1/y,\\;X=1/x}\\dfrac{1}{y}=a+b\\cdot\\dfrac{1}{x};\\qquad y=\\dfrac{1}{a+be^{-x}}\\xrightarrow{Y=1/y,\\;X=e^{-x}}\\dfrac{1}{y}=a+be^{-x}$",
        pre: "倒数型双曲线与 S 型曲线线性化代换",
        note: "普通双曲线 $y=a+b/x$ 令 $Y=y,\\;X=1/x$ 即可线性化。"
      }
    ],
    mnemonics: [
      "**「指数取单对，幂函取双对，分式取倒数，算完别忘反解回原参」**。"
    ],
    sop: [
      "**① 选曲线并代换**：按散点图选曲线类型，写出变量代换 $(X,Y)$ 把方程化为 $Y=A+BX$。",
      "**② 转换数据求 $\\hat{A},\\hat{B}$**：把原始 $(x_i,y_i)$ 换算成 $(X_i,Y_i)$，套 10.1 节公式算出 $\\hat{B},\\hat{A}$。",
      "**③ 反解原系数**：特别注意取过 $\\ln$ 的常数项要还原成 $\\hat{a}=e^{\\hat{A}}$（切勿把 $\\hat{A}$ 直接当 $\\hat{a}$！）。"
    ],
    examples: [
      {
        stem: "对幂函数模型 $y=ax^b$（$x>0,y>0$），令 $X=\\ln x,\\;Y=\\ln y$ 做一元线性回归，算得经验方程为 $\\hat{Y}=0.6931+1.5X$（已知 $e^{0.6931}\\approx 2$），还原出原幂函数回归方程。",
        hint: "对照 $\\ln y=\\ln a+b\\ln x$，截距 $A=\\ln a$ 要取指数还原，$b=B$ 不变！",
        steps: [
          "**第 1 步：对应系数。** $\\ln y=\\ln a+b\\ln x$ 与 $\\hat{Y}=\\hat{A}+\\hat{B}X$ 对照，得 $\\ln\\hat{a}=0.6931$，$\\hat{b}=1.5$。",
          "**第 2 步：反解原参数。** $\\hat{a}=e^{0.6931}\\approx 2$，故原幂函数回归方程为 $\\hat{y}=2x^{1.5}$。"
        ],
        solution: "$\\hat{a}=e^{0.6931}\\approx 2,\\;\\hat{b}=1.5$，原回归方程为 $\\hat{y}=2x^{1.5}$。",
        answer: "$\\hat{y}=2x^{1.5}$"
      }
    ],
    pitfalls: [
      "**忘记反解 $\\hat{a}=e^{\\hat{A}}$**：对 $y=ae^{bx}$ 或 $y=ax^b$ 算出的线性截距是 $\\ln a$，不是 $a$ 本身！",
      "**对数代换忽略正值定义域**：取 $\\ln x$ 或 $\\ln y$ 前须保证原始观测值严格大于 $0$。"
    ],
    quiz: [
      {
        q: "将幂函数曲线 $y=ax^b$ 线性化为 $Y=A+BX$ 时，应采用的变量代换是（　）。",
        type: "single",
        options: [
          "$Y=\\ln y,\\;X=x$",
          "$Y=y,\\;X=\\ln x$",
          "$Y=\\ln y,\\;X=\\ln x$",
          "$Y=1/y,\\;X=1/x$"
        ],
        answer: "C",
        explain: "对 $y=ax^b$ 两边同时取自然对数得 $\\ln y=\\ln a+b\\ln x$，故令 $Y=\\ln y,\\;X=\\ln x$。",
        kind: "幂函数线性化"
      },
      {
        q: "对指数模型 $y=ae^{bx}$ 令 $Y=\\ln y,\\;X=x$ 拟合得 $\\hat{Y}=0+3X$，则原系数 $\\hat{a}$ 的估计值为 ______。",
        type: "fill",
        answer: "1",
        explain: "$\\ln\\hat{a}=0\\implies\\hat{a}=e^0=1$。",
        kind: "系数反解"
      },
      {
        q: "对于倒数型双曲线 $y=\\dfrac{x}{ax+b}$，令 $Y=\\dfrac{1}{y},\\;X=\\dfrac{1}{x}$ 可将其化为线性方程 $Y=a+bX$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "两边取倒数即得 $\\dfrac{1}{y}=\\dfrac{ax+b}{x}=a+b\\cdot\\dfrac{1}{x}$。",
        kind: "双曲线线性化"
      }
    ],
    examIds: []
  };

  S["10.3"] = {
    id: "10.3",
    title: "多元线性回归分析",
    heat: "🧭",
    tier: "none",
    badgeLabel: "未见真题",
    freq: 0,
    chapter: "ch10",
    hasCourseware: false,
    lowFreqNote: true,
    filled: true,
    intuition: [
      "**现实里影响产量的往往不止 1 个因素，而是 $p$ 个自变量（如光照 $x_1$、降雨 $x_2$、施肥 $x_3$）一起作用！** 写成矩阵一句就概括完了：$Y=X\\beta+\\varepsilon$，最小二乘解是线代老熟人 $\\hat{\\beta}=(X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}Y$。",
      "**为什么多元回归既要做整体 $F$ 检验，又要逐个做 $t$ 检验？** 整体 $F$ 检验的 $H_0:b_1=\\cdots=b_p=0$ 拒绝，只代表「**至少有一个**自变量管用」，不代表个个都管用！所以必须对每个偏回归系数 $b_j$ 单独做 $t_j$ 检验，把不显著的多余变量踢出去，模型才精简精准！",
      "**自由度一眼记牢：** 一共估计了 $p+1$ 个参数（$b_0,b_1,\\dots,b_p$），所以残差自由度从一元时的 $n-2$ 变成 **$n-p-1$**！",
      "**复习定位：** 本节无本校课件，历年期末卷与综合练习题均**未见真题**；记住矩阵正规方程、自由度 $n-p-1$ 及整体 $F$ 检验 vs 单系数 $t$ 检验的区别即可。"
    ],
    triggers: [
      {
        kw: "多元线性回归矩阵最小二乘估计与误差方差估计",
        action: "解正规方程组 $(X^{\\mathrm{T}}X)\\hat{\\beta}=X^{\\mathrm{T}}Y$；误差方差除以自由度 $n-p-1$",
        formula: "$\\hat{\\beta}=(X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}Y,\\qquad \\hat{\\sigma}^2=\\dfrac{Q}{n-p-1}$"
      },
      {
        kw: "检验多元回归方程整体是否显著（$H_0:b_1=\\cdots=b_p=0$）",
        action: "用整体右尾 $F$ 检验，分子自由度 $p$，分母自由度 $n-p-1$",
        formula: "$F=\\dfrac{U/p}{Q/(n-p-1)}\\sim F(p,n-p-1),\\qquad W=\\{F\\ge F_\\alpha(p,n-p-1)\\}$"
      },
      {
        kw: "检验单个偏回归系数 $b_j$ 是否显著（$H_{0j}:b_j=0$）",
        action: "取 $(X^{\\mathrm{T}}X)^{-1}$ 对角元 $c_{jj}$，做双侧 $t(n-p-1)$ 检验，不显著者可剔除重拟合",
        formula: "$t_j=\\dfrac{\\hat{b}_j}{\\hat{\\sigma}\\sqrt{c_{jj}}}\\sim t(n-p-1),\\qquad W=\\{|t_j|\\ge t_{\\alpha/2}(n-p-1)\\}$"
      }
    ],
    definition: "<b>说明：</b>无本校课件，按教材目录精简补全（未见真题）。<br><b>一、模型与参数估计</b>：设 $y=b_0+b_1x_1+\\cdots+b_px_p+\\varepsilon$，对 $n$ 组观测（$n>p+1$）写成矩阵模型 $Y=X\\beta+\\varepsilon,\\;\\varepsilon\\sim N_n(0,\\sigma^2 I_n)$（设计矩阵 $X$ 为 $n\\times(p+1)$ 阶，第 1 列全为 $1$）。当 $X$ 列满秩时，最小二乘解为 $\\hat{\\beta}=(X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}Y$；误差方差无偏估计 $\\hat{\\sigma}^2=\\dfrac{Q}{n-p-1}$。<br><b>二、整体 $F$ 检验</b>：检验 $H_0:b_1=\\cdots=b_p=0$，用 $F=\\dfrac{U/p}{Q/(n-p-1)}\\sim F(p,n-p-1)$。<br><b>三、单系数 $t$ 检验</b>：对每个 $b_j$ 检验 $H_{0j}:b_j=0$，用 $t_j=\\dfrac{\\hat{b}_j}{\\hat{\\sigma}\\sqrt{c_{jj}}}\\sim t(n-p-1)$（$c_{jj}$ 为 $(X^{\\mathrm{T}}X)^{-1}$ 对应主对角元）。",
    formulas: [
      {
        tex: "$Y=X\\beta+\\varepsilon,\\qquad (X^{\\mathrm{T}}X)\\hat{\\beta}=X^{\\mathrm{T}}Y\\implies \\hat{\\beta}=(X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}Y,\\qquad \\hat{\\sigma}^2=\\dfrac{Q}{n-p-1}$",
        pre: "多元线性回归矩阵模型、正规方程与误差方差无偏估计",
        note: "含截距项共 $p+1$ 个待估参数，故残差平方和 $Q=\\|Y-X\\hat{\\beta}\\|^2$ 的自由度为 $n-p-1$。"
      },
      {
        tex: "$S_T=U+Q,\\qquad F=\\dfrac{U/p}{Q/(n-p-1)}\\sim F(p,n-p-1),\\qquad W=\\{F\\ge F_\\alpha(p,n-p-1)\\}$",
        pre: "回归方程整体显著性 $F$ 检验（自由度分解 $n-1=p+(n-p-1)$）",
        note: "整体显著只表示至少有一个自变量有效，不能直接说明全部自变量都显著。"
      },
      {
        tex: "$t_j=\\dfrac{\\hat{b}_j}{\\hat{\\sigma}\\sqrt{c_{jj}}}\\sim t(n-p-1),\\qquad W=\\{|t_j|\\ge t_{\\alpha/2}(n-p-1)\\}$",
        pre: "单个回归系数 $b_j$ 的显著性 $t$ 检验",
        note: "当 $p=1$ 时退化为一元回归，$F=t_1^2$；当 $p\\ge 2$ 时需先整体 $F$ 检验、再逐个 $t_j$ 筛选变量。"
      }
    ],
    mnemonics: [
      "**「$p$ 个自变量残差自由度 $n-p-1$」**：把 $p=1$ 代回去正好是一元回归的 $n-2$！",
      "**「$F$ 看整体管不管用，$t_j$ 看单个留不留」**。"
    ],
    sop: [
      "**① 确认样本量 $n$ 与自变量个数 $p$**：立得回归自由度 $p$ 与残差自由度 $n-p-1$。",
      "**② 先做整体 $F$ 检验**：由 $U,Q$ 算 $F=\\dfrac{U/p}{Q/(n-p-1)}$ 并对比 $F_\\alpha(p,n-p-1)$。",
      "**③ 再做单系数 $t$ 检验**：逐个检验 $|t_j|\\ge t_{\\alpha/2}(n-p-1)$，剔除不显著自变量后重新回归。"
    ],
    examples: [
      {
        stem: "在含 $p=3$ 个自变量的多元线性回归分析中，共有 $n=24$ 组观测数据，算得回归平方和 $U=90$，残差平方和 $Q=60$。在 $\\alpha=0.05$ 下检验回归方程整体是否显著？（已知 $F_{0.05}(3,20)=3.10$）",
        hint: "回归自由度 $p=3$，残差自由度 $n-p-1=24-3-1=20$。",
        steps: [
          "**第 1 步：提假设与定自由度。** $H_0:b_1=b_2=b_3=0$，$H_1:b_1,b_2,b_3$ 不全为零。回归自由度 $p=3$，残差自由度 $n-p-1=20$。",
          "**第 2 步：算 $F$ 观测值。** $U/3=30$，$Q/20=3$，故 $F=\\dfrac{30}{3}=10.0$。",
          "**第 3 步：对比拒绝域下结论。** 拒绝域为 $F\\ge F_{0.05}(3,20)=3.10$。因 $10.0\\ge 3.10$，拒绝 $H_0$，回归方程整体高度显著（至少有一个自变量对 $y$ 有显著线性影响）。"
        ],
        solution: "$F=10.0\\ge 3.10$，拒绝 $H_0$，回归方程整体显著。",
        answer: "$F=10.0$；拒绝 $H_0$，回归方程整体显著"
      }
    ],
    pitfalls: [
      "**残差自由度漏减截距项的 1**：有 $p$ 个自变量时共有 $p+1$ 个参数，残差自由度是 $n-p-1$ 而非 $n-p$！",
      "**把整体 $F$ 检验显著误解为「每个自变量都显著」**：整体显著仅说明不全为零，具体哪个自变量有效必须看各自的 $t_j$ 检验。"
    ],
    quiz: [
      {
        q: "在含 $p=4$ 个自变量的多元线性回归中，样本量 $n=25$，则残差平方和 $Q$ 的自由度为 ______。",
        type: "fill",
        answer: "20",
        explain: "残差自由度为 $n-p-1=25-4-1=20$。",
        kind: "多元回归自由度"
      },
      {
        q: "在多元线性回归模型 $Y=X\\beta+\\varepsilon$（$X$ 列满秩）中，参数向量 $\\beta$ 的最小二乘估计为（　）。",
        type: "single",
        options: [
          "$(X^{\\mathrm{T}}X)X^{\\mathrm{T}}Y$",
          "$(X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}Y$",
          "$(XX^{\\mathrm{T}})^{-1}XY$",
          "$X^{\\mathrm{T}}Y$"
        ],
        answer: "B",
        explain: "由正规方程组 $(X^{\\mathrm{T}}X)\\hat{\\beta}=X^{\\mathrm{T}}Y$ 两边左乘 $(X^{\\mathrm{T}}X)^{-1}$ 得 $\\hat{\\beta}=(X^{\\mathrm{T}}X)^{-1}X^{\\mathrm{T}}Y$。",
        kind: "最小二乘矩阵解"
      },
      {
        q: "在多元线性回归分析中，若整体 $F$ 检验显著（拒绝 $H_0:b_1=\\cdots=b_p=0$），则可以断定每一个自变量的偏回归系数 $b_j$ 都显著不为零。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "B",
        explain: "整体 $F$ 检验显著只说明 $b_1,\\dots,b_p$ **不全为零**（至少有一个显著），仍需通过各系数的 $t_j$ 检验逐一判断。",
        kind: "整体 F 检验与单系数 t 检验辨析"
      }
    ],
    examIds: []
  };
})();
