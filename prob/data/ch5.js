/* ============================================================
   data/ch5.js — 第五章 大数定律及中心极限定理
   零基础通关升级版（对齐本校课件 5-1-1 ~ 5-2-2 与全书统一符号规范）
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};
window.PROB_DATA.sections = window.PROB_DATA.sections || {};
(function () {
  var S = window.PROB_DATA.sections;

  S["5.1"] = {
    id: "5.1",
    title: "大数定律",
    heat: "⭐",
    tier: "high",
    badgeLabel: "高频",
    freq: 7,
    chapter: "ch5",
    hasCourseware: true,
    filled: true,
    intuition: [
      "**大数定律用一句话说透：样本量 $n$ 越来越大时，平均值（或频率）会稳稳向真值靠拢。** 抛一万次硬币，正面比例稳定在 $0.5$ 附近；称一千袋面粉，平均重量稳定在标称均值附近。这种「在概率意义下越来越近」叫**依概率收敛**。",
      "**切比雪夫不等式是整章的万能估界器**：就算完全不知道 $X$ 服从什么分布，只要知道期望 $E(X)$ 和方差 $D(X)$，就能框出 $X$ 偏离均值的概率界：$P\\{|X-E(X)|\\ge\\varepsilon\\}\\le\\dfrac{D(X)}{\\varepsilon^2}$。",
      "**方向口诀记住绝不写反**：括号里写「偏离大」（$\\ge\\varepsilon$）配「概率上界」（$\\le\\dfrac{D}{\\varepsilon^2}$）；括号里写「偏离小」（$<\\varepsilon$）配「概率下界」（$\\ge 1-\\dfrac{D}{\\varepsilon^2}$）。",
      "**三大数定律是一脉相承的三级阶梯**：切比雪夫大数定律最通用（允许不同分布，只要独立且方差有公共上界）；辛钦大数定律聚焦独立同分布（只要期望存在，算术平均就趋于 $\\mu$）；伯努利大数定律是辛钦在 $0\\text{-}1$ 分布下的特例（频率依概率收敛于概率 $p$）。",
      "**关键分界：大数定律只管「收敛到哪个数」，不管「波动长什么形状」**；要知道和/均值围绕真值的近似正态分布，那是第 5.2 节中心极限定理的活。"
    ],
    triggers: [
      {
        kw: "看到「分布未知，只给期望 $E(X)$、方差（或均方差 $\\sigma$），估计 $P\\{a<X<b\\}$ 的概率下界」",
        action: "先把「均方差」平方成方差 $D(X)$，再把区间配成 $|X-E(X)|<\\varepsilon$ 读出半宽 $\\varepsilon$，套切比雪夫下界",
        formula: "$P\\{|X-E(X)|<\\varepsilon\\}\\ge 1-\\dfrac{D(X)}{\\varepsilon^2}$"
      },
      {
        kw: "看到「$n$ 重伯努利试验，已知 $p$，用切比雪夫不等式估计最少试验次数 $n$」",
        action: "设频率 $\\dfrac{\\nu_n}{n}$ 的方差为 $\\dfrac{pq}{n}$，令 $1-\\dfrac{pq}{n\\varepsilon^2}\\ge 1-\\alpha$ 反解 $n$ 并向上取整",
        formula: "$1-\\dfrac{pq}{n\\varepsilon^2}\\ge 1-\\alpha \\implies n\\ge\\dfrac{pq}{\\alpha\\varepsilon^2}$"
      },
      {
        kw: "看到「已知 $X_n$ 的分布律，问是否满足切比雪夫大数定律」",
        action: "算出 $D(X_n)$，检查是否存在与 $n$ 无关的常数 $c$ 使得 $D(X_n)\\le c$（方差一致有界）",
        formula: "$\\text{独立} + D(X_n)\\le c \\implies \\dfrac{1}{n}\\sum_{k=1}^n X_k-\\dfrac{1}{n}\\sum_{k=1}^n E(X_k)\\xrightarrow{P}0$"
      },
      {
        kw: "看到「$X_1,\\dots,X_n$ 独立同分布，问 $\\dfrac{1}{n}\\sum g(X_k)$ 依概率收敛于什么」",
        action: "对函数序列 $Y_k=g(X_k)$ 直接套辛钦大数定律，极限就是 $E[g(X_1)]$",
        formula: "$\\dfrac{1}{n}\\sum_{k=1}^n g(X_k)\\xrightarrow{P}E[g(X_1)]$"
      }
    ],
    definition: "<b>1. 切比雪夫不等式</b>：设随机变量 $X$ 具有有限的数学期望 $E(X)$ 与方差 $D(X)$，则对任意 $\\varepsilon>0$，有\n$$P\\{|X-E(X)|\\ge\\varepsilon\\}\\le\\frac{D(X)}{\\varepsilon^2},\\qquad\\text{等价形式}\\qquad P\\{|X-E(X)|<\\varepsilon\\}\\ge 1-\\frac{D(X)}{\\varepsilon^2}.$$\n\n<b>2. 依概率收敛</b>：设随机变量序列 $X_1,X_2,\\dots$ 与常数 $a$，若对任意 $\\varepsilon>0$ 都有 $\\lim_{n\\to\\infty} P\\{|X_n-a|<\\varepsilon\\}=1$（等价于 $\\lim_{n\\to\\infty} P\\{|X_n-a|\\ge\\varepsilon\\}=0$），则称 $X_n$ <b>依概率收敛</b>于 $a$，记作 $X_n\\xrightarrow{P}a$。连续映射定理：若 $X_n\\xrightarrow{P}a$ 且 $g$ 连续，则 $g(X_n)\\xrightarrow{P}g(a)$。\n\n<b>3. 三大数定律</b>（对齐本校课件 `5-1-2`）：\n• <b>切比雪夫大数定律</b>：设 $X_1,X_2,\\dots$ 相互独立，$E(X_k),D(X_k)$ 存在且方差有<b>公共上界</b> $D(X_k)\\le c$，则 $\\dfrac{1}{n}\\sum_{k=1}^n X_k-\\dfrac{1}{n}\\sum_{k=1}^n E(X_k)\\xrightarrow{P}0$；\n• <b>辛钦大数定律</b>：设 $X_1,X_2,\\dots$ <b>独立同分布</b>且期望 $E(X_k)=\\mu$ 存在（不要求方差存在），则 $\\bar{X}_n=\\dfrac{1}{n}\\sum_{k=1}^n X_k\\xrightarrow{P}\\mu$；\n• <b>伯努利大数定律</b>：设 $\\nu_n\\sim B(n,p)$ 为 $n$ 重独立重复试验中事件 $A$ 发生的次数，则频率 $\\dfrac{\\nu_n}{n}\\xrightarrow{P}p$。",
    formulas: [
      {
        tex: "$P\\{|X-E(X)|\\ge\\varepsilon\\}\\le\\dfrac{D(X)}{\\varepsilon^2},\\qquad P\\{|X-E(X)|<\\varepsilon\\}\\ge 1-\\dfrac{D(X)}{\\varepsilon^2}$",
        pre: "切比雪夫不等式（两种等价形式）",
        note: "分布未知时也能估概率界；注意切比雪夫给出的是<b>保守界</b>，不如中心极限定理精确。"
      },
      {
        tex: "$P\\left\\{\\left|\\dfrac{\\nu_n}{n}-p\\right|<\\varepsilon\\right\\}\\ge 1-\\dfrac{pq}{n\\varepsilon^2}\\quad(q=1-p)$",
        pre: "伯努利频率误差界（真题大题必背）",
        note: "因 $\\nu_n\\sim B(n,p)$，频率 $\\nu_n/n$ 的期望为 $p$、方差为 $pq/n$；令右端 $\\ge 1-\\alpha$ 即可反解最少试验次数 $n$。"
      },
      {
        tex: "$D(\\bar{X}_n)=\\dfrac{1}{n^2}\\sum_{k=1}^n D(X_k)=\\dfrac{\\sigma^2}{n}$",
        pre: "独立同分布样本均值的方差",
        note: "随着 $n\\to\\infty$，方差趋于 $0$，这正是切比雪夫大数定律得以成立的数学发动机。"
      },
      {
        tex: "$\\forall\\varepsilon>0,\\ \\lim_{n\\to\\infty}P\\{|X_n-a|\\ge\\varepsilon\\}=0\\iff X_n\\xrightarrow{P}a$",
        pre: "依概率收敛定义",
        note: "只保证「偏离超过 $\\varepsilon$ 的概率趋于 $0$」，不是高数里的逐点必然收敛。"
      },
      {
        tex: "$\\dfrac{\\nu_n}{n}\\xrightarrow{P}p\\quad\\text{（伯努利）},\\qquad \\dfrac{1}{n}\\sum_{k=1}^n X_k\\xrightarrow{P}\\mu\\quad\\text{（辛钦）}$",
        pre: "频率稳定性与算术平均稳定性",
        note: "伯努利是辛钦的特例；辛钦不要求方差存在，而切比雪夫大数定律允许不同分布但要求方差一致有界 $D(X_k)\\le c$。"
      },
      {
        tex: "$P\\{X\\ge a\\}\\le\\dfrac{E(X)}{a}\\quad(X\\ge 0,\\ a>0)$",
        pre: "马尔可夫不等式（补充了解）",
        note: "仅需非负随机变量与一阶矩存在，是切比雪夫不等式的上游推导来源。"
      }
    ],
    mnemonics: [
      "**「大于配小于，小于配一减」**：$\\ge\\varepsilon$ 配 $\\le D/\\varepsilon^2$；$<\\varepsilon$ 配 $\\ge 1-D/\\varepsilon^2$，方向绝不搞反。",
      "**「切比雪夫三步走：定 $E,D$、读半宽 $\\varepsilon$、代公式解 $n$」**：遇到估界与反解 $n$ 一招通吃。",
      "**「频率趋概率（伯努利），均值趋期望（辛钦），不同分布看方差有界（切比雪夫）」**：三大定律条件一眼分清。"
    ],
    sop: [
      "**① 审清问法**：题目明确说「用切比雪夫不等式估计下界 / 试验次数 $n$」→ 用 5.1；说「近似计算概率」→ 用 5.2 中心极限定理。",
      "**② 翻译随机变量并求 $E,D$**：频率记 $\\nu_n/n$（$E=p, D=pq/n$），次数记 $\\nu_n$（$E=np, D=npq$），样本均值记 $\\bar{X}_n$（$E=\\mu, D=\\sigma^2/n$）；题给「均方差」务必先平方！",
      "**③ 把区间改写成 $|X-E(X)|<\\varepsilon$**：确认区间中心恰好是 $E(X)$，**$\\varepsilon$ 是区间半宽**（不是全宽！）。",
      "**④ 代入切比雪夫不等式**：求下界直接算 $1-D/\\varepsilon^2$；求样本量令 $1-D/\\varepsilon^2\\ge 1-\\alpha$，移项解出 $n\\ge\\cdots$。",
      "**⑤ 取整复核**：样本量 $n$ 若非整数必须**向上取整**，代回检查是否确实 $\\ge$ 目标概率。"
    ],
    examples: [
      {
        stem: "在 $n$ 重贝努利试验中，若已知每次试验事件 $A$ 发生的概率为 $0.75$，试利用切比雪夫不等式估计 $n$，使 $A$ 出现的频率在 $0.74$ 与 $0.76$ 之间的概率不小于 $0.90$。（2018-19 A 卷 / 2023-24 D 卷 10 分计算大题）",
        hint: "区间 $(0.74,0.76)$ 中心恰好是 $0.75$，半宽 $\\varepsilon=0.01$；频率的方差为 $pq/n$。",
        steps: [
          "**第一步：设随机变量并求期望与方差。** 设 $n$ 重贝努利试验中事件 $A$ 发生的次数为 $\\nu_n$，则 $\\nu_n\\sim B(n,0.75)$，其中 $p=0.75,\\ q=1-p=0.25$。频率 $\\dfrac{\\nu_n}{n}$ 的期望与方差为：$$E\\left(\\frac{\\nu_n}{n}\\right)=p=0.75,\\qquad D\\left(\\frac{\\nu_n}{n}\\right)=\\frac{pq}{n}=\\frac{0.75\\times 0.25}{n}=\\frac{0.1875}{n}.$$",
          "**第二步：把题意写成对称偏离事件。** 「频率在 $0.74$ 与 $0.76$ 之间」即 $0.74<\\dfrac{\\nu_n}{n}<0.76$，等价于 $\\left|\\dfrac{\\nu_n}{n}-0.75\\right|<0.01$，故半宽 $\\varepsilon=0.01$。",
          "**第三步：套切比雪夫不等式下界。** $$P\\left\\{\\left|\\frac{\\nu_n}{n}-0.75\\right|<0.01\\right\\}\\ge 1-\\frac{D(\\nu_n/n)}{0.01^2}=1-\\frac{0.1875/n}{0.0001}=1-\\frac{1875}{n}.$$",
          "**第四步：令下界 $\\ge 0.90$ 解不等式。** 要使概率不小于 $0.90$，只需：$$1-\\frac{1875}{n}\\ge 0.90\\implies \\frac{1875}{n}\\le 0.10\\implies n\\ge\\frac{1875}{0.10}=18750.$$",
          "**第五步：写明答句。** 至少需做 $n=18750$ 次独立重复试验（代回检验 $1-1875/18750=0.90$，恰满足要求）。"
        ],
        solution: "设 $A$ 发生次数 $\\nu_n\\sim B(n,0.75)$，由切比雪夫不等式 $P\\{|\\nu_n/n-0.75|<0.01\\}\\ge 1-\\dfrac{0.75\\times 0.25}{n\\times 0.01^2}=1-\\dfrac{1875}{n}\\ge 0.90$，解得 $n\\ge 18750$。",
        answer: "$n\\ge 18750$"
      },
      {
        stem: "【本校课件 `5-1-1` 例 1】正常男性成人每毫升血液中白细胞数均值是 $7300$，均方差是 $700$。利用切比雪夫不等式估计每毫升白细胞数在 $5200\\sim 9400$ 之间的概率。",
        hint: "「均方差」就是标准差 $\\sigma=700$，方差为 $700^2$；检查 $(5200+9400)/2=7300$。",
        steps: [
          "**第一步：提取期望与方差。** 设每毫升白细胞数为 $X$，则 $E(X)=7300$，标准差 $\\sigma=700$，方差 $D(X)=700^2$。",
          "**第二步：改写为对称区间读出 $\\varepsilon$。** 因 $7300-5200=2100$ 且 $9400-7300=2100$，故 $$\\{5200<X<9400\\}=\\{|X-7300|<2100\\},\\qquad \\varepsilon=2100.$$",
          "**第三步：代入切比雪夫不等式。** $$P\\{5200<X<9400\\}=P\\{|X-7300|<2100\\}\\ge 1-\\frac{700^2}{2100^2}=1-\\left(\\frac{1}{3}\\right)^2=1-\\frac{1}{9}=\\frac{8}{9}\\approx 0.8889.$$"
        ],
        solution: "$P\\{5200<X<9400\\}=P\\{|X-7300|<2100\\}\\ge 1-\\dfrac{700^2}{2100^2}=\\dfrac{8}{9}\\approx 0.8889$。",
        answer: "$\\ge\\dfrac{8}{9}\\approx 0.8889$"
      },
      {
        stem: "设随机变量 $X$ 的分布律为 $P\\{X=0\\}=0.2$、$P\\{X=1\\}=0.5$、$P\\{X=2\\}=0.3$，利用切比雪夫不等式估计 $P\\{|X-E(X)|<1.2\\}$ 的下界。",
        hint: "先用第 4 章公式算出 $E(X)$ 与 $D(X)$，再代入 $1-D(X)/\\varepsilon^2$。",
        steps: [
          "**第一步：求期望 $E(X)$。** $$E(X)=0\\times 0.2+1\\times 0.5+2\\times 0.3=0.5+0.6=1.1.$$",
          "**第二步：求二阶矩与方差 $D(X)$。** $$E(X^2)=0^2\\times 0.2+1^2\\times 0.5+2^2\\times 0.3=0.5+1.2=1.7,$$ $$D(X)=E(X^2)-[E(X)]^2=1.7-1.1^2=1.7-1.21=0.49.$$",
          "**第三步：套切比雪夫不等式。** $$P\\{|X-1.1|<1.2\\}\\ge 1-\\frac{0.49}{1.2^2}=1-\\frac{0.49}{1.44}=1-\\frac{49}{144}=\\frac{95}{144}\\approx 0.6597.$$"
        ],
        solution: "$E(X)=1.1,\\ D(X)=0.49$，故 $P\\{|X-E(X)|<1.2\\}\\ge 1-\\dfrac{0.49}{1.44}=\\dfrac{95}{144}\\approx 0.6597$。",
        answer: "$\\dfrac{95}{144}\\approx 0.6597$"
      }
    ],
    pitfalls: [
      "**把区间全宽当成 $\\varepsilon$**：题说「在 $0.74$ 与 $0.76$ 之间」，区间宽度是 $0.02$，但**半宽** $\\varepsilon=0.01$！带进分母的永远是半宽 $\\varepsilon$。",
      "**把「均方差」直接当成方差代入分子**：分子是 $D(X)=\\sigma^2$，不是 $\\sigma$；忘平方会直接算错一个量级。",
      "**不等号方向写反**：记住「$P\\{|X-EX|\\ge\\varepsilon\\}\\le D/\\varepsilon^2$」与「$P\\{|X-EX|<\\varepsilon\\}\\ge 1-D/\\varepsilon^2$」；反解 $n$ 时必为 $n\\ge\\cdots$。",
      "**误以为频率「必定等于」概率**：大数定律是**依概率收敛**，不是必然收敛，更不意味着有限次试验频率等于概率。",
      "**混淆切比雪夫与中心极限定理的精度**：切比雪夫只给保守下界（如良种例题 $\\ge 0.7685$），CLT 给近似值（$\\approx 0.9624$），看清题干要求别混用。",
      "**反解样本量 $n$ 忘了向上取整**：如解得 $n\\ge 18750.4$，必须取 $n=18751$ 才能严格保证不等式成立。"
    ],
    quiz: [
      {
        q: "在 $n$ 重独立重复试验中，事件 $A$ 发生的频率随着 $n$ 增大<b>必定</b>趋近于 $P(A)$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "B",
        explain: "伯努利大数定律给出的是<b>依概率收敛</b>（概率意义下的趋近），不是高数意义下每条样本轨道必定趋近。",
        kind: "大数定律的意义"
      },
      {
        q: "设 $X_1,\\dots,X_n$ 独立同分布且期望为 $3$、方差为 $2$，样本均值 $\\bar{X}_n=\\dfrac{1}{n}\\sum_{i=1}^n X_i$，则 $D(\\bar{X}_n)=$ ______。",
        type: "fill",
        answer: "2/n",
        explain: "独立同分布时 $D(\\bar{X}_n)=\\dfrac{1}{n^2}\\sum_{i=1}^n D(X_i)=\\dfrac{2n}{n^2}=\\dfrac{2}{n}$。",
        kind: "样本均值的方差"
      },
      {
        q: "在 $n$ 重贝努利试验中，事件 $A$ 发生的概率为 $0.75$，用切比雪夫不等式估计 $n$，使频率在 $0.74$ 与 $0.76$ 之间的概率不小于 $0.90$，则 $n\\ge$ ______。",
        type: "fill",
        answer: "18750",
        explain: "$1-\\dfrac{0.75\\times 0.25}{n\\times 0.01^2}\\ge 0.90\\Rightarrow n\\ge 18750$。（2018-19 A 卷 / 2023-24 D 卷计算大题）",
        kind: "切比雪夫反解样本量"
      },
      {
        q: "切比雪夫不等式 $P\\{|X-E(X)|\\ge\\varepsilon\\}\\le\\dfrac{D(X)}{\\varepsilon^2}$ 的适用条件是（　）。",
        type: "single",
        options: [
          "$X$ 为非负随机变量",
          "$X$ 具有有限的数学期望与方差",
          "$X$ 必须服从正态分布",
          "$X$ 必须是离散型随机变量"
        ],
        answer: "B",
        explain: "切比雪夫不等式只要求 $E(X)$ 与 $D(X)$ 存在有限，不限分布类型，也不要求正态或非负。",
        kind: "切比雪夫不等式的条件"
      },
      {
        q: "辛钦大数定律与切比雪夫大数定律相比，辛钦大数定律要求（　）。",
        type: "single",
        options: [
          "各随机变量相互独立即可",
          "各随机变量独立<b>同分布</b>且期望存在（不要求方差存在）",
          "各随机变量方差必须一致有界",
          "各随机变量必须服从正态分布"
        ],
        answer: "B",
        explain: "辛钦大数定律要求独立同分布且期望存在，不需要方差存在；切比雪夫大数定律不要求同分布，但要求方差一致有界。",
        kind: "两大数定律比较"
      }
    ],
    examIds: [
      "D2324-19",
      "P1819-19",
      "Q1819-20",
      "P2223B-10",
      "PBANK-14",
      "PBANK-47",
      "PBANK-82"
    ]
  };

  S["5.2"] = {
    id: "5.2",
    title: "中心极限定理",
    heat: "📌",
    tier: "mid",
    badgeLabel: "中频",
    freq: 4,
    chapter: "ch5",
    hasCourseware: true,
    filled: true,
    intuition: [
      "**中心极限定理（CLT）是概率论里最神奇的结论：不管单个变量长什么怪样子，只要把足够多个独立同分布的变量加起来，它们的和（或平均值）就会自动「洗」成正态分布！**",
      "**和的近似正态只要盯死两个参数**：单个均值 $\\mu$、方差 $\\sigma^2$ $\\implies$ $n$ 个之和 $S_n=\\sum_{i=1}^n X_i$ 期望放大 $n$ 倍变成 $n\\mu$，方差也放大 $n$ 倍变成 $n\\sigma^2$，所以标准差是 $\\sigma\\sqrt{n}$——标准化时分母一定要开根号！",
      "**本校期末最偏爱的客观题母题：独立泊松分布之和！** 若 $X_i\\overset{\\text{i.i.d.}}{\\sim}P(\\lambda)$，那么 $E(X_i)=D(X_i)=\\lambda$，于是和 $S_n=\\sum_{i=1}^n X_i$ 精确服从 $P(n\\lambda)$，当 $n$ 充分大时**近似服从 $N(n\\lambda,n\\lambda)$**，标准化分母是 $\\sqrt{n\\lambda}$（不是 $\\sqrt{n}$！）。2022-23 D 卷与 2025-26 A 卷连续考过同一母题！",
      "**棣莫佛—拉普拉斯定理就是 CLT 在二项分布 $B(n,p)$ 上的特例**：把 $X\\sim B(n,p)$ 看成 $n$ 个独立 $0\\text{-}1$ 变量之和，立马得到 $X\\overset{\\text{近似}}{\\sim}N(np,npq)$，标准化分母是 $\\sqrt{npq}$。",
      "**逆向求备货量 / 供电量 / 样本量 $n$ 全用标准正态上 $\\alpha$ 分位点 $u_\\alpha$**（本校课件记 $u_\\alpha$，考卷常写大写 $U_\\alpha$，外部教材常写 $z_\\alpha$，三者完全等价）：单侧保证概率 $1-\\alpha$ 查 $u_\\alpha$，双侧保证概率 $1-\\alpha$ 查 $u_{\\alpha/2}$！"
    ],
    triggers: [
      {
        kw: "看到「$X_1,\\dots,X_n$ 独立同分布，均服从泊松分布 $P(\\lambda)$，问 $\\sum_{i=1}^n X_i$ 的渐近分布」（本校高频真题母题！）",
        action: "先算 $E=n\\lambda,\\ D=n\\lambda$，锁定「当 $n$ 充分大时**近似**服从 $N(n\\lambda,n\\lambda)$」或分母为 $\\sqrt{n\\lambda}$ 的标准化项",
        formula: "$\\sum_{i=1}^n X_i\\overset{\\text{近似}}{\\sim}N(n\\lambda,\\ n\\lambda),\\quad \\dfrac{\\sum_{i=1}^n X_i-n\\lambda}{\\sqrt{n\\lambda}}\\xrightarrow{d}N(0,1)$"
      },
      {
        kw: "看到「$n$ 个独立同分布随机变量之和（总重量/总耗时/总命中数）的概率近似」",
        action: "直接套「三步标准化模板」：算 $\\mu,\\sigma^2$ $\\to$ 写 $S_n\\overset{\\text{近似}}{\\sim}N(n\\mu,n\\sigma^2)$ $\\to$ 标准化查 $\\Phi$ 表",
        formula: "$P\\{a<S_n\\le b\\}\\approx\\Phi\\left(\\dfrac{b-n\\mu}{\\sigma\\sqrt{n}}\\right)-\\Phi\\left(\\dfrac{a-n\\mu}{\\sigma\\sqrt{n}}\\right)$"
      },
      {
        kw: "看到「$n$ 很大时的二项分布 $X\\sim B(n,p)$ 概率近似（合格数/开工台数/发芽数）」",
        action: "套棣莫佛—拉普拉斯定理，均值 $np$、方差 $npq$、标准化分母 $\\sqrt{npq}$",
        formula: "$\\dfrac{X-np}{\\sqrt{npq}}\\overset{\\text{近似}}{\\sim}N(0,1)$"
      },
      {
        kw: "看到「至少准备多少供电量/备货量 $r$，才能以 $1-\\alpha$ 概率保证不短缺」（逆向单侧题）",
        action: "令 $\\Phi\\left(\\dfrac{r-np}{\\sqrt{npq}}\\right)\\ge 1-\\alpha=\\Phi(u_\\alpha)$，利用标准正态上 $\\alpha$ 分位点 $u_\\alpha$ 反解 $r$",
        formula: "$\\dfrac{r-np}{\\sqrt{npq}}\\ge u_\\alpha \\implies r\\ge np+u_\\alpha\\sqrt{npq}$"
      },
      {
        kw: "看到「至少抽查多少件 $n$，才能以 $1-\\alpha$ 概率保证频率误差 $|\\frac{X}{n}-p|\\le d$」（逆向求样本量）",
        action: "化为双侧 $2\\Phi\\left(\\dfrac{d\\sqrt{n}}{\\sqrt{pq}}\\right)-1\\ge 1-\\alpha\\Rightarrow \\dfrac{d\\sqrt{n}}{\\sqrt{pq}}\\ge u_{\\alpha/2}$ 直接解出 $n$ 并向上取整",
        formula: "$n\\ge\\dfrac{u_{\\alpha/2}^2\\,pq}{d^2}\\quad(\\text{向上取整})$"
      }
    ],
    definition: "<b>1. 独立同分布中心极限定理（列维—林德伯格定理）</b>：设 $X_1,X_2,\\dots$ 相互独立同分布，具有有限的数学期望 $E(X_k)=\\mu$ 与方差 $D(X_k)=\\sigma^2>0$，则其和 $S_n=\\sum_{k=1}^n X_k$ 的标准化变量\n$$Y_n=\\frac{\\sum_{k=1}^n X_k-n\\mu}{\\sigma\\sqrt{n}}\\xrightarrow{d}N(0,1),\\qquad \\lim_{n\\to\\infty}P\\{Y_n\\le x\\}=\\Phi(x)=\\int_{-\\infty}^{x}\\frac{1}{\\sqrt{2\\pi}}e^{-t^2/2}\\,\\mathrm{d}t.$$\n当 $n$ 充分大时，有三个等价近似：\n$$\\sum_{k=1}^n X_k\\overset{\\text{近似}}{\\sim}N(n\\mu,\\ n\\sigma^2),\\qquad \\bar{X}=\\frac{1}{n}\\sum_{k=1}^n X_k\\overset{\\text{近似}}{\\sim}N\\left(\\mu,\\ \\frac{\\sigma^2}{n}\\right),\\qquad \\frac{\\sum_{k=1}^n X_k-n\\mu}{\\sigma\\sqrt{n}}\\overset{\\text{近似}}{\\sim}N(0,1).$$\n\n<b>2. 棣莫佛—拉普拉斯中心极限定理</b>（二项分布正态近似）：设 $X\\sim B(n,p)\\ (0<p<1,\\ q=1-p)$，则\n$$\\lim_{n\\to\\infty}P\\left\\{\\frac{X-np}{\\sqrt{npq}}\\le x\\right\\}=\\Phi(x),\\qquad \\text{即 }n\\text{ 充分大时 } X\\overset{\\text{近似}}{\\sim}N(np,\\ npq).$$\n\n<b>3. 标准正态上 $\\alpha$ 分位点记号说明</b>：全书统一记标准正态上 $\\alpha$ 分位点为 $u_\\alpha$（满足 $P\\{Z>u_\\alpha\\}=\\alpha$，即 $\\Phi(u_\\alpha)=1-\\alpha$），与考卷常写的大写 $U_\\alpha$ 及外部教材的 $z_\\alpha$ 完全等价。常用值：$u_{0.10}=1.28$，$u_{0.05}=1.645$，$u_{0.025}=1.96$，$u_{0.01}=2.33$，$u_{0.005}=2.58$，$u_{0.001}\\approx 3.1$。",
    formulas: [
      {
        tex: "$\\dfrac{\\sum_{k=1}^n X_k-n\\mu}{\\sigma\\sqrt{n}}\\xrightarrow{d}N(0,1),\\qquad \\sum_{k=1}^n X_k\\overset{\\text{近似}}{\\sim}N(n\\mu,\\ n\\sigma^2)$",
        pre: "列维—林德伯格中心极限定理（独立同分布）",
        note: "<b>分母必为 $\\sigma\\sqrt{n}$</b>（标准差 × $\\sqrt{n}$），既不是 $\\sqrt{n}$ 也不是 $n\\sigma^2$。"
      },
      {
        tex: "$X_i\\overset{\\text{i.i.d.}}{\\sim}P(\\lambda)\\Rightarrow \\sum_{i=1}^n X_i\\sim P(n\\lambda)\\text{（精确）},\\quad \\sum_{i=1}^n X_i\\overset{\\text{近似}}{\\sim}N(n\\lambda,\\ n\\lambda),\\quad \\dfrac{\\sum_{i=1}^n X_i-n\\lambda}{\\sqrt{n\\lambda}}\\xrightarrow{d}N(0,1)$",
        pre: "泊松分布列之和（本校真题最高频母题）",
        note: "由泊松分布可加性，和精确服从 $P(n\\lambda)$；大样本时近似服从 $N(n\\lambda,n\\lambda)$。若选项分母写成 $\\sqrt{n}$，则方差为 $\\lambda\\ne 1$，错！"
      },
      {
        tex: "$X\\sim B(n,p)\\Rightarrow \\dfrac{X-np}{\\sqrt{npq}}\\xrightarrow{d}N(0,1),\\qquad X\\overset{\\text{近似}}{\\sim}N(np,\\ npq)$",
        pre: "棣莫佛—拉普拉斯定理（二项正态近似）",
        note: "一般教材在求精确离散整数区间概率时可加连续化修正 $P\\{a\\le X\\le b\\}\\approx\\Phi\\left(\\frac{b+0.5-np}{\\sqrt{npq}}\\right)-\\Phi\\left(\\frac{a-0.5-np}{\\sqrt{npq}}\\right)$；本校课件大样本例题多直接标准化（不加 $0.5$），按题意与选项口径即可。"
      },
      {
        tex: "$P\\{a<S_n\\le b\\}\\approx\\Phi\\left(\\dfrac{b-n\\mu}{\\sigma\\sqrt{n}}\\right)-\\Phi\\left(\\dfrac{a-n\\mu}{\\sigma\\sqrt{n}}\\right),\\qquad \\Phi(-x)=1-\\Phi(x)$",
        pre: "通用概率近似与负数翻正公式",
        note: "右侧概率 $P\\{S_n>a\\}\\approx 1-\\Phi\\left(\\frac{a-n\\mu}{\\sigma\\sqrt{n}}\\right)$；对称双侧 $P\\{|S_n-n\\mu|\\le c\\}\\approx 2\\Phi\\left(\\frac{c}{\\sigma\\sqrt{n}}\\right)-1$。"
      },
      {
        tex: "$\\Phi(u_\\alpha)=1-\\alpha:\\quad \\Phi(0)=0.5,\\ \\Phi(1)=0.8413,\\ \\Phi(1.645)=0.95,\\ \\Phi(1.96)=0.975,\\ \\Phi(2.33)=0.99,\\ \\Phi(2.58)=0.995,\\ \\Phi(3.1)\\approx 0.999$",
        pre: "常用 $\\Phi$ 值与上 $\\alpha$ 分位点 $u_\\alpha$ 速查",
        note: "单侧保证 $95\\%\\to u_{0.05}=1.645$；双侧 $95\\%\\to u_{0.025}=1.96$；双侧 $99\\%\\to u_{0.005}=2.58$。"
      },
      {
        tex: "$2\\Phi\\left(\\dfrac{d\\sqrt{n}}{\\sqrt{pq}}\\right)-1\\ge 1-\\alpha \\implies \\dfrac{d\\sqrt{n}}{\\sqrt{pq}}\\ge u_{\\alpha/2} \\implies n\\ge\\dfrac{u_{\\alpha/2}^2\\,pq}{d^2}$",
        pre: "逆向求样本量 $n$（统一用 $u_{\\alpha/2}$）",
        note: "已知保证概率 $1-\\alpha$ 和允许频率误差 $d$，直接代入 $u_{\\alpha/2}$（考卷亦写 $U_{\\alpha/2}$）并向上取整。"
      }
    ],
    mnemonics: [
      "**「和的均值 $n\\mu$、方差 $n\\sigma^2$，标准化分母必开根（$\\sigma\\sqrt{n}$）」**：选填避坑第一铁律。",
      "**「泊松求和双记牢：精确 $P(n\\lambda)$，近似 $N(n\\lambda,n\\lambda)$」**：本校真题反复考这组对应。",
      "**「单侧查 $u_\\alpha$，双侧查 $u_{\\alpha/2}$，负数翻正 $1-\\Phi$」**：三步标准化模板查表口诀。"
    ],
    sop: [
      "**① 第一步（定分布、算两数）**：设单个变量 $X_k$，算出 $\\mu=E(X_k)$ 和 $\\sigma^2=D(X_k)$（遇到「均方差」先平方）；若为二项 $X\\sim B(n,p)$，直接写 $E=np,\\ D=npq$。",
      "**② 第二步（写近似正态与标准化）**：写明 $S_n=\\sum_{k=1}^n X_k\\overset{\\text{近似}}{\\sim}N(n\\mu,n\\sigma^2)$，标准差为 $\\sigma\\sqrt{n}$（二项为 $\\sqrt{npq}$），标准化变量 $\\dfrac{S_n-n\\mu}{\\sigma\\sqrt{n}}\\overset{\\text{近似}}{\\sim}N(0,1)$。",
      "**③ 第三步（事件改写 + 查 $\\Phi$ 表）**：把题干文字（如「8 小时查多于 1900 个」$\\iff$「查 1900 个耗时 $\\le 28800$ 秒」）改写成 $S_n$ 的不等式，两端同减均值、同除标准差，用 $\\Phi(-x)=1-\\Phi(x)$ 翻正查表。",
      "**④ 逆向题反查 $u_\\alpha$ / $u_{\\alpha/2}$**：单侧 $\\Phi(u)\\ge 1-\\alpha\\Rightarrow u\\ge u_\\alpha$；双侧 $2\\Phi(u)-1\\ge 1-\\alpha\\Rightarrow u\\ge u_{\\alpha/2}$，解出未知量 $r,\\varepsilon$ 或 $n$ 并按题意取整。"
    ],
    examples: [
      {
        stem: "【本校高频真题母题 · 2022-23 D 卷选 4 / 2025-26 A 卷选 11】设 $X_1,X_2,\\dots,X_n,\\dots$ 为相互独立的随机变量序列，且每个 $X_i$ 均服从参数为 $\\lambda$ 的泊松分布 $P(\\lambda)$，则当 $n$ 充分大时，下列结论成立的是（　）。<br>A. $\\dfrac{\\sum_{i=1}^n X_i-n\\lambda}{\\sqrt{n}}\\xrightarrow{d}N(0,1)$　B. $\\sum_{i=1}^n X_i$ 近似服从 $N(\\lambda,n\\lambda)$<br>C. $\\sum_{i=1}^n X_i$ 近似服从 $N(n\\lambda,n\\lambda)$　D. $P\\left\\{\\dfrac{\\sum_{i=1}^n X_i-n\\lambda}{\\sqrt{n\\lambda}}\\le x\\right\\}=\\Phi(x)$",
        hint: "按三步标准化模板算 $E(\\sum X_i)$ 与 $D(\\sum X_i)$，再逐项甄别「分母漏 $\\sqrt{\\lambda}$」「参数漏 $n$」「近似误写精确」三大陷阱。",
        steps: [
          "**第一步：求单个变量的期望与方差。** 因 $X_i\\sim P(\\lambda)$，故 $E(X_i)=\\lambda,\\ D(X_i)=\\lambda$。",
          "**第二步：求和的期望、方差与标准化式。** 记 $S_n=\\sum_{i=1}^n X_i$（注：由泊松可加性，$S_n$ 精确服从 $P(n\\lambda)$），则：$$E(S_n)=n\\lambda,\\qquad D(S_n)=n\\lambda,\\qquad \\sqrt{D(S_n)}=\\sqrt{n\\lambda}.$$ 由列维—林德伯格中心极限定理：$$\\frac{S_n-n\\lambda}{\\sqrt{n\\lambda}}\\xrightarrow{d}N(0,1),\\qquad \\text{即 }n\\text{ 充分大时 } S_n\\overset{\\text{近似}}{\\sim}N(n\\lambda,\\ n\\lambda).$$",
          "**第三步：逐项排雷。** A 项分母写 $\\sqrt{n}$ 漏了 $\\sqrt{\\lambda}$，此时方差为 $\\lambda\\ne 1$，错；B 项均值漏了 $n$，错；D 项把极限/近似写成对有限 $n$ 精确等于 $\\Phi(x)$，错；C 项完全正确，故选 C。"
        ],
        solution: "由独立同分布中心极限定理，$E(S_n)=D(S_n)=n\\lambda$，故 $n$ 充分大时 $\\sum_{i=1}^n X_i$ 近似服从 $N(n\\lambda,n\\lambda)$，选 C。",
        answer: "C"
      },
      {
        stem: "【本校课件 `5-2-1` 例 3 · 三步标准化模板 + 事件转化】某检验员每检查一个产品需用 $10$ 秒，每个产品需要重新检查的概率为 $0.5$（重新检查还需用 $10$ 秒）。假设各产品检查耗时相互独立，求该检验员在 $8$ 小时内检查产品**多于 $1900$ 个**的近似概率（已知 $\\Phi(1.38)=0.9162$）。",
        hint: "先把「8 小时内查完多于 1900 个」等价转化为「查完 1900 个的总耗时 $\\le 8$ 小时（$28800$ 秒）」，再套三步模板。",
        steps: [
          "**第一步：事件等价转化并求单个耗时 $X_k$ 的 $E,D$。** 「$8$ 小时内查完多于 $1900$ 个」$\\iff$「查完前 $1900$ 个产品的总耗时 $S_{1900}\\le 8\\times 3600=28800$ 秒」。设第 $k$ 个产品耗时为 $X_k$，其分布律为 $P\\{X_k=10\\}=0.5,\\ P\\{X_k=20\\}=0.5$，故：$$E(X_k)=10\\times 0.5+20\\times 0.5=15,$$ $$E(X_k^2)=10^2\\times 0.5+20^2\\times 0.5=250,\\qquad D(X_k)=250-15^2=25.$$",
          "**第二步：写总耗时的近似正态分布。** 总耗时 $S_{1900}=\\sum_{k=1}^{1900}X_k$，由列维—林德伯格定理：$$E(S_{1900})=1900\\times 15=28500,\\qquad D(S_{1900})=1900\\times 25=47500,$$ $$S_{1900}\\overset{\\text{近似}}{\\sim}N(28500,\\ 47500),\\qquad \\sqrt{D(S_{1900})}=\\sqrt{47500}\\approx 217.945.$$",
          "**第三步：标准化并查表。** $$P\\{S_{1900}\\le 28800\\}\\approx\\Phi\\left(\\frac{28800-28500}{\\sqrt{47500}}\\right)=\\Phi\\left(\\frac{300}{217.945}\\right)\\approx\\Phi(1.38)=0.9162.$$"
        ],
        solution: "转化为 $P\\{S_{1900}\\le 28800\\}\\approx\\Phi\\left(\\dfrac{28800-28500}{\\sqrt{47500}}\\right)\\approx\\Phi(1.38)=0.9162$。",
        answer: "$\\approx 0.9162$"
      },
      {
        stem: "【本校课件 `5-2-2` 例 2 · 逆向单侧题（用 $u_\\alpha$）】某车间有 $200$ 台独立工作的车床，每台开工率为 $0.6$，开工时耗电 $1$ 千瓦。问至少应供给多少千瓦电力，才能以 $99.9\\%$ 的概率保证不因供电不足影响生产？（已知 $u_{0.001}=3.1$，即 $\\Phi(3.1)\\approx 0.999$）",
        hint: "同时开工台数 $X\\sim B(200,0.6)$，不缺电即 $X\\le r$，用棣莫佛—拉普拉斯定理结合 $u_{0.001}=3.1$ 反解 $r$。",
        steps: [
          "**第一步：定分布并算 $E,D$。** 设同时开工台数为 $X$，则 $X\\sim B(200,0.6)$，故：$$E(X)=np=200\\times 0.6=120,\\qquad D(X)=npq=200\\times 0.6\\times 0.4=48.$$",
          "**第二步：列保证概率不等式并标准化。** 设供电 $r$ 千瓦，需 $P\\{0\\le X\\le r\\}\\ge 0.999$。由棣莫佛—拉普拉斯定理：$$P\\{0\\le X\\le r\\}\\approx\\Phi\\left(\\frac{r-120}{\\sqrt{48}}\\right)-\\Phi\\left(\\frac{0-120}{\\sqrt{48}}\\right)=\\Phi\\left(\\frac{r-120}{\\sqrt{48}}\\right)-\\Phi(-17.32)\\approx\\Phi\\left(\\frac{r-120}{\\sqrt{48}}\\right).$$",
          "**第三步：用上 $\\alpha$ 分位点 $u_{0.001}=3.1$ 反解 $r$。** 令 $\\Phi\\left(\\dfrac{r-120}{\\sqrt{48}}\\right)\\ge 0.999=\\Phi(u_{0.001})$，由 $\\Phi$ 单调递增得：$$\\frac{r-120}{\\sqrt{48}}\\ge u_{0.001}=3.1\\implies r\\ge 120+3.1\\times\\sqrt{48}\\approx 120+3.1\\times 6.928=141.48.$$ 严格向上取整应供 $142$ 千瓦（注：本校课件按近似取 $141$ 千瓦，答题写清 $141.5$ 及取整依据均得分）。"
        ],
        solution: "$X\\sim B(200,0.6)\\overset{\\text{近似}}{\\sim}N(120,48)$，由 $\\dfrac{r-120}{\\sqrt{48}}\\ge u_{0.001}=3.1$ 得 $r\\ge 141.48$（严格向上取整为 $142$ 千瓦，课件口径约 $141$ 千瓦）。",
        answer: "$r\\ge 142$ 千瓦（课件近似取 $141$ 千瓦）"
      },
      {
        stem: "【逆向求样本量 $n$ 模板题（统一用 $u_{\\alpha/2}$）】已知某批种子发芽率 $p=0.8$，至少需独立抽查多少粒 $n$，才能以 $95\\%$ 的概率保证样本发芽频率与 $0.8$ 的偏差不超过 $0.02$？（已知 $u_{0.025}=1.96$）",
        hint: "双侧保证概率 $1-\\alpha=0.95\\Rightarrow\\alpha/2=0.025$，标准化后直接套 $u_{0.025}=1.96$。",
        steps: [
          "**第一步：设变量与写目标不等式。** 设 $n$ 粒中发芽数为 $X\\sim B(n,0.8)$，则 $E(X)=0.8n$，$D(X)=0.8\\times 0.2n=0.16n$，$\\sqrt{D(X)}=0.4\\sqrt{n}$。要求：$$P\\left\\{\\left|\\frac{X}{n}-0.8\\right|\\le 0.02\\right\\}=P\\{|X-0.8n|\\le 0.02n\\}\\ge 0.95.$$",
          "**第二步：标准化化为双侧 $\\Phi$ 形式。** $$P\\left\\{\\frac{|X-0.8n|}{0.4\\sqrt{n}}\\le\\frac{0.02n}{0.4\\sqrt{n}}\\right\\}\\approx 2\\Phi(0.05\\sqrt{n})-1\\ge 0.95.$$",
          "**第三步：用 $u_{\\alpha/2}=u_{0.025}=1.96$ 解出 $n$。** $$\\Phi(0.05\\sqrt{n})\\ge 0.975=\\Phi(u_{0.025})=\\Phi(1.96)\\implies 0.05\\sqrt{n}\\ge 1.96\\implies \\sqrt{n}\\ge 39.2.$$ 两边平方得 $n\\ge 39.2^2=1536.64$，向上取整得至少需抽查 $n=1537$ 粒。"
        ],
        solution: "由 $n\\ge\\dfrac{u_{0.025}^2\\,pq}{d^2}=\\dfrac{1.96^2\\times 0.8\\times 0.2}{0.02^2}=1536.64$，向上取整得 $n=1537$ 粒。",
        answer: "$n=1537$ 粒"
      }
    ],
    pitfalls: [
      "**标准化分母漏写 $\\sigma$ 或漏开根号**：独立同分布和的标准化分母是 $\\sigma\\sqrt{n}$（泊松为 $\\sqrt{n\\lambda}$，二项为 $\\sqrt{npq}$），绝不是 $\\sqrt{n}$ 或 $n\\sigma^2$！",
      "**把「近似服从」误选为「精确服从」**：CLT 给出的是 $n$ 充分大时的**近似分布**；选择项里出现有限 $n$ 时直接写 $=\\Phi(x)$ 的多为干扰项。",
      "**混淆单侧 $u_\\alpha$ 与双侧 $u_{\\alpha/2}$**：保证概率 $0.95$ 时，单侧查 $u_{0.05}=1.645$（$\\Phi\\ge 0.95$），双侧查 $u_{0.025}=1.96$（$2\\Phi-1\\ge 0.95\\Rightarrow\\Phi\\ge 0.975$），最易查错！",
      "**把独立泊松之和误记成二项分布**：$X_i\\overset{\\text{i.i.d.}}{\\sim}P(\\lambda)$ 之和精确服从 **$P(n\\lambda)$**（泊松可加性），大样本近似服从 **$N(n\\lambda,n\\lambda)$**。",
      "**忘记 $\\Phi(-x)=1-\\Phi(x)$**：标准化后遇到负数必须先翻正再查表。",
      "**把大数定律与中心极限定理混用**：大数定律管「依概率收敛到常数」，中心极限定理管「依分布收敛到标准正态」。"
    ],
    quiz: [
      {
        q: "若 $X_1,\\dots,X_n$ 独立同分布、期望为 $\\mu$、方差为 $\\sigma^2>0$，则当 $n$ 充分大时 $\\sum_{i=1}^n X_i$ 近似服从 $N(n\\mu,n\\sigma^2)$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "列维—林德伯格中心极限定理的直接推论。",
        kind: "中心极限定理结论"
      },
      {
        q: "设 $X_i\\sim P(\\lambda)$ 相互独立，则 $\\dfrac{\\sum_{i=1}^n X_i-n\\lambda}{\\sqrt{n}}$ 当 $n\\to\\infty$ 时依分布收敛于 $N(0,1)$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "B",
        explain: "标准差应为 $\\sqrt{n\\lambda}$；分母写成 $\\sqrt{n}$ 时方差为 $\\lambda$ 而非 $1$，不趋于 $N(0,1)$。",
        kind: "标准化分母陷阱"
      },
      {
        q: "设 $X\\sim B(n,p)$，由棣莫佛—拉普拉斯定理，$\\dfrac{X-np}{\\sqrt{np(1-p)}}$ 当 $n\\to\\infty$ 时依分布收敛于 $N(0,1)$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "这正是棣莫佛—拉普拉斯中心极限定理的标准表述。",
        kind: "棣莫佛—拉普拉斯定理"
      },
      {
        q: "设 $X_1,\\dots,X_n,\\dots$ 独立同分布且均服从参数为 $\\lambda$ 的泊松分布，当 $n$ 充分大时 $\\sum_{i=1}^n X_i$ 近似服从的分布是（　）。",
        type: "single",
        options: [
          "$N(0,1)$",
          "$N(n\\lambda,1)$",
          "$N(n\\lambda,n\\lambda)$",
          "$N(n\\lambda,n)$"
        ],
        answer: "C",
        explain: "泊松分布 $E(X_i)=D(X_i)=\\lambda$，故和的期望与方差均为 $n\\lambda$。（2022-23 D 卷选 4 / 2025-26 A 卷选 11 同源母题）",
        kind: "泊松和的渐近分布"
      },
      {
        q: "设 $X\\sim B(100,0.5)$，若采用连续化修正用正态近似计算 $P\\{X\\ge 55\\}$，修正后的积分下限应为 ______。",
        type: "fill",
        answer: "54.5",
        explain: "离散整数区间作连续化修正时，求 $P\\{X\\ge 55\\}$ 需将下界向左扩 $0.5$，即 $P\\{Y\\ge 54.5\\}$。",
        kind: "连续化修正"
      }
    ],
    examIds: [
      "D2223-18",
      "JPG_2526A-11",
      "PBANK-65",
      "PBANK-75"
    ]
  };
})();
