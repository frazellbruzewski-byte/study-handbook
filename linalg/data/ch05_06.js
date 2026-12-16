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
    intuitionHtml: String.raw`<p>零基础完全不用怕“特征多项式”“相似对角化”这些吓人的词！用 4 句大白话，1 分钟彻底看懂整章到底在算什么（符号约定：单位矩阵统一记作 $E$，部分试卷印作 $I$；矩阵的秩记作 $R(A)$，本校课件常写作 $r(A)$；矩阵的迹——也就是主对角线元素相加之和——记作 $\mathrm{tr}(A)$，课件也写作 $\mathrm{Tr}(A)$；特征方程统一记作 $|\lambda E - A| = 0$，若个别题写作 $|A - \lambda E| = 0$，算出来的特征值完全一样）：</p>
<table>
  <thead>
    <tr><th>核心术语</th><th>大白话翻译（零基础秒懂）</th><th>考场必背核心式 / 铁律</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>特征向量 $\xi$</strong></td>
      <td>平时拿一个矩阵 $A$ 去乘一个普通向量，这个向量通常会被又拧又拉、方向全乱了。但有少数<strong>“定海神针”一样的特殊向量</strong>，被矩阵 $A$ 乘完之后<strong>方向完全不变（顶多掉个头变成反方向），只会被拉长或缩短 $\lambda$ 倍</strong>——这种特殊向量就叫特征向量！</td>
      <td><strong>铁律：零向量 $0$ 绝不能当特征向量！</strong>因为 $A\cdot 0 = \lambda \cdot 0$ 对任何 $\lambda$ 都废话成立，没有方向可言，所以必须满足 $\xi \neq 0$。</td>
    </tr>
    <tr>
      <td><strong>特征值 $\lambda$</strong></td>
      <td>就是上面那个“特殊向量”被矩阵 $A$ 乘完后的<strong>缩放倍数</strong>（$\lambda \gt 1$ 代表拉长，$0 \lt \lambda \lt 1$ 代表缩短，$\lambda \lt 0$ 代表反方向伸缩，$\lambda = 0$ 代表被压扁成零向量）。</td>
      <td>核心定义式：$A\xi = \lambda\xi\ (\xi \neq 0)$，也就是“矩阵 $A$ 乘它 = 数字 $\lambda$ 乘它”。</td>
    </tr>
    <tr>
      <td><strong>相似矩阵 $A \sim B$</strong></td>
      <td>存在可逆矩阵 $P$ 让 $P^{-1}AP = B$。大白话：<strong>$A$ 和 $B$ 本质上是同一个线性变换，只不过换了一套坐标系去看它</strong>（就像同一个苹果，你从正面看和从侧面看长相不同，但重量、体积、甜度全一样；$P$ 就是新旧坐标系的翻译官）。</td>
      <td>既然是同一个变换，那它的“体检指标”——<strong>迹（对角线之和）、行列式、秩、特征值</strong>——全都不变，一模一样！</td>
    </tr>
    <tr>
      <td><strong>相似对角化 $P^{-1}AP = \Lambda$</strong></td>
      <td>把原本密密麻麻全是数的复杂矩阵 $A$，通过换一套“全部由特征向量组成的坐标系 $P$”，变成<strong>只有主对角线有数、其余位置全是 $0$ 的极简对角矩阵 $\Lambda$</strong>！</td>
      <td>$\Lambda$ 主对角线放特征值，$P$ 的每一列放对应的特征向量。一旦对角化，算 $A^{100} = P\Lambda^{100}P^{-1}$ 只需要把对角线上的数字各自 100 次方，瞬间变小学生算术！</td>
    </tr>
  </tbody>
</table>
<blockquote><strong>为什么求特征值一定要算 $|\lambda E - A| = 0$？（保姆级推一遍，永远忘不掉）</strong><br>
第一步：从定义 $A\xi = \lambda\xi$ 出发，把右边变成 $\lambda E\xi$（乘单位矩阵 $E$ 等于没变，只是为了能和 $A$ 合并）；<br>
第二步：移项合并，得到 $(\lambda E - A)\xi = 0$。你看，这就是第 4 章学过的<strong>齐次线性方程组</strong>！<br>
第三步：因为特征向量要求 <strong>$\xi \neq 0$（必须有非零解）</strong>，回想第 4 章铁律：方阵齐次方程组有非零解 $\iff$ 系数行列式必须等于 $0$！所以立刻得到 <strong>$|\lambda E - A| = 0$</strong>！<br>
整章主线就两步：<strong>① 先解行列式方程 $|\lambda E - A| = 0$ 拿到所有数字 $\lambda$；② 再把每个 $\lambda$ 挨个代回 $(\lambda E - A)x = 0$ 解方程组拿到向量 $\xi$！</strong></blockquote>`,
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
            title: '第 1 步：写出矩阵 λE - A 并凑公因式算行列式',
            body: String.raw`怎么一眼写出 $\lambda E - A$？口诀：<strong>“主对角线写成 $\lambda -$ 原数，其他所有位置的数全部变正负号！”</strong>（因为 $\lambda E$ 只有主对角线是 $\lambda$，其余全是 $0$，$0$ 减原数就是变号）。
• 2 阶行列式：直接“主对角线相乘 $-$ 副对角线相乘”，展开合并同类项，再用初中十字相乘法因式分解求根。
• 3 阶行列式（<strong>绝对禁止上来就硬展开成 $\lambda^3$ 三次方程！</strong>硬展很容易算错且不会分解）：先花 5 秒观察各行各列，用一次“两行相加减”或“两列相加减”凑出公因式 $(\lambda - c)$ 和 $0$：
  1. <strong>行和（或列和）相等型</strong>：每一行所有数加起来都一样 $\implies$ 把第 2、3 列全部加到第 1 列（$c_1 + c_2 + c_3$），第 1 列立刻全是同一个 $(\lambda - c)$！把 $(\lambda - c)$ 提到行列式外面，第 1 列变成三个 $1$，再用第 2 行减第 1 行、第 3 行减第 1 行，瞬间造出两个 $0$，直接按第 1 列展开降成 2 阶！
  2. <strong>两行/两列长得像型</strong>：直接把这两行相减（或相加），立刻造出一个 $0$ 和两个长得一样的 $(\lambda - c)$，提公因式后按该行/列展开降成 2 阶，再十字相乘！`
          },
          {
            title: '第 2 步：10 秒“迹 + 行列式”双检特征值（救命必做！）',
            body: String.raw`算出全部 $n$ 个特征值 $\lambda_1, \lambda_2, \dots, \lambda_n$（有二重根一定要写两遍！）后，立刻用小学加减乘法做两次验算：
• <strong>查迹（加法）</strong>：把所有特征值加起来 $\lambda_1 + \lambda_2 + \dots + \lambda_n$，看看等不等于原矩阵 $A$ 主对角线所有数之和 $a_{11} + a_{22} + \dots + a_{nn}$；
• <strong>查行列式（乘法）</strong>：把所有特征值乘起来 $\lambda_1 \times \lambda_2 \times \dots \times \lambda_n$，看看等不等于 $|A|$。
铁律：只要加法（迹）对不上，特征值 100% 算错了，立刻回头检查正负号，千万别带着错的 $\lambda$ 往下白算！`
          },
          {
            title: '第 3 步：逐个代回 λ，只做初等行变换解齐次方程组',
            body: String.raw`把求出来的每一个不同的 $\lambda_i$ 代回到 $\lambda E - A$ 里，算出具体的数字矩阵 $(\lambda_i E - A)$，然后<strong>只做初等行变换</strong>（千万别做列变换！）把它化成行最简形：
• <strong>单根（只出现 1 次的 $\lambda$）</strong>：化完后一定恰好有 $1$ 个自由变量（对 3 阶矩阵就是剩 $2$ 个非零行、$1$ 个全零行；对 2 阶矩阵就是剩 $1$ 个非零行、$1$ 个全零行）。如果化完发现没有全零行（满秩了），说明你前面 $\lambda$ 算错了或者抄错号了！
• <strong>$k$ 重根（出现 $k$ 次的 $\lambda$）</strong>：自由变量个数 $s = n - R(\lambda_i E - A)$（即“阶数 $-$ 非零行数”），一定满足 $1 \le s \le k$。
• 写出同解方程组后，给自由变量赋值（比如 $1$，有分数时可以赋分母消掉分数；有 2 个自由变量时分别赋 $(1, 0)$ 和 $(0, 1)$），算出基础解系向量 $\xi$。`
          },
          {
            title: '第 4 步：写全非零线性组合 + 5 秒验算 Aξ = λξ',
            body: String.raw`• 基础解系只有 $1$ 个向量 $\xi_1$ 时，全部特征向量必须写成：$k_1 \xi_1\ (k_1 \neq 0)$（漏写 $k_1 \neq 0$ 必扣分！）；
• 基础解系有 $2$ 个向量 $\xi_1, \xi_2$ 时，全部特征向量必须写成：$k_1 \xi_1 + k_2 \xi_2$（$k_1, k_2$ 不全为 $0$）。
• <strong>5 秒终极验算</strong>：把算出来的 $\xi_i$ 乘在原矩阵 $A$ 的右边，看看算出来的列向量是不是正好等于 $\lambda_i$ 乘以 $\xi_i$！`
          }
        ],
        demo: {
          title: '保姆级零跳步示范：3 阶行和相等矩阵求特征值与特征向量',
          body: String.raw`求三阶矩阵的特征值与特征向量：
$$A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}.$$

<strong>【第 1 步：写 $|\lambda E - A| = 0$ 并凑公因式求特征值】</strong>
把 $A$ 主对角线的 $0, 0, 0$ 变成 $\lambda - 0 = \lambda$，其余六个 $1$ 全部变号成 $-1$：
$$|\lambda E - A| = \begin{vmatrix} \lambda & -1 & -1 \\ -1 & \lambda & -1 \\ -1 & -1 & \lambda \end{vmatrix}.$$
观察每一行的和：第 1 行 $\lambda + (-1) + (-1) = \lambda - 2$，第 2 行 $(-1) + \lambda + (-1) = \lambda - 2$，第 3 行 $(-1) + (-1) + \lambda = \lambda - 2$，<strong>三行之和全相等！</strong>
把第 2 列、第 3 列全部加到第 1 列（记作 $c_1 + c_2 + c_3$，列加减不改变行列式的值）：
$$= \begin{vmatrix} \lambda + (-1) + (-1) & -1 & -1 \\ -1 + \lambda + (-1) & \lambda & -1 \\ -1 + (-1) + \lambda & -1 & \lambda \end{vmatrix}
= \begin{vmatrix} \lambda - 2 & -1 & -1 \\ \lambda - 2 & \lambda & -1 \\ \lambda - 2 & -1 & \lambda \end{vmatrix}.$$
把第 1 列的公因式 $(\lambda - 2)$ 提到行列式外面，第 1 列全变成 $1$：
$$= (\lambda - 2) \begin{vmatrix} 1 & -1 & -1 \\ 1 & \lambda & -1 \\ 1 & -1 & \lambda \end{vmatrix}.$$
用第 1 行消去第 2、3 行的首元 $1$（做 $r_2 - r_1$ 和 $r_3 - r_1$）：
• 新第 2 行：$1 - 1 = 0$，$\lambda - (-1) = \lambda + 1$，$-1 - (-1) = 0$；
• 新第 3 行：$1 - 1 = 0$，$-1 - (-1) = 0$，$\lambda - (-1) = \lambda + 1$。
于是变成一个上三角行列式（主对角线元素直接连乘）：
$$= (\lambda - 2) \begin{vmatrix} 1 & -1 & -1 \\ 0 & \lambda + 1 & 0 \\ 0 & 0 & \lambda + 1 \end{vmatrix}
= (\lambda - 2) \cdot 1 \cdot (\lambda + 1) \cdot (\lambda + 1)
= (\lambda - 2)(\lambda + 1)^2 = 0.$$
令每个括号等于 $0$：$\lambda - 2 = 0 \implies \lambda_1 = 2$；$(\lambda + 1)^2 = 0 \implies \lambda_2 = \lambda_3 = -1$（二重根）。

<strong>【第 2 步：10 秒双检特征值】</strong>
• 查迹（加法）：特征值之和 $= 2 + (-1) + (-1) = 0$；原矩阵主对角线之和 $\mathrm{tr}(A) = 0 + 0 + 0 = 0$，相等！
• 查行列式（乘法）：特征值之积 $= 2 \times (-1) \times (-1) = 2$；口算 $|A| = 2$，完全吻合，放心往下算！

<strong>【第 3 步：代回 $\lambda_1 = 2$，解齐次方程组 $(2E - A)x = 0$】</strong>
把 $\lambda = 2$ 代入 $\lambda E - A$，主对角线全变成 $2$，其余是 $-1$：
$$2E - A = \begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix}.$$
为了避免一开始出现分数，先把第 1 行和第 2 行互换（$r_1 \leftrightarrow r_2$），再把新第 1 行乘以 $-1$（$-r_1$），让左上角变成 $1$：
$$\xrightarrow{r_1 \leftrightarrow r_2} \begin{pmatrix} -1 & 2 & -1 \\ 2 & -1 & -1 \\ -1 & -1 & 2 \end{pmatrix}
\xrightarrow{-r_1} \begin{pmatrix} 1 & -2 & 1 \\ 2 & -1 & -1 \\ -1 & -1 & 2 \end{pmatrix}.$$
用第 1 行的首元 $1$ 消掉下面两行的第 1 列：
• $r_2 - 2r_1$：$2 - 2(1) = 0$，$-1 - 2(-2) = -1 + 4 = 3$，$-1 - 2(1) = -3$；
• $r_3 + r_1$：$-1 + 1 = 0$，$-1 + (-2) = -3$，$2 + 1 = 3$。
$$\xrightarrow{\substack{r_2 - 2r_1 \\ r_3 + r_1}} \begin{pmatrix} 1 & -2 & 1 \\ 0 & 3 & -3 \\ 0 & -3 & 3 \end{pmatrix}.$$
第 2 行除以 $3$（$\frac{1}{3}r_2$）得 $(0, 1, -1)$；再用新第 2 行把第 3 行消成零（$r_3 + 3r_2$：$-3 + 3(1) = 0,\ 3 + 3(-1) = 0$），并把第 1 行第 2 列消成零（$r_1 + 2r_2$：$-2 + 2(1) = 0,\ 1 + 2(-1) = -1$）：
$$\xrightarrow{\frac{1}{3}r_2} \begin{pmatrix} 1 & -2 & 1 \\ 0 & 1 & -1 \\ 0 & -3 & 3 \end{pmatrix}
\xrightarrow{\substack{r_3 + 3r_2 \\ r_1 + 2r_2}} \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \end{pmatrix}.$$
还原成方程组：第 1 行是 $x_1 - x_3 = 0 \implies x_1 = x_3$；第 2 行是 $x_2 - x_3 = 0 \implies x_2 = x_3$。
$x_3$ 是自由变量，令 $x_3 = 1$，代回去得 $x_1 = 1,\ x_2 = 1$，所以基础解系为 $\xi_1 = (1, 1, 1)^T$。
因此，对应于 $\lambda_1 = 2$ 的全部特征向量为 $k_1(1, 1, 1)^T\ (k_1 \neq 0)$。

<strong>【第 4 步：代回二重根 $\lambda_2 = \lambda_3 = -1$，解 $(-E - A)x = 0$】</strong>
把 $\lambda = -1$ 代入 $\lambda E - A$，主对角线全变成 $-1$，其余还是 $-1$：
$$-E - A = \begin{pmatrix} -1 & -1 & -1 \\ -1 & -1 & -1 \\ -1 & -1 & -1 \end{pmatrix}.$$
三行完全一样！做 $r_2 - r_1,\ r_3 - r_1$ 后下面两行全变 $0$，再对第 1 行乘 $-1$：
$$\xrightarrow{\substack{r_2 - r_1 \\ r_3 - r_1}} \begin{pmatrix} -1 & -1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{-r_1} \begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.$$
只剩 1 个非零行，还原方程为 $x_1 + x_2 + x_3 = 0 \implies x_1 = -x_2 - x_3$。
有 $3 - 1 = 2$ 个自由变量 $x_2, x_3$：
• 令 $x_2 = 1,\ x_3 = 0$，代入得 $x_1 = -1 - 0 = -1$，得 $\xi_2 = (-1, 1, 0)^T$；
• 令 $x_2 = 0,\ x_3 = 1$，代入得 $x_1 = -0 - 1 = -1$，得 $\xi_3 = (-1, 0, 1)^T$。
因此，对应于 $\lambda_2 = \lambda_3 = -1$ 的全部特征向量为 $k_2(-1, 1, 0)^T + k_3(-1, 0, 1)^T$（$k_2, k_3$ 不全为 $0$）。

<strong>【第 5 步：5 秒验算 $A\xi_i = \lambda_i\xi_i$】</strong>
• $A\xi_1 = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 0+1+1 \\ 1+0+1 \\ 1+1+0 \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \\ 2 \end{pmatrix} = 2\xi_1$，对！
• $A\xi_2 = \begin{pmatrix} 0+1+0 \\ -1+0+0 \\ -1+1+0 \end{pmatrix} = \begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix} = (-1)\xi_2$，对！
• $A\xi_3 = \begin{pmatrix} 0+0+1 \\ -1+0+1 \\ -1+0+0 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix} = (-1)\xi_3$，100% 正确！`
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
            solution: String.raw`<strong>第 1 步（求特征值）【踩分点：4 分】</strong>：
把 $A$ 主对角线元素 $3, -1$ 前面加上“$\lambda -$”（注意 $\lambda - (-1) = \lambda + 1$），非对角线元素 $1, 5$ 全部变号成 $-1, -5$，列出特征方程 $|\lambda E - A| = 0$：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 3 & -1 \\ -5 & \lambda + 1 \end{vmatrix} = 0.$$
2 阶行列式直接“主对角线相乘 $-$ 副对角线相乘”，逐项展开：
$$(\lambda - 3)(\lambda + 1) - (-1) \times (-5) = (\lambda^2 + \lambda - 3\lambda - 3) - 5 = \lambda^2 - 2\lambda - 8 = 0.$$
用初中十字相乘法分解（找两个数相乘等于 $-8$、相加等于 $-2$，正是 $-4$ 和 $+2$）：
$$(\lambda - 4)(\lambda + 2) = 0.$$
解得矩阵 $A$ 的两个特征值为 $\lambda_1 = 4,\ \lambda_2 = -2$。

<strong>第 2 步（求 $\lambda_1 = 4$ 对应的特征向量）【踩分点：2 分】</strong>：
把 $\lambda_1 = 4$ 代入 $\lambda E - A$，逐元素算清楚：
• $(1,1)$ 位：$4 - 3 = 1$；$(1,2)$ 位：$-1$；
• $(2,1)$ 位：$-5$；$(2,2)$ 位：$4 + 1 = 5$。
列出系数矩阵 $(4E - A)$ 并做初等行变换（用第 2 行加上 5 倍第 1 行，即 $r_2 + 5r_1$：$-5 + 5(1) = 0$，$5 + 5(-1) = 0$）：
$$4E - A = \begin{pmatrix} 1 & -1 \\ -5 & 5 \end{pmatrix}
\xrightarrow{r_2 + 5r_1}
\begin{pmatrix} 1 & -1 \\ 0 & 0 \end{pmatrix}.$$
还原成方程：$1\cdot x_1 - 1\cdot x_2 = 0 \implies x_1 = x_2$。
令自由变量 $x_2 = 1$，代入得 $x_1 = 1$，故基础解系为 $\xi_1 = (1, 1)^T$。
因此，属于特征值 $\lambda_1 = 4$ 的全部特征向量为 $k_1 (1, 1)^T$（其中 $k_1 \neq 0$，千万别漏写！）。

<strong>第 3 步（求 $\lambda_2 = -2$ 对应的特征向量）【踩分点：2 分】</strong>：
把 $\lambda_2 = -2$ 代入 $\lambda E - A$，逐元素算清楚：
• $(1,1)$ 位：$-2 - 3 = -5$；$(1,2)$ 位：$-1$；
• $(2,1)$ 位：$-5$；$(2,2)$ 位：$-2 + 1 = -1$。
两行完全相同！做 $r_2 - r_1$ 把第 2 行消成零，再对第 1 行乘以 $-1$（$-r_1$）：
$$-2E - A = \begin{pmatrix} -5 & -1 \\ -5 & -1 \end{pmatrix}
\xrightarrow{r_2 - r_1}
\begin{pmatrix} -5 & -1 \\ 0 & 0 \end{pmatrix}
\xrightarrow{-r_1}
\begin{pmatrix} 5 & 1 \\ 0 & 0 \end{pmatrix}.$$
还原成方程：$5x_1 + x_2 = 0 \implies x_2 = -5x_1$。
这里选 $x_1$ 当自由变量最舒服（如果选 $x_2 = 1$ 会出现分数 $-\frac{1}{5}$），令 $x_1 = 1$，代入得 $x_2 = -5 \times 1 = -5$，故基础解系为 $\xi_2 = (1, -5)^T$。
因此，属于特征值 $\lambda_2 = -2$ 的全部特征向量为 $k_2 (1, -5)^T$（其中 $k_2 \neq 0$）。

<strong>第 4 步（判断能否相似对角化）【踩分点：2 分】</strong>：
因为 2 阶方阵 $A$ 有 $2$ 个互不相同的特征值 $\lambda_1 = 4,\ \lambda_2 = -2$（不同特征值的特征向量必线性无关，刚好凑满 $2$ 个），所以矩阵 $A$ 可以相似对角化。
（附注：若题目多问一句“写出 $P$ 和 $\Lambda$”，把 $\xi_1, \xi_2$ 竖着按列排成 $P = \begin{pmatrix} 1 & 1 \\ 1 & -5 \end{pmatrix}$，对应顺序把 $4, -2$ 放主对角线得 $\Lambda = \begin{pmatrix} 4 & 0 \\ 0 & -2 \end{pmatrix}$，即满足 $P^{-1}AP = \Lambda$。）`,
            checkTip: String.raw`① 查迹与行列式：$\lambda_1 + \lambda_2 = 4 + (-2) = 2$，原矩阵主对角线之和 $3 + (-1) = 2$（相等）；$\lambda_1 \lambda_2 = 4 \times (-2) = -8$，原矩阵行列式 $|A| = 3\times(-1) - 1\times 5 = -3 - 5 = -8$（相等）；② 查 $A\xi = \lambda\xi$：$A\xi_1 = \begin{pmatrix} 3\times 1 + 1\times 1 \\ 5\times 1 + (-1)\times 1 \end{pmatrix} = \begin{pmatrix} 4 \\ 4 \end{pmatrix} = 4\xi_1$，$A\xi_2 = \begin{pmatrix} 3\times 1 + 1\times(-5) \\ 5\times 1 + (-1)\times(-5) \end{pmatrix} = \begin{pmatrix} -2 \\ 10 \end{pmatrix} = -2\xi_2$，满分落袋！`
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
            explain: String.raw`记住两条黄金验算公式：① 矩阵的迹（主对角线之和）等于全部特征值相加：$\mathrm{tr}(A) = 2 + (-1) + 3 = 1 + 3 = 4$；② 矩阵的行列式等于全部特征值相乘：$|A| = 2 \times (-1) \times 3 = (-2) \times 3 = -6$。因此选 (A)。`
          },
          {
            id: 'q-c5-2',
            type: 'judge',
            stem: String.raw`判断：零向量 $0$ 是任意 $n$ 阶方阵 $A$ 对应于任意特征值 $\lambda$ 的特征向量。`,
            options: ['正确', '错误'],
            answer: 1,
            explain: String.raw`错误！特征向量讲的是“被 $A$ 作用后方向不变的特殊向量”，零向量没有方向，所以定义里死死规定了<strong>必须是【非零向量】$\xi \neq 0$</strong> 才叫特征向量。因此大题写特征向量时必须注明 $k \neq 0$（或 $k_1, k_2$ 不全为 $0$），漏写必扣分！`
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
            title: '第 1 步：搞懂并背熟“套壳映射表”（A 套什么壳，λ 就套什么壳）',
            body: String.raw`为什么能直接套壳？10 秒看懂原理：因为 $A\xi = \lambda\xi$，所以每出现一次 $A$ 乘在 $\xi$ 上，就可以把 $A$ 替换成数字 $\lambda$！比如 $A^2\xi = A(A\xi) = A(\lambda\xi) = \lambda(A\xi) = \lambda^2\xi$；又因为 $A^* = |A|A^{-1}$，所以 $A^*$ 对应的就是 $\frac{|A|}{\lambda}$。
设 $A$ 的特征值为 $\lambda$（对应特征向量 $\xi$），除 $A^T$ 外，下面这些新矩阵的特征向量全还是同一个 $\xi$：
• $kA \longmapsto k\lambda$（矩阵乘常数 $k$，特征值也乘 $k$）
• $A^m \longmapsto \lambda^m$（如 $A^2 \mapsto \lambda^2,\ A^3 \mapsto \lambda^3$）
• $f(A) = a_m A^m + \dots + a_1 A + a_0 E \longmapsto f(\lambda) = a_m \lambda^m + \dots + a_1 \lambda + a_0$（<strong>注意：常数项 $a_0 E$ 套壳后变成数字 $a_0$，千万别漏掉！</strong>）
• $A^{-1} \longmapsto \lambda^{-1} = \frac{1}{\lambda}$（前提 $A$ 可逆，即每个 $\lambda \neq 0$）
• $A^* \longmapsto |A|\lambda^{-1} = \frac{|A|}{\lambda}$（前提 $A$ 可逆；第一步先用 $|A| = \lambda_1\lambda_2\cdots\lambda_n$ 算出 $|A|$！）
• $A^T \longmapsto \lambda$（转置后特征值完全不变，但特征向量一般会变）`
          },
          {
            title: '第 2 步：求新矩阵的行列式 |g(A)| 直接把新特征值连乘',
            body: String.raw`碰到求 $|A^* + 3A - 2E|$ 这种行列式，千万别去硬算矩阵！只需两步：
1. 把 $A$ 的每一个特征值 $\lambda_1, \dots, \lambda_n$ 依次代入套壳公式，算出新矩阵的全部 $n$ 个特征值 $\mu_1, \dots, \mu_n$；
2. 利用“矩阵行列式 $=$ 全部特征值之积”，直接连乘出答案：
$$|g(A)| = \mu_1 \times \mu_2 \times \dots \times \mu_n.$$`
          },
          {
            title: '第 3 步：由矩阵方程 f(A) = O 反求特征值（直接换字母）',
            body: String.raw`看到 $A^2 = E$ 或 $A^2 - 5A + 6E = O$ 问 $A$ 的特征值：直接把矩阵方程里的 $A$ 换成数字 $\lambda$、把单位矩阵 $E$ 换成数字 $1$、把零矩阵 $O$ 换成数字 $0$，解普通的一元方程 $f(\lambda) = 0$，解出来的根就是 $A$ 特征值的全部可能取值！
<strong>避坑提醒</strong>：填空题必须写“$\lambda_1$ <strong>或</strong> $\lambda_2$”，不能写“和”（因为全部特征值可能都是同一个根）。`
          }
        ],
        demo: {
          title: '保姆级手算示范：求伴随与多项式组合的行列式（本校课件 5-2 例 2）',
          body: String.raw`设三阶方阵 $A$ 的特征值为 $1, -1, 2$，求 $|A^* + 3A - 2E|$。

1. <strong>先算 $|A|$</strong>：行列式等于全部特征值相乘：
$$|A| = 1 \times (-1) \times 2 = -2.$$
因为 $|A| = -2 \neq 0$，所以 $A$ 可逆，可以放心使用 $A^* \mapsto \frac{|A|}{\lambda} = \frac{-2}{\lambda}$。

2. <strong>写出套壳公式</strong>：把表达式 $A^* + 3A - 2E$ 里的 $A^*$ 换成 $-\frac{2}{\lambda}$、$A$ 换成 $\lambda$、$E$ 换成 $1$，得到新矩阵特征值公式：
$$\mu(\lambda) = -\frac{2}{\lambda} + 3\lambda - 2.$$

3. <strong>把三个特征值逐个代入计算（小学加减乘除）</strong>：
• 代入 $\lambda_1 = 1$：$\mu_1 = -\frac{2}{1} + 3 \times 1 - 2 = -2 + 3 - 2 = -1$；
• 代入 $\lambda_2 = -1$：$\mu_2 = -\frac{2}{-1} + 3 \times (-1) - 2 = 2 - 3 - 2 = -3$；
• 代入 $\lambda_3 = 2$：$\mu_3 = -\frac{2}{2} + 3 \times 2 - 2 = -1 + 6 - 2 = 3$。

4. <strong>全部新特征值连乘出行列式</strong>：
$$|A^* + 3A - 2E| = \mu_1 \times \mu_2 \times \mu_3 = (-1) \times (-3) \times 3 = 3 \times 3 = 9.$$`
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
            solution: String.raw`<strong>第 (1) 题解析【踩分点：2 分】</strong>：
设 $\lambda$ 是 $A$ 的任意一个特征值，$\xi \neq 0$ 为对应的特征向量，则 $A\xi = \lambda\xi$。
两边同时左乘 $A$：左边变成 $A^2\xi$，右边变成 $A(\lambda\xi) = \lambda(A\xi) = \lambda(\lambda\xi) = \lambda^2\xi$。
又因为题目给了 $A^2 = E$，所以左边 $A^2\xi = E\xi = \xi$，于是得到：
$$\lambda^2\xi = \xi \implies (\lambda^2 - 1)\xi = 0.$$
因为特征向量 $\xi \neq 0$，只能让前面的系数为 $0$，即 $\lambda^2 - 1 = 0 \implies (\lambda - 1)(\lambda + 1) = 0$，解得 $\lambda = 1$ 或 $\lambda = -1$。
（速记：直接把 $A^2 = E$ 换成 $\lambda^2 = 1 \implies \lambda = 1$ 或 $-1$；注意填“$1$ 或 $-1$”，不能说同时必有 $1$ 和 $-1$，例如 $A = E$ 特征值全为 $1$！）

<strong>第 (2) 题解析【踩分点：2 分】</strong>：
直接套多项式映射：把 $A^2 + A - E$ 里的 $A$ 换成 $\lambda$、$E$ 换成 $1$，变成 $\lambda^2 + \lambda - 1$。
将 $\lambda = 3$ 代入计算：
$$3^2 + 3 - 1 = 9 + 3 - 1 = 12 - 1 = 11.$$
故必有特征值 $11$，选 (B)。

<strong>第 (3) 题解析【踩分点：2 分】</strong>：
1. 先算 $|A|$：全部特征值相乘，$|A| = 1 \times 2 \times 3 = 6 \neq 0$（故 $A$ 可逆，可用 $A^* \mapsto \frac{|A|}{\lambda}$）；
2. 写出 $-A^* + 3A + 2E$ 的套壳公式（注意最前面的负号别漏！）：
$$\mu(\lambda) = -\frac{|A|}{\lambda} + 3\lambda + 2 = -\frac{6}{\lambda} + 3\lambda + 2.$$
3. 依次代入 $\lambda = 1, 2, 3$ 逐项算清楚：
   • 当 $\lambda_1 = 1$ 时：$\mu_1 = -\frac{6}{1} + 3 \times 1 + 2 = -6 + 3 + 2 = -1$；
   • 当 $\lambda_2 = 2$ 时：$\mu_2 = -\frac{6}{2} + 3 \times 2 + 2 = -3 + 6 + 2 = 5$；
   • 当 $\lambda_3 = 3$ 时：$\mu_3 = -\frac{6}{3} + 3 \times 3 + 2 = -2 + 9 + 2 = 9$；
4. 把算出来的三个新特征值全部相乘，就是行列式：
$$|-A^* + 3A + 2E| = \mu_1 \times \mu_2 \times \mu_3 = (-1) \times 5 \times 9 = -45.$$`,
            checkTip: String.raw`选填题“特例法” 5 秒神验——对第 (3) 题直接取对角阵 $A = \mathrm{diag}(1, 2, 3)$，它的伴随阵就是对角元各自取另外两数的乘积 $A^* = \mathrm{diag}(2\times 3,\ 1\times 3,\ 1\times 2) = \mathrm{diag}(6, 3, 2)$，代入 $-A^* + 3A + 2E$ 得对角线为 $-6+3+2=-1$、$-3+6+2=5$、$-2+9+2=9$，连乘 $(-1)\times 5\times 9 = -45$，一模一样！`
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
            explain: String.raw`零基础先认出“马甲”：伴随矩阵 $A^*$ 的主对角线元素正是 $A_{11}, A_{22}, A_{33}$，所以 $A_{11} + A_{22} + A_{33}$ 其实就是伴随矩阵的迹 $\mathrm{tr}(A^*)$（等于 $A^*$ 全部特征值之和）！第一步算 $|A| = 1 \times 2 \times (-2) = -4$；第二步套公式 $A^* \mapsto \frac{|A|}{\lambda} = \frac{-4}{\lambda}$，依次代入 $1, 2, -2$ 得 $A^*$ 的三个特征值：$\frac{-4}{1} = -4$、$\frac{-4}{2} = -2$、$\frac{-4}{-2} = 2$；第三步相加：$-4 + (-2) + 2 = -4$，选 (A)。`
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
            title: '第 1 步：先列“迹相等”方程（最省力！）',
            body: String.raw`因为相似矩阵 $A \sim B$ 只是换坐标系看同一个变换，所以主对角线元素之和（迹）一定相等：$\mathrm{tr}(A) = \mathrm{tr}(B)$。把 $A$ 和 $B$ 的主对角线数字各自加起来画等号，往往一步直接算出 1 个未知数！`
          },
          {
            title: '第 2 步：再列“行列式相等”方程',
            body: String.raw`因为 $A \sim B$，必有 $|A| = |B|$。分别算出两个行列式（有 $0$ 的行/列优先按它展开，对角阵/三角阵直接把主对角线相乘）令它们相等。`
          },
          {
            title: '第 3 步：联立解方程组 + 极端情形补救',
            body: String.raw`绝大部分题只有 2 个未知数，联立上面两式直接解出答案！万一遇到 3 个未知数或某式恒等，再补用：
• 特征多项式相同 $|\lambda E - A| = |\lambda E - B|$（特别是当 $B$ 是对角阵时，$B$ 主对角线上的每个数 $\lambda_0$ 都是 $A$ 的特征值，直接代入 $|\lambda_0 E - A| = 0$）；
• 或秩相等 $R(\lambda_0 E - A) = R(\lambda_0 E - B)$。
最后把算出来的未知数代回 $A$ 和 $B$，快速复核主对角线之和与行列式确实相等。`
          }
        ],
        demo: {
          title: '保姆级手算示范：2 阶相似矩阵反求参数（第十一次作业 5.3 第 3 题）',
          body: String.raw`已知 $A = \begin{pmatrix} 4 & a \\ 2 & b \end{pmatrix}$ 与 $B = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}$ 相似，求 $a, b$ 的值及 $A$ 的特征值。

1. <strong>列迹相等方程（主对角线相加相等）</strong>：
• $\mathrm{tr}(A) = 4 + b$；
• $\mathrm{tr}(B) = 2 + (-1) = 1$。
令它们相等：$4 + b = 1 \implies b = 1 - 4 = -3$（一步出 $b$！）。

2. <strong>列行列式相等方程（2 阶主对角乘积减副对角乘积）</strong>：
• $|A| = 4 \times b - a \times 2 = 4b - 2a$；
• $|B| = 2 \times (-1) - 0 \times 0 = -2$。
令它们相等：$4b - 2a = -2$。

3. <strong>把 $b = -3$ 代入求 $a$</strong>：
$$4 \times (-3) - 2a = -2 \implies -12 - 2a = -2 \implies -2a = -2 + 12 = 10 \implies a = -5.$$

4. <strong>秒答 $A$ 的特征值</strong>：相似矩阵特征值一模一样，$B$ 是对角矩阵，特征值直接读主对角线为 $2$ 和 $-1$，所以 $A$ 的特征值也是 $2, -1$。

5. <strong>验算</strong>：把 $a = -5,\ b = -3$ 代回 $A = \begin{pmatrix} 4 & -5 \\ 2 & -3 \end{pmatrix}$，算特征方程 $|\lambda E - A| = \begin{vmatrix} \lambda - 4 & 5 \\ -2 & \lambda + 3 \end{vmatrix} = (\lambda - 4)(\lambda + 3) - 5\times(-2) = (\lambda^2 - \lambda - 12) + 10 = \lambda^2 - \lambda - 2 = (\lambda - 2)(\lambda + 1) = 0$，特征值确为 $2, -1$！`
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
            solution: String.raw`<strong>第 (1) 题解析</strong>：
1. <strong>列迹相等方程【踩分点：1 分】</strong>：
   • $\mathrm{tr}(A) = 0 + 3 + a = a + 3$；
   • $\mathrm{tr}(B) = 1 + b + 1 = b + 2$。
   由 $\mathrm{tr}(A) = \mathrm{tr}(B)$ 得 $a + 3 = b + 2$，移项得 $b = a + 1$。

2. <strong>列行列式相等方程【踩分点：1 分】</strong>：
   • 先算 $|B|$：观察第 1 列是 $(1, 0, 0)^T$，只有 $(1,1)$ 位是非零的 $1$，按第 1 列展开（符号 $(-1)^{1+1} = +1$）：
     $$|B| = 1 \times \begin{vmatrix} b & 0 \\ 3 & 1 \end{vmatrix} = 1 \times (b \times 1 - 0 \times 3) = b.$$
   • 再算 $|A|$：观察第 1 列是 $(0, -1, 1)^T$，把第 2 行加到第 3 行（$r_3 + r_2$），把左下角的 $1$ 消成 $0$：
     新第 3 行：$1 + (-1) = 0$，$-2 + 3 = 1$，$a + (-3) = a - 3$。
     $$|A| = \begin{vmatrix} 0 & 2 & -3 \\ -1 & 3 & -3 \\ 1 & -2 & a \end{vmatrix}
     \overset{r_3 + r_2}{=}
     \begin{vmatrix} 0 & 2 & -3 \\ -1 & 3 & -3 \\ 0 & 1 & a - 3 \end{vmatrix}.$$
     此时第 1 列只有 $(2,1)$ 位是非零元素 $-1$，按第 1 列展开（注意代数余子式符号 $(-1)^{2+1} = -1$）：
     $$|A| = (-1) \times (-1)^{2+1} \begin{vmatrix} 2 & -3 \\ 1 & a - 3 \end{vmatrix}
     = (+1) \times \big[2(a - 3) - (-3)\times 1\big]
     = (2a - 6) + 3 = 2a - 3.$$
   • 由 $|A| = |B|$ 得：$2a - 3 = b$。

3. <strong>联立求解</strong>：把 $b = a + 1$ 代入 $2a - 3 = b$，得：
$$2a - 3 = a + 1 \implies 2a - a = 1 + 3 \implies a = 4.$$
再代回 $b = a + 1 = 4 + 1 = 5$。故 $a = 4,\ b = 5$，选 (B)。

<strong>第 (2) 题解析</strong>：
1. <strong>先算行列式相等（一步先出 $y$！）【踩分点：一半】</strong>：
   • 算 $|A|$：第 1 行只有 $(1,1)$ 位是 $2$，其余是 $0$，按第 1 行展开：
     $$|A| = 2 \times \begin{vmatrix} 0 & 1 \\ 1 & x \end{vmatrix} = 2 \times (0 \times x - 1 \times 1) = 2 \times (-1) = -2.$$
   • 算 $|B|$：$B$ 是对角矩阵，主对角线直接连乘：
     $$|B| = 2 \times y \times (-1) = -2y.$$
   由 $|A| = |B|$ 得 $-2 = -2y \implies y = 1$。

2. <strong>再列迹相等（一步出 $x$！）【踩分点：一半】</strong>：
   • $\mathrm{tr}(A) = 2 + 0 + x = 2 + x$；
   • $\mathrm{tr}(B) = 2 + y + (-1) = 1 + y$。
   把 $y = 1$ 代入 $\mathrm{tr}(B)$ 得 $1 + 1 = 2$。由 $\mathrm{tr}(A) = \mathrm{tr}(B)$ 得：
   $$2 + x = 2 \implies x = 0.$$
3. <strong>结论</strong>：$x = 0,\ y = 1$。`,
            checkTip: String.raw`把 (2) 中 $x = 0,\ y = 1$ 代回 $A$，算 $|\lambda E - A| = \begin{vmatrix} \lambda - 2 & 0 & 0 \\ 0 & \lambda & -1 \\ 0 & -1 & \lambda \end{vmatrix} = (\lambda - 2)(\lambda^2 - 1) = (\lambda - 2)(\lambda - 1)(\lambda + 1) = 0$，特征值恰为 $2, 1, -1$，与对角阵 $B = \mathrm{diag}(2, 1, -1)$ 完全一致且 3 个特征值互异，必然相似！`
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
            explain: String.raw`第一步用迹相等：$\mathrm{tr}(A) = 1 + 3 = 4$，$\mathrm{tr}(B) = 5 + b$，令 $5 + b = 4 \implies b = -1$；第二步用行列式相等：$|A| = 1 \times 3 - 2 \times a = 3 - 2a$，$|B| = 5 \times b = 5 \times (-1) = -5$，令 $3 - 2a = -5 \implies -2a = -8 \implies a = 4$。选 (A)。`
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
            body: String.raw`按题型 5.1 求出 $n$ 阶矩阵 $A$ 的全部 $n$ 个特征值（有重根按重数写齐，并用“迹之和”与“行列式之积” 10 秒双检）。`
          },
          {
            title: '第 2 步：看特征值有没有重根，走双通道秒判',
            body: String.raw`<strong>核心一句话</strong>：$n$ 阶矩阵能不能相似对角化，就看<strong>能不能凑齐 $n$ 个线性无关的特征向量</strong>！
• <strong>绿色通道（全是单根）</strong>：如果 $n$ 个特征值互不相同，每个单根自带 1 个特征向量，且不同特征值的特征向量天然线性无关，刚好凑满 $n$ 个！直接写结论：“$A$ 有 $n$ 个互不相同的特征值，因此 $A$ 可以相似对角化！”
• <strong>重根检验通道（遇到 $k$ 重根 $\lambda_0$）</strong>：把 $\lambda_0$ 代入构造 $(\lambda_0 E - A)$，只做初等行变换求非零行数（即秩 $R(\lambda_0 E - A)$），算出这个重根能贡献的线性无关特征向量个数（也就是自由变量个数）：$s = n - R(\lambda_0 E - A)$。
  - 若每个 $k$ 重根都满足 $n - R(\lambda_0 E - A) = k$（即 $R(\lambda_0 E - A) = n - k$），说明一个都没少，凑满 $n$ 个，<strong>可以</strong>相似对角化！
  - 只要有任意一个 $k$ 重根出现 $n - R(\lambda_0 E - A) < k$，说明凑不够 $n$ 个，立刻停笔下结论：“$A$ <strong>不能</strong>相似对角化！”`
          },
          {
            title: String.raw`第 3 步：按列拼 $P$，严格一一对齐 $\Lambda$`,
            body: String.raw`若能对角化，把求出的 $n$ 个线性无关特征向量 $\xi_1, \xi_2, \dots, \xi_n$ 按列竖着排好组成可逆矩阵 $P$，把对应的特征值排在主对角线上组成 $\Lambda$：
$$P = (\xi_1, \xi_2, \dots, \xi_n), \qquad \Lambda = \begin{pmatrix} \lambda_1 & & & \\ & \lambda_2 & & \\ & & \ddots & \\ & & & \lambda_n \end{pmatrix},$$
满足 $P^{-1}AP = \Lambda$。
<strong>绝对红线</strong>：$P$ 的第 1、2、3 列顺序必须与 $\Lambda$ 对角线上的 $\lambda_1, \lambda_2, \lambda_3$ <strong>死死一一对应</strong>！第 $j$ 列放谁的特征向量，对角线第 $j$ 个位置就必须放谁的特征值。
若题目反过来给 $P, \Lambda$ 求原矩阵 $A$，则把 $P^{-1}AP = \Lambda$ 两边左乘 $P$、右乘 $P^{-1}$，得 $A = P\Lambda P^{-1}$。`
          },
          {
            title: '第 4 步：10 秒不求逆验算',
            body: String.raw`千万别在考场上硬算 $P^{-1}$ 再去乘 $P^{-1}AP$！直接验算等价式 $AP = P\Lambda$（也就是逐列检查每个 $A\xi_i = \lambda_i\xi_i$），再确认 $P$ 的各列线性无关（$|P| \neq 0$）就 100% 稳了！`
          }
        ],
        demo: {
          title: '保姆级零跳步示范：3 阶含二重根对角化正例 + 一句话反例对照',
          body: String.raw`判断矩阵 $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 1 \\ 0 & 1 & 2 \end{pmatrix}$ 能否相似对角化；若能，求出可逆矩阵 $P$ 和对角矩阵 $\Lambda$，使 $P^{-1}AP = \Lambda$。

1. <strong>求特征值</strong>：主对角线写 $\lambda - a_{ii}$，其余变号：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 1 & 0 & 0 \\ 0 & \lambda - 2 & -1 \\ 0 & -1 & \lambda - 2 \end{vmatrix}.$$
第 1 行只有 $(1,1)$ 位非零，直接按第 1 行展开降成 2 阶：
$$= (\lambda - 1) \begin{vmatrix} \lambda - 2 & -1 \\ -1 & \lambda - 2 \end{vmatrix}
= (\lambda - 1)\big[(\lambda - 2)^2 - (-1)\times(-1)\big]
= (\lambda - 1)\big[(\lambda - 2)^2 - 1^2\big].$$
用初中平方差公式 $a^2 - b^2 = (a - b)(a + b)$ 分解中括号里的式子：
$$(\lambda - 2)^2 - 1^2 = \big[(\lambda - 2) - 1\big]\big[(\lambda - 2) + 1\big] = (\lambda - 3)(\lambda - 1).$$
乘回前面的 $(\lambda - 1)$，得到：
$$|\lambda E - A| = (\lambda - 1)^2(\lambda - 3) = 0.$$
解得特征值：$\lambda_1 = \lambda_2 = 1$（二重根），$\lambda_3 = 3$（单根）。
（10 秒双检：迹 $= 1 + 1 + 3 = 5 = 1 + 2 + 2$；行列式 $= 1\times 1\times 3 = 3 = 1\times(2\times 2 - 1\times 1)$，全对！）

2. <strong>检验二重根 $\lambda = 1$ 并求特征向量</strong>：
把 $\lambda = 1$ 代入 $\lambda E - A$，逐元素算出：$1 - 1 = 0$，$1 - 2 = -1$：
$$E - A = \begin{pmatrix} 0 & 0 & 0 \\ 0 & -1 & -1 \\ 0 & -1 & -1 \end{pmatrix}.$$
把第 1 行和第 2 行互换（$r_1 \leftrightarrow r_2$），再用新第 3 行减新第 1 行（$r_3 - r_1$：$-1 - (-1) = 0$），最后第 1 行乘 $-1$：
$$\xrightarrow{r_1 \leftrightarrow r_2} \begin{pmatrix} 0 & -1 & -1 \\ 0 & 0 & 0 \\ 0 & -1 & -1 \end{pmatrix}
\xrightarrow{r_3 - r_1} \begin{pmatrix} 0 & -1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{-r_1} \begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.$$
只剩 1 个非零行，即 $R(E - A) = 1$。自由变量个数 $= 3 - 1 = 2$，<strong>恰好等于重数 $2$</strong>，所以 $A$ 可以相似对角化！
还原方程：$0\cdot x_1 + 1\cdot x_2 + 1\cdot x_3 = 0 \implies x_2 = -x_3$（注意：$x_1$ 系数全是 $0$，所以 $x_1$ 也是自由变量！自由变量为 $x_1, x_3$）：
• 令 $x_1 = 1,\ x_3 = 0 \implies x_2 = 0$，得 $\xi_1 = (1, 0, 0)^T$；
• 令 $x_1 = 0,\ x_3 = 1 \implies x_2 = -1$，得 $\xi_2 = (0, -1, 1)^T$。

3. <strong>求单根 $\lambda_3 = 3$ 的特征向量</strong>：
把 $\lambda = 3$ 代入 $\lambda E - A$：$3 - 1 = 2$，$3 - 2 = 1$：
$$3E - A = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & -1 \\ 0 & -1 & 1 \end{pmatrix}
\xrightarrow{\frac{1}{2}r_1} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & -1 \\ 0 & -1 & 1 \end{pmatrix}
\xrightarrow{r_3 + r_2} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \end{pmatrix}.$$
还原方程：$x_1 = 0$，$x_2 - x_3 = 0 \implies x_2 = x_3$。令自由变量 $x_3 = 1$，得 $x_2 = 1$，基础解系 $\xi_3 = (0, 1, 1)^T$。

4. <strong>按严格对应顺序拼出 $P$ 与 $\Lambda$</strong>：
第 1 列放 $\xi_1$（对应 $\lambda_1 = 1$）、第 2 列放 $\xi_2$（对应 $\lambda_2 = 1$）、第 3 列放 $\xi_3$（对应 $\lambda_3 = 3$）：
$$P = (\xi_1, \xi_2, \xi_3) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 1 \\ 0 & 1 & 1 \end{pmatrix}, \qquad
\Lambda = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 3 \end{pmatrix},$$
满足 $P^{-1}AP = \Lambda$。（验算：$|P| = 1\times(-1 - 1) = -2 \neq 0$，且 $AP = P\Lambda$，完全正确！）

<strong>【一句话反例对照】</strong>：若把矩阵改成 $\widetilde{A} = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 3 \end{pmatrix}$，它是上三角阵，特征值直接读主对角线仍是 $1, 1, 3$；但算 $E - \widetilde{A} = \begin{pmatrix} 0 & -1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -2 \end{pmatrix}$，非零行有 $2$ 行（秩为 $2$），二重根只凑出 $3 - 2 = 1 < 2$ 个线性无关特征向量，立刻判死刑：不能相似对角化！`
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
            solution: String.raw`<strong>【先解 (1) 矩阵 $A$】</strong>：
<strong>1. 凑公因式求特征值【踩分点：3 分】</strong>：
先写出 $|\lambda E - A|$（主对角线写 $\lambda - a_{ii}$，其余全部变号）：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 1 & 3 & -3 \\ -3 & \lambda + 5 & -3 \\ -6 & 6 & \lambda - 4 \end{vmatrix}.$$
观察第 1 列和第 2 列：第 3 行恰好是 $-6$ 和 $+6$，相加直接得 $0$！于是做列变换 $c_1 + c_2$（把第 2 列加到第 1 列上），逐元素算清楚：
• 第 1 行新首元：$(\lambda - 1) + 3 = \lambda + 2$；
• 第 2 行新首元：$-3 + (\lambda + 5) = \lambda + 2$；
• 第 3 行新首元：$-6 + 6 = 0$。
太爽了，第 1 列立刻凑出公因式 $(\lambda + 2)$ 和一个 $0$！把 $(\lambda + 2)$ 提到行列式外面：
$$\overset{c_1 + c_2}{=} \begin{vmatrix} \lambda + 2 & 3 & -3 \\ \lambda + 2 & \lambda + 5 & -3 \\ 0 & 6 & \lambda - 4 \end{vmatrix}
= (\lambda + 2) \begin{vmatrix} 1 & 3 & -3 \\ 1 & \lambda + 5 & -3 \\ 0 & 6 & \lambda - 4 \end{vmatrix}.$$
接着用第 2 行减第 1 行（$r_2 - r_1$）消掉第 2 行的首元 $1$：
• 新第 2 行：$1 - 1 = 0$，$(\lambda + 5) - 3 = \lambda + 2$，$-3 - (-3) = 0$。
$$= (\lambda + 2) \begin{vmatrix} 1 & 3 & -3 \\ 0 & \lambda + 2 & 0 \\ 0 & 6 & \lambda - 4 \end{vmatrix}.$$
按第 1 列展开降成 2 阶，再算 2 阶“主对角乘积 $-$ 副对角乘积”：
$$= (\lambda + 2) \cdot 1 \cdot \begin{vmatrix} \lambda + 2 & 0 \\ 6 & \lambda - 4 \end{vmatrix}
= (\lambda + 2)\big[(\lambda + 2)(\lambda - 4) - 0 \times 6\big]
= (\lambda + 2)^2(\lambda - 4) = 0.$$
解得 $A$ 的特征值为：$\lambda_1 = \lambda_2 = -2$（二重根），$\lambda_3 = 4$（单根）。

<strong>2. 检验二重根 $\lambda_1 = \lambda_2 = -2$ 并求特征向量【踩分点：3 分】</strong>：
把 $\lambda = -2$ 代入 $\lambda E - A$，主对角线分别算得：$-2 - 1 = -3$，$-2 + 5 = 3$，$-2 - 4 = -6$：
$$-2E - A = \begin{pmatrix} -3 & 3 & -3 \\ -3 & 3 & -3 \\ -6 & 6 & -6 \end{pmatrix}.$$
一眼看出三行成比例！做 $r_2 - r_1$（$-3-(-3)=0,\ 3-3=0,\ -3-(-3)=0$）和 $r_3 - 2r_1$（$-6-2(-3)=0,\ 6-2(3)=0,\ -6-2(-3)=0$），再把第 1 行除以 $-3$（$-\frac{1}{3}r_1$）：
$$\xrightarrow{\substack{r_2 - r_1 \\ r_3 - 2r_1}} \begin{pmatrix} -3 & 3 & -3 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{-\frac{1}{3}r_1} \begin{pmatrix} 1 & -1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.$$
只剩 $1$ 个非零行，即 $R(-2E - A) = 1$。线性无关特征向量个数 $= 3 - 1 = 2$，<strong>等于重数 $2$</strong>，故 $A$ 可以相似对角化！
还原方程：$x_1 - x_2 + x_3 = 0 \implies x_1 = x_2 - x_3$。自由变量为 $x_2, x_3$：
• 令 $x_2 = 1,\ x_3 = 0$，代入得 $x_1 = 1 - 0 = 1$，得 $\xi_1 = (1, 1, 0)^T$；
• 令 $x_2 = 0,\ x_3 = 1$，代入得 $x_1 = 0 - 1 = -1$，得 $\xi_2 = (-1, 0, 1)^T$。

<strong>3. 求单根 $\lambda_3 = 4$ 对应的特征向量【踩分点：2 分】</strong>：
把 $\lambda = 4$ 代入 $\lambda E - A$，主对角线分别算得：$4 - 1 = 3$，$4 + 5 = 9$，$4 - 4 = 0$：
$$4E - A = \begin{pmatrix} 3 & 3 & -3 \\ -3 & 9 & -3 \\ -6 & 6 & 0 \end{pmatrix}.$$
先让第 1 行除以 $3$（$\frac{1}{3}r_1$）把左上角变成 $1$：
$$\xrightarrow{\frac{1}{3}r_1} \begin{pmatrix} 1 & 1 & -1 \\ -3 & 9 & -3 \\ -6 & 6 & 0 \end{pmatrix}.$$
用第 1 行消去下面两行的第 1 列：
• $r_2 + 3r_1$：$-3 + 3(1) = 0$，$9 + 3(1) = 12$，$-3 + 3(-1) = -6$；
• $r_3 + 6r_1$：$-6 + 6(1) = 0$，$6 + 6(1) = 12$，$0 + 6(-1) = -6$。
$$\xrightarrow{\substack{r_2 + 3r_1 \\ r_3 + 6r_1}} \begin{pmatrix} 1 & 1 & -1 \\ 0 & 12 & -6 \\ 0 & 12 & -6 \end{pmatrix}.$$
第 2、3 行一模一样！做 $r_3 - r_2$ 把第 3 行变全零，第 2 行除以 $12$（$\frac{1}{12}r_2$）得 $(0, 1, -\frac{1}{2})$，再做 $r_1 - r_2$（$1-1=0,\ -1 - (-\frac{1}{2}) = -\frac{1}{2}$）：
$$\xrightarrow{\substack{r_3 - r_2 \\ \frac{1}{12}r_2}} \begin{pmatrix} 1 & 1 & -1 \\ 0 & 1 & -\frac{1}{2} \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{r_1 - r_2} \begin{pmatrix} 1 & 0 & -\frac{1}{2} \\ 0 & 1 & -\frac{1}{2} \\ 0 & 0 & 0 \end{pmatrix}.$$
还原方程组：$x_1 = \frac{1}{2}x_3$，$x_2 = \frac{1}{2}x_3$。为了消去分数，令自由变量 $x_3 = 2$，代入得 $x_1 = 1,\ x_2 = 1$，故基础解系为 $\xi_3 = (1, 1, 2)^T$。

<strong>4. 按严格对应顺序拼出 $P$ 与 $\Lambda$【踩分点：2 分】</strong>：
第 1、2、3 列分别放 $\xi_1, \xi_2, \xi_3$，对应 $\Lambda$ 主对角线必须按同样顺序放 $-2, -2, 4$：
$$P = (\xi_1, \xi_2, \xi_3) = \begin{pmatrix} 1 & -1 & 1 \\ 1 & 0 & 1 \\ 0 & 1 & 2 \end{pmatrix}, \qquad
\Lambda = \begin{pmatrix} -2 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & 4 \end{pmatrix},$$
使得 $P^{-1}AP = \Lambda$。

<strong>【再解 (2) 矩阵 $B$（反例对比！）】</strong>：
<strong>1. 同样用 $c_1 + c_2$ 凑公因式求特征值【踩分点：4 分】</strong>：
写出 $|\lambda E - B|$（主对角线 $\lambda - (-3) = \lambda + 3$，$\lambda - 5$，$\lambda - (-2) = \lambda + 2$，其余变号）：
$$|\lambda E - B| = \begin{vmatrix} \lambda + 3 & -1 & 1 \\ 7 & \lambda - 5 & 1 \\ 6 & -6 & \lambda + 2 \end{vmatrix}.$$
观察第 3 行有 $6$ 和 $-6$，同样做 $c_1 + c_2$，逐元素算清楚：
• 第 1 行新首元：$(\lambda + 3) + (-1) = \lambda + 2$；
• 第 2 行新首元：$7 + (\lambda - 5) = \lambda + 2$；
• 第 3 行新首元：$6 + (-6) = 0$。
提出第 1 列公因式 $(\lambda + 2)$：
$$\overset{c_1 + c_2}{=} \begin{vmatrix} \lambda + 2 & -1 & 1 \\ \lambda + 2 & \lambda - 5 & 1 \\ 0 & -6 & \lambda + 2 \end{vmatrix}
= (\lambda + 2) \begin{vmatrix} 1 & -1 & 1 \\ 1 & \lambda - 5 & 1 \\ 0 & -6 & \lambda + 2 \end{vmatrix}.$$
做 $r_2 - r_1$（新第 2 行：$1 - 1 = 0$，$(\lambda - 5) - (-1) = \lambda - 4$，$1 - 1 = 0$），再按第 1 列展开降成 2 阶：
$$= (\lambda + 2) \begin{vmatrix} 1 & -1 & 1 \\ 0 & \lambda - 4 & 0 \\ 0 & -6 & \lambda + 2 \end{vmatrix}
= (\lambda + 2)\big[(\lambda - 4)(\lambda + 2) - 0 \times (-6)\big]
= (\lambda + 2)^2(\lambda - 4) = 0.$$
算出来的特征值与 $A$ 一模一样：$\lambda_1 = \lambda_2 = -2,\ \lambda_3 = 4$！

<strong>2. 检验二重根 $\lambda_1 = \lambda_2 = -2$【踩分点：6 分】</strong>：
把 $\lambda = -2$ 代入 $\lambda E - B$，主对角线分别算得：$-2 + 3 = 1$，$-2 - 5 = -7$，$-2 + 2 = 0$：
$$-2E - B = \begin{pmatrix} 1 & -1 & 1 \\ 7 & -7 & 1 \\ 6 & -6 & 0 \end{pmatrix}.$$
用第 1 行消去第 2、3 行的首元：
• $r_2 - 7r_1$：$7 - 7(1) = 0$，$-7 - 7(-1) = 0$，$1 - 7(1) = -6$；
• $r_3 - 6r_1$：$6 - 6(1) = 0$，$-6 - 6(-1) = 0$，$0 - 6(1) = -6$。
$$\xrightarrow{\substack{r_2 - 7r_1 \\ r_3 - 6r_1}} \begin{pmatrix} 1 & -1 & 1 \\ 0 & 0 & -6 \\ 0 & 0 & -6 \end{pmatrix}
\xrightarrow{r_3 - r_2} \begin{pmatrix} 1 & -1 & 1 \\ 0 & 0 & -6 \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{-\frac{1}{6}r_2} \begin{pmatrix} 1 & -1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}
\xrightarrow{r_1 - r_2} \begin{pmatrix} 1 & -1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}.$$
数一下非零行：有 $2$ 个非零行，即 $R(-2E - B) = 2$！
所以二重根只凑出了 $3 - R(-2E - B) = 3 - 2 = 1 < 2$ 个线性无关特征向量！
立刻下结论：<strong>矩阵 $B$ 不能相似对角化！</strong>（同时也顺手证明了：$A$ 与 $B$ 特征值完全一样，但 $A$ 能对角化、$B$ 不能，所以 $A$ 与 $B$ 不相似！）`,
            checkTip: String.raw`① 查迹：$\mathrm{tr}(A) = 1 + (-5) + 4 = 0 = (-2) + (-2) + 4$，$\mathrm{tr}(B) = (-3) + 5 + (-2) = 0 = (-2) + (-2) + 4$；② 查 $AP = P\Lambda$：$A\xi_1 = (-2, -2, 0)^T = -2\xi_1$，$A\xi_2 = (2, 0, -2)^T = -2\xi_2$，$A\xi_3 = (4, 4, 8)^T = 4\xi_3$，且 $|P| = 2 \neq 0$，全部通过！`
          },
          {
            id: 'p5-5',
            title: '母题 5.5：由特征值与特征向量反求矩阵 A & 可对角化与秩的逆向填空（试卷 1-A & 2-B 真题）',
            source: '线性代数试卷 1-A 二.3（3 分）；线性代数试卷 2-B 二.3（3 分）',
            question: String.raw`(1) 设 2 阶方阵 $A$ 的特征值为 $1$ 和 $2$，它们对应的特征向量分别是 $(1, 2)^T$ 和 $(1, 3)^T$，则 $A = $ ______。
(2) 设三阶矩阵 $A$ 的特征值为 $1, 2, 2$，且 $A$ 能够相似对角化，则 $R(2E - A) = $ ______。`,
            eye: String.raw`(1) 已知全部特征值和对应特征向量反求 $A$，立刻倒用 $P^{-1}AP = \Lambda \implies A = P\Lambda P^{-1}$；(2) 有 $k$ 重根且可对角化求 $R(\lambda_0 E - A)$，直接套 $n - R(\lambda_0 E - A) = k$！`,
            solution: String.raw`<strong>第 (1) 题解析【踩分点：3 分】</strong>：
1. 按严格对应顺序拼出 $P$ 与 $\Lambda$（第 1 列放特征值 $1$ 的向量，第 2 列放特征值 $2$ 的向量）：
$$P = \begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}, \qquad \Lambda = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}.$$
2. 用 2 阶求逆口诀“主对调、副变号、除以行列式”算出 $P^{-1}$：
   • 先算 $|P| = 1 \times 3 - 1 \times 2 = 3 - 2 = 1$；
   • 主对角线 $1$ 和 $3$ 对调，副对角线 $1$ 和 $2$ 变号成 $-1$ 和 $-2$，再除以 $|P| = 1$：
$$P^{-1} = \frac{1}{1}\begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}.$$
3. 由 $P^{-1}AP = \Lambda$ 两边左乘 $P$、右乘 $P^{-1}$，得到 $A = P\Lambda P^{-1}$（千万别写反成 $P^{-1}\Lambda P$！）：
   • 先算前两个相乘 $P\Lambda$（右乘对角阵相当于第 1 列乘 $1$，第 2 列乘 $2$）：
     $$P\Lambda = \begin{pmatrix} 1 & 1 \\ 2 & 3 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 1\times 1 & 1\times 2 \\ 2\times 1 & 3\times 2 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 2 & 6 \end{pmatrix}.$$
   • 再乘以 $P^{-1}$（行乘列，逐项相乘再相加）：
     $$A = \begin{pmatrix} 1 & 2 \\ 2 & 6 \end{pmatrix}\begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}
     = \begin{pmatrix} 1\times 3 + 2\times(-2) & 1\times(-1) + 2\times 1 \\ 2\times 3 + 6\times(-2) & 2\times(-1) + 6\times 1 \end{pmatrix}
     = \begin{pmatrix} 3 - 4 & -1 + 2 \\ 6 - 12 & -2 + 6 \end{pmatrix}
     = \begin{pmatrix} -1 & 1 \\ -6 & 4 \end{pmatrix}.$$

<strong>第 (2) 题解析【踩分点：3 分】</strong>：
题目说 3 阶矩阵 $A$（$n = 3$）可以相似对角化，而 $\lambda = 2$ 出现了 $2$ 次（是 $k = 2$ 重根）。
根据可对角化充要条件：二重根必须恰好贡献 $2$ 个线性无关特征向量，即自由变量个数 $n - R(2E - A) = k$：
$$3 - R(2E - A) = 2 \implies R(2E - A) = 3 - 2 = 1.$$`,
            checkTip: String.raw`对 (1) 直接用定义 $A\xi = \lambda\xi$ 检验：$A\begin{pmatrix} 1 \\ 2 \end{pmatrix} = \begin{pmatrix} (-1)\times 1 + 1\times 2 \\ (-6)\times 1 + 4\times 2 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix} = 1\cdot\begin{pmatrix} 1 \\ 2 \end{pmatrix}$，$A\begin{pmatrix} 1 \\ 3 \end{pmatrix} = \begin{pmatrix} (-1)\times 1 + 1\times 3 \\ (-6)\times 1 + 4\times 3 \end{pmatrix} = \begin{pmatrix} 2 \\ 6 \end{pmatrix} = 2\cdot\begin{pmatrix} 1 \\ 3 \end{pmatrix}$，天衣无缝！`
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
            explain: String.raw`套用公式“$k$ 重根必须满足 $n - R(\lambda_0 E - A) = k$”：本题矩阵是 $3$ 阶（$n = 3$），$\lambda_0 = 3$ 出现了 $2$ 次（$k = 2$），代入得 $3 - R(3E - A) = 2 \implies R(3E - A) = 1$，选 (B)。`
          },
          {
            id: 'q-c5-6',
            type: 'judge',
            stem: String.raw`判断：若两个同阶方阵 $A$ 与 $B$ 的全部特征值（含重数）完全相同，则 $A$ 与 $B$ 必然相似。`,
            options: ['正确', '错误'],
            answer: 1,
            explain: String.raw`错误！特征值相同只是相似的【必要条件】，不是充分条件（就像身高体重一样的人未必是同一个人）。例如母题 5.3 里的双胞胎矩阵 $A$ 和 $B$，特征值都是 $-2, -2, 4$，但 $A$ 能相似对角化、$B$ 不能相似对角化，所以它们绝不相似！（只有当两者都是实对称矩阵，或特征值全不相等时，特征值相同才能推出相似。）`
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
    intuitionHtml: String.raw`<p>第 6 章看起来名词一大堆，其实全是“小学算术 + 第 5 章流水线”！花 1 分钟看懂下面 <strong>7 个词的大白话翻译</strong>，压轴大题直接降维打击（符号约定：单位矩阵记为 $E$，部分试卷印作 $I$；秩记为 $R(A)$）：</p>
<ul>
  <li><strong>1. 内积（点积）$[\alpha, \beta] = \alpha^T \beta$</strong>：就是把两个一样长的列向量<strong>“对应位置相乘再相加”</strong>，算出来是一个普通实数！例如 $[(1,2,3)^T, (4,5,6)^T] = 1\times 4 + 2\times 5 + 3\times 6 = 32$。（<strong>符号提醒</strong>：本手册记作方括号 $[\alpha, \beta]$，<strong>本校第 6 章 PPT 课件记作圆括号 $(\alpha, \beta)$</strong>，完全是一个东西！）<strong>只要点积等于 $0$，就代表这两个向量“互相垂直（正交）”！</strong></li>
  <li><strong>2. 长度（模长）$\|\alpha\|$ 与单位化</strong>：长度就是高维勾股定理——<strong>把每个分量平方后加起来再开根号</strong>：$\|(a,b,c)^T\| = \sqrt{a^2 + b^2 + c^2}$。<strong>单位化</strong>就是“把向量的每个分量都除以它自己的长度”，缩成长度为 $1$ 的单位向量：$\gamma = \frac{\alpha}{\|\alpha\|}$。</li>
  <li><strong>3. 施密特正交化（“掰直工具”）</strong>：如果你手里有两根斜着靠在一起的向量 $\alpha_1, \alpha_2$（点积不为 $0$），怎么把它们掰成直角？不动 $\alpha_1$（令 $\beta_1 = \alpha_1$），然后<strong>把 $\alpha_2$ 减去它在 $\beta_1$ 方向上的投影</strong>：$\beta_2 = \alpha_2 - \frac{[\alpha_2, \beta_1]}{[\beta_1, \beta_1]}\beta_1$，剩下的 $\beta_2$ 就稳稳地和 $\beta_1$ 成 $90^\circ$ 直角了！</li>
  <li><strong>4. 正交矩阵 $Q$（“完美直角坐标系”）</strong>：满足 $Q^T Q = E$（也就是 $Q^{-1} = Q^T$，求逆只需转置！）的方阵。大白话特征：<strong>$Q$ 的每一列两两垂直（点积为 $0$），且每一列的长度都是 $1$（各分量平方和为 $1$）</strong>。</li>
  <li><strong>5. 二次型 $f = x^T A x$（为什么交叉项要除以 2？）</strong>：二次型就是每一项次数都是 $2$ 的多项式（只含平方项 $x_i^2$ 和交叉项 $x_i x_j$）。为什么写对称矩阵 $A$ 时<strong>“平方项系数直接放主对角线，交叉项 $x_i x_j$ 系数必须除以 2 对称放两侧”</strong>？因为乘开 $x^T A x$ 时，$a_{12} x_1 x_2$ 和 $a_{21} x_2 x_1$ 是同类项会合并成 $(a_{12} + a_{21})x_1 x_2 = 2a_{12}x_1 x_2$！所以反过来写矩阵 $A$ 时，必须把交叉项系数劈成两半，对称填进 $(i,j)$ 和 $(j,i)$ 两个格子里！</li>
  <li><strong>6. 正交变换化标准形（第 5 章 + 第 6 章合体流水线）</strong>：所谓“标准形”，就是把讨厌的交叉项全部消光、只剩平方项 $\lambda_1 y_1^2 + \lambda_2 y_2^2 + \lambda_3 y_3^2$。怎么做到？完全就是<strong>写对称阵 $A$ $\to$ 第 5 章求特征值与特征向量 $\to$（重根）施密特正交化 $\to$ 全部单位化 $\to$ 拼 $Q$ 写标准形</strong>的固定流水线！若再把正系数缩成 $+1$、负系数缩成 $-1$，就叫<strong>规范形</strong>（正项个数 $p$ 叫正惯性指数，负项个数 $q$ 叫负惯性指数，秩 $r = p + q$）。</li>
  <li><strong>7. 正定二次型 / 正定矩阵（“永远严格大于 0 的碗”）</strong>：大白话就是<strong>无论你把什么不全为 $0$ 的数字代进 $x_1, x_2, x_3$，二次型算出来的结果永远严格 $> 0$</strong>（像一个开口朝上、碗底在原点的碗）。铁律：<strong>只有实对称矩阵才谈正定性！</strong></li>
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
            title: '第 1 步：不动第一个向量',
            body: String.raw`直接原封不动抄下来：$\beta_1 = \alpha_1$，并顺手算出它的自点积 $[\beta_1, \beta_1]$（就是 $\beta_1$ 每个分量平方后加起来，后面做分母要用）。`
          },
          {
            title: '第 2 步：减去投影掰成直角（附“去分母”保命绝招）',
            body: String.raw`• <strong>2 向量模板（压轴大题二重根最常用）</strong>：
$$\beta_1 = \alpha_1, \qquad \beta_2 = \alpha_2 - \frac{[\alpha_2, \beta_1]}{[\beta_1, \beta_1]} \beta_1$$
计算口诀：<strong>分子是“新向量点积老向量”，分母是“老向量自己点积自己”</strong>，算出的分数乘以老向量 $\beta_1$，再用 $\alpha_2$ 逐个分量去减它！
• <strong>3 向量模板（独立作业/计算题）</strong>：
$$\beta_3 = \alpha_3 - \frac{[\alpha_3, \beta_1]}{[\beta_1, \beta_1]} \beta_1 - \frac{[\alpha_3, \beta_2]}{[\beta_2, \beta_2]} \beta_2$$
<strong>考场防错绝招（去分母法）</strong>：如果算出的 $\beta_2$ 满身都是分数，直接把 $\beta_2$ 整体乘以一个正整数（比如分母的最小公倍数）变成整数向量 $\tilde{\beta}_2$，再拿整数版本往下算 $\beta_3$ 和做单位化！因为伸缩不改变垂直关系，单位化后结果完全一模一样，但能把算错率降低 80%！`
          },
          {
            title: '第 3 步：全体单位化（每个分量除以自己的长度）',
            body: String.raw`分别算出每个向量的长度（模长）：$\|\beta_i\| = \sqrt{a^2 + b^2 + c^2}$，然后把向量的每个分量都除以这个长度，得到单位向量 $\gamma_i = \frac{\beta_i}{\|\beta_i\|}$。`
          },
          {
            title: '第 4 步：10 秒验算（两项全过才满分）',
            body: String.raw`① 口算两两内积 $[\beta_i, \beta_j]$（对应相乘再相加）必须全等于 $0$；② 检查每个 $\gamma_i$ 的各分量平方相加必须等于 $1$。`
          }
        ],
        demo: {
          title: '保姆级零跳步示范：3 向量施密特正交化并单位化（第十二次作业 6.2 第 2(1) 题）',
          body: String.raw`将 $\alpha_1 = (1, 0, 1)^T,\ \alpha_2 = (1, 1, 0)^T,\ \alpha_3 = (0, 1, 1)^T$ 施密特正交化并单位化。

<strong>1. 取 $\beta_1$ 并算自点积</strong>：
直接令 $\beta_1 = \alpha_1 = (1, 0, 1)^T$。
算分母（自己点积自己）：
$$[\beta_1, \beta_1] = 1^2 + 0^2 + 1^2 = 1 + 0 + 1 = 2.$$

<strong>2. 算 $\beta_2$（把 $\alpha_2$ 掰成和 $\beta_1$ 垂直）</strong>：
• 先算分子点积 $[\alpha_2, \beta_1]$（对应相乘再相加）：
  $$[\alpha_2, \beta_1] = 1 \times 1 + 1 \times 0 + 0 \times 1 = 1 + 0 + 0 = 1.$$
• 代入 2 向量公式，逐个分量相减：
  $$\beta_2 = \alpha_2 - \frac{[\alpha_2, \beta_1]}{[\beta_1, \beta_1]} \beta_1
  = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} - \frac{1}{2}\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}
  = \begin{pmatrix} 1 - \frac{1}{2} \\ 1 - 0 \\ 0 - \frac{1}{2} \end{pmatrix}
  = \begin{pmatrix} \frac{1}{2} \\ 1 \\ -\frac{1}{2} \end{pmatrix}.$$
