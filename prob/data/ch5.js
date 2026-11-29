/* ============================================================
   data/ch5.js — 第五章 大数定律及中心极限定理
   由 scripts/content_ch%s.py 生成，请勿手工编辑
   每节：intuition / definition / formulas / mnemonics / sop /
         examples / pitfalls / quiz / examIds
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};
window.PROB_DATA.sections = window.PROB_DATA.sections || {};
(function () {
  var S = window.PROB_DATA.sections;
  S["5.1"] = {
      id: "5.1",
      title: "大数定律",
      heat: "⭐",
      freq: 6,
      chapter: "ch5",
      filled: true,
      intuition: [
        "**大数定律只回答一句话：样本取多了，平均值会「稳定下来」。** 掷一万次硬币，正面比例会稳定在 0.5 附近；抽一百袋糖果，平均重量会稳定在标称值附近。这个「稳定」的数学名字叫<b>依概率收敛</b>。",
        "**发动机是切比雪夫不等式。** 切比雪夫说：$P\\left(\\{|X-EX|\\ge \\varepsilon\\}\\right)\\le D(X)/\\varepsilon^2$。只要方差小，离期望远的事件就不可能常发生——这正是「稳定」的定量版本。",
        "**伯努利大数定律是最朴素的一版。** $n$ 重独立重复试验中事件 $A$ 发生的频率 $\\nu_n/n$ 依概率收敛到 $P(A)$。「频率稳定于概率」就是这个意思。",
        "**辛钦大数定律是推广版。** $\\xi_1,\\xi_2,...$ 独立同分布、期望存在时，样本均值 $\\overline{X}_n$ 依概率收敛到总体期望 $\\mu$。抽样的「平均值可代表总体」靠的就是它。",
        "**关键分界：大数定律给「极限值」，中心极限定理给「极限分布」。** 大数定律只说样本均值收敛到常数，不告诉你围绕这个常数的散布形状；那是第 5.2 节的事。"
      ],
      definition: "<b>依概率收敛</b>：设随机变量序列 $\\xi_1,\\xi_2,...,\\xi_n,...$ 与常数 $a$，若对任意 $\\varepsilon>0$ 都有\n$P\\left(\\{|\\xi_n-a|<\\varepsilon\\}\\right)\\to 1$，\n则称 $\\xi_n$ 依概率收敛于 $a$，记作 $\\xi_n\\xrightarrow{P}a$。\n\n<b>切比雪夫不等式</b>：设随机变量 $X$ 有均值与方差，则对任意 $\\varepsilon>0$，\n$P\\left(\\{|X-EX|\\ge \\varepsilon\\}\\right)\\le D(X)/\\varepsilon^2$，\n等价地 $P\\left(\\{|X-EX|<\\varepsilon\\}\\right)\\ge 1-D(X)/\\varepsilon^2$。\n\n<b>马尔可夫不等式</b>：设随机变量 $X\\ge 0$，则对任意 $a>0$ 有 $P\\left(X\\ge a\\right)\\le E(X)/a$。\n\n<b>伯努利大数定律</b>：设 $A$ 是事件 $P(A)=p$，在 $n$ 重独立重复试验中事件 $A$ 发生的次数为 $\\nu_n$，则\n$\\nu_n/n\\xrightarrow{P}p$。\n\n<b>切比雪夫大数定律</b>：设 $\\xi_1,\\xi_2,...$ 独立同分布，期望 $E(\\xi_i)=\\mu$ 存在且方差一致有界 $D(\\xi_i)\\le C$，则\n$\\overline{X}_n=\\dfrac{1}{n}\\sum_{i=1}^{n}\\xi_i\\xrightarrow{P}\\mu$。\n\n<b>辛钦大数定律</b>：设 $\\xi_1,\\xi_2,...$ 独立同分布且期望 $E(\\xi_i)=\\mu$ 存在，则\n$\\overline{X}_n=\\dfrac{1}{n}\\sum_{i=1}^{n}\\xi_i\\xrightarrow{P}\\mu$。\n辛钦定理<b>不要求方差存在</b>，这是它比切比雪夫大数定律更强的地方。",
      formulas: [
        {
          tex: "$\\xi_n\\xrightarrow{P}a$",
          pre: "依概率收敛",
          note: "含义：$P\\left(\\{|\\xi_n-a|<\\varepsilon\\}\\right)\\to 1$。大数定律的落脚点都是它。"
        },
        {
          tex: "$P\\left(\\{|X-EX|\\ge \\varepsilon\\}\\right)\\le \\dfrac{D(X)}{\\varepsilon^2}$",
          pre: "切比雪夫不等式（核心工具）",
          note: "「偏离越大，越不可能」。求概率下界、或者由概率要求反解样本量都用它。"
        },
        {
          tex: "$P\\left(\\{|X-EX|<\\varepsilon\\}\\right)\\ge 1-\\dfrac{D(X)}{\\varepsilon^2}$",
          pre: "切比雪夫的另一形式",
          note: "题目说「频率在区间内的概率不小于多少」时用这个形式。"
        },
        {
          tex: "$P\\left(X\\ge a\\right)\\le \\dfrac{E(X)}{a}$",
          pre: "马尔可夫不等式",
          note: "只要求 $X\\ge 0$，不需要方差。用来处理非负随机变量。"
        },
        {
          tex: "$\\dfrac{\\nu_n}{n}\\xrightarrow{P}p$",
          pre: "伯努利大数定律",
          note: "频率趋概率。注意是「趋」不是「等于」，$n$ 有限时两者一般不相等。"
        },
        {
          tex: "$\\dfrac{1}{n}\\sum_{i=1}^{n}\\xi_i\\xrightarrow{P}\\mu$",
          pre: "辛钦大数定律",
          note: "独立同分布 + 期望存在就够。样本均值代表总体均值的依据。"
        },
        {
          tex: "$P\\left(\\left|\\dfrac{\\nu_n}{n}-p\\right|<\\varepsilon\\right)\\ge 1-\\dfrac{pq}{n\\varepsilon^2}$",
          pre: "频率估计概率的误差界",
          note: "$q=1-p$。这是「用频率估计概率有多准」的定量答案，也是最常考的计算形式。"
        },
        {
          tex: "$\\nu_n\\sim B(n,p),\\quad E(\\nu_n)=np,\\quad D(\\nu_n)=npq$",
          pre: "伯努利试验计数",
          note: "求 $D(\\nu_n/n)=pq/n$ 时用这行，是上一条公式的来源。"
        }
      ],
      mnemonics: [
        "**「频率趋概率，样本趋期望」**：两句口号分别对应伯努利大数定律与辛钦大数定律。",
        "**「切比雪夫三步走：定 X、求 D、代 ε²」**：任何切比雪夫题都是这三步，剩下就是解不等式。",
        "**「大数给点，中心给形」**：大数定律告诉你极限在哪儿，中心极限定理告诉你极限附近的形状。"
      ],
      sop: [
        "**① 认题型**：要证「依概率收敛」→ 直接搬切比雪夫；要求「概率不小于 $1-\\alpha$」→ 用频率误差界反解 $n$。",
        "**② 找随机变量**：题目里的「频率」就是 $\\nu_n/n$，「次数」是 $\\nu_n$，「平均」是 $\\overline{X}_n$。先翻译成符号。",
        "**③ 算期望方差**：伯努利 $E=np, D=npq$；独立同分布 $E=\\mu, D=\\sigma^2$；和的方差在独立时直接相加。",
        "**④ 代切比雪夫**：把概率要求写成 $1-D/\\varepsilon^2\\ge 1-\\alpha$，解出 $n$。",
        "**⑤ 取整与核对**：$n$ 必须是整数，向上取整；代回去验算概率确实 ≥ 要求值。"
      ],
      examples: [
        {
          stem: "在 $n$ 重贝努利试验中，若已知每次试验事件 $A$ 发生的概率为 0.75，试利用切比雪夫不等式估计 $n$，使 $A$ 出现的频率在 0.74 与 0.76 之间的概率不小于 0.90。（2023-24 D 卷计算题）",
          hint: "频率误差在 0.01 以内，切比雪夫公式里的 $\\varepsilon$ 取 0.01。",
          steps: [
            "**第一步：翻译成符号。** 记 $A$ 发生的次数为 $\\nu_n$)，则 $\\nu_n\\sim B(n,0.75)$，频率为 $\\nu_n/n$，其期望 0.75、方差 $0.75×0.25/n=0.1875/n$。",
            "**第二步：写概率要求。** 「频率在 0.74 与 0.76 之间」即 $P\\left(\\left|\\dfrac{\\nu_n}{n}-0.75\\right|<0.01\\right)\\ge 0.90$。",
            "**第三步：套切比雪夫。** $1-\\dfrac{0.1875/n}{0.01^2}\\ge 0.90$，即 $1-1875/n\\ge 0.90$。",
            "**第四步：解不等式。** $1875/n\\le 0.10$，得 $n\\ge 18750$。",
            "**第五步：核对。** 取 $n=18750$ 时下界恰为 0.90，符合「不小于」。"
          ],
          solution: "由切比雪夫不等式 $1-\\dfrac{pq}{n\\varepsilon^2}\\ge 0.90$，其中 $p=0.75, q=0.25, \\varepsilon=0.01$，解得 $n\\ge \\dfrac{0.75×0.25}{0.10×0.01^2}=18750$。",
          answer: "$n\\ge 18750$"
        },
        {
          stem: "设 $\\xi_1,\\xi_2,...,\\xi_n$ 相互独立且同分布，期望为 3、方差为 2。若 $\\overline{X}_n=\\dfrac{1}{n}\\sum_{i=1}^{n}\\xi_i$，求 $P\\left(\\left|\\overline{X}_n-3\\right|<0.1\\right)$ 的下界。",
          hint: "先算 $D(\\overline{X}_n)$，再套切比雪夫。",
          steps: [
            "**第一步：样本均值的方差。** 独立 ⟹ $D(\\overline{X}_n)=\\dfrac{1}{n^2}\\sum_{i=1}^{n}D(\\xi_i)=\\dfrac{2}{n}$。",
            "**第二步：套切比雪夫。** $P\\left(\\left|\\overline{X}_n-3\\right|<0.1\\right)\\ge 1-\\dfrac{2/n}{0.1^2}=1-200/n$。"
          ],
          solution: "$P\\left(\\left|\\overline{X}_n-3\\right|<0.1\\right)\\ge 1-200/n$。",
          answer: "$1-200/n$"
        },
        {
          stem: "设随机变量 $X$ 的分布列为 $P(X=0)=0.2$、$P(X=1)=0.5$、$P(X=2)=0.3$，求 $P\\left(\\{|X-EX|<1.2\\}\\right)$ 的下界。",
          hint: "先算期望和方差，再用切比雪夫。",
          steps: [
            "**第一步：期望。** $E(X)=0×0.2+1×0.5+2×0.3=1.1$。",
            "**第二步：方差。** $E(X^2)=0+0.5+4×0.3=1.7$，故 $D(X)=1.7-1.1^2=0.49$。",
            "**第三步：套切比雪夫。** $P\\left(\\{|X-1.1|<1.2\\}\\right)\\ge 1-\\dfrac{0.49}{1.2^2}=1-\\dfrac{0.49}{1.44}\\approx 0.6597$。"
          ],
          solution: "$P\\left(\\{|X-E(X)|<1.2\\}\\right)\\ge 1-0.49/1.44\\approx 0.6597$。",
          answer: "$1-49/144\\approx 0.66$"
        }
      ],
      pitfalls: [
        "**把 $\\varepsilon$ 当成整个区间宽度**：题目说「在 0.74 与 0.76 之间」，半宽是 0.01，不是 0.02。写进切比雪夫的永远是半宽。",
        "**不等式方向搞反**：$D/\\varepsilon^2\\le \\alpha$ 要求方差小，所以样本量 $n$ 越大越好；求 $n\\ge\\dots$ 时是「除以小正数」，别写成小于。",
        "**以为频率会「等于」概率**：大数定律说的是依概率收敛，是「越来越接近」，不是「一定等于」。判断题里「$n$ 次后频率必等于概率」是错的。",
        "**把依概率收敛当成必然收敛**：依概率是「大概率如此」，不是「一定如此」。",
        "**用大数定律去求分布**：大数定律只给极限位置，不给 $\\overline{X}_n$ 的近似分布；求分布要用中心极限定理。",
        "**忘记 $n$ 要取整**：算出 $n\\ge 18750.4$ 时应写 $n\\ge 18751$。"
      ],
      quiz: [
        {
          q: "在 $n$ 重独立重复试验中，事件 $A$ 发生的频率随着 $n$ 增大必定趋近于 $P(A)$。（　）",
          type: "judge",
          options: [
            "√（正确）",
            "×（错误）"
          ],
          answer: "B",
          explain: "伯努利大数定律给出的是<b>依概率</b>收敛，只是概率意义下的「趋近」，不是「必定趋近」。",
          kind: "大数定律的意义"
        },
        {
          q: "设 $\\xi_1,...,\\xi_n$ 独立同分布且期望为 3、方差为 2，则 $D(\\overline{X}_n)=$ ______。",
          type: "fill",
          answer: "2/n",
          explain: "$D(\\overline{X}_n)=\\dfrac{\\sum D(\\xi_i)}{n^2}=\\dfrac{2n}{n^2}=\\dfrac{2}{n}$。",
          kind: "样本均值的方差"
        },
        {
          q: "在 $n$ 重贝努利试验中，事件 $A$ 发生的概率为 0.75，用切比雪夫不等式估计 $n$，使频率在 0.74 与 0.76 之间的概率不小于 0.90，则 $n\\ge$ ______。",
          type: "fill",
          answer: "18750",
          explain: "$1-\\dfrac{0.75×0.25}{n×0.01^2}\\ge 0.90$ ⟹ $n\\ge 18750$。（2023-24 D 卷计算题）",
          kind: "切比雪夫反解样本量"
        },
        {
          q: "切比雪夫不等式 $P\\left(\\{|X-EX|\\ge \\varepsilon\\}\\right)\\le D(X)/\\varepsilon^2$ 的适用条件是（　）。",
          type: "single",
          options: [
            "$X$ 为非负随机变量且 $a>0$",
            "$X$ 有有限的期望与方差",
            "$X$ 服从正态分布",
            "$X$ 与 $Y$ 独立"
          ],
          answer: "B",
          explain: "切比雪夫只要求期望与方差存在有限，不要求正态、不要求非负。",
          kind: "切比雪夫不等式的条件"
        },
        {
          q: "辛钦大数定律与切比雪夫大数定律相比，辛钦定理额外要求（　）。",
          type: "single",
          options: [
            "各随机变量相互独立",
            "各随机变量同分布",
            "方差一致有界",
            "方差必须存在"
          ],
          answer: "B",
          explain: "辛钦定理要求<b>独立同分布</b>且期望存在，<b>不要求方差存在</b>；切比雪夫大数定律则要求方差一致有界。",
          kind: "两个大数定律的比较"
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
      heat: "⭐",
      freq: 4,
      chapter: "ch5",
      filled: true,
      intuition: [
        "**中心极限定理解决的是「样本均值长什么样」。** 大数定律说样本均值会跑到总体均值那儿去，但没说要「长胖」还是「长瘦」。中心极限定理说：<b>不管原来什么分布，样本量一大，样本均值就近似正态分布</b>。",
        "**这是一个极其反直觉的事实。** 总体可以是泊松、可以是指数、可以是任何奇怪形状，但 $n$ 足够大时 $\\overline{X}_n$ 的形状都会「洗」成正态——所以叫「中心极限」。",
        "**标准化的分母是 $\\sigma\\sqrt{n}$，不是 $\\sqrt{n}$。** $\\dfrac{\\sum \\xi_i-n\\mu}{\\sigma\\sqrt{n}}$ 才是近似 $N(0,1)$。写成 $\\sqrt{n}$ 时方差不是 1，这是选择题最常见的陷阱。",
        "**棣莫佛-拉普拉斯定理是它的特例。** 二项分布 $B(n,p)$ 的标准化在 $n$ 大时近似正态，这就是「二项分布用正态近似」的依据。",
        "**近似的对象是「和」或「均值」的分布，不是单个随机变量的分布。** 题目问「$\\sum\\xi_i$ 服从什么」时，答案应该是「近似正态」而非「精确服从」。"
      ],
      definition: "<b>列维-林德伯格中心极限定理</b>（独立同分布情形）：设 $\\xi_1,\\xi_2,...$ 独立同分布，期望 $E(\\xi_i)=\\mu$、方差 $D(\\xi_i)=\\sigma^2>0$ 存在，则\n$\\dfrac{\\sum_{i=1}^{n}\\xi_i-n\\mu}{\\sigma\\sqrt{n}}\\xrightarrow{d}N(0,1)$，\n其中 $\\xrightarrow{d}$ 表示<b>依分布收敛</b>。\n\n<b>李雅普诺夫中心极限定理</b>（独立不同分布情形）：设 $\\xi_1,\\xi_2,...$ 相互独立，期望 $\\mu_i$、方差 $\\sigma_i^2$ 存在，且存在 $\\delta>0$ 使\n$\\dfrac{\\sum_{i=1}^{n}E|\\xi_i-\\mu_i|^{2+\\delta}}{(\\sum_{i=1}^{n}\\sigma_i^2)^{1+\\delta/2}}\\to 0$，\n则 $\\dfrac{\\sum_{i=1}^{n}(\\xi_i-\\mu_i)}{\\sqrt{\\sum_{i=1}^{n}\\sigma_i^2}}\\xrightarrow{d}N(0,1)$。\n\n<b>棣莫佛-拉普拉斯定理</b>：设 $X\\sim B(n,p)$，则\n$\\dfrac{X-np}{\\sqrt{npq}}\\xrightarrow{d}N(0,1)$。",
      formulas: [
        {
          tex: "$\\dfrac{\\sum_{i=1}^{n}\\xi_i-n\\mu}{\\sigma\\sqrt{n}}\\xrightarrow{d}N(0,1)$",
          pre: "列维-林德伯格定理（独立同分布）",
          note: "最常用的一条。$\\xi_i$ 独立同分布、$\\sigma^2>0$ 有限即可。"
        },
        {
          tex: "$\\sum_{i=1}^{n}\\xi_i\\approx N(n\\mu,n\\sigma^2)$",
          pre: "和的近似分布",
          note: "由上式直接翻译：均值 $n\\mu$、方差 $n\\sigma^2$。选项题常直接问这个。"
        },
        {
          tex: "$\\dfrac{\\sum_{i=1}^{n}(\\xi_i-\\mu_i)}{\\sqrt{\\sum_{i=1}^{n}\\sigma_i^2}}\\xrightarrow{d}N(0,1)$",
          pre: "李雅普诺夫定理",
          note: "不要求同分布，要求独立且满足一致小量的三阶矩条件。"
        },
        {
          tex: "$\\dfrac{X-np}{\\sqrt{npq}}\\xrightarrow{d}N(0,1),\\quad X\\sim B(n,p)$",
          pre: "棣莫佛-拉普拉斯定理",
          note: "二项分布的正态近似。注意分母是 $\\sqrt{npq}$。"
        },
        {
          tex: "$P\\left(a\\le X\\le b\\right)\\approx \\Phi\\left(\\dfrac{b+0.5-np}{\\sqrt{npq}}\\right)-\\Phi\\left(\\dfrac{a-0.5-np}{\\sqrt{npq}}\\right)$",
          pre: "二项分布的正态近似公式",
          note: "连续化修正：加 0.5 减 0.5。别忘了这一步，否则答案有偏差。"
        },
        {
          tex: "$\\sum_{i=1}^{n}\\xi_i\\sim B(n,\\lambda),\\quad \\dfrac{\\sum_{i=1}^{n}\\xi_i-n\\lambda}{\\sqrt{n\\lambda}}\\xrightarrow{d}N(0,1)$",
          pre: "泊松和（精确 + 近似）",
          note: "独立泊松变量之和<b>精确服从</b> $B(n,\\lambda)$，大样本时再用正态近似。"
        },
        {
          tex: "$E\\left(\\dfrac{\\sum\\xi_i-n\\lambda}{\\sqrt{n}}\\right)=0,\\quad D\\left(\\dfrac{\\sum\\xi_i-n\\lambda}{\\sqrt{n}}\\right)=\\lambda$",
          pre: "标准化写错的后果",
          note: "分母误写成 $\\sqrt{n}$ 时标准化量的方差是 $\\lambda$ 而非 1，不能说它趋于 $N(0,1)$。"
        },
        {
          tex: "$\\dfrac{\\nu_n-np}{\\sqrt{npq}}\\approx N(0,1)$",
          pre: "频率的正态近似",
          note: "伯努利大数定律给「位置」，中心极限定理给「形状」，两者合起来才是完整的估计精度。"
        }
      ],
      mnemonics: [
        "**「均值 $n\\mu$，方差 $n\\sigma^2$」**：和的近似正态分布，记住这两个数就够用。",
        "**「标准化分母要开根」**：$\\sigma\\sqrt{n}$ 而不是 $n\\sigma^2$，也不是 $\\sqrt{n}$。",
        "**「二项近似要修正」**：连续化修正 0.5，加左减右。"
      ],
      sop: [
        "**① 认对象**：问「和」「平均」还是「单个」？中心极限定理管的是和与平均。",
        "**② 算均值方差**：独立同分布 $\\sum\\xi_i$ 的期望 $n\\mu$、方差 $n\\sigma^2$；不同分布时逐个算再相加。",
        "**③ 标准化**：除以 $\\sqrt{方差}$。写出标准化量后再判断它是否真是 $N(0,1)$（看分母对不对）。",
        "**④ 转成选项语言**：把 $\\approx N(n\\mu,n\\sigma^2)$ 翻译成「当 n 充分大时，$\\sum\\xi_i$ 近似服从 $N(n\\mu,n\\sigma^2)$」。",
        "**⑤ 二项分布加修正**：求具体概率时把上下限加 0.5、减 0.5。"
      ],
      examples: [
        {
          stem: "设 $\\xi_1,\\xi_2,...,\\xi_n,...$ 为独立随机变量序列，且 $\\xi_i$ ($i=1,2,...$) 服从参数为 $\\lambda$ 的普阿松分布，则下列结论成立的是（　）。（2022-23 D 卷选择第 4 题）",
          hint: "先算 $\\sum\\xi_i$ 的期望与方差，再看哪一个选项对得上。",
          steps: [
            "**第一步：期望与方差。** 泊松分布 $E(\\xi_i)=\\lambda$、$D(\\xi_i)=\\lambda$，故 $E(\\sum\\xi_i)=n\\lambda$、$D(\\sum\\xi_i)=n\\lambda$。",
            "**第二步：列维-林德伯格。** $\\dfrac{\\sum\\xi_i-n\\lambda}{\\sqrt{n\\lambda}}\\xrightarrow{d}N(0,1)$，即 $\\sum\\xi_i\\approx N(n\\lambda,n\\lambda)$。",
            "**第三步：排除干扰项。** A 项分母写 $\\sqrt{n}$，标准化量的方差是 $\\lambda$ 不是 1，错误；B 项均值错（应为 $n\\lambda$）；D 项把「近似正态」写成了「=$\\Phi(x)$」。"
          ],
          solution: "由中心极限定理，$\\sum_{i=1}^{n}\\xi_i$ 当 $n$ 充分大时近似服从 $N(n\\lambda,n\\lambda)$，故选 C。",
          answer: "C"
        },
        {
          stem: "设随机变量 $X_1,X_2,...,X_n,...$ 相互独立，且均服从参数为 $\\lambda$ 的泊松分布，则以下正确选项为（　）。（2025-26 A 卷选择第 11 题）",
          hint: "与上一题同一考点：和的近似正态分布，参数是期望与方差。",
          steps: [
            "**第一步：期望与方差。** $E(X_i)=D(X_i)=\\lambda$。",
            "**第二步：求和。** $E(\\sum X_i)=n\\lambda$、$D(\\sum X_i)=n\\lambda$。",
            "**第三步：结论。** $\\sum X_i\\approx N(n\\lambda,n\\lambda)$，故选 D。"
          ],
          solution: "独立同分布泊松变量之和当 $n$ 充分大时近似服从 $N(n\\lambda,n\\lambda)$，故选 D。",
          answer: "D"
        },
        {
          stem: "设 $X\\sim B(100,0.2)$，用正态近似求 $P(18\\le X\\le 22)$。",
          hint: "连续化修正：$18$ 变 $17.5$，$22$ 变 $22.5$。",
          steps: [
            "**第一步：均值与标准差。** $E(X)=np=20$，$\\sqrt{npq}=\\sqrt{100×0.2×0.8}=4$。",
            "**第二步：连续化修正。** $P(17.5\\le Y\\le 22.5)$，其中 $Y\\sim N(20,16)$。",
            "**第三步：标准化。** $P\\left(\\dfrac{17.5-20}{4}\\le Z\\le \\dfrac{22.5-20}{4}\\right)=P(-0.625\\le Z\\le 0.625)$。",
            "**第四步：查表。** $=2\\Phi(0.625)-1\\approx 2×0.7340-1=0.4680$。"
          ],
          solution: "由棣莫佛-拉普拉斯定理并作连续化修正，$P(18\\le X\\le 22)\\approx 2\\Phi(0.625)-1\\approx 0.468$。",
          answer: "$\\approx 0.468$"
        }
      ],
      pitfalls: [
        "**标准化分母写成 $\\sqrt{n}$**：正确分母是 $\\sigma\\sqrt{n}$（泊松是 $\\sqrt{n\\lambda}$、二项是 $\\sqrt{npq}$）。分母不对，结论「趋于 $N(0,1)$」就不成立。",
        "**把「近似服从」写成「服从」**：中心极限定理给的是 $n$ 充分大时的<b>近似</b>，不是精确分布。选项里出现「= $N(0,1)$」多为干扰项。",
        "**忘了连续化修正**：二项分布求具体概率要加 0.5、减 0.5。",
        "**把大数定律和中心极限定理混用**：大数讲「收敛到哪」，中心极限定理讲「围绕它的散布」。",
        "**认为非正态总体就不能用中心极限定理**：恰恰相反，正态总体用中心极限定理反而「浪费」，直接精确分布即可。",
        "**独立性条件漏检**：中心极限定理要求独立（或弱相关），题目若给「不独立」要另想办法。"
      ],
      quiz: [
        {
          q: "若 $\\xi_1,...,\\xi_n$ 独立同分布、期望 $\\mu$、方差 $\\sigma^2$，则当 $n$ 充分大时 $\\sum_{i=1}^{n}\\xi_i$ 近似服从 $N(n\\mu,n\\sigma^2)$。",
          type: "judge",
          options: [
            "√（正确）",
            "×（错误）"
          ],
          answer: "A",
          explain: "列维-林德伯格中心极限定理的直接推论。",
          kind: "中心极限定理结论"
        },
        {
          q: "设 $\\xi_i\\sim P(\\lambda)$ 相互独立，则 $\\dfrac{\\sum_{i=1}^{n}\\xi_i-n\\lambda}{\\sqrt{n}}$ 当 $n\\to\\infty$ 时依分布收敛于 $N(0,1)$。",
          type: "judge",
          options: [
            "√（正确）",
            "×（错误）"
          ],
          answer: "B",
          explain: "分母应为 $\\sqrt{n\\lambda}$。写成 $\\sqrt{n}$ 时标准化量的方差是 $\\lambda$ 而非 1。",
          kind: "标准化细节"
        },
        {
          q: "设 $X\\sim B(n,p)$，由棣莫佛-拉普拉斯定理，$\\dfrac{X-np}{\\sqrt{np(1-p)}}$ 当 $n\\to\\infty$ 时依分布收敛于 $N(0,1)$。",
          type: "judge",
          options: [
            "√（正确）",
            "×（错误）"
          ],
          answer: "A",
          explain: "这是棣莫佛-拉普拉斯定理，注意分母是 $\\sqrt{npq}$ 且 $q=1-p$。",
          kind: "棣莫佛-拉普拉斯定理"
        },
        {
          q: "设 $\\xi_i$ 独立同分布且 $E(\\xi_i)=\\lambda$、$D(\\xi_i)=\\lambda$（泊松分布），当 $n$ 充分大时 $\\sum_{i=1}^{n}\\xi_i$ 近似服从的分布是（　）。",
          type: "single",
          options: [
            "$N(0,1)$",
            "$N(n\\lambda,1)$",
            "$N(n\\lambda,n\\lambda)$",
            "$N(n\\lambda,n)$"
          ],
          answer: "C",
          explain: "和的期望是 $n\\lambda$、方差是 $n\\lambda$。（2022-23 D 卷选择第 4 题）",
          kind: "和的近似分布"
        },
        {
          q: "设 $X\\sim B(100,0.5)$，则用正态近似计算 $P(X\\ge 55)$ 时，连续化修正后的下限应为 ______。",
          type: "fill",
          answer: "54.5",
          explain: "求「≥」的概率时把分界点往下移 0.5，即 $P(X\\ge 54.5)$。",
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
