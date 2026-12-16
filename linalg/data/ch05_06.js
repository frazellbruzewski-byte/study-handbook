/* ============================================================
   data/ch05_06.js — 第 5 章（特征值与相似矩阵）+ 第 6 章（内积与二次型）
   严格遵循 _work/DESIGN.md Schema 与 String.raw 防转义红线
   ============================================================ */
(function (global) {
  'use strict';

  var ch05 = {
    id: 'ch05',
    order: 5,
    num: '第 5 章',
    title: '特征值与相似矩阵',
    avgScore: 9.3,
    scoreRange: '6~14 分',
    priority: 'hot',
    tagline: '选填 6/6 卷必考 + 23-24 新增 10 分大题，更是第 6 章压轴大题的前置核心引擎',
    examSummary: String.raw`根据河南农业大学 6 套历年期末真题统计，本章直接命题占 6~14 分（六卷均分 9.3 分），但真实战略含金量远超 20 分：① 23-24 第一学期最新期末卷单设 1 道 10 分计算大题（四.3），直接考查求特征值、特征向量及判断能否相似对角化；② 第 6 章 6/6 卷 100% 必考的 10~12 分“正交变换化三元二次型”压轴大题，前 60% 核心运算全靠本章求特征值与特征向量；③ 6/6 卷选填 100% 必考 2~3 题（4~6 分），聚焦套壳映射、相似不变量与可对角化条件。`,
    floorChecklist: [
      { text: String.raw`必拿分项 1（选填稳拿 4~6 分）：背熟特征值“套壳映射表”（$\lambda \mapsto f(\lambda), \lambda^{-1}, |A|\lambda^{-1}, k\lambda$）与相似不变量“迹相等 + 行列式相等”，选填 30 秒秒出`, must: true },
      { text: String.raw`必拿分项 2（直接 + 跨章狂揽 16+ 分）：吃透“凑公因式求 $|\lambda E - A| = 0$ → 只做初等行变换解 $(\lambda_i E - A)x = 0$（必写 $k \neq 0$）→ 迹之和与行列式之积 10 秒验算”流水线`, must: true },
      { text: String.raw`必拿分项 3（大题拿满 10 分）：掌握“单根直接过、$k$ 重根查 $n - R(\lambda_i E - A) = k$”判定能否相似对角化，并按列顺序与特征值一一对齐拼出 $P$ 与 $\Lambda$`, must: true },
      { text: String.raw`冲刺提分项（再抢 2~3 分）：掌握由特征值与特征向量反求原矩阵 $A = P\Lambda P^{-1}$，以及分清“等价、相似、合同”三者关系`, must: false }
    ],
    intuitionHtml: String.raw`<p>别被“特征多项式”“相似变换”这些名词吓退，4 句大白话 1 分钟打通整章直觉（符号约定：单位矩阵统一记作 $E$，部分试卷印作 $I$；矩阵的秩记作 $R(A)$，本校课件常写作 $r(A)$；矩阵的迹记作 $\mathrm{tr}(A)$，课件也写作 $\mathrm{Tr}(A)$；特征方程统一记作 $|\lambda E - A| = 0$，若个别题写作 $|A - \lambda E| = 0$，所求特征值完全相同）：</p>
<table>
  <thead>
    <tr><th>核心术语</th><th>一句话大白话翻译</th><th>考场必背核心式 / 铁律</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>特征向量 $\xi$</strong></td>
      <td>矩阵 $A$ 乘在普通向量上通常会又转又拉；<strong>特征向量</strong>就是那些<strong>“被 $A$ 作用后方向不变（顶多反向），只会被拉长或缩短的特殊方向”</strong>。</td>
      <td><strong>铁律：零向量 $0$ 绝不能当特征向量！</strong>必须满足 $\xi \neq 0$。</td>
    </tr>
    <tr>
      <td><strong>特征值 $\lambda$</strong></td>
      <td>上面那个特殊方向被矩阵 $A$ 作用后的<strong>缩放倍数</strong>（$\lambda \gt 1$ 拉长，$0 \lt \lambda \lt 1$ 缩短，$\lambda \lt 0$ 反向伸缩，$\lambda = 0$ 压扁成零）。</td>
      <td>核心定义式：$A\xi = \lambda\xi\ (\xi \neq 0)$，等价于 $(\lambda E - A)\xi = 0$ 有非零解。</td>
    </tr>
    <tr>
      <td><strong>相似矩阵 $A \sim B$</strong></td>
      <td>存在可逆矩阵 $P$ 使 $P^{-1}AP = B$。大白话：<strong>$A$ 和 $B$ 是同一个线性变换，只是换了一套坐标系去看它</strong>（$P$ 是新旧坐标系的翻译官）。</td>
      <td>本质是同一个变换，所以“体检指标”（秩、迹、行列式、特征值）<strong>全部一模一样</strong>！</td>
    </tr>
    <tr>
      <td><strong>相似对角化 $P^{-1}AP = \Lambda$</strong></td>
      <td>挑出由特征向量组成的<strong>“最爽坐标系”</strong>，把复杂方阵 $A$ 变成<strong>只有主对角线有数、其余全是 $0$</strong> 的对角阵 $\Lambda = \mathrm{diag}(\lambda_1, \dots, \lambda_n)$。</td>
      <td>$\Lambda$ 主对角线是特征值，$P$ 每列是对应特征向量；高次幂 $A^{100} = P\Lambda^{100}P^{-1}$ 瞬间变小学生算术！</td>
    </tr>
  </tbody>
</table>
<blockquote><strong>整章计算的唯一起点</strong>：把定义式 $A\xi = \lambda\xi$ 移项成 $(\lambda E - A)\xi = 0$。因为特征向量要求 $\xi \neq 0$（齐次方程组有非零解），由第 4 章立刻推出系数行列式必须为 $0$，即 <strong>$|\lambda E - A| = 0$</strong>！先解它拿 $\lambda$，再代回去解齐次方程拿 $\xi$，整章主线就这么简单。</blockquote>`,
    sections: [
      {
        id: 'c5-1',
        code: '5.1',
        title: '凑因式求 2/3 阶特征值与特征向量',
        tag: 'hot',
        scoreHint: '23-24 10 分大题 & 第 6 章压轴引擎',
        labId: 'eigen',
        trigger: String.raw`题干出现“求矩阵 $A$ 的特征值与特征向量”，或作为相似对角化、第 6 章正交变换化三元二次型的核心前置步骤。`,
        steps: [
          {
            title: '第 1 步：列特征方程并凑公因式因式分解',
            body: String.raw`把矩阵 $A$ 主对角线每个元素前面加上“$\lambda -$”，非对角线元素全部变号，写出 $|\lambda E - A| = 0$：
• 2 阶：直接按主对角乘积减副对角乘积展开，十字相乘求根。
• 3 阶保命绝招（切忌硬展成三次多项式！）：先观察行或列，用一次行/列加减凑出公因式 $(\lambda - c)$ 和 $0$：
  1. 若每行（或每列）元素和相等，把其余列全加到第 1 列（$c_1 + c_2 + c_3$），第 1 列立刻全是同一个 $(\lambda - c)$，提出公因式后再把其余行消出 $0$；
  2. 若某两行（或某两列）长得像，直接两行相减（或相加），造出一个 $0$ 和两个相同的 $(\lambda - c)$，提公因式后按该行/列展开降成 2 阶！`
          },
          {
            title: '第 2 步：10 秒“迹 + 行列式”双检特征值',
            body: String.raw`解出全部 $n$ 个特征值 $\lambda_1, \lambda_2, \dots, \lambda_n$（有重根按重数写齐，如二重根写两遍）后，立刻口算双检：
• 查迹之和：$\lambda_1 + \lambda_2 + \dots + \lambda_n \stackrel{?}{=} \mathrm{tr}(A) = a_{11} + a_{22} + \dots + a_{nn}$（主对角线之和）；
• 查行列式之积：$\lambda_1 \lambda_2 \cdots \lambda_n \stackrel{?}{=} |A|$。
铁律：只要迹对不上，特征值一定算错了，立刻回头查，绝不带着错根往下白算！`
          },
          {
            title: '第 3 步：逐个代回只做初等行变换求基础解系',
            body: String.raw`对每一个互不相同的特征值 $\lambda_i$，写出系数矩阵 $(\lambda_i E - A)$，只做初等行变换化为行最简形，写出齐次方程组 $(\lambda_i E - A)x = 0$ 的基础解系：
• 单根（1 重根）必有且仅有 1 个基础解系向量 $\xi$（即化完后秩一定等于 $n - 1$，若化成满秩说明前面特征值算错或抄错号！）；
• $k$ 重根的基础解系向量个数 $s = n - R(\lambda_i E - A)$ 满足 $1 \le s \le k$。`
          },
          {
            title: '第 4 步：写全非零线性组合 + 5 秒验算',
            body: String.raw`• 基础解系只有 1 个向量 $\xi_1$ 时，全部特征向量写作：$k_1 \xi_1\ (k_1 \neq 0)$；
• 基础解系有 2 个向量 $\xi_1, \xi_2$ 时，全部特征向量写作：$k_1 \xi_1 + k_2 \xi_2$（$k_1, k_2$ 不全为 $0$）。
易错检查：把求出的每个基础解系向量 $\xi_i$ 心算乘在 $A$ 右边，检查 $A\xi_i \stackrel{?}{=} \lambda_i \xi_i$！`
          }
        ],
        demo: {
          title: '极简手算示范：3 阶行和相等矩阵求特征值与特征向量',
          body: String.raw`求三阶矩阵的特征值与特征向量：
$$A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}.$$

1. 列特征方程并凑公因式（绝不硬展开）：观察到每行之和都相等，将第 2、3 列全部加到第 1 列：
$$|\lambda E - A| = \begin{vmatrix} \lambda & -1 & -1 \\ -1 & \lambda & -1 \\ -1 & -1 & \lambda \end{vmatrix}
\overset{c_1 + c_2 + c_3}{=}
\begin{vmatrix} \lambda - 2 & -1 & -1 \\ \lambda - 2 & \lambda & -1 \\ \lambda - 2 & -1 & \lambda \end{vmatrix}
= (\lambda - 2) \begin{vmatrix} 1 & -1 & -1 \\ 1 & \lambda & -1 \\ 1 & -1 & \lambda \end{vmatrix}$$
再做 $r_2 - r_1,\ r_3 - r_1$ 直接化为上三角行列式：
$$= (\lambda - 2) \begin{vmatrix} 1 & -1 & -1 \\ 0 & \lambda + 1 & 0 \\ 0 & 0 & \lambda + 1 \end{vmatrix}
= (\lambda - 2)(\lambda + 1)^2 = 0.$$
解得 $A$ 的全部特征值为 $\lambda_1 = 2,\ \lambda_2 = \lambda_3 = -1$。

2. 10 秒双检：$\lambda_1 + \lambda_2 + \lambda_3 = 2 + (-1) + (-1) = 0 = 0 + 0 + 0 = \mathrm{tr}(A)$；$\lambda_1 \lambda_2 \lambda_3 = 2 \times (-1) \times (-1) = 2 = |A|$，全部吻合！

3. 对 $\lambda_1 = 2$ 求特征向量：构造 $(2E - A)$ 并做初等行变换化行最简形：
$$2E - A = \begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix}
\xrightarrow{r_1 \leftrightarrow r_2}
\begin{pmatrix} -1 & 2 & -1 \\ 2 & -1 & -1 \\ -1 & -1 & 2 \end{pmatrix}
\xrightarrow{-r_1}
\begin{pmatrix} 1 & -2 & 1 \\ 2 & -1 & -1 \\ -1 & -1 & 2 \end{pmatrix}
\xrightarrow{\substack{r_2 - 2r_1 \\ r_3 + r_1}}
\begin{pmatrix} 1 & -2 & 1 \\ 0 & 3 & -3 \\ 0 & -3 & 3 \end{pmatrix}
\xrightarrow{\frac{1}{3}r_2}
\begin{pmatrix} 1 & -2 & 1 \\ 0 & 1 & -1 \\ 0 & -3 & 3 \end{pmatrix}
\xrightarrow{\substack{r_3 + 3r_2 \\ r_1 + 2r_2}}
\begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \end{pmatrix}.$$
同解方程组为 $x_1 = x_3,\ x_2 = x_3$。令自由变量 $x_3 = 1$，得基础解系 $\xi_1 = (1, 1, 1)^T$。因此，对应于 $\lambda_1 = 2$ 的全部特征向量为 $k_1(1, 1, 1)^T\ (k_1 \neq 0)$。

4. 对二重根 $\lambda_2 = \lambda_3 = -1$ 求特征向量：构造 $(-E - A)$ 并化行最简形：
$$-E - A = \begin{pmatrix} -1 & -1 & -1 \\ -1 & -1 & -1 \\ -1 & -1 & -1 \end{pmatrix}
\xrightarrow{\substack{r_2 - r_1 \\ r_3 - r_1}}
\begin{pmatrix} -1 & -1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{-r_1}
\begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.$$
同解方程组为 $x_1 = -x_2 - x_3$，自由变量为 $x_2, x_3$（共 $3 - 1 = 2$ 个）。分别令 $(x_2, x_3)^T = (1, 0)^T$ 和 $(0, 1)^T$，得基础解系 $\xi_2 = (-1, 1, 0)^T,\ \xi_3 = (-1, 0, 1)^T$。因此，对应于 $\lambda_2 = \lambda_3 = -1$ 的全部特征向量为 $k_2(-1, 1, 0)^T + k_3(-1, 0, 1)^T$（$k_2, k_3$ 不全为 $0$）。

5. 心算验算：$A\xi_1 = (2, 2, 2)^T = 2\xi_1$，$A\xi_2 = (1, -1, 0)^T = -\xi_2$，$A\xi_3 = (1, 0, -1)^T = -\xi_3$，100% 正确！`
        },
        problems: [
          {
            id: 'p5-1',
            title: '母题 5.1：求 2 阶方阵的特征值与特征向量并判断对角化（23-24 最新期末 10 分大题）',
            source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 四、计算题二第 3 题（10 分；同本校课件 5.4 例 1）',
            question: String.raw`已知矩阵
$$A = \begin{pmatrix} 3 & 1 \\ 5 & -1 \end{pmatrix},$$
求矩阵 $A$ 的特征值与特征向量，并判断 $A$ 是否可以对角化。`,
            eye: String.raw`直接套用题型 5.1（求特征值与特征向量）+ 题型 5.4（单根必可对角化），这是最新期末卷单独拿出来送的 10 分！`,
            solution: String.raw`第 1 步（求特征值）【踩分点：4 分】：写出特征方程并因式分解：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 3 & -1 \\ -5 & \lambda + 1 \end{vmatrix}
= (\lambda - 3)(\lambda + 1) - (-1)\times(-5)
= \lambda^2 - 2\lambda - 8
= (\lambda - 4)(\lambda + 2) = 0.$$
解得矩阵 $A$ 的特征值为 $\lambda_1 = 4,\ \lambda_2 = -2$。

第 2 步（求 $\lambda_1 = 4$ 对应的特征向量）【踩分点：2 分】：解齐次方程组 $(4E - A)x = 0$：
$$4E - A = \begin{pmatrix} 1 & -1 \\ -5 & 5 \end{pmatrix}
\xrightarrow{r_2 + 5r_1}
\begin{pmatrix} 1 & -1 \\ 0 & 0 \end{pmatrix},$$
同解方程为 $x_1 = x_2$。取自由变量 $x_2 = 1$，得基础解系 $\xi_1 = (1, 1)^T$。
故属于特征值 $\lambda_1 = 4$ 的全部特征向量为 $k_1 (1, 1)^T$（其中 $k_1 \neq 0$）。

第 3 步（求 $\lambda_2 = -2$ 对应的特征向量）【踩分点：2 分】：解齐次方程组 $(-2E - A)x = 0$：
$$-2E - A = \begin{pmatrix} -5 & -1 \\ -5 & -1 \end{pmatrix}
\xrightarrow{\substack{r_2 - r_1 \\ -r_1}}
\begin{pmatrix} 5 & 1 \\ 0 & 0 \end{pmatrix},$$
同解方程为 $5x_1 + x_2 = 0$，即 $x_2 = -5x_1$。取自由变量 $x_1 = 1$（避免分数！），得基础解系 $\xi_2 = (1, -5)^T$。
故属于特征值 $\lambda_2 = -2$ 的全部特征向量为 $k_2 (1, -5)^T$（其中 $k_2 \neq 0$）。

第 4 步（判断能否相似对角化）【踩分点：2 分】：因为 2 阶方阵 $A$ 有 $2$ 个互不相同的特征值 $\lambda_1 = 4,\ \lambda_2 = -2$（必有 $2$ 个线性无关的特征向量），所以 $A$ 可以相似对角化。（附注：若加问“写出 $P$ 和 $\Lambda$”，直接拼 $P = \begin{pmatrix} 1 & 1 \\ 1 & -5 \end{pmatrix}$ 与 $\Lambda = \begin{pmatrix} 4 & 0 \\ 0 & -2 \end{pmatrix}$ 即可满足 $P^{-1}AP = \Lambda$。）`,
            checkTip: String.raw`① 查迹与行列式：$\lambda_1 + \lambda_2 = 4 + (-2) = 2 = 3 + (-1) = \mathrm{tr}(A)$；$\lambda_1 \lambda_2 = 4 \times (-2) = -8 = 3\times(-1) - 1\times 5 = |A|$；② 查 $A\xi = \lambda\xi$：$A\xi_1 = (4, 4)^T = 4\xi_1$，$A\xi_2 = (-2, 10)^T = -2\xi_2$，满分落袋！`
          }
        ],
        quiz: [
          {
            id: 'q-c5-1',
            type: 'single',
            stem: String.raw`设 3 阶方阵 $A$ 的全部特征值为 $2, -1, 3$，则 $A$ 的迹 $\mathrm{tr}(A)$ 与行列式 $|A|$ 分别是（　）。`,
            options: [
              String.raw`$\mathrm{tr}(A) = 4,\ |A| = -6$`,
              String.raw`$\mathrm{tr}(A) = 6,\ |A| = -6$`,
              String.raw`$\mathrm{tr}(A) = 4,\ |A| = 6$`,
              String.raw`$\mathrm{tr}(A) = -6,\ |A| = 4$`
            ],
            answer: 0,
            explain: String.raw`特征值之和等于矩阵的迹：$\mathrm{tr}(A) = 2 + (-1) + 3 = 4$；特征值之积等于矩阵的行列式：$|A| = 2 \times (-1) \times 3 = -6$。考场上这两条也是验算特征值的 10 秒神器！`
          },
          {
            id: 'q-c5-2',
            type: 'judge',
            stem: String.raw`判断：零向量 $0$ 是任意 $n$ 阶方阵 $A$ 对应于任意特征值 $\lambda$ 的特征向量。`,
            options: ['正确', '错误'],
            answer: 1,
            explain: String.raw`错误！按定义，满足 $A\xi = \lambda\xi$ 的【非零向量】$\xi \neq 0$ 才叫特征向量。零向量绝不能作为特征向量，因此计算题写特征向量时必须注明 $k \neq 0$（或 $k_1, k_2$ 不全为 $0$），漏写必扣分！`
          }
        ]
      },
      {
        id: 'c5-2',
        code: '5.2',
        title: '套壳映射秒求多项式、逆与伴随特征值及矩阵方程反求',
        tag: 'hot',
        scoreHint: '6/6 卷选填 100% 必考（4~6 分）',
        trigger: String.raw`已知 $A$ 的特征值，求多项式 $f(A)$、逆矩阵 $A^{-1}$、伴随矩阵 $A^*$ 或其组合（如 $A^* + 3A - 2E$）的特征值或行列式；或已知方阵满足矩阵方程（如 $A^2 = E$ 或 $A^2 - 5A + 6E = O$）求特征值。`,
        steps: [
          {
            title: '第 1 步：正向“套壳映射表”（A 套什么壳，λ 就套什么壳）',
            body: String.raw`设 $A$ 的特征值为 $\lambda$（对应特征向量 $\xi$），除 $A^T$ 外，对应特征向量全部保持为同一个 $\xi$：
• $kA \longmapsto k\lambda$（任意常数 $k$ 均成立）
• $A^m \longmapsto \lambda^m$（$m$ 为正整数，如 $A^2 \mapsto \lambda^2,\ A^3 \mapsto \lambda^3$）
• $f(A) = a_m A^m + \dots + a_1 A + a_0 E \longmapsto f(\lambda) = a_m \lambda^m + \dots + a_1 \lambda + a_0$（关键：常数项 $a_0 E$ 套壳后变成 $a_0$，别漏掉！）
• $A^{-1} \longmapsto \lambda^{-1} = \frac{1}{\lambda}$（须 $A$ 可逆，即所有 $\lambda \neq 0$）
• $A^* \longmapsto |A|\lambda^{-1} = \frac{|A|}{\lambda}$（须 $A$ 可逆；先用 $|A| = \prod \lambda_i$ 算出 $|A|$！）
• $A^T \longmapsto \lambda$（特征值完全不变，但特征向量一般会改变）`
          },
          {
            title: '第 2 步：求新矩阵行列式 $|g(A)|$ 直接连乘',
            body: String.raw`把 $A$ 的每一个特征值 $\lambda_1, \dots, \lambda_n$ 依次代入套壳公式，算出新矩阵的全部 $n$ 个特征值 $\mu_1, \dots, \mu_n$，最后把它们全部相乘：
$$|g(A)| = \mu_1 \mu_2 \cdots \mu_n.$$`
          },
          {
            title: '第 3 步：由矩阵方程 $f(A) = O$ 反求特征值（直接换字母）',
            body: String.raw`直接把矩阵方程里的 $A$ 替换成数字 $\lambda$、把单位矩阵 $E$ 替换成数字 $1$、把零矩阵 $O$ 替换成数字 $0$，解普通代数方程 $f(\lambda) = 0$，方程的根就是 $A$ 特征值的全部可能取值（注意填空用词必须是“或”，不能说“和”）。`
          }
        ],
        demo: {
          title: '极简手算示范：求伴随与多项式组合的行列式（本校课件 5-2 例 2）',
          body: String.raw`设三阶方阵 $A$ 的特征值为 $1, -1, 2$，求 $|A^* + 3A - 2E|$。

1. 先算 $|A|$：行列式等于全部特征值之积：$|A| = 1 \times (-1) \times 2 = -2 \neq 0$，故 $A$ 可逆，可用 $A^* \mapsto \frac{|A|}{\lambda}$。
2. 套壳写出新特征值公式：$A^* + 3A - 2E$ 对应的特征值映射公式为：
$$\mu(\lambda) = \frac{|A|}{\lambda} + 3\lambda - 2 = -\frac{2}{\lambda} + 3\lambda - 2.$$
3. 依次代入 $\lambda = 1, -1, 2$：
• 当 $\lambda_1 = 1$ 时，$\mu_1 = -\frac{2}{1} + 3(1) - 2 = -1$；
• 当 $\lambda_2 = -1$ 时，$\mu_2 = -\frac{2}{-1} + 3(-1) - 2 = -3$；
• 当 $\lambda_3 = 2$ 时，$\mu_3 = -\frac{2}{2} + 3(2) - 2 = 3$。
4. 连乘出答案：$|A^* + 3A - 2E| = \mu_1 \mu_2 \mu_3 = (-1) \times (-3) \times 3 = 9$。`
        },
        problems: [
          {
            id: 'p5-2',
            title: '母题 5.2：特征值“套壳映射”与矩阵方程反求特征值（23-24 选填双杀 + 校练习题）',
            source: '23-24 第一学期期末一.8（同第 10 次作业 5.2-2）、二.7（各 2 分）；线性代数练习题二.10（2 分）',
            question: String.raw`(1) 若 $A^2 = E$，则 $A$ 的特征值是 ______。
(2) 已知 $3$ 是方阵 $A$ 的一个特征值，则 $A^2 + A - E$ 必有特征值（　）。
    (A) $2$    (B) $11$    (C) $15$    (D) $18$
(3) 设三阶方阵 $A$ 的特征值为 $1, 2, 3$，则 $|-A^* + 3A + 2E| = $ ______。`,
            eye: String.raw`全部套用题型 5.2（特征值套壳映射表 & 方程换字母法），三道题考场总共只需 40 秒！`,
            solution: String.raw`第 (1) 题解析【踩分点：2 分】：
设 $\lambda$ 是 $A$ 的任意一个特征值，$\xi \neq 0$ 为对应特征向量，则 $A\xi = \lambda\xi$。两边左乘 $A$ 得 $A^2\xi = \lambda^2\xi$；又由 $A^2 = E$ 得 $A^2\xi = E\xi = \xi$，从而 $(\lambda^2 - 1)\xi = 0$。因为 $\xi \neq 0$，必有 $\lambda^2 - 1 = 0$，解得 $\lambda = 1$ 或 $\lambda = -1$。
（速记：直接把 $A^2 = E$ 换成 $\lambda^2 = 1 \Rightarrow \lambda = 1$ 或 $-1$；注意填“$1$ 或 $-1$”，不能说同时必有 $1$ 和 $-1$，例如 $A = E$ 特征值全为 $1$！）

第 (2) 题解析【踩分点：2 分】：
直接套多项式映射 $f(A) \mapsto f(\lambda)$：把 $\lambda = 3$ 代入 $\lambda^2 + \lambda - 1$，得 $3^2 + 3 - 1 = 9 + 3 - 1 = 11$，选 (B)。

第 (3) 题解析【踩分点：2 分】：
1. 先算行列式：$|A| = 1 \times 2 \times 3 = 6 \neq 0$（故 $A$ 可逆）；
2. 套壳写出 $-A^* + 3A + 2E$ 的特征值公式：$\mu(\lambda) = -\frac{|A|}{\lambda} + 3\lambda + 2 = -\frac{6}{\lambda} + 3\lambda + 2$；
3. 依次代入 $\lambda = 1, 2, 3$：
   • $\lambda = 1 \implies \mu_1 = -6 + 3 + 2 = -1$；
   • $\lambda = 2 \implies \mu_2 = -3 + 6 + 2 = 5$；
   • $\lambda = 3 \implies \mu_3 = -2 + 9 + 2 = 9$；
4. 全部新特征值连乘：
$$|-A^* + 3A + 2E| = \mu_1 \mu_2 \mu_3 = (-1) \times 5 \times 9 = -45.$$`,
            checkTip: String.raw`选填题“特例法” 5 秒神验——对第 (3) 题直接取对角阵 $A = \mathrm{diag}(1, 2, 3)$，其伴随阵 $A^* = \mathrm{diag}(6, 3, 2)$，则 $-A^* + 3A + 2E = \mathrm{diag}(-1, 5, 9)$，行列式一眼看出等于 $-45$！`
          }
        ],
        quiz: [
          {
            id: 'q-c5-3',
            type: 'single',
            stem: String.raw`设 3 阶方阵 $A$ 的特征值为 $1, 2, -2$，$A_{ii}$ 是 $|A|$ 中元素 $a_{ii}$ 的代数余子式，则 $A_{11} + A_{22} + A_{33} =$（　）。`,
            options: [
              String.raw`$-4$`,
              String.raw`$-2$`,
              String.raw`$1$`,
              String.raw`$4$`
            ],
            answer: 0,
            explain: String.raw`核心二级结论：$A_{11} + A_{22} + A_{33}$ 恰好等于伴随矩阵的迹 $\mathrm{tr}(A^*)$！先算 $|A| = 1 \times 2 \times (-2) = -4$，再由套壳映射 $A^* \mapsto \frac{|A|}{\lambda}$ 得 $A^*$ 的三个特征值为 $\frac{-4}{1} = -4,\ \frac{-4}{2} = -2,\ \frac{-4}{-2} = 2$，相加即得 $\mathrm{tr}(A^*) = -4 + (-2) + 2 = -4$。`
          }
        ]
      },
      {
        id: 'c5-3',
        code: '5.3',
        title: '利用相似不变量反求矩阵未知参数',
        tag: 'mid',
        scoreHint: '选填高频（2~4 分）',
        trigger: String.raw`题干出现“设矩阵 $A$ 与矩阵 $B$ 相似（$A \sim B$），求未知数 $a, b$（或 $x, y$）的值”。`,
        steps: [
          {
            title: '第 1 步：先列“迹相等”方程',
            body: String.raw`因为 $A \sim B$，必有 $\mathrm{tr}(A) = \mathrm{tr}(B)$，即把 $A$ 和 $B$ 各自的主对角线元素加起来令它们相等（最省力，往往一步直接解出 1 个未知数！）。`
          },
          {
            title: '第 2 步：再列“行列式相等”方程',
            body: String.raw`因为 $A \sim B$，必有 $|A| = |B|$，分别算出两个行列式令它们相等。`
          },
          {
            title: '第 3 步：联立求解 + 极端情形补救',
            body: String.raw`2 个未知数联立上面两式通常直接秒解！若遇到 3 个未知数或其中一式恒等，再补用：
• 特征多项式相同 $|\lambda E - A| = |\lambda E - B|$（尤其当 $B$ 是对角阵时，任取 $B$ 的一个对角元 $\lambda_0$ 代入必有 $|\lambda_0 E - A| = 0$）；
• 或秩相等 $R(\lambda_0 E - A) = R(\lambda_0 E - B)$。
最后把解出的参数代回 $A$ 和 $B$，快速核对主对角线之和与行列式确实相等。`
          }
        ],
        demo: {
          title: '极简手算示范：2 阶相似矩阵反求参数（第十一次作业 5.3 第 3 题）',
          body: String.raw`已知 $A = \begin{pmatrix} 4 & a \\ 2 & b \end{pmatrix}$ 与 $B = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}$ 相似，求 $a, b$ 的值及 $A$ 的特征值。

1. 列迹相等方程：$\mathrm{tr}(A) = \mathrm{tr}(B) \implies 4 + b = 2 + (-1) = 1$，一步解得 $b = -3$。
2. 列行列式相等方程：$|A| = |B| \implies 4b - 2a = 2 \times (-1) = -2$。
3. 代入求解：将 $b = -3$ 代入得 $4 \times (-3) - 2a = -2 \implies -12 - 2a = -2 \implies 2a = -10 \implies a = -5$。
4. 秒答特征值：相似矩阵特征值完全相同，而 $B$ 是对角阵，特征值直接读主对角线为 $2, -1$，故 $A$ 的特征值也是 $2, -1$。
5. 验算：代入 $a = -5,\ b = -3$ 得 $|\lambda E - A| = \begin{vmatrix} \lambda - 4 & 5 \\ -2 & \lambda + 3 \end{vmatrix} = \lambda^2 - \lambda - 2 = (\lambda - 2)(\lambda + 1) = 0$，特征值确为 $2, -1$！`
        },
        problems: [
          {
            id: 'p5-4',
            title: '母题 5.4：利用相似不变量（迹与行列式）反求未知参数（高频选填双题）',
            source: '线性代数练习题 三.9（2 分）；第十一次作业 习题 5.3 第 2 题',
            question: String.raw`(1) 设矩阵 $A = \begin{pmatrix} 0 & 2 & -3 \\ -1 & 3 & -3 \\ 1 & -2 & a \end{pmatrix}$ 相似于矩阵 $B = \begin{pmatrix} 1 & -2 & 0 \\ 0 & b & 0 \\ 0 & 3 & 1 \end{pmatrix}$，则（　）。
    (A) $a = 3, b = 4$    (B) $a = 4, b = 5$    (C) $a = 1, b = 2$    (D) $a = 0, b = 1$
(2) 矩阵 $A = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & x \end{pmatrix}$ 与 $B = \begin{pmatrix} 2 & 0 & 0 \\ 0 & y & 0 \\ 0 & 0 & -1 \end{pmatrix}$ 相似，求 $x, y$ 的值。`,
            eye: String.raw`题干直接写明“$A$ 与 $B$ 相似，求参数”，立刻套用题型 5.3（迹相等 + 行列式相等二元联立）。`,
            solution: String.raw`第 (1) 题解析：
1. 列迹相等【踩分点：1 分】：$\mathrm{tr}(A) = \mathrm{tr}(B) \implies 0 + 3 + a = 1 + b + 1 \implies a + 3 = b + 2 \implies b = a + 1$。
2. 列行列式相等【踩分点：1 分】：
   • 先算 $|B|$（按第 1 列直接展开）：$|B| = 1 \times \begin{vmatrix} b & 0 \\ 3 & 1 \end{vmatrix} = b$；
   • 再算 $|A|$（对 $|A|$ 作 $r_3 + r_2$ 消去左下角元素）：
$$|A| = \begin{vmatrix} 0 & 2 & -3 \\ -1 & 3 & -3 \\ 1 & -2 & a \end{vmatrix}
\overset{r_3 + r_2}{=}
\begin{vmatrix} 0 & 2 & -3 \\ -1 & 3 & -3 \\ 0 & 1 & a - 3 \end{vmatrix}
= (-1)\cdot(-1)^{2+1} \begin{vmatrix} 2 & -3 \\ 1 & a - 3 \end{vmatrix}
= 2(a - 3) + 3 = 2a - 3.$$
   • 由 $|A| = |B|$ 得 $2a - 3 = b$。
3. 联立求解：将 $b = a + 1$ 代入 $2a - 3 = b$，得 $2a - 3 = a + 1 \implies a = 4$，从而 $b = 5$，选 (B)。

第 (2) 题解析：
1. 先算行列式相等（一步先出 $y$！）【踩分点：一半】：按第 1 行展开 $|A| = 2 \times \begin{vmatrix} 0 & 1 \\ 1 & x \end{vmatrix} = 2 \times (-1) = -2$；而 $B$ 是对角阵，$|B| = 2 \times y \times (-1) = -2y$。由 $|A| = |B|$ 得 $-2 = -2y \implies y = 1$。
2. 再列迹相等（一步出 $x$！）【踩分点：一半】：由 $\mathrm{tr}(A) = \mathrm{tr}(B)$ 得 $2 + 0 + x = 2 + y + (-1)$，代入 $y = 1$ 得 $2 + x = 2 \implies x = 0$。
3. 结论：$x = 0,\ y = 1$。`,
            checkTip: String.raw`把 (2) 中 $x = 0,\ y = 1$ 代回 $A$，算 $|\lambda E - A| = (\lambda - 2)(\lambda^2 - 1) = (\lambda - 2)(\lambda - 1)(\lambda + 1) = 0$，特征值恰为 $2, 1, -1$，与对角阵 $B = \mathrm{diag}(2, 1, -1)$ 完全一致且 3 个特征值互异，必然相似！`
          }
        ],
        quiz: [
          {
            id: 'q-c5-4',
            type: 'single',
            stem: String.raw`已知矩阵 $A = \begin{pmatrix} 1 & 2 \\ a & 3 \end{pmatrix}$ 与 $B = \begin{pmatrix} 5 & 0 \\ 0 & b \end{pmatrix}$ 相似，则 $a, b$ 的值分别为（　）。`,
            options: [
              String.raw`$a = 4,\ b = -1$`,
              String.raw`$a = -4,\ b = -1$`,
              String.raw`$a = 4,\ b = 1$`,
              String.raw`$a = 2,\ b = -1$`
            ],
            answer: 0,
            explain: String.raw`先用迹相等：$\mathrm{tr}(A) = 1 + 3 = 4 = 5 + b = \mathrm{tr}(B) \implies b = -1$；再用行列式相等：$|A| = 3 - 2a = 5b = -5 = |B| \implies 2a = 8 \implies a = 4$。回代验证 $|\lambda E - A| = (\lambda - 5)(\lambda + 1) = 0$，特征值恰为 $5, -1$！`
          }
        ]
      },
      {
        id: 'c5-4',
        code: '5.4',
        title: '判断能否相似对角化与构造 P、Λ',
        tag: 'hot',
        scoreHint: '大题核心 + 逆向填空（3~10 分）',
        labId: 'eigen',
        trigger: String.raw`题干出现“判断方阵 $A$ 能否相似于对角矩阵”“求可逆矩阵 $P$ 使 $P^{-1}AP$ 为对角矩阵”“将矩阵 $A$ 相似对角化”，或逆向考查“已知特征值/特征向量反求 $A$”与“重根可对角化求秩”。`,
        steps: [
          {
            title: '第 1 步：求全部特征值并双检',
            body: String.raw`按题型 5.1 求出 $n$ 阶矩阵 $A$ 的全部 $n$ 个特征值（重根按重数写齐，并用迹和行列式 10 秒双检）。`
          },
          {
            title: '第 2 步：看重数走双通道瞬间判定',
            body: String.raw`• 绿色通道（全是单根）：若 $n$ 个特征值互不相同，直接写结论：“$A$ 有 $n$ 个互异特征值，必有 $n$ 个线性无关特征向量，因此 $A$ 可以相似对角化！”
• 重根检验通道（遇到 $k$ 重根 $\lambda_0$）：构造 $(\lambda_0 E - A)$ 做初等行变换求秩 $R(\lambda_0 E - A)$，计算其线性无关特征向量个数 $n - R(\lambda_0 E - A)$：
  - 若对每一个 $k$ 重根都满足 $n - R(\lambda_0 E - A) = k$（即 $R(\lambda_0 E - A) = n - k$），说明凑满 $n$ 个线性无关特征向量，可以相似对角化！
  - 只要有任意一个 $k$ 重根出现 $n - R(\lambda_0 E - A) < k$，立刻停笔下结论：“$A$ 不能相似对角化！”`
          },
          {
            title: String.raw`第 3 步：按列拼 $P$，严格一一对齐 $\Lambda$`,
            body: String.raw`若能对角化，把求出的 $n$ 个线性无关特征向量 $\xi_1, \xi_2, \dots, \xi_n$ 按列竖着排好组成可逆矩阵：
$$P = (\xi_1, \xi_2, \dots, \xi_n), \qquad \Lambda = \begin{pmatrix} \lambda_1 & & & \\ & \lambda_2 & & \\ & & \ddots & \\ & & & \lambda_n \end{pmatrix},$$
满足 $P^{-1}AP = \Lambda$。绝对红线：$P$ 的第 $j$ 列放哪个特征向量，$\Lambda$ 主对角线第 $j$ 个位置就必须放它对应的特征值，顺序死死对应！若是已知 $P, \Lambda$ 反求原矩阵，则用 $A = P\Lambda P^{-1}$。`
          },
          {
            title: '第 4 步：10 秒不求逆验算',
            body: String.raw`千万别在考场上硬算 $P^{-1}$ 再乘 $P^{-1}AP$！直接验算等价式 $AP = P\Lambda$（逐列即验算每个 $A\xi_i = \lambda_i\xi_i$，再确认 $|P| \neq 0$ 即可）。`
          }
        ],
        demo: {
          title: '极简手算示范：3 阶含二重根对角化正例 + 一句话反例对照',
          body: String.raw`判断矩阵 $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 1 \\ 0 & 1 & 2 \end{pmatrix}$ 能否相似对角化；若能，求出可逆矩阵 $P$ 和对角矩阵 $\Lambda$，使 $P^{-1}AP = \Lambda$。

1. 求特征值：按第 1 行直接展开 $|\lambda E - A|$：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 1 & 0 & 0 \\ 0 & \lambda - 2 & -1 \\ 0 & -1 & \lambda - 2 \end{vmatrix}
= (\lambda - 1)\big[(\lambda - 2)^2 - 1\big]
= (\lambda - 1)^2(\lambda - 3) = 0.$$
得特征值 $\lambda_1 = \lambda_2 = 1$（二重根），$\lambda_3 = 3$（单根）。（查迹：$1+1+3=5=1+2+2$，查行列式：$1\times 1\times 3 = 3 = 1\times(4-1)$，通过！）

2. 检验二重根 $\lambda = 1$：
$$E - A = \begin{pmatrix} 0 & 0 & 0 \\ 0 & -1 & -1 \\ 0 & -1 & -1 \end{pmatrix}
\xrightarrow{r_1 \leftrightarrow r_2}
\begin{pmatrix} 0 & -1 & -1 \\ 0 & 0 & 0 \\ 0 & -1 & -1 \end{pmatrix}
\xrightarrow{r_3 - r_1}
\begin{pmatrix} 0 & -1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{-r_1}
\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.$$
可见 $R(E - A) = 1$，基础解系含 $3 - 1 = 2$ 个向量，恰好等于重数 $2$，故 $A$ 可以相似对角化！
同解方程为 $x_2 = -x_3$（自由变量 $x_1, x_3$），分别令 $(x_1, x_3)^T = (1, 0)^T$ 和 $(0, 1)^T$，得基础解系 $\xi_1 = (1, 0, 0)^T,\ \xi_2 = (0, -1, 1)^T$。

3. 求单根 $\lambda_3 = 3$ 的特征向量：
$$3E - A = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & -1 \\ 0 & -1 & 1 \end{pmatrix}
\xrightarrow{\substack{\frac{1}{2}r_1 \\ r_3 + r_2}}
\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \end{pmatrix},$$
得 $x_1 = 0,\ x_2 = x_3$，取自由变量 $x_3 = 1$ 得基础解系 $\xi_3 = (0, 1, 1)^T$。

4. 按顺序拼出 $P$ 与 $\Lambda$：
$$P = (\xi_1, \xi_2, \xi_3) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 1 \\ 0 & 1 & 1 \end{pmatrix}, \qquad
\Lambda = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 3 \end{pmatrix},$$
满足 $P^{-1}AP = \Lambda$。（验算：$|P| = -2 \neq 0$，且 $AP = P\Lambda$，完全正确！）

【一句话反例对照】：若改为 $\widetilde{A} = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 3 \end{pmatrix}$，特征值仍是 $1, 1, 3$，但 $E - \widetilde{A} = \begin{pmatrix} 0 & -1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -2 \end{pmatrix}$ 的秩为 $2$，基础解系只有 $3 - 2 = 1 < 2$ 个向量，立刻判死刑：不能相似对角化！`
        },
        problems: [
          {
            id: 'p5-3',
            title: '母题 5.3：3 阶含重根矩阵的相似对角化判定与求 P、Λ（作业 5.4-2 双胞胎正反对比！）',
            source: '第十一次作业 习题 5.4 第 2 题 (2)、(3) 小题（同类型大题见线性代数练习题 四.18）',
            question: String.raw`判断下列两个三阶矩阵能否相似于对角矩阵；若能相似于对角矩阵，将其相似对角化（写出相似变换矩阵 $P$ 和对角矩阵 $\Lambda$）：
$$(1)\ A = \begin{pmatrix} 1 & -3 & 3 \\ 3 & -5 & 3 \\ 6 & -6 & 4 \end{pmatrix}, \qquad
(2)\ B = \begin{pmatrix} -3 & 1 & -1 \\ -7 & 5 & -1 \\ -6 & 6 & -2 \end{pmatrix}.$$`,
            eye: String.raw`套用题型 5.1（3 阶凑公因式求特征值）+ 题型 5.4（重根检验 $n - R(\lambda_0 E - A) \stackrel{?}{=} k$）。这对“双胞胎”特征值完全相同，但一个能对角化、一个不能，顺手秒杀“特征值相同能否推出相似”的选择题！`,
            solution: String.raw`【先解 (1) 矩阵 $A$】：
1. 凑公因式求特征值【踩分点：3 分】：观察 $|\lambda E - A|$ 第 1 列和第 2 列，做 $c_1 + c_2$ 立刻凑出公因式 $(\lambda + 2)$ 与 $0$：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 1 & 3 & -3 \\ -3 & \lambda + 5 & -3 \\ -6 & 6 & \lambda - 4 \end{vmatrix}
\overset{c_1 + c_2}{=}
\begin{vmatrix} \lambda + 2 & 3 & -3 \\ \lambda + 2 & \lambda + 5 & -3 \\ 0 & 6 & \lambda - 4 \end{vmatrix}
= (\lambda + 2) \begin{vmatrix} 1 & 3 & -3 \\ 1 & \lambda + 5 & -3 \\ 0 & 6 & \lambda - 4 \end{vmatrix}$$
做 $r_2 - r_1$ 后按第 1 列展开：
$$= (\lambda + 2) \begin{vmatrix} 1 & 3 & -3 \\ 0 & \lambda + 2 & 0 \\ 0 & 6 & \lambda - 4 \end{vmatrix}
= (\lambda + 2)^2(\lambda - 4) = 0.$$
得 $A$ 的特征值为 $\lambda_1 = \lambda_2 = -2$（二重根），$\lambda_3 = 4$（单根）。

2. 检验二重根 $\lambda_1 = \lambda_2 = -2$ 并求特征向量【踩分点：3 分】：
$$-2E - A = \begin{pmatrix} -3 & 3 & -3 \\ -3 & 3 & -3 \\ -6 & 6 & -6 \end{pmatrix}
\xrightarrow{\substack{r_2 - r_1 \\ r_3 - 2r_1}}
\begin{pmatrix} -3 & 3 & -3 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{-\frac{1}{3}r_1}
\begin{pmatrix} 1 & -1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.$$
因为 $R(-2E - A) = 1$，所以 $3 - R(-2E - A) = 2$，等于重数 $2$，故 $A$ 可以相似对角化！
由同解方程 $x_1 = x_2 - x_3$，令自由变量 $(x_2, x_3)^T$ 依次取 $(1, 0)^T$ 和 $(0, 1)^T$，得基础解系：
$$\xi_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}, \qquad \xi_2 = \begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}.$$

3. 求单根 $\lambda_3 = 4$ 对应的特征向量【踩分点：2 分】：
$$4E - A = \begin{pmatrix} 3 & 3 & -3 \\ -3 & 9 & -3 \\ -6 & 6 & 0 \end{pmatrix}
\xrightarrow{\frac{1}{3}r_1}
\begin{pmatrix} 1 & 1 & -1 \\ -3 & 9 & -3 \\ -6 & 6 & 0 \end{pmatrix}
\xrightarrow{\substack{r_2 + 3r_1 \\ r_3 + 6r_1}}
\begin{pmatrix} 1 & 1 & -1 \\ 0 & 12 & -6 \\ 0 & 12 & -6 \end{pmatrix}
\xrightarrow{\substack{r_3 - r_2 \\ \frac{1}{12}r_2}}
\begin{pmatrix} 1 & 1 & -1 \\ 0 & 1 & -\frac{1}{2} \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{r_1 - r_2}
\begin{pmatrix} 1 & 0 & -\frac{1}{2} \\ 0 & 1 & -\frac{1}{2} \\ 0 & 0 & 0 \end{pmatrix}.$$
同解方程组为 $x_1 = \frac{1}{2}x_3,\ x_2 = \frac{1}{2}x_3$。取自由变量 $x_3 = 2$（消去分数！），得基础解系 $\xi_3 = (1, 1, 2)^T$。

4. 按严格对应顺序拼出 $P$ 与 $\Lambda$【踩分点：2 分】：
$$P = (\xi_1, \xi_2, \xi_3) = \begin{pmatrix} 1 & -1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 2 \end{pmatrix}, \qquad
\Lambda = \begin{pmatrix} -2 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & 4 \end{pmatrix},$$
使得 $P^{-1}AP = \Lambda$。

【再解 (2) 矩阵 $B$（反例对比！）】：
1. 同样用 $c_1 + c_2$ 凑公因式求特征值【踩分点：4 分】：
$$|\lambda E - B| = \begin{vmatrix} \lambda + 3 & -1 & 1 \\ 7 & \lambda - 5 & 1 \\ 6 & -6 & \lambda + 2 \end{vmatrix}
\overset{c_1 + c_2}{=}
\begin{vmatrix} \lambda + 2 & -1 & 1 \\ \lambda + 2 & \lambda - 5 & 1 \\ 0 & -6 & \lambda + 2 \end{vmatrix}
= (\lambda + 2) \begin{vmatrix} 1 & -1 & 1 \\ 1 & \lambda - 5 & 1 \\ 0 & -6 & \lambda + 2 \end{vmatrix}$$
做 $r_2 - r_1$ 后按第 1 列展开：
$$= (\lambda + 2) \begin{vmatrix} 1 & -1 & 1 \\ 0 & \lambda - 4 & 0 \\ 0 & -6 & \lambda + 2 \end{vmatrix}
= (\lambda + 2)^2(\lambda - 4) = 0.$$
特征值与 $A$ 一模一样：$\lambda_1 = \lambda_2 = -2,\ \lambda_3 = 4$！

2. 检验二重根 $\lambda_1 = \lambda_2 = -2$【踩分点：6 分】：
$$-2E - B = \begin{pmatrix} 1 & -1 & 1 \\ 7 & -7 & 1 \\ 6 & -6 & 0 \end{pmatrix}
\xrightarrow{\substack{r_2 - 7r_1 \\ r_3 - 6r_1}}
\begin{pmatrix} 1 & -1 & 1 \\ 0 & 0 & -6 \\ 0 & 0 & -6 \end{pmatrix}
\xrightarrow{r_3 - r_2}
\begin{pmatrix} 1 & -1 & 1 \\ 0 & 0 & -6 \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{-\frac{1}{6}r_2}
\begin{pmatrix} 1 & -1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{r_1 - r_2}
\begin{pmatrix} 1 & -1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}.$$
此时 $R(-2E - B) = 2$，基础解系只含 $3 - R(-2E - B) = 3 - 2 = 1 < 2$ 个线性无关特征向量！立刻下结论：矩阵 $B$ 不能相似对角化！（同时也证明了：$A$ 与 $B$ 特征值完全相同，但 $A$ 可对角化、$B$ 不可对角化，故 $A$ 与 $B$ 不相似！）`,
            checkTip: String.raw`① 查迹：$\mathrm{tr}(A) = 1 - 5 + 4 = 0 = -2 - 2 + 4$，$\mathrm{tr}(B) = -3 + 5 - 2 = 0 = -2 - 2 + 4$；② 查 $AP = P\Lambda$：$A\xi_1 = (-2, -2, 0)^T = -2\xi_1$，$A\xi_2 = (2, 0, -2)^T = -2\xi_2$，$A\xi_3 = (4, 4, 8)^T = 4\xi_3$，且 $|P| = 2 \neq 0$，全部通过！`
          },
          {
            id: 'p5-5',
            title: '母题 5.5：由特征值与特征向量反求矩阵 A & 可对角化与秩的逆向填空（试卷 1-A & 2-B 真题）',
            source: '线性代数试卷 1-A 二.3（3 分）；线性代数试卷 2-B 二.3（3 分）',
            question: String.raw`(1) 设 2 阶方阵 $A$ 的特征值为 $1$ 和 $2$，它们对应的特征向量分别是 $(1, 2)^T$ 和 $(1, 3)^T$，则 $A = $ ______。
(2) 设三阶矩阵 $A$ 的特征值为 $1, 2, 2$，且 $A$ 能够相似对角化，则 $R(2E - A) = $ ______。`,
            eye: String.raw`(1) 已知全部特征值和对应特征向量反求 $A$，立刻倒用 $P^{-1}AP = \Lambda \implies A = P\Lambda P^{-1}$；(2) 有 $k$ 重根且可对角化求 $R(\lambda_0 E - A)$，直接套 $n - R(\lambda_0 E - A) = k$！`,
            solution: String.raw`第 (1) 题解析【踩分点：3 分】：
1. 按一一对应顺序拼出 $P$ 与 $\Lambda$：
$$P = \begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}, \qquad \Lambda = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}.$$
2. 用 2 阶求逆口诀“主对调、副变号、除以行列式”秒求 $P^{-1}$：因为 $|P| = 1 \times 3 - 1 \times 2 = 1$，所以
$$P^{-1} = \begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}.$$
3. 由 $P^{-1}AP = \Lambda$ 两边左乘 $P$、右乘 $P^{-1}$ 得 $A = P\Lambda P^{-1}$（千万别写反成 $P^{-1}\Lambda P$！）：
$$A = \begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}
\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}
\begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}
= \begin{pmatrix} 1 & 2 \\ 2 & 6 \end{pmatrix}
\begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}
= \begin{pmatrix} -1 & 1 \\ -6 & 4 \end{pmatrix}.$$

第 (2) 题解析【踩分点：3 分】：
因为 3 阶矩阵 $A$ 可相似对角化，且 $\lambda = 2$ 是它的 $k = 2$ 重特征值，由可对角化充要条件必满足 $n - R(2E - A) = k$，即 $3 - R(2E - A) = 2$，一步解得 $R(2E - A) = 1$。`,
            checkTip: String.raw`对 (1) 直接用定义 $A\xi = \lambda\xi$ 检验：$A\begin{pmatrix} 1 \\ 2 \end{pmatrix} = \begin{pmatrix} -1 + 2 \\ -6 + 8 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix} = 1\cdot\begin{pmatrix} 1 \\ 2 \end{pmatrix}$，$A\begin{pmatrix} 1 \\ 3 \end{pmatrix} = \begin{pmatrix} -1 + 3 \\ -6 + 12 \end{pmatrix} = \begin{pmatrix} 2 \\ 6 \end{pmatrix} = 2\cdot\begin{pmatrix} 1 \\ 3 \end{pmatrix}$，天衣无缝！`
          }
        ],
        quiz: [
          {
            id: 'q-c5-5',
            type: 'single',
            stem: String.raw`设 3 阶方阵 $A$ 的特征值为 $-1, 3, 3$，且 $A$ 能相似对角化，则 $R(3E - A) =$（　）。`,
            options: [
              String.raw`$0$`,
              String.raw`$1$`,
              String.raw`$2$`,
              String.raw`$3$`
            ],
            answer: 1,
            explain: String.raw`由可相似对角化充要条件：对 $k$ 重特征值 $\lambda_0$ 必须满足 $n - R(\lambda_0 E - A) = k$。本题 $n = 3,\ k = 2$（$\lambda_0 = 3$ 为二重根），故 $3 - R(3E - A) = 2 \implies R(3E - A) = 1$。`
          },
          {
            id: 'q-c5-6',
            type: 'judge',
            stem: String.raw`判断：若两个同阶方阵 $A$ 与 $B$ 的全部特征值（含重数）完全相同，则 $A$ 与 $B$ 必然相似。`,
            options: ['正确', '错误'],
            answer: 1,
            explain: String.raw`错误！特征值相同只是相似的【必要条件】而非充分条件。例如母题 5.3 中的 $A$ 与 $B$，特征值同为 $-2, -2, 4$，但 $A$ 可相似对角化而 $B$ 不可相似对角化，故 $A$ 与 $B$ 不相似（若 $A, B$ 均为实对称矩阵或均特征值互异，则特征值相同才等价于相似）。`
          }
        ]
      }
    ],
    pitfalls: [
      {
        point: '1. 特征向量漏写非零条件 / 把零向量当特征向量',
        wrong: String.raw`写“特征向量为 $k\xi$”不加限制，或说“$0$ 是任意矩阵的特征向量”`,
        right: String.raw`单根写 $k\xi\ (k \neq 0)$；二重根写 $k_1\xi_1 + k_2\xi_2$（$k_1, k_2$ 不全为 $0$）；零向量绝不是特征向量`,
        tip: '特征向量非零解，漏写不为零必扣分'
      },
      {
        point: '2. 求 3 阶 |λE - A| 硬展成三次方程',
        wrong: String.raw`上来就用对角线法则硬乘成 $\lambda^3 - 5\lambda^2 + 8\lambda - 4 = 0$，卡死不会因式分解`,
        right: String.raw`先观察行/列，用一次行加减或列加减凑出公因式 $(\lambda - c)$ 和 $0$，提公因式降成 2 阶再展开`,
        tip: '三阶先凑公因式，硬展三次易翻车'
      },
      {
        point: '3. 相似对角化时 P 列顺序与 Λ 顺序错位',
        wrong: String.raw`$P = (\xi_1, \xi_2, \xi_3)$ 对应特征值 $2, -1, 3$，却把 $\Lambda$ 顺手写成 $\mathrm{diag}(-1, 2, 3)$`,
        right: String.raw`$P$ 的第 $j$ 列放谁的特征向量，$\Lambda$ 对角线第 $j$ 个位置就必须放谁的特征值（同位严格绑定）`,
        tip: '列排第几，根放第几，顺序锁死不串行'
      },
      {
        point: '4. 误把 P⁻¹AP = Λ 写成 PAP⁻¹ = Λ',
        wrong: String.raw`记反逆矩阵位置，导致已知 $P, \Lambda$ 反求 $A$ 时错算成 $A = P^{-1}\Lambda P$`,
        right: String.raw`牢记由 $AP = P\Lambda$ 左乘 $P^{-1}$ 得 $P^{-1}AP = \Lambda$；反求原阵是 $A = P\Lambda P^{-1}$`,
        tip: '逆在左，原在右；先记 AP = PΛ 永不错'
      },
      {
        point: '5. 遇到重根不查秩就瞎判能否对角化',
        wrong: String.raw`看到有重根就武断说“不能对角化”，或看到特征值相同就直接判两矩阵“相似”`,
        right: String.raw`对每个 $k$ 重根必须算 $n - R(\lambda_0 E - A)$：等于 $k$ 才能对角化，小于 $k$ 则不能；同特征值未必相似`,
        tip: '单根稳过，重根查秩；满 k 才对角，少一直接毙'
      },
      {
        point: '6. 误以为任意矩阵不同特征值的特征向量正交',
        wrong: String.raw`选择/判断题里看到“方阵 $A$ 不同特征值的特征向量必正交”直接打勾`,
        right: String.raw`一般方阵不同特征值的特征向量只保证线性无关（2 个时即不成比例）；只有实对称矩阵才保证必正交！`,
        tip: '一般只保无关，实对称才保正交'
      }
    ],
    cheat: {
      formulas: [
        { name: '特征方程与双检', expr: String.raw`$|\lambda E - A| = 0$；$\sum_{i=1}^n \lambda_i = \mathrm{tr}(A)$；$\prod_{i=1}^n \lambda_i = |A|$`, note: '算完特征值立刻查迹和行列式，迹不对立刻重算' },
        { name: '套壳映射表', expr: String.raw`$kA \mapsto k\lambda,\ A^m \mapsto \lambda^m,\ f(A) \mapsto f(\lambda),\ A^{-1} \mapsto \lambda^{-1},\ A^* \mapsto \frac{|A|}{\lambda},\ A^T \mapsto \lambda$`, note: String.raw`除 $A^T$ 外特征向量均不变；$|g(A)| = \prod g(\lambda_i)$` },
        { name: '相似 6 不变量', expr: String.raw`$A \sim B \implies R(A)=R(B),\ \mathrm{tr}(A)=\mathrm{tr}(B),\ |A|=|B|,\ \lambda_i\text{ 相同},\ |\lambda E-A|=|\lambda E-B|,\ \text{可逆性同}$`, note: String.raw`口诀“秩、迹、行、特、多、逆”（均必要非充分）；$B=P^{-1}AP$ 特征向量变 $P^{-1}\xi$` },
        { name: '可对角化充要条件', expr: String.raw`$n$ 阶阵 $A$ 可对角化 $\iff$ 每个 $k$ 重根满足 $n - R(\lambda_0 E - A) = k$`, note: '两大充分条件：① $n$ 个互异特征值；② 实对称阵 $A^T = A$（必可正交对角化）' },
        { name: '对角化与反求 A', expr: String.raw`$P^{-1}AP = \Lambda \iff AP = P\Lambda \iff A = P\Lambda P^{-1}$`, note: String.raw`$P = (\xi_1, \dots, \xi_n)$ 各列与 $\Lambda = \mathrm{diag}(\lambda_1, \dots, \lambda_n)$ 顺序严格对齐` }
      ],
      mantras: [
        '特征值之和等于迹，特征值之积行列式；算完特征先查迹，迹不对路莫往下。',
        String.raw`特征向量非零解，单根务必 $k \neq 0$；重根写出线组合，常数切记不全零。`,
        String.raw`列拼 $P$，根排 $\Lambda$，顺序对齐别串行；左 $P^{-1}$ 右 $P$ 夹 $A$ 走，验算只查 $AP = P\Lambda$。`,
        '见到相似求参数，一迹二行两方程；若还缺式找根代，特征多项式来救命。'
      ],
      shortcuts: [
        String.raw`三角阵与对角阵的特征值就是主对角线元素，一秒都不必算！`,
        String.raw`可逆与 $0$ 特征值等价链：$A$ 不可逆 $\iff |A| = 0 \iff R(A) < n \iff 0$ 是 $A$ 的特征值。`,
        String.raw`主对角代数余子式之和 $A_{11} + A_{22} + \dots + A_{nn} = \mathrm{tr}(A^*) = \sum \frac{|A|}{\lambda_i}$（真题高频填空）。`,
        String.raw`等价/相似/合同关系：相似 $\implies$ 等价，合同 $\implies$ 等价；一般方阵相似与合同互不蕴含；实对称阵之间“相似 $\implies$ 必合同”（正交相似既相似又合同）。`
      ]
    }
  };

  var ch06 = {
    id: 'ch06',
    order: 6,
    num: '第 6 章',
    title: '内积与二次型',
    avgScore: 17.0,
    scoreRange: '14~25 分',
    priority: 'hot',
    tagline: '期末第二大分仓，6/6 卷 100% 必考 10~12 分正交变换压轴大题',
    examSummary: String.raw`本章是河南农业大学期末试卷的第二大分仓（仅次于第 4 章），6 套真题总分 14~25 分，均分 17.0 分：① 6/6 卷 100% 全勤压轴 10~12 分大题——“用正交变换 $x = Qy$ 化三元二次型为标准形”（其中 4 卷为 3 个单根只需单位化，2 卷含二重根必考施密特正交化），流程极其固定；② 6/6 卷选填判断全勤考查正定/负定判定与顺序主子式求参；③ 试卷 1~4 连续四卷填空 5 全勤考“标准形缺项秒求 $|A| = 0$”；④ 试卷 1-A 五（10 分）考查了 Householder 对称正交阵 $H = E - 2xx^T$ 证明。`,
    floorChecklist: [
      { text: String.raw`必拿分项 1（压轴保底 6~7 分）：按流水线稳走前 3 步——写实对称矩阵 $A$（交叉项除以 2）+ 求特征值 + 解特征向量`, must: true },
      { text: String.raw`必拿分项 2（压轴满分 10~12 分）：补齐第 4~5 步——重根先施密特正交化 → 全部除以模长单位化 → 按特征值顺序拼 $Q$，同时写全 $x = Qy$ 与标准形`, must: true },
      { text: String.raw`必拿分项 3（正定选填 + 缺项求 $|A|$，稳拿 4~6 分）：背牢顺序主子式 $\Delta_1 > 0,\ \Delta_2 > 0,\ \Delta_3 > 0$、特征值全 $> 0$、正定封闭性（$AB$ 不一定正定！）以及“标准形少一项 $\implies |A| = 0$”`, must: true },
      { text: String.raw`冲刺提分项：掌握拉格朗日配方法化标准形并秒读正/负惯性指数 $p, q$，以及对称正交阵 $H = E - 2xx^T$ 证明模板`, must: false }
    ],
    intuitionHtml: String.raw`<p>考前突击不用死啃抽象的欧氏空间公理，只需 1 分钟记清下面 <strong>7 个词的人话翻译</strong>（全书单位矩阵记为 $E$，部分试卷印作 $I$；秩记为 $R(A)$）：</p>
<ul>
  <li><strong>1. 内积 $[\alpha, \beta] = \alpha^T \beta$（“对应相乘再相加”）</strong>：两个同维列向量相同位置两两相乘再全加起来，结果是一个实数。（<strong>符号提醒</strong>：本手册记作方括号 $[\alpha, \beta]$，<strong>本校第 6 章 PPT 课件记作圆括号 $(\alpha, \beta)$</strong>，两者完全等价！）</li>
  <li><strong>2. 长度 $\|\alpha\| = \sqrt{[\alpha, \alpha]}$ 与单位化（“缩成长度为 1”）</strong>：长度即高维勾股定理；<strong>单位化</strong>就是把非零向量除以自身长度：$\gamma = \frac{\alpha}{\|\alpha\|}$，把长度变成 $1$。</li>
  <li><strong>3. 正交（“互相垂直”）</strong>：$[\alpha, \beta] = 0$ 即垂直。非零且两两垂直的向量组叫<strong>正交向量组</strong>（必线性无关）；若长度还全为 $1$，就叫<strong>规范（标准）正交向量组</strong>。</li>
  <li><strong>4. 正交矩阵 $Q$（“保长度的旋转/镜像矩阵”）</strong>：满足 $Q^T Q = E$（即 $Q^{-1} = Q^T$）的方阵。人话判定：<strong>$Q$ 的各列（或各行）两两正交，且每一列长度都等于 $1$</strong>。求逆直接转置即可，变换 $x = Qy$ 不拉伸、不变形。</li>
  <li><strong>5. 二次型 $f = x^T A x$（“纯二次多项式”）</strong>：只含平方项 $x_i^2$ 和交叉项 $x_i x_j$。它与<strong>实对称矩阵 $A$（$A^T = A$）</strong>一一对应：平方项系数放主对角线，交叉项系数<strong>除以 2</strong> 对称放两侧。</li>
  <li><strong>6. 标准形 vs 规范形（“消掉所有交叉项”）</strong>：经可逆换元消光交叉项只剩 $d_1 y_1^2 + \dots + d_n y_n^2$ 叫<strong>标准形</strong>（系数不唯一）；再把正系数全缩成 $+1$、负系数全缩成 $-1$，得到的唯一形式叫<strong>规范形</strong>（正项个数 $p$ 叫正惯性指数，负项个数 $q$ 叫负惯性指数，秩 $r = p + q$）。</li>
  <li><strong>7. 正定二次型 / 正定矩阵（“永远严格大于 0 的碗”）</strong>：对任意 $x \neq 0$ 恒有 $x^T A x \gt 0$（开口严格朝上的碗）。铁律：<strong>只有实对称矩阵才谈正定性！</strong></li>
</ul>`,
    sections: [
      {
        id: 'c6-1',
        code: '6.1',
        title: '施密特正交化、单位化与正交矩阵',
        tag: 'hot',
        scoreHint: '二重根压轴必备 + 10 分证明题',
        labId: 'quad',
        trigger: String.raw`题目要求“施密特正交化并单位化（规范正交化）”；或在正交变换压轴大题中遇到二重特征值且 $[\xi_1, \xi_2] \neq 0$；或考查正交矩阵性质与对称正交阵证明。`,
        steps: [
          {
            title: '第 1 步：抄下第一个向量',
            body: String.raw`直接令 $\beta_1 = \alpha_1$。`
          },
          {
            title: '第 2 步：减去投影，造出垂直向量（附去分母绝招）',
            body: String.raw`• 2 向量模板（压轴大题二重根最常用）：
$$\beta_1 = \alpha_1, \qquad \beta_2 = \alpha_2 - \frac{[\alpha_2, \beta_1]}{[\beta_1, \beta_1]} \beta_1$$
• 3 向量模板（独立作业/计算题）：
$$\beta_3 = \alpha_3 - \frac{[\alpha_3, \beta_1]}{[\beta_1, \beta_1]} \beta_1 - \frac{[\alpha_3, \beta_2]}{[\beta_2, \beta_2]} \beta_2$$
考场防错绝招（去分母法）：如果算出的 $\beta_2$ 带分数，直接把 $\beta_2$ 乘以一个正整数去掉分母再往下算（或直接拿整数版本去单位化），方向完全不变，能把算错率降低 80%！`
          },
          {
            title: '第 3 步：全体单位化',
            body: String.raw`分别算出长度 $\|\beta_i\| = \sqrt{[\beta_i, \beta_i]}$，令 $\gamma_i = \frac{\beta_i}{\|\beta_i\|}\ (i = 1, 2, \dots)$。`
          },
          {
            title: '第 4 步：10 秒验算',
            body: String.raw`口算两两内积 $[\beta_i, \beta_j]$ 必须全为 $0$，且每个 $\gamma_i$ 各分量平方和必须等于 $1$。`
          }
        ],
        demo: {
          title: '极简手算示范：3 向量施密特正交化并单位化（第十二次作业 6.2 第 2(1) 题）',
          body: String.raw`将 $\alpha_1 = (1, 0, 1)^T,\ \alpha_2 = (1, 1, 0)^T,\ \alpha_3 = (0, 1, 1)^T$ 施密特正交化并单位化。

1. 取 $\beta_1$：$\beta_1 = \alpha_1 = (1, 0, 1)^T$，算得 $[\beta_1, \beta_1] = 1^2 + 0^2 + 1^2 = 2$。
2. 算 $\beta_2$：先算 $[\alpha_2, \beta_1] = 1\times 1 + 1\times 0 + 0\times 1 = 1$，代入 2 向量公式：
$$\beta_2 = \alpha_2 - \frac{[\alpha_2, \beta_1]}{[\beta_1, \beta_1]} \beta_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} - \frac{1}{2}\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} = \begin{pmatrix} \frac{1}{2} \\ 1 \\ -\frac{1}{2} \end{pmatrix}.$$
实战去分母：记同向整数向量 $\tilde{\beta}_2 = 2\beta_2 = (1, 2, -1)^T$，验算 $[\tilde{\beta}_2, \beta_1] = 1 + 0 - 1 = 0$，且 $[\tilde{\beta}_2, \tilde{\beta}_2] = 1^2 + 2^2 + (-1)^2 = 6$。

3. 算 $\beta_3$：算 $[\alpha_3, \beta_1] = 0\times 1 + 1\times 0 + 1\times 1 = 1$，$[\alpha_3, \tilde{\beta}_2] = 0\times 1 + 1\times 2 + 1\times(-1) = 1$，代入 3 向量公式（用 $\tilde{\beta}_2$ 代替 $\beta_2$ 结果完全一致！）：
$$\beta_3 = \alpha_3 - \frac{[\alpha_3, \beta_1]}{[\beta_1, \beta_1]}\beta_1 - \frac{[\alpha_3, \tilde{\beta}_2]}{[\tilde{\beta}_2, \tilde{\beta}_2]}\tilde{\beta}_2 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix} - \frac{1}{2}\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} - \frac{1}{6}\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix} = \begin{pmatrix} -\frac{2}{3} \\ \frac{2}{3} \\ \frac{2}{3} \end{pmatrix}.$$
去分母：取同向整数向量 $\tilde{\beta}_3 = \frac{3}{2}\beta_3 = (-1, 1, 1)^T$，验算 $[\tilde{\beta}_3, \beta_1] = 0$，$[\tilde{\beta}_3, \tilde{\beta}_2] = 0$。

4. 单位化：分别除以模长 $\|\beta_1\| = \sqrt{2}$、$\|\tilde{\beta}_2\| = \sqrt{6}$、$\|\tilde{\beta}_3\| = \sqrt{3}$：
$$\gamma_1 = \begin{pmatrix} \frac{\sqrt{2}}{2} \\ 0 \\ \frac{\sqrt{2}}{2} \end{pmatrix}, \qquad \gamma_2 = \begin{pmatrix} \frac{\sqrt{6}}{6} \\ \frac{\sqrt{6}}{3} \\ -\frac{\sqrt{6}}{6} \end{pmatrix}, \qquad \gamma_3 = \begin{pmatrix} -\frac{\sqrt{3}}{3} \\ \frac{\sqrt{3}}{3} \\ \frac{\sqrt{3}}{3} \end{pmatrix}.$$`
        },
        problems: [
          {
            id: 'p6-5',
            title: '母题 6.5：对称正交矩阵（Householder 阵）压轴证明题（试卷 1-A 10 分证明题）',
            source: '试题/线性代数试卷12.pdf A 卷 五、证明题（10 分）',
            question: String.raw`设 $H = E - 2xx^T$，其中 $x = (x_1, x_2, \dots, x_n)^T$ 满足 $x^T x = 1$，$E$ 为 $n$ 阶单位矩阵，证明 $H$ 是对称矩阵且 $HH^T = E$。`,
            eye: String.raw`看到“证明对称矩阵”就证 $H^T = H$；看到“证明 $HH^T = E$（正交矩阵）”就直接代入展开，关键技巧是用矩阵乘法结合律把中间的标量 $x^T x = 1$ 括出来！`,
            solution: String.raw`第 1 步：证明 $H$ 是对称矩阵（证 $H^T = H$）【踩分点：5 分】：
利用转置的线性性与“穿脱原则” $(AB)^T = B^T A^T$：
$$H^T = (E - 2xx^T)^T = E^T - 2(xx^T)^T = E - 2(x^T)^T x^T = E - 2xx^T = H,$$
因此 $H$ 是对称矩阵。

第 2 步：证明 $HH^T = E$【踩分点：5 分，累计 10 分】：
由第 1 步已知 $H^T = H$，代入展开并用结合律把 $x^T x$ 括起来：
$$\begin{aligned}
HH^T &= H^2 = (E - 2xx^T)(E - 2xx^T) \\
     &= E - 2xx^T - 2xx^T + 4(xx^T)(xx^T) \\
     &= E - 4xx^T + 4x(x^T x)x^T
\end{aligned}$$
因为题设 $x^T x = 1$（它是一个 $1 \times 1$ 的实数 $1$，可以直接消去！），故：
$$HH^T = E - 4xx^T + 4x \cdot 1 \cdot x^T = E - 4xx^T + 4xx^T = E.$$
证毕。`,
            checkTip: String.raw`核对维度防写错：$x$ 是 $n \times 1$，$x^T$ 是 $1 \times n$，所以 $xx^T$ 是 $n \times n$ 矩阵，而 $x^T x$ 是 $1 \times 1$ 的实数 $1$；千万别把 $xx^T$ 误写成 $1$！`
          }
        ],
        quiz: [
          {
            id: 'q-c6-1',
            type: 'single',
            stem: String.raw`设 $Q$ 为 $n$ 阶正交矩阵，则下列结论中【不正确】的是（　）。`,
            options: [
              String.raw`$Q^T = Q^{-1}$`,
              String.raw`$|Q| = 1$ 或 $|Q| = -1$`,
              String.raw`$Q$ 的各列向量组成规范正交向量组`,
              String.raw`$Q$ 的特征值一定全是正实数`
            ],
            answer: 3,
            explain: String.raw`选 (D)！正交矩阵满足 $Q^T Q = E$，故 $Q^T = Q^{-1}$、$|Q|^2 = 1 \implies |Q| = \pm 1$，且各列（行）两两正交、长度为 $1$。正交阵的实特征值只能是 $1$ 或 $-1$（如镜像矩阵 $\mathrm{diag}(1,-1)$ 有负特征值 $-1$），二维旋转矩阵甚至没有实特征值，故 (D) 错误。`
          }
        ]
      },
      {
        id: 'c6-2',
        code: '6.2',
        title: '正交变换化三元二次型“五步流水线”',
        tag: 'hot',
        scoreHint: '6/6 卷 100% 必考 10~12 分压轴大题',
        labId: 'quad',
        trigger: String.raw`题干明确出现“用正交变换 $x = Qy$ 化二次型 $f(x_1, x_2, x_3)$ 为标准形”，或变形问法“已知二次型经正交变换化为标准形 $f = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \lambda_3 y_3^2$，求正交矩阵 $Q$”（特征值直接送分！）。`,
        steps: [
          {
            title: '第 1 步：写实对称矩阵 A（拿 1~2 分）',
            body: String.raw`• $x_1^2, x_2^2, x_3^2$ 的系数直接填在主对角线 $a_{11}, a_{22}, a_{33}$；
• 交叉项 $x_i x_j$ 的系数先除以 2，再对称填进 $a_{ij}$ 和 $a_{ji}$；没有出现的项填 $0$。
自查：检查 $A$ 是否沿主对角线对称（$A^T = A$），并把非对角元乘 $2$ 核对原式交叉项。`
          },
          {
            title: '第 2 步：求全部特征值（拿 3~5 分）',
            body: String.raw`算特征方程 $|\lambda E - A| = 0$，优先用行/列加减提取公因式 $(\lambda - c)$，不要傻傻硬展三次多项式；写出全部 3 个特征值 $\lambda_1, \lambda_2, \lambda_3$（二重根写两遍）。
必做 5 秒验算：$\lambda_1 + \lambda_2 + \lambda_3 = \mathrm{tr}(A)$ 且 $\lambda_1 \lambda_2 \lambda_3 = |A|$！不相等绝对算错了，立刻回头查！`
          },
          {
            title: '第 3 步：求特征向量 + 重根查正交（拿 6~8 分）',
            body: String.raw`对每个不同的特征值 $\lambda_i$，对 $(\lambda_i E - A)$ 只做初等行变换化行最简形，求齐次基础解系：
• 单根福利：实对称矩阵属于不同特征值的特征向量天然正交！无需施密特正交化，反而可口算内积是否为 $0$ 反向验算！
• 重根警报：若 $\lambda$ 是二重根，解出 2 个线性无关特征向量 $\xi_1, \xi_2$ 后立刻算内积 $[\xi_1, \xi_2]$：若 $= 0$ 直接跳第 4 步；若 $\neq 0$ 必须套用题型 6.1 施密特正交化为 $\beta_1, \beta_2$（记得可乘正整数去分母！）。`
          },
          {
            title: '第 4 步：全部单位化（拿 8~9 分）',
            body: String.raw`把 3 个已经两两正交的特征向量各自除以自己的长度 $\|\beta_i\|$，得到 3 个单位列向量 $\gamma_1, \gamma_2, \gamma_3$。`
          },
          {
            title: '第 5 步：拼 Q、写变换、写标准形（拿满 10~12 分）',
            body: String.raw`按列拼成正交矩阵 $Q = (\gamma_1, \gamma_2, \gamma_3)$。
铁律：$Q$ 的第 $1, 2, 3$ 列与标准形中的 $\lambda_1, \lambda_2, \lambda_3$ 必须一一对应！
必须两句话都写全：“经正交变换 $x = Qy$，二次型化为标准形 $f = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \lambda_3 y_3^2$。”`
          }
        ],
        demo: {
          title: '极简手算示范：2 元二次型一步不跳走完五步流水线',
          body: String.raw`用正交变换化二元二次型 $f(x_1, x_2) = 2x_1^2 + 2x_2^2 + 2x_1 x_2$ 为标准形。

1. 写对称矩阵 $A$：平方项系数 $2, 2$ 放对角，交叉项 $2x_1 x_2$ 除以 $2$ 得 $1$ 放两边：
$$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}.$$

2. 求特征值：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 2 & -1 \\ -1 & \lambda - 2 \end{vmatrix} = (\lambda - 2)^2 - 1 = (\lambda - 1)(\lambda - 3) = 0,$$
得 $\lambda_1 = 1,\ \lambda_2 = 3$。（验算：$\lambda_1 + \lambda_2 = 4 = \mathrm{tr}(A)$，$\lambda_1 \lambda_2 = 3 = |A|$，正确！）

3. 求特征向量：
• $\lambda_1 = 1$ 时，$E - A = \begin{pmatrix} -1 & -1 \\ -1 & -1 \end{pmatrix} \xrightarrow{\substack{r_2 - r_1 \\ -r_1}} \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$，得 $x_1 = -x_2$，取 $x_2 = 1$ 得 $\xi_1 = (-1, 1)^T$。
• $\lambda_2 = 3$ 时，$3E - A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix} \xrightarrow{r_2 + r_1} \begin{pmatrix} 1 & -1 \\ 0 & 0 \end{pmatrix}$，得 $x_1 = x_2$，取 $x_2 = 1$ 得 $\xi_2 = (1, 1)^T$。
• 验算单根正交性：$[\xi_1, \xi_2] = (-1)\times 1 + 1\times 1 = 0$，天然正交！

4. 单位化：$\|\xi_1\| = \sqrt{2}$，$\|\xi_2\| = \sqrt{2}$，故 $\gamma_1 = \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)^T,\ \gamma_2 = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)^T$。

5. 拼 $Q$ 并写结论：令
$$Q = (\gamma_1, \gamma_2) = \begin{pmatrix} -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{pmatrix},$$
则正交变换 $x = Qy$ 将原二次型化为标准形 $f = y_1^2 + 3y_2^2$。（验算：$Q^T Q = E$ 且 $Q^T A Q = \mathrm{diag}(1, 3)$，完美！）`
        },
        problems: [
          {
            id: 'p6-1',
            title: '母题 6.1：三元二次型正交变换——3 个单根型（23-24 最新期末 12 分压轴题）',
            source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 四、计算题二第 4 题（12 分）',
            question: String.raw`设有二次型 $f = 2x_1^2 + x_2^2 + 4x_3^2 + 4x_2 x_3$，
(1) 写出二次型的矩阵；
(2) 用正交变换法化二次型为标准形。`,
            eye: String.raw`压轴 12 分正交变换大题，直接套用题型 6.2 五步流水线！不含 $x_1 x_2$ 和 $x_1 x_3$，矩阵分块对角，计算量极小，堪称送分压轴题！`,
            solution: String.raw`(1) 写出实对称矩阵 $A$【踩分点：2 分】：
平方项系数 $2, 1, 4$ 放主对角线；唯一交叉项 $4x_2 x_3$ 除以 $2$ 得 $2$ 填在 $(2, 3)$ 和 $(3, 2)$ 处，其余填 $0$：
$$A = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & 2 \\ 0 & 2 & 4 \end{pmatrix}.$$

(2) 求特征值【踩分点：3 分，累计 5 分】：
按第 1 行直接展开计算 $|\lambda E - A|$：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 2 & 0 & 0 \\ 0 & \lambda - 1 & -2 \\ 0 & -2 & \lambda - 4 \end{vmatrix} = (\lambda - 2)\big[(\lambda - 1)(\lambda - 4) - 4\big] = (\lambda - 2)(\lambda^2 - 5\lambda) = \lambda(\lambda - 2)(\lambda - 5) = 0.$$
解得 3 个互异特征值：$\lambda_1 = 0,\ \lambda_2 = 2,\ \lambda_3 = 5$。

求各特征值对应的特征向量【踩分点：3 分，累计 8 分】：
• 当 $\lambda_1 = 0$ 时，
$$0E - A = \begin{pmatrix} -2 & 0 & 0 \\ 0 & -1 & -2 \\ 0 & -2 & -4 \end{pmatrix} \xrightarrow{r_3 - 2r_2} \begin{pmatrix} -2 & 0 & 0 \\ 0 & -1 & -2 \\ 0 & 0 & 0 \end{pmatrix} \xrightarrow{-\frac{1}{2}r_1,\ -r_2} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{pmatrix},$$
同解方程 $x_1 = 0,\ x_2 = -2x_3$，取 $x_3 = 1$ 得基础解系 $\xi_1 = (0, -2, 1)^T$。

• 当 $\lambda_2 = 2$ 时，
$$2E - A = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & -2 \\ 0 & -2 & -2 \end{pmatrix} \xrightarrow{r_3 + 2r_2} \begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & -2 \\ 0 & 0 & -6 \end{pmatrix} \xrightarrow{-\frac{1}{6}r_3} \begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix} \xrightarrow{r_2 + 2r_3} \begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix},$$
同解方程 $x_2 = 0,\ x_3 = 0$，取自由变量 $x_1 = 1$ 得基础解系 $\xi_2 = (1, 0, 0)^T$。

• 当 $\lambda_3 = 5$ 时，
$$5E - A = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 4 & -2 \\ 0 & -2 & 1 \end{pmatrix} \xrightarrow{\frac{1}{3}r_1,\ r_2 + 2r_3} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & -2 & 1 \end{pmatrix} \xrightarrow{r_2 \leftrightarrow r_3} \begin{pmatrix} 1 & 0 & 0 \\ 0 & -2 & 1 \\ 0 & 0 & 0 \end{pmatrix} \xrightarrow{-\frac{1}{2}r_2} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & -\frac{1}{2} \\ 0 & 0 & 0 \end{pmatrix},$$
同解方程 $x_1 = 0,\ x_2 = \frac{1}{2}x_3$，取 $x_3 = 2$（避免分数！）得基础解系 $\xi_3 = (0, 1, 2)^T$。

因为 $\lambda_1, \lambda_2, \lambda_3$ 互不相同，且 $A$ 为实对称矩阵，故 $\xi_1, \xi_2, \xi_3$ 天然两两正交，无需施密特正交化。

单位化并构造正交矩阵 $Q$，写出变换与标准形【踩分点：4 分，累计 12 分】：
模长分别为 $\|\xi_1\| = \sqrt{5}$，$\|\xi_2\| = 1$，$\|\xi_3\| = \sqrt{5}$，单位化并按特征值 $0, 2, 5$ 的顺序拼成正交矩阵：
$$Q = (\gamma_1, \gamma_2, \gamma_3) = \begin{pmatrix} 0 & 1 & 0 \\ -\frac{2}{\sqrt{5}} & 0 & \frac{1}{\sqrt{5}} \\ \frac{1}{\sqrt{5}} & 0 & \frac{2}{\sqrt{5}} \end{pmatrix}.$$
故作正交变换 $x = Qy$，原二次型化为标准形：
$$f = 0 \cdot y_1^2 + 2y_2^2 + 5y_3^2 = 2y_2^2 + 5y_3^2.$$`,
            checkTip: String.raw`10 秒必查三项：① 查迹与行列式：$0 + 2 + 5 = 7 = \mathrm{tr}(A)$，$0 = |A|$；② 查每列平方和：$0 + \frac{4}{5} + \frac{1}{5} = 1$，$1$，$0 + \frac{1}{5} + \frac{4}{5} = 1$；③ 查两列内积：$[\gamma_1, \gamma_3] = -\frac{2}{5} + \frac{2}{5} = 0$，12 分稳稳到手！`
          },
          {
            id: 'p6-2',
            title: '母题 6.2：三元二次型正交变换——二重根需施密特正交化型（18-19 A 卷压轴题）',
            source: '18-19 第二学期 A 卷 四.5 / 线性代数试卷 34 A 卷 四.5（10 分；同练习题 四.15）',
            question: String.raw`用正交变换化二次型
$$f(x_1, x_2, x_3) = x_1^2 + 4x_2^2 + 4x_3^2 - 4x_1 x_2 + 4x_1 x_3 - 8x_2 x_3$$
为标准形。`,
            eye: String.raw`标准 10 分正交变换压轴题，套用题型 6.2 五步流水线，并警惕实对称阵出现二重根时必须联动题型 6.1 施密特正交化！`,
            solution: String.raw`第 1 步：写出实对称矩阵 $A$【踩分点：1 分】：
交叉项 $-4x_1 x_2,\ +4x_1 x_3,\ -8x_2 x_3$ 分别除以 $2$ 得 $-2,\ 2,\ -4$：
$$A = \begin{pmatrix} 1 & -2 & 2 \\ -2 & 4 & -4 \\ 2 & -4 & 4 \end{pmatrix}.$$

第 2 步：求特征值【踩分点：3 分，累计 4 分】：
观察到 $A$ 的三行成比例（$R(A) = 1$），说明必有二重根 $0$，且另一个特征值等于 $\mathrm{tr}(A) = 1 + 4 + 4 = 9$！卷面正规写出化简过程：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 1 & 2 & -2 \\ 2 & \lambda - 4 & 4 \\ -2 & 4 & \lambda - 4 \end{vmatrix} \overset{r_2 + r_3}{=} \begin{vmatrix} \lambda - 1 & 2 & -2 \\ 0 & \lambda & \lambda \\ -2 & 4 & \lambda - 4 \end{vmatrix} \overset{c_3 - c_2}{=} \begin{vmatrix} \lambda - 1 & 2 & -4 \\ 0 & \lambda & 0 \\ -2 & 4 & \lambda - 8 \end{vmatrix} = \lambda \begin{vmatrix} \lambda - 1 & -4 \\ -2 & \lambda - 8 \end{vmatrix} = \lambda^2(\lambda - 9) = 0.$$
得特征值 $\lambda_1 = \lambda_2 = 0,\ \lambda_3 = 9$。

第 3 步：求特征向量【踩分点：3 分，累计 7 分】：
• 当 $\lambda_1 = \lambda_2 = 0$ 时，
$$0E - A = \begin{pmatrix} -1 & 2 & -2 \\ 2 & -4 & 4 \\ -2 & 4 & -4 \end{pmatrix} \xrightarrow{\substack{r_2 + 2r_1,\ r_3 - 2r_1 \\ -r_1}} \begin{pmatrix} 1 & -2 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix},$$
同解方程 $x_1 = 2x_2 - 2x_3$。分别令 $(x_2, x_3) = (1, 0)$ 与 $(0, 1)$，得 2 个线性无关特征向量：
$$\xi_1 = \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix}, \qquad \xi_2 = \begin{pmatrix} -2 \\ 0 \\ 1 \end{pmatrix}.$$

• 当 $\lambda_3 = 9$ 时，对 $(9E - A)$ 做初等行变换化为行最简形：
$$9E - A = \begin{pmatrix} 8 & 2 & -2 \\ 2 & 5 & 4 \\ -2 & 4 & 5 \end{pmatrix}
\xrightarrow{r_3 + r_2} \begin{pmatrix} 8 & 2 & -2 \\ 2 & 5 & 4 \\ 0 & 9 & 9 \end{pmatrix}
\xrightarrow{\frac{1}{9}r_3} \begin{pmatrix} 8 & 2 & -2 \\ 2 & 5 & 4 \\ 0 & 1 & 1 \end{pmatrix}
\xrightarrow{\substack{r_1 - 2r_3 \\ r_2 - 5r_3}} \begin{pmatrix} 8 & 0 & -4 \\ 2 & 0 & -1 \\ 0 & 1 & 1 \end{pmatrix}
\xrightarrow{\frac{1}{8}r_1} \begin{pmatrix} 1 & 0 & -\frac{1}{2} \\ 2 & 0 & -1 \\ 0 & 1 & 1 \end{pmatrix}
\xrightarrow{r_2 - 2r_1} \begin{pmatrix} 1 & 0 & -\frac{1}{2} \\ 0 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix}
\xrightarrow{r_2 \leftrightarrow r_3} \begin{pmatrix} 1 & 0 & -\frac{1}{2} \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{pmatrix}.$$
同解方程 $x_1 = \frac{1}{2}x_3,\ x_2 = -x_3$，取 $x_3 = 2$ 得基础解系 $\xi_3 = (1, -2, 2)^T$。

第 4 步：重根施密特正交化 + 全体单位化【踩分点：2 分，累计 9 分】：
• 重根必查内积：$[\xi_1, \xi_2] = 2\times(-2) + 1\times 0 + 0\times 1 = -4 \neq 0$，不正交！必须施密特正交化！
• 令 $\beta_1 = \xi_1 = (2, 1, 0)^T$（$[\beta_1, \beta_1] = 5$），套用题型 6.1 公式：
$$\beta_2 = \xi_2 - \frac{[\xi_2, \beta_1]}{[\beta_1, \beta_1]}\beta_1 = \begin{pmatrix} -2 \\ 0 \\ 1 \end{pmatrix} - \frac{-4}{5}\begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix} = \begin{pmatrix} -\frac{2}{5} \\ \frac{4}{5} \\ 1 \end{pmatrix}.$$
• 去分母小绝招：乘以 $5$ 得同向整数向量 $\tilde{\beta}_2 = (-2, 4, 5)^T$，模长 $\|\tilde{\beta}_2\| = \sqrt{4 + 16 + 25} = 3\sqrt{5}$；另 $\|\beta_1\| = \sqrt{5}$，$\|\xi_3\| = \sqrt{1 + 4 + 4} = 3$。
• 单位化得：
$$\gamma_1 = \begin{pmatrix} \frac{2}{\sqrt{5}} \\ \frac{1}{\sqrt{5}} \\ 0 \end{pmatrix}, \qquad \gamma_2 = \begin{pmatrix} -\frac{2}{3\sqrt{5}} \\ \frac{4}{3\sqrt{5}} \\ \frac{5}{3\sqrt{5}} \end{pmatrix}, \qquad \gamma_3 = \begin{pmatrix} \frac{1}{3} \\ -\frac{2}{3} \\ \frac{2}{3} \end{pmatrix}.$$

第 5 步：拼正交矩阵 $Q$，写出正交变换与标准形【踩分点：1 分，累计 10 分】：
按特征值 $0, 0, 9$ 顺序拼成正交矩阵：
$$Q = (\gamma_1, \gamma_2, \gamma_3) = \begin{pmatrix} \frac{2}{\sqrt{5}} & -\frac{2}{3\sqrt{5}} & \frac{1}{3} \\ \frac{1}{\sqrt{5}} & \frac{4}{3\sqrt{5}} & -\frac{2}{3} \\ 0 & \frac{5}{3\sqrt{5}} & \frac{2}{3} \end{pmatrix}.$$
经正交变换 $x = Qy$，原二次型化为标准形：$f = 0 \cdot y_1^2 + 0 \cdot y_2^2 + 9y_3^2 = 9y_3^2$。`,
            checkTip: String.raw`① 列单位性：第 2 列平方和 $= \frac{4+16+25}{45} = 1$，第 3 列 $= \frac{1+4+4}{9} = 1$；② 列正交性：$[\beta_1, \tilde{\beta}_2] = -4 + 4 + 0 = 0$，$[\tilde{\beta}_2, \xi_3] = -2 - 8 + 10 = 0$，$[\beta_1, \xi_3] = 2 - 2 + 0 = 0$！③ 刷题避坑：同套卷“试卷 34 B 卷四.5”官方印刷答案单位化 $\xi_1 = (1, 2, -2)^T$ 时漏印了负号，正确应为 $\gamma_1 = \left(\frac{1}{3}, \frac{2}{3}, -\frac{2}{3}\right)^T$！`
          }
        ],
        quiz: [
          {
            id: 'q-c6-2',
            type: 'single',
            stem: String.raw`二次型 $f(x_1, x_2, x_3) = 2x_1^2 + x_2^2 + 4x_3^2 - 6x_1 x_2 + 4x_2 x_3$ 对应的实对称矩阵 $A$ 中，元素 $a_{12}$ 与 $a_{23}$ 分别是（　）。`,
            options: [
              String.raw`$a_{12} = -6,\ a_{23} = 4$`,
              String.raw`$a_{12} = -3,\ a_{23} = 2$`,
              String.raw`$a_{12} = 3,\ a_{23} = -2$`,
              String.raw`$a_{12} = -3,\ a_{23} = 4$`
            ],
            answer: 1,
            explain: String.raw`铁律“平方照抄放对角，交叉折半放两边”：交叉项 $-6x_1 x_2$ 除以 $2$ 得 $a_{12} = a_{21} = -3$；交叉项 $+4x_2 x_3$ 除以 $2$ 得 $a_{23} = a_{32} = 2$！`
          },
          {
            id: 'q-c6-3',
            type: 'single',
            stem: String.raw`已知三元二次型 $f(x_1, x_2, x_3) = x^T A x$ 经正交变换化为标准形 $4y_1^2 - 2y_2^2$，则行列式 $|A| =$（　）。`,
            options: [
              String.raw`$-8$`,
              String.raw`$0$`,
              String.raw`$2$`,
              String.raw`$8$`
            ],
            answer: 1,
            explain: String.raw`正交变换既相似又合同，标准形 $4y_1^2 - 2y_2^2 + 0 \cdot y_3^2$ 的系数就是实对称阵 $A$ 的全部特征值 $\lambda_1 = 4,\ \lambda_2 = -2,\ \lambda_3 = 0$。故 $|A| = 4 \times (-2) \times 0 = 0$！（试卷 1~4 连续四卷填空全勤！）`
          }
        ]
      },
      {
        id: 'c6-3',
        code: '6.3',
        title: '拉格朗日配方法与正负惯性指数',
        tag: 'mid',
        scoreHint: '常考计算/选填（规范形与合同判定）',
        trigger: String.raw`题干明确要求“用配方法化二次型为标准形/规范形，并求所用可逆线性变换”；或只问“求二次型的正惯性指数 $p$、负惯性指数 $q$、秩 $r$ 或规范形”（不要求正交变换时，配方法比算特征值快 5 倍！）。`,
        steps: [
          {
            title: '情形 A：原式含有平方项（如 a₁₁ ≠ 0）',
            body: String.raw`1. 把所有含 $x_1$ 的项（$x_1^2$ 和含 $x_1$ 的交叉项）集中配成一个关于 $x_1$ 的完全平方 $a_{11}(x_1 + \dots)^2$，把多配出来的余项减掉；
2. 剩下的式子已完全不含 $x_1$，对 $x_2$ 重复同样操作，直到全变成平方项之和 $d_1 y_1^2 + d_2 y_2^2 + d_3 y_3^2$；
3. 令每个括号里的式子等于 $y_1, y_2, \dots$（若独立括号少于 3 个，直接补 $y_3 = x_3$ 保证变换可逆）；
4. 若题目要求写变换矩阵 $C$：千万别直接抄系数！你写的是 $y = C^{-1} x$，必须从下往上反解出 $x = Cy$，并检查 $|C| \neq 0$。`
          },
          {
            title: '情形 B：原式不含任何平方项（全都是交叉项）',
            body: String.raw`1. 先做固定“破冰换元”：
$$\begin{cases} x_1 = y_1 + y_2, \\ x_2 = y_1 - y_2, \\ x_3 = y_3 \end{cases} \qquad \left(x = C_1 y,\ C_1 = \begin{pmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}\right)$$
2. 代入后 $x_1 x_2 = y_1^2 - y_2^2$ 立刻造出平方项，接着转入情形 A 配方，反解出第二步变换 $y = C_2 z$；
3. 最终总变换矩阵为 $C = C_1 C_2$（即 $x = C_1 C_2 z$）。`
          },
          {
            title: '第 3 步：秒读惯性指数、规范形与合同关系',
            body: String.raw`标准形中系数 $> 0$ 的个数 $= p$（正惯性指数），系数 $< 0$ 的个数 $= q$（负惯性指数），秩 $r = p + q$；规范形直接写成 $p$ 个 $+z_i^2$ 接 $q$ 个 $-z_j^2$！
合同判定：两个同阶实对称阵合同（$A \simeq B$）的充要条件是它们的正、负惯性指数 $(p, q)$ 完全相同！`
          }
        ],
        demo: {
          title: '极简手算示范：含平方项 & 无平方项双例（本校课件 6-7 例 1 与例 3）',
          body: String.raw`【示范 (a) 含平方项】：用配方法化 $f = x_1^2 + 2x_2^2 + 5x_3^2 + 2x_1 x_2 + 2x_1 x_3 + 6x_2 x_3$ 为标准形，并写出正、负惯性指数。
把所有含 $x_1$ 的项打包配完全平方：
$$\begin{aligned}
f &= (x_1^2 + 2x_1 x_2 + 2x_1 x_3) + 2x_2^2 + 5x_3^2 + 6x_2 x_3 \\
  &= (x_1 + x_2 + x_3)^2 - (x_2^2 + x_3^2 + 2x_2 x_3) + 2x_2^2 + 5x_3^2 + 6x_2 x_3 \\
  &= (x_1 + x_2 + x_3)^2 + (x_2^2 + 4x_2 x_3 + 4x_3^2) \\
  &= (x_1 + x_2 + x_3)^2 + (x_2 + 2x_3)^2.
\end{aligned}$$
令 $\begin{cases} y_1 = x_1 + x_2 + x_3, \\ y_2 = x_2 + 2x_3, \\ y_3 = x_3 \end{cases}$（缺第 3 个括号补 $y_3 = x_3$），从下往上反解得：
$$\begin{cases} x_1 = y_1 - y_2 + y_3, \\ x_2 = y_2 - 2y_3, \\ x_3 = y_3 \end{cases} \implies C = \begin{pmatrix} 1 & -1 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix} \quad (|C| = 1 \neq 0).$$
标准形（亦为规范形）为 $f = y_1^2 + y_2^2$，立刻读出：$p = 2,\ q = 0,\ r = 2$。

【示范 (b) 不含平方项】：用配方法化 $f = 2x_1 x_2 + 2x_1 x_3 - 6x_2 x_3$ 为标准形，并写出规范形与惯性指数。
1. 破冰换元：令 $x_1 = y_1 + y_2,\ x_2 = y_1 - y_2,\ x_3 = y_3$（$C_1 = \begin{pmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$），代入展开：
$$f = 2(y_1 + y_2)(y_1 - y_2) + 2(y_1 + y_2)y_3 - 6(y_1 - y_2)y_3 = 2y_1^2 - 2y_2^2 - 4y_1 y_3 + 8y_2 y_3.$$
2. 配方：先配 $y_1$，再配 $y_2$：
$$\begin{aligned}
f &= 2(y_1^2 - 2y_1 y_3) - 2(y_2^2 - 4y_2 y_3) \\
  &= 2(y_1 - y_3)^2 - 2y_3^2 - 2(y_2 - 2y_3)^2 + 8y_3^2 \\
  &= 2(y_1 - y_3)^2 - 2(y_2 - 2y_3)^2 + 6y_3^2.
\end{aligned}$$
3. 反解合并：令 $z_1 = y_1 - y_3,\ z_2 = y_2 - 2y_3,\ z_3 = y_3 \implies y_1 = z_1 + z_3,\ y_2 = z_2 + 2z_3,\ y_3 = z_3$，得 $C_2 = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$。总变换矩阵：
$$C = C_1 C_2 = \begin{pmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 & 3 \\ 1 & -1 & -1 \\ 0 & 0 & 1 \end{pmatrix} \quad (|C| = -2 \neq 0).$$
化为标准形 $f = 2z_1^2 - 2z_2^2 + 6z_3^2$，读出 $p = 2,\ q = 1,\ r = 3$，规范形为 $w_1^2 + w_2^2 - w_3^2$。`
        },
        problems: [],
        quiz: [
          {
            id: 'q-c6-4',
            type: 'single',
            stem: String.raw`已知三元二次型 $f(x_1, x_2, x_3)$ 经可逆线性变换化为标准形 $f = 2y_1^2 - 5y_2^2 + 3y_3^2$，则其正惯性指数 $p$、负惯性指数 $q$ 及规范形分别是（　）。`,
            options: [
              String.raw`$p = 2,\ q = 1$，规范形 $z_1^2 + z_2^2 - z_3^2$`,
              String.raw`$p = 1,\ q = 2$，规范形 $z_1^2 - z_2^2 - z_3^2$`,
              String.raw`$p = 2,\ q = 1$，规范形 $2z_1^2 + 3z_2^2 - 5z_3^2$`,
              String.raw`$p = 3,\ q = 0$，规范形 $z_1^2 + z_2^2 + z_3^2$`
            ],
            answer: 0,
            explain: String.raw`标准形中有 2 个正系数（$2, 3$）和 1 个负系数（$-5$），因此正惯性指数 $p = 2$，负惯性指数 $q = 1$，秩 $r = 3$；规范形把所有正系数全缩成 $+1$、负系数全缩成 $-1$，即为 $z_1^2 + z_2^2 - z_3^2$。`
          }
        ]
      },
      {
        id: 'c6-4',
        code: '6.4',
        title: '二次型正定性判定与顺序主子式求参',
        tag: 'hot',
        scoreHint: '6/6 卷选填判断全勤（4~6 分）',
        labId: 'quad',
        trigger: String.raw`填空/计算题给出含未知数（如 $t, x, a$）的实对称矩阵或二次型，问“当参数取何值时正定”；或判断/选择题考查“正定/负定充要条件”“已知 $A, B$ 正定，下列哪个矩阵一定正定/不正定”。`,
        steps: [
          {
            title: '第 1 步：2 秒快筛排除非正定（必要条件）',
            body: String.raw`扫一眼主对角线元素 $a_{ii}$ 是否全 $> 0$，以及 $|A|$ 是否 $> 0$。只要有一个 $a_{ii} \le 0$ 或 $|A| \le 0$，直接秒判非正定！（但注意反过来不充分：$a_{ii} > 0$ 且 $|A| > 0$ 不能单独保证正定！）`
          },
          {
            title: '第 2 步：利器一——具体含参用赫尔维茨顺序主子式判据',
            body: String.raw`写出实对称矩阵 $A$（交叉项别忘除以 2！），从左上角逐阶切出 1 阶、2 阶、3 阶行列式 $\Delta_1, \Delta_2, \Delta_3$：
$$\Delta_1 = a_{11}, \qquad \Delta_2 = \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix}, \qquad \Delta_3 = |A|.$$
• 正定充要条件：$\Delta_1 > 0,\ \Delta_2 > 0,\ \Delta_3 > 0$（全为正，联立不等式组取交集！）；
• 负定充要条件：$\Delta_1 < 0,\ \Delta_2 > 0,\ \Delta_3 < 0$（奇负偶正，千万别误记成全为负！）。`
          },
          {
            title: '第 3 步：利器二——抽象性质选填/证明（4 结论 + 1 大反例）',
            body: String.raw`核心判据：实对称矩阵 $A$ 正定 $\iff A$ 的 $n$ 个特征值全 $> 0$（负定 $\iff$ 全 $< 0$）。
4 条必背正定封闭结论（已知 $A, B$ 同阶正定）：
1. $A + B$ 正定（对称且 $x^T(A+B)x = x^TAx + x^TBx > 0$）；
2. $A^T$ 正定（实对称阵本身满足 $A^T = A$）；
3. $kA\ (k > 0)$ 正定（特征值全变 $k\lambda_i > 0$）；
4. $A^{-1}$ 和 $A^*$ 正定（特征值分别为 $\frac{1}{\lambda_i} > 0$ 和 $\frac{|A|}{\lambda_i} > 0$）。
头号高频陷阱：$AB$ 不一定正定（甚至不一定对称！）——因为 $(AB)^T = B^T A^T = BA$，一般 $BA \neq AB$，连对称性都不满足，直接出局！`
          }
        ],
        demo: {
          title: '极简手算示范：顺序主子式求参 & 一眼秒懂为何 AB 不一定正定',
          body: String.raw`【示范 (a) 顺序主子式求参】：当 $t$ 取何值时，对称矩阵 $A = \begin{pmatrix} 1 & 1 & 0 \\ 1 & t & 1 \\ 0 & 1 & 2 \end{pmatrix}$ 正定？
依次计算各阶顺序主子式并令其全 $> 0$：
• $\Delta_1 = 1 > 0$（恒成立）；
• $\Delta_2 = \begin{vmatrix} 1 & 1 \\ 1 & t \end{vmatrix} = t - 1 > 0 \implies t > 1$；
• $\Delta_3 = |A| = 1 \cdot (2t - 1) - 1 \cdot (2 - 0) + 0 = 2t - 3 > 0 \implies t > \frac{3}{2}$。
取交集得：$t > \frac{3}{2}$。

【示范 (b) 万能 2 阶打假反例】：取两个正定矩阵 $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$（$\Delta_1 = 2 > 0,\ \Delta_2 = 1 > 0$）和 $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$（$\Delta_1 = 1 > 0,\ \Delta_2 = 2 > 0$），相乘得：
$$AB = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 2 & 2 \\ 1 & 2 \end{pmatrix}.$$
可见 $(AB)_{12} = 2 \neq 1 = (AB)_{21}$，$AB$ 连对称矩阵都不是，绝不是正定矩阵！`
        },
        problems: [
          {
            id: 'p6-3',
            title: '母题 6.3：顺序主子式求正定参数范围 & 缺项标准形秒求 |A|（期末填空双料组合）',
            source: '22-23 第二学期 A 卷 二.5（2 分，同第 12 次作业 6.10 第 4 题）；18-19 A 卷 / 试卷 1~4 二.5（连续四卷全勤，3 分）',
            question: String.raw`(a) 若矩阵 $A = \begin{pmatrix} 1 & 1 & 2 \\ 1 & 2 & 3 \\ 2 & 3 & x \end{pmatrix}$ 为正定矩阵，则 $x$ 满足的条件为 ______。
(b) 二次型 $f(x_1, x_2, x_3) = (x_1, x_2, x_3) A (x_1, x_2, x_3)^T$ 经正交变换化为标准形 $3y_1^2 + 5y_2^2$，则 $|A| = $ ______。`,
            eye: String.raw`(a) 含参实对称阵正定求范围 → 赫尔维茨顺序主子式全 $> 0$；(b) 正交变换化标准形求 $|A|$ → 标准形系数就是全部特征值，$|A| = \lambda_1 \lambda_2 \lambda_3$！`,
            solution: String.raw`(a) 顺序主子式联立求解【踩分点：三阶顺序主子式全 $> 0$ 取交集】：
矩阵 $A$ 已是实对称矩阵，由正定充要条件，各阶顺序主子式必须全 $> 0$：
$$\Delta_1 = 1 > 0, \qquad \Delta_2 = \begin{vmatrix} 1 & 1 \\ 1 & 2 \end{vmatrix} = 1 \times 2 - 1 \times 1 = 1 > 0.$$
计算 3 阶顺序主子式 $\Delta_3 = |A|$（用第 1 行消零最快，$r_2 - r_1,\ r_3 - 2r_1$）：
$$\Delta_3 = \begin{vmatrix} 1 & 1 & 2 \\ 1 & 2 & 3 \\ 2 & 3 & x \end{vmatrix} \overset{\substack{r_2 - r_1 \\ r_3 - 2r_1}}{=} \begin{vmatrix} 1 & 1 & 2 \\ 0 & 1 & 1 \\ 0 & 1 & x - 4 \end{vmatrix} = \begin{vmatrix} 1 & 1 \\ 1 & x - 4 \end{vmatrix} = (x - 4) - 1 = x - 5 > 0.$$
解得 $x > 5$。故填：$x > 5$。
（勘误提醒：第 12 次作业参考图 19.jpg 将 $\Delta_2$ 误印为 $2 > 0$，实际精确值为 $1 > 0$，不影响结论 $x > 5$。）

(b) 秒读特征值求行列式【踩分点：3 秒直接出数】：
三元二次型经正交变换化为 $3y_1^2 + 5y_2^2 + 0 \cdot y_3^2$，故 $A$ 的三个特征值为 $\lambda_1 = 3,\ \lambda_2 = 5,\ \lambda_3 = 0$；
从而 $|A| = \lambda_1 \lambda_2 \lambda_3 = 3 \times 5 \times 0 = 0$。故填：$0$。`,
            checkTip: String.raw`(a) 取临界值 $x = 5$ 代回 $A$，第 3 行 $(2, 3, 5)$ 恰好等于第 1 行 $(1, 1, 2) +$ 第 2 行 $(1, 2, 3)$，故 $|A| = 0$，临界点 $x = 5$ 百分百准确！`
          },
          {
            id: 'p6-4',
            title: '母题 6.4：正定矩阵抽象性质概念单选（23-24 最新期末单选压轴）',
            source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 二、单项选择题第 8 题（2 分）',
            question: String.raw`若 $A$ 与 $B$ 为同阶正定矩阵，则下列结论中【不正确】的是（　）。
(A) $A + B$ 正定    (B) $A^T$ 正定    (C) $kA\ (k > 0)$ 正定    (D) $AB$ 正定`,
            eye: String.raw`抽象正定矩阵封闭性概念单选，直接对照题型 6.4 利器二（4 条正定结论 + 1 大反例陷阱）秒杀！`,
            solution: String.raw`逐项核查【踩分点：选准唯一反例项 D】：
• (A) 正确：$(A + B)^T = A^T + B^T = A + B$（对称），且对任意 $x \neq 0$，$x^T(A + B)x = x^T A x + x^T B x > 0 + 0 = 0$，故 $A + B$ 必正定；
• (B) 正确：正定矩阵本身就是实对称矩阵，故 $A^T = A$，当然正定；
• (C) 正确：$(kA)^T = kA^T = kA$（对称），且 $k > 0$ 时 $x^T(kA)x = k(x^T A x) > 0$，故 $kA$ 必正定；
• (D) 不正确：因为 $(AB)^T = B^T A^T = BA$，而矩阵乘法一般不满足交换律（$BA \neq AB$），所以 $AB$ 连对称矩阵都不一定是，当然不能说 $AB$ 正定！
结论：选 (D)。`,
            checkTip: String.raw`脑中常备“万能 2 阶打假反例” $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix},\ B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$，得 $AB = \begin{pmatrix} 2 & 2 \\ 1 & 2 \end{pmatrix}$ 不对称，2 秒定案！（只有当 $AB = BA$ 时 $AB$ 才正定。）`
          }
        ],
        quiz: [
          {
            id: 'q-c6-5',
            type: 'single',
            stem: String.raw`若实对称矩阵 $A = \begin{pmatrix} 2 & 1 \\ 1 & t \end{pmatrix}$ 为正定矩阵，则 $t$ 满足的条件是（　）。`,
            options: [
              String.raw`$t > 0$`,
              String.raw`$t > \frac{1}{2}$`,
              String.raw`$t > 1$`,
              String.raw`$t > 2$`
            ],
            answer: 1,
            explain: String.raw`由顺序主子式判据：$\Delta_1 = 2 > 0$（恒成立），$\Delta_2 = \begin{vmatrix} 2 & 1 \\ 1 & t \end{vmatrix} = 2t - 1 > 0 \implies t > \frac{1}{2}$。`
          },
          {
            id: 'q-c6-6',
            type: 'judge',
            stem: String.raw`判断：若同阶实对称矩阵 $A$ 与 $B$ 合同（$A \simeq B$），则 $A$ 与 $B$ 必然相似（$A \sim B$）。`,
            options: ['正确', '错误'],
            answer: 1,
            explain: String.raw`错误！合同只要求正、负惯性指数 $(p, q)$ 相同（如 $\mathrm{diag}(1, 2) \simeq \mathrm{diag}(3, 4)$），而相似要求特征值完全相等，所以合同不一定相似！反过来才成立：实对称矩阵若相似，则特征值全同，惯性指数必同，因而必合同。`
          }
        ]
      }
    ],
    pitfalls: [
      {
        point: '1. 二次型交叉项忘记除以 2',
        wrong: String.raw`把 $4x_2 x_3$ 直接写成 $a_{23} = a_{32} = 4$，导致对称阵 $A$ 第一步就错，整道 12 分大题全盘崩塌`,
        right: String.raw`$a_{23} = a_{32} = \frac{4}{2} = 2$，只有平方项系数照抄到主对角线`,
        tip: '平方照抄放对角，交叉折半放两边'
      },
      {
        point: '2. 二重根忘记施密特正交化',
        wrong: String.raw`遇到二重根求出 $\xi_1, \xi_2$ 后直接单位化拼进 $Q$，导致 $Q^T Q \neq E$，扣 3~5 分`,
        right: String.raw`遇到二重根先算内积 $[\xi_1, \xi_2]$：不为 $0$ 必须先做施密特正交化 $\beta_2 = \xi_2 - \frac{[\xi_2, \beta_1]}{[\beta_1, \beta_1]}\beta_1$`,
        tip: '单根天然已垂直，重根必查施密特'
      },
      {
        point: '3. 拼 Q 前忘记单位化（漏除模长）',
        wrong: String.raw`直接把整数特征向量 $(0, -2, 1)^T$ 塞进 $Q$，虽然 $Q^T A Q$ 是对角阵，但 $Q$ 根本不是正交矩阵！`,
        right: String.raw`每个正交特征向量都必须除以自己的长度 $\sqrt{a^2 + b^2 + c^2}$，检查每列平方和 $= 1$`,
        tip: '先正交、后单位，列平方和必为 1'
      },
      {
        point: '4. Q 列顺序与标准形 λᵢ 错位（或漏写 x = Qy）',
        wrong: String.raw`$Q$ 按 $\lambda = 0, 2, 5$ 排三列，标准形却随便写成 $5y_1^2 + 2y_2^2$；或只写了标准形漏写 $x = Qy$`,
        right: String.raw`$Q$ 的第 $1, 2, 3$ 列分别对应 $\lambda_1, \lambda_2, \lambda_3$，并写全“经正交变换 $x = Qy$，化为标准形 $f = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \lambda_3 y_3^2$”`,
        tip: '第几列对第几个，λ 与列别串行'
      },
      {
        point: '5. 误判正定条件（AB 正定 / |A| > 0 / q = 0）',
        wrong: String.raw`认为“$A, B$ 正定 $\implies AB$ 正定”，或“$|A| > 0 \implies A$ 正定”，或“负惯性指数 $q = 0 \implies$ 正定”`,
        right: String.raw`$AB$ 未必对称故未必正定；$\mathrm{diag}(-1, -1)$ 满足 $|A| = 1 > 0$ 却负定；$f = x_1^2$ 满足 $q = 0$ 却非正定（须 $p = n$）`,
        tip: '乘积未必能对称，正定必须全大于零'
      },
      {
        point: '6. 把“相似”与“合同”混为一谈（及配方漏反解）',
        wrong: String.raw`认为“合同 $\implies$ 相似”或“一般矩阵相似 $\implies$ 合同”；配方法把 $y = C^{-1}x$ 的系数矩阵直接当成 $C$`,
        right: String.raw`合同只看正负惯性指数 $(p, q)$，相似要求特征值完全相等；配方法必须反解成 $x = Cy$ 再抄矩阵 $C$`,
        tip: '相似看特征值，合同看正负号，配方要反解'
      }
    ],
    cheat: {
      formulas: [
        { name: '内积、长度与正交', expr: String.raw`$[\alpha, \beta] = \alpha^T \beta = \sum_{i=1}^n a_i b_i$；$\|\alpha\| = \sqrt{[\alpha, \alpha]}$；正交 $\iff [\alpha, \beta] = 0$`, note: String.raw`本校 PPT 记作 $(\alpha, \beta)$；非零正交向量组必线性无关；单位化 $\gamma = \frac{\alpha}{\|\alpha\|}$` },
        { name: '施密特正交化', expr: String.raw`$\beta_1 = \alpha_1,\ \beta_2 = \alpha_2 - \frac{[\alpha_2, \beta_1]}{[\beta_1, \beta_1]}\beta_1,\ \beta_3 = \alpha_3 - \frac{[\alpha_3, \beta_1]}{[\beta_1, \beta_1]}\beta_1 - \frac{[\alpha_3, \beta_2]}{[\beta_2, \beta_2]}\beta_2$`, note: '中间带分数可先乘正整数消分母再单位化' },
        { name: '正交矩阵 Q', expr: String.raw`$Q^T Q = E \iff Q^{-1} = Q^T \iff \text{各列（行）规范正交}$`, note: String.raw`$|Q| = \pm 1$；$Q^T, Q^{-1}, Q^*$ 及乘积 $Q_1 Q_2$ 仍正交` },
        { name: '正定 5 大充要条件', expr: String.raw`① $x^T A x > 0\ (x \neq 0)$；② $p = n$；③ $\lambda_i > 0$；④ $A \simeq E \iff A = B^T B$；⑤ $\Delta_1, \dots, \Delta_n > 0$`, note: String.raw`前提 $A$ 实对称；负定顺序主子式为 $(-1)^k \Delta_k > 0$（奇负偶正）` },
        { name: '等价 / 相似 / 合同三关系', expr: String.raw`等价 $PAQ = B$（同秩）；相似 $P^{-1}AP = B$（同特征值）；合同 $C^T A C = B$（同 $(p, q)$）`, note: String.raw`相似 $\implies$ 等价，合同 $\implies$ 等价；实对称阵相似 $\implies$ 必合同；正交变换 $Q^T A Q$ 既相似又合同！` }
      ],
      mantras: [
        '一写对称阵（交叉除以 2）→ 二求特征值（迹和乘积查）→ 三解特征向量（重根施密特）→ 四全部单位化（除以自身长）→ 五按列拼 Q（写 x = Qy 与标准形，列与 λ 严对齐）！',
        '平方照抄放对角，交叉折半放两边；单根天然已垂直，重根必查施密特。',
        '相似看特征值，合同看正负号，正交变换双达标；正定主子全为正，乘积未必能对称。'
      ],
      shortcuts: [
        String.raw`标准形缺项秒杀 $|A|$：三元二次型经正交变换化为 $ay_1^2 + by_2^2$（缺 $y_3^2$），必有特征值 $0$，瞬间得出 $|A| = 0$（试卷 1~4 连考四卷！）。`,
        String.raw`正定必要快筛：实对称阵 $A$ 只要有一个主对角元 $a_{ii} \le 0$ 或 $|A| \le 0$，直接秒判非正定。`,
        String.raw`正定封闭性速记：$A, B$ 同阶正定 $\implies A+B,\ A^T,\ kA\ (k > 0),\ A^{-1},\ A^*,\ A^m,\ C^T A C$（$C$ 可逆）均正定；唯独 $AB$ 不一定正定（除非 $AB = BA$）。`,
        String.raw`实对称阵黄金两定律：① 不同特征值的特征向量必正交；② 任一实对称阵必可正交对角化（绝不会出现“不能对角化”！）。`,
        String.raw`秩 1 二次型秒看特征值：若 $A$ 的三行成比例（如母题 6.2），立刻秒出 3 个特征值为 $0,\ 0,\ \mathrm{tr}(A)$！`
      ]
    }
  };

  global.LINALG_DATA = global.LINALG_DATA || { chapters: [] };
  global.LINALG_DATA.chapters = global.LINALG_DATA.chapters || [];
  global.LINALG_DATA.chapters.push(ch05, ch06);
})(window);