• <strong>去分母绝招</strong>：把 $\beta_2$ 乘以 $2$，得到同方向的整数向量 $\tilde{\beta}_2 = 2\beta_2 = (1, 2, -1)^T$！
• 顺手验算垂直：$[\tilde{\beta}_2, \beta_1] = 1\times 1 + 2\times 0 + (-1)\times 1 = 1 + 0 - 1 = 0$，垂直！
• 算 $\tilde{\beta}_2$ 的自点积（给下一步当分母）：
  $$[\tilde{\beta}_2, \tilde{\beta}_2] = 1^2 + 2^2 + (-1)^2 = 1 + 4 + 1 = 6.$$

<strong>3. 算 $\beta_3$（用整数版 $\tilde{\beta}_2$ 代替 $\beta_2$，算起来轻松十倍！）</strong>：
• 算第 1 个分子点积：$[\alpha_3, \beta_1] = 0 \times 1 + 1 \times 0 + 1 \times 1 = 0 + 0 + 1 = 1$；
• 算第 2 个分子点积：$[\alpha_3, \tilde{\beta}_2] = 0 \times 1 + 1 \times 2 + 1 \times (-1) = 0 + 2 - 1 = 1$；
• 代入 3 向量公式，逐个分量通分相减：
  $$\beta_3 = \alpha_3 - \frac{1}{2}\beta_1 - \frac{1}{6}\tilde{\beta}_2
  = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix} - \frac{1}{2}\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} - \frac{1}{6}\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}
  = \begin{pmatrix} 0 - \frac{1}{2} - \frac{1}{6} \\ 1 - 0 - \frac{2}{6} \\ 1 - \frac{1}{2} - (-\frac{1}{6}) \end{pmatrix}
  = \begin{pmatrix} -\frac{3}{6} - \frac{1}{6} \\ \frac{6}{6} - \frac{2}{6} \\ \frac{6}{6} - \frac{3}{6} + \frac{1}{6} \end{pmatrix}
  = \begin{pmatrix} -\frac{4}{6} \\ \frac{4}{6} \\ \frac{4}{6} \end{pmatrix}
  = \begin{pmatrix} -\frac{2}{3} \\ \frac{2}{3} \\ \frac{2}{3} \end{pmatrix}.$$
