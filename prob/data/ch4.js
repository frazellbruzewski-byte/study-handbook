/* ============================================================
   data/ch4.js — 第四章 随机变量的数字特征
   零基础通关升级版（对齐本校课件 4-1-1 ~ 4-3-3 与全书统一符号规范）
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};
window.PROB_DATA.sections = window.PROB_DATA.sections || {};
(function () {
  var S = window.PROB_DATA.sections;

  S["4.1"] = {
    id: "4.1",
    title: "数学期望",
    heat: "🔥",
    tier: "must",
    badgeLabel: "必考",
    freq: 15,
    chapter: "ch4",
    hasCourseware: true,
    filled: true,
    intuition: [
      "**期望 = 随机变量的「长期平均取值」**（物理上就是**重心**）。它不是「最可能出现的数」，而是重复做一万次试验后的稳定平均值——比如掷均匀骰子，期望是 $3.5$，虽然你永远掷不出 $3.5$ 点。",
      "**离散求和、连续积分，本质完全一样**：离散型把每个取值乘以它的概率再相加：$E(X)=\\sum_k x_k p_k$；连续型把每个位置 $x$ 乘以密度 $f(x)$ 再积分：$E(X)=\\int_{-\\infty}^{+\\infty} x f(x)\\,\\mathrm{d}x$。",
      "**期望的线性性是第 4 章头号省力工具，而且不需要独立！** 无论 $X,Y$ 是否独立，$E(aX+bY+c)=aE(X)+bE(Y)+c$ 永远成立。看到线性组合先拆开，能省一半功夫。",
      "**求函数 $Y=g(X)$ 的期望，千万别先绕远路去求 $Y$ 的分布！** 直接把 $x$ 换成 $g(x)$ 放进原分布里加权：$E[g(X)]=\\sum_k g(x_k)p_k$ 或 $\\int_{-\\infty}^{+\\infty} g(x)f(x)\\,\\mathrm{d}x$，一步到位。",
      "**不是每个随机变量都有期望**：定义要求级数或积分**绝对收敛**（$E|X|<+\\infty$）。本校课件经典反例是柯西分布 $f(x)=\\dfrac{1}{\\pi(1+x^2)}$，其期望不存在。"
    ],
    triggers: [
      {
        kw: "看到「已知 $E(X), E(Y)$，求 $E(aX+bY+c)$」",
        action: "直接用期望的线性性拆分，**完全不需要独立性**",
        formula: "$E(aX+bY+c)=aE(X)+bE(Y)+c$"
      },
      {
        kw: "看到「给 $X$ 的分布律/密度，求 $E(g(X))$（如 $E(X^2), E(e^X)$ 或收益期望）」",
        action: "不求 $g(X)$ 的分布，直接用原分布加权求和或分段积分",
        formula: "$E[g(X)]=\\sum_k g(x_k)p_k \\text{ 或 } \\int_{-\\infty}^{+\\infty} g(x)f(x)\\,\\mathrm{d}x$"
      },
      {
        kw: "看到「$X,Y$ 相互独立，求 $E(XY)$」",
        action: "直接拆成两个期望相乘（注意：逆命题不成立）",
        formula: "$E(XY)=E(X)E(Y)$"
      },
      {
        kw: "看到「求最佳进货量/备货量 $y$ 使平均收益 $E(Z)$ 最大」",
        action: "先写分段收益函数 $g(X)$，积分求 $E(Z)$ 关于 $y$ 的表达式，再令 $\\dfrac{\\mathrm{d}E(Z)}{\\mathrm{d}y}=0$",
        formula: "$E(Z)=\\int g(x)f(x)\\,\\mathrm{d}x,\\quad \\dfrac{\\mathrm{d}E(Z)}{\\mathrm{d}y}=0$"
      },
      {
        kw: "看到「含未知系数 $a,b,c$ 的密度，已知 $E(X), D(X)$ 求系数」",
        action: "列三方程：归一化 $\\int f=1$、期望 $\\int xf=E(X)$、二阶矩 $\\int x^2f=D(X)+[E(X)]^2$",
        formula: "$\\int f=1,\\quad \\int xf=E(X),\\quad \\int x^2f=D(X)+[E(X)]^2$"
      }
    ],
    definition: "设 $X$ 为随机变量（老真题中也常记作 $\\xi$）。\n\n<b>1. 数学期望的定义</b>：\n• <b>离散型</b>：设 $P\\{X=x_k\\}=p_k\\ (k=1,2,\\dots)$，若级数 $\\sum_{k=1}^{\\infty} |x_k|p_k<+\\infty$（绝对收敛），则称 $E(X)=\\sum_{k=1}^{\\infty} x_k p_k$ 为 $X$ 的<b>数学期望</b>（简称期望或均值）；\n• <b>连续型</b>：设密度为 $f(x)$，若积分 $\\int_{-\\infty}^{+\\infty} |x|f(x)\\,\\mathrm{d}x<+\\infty$（绝对收敛），则称 $E(X)=\\int_{-\\infty}^{+\\infty} x f(x)\\,\\mathrm{d}x$ 为 $X$ 的数学期望。\n\n<b>2. 随机变量函数的期望</b>：设 $Y=g(X)$，在绝对收敛前提下，\n$$E[g(X)]=\\sum_k g(x_k)p_k\\quad(\\text{离散型}),\\qquad E[g(X)]=\\int_{-\\infty}^{+\\infty} g(x)f(x)\\,\\mathrm{d}x\\quad(\\text{连续型}).$$\n二维情形：$E[g(X,Y)]=\\sum_i\\sum_j g(x_i,y_j)p_{ij}$ 或 $\\iint_{\\mathbb{R}^2} g(x,y)f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y$。\n\n<b>3. 期望的四大性质</b>：\n（1）$E(C)=C$（常数的期望是其自身）；\n（2）$E(aX+b)=aE(X)+b$；\n（3）<b>线性可加性</b>：$E(X+Y)=E(X)+E(Y)$，推广 $E\\left(\\sum_{i=1}^n a_i X_i\\right)=\\sum_{i=1}^n a_i E(X_i)$，<b>不要求相互独立</b>；\n（4）若 $X,Y$ <b>相互独立</b>，则 $E(XY)=E(X)E(Y)$（反之不必然成立）。",
    formulas: [
      {
        tex: "$E(X)=\\sum_{k} x_k p_k \\quad\\text{（离散）},\\qquad E(X)=\\int_{-\\infty}^{+\\infty} x f(x)\\,\\mathrm{d}x \\quad\\text{（连续）}$",
        pre: "数学期望基本定义（需绝对收敛）",
        note: "离散看分布律加权求和，连续在密度非零的支撑区间上积分。"
      },
      {
        tex: "$E[g(X)]=\\sum_{k} g(x_k) p_k \\quad\\text{或}\\quad \\int_{-\\infty}^{+\\infty} g(x)f(x)\\,\\mathrm{d}x$",
        pre: "一维随机变量函数的期望",
        note: "<b>无需先求 $g(X)$ 的分布</b>，直接代进原分布算；算 $E(X^2)$、$E(e^X)$、利润期望都靠它。"
      },
      {
        tex: "$E(aX+bY+c)=aE(X)+bE(Y)+c$",
        pre: "期望的线性性（全场最省力公式）",
        note: "<b>不需要 $X,Y$ 独立</b>；常数项 $c$ 原样保留，别丢掉。"
      },
      {
        tex: "$X\\perp Y \\Rightarrow E(XY)=E(X)E(Y)$",
        pre: "独立随机变量乘积的期望",
        note: "<b>单向箭头</b>！$E(XY)=E(X)E(Y)$ 只能推出 $X,Y$ 不相关，推不出独立。"
      },
      {
        tex: "$E(X):\\ B(1,p)\\to p,\\ B(n,p)\\to np,\\ P(\\lambda)\\to \\lambda,\\ G(p)\\to \\dfrac{1}{p},\\ H(N,M,n)\\to \\dfrac{nM}{N}$",
        pre: "五大常见离散分布期望速背",
        note: "本校课件中几何分布 $G(p)$ 指首次成功所需试验次数，故 $E(X)=1/p$。"
      },
      {
        tex: "$E(X):\\ U(a,b)\\to \\dfrac{a+b}{2},\\quad E(\\lambda)\\to \\dfrac{1}{\\lambda},\\quad N(\\mu,\\sigma^2)\\to \\mu$",
        pre: "三大常见连续分布期望速背",
        note: "<b>高危</b>：本校课件指数分布默认率参数 $f(x)=\\lambda e^{-\\lambda x}\\Rightarrow E(X)=1/\\lambda$；若卷面写成尺度参数 $f(x)=\\frac{1}{\\theta}e^{-x/\\theta}$，则 $E(X)=\\theta$，务必先看密度式！"
      },
      {
        tex: "$E(X^2)=\\sum_k x_k^2 p_k \\quad\\text{或}\\quad \\int_{-\\infty}^{+\\infty} x^2 f(x)\\,\\mathrm{d}x$",
        pre: "二阶原点矩（联动 4.2 算方差）",
        note: "由 $D(X)=E(X^2)-[E(X)]^2$ 知 $E(X^2)=D(X)+[E(X)]^2$，正态时 $E(X^2)=\\mu^2+\\sigma^2$。"
      }
    ],
    mnemonics: [
      "**「离散求和、连续积分，求函数期望别绕弯」**：直接把 $x$ 换成 $g(x)$ 放进原分布，不求新分布。",
      "**「期望线性不用独立，常数直接跟着走」**：$E(aX+bY+c)=aE(X)+bE(Y)+c$，随时放心拆。",
      "**「泊松 $\\lambda$ 均匀中点，指数先看密度再倒数」**：先看清指数密度是 $\\lambda e^{-\\lambda x}$ 还是 $\\frac{1}{\\theta}e^{-x/\\theta}$，再写 $E(X)$。"
    ],
    sop: [
      "**① 认分布类型**：常见分布直接查背熟的表（注意指数分布参数化）；陌生分布律用求和，陌生密度用积分。",
      "**② 先拆线性结构**：遇到 $E(3X^2+5)$ 或 $E(2X-3Y+1)$，先用线性性拆成基本期望，别整体硬算。",
      "**③ 划清支撑区间**：连续型积分只对 $f(x)>0$ 的区间积；分段密度或分段函数 $g(x)$ 要分段拆积分。",
      "**④ 逆求参数联立方程**：三个未知系数就列三个方程（归一、$E(X)$、$E(X^2)=D(X)+[E(X)]^2$ 或给定区间概率）。",
      "**⑤ 常识范围验算**：期望必须落在随机变量取值的最小与最大值之间（如 $U(a,b)$ 期望必在区间中点），超界必算错。"
    ],
    examples: [
      {
        stem: "若随机变量 $\\xi$ 的数学期望 $E(\\xi)=5$，则 $E(3\\xi+2)=$ ______。（2017-18 A 卷填空第 9 题）",
        hint: "直接套期望线性性 $E(a\\xi+b)=aE(\\xi)+b$。",
        steps: [
          "**第一步：拆开线性结构。** 由期望的线性性质得 $E(3\\xi+2)=3E(\\xi)+2$。",
          "**第二步：代入数值。** 将 $E(\\xi)=5$ 代入：$3\\times 5+2=17$。"
        ],
        solution: "由期望的线性性：$E(3\\xi+2)=3E(\\xi)+2=3\\times 5+2=17$。",
        answer: "$17$"
      },
      {
        stem: "设随机变量 $\\xi$ 的概率分布为 <table class='cheat' style='min-width:0'><thead><tr><th>$\\xi$</th><th>$-2$</th><th>$0$</th><th>$2$</th></tr></thead><tbody><tr><td>$P$</td><td>$0.4$</td><td>$0.3$</td><td>$0.3$</td></tr></tbody></table> 求（1）$E(\\xi)$；（2）$E(3\\xi^2+5)$；（3）$D(\\xi)$。（2022-23 D 卷计算题）",
        hint: "（2）用线性性拆成 $3E(\\xi^2)+5$，直接用 $\\xi$ 的分布律算 $E(\\xi^2)$；（3）用 $D(\\xi)=E(\\xi^2)-[E(\\xi)]^2$。",
        steps: [
          "**第一步：验证概率和为 1 并求 $E(\\xi)$。** $0.4+0.3+0.3=1$；$$E(\\xi)=(-2)\\times 0.4+0\\times 0.3+2\\times 0.3=-0.8+0+0.6=-0.2.$$",
          "**第二步：直接用原分布律求 $E(\\xi^2)$。** $$E(\\xi^2)=(-2)^2\\times 0.4+0^2\\times 0.3+2^2\\times 0.3=4\\times 0.4+0+4\\times 0.3=1.6+1.2=2.8.$$",
          "**第三步：由线性性求 $E(3\\xi^2+5)$。** $$E(3\\xi^2+5)=3E(\\xi^2)+5=3\\times 2.8+5=8.4+5=13.4.$$",
          "**第四步：由方差实战公式求 $D(\\xi)$。** $$D(\\xi)=E(\\xi^2)-[E(\\xi)]^2=2.8-(-0.2)^2=2.8-0.04=2.76.$$"
        ],
        solution: "（1）$E(\\xi)=-0.2$；（2）$E(3\\xi^2+5)=3\\times 2.8+5=13.4$；（3）$D(\\xi)=2.8-(-0.2)^2=2.76$。",
        answer: "（1）$-0.2$；（2）$13.4$；（3）$2.76$"
      },
      {
        stem: "设连续型随机变量 $\\xi$ 的概率密度为 $$f(x)=\\begin{cases} ax^2+bx+c, & 0<x<1, \\\\ 0, & \\text{其它}. \\end{cases}$$ 已知 $E(\\xi)=\\dfrac{1}{2}$，$D(\\xi)=\\dfrac{3}{20}$，求系数 $a,b,c$。（2017-18 A 卷计算题）",
        hint: "三个未知数需要三个方程：归一化、一阶矩 $E(\\xi)$、二阶矩 $E(\\xi^2)=D(\\xi)+[E(\\xi)]^2$。",
        steps: [
          "**第一步：由归一化条件列方程 ①。** $$\\int_0^1 (ax^2+bx+c)\\,\\mathrm{d}x=\\left[\\frac{a}{3}x^3+\\frac{b}{2}x^2+cx\\right]_0^1=\\frac{a}{3}+\\frac{b}{2}+c=1.$$ 两边同乘 $6$ 得：$2a+3b+6c=6$ ①。",
          "**第二步：由数学期望列方程 ②。** $$E(\\xi)=\\int_0^1 x(ax^2+bx+c)\\,\\mathrm{d}x=\\left[\\frac{a}{4}x^4+\\frac{b}{3}x^3+\\frac{c}{2}x^2\\right]_0^1=\\frac{a}{4}+\\frac{b}{3}+\\frac{c}{2}=\\frac{1}{2}.$$ 两边同乘 $12$ 得：$3a+4b+6c=6$ ②。",
          "**第三步：把方差转化为二阶原点矩列方程 ③。** $$E(\\xi^2)=D(\\xi)+[E(\\xi)]^2=\\frac{3}{20}+\\left(\\frac{1}{2}\\right)^2=\\frac{3}{20}+\\frac{5}{20}=\\frac{8}{20}=\\frac{2}{5}.$$ 又 $$E(\\xi^2)=\\int_0^1 x^2(ax^2+bx+c)\\,\\mathrm{d}x=\\left[\\frac{a}{5}x^5+\\frac{b}{4}x^4+\\frac{c}{3}x^3\\right]_0^1=\\frac{a}{5}+\\frac{b}{4}+\\frac{c}{3}=\\frac{2}{5}.$$ 两边同乘 $60$ 得：$12a+15b+20c=24$ ③。",
          "**第四步：消元求解三元一次方程组。** 由 ②$-$① 得 $a+b=0\\Rightarrow b=-a$；代入 ① 得 $2a-3a+6c=6\\Rightarrow c=1+\\dfrac{a}{6}$；将 $b,c$ 代入 ③：$$12a-15a+20\\left(1+\\frac{a}{6}\\right)=24\\Rightarrow -3a+\\frac{10}{3}a=4\\Rightarrow \\frac{1}{3}a=4\\Rightarrow a=12.$$ 回代得 $b=-12$，$c=1+\\dfrac{12}{6}=3$。",
          "**第五步：非负性复核。** $f(x)=12x^2-12x+3=3(2x-1)^2\\ge 0$ 在 $(0,1)$ 恒成立，解合法。"
        ],
        solution: "联立归一化、期望与二阶矩三方程 $2a+3b+6c=6$、$3a+4b+6c=6$、$12a+15b+20c=24$，消元解得 $a=12,\\ b=-12,\\ c=3$。",
        answer: "$a=12,\\ b=-12,\\ c=3$"
      },
      {
        stem: "【本校课件 `4-1-3` 经典决策例题】国际市场对某种商品的需求量 $X\\sim U[2000,4000]$（吨）。每售出 $1$ 吨可获利 $3$ 万美元，售不出而积压的商品每吨每年需仓储费 $1$ 万美元。问应组织多少货源 $y$（$2000\\le y\\le 4000$），才能使平均收益最大？",
        hint: "按 $X<y$（滞销）与 $X\\ge y$（售罄）分段写出收益函数 $Z=g(X)$，直接积分算 $E(Z)$ 再求导。",
        steps: [
          "**第一步：写出分段收益函数 $Z=g(X)$。** 当 $2000\\le X<y$ 时，售出 $X$ 吨赚 $3X$、积压 $(y-X)$ 吨亏 $1\\cdot(y-X)$，净收益 $3X-(y-X)=4X-y$；当 $y\\le X\\le 4000$ 时全部售罄，净收益 $3y$。即 $$Z=g(X)=\\begin{cases} 4X-y, & 2000\\le X<y, \\\\ 3y, & y\\le X\\le 4000. \\end{cases}$$",
          "**第二步：直接按原密度 $f(x)=\\dfrac{1}{2000}$ 分段积分求 $E(Z)$。** $$E(Z)=\\frac{1}{2000}\\left[\\int_{2000}^{y}(4x-y)\\,\\mathrm{d}x+\\int_{y}^{4000}3y\\,\\mathrm{d}x\\right].$$",
          "**第三步：逐段算出积分。** 第一段：$\\left[2x^2-yx\\right]_{2000}^{y}=(2y^2-y^2)-(8000000-2000y)=y^2+2000y-8000000$；第二段：$3y(4000-y)=12000y-3y^2$。相加得 $-2y^2+14000y-8000000$，除以 $2000$ 得：$$E(Z)=-\\frac{y^2}{1000}+7y-4000.$$",
          "**第四步：求导找最大值。** 令 $\\dfrac{\\mathrm{d}E(Z)}{\\mathrm{d}y}=-\\dfrac{y}{500}+7=0$，解得唯一驻点 $y_0=3500$（在 $[2000,4000]$ 内）。又二阶导 $\\dfrac{\\mathrm{d}^2 E(Z)}{\\mathrm{d}y^2}=-\\dfrac{1}{500}<0$，故 $y=3500$ 吨时平均收益最大，为 $-\\dfrac{3500^2}{1000}+7\\times 3500-4000=8250$ 万美元。"
        ],
        solution: "由分段函数期望得 $E(Z)=-\\dfrac{y^2}{1000}+7y-4000$，求导令为 $0$ 得 $y=3500$ 吨时平均收益最大（$8250$ 万美元）。",
        answer: "组织 $3500$ 吨货源最佳（最大平均收益 $8250$ 万美元）"
      }
    ],
    pitfalls: [
      "**把 $E(X^2)$ 当成 $[E(X)]^2$**：一般地 $E[g(X)]\\ne g(E(X))$（如 $E(X^2)\\ne[E(X)]^2$、$E(1/X)\\ne 1/E(X)$），$E(X^2)-[E(X)]^2=D(X)$。",
      "**以为期望的线性性需要独立**：$E(aX+bY+c)=aE(X)+bE(Y)+c$ **永远不需要独立**；只有 $E(XY)=E(X)E(Y)$ 和 $D(X+Y)=D(X)+D(Y)$ 才需要独立（或不相关）。",
      "**指数分布参数看反**：本校课件默认率参数 $f(x)=\\lambda e^{-\\lambda x}\\Rightarrow E(X)=1/\\lambda$；若题目写成 $f(x)=\\frac{1}{\\theta}e^{-x/\\theta}$，则 $E(X)=\\theta$，千万别背反。",
      "**把期望当成概率或必能取到的值**：期望可以大于 $1$、可以为负，也可以不在取值集合里（如骰子期望 $3.5$）。",
      "**连续型积分上下限写错**：只在 $f(x)>0$ 的支撑区间积分，分段密度务必按分段点拆开。",
      "**忘记期望存在前提**：定义要求绝对收敛（$E|X|<+\\infty$），柯西分布没有期望。"
    ],
    quiz: [
      {
        q: "$E(a\\xi+b\\eta+c)=aE(\\xi)+bE(\\eta)+c$ 成立<b>不需要</b> $\\xi$ 与 $\\eta$ 相互独立。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "期望的线性性对任意存在期望的随机变量都成立；方差加法与乘积期望才需要独立或不相关条件。",
        kind: "期望线性性"
      },
      {
        q: "若 $E(\\xi)=5$，则 $E(3\\xi+2)=$ ______。",
        type: "fill",
        answer: "17",
        explain: "$E(3\\xi+2)=3E(\\xi)+2=3\\times 5+2=17$。（2017-18 A 卷填空第 9 题）",
        kind: "期望线性性"
      },
      {
        q: "离散型随机变量的数学期望一定落在它的取值集合里。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "B",
        explain: "期望是加权平均值，未必在取值集合内。例如掷均匀骰子取值为 $1,2,3,4,5,6$，期望是 $3.5$。",
        kind: "期望含义"
      },
      {
        q: "连续型随机变量 $X$ 的概率密度为 $f(x)$，则其数学期望 $E(X)=$（　）。",
        type: "single",
        options: [
          "$\\int_{-\\infty}^{+\\infty} x f(x)\\,\\mathrm{d}x$",
          "$\\int_{-\\infty}^{+\\infty} f(x)\\,\\mathrm{d}x$",
          "$\\sum_k x_k p_k$",
          "$\\int_{-\\infty}^{+\\infty} x^2 f(x)\\,\\mathrm{d}x$"
        ],
        answer: "A",
        explain: "连续型期望是「取值 $x$ × 密度 $f(x)$」在全实数轴（实际为支撑区间）上的积分；B 恒为 $1$，C 是离散型，D 是二阶原点矩。",
        kind: "期望定义"
      },
      {
        q: "已知随机变量 $X$ 服从参数为 $\\lambda=2$ 的指数分布（密度 $f(x)=2e^{-2x},\\ x>0$），则 $E(X)=$（　）。",
        type: "single",
        options: [
          "$2$",
          "$\\dfrac{1}{2}$",
          "$\\dfrac{1}{4}$",
          "$4$"
        ],
        answer: "B",
        explain: "率参数指数分布 $E(\\lambda)$ 的期望为 $E(X)=1/\\lambda=1/2$，方差为 $1/\\lambda^2=1/4$。",
        kind: "常见分布期望"
      }
    ],
    examIds: [
      "A1718-19",
      "A1718-26",
      "B1718-18",
      "B1718-25",
      "D2223-22",
      "D2324-8",
      "P1819-8",
      "Q1819-8",
      "Q1819-17",
      "Q1819-26",
      "P2223A-17",
      "PBANK-23",
      "PBANK-45",
      "PBANK-63",
      "PBANK-88"
    ]
  };

  S["4.2"] = {
    id: "4.2",
    title: "方差",
    heat: "🔥",
    tier: "must",
    badgeLabel: "必考",
    freq: 15,
    chapter: "ch4",
    hasCourseware: true,
    filled: true,
    errata: [
      "本校课件 `4-2-2` 第 12 页方差总表中，0-1 分布与二项分布的方差列误印为 $p$ 与 $np$，正确值应为 $pq$ 与 $npq$（以正文推导为准）。"
    ],
    intuition: [
      "**方差 = 数据的「波动/离散程度」**（物理上相当于转动惯量）。两位射手平均环数（期望）都是 $8$ 环，但甲每次都在 $7\\sim 9$ 环、乙忽高忽低在 $5\\sim 10$ 环，甲的方差更小、更稳定。",
      "**实战首选计算公式 $D(X)=E(X^2)-[E(X)]^2$，千万别傻傻展开平方积分！** 先算二阶原点矩 $E(X^2)$，再减去均值的平方，省去大量展开化简，也更不容易出错。",
      "**「均方差」就是标准差 $\\sigma=\\sqrt{D(X)}$，不是方差！** 本校课件和真题高频出现「均方差为 $0.05$」，意思是 $\\sigma=0.05$，代入方差公式前一定要先平方成 $\\sigma^2=0.05^2$。",
      "**平移不改波动，缩放放大平方倍**：给每个数据统一加 $b$，数据只是整体挪位置，波动不变，所以 $D(X+b)=D(X)$；乘以 $a$ 后，平方偏差放大 $a^2$ 倍，所以 $D(aX+b)=a^2 D(X)$——哪怕 $a$ 是负号，平方后也变正！",
      "**独立时，无论相加还是相减，方差都直接相加！** 只要 $X,Y$ 相互独立，$D(X-Y)=D(X)+(-1)^2 D(Y)=D(X)+D(Y)$，减号千万不能带进方差里变成减方差。"
    ],
    triggers: [
      {
        kw: "看到「已知 $E(X), D(X)$ 求 $E(X^2)$」或「已知 $E(X), E(X^2)$ 求 $D(X)$」",
        action: "正用或逆用方差实战公式，一步出答案",
        formula: "$D(X)=E(X^2)-[E(X)]^2 \\iff E(X^2)=D(X)+[E(X)]^2$"
      },
      {
        kw: "看到「$X,Y$ 相互独立，求 $D(aX\\pm bY+c)$」",
        action: "常数 $c$ 归零，系数全部平方后**相加**（减号平方后也是加号！）",
        formula: "$D(aX\\pm bY+c)=a^2D(X)+b^2D(Y)$"
      },
      {
        kw: "看到「未说明独立（或给了相关系数 $\\rho$），求 $D(aX\\pm bY)$」",
        action: "必须带交叉协方差项，符号与原式一致",
        formula: "$D(aX\\pm bY)=a^2D(X)+b^2D(Y)\\pm 2ab\\,\\mathrm{Cov}(X,Y)$"
      },
      {
        kw: "看到「正态分布 $N(\\mu,\\sigma^2)$」或「均方差为 $\\sigma$」",
        action: "第二个参数就是方差 $\\sigma^2$；遇到「均方差」先平方再当方差用",
        formula: "$X\\sim N(\\mu,\\sigma^2)\\Rightarrow D(X)=\\sigma^2,\\quad \\sigma=\\sqrt{D(X)}$"
      },
      {
        kw: "看到「独立正态变量之差 $Y-X>0$（如活塞能否装入气缸）」",
        action: "独立正态线性组合仍正态：均值相减、方差相加，再标准化查 $\\Phi$ 表",
        formula: "$Z=Y-X\\sim N(\\mu_Y-\\mu_X,\\ \\sigma_Y^2+\\sigma_X^2)$"
      }
    ],
    definition: "设 $X$ 为随机变量且 $E(X)$ 存在，若 $E\\{[X-E(X)]^2\\}$ 存在，则称\n$$D(X)=E\\{[X-E(X)]^2\\}=E(X^2)-[E(X)]^2$$\n为 $X$ 的<b>方差</b>（也记作 $\\sigma^2$），称 $\\sigma=\\sqrt{D(X)}$ 为 $X$ 的<b>标准差</b>（本校课件亦称<b>均方差</b>）。\n\n<b>方差的六条核心性质</b>（对齐本校课件 `4-2-3`）：\n（1）$D(C)=0$（常数的方差为 $0$）；\n（2）$D(aX+b)=a^2 D(X)$（常数 $b$ 不影响方差，系数 $a$ 平方）；\n（3）一般情形：$D(X\\pm Y)=D(X)+D(Y)\\pm 2\\,\\mathrm{Cov}(X,Y)$；\n（4）当 $X,Y$ <b>相互独立</b>（或不相关）时：$D(X\\pm Y)=D(X)+D(Y)$；推广 $D\\left(\\sum_{i=1}^n a_i X_i\\right)=\\sum_{i=1}^n a_i^2 D(X_i)$；\n（5）$D(X)\\ge 0$，且 $D(X)=0\\iff P\\{X=C\\}=1$（几乎必然为常数，且 $C=E(X)$）；\n（6）最小二乘性质：对任意常数 $C$，恒有 $D(X)\\le E[(X-C)^2]$，当且仅当 $C=E(X)$ 时取等号。\n\n<b>标准化随机变量</b>：当 $D(X)>0$ 时，令 $X^*=\\dfrac{X-E(X)}{\\sqrt{D(X)}}$，则 $E(X^*)=0,\\ D(X^*)=1$。",
    formulas: [
      {
        tex: "$D(X)=E(X^2)-[E(X)]^2 \\quad\\Longleftrightarrow\\quad E(X^2)=D(X)+[E(X)]^2$",
        pre: "方差实战计算与逆用公式（必背首选）",
        note: "求方差永远先算 $E(X)$ 和 $E(X^2)$ 再相减；反过来给 $E,D$ 求 $E(X^2)$ 也直接代。"
      },
      {
        tex: "$D(aX+b)=a^2 D(X),\\qquad D(C)=0$",
        pre: "线性变换的方差",
        note: "加减常数 $b$ 彻底消失，系数 $a$ 平方（负号平方后变正）。"
      },
      {
        tex: "$D(aX\\pm bY+c)=a^2 D(X)+b^2 D(Y)\\pm 2ab\\,\\mathrm{Cov}(X,Y)$",
        pre: "一般线性组合方差公式",
        note: "若 $X,Y$ 相互独立（或不相关），则 $\\mathrm{Cov}(X,Y)=0$，退化为 $a^2D(X)+b^2D(Y)$。"
      },
      {
        tex: "$X^*=\\dfrac{X-E(X)}{\\sqrt{D(X)}},\\qquad E(X^*)=0,\\quad D(X^*)=1$",
        pre: "标准化随机变量",
        note: "正态分布时 $X^*=\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)$，是第 5 章大题标准化的直接基础。"
      },
      {
        tex: "$D(X):\\ B(1,p)\\to pq,\\ B(n,p)\\to npq,\\ P(\\lambda)\\to \\lambda,\\ G(p)\\to \\dfrac{q}{p^2},\\ H(N,M,n)\\to n\\dfrac{M}{N}\\left(1-\\dfrac{M}{N}\\right)\\dfrac{N-n}{N-1}$",
        pre: "五大常见离散分布方差速背（已订正课件勘误）",
        note: "记住 $q=1-p$；0-1 与二项方差是 $pq$ 与 $npq$（非课件总表误印的 $p,np$）；泊松分布期望方差皆为 $\\lambda$。"
      },
      {
        tex: "$D(X):\\ U(a,b)\\to \\dfrac{(b-a)^2}{12},\\quad E(\\lambda)\\to \\dfrac{1}{\\lambda^2},\\quad N(\\mu,\\sigma^2)\\to \\sigma^2$",
        pre: "三大常见连续分布方差速背",
        note: "均匀分布「区间长平方除以 $12$」；指数分布率参数时方差为 $1/\\lambda^2$，尺度参数 $\\theta$ 时为 $\\theta^2$。"
      }
    ],
    mnemonics: [
      "**「二阶矩减均方」**：$D(X)=E(X^2)-[E(X)]^2$，正用求方差、逆用求 $E(X^2)$。",
      "**「加常数归零，乘系数平方，独立减法也相加」**：$D(aX-bY+c)=a^2D(X)+b^2D(Y)$，选填 3 秒杀。",
      "**「均方差即标准差，代入公式先平方」**：看到「均方差」三个字，立刻写 $\\sigma$ 并平方得 $D(X)=\\sigma^2$。"
    ],
    sop: [
      "**① 拆线性式**：看到 $D(aX\\pm bY+c)$，先去常数 $c$、把系数平方，再看题干是否给「独立」或「不相关」以决定是否保留 $\\pm 2ab\\,\\mathrm{Cov}(X,Y)$。",
      "**② 查常见分布表**：$N(\\mu,\\sigma^2)$ 直接读第二个参数 $\\sigma^2$（别再平方也别漏平方）；$E(\\lambda)$ 看清密度式读 $1/\\lambda^2$；$U(a,b)$ 用 $(b-a)^2/12$。",
      "**③ 陌生分布用「二阶矩减均方」**：先算 $E(X)$，再算 $E(X^2)$，最后 $D(X)=E(X^2)-[E(X)]^2$。",
      "**④ 函数方差不求新分布**：求 $D(g(X))$ 只需用原分布算 $E[g(X)]$ 与 $E[g(X)^2]$，再相减。",
      "**⑤ 非负性验算**：方差绝不可能为负；若算出负数，多半是把 $[E(X)]^2$ 和 $E(X^2)$ 写反或积分漏系数。"
    ],
    examples: [
      {
        stem: "若 $X\\sim N(-1,3)$，$Y\\sim N(1,2)$ 且 $X$、$Y$ 相互独立，则 $D(2X-3Y)=$ ______。（2022-23 D 卷填空第 9 题）",
        hint: "正态分布第二个参数直接是方差；独立时线性组合的方差把系数平方后相加。",
        steps: [
          "**第一步：读出两方差。** $X\\sim N(-1,3)\\Rightarrow D(X)=3$；$Y\\sim N(1,2)\\Rightarrow D(Y)=2$（注意第二个参数已经是方差，不要再平方！）。",
          "**第二步：套独立线性组合方差公式。** $$D(2X-3Y)=2^2 D(X)+(-3)^2 D(Y)=4\\times 3+9\\times 2=12+18=30.$$"
        ],
        solution: "因 $X,Y$ 相互独立，$D(2X-3Y)=2^2D(X)+(-3)^2D(Y)=4\\times 3+9\\times 2=30$。",
        answer: "$30$"
      },
      {
        stem: "若 $\\xi\\sim N(2,4)$，$\\eta\\sim E(2)$ 且 $\\xi,\\eta$ 相互独立，则 $E(3\\xi-2\\eta)=$ ______，$D(3\\xi-2\\eta)=$ ______。（2017-18 B 卷填空第 8 题）",
        hint: "本校课件指数分布 $E(2)$ 表示率参数 $\\lambda=2$，故 $E(\\eta)=1/2,\\ D(\\eta)=1/4$。",
        steps: [
          "**第一步：查两分布的期望与方差。** $\\xi\\sim N(2,4)\\Rightarrow E(\\xi)=2,\\ D(\\xi)=4$；$\\eta\\sim E(2)\\Rightarrow E(\\eta)=\\dfrac{1}{2},\\ D(\\eta)=\\dfrac{1}{2^2}=\\dfrac{1}{4}$。",
          "**第二步：算期望（线性性）。** $$E(3\\xi-2\\eta)=3E(\\xi)-2E(\\eta)=3\\times 2-2\\times \\frac{1}{2}=6-1=5.$$",
          "**第三步：算方差（独立 + 系数平方相加）。** $$D(3\\xi-2\\eta)=3^2 D(\\xi)+(-2)^2 D(\\eta)=9\\times 4+4\\times \\frac{1}{4}=36+1=37.$$"
        ],
        solution: "$E(3\\xi-2\\eta)=3\\times 2-2\\times \\dfrac{1}{2}=5$；$D(3\\xi-2\\eta)=9\\times 4+4\\times \\dfrac{1}{4}=37$。",
        answer: "$5$；$37$"
      },
      {
        stem: "设随机变量 $X$ 与 $Y$ 相互独立，$Z=X-2Y+2$，则 $D(Z)=$（　）。（2025-26 A 卷选择第 10 题）",
        hint: "把 $Z$ 写成 $1\\cdot X+(-2)\\cdot Y+2$，常数项归零，系数平方相加。",
        steps: [
          "**第一步：去常数、平方系数。** 由 $X,Y$ 相互独立得：$$D(Z)=D(X-2Y+2)=1^2 D(X)+(-2)^2 D(Y)=D(X)+4D(Y).$$",
          "**第二步：对照排除陷阱项。** 凡保留 $+2$ 或出现减号的选项均错，故选 D。"
        ],
        solution: "常数 $+2$ 对方差无影响，系数 $-2$ 平方后为 $4$，故 $D(Z)=D(X)+4D(Y)$，选 D。",
        answer: "D（$D(X)+4D(Y)$）"
      },
      {
        stem: "【本校课件 `4-2-3` 例 3】设连续型随机变量 $X$ 的概率密度为 $$f(x)=\\begin{cases} ax, & 0\\le x<2, \\\\ cx+b, & 2\\le x\\le 4, \\\\ 0, & \\text{其它}. \\end{cases}$$ 已知 $E(X)=2$，$P\\{1<X<3\\}=\\dfrac{3}{4}$。（1）求常数 $a,b,c$；（2）求 $Y=e^X$ 的期望与方差。",
        hint: "（1）联立归一化、期望与区间概率三方程；（2）不求 $Y$ 的分布，直接用原密度分段分部积分求 $E(e^X)$ 与 $E(e^{2X})$。",
        steps: [
          "**第一步：列归一化方程 ①。** $$\\int_0^2 ax\\,\\mathrm{d}x+\\int_2^4 (cx+b)\\,\\mathrm{d}x=\\left[\\frac{a}{2}x^2\\right]_0^2+\\left[\\frac{c}{2}x^2+bx\\right]_2^4=2a+(8c+4b-2c-2b)=2a+6c+2b=1.$$",
          "**第二步：列期望方程 ② 与区间概率方程 ③。** $$E(X)=\\int_0^2 ax^2\\,\\mathrm{d}x+\\int_2^4(cx^2+bx)\\,\\mathrm{d}x=\\frac{8}{3}a+\\frac{56}{3}c+6b=2\\quad\\text{②},$$ $$P\\{1<X<3\\}=\\int_1^2 ax\\,\\mathrm{d}x+\\int_2^3(cx+b)\\,\\mathrm{d}x=\\frac{3}{2}a+\\frac{5}{2}c+b=\\frac{3}{4}\\quad\\text{③}.$$",
          "**第三步：解三元一次方程组。** $2\\times$③$-$① 得 $a-c=\\dfrac{1}{2}\\Rightarrow c=a-\\dfrac{1}{2}$；代入 ① 得 $2b=1-2a-6(a-\\frac{1}{2})=4-8a\\Rightarrow b=2-4a$；代入 ② 得 $\\dfrac{8}{3}a+\\dfrac{56}{3}(a-\\dfrac{1}{2})+6(2-4a)=2\\Rightarrow -\\dfrac{8}{3}a+\\dfrac{8}{3}=2\\Rightarrow a=\\dfrac{1}{4}$，从而 $c=-\\dfrac{1}{4},\\ b=1$。",
          "**第四步：分部积分求 $E(e^X)$（用 $\\int xe^x\\,\\mathrm{d}x=(x-1)e^x$）。** $$E(e^X)=\\int_0^2 \\frac{x}{4}e^x\\,\\mathrm{d}x+\\int_2^4\\left(1-\\frac{x}{4}\\right)e^x\\,\\mathrm{d}x=\\frac{1}{4}\\left[(x-1)e^x\\right]_0^2+\\left[e^x\\right]_2^4-\\frac{1}{4}\\left[(x-1)e^x\\right]_2^4$$ $$=\\frac{e^2+1}{4}+(e^4-e^2)-\\frac{3e^4-e^2}{4}=\\frac{e^4-2e^2+1}{4}=\\frac{(e^2-1)^2}{4}.$$",
          "**第五步：分部积分求 $E(e^{2X})$（用 $\\int xe^{2x}\\,\\mathrm{d}x=\\dfrac{2x-1}{4}e^{2x}$）。** $$E(e^{2X})=\\int_0^2 \\frac{x}{4}e^{2x}\\,\\mathrm{d}x+\\int_2^4\\left(1-\\frac{x}{4}\\right)e^{2x}\\,\\mathrm{d}x=\\frac{3e^4+1}{16}+\\frac{8e^8-8e^4}{16}-\\frac{7e^8-3e^4}{16}=\\frac{e^8-2e^4+1}{16}=\\frac{(e^4-1)^2}{16}.$$",
          "**第六步：算 $D(e^X)$。** 利用 $e^4-1=(e^2-1)(e^2+1)$ 提公因式：$$D(e^X)=E(e^{2X})-[E(e^X)]^2=\\frac{(e^2-1)^2\\left[(e^2+1)^2-(e^2-1)^2\\right]}{16}=\\frac{(e^2-1)^2\\cdot 4e^2}{16}=\\frac{e^2}{4}(e^2-1)^2.$$"
        ],
        solution: "（1）$a=\\dfrac{1}{4},\\ b=1,\\ c=-\\dfrac{1}{4}$；（2）$E(e^X)=\\dfrac{(e^2-1)^2}{4}$，$D(e^X)=\\dfrac{e^2}{4}(e^2-1)^2$。",
        answer: "（1）$a=\\dfrac{1}{4},\\ b=1,\\ c=-\\dfrac{1}{4}$；（2）$E(e^X)=\\dfrac{(e^2-1)^2}{4},\\ D(e^X)=\\dfrac{e^2}{4}(e^2-1)^2$"
      },
      {
        stem: "【本校课件 `4-2-3` 例 1（独立正态差 + 标准化）】某型号活塞直径 $X\\sim N(22.40,\\ 0.03^2)$，气缸直径 $Y\\sim N(22.50,\\ 0.04^2)$（单位：cm），$X$ 与 $Y$ 相互独立。任取一只活塞与气缸，求活塞能装入气缸的概率（已知 $\\Phi(2)=0.9772$）。",
        hint: "能装入 $\\iff X<Y\\iff Z=Y-X>0$，独立正态之差仍服从正态分布。",
        steps: [
          "**第一步：转化事件并构造新变量。** 活塞能装入气缸等价于 $X<Y$，即 $Z=Y-X>0$。",
          "**第二步：求 $Z$ 的分布。** 因 $X,Y$ 独立且均服从正态分布，故 $Z=Y-X$ 仍服从正态分布：$$E(Z)=E(Y)-E(X)=22.50-22.40=0.10,$$ $$D(Z)=D(Y)+(-1)^2D(X)=0.04^2+0.03^2=0.0016+0.0009=0.0025=0.05^2.$$ 即 $Z\\sim N(0.10,\\ 0.05^2)$。",
          "**第三步：标准化并查表。** $$P\\{Z>0\\}=1-P\\{Z\\le 0\\}=1-\\Phi\\left(\\frac{0-0.10}{0.05}\\right)=1-\\Phi(-2)=1-[1-\\Phi(2)]=\\Phi(2)=0.9772.$$"
        ],
        solution: "$Z=Y-X\\sim N(0.10,\\ 0.05^2)$，$P\\{Z>0\\}=1-\\Phi(-2)=\\Phi(2)=0.9772$。",
        answer: "$0.9772$"
      }
    ],
    pitfalls: [
      "**把 $N(\\mu,\\sigma^2)$ 的第二个参数当标准差**：第二个参数就是**方差 $\\sigma^2$**；如 $X\\sim N(-1,3)$ 的方差是 $3$，不是 $9$！",
      "**把「均方差」当成方差**：本校课件中「均方差」= 标准差 $\\sigma$，读到「均方差为 $a$」必须先平方得 $D(X)=a^2$。",
      "**减法时把方差也相减**：$D(X-Y)\\ne D(X)-D(Y)$！独立时 $D(X-Y)=D(X)+D(Y)$，减号平方后是 $+1$。",
      "**系数忘平方、常数没归零**：$D(2X-Y+1)=4D(X)+D(Y)$，既不是 $2D(X)-D(Y)+1$，也不是 $4D(X)+D(Y)+1$。",
      "**不独立也直接相加方差**：只要题干没给独立或不相关，$D(X\\pm Y)$ 必须保留 $\\pm 2\\,\\mathrm{Cov}(X,Y)$。",
      "**背错课件方差表勘误**：本校课件 `4-2-2` 第 12 页总表把 0-1 和二项方差误印为 $p,np$，考场务必写 $pq$ 和 $npq$！"
    ],
    quiz: [
      {
        q: "若随机变量 $\\xi$ 与 $\\eta$ 相互独立，则 $D(\\xi+\\eta)=D(\\xi)+D(\\eta)$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "独立 $\\Rightarrow \\mathrm{Cov}(\\xi,\\eta)=0 \\Rightarrow D(\\xi+\\eta)=D(\\xi)+D(\\eta)$。（2017-18 A 卷判断第 8 题）",
        kind: "方差加法"
      },
      {
        q: "若随机变量 $\\xi$ 与 $\\eta$ 相互独立，则 $D(2\\xi-\\eta+1)=4D(\\xi)+D(\\eta)+1$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "B",
        explain: "常数 $+1$ 不影响方差，正确结果应为 $4D(\\xi)+D(\\eta)$。（2017-18 B 卷判断第 9 题）",
        kind: "方差性质"
      },
      {
        q: "设 $\\xi\\sim N(0,1)$，则 $D(\\xi+3)=$ ______。",
        type: "fill",
        answer: "1",
        explain: "常数平移不影响方差，$D(\\xi+3)=D(\\xi)=1$。（2022-23 D 卷选择第 3 题）",
        kind: "方差性质"
      },
      {
        q: "方差总是非负的，且 $D(X)=0$ 当且仅当 $X$ 几乎必然为常数。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "$D(X)=E\\{[X-E(X)]^2\\}\\ge 0$，且 $D(X)=0\\iff P\\{X=E(X)\\}=1$。",
        kind: "方差性质"
      },
      {
        q: "若随机变量 $X$ 与 $Y$ 相互独立，$Z=X-2Y+2$，则 $D(Z)=$（　）。",
        type: "single",
        options: [
          "$D(X)-2D(Y)+2$",
          "$D(X)+2D(Y)+2$",
          "$D(X)-4D(Y)$",
          "$D(X)+4D(Y)$"
        ],
        answer: "D",
        explain: "$D(Z)=1^2D(X)+(-2)^2D(Y)=D(X)+4D(Y)$。（2025-26 A 卷选择第 10 题）",
        kind: "方差线性组合"
      }
    ],
    examIds: [
      "A1718-8",
      "B1718-9",
      "D2223-9",
      "D2223-17",
      "JPG_2526A-10",
      "Q1819-6",
      "Q1819-9",
      "Q1819-18",
      "P2223A-7",
      "P2223B-3",
      "PBANK-12",
      "PBANK-19",
      "PBANK-30",
      "PBANK-36",
      "PBANK-57"
    ]
  };

  S["4.3"] = {
    id: "4.3",
    title: "协方差及相关系数",
    heat: "🔥",
    tier: "must",
    badgeLabel: "必考",
    freq: 21,
    chapter: "ch4",
    hasCourseware: true,
    filled: true,
    intuition: [
      "**协方差 = 衡量两个变量「同向一起变」还是「反向对着干」**。$\\mathrm{Cov}(X,Y)>0$ 表示 $X$ 变大时 $Y$ 也倾向变大；$<0$ 表示一升一降；$=0$ 表示两者没有**线性**关联。",
      "**相关系数 $\\rho_{XY}$ = 去掉单位（量纲）后的标准化协方差**。用身高（米 vs 厘米）和体重算协方差，单位一改数值差 100 倍；除以标准差乘积 $\\sqrt{D(X)}\\sqrt{D(Y)}$ 后，得到的 $\\rho_{XY}$ 永远夹在 $[-1,1]$ 之间。",
      "**全场头号辨析：独立 $\\Rightarrow$ 不相关，但不相关 $\\not\\Rightarrow$ 独立！** 独立是指「彻底没任何关系」，不相关只是「没有**直线（线性）**关系」——比如 $Y=X^2$ 或单位圆均匀分布，两者关系铁得很，却是不相关的。",
      "**唯一能双向打通的特例是「二维正态分布」**：只有当 $(X,Y)$ 服从二维（联合）正态分布时，独立 $\\iff$ 不相关 $\\iff \\rho=0$ 才成立。",
      "**协方差的双线性展开像多项式乘法一样好用**：$\\mathrm{Cov}(aX+b, cY+d)=ac\\,\\mathrm{Cov}(X,Y)$，常数项全吞掉，系数直接提出来相乘。"
    ],
    triggers: [
      {
        kw: "看到「已知 $D(X), D(Y), \\rho_{XY}$，求 $\\mathrm{Cov}(aX+b, cY+d)$」",
        action: "先由 $\\mathrm{Cov}(X,Y)=\\rho_{XY}\\sqrt{D(X)}\\sqrt{D(Y)}$ 算基本协方差，再乘两系数 $ac$",
        formula: "$\\mathrm{Cov}(aX+b,cY+d)=ac\\,\\rho_{XY}\\sqrt{D(X)D(Y)}$"
      },
      {
        kw: "看到「$D(X+Y)=D(X-Y)$」或「$D(X\\pm Y)=D(X)+D(Y)$」",
        action: "立刻展开 $D(X\\pm Y)=D(X)+D(Y)\\pm 2\\,\\mathrm{Cov}(X,Y)$，秒得不相关",
        formula: "$\\mathrm{Cov}(X,Y)=0 \\iff \\rho_{XY}=0 \\iff E(XY)=E(X)E(Y)$"
      },
      {
        kw: "看到「$X,Y$ 独立，求 $Z_1=X-Y,\\ Z_2=X+Y$ 的相关系数」",
        action: "用 $\\mathrm{Cov}(X-Y,X+Y)=D(X)-D(Y)$ 和独立方差 $D(Z_1)=D(Z_2)=D(X)+D(Y)$",
        formula: "$\\rho_{Z_1Z_2}=\\dfrac{D(X)-D(Y)}{D(X)+D(Y)}$"
      },
      {
        kw: "看到判断题「不相关 $\\Rightarrow$ 独立」或「二维正态下不相关 $\\iff$ 独立」",
        action: "一般分布下「不相关 $\\Rightarrow$ 独立」一律判 **×**；写明「二维正态」才判 **√**",
        formula: "$\\text{独立}\\Rightarrow\\text{不相关}；\\quad \\text{二维正态：独立}\\iff\\rho=0$"
      },
      {
        kw: "看到「$Y=aX+b\\ (a\\ne 0)$，求 $\\rho_{XY}$」",
        action: "完全线性相关，无需计算直接看 $a$ 的正负号",
        formula: "$a>0\\Rightarrow \\rho_{XY}=1；\\quad a<0\\Rightarrow \\rho_{XY}=-1$"
      }
    ],
    definition: "设 $X,Y$ 为随机变量且所需期望存在。\n\n<b>1. 协方差</b>：称\n$$\\mathrm{Cov}(X,Y)=E\\{[X-E(X)][Y-E(Y)]\\}=E(XY)-E(X)E(Y)$$\n为 $X$ 与 $Y$ 的<b>协方差</b>。特别地，$\\mathrm{Cov}(X,X)=D(X)$。\n\n<b>2. 协方差的性质</b>（本校课件 `4-3-1` 七条）：\n（1）计算式：$\\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)$；\n（2）与方差关系：$D(X\\pm Y)=D(X)+D(Y)\\pm 2\\,\\mathrm{Cov}(X,Y)$；\n（3）对称性：$\\mathrm{Cov}(X,Y)=\\mathrm{Cov}(Y,X)$；\n（4）线性性：$\\mathrm{Cov}(aX+b,\\ cY+d)=ac\\,\\mathrm{Cov}(X,Y)$；\n（5）可加性：$\\mathrm{Cov}(X_1+X_2,Y)=\\mathrm{Cov}(X_1,Y)+\\mathrm{Cov}(X_2,Y)$；\n（6）与常数协方差为 $0$：$\\mathrm{Cov}(X,a)=0$；\n（7）柯西—施瓦茨不等式：$[\\mathrm{Cov}(X,Y)]^2\\le D(X)D(Y)$。\n\n<b>3. 相关系数</b>：当 $D(X)>0,\\ D(Y)>0$ 时，称\n$$\\rho_{XY}=\\frac{\\mathrm{Cov}(X,Y)}{\\sqrt{D(X)}\\sqrt{D(Y)}}=\\mathrm{Cov}(X^*,Y^*)$$\n为 $X$ 与 $Y$ 的<b>相关系数</b>。性质：$|\\rho_{XY}|\\le 1$；$|\\rho_{XY}|=1\\iff P\\{Y=aX+b\\}=1$（$a>0$ 时 $\\rho=1$，$a<0$ 时 $\\rho=-1$）。\n\n<b>4. 不相关与独立性</b>：当 $\\rho_{XY}=0$（等价于 $\\mathrm{Cov}(X,Y)=0$、$E(XY)=E(X)E(Y)$、$D(X\\pm Y)=D(X)+D(Y)$）时称 $X,Y$ <b>不相关</b>。相互独立 $\\Rightarrow$ 不相关，反之一般不成立；但对<b>二维正态分布</b> $(X,Y)\\sim N(\\mu_1,\\mu_2;\\sigma_1^2,\\sigma_2^2;\\rho)$，独立 $\\iff$ 不相关 $\\iff \\rho=0$。",
    formulas: [
      {
        tex: "$\\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)$",
        pre: "协方差计算式（首选）",
        note: "给定联合分布律或联合密度时，先算 $E(X),E(Y),E(XY)$ 再代入。"
      },
      {
        tex: "$\\rho_{XY}=\\dfrac{\\mathrm{Cov}(X,Y)}{\\sqrt{D(X)}\\sqrt{D(Y)}}\\quad\\Longleftrightarrow\\quad \\mathrm{Cov}(X,Y)=\\rho_{XY}\\sqrt{D(X)}\\sqrt{D(Y)}$",
        pre: "相关系数定义与反求协方差",
        note: "分母是两个<b>标准差</b>的乘积，千万别漏开根号写成 $D(X)D(Y)$。"
      },
      {
        tex: "$\\mathrm{Cov}(aX+b,\\ cY+d)=ac\\,\\mathrm{Cov}(X,Y)$",
        pre: "协方差双线性缩放",
        note: "平移常数 $b,d$ 归零，两个变量前的系数直接相乘（保留正负号）。"
      },
      {
        tex: "$\\mathrm{Cov}(X+Y,\\ X-Y)=D(X)-D(Y)$",
        pre: "和与差的协方差（真题常考恒等式）",
        note: "展开得 $\\mathrm{Cov}(X,X)-\\mathrm{Cov}(X,Y)+\\mathrm{Cov}(Y,X)-\\mathrm{Cov}(Y,Y)=D(X)-D(Y)$，甚至不需要独立！"
      },
      {
        tex: "$X,Y\\text{ 不相关}\\iff \\rho_{XY}=0\\iff \\mathrm{Cov}(X,Y)=0\\iff E(XY)=E(X)E(Y)\\iff D(X\\pm Y)=D(X)+D(Y)$",
        pre: "不相关的四个等价条件（选择题高频）",
        note: "看到其中任意一条成立，立刻等价推得其余四条。"
      },
      {
        tex: "$\\text{独立}\\Rightarrow\\text{不相关}，\\quad \\text{不相关}\\not\\Rightarrow\\text{独立}；\\quad (X,Y)\\sim N(\\mu_1,\\mu_2;\\sigma_1^2,\\sigma_2^2;\\rho):\\ \\text{独立}\\iff\\rho=0$",
        pre: "独立与不相关的核心辨析",
        note: "课件经典反例：① 单位圆 $x^2+y^2\\le 1$ 均匀分布；② $X$ 关于 $0$ 对称且 $Y=X^2$。两者均不相关但不独立。"
      }
    ],
    mnemonics: [
      "**「协方差看方向、相关系数除标差」**：算 $\\mathrm{Cov}$ 记得先开根号把方差变成标准差 $\\sigma_X,\\sigma_Y$。",
      "**「独立一定不相关，不相关未必真独立，二维正态才双向」**：背熟这一句，每年必拿 2~4 分判断选择题。",
      "**「和差协差等于方差差」**：$\\mathrm{Cov}(X+Y,X-Y)=D(X)-D(Y)$，考场直接秒出分子。"
    ],
    sop: [
      "**① 认给法**：若题给 $D(X),D(Y),\\rho_{XY}$，先开根号求标准差 $\\sigma_X,\\sigma_Y$，再算 $\\mathrm{Cov}(X,Y)=\\rho\\sigma_X\\sigma_Y$；若题给联合分布，先求 $E(X),E(Y),E(XY)$。",
      "**② 拆双线性**：把 $\\mathrm{Cov}(aX+bY, cX+dY)$ 按分配律展开成 $D(X),D(Y),\\mathrm{Cov}(X,Y)$ 的组合，常数项全部扔掉。",
      "**③ 算相关系数**：分别算分子 $\\mathrm{Cov}(Z_1,Z_2)$ 和分母两个方差 $D(Z_1),D(Z_2)$，再除以 $\\sqrt{D(Z_1)D(Z_2)}$。",
      "**④ 辨析独立与不相关**：审清题目有没有「二维正态分布」前提；没有前提时，不相关推独立一律错。",
      "**⑤ 范围核对**：算出的相关系数必满足 $|\\rho|\\le 1$；若算出 $|\\rho|>1$，一定是分母漏开根号或系数算错。"
    ],
    examples: [
      {
        stem: "设 $D(\\xi)=4$，$D(\\eta)=9$，相关系数 $\\rho_{\\xi\\eta}=0.5$，则 $\\mathrm{Cov}(3\\xi,\\eta)=$ ______。（2017-18 A 卷填空第 10 题）",
        hint: "先把方差开根号成标准差，再用 $\\mathrm{Cov}(\\xi,\\eta)=\\rho_{\\xi\\eta}\\sqrt{D(\\xi)}\\sqrt{D(\\eta)}$。",
        steps: [
          "**第一步：求标准差。** $\\sigma_\\xi=\\sqrt{4}=2$，$\\sigma_\\eta=\\sqrt{9}=3$。",
          "**第二步：求基本协方差。** $$\\mathrm{Cov}(\\xi,\\eta)=\\rho_{\\xi\\eta}\\sigma_\\xi\\sigma_\\eta=0.5\\times 2\\times 3=3.$$",
          "**第三步：提系数。** $$\\mathrm{Cov}(3\\xi,\\eta)=3\\,\\mathrm{Cov}(\\xi,\\eta)=3\\times 3=9.$$"
        ],
        solution: "$\\mathrm{Cov}(\\xi,\\eta)=0.5\\times\\sqrt{4}\\times\\sqrt{9}=3$，故 $\\mathrm{Cov}(3\\xi,\\eta)=3\\times 3=9$。",
        answer: "$9$"
      },
      {
        stem: "设 $D(\\xi)=4$，$D(\\eta)=9$，相关系数 $\\rho_{\\xi\\eta}=0.5$，则 $\\mathrm{Cov}(2\\xi,-\\eta)=$ ______。（2017-18 B 卷填空第 9 题）",
        hint: "注意两个变量的系数分别是 $2$ 和 $-1$，都要提出来相乘并保留负号。",
        steps: [
          "**第一步：求基本协方差。** $\\mathrm{Cov}(\\xi,\\eta)=0.5\\times\\sqrt{4}\\times\\sqrt{9}=3$。",
          "**第二步：双线性提系数。** $$\\mathrm{Cov}(2\\xi,-\\eta)=2\\times(-1)\\times\\mathrm{Cov}(\\xi,\\eta)=-2\\times 3=-6.$$"
        ],
        solution: "$\\mathrm{Cov}(2\\xi,-\\eta)=2\\times(-1)\\times 0.5\\times 2\\times 3=-6$。",
        answer: "$-6$"
      },
      {
        stem: "设随机变量 $\\xi,\\eta$ 相互独立，且 $\\xi\\sim N(\\mu_1,\\sigma_1^2)$，$\\eta\\sim N(\\mu_2,\\sigma_2^2)$，若 $z_1=\\xi-\\eta$，$z_2=\\xi+\\eta$，则 $z_1$ 与 $z_2$ 的相关系数 $\\rho=$ ______。（2022-23 D 卷填空第 6 题）",
        hint: "分别算 $\\mathrm{Cov}(z_1,z_2)$ 以及 $D(z_1), D(z_2)$，再代入相关系数公式。",
        steps: [
          "**第一步：算分子 $\\mathrm{Cov}(z_1,z_2)$。** 按双线性展开：$$\\mathrm{Cov}(\\xi-\\eta,\\xi+\\eta)=\\mathrm{Cov}(\\xi,\\xi)+\\mathrm{Cov}(\\xi,\\eta)-\\mathrm{Cov}(\\eta,\\xi)-\\mathrm{Cov}(\\eta,\\eta)=D(\\xi)-D(\\eta)=\\sigma_1^2-\\sigma_2^2.$$",
          "**第二步：算分母所需的两个方差。** 因 $\\xi,\\eta$ 相互独立，故：$$D(z_1)=D(\\xi-\\eta)=D(\\xi)+D(\\eta)=\\sigma_1^2+\\sigma_2^2,$$ $$D(z_2)=D(\\xi+\\eta)=D(\\xi)+D(\\eta)=\\sigma_1^2+\\sigma_2^2.$$",
          "**第三步：代入相关系数定义。** $$\\rho_{z_1z_2}=\\frac{\\mathrm{Cov}(z_1,z_2)}{\\sqrt{D(z_1)}\\sqrt{D(z_2)}}=\\frac{\\sigma_1^2-\\sigma_2^2}{\\sqrt{(\\sigma_1^2+\\sigma_2^2)^2}}=\\frac{\\sigma_1^2-\\sigma_2^2}{\\sigma_1^2+\\sigma_2^2}.$$"
        ],
        solution: "$\\mathrm{Cov}(z_1,z_2)=\\sigma_1^2-\\sigma_2^2$，$D(z_1)=D(z_2)=\\sigma_1^2+\\sigma_2^2$，故 $\\rho=\\dfrac{\\sigma_1^2-\\sigma_2^2}{\\sigma_1^2+\\sigma_2^2}$。",
        answer: "$\\dfrac{\\sigma_1^2-\\sigma_2^2}{\\sigma_1^2+\\sigma_2^2}$"
      },
      {
        stem: "【本校课件 `4-3-2` 经典反例】设 $(X,Y)$ 在单位圆 $G=\\{(x,y)\\mid x^2+y^2\\le 1\\}$ 上服从均匀分布，验证 $X$ 与 $Y$ 不相关但不独立。",
        hint: "用对称性秒算 $E(X),E(Y),E(XY)$，再求边缘密度看 $f(x,y)$ 是否等于 $f_X(x)f_Y(y)$。",
        steps: [
          "**第一步：写出联合密度。** 单位圆面积为 $\\pi$，故 $f(x,y)=\\dfrac{1}{\\pi}\\ (x^2+y^2\\le 1)$，其余为 $0$。",
          "**第二步：算期望与协方差（证不相关）。** 因积分区域 $G$ 关于 $x$ 轴、$y$ 轴均对称，被积函数 $x,y,xy$ 关于对应变量均为奇函数，故 $$E(X)=\\iint_G \\frac{x}{\\pi}\\,\\mathrm{d}x\\,\\mathrm{d}y=0,\\quad E(Y)=\\iint_G \\frac{y}{\\pi}\\,\\mathrm{d}x\\,\\mathrm{d}y=0,\\quad E(XY)=\\iint_G \\frac{xy}{\\pi}\\,\\mathrm{d}x\\,\\mathrm{d}y=0.$$ 从而 $\\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)=0$，即 $\\rho_{XY}=0$，$X$ 与 $Y$ **不相关**。",
          "**第三步：求边缘密度（证不独立）。** 对 $|x|\\le 1$，$$f_X(x)=\\int_{-\\sqrt{1-x^2}}^{\\sqrt{1-x^2}}\\frac{1}{\\pi}\\,\\mathrm{d}y=\\frac{2}{\\pi}\\sqrt{1-x^2};\\qquad \\text{同理 } f_Y(y)=\\frac{2}{\\pi}\\sqrt{1-y^2}\\ (|y|\\le 1).$$ 显然 $f_X(x)f_Y(y)=\\dfrac{4}{\\pi^2}\\sqrt{(1-x^2)(1-y^2)}\\ne f(x,y)$，故 $X$ 与 $Y$ **不独立**。"
        ],
        solution: "由奇函数在对称区域积分为 $0$ 得 $\\mathrm{Cov}(X,Y)=0$（不相关），但 $f(x,y)\\ne f_X(x)f_Y(y)$（不独立）。",
        answer: "$X$ 与 $Y$ 不相关但不独立"
      }
    ],
    pitfalls: [
      "**把「不相关」当成「独立」**：头号高危！不相关只排除**线性**关系，不排除非线性关系（单位圆均匀分布、$Y=X^2$ 均为反例）。",
      "**遗漏「二维正态」前提**：只有 $(X,Y)$ 服从联合二维正态分布时，不相关才等价于独立；一般分布不行。",
      "**算协方差时忘了把方差开根号**：$\\mathrm{Cov}(X,Y)=\\rho\\sqrt{D(X)}\\sqrt{D(Y)}$，给 $D(X)=4,D(Y)=9$ 要先开根号成 $2$ 和 $3$，千万别直接乘 $4\\times 9$！",
      "**混淆方差系数平方与协方差系数相乘**：$D(2X)=4D(X)$（系数平方），而 $\\mathrm{Cov}(2X,3Y)=6\\,\\mathrm{Cov}(X,Y)$（两系数直接相乘，含负号则带负号）。",
      "**把事件互斥与变量独立混为一谈**：事件互斥（$P(AB)=0$）与独立（$P(AB)=P(A)P(B)$）在正概率时互斥；随机变量则是独立 $\\Rightarrow$ 不相关。",
      "**忘记 $|\\rho_{XY}|\\le 1$ 的边界校验**：相关系数不可能大于 $1$ 或小于 $-1$。"
    ],
    quiz: [
      {
        q: "若随机变量 $\\xi$ 与 $\\eta$ 不相关，则 $\\xi$ 与 $\\eta$ 相互独立。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "B",
        explain: "不相关仅表示没有线性关系，一般推不出独立（除非已知二维正态）。（2017-18 A/B 卷、2025-26 A 卷高频判断）",
        kind: "相关与独立"
      },
      {
        q: "二维正态随机变量 $\\xi$ 与 $\\eta$ 相互独立，则 $\\xi$ 与 $\\eta$ 一定不相关。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "对任意分布「独立 $\\Rightarrow$ 不相关」恒成立；二维正态下二者更是等价。（2022-23 D 卷判断第 5 题）",
        kind: "独立与相关"
      },
      {
        q: "设 $D(\\xi)=4$，$D(\\eta)=9$，相关系数 $\\rho_{\\xi\\eta}=0.5$，则 $\\mathrm{Cov}(3\\xi,\\eta)=$ ______。",
        type: "fill",
        answer: "9",
        explain: "$\\mathrm{Cov}(\\xi,\\eta)=0.5\\times\\sqrt{4}\\times\\sqrt{9}=3$，$\\mathrm{Cov}(3\\xi,\\eta)=3\\times 3=9$。（2017-18 A 卷填空第 10 题）",
        kind: "协方差计算"
      },
      {
        q: "设 $X$、$Y$ 满足 $D(X-Y)=D(X)+D(Y)$，则 $\\mathrm{Cov}(X,Y)=$ ______。",
        type: "fill",
        answer: "0",
        explain: "由 $D(X-Y)=D(X)+D(Y)-2\\,\\mathrm{Cov}(X,Y)$ 与题设对比即得 $\\mathrm{Cov}(X,Y)=0$。（2022-23 D 卷填空第 8 题）",
        kind: "协方差计算"
      },
      {
        q: "下列命题一定成立的是（　）。",
        type: "single",
        options: [
          "若事件 $A,B$ 独立，则 $A,B$ 互不相容",
          "若事件 $A,B$ 互不相容，则 $A,B$ 独立",
          "若随机变量 $\\xi,\\eta$ 不相关，则它们相互独立",
          "若随机变量 $\\xi,\\eta$ 相互独立，则它们不相关"
        ],
        answer: "D",
        explain: "独立 $\\Rightarrow$ 不相关恒成立；C 缺二维正态前提；A、B 混淆了互斥与独立。（2023-24 D 卷选择第 4 题）",
        kind: "概念辨析"
      }
    ],
    examIds: [
      "A1718-10",
      "A1718-20",
      "B1718-10",
      "B1718-19",
      "D2223-5",
      "D2223-11",
      "D2223-13",
      "D2324-10",
      "D2324-14",
      "JPG_2526A-4",
      "P1819-10",
      "P1819-14",
      "Q1819-10",
      "Q1819-19",
      "P2223A-5",
      "P2223A-10",
      "PBANK-13",
      "PBANK-25",
      "PBANK-52",
      "PBANK-73",
      "PBANK-93"
    ]
  };

  S["4.4"] = {
    id: "4.4",
    title: "矩、协方差矩阵",
    heat: "📎",
    tier: "low",
    badgeLabel: "低频",
    freq: 0,
    chapter: "ch4",
    hasCourseware: true,
    filled: true,
    intuition: [
      "**「矩」就是把期望、方差、协方差统一打包的名字**：一阶原点矩就是期望 $E(X)$，二阶中心矩就是方差 $D(X)$，$1+1$ 阶混合中心矩就是协方差 $\\mathrm{Cov}(X,Y)$——你其实早就学过它们了！",
      "**原点矩围着 $0$ 算，中心矩围着均值 $E(X)$ 算**：算 $E(X^k)$ 是原点矩，算 $E\\{[X-E(X)]^k\\}$ 是中心矩。第 7.1 节必考大题「矩估计法」靠的就是用样本原点矩去替换总体原点矩。",
      "**高阶中心矩刻画分布的「歪不歪」与「尖不尖」**：三阶中心矩用来衡量偏度（左右不对称程度），四阶中心矩用来衡量峰度（峰值陡峭程度）。",
      "**协方差矩阵是把 $n$ 个变量的方差和协方差排成一张对称方阵**：主对角线上全放方差 $D(X_i)$，非对角线上全放协方差 $\\mathrm{Cov}(X_i,X_j)$，它还是对称半正定矩阵。",
      "**本节期末单独出题频率很低**，主要是给第 6 章统计量与第 7.1 节矩估计打基础——记住定义、换算式与跨章符号对应就完全够用。"
    ],
    triggers: [
      {
        kw: "看到「求 $X$ 的 $k$ 阶原点矩」",
        action: "直接算 $E(X^k)$（注意：第 4 章课件记 $\\mu_k$，第 6~7 章课件改记 $\\alpha_k$，两者完全等价）",
        formula: "$\\mu_k=E(X^k)\\quad(\\text{第 6～7 章记 }\\alpha_k=E(X^k))$"
      },
      {
        kw: "看到「已知一阶、二阶原点矩，求二阶中心矩（方差）」",
        action: "直接用原点矩与中心矩换算式，不展开",
        formula: "$D(X)=\\mu_2-\\mu_1^2\\quad(\\text{即 }\\alpha_2-\\alpha_1^2)$"
      },
      {
        kw: "看到「写出二维随机变量 $(X_1,X_2)$ 的协方差矩阵 $C$」",
        action: "对角线填两个方差 $D(X_1),D(X_2)$，副对角线填同一个协方差 $\\mathrm{Cov}(X_1,X_2)$",
        formula: "$C=\\begin{pmatrix} D(X_1) & \\mathrm{Cov}(X_1,X_2) \\\\ \\mathrm{Cov}(X_1,X_2) & D(X_2) \\end{pmatrix}$"
      },
      {
        kw: "看到「协方差矩阵的性质判断」",
        action: "记住两大代数性质：**对称**（$c_{ij}=c_{ji}$）且**非负定（半正定）**",
        formula: "$C^{\\mathrm{T}}=C,\\qquad x^{\\mathrm{T}}Cx\\ge 0$"
      }
    ],
    definition: "设 $X,Y$ 为随机变量（对齐本校课件 `4-3-3 矩与协方差矩阵`）。\n\n<b>1. $k$ 阶原点矩</b>：若 $E(X^k)$ 存在（$k$ 为正整数），称\n$$\\mu_k=E(X^k)$$\n为 $X$ 的 $k$ 阶<b>原点矩</b>。特别地，$\\mu_1=E(X)$ 即数学期望。\n<i>跨章符号互注</i>：本校第 4 章课件记总体 $k$ 阶原点矩为 $\\mu_k=E(X^k)$，而第 6~7 章数理统计课件改记总体 $k$ 阶原点矩为 $\\alpha_k=E(X^k)$，二者完全等价（见 6.1 与 7.1）。\n\n<b>2. $k$ 阶中心矩</b>：若 $E\\{[X-E(X)]^k\\}$ 存在，称其为 $X$ 的 $k$ 阶<b>中心矩</b>（也记作 $\\nu_k$）。特别地，二阶中心矩 $E\\{[X-E(X)]^2\\}=D(X)=\\mu_2-\\mu_1^2$ 即方差。\n\n<b>3. 混合矩</b>：$E(X^k Y^l)$ 称为 $k+l$ 阶<b>混合原点矩</b>；$E\\{[X-E(X)]^k[Y-E(Y)]^l\\}$ 称为 $k+l$ 阶<b>混合中心矩</b>（$k=l=1$ 即协方差 $\\mathrm{Cov}(X,Y)$）。\n\n<b>4. 协方差矩阵</b>：对 $n$ 维随机变量 $(X_1,X_2,\\dots,X_n)$，记 $c_{ij}=\\mathrm{Cov}(X_i,X_j)$，则矩阵 $C=(c_{ij})_{n\\times n}$ 称为其<b>协方差矩阵</b>（亦记 $\\Sigma$）。主对角元为方差 $c_{ii}=D(X_i)$，且 $C$ 为<b>对称半正定矩阵</b>。",
    formulas: [
      {
        tex: "$\\mu_k=E(X^k)\\quad\\text{（第 6～7 章记作 }\\alpha_k=E(X^k)\\text{，二者等价）}$",
        pre: "$k$ 阶原点矩（与 6.1 / 7.1 互注）",
        note: "$k=1$ 为期望 $E(X)$；所有矩本质都是「随机变量函数的期望」。"
      },
      {
        tex: "$\\nu_k=E\\{[X-E(X)]^k\\},\\qquad \\nu_2=D(X)=\\mu_2-\\mu_1^2$",
        pre: "$k$ 阶中心矩与二阶换算式",
        note: "一阶中心矩恒为 $0$；二阶中心矩即方差；原点矩与中心矩可由二项式展开互相表示。"
      },
      {
        tex: "$c_{ij}=\\mathrm{Cov}(X_i,X_j),\\qquad C=\\begin{pmatrix} D(X_1) & \\mathrm{Cov}(X_1,X_2) \\\\ \\mathrm{Cov}(X_1,X_2) & D(X_2) \\end{pmatrix}$",
        pre: "协方差矩阵（以二维为例）",
        note: "主对角元是方差，非对角元是<b>协方差</b>（不是相关系数！）；矩阵对称且半正定。"
      },
      {
        tex: "$D\\left(\\sum_{i=1}^n X_i\\right)=\\sum_{i=1}^n D(X_i)+2\\sum_{1\\le i<j\\le n}\\mathrm{Cov}(X_i,X_j)$",
        pre: "多元随机变量和的方差",
        note: "两两不相关（或两两独立）时交叉项全为 $0$，退化为方差直接相加。"
      },
      {
        tex: "$f(x_1,\\dots,x_n)=\\dfrac{1}{(2\\pi)^{n/2}(\\det C)^{1/2}}\\exp\\left\\{-\\dfrac{1}{2}(x-\\mu)^{\\mathrm{T}}C^{-1}(x-\\mu)\\right\\}$",
        pre: "$n$ 维正态分布密度（协方差矩阵写法）",
        note: "了解即可，$n=2$ 时即第 3~4 章的二维正态密度公式。"
      }
    ],
    mnemonics: [
      "**「原点围 $0$ 算，中心围均值」**：原点矩算 $E(X^k)$，中心矩算 $E[(X-EX)^k]$。",
      "**「一阶原点是期望，二阶中心是方差，混合中心是协差」**：一句话串起第 4 章全部数字特征。",
      "**「第 4 章 $\\mu_k$、第 6~7 章 $\\alpha_k$，都是总体原点矩」**：跨章无缝衔接矩估计。"
    ],
    sop: [
      "**① 分清原点矩与中心矩**：题干写「原点矩」算 $E(X^k)$；写「中心矩」先算 $E(X)$ 再算 $E[(X-EX)^k]$。",
      "**② 二阶中心矩走捷径**：算二阶中心矩直接用 $\\mu_2-\\mu_1^2$，不必按定义展开平方。",
      "**③ 填协方差矩阵**：先算出各分量方差 $D(X_i)$ 填主对角线，再算各对协方差 $\\mathrm{Cov}(X_i,X_j)$ 对称填进非对角线。",
      "**④ 复核对称性与非负性**：主对角元必 $\\ge 0$，对称位置必相等，且二维时必满足 $[\\mathrm{Cov}(X_1,X_2)]^2\\le D(X_1)D(X_2)$。"
    ],
    examples: [
      {
        stem: "设随机变量 $X$ 的分布律为 $P\\{X=0\\}=0.3$、$P\\{X=1\\}=0.5$、$P\\{X=2\\}=0.2$，求 $X$ 的一阶原点矩 $\\mu_1$、二阶原点矩 $\\mu_2$ 与二阶中心矩。",
        hint: "原点矩直接按分布律加权求和；二阶中心矩即方差，用 $\\mu_2-\\mu_1^2$。",
        steps: [
          "**第一步：求一阶原点矩。** $$\\mu_1=E(X)=0\\times 0.3+1\\times 0.5+2\\times 0.2=0.9.$$",
          "**第二步：求二阶原点矩。** $$\\mu_2=E(X^2)=0^2\\times 0.3+1^2\\times 0.5+2^2\\times 0.2=0+0.5+0.8=1.3.$$",
          "**第三步：求二阶中心矩（即方差）。** $$E\\{[X-E(X)]^2\\}=D(X)=\\mu_2-\\mu_1^2=1.3-0.9^2=1.3-0.81=0.49.$$"
        ],
        solution: "一阶原点矩 $\\mu_1=0.9$，二阶原点矩 $\\mu_2=1.3$，二阶中心矩（方差）$=0.49$。",
        answer: "$\\mu_1=0.9$；$\\mu_2=1.3$；二阶中心矩 $=0.49$"
      },
      {
        stem: "设二维随机变量 $(X,Y)$ 满足 $D(X)=4$，$D(Y)=9$，$\\rho_{XY}=0.5$，写出 $(X,Y)$ 的协方差矩阵 $C$。",
        hint: "先由 $\\mathrm{Cov}(X,Y)=\\rho_{XY}\\sqrt{D(X)}\\sqrt{D(Y)}$ 算出非对角元，再按位置填入 $2\\times 2$ 矩阵。",
        steps: [
          "**第一步：求协方差。** $\\sigma_X=\\sqrt{4}=2$，$\\sigma_Y=\\sqrt{9}=3$，故 $$\\mathrm{Cov}(X,Y)=\\rho_{XY}\\sigma_X\\sigma_Y=0.5\\times 2\\times 3=3.$$",
          "**第二步：组装协方差矩阵。** 对角元填方差 $4,9$，非对角元填协方差 $3$：$$C=\\begin{pmatrix} 4 & 3 \\\\ 3 & 9 \\end{pmatrix}.$$",
          "**第三步：半正定复核。** $\\det C=4\\times 9-3^2=27>0$，对称正定，合理。"
        ],
        solution: "$\\mathrm{Cov}(X,Y)=3$，故协方差矩阵 $C=\\begin{pmatrix} 4 & 3 \\\\ 3 & 9 \\end{pmatrix}$。",
        answer: "$C=\\begin{pmatrix} 4 & 3 \\\\ 3 & 9 \\end{pmatrix}$"
      }
    ],
    pitfalls: [
      "**混淆总体原点矩跨章记号**：第 4 章课件记 $\\mu_k=E(X^k)$，第 6~7 章课件记 $\\alpha_k=E(X^k)$，二者完全相同；做题时看清题干符号定义。",
      "**把二阶原点矩当成方差**：$E(X^2)$ 是二阶原点矩，减去 $[E(X)]^2$ 才是二阶中心矩（方差）。",
      "**协方差矩阵非对角元误填相关系数 $\\rho$**：矩阵里放的是 $\\mathrm{Cov}(X_i,X_j)$，不是 $\\rho_{X_iX_j}$。",
      "**误把协方差矩阵当成不对称矩阵**：因为 $\\mathrm{Cov}(X_i,X_j)=\\mathrm{Cov}(X_j,X_i)$，协方差矩阵一定对称且半正定。",
      "**多元方差公式漏写交叉项**：只有两两不相关时，才能省去 $2\\sum_{i<j}\\mathrm{Cov}(X_i,X_j)$。"
    ],
    quiz: [
      {
        q: "随机变量 $X$ 的二阶中心矩就是它的方差 $D(X)$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "二阶中心矩定义为 $E\\{[X-E(X)]^2\\}$，正是方差 $D(X)$。",
        kind: "中心矩"
      },
      {
        q: "随机变量 $X$ 的一阶原点矩就是它的数学期望 $E(X)$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "一阶原点矩 $\\mu_1=E(X^1)=E(X)$（第 6~7 章记作 $\\alpha_1$）。",
        kind: "原点矩"
      },
      {
        q: "设随机变量 $X$ 的一阶原点矩 $\\mu_1=5$（亦记 $\\alpha_1=5$），二阶原点矩 $\\mu_2=37$（亦记 $\\alpha_2=37$），则 $D(X)=$ ______。",
        type: "fill",
        answer: "12",
        explain: "$D(X)=\\mu_2-\\mu_1^2=37-5^2=37-25=12$。",
        kind: "矩的换算"
      },
      {
        q: "协方差矩阵的主对角元是各个分量的方差，非对角元是对应分量之间的协方差。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "由 $c_{ij}=\\mathrm{Cov}(X_i,X_j)$，对角元 $c_{ii}=\\mathrm{Cov}(X_i,X_i)=D(X_i)$。",
        kind: "协方差矩阵"
      }
    ],
    examIds: []
  };
})();
