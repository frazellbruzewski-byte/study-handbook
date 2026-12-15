/* ============================================================
   data/ch7.js — 第七章 参数估计（7.1~7.4）
   零基础通关升级版：严格对齐本校课件（7.1）与教材考纲（7.2~7.4）
   每节：intuition / triggers / definition / formulas / mnemonics /
         sop / examples / pitfalls / quiz / examIds
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};
window.PROB_DATA.sections = window.PROB_DATA.sections || {};
(function () {
  var S = window.PROB_DATA.sections;

  S["7.1"] = {
    id: "7.1",
    title: "点估计",
    heat: "🔥",
    tier: "must",
    badgeLabel: "必考",
    freq: 13,
    chapter: "ch7",
    hasCourseware: true,
    lowFreqNote: false,
    filled: true,
    intuition: [
      "**点估计 = 用手头样本算出一个具体数值，去猜总体里未知的参数。** 比如抽测 $n$ 只电池平均寿命 $\\bar{x}=1585$ 小时，就拿 $1585$ 作为总体均值 $\\mu$ 的点估计值。",
      "**两大必考方法：矩估计法（替换思想）与极大似然估计法（最像思想）。** 期末计算大题（10~12 分）几乎每套统计卷必考，而且极常要求**同一道题同时用两种方法求参数估计量**！",
      "**矩估计法 = 「拿样本矩去替总体矩，解方程」。** 总体期望 $\\alpha_1=E(X)$ 是未知参数 $\\theta$ 的函数，把 $\\alpha_1$ 换成样本均值 $A_1=\\bar{X}$ 反解 $\\theta$ 就完事；若一阶矩不含 $\\theta$（如偶函数对称分布 $E(X)=0$），立刻升用二阶矩 $\\alpha_2=E(X^2)$。",
      "**极大似然估计（MLE）= 「哪个参数让手头这批样本最容易出现，就选谁」。** 常规可导题无脑走四步：写连乘似然 $L(\\theta)$ → 取对数 $\\ln L(\\theta)$ → 求导令零 → 解出 $\\hat{\\theta}$；但遇到**范围（支撑）含参数**的分布（如均匀分布 $U(0,\\theta)$、$U(a,b)$），求导会无解，必须靠单调性取样本极值 $\\max X_i$ 或 $\\min X_i$！",
      "**一个超高频坑点：** 矩估计和 MLE 给出的总体方差估计量都是**分母为 $n$** 的样本二阶中心矩 $\\hat{\\sigma}^2=B_2=S_n^2=\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\bar{X})^2$，**不是**分母为 $n-1$ 的无偏样本方差 $S^2$！"
    ],
    triggers: [
      {
        kw: "求参数 $\\theta$（或 $\\lambda,p,\\mu,\\sigma^2$）的矩估计量",
        action: "算总体原点矩 $\\alpha_k=E(X^k)$ → 反解参数 → 用样本原点矩 $A_k=\\frac{1}{n}\\sum X_i^k$ 替换",
        formula: "$\\alpha_k=E(X^k)=A_k=\\dfrac{1}{n}\\sum_{i=1}^{n}X_i^k$"
      },
      {
        kw: "一阶原点矩 $E(X)$ 不含待估参数（如 $E(X)=0$）",
        action: "立刻升用二阶原点矩 $\\alpha_2=E(X^2)=D(X)+[E(X)]^2$，令其等于 $A_2=\\frac{1}{n}\\sum X_i^2$",
        formula: "$E(X^2)=A_2=\\dfrac{1}{n}\\sum_{i=1}^{n}X_i^2$"
      },
      {
        kw: "求极大似然估计（密度或分布律定义域不含未知参数）",
        action: "常规 4 步：写连乘 $L(\\theta)$ → 取自然对数 $\\ln L(\\theta)$ → 求导令 0 → 反解并写大写估计量",
        formula: "$\\dfrac{\\partial \\ln L(\\theta)}{\\partial \\theta}=0$"
      },
      {
        kw: "密度区间端点含未知参数（如 $U(0,\\theta)$、$U(a,b)$、移位指数 $x\\ge\\theta$）",
        action: "求导失效！写出全部样本的示性约束，按 $L(\\theta)$ 单调性直接取端点 $X_{(n)}=\\max X_i$ 或 $X_{(1)}=\\min X_i$",
        formula: "$U(0,\\theta):\\hat{\\theta}=X_{(n)}$；$U(a,b):\\hat{a}=X_{(1)},\\hat{b}=X_{(n)}$"
      },
      {
        kw: "指数分布求参数估计（先看清是 $\\lambda e^{-\\lambda x}$ 还是 $\\frac{1}{\\theta}e^{-x/\\theta}$！）",
        action: "核对 $E(X)$ 是 $1/\\lambda$ 还是 $\\theta$：前者 $\\hat{\\lambda}=1/\\bar{X}$，后者 $\\hat{\\theta}=\\bar{X}$，千万别背反",
        formula: "$f=\\lambda e^{-\\lambda x}\\Rightarrow\\hat{\\lambda}=\\dfrac{1}{\\bar{X}}$；$f=\\dfrac{1}{\\theta}e^{-x/\\theta}\\Rightarrow\\hat{\\theta}=\\bar{X}$"
      },
      {
        kw: "求参数函数 $u(\\theta)$ 的极大似然估计（如由 $\\hat{\\sigma}^2$ 求 $\\hat{\\sigma}$）",
        action: "直接用 MLE 不变性：把 $\\hat{\\theta}$ 代入单值单调函数 $u(\\theta)$",
        formula: "$\\widehat{u(\\theta)}=u(\\hat{\\theta})$"
      }
    ],
    definition: "<b>一、点估计的基本概念</b><br>设总体 $X$ 的分布形式已知，但含未知参数 $\\theta_1,\\dots,\\theta_k$，$X_1,\\dots,X_n$ 为简单随机样本。构造不含未知参数的统计量 $\\hat{\\theta}=\\hat{\\theta}(X_1,\\dots,X_n)$ 作为 $\\theta$ 的估计，称为<b>估计量</b>（随机变量，用大写 $X_i$）；代入具体观测值 $x_1,\\dots,x_n$ 算出的数值 $\\hat{\\theta}(x_1,\\dots,x_n)$ 称为<b>估计值</b>（常数，用小写 $x_i$）。本校课件统一用帽子记号 $\\hat{\\theta}$。<br><br><b>二、矩估计法（替换原理）</b><br>设总体 $k$ 阶原点矩 $\\alpha_j=E(X^j)$（$j=1,\\dots,k$）存在（注：本校课件记总体原点矩为 $\\alpha_j$），令其等于对应阶的样本原点矩 $A_j=\\dfrac{1}{n}\\sum_{i=1}^{n}X_i^j$，解方程组所得的 $\\hat{\\theta}_j$ 称为<b>矩估计量</b>。<br><br><b>三、极大似然估计法（MLE）</b><br>设总体分布律为 $p(x;\\theta)$（离散型）或概率密度为 $f(x;\\theta)$（连续型），称样本的联合概率/联合密度关于 $\\theta$ 的函数 $L(\\theta)=\\prod_{i=1}^{n}p(x_i;\\theta)$ 或 $L(\\theta)=\\prod_{i=1}^{n}f(x_i;\\theta)$ 为<b>似然函数</b>。在参数空间内选取使 $L(\\theta)$ 达到<b>最大值</b>的 $\\hat{\\theta}$ 作为参数估计，称为<b>极大似然估计</b>。<br><br><b>四、MLE 不变性定理</b><br>若 $\\hat{\\theta}$ 是 $\\theta$ 的极大似然估计，且 $u(\\theta)$ 是 $\\theta$ 的单值单调函数，则 $u(\\hat{\\theta})$ 是 $u(\\theta)$ 的极大似然估计。",
    formulas: [
      {
        tex: "$A_k=\\dfrac{1}{n}\\sum_{i=1}^{n}X_i^k,\\qquad \\alpha_k=E(X^k)=A_k$",
        pre: "矩估计核心方程（$A_1=\\bar{X}$）",
        note: "有几个未知参数就列几阶矩方程；低阶矩不含待估参数时升用高阶矩。"
      },
      {
        tex: "$\\hat{\\mu}=\\bar{X},\\qquad \\hat{\\sigma}^2=A_2-A_1^2=\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\bar{X})^2=B_2=S_n^2$",
        pre: "一般总体均值与方差的矩估计量（也是正态总体的 MLE）",
        note: "<b>必记铁律：</b>矩估计与 MLE 给出的方差估计量分母一律是 $n$（记作 $B_2$ 或 $S_n^2$），不是无偏方差 $S^2$（分母 $n-1$）！"
      },
      {
        tex: "$L(\\theta)=\\prod_{i=1}^{n}f(x_i;\\theta),\\qquad \\ln L(\\theta)=\\sum_{i=1}^{n}\\ln f(x_i;\\theta)$",
        pre: "似然函数与对数似然函数（离散型将 $f$ 换为分布律 $p$）",
        note: "因 $\\ln t$ 严格单调递增，$L(\\theta)$ 与 $\\ln L(\\theta)$ 在同一点取最大值，取对数可将连乘化为易求导的连加。"
      },
      {
        tex: "$\\dfrac{\\partial \\ln L(\\theta_1,\\dots,\\theta_k)}{\\partial \\theta_j}=0\\quad(j=1,\\dots,k)$",
        pre: "似然方程（组）",
        note: "仅适用于支撑（定义域）不含未知参数的常规可导情形。"
      },
      {
        tex: "$U(0,\\theta):\\;\\hat{\\theta}_{\\text{矩}}=2\\bar{X},\\;\\hat{\\theta}_{\\text{MLE}}=X_{(n)}=\\max_{1\\le i\\le n}X_i$",
        pre: "均匀分布 $U(0,\\theta)$ 的矩估计 vs 边界型 MLE",
        note: "最经典的「矩估计 $\\ne$ MLE」对比！$L(\\theta)=\\theta^{-n}$（要求 $\\theta\\ge x_{(n)}$）关于 $\\theta$ 递减，故在左边界 $x_{(n)}$ 取最大。"
      },
      {
        tex: "$U(a,b):\\;\\hat{a}_{\\text{矩}}=\\bar{X}-\\sqrt{3}S_n,\\;\\hat{b}_{\\text{矩}}=\\bar{X}+\\sqrt{3}S_n;\\qquad \\hat{a}_{\\text{MLE}}=X_{(1)},\\;\\hat{b}_{\\text{MLE}}=X_{(n)}$",
        pre: "均匀分布 $U(a,b)$ 的矩估计 vs 边界型 MLE（本校课件例题）",
        note: "其中 $X_{(1)}=\\min X_i$，$X_{(n)}=\\max X_i$，$S_n=\\sqrt{\\frac{1}{n}\\sum(X_i-\\bar{X})^2}$。"
      },
      {
        tex: "$E(\\lambda)\\text{ 两种参数化：}\\;f=\\lambda e^{-\\lambda x}\\Rightarrow\\hat{\\lambda}=\\dfrac{1}{\\bar{X}};\\qquad f=\\dfrac{1}{\\theta}e^{-x/\\theta}\\Rightarrow\\hat{\\theta}=\\bar{X}$",
        pre: "指数分布两种常见写法的矩估计与 MLE（均一致）",
        note: "本校期末卷既考过 $\\lambda e^{-\\lambda x}$ 也考过 $\\frac{1}{\\theta}e^{-x/\\theta}$！务必先看清密度里参数在分子还是分母。"
      },
      {
        tex: "$P(\\lambda):\\;\\hat{\\lambda}=\\bar{X};\\qquad B(1,p):\\;\\hat{p}=\\bar{X};\\qquad B(m,p):\\;\\hat{p}=\\dfrac{\\bar{X}}{m}$",
        pre: "常见离散分布的点估计量（矩估计与 MLE 均一致）",
        note: "填空题 3 秒直出。"
      }
    ],
    mnemonics: [
      "**「矩估计四步曲」**：求总体原点矩 $\\alpha_k$ → 解出参数 → 换样本矩 $A_k$ → 写大写估计量。",
      "**「极大似然常规四步」**：连乘写 $L$ → 取 $\\ln$ 变连加 → 求导令为 $0$ → 反解写帽子。",
      "**「边界型 MLE 秒杀口诀」**：支撑含参数别求导！参数是**上界**取 $\\max X_i$（如 $U(0,\\theta)$ 的 $\\theta$），参数是**下界**取 $\\min X_i$（如 $U(a,b)$ 的 $a$、移位指数 $x\\ge\\theta$）。",
      "**「方差估计分母都是 $n$」**：无论是矩估计还是 MLE，算出来的 $\\hat{\\sigma}^2$ 永远是 $B_2=S_n^2=\\frac{1}{n}\\sum(X_i-\\bar{X})^2$，不是 $S^2$！"
    ],
    sop: [
      "**① 审清分布与参数位置**：抄清 $f(x;\\theta)$（或分布律）及自变量取值范围，确认有几个未知参数、区间端点是否含未知参数。",
      "**② 矩估计路线**：先求 $E(X)=\\int x f(x;\\theta)\\,dx$（单参数）或再求 $E(X^2)$（双参数或 $E(X)$ 不含参数时）；列出 $\\alpha_j=A_j$ 解出 $\\theta$，用 $A_1=\\bar{X}$ 表达并化简。",
      "**③ 极大似然路线（先判边界）**：若自变量取值区间不含参数，写出 $L(\\theta)=\\prod_{i=1}^{n}f(x_i;\\theta)$ → 取对数化简 $\\ln L(\\theta)$（注意幂次提前、乘积变求和）→ 求导 $\\dfrac{d\\ln L}{d\\theta}=0$ 并严格化简解出 $\\hat{\\theta}$；若区间端点含参数，直接列约束并由单调性取 $X_{(1)}$ 或 $X_{(n)}$。",
      "**④ 规范收尾**：检查结果是否在参数空间内（如 $\\theta>0$，注意 $0<x_i<1$ 时 $\\ln x_i<0$ 故 $-\\frac{1}{n}\\sum\\ln x_i>0$）；明确写出估计量（大写 $X_i$、$\\bar{X}$）或代入数值的估计值（小写 $x_i$、$\\bar{x}$）。"
    ],
    examples: [
      {
        stem: "设总体 $X$ 的概率密度为 $$f(x;\\theta)=\\begin{cases}\\dfrac{1}{\\theta}x^{\\frac{1-\\theta}{\\theta}}, & 0<x<1 \\\\ 0, & \\text{其他}\\end{cases}$$ 其中 $\\theta>0$ 为未知参数，$X_1,X_2,\\dots,X_n$ 是来自总体 $X$ 的简单随机样本。分别用矩估计法和极大似然估计法求 $\\theta$ 的估计量。（本校 2022-23 D 卷计算大题母题，10 分）",
        hint: "矩估计先积 $\\int_0^1 x\\cdot\\frac{1}{\\theta}x^{\\frac{1}{\\theta}-1}dx$；MLE 写连乘后把 $\\frac{1-\\theta}{\\theta}$ 拆成 $\\frac{1}{\\theta}-1$ 再对 $\\theta$ 求导最不容易算错！",
        steps: [
          "**【一、矩估计法】第 1 步：求总体一阶原点矩 $E(X)$。** 注意指数 $\\dfrac{1-\\theta}{\\theta}=\\dfrac{1}{\\theta}-1$，因此 $x\\cdot x^{\\frac{1}{\\theta}-1}=x^{\\frac{1}{\\theta}}$：$$E(X)=\\int_0^1 x\\cdot\\dfrac{1}{\\theta}x^{\\frac{1}{\\theta}-1}\\,dx=\\dfrac{1}{\\theta}\\int_0^1 x^{\\frac{1}{\\theta}}\\,dx=\\dfrac{1}{\\theta}\\cdot\\left[\\dfrac{x^{\\frac{1}{\\theta}+1}}{\\frac{1}{\\theta}+1}\\right]_0^1=\\dfrac{1}{\\theta}\\cdot\\dfrac{\\theta}{1+\\theta}=\\dfrac{1}{1+\\theta}.$$",
          "**第 2 步：令总体矩等于样本矩并反解 $\\theta$。** 令 $\\dfrac{1}{1+\\theta}=\\bar{X}$，两边取倒数得 $1+\\theta=\\dfrac{1}{\\bar{X}}$，故矩估计量为 $\\hat{\\theta}_{\\text{矩}}=\\dfrac{1}{\\bar{X}}-1=\\dfrac{1-\\bar{X}}{\\bar{X}}$。",
          "**【二、极大似然估计法】第 1 步：写似然函数。** 对任意 $0<x_i<1$（区间 $(0,1)$ 不含 $\\theta$，属常规可导型）：$$L(\\theta)=\\prod_{i=1}^{n}\\dfrac{1}{\\theta}x_i^{\\frac{1-\\theta}{\\theta}}=\\theta^{-n}\\prod_{i=1}^{n}x_i^{\\frac{1}{\\theta}-1}.$$",
          "**第 2 步：取自然对数（不跳步化简）。** 利用 $\\ln(ab)=\\ln a+\\ln b$ 与 $\\ln(a^k)=k\\ln a$：$$\\ln L(\\theta)=-n\\ln\\theta+\\left(\\dfrac{1}{\\theta}-1\\right)\\sum_{i=1}^{n}\\ln x_i.$$",
          "**第 3 步：对 $\\theta$ 求导并令导数为 0。** 注意 $(\\ln\\theta)'=\\dfrac{1}{\\theta}$、$\\left(\\dfrac{1}{\\theta}-1\\right)'=-\\dfrac{1}{\\theta^2}$，且 $\\sum_{i=1}^{n}\\ln x_i$ 对 $\\theta$ 是常数：$$\\dfrac{d\\ln L(\\theta)}{d\\theta}=-\\dfrac{n}{\\theta}-\\dfrac{1}{\\theta^2}\\sum_{i=1}^{n}\\ln x_i=0.$$",
          "**第 4 步：通分解出 $\\theta$ 并检验符号。** 两边同乘 $\\theta^2$（因 $\\theta>0$）得 $-n\\theta-\\sum_{i=1}^{n}\\ln x_i=0$，解得 $\\theta=-\\dfrac{1}{n}\\sum_{i=1}^{n}\\ln x_i$。又因 $0<x_i<1\\Rightarrow\\ln x_i<0$，故 $-\\dfrac{1}{n}\\sum_{i=1}^{n}\\ln x_i>0$ 满足 $\\theta>0$！检验二阶导知为唯一极大值点。写成大写随机变量即得 MLE：$\\hat{\\theta}_{\\text{MLE}}=-\\dfrac{1}{n}\\sum_{i=1}^{n}\\ln X_i$。"
        ],
        solution: "矩估计量为 $\\hat{\\theta}=\\dfrac{1}{\\bar{X}}-1$；极大似然估计量为 $\\hat{\\theta}=-\\dfrac{1}{n}\\sum_{i=1}^{n}\\ln X_i$。（两者不同！）",
        answer: "矩估计 $\\hat{\\theta}=\\dfrac{1}{\\bar{X}}-1$；MLE $\\hat{\\theta}=-\\dfrac{1}{n}\\sum_{i=1}^{n}\\ln X_i$"
      },
      {
        stem: "【指数分布两种参数化大对比】设 $X_1,\\dots,X_n$ 为简单随机样本，分别求以下两种指数分布参数的矩估计量与极大似然估计量：<br>(1) $f_1(x;\\lambda)=\\lambda e^{-\\lambda x}\\;(x>0,\\;\\lambda>0)$（2023-24 D 卷 / 2018-19 A 卷计算题）；<br>(2) $f_2(x;\\theta)=\\dfrac{1}{\\theta}e^{-x/\\theta}\\;(x>0,\\;\\theta>0)$（2022-23 B 卷计算题）。",
        hint: "注意 $\\theta=1/\\lambda$ 互为倒数关系！看清密度里参数在分子还是分母。",
        steps: [
          "**第 1 步：情形 (1) $f_1(x;\\lambda)=\\lambda e^{-\\lambda x}$ 的矩估计。** 此时 $E(X)=\\dfrac{1}{\\lambda}$，令 $\\dfrac{1}{\\lambda}=\\bar{X}$，解得矩估计量 $\\hat{\\lambda}=\\dfrac{1}{\\bar{X}}$。",
          "**第 2 步：情形 (1) 的极大似然估计（不跳步）。** 似然函数 $L(\\lambda)=\\prod_{i=1}^{n}\\lambda e^{-\\lambda x_i}=\\lambda^n e^{-\\lambda\\sum_{i=1}^{n}x_i}$；取对数 $\\ln L(\\lambda)=n\\ln\\lambda-\\lambda\\sum_{i=1}^{n}x_i$；求导令零 $\\dfrac{d\\ln L}{d\\lambda}=\\dfrac{n}{\\lambda}-\\sum_{i=1}^{n}x_i=0$，解得 $\\hat{\\lambda}=\\dfrac{n}{\\sum_{i=1}^{n}X_i}=\\dfrac{1}{\\bar{X}}$（与矩估计一致）。",
          "**第 3 步：情形 (2) $f_2(x;\\theta)=\\dfrac{1}{\\theta}e^{-x/\\theta}$ 的矩估计。** 此时 $E(X)=\\theta$，令 $\\theta=\\bar{X}$，直接得矩估计量 $\\hat{\\theta}=\\bar{X}$。",
          "**第 4 步：情形 (2) 的极大似然估计（不跳步）。** 似然函数 $L(\\theta)=\\theta^{-n}e^{-\\frac{1}{\\theta}\\sum_{i=1}^{n}x_i}$；取对数 $\\ln L(\\theta)=-n\\ln\\theta-\\dfrac{1}{\\theta}\\sum_{i=1}^{n}x_i$；求导令零 $\\dfrac{d\\ln L}{d\\theta}=-\\dfrac{n}{\\theta}+\\dfrac{1}{\\theta^2}\\sum_{i=1}^{n}x_i=0$，两边同乘 $\\theta^2$ 得 $-n\\theta+\\sum_{i=1}^{n}x_i=0$，解得 $\\hat{\\theta}=\\dfrac{1}{n}\\sum_{i=1}^{n}X_i=\\bar{X}$（也与矩估计一致）。"
        ],
        solution: "(1) 矩估计与 MLE 均为 $\\hat{\\lambda}=\\dfrac{1}{\\bar{X}}$；(2) 矩估计与 MLE 均为 $\\hat{\\theta}=\\bar{X}$。",
        answer: "(1) $\\hat{\\lambda}=\\dfrac{1}{\\bar{X}}$；(2) $\\hat{\\theta}=\\bar{X}$"
      },
      {
        stem: "【边界型 MLE 必考对比】设总体 $X\\sim U(0,\\theta)$（$\\theta>0$ 未知），$X_1,\\dots,X_n$ 为样本。分别求 $\\theta$ 的矩估计量与极大似然估计量；若抽得样本观测值为 $2, 5, 1, 4$，求两者的估计值。",
        hint: "区间 $(0,\\theta)$ 含未知参数 $\\theta$，写 MLE 时一定要把条件 $0<x_i<\\theta$ 全部写进似然函数！",
        steps: [
          "**第 1 步：矩估计量。** $X\\sim U(0,\\theta)$ 的期望为 $E(X)=\\dfrac{0+\\theta}{2}=\\dfrac{\\theta}{2}$。令 $\\dfrac{\\theta}{2}=\\bar{X}$，解得矩估计量 $\\hat{\\theta}_{\\text{矩}}=2\\bar{X}$。",
          "**第 2 步：写似然函数与约束条件。** 密度 $f(x;\\theta)=\\dfrac{1}{\\theta}\\;(0<x<\\theta)$，所有样本都要落在 $(0,\\theta)$ 内等价于 $\\theta\\ge\\max\\{x_1,\\dots,x_n\\}=x_{(n)}$：$$L(\\theta)=\\begin{cases}\\dfrac{1}{\\theta^n}, & \\theta\\ge x_{(n)} \\\\ 0, & \\theta<x_{(n)}\\end{cases}$$",
          "**第 3 步：利用单调性求最大值点（常规求导无解！）。** 若盲目对 $\\ln L=-n\\ln\\theta$ 求导得 $-\\dfrac{n}{\\theta}=0$ 无解。回到原理：在 $\\theta\\ge x_{(n)}$ 上，$L(\\theta)=\\theta^{-n}$ 随 $\\theta$ 增大而**严格递减**，因此 $\\theta$ 取允许范围内的**最小值** $\\theta=x_{(n)}$ 时 $L(\\theta)$ 达到最大！故 MLE 为 $\\hat{\\theta}_{\\text{MLE}}=X_{(n)}=\\max_{1\\le i\\le n}X_i$。",
          "**第 4 步：代入样本观测值 $2,5,1,4$。** 样本均值 $\\bar{x}=\\dfrac{2+5+1+4}{4}=3$，故矩估计值为 $2\\bar{x}=6$；样本最大值为 $\\max\\{2,5,1,4\\}=5$，故极大似然估计值为 $5$。"
        ],
        solution: "矩估计量 $\\hat{\\theta}_{\\text{矩}}=2\\bar{X}$（估计值 $6$）；MLE 为 $\\hat{\\theta}_{\\text{MLE}}=\\max_{1\\le i\\le n}X_i$（估计值 $5$）。",
        answer: "矩估计 $2\\bar{X}$（值 $6$）；MLE $\\max X_i$（值 $5$）"
      },
      {
        stem: "【双参数正态总体】设总体 $X\\sim N(\\mu,\\sigma^2)$（$\\mu,\\sigma^2$ 均未知），$X_1,\\dots,X_n$ 为样本，用极大似然估计法求 $\\mu$、$\\sigma^2$ 及 $\\sigma$ 的估计量。（本校课件 7-1-2 例 1）",
        hint: "把 $\\sigma^2$ 看作整体参数 $v=\\sigma^2$ 来求偏导最清爽；最后用不变性得 $\\hat{\\sigma}$。",
        steps: [
          "**第 1 步：写似然函数。** $$L(\\mu,\\sigma^2)=\\prod_{i=1}^{n}\\dfrac{1}{\\sqrt{2\\pi}\\sigma}e^{-\\frac{(x_i-\\mu)^2}{2\\sigma^2}}=(2\\pi)^{-n/2}(\\sigma^2)^{-n/2}\\exp\\left[-\\dfrac{1}{2\\sigma^2}\\sum_{i=1}^{n}(x_i-\\mu)^2\\right].$$",
          "**第 2 步：取对数。** $$\\ln L(\\mu,\\sigma^2)=-\\dfrac{n}{2}\\ln(2\\pi)-\\dfrac{n}{2}\\ln(\\sigma^2)-\\dfrac{1}{2\\sigma^2}\\sum_{i=1}^{n}(x_i-\\mu)^2.$$",
          "**第 3 步：对 $\\mu$ 与 $\\sigma^2$ 分别求偏导并令为 0。** 对 $\\mu$：$\\dfrac{\\partial\\ln L}{\\partial\\mu}=\\dfrac{1}{\\sigma^2}\\sum_{i=1}^{n}(x_i-\\mu)=0\\implies \\hat{\\mu}=\\bar{x}$。对 $\\sigma^2$：$\\dfrac{\\partial\\ln L}{\\partial(\\sigma^2)}=-\\dfrac{n}{2\\sigma^2}+\\dfrac{1}{2(\\sigma^2)^2}\\sum_{i=1}^{n}(x_i-\\mu)^2=0$，代入 $\\mu=\\bar{x}$ 解得 $\\hat{\\sigma}^2=\\dfrac{1}{n}\\sum_{i=1}^{n}(x_i-\\bar{x})^2$。",
          "**第 4 步：写估计量并用 MLE 不变性求 $\\hat{\\sigma}$。** 写成大写随机变量：$\\hat{\\mu}=\\bar{X}$， $\\hat{\\sigma}^2=\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\bar{X})^2=B_2=S_n^2$（注意分母是 $n$）。因 $\\sigma=\\sqrt{\\sigma^2}$ 单值单调，由不变性得 $\\hat{\\sigma}=S_n=\\sqrt{\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\bar{X})^2}$。"
        ],
        solution: "$\\hat{\\mu}=\\bar{X}$，$\\hat{\\sigma}^2=S_n^2=\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\bar{X})^2$，$\\hat{\\sigma}=S_n$。",
        answer: "$\\hat{\\mu}=\\bar{X},\\;\\hat{\\sigma}^2=S_n^2,\\;\\hat{\\sigma}=S_n$"
      }
    ],
    pitfalls: [
      "**正态方差的 MLE / 矩估计写成 $S^2$（分母 $n-1$）**：大错！无论矩估计还是 MLE，求出的 $\\hat{\\sigma}^2$ 分母都是 **$n$**（即 $B_2=S_n^2=\\frac{1}{n}\\sum(X_i-\\bar{X})^2$），只有无偏方差 $S^2$ 分母才是 $n-1$。",
      "**指数分布两种参数化背混**：看到 $\\lambda e^{-\\lambda x}$ 时 $E(X)=1/\\lambda\\Rightarrow\\hat{\\lambda}=1/\\bar{X}$；看到 $\\frac{1}{\\theta}e^{-x/\\theta}$ 时 $E(X)=\\theta\\Rightarrow\\hat{\\theta}=\\bar{X}$，做题第一眼必须看清密度！",
      "**边界型 MLE 盲目求导**：均匀分布 $U(0,\\theta)$、$U(a,b)$ 或移位指数 $e^{-(x-\\theta)}\\;(x\\ge\\theta)$ 对 $\\ln L$ 求导会得出无解，必须根据约束和单调性取 $X_{(n)}$ 或 $X_{(1)}$。",
      "**幂函数型密度求导漏负号或忘检验符号**：对 $0<x_i<1$，每个 $\\ln x_i<0$，所以 MLE 中出现负号 $-\\frac{1}{n}\\sum\\ln X_i$ 才是正数，别把负号当算错而擅自删掉！",
      "**估计量与估计值大小写混用**：题目问「估计量」必须写大写 $X_i$、$\\bar{X}$；题目给了具体数字问「估计值」才算出具体数或写小写 $x_i$、$\\bar{x}$。"
    ],
    quiz: [
      {
        q: "设总体 $X$ 服从参数为 $\\lambda$ 的指数分布 $f(x;\\lambda)=\\lambda e^{-\\lambda x}\\;(x>0)$，样本观测值均值为 $\\bar{x}=2$，则参数 $\\lambda$ 的矩估计值为 ______。",
        type: "fill",
        answer: "0.5",
        explain: "$E(X)=\\dfrac{1}{\\lambda}$，令 $\\dfrac{1}{\\lambda}=\\bar{x}=2$，解得 $\\hat{\\lambda}=\\dfrac{1}{2}=0.5$。",
        kind: "矩估计"
      },
      {
        q: "设总体 $X\\sim N(\\mu,\\sigma^2)$（$\\mu,\\sigma^2$ 均未知），$X_1,\\dots,X_n$ 为样本，则 $\\sigma^2$ 的极大似然估计量为（　）。",
        type: "single",
        options: [
          "$\\dfrac{1}{n-1}\\sum_{i=1}^{n}(X_i-\\bar{X})^2$",
          "$\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\bar{X})^2$",
          "$\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\mu)^2$",
          "$\\dfrac{1}{n-1}\\sum_{i=1}^{n}X_i^2$"
        ],
        answer: "B",
        explain: "由正态似然方程解得 $\\hat{\\sigma}^2=B_2=S_n^2=\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\bar{X})^2$（分母为 $n$）；选项 C 含未知参数 $\\mu$ 甚至不是统计量。",
        kind: "极大似然估计"
      },
      {
        q: "设总体 $X\\sim U(0,\\theta)$（$\\theta>0$），抽得样本观测值为 $1, 4, 2, 5$，则 $\\theta$ 的矩估计值与极大似然估计值分别为（　）。",
        type: "single",
        options: [
          "$6$ 与 $5$",
          "$5$ 与 $6$",
          "$3$ 与 $5$",
          "$6$ 与 $6$"
        ],
        answer: "A",
        explain: "样本均值 $\\bar{x}=(1+4+2+5)/4=3$，矩估计 $2\\bar{x}=6$；边界型 MLE 为样本最大值 $\\max\\{1,4,2,5\\}=5$。",
        kind: "矩估计与边界型 MLE 对比"
      },
      {
        q: "设总体 $X$ 的密度为 $f(x;\\theta)=\\dfrac{1}{2\\theta}e^{-|x|/\\theta}\\;(-\\infty<x<+\\infty,\\;\\theta>0)$，因 $E(X)=0$ 不含 $\\theta$，求 $\\theta$ 的矩估计量应改用二阶原点矩 $E(X^2)=2\\theta^2$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "当低阶总体矩不含待估参数时，须升用高阶总体矩，由 $2\\theta^2=A_2$ 得 $\\hat{\\theta}=\\sqrt{\\frac{1}{2n}\\sum_{i=1}^{n}X_i^2}$。",
        kind: "高阶矩估计"
      },
      {
        q: "若 $\\hat{\\sigma}^2=S_n^2$ 是 $\\sigma^2$ 的极大似然估计量，则由极大似然估计的不变性，标准差 $\\sigma$ 的极大似然估计量为 $S_n$。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "$\\sigma=\\sqrt{\\sigma^2}$ 是 $\\sigma^2>0$ 的单值单调函数，故 $\\hat{\\sigma}=\\sqrt{\\hat{\\sigma}^2}=S_n$。",
        kind: "MLE 不变性"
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
    tier: "high",
    badgeLabel: "高频",
    freq: 9,
    chapter: "ch7",
    hasCourseware: false,
    lowFreqNote: false,
    partialLowFreq: "三、一致性（相合性）无本校课件且未见真题，已按教材目录精简补全。",
    filled: true,
    intuition: [
      "**同一个参数可以造出好几个估计量，怎么评优？** 教材规定了三大评价标准：**无偏性、有效性、一致性（相合性）**（本校练习题原题直接考默写这三个词！）。",
      "**无偏性 = 打靶「中心准不准」。** $E(\\hat{\\theta})=\\theta$，意思是反复抽样算平均，不会系统性地偏高或偏低。判断线性组合 $\\sum c_i X_i$ 是不是 $\\mu$ 的无偏估计，**只需口算系数和 $\\sum c_i$ 是否等于 $1$**！",
      "**为什么样本方差 $S^2$ 要除以 $n-1$ 才无偏？** 因为用样本均值 $\\bar{X}$ 代替未知真值 $\\mu$ 时，样本被约束了 $\\sum(X_i-\\bar{X})=0$，损失了 $1$ 个自由度，离差平方和的期望只有 $(n-1)\\sigma^2$，所以除以 $n-1$ 才刚好拉回 $\\sigma^2$；而如果 $\\mu$ 已知直接用 $(X_i-\\mu)^2$，除以 $n$ 才是无偏的！",
      "**有效性 = 同等「准」的前提下，比谁「更稳（弹着点更集中）」。** 前提必须**都是无偏估计量**，再比方差：方差**越小**越有效！对线性无偏组合 $\\sum c_i X_i$（$\\sum c_i=1$），谁的系数平方和 $\\sum c_i^2$ 最小谁最有效——等权样本均值 $\\bar{X}$ 永远夺冠！",
      "**一致性（相合性）= 样本量越大越逼近真值。** 属于大样本性质（$n\\to\\infty$ 时 $\\hat{\\theta}_n\\xrightarrow{P}\\theta$），期末卷未见直接考大题，了解定义与「无偏和相合互不推出」即可应对概念小题。"
    ],
    triggers: [
      {
        kw: "判断线性组合 $\\sum c_i X_i$ 是否为 $E(X)=\\mu$ 的无偏估计量",
        action: "直接把所有系数相加：$\\sum c_i=1$ 则无偏，否则有偏（3 秒秒杀）",
        formula: "$E\\left(\\sum_{i=1}^{n}c_i X_i\\right)=\\left(\\sum_{i=1}^{n}c_i\\right)\\mu=\\mu\\iff \\sum_{i=1}^{n}c_i=1$"
      },
      {
        kw: "选出 $\\mu$ 的「无偏且最有效 / 最优无偏」估计量",
        action: "先筛掉 $\\sum c_i\\ne 1$ 的有偏项，再对剩下无偏项比 $\\sum c_i^2$ 最小者；有等权 $\\bar{X}$ 直接秒选",
        formula: "$D\\left(\\sum_{i=1}^{n}c_i X_i\\right)=\\sigma^2\\sum_{i=1}^{n}c_i^2\\ge\\dfrac{\\sigma^2}{n}=D(\\bar{X})$"
      },
      {
        kw: "选出总体方差 $\\sigma^2$ 的无偏估计量（区分 $\\mu$ 已知 vs $\\mu$ 未知）",
        action: "先淘汰含未知参数的假统计量；见 $\\bar{X}$ 分母必选 $n-1$（$S^2$），见已知 $\\mu$ 分母必选 $n$",
        formula: "$\\mu$ 未知：$S^2=\\dfrac{1}{n-1}\\sum(X_i-\\bar{X})^2$；$\\mu$ 已知：$\\dfrac{1}{n}\\sum(X_i-\\mu)^2$"
      },
      {
        kw: "判断 $B_2=S_n^2=\\frac{1}{n}\\sum(X_i-\\bar{X})^2$ 是否无偏或是否相合",
        action: "记住 $E(B_2)=\\frac{n-1}{n}\\sigma^2\\ne\\sigma^2$（有偏、渐近无偏、但具相合性）",
        formula: "$E(B_2)=\\dfrac{n-1}{n}\\sigma^2$"
      },
      {
        kw: "概念题考查「一致性 / 相合性」或「均方误差」",
        action: "用切比雪夫充分条件（期望趋真值且方差趋 0 $\\Rightarrow$ 相合）；牢记无偏 $\\not\\Rightarrow$ 相合、相合 $\\not\\Rightarrow$ 无偏",
        formula: "$\\hat{\\theta}_n\\xrightarrow{P}\\theta$；$\\mathrm{MSE}(\\hat{\\theta})=D(\\hat{\\theta})+[E(\\hat{\\theta})-\\theta]^2$"
      }
    ],
    definition: "<b>一、无偏性【P0 详写】</b><br>设 $\\hat{\\theta}=\\hat{\\theta}(X_1,\\dots,X_n)$ 是未知参数 $\\theta$ 的估计量。若对参数空间 $\\Theta$ 内每一个 $\\theta$ 都有 $E(\\hat{\\theta})=\\theta$，则称 $\\hat{\\theta}$ 为 $\\theta$ 的<b>无偏估计量</b>；$b(\\theta)=E(\\hat{\\theta})-\\theta$ 称为偏差。若 $\\lim_{n\\to\\infty}E(\\hat{\\theta}_n)=\\theta$，则称为<b>渐近无偏估计量</b>。<br><br><b>二、有效性【P0 详写】</b><br>设 $\\hat{\\theta}_1$ 与 $\\hat{\\theta}_2$ <b>都是 $\\theta$ 的无偏估计量</b>。若对一切 $\\theta\\in\\Theta$ 均有 $D(\\hat{\\theta}_1)\\le D(\\hat{\\theta}_2)$（且至少对某个 $\\theta$ 严格不等号成立），则称 $\\hat{\\theta}_1$ 比 $\\hat{\\theta}_2$ <b>更有效</b>。<br><br><b>三、一致性（相合性）【精简框架 · 低频未见真题】</b><br>若对任意 $\\varepsilon>0$ 有 $\\lim_{n\\to\\infty}P\\{|\\hat{\\theta}_n-\\theta|<\\varepsilon\\}=1$（即 $\\hat{\\theta}_n\\xrightarrow{P}\\theta$），则称 $\\hat{\\theta}_n$ 是 $\\theta$ 的<b>一致（相合）估计量</b>。切比雪夫充分条件：若 $\\lim_{n\\to\\infty}E(\\hat{\\theta}_n)=\\theta$ 且 $\\lim_{n\\to\\infty}D(\\hat{\\theta}_n)=0$，则 $\\hat{\\theta}_n$ 一致。",
    formulas: [
      {
        tex: "$E(\\hat{\\theta})=\\theta$",
        pre: "无偏性定义",
        note: "判别无偏性核心就两步：先看是不是合法统计量（不含未知参数），再算期望是否恒等于待估参数。"
      },
      {
        tex: "$E\\left(\\sum_{i=1}^{n}c_i X_i\\right)=\\mu\\sum_{i=1}^{n}c_i\\implies \\text{无偏}\\iff \\sum_{i=1}^{n}c_i=1$",
        pre: "线性组合无偏充要条件（卷 3、卷 5 直接考查）",
        note: "只用到代表性 $E(X_i)=\\mu$ 与期望线性性，不要求总体正态。"
      },
      {
        tex: "$E(S^2)=E\\left[\\dfrac{1}{n-1}\\sum_{i=1}^{n}(X_i-\\bar{X})^2\\right]=\\sigma^2,\\qquad E(B_2)=E\\left[\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\bar{X})^2\\right]=\\dfrac{n-1}{n}\\sigma^2$",
        pre: "无偏样本方差 $S^2$（老真题称 $s^{*2}$）vs 有偏样本二阶中心矩 $B_2=S_n^2$",
        note: "卷 7 直接考 $S^2$ 无偏；$B_2$ 系统性偏小但 $\\lim_{n\\to\\infty}\\frac{n-1}{n}\\sigma^2=\\sigma^2$（渐近无偏且相合）。"
      },
      {
        tex: "$\\mu\\text{ 已知时：}\\;E\\left[\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\mu)^2\\right]=\\sigma^2$",
        pre: "均值 $\\mu$ 已知时的方差无偏估计（练习题选择 19 考查）",
        note: "直接用真值 $\\mu$ 没有自由度损失，此时除以 $n$ 无偏，除以 $n-1$ 反而有偏（期望为 $\\frac{n}{n-1}\\sigma^2$）！"
      },
      {
        tex: "$D\\left(\\sum_{i=1}^{n}c_i X_i\\right)=\\sigma^2\\sum_{i=1}^{n}c_i^2\\ge \\dfrac{\\sigma^2}{n}=D(\\bar{X})\\quad\\left(\\sum_{i=1}^{n}c_i=1\\right)$",
        pre: "有效性核心定理：等权样本均值 $\\bar{X}$ 在线性无偏估计中最有效",
        note: "由柯西–施瓦茨不等式 $(\\sum c_i^2)(\\sum 1^2)\\ge(\\sum c_i)^2=1$ 推出，当且仅当 $c_1=\\cdots=c_n=1/n$ 取等号。"
      },
      {
        tex: "$\\lim_{n\\to\\infty}E(\\hat{\\theta}_n)=\\theta\\;\\text{且}\\;\\lim_{n\\to\\infty}D(\\hat{\\theta}_n)=0\\implies \\hat{\\theta}_n\\xrightarrow{P}\\theta$",
        pre: "一致性（相合性）的切比雪夫充分条件【低频框架】",
        note: "由此立得 $\\bar{X}$ 是 $\\mu$ 的相合估计量；另附均方误差 $\\mathrm{MSE}(\\hat{\\theta})=D(\\hat{\\theta})+[E(\\hat{\\theta})-\\theta]^2$。"
      }
    ],
    mnemonics: [
      "**「三标准口诀」**：无偏看期望（中心准）、有效比方差（波动小）、一致看极限（大样本稳）。",
      "**「线性组合秒杀法」**：一加系数和看无偏（$=1$），二加平方和比有效（越小越好，等权最香）。",
      "**「方差分母顺口溜」**：见 $\\bar{X}$ 除以 $n-1$，见已知 $\\mu$ 除以 $n$，未知 $\\mu$ 出现直接叉掉！",
      "**「无偏与相合互不包办」**：$X_1$ 无偏但不相合，$B_2$ 相合但有偏。"
    ],
    sop: [
      "**① 验资格（是否统计量）**：选项里若含有未知参数（如 $\\mu$ 未知却出现 $X_i-\\mu$），根本不是统计量，直接淘汰！",
      "**② 判无偏**：算 $E(\\hat{\\theta})$；若是 $\\sum c_i X_i$ 直接算 $\\sum c_i$ 是否为 $1$；若是离差平方和对照「见 $\\bar{X}$ 除 $n-1$、见已知 $\\mu$ 除 $n$」。",
      "**③ 比有效**：先剔除所有**有偏**估计量，仅在剩余无偏估计量中比较方差 $D(\\hat{\\theta})$（线性组合比 $\\sum c_i^2$），**方差越小越有效**。",
      "**④ 判相合（概念小题）**：检查 $n\\to\\infty$ 时方差是否趋于 $0$ 且期望是否趋于真值，警惕「无偏必相合」这类假命题。"
    ],
    examples: [
      {
        stem: "【必会核心推导】设总体 $X$ 满足 $E(X)=\\mu,\\;D(X)=\\sigma^2$，$X_1,\\dots,X_n$ 为简单随机样本。不跳步证明：$E(S^2)=\\sigma^2$（无偏），而 $E(B_2)=\\dfrac{n-1}{n}\\sigma^2$（有偏）。",
        hint: "关键一招是「拆中心」：把 $X_i-\\bar{X}$ 写成 $(X_i-\\mu)-(\\bar{X}-\\mu)$ 再平方求和。",
        steps: [
          "**第 1 步：离差平方和恒等变形（添减 $\\mu$）。** $$\\sum_{i=1}^{n}(X_i-\\bar{X})^2=\\sum_{i=1}^{n}\\big[(X_i-\\mu)-(\\bar{X}-\\mu)\\big]^2=\\sum_{i=1}^{n}(X_i-\\mu)^2-2(\\bar{X}-\\mu)\\sum_{i=1}^{n}(X_i-\\mu)+\\sum_{i=1}^{n}(\\bar{X}-\\mu)^2.$$",
          "**第 2 步：化简交叉项与末项。** 因为 $\\sum_{i=1}^{n}(X_i-\\mu)=\\sum_{i=1}^{n}X_i-n\\mu=n\\bar{X}-n\\mu=n(\\bar{X}-\\mu)$，且末项是 $n$ 个相同的 $(\\bar{X}-\\mu)^2$ 相加，代入得：$$\\sum_{i=1}^{n}(X_i-\\bar{X})^2=\\sum_{i=1}^{n}(X_i-\\mu)^2-2n(\\bar{X}-\\mu)^2+n(\\bar{X}-\\mu)^2=\\sum_{i=1}^{n}(X_i-\\mu)^2-n(\\bar{X}-\\mu)^2.$$",
          "**第 3 步：两边取数学期望。** 由方差定义，$E[(X_i-\\mu)^2]=D(X_i)=\\sigma^2$；由 $E(\\bar{X})=\\mu$ 与 $D(\\bar{X})=\\dfrac{\\sigma^2}{n}$，有 $E[(\\bar{X}-\\mu)^2]=D(\\bar{X})=\\dfrac{\\sigma^2}{n}$。于是：$$E\\left[\\sum_{i=1}^{n}(X_i-\\bar{X})^2\\right]=\\sum_{i=1}^{n}\\sigma^2-n\\cdot\\dfrac{\\sigma^2}{n}=n\\sigma^2-\\sigma^2=(n-1)\\sigma^2.$$",
          "**第 4 步：分别除以 $n-1$ 与 $n$ 得结论。** $$E(S^2)=\\dfrac{1}{n-1}\\cdot(n-1)\\sigma^2=\\sigma^2\\;(\\text{无偏}),\\qquad E(B_2)=\\dfrac{1}{n}\\cdot(n-1)\\sigma^2=\\dfrac{n-1}{n}\\sigma^2\\ne\\sigma^2\\;(\\text{有偏}).$$"
        ],
        solution: "由 $\\sum(X_i-\\bar{X})^2=\\sum(X_i-\\mu)^2-n(\\bar{X}-\\mu)^2$ 取期望得 $(n-1)\\sigma^2$，故 $S^2$ 无偏而 $B_2$ 有偏。",
        answer: "$E(S^2)=\\sigma^2$（无偏）；$E(B_2)=\\dfrac{n-1}{n}\\sigma^2$（有偏）"
      },
      {
        stem: "设 $X_1,X_2,X_3$ 是取自正态总体 $X\\sim N(\\mu,1)$ 的样本，则总体均值 $\\mu$ 的无偏且最有效估计量是（　）。（本校练习题选择 8 & 选择 29 同构；融合卷 5 选择 2）<br>A. $T_3=\\dfrac{1}{3}X_1+\\dfrac{1}{3}X_2+\\dfrac{1}{3}X_3$　B. $T_2=\\dfrac{1}{4}X_1+\\dfrac{1}{2}X_2+\\dfrac{1}{4}X_3$　C. $T_1=\\dfrac{1}{3}X_1+\\dfrac{1}{6}X_2+\\dfrac{1}{2}X_3$　D. $T_4=\\dfrac{1}{2}X_1+\\dfrac{1}{3}X_2+\\dfrac{1}{4}X_3$",
        hint: "先算 $\\sum c_i$ 筛无偏，再算 $\\sum c_i^2$ 找最小！",
        steps: [
          "**第 1 步：先筛无偏性（查 $\\sum c_i=1$）。** A：$\\frac{1}{3}+\\frac{1}{3}+\\frac{1}{3}=1$（无偏）；B：$\\frac{1}{4}+\\frac{1}{2}+\\frac{1}{4}=1$（无偏）；C：$\\frac{1}{3}+\\frac{1}{6}+\\frac{1}{2}=1$（无偏）；D：$\\frac{1}{2}+\\frac{1}{3}+\\frac{1}{4}=\\frac{13}{12}\\ne 1$（**有偏，直接淘汰**）。",
          "**第 2 步：对无偏选项比方差 $D(T)=\\sigma^2\\sum c_i^2$（此处 $\\sigma^2=1$）。** A：$D(T_3)=\\frac{1}{9}+\\frac{1}{9}+\\frac{1}{9}=\\dfrac{1}{3}\\approx 0.3333$；B：$D(T_2)=\\frac{1}{16}+\\frac{1}{4}+\\frac{1}{16}=\\dfrac{3}{8}=0.3750$；C：$D(T_1)=\\frac{1}{9}+\\frac{1}{36}+\\frac{1}{4}=\\dfrac{7}{18}\\approx 0.3889$。",
          "**第 3 步：作结论。** $\\dfrac{1}{3}<\\dfrac{3}{8}<\\dfrac{7}{18}$，等权样本均值 $T_3=\\bar{X}$ 方差最小、最为有效，故选 **A**。"
        ],
        solution: "D 有偏淘汰；A、B、C 均无偏，方差分别为 $\\frac{1}{3},\\frac{3}{8},\\frac{7}{18}$，A 最小，故最有效。",
        answer: "A"
      },
      {
        stem: "设 $X_1,\\dots,X_n$ 是来自总体 $X$ 的样本，$E(X)=\\mu,\\;D(X)=\\sigma^2$，则可以作为 $\\sigma^2$ 的无偏估计量的是（　）。（本校练习题选择 19 & 卷 7 单选 4 辨析母题）<br>A. 当 $\\mu$ 已知时，统计量 $\\dfrac{1}{n-1}\\sum_{i=1}^{n}(X_i-\\mu)^2$<br>B. 当 $\\mu$ 已知时，统计量 $\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\mu)^2$<br>C. 当 $\\mu$ 未知时，统计量 $\\dfrac{1}{n-1}\\sum_{i=1}^{n}(X_i-\\mu)^2$<br>D. 当 $\\mu$ 未知时，统计量 $\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\mu)^2$",
        hint: "先看含不含未知参数，再看分母是 $n$ 还是 $n-1$！",
        steps: [
          "**第 1 步：剔除非统计量。** C、D 中明确说明 $\\mu$ **未知**，但表达式里却直接出现了 $\\mu$，因此它们连统计量都不是，立刻淘汰。",
          "**第 2 步：检验 A、B 的数学期望。** 已知 $E[(X_i-\\mu)^2]=D(X_i)=\\sigma^2$，故 $E\\left[\\sum_{i=1}^{n}(X_i-\\mu)^2\\right]=n\\sigma^2$。因此 A 的期望为 $\\dfrac{n}{n-1}\\sigma^2\\ne\\sigma^2$（有偏）；B 的期望为 $\\dfrac{1}{n}\\cdot n\\sigma^2=\\sigma^2$（**无偏**）。",
          "**第 3 步：延伸对照卷 7 单选 4。** 若题干是 $\\mu$ 未知且式子里用 $\\bar{X}$ 代替了 $\\mu$，则无偏估计是 $S^2=\\dfrac{1}{n-1}\\sum_{i=1}^{n}(X_i-\\bar{X})^2$。本题选 **B**。"
        ],
        solution: "C、D 含未知参数非统计量；A 期望为 $\\frac{n}{n-1}\\sigma^2$ 有偏；B 期望为 $\\sigma^2$ 无偏，选 B。",
        answer: "B"
      }
    ],
    pitfalls: [
      "**$\\mu$ 已知与 $\\mu$ 未知的方差分母搞混**：用 $\\bar{X}$ 时分母必须是 $n-1$（$S^2$）；用已知真值 $\\mu$ 时分母必须是 $n$。",
      "**把有效性的大小方向记反**：方差**越小**越有效，不是方差越大越有效！而且只能在**同为无偏估计量**之间比较。",
      "**误以为极大似然估计一定无偏**：错！正态方差的 MLE 是 $B_2=\\frac{1}{n}\\sum(X_i-\\bar{X})^2$，是有偏的。",
      "**不认得老真题里的「样本修正方差 $s^{*2}$」**：本校老真题（卷 3、练习题）把分母为 $n-1$ 的无偏方差记作 $s^{*2}$，它就是现代教材的 $S^2$。",
      "**误以为无偏就一定相合（一致）**：反例 $\\hat{\\mu}=X_1$ 永远无偏（$E(X_1)=\\mu$），但 $D(X_1)=\\sigma^2$ 不随 $n$ 变小，不相合！"
    ],
    quiz: [
      {
        q: "设 $X_1,X_2,X_3$ 为来自总体 $X$ 的简单随机样本，下列哪一个是 $E(X)$ 的无偏估计量？（　）",
        type: "single",
        options: [
          "$\\dfrac{1}{2}X_1+\\dfrac{1}{3}X_2+\\dfrac{1}{4}X_3$",
          "$\\dfrac{1}{4}X_1+\\dfrac{1}{2}X_2+\\dfrac{1}{4}X_3$",
          "$\\dfrac{1}{5}X_1+\\dfrac{3}{4}X_2+\\dfrac{1}{5}X_3$",
          "$X_1+X_2+X_3$"
        ],
        answer: "B",
        explain: "线性组合无偏 $\\iff\\sum c_i=1$：只有 B 满足 $\\frac{1}{4}+\\frac{1}{2}+\\frac{1}{4}=1$。",
        kind: "线性组合无偏性"
      },
      {
        q: "设 $\\hat{\\theta}_1$ 与 $\\hat{\\theta}_2$ 都是未知参数 $\\theta$ 的无偏估计量，若 $D(\\hat{\\theta}_1)>D(\\hat{\\theta}_2)$，则称 $\\hat{\\theta}_1$ 比 $\\hat{\\theta}_2$ 更有效。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "B",
        explain: "说反了！同样无偏时，方差**更小**的估计量更有效，故应是 $\\hat{\\theta}_2$ 比 $\\hat{\\theta}_1$ 更有效。",
        kind: "有效性方向"
      },
      {
        q: "评价点估计量优良性的三个主要标准是：无偏性、有效性和 ______。",
        type: "fill",
        answer: "一致性",
        explain: "教材 7.2 节三大标准为无偏性、有效性、一致性（又称相合性）。（本校练习题填空 10 原题）",
        kind: "三大评价标准"
      },
      {
        q: "设 $X_1,\\dots,X_n$ 来自总体 $X$（$E(X)=\\mu$ 未知，$D(X)=\\sigma^2$），则总体方差 $\\sigma^2$ 的无偏估计量是（　）。",
        type: "single",
        options: [
          "$\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\bar{X})^2$",
          "$\\dfrac{1}{n-1}\\sum_{i=1}^{n}(X_i-\\bar{X})^2$",
          "$\\dfrac{1}{n}\\sum_{i=1}^{n}(X_i-\\mu)^2$",
          "$\\dfrac{1}{n-1}\\sum_{i=1}^{n}(X_i-\\mu)^2$"
        ],
        answer: "B",
        explain: "$\\mu$ 未知时 C、D 含未知参数不是统计量；A 期望为 $\\frac{n-1}{n}\\sigma^2$ 有偏；只有 B 满足 $E(S^2)=\\sigma^2$。（卷 7 单选 4）",
        kind: "方差无偏估计"
      },
      {
        q: "估计量 $\\hat{\\mu}=X_1$ 是总体均值 $\\mu$ 的无偏估计量，同时也是 $\\mu$ 的一致（相合）估计量。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "B",
        explain: "$E(X_1)=\\mu$ 确实无偏，但无论样本量 $n$ 多大，$D(X_1)=\\sigma^2$ 恒定不趋于 $0$，不满足相合性（无偏 $\\not\\Rightarrow$ 相合）。",
        kind: "无偏与相合辨析"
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
    heat: "⭐",
    tier: "high",
    badgeLabel: "高频",
    freq: 5,
    chapter: "ch7",
    hasCourseware: false,
    lowFreqNote: false,
    partialLowFreq: "一、区间估计概念与三、方差区间估计无本校课件且未见期末真题，已按教材目录精简补全。",
    filled: true,
    intuition: [
      "**点估计给「一个数」，区间估计给「一段范围 + 把握度 $1-\\alpha$」。** 说「电池平均寿命在 $(1512.5, 1657.5)$ 小时内，把握度 95%」比单说一个点更稳妥，也直接和第 8 章双侧假设检验相通！",
      "**期末绝对核心就一件事：正态总体均值 $\\mu$ 的双侧置信区间！** 全节最硬核的一句话：**$\\sigma^2$ 已知配 $u_{\\alpha/2}$ 和 $\\sigma$，$\\sigma^2$ 未知配 $t_{\\alpha/2}(n-1)$ 和 $S$**（大样本 $n\\ge 50$ 时 $t$ 近似成 $u$）。本校卷 5、卷 7 均考填空/单选！",
      "**分位点符号对齐提醒：** 本校课件统一用 **$u_\\alpha$** 表示标准正态上 $\\alpha$ 分位点（右尾面积为 $\\alpha$，即 $\\Phi(u_\\alpha)=1-\\alpha$）；本校老真题常写大写 $U_\\alpha$，外部教材常写 $z_\\alpha$，三者完全等价：$u_\\alpha\\equiv U_\\alpha\\equiv z_\\alpha$！",
      "**卷 7 必会换算技能：** 题目若不直接给 $u_{0.025}$，而是给 $\\Phi(1.96)=0.975$ 和干扰项 $\\Phi(1.28)=0.9$，立刻算 $1-\\dfrac{\\alpha}{2}=1-0.025=0.975$，瞬间锁定 $1.96$！",
      "**95% 置信水平的真正含义：** 真值 $\\mu$ 是固定常数，随机的是抽样算出来的区间端点——重复抽样 100 次造出 100 个区间，约有 95 个能「套住」真值 $\\mu$，切忌说「$\\mu$ 有 95% 的概率落在这个算好的固定区间里」。"
    ],
    triggers: [
      {
        kw: "$X\\sim N(\\mu,\\sigma^2)$，$\\sigma^2$（或 $\\sigma$）已知，求 $\\mu$ 的 $1-\\alpha$ 双侧置信区间",
        action: "选 $U$ 枢轴量，误差限 $\\Delta=\\frac{\\sigma}{\\sqrt{n}}u_{\\alpha/2}$",
        formula: "$\\left(\\bar{X}-\\dfrac{\\sigma}{\\sqrt{n}}u_{\\alpha/2},\\;\\bar{X}+\\dfrac{\\sigma}{\\sqrt{n}}u_{\\alpha/2}\\right)$"
      },
      {
        kw: "$X\\sim N(\\mu,\\sigma^2)$，$\\sigma^2$ 未知（给样本标准差 $S$），求 $\\mu$ 的 $1-\\alpha$ 双侧置信区间",
        action: "选 $t(n-1)$ 枢轴量（自由度必为 $n-1$！），误差限 $\\Delta=\\frac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1)$",
        formula: "$\\left(\\bar{X}-\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1),\\;\\bar{X}+\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1)\\right)$"
      },
      {
        kw: "题干给 $\\Phi(x)$ 数值（如 $\\Phi(1.96)=0.975,\\;\\Phi(1.28)=0.9$）而不是直接给 $u_{\\alpha/2}$",
        action: "双侧一律算 $1-\\frac{\\alpha}{2}$ 去对 $\\Phi$ 的右端数值（95% 对 $0.975\\to 1.96$，90% 对 $0.95\\to 1.645$，99% 对 $0.995\\to 2.58$）",
        formula: "$\\Phi(u_{\\alpha/2})=1-\\dfrac{\\alpha}{2}$"
      },
      {
        kw: "求 $\\mu$ 的单侧置信下限 / 上限",
        action: "把分位点下标从 $\\alpha/2$ 改成 $\\alpha$！下限用减号，上限用加号",
        formula: "$\\mu_L=\\bar{X}-\\dfrac{\\sigma}{\\sqrt{n}}u_\\alpha$；$\\mu_U=\\bar{X}+\\dfrac{\\sigma}{\\sqrt{n}}u_\\alpha$"
      },
      {
        kw: "求正态总体方差 $\\sigma^2$ 的 $1-\\alpha$ 置信区间（$\\mu$ 未知）【低频框架】",
        action: "选卡方枢轴量 $\\chi^2(n-1)$，分母「大值放左、小值放右」防写反",
        formula: "$\\left(\\dfrac{(n-1)S^2}{\\chi^2_{\\alpha/2}(n-1)},\\;\\dfrac{(n-1)S^2}{\\chi^2_{1-\\alpha/2}(n-1)}\\right)$"
      },
      {
        kw: "问「如何既提高置信水平又缩短区间长度」",
        action: "样本量 $n$ 固定时两者此消彼长，唯一两全其美的方法是增大样本容量 $n$",
        formula: "$L=2\\dfrac{\\sigma}{\\sqrt{n}}u_{\\alpha/2}$"
      }
    ],
    definition: "<b>一、区间估计的概念【精简框架 · 低频未见真题】</b><br>设总体含未知参数 $\\theta$，给定 $\\alpha\\in(0,1)$。若由样本构造两个统计量 $\\hat{\\theta}_1<\\hat{\\theta}_2$ 使 $P\\{\\hat{\\theta}_1\\le\\theta\\le\\hat{\\theta}_2\\}=1-\\alpha$，则称随机区间 $(\\hat{\\theta}_1,\\hat{\\theta}_2)$ 为 $\\theta$ 的置信水平（置信度）为 $1-\\alpha$ 的<b>双侧置信区间</b>。构造一般遵循<b>枢轴量法 3 步</b>：① 构造含 $\\theta$ 且分布完全已知的枢轴量 $G$；② 查分位点使 $P\\{a\\le G\\le b\\}=1-\\alpha$；③ 反解不等式把 $\\theta$ 孤立在中间。<br><br><b>二、正态总体均值的区间估计【P0 详写】</b><br>设 $X\\sim N(\\mu,\\sigma^2)$，样本均值 $\\bar{X}$，样本标准差 $S=\\sqrt{\\frac{1}{n-1}\\sum_{i=1}^{n}(X_i-\\bar{X})^2}$：<br>① <b>$\\sigma^2$ 已知</b>：枢轴量 $U=\\dfrac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}}\\sim N(0,1)$，区间 $\\left(\\bar{X}-\\dfrac{\\sigma}{\\sqrt{n}}u_{\\alpha/2},\\;\\bar{X}+\\dfrac{\\sigma}{\\sqrt{n}}u_{\\alpha/2}\\right)$；<br>② <b>$\\sigma^2$ 未知</b>：枢轴量 $t=\\dfrac{\\bar{X}-\\mu}{S/\\sqrt{n}}\\sim t(n-1)$，区间 $\\left(\\bar{X}-\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1),\\;\\bar{X}+\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1)\\right)$；<br>③ <b>$\\sigma^2$ 未知且大样本（$n\\ge 50$）</b>：$t_{\\alpha/2}(n-1)\\approx u_{\\alpha/2}$，可用 $\\bar{X}\\pm\\dfrac{S}{\\sqrt{n}}u_{\\alpha/2}$ 近似。<br><br><b>三、正态总体方差的区间估计【精简框架 · 低频未见真题】</b><br>$\\mu$ 未知时用枢轴量 $\\dfrac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1)$；$\\mu$ 已知时用 $\\dfrac{\\sum_{i=1}^{n}(X_i-\\mu)^2}{\\sigma^2}\\sim\\chi^2(n)$。",
    formulas: [
      {
        tex: "$U=\\dfrac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}}\\sim N(0,1)\\implies \\left(\\bar{X}-\\dfrac{\\sigma}{\\sqrt{n}}u_{\\alpha/2},\\;\\bar{X}+\\dfrac{\\sigma}{\\sqrt{n}}u_{\\alpha/2}\\right)$",
        pre: "【必背】正态均值 $\\mu$ 的双侧置信区间（$\\sigma^2$ 已知）",
        note: "卷 5 填空 9、卷 7 单选 5 直接考查！注意 $u_{\\alpha/2}\\equiv U_{\\alpha/2}\\equiv z_{\\alpha/2}$。"
      },
      {
        tex: "$t=\\dfrac{\\bar{X}-\\mu}{S/\\sqrt{n}}\\sim t(n-1)\\implies \\left(\\bar{X}-\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1),\\;\\bar{X}+\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1)\\right)$",
        pre: "【必背】正态均值 $\\mu$ 的双侧置信区间（$\\sigma^2$ 未知）",
        note: "本校练习题填空 27 与随堂测验高频考查！自由度永远是 $n-1$，$S$ 绝不能配 $u_{\\alpha/2}$（小样本时）。"
      },
      {
        tex: "$\\Phi(u_{\\alpha/2})=1-\\dfrac{\\alpha}{2}:\\quad 90\\%\\to u_{0.05}=1.645,\\quad 95\\%\\to u_{0.025}=1.96,\\quad 99\\%\\to u_{0.005}=2.576$",
        pre: "【必背】$\\Phi(x)$ 与双侧分位点 $u_{\\alpha/2}$ 换算速查",
        note: "单侧换算为 $\\Phi(u_\\alpha)=1-\\alpha$（90%→$u_{0.10}=1.28$，95%→$u_{0.05}=1.645$，99%→$u_{0.01}=2.33$）。"
      },
      {
        tex: "$L=2\\dfrac{\\sigma}{\\sqrt{n}}u_{\\alpha/2}$",
        pre: "置信区间长度（$\\sigma^2$ 已知）",
        note: "$n$ 固定时 $\\alpha$ 越大（置信度越低）则 $u_{\\alpha/2}$ 越小、区间越短；增大 $n$ 才能同时提高精度与置信度。"
      },
      {
        tex: "$\\sigma^2\\text{ 已知：}\\mu_L=\\bar{X}-\\dfrac{\\sigma}{\\sqrt{n}}u_\\alpha,\\;\\mu_U=\\bar{X}+\\dfrac{\\sigma}{\\sqrt{n}}u_\\alpha;\\qquad \\sigma^2\\text{ 未知：换 }S\\text{ 与 }t_\\alpha(n-1)$",
        pre: "正态均值 $\\mu$ 的单侧置信下限与上限",
        note: "单侧用 $\\alpha$ 而非 $\\alpha/2$！"
      },
      {
        tex: "$\\dfrac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1)\\implies \\left(\\dfrac{(n-1)S^2}{\\chi^2_{\\alpha/2}(n-1)},\\;\\dfrac{(n-1)S^2}{\\chi^2_{1-\\alpha/2}(n-1)}\\right)$",
        pre: "正态方差 $\\sigma^2$ 的双侧置信区间（$\\mu$ 未知）【低频框架】",
        note: "上分位点满足 $\\chi^2_{\\alpha/2}(n-1)>\\chi^2_{1-\\alpha/2}(n-1)$，故大值放左分母、小值放右分母；求 $\\sigma$ 区间直接对两端开方。"
      }
    ],
    mnemonics: [
      "**「已知 $\\sigma$ 配 $u$，未知用 $S$ 配 $t(n-1)$」**：绝不混搭 $\\sigma$ 配 $t$ 或小样本 $S$ 配 $u$！",
      "**「双侧找 $1-\\alpha/2$，单侧找 $1-\\alpha$」**：95% 双侧盯死 $\\Phi(1.96)=0.975$，别被 $0.95$ 或 $0.90$ 钓走！",
      "**「方差区间大左小右」**：卡方下标越小值越大，放左端分母才让左端点更小。",
      "**「区间在跑，真值不动」**：95% 是随机区间盖住真值的概率，不是参数落入死区间的概率。"
    ],
    sop: [
      "**① 判方差是否已知**：读题先找总体方差 $\\sigma^2$（或标准差 $\\sigma$）已知还是未知，别把题干给的方差 $\\sigma^2$ 忘了开方当成 $\\sigma$！",
      "**② 选枢轴量与分位点**：$\\sigma^2$ 已知选 $u_{\\alpha/2}$；$\\sigma^2$ 未知小样本选 $t_{\\alpha/2}(n-1)$（核对自由度 $n-1$）；若给 $\\Phi(x)$ 先算 $1-\\alpha/2$ 对应查找。",
      "**③ 算误差限 $\\Delta$**：$\\Delta=\\dfrac{\\sigma}{\\sqrt{n}}u_{\\alpha/2}$ 或 $\\Delta=\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1)$，务必记得除以 $\\sqrt{n}$。",
      "**④ 写区间并自查**：写出 $(\\bar{x}-\\Delta,\\;\\bar{x}+\\Delta)$，确认左端点小于右端点且端点中不含未知参数。"
    ],
    examples: [
      {
        stem: "设总体 $X\\sim N(\\mu,\\sigma^2)$，$\\sigma^2$ 已知，$X_1,\\dots,X_n$ 是来自该总体的简单随机样本。已知 $\\Phi(1.96)=0.975,\\;\\Phi(1.28)=0.9$，则 $\\mu$ 的置信水平为 $0.95$ 的双侧置信区间为（　）。（卷 7 单选 5 真题，4 分）",
        hint: "先由 $1-\\alpha=0.95$ 算出 $1-\\frac{\\alpha}{2}=0.975$，再对比题干给出的两个 $\\Phi$ 值排除干扰！",
        steps: [
          "**第 1 步：判方差与枢轴量。** $\\sigma^2$ 已知，选枢轴量 $U=\\dfrac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}}\\sim N(0,1)$。",
          "**第 2 步：由 $\\Phi$ 换算 $u_{\\alpha/2}$。** 置信水平 $1-\\alpha=0.95\\implies \\alpha=0.05\\implies \\dfrac{\\alpha}{2}=0.025$。因 $\\Phi(u_{\\alpha/2})=1-\\dfrac{\\alpha}{2}=0.975$，对照已知 $\\Phi(1.96)=0.975$，锁定 $u_{0.025}=1.96$（$\\Phi(1.28)=0.9$ 对应 $u_{0.10}$，是干扰项）。",
          "**第 3 步：写出置信区间。** 误差限 $\\Delta=1.96\\dfrac{\\sigma}{\\sqrt{n}}$，故 $95\\%$ 双侧置信区间为 $\\left(\\bar{X}-1.96\\dfrac{\\sigma}{\\sqrt{n}},\\;\\bar{X}+1.96\\dfrac{\\sigma}{\\sqrt{n}}\\right)$。"
        ],
        solution: "由 $\\Phi(u_{0.025})=0.975$ 得 $u_{0.025}=1.96$，区间为 $\\left(\\bar{X}-1.96\\dfrac{\\sigma}{\\sqrt{n}},\\;\\bar{X}+1.96\\dfrac{\\sigma}{\\sqrt{n}}\\right)$。",
        answer: "$\\left(\\bar{X}-1.96\\dfrac{\\sigma}{\\sqrt{n}},\\;\\bar{X}+1.96\\dfrac{\\sigma}{\\sqrt{n}}\\right)$"
      },
      {
        stem: "总体 $X\\sim N(\\mu,\\sigma^2)$，$\\sigma^2$ 未知，$X_1,\\dots,X_n$ 为样本，则参数 $\\mu$ 的置信水平为 $1-\\alpha$ 的双侧置信区间为 ______（可选用分位点 $u_{\\alpha/2},\\;t_{\\alpha/2}(n-1)$）。（本校练习题填空 27）",
        hint: "看到「$\\sigma^2$ 未知」，立刻划掉 $u_{\\alpha/2}$，改用 $S$ 和 $t_{\\alpha/2}(n-1)$。",
        steps: [
          "**第 1 步：判方差排干扰。** $\\sigma^2$ 未知，必须用样本标准差 $S$ 替换 $\\sigma$，故排除 $u_{\\alpha/2}$，选用 $t_{\\alpha/2}(n-1)$。",
          "**第 2 步：写枢轴量并反解。** 由 $t=\\dfrac{\\bar{X}-\\mu}{S/\\sqrt{n}}\\sim t(n-1)$ 及 $P\\{|t|\\le t_{\\alpha/2}(n-1)\\}=1-\\alpha$，反解得：$$\\bar{X}-\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1)\\le \\mu\\le \\bar{X}+\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1).$$",
          "**第 3 步：写规范区间。** $\\left(\\bar{X}-\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1),\\;\\bar{X}+\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1)\\right)$。"
        ],
        solution: "$\\sigma^2$ 未知用 $t(n-1)$ 枢轴量，得 $\\left(\\bar{X}-\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1),\\;\\bar{X}+\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1)\\right)$。",
        answer: "$\\left(\\bar{X}-\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1),\\;\\bar{X}+\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1)\\right)$"
      },
      {
        stem: "【数值实战 · 衔接第 8 章母题】(1) 锂电池寿命 $X\\sim N(\\mu,185^2)$，抽测 $n=25$ 只得 $\\bar{x}=1585$，求 $\\mu$ 的 $95\\%$ 置信区间（$u_{0.025}=1.96$）；<br>(2) 矿砂镍含量 $X\\sim N(\\mu,\\sigma^2)$（参数均未知），抽测 $n=4$ 得 $\\bar{x}=3.252$，样本修正标准差 $s=0.013$，求 $\\mu$ 的 $99\\%$ 置信区间（$t_{0.005}(3)=5.8409$）。",
        hint: "(1) $\\sigma=185$ 已知用 $U$；(2) $\\sigma^2$ 未知用 $t(3)$。",
        steps: [
          "**第 1 步：算 (1) 的标准误与误差限。** $\\sigma=185$ 已知，$\\dfrac{\\sigma}{\\sqrt{n}}=\\dfrac{185}{\\sqrt{25}}=37$，$\\Delta=1.96\\times 37=72.52$。",
          "**第 2 步：写 (1) 的 $95\\%$ 置信区间。** $(1585-72.52,\\;1585+72.52)=(1512.48,\\;1657.52)$。（观察：旧均值 $1500$ 不在区间内，与 8.2 节双侧检验拒绝 $H_0:\\mu=1500$ 完全呼应！）",
          "**第 3 步：算 (2) 的误差限。** $\\sigma^2$ 未知，自由度 $n-1=3$，$\\dfrac{s}{\\sqrt{n}}=\\dfrac{0.013}{2}=0.0065$，$\\Delta=5.8409\\times 0.0065\\approx 0.0380$。",
          "**第 4 步：写 (2) 的 $99\\%$ 置信区间。** $(3.252-0.0380,\\;3.252+0.0380)=(3.2140,\\;3.2900)$。（$3.25$ 落在区间内，与 8.2 节接受 $H_0:\\mu=3.25$ 呼应！）"
        ],
        solution: "(1) $(1512.48,\\;1657.52)$；(2) $(3.2140,\\;3.2900)$。",
        answer: "(1) $(1512.48, 1657.52)$；(2) $(3.2140, 3.2900)$"
      }
    ],
    pitfalls: [
      "**双侧区间误查 $u_\\alpha$**：95% 双侧置信区间是 $\\alpha=0.05$，必须查 **$u_{0.025}=1.96$**（$\\Phi=0.975$），千万别查 $u_{0.05}=1.645$！",
      "**$\\sigma$ 与 $S$、$u$ 与 $t$ 乱配对**：小样本下 $\\sigma$ 只能配 $u_{\\alpha/2}$，$S$ 只能配 $t_{\\alpha/2}(n-1)$，出现 $\\frac{\\sigma}{\\sqrt{n}}t_{\\alpha/2}(n-1)$ 一律判错。",
      "**自由度写成 $n$ 或漏除以 $\\sqrt{n}$**：$t$ 分布和方差卡方分布（$\\mu$ 未知）自由度都是 $n-1$；标准误分母必带 $\\sqrt{n}$。",
      "**把方差 $\\sigma^2$ 直接当 $\\sigma$ 代入**：若题干写 $N(\\mu,16)$，则 $\\sigma=4$ 不是 $16$！",
      "**方差置信区间左右分母写反**：因 $\\chi^2_{\\alpha/2}(n-1)>\\chi^2_{1-\\alpha/2}(n-1)$，大的分位点在左端分母、小的在右端分母。"
    ],
    quiz: [
      {
        q: "总体 $X\\sim N(\\mu,\\sigma^2)$，$\\sigma^2$ 已知，$X_1,\\dots,X_n$ 为样本，已知 $\\Phi(1.96)=0.975,\\;\\Phi(1.645)=0.95$，则 $\\mu$ 的 $95\\%$ 双侧置信区间为（　）。",
        type: "single",
        options: [
          "$\\left(\\bar{X}-1.96\\dfrac{\\sigma}{\\sqrt{n}},\\;\\bar{X}+1.96\\dfrac{\\sigma}{\\sqrt{n}}\\right)$",
          "$\\left(\\bar{X}-1.645\\dfrac{\\sigma}{\\sqrt{n}},\\;\\bar{X}+1.645\\dfrac{\\sigma}{\\sqrt{n}}\\right)$",
          "$\\left(\\bar{X}-1.96\\dfrac{\\sigma^2}{\\sqrt{n}},\\;\\bar{X}+1.96\\dfrac{\\sigma^2}{\\sqrt{n}}\\right)$",
          "$\\left(\\bar{X}-1.96\\dfrac{\\sigma}{n},\\;\\bar{X}+1.96\\dfrac{\\sigma}{n}\\right)$"
        ],
        answer: "A",
        explain: "$1-\\alpha=0.95\\implies 1-\\frac{\\alpha}{2}=0.975\\implies u_{0.025}=1.96$，标准误为 $\\sigma/\\sqrt{n}$。",
        kind: "正态均值区间估计"
      },
      {
        q: "设总体 $X\\sim N(\\mu,\\sigma^2)$ 且 $\\sigma^2$ 未知，用样本标准差 $S$ 构造 $\\mu$ 的置信区间时，枢轴量 $\\dfrac{\\bar{X}-\\mu}{S/\\sqrt{n}}$ 服从自由度为 ______ 的 $t$ 分布。",
        type: "fill",
        answer: "n-1",
        explain: "$\\sigma^2$ 未知用 $S$ 替换 $\\sigma$，枢轴量服从 $t(n-1)$ 分布，自由度为 $n-1$。",
        kind: "t 枢轴量自由度"
      },
      {
        q: "对于某次抽样算出的 95% 置信区间 $(11.2, 12.8)$，可以理解为「总体均值 $\\mu$ 有 95% 的概率落在这个固定区间 $(11.2,12.8)$ 内」。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "B",
        explain: "$\\mu$ 是固定常数，不是随机变量；正确解释是重复抽样构造的大量区间中约有 95% 会包含真值 $\\mu$。",
        kind: "置信水平含义"
      },
      {
        q: "在样本容量 $n$ 固定时，对正态总体均值 $\\mu$（$\\sigma^2$ 已知）的置信区间，若将置信水平从 $95\\%$ 提高到 $99\\%$，则置信区间的长度会（　）。",
        type: "single",
        options: [
          "变短",
          "变长",
          "不变",
          "不确定"
        ],
        answer: "B",
        explain: "$L=2\\frac{\\sigma}{\\sqrt{n}}u_{\\alpha/2}$，置信度从 95% 升到 99%，$u_{\\alpha/2}$ 从 $1.96$ 增至 $2.576$，故区间变长。",
        kind: "置信度与区间长度"
      },
      {
        q: "设 $X\\sim N(\\mu,\\sigma^2)$（$\\mu,\\sigma^2$ 均未知），样本容量 $n=16$，$\\bar{x}=20$，$s=4$，取 $t_{0.025}(15)=2.131$，则 $\\mu$ 的 $95\\%$ 置信区间上限为 ______。",
        type: "fill",
        answer: "22.131",
        explain: "$\\Delta=2.131\\times\\dfrac{4}{\\sqrt{16}}=2.131$，上限为 $20+2.131=22.131$。",
        kind: "t 区间数值计算"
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
    heat: "🧭",
    tier: "none",
    badgeLabel: "未见真题",
    freq: 0,
    chapter: "ch7",
    hasCourseware: false,
    lowFreqNote: true,
    filled: true,
    intuition: [
      "**本节 = 7.3 节的「双总体升级版」：** 手头有两组**相互独立**的正态样本（如 A、B 两种化肥处理的作物产量），想估计它们的**均值差 $\\mu_1-\\mu_2$** 或**方差比 $\\sigma_1^2/\\sigma_2^2$**。",
      "**均值差完全照搬 7.3：** 只是把单样本方差 $\\sigma^2/n$ 换成两个独立样本的方差之和 $\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}$；若两总体方差未知但相等，用**合并样本方差 $S_w^2$**，自由度相加为 $n_1+n_2-2$。",
      "**方差比用 $F$ 分布：** 用 $F=\\dfrac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}\\sim F(n_1-1,n_2-1)$ 反解，记住用 $F$ 倒数性质把右端化成好查表的上分位点。",
      "**复习定位：** 本节无本校课件，在历年期末卷与综合练习题中均**未见真题**；掌握下面精简框架表即可速通，不必耗费过多精力。"
    ],
    triggers: [
      {
        kw: "两独立正态总体，$\\sigma_1^2,\\sigma_2^2$ 已知，求均值差 $\\mu_1-\\mu_2$ 的置信区间",
        action: "用 $U$ 枢轴量，标准误为 $\\sqrt{\\frac{\\sigma_1^2}{n_1}+\\frac{\\sigma_2^2}{n_2}}$",
        formula: "$(\\bar{X}-\\bar{Y})\\pm u_{\\alpha/2}\\sqrt{\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}}$"
      },
      {
        kw: "两独立正态总体，$\\sigma_1^2=\\sigma_2^2=\\sigma^2$ 未知，求均值差 $\\mu_1-\\mu_2$ 的置信区间",
        action: "先算合并方差 $S_w^2$，再用自由度为 $n_1+n_2-2$ 的 $t$ 分位点",
        formula: "$(\\bar{X}-\\bar{Y})\\pm t_{\\alpha/2}(n_1+n_2-2)\\,S_w\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}$"
      },
      {
        kw: "两独立正态总体，求方差比 $\\sigma_1^2/\\sigma_2^2$ 的置信区间",
        action: "用 $F(n_1-1,n_2-1)$ 枢轴量，右端用倒数性质把 $1/F_{1-\\alpha/2}$ 换成 $F_{\\alpha/2}(n_2-1,n_1-1)$",
        formula: "$\\left(\\dfrac{S_1^2}{S_2^2}\\cdot\\dfrac{1}{F_{\\alpha/2}(n_1-1,n_2-1)},\\;\\dfrac{S_1^2}{S_2^2}\\cdot F_{\\alpha/2}(n_2-1,n_1-1)\\right)$"
      }
    ],
    definition: "<b>说明：</b>无本校课件，按教材目录精简补全（未见真题）。<br>设两独立正态总体 $X\\sim N(\\mu_1,\\sigma_1^2)$ 与 $Y\\sim N(\\mu_2,\\sigma_2^2)$，独立样本容量分别为 $n_1,n_2$，样本均值 $\\bar{X},\\bar{Y}$，样本方差 $S_1^2,S_2^2$，<b>合并样本方差</b>定义为 $S_w^2=\\dfrac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}$。<br>均值差 $\\mu_1-\\mu_2$ 按方差已知 / 未知相等 / 未知大样本分别用 $U$、$t(n_1+n_2-2)$、近似 $U$ 枢轴量；方差比 $\\sigma_1^2/\\sigma_2^2$ 用 $F(n_1-1,n_2-1)$ 枢轴量。",
    formulas: [
      {
        tex: "$U=\\dfrac{(\\bar{X}-\\bar{Y})-(\\mu_1-\\mu_2)}{\\sqrt{\\frac{\\sigma_1^2}{n_1}+\\frac{\\sigma_2^2}{n_2}}}\\sim N(0,1)\\implies (\\bar{X}-\\bar{Y})\\pm u_{\\alpha/2}\\sqrt{\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}}$",
        pre: "均值差 $\\mu_1-\\mu_2$ 置信区间（$\\sigma_1^2,\\sigma_2^2$ 已知）",
        note: "若 $\\sigma_1^2,\\sigma_2^2$ 未知且两样本均为大样本，把 $\\sigma_1^2,\\sigma_2^2$ 换为 $S_1^2,S_2^2$ 即得近似置信区间。"
      },
      {
        tex: "$S_w^2=\\dfrac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2},\\qquad (\\bar{X}-\\bar{Y})\\pm t_{\\alpha/2}(n_1+n_2-2)\\,S_w\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}$",
        pre: "均值差 $\\mu_1-\\mu_2$ 置信区间（$\\sigma_1^2=\\sigma_2^2$ 未知）",
        note: "自由度为两个样本自由度之和 $(n_1-1)+(n_2-1)=n_1+n_2-2$。"
      },
      {
        tex: "$F=\\dfrac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}\\sim F(n_1-1,n_2-1)\\implies \\left(\\dfrac{S_1^2}{S_2^2}\\cdot\\dfrac{1}{F_{\\alpha/2}(n_1-1,n_2-1)},\\;\\dfrac{S_1^2}{S_2^2}\\cdot F_{\\alpha/2}(n_2-1,n_1-1)\\right)$",
        pre: "方差比 $\\sigma_1^2/\\sigma_2^2$ 置信区间（$\\mu_1,\\mu_2$ 未知）",
        note: "右端利用了 $F$ 分布倒数性质 $\\dfrac{1}{F_{1-\\alpha/2}(n_1-1,n_2-1)}=F_{\\alpha/2}(n_2-1,n_1-1)$（自由度交换！）。"
      }
    ],
    mnemonics: [
      "**「独立才能方差相加，同方差用合并 $S_w^2$」**。",
      "**「均值差自由度 $n_1+n_2-2$，方差比用 $F(n_1-1,n_2-1)$」**。"
    ],
    sop: [
      "**① 确认目标**：求均值差 $\\mu_1-\\mu_2$ 还是方差比 $\\sigma_1^2/\\sigma_2^2$。",
      "**② 选枢轴量**：均值差看方差（已知→$U$；未知且相等→$t(n_1+n_2-2)$ 配 $S_w$；大样本→近似 $U$）；方差比一律用 $F(n_1-1,n_2-1)$。",
      "**③ 代数写区间**：检查自由度顺序，方差比右端用倒数性质交换自由度再查表。"
    ],
    examples: [
      {
        stem: "设两独立正态总体方差相等但未知，样本容量分别为 $n_1=10,\\;n_2=12$，算得 $\\bar{x}=50,\\;\\bar{y}=46,\\;s_1^2=9,\\;s_2^2=11$，取 $t_{0.025}(20)=2.086$，求 $\\mu_1-\\mu_2$ 的 $95\\%$ 置信区间。",
        hint: "先算合并方差 $S_w^2$，自由度 $10+12-2=20$。",
        steps: [
          "**第 1 步：算合并方差 $S_w^2$。** $s_w^2=\\dfrac{(10-1)\\times 9+(12-1)\\times 11}{10+12-2}=\\dfrac{81+121}{20}=\\dfrac{202}{20}=10.1$，故 $s_w=\\sqrt{10.1}\\approx 3.178$。",
          "**第 2 步：算误差限 $\\Delta$。** $\\sqrt{\\dfrac{1}{10}+\\dfrac{1}{12}}=\\sqrt{\\dfrac{11}{60}}\\approx 0.4282$，$\\Delta=2.086\\times 3.178\\times 0.4282\\approx 2.838$。",
          "**第 3 步：写区间。** $\\bar{x}-\\bar{y}=4$，故 $95\\%$ 置信区间为 $(4-2.838,\\;4+2.838)=(1.162,\\;6.838)$。"
        ],
        solution: "合并方差 $s_w^2=10.1$，误差限约 $2.838$，置信区间约为 $(1.162, 6.838)$。",
        answer: "$(1.162,\\;6.838)$"
      }
    ],
    pitfalls: [
      "**合并方差自由度错写成 $n_1+n_2$**：应为 $(n_1-1)+(n_2-1)=n_1+n_2-2$。",
      "**$F$ 分布倒数性质忘记交换自由度**：$\\dfrac{1}{F_{1-\\alpha/2}(n_1-1,n_2-1)}=F_{\\alpha/2}(n_2-1,n_1-1)$，两自由度位置必须互换。"
    ],
    quiz: [
      {
        q: "两独立正态总体方差相等且未知，样本容量分别为 $n_1=8,\\;n_2=12$，求 $\\mu_1-\\mu_2$ 置信区间所用 $t$ 分布的自由度为 ______。",
        type: "fill",
        answer: "18",
        explain: "自由度为 $n_1+n_2-2=8+12-2=18$。",
        kind: "双总体 t 自由度"
      },
      {
        q: "求两独立正态总体方差比 $\\sigma_1^2/\\sigma_2^2$ 的置信区间应选用的枢轴量分布为（　）。",
        type: "single",
        options: [
          "$N(0,1)$",
          "$t(n_1+n_2-2)$",
          "$F(n_1-1,n_2-1)$",
          "$\\chi^2(n_1+n_2-2)$"
        ],
        answer: "C",
        explain: "$F=\\dfrac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}\\sim F(n_1-1,n_2-1)$。",
        kind: "方差比枢轴量"
      },
      {
        q: "两总体均值差置信区间公式能直接相加 $\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}$，前提是两个样本相互独立。",
        type: "judge",
        options: [
          "√（正确）",
          "×（错误）"
        ],
        answer: "A",
        explain: "只有两样本独立，$D(\\bar{X}-\\bar{Y})=D(\\bar{X})+D(\\bar{Y})=\\frac{\\sigma_1^2}{n_1}+\\frac{\\sigma_2^2}{n_2}$ 才成立。",
        kind: "独立性前提"
      }
    ],
    examIds: []
  };
})();