• <strong>再次去分母</strong>：把 $\beta_3$ 乘以 $\frac{3}{2}$，得到极简整数向量 $\tilde{\beta}_3 = (-1, 1, 1)^T$！
• 验算垂直：$[\tilde{\beta}_3, \beta_1] = (-1)\times 1 + 1\times 0 + 1\times 1 = 0$，$[\tilde{\beta}_3, \tilde{\beta}_2] = (-1)\times 1 + 1\times 2 + 1\times(-1) = 0$，全垂直！

<strong>4. 全体单位化（算出每个向量的长度，逐分量相除）</strong>：
• $\|\beta_1\| = \sqrt{1^2 + 0^2 + 1^2} = \sqrt{2}$；
• $\|\tilde{\beta}_2\| = \sqrt{1^2 + 2^2 + (-1)^2} = \sqrt{6}$；
• $\|\tilde{\beta}_3\| = \sqrt{(-1)^2 + 1^2 + 1^2} = \sqrt{3}$。
每个分量除以对应模长（分母有理化，如 $\frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}$，考场不有理化也同样给满分）：
$$\gamma_1 = \begin{pmatrix} \frac{\sqrt{2}}{2} \\ 0 \\ \frac{\sqrt{2}}{2} \end{pmatrix}, \qquad \gamma_2 = \begin{pmatrix} \frac{\sqrt{6}}{6} \\ \frac{\sqrt{6}}{3} \\ -\frac{\sqrt{6}}{6} \end{pmatrix}, \qquad \gamma_3 = \begin{pmatrix} -\frac{\sqrt{3}}{3} \\ \frac{\sqrt{3}}{3} \\ \frac{\sqrt{3}}{3} \end{pmatrix}.$$`
        },
        problems: [
          {
            id: 'p6-5',
            title: '母题 6.5：对称正交矩阵（Householder 阵）压轴证明题（试卷 1-A 10 分证明题）',
            source: '试题/线性代数试卷12.pdf A 卷 五、证明题（10 分）',
            question: String.raw`设 $H = E - 2xx^T$，其中 $x = (x_1, x_2, \dots, x_n)^T$ 满足 $x^T x = 1$，$E$ 为 $n$ 阶单位矩阵，证明 $H$ 是对称矩阵且 $HH^T = E$。`,
            eye: String.raw`看到“证明对称矩阵”就证 $H^T = H$；看到“证明 $HH^T = E$（正交矩阵）”就直接代入展开，关键技巧是用矩阵乘法结合律把中间的实数 $x^T x = 1$ 括出来！`,
            solution: String.raw`<strong>第 1 步：证明 $H$ 是对称矩阵（即证明 $H^T = H$）【踩分点：5 分】</strong>：
