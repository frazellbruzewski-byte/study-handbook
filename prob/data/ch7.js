/* ============================================================
   data/ch7.js — 第七章 参数估计
   由 scripts/content_ch%s.py 生成，请勿手工编辑
   每节：intuition / definition / formulas / mnemonics / sop /
         examples / pitfalls / quiz / examIds
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};
window.PROB_DATA.sections = window.PROB_DATA.sections || {};
(function () {
  var S = window.PROB_DATA.sections;
  S["7.1"] = {
      id: "7.1",
      title: "点估计",
      heat: "🔥",
      freq: 13,
      chapter: "ch7",
      filled: true,
      intuition: [
        "**点估计 = 用一个数去猜未知参数。** 抽了 $n$ 个样品算出 $x̄=12.3$，就用 12.3 当作总体均值 $\\mu$ 的估计值。",
        "**两个主要方法：矩估计与极大似然估计。** 矩估计是「用样本矩换掉总体矩」，极大似然估计是「让样本出现的可能性最大」。",
        "**矩估计的口诀：解方程。** 用样本原点矩 $A_k$ 代替总体原点矩 $\\mu_k$，把未知参数解出来就是估计量。",
        "**极大似然的三板斧：写似然 → 取对数 → 求导令零。** 几乎所有考题都长这个样子，没有例外。",
        "**两者经常给出同一个答案，但不一定。** 均匀分布 $U(0,\\theta)$ 的矩估计是 $2x̄$，极大似然估计是 $\\max x_i$——这是必考的对比点。"
      ],
      definition: "设总体分布含未知参数 $\\theta_1,\\theta_2,...,\\theta_k$，由样本得到 $\\hat{\\theta}=g(X_1,...,X_n)$，称为 $\\theta$ 的<b>估计量</b>；\n取样本观测值后得到的数值 $\\hat{\\theta}^*=g(x_1,...,x_n)$ 称为 $\\theta$ 的<b>估计值</b>。\n\n<b>矩估计法</b>：设总体原点矩 $\\mu_k=E(X^k)$ 存在，用样本原点矩 $A_k=\\dfrac{1}{n}\\sum_{i=1}^{n}X_i^k$ 代替 $\\mu_k$，\n令 $\\mu_k=A_k$ 解出未知参数的方法，所得估计量称为<b>矩估计量</b>。\n\n<b>极大似然估计法</b>：设总体密度为 $f(x;\\theta)$，样本的联合密度为 $f(x_1,...,x_n;\\theta)$，称其为样本的<b>似然函数</b>，记作\n$L(\\theta)=\\prod_{i=1}^{n}f(x_i;\\theta)$。\n取使 $L(\\theta)$ 取<b>最大值</b>的 $\\hat{\\theta}$ 作为参数估计量的方法，称为<b>极大似然估计法</b>。",
      formulas: [
        {
          tex: "$\\hat{\\theta}=g(X_1,...,X_n)$",
          pre: "估计量的定义",
          note: "$\\theta$ 是总体参数，$\\hat{\\theta}$ 是它的估计量。"
        },
        {
          tex: "$A_k=\\dfrac{1}{n}\\sum_{i=1}^{n}X_i^k$",
          pre: "样本原点矩",
          note: "矩估计法的「工具」。"
        },
        {
          tex: "$\\mu_k=A_k$",
          pre: "矩估计法的方程",
          note: "用样本矩换总体矩，<b>解出</b>未知参数就是估计量。"
        },
        {
          tex: "$L(\\theta)=\\prod_{i=1}^{n}f(x_i;\\theta)$",
          pre: "似然函数",
          note: "写对似然函数是极大似然法的第一步，也是最容易错的一步。"
        },
        {
          tex: "$ln L(\\theta)=\\sum_{i=1}^{n}ln f(x_i;\\theta)$",
          pre: "对数似然",
          note: "对数把乘积变求和，且单调不减，所以极大值点不变。"
        },
        {
          tex: "$\\dfrac{\\partial ln L(\\theta)}{\\partial \\theta}=0$",
          pre: "极大似然的求导条件",
          note: "解出候选点后<b>一定要代回去比较</b>，确认是最大值点。"
        },
        {
          tex: "$\\hat{\\lambda}=\\dfrac{1}{\\overline{X}}$",
          pre: "指数分布的估计量",
          note: "矩估计与极大似然估计结果一致（$E(X)=1/\\lambda$）。"
        },
        {
          tex: "$\\hat{\\theta}=2\\overline{X}$",
          pre: "均匀分布 $U(0,\\theta)$ 的矩估计",
          note: "矩估计是 $2x̄$；极大似然估计是 $\\max_i x_i$，两者<b>不同</b>。"
        }
      ],
      mnemonics: [
        "**「矩估计：样本矩代总体矩，解方程」**。",
        "**「极大似然：写 L、取对数、求导、验证」**四步走。",
        "**「均匀分布是唯一常见的矩估计≠MLE 的例子」**：矩估计 $2x̄$，MLE 是最大值。"
      ],
      sop: [
        "**① 认参数**：题目问的是哪个参数的估计量？先把总体分布和未知参数标出来。",
        "**② 矩估计路线**：写出总体矩方程 $E(X)=\\mu$（或 $E(X^2)=\\mu_2$）⟶ 换样本矩 ⟶ 解方程 ⟶ 写成分母含 $x̄$ 的形式。",
        "**③ 极大似然路线**：写 $L(\\theta)=\\prod f(x_i;\\theta)$ ⟶ 取对数 ⟶ 求导令零 ⟶ 解出 $\\hat{\\theta}$。",
        "**④ 验证**：代回原式比较，看驻点是不是最大值点；边界点也要考虑（如均匀分布的 MLE 是端点）。",
        "**⑤ 写成规范形式**：矩估计通常写成 $\\hat{\\lambda}=1/x̄$，极大似然写成 $\\hat{\\lambda}=n/\\sum x_i$；答案里写哪个都对，但要和题目口径一致。"
      ],
      examples: [
        {
          stem: "设总体 $X$ 服从参数为 $\\lambda$ 的指数分布 $f(x,\\lambda)=\\begin{cases}\\lambda e^{-\\lambda x}, & x>0 \\\\ 0, & x\\le 0\\end{cases}$，则参数 $\\lambda$ 的矩估计量为 ______。（2022-23 D 卷填空第 7 题）",
          hint: "用 $E(X)=1/\\lambda$，把 $\\mu$ 换成样本均值。",
          steps: [
            "**第一步：写总体矩。** 指数分布 $E(X)=\\dfrac{1}{\\lambda}$。",
            "**第二步：换样本矩。** 令 $\\dfrac{1}{\\lambda}=\\overline{X}$。",
            "**第三步：解出。** $\\hat{\\lambda}=\\dfrac{1}{\\overline{X}}$。"
          ],
          solution: "由 $E(X)=1/\\lambda$ 令其等于样本均值，得矩估计量 $\\hat{\\lambda}=1/\\overline{X}$。",
          answer: "$\\hat{\\lambda}=\\dfrac{1}{\\overline{X}}$"
        },
        {
          stem: "设总体 $X$ 的概率密度为 $$f(x,\\theta)=\\begin{cases}\\dfrac{1}{\\theta}x^{\\frac{1-\\theta}{\\theta}}, & 0<x<1 \\\\ 0, & \\text{其它}\\end{cases}$$，其中 $\\theta>0$ 是未知参数，$x_1,...,x_n$ 是取自 $X$ 的简单随机样本。求参数 $\\theta$ 的极大似然估计 $\\hat{\\theta}$。（2022-23 D 卷计算题）",
          hint: "写似然函数 → 取对数 → 求导。",
          steps: [
            "**第一步：写似然函数。** $L(\\theta)=\\prod_{i=1}^{n}\\dfrac{1}{\\theta}x_i^{\\frac{1-\\theta}{\\theta}}=\\theta^{-n}\\prod_{i=1}^{n}x_i^{\\frac{1-\\theta}{\\theta}}$。",
            "**第二步：取对数。** $ln L=-n ln \\theta+\\dfrac{1-\\theta}{\\theta}\\sum_{i=1}^{n}ln x_i=-n ln \\theta+(\\dfrac{1}{\\theta}-1)\\sum_{i=1}^{n}ln x_i$。",
            "**第三步：求导。** 记 $S=\\sum_{i=1}^{n}ln x_i$（因 $0<x_i<1$，故 $S<0$），则 $\\dfrac{d ln L}{d\\theta}=-\\dfrac{n}{\\theta}-\\dfrac{S}{\\theta^2}$。",
            "**第四步：令导数为零。** $-\\dfrac{n}{\\theta}=\\dfrac{S}{\\theta^2}$ ⟹ $\\theta=-\\dfrac{S}{n}$。",
            "**第五步：结论。** $\\hat{\\theta}=-\\dfrac{1}{n}\\sum_{i=1}^{n}ln x_i$。"
          ],
          solution: "由对数似然函数求导并令其为零，得 $\\hat{\\theta}=-\\dfrac{1}{n}\\sum_{i=1}^{n}ln x_i$。",
          answer: "$\\hat{\\theta}=-\\dfrac{1}{n}\\sum_{i=1}^{n}ln x_i$"
        },
        {
          stem: "设总体 $X$ 的概率密度为 $$f(x)=\\begin{cases}\\lambda e^{-\\lambda x}, & x>0 \\\\ 0, & \\text{其它}\\end{cases}$$，其中 $\\lambda>0$ 是未知参数，$x_1,...,x_n$ 是来自 $X$ 的一个简单随机样本，分别用矩估计法和极大似然估计法求 $\\lambda$ 的估计量。（2023-24 D 卷计算题）",
          hint: "两种方法各写一遍，看结果是否一致。",
          steps: [
            "**第一步：矩估计。** $E(X)=1/\\lambda$，令其等于 $x̄$，得 $\\hat{\\lambda}=1/x̄$。",
            "**第二步：极大似然。** $L(\\lambda)=\\prod_{i=1}^{n}\\lambda e^{-\\lambda x_i}=\\lambda^n e^{-\\lambda\\sum_{i=1}^{n}x_i}$。",
            "**第三步：取对数求导。** $ln L=n ln \\lambda-\\lambda\\sum_{i=1}^{n}x_i$，$\\dfrac{d ln L}{d\\lambda}=\\dfrac{n}{\\lambda}-\\sum_{i=1}^{n}x_i=0$。",
            "**第四步：解出。** $\\hat{\\lambda}=\\dfrac{n}{\\sum_{i=1}^{n}x_i}=\\dfrac{1}{x̄}$。两种方法<b>结果一致</b>。"
          ],
          solution: "矩估计与极大似然估计均得 $\\hat{\\lambda}=1/x̄$。",
          answer: "$\\hat{\\lambda}=1/x̄$"
        },
        {
          stem: "从总体中抽取样本 $X_1,X_2,X_3$，则 $\\dfrac{1}{3}(X_1+X_2+X_3)$ 是总体均值的无偏估计。（　）（2023-24 D 卷判断第 5 题）",
          hint: "无偏性的定义是 $E(\\hat{\\theta})=\\theta$。",
          steps: [
            "**第一步：这个量是什么。** $\\dfrac{1}{3}(X_1+X_2+X_3)$ 就是样本均值 $\\overline{X}$。",
            "**第二步：算期望。** $E(\\overline{X})=\\dfrac{1}{3}(E(X_1)+E(X_2)+E(X_3))=\\mu$。",
            "**第三步：结论。** 期望恰为总体均值 $\\mu$，是无偏估计，判 √。"
          ],
          solution: "样本均值 $\\overline{X}$ 满足 $E(\\overline{X})=\\mu$，是无偏估计。",
          answer: "√（正确）"
        }
      ],
      pitfalls: [
        "**似然函数漏掉独立性的乘积形式**：$L(\\theta)=\\prod f(x_i;\\theta)$，不是 $f(x_1,...,x_n;\\theta)$ 的省略，也不是只写一个。",
        "**求导后不验证是不是最大值点**：解出驻点要代回去比较；均匀分布的 MLE 根本不在内部驻点上。",
        "**矩估计的方程解错**：用 $E(X)=\\mu$ 还是 $E(X^2)=\\mu_2$ 取决于分布能否一步解出，选能解的那个。",
        "**矩估计与 MLE 的结果记混**：均匀分布 $U(0,\\theta)$ 矩估计 $2x̄$、MLE 是最大值；指数分布两者相同。别把表的行记串。",
        "**忘了 $\\theta>0$ 的取值范围**：求出的估计量必须满足参数空间限制，否则要重新检查。",
        "**把估计量与估计值混淆**：$\\hat{\\theta}=g(X_1,...,X_n)$ 是随机变量（估计量），$g(x_1,...,x_n)$ 才是数（估计值）。"
      ],
      quiz: [
        {
          q: "设总体 $X$ 服从参数为 $\\lambda$ 的指数分布，样本均值为 $x̄=2$，则参数 $\\lambda$ 的矩估计值为 ______。",
          type: "fill",
          answer: "0.5",
          explain: "$\\hat{\\lambda}=1/x̄=1/2=0.5$。（2022-23 D 卷填空第 7 题）",
          kind: "矩估计"
        },
        {
          q: "设总体 $X\\sim U(0,\\theta)$（$\\theta>0$），样本均值为 $x̄=3$，则参数 $\\theta$ 的极大似然估计值不可能为 ______。",
          type: "single",
          options: [
            "3",
            "5",
            "6",
            "8"
          ],
          answer: "A",
          explain: "均匀分布的极大似然估计是样本最大值 $\\max x_i$，必然不小于均值 3；矩估计才是 $2x̄=6$。",
          kind: "矩估计与极大似然对比"
        },
        {
          q: "从总体中抽取样本 $X_1,X_2,X_3$，则 $\\dfrac{1}{3}(X_1+X_2+X_3)$ 是总体均值的无偏估计。",
          type: "judge",
          options: [
            "√（正确）",
            "×（错误）"
          ],
          answer: "A",
          explain: "样本均值的期望恰为总体均值。（2023-24 D 卷判断第 5 题）",
          kind: "无偏性"
        },
        {
          q: "极大似然估计法的核心步骤是（　）。",
          type: "single",
          options: [
            "求样本均值再乘以某个常数",
            "写似然函数，取对数，求导令零并验证",
            "把总体矩用样本矩代替后解方程",
            "求样本方差再乘以某个常数"
          ],
          answer: "B",
          explain: "B 是极大似然；C 是矩估计法。",
          kind: "估计方法辨析"
        },
        {
          q: "设总体 $X$ 服从参数为 $\\lambda$ 的泊松分布，样本均值 $x̄=4$，则用极大似然法得到的 $\\lambda$ 的估计值为 ______。",
          type: "fill",
          answer: "4",
          explain: "泊松分布的极大似然估计为 $\\hat{\\lambda}=x̄=4$（与矩估计一致）。",
          kind: "极大似然估计"
        }
      ],
      examIds: [
        "D2223-12",
        "D2223-24",
        "D2324-5",
        "D2324-20",
        "P1819-20",
        "P2223A-14",
        "P2223B-16",
        "PBANK-20",
        "PBANK-39",
        "PBANK-83",
        "PBANK-89",
        "PBANK-94",
        "PBANK-99"
      ]
    };
  S["7.2"] = {
      id: "7.2",
      title: "估计量的优良性准则",
      heat: "⭐",
      freq: 9,
      chapter: "ch7",
      filled: true,
      intuition: [
        "**同一个参数可以有很多估计量，怎么挑？** 靠四条准则：<b>无偏</b>、<b>有效</b>、<b>相合</b>、<b>充分</b>。",
        "**无偏 = 「不偏心」。** 估计量的期望恰好等于真值，反复抽样时不会系统性地偏大或偏小。",
        "**有效 = 「更准」。** 两个都是无偏的，比谁的<b>方差小</b>谁更有效——同样无偏，波动小的更可靠。",
        "**相合 = 「样本越多越准」。** 样本量趋于无穷时，估计量依概率收敛到真值。这是「无限次重复试验」的理想性质。",
        "**无偏不等于有效。** $S^{*2}$ 无偏吗？不是，$E(S^{*2})=\\dfrac{n-1}{n}\\sigma^2$ 有偏；$S^2$ 才无偏。2023-24 D 卷就考这个。"
      ],
      definition: "设 $\\hat{\\theta}$ 是参数 $\\theta$ 的估计量。\n\n<b>无偏性</b>：若 $E(\\hat{\\theta})=\\theta$，则称 $\\hat{\\theta}$ 是 $\\theta$ 的<b>无偏估计量</b>。\n\n<b>有效性</b>：设 $\\hat{\\theta_1}$ 与 $\\hat{\\theta_2}$ 都是 $\\theta$ 的无偏估计量，若 $D(\\hat{\\theta_1})<D(\\hat{\\theta_2})$，\n则称 $\\hat{\\theta_1}$ 较 $\\hat{\\theta_2}$ <b>有效</b>（有效估计量）。\n\n<b>相合性</b>：若当样本容量 $n\\to\\infty$ 时 $\\hat{\\theta}_n\\xrightarrow{P}\\theta$，则称 $\\hat{\\theta}_n$ 是 $\\theta$ 的<b>相合估计量</b>。\n\n<b>充分性</b>：若 $\\theta_1$ 与 $\\theta_2$ 是同一参数空间中的两个值，样本 $X$ 的条件分布不依赖于 $\\theta$ 的取值，\n则称 $\\theta$ 的估计量 $\\hat{\\theta}$ 是<b>充分估计量</b>。",
      formulas: [
        {
          tex: "$E(\\hat{\\theta})=\\theta$",
          pre: "无偏性的定义",
          note: "「期望等于真值」。判定无偏性只需算这一个期望。"
        },
        {
          tex: "$E(\\overline{X})=\\mu$",
          pre: "样本均值无偏",
          note: "$\\overline{X}$ 是 $\\mu$ 的无偏估计量。"
        },
        {
          tex: "$E(S^2)=\\sigma^2$",
          pre: "样本方差无偏",
          note: "$S^2$（分母 $n-1$）是 $\\sigma^2$ 的无偏估计量。"
        },
        {
          tex: "$E(S^{*2})=\\dfrac{n-1}{n}\\sigma^2$",
          pre: "未修正样本方差有偏",
          note: "分母为 $n$ 的版本<b>不是</b>无偏估计量（系统性偏小）。"
        },
        {
          tex: "$D(\\hat{\\theta_1})<D(\\hat{\\theta_2})$",
          pre: "有效性的判据",
          note: "前提是<b>两者都无偏</b>；否则谈不上有效。"
        },
        {
          tex: "$D(\\overline{X})=\\dfrac{\\sigma^2}{n}\\to 0\\quad(n\\to\\infty)$",
          pre: "样本均值的相合性",
          note: "方差趋于 0 是相合的常用判据（无偏 + 方差趋零 ⟹ 相合）。"
        },
        {
          tex: "$\\hat{\\theta}^*=\\hat{\\theta}-b$",
          pre: "有偏估计量的修正",
          note: "若 $E(\\hat{\\theta})=\\theta+b$，则减去偏差 $b$ 后即无偏。"
        },
        {
          tex: "$E(\\sum_{i=1}^{n}a_i X_i)=(\\sum_{i=1}^{n}a_i)\\mu$",
          pre: "线性组合的期望",
          note: "$\\sum a_i=1$ 时 $\\sum a_i X_i$ 才是 $\\mu$ 的无偏估计量——这是选择题的判定主线。"
        }
      ],
      mnemonics: [
        "**「无偏看期望、有效比方差、相合看极限、充分看条件分布」**。",
        "**「方差分母 n-1 才无偏」**：$E(S^2)=\\sigma^2$，$E(S^{*2})=\\dfrac{n-1}{n}\\sigma^2$。",
        "**「系数和为 1 才是均值估计」**：$\\sum a_i=1$ 是无偏的充要条件（独立时）。"
      ],
      sop: [
        "**① 写出估计量**：把选项里的式子抄清楚，注意系数与顺序。",
        "**② 判无偏**：用期望的线性性算 $E(\\hat{\\theta})$，看是否恰为 $\\theta$。",
        "**③ 判有效**：必须<b>先都无偏</b>，再比方差；方差小者有效。",
        "**④ 判相合**：看样本量 $n\\to\\infty$ 的极限，或用「无偏 + 方差趋 0」。",
        "**⑤ 判断题先看条件**：像「样本均值是最有效的无偏估计」这类断语，缺条件就是错的。"
      ],
      examples: [
        {
          stem: "设 $X_1,X_2,X_3$ 为取自总体 $X$ 的简单随机样本，则下列估计量中是 $E(X)$ 的无偏估计量为（　）。（2022-23 D 卷选择第 2 题）",
          hint: "算每个选项的期望，看系数和是否为 1。",
          steps: [
            "**第一步：通用结论。** 对独立同分布样本，$E(\\sum_{i=1}^{3}a_i X_i)=(a_1+a_2+a_3)E(X)$，故无偏 ⟺ 系数和为 1。",
            "**第二步：逐项算系数和。** A：$1/3+1/3+1/3=1$ ✓；B：$1/3+2/3+1/4=5/4$ ✗；C：$1/5+3/4+1/5=23/20$ ✗；D：$1/7+3/5+1/3=113/105$ ✗。",
            "**第三步：结论。** 只有 A 是无偏估计量。"
          ],
          solution: "A 项系数和为 1，故 $E(1/3 X_1+1/3 X_2+1/3 X_3)=E(X)$。",
          answer: "A"
        },
        {
          stem: "样本均值 $\\overline{X}=\\dfrac{1}{n}\\sum_{i=1}^{n}x_i$ 是总体均值最为有效的无偏估计。（　）（2022-23 D 卷判断第 4 题）",
          hint: "这句话缺了前提条件。",
          steps: [
            "**第一步：看断语结构。** 「最为有效」需要比较对象和前提条件。",
            "**第二步：找漏洞。** 样本均值只在<b>正态总体等附加条件下</b>才是（线性无偏估计量中）方差最小的；一般总体或非线性估计量不一定。",
            "**第三步：结论。** 题断缺少条件，判 ×。"
          ],
          solution: "缺少「正态总体」等附加条件，断语不成立。",
          answer: "×（错误）"
        },
        {
          stem: "设总体 $X$ 服从正态分布 $N(\\mu,\\sigma^2)$，样本容量为 $n$。比较 $S^2$ 与 $S^{*2}$ 作为 $\\sigma^2$ 估计量的无偏性。",
          hint: "直接算两个期望。",
          steps: [
            "**第一步：算 $E(S^2)$。** $E(S^2)=\\sigma^2$，无偏。",
            "**第二步：算 $E(S^{*2})$。** $S^{*2}=\\dfrac{n-1}{n}S^2$，故 $E(S^{*2})=\\dfrac{n-1}{n}\\sigma^2\\ne\\sigma^2$，有偏且系统性偏小。",
            "**第三步：结论。** $S^2$ 无偏，$S^{*2}$ 有偏。"
          ],
          solution: "$E(S^2)=\\sigma^2$，$E(S^{*2})=\\dfrac{n-1}{n}\\sigma^2$，故只有 $S^2$ 无偏。",
          answer: "$S^2$ 无偏；$S^{*2}$ 有偏"
        }
      ],
      pitfalls: [
        "**判有效性时忘了前提**：只有两个估计量<b>都无偏</b>才能比方差；一个有偏一个无偏，不存在有效性的比较。",
        "**把「样本均值最有效」当成无条件成立**：这个结论依赖正态总体等附加条件，断语缺条件就是错的（2022-23 D 卷判断第 4 题）。",
        "**把 $S^{*2}$ 当成无偏估计**：分母是 $n$ 的版本有偏，只有 $S^2$ 无偏。",
        "**判无偏时忘了独立性**：$E(a_1X_1+a_2X_2)$ 用线性性不需要独立，但算<b>方差</b>时就需要独立（或已知协方差）。",
        "**相合与无偏混淆**：无偏是每个 $n$ 下都成立；相合是 $n\\to\\infty$ 的极限性质。",
        "**「有效」忘了比较范围**：通常指在线性无偏估计量范围内比较，不是所有估计量。"
      ],
      quiz: [
        {
          q: "设 $X_1,X_2,X_3$ 为取自总体 $X$ 的简单随机样本，则 $\\dfrac{1}{5}X_1+\\dfrac{3}{4}X_2+\\dfrac{1}{5}X_3$ 是 $E(X)$ 的无偏估计量。",
          type: "judge",
          options: [
            "√（正确）",
            "×（错误）"
          ],
          answer: "B",
          explain: "系数和为 $1/5+3/4+1/5=23/20\\ne 1$，不是无偏估计量。（2022-23 D 卷选择第 2 题）",
          kind: "无偏性判定"
        },
        {
          q: "样本均值是总体均值最为有效的无偏估计。",
          type: "judge",
          options: [
            "√（正确）",
            "×（错误）"
          ],
          answer: "B",
          explain: "缺少正态总体等附加条件。（2022-23 D 卷判断第 4 题）",
          kind: "有效性"
        },
        {
          q: "设样本容量为 $n$，则样本方差 $S^2$ 的期望是 ______。",
          type: "fill",
          answer: "σ²",
          explain: "$E(S^2)=\\sigma^2$，所以 $S^2$ 是 $\\sigma^2$ 的无偏估计量。",
          kind: "样本方差的无偏性"
        },
        {
          q: "设样本容量为 $n$，则未修正样本方差 $S^{*2}$ 的期望是 ______。",
          type: "fill",
          answer: "(n-1)σ²/n",
          explain: "$E(S^{*2})=\\dfrac{n-1}{n}\\sigma^2$，所以它<b>不是</b>无偏估计。",
          kind: "样本修正方差的偏差"
        },
        {
          q: "比较两个无偏估计量的有效性时，应比较（　）。",
          type: "single",
          options: [
            "它们的期望",
            "它们的方差",
            "它们的偏度",
            "它们的中位数"
          ],
          answer: "B",
          explain: "有效性 = 同样无偏时方差更小；方差小表示围绕真值波动更小、更可靠。",
          kind: "有效性判据"
        }
      ],
      examIds: [
        "D2223-4",
        "D2223-16",
        "P1819-5",
        "P2223B-4",
        "PBANK-5",
        "PBANK-29",
        "PBANK-56",
        "PBANK-67",
        "PBANK-77"
      ]
    };
  S["7.3"] = {
      id: "7.3",
      title: "区间估计",
      heat: "🔥",
      freq: 5,
      chapter: "ch7",
      filled: true,
      intuition: [
        "**点估计给一个数，区间估计给一段范围和一个把握程度。** 「$\\mu$ 的 95% 置信区间是 $(11.2,12.8)$」比「$\\mu=12$」信息更完整。",
        "**核心工具是「枢轴量」**：找一个只含样本、不含待估参数的随机变量，它的分布已知且与参数无关。",
        "**区间估计的置信水平 $1-\\alpha$ 不是「参数落在区间里的概率」。** 正确解读是：重复抽样许多次，构造出的区间中约有 $1-\\alpha$ 的比例包含真值。",
        "**区间长度由样本量决定。** $n$ 越大 $\\sigma/\\sqrt{n}$ 越小，区间越窄——这正是「多抽点数据更准」的数学表达。",
        "**σ 已知用 z，未知用 t。** 这是本章最重要的一句话：正态总体下，$\\sigma^2$ 未知时用样本标准差代替，结果是 t 分布、自由度 $n-1$。"
      ],
      definition: "<b>枢轴量</b>：设 $X_1,...,X_n$ 是来自总体的简单随机样本，若统计量 $T(X_1,...,X_n)$ 的分布不依赖于未知参数 $\\theta$，\n且含有 $\\theta$，则称 $T$ 为关于 $\\theta$ 的<b>枢轴量</b>。\n\n<b>置信区间</b>：设 $\\theta$ 是未知参数，若对于给定的显著性水平 $\\alpha∈(0,1)$，由样本构造出区间\n$(L(\\alpha),U(\\alpha))$ 满足\n$P\\left(\\theta∈(L(\\alpha),U(\\alpha))\\right)=1-\\alpha$，\n则称该区间为参数 $\\theta$ 的置信水平为 $1-\\alpha$ 的<b>置信区间</b>。",
      formulas: [
        {
          tex: "$\\theta∈(L(\\alpha),U(\\alpha)),\\quad P=1-\\alpha$",
          pre: "置信区间的定义",
          note: "注意区间端点<b>不含</b> $\\theta$，否则就不是「区间估计」了。"
        },
        {
          tex: "$\\dfrac{\\overline{X}-\\mu}{\\sigma/\\sqrt{n}}\\sim N(0,1)$",
          pre: "μ 的枢轴量（σ 已知）",
          note: "正态总体的样本均值是枢轴量。"
        },
        {
          tex: "$(\\overline{x}-\\dfrac{z_{\\alpha/2}\\sigma}{\\sqrt{n}},\\quad \\overline{x}+\\dfrac{z_{\\alpha/2}\\sigma}{\\sqrt{n}})$",
          pre: "μ 的置信区间（σ² 已知）",
          note: "用正态分位数 $z_{\\alpha/2}$。对称区间。"
        },
        {
          tex: "$\\dfrac{\\overline{X}-\\mu}{S/\\sqrt{n}}\\sim t(n-1)$",
          pre: "μ 的枢轴量（σ 未知）",
          note: "把 $\\sigma$ 换成 $S$，分布由正态变 t。"
        },
        {
          tex: "$(\\overline{x}-\\dfrac{t_{\\alpha/2}(n-1)s}{\\sqrt{n}},\\quad \\overline{x}+\\dfrac{t_{\\alpha/2}(n-1)s}{\\sqrt{n}})$",
          pre: "μ 的置信区间（σ² 未知）",
          note: "自由度是 $n-1$，不是 $n$。"
        },
        {
          tex: "$\\dfrac{(n-1)S^2}{\\sigma^2}\\sim \\chi^2(n-1)$",
          pre: "σ² 的枢轴量",
          note: "把 $\\sigma^2$ 解出来即得区间。"
        },
        {
          tex: "$(\\dfrac{(n-1)s^2}{\\chi^2_{1-\\alpha/2}(n-1)},\\quad \\dfrac{(n-1)s^2}{\\chi^2_{\\alpha/2}(n-1)})$",
          pre: "σ² 的置信区间",
          note: "注意分母两个卡方分位数的上下次序是<b>反</b>的：大的除小的，小的除大的。"
        },
        {
          tex: "$(\\sqrt{\\dfrac{(n-1)s^2}{\\chi^2_{1-\\alpha/2}(n-1)}},\\quad \\sqrt{\\dfrac{(n-1)s^2}{\\chi^2_{\\alpha/2}(n-1)}})$",
          pre: "σ 的置信区间",
          note: "把方差区间端点开方即可。"
        }
      ],
      mnemonics: [
        "**「σ 已知用 z、σ 未知用 t」**：一句话决定用哪个分位数。",
        "**「方差区间上下反着除」**：卡方分位数的顺序与直觉相反，最容易记错。",
        "**「置信水平说的是区间不是参数」**：$1-\\alpha$ 描述的是「区间覆盖真值的比例」。"
      ],
      sop: [
        "**① 认参数与已知条件**：求 $\\mu$ 还是 $\\sigma^2$？$\\sigma^2$ 已知吗？总体正态吗？",
        "**② 选枢轴量**：正态总体 $\\mu$ → $\\dfrac{\\overline{X}-\\mu}{\\sigma/\\sqrt{n}}$ 或 $t$ 形式；$\\sigma^2$ → 卡方形式。",
        "**③ 查分位数**：正态查 $z_{\\alpha/2}$，t 查 $t_{\\alpha/2}(n-1)$，卡方查 $\\chi^2_{1-\\alpha/2}$ 与 $\\chi^2_{\\alpha/2}$。",
        "**④ 解不等式**：把枢轴量的取值范围写成不等式，把 $\\theta$ 单独留在一边。",
        "**⑤ 检查端点顺序**：左端点必须小于右端点；方差区间尤其容易反。"
      ],
      examples: [
        {
          stem: "总体 $X\\sim N(\\mu,\\sigma^2)$，$\\sigma^2$ 已知，$X_1,X_2,...,X_n$ 为来自 $X$ 的简单随机样本，对给定的显著水平 $\\alpha$，$\\mu$ 的区间估计是 ______。（2022-23 D 卷填空第 9 题）",
          hint: "σ² 已知 ⟹ 用 z 分位数。",
          steps: [
            "**第一步：选枢轴量。** $\\dfrac{\\overline{X}-\\mu}{\\sigma/\\sqrt{n}}\\sim N(0,1)$。",
            "**第二步：写概率。** $P\\left(\\left|\\dfrac{\\overline{X}-\\mu}{\\sigma/\\sqrt{n}}\\right|\\le z_{\\alpha/2}\\right)=1-\\alpha$。",
            "**第三步：解出 μ。** $|\\overline{X}-\\mu|\\le \\dfrac{z_{\\alpha/2}\\sigma}{\\sqrt{n}}$ ⟹ $\\overline{x}-\\dfrac{z_{\\alpha/2}\\sigma}{\\sqrt{n}}\\le \\mu\\le \\overline{x}+\\dfrac{z_{\\alpha/2}\\sigma}{\\sqrt{n}}$。"
          ],
          solution: "$(\\overline{x}-\\dfrac{z_{\\alpha/2}\\sigma}{\\sqrt{n}},\\quad \\overline{x}+\\dfrac{z_{\\alpha/2}\\sigma}{\\sqrt{n}})$。",
          answer: "$(\\overline{x}-\\dfrac{z_{\\alpha/2}\\sigma}{\\sqrt{n}},\\quad \\overline{x}+\\dfrac{z_{\\alpha/2}\\sigma}{\\sqrt{n}})$"
        },
        {
          stem: "设 $X_1,...,X_n$ 来自 $N(\\mu,\\sigma^2)$，其中 $\\sigma^2$ <b>未知</b>，观测得样本均值 $x̄=52.5$、样本标准差 $s=5.2$，样本容量 $n=25$，取显著水平 $\\alpha=0.05$，求 $\\mu$ 的置信区间（取 $t_{0.025}(24)=2.064$）。",
          hint: "σ² 未知 ⟹ 用 t 分布，自由度 $n-1=24$。",
          steps: [
            "**第一步：选枢轴量。** $\\dfrac{\\overline{X}-\\mu}{S/\\sqrt{n}}\\sim t(24)$。",
            "**第二步：查分位数。** $t_{0.025}(24)=2.064$。",
            "**第三步：算标准误。** $\\dfrac{s}{\\sqrt{n}}=\\dfrac{5.2}{5}=1.04$。",
            "**第四步：写区间。** $(52.5-2.064×1.04,\\quad 52.5+2.064×1.04)=(52.5-2.1466,\\quad 52.5+2.1466)=(50.3534,\\quad 54.6466)$。"
          ],
          solution: "$(50.35,54.65)$。",
          answer: "$(50.35,\\quad 54.65)$"
        },
        {
          stem: "设 $X_1,...,X_n$ 来自 $N(\\mu,\\sigma^2)$，求参数 $\\sigma^2$ 的置信水平为 $1-\\alpha$ 的置信区间。",
          hint: "用卡方枢轴量，然后把 $\\sigma^2$ 解出来。",
          steps: [
            "**第一步：写枢轴量。** $\\dfrac{(n-1)S^2}{\\sigma^2}\\sim \\chi^2(n-1)$。",
            "**第二步：写概率。** $P(\\chi^2_{1-\\alpha/2}(n-1)\\le \\dfrac{(n-1)S^2}{\\sigma^2}\\le \\chi^2_{\\alpha/2}(n-1))=1-\\alpha$。",
            "**第三步：解出。** 注意除法会<b>颠倒</b>不等号方向：$\\dfrac{(n-1)s^2}{\\chi^2_{\\alpha/2}(n-1)}\\le \\sigma^2\\le \\dfrac{(n-1)s^2}{\\chi^2_{1-\\alpha/2}(n-1)}$。"
          ],
          solution: "$(\\dfrac{(n-1)s^2}{\\chi^2_{\\alpha/2}(n-1)},\\quad \\dfrac{(n-1)s^2}{\\chi^2_{1-\\alpha/2}(n-1)})$。",
          answer: "$(\\dfrac{(n-1)s^2}{\\chi^2_{\\alpha/2}(n-1)},\\quad \\dfrac{(n-1)s^2}{\\chi^2_{1-\\alpha/2}(n-1)})$"
        }
      ],
      pitfalls: [
        "**σ² 未知却用了 z 分位数**：这是本节最常见的错误。σ² 未知必须用 t 分布、自由度 $n-1$。",
        "**方差区间的端点写反**：解不等式时除以正数要变号，大分母对应小端点。",
        "**自由度写成 $n$**：t 分布自由度是 $n-1$，因为样本方差用掉了 $n-1$ 个自由度。",
        "**把置信水平理解成「参数落入区间的概率」**：正确解读是「重复抽样时区间覆盖真值的比例」。",
        "**忘了区间端点不能含参数**：端点里出现 $\\theta$ 就不是枢轴量推出来的区间。",
        "**总体非正态却直接套 t 区间**：n 较小时总体非正态不能保证覆盖率，需要先说明条件或用大样本近似。"
      ],
      quiz: [
        {
          q: "总体 $X\\sim N(\\mu,\\sigma^2)$，$\\sigma^2$ 已知，则 $\\mu$ 的置信水平为 $1-\\alpha$ 的区间估计是（　）。",
          type: "single",
          options: [
            "$(\\overline{x}-\\dfrac{z_{\\alpha/2}\\sigma}{\\sqrt{n}},\\quad \\overline{x}+\\dfrac{z_{\\alpha/2}\\sigma}{\\sqrt{n}})$",
            "$(\\overline{x}-\\dfrac{t_{\\alpha/2}(n-1)s}{\\sqrt{n}},\\quad \\overline{x}+\\dfrac{t_{\\alpha/2}(n-1)s}{\\sqrt{n}})$",
            "$(\\overline{x}-\\dfrac{\\chi^2_{\\alpha/2}(n-1)}{\\sqrt{n}},\\quad \\overline{x}+\\dfrac{\\chi^2_{\\alpha/2}(n-1)}{\\sqrt{n}})$",
            "$(\\dfrac{(n-1)s^2}{\\chi^2_{1-\\alpha/2}},\\quad \\dfrac{(n-1)s^2}{\\chi^2_{\\alpha/2}})$"
          ],
          answer: "A",
          explain: "σ² 已知 ⟹ 枢轴量是正态标准量 $(\\overline{X}-\\mu)/(\\sigma/\\sqrt{n})$ ⟹ 用 z 分位数。（2022-23 D 卷填空第 9 题）",
          kind: "正态总体均值的区间估计"
        },
        {
          q: "设总体正态且 $\\sigma^2$ 未知，则用样本标准差 $S$ 代替总体标准差后，枢轴量服从的分布是 $t($ ______ $)$。",
          type: "fill",
          answer: "n-1",
          explain: "$\\dfrac{\\overline{X}-\\mu}{S/\\sqrt{n}}\\sim t(n-1)$，自由度为 $n-1$。",
          kind: "t 枢轴量的自由度"
        },
        {
          q: "置信水平为 $95%$ 的置信区间是指：重复抽样构造区间时，包含真值的区间所占比例约为 $95%$。（　）",
          type: "judge",
          options: [
            "√（正确）",
            "×（错误）"
          ],
          answer: "A",
          explain: "这是置信区间的正确解读：频率解释，不是「参数以 95% 的概率落在这个已算出的区间里」。",
          kind: "置信水平的含义"
        },
        {
          q: "求正态总体方差 $\\sigma^2$ 的置信区间时所用的分位数是（　）。",
          type: "single",
          options: [
            "$z_{\\alpha/2}$",
            "$t_{\\alpha/2}(n-1)$",
            "$\\chi^2_{1-\\alpha/2}(n-1)$ 与 $\\chi^2_{\\alpha/2}(n-1)$",
            "$F_{\\alpha/2}(n-1,n-1)$"
          ],
          answer: "C",
          explain: "方差用卡方枢轴量；两个卡方分位数在解不等式时<b>上下颠倒</b>。",
          kind: "方差的区间估计"
        },
        {
          q: "设样本容量 $n=16$、样本均值 $x̄=20$、样本标准差 $s=4$，σ² 未知，置信水平 95%，取 $t_{0.025}(15)=2.131$，则 $\\mu$ 的置信区间端点为 ______ 与 ______。",
          type: "fill",
          answer: "17.869；22.131",
          explain: "$2.131×4/\\sqrt{16}=2.131×1=2.131$，区间为 $(20-2.131,20+2.131)=(17.869,22.131)$。",
          kind: "区间估计计算"
        }
      ],
      examIds: [
        "D2223-14",
        "P2223B-5",
        "PBANK-37",
        "PBANK-46",
        "PBANK-66"
      ]
    };
  S["7.4"] = {
      id: "7.4",
      title: "两个正态总体参数的区间估计",
      heat: "🔥",
      freq: 0,
      chapter: "ch7",
      filled: true,
      intuition: [
        "**本节是 7.3 的「双总体版本」**：两个正态总体，想比较它们的均值差或方差比。",
        "**关键前提：两个样本相互独立。** 所有方差可加、t 分布自由度相加都靠它。",
        "**均值差的区间和单总体几乎一样**，只是标准误变成 $\\sigma\\sqrt{1/n_1+1/n_2}$。",
        "**两总体方差相等时用「合并方差」$S_w$**，自由度是 $n_1+n_2-2$；不相等时要用 Satterthwaite 近似。",
        "**方差比 $\\sigma_1^2/\\sigma_2^2$ 的区间用 F 分布**：样本方差比除以 F 分位数。",
        "**本节历年零命中，属于「概念了解即可」**。但它是 7.3 的自然延伸，理解 7.3 就能秒推本节。"
      ],
      definition: "设 $X_1,...,X_{n_1}$ 与 $Y_1,...,Y_{n_2}$ 是分别来自两个<b>相互独立</b>的正态总体 $N(\\mu_1,\\sigma_1^2)$ 与 $N(\\mu_2,\\sigma_2^2)$ 的简单随机样本，\n样本均值分别为 $\\overline{X},\\overline{Y}$，样本方差分别为 $S_1^2,S_2^2$，记\n$S_w^2=\\dfrac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}$ 为<b>合并样本方差</b>。\n\n则 $\\dfrac{\\overline{X}-\\overline{Y}-(\\mu_1-\\mu_2)}{\\sqrt{\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}}}\\sim N(0,1)$；\n当 $\\sigma_1^2=\\sigma_2^2=\\sigma^2$ 时，$\\dfrac{\\overline{X}-\\overline{Y}}{S_w\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}}\\sim t(n_1+n_2-2)$；\n$\\dfrac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}\\sim F(n_1-1,n_2-1)$。",
      formulas: [
        {
          tex: "$\\overline{X}-\\overline{Y}\\sim N(\\mu_1-\\mu_2,\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2})$",
          pre: "两总体均值之差的分布",
          note: "两样本<b>独立</b>是前提；方差可直接相加。"
        },
        {
          tex: "$(\\overline{x}-\\overline{y}\\pm \\dfrac{z_{\\alpha/2}\\sigma\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}})$",
          pre: "μ₁−μ₂ 的区间（σ² 已知且相等）",
          note: "与单总体形式相同，只是标准误里是 $1/n_1+1/n_2$。"
        },
        {
          tex: "$S_w^2=\\dfrac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}$",
          pre: "合并样本方差",
          note: "两总体方差相等且未知时用它代替 $\\sigma^2$。"
        },
        {
          tex: "$(\\overline{x}-\\overline{y}\\pm \\dfrac{t_{\\alpha/2}(n_1+n_2-2)S_w\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}})$",
          pre: "μ₁−μ₂ 的区间（σ² 未知且相等）",
          note: "自由度是 $n_1+n_2-2$。"
        },
        {
          tex: "$\\dfrac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}\\sim F(n_1-1,n_2-1)$",
          pre: "方差比的枢轴量",
          note: "分子样本对应分子自由度。"
        },
        {
          tex: "$(\\dfrac{S_1^2/S_2^2}{F_{\\alpha/2}(n_1-1,n_2-1)},\\quad \\dfrac{S_1^2/S_2^2}{F_{1-\\alpha/2}(n_1-1,n_2-1)})$",
          pre: "σ₁²/σ₂² 的置信区间",
          note: "与方差区间同理，两个 F 分位数<b>上下颠倒</b>。"
        },
        {
          tex: "$\\dfrac{\\overline{X}-\\overline{Y}}{\\sqrt{\\dfrac{S_1^2}{n_1}+\\dfrac{S_2^2}{n_2}}}\\approx t(n)$",
          pre: "σ₁²≠σ₂² 时的近似",
          note: "Satterthwaite 近似，自由度 $n$ 由公式算出，不是整数。"
        }
      ],
      mnemonics: [
        "**「两样本必独立，方差才可加」**：本章所有公式的前提。",
        "**「自由度相加」**：t 分布自由度 $n_1+n_2-2$，正好是两个样本自由度之和。",
        "**「比值的区间上下反着除」**：方差比区间与方差区间同理。"
      ],
      sop: [
        "**① 认两个总体与独立性**：先确认两个样本相互独立、总体都正态。",
        "**② 判任务**：求均值差还是方差比？",
        "**③ 均值差**：σ² 已知 ⟹ z；未知 ⟹ 看两总体方差是否相等，相等用合并方差与 t，不相等用 Satterthwaite 近似。",
        "**④ 方差比**：一律用 F 分布，注意自由度分别是 $n_1-1$ 与 $n_2-1$。",
        "**⑤ 检查端点顺序**：解不等式时除法会颠倒上下限。"
      ],
      examples: [
        {
          stem: "设 $X_1,...,X_{n_1}$ 与 $Y_1,...,Y_{n_2}$ 分别来自 $N(\\mu_1,\\sigma^2)$ 与 $N(\\mu_2,\\sigma^2)$ 的相互独立样本，$\\sigma^2$ 已知，求 $\\mu_1-\\mu_2$ 的置信水平为 $1-\\alpha$ 的置信区间。",
          hint: "完全照搬 7.3，把标准误换成两样本版本。",
          steps: [
            "**第一步：写枢轴量。** $\\dfrac{\\overline{X}-\\overline{Y}-(\\mu_1-\\mu_2)}{\\sigma\\sqrt{1/n_1+1/n_2}}\\sim N(0,1)$。",
            "**第二步：写概率。** $P(\\left|\\dfrac{\\overline{X}-\\overline{Y}-(\\mu_1-\\mu_2)}{\\sigma\\sqrt{1/n_1+1/n_2}}\\right|\\le z_{\\alpha/2})=1-\\alpha$。",
            "**第三步：解出。** $\\mu_1-\\mu_2\\in(\\overline{x}-\\overline{y}-\\dfrac{z_{\\alpha/2}\\sigma\\sqrt{1/n_1+1/n_2}},\\quad \\overline{x}-\\overline{y}+\\dfrac{z_{\\alpha/2}\\sigma\\sqrt{1/n_1+1/n_2}})$。"
          ],
          solution: "$(\\overline{x}-\\overline{y}\\pm \\dfrac{z_{\\alpha/2}\\sigma\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}})$。",
          answer: "$(\\overline{x}-\\overline{y}\\pm \\dfrac{z_{\\alpha/2}\\sigma\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}})$"
        },
        {
          stem: "设两独立正态总体的方差相等且未知，样本容量分别为 $n_1=10$、$n_2=15$，求 $\\mu_1-\\mu_2$ 的置信区间所用的枢轴量分布。",
          hint: "用合并方差，自由度相加。",
          steps: [
            "**第一步：判条件。** 两总体方差相等且未知 ⟹ 用合并样本方差 $S_w$。",
            "**第二步：写枢轴量。** $\\dfrac{\\overline{X}-\\overline{Y}}{S_w\\sqrt{1/n_1+1/n_2}}\\sim t(n_1+n_2-2)$。",
            "**第三步：代数字。** $n_1+n_2-2=10+15-2=23$，即 $t(23)$。"
          ],
          solution: "枢轴量服从 $t(23)$。",
          answer: "$t(23)$"
        },
        {
          stem: "设两独立正态总体样本容量为 $n_1,n_2$，求参数 $\\sigma_1^2/\\sigma_2^2$ 的置信水平为 $1-\\alpha$ 的置信区间。",
          hint: "用 F 枢轴量，注意两个分位数上下颠倒。",
          steps: [
            "**第一步：写枢轴量。** $\\dfrac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}\\sim F(n_1-1,n_2-1)$。",
            "**第二步：写概率。** $P(\\dfrac{S_1^2/S_2^2}{F_{1-\\alpha/2}(n_1-1,n_2-1)}\\le \\dfrac{\\sigma_1^2}{\\sigma_2^2}\\le \\dfrac{S_1^2/S_2^2}{F_{\\alpha/2}(n_1-1,n_2-1)})=1-\\alpha$。",
            "**第三步：结论。** 区间端点如上，两个 F 分位数顺序与直觉相反。"
          ],
          solution: "$(\\dfrac{S_1^2/S_2^2}{F_{\\alpha/2}(n_1-1,n_2-1)},\\quad \\dfrac{S_1^2/S_2^2}{F_{1-\\alpha/2}(n_1-1,n_2-1)})$。",
          answer: "$(\\dfrac{S_1^2/S_2^2}{F_{\\alpha/2}(n_1-1,n_2-1)},\\quad \\dfrac{S_1^2/S_2^2}{F_{1-\\alpha/2}(n_1-1,n_2-1)})$"
        }
      ],
      pitfalls: [
        "**忘了「两样本相互独立」这个前提**：不独立时方差不能直接相加，所有公式失效。",
        "**合并方差的自由度写错**：是 $n_1+n_2-2$，不是 $n_1+n_2$。",
        "**两总体方差不相等却用合并方差**：这会导致区间过窄、覆盖率不足。",
        "**F 分布自由度与样本对应关系搞反**：分子样本 $n_1$ 对应 $n_1-1$。",
        "**方差比区间端点不颠倒**：与方差区间同源，除法要变号。",
        "**把两个样本当作一个总体处理**：题目给的是两个总体的均值差，不是合并样本的均值。"
      ],
      quiz: [
        {
          q: "两独立正态总体的方差相等且未知时，求均值差置信区间所用的 t 分布自由度是 $n_1+n_2-2$。",
          type: "judge",
          options: [
            "√（正确）",
            "×（错误）"
          ],
          answer: "A",
          explain: "合并样本方差用掉了两个样本自由度之和 $n_1+n_2-2$。",
          kind: "自由度"
        },
        {
          q: "两正态总体均值之差的区间估计中，标准误是 $\\sigma\\sqrt{1/n_1+1/n_2}$。",
          type: "judge",
          options: [
            "√（正确）",
            "×（错误）"
          ],
          answer: "A",
          explain: "两样本独立，方差可加：$\\sigma^2/n_1+\\sigma^2/n_2$。",
          kind: "均值差的标准误"
        },
        {
          q: "设两独立正态总体样本容量为 $n_1=8$、$n_2=12$，方差相等且未知，则枢轴量服从 $t($ ______ $)$。",
          type: "fill",
          answer: "18",
          explain: "$n_1+n_2-2=8+12-2=18$。",
          kind: "自由度"
        },
        {
          q: "求两正态总体方差比 $\\sigma_1^2/\\sigma_2^2$ 的置信区间所用的分布是（　）。",
          type: "single",
          options: [
            "$N(0,1)$",
            "$t(n_1+n_2-2)$",
            "$F(n_1-1,n_2-1)$",
            "$\\chi^2(n_1+n_2-2)$"
          ],
          answer: "C",
          explain: "两个样本方差比构成 F 枢轴量，自由度分别为 $n_1-1$、$n_2-1$。",
          kind: "方差比的区间估计"
        }
      ],
      examIds: []
    };
})();
