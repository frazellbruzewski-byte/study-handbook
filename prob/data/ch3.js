/* ============================================================
   data/ch3.js — 第三章 多维随机变量及其分布
   零基础升级版（严格对齐本校课件 3-1-1~3-5-5 与考纲地图）
   每节：intuition / triggers / definition / formulas / mnemonics /
         sop / examples / pitfalls / quiz / examIds
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};
window.PROB_DATA.sections = window.PROB_DATA.sections || {};
(function () {
  var S = window.PROB_DATA.sections;

  S["3.1"] = {
    id: "3.1",
    title: "二维随机变量及其联合分布函数",
    heat: "🔥",
    tier: "must",
    badgeLabel: "必考",
    freq: 8,
    chapter: "ch3",
    hasCourseware: true,
    filled: true,
    intuition: [
      "**第 2 章只盯一个指标，第 3 章把「一对指标」捆在一起看**：比如同时记录某同学的身高 $X$ 和体重 $Y$，或老真题里常见的 $(\\xi,\\eta)$——合起来就是二维随机变量 $(X,Y)$。",
      "**联合分布函数 $F(x,y)=P(X\\le x, Y\\le y)$ 的画面感**：在 $xy$ 平面上点一个坐标 $(x,y)$，以它为右上角往左下角画出无穷大的「L 型阴影区」，$F(x,y)$ 就是随机点落在这块左下无穷区域里的概率！",
      "**一看极限就秒懂的边界值**：只要有一个变量被推到 $-\\infty$（如 $F(x,-\\infty)$ 或 $F(-\\infty,y)$），左下区域被压扁成空，概率立刻变成 **$0$**；把一个变量放开到 $+\\infty$（如 $F(x,+\\infty)$），相当于不管 $Y$ 只看 $X\\le x$，就退化成边缘分布函数 $F_X(x)$！",
      "**二维连续型的概率 = 曲顶柱体的体积**：密度 $f(x,y)$ 是平面上方「帐篷的高度」，它在整个平面上的总体积 $\\iint f(x,y)\\,\\mathrm{d}x\\mathrm{d}y$ 必须严格等于 **$1$**；落入区域 $G$ 的概率就是在 $G$ 上做二重积分。",
      "**第 3 章期末必考大题四连问固定套路**：① 用总和 $=1$ 或二重积分 $=1$ 定未知常数 $c$；② 求边缘分布（3.2）；③ 判别独立性（3.4）；④ 求某区域概率（矩形、圆、三角形或 $X+Y\\le 1$）。"
    ],
    triggers: [
      {
        kw: "看到二维联合密度含未知常数 $c$ 或 $k$（如 $cx^2y,\\ x^2\\le y\\le 1$ 或 $ke^{-(3x+4y)}$）",
        action: "先在草稿纸上画密度非零区域 $D$ 定出准确积分限，再令二重积分 $=1$ 解出常数",
        formula: "$\\iint_{D}f(x,y)\\,\\mathrm{d}x\\mathrm{d}y=1$"
      },
      {
        kw: "看到已知联合分布函数 $F(x,y)$，求矩形区域概率 $P(a<X\\le b,\\ c<Y\\le d)$",
        action: "直接套「右上加、右下减、左上减、左下加」（$+--+$ 容斥口诀）",
        formula: "$P(a<X\\le b,\\ c<Y\\le d)=F(b,d)-F(b,c)-F(a,d)+F(a,c)$"
      },
      {
        kw: "看到 $F(x,-\\infty)$、$F(-\\infty,y)$、$F(x,+\\infty)$、$F(+\\infty,+\\infty)$ 填空/判断",
        action: "只要有 $-\\infty$ 就等于 $0$；单边 $+\\infty$ 得另一维边缘分布函数；全 $+\\infty$ 等于 $1$",
        formula: "$F(x,-\\infty)=F(-\\infty,y)=0,\\quad F(x,+\\infty)=F_X(x),\\quad F(+\\infty,+\\infty)=1$"
      },
      {
        kw: "看到「$(X,Y)$ 在平面区域 $D$ 上服从均匀分布，求落入 $G$ 的概率」",
        action: "联合密度恒为面积倒数 $1/S_D$，概率直接等于交集面积比，免算复杂积分",
        formula: "$f(x,y)=\\dfrac{1}{S_D}\\ ((x,y)\\in D),\\qquad P((X,Y)\\in G)=\\dfrac{S_{G\\cap D}}{S_D}$"
      }
    ],
    definition: "设 $X=X(\\omega),Y=Y(\\omega)$ 是定义在同一样本空间 $\\Omega$ 上的两个随机变量，则有序数组 $(X,Y)$ 称为<b>二维随机变量</b>。对任意实数 $(x,y)$，称二元函数\n$$F(x,y)=P\\{X\\le x,\\ Y\\le y\\}$$\n为 $(X,Y)$ 的<b>联合分布函数</b>。\n\n联合分布函数的四大充要性质：\n（1）对每个变量单调不减；\n（2）$0\\le F(x,y)\\le 1$，且 $F(-\\infty,-\\infty)=F(x,-\\infty)=F(-\\infty,y)=0$，$F(+\\infty,+\\infty)=1$；\n（3）对每个变量均右连续：$F(x+0,y)=F(x,y+0)=F(x,y)$；\n（4）矩形非负性：对任意 $a<b,\\ c<d$，有 $F(b,d)-F(b,c)-F(a,d)+F(a,c)\\ge 0$。\n\n<b>二维离散型</b>：联合分布律 $p_{ij}=P\\{X=x_i,Y=y_j\\}$，满足 $p_{ij}\\ge 0$ 且 $\\sum_i\\sum_j p_{ij}=1$。\n<b>二维连续型</b>：存在非负函数 $f(x,y)$ 使 $F(x,y)=\\int_{-\\infty}^{x}\\int_{-\\infty}^{y}f(u,v)\\,\\mathrm{d}v\\,\\mathrm{d}u$，称 $f(x,y)$ 为<b>联合概率密度</b>，满足 $f(x,y)\\ge 0$ 且 $\\iint_{\\mathbb{R}^2}f(x,y)\\,\\mathrm{d}x\\mathrm{d}y=1$。",
    formulas: [
      {
        tex: "$F(x,y)=P(X\\le x,\\ Y\\le y)$",
        pre: "联合分布函数定义",
        note: "同时约束 $X\\le x$ 与 $Y\\le y$，老真题亦记作 $(\\xi,\\eta)$。"
      },
      {
        tex: "$P(a<X\\le b,\\ c<Y\\le d)=F(b,d)-F(b,c)-F(a,d)+F(a,c)$",
        pre: "矩形区域概率公式",
        note: "记忆口诀「$+--+$」：右上角减两旁再加回重复减掉的左下角。"
      },
      {
        tex: "$p_{ij}\\ge 0,\\qquad \\sum_{i}\\sum_{j}p_{ij}=1$",
        pre: "二维离散型联合分布律归一条件",
        note: "二维表格里全部格子概率加起来必须等于 $1$。"
      },
      {
        tex: "$f(x,y)\\ge 0,\\qquad \\int_{-\\infty}^{+\\infty}\\int_{-\\infty}^{+\\infty}f(x,y)\\,\\mathrm{d}x\\mathrm{d}y=1$",
        pre: "二维连续型联合密度归一条件",
        note: "连续型大题第一问定常数 $c$ 的唯一依据；积分域只取 $f(x,y)\\ne 0$ 的支集 $D$。"
      },
      {
        tex: "$P((X,Y)\\in G)=\\iint_{G\\cap D}f(x,y)\\,\\mathrm{d}x\\mathrm{d}y$",
        pre: "二维连续型区域概率",
        note: "务必对目标区域 $G$ 与密度支集 $D$ 取<b>交集 $G\\cap D$</b> 后再定积分限！"
      },
      {
        tex: "$\\dfrac{\\partial^2 F(x,y)}{\\partial x\\partial y}=f(x,y)$",
        pre: "由联合分布函数求联合密度（在 $f$ 连续点处）",
        note: "先对 $x$ 求偏导，再对 $y$ 求偏导（顺序可交换）。"
      }
    ],
    mnemonics: [
      "**二维连续第一步：先画支集 $D$ 定界限，再做二重积分令其等于 $1$。**",
      "**联合分布函数极限口诀：见负无穷就归零，单正无穷变边缘，双正无穷等于一。**",
      "**矩形概率 $+--+$：右上减去右下与左上，再补回左下角。**"
    ],
    sop: [
      "① <b>画支集 $D$（最关键！）</b>：在 $xy$ 坐标系中画出 $f(x,y)\\ne 0$ 的区域，算出所有边界曲线的交点坐标；",
      "② <b>选积分顺序定上下限</b>：先 $y$ 后 $x$（画竖线穿区域）或先 $x$ 后 $y$（画横线穿区域），哪边不用分段就选哪边；",
      "③ <b>算二重积分定常数</b>：内层积分把外层变量当常数，算完内层再积外层，令结果 $=1$ 解出未知常数；",
      "④ <b>求区域概率 $P((X,Y)\\in G)$</b>：把 $G$ 也画在同一张图上，涂出阴影 $G\\cap D$，重新定限积分；",
      "⑤ <b>检查合理性</b>：常数解出后 $f(x,y)\\ge 0$，所求概率在 $[0,1]$ 内。"
    ],
    examples: [
      {
        stem: "二维随机变量 $(\\xi,\\eta)$ 的联合概率密度为 $$f(x,y)=\\begin{cases} cx^2y, & x^2\\le y\\le 1 \\\\ 0, & \\text{其他} \\end{cases}$$ 求：（1）常数 $c$ 的值；（2）$\\xi$ 和 $\\eta$ 的边缘概率密度 $f_\\xi(x),\\ f_\\eta(y)$。（2017-18 B 卷计算大题 & 2023-24 选择真题母题）",
        hint: "千万别把 $x$ 的范围看成 $[0,1]$！由 $x^2\\le y\\le 1$ 必有 $x^2\\le 1\\Rightarrow -1\\le x\\le 1$。画抛物线 $y=x^2$ 与水平线 $y=1$ 围成的曲边区域。",
        steps: [
          "第一步：画支集 $D$ 并确定 $x,y$ 范围。不等式 $x^2\\le y\\le 1$ 隐含 $x^2\\le 1$，故 $-1\\le x\\le 1$ 且 $0\\le y\\le 1$。$D$ 是抛物线 $y=x^2$ 上方、直线 $y=1$ 下方的对称曲边区域；",
          "第二步：由归一性 $\\iint_D f(x,y)\\,\\mathrm{d}x\\mathrm{d}y=1$ 定常数 $c$（选用先 $y$ 后 $x$ 积分）：\n$1=\\int_{-1}^{1}\\mathrm{d}x\\int_{x^2}^{1}cx^2y\\,\\mathrm{d}y$；",
          "第三步：先算内层对 $y$ 的积分（把 $cx^2$ 当常数提出来）：\n$\\int_{x^2}^{1}cx^2y\\,\\mathrm{d}y=cx^2\\left[\\dfrac{y^2}{2}\\right]_{x^2}^{1}=cx^2\\cdot\\dfrac{1-(x^2)^2}{2}=\\dfrac{c}{2}x^2(1-x^4)=\\dfrac{c}{2}(x^2-x^6)$；",
          "第四步：再算外层对 $x$ 的积分（利用被积函数 $x^2-x^6$ 是偶函数、区间 $[-1,1]$ 对称）：\n$\\int_{-1}^{1}\\dfrac{c}{2}(x^2-x^6)\\,\\mathrm{d}x=2\\cdot\\dfrac{c}{2}\\int_0^1(x^2-x^6)\\,\\mathrm{d}x=c\\left[\\dfrac{x^3}{3}-\\dfrac{x^7}{7}\\right]_0^1=c\\left(\\dfrac{1}{3}-\\dfrac{1}{7}\\right)=\\dfrac{4}{21}c$；",
          "第五步：令 $\\dfrac{4}{21}c=1$，解得 $c=\\dfrac{21}{4}=5.25$；",
          "第六步：求 $f_\\xi(x)$：固定 $x\\in[-1,1]$ 画竖线，穿过 $D$ 时 $y$ 从 $x^2$ 到 $1$，直接复用第三步结果并代入 $c=\\dfrac{21}{4}$：\n$f_\\xi(x)=\\int_{x^2}^{1}\\dfrac{21}{4}x^2y\\,\\mathrm{d}y=\\dfrac{21}{8}x^2(1-x^4)\\ (-1\\le x\\le 1)$，其余为 $0$；",
          "第七步：求 $f_\\eta(y)$：固定 $y\\in[0,1]$ 画横线，由 $x^2\\le y$ 得 $-\\sqrt{y}\\le x\\le\\sqrt{y}$：\n$f_\\eta(y)=\\int_{-\\sqrt{y}}^{\\sqrt{y}}\\dfrac{21}{4}x^2y\\,\\mathrm{d}x=\\dfrac{21}{4}y\\left[\\dfrac{x^3}{3}\\right]_{-\\sqrt{y}}^{\\sqrt{y}}=\\dfrac{7}{4}y\\left(y^{3/2}-(-y^{3/2})\\right)=\\dfrac{7}{4}y\\cdot 2y^{3/2}=\\dfrac{7}{2}y^{5/2}\\ (0\\le y\\le 1)$，其余为 $0$；",
          "第八步：归一验算：$\\int_0^1\\dfrac{7}{2}y^{5/2}\\,\\mathrm{d}y=\\left[y^{7/2}\\right]_0^1=1$，完全正确！"
        ],
        solution: "（1）$c=\\dfrac{21}{4}=5.25$；（2）$f_\\xi(x)=\\begin{cases}\\frac{21}{8}x^2(1-x^4),&-1\\le x\\le 1\\\\0,&\\text{其他}\\end{cases}$，$f_\\eta(y)=\\begin{cases}\\frac{7}{2}y^{5/2},&0\\le y\\le 1\\\\0,&\\text{其他}\\end{cases}$。",
        answer: "（1）$c=\\dfrac{21}{4}$　（2）$f_\\xi(x)=\\dfrac{21}{8}x^2(1-x^4)\\ (|x|\\le 1)$；$f_\\eta(y)=\\dfrac{7}{2}y^{5/2}\\ (0\\le y\\le 1)$"
      },
      {
        stem: "设二维随机变量 $(X,Y)$ 的联合概率密度为 $$f(x,y)=\\begin{cases} ce^{-(3x+4y)}, & x>0,\\ y>0 \\\\ 0, & \\text{其他} \\end{cases}$$ 求：（1）常数 $c$；（2）联合分布函数 $F(x,y)$；（3）$P(X>Y)$。（本校课件 3-1-3 例 4）",
        hint: "（1）（2）积分域是矩形，可把二重积分拆成两个一重积分相乘；（3）区域 $X>Y$ 落在第一象限直线 $y=x$ 下方，必须写累次积分！",
        steps: [
          "第一步：定常数 $c$。支集为第一象限 $x>0,y>0$，且 $e^{-(3x+4y)}=e^{-3x}e^{-4y}$ 可分离变量：\n$1=\\int_0^{+\\infty}\\int_0^{+\\infty}ce^{-3x}e^{-4y}\\,\\mathrm{d}x\\mathrm{d}y=c\\left(\\int_0^{+\\infty}e^{-3x}\\,\\mathrm{d}x\\right)\\left(\\int_0^{+\\infty}e^{-4y}\\,\\mathrm{d}y\\right)=c\\cdot\\left[-\\dfrac{1}{3}e^{-3x}\\right]_0^{+\\infty}\\cdot\\left[-\\dfrac{1}{4}e^{-4y}\\right]_0^{+\\infty}=c\\cdot\\dfrac{1}{3}\\cdot\\dfrac{1}{4}=\\dfrac{c}{12}$，\n故 $c=12$；",
          "第二步：求联合分布函数 $F(x,y)=\\int_{-\\infty}^{x}\\int_{-\\infty}^{y}f(u,v)\\,\\mathrm{d}v\\,\\mathrm{d}u$。\n当 $x\\le 0$ 或 $y\\le 0$ 时，积分区域与第一象限无交集，故 $F(x,y)=0$；\n当 $x>0$ 且 $y>0$ 时：\n$F(x,y)=12\\left(\\int_0^x e^{-3u}\\,\\mathrm{d}u\\right)\\left(\\int_0^y e^{-4v}\\,\\mathrm{d}v\\right)=12\\cdot\\dfrac{1-e^{-3x}}{3}\\cdot\\dfrac{1-e^{-4y}}{4}=(1-e^{-3x})(1-e^{-4y})$；",
          "第三步：求 $P(X>Y)$。画出第一象限内满足 $x>y$ 的区域 $G\\cap D=\\{(x,y)\\mid 0<y<x<+\\infty\\}$；",
          "第四步：固定 $y\\in(0,+\\infty)$，画横线得 $x$ 从 $y$ 到 $+\\infty$，列出累次积分并逐步计算：\n$P(X>Y)=\\int_0^{+\\infty}\\mathrm{d}y\\int_y^{+\\infty}12e^{-3x-4y}\\,\\mathrm{d}x=12\\int_0^{+\\infty}e^{-4y}\\left[-\\dfrac{1}{3}e^{-3x}\\right]_y^{+\\infty}\\mathrm{d}y$\n$=12\\int_0^{+\\infty}e^{-4y}\\cdot\\left(0+\\dfrac{1}{3}e^{-3y}\\right)\\mathrm{d}y=4\\int_0^{+\\infty}e^{-7y}\\,\\mathrm{d}y=4\\left[-\\dfrac{1}{7}e^{-7y}\\right]_0^{+\\infty}=\\dfrac{4}{7}$。"
        ],
        solution: "（1）$c=12$；（2）$F(x,y)=\\begin{cases}(1-e^{-3x})(1-e^{-4y}),&x>0,y>0\\\\0,&\\text{其他}\\end{cases}$；（3）$P(X>Y)=\\dfrac{4}{7}$。",
        answer: "（1）$c=12$　（2）$(1-e^{-3x})(1-e^{-4y})\\ (x>0,y>0)$　（3）$\\dfrac{4}{7}$"
      },
      {
        stem: "设二维随机变量 $(X,Y)$ 的联合分布函数为 $F(x,y)=A\\left(B+\\arctan\\dfrac{x}{2}\\right)\\left(C+\\arctan\\dfrac{y}{3}\\right)$，求常数 $A,B,C$。（本校课件 3-1-1 经典例题）",
        hint: "记住 $\\lim_{t\\to -\\infty}\\arctan t=-\\dfrac{\\pi}{2}$，$\\lim_{t\\to +\\infty}\\arctan t=\\dfrac{\\pi}{2}$，利用 $F(-\\infty,y)=0$、$F(x,-\\infty)=0$、$F(+\\infty,+\\infty)=1$。",
        steps: [
          "第一步：利用 $F(-\\infty,y)=0$（对任意 $y$ 成立）：令 $x\\to -\\infty$，则 $\\arctan\\dfrac{x}{2}\\to -\\dfrac{\\pi}{2}$，得 $A\\left(B-\\dfrac{\\pi}{2}\\right)\\left(C+\\arctan\\dfrac{y}{3}\\right)=0$。因为 $A\\ne 0$，必有 $B=\\dfrac{\\pi}{2}$；",
          "第二步：同理，利用 $F(x,-\\infty)=0$，令 $y\\to -\\infty$ 得 $C-\\dfrac{\\pi}{2}=0\\Rightarrow C=\\dfrac{\\pi}{2}$；",
          "第三步：利用 $F(+\\infty,+\\infty)=1$：令 $x\\to +\\infty,y\\to +\\infty$，得 $A\\left(\\dfrac{\\pi}{2}+\\dfrac{\\pi}{2}\\right)\\left(\\dfrac{\\pi}{2}+\\dfrac{\\pi}{2}\\right)=A\\pi^2=1$，故 $A=\\dfrac{1}{\\pi^2}$。"
        ],
        solution: "$A=\\dfrac{1}{\\pi^2},\\ B=\\dfrac{\\pi}{2},\\ C=\\dfrac{\\pi}{2}$。",
        answer: "$A=\\dfrac{1}{\\pi^2},\\ B=\\dfrac{\\pi}{2},\\ C=\\dfrac{\\pi}{2}$"
      }
    ],
    pitfalls: [
      "**把 $x^2\\le y\\le 1$ 的 $x$ 范围误写成 $0\\le x\\le 1$**：漏掉负半轴 $[-1,0]$ 会让算出的常数 $c$ 恰好错一倍（算成 $21/2$ 而非 $21/4$）！",
      "**把 $F(x,-\\infty)$ 误当成 $F_X(x)$**：大错特错！$F(x,-\\infty)=0$，$F(x,+\\infty)$ 才是 $F_X(x)$！",
      "**矩形概率公式符号写错**：是 $F(b,d)-F(b,c)-F(a,d)+F(a,c)$（$+--+$），不能漏加最后一项 $+F(a,c)$。",
      "**不画图直接盲写积分限**：遇到 $P(X>Y)$、$P(X+Y\\le 1)$ 必须先画 $G\\cap D$ 阴影图，再定内、外层上下限。",
      "**默认 $F(x,y)=F_X(x)F_Y(y)$**：只有在 $X,Y$ 相互独立时才成立，不能未经判断直接相乘。"
    ],
    quiz: [
      {
        q: "二维随机变量 $(X,Y)$ 的联合密度函数 $f(x,y)$ 一定满足 $\\int_{-\\infty}^{+\\infty}\\int_{-\\infty}^{+\\infty}f(x,y)\\,\\mathrm{d}x\\mathrm{d}y=1$。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "A",
        explain: "联合概率密度非负且在整个平面上的二重积分为 $1$（归一性）。",
        kind: "联合密度"
      },
      {
        q: "若联合分布函数 $F(x,y)$ 存在，则 $F(x,+\\infty)$ 表示 $(X,Y)$ 的<b>联合</b>分布函数。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "B",
        explain: "$F(x,+\\infty)=P(X\\le x)=F_X(x)$ 是 $X$ 的<b>边缘</b>分布函数，不是联合分布函数。",
        kind: "联合与边缘"
      },
      {
        q: "对任意二维随机变量 $(X,Y)$ 的联合分布函数 $F(x,y)$，必有 $F(x,-\\infty)=$______。",
        type: "fill",
        answer: "0",
        explain: "只要有一个变量趋于 $-\\infty$，事件 $\\{X\\le x, Y\\le -\\infty\\}$ 概率趋于 $0$，故 $F(x,-\\infty)=0$。",
        kind: "联合分布函数性质"
      },
      {
        q: "设二维随机变量 $(\\xi,\\eta)$ 的联合密度为 $f(x,y)=cx^2y$（$x^2\\le y\\le 1$），其余为 $0$，则 $c=$（　）。",
        type: "single",
        options: ["$\\dfrac{21}{4}$", "$\\dfrac{21}{2}$", "$\\dfrac{7}{4}$", "$\\dfrac{7}{2}$"],
        answer: "A",
        explain: "$1=\\int_{-1}^{1}\\mathrm{d}x\\int_{x^2}^{1}cx^2y\\,\\mathrm{d}y=\\dfrac{4c}{21}$，故 $c=\\dfrac{21}{4}=5.25$。（2023-24 选择真题）",
        kind: "归一求参"
      },
      {
        q: "设 $F(x,y)$ 为 $(X,Y)$ 的联合分布函数，则 $P(a<X\\le b,\\ c<Y\\le d)=$（　）。",
        type: "single",
        options: [
          "$F(b,d)-F(b,c)-F(a,d)+F(a,c)$",
          "$F(b,d)-F(a,c)$",
          "$F(b,d)-F(b,c)-F(a,d)-F(a,c)$",
          "$F(b,d)+F(b,c)+F(a,d)-F(a,c)$"
        ],
        answer: "A",
        explain: "矩形概率公式口诀「$+--+$」：$F(b,d)-F(b,c)-F(a,d)+F(a,c)$。",
        kind: "矩形概率"
      }
    ],
    examIds: [
      "A1718-18",
      "B1718-23",
      "B1718-24",
      "D2324-13",
      "P1819-13",
      "Q1819-25",
      "P2223A-12",
      "PBANK-51"
    ]
  };

  S["3.2"] = {
    id: "3.2",
    title: "边缘分布",
    heat: "🔥",
    tier: "must",
    badgeLabel: "必考",
    freq: 18,
    chapter: "ch3",
    hasCourseware: true,
    filled: true,
    intuition: [
      "**边缘分布就是把二维「拍扁成一维投影」**：想只看 $X$ 自己怎么分布、彻底不管 $Y$，就把 $Y$ 的所有可能全加起来（离散型算**行和**）或全积掉（连续型对 **$y$ 积分**）。因为求和结果写在表格最右边和最底边的「边缘」位置，所以叫边缘分布！",
      "**本节头号判断题金句**：**联合分布可以唯一确定边缘分布；但反过来，边缘分布不能唯一确定联合分布！**（打个比方：知道一个立体物体，能唯一画出它的正视图和侧视图；但只看正视图和侧视图，可能拼出好几种不同的立体物体——比如两个二维正态边缘完全一样，但相关系数 $\\rho$ 不同！）",
      "**非矩形支集求边缘密度的救命画图法**：算 $f_X(x)$ 时，**固定一个 $x$ 向上画竖线**，竖线从哪条曲线穿进支集 $D$、从哪条曲线穿出，这两个 $y$ 表达式就是积分的**下限和上限**；算 $f_Y(y)$ 时，**固定一个 $y$ 向右画横线**，看 $x$ 从哪条曲线进、哪条曲线出！",
      "**二维正态与二维均匀的边缘辨析**：二维正态分布的两个边缘分布**一定**仍是一维正态分布；矩形区域上的二维均匀分布边缘仍是一维均匀分布，但**非矩形区域（如圆盘、抛物线与直线围成区域）上的二维均匀分布，边缘不再均匀**！"
    ],
    triggers: [
      {
        kw: "看到二维离散分布表，要求求边缘分布律或边缘分布函数 $F_X(x)$",
        action: "行和给 $X$（$p_{i\\cdot}=\\sum_j p_{ij}$），列和给 $Y$（$p_{\\cdot j}=\\sum_i p_{ij}$）；求 $F_X(x)$ 必须把行和逐段累加成分段函数",
        formula: "$p_{i\\cdot}=\\sum_{j}p_{ij},\\quad p_{\\cdot j}=\\sum_{i}p_{ij},\\quad F_X(x)=\\sum_{x_i\\le x}p_{i\\cdot}$"
      },
      {
        kw: "看到二维连续联合密度 $f(x,y)$，求边缘密度 $f_X(x),\\ f_Y(y)$",
        action: "求 $f_X(x)$ 对 $y$ 积分（固定 $x$ 画竖线定 $y$ 的上下限）；求 $f_Y(y)$ 对 $x$ 积分（固定 $y$ 画横线定 $x$ 的左右限）",
        formula: "$f_X(x)=\\int_{-\\infty}^{+\\infty}f(x,y)\\,\\mathrm{d}y,\\qquad f_Y(y)=\\int_{-\\infty}^{+\\infty}f(x,y)\\,\\mathrm{d}x$"
      },
      {
        kw: "看到判断题「边缘分布可以唯一确定联合分布」「反之也成立」",
        action: "秒判错误！牢记只能单向「联合 $\\to$ 边缘」，边缘丢失了变量间的关联信息",
        formula: "$F(x,y)\\Longrightarrow (F_X(x),F_Y(y)),\\qquad (F_X,F_Y)\\not\\Longrightarrow F(x,y)$"
      },
      {
        kw: "看到「二维正态分布 $(X,Y)\\sim N(\\mu_1,\\mu_2;\\sigma_1^2,\\sigma_2^2;\\rho)$ 的边缘分布」",
        action: "直接读出 $X\\sim N(\\mu_1,\\sigma_1^2)$、$Y\\sim N(\\mu_2,\\sigma_2^2)$，边缘与 $\\rho$ 完全无关",
        formula: "$X\\sim N(\\mu_1,\\sigma_1^2),\\qquad Y\\sim N(\\mu_2,\\sigma_2^2)$"
      }
    ],
    definition: "设 $(X,Y)$ 的联合分布函数为 $F(x,y)$，称\n$$F_X(x)=P\\{X\\le x\\}=F(x,+\\infty),\\qquad F_Y(y)=P\\{Y\\le y\\}=F(+\\infty,y)$$\n分别为 $(X,Y)$ 关于 $X$ 和关于 $Y$ 的<b>边缘分布函数</b>。\n\n（1）<b>二维离散型边缘分布律</b>：$p_{i\\cdot}=P\\{X=x_i\\}=\\displaystyle\\sum_{j}p_{ij}$（第 $i$ 行和），$p_{\\cdot j}=P\\{Y=y_j\\}=\\displaystyle\\sum_{i}p_{ij}$（第 $j$ 列和）。\n（2）<b>二维连续型边缘概率密度</b>：\n$$f_X(x)=\\int_{-\\infty}^{+\\infty}f(x,y)\\,\\mathrm{d}y,\\qquad f_Y(y)=\\int_{-\\infty}^{+\\infty}f(x,y)\\,\\mathrm{d}x$$\n重要结论：联合分布可以唯一确定两个边缘分布，但<b>边缘分布一般不能唯一确定联合分布</b>（除非额外已知 $X,Y$ 独立）。",
    formulas: [
      {
        tex: "$p_{i\\cdot}=\\sum_{j}p_{ij},\\qquad p_{\\cdot j}=\\sum_{i}p_{ij}$",
        pre: "离散型边缘分布律（行和与列和）",
        note: "求完务必核对 $\\sum_i p_{i\\cdot}=1$ 且 $\\sum_j p_{\\cdot j}=1$。"
      },
      {
        tex: "$F_X(x)=\\sum_{x_i\\le x}p_{i\\cdot}$",
        pre: "由边缘分布律写边缘分布函数",
        note: "必须按 $x_1<x_2<\\dots$ 分段逐段累加，别只写单个行和！"
      },
      {
        tex: "$f_X(x)=\\int_{-\\infty}^{+\\infty}f(x,y)\\,\\mathrm{d}y,\\qquad f_Y(y)=\\int_{-\\infty}^{+\\infty}f(x,y)\\,\\mathrm{d}x$",
        pre: "连续型边缘概率密度",
        note: "<b>求谁的边缘就对另一个变量积分</b>！非矩形支集的上下限是变量函数，不是常数。"
      },
      {
        tex: "$F_X(x)=F(x,+\\infty),\\qquad F_Y(y)=F(+\\infty,y)$",
        pre: "由联合分布函数求边缘分布函数",
        note: "把不需要的变量推向 $+\\infty$。"
      },
      {
        tex: "$(X,Y)\\sim N(\\mu_1,\\mu_2;\\sigma_1^2,\\sigma_2^2;\\rho)\\Longrightarrow X\\sim N(\\mu_1,\\sigma_1^2),\\ Y\\sim N(\\mu_2,\\sigma_2^2)$",
        pre: "二维正态的边缘分布",
        note: "边缘分布与相关系数 $\\rho$ 无关，这恰好是「边缘不能定联合」的最佳证明。"
      }
    ],
    mnemonics: [
      "**求谁的边缘，就把另一个变量加光（表）或积光（密度）。**",
      "**算 $f_X(x)$ 固定 $x$ 画竖线，算 $f_Y(y)$ 固定 $y$ 画横线；进出曲线即上下限。**",
      "**联合定边缘唯一，边缘推联合不行；二维正态边缘必正态。**"
    ],
    sop: [
      "① <b>离散型表格题</b>：先在表格最右加一列写行和 $p_{i\\cdot}$，最底加一行写列和 $p_{\\cdot j}$，核对总和 $=1$；若题目要 $F_X(x)$ 再把行和分段累加；",
      "② <b>连续型密度题先画支集 $D$</b>：标清所有边界方程与交点坐标；",
      "③ <b>求 $f_X(x)$</b>：先标出 $x$ 的投影范围（如 $a<x<b$），在范围外写 $0$；对范围内任一固定 $x$ 画竖线定 $y$ 的下界 $y_1(x)$ 和上界 $y_2(x)$，计算 $\\int_{y_1(x)}^{y_2(x)}f(x,y)\\,\\mathrm{d}y$；",
      "④ <b>求 $f_Y(y)$</b>：同理先标 $y$ 的投影范围，固定 $y$ 画横线定 $x$ 的左界 $x_1(y)$ 和右界 $x_2(y)$，计算 $\\int_{x_1(y)}^{x_2(y)}f(x,y)\\,\\mathrm{d}x$；",
      "⑤ <b>必做归一验算</b>：算完检查 $\\int f_X(x)\\,\\mathrm{d}x=1$ 且 $\\int f_Y(y)\\,\\mathrm{d}y=1$，能立刻抓出定限或计算错误。"
    ],
    examples: [
      {
        stem: "设二维随机变量 $(\\xi,\\eta)$ 的联合密度函数为 $$f(x,y)=\\begin{cases} Ae^{-(3x+4y)}, & x>0,\\ y>0 \\\\ 0, & \\text{其他} \\end{cases}$$ 求：（1）常数 $A$；（2）$\\xi$ 和 $\\eta$ 的边缘密度 $f_\\xi(x),\\ f_\\eta(y)$；（3）$P((\\xi,\\eta)\\in D)$，其中 $D=\\{(x,y)\\mid 0<x\\le 1,\\ 0<y\\le 2\\}$。（2017-18 A 卷计算大题）",
        hint: "支集是第一象限（矩形），先分离变量算 $A$，再分别对 $y$、对 $x$ 从 $0$ 积到 $+\\infty$。",
        steps: [
          "第一步：由归一性定 $A$：\n$1=\\int_0^{+\\infty}\\int_0^{+\\infty}Ae^{-3x}e^{-4y}\\,\\mathrm{d}x\\mathrm{d}y=A\\left(\\int_0^{+\\infty}e^{-3x}\\,\\mathrm{d}x\\right)\\left(\\int_0^{+\\infty}e^{-4y}\\,\\mathrm{d}y\\right)=A\\cdot\\dfrac{1}{3}\\cdot\\dfrac{1}{4}=\\dfrac{A}{12}$，故 $A=12$；",
          "第二步：求 $f_\\xi(x)$：当 $x\\le 0$ 时 $f(x,y)\\equiv 0$，故 $f_\\xi(x)=0$；当 $x>0$ 时固定 $x$，对 $y$ 从 $0$ 积到 $+\\infty$：\n$f_\\xi(x)=\\int_0^{+\\infty}12e^{-3x-4y}\\,\\mathrm{d}y=12e^{-3x}\\int_0^{+\\infty}e^{-4y}\\,\\mathrm{d}y=12e^{-3x}\\left[-\\dfrac{1}{4}e^{-4y}\\right]_0^{+\\infty}=12e^{-3x}\\cdot\\dfrac{1}{4}=3e^{-3x}$；",
          "第三步：求 $f_\\eta(y)$：当 $y\\le 0$ 时 $f_\\eta(y)=0$；当 $y>0$ 时固定 $y$，对 $x$ 从 $0$ 积到 $+\\infty$：\n$f_\\eta(y)=\\int_0^{+\\infty}12e^{-3x-4y}\\,\\mathrm{d}x=12e^{-4y}\\left[-\\dfrac{1}{3}e^{-3x}\\right]_0^{+\\infty}=4e^{-4y}$；",
          "第四步：求矩形区域概率 $P((\\xi,\\eta)\\in D)$：\n$P=\\int_0^1\\int_0^2 12e^{-3x}e^{-4y}\\,\\mathrm{d}y\\,\\mathrm{d}x=\\left(\\int_0^1 3e^{-3x}\\,\\mathrm{d}x\\right)\\left(\\int_0^2 4e^{-4y}\\,\\mathrm{d}y\\right)=\\left[-e^{-3x}\\right]_0^1\\left[-e^{-4y}\\right]_0^2=(1-e^{-3})(1-e^{-8})\\approx 0.9502\\times 0.9997\\approx 0.9499$。"
        ],
        solution: "（1）$A=12$；（2）$f_\\xi(x)=3e^{-3x}\\ (x>0)$，$f_\\eta(y)=4e^{-4y}\\ (y>0)$，其余均为 $0$；（3）$(1-e^{-3})(1-e^{-8})\\approx 0.9499$。",
        answer: "（1）$A=12$　（2）$f_\\xi(x)=3e^{-3x}\\ (x>0),\\ f_\\eta(y)=4e^{-4y}\\ (y>0)$　（3）$(1-e^{-3})(1-e^{-8})$"
      },
      {
        stem: "设二维随机变量 $(X,Y)$ 在由抛物线 $y=x^2$ 与直线 $y=x$ 所围成的平面区域 $D$ 上服从均匀分布。求：（1）联合概率密度 $f(x,y)$；（2）两个边缘概率密度 $f_X(x)$ 与 $f_Y(y)$。（本校课件 3-2-2 例 2，非矩形定限必会！）",
        hint: "先求交点算面积 $S_D$，再用「固定 $x$ 画竖线」与「固定 $y$ 画横线」分别定上下限。",
        steps: [
          "第一步：求两曲线交点并算面积 $S_D$。联立 $y=x^2$ 与 $y=x$ 得 $x^2-x=0\\Rightarrow x=0$ 或 $x=1$，交点为 $(0,0)$ 和 $(1,1)$。在 $(0,1)$ 内直线 $y=x$ 在抛物线 $y=x^2$ 上方：\n$S_D=\\int_0^1(x-x^2)\\,\\mathrm{d}x=\\left[\\dfrac{x^2}{2}-\\dfrac{x^3}{3}\\right]_0^1=\\dfrac{1}{2}-\\dfrac{1}{3}=\\dfrac{1}{6}$；",
          "第二步：写出联合密度：$f(x,y)=\\begin{cases} 6, & x^2\\le y\\le x,\\ 0\\le x\\le 1 \\\\ 0, & \\text{其他} \\end{cases}$；",
          "第三步：求 $f_X(x)$。$D$ 在 $x$ 轴上的投影为 $[0,1]$，故 $x\\notin[0,1]$ 时 $f_X(x)=0$。对 $0\\le x\\le 1$ 固定 $x$ 画竖线，从下边界 $y=x^2$ 进、上边界 $y=x$ 出：\n$f_X(x)=\\int_{x^2}^{x}6\\,\\mathrm{d}y=6\\left[y\\right]_{x^2}^{x}=6(x-x^2)\\quad(0\\le x\\le 1)$；",
          "第四步：求 $f_Y(y)$。$D$ 在 $y$ 轴上的投影为 $[0,1]$，故 $y\\notin[0,1]$ 时 $f_Y(y)=0$。对 $0\\le y\\le 1$ 固定 $y$ 画横线，左边界为直线 $x=y$、右边界为抛物线右支 $x=\\sqrt{y}$：\n$f_Y(y)=\\int_{y}^{\\sqrt{y}}6\\,\\mathrm{d}x=6\\left[x\\right]_{y}^{\\sqrt{y}}=6(\\sqrt{y}-y)\\quad(0\\le y\\le 1)$；",
          "第五步：归一验算：$\\int_0^1 6(x-x^2)\\,\\mathrm{d}x=6\\left(\\frac{1}{2}-\\frac{1}{3}\\right)=1$；$\\int_0^1 6(y^{1/2}-y)\\,\\mathrm{d}y=6\\left[\\frac{2}{3}y^{3/2}-\\frac{1}{2}y^2\\right]_0^1=6\\left(\\frac{2}{3}-\\frac{1}{2}\\right)=1$ ✓。注意：非矩形区域均匀分布的边缘密度<b>不再是常数（不再均匀）</b>！"
        ],
        solution: "（1）$f(x,y)=6\\ ((x,y)\\in D)$，其余 $0$；（2）$f_X(x)=6(x-x^2)\\ (0\\le x\\le 1)$，$f_Y(y)=6(\\sqrt{y}-y)\\ (0\\le y\\le 1)$，其余均为 $0$。",
        answer: "（1）$f=6\\ ((x,y)\\in D)$　（2）$f_X(x)=6(x-x^2)$；$f_Y(y)=6(\\sqrt{y}-y)$"
      },
      {
        stem: "已知二维离散型随机变量 $(\\xi,\\eta)$ 的联合分布律如下表所示，求：（1）$\\xi$ 的边缘分布函数 $F_\\xi(x)$；（2）判断 $\\xi$ 与 $\\eta$ 是否相互独立。（2023-24 D 卷计算大题）<table class='cheat' style='min-width:0'><thead><tr><th>$\\xi\\backslash\\eta$</th><th>$0$</th><th>$1$</th><th>$2$</th></tr></thead><tbody><tr><td>$1$</td><td>$1/8$</td><td>$1/8$</td><td>$1/4$</td></tr><tr><td>$2$</td><td>$1/4$</td><td>$1/8$</td><td>$1/8$</td></tr></tbody></table>",
        hint: "（1）先求行和，再把行和累加成分段函数；（2）算出列和，只要找到一格满足 $p_{ij}\\ne p_{i\\cdot}p_{\\cdot j}$ 即可判不独立！",
        steps: [
          "第一步：计算行和（$\\xi$ 的边缘分布律）：\n$P(\\xi=1)=\\dfrac{1}{8}+\\dfrac{1}{8}+\\dfrac{1}{4}=\\dfrac{1}{2}$；\n$P(\\xi=2)=\\dfrac{1}{4}+\\dfrac{1}{8}+\\dfrac{1}{8}=\\dfrac{1}{2}$。（验算 $\\dfrac{1}{2}+\\dfrac{1}{2}=1$ ✓）",
          "第二步：由边缘分布律分段累加写出 $F_\\xi(x)=P(\\xi\\le x)$：\n① 当 $x<1$ 时，$F_\\xi(x)=0$；\n② 当 $1\\le x<2$ 时，$F_\\xi(x)=P(\\xi=1)=\\dfrac{1}{2}$；\n③ 当 $x\\ge 2$ 时，$F_\\xi(x)=P(\\xi=1)+P(\\xi=2)=\\dfrac{1}{2}+\\dfrac{1}{2}=1$；",
          "第三步：计算列和（$\\eta$ 的边缘分布律）：\n$P(\\eta=0)=\\dfrac{1}{8}+\\dfrac{1}{4}=\\dfrac{3}{8}$；$P(\\eta=1)=\\dfrac{1}{8}+\\dfrac{1}{8}=\\dfrac{1}{4}$；$P(\\eta=2)=\\dfrac{1}{4}+\\dfrac{1}{8}=\\dfrac{3}{8}$。（验算 $\\dfrac{3}{8}+\\dfrac{1}{4}+\\dfrac{3}{8}=1$ ✓）",
          "第四步：逐格核验独立性：取格子 $(\\xi=1,\\eta=0)$，$P(\\xi=1,\\eta=0)=\\dfrac{1}{8}$，而边缘之积 $P(\\xi=1)P(\\eta=0)=\\dfrac{1}{2}\\times\\dfrac{3}{8}=\\dfrac{3}{16}$。因 $\\dfrac{1}{8}\\ne\\dfrac{3}{16}$，故 $\\xi$ 与 $\\eta$ <b>不相互独立</b>。（提醒：格子 $(\\xi=1,\\eta=1)$ 恰好有 $\\frac{1}{8}=\\frac{1}{2}\\cdot\\frac{1}{4}$，千万不能只看一格相等就判独立！）"
        ],
        solution: "（1）$F_\\xi(x)=\\begin{cases}0,&x<1\\\\\\frac{1}{2},&1\\le x<2\\\\1,&x\\ge 2\\end{cases}$；（2）不独立（因 $P(\\xi=1,\\eta=0)=\\dfrac{1}{8}\\ne\\dfrac{3}{16}=P(\\xi=1)P(\\eta=0)$）。",
        answer: "（1）$F_\\xi(x)=0\\ (x<1),\\ \\frac{1}{2}\\ (1\\le x<2),\\ 1\\ (x\\ge 2)$　（2）不独立"
      },
      {
        stem: "设二维随机变量 $(\\xi,\\eta)$ 的概率密度函数为 $$f(x,y)=\\begin{cases} \\dfrac{1}{4}, & -1\\le x\\le 1,\\ -1\\le y\\le 1 \\\\ 0, & \\text{其他} \\end{cases}$$ 求：（1）$(\\xi,\\eta)$ 落入单位圆 $x^2+y^2\\le 1$ 内的概率；（2）$\\xi$ 的边缘密度 $f_\\xi(x)$。（2023-24 D 卷 & 2017-18 B 卷真题）",
        hint: "支集是边长为 2 的正方形 $[-1,1]^2$，单位圆完全包含在正方形内部！",
        steps: [
          "第一步：检查区域包含关系。单位圆 $G=\\{(x,y)\\mid x^2+y^2\\le 1\\}$ 完全落在正方形支集 $D=[-1,1]\\times[-1,1]$ 内，故 $G\\cap D=G$；",
          "第二步：求（1）：密度在 $G$ 上恒为常数 $\\dfrac{1}{4}$，故\n$P(\\xi^2+\\eta^2\\le 1)=\\iint_{x^2+y^2\\le 1}\\dfrac{1}{4}\\,\\mathrm{d}x\\mathrm{d}y=\\dfrac{1}{4}\\cdot S_{\\text{圆}}=\\dfrac{1}{4}\\cdot\\pi\\cdot 1^2=\\dfrac{\\pi}{4}$；",
          "第三步：求（2）：当 $|x|>1$ 时 $f_\\xi(x)=0$；当 $-1\\le x\\le 1$ 时固定 $x$，对 $y$ 从 $-1$ 积到 $1$：\n$f_\\xi(x)=\\int_{-1}^{1}\\dfrac{1}{4}\\,\\mathrm{d}y=\\dfrac{1}{4}\\left[y\\right]_{-1}^{1}=\\dfrac{1}{4}\\cdot 2=\\dfrac{1}{2}$。\n即 $\\xi\\sim U(-1,1)$。"
        ],
        solution: "（1）$\\dfrac{\\pi}{4}$；（2）$f_\\xi(x)=\\begin{cases}\\frac{1}{2},&-1\\le x\\le 1\\\\0,&\\text{其他}\\end{cases}$。",
        answer: "（1）$\\dfrac{\\pi}{4}$　（2）$f_\\xi(x)=\\dfrac{1}{2}\\ (|x|\\le 1)$，其余 $0$"
      }
    ],
    pitfalls: [
      "**把「联合定边缘」和「边缘定联合」记反**：只能从联合推边缘，绝不能从边缘唯一还原联合（卷 1、卷 2 连年考判断）。",
      "**非矩形区域积分上下限写成常数**：例如 $y=x^2$ 与 $y=x$ 围成区域，算 $f_X(x)$ 上下限是 $x^2$ 到 $x$，不是 $0$ 到 $1$！",
      "**求 $f_X(x)$ 错对 $x$ 积分**：求谁的边缘就对<b>另一个变量</b>积分（结果必须只含自己的字母）。",
      "**写边缘密度漏写分段区间和「其他为 0」**：不标清 $0\\le x\\le 1$ 等于没把边缘密度写完整。",
      "**矩形 vs 非矩形二维均匀分布**：矩形区域 $[a,b]\\times[c,d]$ 上的二维均匀分布，边缘仍是均匀分布；但圆域、三角形、抛物线区域上的二维均匀分布，边缘<b>不再是</b>均匀分布！"
    ],
    quiz: [
      {
        q: "二维随机变量的联合分布可以唯一确定它的边缘分布，反之也成立。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "B",
        explain: "只能单向由联合确定边缘；边缘丢失了变量间的关联信息，不能唯一确定联合。（2017-18 A/B 卷真题）",
        kind: "联合与边缘"
      },
      {
        q: "二维正态分布的两个边缘分布仍然是正态分布。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "A",
        explain: "$(X,Y)\\sim N(\\mu_1,\\mu_2;\\sigma_1^2,\\sigma_2^2;\\rho)\\Rightarrow X\\sim N(\\mu_1,\\sigma_1^2),\\ Y\\sim N(\\mu_2,\\sigma_2^2)$。（2017-18 A 卷真题）",
        kind: "二维正态"
      },
      {
        q: "矩形区域 $[a,b]\\times[c,d]$ 上的二维均匀分布，其两个边缘分布仍为均匀分布。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "A",
        explain: "矩形支集上 $f_X(x)=\\int_c^d\\frac{1}{(b-a)(d-c)}\\,\\mathrm{d}y=\\frac{1}{b-a}$ 仍均匀（注意：若为圆域/三角形等非矩形支集则边缘不再均匀）。",
        kind: "二维均匀"
      },
      {
        q: "二维连续型随机变量的边缘密度 $f_X(x)$ 等于（　）。",
        type: "single",
        options: [
          "$\\int_{-\\infty}^{+\\infty}f(x,y)\\,\\mathrm{d}y$",
          "$\\int_{-\\infty}^{+\\infty}f(x,y)\\,\\mathrm{d}x$",
          "$\\sum_j p_{ij}$",
          "$F(x,+\\infty)$"
        ],
        answer: "A",
        explain: "求 $X$ 的边缘密度应对另一个变量 $y$ 在 $(-\\infty,+\\infty)$ 上积分。",
        kind: "边缘密度"
      },
      {
        q: "设联合分布律中 $p_{11}=\\dfrac{1}{6}$，行和 $p_{1\\cdot}=\\dfrac{1}{3}$，列和 $p_{\\cdot 1}=\\dfrac{1}{2}$，则 $p_{11}=p_{1\\cdot}p_{\\cdot 1}$ 成立。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "A",
        explain: "$p_{1\\cdot}p_{\\cdot 1}=\\dfrac{1}{3}\\times\\dfrac{1}{2}=\\dfrac{1}{6}=p_{11}$，该格等式成立（注意：判断整个二维变量独立仍需验证所有格子）。",
        kind: "边缘与独立"
      }
    ],
    examIds: [
      "A1718-3",
      "A1718-9",
      "A1718-25",
      "B1718-7",
      "B1718-8",
      "D2223-23",
      "D2324-17",
      "D2324-18",
      "P1819-17",
      "P1819-18",
      "P2223B-14",
      "PBANK-11",
      "PBANK-80",
      "PBANK-81",
      "PBANK-87",
      "PBANK-98"
    ]
  };

  S["3.3"] = {
    id: "3.3",
    title: "条件分布",
    heat: "📎",
    tier: "low",
    badgeLabel: "低频",
    freq: 0,
    chapter: "ch3",
    hasCourseware: true,
    filled: true,
    intuition: [
      "**条件分布 = 把二维曲面「切一刀」后重新归一化**：假设已经固定知道 $Y=y$，你沿着水平线 $Y=y$ 把联合密度山峰切出一块纵断面 $f(x,y)$；为了这块纵断面下的面积重新等于 $1$，只需把高度统一除以这块断面的总面积——而断面的总面积正好就是边缘密度 $f_Y(y)$！",
      "**公式结构与第 1 章条件概率完全一致**：离散型是「格子概率 ÷ 对应行和/列和」；连续型因为单点概率 $P(Y=y)=0$ 不能直接相除，就改成「联合密度 ÷ 被条件变量的边缘密度」。",
      "**最容易忘写的得分点**：求条件密度 $f_{X\\mid Y}(x\\mid y)$ 时，**$y$ 是被钉死的常数，$x$ 才是自变量**！你必须同时写清楚 **$x$ 的取值范围（往往随 $y$ 变！）** 以及 **条件 $y$ 的有效范围（保证分母 $f_Y(y)>0$）**。",
      "**为什么本节期末考频低却仍要懂**：因为它是理解 3.4 独立性的钥匙——如果条件分布里压根不含条件值（$f_{X\\mid Y}(x\\mid y)=f_X(x)$），就说明知道 $Y$ 对 $X$ 毫无影响，即 $X$ 与 $Y$ 相互独立！"
    ],
    triggers: [
      {
        kw: "看到「给定 $X=x_i$，求 $Y$ 的条件分布律 $P(Y=y_j\\mid X=x_i)$」",
        action: "把第 $i$ 行每一格除以第 $i$ 行的行和 $p_{i\\cdot}$（需 $p_{i\\cdot}>0$），验算该行商之和为 $1$",
        formula: "$P(Y=y_j\\mid X=x_i)=\\dfrac{p_{ij}}{p_{i\\cdot}}$"
      },
      {
        kw: "看到「已知联合密度 $f(x,y)$，求条件密度 $f_{X\\mid Y}(x\\mid y)$ 或 $f_{Y\\mid X}(y\\mid x)$」",
        action: "先求竖线右边变量的边缘密度作分母，再用联合密度除以它，最后写全自变量区间与条件有效区间",
        formula: "$f_{X\\mid Y}(x\\mid y)=\\dfrac{f(x,y)}{f_Y(y)}\\quad(f_Y(y)>0)$"
      },
      {
        kw: "看到「已知边缘密度 $f_X(x)$ 和条件密度 $f_{Y\\mid X}(y\\mid x)$，反求联合密度 $f(x,y)$」",
        action: "直接用连续型乘法公式把两者相乘",
        formula: "$f(x,y)=f_X(x)\\,f_{Y\\mid X}(y\\mid x)=f_Y(y)\\,f_{X\\mid Y}(x\\mid y)$"
      }
    ],
    definition: "设 $(X,Y)$ 为二维随机变量：\n\n（1）<b>离散型条件分布律</b>：对固定的 $i$，若 $p_{i\\cdot}>0$，称\n$$P\\{Y=y_j\\mid X=x_i\\}=\\frac{p_{ij}}{p_{i\\cdot}},\\qquad j=1,2,\\dots$$\n为在 $X=x_i$ 条件下 $Y$ 的条件分布律（对偶地，$P\\{X=x_i\\mid Y=y_j\\}=p_{ij}/p_{\\cdot j}$）。\n\n（2）<b>连续型条件概率密度</b>：对固定的 $y$，若边缘密度 $f_Y(y)>0$，称\n$$f_{X\\mid Y}(x\\mid y)=\\frac{f(x,y)}{f_Y(y)}$$\n为在 $Y=y$ 条件下 $X$ 的<b>条件概率密度</b>（对偶地，$f_{Y\\mid X}(y\\mid x)=f(x,y)/f_X(x)$）。条件密度关于主变量积分恒为 $1$。",
    formulas: [
      {
        tex: "$P(Y=y_j\\mid X=x_i)=\\dfrac{p_{ij}}{p_{i\\cdot}}\\ (p_{i\\cdot}>0),\\qquad P(X=x_i\\mid Y=y_j)=\\dfrac{p_{ij}}{p_{\\cdot j}}\\ (p_{\\cdot j}>0)$",
        pre: "离散型条件分布律",
        note: "竖线右边是谁，分母就是谁的边缘概率（行和给 $X$，列和给 $Y$）。"
      },
      {
        tex: "$f_{X\\mid Y}(x\\mid y)=\\dfrac{f(x,y)}{f_Y(y)}\\ (f_Y(y)>0),\\qquad f_{Y\\mid X}(y\\mid x)=\\dfrac{f(x,y)}{f_X(x)}\\ (f_X(x)>0)$",
        pre: "连续型条件密度",
        note: "必须注明分母大于 $0$ 的条件范围以及分子非零的主变量区间。"
      },
      {
        tex: "$f(x,y)=f_Y(y)\\,f_{X\\mid Y}(x\\mid y)=f_X(x)\\,f_{Y\\mid X}(y\\mid x)$",
        pre: "二维连续型乘法公式",
        note: "已知一个边缘和一个条件密度，相乘即还原联合密度。"
      },
      {
        tex: "$f_{X\\mid Y}(x\\mid y)=f_X(x)\\iff X\\text{ 与 }Y\\text{ 相互独立}$",
        pre: "条件分布与独立性的等价关系",
        note: "条件密度完全不含条件变量 $y$（且范围不依赖 $y$）时，两变量独立。"
      }
    ],
    mnemonics: [
      "**条件分布 = 联合除以被条件者的边缘。**",
      "**条件密度里条件变量当常数，主变量范围和条件范围缺一不可。**",
      "**条件分布不含条件值 $\\iff$ 相互独立。**"
    ],
    sop: [
      "① <b>盯住竖线右边</b>：确认谁是条件变量，先算出它的边缘概率或边缘密度（分母）；",
      "② <b>标出分母大于 0 的范围</b>：写出条件变量的有效区间（如 $-1<y<1$）；",
      "③ <b>相除化简</b>：用联合概率/密度除以边缘概率/密度；",
      "④ <b>写清主变量区间</b>：在支集不等式中把条件变量当常数，解出主变量的取值区间（区间外补 $0$）；",
      "⑤ <b>归一验算</b>：对主变量求和或积分，结果必须等于 $1$。"
    ],
    examples: [
      {
        stem: "设二维随机变量 $(X,Y)$ 在单位圆盘 $D=\\{(x,y)\\mid x^2+y^2\\le 1\\}$ 上服从均匀分布，求条件概率密度 $f_{X\\mid Y}(x\\mid y)$。（本校课件 3-3-2 例 1）",
        hint: "先求圆面积定联合密度 $f(x,y)=\\dfrac{1}{\\pi}$，再固定 $y\\in(-1,1)$ 积出边缘密度 $f_Y(y)$，最后相除并写清 $x,y$ 范围。",
        steps: [
          "第一步：单位圆盘面积 $S_D=\\pi\\cdot 1^2=\\pi$，故联合密度为 $f(x,y)=\\dfrac{1}{\\pi}$（$x^2+y^2\\le 1$），其余为 $0$；",
          "第二步：求 $Y$ 的边缘密度 $f_Y(y)$。当 $|y|\\ge 1$ 时 $f_Y(y)=0$；当 $-1<y<1$ 时固定 $y$ 画横线，由 $x^2+y^2\\le 1$ 得 $-\\sqrt{1-y^2}\\le x\\le\\sqrt{1-y^2}$：\n$f_Y(y)=\\int_{-\\sqrt{1-y^2}}^{\\sqrt{1-y^2}}\\dfrac{1}{\\pi}\\,\\mathrm{d}x=\\dfrac{2\\sqrt{1-y^2}}{\\pi}\\quad(-1<y<1)$；",
          "第三步：当 $-1<y<1$（保证 $f_Y(y)>0$）时，作商得条件密度：\n$f_{X\\mid Y}(x\\mid y)=\\dfrac{f(x,y)}{f_Y(y)}=\\dfrac{1/\\pi}{2\\sqrt{1-y^2}/\\pi}=\\dfrac{1}{2\\sqrt{1-y^2}}$，其中 $-\\sqrt{1-y^2}\\le x\\le\\sqrt{1-y^2}$，其余为 $0$；",
          "第四步：几何直觉与验算：给定 $Y=y$ 时，$X$ 在弦长区间 $[-\\sqrt{1-y^2},\\sqrt{1-y^2}]$ 上服从均匀分布，对 $x$ 积分 $=\\dfrac{2\\sqrt{1-y^2}}{2\\sqrt{1-y^2}}=1$ ✓。由于区间依赖 $y$，$(X,Y)$ 显然不独立。"
        ],
        solution: "当 $-1<y<1$ 时，$f_{X\\mid Y}(x\\mid y)=\\begin{cases}\\dfrac{1}{2\\sqrt{1-y^2}},&-\\sqrt{1-y^2}\\le x\\le\\sqrt{1-y^2}\\\\0,&\\text{其他}\\end{cases}$。",
        answer: "$f_{X\\mid Y}(x\\mid y)=\\dfrac{1}{2\\sqrt{1-y^2}}\\ (|x|\\le\\sqrt{1-y^2},\\ |y|<1)$"
      },
      {
        stem: "随机变量 $X$ 等可能地在 $1,2,3,4$ 中取值，给定 $X=i$ 时 $Y$ 等可能地在 $1,2,\\dots,i$ 中取整数。求 $P(Y=1\\mid X=2)$、$P(Y=2\\mid X=2)$ 以及反向条件概率 $P(X=2\\mid Y=1)$。",
        hint: "先用乘法公式写出联合分布律 $p_{ij}=P(X=i)P(Y=j\\mid X=i)=\\dfrac{1}{4i}\\ (j\\le i)$，再算列和 $p_{\\cdot 1}$。",
        steps: [
          "第一步：写联合分布律：$P(X=i)=\\dfrac{1}{4}\\ (i=1,2,3,4)$，$P(Y=j\\mid X=i)=\\dfrac{1}{i}\\ (1\\le j\\le i)$，故 $p_{ij}=\\dfrac{1}{4i}\\ (1\\le j\\le i\\le 4)$，其余 $0$；",
          "第二步：直接得 $P(Y=1\\mid X=2)=P(Y=2\\mid X=2)=\\dfrac{1}{2}$（也可由 $p_{21}/p_{2\\cdot}=(1/8)/(1/4)=1/2$ 验算）；",
          "第三步：算列和 $p_{\\cdot 1}=P(Y=1)=p_{11}+p_{21}+p_{31}+p_{41}=\\dfrac{1}{4}\\left(1+\\dfrac{1}{2}+\\dfrac{1}{3}+\\dfrac{1}{4}\\right)=\\dfrac{1}{4}\\cdot\\dfrac{25}{12}=\\dfrac{25}{48}$；",
          "第四步：由条件分布公式得 $P(X=2\\mid Y=1)=\\dfrac{p_{21}}{p_{\\cdot 1}}=\\dfrac{1/8}{25/48}=\\dfrac{1}{8}\\times\\dfrac{48}{25}=\\dfrac{6}{25}$。"
        ],
        solution: "$P(Y=1\\mid X=2)=P(Y=2\\mid X=2)=\\dfrac{1}{2}$；$P(X=2\\mid Y=1)=\\dfrac{6}{25}$。",
        answer: "$\\dfrac{1}{2},\\ \\dfrac{1}{2}$；$\\dfrac{6}{25}$"
      }
    ],
    pitfalls: [
      "**分母搞反**：求 $f_{Y\\mid X}(y\\mid x)$ 分母是 $f_X(x)$，求 $f_{X\\mid Y}(x\\mid y)$ 分母是 $f_Y(y)$。",
      "**漏写主变量区间或条件有效范围**：只写 $\\dfrac{1}{2\\sqrt{1-y^2}}$ 而不写 $|x|\\le\\sqrt{1-y^2}$ 与 $|y|<1$ 会扣分。",
      "**把 $p_{i\\cdot}$ 当成列和**：前下标 $i$ 代表第 $i$ 行，圆点在后代表把列指标 $j$ 加光，所以 $p_{i\\cdot}$ 是行和。"
    ],
    quiz: [
      {
        q: "连续型随机变量的条件密度公式中，分母是被条件变量的边缘密度。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "A",
        explain: "$f_{Y\\mid X}(y\\mid x)=\\dfrac{f(x,y)}{f_X(x)}$，分母是竖线右边变量的边缘密度。",
        kind: "条件密度"
      },
      {
        q: "离散型 $p_{ij}$ 表中，$P(Y=y_j\\mid X=x_i)=\\dfrac{p_{ij}}{p_{i\\cdot}}$，其中 $p_{i\\cdot}$ 是第 $i$ 列的和。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "B",
        explain: "$p_{i\\cdot}=\\sum_j p_{ij}$ 是第 $i$ <b>行</b>的和，不是列的和。",
        kind: "条件分布律"
      },
      {
        q: "条件密度 $f_{Y\\mid X}(y\\mid x)=\\dfrac{f(x,y)}{f_X(x)}$ 有意义的前提是 $f_X(x)>0$。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "A",
        explain: "分母必须严格大于 $0$，条件密度才有定义。",
        kind: "存在条件"
      },
      {
        q: "若 $f_{Y\\mid X}(y\\mid x)=f_Y(y)$ 几乎处处成立，则 $X$ 与 $Y$ ______。",
        type: "fill",
        answer: "相互独立",
        explain: "条件分布不随条件变量变化等价于两随机变量相互独立。",
        kind: "独立性联系"
      }
    ],
    examIds: []
  };

  S["3.4"] = {
    id: "3.4",
    title: "随机变量的独立性",
    heat: "🔥",
    tier: "must",
    badgeLabel: "必考",
    freq: 9,
    chapter: "ch3",
    hasCourseware: true,
    filled: true,
    intuition: [
      "**独立 = 两个随机变量完全各走各的路**：无论 $X$ 取什么值，$Y$ 的分布规律都纹丝不动——用公式说就是「联合 = 边缘 × 边缘」。",
      "**连续型 3 秒秒杀判别法则（考场神器！）**：看两件事——① 支集 $D$ 必须是**矩形区域**（$x$ 和 $y$ 的上下界互不牵连）；② 表达式 $f(x,y)$ 能因式分解成「纯 $x$ 函数 × 纯 $y$ 函数」。两条全满足 $\\Rightarrow$ **独立**；只要支集是圆域、三角形、抛物线这种 **$x,y$ 互相牵连的非矩形区域** $\\Rightarrow$ **必不独立**（哪怕表达式看起来是常数 $1/\\pi$ 也绝不独立）！",
      "**离散型表格判别技巧**：表格里如果有 $0$ 格但对应的行和、列和都不是 $0$，立刻判不独立；要判独立必须**每一格**都满足 $p_{ij}=p_{i\\cdot}p_{\\cdot j}$，要否决独立只要抓出**一格**不等就够了！",
      "**独立 vs 不相关（跨第 3、4 章必考金句）**：**独立 $\\Rightarrow$ 不相关（$\\mathrm{Cov}(X,Y)=0$）**永远成立；但反过来**不相关一般推不出独立**（经典反例：$X$ 关于 $0$ 对称、$Y=X^2$）。唯一等价的特例是**二维正态分布**：$(X,Y)\\sim N(\\mu_1,\\mu_2;\\sigma_1^2,\\sigma_2^2;\\rho)$ 时，独立 $\\iff \\rho=0$！"
    ],
    triggers: [
      {
        kw: "看到「二维离散分布表含未知数 $\\alpha,\\beta$，问 $\\alpha,\\beta$ 为何值时 $X,Y$ 相互独立」（2017-18 A 卷大题！）",
        action: "先由总和 $=1$ 得 $\\alpha+\\beta$，再挑一个已知完整列和（或行和）的格子列 $p_{ij}=p_{i\\cdot}p_{\\cdot j}$，直接解出行和进而秒出 $\\alpha,\\beta$",
        formula: "$\\sum_i\\sum_j p_{ij}=1,\\qquad p_{ij}=p_{i\\cdot}p_{\\cdot j}$"
      },
      {
        kw: "看到「已知联合密度 $f(x,y)$，判断 $X,Y$ 是否相互独立」",
        action: "先算两个边缘密度 $f_X(x),\\ f_Y(y)$，再把 $f_X(x)f_Y(y)$ 乘起来与 $f(x,y)$ 逐点比对（含支集！）",
        formula: "$f(x,y)=f_X(x)\\,f_Y(y)\\quad(\\text{几乎处处})$"
      },
      {
        kw: "看到支集是圆盘 $x^2+y^2\\le 1$、三角形 $0<x<y<1$、抛物线 $x^2\\le y\\le 1$",
        action: "心里立刻秒判「不独立」；卷面算出 $f_X(x),\\ f_Y(y)$ 后写出 $f(x,y)\\ne f_X(x)f_Y(y)$ 即可拿满分",
        formula: "$\\text{非矩形支集}\\Longrightarrow f(x,y)\\ne f_X(x)f_Y(y)\\Longrightarrow\\text{不独立}$"
      },
      {
        kw: "看到「二维正态分布独立 $\\iff$ 相关系数 $\\rho=0$」或「独立与不相关的关系」",
        action: "独立必不相关；不相关一般不独立；联合正态时二者充要等价",
        formula: "$(X,Y)\\sim N_2:\\quad X\\perp Y\\iff \\rho=0$"
      }
    ],
    definition: "设 $(X,Y)$ 为二维随机变量，其联合分布函数为 $F(x,y)$，边缘分布函数为 $F_X(x),F_Y(y)$。若对一切实数 $x,y$ 恒有\n$$F(x,y)=F_X(x)\\,F_Y(y)$$\n则称随机变量 $X$ 与 $Y$ <b>相互独立</b>。\n\n常用充要判别条件：\n（1）<b>离散型</b>：$p_{ij}=p_{i\\cdot}p_{\\cdot j}$ 对<b>一切</b> $i,j$ 成立；\n（2）<b>连续型</b>：$f(x,y)=f_X(x)\\,f_Y(y)$ 几乎处处成立；\n（3）<b>二维正态分布</b>：$(X,Y)\\sim N(\\mu_1,\\mu_2;\\sigma_1^2,\\sigma_2^2;\\rho)$ 独立 $\\iff \\rho=0$。\n\n重要推论：若 $X$ 与 $Y$ 相互独立，则对任意（可测）函数 $g,h$，$g(X)$ 与 $h(Y)$ 仍相互独立。",
    formulas: [
      {
        tex: "$F(x,y)=F_X(x)\\,F_Y(y)\\quad(\\forall x,y\\in\\mathbb{R})$",
        pre: "随机变量独立的通用定义",
        note: "离散型、连续型、混合型全都适用。"
      },
      {
        tex: "$p_{ij}=p_{i\\cdot}\\,p_{\\cdot j}\\quad(\\forall i,j)$",
        pre: "离散型独立充要条件",
        note: "<b>判独立必须验遍所有格；判不独立只需找出一格不等！</b>"
      },
      {
        tex: "$f(x,y)=f_X(x)\\,f_Y(y)\\quad(\\text{几乎处处})$",
        pre: "连续型独立充要条件",
        note: "等价于：$f(x,y)=g(x)h(y)$ <b>且支集为矩形（$x,y$ 范围互不牵连）</b>。"
      },
      {
        tex: "$X\\perp Y\\Longrightarrow \\mathrm{Cov}(X,Y)=0;\\qquad \\mathrm{Cov}(X,Y)=0\\not\\Longrightarrow X\\perp Y$",
        pre: "独立与不相关的关系（一般分布）",
        note: "反例：$X\\sim U(-1,1)$（或 $N(0,1)$），$Y=X^2$，则 $\\mathrm{Cov}(X,Y)=0$ 但 $Y$ 完全由 $X$ 决定，绝不独立。"
      },
      {
        tex: "$(X,Y)\\sim N(\\mu_1,\\mu_2;\\sigma_1^2,\\sigma_2^2;\\rho):\\quad X\\perp Y\\iff \\rho=0$",
        pre: "二维正态特例",
        note: "缺了「联合正态」前提就不成立！哪怕两边缘都是正态，联合不正态也可能不相关却不独立。"
      },
      {
        tex: "$X\\perp Y\\Longrightarrow g(X)\\perp h(Y)$",
        pre: "独立性的函数传递",
        note: "只要 $X,Y$ 独立，那么 $X^2$ 与 $e^Y$、$2X+1$ 与 $\\sin Y$ 等依然相互独立。"
      }
    ],
    mnemonics: [
      "**表看格格相等，密度看「矩形支集 + 因式分解」，分布函数看相乘。**",
      "**独立强、不相关弱；只有联合正态才等价。**",
      "**判不独立抓一格（或一点），判独立必须全验证。**"
    ],
    sop: [
      "① <b>先求边缘</b>：无论离散还是连续，先算出两个边缘分布律或边缘密度（并验归一）；",
      "② <b>判独立（表题）</b>：若含未知数，先用总和 $=1$ 列方程，再选行和/列和全已知的格子套 $p_{ij}=p_{i\\cdot}p_{\\cdot j}$ 解方程，解完**逐格复核**；若无未知数，优先检查 $0$ 格或边角格抓反例；",
      "③ <b>判独立（密度题）</b>：把 $f_X(x)\\cdot f_Y(y)$ 写出来（带各自范围！），逐项核对表达式和支集是否与 $f(x,y)$ 完全一致；",
      "④ <b>规范书写卷面结论</b>：必须写出「因为对一切 $(x,y)$ 均有 $f(x,y)=f_X(x)f_Y(y)$，故独立」或「因为 $p_{10}=\\frac{1}{8}\\ne p_{1\\cdot}p_{\\cdot 0}=\\frac{3}{16}$，故不独立」。"
    ],
    examples: [
      {
        stem: "二维随机变量 $(\\xi,\\eta)$ 的联合分布律如下表所示。问当 $\\alpha$ 与 $\\beta$ 为何值时，$\\xi$ 与 $\\eta$ 相互独立？并在此条件下求 $\\xi$ 的数学期望 $E(\\xi)$ 与方差 $D(\\xi)$。（2017-18 A 卷计算大题）<table class='cheat' style='min-width:0'><thead><tr><th>$\\xi\\backslash\\eta$</th><th>$1$</th><th>$2$</th><th>$3$</th></tr></thead><tbody><tr><td>$1$</td><td>$\\alpha$</td><td>$1/9$</td><td>$1/18$</td></tr><tr><td>$2$</td><td>$1/3$</td><td>$2/9$</td><td>$\\beta$</td></tr></tbody></table>",
        hint: "先用总和 $=1$ 求 $\\alpha+\\beta$；再盯住第 2 列（列和完全已知！），用 $p_{12}=p_{1\\cdot}p_{\\cdot 2}$ 一秒算出第一行行和 $p_{1\\cdot}$！",
        steps: [
          "第一步：由联合分布律归一性，全部 6 格之和为 $1$：\n$\\alpha+\\dfrac{1}{9}+\\dfrac{1}{18}+\\dfrac{1}{3}+\\dfrac{2}{9}+\\beta=1$。\n把已知分数通分到分母 $18$：$\\dfrac{2}{18}+\\dfrac{1}{18}+\\dfrac{6}{18}+\\dfrac{4}{18}=\\dfrac{13}{18}$，故 $\\alpha+\\beta=1-\\dfrac{13}{18}=\\dfrac{5}{18}$；",
          "第二步：找信息最全的第 2 列算列和：$p_{\\cdot 2}=P(\\eta=2)=\\dfrac{1}{9}+\\dfrac{2}{9}=\\dfrac{3}{9}=\\dfrac{1}{3}$；",
          "第三步：由 $\\xi$ 与 $\\eta$ 独立，对第 1 行第 2 列必有 $p_{12}=p_{1\\cdot}p_{\\cdot 2}$，即 $\\dfrac{1}{9}=p_{1\\cdot}\\cdot\\dfrac{1}{3}$，解得第一行行和 $p_{1\\cdot}=\\dfrac{1}{3}$；",
          "第四步：由第一行行和定义 $p_{1\\cdot}=\\alpha+\\dfrac{1}{9}+\\dfrac{1}{18}=\\alpha+\\dfrac{1}{6}=\\dfrac{1}{3}$，解得 $\\alpha=\\dfrac{1}{3}-\\dfrac{1}{6}=\\dfrac{1}{6}$；",
          "第五步：代回 $\\alpha+\\beta=\\dfrac{5}{18}$，得 $\\beta=\\dfrac{5}{18}-\\dfrac{1}{6}=\\dfrac{5-3}{18}=\\dfrac{2}{18}=\\dfrac{1}{9}$；",
          "第六步：复核全部 6 格独立性：$p_{1\\cdot}=\\frac{1}{3},\\ p_{2\\cdot}=\\frac{2}{3}$；$p_{\\cdot 1}=\\frac{1}{6}+\\frac{1}{3}=\\frac{1}{2},\\ p_{\\cdot 2}=\\frac{1}{3},\\ p_{\\cdot 3}=\\frac{1}{18}+\\frac{1}{9}=\\frac{1}{6}$。\n检查乘积：$p_{11}=\\frac{1}{3}\\cdot\\frac{1}{2}=\\frac{1}{6}$ ✓，$p_{12}=\\frac{1}{9}$ ✓，$p_{13}=\\frac{1}{18}$ ✓，$p_{21}=\\frac{1}{3}$ ✓，$p_{22}=\\frac{2}{9}$ ✓，$p_{23}=\\frac{1}{9}$ ✓，6 格全满足！",
          "第七步：求 $E(\\xi)$ 与 $D(\\xi)$。由 $\\xi$ 的边缘分布律 $P(\\xi=1)=\\dfrac{1}{3},\\ P(\\xi=2)=\\dfrac{2}{3}$：\n$E(\\xi)=1\\times\\dfrac{1}{3}+2\\times\\dfrac{2}{3}=\\dfrac{5}{3}$；\n$E(\\xi^2)=1^2\\times\\dfrac{1}{3}+2^2\\times\\dfrac{2}{3}=\\dfrac{1}{3}+\\dfrac{8}{3}=3$；\n$D(\\xi)=E(\\xi^2)-[E(\\xi)]^2=3-\\left(\\dfrac{5}{3}\\right)^2=\\dfrac{27-25}{9}=\\dfrac{2}{9}$。"
        ],
        solution: "$\\alpha=\\dfrac{1}{6},\\ \\beta=\\dfrac{1}{9}$；$E(\\xi)=\\dfrac{5}{3},\\ D(\\xi)=\\dfrac{2}{9}$。",
        answer: "$\\alpha=\\dfrac{1}{6},\\ \\beta=\\dfrac{1}{9}$；$E(\\xi)=\\dfrac{5}{3},\\ D(\\xi)=\\dfrac{2}{9}$"
      },
      {
        stem: "设二维随机变量 $(\\xi,\\eta)$ 的联合概率密度为 $$f(x,y)=\\begin{cases} ke^{-(3x+4y)}, & x>0,\\ y>0 \\\\ 0, & \\text{其他} \\end{cases}$$ 求：（1）常数 $k$；（2）边缘密度 $f_\\xi(x),\\ f_\\eta(y)$；（3）判断 $\\xi,\\eta$ 是否相互独立。（2022-23 D 卷计算大题）",
        hint: "（3）不仅要比对表达式乘积，还要确认支集是否重合（均为 $x>0, y>0$）。",
        steps: [
          "第一步：定常数 $k$：$1=\\int_0^{+\\infty}\\int_0^{+\\infty}ke^{-3x}e^{-4y}\\,\\mathrm{d}x\\mathrm{d}y=k\\cdot\\dfrac{1}{3}\\cdot\\dfrac{1}{4}=\\dfrac{k}{12}\\Rightarrow k=12$；",
          "第二步：求边缘密度：\n$f_\\xi(x)=\\int_0^{+\\infty}12e^{-3x-4y}\\,\\mathrm{d}y=3e^{-3x}\\ (x>0)$，其余 $0$；\n$f_\\eta(y)=\\int_0^{+\\infty}12e^{-3x-4y}\\,\\mathrm{d}x=4e^{-4y}\\ (y>0)$，其余 $0$；",
          "第三步：计算边缘密度之积：\n当 $x>0$ 且 $y>0$ 时，$f_\\xi(x)f_\\eta(y)=(3e^{-3x})(4e^{-4y})=12e^{-(3x+4y)}=f(x,y)$；\n当 $x\\le 0$ 或 $y\\le 0$ 时，$f_\\xi(x)$ 与 $f_\\eta(y)$ 至少有一个为 $0$，故 $f_\\xi(x)f_\\eta(y)=0=f(x,y)$；",
          "第四步：综上，对平面上任意 $(x,y)$ 恒有 $f(x,y)=f_\\xi(x)f_\\eta(y)$，故 $\\xi$ 与 $\\eta$ <b>相互独立</b>。"
        ],
        solution: "（1）$k=12$；（2）$f_\\xi(x)=3e^{-3x}\\ (x>0)$，$f_\\eta(y)=4e^{-4y}\\ (y>0)$；（3）$\\xi$ 与 $\\eta$ 相互独立。",
        answer: "（1）$k=12$　（2）$3e^{-3x}\\ (x>0),\\ 4e^{-4y}\\ (y>0)$　（3）相互独立"
      },
      {
        stem: "判断单位圆盘 $x^2+y^2\\le 1$ 上均匀分布的二维随机变量 $(X,Y)$ 是否相互独立，并写出严格推导过程。",
        hint: "圆域是非矩形支集，直觉必不独立；先积出两个边缘密度，再比较 $f_X(x)f_Y(y)$ 与 $f(x,y)$。",
        steps: [
          "第一步：写出联合密度 $f(x,y)=\\dfrac{1}{\\pi}\\ (x^2+y^2\\le 1)$，其余为 $0$；",
          "第二步：求边缘密度：当 $|x|\\le 1$ 时，$f_X(x)=\\int_{-\\sqrt{1-x^2}}^{\\sqrt{1-x^2}}\\dfrac{1}{\\pi}\\,\\mathrm{d}y=\\dfrac{2\\sqrt{1-x^2}}{\\pi}$，其余 $0$；同理当 $|y|\\le 1$ 时，$f_Y(y)=\\dfrac{2\\sqrt{1-y^2}}{\\pi}$，其余 $0$；",
          "第三步：检验乘积：取点 $(0.8, 0.8)$，因为 $0.8^2+0.8^2=1.28>1$ 落在圆外，故 $f(0.8,0.8)=0$；而 $f_X(0.8)f_Y(0.8)=\\dfrac{2\\times 0.6}{\\pi}\\cdot\\dfrac{2\\times 0.6}{\\pi}=\\dfrac{1.44}{\\pi^2}\\ne 0$；",
          "第四步：显然 $f(x,y)\\ne f_X(x)f_Y(y)$，因此 $X$ 与 $Y$ <b>不相互独立</b>。"
        ],
        solution: "$f_X(x)f_Y(y)=\\dfrac{4\\sqrt{(1-x^2)(1-y^2)}}{\\pi^2}\\ne f(x,y)$，故 $X$ 与 $Y$ 不独立。",
        answer: "不相互独立"
      }
    ],
    pitfalls: [
      "**只看密度表达式像常数就误判独立**：圆域、三角形区域上均匀分布密度都是常数，但支集不是矩形，$x,y$ 范围互相牵连，<b>一定不独立</b>！",
      "**离散表只验一格相等就判独立**：必须所有格子全相等才独立；只要有一格不等就判不独立。",
      "**由独立反求参数后忘记验算剩余格子**：解出 $\\alpha,\\beta$ 后把全部 6 格再核对一遍，防止出现无解或算错。",
      "**把「不相关」当成「独立」**：$\\mathrm{Cov}(X,Y)=0$ 一般推不出独立，只有在<b>二维正态分布</b>下才等价。"
    ],
    quiz: [
      {
        q: "二维正态分布中，$X$ 与 $Y$ 不相关等价于它们相互独立。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "A",
        explain: "二维正态分布 $(X,Y)\\sim N(\\mu_1,\\mu_2;\\sigma_1^2,\\sigma_2^2;\\rho)$ 中，独立 $\\iff \\rho=0$。",
        kind: "二维正态"
      },
      {
        q: "若 $X$ 与 $Y$ 相互独立，则 $X$ 与 $Y$ 一定不相关（假设方差存在）。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "A",
        explain: "独立 $\\Rightarrow E(XY)=E(X)E(Y)\\Rightarrow \\mathrm{Cov}(X,Y)=0$（不相关）。",
        kind: "独立与相关"
      },
      {
        q: "离散型随机变量 $X$ 与 $Y$ 相互独立的充要条件是对一切 $i,j$ 都有（　）。",
        type: "single",
        options: [
          "$p_{ij}=p_{i\\cdot}p_{\\cdot j}$",
          "$p_{ij}=p_{i\\cdot}+p_{\\cdot j}$",
          "$p_{ij}=p_{i\\cdot}-p_{\\cdot j}$",
          "$F(x,y)=F_X(x)+F_Y(y)$"
        ],
        answer: "A",
        explain: "离散型独立充要条件是每一格的联合概率都等于对应行和与列和的乘积。",
        kind: "独立判据"
      },
      {
        q: "若 $(X,Y)$ 在单位圆 $x^2+y^2\\le 1$ 上服从均匀分布，则 $X$ 与 $Y$ 相互独立。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "B",
        explain: "单位圆支集非矩形（$x,y$ 范围互相牵连），$f(x,y)\\ne f_X(x)f_Y(y)$，故不独立。",
        kind: "连续型独立"
      },
      {
        q: "若 $Y=X^2$，且 $X\\sim N(0,1)$，则 $X$ 与 $Y$ 相互独立。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "B",
        explain: "由对称性 $\\mathrm{Cov}(X,X^2)=E(X^3)-E(X)E(X^2)=0$（不相关），但 $Y$ 完全由 $X$ 决定，绝不独立。",
        kind: "经典反例"
      }
    ],
    examIds: [
      "A1718-24",
      "P2223A-13"
    ]
  };

  S["3.5"] = {
    id: "3.5",
    title: "二维随机变量函数的分布",
    heat: "📌",
    tier: "mid",
    badgeLabel: "中频",
    freq: 6,
    chapter: "ch3",
    hasCourseware: true,
    filled: true,
    intuition: [
      "**把两个随机变量揉成一个新变量 $Z=g(X,Y)$**：最常考四种组合——**和 $Z=X+Y$**（卷积）、**商 $Z=X/Y$**、**极值 $M=\\max(X,Y)$ 与 $N=\\min(X,Y)$**、以及**独立可加家族**（独立正态/泊松/同 $p$ 二项之和）。",
      "**卷积公式不要死背积分限，看「被积函数同时非零」就稳**：计算 $f_Z(z)=\\int f_X(x)f_Y(z-x)\\,\\mathrm{d}x$ 时，唯一要求就是 **$x$ 落在 $X$ 的支集里，同时 $z-x$ 落在 $Y$ 的支集里**！把这两条不等式联立解出 $x$ 的范围，积分限自然就出来了（且按 $z$ 自动分段）！",
      "**极值分布想成串联和并联电路**：\n- **并联系统寿命 $M=\\max(X,Y)$**：「最大值 $\\le z$」等价于「两个都 $\\le z$」，独立时分布函数直接相乘 $F_M(z)=F_X(z)F_Y(z)$；\n- **串联系统寿命 $N=\\min(X,Y)$**：「最小值 $>z$」等价于「两个都 $>z$」，取对立得 $F_N(z)=1-[1-F_X(z)][1-F_Y(z)]$；\n- **备用系统寿命（$L_1$ 坏了 $L_2$ 立刻顶上）**：总寿命直接是**和 $Z=X+Y$**（用卷积）！",
      "**三大独立可加性（选择题/填空题秒杀武器）**：独立二项（必须同 $p$）相加仍是二项；独立泊松相加仍是泊松（$\\lambda_1+\\lambda_2$）；独立正态做任意线性组合仍是正态（均值线性组合，**方差按系数平方相加**）。"
    ],
    triggers: [
      {
        kw: "看到「$X,Y$ 独立且均服从正态/泊松/同 $p$ 二项，求 $X\\pm Y$ 或 $aX+bY$ 的分布」",
        action: "直接秒套三大可加性，千万别去写卷积积分！注意 $X-Y$ 的方差也是 $\\sigma_1^2+\\sigma_2^2$（相加）",
        formula: "$X\\pm Y\\sim N(\\mu_1\\pm\\mu_2,\\ \\sigma_1^2+\\sigma_2^2),\\quad P(\\lambda_1)+P(\\lambda_2)\\sim P(\\lambda_1+\\lambda_2)$"
      },
      {
        kw: "看到「$X,Y$ 独立连续型（如两均匀、两指数、均匀+指数），求 $Z=X+Y$ 的密度」",
        action: "写卷积公式，联立「$x\\in$ 支集 $X$」且「$z-x\\in$ 支集 $Y$」解出 $x$ 的积分区间并按 $z$ 分段积分",
        formula: "$f_Z(z)=\\int_{-\\infty}^{+\\infty}f_X(x)\\,f_Y(z-x)\\,\\mathrm{d}x$"
      },
      {
        kw: "看到「串联寿命 $N=\\min(X,Y)$」「并联寿命 $M=\\max(X,Y)$」（$X,Y$ 独立）",
        action: "max 用「都 $\\le z$」直接乘 $F_X(z)F_Y(z)$；min 用「都 $>z$」取补 $1-(1-F_X)(1-F_Y)$；要密度再求导",
        formula: "$F_M(z)=F_X(z)F_Y(z),\\qquad F_N(z)=1-[1-F_X(z)][1-F_Y(z)]$"
      },
      {
        kw: "看到「求商分布 $Z=X/Y$（或 $Z=Y/X$）」",
        action: "课件取 $Z=X/Y$ 套含 $|y|$ 的积分公式；若题问 $Y/X$ 对称换成含 $|x|$ 的公式，绝对值绝不能丢",
        formula: "$Z=\\dfrac{X}{Y}:\\ f_Z(z)=\\int_{-\\infty}^{+\\infty}f(zy,y)\\,|y|\\,\\mathrm{d}y$"
      },
      {
        kw: "看到二维离散表求 $Z=X+Y$ 或 $Z=XY$ 的分布律",
        action: "逐格算出每对 $(x_i,y_j)$ 对应的 $g(x_i,y_j)$，把输出值相同的格子概率全部相加合并",
        formula: "$P(Z=z_k)=\\sum_{g(x_i,y_j)=z_k}p_{ij}$"
      }
    ],
    definition: "设 $(X,Y)$ 为二维随机变量，$g(x,y)$ 为二元实值函数，则 $Z=g(X,Y)$ 是一维随机变量。\n\n求 $Z=g(X,Y)$ 分布的通用方法为<b>分布函数法</b>：\n$$F_Z(z)=P\\{g(X,Y)\\le z\\}=\\iint_{g(x,y)\\le z}f(x,y)\\,\\mathrm{d}x\\mathrm{d}y$$\n连续型再对 $z$ 求导即得密度 $f_Z(z)=F_Z'(z)$。对最常见的和、商、极值函数，直接由分布函数法可推出对应的专用积分与乘积公式。",
    formulas: [
      {
        tex: "$f_Z(z)=\\int_{-\\infty}^{+\\infty}f(x,z-x)\\,\\mathrm{d}x=\\int_{-\\infty}^{+\\infty}f_X(x)f_Y(z-x)\\,\\mathrm{d}x\\quad(\\text{独立})$",
        pre: "和分布 $Z=X+Y$（卷积公式）",
        note: "定限核心：同时满足 $x\\in\\text{支集}(X)$ 与 $z-x\\in\\text{支集}(Y)$，解不等式组并按 $z$ 分段！"
      },
      {
        tex: "$Z=X-Y:\\quad f_Z(z)=\\int_{-\\infty}^{+\\infty}f(z+y,y)\\,\\mathrm{d}y=\\int_{-\\infty}^{+\\infty}f(x,x-z)\\,\\mathrm{d}x$",
        pre: "差分布 $Z=X-Y$",
        note: "注意符号：$Y=X-Z$（不是 $Z+X$！），独立时 $f_Z(z)=\\int f_X(z+y)f_Y(y)\\,\\mathrm{d}y$。"
      },
      {
        tex: "$Z=\\dfrac{X}{Y}:\\ f_Z(z)=\\int_{-\\infty}^{+\\infty}f(zy,y)\\,|y|\\,\\mathrm{d}y;\\qquad Z=XY:\\ f_Z(z)=\\int_{-\\infty}^{+\\infty}f\\!\\left(x,\\dfrac{z}{x}\\right)\\dfrac{1}{|x|}\\,\\mathrm{d}x$",
        pre: "商分布与积分布（课件 3-5-4 取 $Z=X/Y$）",
        note: "若题目问 $Z=Y/X$，对称写成 $\\int_{-\\infty}^{+\\infty}|x|\\,f(x,xz)\\,\\mathrm{d}x$，千万别漏绝对值！"
      },
      {
        tex: "$F_M(z)=F_X(z)F_Y(z),\\qquad F_N(z)=1-[1-F_X(z)][1-F_Y(z)]\\quad(X\\perp Y)$",
        pre: "极值分布：$M=\\max(X,Y)$（并联）与 $N=\\min(X,Y)$（串联）",
        note: "$n$ 维独立同分布时：$F_M=F^n,\\ f_M=nF^{n-1}f$；$F_N=1-(1-F)^n,\\ f_N=n(1-F)^{n-1}f$。"
      },
      {
        tex: "$B(n,p)+B(m,p)\\sim B(n+m,p);\\quad P(\\lambda_1)+P(\\lambda_2)\\sim P(\\lambda_1+\\lambda_2);\\quad \\sum c_k N(\\mu_k,\\sigma_k^2)\\sim N\\!\\left(\\sum c_k\\mu_k,\\ \\sum c_k^2\\sigma_k^2\\right)$",
        pre: "三大独立可加性定理",
        note: "全部要求<b>相互独立</b>；二项可加额外要求成功概率 **$p$ 必须相同**！"
      }
    ],
    mnemonics: [
      "**卷积定限找交集：$x$ 在 $X$ 域里、$z-x$ 在 $Y$ 域里，两头夹出积分限。**",
      "**串联取 $\\min$（指数率相加），并联取 $\\max$（分布函数相乘），备用取和（卷积）。**",
      "**正态和差方差都相加，系数平方不能漏；二项可加必须同 $p$。**",
      "**离散函数无捷径，逐格算完把相同输出合并相加。**"
    ],
    sop: [
      "① <b>先看能否秒杀</b>：独立正态/泊松/同 $p$ 二项之和 $\\to$ 直接套可加性；串联/并联 $\\to$ 直接套 $\\min/\\max$ 公式；",
      "② <b>离散型枚举合并</b>：列出所有 $(x_i,y_j)$ 格子对应的 $g(x_i,y_j)$ 与 $p_{ij}$，把相同输出值合并求和并验总和 $=1$；",
      "③ <b>连续型和分布卷积定限</b>：先写 $f_Z(z)=\\int f_X(x)f_Y(z-x)\\,\\mathrm{d}x$，再联立 $x$ 与 $z-x$ 各自的非零范围不等式组，画出 $z$ 的分段区间；",
      "④ <b>逐段积分并写全「其他为 0」</b>：对每一段 $z$ 分别算出定积分，检查在分段点处是否连续；",
      "⑤ <b>归一验算</b>：把算出的 $f_Z(z)$ 在全轴上积分，必须严格等于 $1$。"
    ],
    examples: [
      {
        stem: "设 $X,Y$ 相互独立，且均服从均匀分布 $U(0,1)$。求 $Z=X+Y$ 的概率密度 $f_Z(z)$。（本校课件 3-5-3 例 1，卷积定限母题！）",
        hint: "写卷积公式后，联立 $0<x<1$ 与 $0<z-x<1$，得到 $z-1<x<z$ 与 $0<x<1$ 的交集区间，按 $z$ 分四段讨论！",
        steps: [
          "第一步：写出边缘密度：$f_X(x)=1\\ (0<x<1)$，$f_Y(y)=1\\ (0<y<1)$，其余均为 $0$。因为 $X,Y$ 独立，由卷积公式：\n$f_Z(z)=\\int_{-\\infty}^{+\\infty}f_X(x)f_Y(z-x)\\,\\mathrm{d}x$；",
          "第二步：确定被积函数非零的 $x$ 范围（同时满足两条）：\n① $0<x<1$；\n② $0<z-x<1\\iff z-1<x<z$。\n因此积分下限为 $\\max(0,\\ z-1)$，上限为 $\\min(1,\\ z)$，且有解的充要条件是 $\\max(0,\\ z-1)<\\min(1,\\ z)\\iff 0<z<2$；",
          "第三步：按 $z$ 分四段逐段积分：\n① 当 $z\\le 0$ 时，区间 $(0,1)$ 与 $(z-1,z)$ 无交集，$f_Z(z)=0$；\n② 当 $0<z\\le 1$ 时，$z-1\\le 0$ 且 $z\\le 1$，交集为 $(0,z)$：\n$f_Z(z)=\\int_0^z 1\\cdot 1\\,\\mathrm{d}x=\\left[x\\right]_0^z=z$；\n③ 当 $1<z<2$ 时，$z-1>0$ 且 $z>1$，交集为 $(z-1,1)$：\n$f_Z(z)=\\int_{z-1}^{1}1\\cdot 1\\,\\mathrm{d}x=\\left[x\\right]_{z-1}^{1}=1-(z-1)=2-z$；\n④ 当 $z\\ge 2$ 时，$z-1\\ge 1$，无交集，$f_Z(z)=0$；",
          "第四步：归一验算：$\\int_0^1 z\\,\\mathrm{d}z+\\int_1^2(2-z)\\,\\mathrm{d}z=\\left[\\dfrac{z^2}{2}\\right]_0^1+\\left[2z-\\dfrac{z^2}{2}\\right]_1^2=\\dfrac{1}{2}+\\left(2-\\dfrac{3}{2}\\right)=\\dfrac{1}{2}+\\dfrac{1}{2}=1$ ✓（图形是底在 $[0,2]$、顶点在 $(1,1)$ 的等腰三角形，称三角分布）。"
        ],
        solution: "$f_Z(z)=\\begin{cases} z, & 0<z\\le 1 \\\\ 2-z, & 1<z<2 \\\\ 0, & \\text{其他} \\end{cases}$",
        answer: "$f_Z(z)=z\\ (0<z\\le 1),\\ 2-z\\ (1<z<2)$，其余 $0$"
      },
      {
        stem: "设 $X\\sim E(3)$、$Y\\sim E(4)$ 且相互独立，求 $Z=X+Y$ 的概率密度 $f_Z(z)$。（备用系统寿命卷积母题）",
        hint: "被积函数非零要求 $x>0$ 且 $z-x>0$，即 $0<x<z$（必须先限定 $z>0$！）。",
        steps: [
          "第一步：写出边缘密度：$f_X(x)=3e^{-3x}\\ (x>0)$，$f_Y(y)=4e^{-4y}\\ (y>0)$，其余为 $0$；",
          "第二步：由卷积公式 $f_Z(z)=\\int_{-\\infty}^{+\\infty}f_X(x)f_Y(z-x)\\,\\mathrm{d}x$。要使被积函数非零，必须同时满足 $x>0$ 且 $z-x>0$（即 $x<z$）；",
          "第三步：分段讨论：\n① 当 $z\\le 0$ 时，不存在同时满足 $0<x<z$ 的 $x$，故 $f_Z(z)=0$；\n② 当 $z>0$ 时，积分区间为 $(0,z)$，逐步代入积分：\n$f_Z(z)=\\int_0^z 3e^{-3x}\\cdot 4e^{-4(z-x)}\\,\\mathrm{d}x=12\\int_0^z e^{-3x-4z+4x}\\,\\mathrm{d}x=12e^{-4z}\\int_0^z e^{x}\\,\\mathrm{d}x$\n$=12e^{-4z}\\left[e^x\\right]_0^z=12e^{-4z}(e^z-1)=12\\left(e^{-3z}-e^{-4z}\\right)$；",
          "第四步：归一验算：$\\int_0^{+\\infty}12(e^{-3z}-e^{-4z})\\,\\mathrm{d}z=12\\left(\\dfrac{1}{3}-\\dfrac{1}{4}\\right)=12\\cdot\\dfrac{1}{12}=1$ ✓。"
        ],
        solution: "$f_Z(z)=\\begin{cases} 12(e^{-3z}-e^{-4z}), & z>0 \\\\ 0, & z\\le 0 \\end{cases}$",
        answer: "$f_Z(z)=12(e^{-3z}-e^{-4z})\\ (z>0)$，其余 $0$"
      },
      {
        stem: "某设备由两个相互独立的元件组成，其寿命 $X\\sim E(\\alpha)$、$Y\\sim E(\\beta)$（$\\alpha,\\beta>0$）。求：（1）两元件串联时，系统寿命 $N=\\min(X,Y)$ 的概率密度；（2）两元件并联时，系统寿命 $M=\\max(X,Y)$ 的概率密度。（本校课件 3-5-5 例 2）",
        hint: "串联用 $F_N(z)=1-(1-F_X(z))(1-F_Y(z))$，并联用 $F_M(z)=F_X(z)F_Y(z)$，然后分别对 $z$ 求导！",
        steps: [
          "第一步：写出两元件分布函数：当 $z>0$ 时，$F_X(z)=1-e^{-\\alpha z}$，$F_Y(z)=1-e^{-\\beta z}$；当 $z\\le 0$ 时两者均为 $0$；",
          "第二步：（1）串联寿命 $N=\\min(X,Y)$：当 $z\\le 0$ 时 $F_N(z)=0$；当 $z>0$ 时，由独立性：\n$F_N(z)=1-P(X>z,\\ Y>z)=1-P(X>z)P(Y>z)=1-e^{-\\alpha z}\\cdot e^{-\\beta z}=1-e^{-(\\alpha+\\beta)z}$；",
          "第三步：对 $z$ 求导得串联密度：$f_N(z)=F_N'(z)=(\\alpha+\\beta)e^{-(\\alpha+\\beta)z}\\ (z>0)$，其余 $0$。可见串联寿命仍服从指数分布 $E(\\alpha+\\beta)$！",
          "第四步：（2）并联寿命 $M=\\max(X,Y)$：当 $z\\le 0$ 时 $F_M(z)=0$；当 $z>0$ 时，由独立性：\n$F_M(z)=P(X\\le z,\\ Y\\le z)=F_X(z)F_Y(z)=(1-e^{-\\alpha z})(1-e^{-\\beta z})=1-e^{-\\alpha z}-e^{-\\beta z}+e^{-(\\alpha+\\beta)z}$；",
          "第五步：逐项对 $z$ 求导得并联密度：\n$f_M(z)=F_M'(z)=\\alpha e^{-\\alpha z}+\\beta e^{-\\beta z}-(\\alpha+\\beta)e^{-(\\alpha+\\beta)z}\\ (z>0)$，其余 $0$。"
        ],
        solution: "（1）$f_N(z)=(\\alpha+\\beta)e^{-(\\alpha+\\beta)z}\\ (z>0)$；（2）$f_M(z)=\\alpha e^{-\\alpha z}+\\beta e^{-\\beta z}-(\\alpha+\\beta)e^{-(\\alpha+\\beta)z}\\ (z>0)$，其余均为 $0$。",
        answer: "（1）$(\\alpha+\\beta)e^{-(\\alpha+\\beta)z}\\ (z>0)$　（2）$\\alpha e^{-\\alpha z}+\\beta e^{-\\beta z}-(\\alpha+\\beta)e^{-(\\alpha+\\beta)z}\\ (z>0)$"
      },
      {
        stem: "已知 $X$ 等可能地在 $1,2,3,4$ 中取值，给定 $X=i$ 时 $Y$ 等可能地在 $1,2,\\dots,i$ 中取值。求 $Z=X+Y$ 的分布律。",
        hint: "先写联合分布律 $p_{ij}=\\dfrac{1}{4i}\\ (1\\le j\\le i\\le 4)$，枚举所有 10 个有效格子并把相同和的概率相加。",
        steps: [
          "第一步：列出全部 10 个非零格子及对应的 $Z=X+Y$ 值：\n$(1,1)\\to 2$（$1/4$）；$(2,1)\\to 3$（$1/8$）；$(2,2)\\to 4$（$1/8$）；\n$(3,1)\\to 4$（$1/12$）；$(3,2)\\to 5$（$1/12$）；$(3,3)\\to 6$（$1/12$）；\n$(4,1)\\to 5$（$1/16$）；$(4,2)\\to 6$（$1/16$）；$(4,3)\\to 7$（$1/16$）；$(4,4)\\to 8$（$1/16$）；",
          "第二步：合并相同 $Z$ 值的概率：\n$P(Z=2)=\\dfrac{1}{4}$；$P(Z=3)=\\dfrac{1}{8}$；\n$P(Z=4)=\\dfrac{1}{8}+\\dfrac{1}{12}=\\dfrac{3+2}{24}=\\dfrac{5}{24}$；\n$P(Z=5)=\\dfrac{1}{12}+\\dfrac{1}{16}=\\dfrac{4+3}{48}=\\dfrac{7}{48}$；\n$P(Z=6)=\\dfrac{1}{12}+\\dfrac{1}{16}=\\dfrac{7}{48}$；\n$P(Z=7)=\\dfrac{1}{16}$；$P(Z=8)=\\dfrac{1}{16}$；",
          "第三步：通分到分母 $48$ 验算总和：$\\dfrac{12+6+10+7+7+3+3}{48}=\\dfrac{48}{48}=1$ ✓。"
        ],
        solution: "$Z=2,3,4,5,6,7,8$ 对应的概率依次为 $\\dfrac{1}{4},\\ \\dfrac{1}{8},\\ \\dfrac{5}{24},\\ \\dfrac{7}{48},\\ \\dfrac{7}{48},\\ \\dfrac{1}{16},\\ \\dfrac{1}{16}$。",
        answer: "$P(Z=2,\\dots,8)=\\dfrac{1}{4},\\ \\dfrac{1}{8},\\ \\dfrac{5}{24},\\ \\dfrac{7}{48},\\ \\dfrac{7}{48},\\ \\dfrac{1}{16},\\ \\dfrac{1}{16}$"
      }
    ],
    pitfalls: [
      "**卷积不根据支集改上下限**：把 $\\int_{-\\infty}^{+\\infty}f_X(x)f_Y(z-x)\\,\\mathrm{d}x$ 盲目积成 $0$ 到 $+\\infty$ 会直接发散！必须联立 $x$ 与 $z-x$ 的非零区间并按 $z$ 分段。",
      "**正态之差 $X-Y$ 把方差相减**：独立时 $D(X-Y)=D(X)+(-1)^2D(Y)=\\sigma_1^2+\\sigma_2^2$，方差永远相加！",
      "**串联、并联、备用模型张冠李戴**：串联 $=\\min$、并联 $=\\max$、备用 $=X+Y$（千万别把备用当成 $\\max$）。",
      "**商分布漏绝对值 $|y|$ 或写反 $X/Y$ 与 $Y/X$**：$Z=X/Y$ 积 $|y|f(zy,y)\\,\\mathrm{d}y$，$Z=Y/X$ 积 $|x|f(x,xz)\\,\\mathrm{d}x$。",
      "**二项可加忘查 $p$ 是否相同**：$B(n,0.3)+B(m,0.5)$ **不是**二项分布！必须同 $p$ 才可加。"
    ],
    quiz: [
      {
        q: "设 $X$ 与 $Y$ 相互独立且都是连续型随机变量，则 $Z=X+Y$ 的概率密度为 $f_Z(z)=\\int_{-\\infty}^{+\\infty}f_X(x)f_Y(z-x)\\,\\mathrm{d}x$。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "A",
        explain: "这是独立连续型随机变量和的卷积公式。",
        kind: "卷积公式"
      },
      {
        q: "离散型随机变量的函数 $Z=g(X,Y)$ 的分布律由 $P(Z=z_k)=\\sum_{g(x_i,y_j)=z_k}p_{ij}$ 求得。",
        type: "judge",
        options: ["√（正确）", "×（错误）"],
        answer: "A",
        explain: "不同格子映到同一个输出值 $z_k$ 时，其概率全部相加合并。",
        kind: "离散型函数"
      },
      {
        q: "已知 $X\\sim N(1,4)$，$Y\\sim N(2,1)$ 且相互独立，则 $X+Y\\sim$______。",
        type: "fill",
        answer: "N(3,5)",
        explain: "独立正态之和仍为正态：均值 $1+2=3$，方差 $4+1=5$。",
        kind: "正态可加性"
      },
      {
        q: "设 $X\\sim P(2)$，$Y\\sim P(3)$ 且相互独立，则 $X+Y$ 服从（　）。",
        type: "single",
        options: ["$P(5)$", "$P(6)$", "$N(5,5)$", "$B(5,0.5)$"],
        answer: "A",
        explain: "独立泊松分布具有可加性：$P(\\lambda_1)+P(\\lambda_2)\\sim P(\\lambda_1+\\lambda_2)=P(5)$。",
        kind: "泊松可加性"
      },
      {
        q: "设 $X,Y$ 独立且均服从指数分布 $E(\\lambda)$，则串联系统寿命 $N=\\min(X,Y)$ 服从（　）。",
        type: "single",
        options: ["$E(2\\lambda)$", "$E(\\lambda)$", "$E(\\lambda/2)$", "$E(\\lambda^2)$"],
        answer: "A",
        explain: "$F_N(z)=1-(e^{-\\lambda z})^2=1-e^{-2\\lambda z}\\ (z>0)$，故 $N\\sim E(2\\lambda)$。",
        kind: "极值分布"
      }
    ],
    examIds: [
      "P2223A-16"
    ]
  };
})();