回顾两条转置基本规则：① 加减的转置等于分别转置：$(A - B)^T = A^T - B^T$；② 乘积的转置要倒序（穿脱原则）：$(AB)^T = B^T A^T$。
另外，$E^T = E$，$(x^T)^T = x$（转置两次回到自己）。代入计算：
$$H^T = (E - 2xx^T)^T = E^T - 2(xx^T)^T = E - 2(x^T)^T x^T = E - 2xx^T = H.$$
既然 $H^T = H$，因此 $H$ 是对称矩阵！

<strong>第 2 步：证明 $HH^T = E$【踩分点：5 分，累计 10 分】</strong>：
由第 1 步已经证明了 $H^T = H$，所以 $HH^T$ 就是 $H \cdot H$。把 $H = E - 2xx^T$ 代入，像初中多项式相乘一样逐项展开（注意任何矩阵乘 $E$ 都等于它自己）：
$$\begin{aligned}
HH^T &= H \cdot H = (E - 2xx^T)(E - 2xx^T) \\
     &= E\cdot E - E\cdot(2xx^T) - (2xx^T)\cdot E + (2xx^T)(2xx^T) \\
     &= E - 2xx^T - 2xx^T + 4(xx^T)(xx^T) \\
     &= E - 4xx^T + 4x(x^T x)x^T.
\end{aligned}$$
最后一步用了矩阵乘法的结合律，把中间的 $(x^T x)$ 括在一起！
因为题目已知 $x^T x = 1$（它是一个 $1 \times 1$ 的普通数字 $1$，乘在矩阵里直接等于没乘），代入化简：
$$HH^T = E - 4xx^T + 4x \cdot 1 \cdot x^T = E - 4xx^T + 4xx^T = E.$$
证毕。`,
            checkTip: String.raw`零基础最容易晕的地方：$x$ 是 $n \times 1$ 列向量，$x^T$ 是 $1 \times n$ 行向量，所以 $xx^T$ 是 $n \times n$ 的大方阵（绝不能写成 $1$！），只有 $x^T x = x_1^2 + \dots + x_n^2$ 才是 $1 \times 1$ 的实数 $1$！`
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
            explain: String.raw`选 (D)！由正交矩阵定义 $Q^T Q = E$ 立刻推出：(A) $Q^T = Q^{-1}$ 正确；(B) 两边取行列式 $|Q^T||Q| = |Q|^2 = 1 \implies |Q| = 1$ 或 $-1$ 正确；(C) 各列两两垂直且长度为 $1$，即规范正交向量组，正确；(D) 错误，例如 $Q = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ 是正交矩阵，但它的特征值是 $1$ 和 $-1$（有负数！），所以特征值不一定全是正实数。`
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
            title: '第 1 步：写实对称矩阵 A（稳拿 1~2 分）',
            body: String.raw`口诀：<strong>“平方项系数照抄放主对角线，交叉项 $x_i x_j$ 系数除以 2 对称放两侧，没出现的项填 $0$！”</strong>
写完后花 3 秒自查：矩阵 $A$ 必须沿主对角线对称（$a_{12}=a_{21}, a_{13}=a_{31}, a_{23}=a_{32}$），把非对角线数字乘以 $2$ 看看是不是正好还原成原式交叉项。`
          },
          {
            title: '第 2 步：求全部特征值并双检（累计拿 3~5 分）',
            body: String.raw`列特征方程 $|\lambda E - A| = 0$，优先用行/列加减提取公因式 $(\lambda - c)$ 降成 2 阶，绝不硬展三次多项式；写出全部 3 个特征值 $\lambda_1, \lambda_2, \lambda_3$（二重根写两遍）。
<strong>必做 5 秒验算</strong>：$\lambda_1 + \lambda_2 + \lambda_3 \stackrel{?}{=} \mathrm{tr}(A)$ 且 $\lambda_1 \lambda_2 \lambda_3 \stackrel{?}{=} |A|$！只要迹对不上，立刻回头查，绝不带着错根往下算！`
          },
          {
            title: '第 3 步：求特征向量 + 重根必查施密特（累计拿 6~8 分）',
            body: String.raw`把每个不同的 $\lambda_i$ 代回 $(\lambda_i E - A)$，只做初等行变换化行最简形，求齐次基础解系：
• <strong>单根福利</strong>：实对称矩阵属于不同特征值的特征向量<strong>天然互相垂直</strong>！完全不需要做施密特正交化，反而可以口算它们的点积是不是 $0$ 来反向验算你有没有算错！
• <strong>重根警报</strong>：如果遇到二重根，算出来 2 个线性无关特征向量 $\xi_1, \xi_2$ 后，<strong>立刻算点积 $[\xi_1, \xi_2]$</strong>：如果恰好等于 $0$ 就直接跳过正交化；如果不等于 $0$，必须套用题型 6.1 施密特公式 $\beta_2 = \xi_2 - \frac{[\xi_2, \beta_1]}{[\beta_1, \beta_1]}\beta_1$ 掰成直角（算完带分数记得乘正整数去分母！）。`
          },
          {
            title: '第 4 步：全部单位化（累计拿 8~9 分）',
            body: String.raw`把 3 个已经两两垂直的特征向量，各自算出模长 $\sqrt{a^2 + b^2 + c^2}$，每个分量除以自己的模长，得到 3 个单位列向量 $\gamma_1, \gamma_2, \gamma_3$。`
          },
          {
            title: '第 5 步：按顺序拼 Q、写变换、写标准形（拿满 10~12 分）',
            body: String.raw`把 3 个单位列向量竖着拼成正交矩阵 $Q = (\gamma_1, \gamma_2, \gamma_3)$。
<strong>绝对红线</strong>：<strong>$Q$ 的第 1、2、3 列顺序必须与标准形 $\lambda_1 y_1^2 + \lambda_2 y_2^2 + \lambda_3 y_3^2$ 的特征值一一对应！</strong>第 1 列放 $\lambda_1$ 的单位特征向量，$y_1^2$ 前面就必须写 $\lambda_1$，以此类推！
最后两句话必须写全：“作正交变换 $x = Qy$，原二次型化为标准形 $f = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \lambda_3 y_3^2$。”`
          }
        ],
        demo: {
          title: '保姆级零跳步示范：2 元二次型一步不跳走完五步流水线',
          body: String.raw`用正交变换化二元二次型 $f(x_1, x_2) = 2x_1^2 + 2x_2^2 + 2x_1 x_2$ 为标准形。

<strong>1. 写实对称矩阵 $A$</strong>：
平方项 $2x_1^2, 2x_2^2$ 的系数 $2, 2$ 照抄放主对角线；交叉项 $+2x_1 x_2$ 的系数 $2$ 除以 $2$ 得 $1$，对称放进 $(1,2)$ 和 $(2,1)$：
$$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}.$$

<strong>2. 求特征值</strong>：
主对角线写 $\lambda - 2$，其余变号成 $-1$，2 阶行列式“主对角乘积 $-$ 副对角乘积”：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 2 & -1 \\ -1 & \lambda - 2 \end{vmatrix}
= (\lambda - 2)^2 - (-1)\times(-1)
= (\lambda - 2)^2 - 1^2.$$
用平方差公式分解：$[(\lambda - 2) - 1][(\lambda - 2) + 1] = (\lambda - 3)(\lambda - 1) = 0$，得特征值 $\lambda_1 = 1,\ \lambda_2 = 3$。
（双检：迹 $1 + 3 = 4 = 2 + 2$；行列式 $1 \times 3 = 3 = 2\times 2 - 1\times 1$，全对！）

<strong>3. 求特征向量</strong>：
• 当 $\lambda_1 = 1$ 时，代入 $\lambda E - A$ 得 $1 - 2 = -1$：
  $$E - A = \begin{pmatrix} -1 & -1 \\ -1 & -1 \end{pmatrix}
  \xrightarrow{r_2 - r_1} \begin{pmatrix} -1 & -1 \\ 0 & 0 \end{pmatrix}
  \xrightarrow{-r_1} \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}.$$
  还原方程 $x_1 + x_2 = 0 \implies x_1 = -x_2$。令自由变量 $x_2 = 1$，得 $x_1 = -1$，故 $\xi_1 = (-1, 1)^T$。
• 当 $\lambda_2 = 3$ 时，代入 $\lambda E - A$ 得 $3 - 2 = 1$：
  $$3E - A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}
  \xrightarrow{r_2 + r_1} \begin{pmatrix} 1 & -1 \\ 0 & 0 \end{pmatrix}.$$
  还原方程 $x_1 - x_2 = 0 \implies x_1 = x_2$。令自由变量 $x_2 = 1$，得 $x_1 = 1$，故 $\xi_2 = (1, 1)^T$。
• 验算单根天然正交：$[\xi_1, \xi_2] = (-1)\times 1 + 1\times 1 = -1 + 1 = 0$，果然垂直！

<strong>4. 单位化（算模长，逐分量相除）</strong>：
• $\|\xi_1\| = \sqrt{(-1)^2 + 1^2} = \sqrt{1 + 1} = \sqrt{2} \implies \gamma_1 = \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)^T$；
• $\|\xi_2\| = \sqrt{1^2 + 1^2} = \sqrt{1 + 1} = \sqrt{2} \implies \gamma_2 = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)^T$。

<strong>5. 按顺序拼 $Q$ 并写结论</strong>：
第 1 列放 $\gamma_1$（对应 $\lambda_1 = 1$），第 2 列放 $\gamma_2$（对应 $\lambda_2 = 3$）：
$$Q = (\gamma_1, \gamma_2) = \begin{pmatrix} -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{pmatrix}.$$
故经正交变换 $x = Qy$，原二次型化为标准形 $f = 1\cdot y_1^2 + 3\cdot y_2^2 = y_1^2 + 3y_2^2$。（注意：$Q$ 的第 1、2 列顺序与标准形中的 $\lambda_1 = 1,\ \lambda_2 = 3$ 严格一一对应！）`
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
            solution: String.raw`<strong>(1) 写出实对称矩阵 $A$【踩分点：2 分】</strong>：
• 平方项 $2x_1^2,\ 1x_2^2,\ 4x_3^2$ 的系数 $2, 1, 4$ 照抄放在主对角线；
• 唯一交叉项 $+4x_2 x_3$ 的系数 $4$ 除以 $2$ 得 $2$，对称填在 $(2, 3)$ 和 $(3, 2)$ 处；
• 没出现的 $x_1 x_2$ 和 $x_1 x_3$ 对应位置全填 $0$：
$$A = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & 2 \\ 0 & 2 & 4 \end{pmatrix}.$$

<strong>(2) 第 2 步：求特征值【踩分点：3 分，累计 5 分】</strong>：
主对角线写 $\lambda - a_{ii}$，非对角线变号，写出 $|\lambda E - A|$：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 2 & 0 & 0 \\ 0 & \lambda - 1 & -2 \\ 0 & -2 & \lambda - 4 \end{vmatrix}.$$
第 1 行只有 $(1,1)$ 位是非零元素 $(\lambda - 2)$，直接按第 1 行展开降成 2 阶：
$$= (\lambda - 2)\begin{vmatrix} \lambda - 1 & -2 \\ -2 & \lambda - 4 \end{vmatrix}
= (\lambda - 2)\big[(\lambda - 1)(\lambda - 4) - (-2)\times(-2)\big].$$
把中括号里逐项展开合并同类项：
$$(\lambda - 1)(\lambda - 4) - 4 = (\lambda^2 - 4\lambda - \lambda + 4) - 4 = \lambda^2 - 5\lambda = \lambda(\lambda - 5).$$
因此特征方程为：
$$|\lambda E - A| = \lambda(\lambda - 2)(\lambda - 5) = 0.$$
解得 3 个互不相同的特征值：$\lambda_1 = 0,\ \lambda_2 = 2,\ \lambda_3 = 5$。
（5 秒验算：迹 $0 + 2 + 5 = 7 = 2 + 1 + 4$；行列式 $0\times 2\times 5 = 0 = 2\times(1\times 4 - 2\times 2)$，全对！）

<strong>第 3 步：求各特征值对应的特征向量【踩分点：3 分，累计 8 分】</strong>：
• <strong>当 $\lambda_1 = 0$ 时</strong>，代入 $\lambda E - A$ 得 $0 - 2 = -2,\ 0 - 1 = -1,\ 0 - 4 = -4$：
  $$0E - A = \begin{pmatrix} -2 & 0 & 0 \\ 0 & -1 & -2 \\ 0 & -2 & -4 \end{pmatrix}.$$
  第 3 行恰好是第 2 行的 2 倍，做 $r_3 - 2r_2$（$-2 - 2(-1) = 0,\ -4 - 2(-2) = 0$），再把第 1 行除以 $-2$、第 2 行乘 $-1$：
  $$\xrightarrow{r_3 - 2r_2} \begin{pmatrix} -2 & 0 & 0 \\ 0 & -1 & -2 \\ 0 & 0 & 0 \end{pmatrix}
  \xrightarrow{-\frac{1}{2}r_1,\ -r_2} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{pmatrix}.$$
  还原方程：$x_1 = 0$，$x_2 + 2x_3 = 0 \implies x_2 = -2x_3$。令自由变量 $x_3 = 1$，代入得 $x_2 = -2$，故基础解系 $\xi_1 = (0, -2, 1)^T$。

• <strong>当 $\lambda_2 = 2$ 时</strong>，代入 $\lambda E - A$ 得 $2 - 2 = 0,\ 2 - 1 = 1,\ 2 - 4 = -2$：
  $$2E - A = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & -2 \\ 0 & -2 & -2 \end{pmatrix}.$$
  用第 2 行消第 3 行，做 $r_3 + 2r_2$（$-2 + 2(1) = 0,\ -2 + 2(-2) = -6$）：
  $$\xrightarrow{r_3 + 2r_2} \begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & -2 \\ 0 & 0 & -6 \end{pmatrix}
  \xrightarrow{-\frac{1}{6}r_3} \begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}
  \xrightarrow{r_2 + 2r_3} \begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$
  还原方程：$x_2 = 0,\ x_3 = 0$（第 1 列全是 $0$，所以 $x_1$ 是自由变量！）。令 $x_1 = 1$，得基础解系 $\xi_2 = (1, 0, 0)^T$。

• <strong>当 $\lambda_3 = 5$ 时</strong>，代入 $\lambda E - A$ 得 $5 - 2 = 3,\ 5 - 1 = 4,\ 5 - 4 = 1$：
  $$5E - A = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 4 & -2 \\ 0 & -2 & 1 \end{pmatrix}.$$
  第 1 行除以 $3$；第 2 行加 2 倍第 3 行（$r_2 + 2r_3$：$4 + 2(-2) = 0,\ -2 + 2(1) = 0$）；再交换第 2、3 行并把新第 2 行除以 $-2$：
  $$\xrightarrow{\frac{1}{3}r_1,\ r_2 + 2r_3} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & -2 & 1 \end{pmatrix}
  \xrightarrow{r_2 \leftrightarrow r_3} \begin{pmatrix} 1 & 0 & 0 \\ 0 & -2 & 1 \\ 0 & 0 & 0 \end{pmatrix}
  \xrightarrow{-\frac{1}{2}r_2} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & -\frac{1}{2} \\ 0 & 0 & 0 \end{pmatrix}.$$
  还原方程：$x_1 = 0,\ x_2 = \frac{1}{2}x_3$。为了避免分数，令自由变量 $x_3 = 2$，代入得 $x_2 = 1$，故基础解系 $\xi_3 = (0, 1, 2)^T$。

因为 $\lambda_1, \lambda_2, \lambda_3$ 互不相同，且 $A$ 是实对称矩阵，故 $\xi_1, \xi_2, \xi_3$ 天然两两正交，无需施密特正交化！（心算检验：$[\xi_1, \xi_3] = 0\times 0 + (-2)\times 1 + 1\times 2 = 0$，完美！）

<strong>第 4~5 步：单位化、拼正交矩阵 $Q$、写出变换与标准形【踩分点：4 分，累计 12 分】</strong>：
先分别算 3 个向量的长度（模长）：
• $\|\xi_1\| = \sqrt{0^2 + (-2)^2 + 1^2} = \sqrt{0 + 4 + 1} = \sqrt{5} \implies \gamma_1 = \left(0, -\frac{2}{\sqrt{5}}, \frac{1}{\sqrt{5}}\right)^T$；
• $\|\xi_2\| = \sqrt{1^2 + 0^2 + 0^2} = \sqrt{1} = 1 \implies \gamma_2 = (1, 0, 0)^T$；
• $\|\xi_3\| = \sqrt{0^2 + 1^2 + 2^2} = \sqrt{0 + 1 + 4} = \sqrt{5} \implies \gamma_3 = \left(0, \frac{1}{\sqrt{5}}, \frac{2}{\sqrt{5}}\right)^T$。

按特征值 $\lambda_1 = 0,\ \lambda_2 = 2,\ \lambda_3 = 5$ 的顺序竖着拼成正交矩阵 $Q$（<strong>$Q$ 的第 1、2、3 列顺序必须与标准形中的 $\lambda_1, \lambda_2, \lambda_3$ 一一对应</strong>）：
$$Q = (\gamma_1, \gamma_2, \gamma_3) = \begin{pmatrix} 0 & 1 & 0 \\ -\frac{2}{\sqrt{5}} & 0 & \frac{1}{\sqrt{5}} \\ \frac{1}{\sqrt{5}} & 0 & \frac{2}{\sqrt{5}} \end{pmatrix}.$$
故作正交变换 $x = Qy$，原二次型化为标准形：
$$f = 0 \cdot y_1^2 + 2y_2^2 + 5y_3^2 = 2y_2^2 + 5y_3^2.$$`,
            checkTip: String.raw`10 秒必查三项：① 查迹与行列式：$0 + 2 + 5 = 7 = \mathrm{tr}(A)$，$0 = |A|$；② 查每列平方和：第 1 列 $0^2 + \left(-\frac{2}{\sqrt{5}}\right)^2 + \left(\frac{1}{\sqrt{5}}\right)^2 = \frac{4}{5} + \frac{1}{5} = 1$，第 2 列 $1^2 = 1$，第 3 列 $\frac{1}{5} + \frac{4}{5} = 1$；③ 查两列内积：$[\gamma_1, \gamma_3] = 0 + \left(-\frac{2}{\sqrt{5}}\right)\left(\frac{1}{\sqrt{5}}\right) + \left(\frac{1}{\sqrt{5}}\right)\left(\frac{2}{\sqrt{5}}\right) = -\frac{2}{5} + \frac{2}{5} = 0$，12 分稳稳到手！`
          },
          {
            id: 'p6-2',
            title: '母题 6.2：三元二次型正交变换——二重根需施密特正交化型（18-19 A 卷压轴题）',
            source: '18-19 第二学期 A 卷 四.5 / 线性代数试卷 34 A 卷 四.5（10 分；同练习题 四.15）',
            question: String.raw`用正交变换化二次型
$$f(x_1, x_2, x_3) = x_1^2 + 4x_2^2 + 4x_3^2 - 4x_1 x_2 + 4x_1 x_3 - 8x_2 x_3$$
为标准形。`,
            eye: String.raw`标准 10 分正交变换压轴题，套用题型 6.2 五步流水线，并警惕实对称阵出现二重根时必须联动题型 6.1 施密特正交化！`,
            solution: String.raw`<strong>第 1 步：写出实对称矩阵 $A$【踩分点：1 分】</strong>：
平方项 $1, 4, 4$ 照抄放主对角线；交叉项 $-4x_1 x_2,\ +4x_1 x_3,\ -8x_2 x_3$ 分别除以 $2$ 得 $-2,\ 2,\ -4$，对称放两侧：
$$A = \begin{pmatrix} 1 & -2 & 2 \\ -2 & 4 & -4 \\ 2 & -4 & 4 \end{pmatrix}.$$

<strong>第 2 步：求特征值【踩分点：3 分，累计 4 分】</strong>：
（小发现：第 2 行是第 1 行的 $-2$ 倍，第 3 行是第 1 行的 $2$ 倍，$R(A)=1$，心里立刻就有底：特征值必是 $0, 0$ 和迹 $1+4+4=9$！）
卷面把凑公因式化简过程一步不跳写清楚：
$$|\lambda E - A| = \begin{vmatrix} \lambda - 1 & 2 & -2 \\ 2 & \lambda - 4 & 4 \\ -2 & 4 & \lambda - 4 \end{vmatrix}.$$
观察第 2 行和第 3 行，首元是 $2$ 和 $-2$，做 $r_2 + r_3$（把第 3 行加到第 2 行），逐元素算清楚：
• 新第 2 行：$2 + (-2) = 0$，$(\lambda - 4) + 4 = \lambda$，$4 + (\lambda - 4) = \lambda$。
$$\overset{r_2 + r_3}{=} \begin{vmatrix} \lambda - 1 & 2 & -2 \\ 0 & \lambda & \lambda \\ -2 & 4 & \lambda - 4 \end{vmatrix}.$$
第 2 行出现两个 $\lambda$！做列变换 $c_3 - c_2$（第 3 列减第 2 列），把第 2 行消得只剩一个 $\lambda$：
• 新第 3 列：$-2 - 2 = -4$，$\lambda - \lambda = 0$，$(\lambda - 4) - 4 = \lambda - 8$。
$$\overset{c_3 - c_2}{=} \begin{vmatrix} \lambda - 1 & 2 & -4 \\ 0 & \lambda & 0 \\ -2 & 4 & \lambda - 8 \end{vmatrix}.$$
按第 2 行展开（$(2,2)$ 位符号 $(-1)^{2+2} = +1$），降成 2 阶再展开：
$$= \lambda \begin{vmatrix} \lambda - 1 & -4 \\ -2 & \lambda - 8 \end{vmatrix}
= \lambda\big[(\lambda - 1)(\lambda - 8) - (-4)\times(-2)\big]
= \lambda\big[(\lambda^2 - 9\lambda + 8) - 8\big]
= \lambda(\lambda^2 - 9\lambda)
= \lambda^2(\lambda - 9) = 0.$$
解得特征值：$\lambda_1 = \lambda_2 = 0$（二重根），$\lambda_3 = 9$（单根）。

<strong>第 3 步：求特征向量【踩分点：3 分，累计 7 分】</strong>：
• <strong>当 $\lambda_1 = \lambda_2 = 0$ 时</strong>，代入 $\lambda E - A$ 得：
  $$0E - A = \begin{pmatrix} -1 & 2 & -2 \\ 2 & -4 & 4 \\ -2 & 4 & -4 \end{pmatrix}.$$
  做 $r_2 + 2r_1$（$2+2(-1)=0,\ -4+2(2)=0,\ 4+2(-2)=0$）和 $r_3 - 2r_1$（$-2-2(-1)=0,\ 4-2(2)=0,\ -4-2(-2)=0$），再第 1 行乘 $-1$：
  $$\xrightarrow{\substack{r_2 + 2r_1,\ r_3 - 2r_1 \\ -r_1}} \begin{pmatrix} 1 & -2 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}.$$
  还原方程：$x_1 - 2x_2 + 2x_3 = 0 \implies x_1 = 2x_2 - 2x_3$。自由变量为 $x_2, x_3$：
  - 令 $x_2 = 1,\ x_3 = 0 \implies x_1 = 2(1) - 2(0) = 2$，得 $\xi_1 = (2, 1, 0)^T$；
  - 令 $x_2 = 0,\ x_3 = 1 \implies x_1 = 2(0) - 2(1) = -2$，得 $\xi_2 = (-2, 0, 1)^T$。

• <strong>当 $\lambda_3 = 9$ 时</strong>，代入 $\lambda E - A$ 得主对角线 $9-1=8,\ 9-4=5,\ 9-4=5$：
  $$9E - A = \begin{pmatrix} 8 & 2 & -2 \\ 2 & 5 & 4 \\ -2 & 4 & 5 \end{pmatrix}.$$
  观察第 2、3 行首元是 $2$ 和 $-2$，做 $r_3 + r_2$（$-2+2=0,\ 4+5=9,\ 5+4=9$），再把新第 3 行除以 $9$ 得 $(0, 1, 1)$：
  $$\xrightarrow{r_3 + r_2} \begin{pmatrix} 8 & 2 & -2 \\ 2 & 5 & 4 \\ 0 & 9 & 9 \end{pmatrix}
  \xrightarrow{\frac{1}{9}r_3} \begin{pmatrix} 8 & 2 & -2 \\ 2 & 5 & 4 \\ 0 & 1 & 1 \end{pmatrix}.$$
  用第 3 行的 $1$ 消去第 1、2 行的第 2 列：
  - $r_1 - 2r_3$：$8 - 0 = 8$，$2 - 2(1) = 0$，$-2 - 2(1) = -4$；
  - $r_2 - 5r_3$：$2 - 0 = 2$，$5 - 5(1) = 0$，$4 - 5(1) = -1$。
  $$\xrightarrow{\substack{r_1 - 2r_3 \\ r_2 - 5r_3}} \begin{pmatrix} 8 & 0 & -4 \\ 2 & 0 & -1 \\ 0 & 1 & 1 \end{pmatrix}
  \xrightarrow{\frac{1}{8}r_1} \begin{pmatrix} 1 & 0 & -\frac{1}{2} \\ 2 & 0 & -1 \\ 0 & 1 & 1 \end{pmatrix}
  \xrightarrow{r_2 - 2r_1} \begin{pmatrix} 1 & 0 & -\frac{1}{2} \\ 0 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix}
  \xrightarrow{r_2 \leftrightarrow r_3} \begin{pmatrix} 1 & 0 & -\frac{1}{2} \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{pmatrix}.$$
  还原方程：$x_1 = \frac{1}{2}x_3$，$x_2 = -x_3$。为消分数，令自由变量 $x_3 = 2$，得 $x_1 = 1,\ x_2 = -2$，故基础解系 $\xi_3 = (1, -2, 2)^T$。

<strong>第 4 步：重根施密特正交化 + 全体单位化【踩分点：2 分，累计 9 分】</strong>：
• <strong>重根必查点积</strong>：$[\xi_1, \xi_2] = 2 \times (-2) + 1 \times 0 + 0 \times 1 = -4 + 0 + 0 = -4 \neq 0$，不垂直！必须做施密特正交化！
• 令 $\beta_1 = \xi_1 = (2, 1, 0)^T$，算分母自点积：$[\beta_1, \beta_1] = 2^2 + 1^2 + 0^2 = 4 + 1 + 0 = 5$；
• 算分子点积：$[\xi_2, \beta_1] = (-2)\times 2 + 0\times 1 + 1\times 0 = -4$；
• 代入施密特公式，逐个分量通分加减：
  $$\beta_2 = \xi_2 - \frac{[\xi_2, \beta_1]}{[\beta_1, \beta_1]}\beta_1
  = \begin{pmatrix} -2 \\ 0 \\ 1 \end{pmatrix} - \frac{-4}{5}\begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix}
  = \begin{pmatrix} -2 + \frac{8}{5} \\ 0 + \frac{4}{5} \\ 1 + 0 \end{pmatrix}
  = \begin{pmatrix} -\frac{10}{5} + \frac{8}{5} \\ \frac{4}{5} \\ 1 \end{pmatrix}
  = \begin{pmatrix} -\frac{2}{5} \\ \frac{4}{5} \\ 1 \end{pmatrix}.$$
• <strong>去分母小绝招</strong>：把 $\beta_2$ 整体乘以 $5$，变成整数向量 $\tilde{\beta}_2 = (-2, 4, 5)^T$！
• <strong>分别算 3 个向量的长度（模长）</strong>：
  - $\|\beta_1\| = \sqrt{2^2 + 1^2 + 0^2} = \sqrt{4 + 1 + 0} = \sqrt{5}$；
  - $\|\tilde{\beta}_2\| = \sqrt{(-2)^2 + 4^2 + 5^2} = \sqrt{4 + 16 + 25} = \sqrt{45} = \sqrt{9 \times 5} = 3\sqrt{5}$；
  - $\|\xi_3\| = \sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{1 + 4 + 4} = \sqrt{9} = 3$。
• 每个分量除以自己的模长，完成单位化：
$$\gamma_1 = \begin{pmatrix} \frac{2}{\sqrt{5}} \\ \frac{1}{\sqrt{5}} \\ 0 \end{pmatrix}, \qquad \gamma_2 = \begin{pmatrix} -\frac{2}{3\sqrt{5}} \\ \frac{4}{3\sqrt{5}} \\ \frac{5}{3\sqrt{5}} \end{pmatrix}, \qquad \gamma_3 = \begin{pmatrix} \frac{1}{3} \\ -\frac{2}{3} \\ \frac{2}{3} \end{pmatrix}.$$

<strong>第 5 步：拼正交矩阵 $Q$，写出正交变换与标准形【踩分点：1 分，累计 10 分】</strong>：
按特征值 $\lambda_1 = 0,\ \lambda_2 = 0,\ \lambda_3 = 9$ 的顺序竖着拼成正交矩阵 $Q$（<strong>$Q$ 的第 1、2、3 列顺序必须与标准形中的 $\lambda_1, \lambda_2, \lambda_3$ 一一对应</strong>）：
$$Q = (\gamma_1, \gamma_2, \gamma_3) = \begin{pmatrix} \frac{2}{\sqrt{5}} & -\frac{2}{3\sqrt{5}} & \frac{1}{3} \\ \frac{1}{\sqrt{5}} & \frac{4}{3\sqrt{5}} & -\frac{2}{3} \\ 0 & \frac{5}{3\sqrt{5}} & \frac{2}{3} \end{pmatrix}.$$
经正交变换 $x = Qy$，原二次型化为标准形：$f = 0 \cdot y_1^2 + 0 \cdot y_2^2 + 9y_3^2 = 9y_3^2$。`,
            checkTip: String.raw`① 查列单位性：第 2 列平方和 $= \frac{(-2)^2 + 4^2 + 5^2}{(3\sqrt{5})^2} = \frac{4 + 16 + 25}{45} = \frac{45}{45} = 1$，第 3 列 $= \frac{1+4+4}{9} = 1$；② 查列正交性：$[\beta_1, \tilde{\beta}_2] = 2(-2) + 1(4) + 0(5) = -4 + 4 + 0 = 0$，$[\tilde{\beta}_2, \xi_3] = (-2)(1) + 4(-2) + 5(2) = -2 - 8 + 10 = 0$，$[\beta_1, \xi_3] = 2(1) + 1(-2) + 0(2) = 0$！③ 刷题避坑：同套卷“试卷 34 B 卷四.5”官方印刷答案单位化 $\xi_1 = (1, 2, -2)^T$ 时漏印了负号，正确应为 $\gamma_1 = \left(\frac{1}{3}, \frac{2}{3}, -\frac{2}{3}\right)^T$！`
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
            explain: String.raw`牢记铁律“平方照抄放对角，交叉折半放两边”：交叉项 $-6x_1 x_2$ 的系数 $-6$ 除以 $2$，得 $a_{12} = a_{21} = \frac{-6}{2} = -3$；交叉项 $+4x_2 x_3$ 的系数 $4$ 除以 $2$，得 $a_{23} = a_{32} = \frac{4}{2} = 2$。选 (B)。`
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
            explain: String.raw`三元二次型原本有 3 个变量 $y_1, y_2, y_3$，标准形写成 $4y_1^2 - 2y_2^2$，其实就是 $4y_1^2 - 2y_2^2 + 0 \cdot y_3^2$（缺了一项，说明系数是 $0$）！正交变换后的标准形系数就是矩阵 $A$ 的全部特征值：$\lambda_1 = 4,\ \lambda_2 = -2,\ \lambda_3 = 0$。行列式等于全部特征值之积：$|A| = 4 \times (-2) \times 0 = 0$，选 (B)！（试卷 1~4 连续四卷填空全勤！）`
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
            title: '情形 A：原式含有平方项（比如有 x₁²）',
            body: String.raw`复习初中三项完全平方公式：$(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$。
1. <strong>打包配 $x_1$</strong>：把原式里所有带 $x_1$ 的项（$x_1^2$ 和所有含 $x_1$ 的交叉项）抓到一起，配成一个关于 $x_1$ 的完全平方 $a_{11}(x_1 + \dots)^2$，再把括号展开后多出来的尾巴项减掉；
2. <strong>合并同类项，再配 $x_2$</strong>：剩下的式子已经完全没有 $x_1$ 了，对 $x_2$ 重复刚才的操作，直到整个式子变成纯平方项之和 $d_1 y_1^2 + d_2 y_2^2 + d_3 y_3^2$；
3. <strong>设换元并反解 $x = Cy$</strong>：令每个括号里的式子分别等于 $y_1, y_2, \dots$（如果只配出 2 个括号，就自己补一句 $y_3 = x_3$ 保证变换可逆）。<strong>千万别直接把 $y$ 表达式的系数抄成 $C$！</strong>必须从下往上反解出 $x_1, x_2, x_3$ 用 $y_1, y_2, y_3$ 表示的式子，这时的系数矩阵才是 $C$（并检查 $|C| \neq 0$）。`
          },
          {
            title: '情形 B：原式一个平方项都没有（全是交叉项）',
            body: String.raw`没有平方项没法直接配方，先用初中平方差公式 $(y_1 + y_2)(y_1 - y_2) = y_1^2 - y_2^2$ 强行造出平方项！
1. <strong>固定“破冰换元”</strong>：
$$\begin{cases} x_1 = y_1 + y_2, \\ x_2 = y_1 - y_2, \\ x_3 = y_3 \end{cases} \qquad \left(x = C_1 y,\ C_1 = \begin{pmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}\right)$$
2. 代入原式展开合并同类项，立刻出现 $y_1^2, y_2^2$，接着按情形 A 配方，反解出第二步变换 $y = C_2 z$；
3. 把两步矩阵乘起来，得到总变换矩阵 $C = C_1 C_2$（即 $x = C_1 C_2 z$）。`
          },
          {
            title: '第 3 步：秒读正负惯性指数、规范形与合同关系',
            body: String.raw`盯着化好的标准形 $d_1 y_1^2 + d_2 y_2^2 + d_3 y_3^2$ 数个数：
• 系数 $> 0$ 的有几个，<strong>正惯性指数 $p$</strong> 就是几；
• 系数 $< 0$ 的有几个，<strong>负惯性指数 $q$</strong> 就是几；
• <strong>秩 $r = p + q$</strong>（非零项总数）；
• <strong>规范形</strong>就是把 $p$ 个正系数全改成 $+1$、$q$ 个负系数全改成 $-1$！
<strong>合同判定铁律</strong>：两个同阶实对称矩阵合同（$A \simeq B$）$\iff$ 它们的正、负惯性指数 $(p, q)$ 完全相同！`
          }
        ],
        demo: {
          title: '保姆级零跳步示范：含平方项 & 无平方项双例（本校课件 6-7 例 1 与例 3）',
          body: String.raw`<strong>【示范 (a) 含平方项】</strong>：用配方法化 $f = x_1^2 + 2x_2^2 + 5x_3^2 + 2x_1 x_2 + 2x_1 x_3 + 6x_2 x_3$ 为标准形，并写出正、负惯性指数。
1. 把所有含 $x_1$ 的项（$x_1^2 + 2x_1 x_2 + 2x_1 x_3$）抓到前面，配成 $(x_1 + x_2 + x_3)^2$。
因为 $(x_1 + x_2 + x_3)^2 = x_1^2 + x_2^2 + x_3^2 + 2x_1 x_2 + 2x_1 x_3 + 2x_2 x_3$，多出了 $x_2^2 + x_3^2 + 2x_2 x_3$，所以要把它减掉，再合并后面剩下的同类项：
$$\begin{aligned}
f &= (x_1^2 + 2x_1 x_2 + 2x_1 x_3) + 2x_2^2 + 5x_3^2 + 6x_2 x_3 \\
  &= (x_1 + x_2 + x_3)^2 - (x_2^2 + x_3^2 + 2x_2 x_3) + 2x_2^2 + 5x_3^2 + 6x_2 x_3 \\
  &= (x_1 + x_2 + x_3)^2 + (2x_2^2 - x_2^2) + (6x_2 x_3 - 2x_2 x_3) + (5x_3^2 - x_3^2) \\
  &= (x_1 + x_2 + x_3)^2 + (x_2^2 + 4x_2 x_3 + 4x_3^2) \\
  &= (x_1 + x_2 + x_3)^2 + (x_2 + 2x_3)^2.
\end{aligned}$$
2. 设换元（只有 2 个括号，自己补上 $y_3 = x_3$）：
$$\begin{cases} y_1 = x_1 + x_2 + x_3, \\ y_2 = x_2 + 2x_3, \\ y_3 = x_3. \end{cases}$$
从下往上一步步反解 $x$：
• 第 3 式：$x_3 = y_3$；
• 代入第 2 式：$x_2 = y_2 - 2x_3 = y_2 - 2y_3$；
• 代入第 1 式：$x_1 = y_1 - x_2 - x_3 = y_1 - (y_2 - 2y_3) - y_3 = y_1 - y_2 + y_3$。
抄出 $y_1, y_2, y_3$ 的系数得到可逆变换矩阵：
$$C = \begin{pmatrix} 1 & -1 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix} \quad (|C| = 1\times 1\times 1 = 1 \neq 0).$$
标准形（同时也是规范形）为 $f = y_1^2 + y_2^2$，立刻读出：$p = 2,\ q = 0,\ r = 2$。

<strong>【示范 (b) 不含平方项】</strong>：用配方法化 $f = 2x_1 x_2 + 2x_1 x_3 - 6x_2 x_3$ 为标准形，并写出规范形与惯性指数。
1. <strong>破冰换元</strong>：令 $x_1 = y_1 + y_2,\ x_2 = y_1 - y_2,\ x_3 = y_3$（$C_1 = \begin{pmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$），代入原式逐项展开合并：
$$\begin{aligned}
f &= 2(y_1 + y_2)(y_1 - y_2) + 2(y_1 + y_2)y_3 - 6(y_1 - y_2)y_3 \\
  &= 2(y_1^2 - y_2^2) + (2y_1 y_3 + 2y_2 y_3) + (-6y_1 y_3 + 6y_2 y_3) \\
  &= 2y_1^2 - 2y_2^2 + (2 - 6)y_1 y_3 + (2 + 6)y_2 y_3 \\
  &= 2y_1^2 - 2y_2^2 - 4y_1 y_3 + 8y_2 y_3.
\end{aligned}$$
2. <strong>分别对 $y_1$ 和 $y_2$ 配方</strong>：
• 含 $y_1$ 的项提取 $2$：$2y_1^2 - 4y_1 y_3 = 2(y_1^2 - 2y_1 y_3) = 2\big[(y_1 - y_3)^2 - y_3^2\big] = 2(y_1 - y_3)^2 - 2y_3^2$；
• 含 $y_2$ 的项提取 $-2$：$-2y_2^2 + 8y_2 y_3 = -2(y_2^2 - 4y_2 y_3) = -2\big[(y_2 - 2y_3)^2 - 4y_3^2\big] = -2(y_2 - 2y_3)^2 + 8y_3^2$。
把两坨合起来，合并常数项 $-2y_3^2 + 8y_3^2 = +6y_3^2$：
$$f = 2(y_1 - y_3)^2 - 2(y_2 - 2y_3)^2 + 6y_3^2.$$
3. <strong>反解并合并总变换矩阵</strong>：令 $z_1 = y_1 - y_3,\ z_2 = y_2 - 2y_3,\ z_3 = y_3$，反解得 $y_1 = z_1 + z_3,\ y_2 = z_2 + 2z_3,\ y_3 = z_3$，对应 $C_2 = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$。
逐元素相乘算出总变换矩阵 $C = C_1 C_2$：
$$C = \begin{pmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}
= \begin{pmatrix} 1+0+0 & 0+1+0 & 1+2+0 \\ 1+0+0 & 0-1+0 & 1-2+0 \\ 0+0+0 & 0+0+0 & 0+0+1 \end{pmatrix}
= \begin{pmatrix} 1 & 1 & 3 \\ 1 & -1 & -1 \\ 0 & 0 & 1 \end{pmatrix} \quad (|C| = -2 \neq 0).$$
化为标准形 $f = 2z_1^2 - 2z_2^2 + 6z_3^2$，读出正系数 2 个（$2, 6$）、负系数 1 个（$-2$），故 $p = 2,\ q = 1,\ r = 3$，规范形为 $w_1^2 + w_2^2 - w_3^2$。`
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
            explain: String.raw`数正负系数个数：正系数有 $2$ 和 $3$ 共 $2$ 个 $\implies p = 2$；负系数有 $-5$ 共 $1$ 个 $\implies q = 1$。规范形要求系数只能是 $+1$ 和 $-1$（按先正后负排），所以是 $z_1^2 + z_2^2 - z_3^2$，选 (A)。`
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
            body: String.raw`先扫一眼主对角线元素 $a_{ii}$ 是不是全 $> 0$，以及行列式 $|A|$ 是不是 $> 0$。只要发现任意一个 $a_{ii} \le 0$ 或 $|A| \le 0$，立刻秒判<strong>非正定</strong>！（但注意：仅靠 $a_{ii} > 0$ 且 $|A| > 0$ 不能直接说它正定，必须走第 2 步！）`
          },
          {
            title: '第 2 步：具体含参用“切豆腐”法（赫尔维茨顺序主子式判据）',
            body: String.raw`先写出实对称矩阵 $A$（若题给的是二次型，交叉项千万别忘除以 2！），然后<strong>从左上角像切豆腐一样，依次切出 $1\times 1$、$2\times 2$、$3\times 3$ 的方块算行列式</strong>，叫做顺序主子式 $\Delta_1, \Delta_2, \Delta_3$：
$$\Delta_1 = a_{11}, \qquad \Delta_2 = \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix}, \qquad \Delta_3 = |A|.$$
• <strong>正定充要条件</strong>：$\Delta_1 > 0$ 且 $\Delta_2 > 0$ 且 $\Delta_3 > 0$（全大于 $0$，解出不等式组取交集！）；
• <strong>负定充要条件</strong>：$\Delta_1 < 0,\ \Delta_2 > 0,\ \Delta_3 < 0$（奇负偶正，千万别误记成全为负！）。`
          },
          {
            title: '第 3 步：抽象性质选填/证明（4 条铁律 + 1 大必考反例）',
            body: String.raw`核心等价判据：实对称矩阵 $A$ 正定 $\iff A$ 的 $n$ 个特征值全 $> 0$（负定 $\iff$ 全 $< 0$）。
<strong>4 条必背正定封闭结论（已知 $A, B$ 同阶正定）</strong>：
1. $A + B$ 正定（对称，且 $x^T(A+B)x = x^TAx + x^TBx > 0 + 0 = 0$）；
2. $A^T$ 正定（实对称阵本身就满足 $A^T = A$）；
3. $kA\ (k > 0)$ 正定（特征值全变 $k\lambda_i > 0$）；
4. $A^{-1}$ 和 $A^*$ 正定（特征值分别为 $\frac{1}{\lambda_i} > 0$ 和 $\frac{|A|}{\lambda_i} > 0$）。
<strong>头号高频陷阱</strong>：<strong>$AB$ 不一定正定（甚至连对称矩阵都不是！）</strong>——因为 $(AB)^T = B^T A^T = BA$，一般 $BA \neq AB$，连“对称”这个入场券都没拿到，直接出局！`
          }
        ],
        demo: {
          title: '保姆级手算示范：顺序主子式求参 & 一眼秒懂为何 AB 不一定正定',
          body: String.raw`<strong>【示范 (a) 顺序主子式求参】</strong>：当 $t$ 取何值时，对称矩阵 $A = \begin{pmatrix} 1 & 1 & 0 \\ 1 & t & 1 \\ 0 & 1 & 2 \end{pmatrix}$ 正定？
从左上角逐阶切豆腐算顺序主子式，并令它们全部 $> 0$：
• 1 阶：$\Delta_1 = 1 > 0$（恒成立）；
• 2 阶：$\Delta_2 = \begin{vmatrix} 1 & 1 \\ 1 & t \end{vmatrix} = 1 \times t - 1 \times 1 = t - 1 > 0 \implies t > 1$；
• 3 阶（按第 1 行展开算 $|A|$）：
  $$\Delta_3 = |A| = 1 \times \begin{vmatrix} t & 1 \\ 1 & 2 \end{vmatrix} - 1 \times \begin{vmatrix} 1 & 1 \\ 0 & 2 \end{vmatrix} + 0
  = (2t - 1) - (2 - 0) = 2t - 3 > 0 \implies t > \frac{3}{2}.$$
把 $t > 1$ 和 $t > \frac{3}{2}$ 取交集（“同大取大”），最终得：$t > \frac{3}{2}$。

<strong>【示范 (b) 万能 2 阶打假反例】</strong>：
取两个正定矩阵 $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$（$\Delta_1 = 2 > 0,\ \Delta_2 = 2\times 1 - 1\times 1 = 1 > 0$）和 $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$（$\Delta_1 = 1 > 0,\ \Delta_2 = 2 > 0$），逐元素相乘算 $AB$：
$$AB = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}
= \begin{pmatrix} 2\times 1 + 1\times 0 & 2\times 0 + 1\times 2 \\ 1\times 1 + 1\times 0 & 1\times 0 + 1\times 2 \end{pmatrix}
= \begin{pmatrix} 2 & 2 \\ 1 & 2 \end{pmatrix}.$$
你看，右上角是 $2$、左下角是 $1$，不相等！$AB$ 连对称矩阵都不是，绝对不是正定矩阵！`
        },
        problems: [
          {
            id: 'p6-3',
            title: '母题 6.3：顺序主子式求正定参数范围 & 缺项标准形秒求 |A|（期末填空双料组合）',
            source: '22-23 第二学期 A 卷 二.5（2 分，同第 12 次作业 6.10 第 4 题）；18-19 A 卷 / 试卷 1~4 二.5（连续四卷全勤，3 分）',
            question: String.raw`(a) 若矩阵 $A = \begin{pmatrix} 1 & 1 & 2 \\ 1 & 2 & 3 \\ 2 & 3 & x \end{pmatrix}$ 为正定矩阵，则 $x$ 满足的条件为 ______。
(b) 二次型 $f(x_1, x_2, x_3) = (x_1, x_2, x_3) A (x_1, x_2, x_3)^T$ 经正交变换化为标准形 $3y_1^2 + 5y_2^2$，则 $|A| = $ ______。`,
            eye: String.raw`(a) 含参实对称阵正定求范围 → 赫尔维茨顺序主子式全 $> 0$；(b) 正交变换化标准形求 $|A|$ → 标准形系数就是全部特征值，$|A| = \lambda_1 \lambda_2 \lambda_3$！`,
            solution: String.raw`<strong>(a) 顺序主子式联立求解【踩分点：三阶顺序主子式全 $> 0$ 取交集】</strong>：
先确认 $A$ 是实对称矩阵（$A^T = A$），从左上角依次切出 1、2、3 阶顺序主子式：
• $\Delta_1 = 1 > 0$（恒成立）；
• $\Delta_2 = \begin{vmatrix} 1 & 1 \\ 1 & 2 \end{vmatrix} = 1 \times 2 - 1 \times 1 = 2 - 1 = 1 > 0$（恒成立）；
• 计算 3 阶顺序主子式 $\Delta_3 = |A|$：用第 1 行把第 2、3 行的首元消成 $0$（做 $r_2 - r_1$ 和 $r_3 - 2r_1$）：
  - 新第 2 行：$1 - 1 = 0$，$2 - 1 = 1$，$3 - 2 = 1$；
  - 新第 3 行：$2 - 2(1) = 0$，$3 - 2(1) = 1$，$x - 2(2) = x - 4$。
$$\Delta_3 = \begin{vmatrix} 1 & 1 & 2 \\ 1 & 2 & 3 \\ 2 & 3 & x \end{vmatrix}
\overset{\substack{r_2 - r_1 \\ r_3 - 2r_1}}{=}
\begin{vmatrix} 1 & 1 & 2 \\ 0 & 1 & 1 \\ 0 & 1 & x - 4 \end{vmatrix}.$$
按第 1 列展开降成 2 阶：
$$= 1 \times \begin{vmatrix} 1 & 1 \\ 1 & x - 4 \end{vmatrix}
= 1 \times (x - 4) - 1 \times 1 = x - 5.$$
令 $\Delta_3 = x - 5 > 0$，解得 $x > 5$。故填：$x > 5$。
（勘误提醒：第 12 次作业参考图 19.jpg 将 $\Delta_2$ 误印为 $2 > 0$，实际精确值为 $1 > 0$，不影响结论 $x > 5$。）

<strong>(b) 秒读特征值求行列式【踩分点：3 秒直接出数】</strong>：
三元二次型经正交变换化为 $3y_1^2 + 5y_2^2 + 0 \cdot y_3^2$，故 $A$ 的三个特征值直接读出为 $\lambda_1 = 3,\ \lambda_2 = 5,\ \lambda_3 = 0$；
因此 $|A| = \lambda_1 \times \lambda_2 \times \lambda_3 = 3 \times 5 \times 0 = 0$。故填：$0$。`,
            checkTip: String.raw`(a) 取临界值 $x = 5$ 代回 $A$，第 3 行 $(2, 3, 5)$ 恰好等于第 1 行 $(1, 1, 2) +$ 第 2 行 $(1, 2, 3)$，说明行线性相关，$|A| = 0$，临界点 $x = 5$ 百分百准确！`
          },
          {
            id: 'p6-4',
            title: '母题 6.4：正定矩阵抽象性质概念单选（23-24 最新期末单选压轴）',
            source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 二、单项选择题第 8 题（2 分）',
            question: String.raw`若 $A$ 与 $B$ 为同阶正定矩阵，则下列结论中【不正确】的是（　）。
(A) $A + B$ 正定    (B) $A^T$ 正定    (C) $kA\ (k > 0)$ 正定    (D) $AB$ 正定`,
            eye: String.raw`抽象正定矩阵封闭性概念单选，直接对照题型 6.4 利器二（4 条正定结论 + 1 大反例陷阱）秒杀！`,
            solution: String.raw`逐项核查（牢记判定正定要同时满足两件事：① 实对称；② 对任意 $x \neq 0$ 有 $x^T M x > 0$）【踩分点：选准唯一反例项 D】：
• <strong>(A) 正确</strong>：先查对称 $(A + B)^T = A^T + B^T = A + B$（对称）；再查大于零：对任意 $x \neq 0$，$x^T(A + B)x = x^T A x + x^T B x > 0 + 0 = 0$，故 $A + B$ 必正定；
• <strong>(B) 正确</strong>：正定矩阵本身就是实对称矩阵，满足 $A^T = A$，当然正定；
• <strong>(C) 正确</strong>：先查对称 $(kA)^T = kA^T = kA$（对称）；再查大于零：当 $k > 0$ 时，$x^T(kA)x = k(x^T A x) > 0$，故 $kA$ 必正定；
• <strong>(D) 不正确</strong>：用穿脱原则算转置：$(AB)^T = B^T A^T = BA$。因为矩阵乘法一般不满足交换律（$BA \neq AB$），所以 $AB$ 连对称矩阵都不一定是，根本没资格谈正定！
结论：选 (D)。`,
            checkTip: String.raw`脑中常备“万能 2 阶打假反例” $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix},\ B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$，乘出来 $AB = \begin{pmatrix} 2 & 2 \\ 1 & 2 \end{pmatrix}$ 不对称，2 秒定案！（只有当 $AB = BA$ 可交换时 $AB$ 才正定。）`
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
            explain: String.raw`套用“切豆腐”顺序主子式判据：1 阶 $\Delta_1 = 2 > 0$（恒成立）；2 阶 $\Delta_2 = \begin{vmatrix} 2 & 1 \\ 1 & t \end{vmatrix} = 2 \times t - 1 \times 1 = 2t - 1 > 0 \implies 2t > 1 \implies t > \frac{1}{2}$。选 (B)。`
          },
          {
            id: 'q-c6-6',
            type: 'judge',
            stem: String.raw`判断：若同阶实对称矩阵 $A$ 与 $B$ 合同（$A \simeq B$），则 $A$ 与 $B$ 必然相似（$A \sim B$）。`,
            options: ['正确', '错误'],
            answer: 1,
            explain: String.raw`错误！合同只要求正、负惯性指数 $(p, q)$ 相同（也就是特征值的正负号个数一样，数值可以完全不同，比如 $\mathrm{diag}(1, 2)$ 和 $\mathrm{diag}(3, 4)$ 都是 2 个正数，所以合同），而相似要求特征值数值一模一样，所以合同不一定相似！反过来才成立：实对称矩阵若相似，特征值全同，正负号个数当然全同，所以必合同。`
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
