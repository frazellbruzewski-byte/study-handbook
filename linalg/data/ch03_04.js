/* ============================================================
   data/ch03_04.js — 第 3 章（初等变换与矩阵的秩）+ 第 4 章（线性方程组与向量组）
   注：全部含公式字符串均使用 String.raw`...` 防止单反斜杠被转义
   ============================================================ */
(function (global) {
  'use strict';

  global.LINALG_DATA = global.LINALG_DATA || { chapters: [] };
  global.LINALG_DATA.chapters = global.LINALG_DATA.chapters || [];

  /* ==========================================================
     第 3 章：初等变换与矩阵的秩
     ========================================================== */
  const ch03 = {
    id: 'ch03',
    order: 3,
    num: '第 3 章',
    title: '初等变换与矩阵的秩',
    avgScore: 6.7,
    scoreRange: '2~13 分',
    priority: 'hot',
    tagline: '全书“万能发动机”：直接考 2~13 分，练成肌肉记忆直接打通全书 70+ 分',
    examSummary: '基于 6 套河南农业大学期末真题统计，本章直接单考 2~13 分（23-24 卷 4 分、22-23 A 卷 2 分、试卷 1-A 6 分、试卷 2-B 2 分、18-19 A 卷/试卷 3 与试卷 4-B 各 13 分），六卷直接均分 6.7 分。但本质是全书“万能发动机”：第 2 章 3 阶求逆/矩阵方程（6/6 必考 9~10 分）、第 4 章极大无关组与方程组（6/6 必考 20~22 分）、第 5~6 章特征向量与正交变换（6/6 必考 10~22 分）的核心计算全是初等行变换，打通本章直接拿下全书 70+ 分入场券！',
    floorChecklist: [
      { text: '必拿分项 1（全书饭碗）：用初等行变换把任意数字矩阵化为行阶梯形，数非零行数求秩 R(A)（选填稳拿 2~6 分，后三章大题入场券）', must: true },
      { text: '必拿分项 2（10 分大题核心）：用 (A|E) 全程只做初等行变换化为 (E|A⁻¹) 求 3 阶逆矩阵，绝不混用列变换，并会 5 秒乘法验算', must: true },
      { text: '必拿分项 3（选填秒杀分）：背熟伴随矩阵秩 R(A*) 三段论、秩 1 矩阵公式、加列秩不减及“左行右列”规则（稳拿 2~6 分）', must: true },
      { text: '冲刺提分项：化行阶梯形反求含参矩阵的参数（或分类讨论双参数），以及用 (A|B) 一步法解矩阵方程 AX=B', must: false }
    ],
    intuitionHtml: String.raw`
<p>本章在全书中处于<strong>承上启下的总引擎</strong>位置——上接第 2 章逆矩阵与矩阵乘法，下启第 4 章线性方程组与向量组，并为第 5、6 章求解特征向量提供统一计算流水线。用“人话”记住下面 5 个核心概念就够上考场：</p>
<ul>
  <li><strong>三种初等变换 = 初中解方程组的三种合法动作</strong>：把矩阵每一行想象成一条方程，本校课件统称为<strong>换法、倍法、消法</strong>：
    <ul>
      <li><strong>换法变换</strong>（$r_i \leftrightarrow r_j$）：交换第 $i$ 行和第 $j$ 行（方程写谁在前无所谓）；</li>
      <li><strong>倍法变换</strong>（$k r_i,\ k \neq 0$）：第 $i$ 行整体乘以非零数 $k$（方程两边同乘非零数）；</li>
      <li><strong>消法变换</strong>（$r_j + k r_i$）：把第 $i$ 行的 $k$ 倍加到第 $j$ 行上（加减消元核心！注意改的是第 $j$ 行，第 $i$ 行本身不动）。</li>
      <li>列变换（$c_i \leftrightarrow c_j$、$k c_i$、$c_j + k c_i$）规则完全对称，但<strong>考场 95% 的大题只能用行变换</strong>！</li>
    </ul>
  </li>
  <li><strong>初等矩阵 = 把“一次初等变换”存成一块砖</strong>：对单位矩阵 $E$（部分真题记作 $I$，本手册统一用 $E$）只做<strong>一次</strong>初等变换得到的方阵叫初等矩阵。死记铁律——<strong>左乘做行变，右乘做列变（左行右列）</strong>。</li>
  <li><strong>行阶梯形、行最简形与标准型 = 把杂乱矩阵“理成楼梯”</strong>：
    <ul>
      <li><strong>行阶梯形</strong>：全零行压在最底下，每个非零行最左边第一个非零数（<strong>主元</strong>）像下楼梯一样严格往右错开，左下角全为 $0$；</li>
      <li><strong>行最简形</strong>（简化行阶梯形）：在行阶梯形基础上，所有<strong>主元全化为 $1$</strong>，且每个主元<strong>正上方也全清成 $0$</strong>；</li>
      <li><strong>标准型</strong>：行、列变换一起上，化到最干净的 $D_r = \begin{pmatrix} E_r & O \\ O & O \end{pmatrix}$（左上角为 $r$ 阶单位阵 $E_r$，其余全是 $0$）。</li>
    </ul>
  </li>
  <li><strong>矩阵的秩 $R(A)$ = 去掉“废话行”后还剩几行有效信息</strong>（本校课件常记 $r(A)$，本手册统一记 $R(A)$）：数学定义是最高阶非零子式的阶数；<strong>考场实战定义</strong>是初等变换不改秩，化为行阶梯形后<strong>非零行的行数就是 $R(A)$</strong>！对 $n$ 阶方阵：$R(A) = n \iff |A| \neq 0 \iff A$ 可逆（<strong>满秩</strong>）；$R(A) < n \iff |A| = 0 \iff A$ 不可逆（<strong>降秩</strong>）。</li>
  <li><strong>矩阵等价 $A \cong B$ = 同型且秩相等</strong>：只要两矩阵行数、列数相同且 $R(A) = R(B)$，就能经有限次初等变换互化（等价于存在可逆阵 $P, Q$ 使 $PAQ = B$）。注意不要与第 5 章<strong>相似</strong>（$A \sim B$）、第 6 章<strong>合同</strong>（$A \simeq B$）混为一谈。</li>
</ul>`,
    sections: [
      {
        id: 'c3-1',
        code: '3.1',
        title: '化行阶梯形求矩阵的秩 R(A)',
        tag: 'hot',
        scoreHint: '选填必考 2~6 分 · 全书基本功',
        labId: 'rref',
        trigger: String.raw`题目给出具体数字矩阵（常见 $3\times 4$、$4\times 4$ 或 $4\times 5$），直接要求“求矩阵 $A$ 的秩 $R(A)$”；或者第 4 章求向量组的秩、解方程组第一步。`,
        steps: [
          {
            title: '第 1 步：选好龙头，拒绝分数',
            body: String.raw`盯住当前最左边的非零列，优先把这一列里值为 $1$ 或 $-1$（实在没有就挑绝对值最小、能整除其他数的元素）的那一行用 $r_1 \leftrightarrow r_i$ 换到最上面当主元行。`
          },
          {
            title: '第 2 步：自上而下，逐列清 0',
            body: String.raw`用主元行把这一列下面所有元素全消成 $0$（只用消法 $r_j + k r_1$）。`
          },
          {
            title: '第 3 步：划掉已完工的行列，向右推进',
            body: String.raw`第 1 行和第 1 列已经锁死，再也不动它！把目光移到右下角剩余子块，重复第 1~2 步（若遇到整列已经全 $0$，直接跳过看下一列），直到左下角全为 $0$、全零行沉底。`
          },
          {
            title: '第 4 步：数非零行，见好就收',
            body: String.raw`只求秩时，化到行阶梯形就立刻停手，不必化到行最简形！数出非零行的行数即为 $R(A)$。`
          },
          {
            title: '易错检查：主元列号严格递增',
            body: String.raw`从上往下看每行第一个非零元的位置，列号必须严格递增（例如第 1 行在第 1 列，第 2 行至少在第 2 列，不能对齐在同一列！），否则还没化完。`
          }
        ],
        demo: {
          title: '极简手算示范：3×4 矩阵化行阶梯形求秩',
          body: String.raw`求矩阵 $A = \begin{pmatrix} 2 & 4 & -2 & 2 \\ 1 & 2 & 1 & 3 \\ 3 & 6 & -1 & 5 \end{pmatrix}$ 的秩 $R(A)$。

1. 观察第 1 列，第 2 行开头是 $1$，先交换 $r_1 \leftrightarrow r_2$ 避免出现分数：
$$A = \begin{pmatrix} 2 & 4 & -2 & 2 \\ 1 & 2 & 1 & 3 \\ 3 & 6 & -1 & 5 \end{pmatrix} \xrightarrow{r_1 \leftrightarrow r_2} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 2 & 4 & -2 & 2 \\ 3 & 6 & -1 & 5 \end{pmatrix}$$

2. 用第 1 行把第 1 列下方清 $0$（作 $r_2 - 2r_1$ 和 $r_3 - 3r_1$）：
新第 2 行：$(2,4,-2,2) - 2(1,2,1,3) = (0,0,-4,-4)$；
新第 3 行：$(3,6,-1,5) - 3(1,2,1,3) = (0,0,-4,-4)$。
$$\xrightarrow{r_2 - 2r_1,\ r_3 - 3r_1} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 0 & -4 & -4 \\ 0 & 0 & -4 & -4 \end{pmatrix}$$

3. 第 2 列下方已经全为 $0$，跳过第 2 列看第 3 列，作 $r_3 - r_2$ 清掉第 3 行：
$$\xrightarrow{r_3 - r_2} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 0 & -4 & -4 \\ 0 & 0 & 0 & 0 \end{pmatrix}$$

4. 检查主元列号：第 1 行主元 $1$ 在第 1 列，第 2 行主元 $-4$ 在第 3 列（$1 < 3$ 严格递增），第 3 行为全零行，已是标准行阶梯形。非零行共有 2 行，故 $R(A) = 2$。`
        },
        problems: [
          {
            id: 'p3-2',
            title: '母题 3.2：经典 4×4 等差矩阵化行阶梯形求秩',
            source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 一、填空题第 4 题（2 分）（呼应课件 4-9 例题）',
            question: String.raw`设
$$A = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 2 & 3 & 4 & 5 \\ 3 & 4 & 5 & 6 \\ 4 & 5 & 6 & 7 \end{pmatrix},$$
则 $A$ 的秩 $R(A) = \underline{\hspace{2cm}}$。`,
            eye: String.raw`数字型 $4\times 4$ 矩阵求秩，套用化行阶梯形 SOP；更巧的是相邻两行之差全相等（等差结构），用“从下往上逐行减上一行” 3 秒打穿！`,
            solution: String.raw`1. 【踩分点 1】从下往上依次减去上一行（$r_4 - r_3,\ r_3 - r_2,\ r_2 - r_1$，注意必须从下往上减，防止上一行先被改掉）：
$$A = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 2 & 3 & 4 & 5 \\ 3 & 4 & 5 & 6 \\ 4 & 5 & 6 & 7 \end{pmatrix} \xrightarrow{r_4 - r_3,\ r_3 - r_2,\ r_2 - r_1} \begin{pmatrix} 1 & 2 & 3 & 4 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \end{pmatrix}$$

2. 【踩分点 2】第 2、3、4 行完全相同！用第 2 行瞬间清掉第 3、4 行（$r_3 - r_2,\ r_4 - r_2$），再作 $r_2 - r_1$ 化成标准行阶梯形：
$$\xrightarrow{r_3 - r_2,\ r_4 - r_2} \begin{pmatrix} 1 & 2 & 3 & 4 \\ 1 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix} \xrightarrow{r_2 - r_1} \begin{pmatrix} 1 & 2 & 3 & 4 \\ 0 & -1 & -2 & -3 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$$

3. 【踩分点 3】行阶梯形共有 2 个非零行，故 $R(A) = 2$。`,
            checkTip: String.raw`盯左上角 2 阶子式 $\begin{vmatrix} 1 & 2 \\ 2 & 3 \end{vmatrix} = -1 \neq 0$，说明秩至少为 $2$；而每一行都可以写成“第 1 行 + 常数倍全 $1$ 向量”，所有行都在 2 个向量张成的空间里，秩至多为 $2$，故必为 $2$！`
          },
          {
            id: 'p3-5',
            title: '母题 3.5：矩阵的秩、伴随矩阵秩与等价关系高频选填三连击',
            source: '23-24 第一学期期末二.4（2 分）+ 18-19 A 卷/试卷 34 A 卷二.1（3 分）+ 18-19 A 卷/试卷 34 A/B 卷三.5（3 分）',
            question: String.raw`(a) 从矩阵 $A$ 中添加一列得到矩阵 $B$，则矩阵 $A, B$ 的秩的关系是 $(\quad)$。
(A) $R(A) \le R(B)$；  (B) $R(A) = R(B)$；  (C) $R(A) \ge R(B)$；  (D) 无法确定。

(b) 四阶方阵 $A$ 的秩为 $2$，则 $R(A^*) = \underline{\hspace{2cm}}$。

(c) 关于矩阵 $A, B$，下列结论正确的是 $(\quad)$。
(A) 若 $A$ 和 $B$ 等价，则 $A$ 和 $B$ 相似；  (B) 若 $A$ 和 $B$ 相似，则 $A$ 和 $B$ 等价；
(C) 若 $A$ 和 $B$ 合同，则 $A$ 和 $B$ 相似；  (D) 若 $A$ 和 $B$ 相似，则 $A$ 和 $B$ 合同。`,
            eye: String.raw`全部属于本章一页速查卡里的核心高频二级秒杀结论（增列秩不减、$R(A^*)$ 三段论、等价/相似/合同蕴含链），考场见题直接秒。`,
            solution: String.raw`(a) 【踩分点】添加一列后，$A$ 原有的所有非零子式在 $B$ 中原封不动地保留着，故最高阶非零子式的阶数只可能不变或增加 1，绝不会变小，即 $R(A) \le R(B) \le R(A) + 1$。故选 (A)。

(b) 【踩分点】直接套用 $n$ 阶伴随矩阵秩的三段论公式：此处 $n = 4$，$R(A) = 2 < n - 1 = 3$，说明 $A$ 的所有 3 阶子式全为 $0$，于是 $A^*$ 的每一个元素（都是 3 阶代数余子式）全为 $0$，即 $A^* = O$，故 $R(A^*) = 0$。

(c) 【踩分点】对比三大关系定义：
· 相似 $B = P^{-1}AP$（左右乘的 $P^{-1}, P$ 都是可逆阵）$\implies$ 必满足 $PAQ$ 型等价条件，故相似 $\implies$ 等价（同理合同 $B = C^TAC$ 也 $\implies$ 等价）；
· 反过来，等价只要求同型同秩（如 $E_2$ 与 $2E_2$ 等价，但特征值不同故不相似），一般矩阵相似与合同也互不推出。故选 (B)。`,
            checkTip: String.raw`拿最简单的 2 阶特例随时反证！(a) 令 $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$（秩 1），添列 $(3,6)^T$ 得秩 1，添列 $(0,1)^T$ 得秩 2，立刻排除 B、C、D；(c) 拿 $E_2$ 和 $2E_2$ 立刻毙掉 A！`
          }
        ],
        quiz: [
          {
            id: 'q-c3-1',
            type: 'single',
            stem: String.raw`设 $A$ 为 $4$ 阶方阵，且 $R(A) = 3$，则其伴随矩阵的秩 $R(A^*)$ 等于：`,
            options: [
              String.raw`$0$`,
              String.raw`$1$`,
              String.raw`$3$`,
              String.raw`$4$`
            ],
            answer: 1,
            explain: String.raw`套用伴随矩阵秩 $R(A^*)$ 三段论（“满秩满，少一变一，少二归零”）：$n = 4$，$R(A) = 3 = n - 1$，故 $R(A^*) = 1$。`
          },
          {
            id: 'q-c3-2',
            type: 'single',
            stem: String.raw`设 $A$ 为 $3 \times 4$ 矩阵，$B$ 为 $4 \times 5$ 矩阵，且满足 $AB = O$。若 $R(A) = 2$，则 $R(B)$ 必定满足：`,
            options: [
              String.raw`$R(B) = 2$`,
              String.raw`$R(B) \le 2$`,
              String.raw`$R(B) \ge 2$`,
              String.raw`$R(B) = 0$`
            ],
            answer: 1,
            explain: String.raw`由零乘积公式：若 $A_{m\times n} B_{n\times s} = O$，则 $R(A) + R(B) \le n$。此处中间维数 $n = 4$，故 $2 + R(B) \le 4 \implies R(B) \le 2$（$B$ 可能为零矩阵或秩 1、秩 2 矩阵）。`
          }
        ]
      },
      {
        id: 'c3-2',
        code: '3.2',
        title: '(A|E) 初等行变换求 3 阶逆阵与解 AX=B',
        tag: 'hot',
        scoreHint: '6/6 卷 100% 必考 9~10 分大题',
        labId: 'rref',
        trigger: String.raw`题干写“用初等变换求矩阵 $A$ 的逆矩阵”或“求 3 阶矩阵 $A$ 的逆矩阵”（相比伴随阵法要算 9 个代数余子式且极易漏负号/忘转置，3 阶求逆强烈首选初等行变换法！）；或要求解矩阵方程 $AX = B$ / 直接求 $A^{-1}B$。`,
        steps: [
          {
            title: '第 1 步：左右并排拼接',
            body: String.raw`求 $A^{-1}$ 时，把 $A$ 和同阶单位矩阵 $E$ 左右拼成 $(A \mid E)$；求 $A^{-1}B$（解 $AX = B$）时，直接拼成 $(A \mid B)$，省掉先求逆再做矩阵乘法的双倍计算量！`
          },
          {
            title: '第 2 步：红线声明——全程只做初等行变换！',
            body: String.raw`每对左半块做一次行变换，右半块同一行必须同步做一模一样的变换，严禁混用列变换。`
          },
          {
            title: '第 3 步：先向下造上三角，最后再除主元防分数',
            body: String.raw`从第 1 列到第 3 列，把左半块主对角线下方全清成 $0$（若左半块化出全零行，说明 $|A|=0$，矩阵不可逆）。防分数绝招：向下消元尽量保持纯整数，等左半块成上三角后，再统一把每行除以各自的主元系数把对角线全变成 $1$。`
          },
          {
            title: '第 4 步：自下而上回代清 0',
            body: String.raw`用第 3 行的主元 $1$ 把第 3 列上方全清 $0$，再用第 2 行的主元 $1$ 把第 2 列上方清 $0$，把左半块彻底变成 $E$。此时右半块直接就是答案：$(A \mid E) \to (E \mid A^{-1})$，或 $(A \mid B) \to (E \mid A^{-1}B)$。`
          },
          {
            title: '第 5 步：5 秒相乘验算',
            body: String.raw`求完 $A^{-1}$ 后，在草稿纸上口算 $A \cdot A^{-1}$ 的第 1 行（或主对角线 3 个数），必须严格等于 $(1, 0, 0)$；若某一位不是 $1$ 或 $0$，立刻定位哪一行算错！`
          }
        ],
        demo: {
          title: '极简手算示范：3 阶矩阵求逆 + 一步法解 AX=B',
          body: String.raw`【示范一：3 阶矩阵求逆】求 $A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 2 \\ 1 & 3 & 4 \end{pmatrix}$ 的逆矩阵 $A^{-1}$。

1. 拼接 $(A \mid E)$，用第 1 行清零第 1 列下方（第 2 行开头已是 $0$，只需作 $r_3 - r_1$）：
$$(A \mid E) = \left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & 2 & 0 & 1 & 0 \\ 1 & 3 & 4 & 0 & 0 & 1 \end{array}\right) \xrightarrow{r_3 - r_1} \left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & 2 & 0 & 1 & 0 \\ 0 & 1 & 3 & -1 & 0 & 1 \end{array}\right)$$

2. 用第 2 行清零第 2 列下方（作 $r_3 - r_2$），左半块已成上三角且对角线全是 $1$：
$$\xrightarrow{r_3 - r_2} \left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & 2 & 0 & 1 & 0 \\ 0 & 0 & 1 & -1 & -1 & 1 \end{array}\right)$$

3. 自下而上回代清 $0$：先作 $r_1 - r_3,\ r_2 - 2r_3$，再作 $r_1 - 2r_2$：
$$\xrightarrow{r_1 - r_3,\ r_2 - 2r_3} \left(\begin{array}{ccc|ccc} 1 & 2 & 0 & 2 & 1 & -1 \\ 0 & 1 & 0 & 2 & 3 & -2 \\ 0 & 0 & 1 & -1 & -1 & 1 \end{array}\right) \xrightarrow{r_1 - 2r_2} \left(\begin{array}{ccc|ccc} 1 & 0 & 0 & -2 & -5 & 3 \\ 0 & 1 & 0 & 2 & 3 & -2 \\ 0 & 0 & 1 & -1 & -1 & 1 \end{array}\right)$$
故 $A^{-1} = \begin{pmatrix} -2 & -5 & 3 \\ 2 & 3 & -2 \\ -1 & -1 & 1 \end{pmatrix}$。
5 秒验算：拿 $A$ 第 1 行 $(1,2,1)$ 点乘 $A^{-1}$ 三列得 $(1,0,0)$，无误！

【示范二：一步法解 $AX = B$】解矩阵方程 $\begin{pmatrix} 1 & 2 \\ 1 & 3 \end{pmatrix} X = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}$。
$$(A \mid B) = \left(\begin{array}{cc|cc} 1 & 2 & 3 & 1 \\ 1 & 3 & 4 & 2 \end{array}\right) \xrightarrow{r_2 - r_1} \left(\begin{array}{cc|cc} 1 & 2 & 3 & 1 \\ 0 & 1 & 1 & 1 \end{array}\right) \xrightarrow{r_1 - 2r_2} \left(\begin{array}{cc|cc} 1 & 0 & 1 & -1 \\ 0 & 1 & 1 & 1 \end{array}\right)$$
直接读出 $X = A^{-1}B = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$（口算 $\begin{pmatrix}1&2\\1&3\end{pmatrix}\begin{pmatrix}1&-1\\1&1\end{pmatrix}=\begin{pmatrix}3&1\\4&2\end{pmatrix}=B$，秒过）。`
        },
        problems: [
          {
            id: 'p3-1',
            title: '母题 3.1：初等行变换求 3 阶逆矩阵',
            source: '试题/18-19线代第二学期A卷.pdf 四.2 / 试题/线性代数试卷34.pdf A 卷 四.2（10 分）（同线性代数练习题 四.12）',
            question: String.raw`用初等变换求矩阵
$$A = \begin{pmatrix} 2 & 2 & 2 \\ 2 & 2 & -2 \\ 2 & -2 & 2 \end{pmatrix}$$
的逆矩阵。`,
            eye: String.raw`题干明写“用初等变换求逆矩阵”，直接构造 $(A \mid E)$，全程只用初等行变换化为 $(E \mid A^{-1})$。`,
            solution: String.raw`1. 【踩分点 1（约 2 分）】构造增广并排矩阵 $(A \mid E)$，并将三行同乘 $\frac{1}{2}$ 化小数字（按本校官方阅卷标准演示）：
$$(A \mid E) = \left(\begin{array}{ccc|ccc} 2 & 2 & 2 & 1 & 0 & 0 \\ 2 & 2 & -2 & 0 & 1 & 0 \\ 2 & -2 & 2 & 0 & 0 & 1 \end{array}\right) \xrightarrow{\frac{1}{2}r_1,\ \frac{1}{2}r_2,\ \frac{1}{2}r_3} \left(\begin{array}{ccc|ccc} 1 & 1 & 1 & \frac{1}{2} & 0 & 0 \\ 1 & 1 & -1 & 0 & \frac{1}{2} & 0 \\ 1 & -1 & 1 & 0 & 0 & \frac{1}{2} \end{array}\right)$$

2. 【踩分点 2（累计 5 分）】向下消元清零第 1 列（作 $r_2 - r_1,\ r_3 - r_1$），再交换 $r_2 \leftrightarrow r_3$ 摆正上三角阶梯：
$$\xrightarrow{r_2 - r_1,\ r_3 - r_1} \left(\begin{array}{ccc|ccc} 1 & 1 & 1 & \frac{1}{2} & 0 & 0 \\ 0 & 0 & -2 & -\frac{1}{2} & \frac{1}{2} & 0 \\ 0 & -2 & 0 & -\frac{1}{2} & 0 & \frac{1}{2} \end{array}\right) \xrightarrow{r_2 \leftrightarrow r_3} \left(\begin{array}{ccc|ccc} 1 & 1 & 1 & \frac{1}{2} & 0 & 0 \\ 0 & -2 & 0 & -\frac{1}{2} & 0 & \frac{1}{2} \\ 0 & 0 & -2 & -\frac{1}{2} & \frac{1}{2} & 0 \end{array}\right)$$

3. 【踩分点 3（累计 8 分）】主元化 $1$（作 $-\frac{1}{2}r_2,\ -\frac{1}{2}r_3$），再向上回代清零第 1 行（作 $r_1 - r_2 - r_3$）：
$$\xrightarrow{-\frac{1}{2}r_2,\ -\frac{1}{2}r_3} \left(\begin{array}{ccc|ccc} 1 & 1 & 1 & \frac{1}{2} & 0 & 0 \\ 0 & 1 & 0 & \frac{1}{4} & 0 & -\frac{1}{4} \\ 0 & 0 & 1 & \frac{1}{4} & -\frac{1}{4} & 0 \end{array}\right) \xrightarrow{r_1 - r_2 - r_3} \left(\begin{array}{ccc|ccc} 1 & 0 & 0 & 0 & \frac{1}{4} & \frac{1}{4} \\ 0 & 1 & 0 & \frac{1}{4} & 0 & -\frac{1}{4} \\ 0 & 0 & 1 & \frac{1}{4} & -\frac{1}{4} & 0 \end{array}\right)$$

4. 【踩分点 4（累计 10 分）】单独规范写出最终逆矩阵（提出公因子 $\frac{1}{4}$ 更整洁）：
$$A^{-1} = \frac{1}{4}\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & -1 \\ 1 & -1 & 0 \end{pmatrix}.$$`,
            checkTip: String.raw`抽算 $A \cdot A^{-1}$ 的第 1 行：$\frac{1}{4}(2,2,2)\begin{pmatrix}0&1&1\\1&0&-1\\1&-1&0\end{pmatrix} = \frac{1}{4}(4,0,0) = (1,0,0)$；再看对称性，$A$ 是对称矩阵，算出的 $A^{-1}$ 也必须对称（果然对称！），10 秒锁定满分。`
          }
        ],
        quiz: [
          {
            id: 'q-c3-3',
            type: 'judge',
            stem: String.raw`用初等变换法求 3 阶可逆矩阵 $A$ 的逆矩阵时，构造左右并排矩阵 $(A \mid E)$ 后，为计算简便可以交替混用初等行变换和初等列变换。`,
            options: ['正确', '错误'],
            answer: 1,
            explain: String.raw`错误！左右拼接 $(A \mid E)$ 的理论依据是左乘同一可逆阵 $P$：$P(A \mid E) = (PA \mid P)$，所以全程只能做初等行变换；一旦混用列变换，左右乘关系彻底乱套，结果必错！`
          }
        ]
      },
      {
        id: 'c3-3',
        code: '3.3',
        title: '初等矩阵与“左行右列”对应法则',
        tag: 'hot',
        scoreHint: '选填必考 2~3 分',
        labId: 'rref',
        trigger: String.raw`题目描述“对矩阵 $A$ 先交换某两行/列，再把某行/列的 $k$ 倍加到另一行/列得到 $B$（或 $E$）”，要求找出满足 $PA=B$、$AQ=C$ 或 $PAQ=E$ 的初等矩阵乘积，或反求矩阵 $A$。`,
        steps: [
          {
            title: '先背本校课件专属记号（重灾区！）',
            body: String.raw`换法阵 $E(i,j)$（交换第 $i,j$ 行/列）；倍法阵 $E(i(k))$（第 $i$ 行/列乘 $k \neq 0$）；消法行阵 $E(j, i(k))$ 表示对 $E$ 做 $r_j + k r_i$（$k$ 落在第 $j$ 行第 $i$ 列！）；列消法 $c_j + k c_i$ 对应右乘 $E^T(j, i(k))$（$k$ 落在第 $i$ 行第 $j$ 列！）。求逆与转置口诀：“换法自逆、倍法倒数、消法变号；换倍对称转置不变，消法转置 $j,i$ 对调”。`
          },
          {
            title: '第 1 步：造砖不靠猜——直接改单位阵 E',
            body: String.raw`别死记 $k$ 到底在 $(i,j)$ 还是 $(j,i)$！题目对 $A$ 做什么行（列）变换，你就直接对同阶单位矩阵 $E$ 做一模一样的那个行（列）变换，写出来的矩阵 100% 是你要乘的初等矩阵！`
          },
          {
            title: '第 2 步：左行右列排顺序',
            body: String.raw`每做一次行变换，把对应初等矩阵乘在当前矩阵的左边（先做的贴着 $A$，后做的往最左摞）；每做一次列变换，把对应初等矩阵乘在当前矩阵的右边（先做的贴着 $A$，后做的往最右摞）。`
          },
          {
            title: '第 3 步：反解 A 时两侧同乘逆阵',
            body: String.raw`如果列出 $P_2 A P_1 = E$，就在左边乘 $P_2^{-1}$、右边乘 $P_1^{-1}$，得 $A = P_2^{-1} E P_1^{-1} = P_2^{-1} P_1^{-1}$。`
          }
        ],
        demo: {
          title: '极简手算示范：课件 3-3 经典反求矩阵 A',
          body: String.raw`设 $A$ 为三阶矩阵，先将 $A$ 的第 2 列加到第 1 列得 $B$，再交换 $B$ 的第 2 行与第 3 行得到单位矩阵 $E$。记 $P_1 = \begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$，$P_2 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$，求 $A$。

1. 第 1 步是列变换 $c_1 + c_2$：直接对 $E$ 做 $c_1 + c_2$ 得 $\begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} = E^T(1, 2(1)) = P_1$。列变换右乘，故 $A P_1 = B$。
2. 第 2 步是行变换 $r_2 \leftrightarrow r_3$：直接对 $E$ 做 $r_2 \leftrightarrow r_3$ 得 $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix} = E(2,3) = P_2$。行变换左乘，故 $P_2 B = E$，即：
$$P_2 A P_1 = E$$
3. 左乘 $P_2^{-1}$、右乘 $P_1^{-1}$ 解出 $A$（利用换法自逆 $P_2^{-1} = P_2$、消法变号 $P_1^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$）：
$$A = P_2^{-1} P_1^{-1} = P_2 P_1^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix} \begin{pmatrix} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ -1 & 1 & 0 \end{pmatrix}$$
5 秒验算：拿算出的 $A$ 做 $c_1 + c_2$ 得 $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$，再交换第 2、3 行恰好得到 $E$，完全正确！`
        },
        problems: [
          {
            id: 'p3-4',
            title: '母题 3.4：初等矩阵与“左行右列”对应选择题',
            source: '试题/第3章习题.pdf 习题 3.3 第 3 题 / 第五次作业答案（互评参考）04.jpg',
            question: String.raw`设 $A$ 是三阶方阵，将 $A$ 的第 1 列与第 2 列交换得 $B$，再把 $B$ 的第 2 列加到第 3 列得 $C$，则满足 $AQ = C$ 的矩阵 $Q$ 为 $(\quad)$。
(A) $\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 1 & 0 & 1 \end{pmatrix}$；  (B) $\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 1 \end{pmatrix}$；  (C) $\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix}$；  (D) $\begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$。`,
            eye: String.raw`对 $A$ 连续做两次初等列变换后求右乘矩阵 $Q$，直接套用“左行右列” SOP（或令 $A = E$ 3 秒秒杀！）。`,
            solution: String.raw`1. 【踩分点 1】对 3 阶单位阵 $E$ 分别做题目指定的两次列变换，直接“造出”两块初等矩阵：
· 交换第 1、2 列（$c_1 \leftrightarrow c_2$）：$Q_1 = E(1,2) = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$；
· 第 2 列加到第 3 列（$c_3 + c_2$）：对 $E$ 把第 2 列加到第 3 列，得 $Q_2 = E^T(3, 2(1)) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$（$1$ 在第 2 行第 3 列，等价于 $E(2,3(1))$）。

2. 【踩分点 2】由“左行右列”原则，列变换依次右乘：先得 $A Q_1 = B$，再得 $B Q_2 = C$，代入得 $A(Q_1 Q_2) = C$，故 $Q = Q_1 Q_2$（先做的 $Q_1$ 在左，后做的 $Q_2$ 在右！）。

3. 【踩分点 3】计算乘积：
$$Q = Q_1 Q_2 = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$
故选 (D)。`,
            checkTip: String.raw`选择题 5 秒特值秒杀术！在 $AQ = C$ 中直接令 $A = E$，题目瞬间变成“对 $E$ 先换第 1、2 列，再把新矩阵的第 2 列加到第 3 列，结果就是 $Q$”：$E \xrightarrow{c_1\leftrightarrow c_2} \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} \xrightarrow{c_3 + c_2} \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$，连乘法都省了，3 秒选 D！`
          }
        ],
        quiz: [
          {
            id: 'q-c3-4',
            type: 'single',
            stem: String.raw`设 $A$ 为 3 阶矩阵，先交换 $A$ 的第 1、2 行，再把所得矩阵第 1 行的 2 倍加到第 3 行，得到矩阵 $B$，则 $B$ 可表示为（采用本校课件初等矩阵记号）：`,
            options: [
              String.raw`$E(1,2) E(3,1(2)) A$`,
              String.raw`$E(3,1(2)) E(1,2) A$`,
              String.raw`$A E(1,2) E(3,1(2))$`,
              String.raw`$A E(3,1(2)) E(1,2)$`
            ],
            answer: 1,
            explain: String.raw`牢记“左行右列，先做贴着 $A$”：两次都是行变换，全部左乘！第 1 步 $r_1 \leftrightarrow r_2$ 贴着 $A$ 左乘 $E(1,2)$ 得 $E(1,2)A$；第 2 步 $r_3 + 2r_1$ 再乘在更左边，得 $E(3,1(2))E(1,2)A$。`
          },
          {
            id: 'q-c3-5',
            type: 'judge',
            stem: String.raw`有限个初等矩阵的乘积一定仍然是初等矩阵。`,
            options: ['正确', '错误'],
            answer: 1,
            explain: String.raw`错误！（22-23 A 卷高频判断考点）有限个初等矩阵的乘积一定是可逆矩阵，但未必还是初等矩阵（初等矩阵是对 $E$ 只做一次初等变换得到的矩阵）。`
          }
        ]
      },
      {
        id: 'c3-4',
        code: '3.4',
        title: '已知矩阵的秩反求参数与分类讨论',
        tag: 'mid',
        scoreHint: '选填或 10 分大题',
        labId: 'rref',
        trigger: String.raw`矩阵里藏着未知字母（如 $\lambda, \mu$ 或 $p, t$），题目要么“已知 $R(A) = 2$，求参数值”，要么直接要求“讨论矩阵 $A$ 的秩”。`,
        steps: [
          {
            title: '第 1 步：藏参到右下角',
            body: String.raw`先用不含参数的数字行做主元行向下消元，尽量别拿含参数的数当除数（防止除以 $0$ 漏解！）。`
          },
          {
            title: '第 2 步：化为行阶梯形雏形',
            body: String.raw`一路做初等行变换，把所有含参数的表达式挤到矩阵最下面的若干行（或最右下角）。`
          },
          {
            title: '第 3 步：按题干两类分类收割',
            body: String.raw`· 类型 A（已知 $R(A) = r$ 反求参数）：既然只有 $r$ 个非零行，从第 $r+1$ 行开始该行里的每个元素都必须同时为 $0$！列方程组解出参数，并代回检查前 $r$ 行确实撑起秩 $r$。
· 类型 B（讨论矩阵的秩）：盯住阶梯拐角处含参主元（如 $p+2$）——主元 $\neq 0$ 直接数非零行；主元 $= 0$ 时把参数代回去继续向下消元，看最底行剩余含参项是否为 $0$ 再分小类！`
          }
        ],
        demo: {
          title: '极简手算示范：课件 3-7 例 3 已知 R(A)=2 反求 λ, μ',
          body: String.raw`设 $A = \begin{pmatrix} 1 & -1 & 1 & 2 \\ 3 & \lambda & -1 & 2 \\ 5 & 3 & \mu & 6 \end{pmatrix}$，已知 $R(A) = 2$，求 $\lambda$ 与 $\mu$ 的值。

1. 第 1 行全是数字且首元是 $1$，直接作 $r_2 - 3r_1$ 和 $r_3 - 5r_1$ 清零第 1 列：
$$A = \begin{pmatrix} 1 & -1 & 1 & 2 \\ 3 & \lambda & -1 & 2 \\ 5 & 3 & \mu & 6 \end{pmatrix} \xrightarrow{r_2 - 3r_1,\ r_3 - 5r_1} \begin{pmatrix} 1 & -1 & 1 & 2 \\ 0 & \lambda + 3 & -4 & -4 \\ 0 & 8 & \mu - 5 & -4 \end{pmatrix}$$

2. 聪明观察！第 2 行和第 3 行的第 4 列恰好都是 $-4$，作 $r_3 - r_2$ 立刻消出一个 $0$，全程零分数：
$$\xrightarrow{r_3 - r_2} \begin{pmatrix} 1 & -1 & 1 & 2 \\ 0 & \lambda + 3 & -4 & -4 \\ 0 & 5 - \lambda & \mu - 1 & 0 \end{pmatrix}$$

3. 因前两行中第 1、4 列构成的 2 阶子式 $\begin{vmatrix} 1 & 2 \\ 0 & -4 \end{vmatrix} = -4 \neq 0$，前两行已撑起秩 $\ge 2$。要使 $R(A) = 2$，第 3 行必须化为全零行（第 3 行第 4 列已是 $0$ 而第 2 行第 4 列是 $-4 \neq 0$，故第 3 行只能自身全为 $0$！）：
$$\begin{cases} 5 - \lambda = 0, \\ \mu - 1 = 0, \end{cases} \implies \lambda = 5,\ \mu = 1.$$
5 秒验算：代回原式，第 2 行变为 $(0, 8, -4, -4)$，第 3 行变为 $(0, 0, 0, 0)$，恰好剩 2 个非零行，$R(A) = 2$，稳过！`
        },
        problems: [
          {
            id: 'p3-3',
            title: '母题 3.3：含双参数矩阵的秩讨论',
            source: '试题/线性代数练习题.pdf 四、计算题第 2 题（10 分）',
            question: String.raw`讨论矩阵
$$A = \begin{pmatrix} 1 & 1 & 2 & 3 & 1 \\ 1 & 3 & 6 & 1 & 3 \\ 3 & -1 & p & 15 & 3 \\ 1 & -5 & -10 & 12 & t \end{pmatrix}$$
的秩。`,
            eye: String.raw`矩阵含双参数 $p, t$ 且要求“讨论秩”，套用类型 B SOP：先把参数赶到右下角化为行阶梯形雏形，再针对含参主元是否为 $0$ 逐层分类！`,
            solution: String.raw`1. 【踩分点 1（约 3 分）】第 1 行首元是 $1$，直接作 $r_2 - r_1,\ r_3 - 3r_1,\ r_4 - r_1$ 清零第 1 列：
$$A \xrightarrow{r_2 - r_1,\ r_3 - 3r_1,\ r_4 - r_1} \begin{pmatrix} 1 & 1 & 2 & 3 & 1 \\ 0 & 2 & 4 & -2 & 2 \\ 0 & -4 & p-6 & 6 & 0 \\ 0 & -6 & -12 & 9 & t-1 \end{pmatrix}$$

2. 【踩分点 2（累计 5 分）】第 2 行全是偶数，先作 $\frac{1}{2}r_2$ 把主元变成 $1$（零分数！），再作 $r_3 + 4r_2,\ r_4 + 6r_2$ 清零第 2 列：
$$\xrightarrow{\frac{1}{2}r_2} \begin{pmatrix} 1 & 1 & 2 & 3 & 1 \\ 0 & 1 & 2 & -1 & 1 \\ 0 & -4 & p-6 & 6 & 0 \\ 0 & -6 & -12 & 9 & t-1 \end{pmatrix} \xrightarrow{r_3 + 4r_2,\ r_4 + 6r_2} \begin{pmatrix} 1 & 1 & 2 & 3 & 1 \\ 0 & 1 & 2 & -1 & 1 \\ 0 & 0 & p+2 & 2 & 4 \\ 0 & 0 & 0 & 3 & t+5 \end{pmatrix}$$

3. 【踩分点 3（累计 7 分）】盯住第 3 行第 3 列含参主元 $p+2$ 分类讨论：
· 情形（1）：当 $p \neq -2$ 时，第 1~4 行主元依次为 $1, 1, p+2, 3$（均不为 $0$），列号 $1,2,3,4$ 严格递增，已有 4 个非零行，故此时 $R(A) = 4$（与 $t$ 取值无关！）。

4. 【踩分点 4（累计 10 分）】
· 情形（2）：当 $p = -2$ 时，第 3 行变为 $(0, 0, 0, 2, 4)$，与第 4 行 $(0, 0, 0, 3, t+5)$ 主元撞在第 4 列，必须继续消元！先作 $\frac{1}{2}r_3$，再作 $r_4 - 3r_3$：
$$\begin{pmatrix} 1 & 1 & 2 & 3 & 1 \\ 0 & 1 & 2 & -1 & 1 \\ 0 & 0 & 0 & 2 & 4 \\ 0 & 0 & 0 & 3 & t+5 \end{pmatrix} \xrightarrow{\frac{1}{2}r_3} \begin{pmatrix} 1 & 1 & 2 & 3 & 1 \\ 0 & 1 & 2 & -1 & 1 \\ 0 & 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 3 & t+5 \end{pmatrix} \xrightarrow{r_4 - 3r_3} \begin{pmatrix} 1 & 1 & 2 & 3 & 1 \\ 0 & 1 & 2 & -1 & 1 \\ 0 & 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 & t-1 \end{pmatrix}$$
由此立刻得出：
· 当 $p = -2$ 且 $t \neq 1$ 时，第 4 行主元 $t-1 \neq 0$，仍有 4 个非零行，$R(A) = 4$；
· 当 $p = -2$ 且 $t = 1$ 时，第 4 行全为 $0$，仅剩 3 个非零行，$R(A) = 3$。

汇总结论：当 $p = -2$ 且 $t = 1$ 时，$R(A) = 3$；其余情况（$p \neq -2$ 或 $t \neq 1$）均有 $R(A) = 4$。`,
            checkTip: String.raw`把边界值 $p=-2, t=1$ 代回原矩阵检查第 2、3 列关系：原矩阵第 1、2、4 行的第 3 列恰好都是第 2 列的 $2$ 倍，只有第 3 行要求 $p = 2\times(-1) = -2$ 才满足成比例！说明 $p=-2$ 必是临界点，一眼验对。`
          }
        ],
        quiz: [
          {
            id: 'q-c3-6',
            type: 'single',
            stem: String.raw`已知矩阵 $A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 4 & a \\ 3 & 6 & 3 \end{pmatrix}$ 的秩 $R(A) = 1$，则参数 $a$ 的值为：`,
            options: [
              String.raw`$0$`,
              String.raw`$1$`,
              String.raw`$2$`,
              String.raw`$3$`
            ],
            answer: 2,
            explain: String.raw`作行变换 $r_2 - 2r_1,\ r_3 - 3r_1$ 得 $\begin{pmatrix} 1 & 2 & 1 \\ 0 & 0 & a-2 \\ 0 & 0 & 0 \end{pmatrix}$。要使 $R(A) = 1$，第 2 行必须化为全零行，即 $a - 2 = 0 \implies a = 2$。`
          }
        ]
      }
    ],
    pitfalls: [
      {
        point: '求逆 (A|E) 混用列变换',
        wrong: String.raw`化 $(A \mid E)$ 时觉得某两列好消，顺手做了 $c_2 - c_1$`,
        right: String.raw`全程只能做初等行变换（若做列变换必须上下竖排 $\binom{A}{E}$ 且全程纯列变换，绝不混用）`,
        tip: '求逆排左右，列变全白干！'
      },
      {
        point: '只改左边 A，漏改右边 E 或 B',
        wrong: String.raw`$(A \mid E) \xrightarrow{r_2 - 2r_1}$ 左边减了，右边忘减，把 $E$ 原样抄下来`,
        right: String.raw`把 $(A \mid E)$ 当成一整行 6 个数，每次行变换必须从第 1 个数算到第 6 个数`,
        tip: '行变一整条，左右一起跑！'
      },
      {
        point: '“左行右列”记反或连乘顺序写反',
        wrong: String.raw`先做 $r_1\leftrightarrow r_2$ 再做 $r_2+r_1$，错写成 $E(1,2)E(2,1(1))A$`,
        right: String.raw`后做的行变换乘在更左边：$E(2,1(1))E(1,2)A$；列变换反之，后做的乘在更右边`,
        tip: '左行右列，先做贴着 A！'
      },
      {
        point: '初等变换中间写等号 =',
        wrong: String.raw`$A = \begin{pmatrix}1&2\\0&1\end{pmatrix}$ 或 $(A \mid E) = (E \mid A^{-1})$`,
        right: String.raw`矩阵变换后元素已改变，必须用箭头 $\to$（如 $A \xrightarrow{r_2-2r_1} B$），只有算行列式才写 $=$`,
        tip: '行列式写等号，矩阵变换画箭头！'
      },
      {
        point: '把“零行”个数当成矩阵的秩',
        wrong: String.raw`3 行矩阵化出 1 个零行、2 个非零行，错写 $R(A)=1$`,
        right: String.raw`秩是非零行的个数（有效信息行数），2 个非零行即 $R(A)=2$`,
        tip: '秩数有效行，全零行不算数！'
      },
      {
        point: '消元来回折腾，破坏已清零的列',
        wrong: String.raw`第 1 列已清零，为了消第 2 列又加减第 1 行，导致第 1 列重新冒出非零数`,
        right: String.raw`从左到右逐列清零；清完第 1 列后第 1 行彻底封存，下面只用第 2 行消第 3、4 行（大题务必在箭头上方标清每步变换，按步骤踩分！）`,
        tip: '清完一列封一行，永不回头碰上方！'
      }
    ],
    cheat: {
      formulas: [
        {
          name: '换法初等矩阵',
          expr: String.raw`$E(i,j)$：$|E(i,j)| = -1$，$[E(i,j)]^{-1} = E(i,j)$，$E^T(i,j) = E(i,j)$`,
          note: '左乘做 r_i ↔ r_j，右乘做 c_i ↔ c_j（自逆且对称）'
        },
        {
          name: '倍法初等矩阵',
          expr: String.raw`$E(i(k))\ (k\neq 0)$：$|E(i(k))| = k$，$[E(i(k))]^{-1} = E(i(k^{-1}))$`,
          note: '左乘做 k r_i，右乘做 k c_i（倒数求逆，转置不变）'
        },
        {
          name: '消法初等矩阵（本校记号）',
          expr: String.raw`行 $r_j + kr_i$ 左乘 $E(j,i(k))$（$k$ 在 $(j,i)$）；列 $c_j + kc_i$ 右乘 $E^T(j,i(k))$（$k$ 在 $(i,j)$）`,
          note: '行列式恒为 1；求逆把 k 变 -k；转置互换行列号'
        },
        {
          name: '秩公式 ① 基本范围与转置',
          expr: String.raw`$0 \le R(A_{m\times n}) \le \min\{m, n\},\quad R(A^T) = R(A)$`,
          note: '秩不超过行数与列数的较小值，转置不改秩'
        },
        {
          name: '秩公式 ② 加行/加列秩不减',
          expr: String.raw`$R(A) \le R(A \mid \beta) \le R(A) + 1,\quad R(A) \le R(A \mid B) \le R(A) + R(B)$`,
          note: '23-24 期末单选第 4 题原考点'
        },
        {
          name: '秩公式 ③ 初等变换与可逆阵保秩',
          expr: String.raw`$P, Q \text{ 可逆} \implies R(PA) = R(AQ) = R(PAQ) = R(A)$`,
          note: '左乘或右乘任意可逆阵都不改变矩阵的秩'
        },
        {
          name: '秩公式 ④⑤ 乘积秩与和秩',
          expr: String.raw`$R(AB) \le \min\{R(A), R(B)\},\quad R(A + B) \le R(A) + R(B)$`,
          note: '矩阵相乘“越乘越瘦”；两矩阵之和的秩不超过秩之和'
        },
        {
          name: '秩公式 ⑥ 零乘积公式',
          expr: String.raw`$A_{m\times n} B_{n\times s} = O \implies R(A) + R(B) \le n$`,
          note: '注意右边是内标（中间相等的维数 n）！'
        },
        {
          name: '秩公式 ⑦ 秩 1 矩阵与满秩等价链',
          expr: String.raw`$R(\alpha\beta^T) = 1\ (\alpha,\beta\neq 0)$；$R(A_n)=n \iff |A|\neq 0 \iff A \text{ 可逆} \iff A \cong E$`,
          note: '非零列乘非零行秩恒为 1；满秩方阵可表为有限个初等矩阵乘积'
        },
        {
          name: '秩公式 ⑧ 伴随矩阵秩三段论（必背！）',
          expr: String.raw`$$R(A^*) = \begin{cases} n, & R(A) = n, \\ 1, & R(A) = n - 1, \\ 0, & R(A) < n - 1 \end{cases}\quad (n \ge 2)$$`,
          note: '口诀：满秩满，少一变一，少二归零（18-19 A 卷填空原考点）'
        }
      ],
      mantras: [
        '左行右列，先做贴着 A：行变换乘左边、列变换乘右边，求初等矩阵直接拿单位阵 E 照做一遍最防错。',
        '求逆拼 (A|E)，只做行变换：先向下化上三角，主元最后再化 1，再从下往上清干净，算完口算一行验 (1,0,0)。',
        '求秩化阶梯，停在楼梯口：优先把 1 换左上，从左到右逐列清，数出非零行就停手。',
        '含参求秩赶右下，多余整行全归零：已知 R(A)=r 令第 r+1 行以下全为 0；讨论秩就对右下角含参主元分“=0 / ≠0”两路走。',
        '伴随秩三段论：满秩满（n），少一变一（1），少二归零（0）。'
      ],
      shortcuts: [
        String.raw`初等矩阵乘积陷阱：有限个初等矩阵的乘积一定是可逆矩阵，但未必还是初等矩阵（22-23 A 卷高频判断考点）。`,
        String.raw`子式与秩的单向判定：存在一个 $s$ 阶非零子式 $\implies R(A) \ge s$；所有 $t$ 阶子式全为 $0 \implies R(A) < t$（仅有一个 $t$ 阶子式为 $0$ 什么都推不出！）。`,
        String.raw`三大矩阵关系包含链：矩阵等价 $A \cong B \iff A, B$ 同型且 $R(A)=R(B) \iff \exists$ 可逆阵 $P, Q$ 使 $PAQ=B$；蕴含方向：相似 $\implies$ 等价，合同 $\implies$ 等价；但等价 $\not\implies$ 相似，一般矩阵下相似与合同互不蕴含。`
      ]
    }
  };

  /* ==========================================================
     第 4 章：线性方程组与向量组
     ========================================================== */
  const ch04 = {
    id: 'ch04',
    order: 4,
    num: '第 4 章',
    title: '线性方程组与向量组',
    avgScore: 34.7,
    scoreRange: '25~41 分',
    priority: 'hot',
    tagline: '本校期末第一大分仓（占 25%~41%）：2 道必考大题 + 1 道证明题 + 多道选填',
    examSummary: '基于 6 套河南农业大学期末真题全量统计，本章单卷分值高达 25~41 分，六卷均分 34.7 分（占整张卷子超 1/3！），是全书无可争议的第一大分仓！题型格局极其固定：6/6 卷 100% 必考 2 道计算大题（① 求向量组的秩、极大无关组与线性表出 10 分；② 非齐次方程组通解或含参讨论 10~12 分，近两年 22-23、23-24 连考含参讨论），5/6 卷必考 1 道 6~10 分相关性证明题，外加 2~4 道选填判断题（4~10 分）。同时是第 5 章求特征向量与第 6 章正交变换的直接前置引擎！',
    floorChecklist: [
      { text: '必拿分项 1（稳拿 10 分）：掌握“按列排矩阵 + 纯行变换化行最简形”一站式流水线，一口气读出向量组的秩、极大线性无关组和其余向量的线性表出系数', must: true },
      { text: '必拿分项 2（稳拿 10~12 分）：熟练用增广矩阵 (A|b) 化行最简形求齐次/非齐次方程组通解，记死“非齐通 = 非齐特 + 齐通”，绝不漏写任意常数说明', must: true },
      { text: '必拿分项 3（稳拿 5~10 分）：会处理含参方程组（化行阶梯形后盯最后一行分类讨论）；背熟选填秒杀公式（基础解系含 n-R(A) 个向量、两解作差、系数和为 1）', must: true },
      { text: '冲刺提分项（再抢 6~10 分）：背熟抽象向量组线性相关性“万金油四步证明模板”，把 5/6 卷必考证明大题变成送分填空题', must: false }
    ],
    intuitionHtml: String.raw`
<p>把向量组想象成一支<strong>项目团队</strong>，把方程组的解想象成<strong>搭积木</strong>，1 分钟彻底看懂本章核心术语（注：本校课件常写 $r(A)$、$r\{\alpha_1,\dots,\alpha_m\}$、$\widetilde{A}$，本手册统一记作 $R(A)$、$R\{\alpha_1,\dots,\alpha_m\}$、$\overline{A}$，完全等价）：</p>
<table>
  <thead>
    <tr><th>核心术语</th><th>一句话大白话翻译</th><th>考场必背核心数字 / 记号</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>线性相关</strong></td>
      <td>队伍里有“吃白饭的多余人”——<strong>至少有一个</strong>成员干的活能被其余人按比例凑出来。</td>
      <td>存在不全为 $0$ 的数使 $k_1\alpha_1+\dots+k_m\alpha_m=0$；等价于 $R(\alpha_1,\dots,\alpha_m) < m$。</td>
    </tr>
    <tr>
      <td><strong>线性无关</strong></td>
      <td>队伍里<strong>人人不可替代</strong>——谁也凑不出谁，想凑出 $0$ 只能所有人系数全取 $0$。</td>
      <td>只有 $k_1=\dots=k_m=0$ 能使组合为 $0$；等价于 $R(\alpha_1,\dots,\alpha_m) = m$。</td>
    </tr>
    <tr>
      <td><strong>极大线性无关组 &amp; 秩</strong></td>
      <td>裁掉所有多余人后剩下的<strong>核心骨干班底</strong>就是极大线性无关组（留谁不唯一）；骨干人数固定不变，叫<strong>向量组的秩</strong>。</td>
      <td>骨干人数 $= R\{\alpha_1,\dots,\alpha_m\} = R(A)$，原组每个多余向量都能被骨干唯一线性表出。</td>
    </tr>
    <tr>
      <td><strong>基础解系 &amp; 导出组</strong></td>
      <td>去掉 $Ax=b$ 右边常数得到的 $Ax=0$ 叫<strong>导出方程组</strong>。<strong>基础解系</strong>是搭出所有齐次解的<strong>万能积木</strong>（彼此线性无关）。</td>
      <td>积木块数（自由变量个数）严格等于 <strong>$n - R(A)$</strong>（$n$ 是未知数个数即列数，不是方程行数！）。</td>
    </tr>
    <tr>
      <td><strong>非齐次通解结构</strong></td>
      <td>$Ax=b$ 的解不再构成向量空间，先找 <strong>1 个特解当锚点</strong>，再加上全部齐次解的积木组合即可。</td>
      <td>本校课件金句：<strong>非齐通 = 非齐特 + 齐通</strong>，即 $x = \eta_0 + k_1\xi_1 + \dots + k_{n-r}\xi_{n-r}$。</td>
    </tr>
  </tbody>
</table>
<p><strong>关键桥梁（打通方程组与向量组）</strong>：把矩阵 $A$ 按列拆成 $(\alpha_1, \alpha_2, \dots, \alpha_n)$，则 $Ax = b$ 就是 $x_1\alpha_1 + x_2\alpha_2 + \dots + x_n\alpha_n = b$。所以<strong>“$Ax=b$ 有解” $\iff$ “$b$ 能被 $A$ 的列向量组线性表出”</strong>，而<strong>“$Ax=0$ 只有零解” $\iff$ “$A$ 的列向量组线性无关”</strong>！</p>`,
    sections: [
      {
        id: 'c4-1',
        code: '4.1',
        title: '求齐次线性方程组 Ax=0 的基础解系与通解',
        tag: 'hot',
        scoreHint: '核心基本功 · 第 5/6 章求特征向量同款',
        labId: 'rref',
        trigger: String.raw`题干出现“求齐次线性方程组的基础解系与通解”“求 $Ax=0$ 的全部解”，或第 5、6 章中求解特征向量 $(\lambda E - A)x = 0$。`,
        steps: [
          {
            title: '第 1 步：系数矩阵化行最简形',
            body: String.raw`只写系数矩阵 $A$（右边全是 $0$ 不用抄），只用初等行变换把 $A$ 化为行最简形（每行首个非零元是 $1$，且该 $1$ 上方和下方全是 $0$）。`
          },
          {
            title: '第 2 步：圈主元、定自由变量',
            body: String.raw`数出非零行数 $r = R(A)$。每个非零行首个 $1$ 所在的列对应的未知数叫主元变量；其余 $n - r$ 个列对应的未知数就是自由变量（注意：自由变量不一定都在最右边，谁的列没有首元 $1$ 谁就是自由变量！若 $r = n$，直接写“只有零解 $x = 0$”）。`
          },
          {
            title: '第 3 步：写同解方程组，轮流赋 1 和 0',
            body: String.raw`把主元变量留在等号左边，自由变量全移到等号右边。让自由变量轮流取 $(1,0,\dots,0)^T,\ (0,1,\dots,0)^T,\ \dots,\ (0,0,\dots,1)^T$，算出主元变量，按 $(x_1,\dots,x_n)^T$ 顺序拼成 $n-r$ 个解向量 $\xi_1, \dots, \xi_{n-r}$，即为基础解系。`
          },
          {
            title: '第 4 步：拼通解 + 补任意常数说明',
            body: String.raw`写出通解 $x = k_1\xi_1 + k_2\xi_2 + \dots + k_{n-r}\xi_{n-r}$，并在末尾强制补上“（其中 $k_1, k_2, \dots, k_{n-r}$ 为任意常数）”。`
          },
          {
            title: '易错检查：代回验 0',
            body: String.raw`把求出的每个 $\xi_i$ 心算代回原方程组第 1 行和最后一行，验证结果是否严格等于 $0$。`
          }
        ],
        demo: {
          title: '极简手算示范：4 元齐次线性方程组（含跳跃自由变量 x2, x4）',
          body: String.raw`求齐次线性方程组的基础解系与通解：
$$\begin{cases} x_1 + x_2 - x_3 + 2x_4 = 0, \\ 2x_1 + 2x_2 - x_3 + 3x_4 = 0, \\ x_1 + x_2 - 2x_3 + 3x_4 = 0. \end{cases}$$

1. 系数矩阵化行最简形：
$$A = \begin{pmatrix} 1 & 1 & -1 & 2 \\ 2 & 2 & -1 & 3 \\ 1 & 1 & -2 & 3 \end{pmatrix} \xrightarrow{\substack{r_2 - 2r_1 \\ r_3 - r_1}} \begin{pmatrix} 1 & 1 & -1 & 2 \\ 0 & 0 & 1 & -1 \\ 0 & 0 & -1 & 1 \end{pmatrix} \xrightarrow{\substack{r_3 + r_2 \\ r_1 + r_2}} \begin{pmatrix} 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & 0 \end{pmatrix}$$

2. 圈主元、定自由变量：非零行数 $R(A) = 2$，未知数 $n = 4$，基础解系含 $4 - 2 = 2$ 个向量。主元在第 1 列（$x_1$）和第 3 列（$x_3$），故剩余的 $x_2, x_4$ 是自由变量。

3. 写同解方程组并轮流赋值：
$$\begin{cases} x_1 = -x_2 - x_4, \\ x_3 = x_4. \end{cases}$$
· 令 $\begin{pmatrix} x_2 \\ x_4 \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$，代入得 $x_1 = -1,\ x_3 = 0$，按顺序拼出 $\xi_1 = (-1, 1, 0, 0)^T$；
· 令 $\begin{pmatrix} x_2 \\ x_4 \end{pmatrix} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$，代入得 $x_1 = -1,\ x_3 = 1$，按顺序拼出 $\xi_2 = (-1, 0, 1, 1)^T$。

4. 写结论：基础解系为 $\xi_1 = (-1, 1, 0, 0)^T,\ \xi_2 = (-1, 0, 1, 1)^T$；通解为
$$x = k_1 \begin{pmatrix} -1 \\ 1 \\ 0 \\ 0 \end{pmatrix} + k_2 \begin{pmatrix} -1 \\ 0 \\ 1 \\ 1 \end{pmatrix} \quad (k_1, k_2 \text{ 为任意常数}).$$`
        },
        problems: [],
        quiz: [
          {
            id: 'q-c4-1',
            type: 'single',
            stem: String.raw`设 $A$ 为 $4 \times 6$ 矩阵，且 $R(A) = 3$，则齐次线性方程组 $Ax = 0$ 的基础解系所含解向量的个数为：`,
            options: [
              String.raw`$1$`,
              String.raw`$2$`,
              String.raw`$3$`,
              String.raw`$4$`
            ],
            answer: 2,
            explain: String.raw`基础解系向量个数 = 未知数个数（列数 $n$）减去系数矩阵的秩 $R(A)$！本题 $n = 6$（切勿用行数 $4$ 减！），故为 $6 - 3 = 3$。`
          }
        ]
      },
      {
        id: 'c4-2',
        code: '4.2',
        title: '求非齐次线性方程组 Ax=b 的通解',
        tag: 'hot',
        scoreHint: '6/6 卷必考 10 分大题',
        labId: 'rref',
        trigger: String.raw`题干出现“求非齐次线性方程组的通解”“用基础解系表示非齐次方程组的通解”。`,
        steps: [
          {
            title: '第 1 步：增广矩阵化行最简形',
            body: String.raw`写出增广矩阵 $\overline{A} = (A \mid b)$，只做初等行变换（严禁列变换！），一直化到行最简形。`
          },
          {
            title: '第 2 步：判别有解性',
            body: String.raw`对比左边 $A$ 的非零行数 $R(A)$ 与整体 $\overline{A}$ 的非零行数 $R(\overline{A})$：
· 若出现 $(0, \dots, 0 \mid d)$ 且 $d \neq 0$ 的矛盾行，即 $R(A) < R(\overline{A})$，直接写“方程组无解”结束；
· 若 $R(A) = R(\overline{A}) = n$，直接读出唯一解结束；
· 若 $R(A) = R(\overline{A}) = r < n$，有无穷多解，进入第 3 步。`
          },
          {
            title: '第 3 步：一箭双雕读特解 + 基础解系',
            body: String.raw`把行最简形还原成同解方程组（主元在左，自由变量和常数全移到右边）：
· 求非齐特解 $\eta_0$：令所有自由变量全取 $0$，剩下的常数直接读出 $\eta_0$；
· 求齐次基础解系 $\xi_1, \dots, \xi_{n-r}$：用手把最右边常数列遮掉当成 $0$，让自由变量轮流取 $(1,0,\dots),(0,1,\dots)$ 读出 $\xi_1, \dots, \xi_{n-r}$。`
          },
          {
            title: '第 4 步：拼公式 + 补任意常数',
            body: String.raw`套用“非齐通 = 非齐特 + 齐通”写出 $x = \eta_0 + k_1\xi_1 + \dots + k_{n-r}\xi_{n-r}$（$k_1, \dots, k_{n-r}$ 为任意常数）。`
          },
          {
            title: '易错检查：分头代回验算',
            body: String.raw`把特解 $\eta_0$ 代入原方程组验证等于 $b$，把每个 $\xi_i$ 代入原方程组左侧验证等于 $0$。`
          }
        ],
        demo: {
          title: '极简手算示范：3 元非齐次线性方程组通解',
          body: String.raw`求非齐次线性方程组的通解：
$$\begin{cases} x_1 + x_2 + 2x_3 = 3, \\ 2x_1 + 3x_2 + 5x_3 = 8, \\ x_1 + 2x_2 + 3x_3 = 5. \end{cases}$$

1. 增广矩阵化行最简形：
$$\overline{A} = \left(\begin{array}{ccc|c} 1 & 1 & 2 & 3 \\ 2 & 3 & 5 & 8 \\ 1 & 2 & 3 & 5 \end{array}\right) \xrightarrow{\substack{r_2 - 2r_1 \\ r_3 - r_1}} \left(\begin{array}{ccc|c} 1 & 1 & 2 & 3 \\ 0 & 1 & 1 & 2 \\ 0 & 1 & 1 & 2 \end{array}\right) \xrightarrow{\substack{r_3 - r_2 \\ r_1 - r_2}} \left(\begin{array}{ccc|c} 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right)$$

2. 判定解的情况：$R(A) = R(\overline{A}) = 2 < 3$，有无穷多解，自由变量个数为 $3 - 2 = 1$（选 $x_3$ 为自由变量）。

3. 读特解与基础解系：同解方程组为 $\begin{cases} x_1 = 1 - x_3, \\ x_2 = 2 - x_3. \end{cases}$
· 令 $x_3 = 0$，立得非齐次特解 $\eta_0 = (1, 2, 0)^T$；
· 遮掉常数项得导出组 $\begin{cases} x_1 = -x_3, \\ x_2 = -x_3, \end{cases}$ 令 $x_3 = 1$，得基础解系 $\xi_1 = (-1, -1, 1)^T$。

4. 写通解：
$$x = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} + k_1 \begin{pmatrix} -1 \\ -1 \\ 1 \end{pmatrix} \quad (k_1 \text{ 为任意常数}).$$`
        },
        problems: [
          {
            id: 'p4-2',
            title: '母题 4.2：5 元非齐次线性方程组通解（用基础解系表示）',
            source: '试题/18-19线代第二学期A卷.pdf 四.4 / 试题/线性代数试卷34.pdf A 卷 四.4（10 分；源自第 4 章习题 4.14 第 2(2) 题 & 第九次作业）',
            question: String.raw`求解（用基础解系表示）非齐次线性方程组
$$\begin{cases} x_1 + x_2 + x_3 + x_4 + x_5 = 7, \\ 3x_1 + x_2 + 2x_3 + x_4 - 3x_5 = -2, \\ 2x_2 + x_3 + 2x_4 + 6x_5 = 23. \end{cases}$$`,
            eye: String.raw`不含参数的 5 元非齐次线性方程组，明确要求“用基础解系表示”，直接套用增广矩阵行最简形 SOP！`,
            solution: String.raw`1. 【踩分点：化出行阶梯形/行最简形，3~5 分】
$$\overline{A} = \left(\begin{array}{ccccc|c} 1 & 1 & 1 & 1 & 1 & 7 \\ 3 & 1 & 2 & 1 & -3 & -2 \\ 0 & 2 & 1 & 2 & 6 & 23 \end{array}\right) \xrightarrow{r_2 - 3r_1} \left(\begin{array}{ccccc|c} 1 & 1 & 1 & 1 & 1 & 7 \\ 0 & -2 & -1 & -2 & -6 & -23 \\ 0 & 2 & 1 & 2 & 6 & 23 \end{array}\right) \xrightarrow{r_3 + r_2} \left(\begin{array}{ccccc|c} 1 & 1 & 1 & 1 & 1 & 7 \\ 0 & -2 & -1 & -2 & -6 & -23 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{array}\right)$$
继续归一化主元并向上消元：
$$\xrightarrow{-\frac{1}{2}r_2} \left(\begin{array}{ccccc|c} 1 & 1 & 1 & 1 & 1 & 7 \\ 0 & 1 & \frac{1}{2} & 1 & 3 & \frac{23}{2} \\ 0 & 0 & 0 & 0 & 0 & 0 \end{array}\right) \xrightarrow{r_1 - r_2} \left(\begin{array}{ccccc|c} 1 & 0 & \frac{1}{2} & 0 & -2 & -\frac{9}{2} \\ 0 & 1 & \frac{1}{2} & 1 & 3 & \frac{23}{2} \\ 0 & 0 & 0 & 0 & 0 & 0 \end{array}\right)$$
（勘误避坑提示：试卷 34 官方参考答案中间步骤排版漏印了第 2 行 $6x_5$ 的系数 6，但最终结果仍按 $6x_5$ 算出；此处已通过 SymPy 验算！）

2. 【踩分点：准确找出自由变量个数 5-2=3 并写出特解，2 分】
$R(A) = R(\overline{A}) = 2 < 5$，主元变量为 $x_1, x_2$，自由变量为 $x_3, x_4, x_5$（共 3 个）。同解方程组为
$$\begin{cases} x_1 = -\frac{9}{2} - \frac{1}{2}x_3 + 2x_5, \\ x_2 = \frac{23}{2} - \frac{1}{2}x_3 - x_4 - 3x_5. \end{cases}$$
令自由变量 $x_3 = x_4 = x_5 = 0$，得非齐次特解：
$$\eta_0 = \left(-\frac{9}{2},\ \frac{23}{2},\ 0,\ 0,\ 0\right)^T.$$

3. 【踩分点：写出 3 个线性无关的基础解系向量，2 分】
遮掉常数列得导出组 $\begin{cases} x_1 = -\frac{1}{2}x_3 + 2x_5, \\ x_2 = -\frac{1}{2}x_3 - x_4 - 3x_5. \end{cases}$ 令 $(x_3, x_4, x_5)^T$ 依次取 $(1,0,0)^T,\ (0,1,0)^T,\ (0,0,1)^T$，得基础解系：
$$\xi_1 = \left(-\frac{1}{2},\ -\frac{1}{2},\ 1,\ 0,\ 0\right)^T, \quad \xi_2 = (0,\ -1,\ 0,\ 1,\ 0)^T, \quad \xi_3 = (2,\ -3,\ 0,\ 0,\ 1)^T.$$

4. 【踩分点：结构完整且写明 k1, k2, k3 为任意常数，1 分】
$$x = \begin{pmatrix} -\frac{9}{2} \\ \frac{23}{2} \\ 0 \\ 0 \\ 0 \end{pmatrix} + k_1 \begin{pmatrix} -\frac{1}{2} \\ -\frac{1}{2} \\ 1 \\ 0 \\ 0 \end{pmatrix} + k_2 \begin{pmatrix} 0 \\ -1 \\ 0 \\ 1 \\ 0 \end{pmatrix} + k_3 \begin{pmatrix} 2 \\ -3 \\ 0 \\ 0 \\ 1 \end{pmatrix} \quad (k_1, k_2, k_3 \text{ 为任意常数}).$$
（小贴士：若不想出现分数，可选 $x_2, x_4, x_5$ 作自由变量、$x_1, x_3$ 作主元变量，令自由变量全为 0 可得整数特解 $(-16, 0, 23, 0, 0)^T$，与上述通解完全等价！）`,
            checkTip: String.raw`将 $\eta_0$ 代回原第 1 式：$-\frac{9}{2}+\frac{23}{2}+0+0+0 = 7$，代回第 3 式：$2\cdot\frac{23}{2} = 23$；将 $\xi_3=(2,-3,0,0,1)^T$ 代回第 2 式：$3(2)+(-3)-3(1) = 0$，10 秒确认零失误。`
          }
        ],
        quiz: [
          {
            id: 'q-c4-2',
            type: 'single',
            stem: String.raw`设 $A$ 为 $m \times n$ 矩阵，增广矩阵 $\overline{A} = (A \mid b)$，则非齐次线性方程组 $Ax = b$ 有无穷多解的充要条件是：`,
            options: [
              String.raw`$R(A) < R(\overline{A})$`,
              String.raw`$R(A) = R(\overline{A}) = n$`,
              String.raw`$R(A) = R(\overline{A}) < n$`,
              String.raw`$R(A) = R(\overline{A}) < m$`
            ],
            answer: 2,
            explain: String.raw`有解要求 $R(A) = R(\overline{A})$，无穷多解要求存在自由变量（自由变量数 $n - R(A) > 0$，即 $R(A) < n$）。千万别和方程行数 $m$ 搞混！`
          }
        ]
      },
      {
        id: 'c4-3',
        code: '4.3',
        title: '含参数非齐次方程组解的分类讨论',
        tag: 'hot',
        scoreHint: '近两年连续必考 10~12 分大题',
        labId: 'rref',
        trigger: String.raw`方程组里带有未知参数 $a, k, \lambda$ 等，设问为“参数取何值时无解 / 唯一解 / 无穷多解？有解时求通解”。`,
        steps: [
          {
            title: '第 1 步：先化行阶梯形，切忌过早除以参数',
            body: String.raw`写增广矩阵 $\overline{A}=(A\mid b)$，优先用不含参数的 $1$ 或 $-1$ 换到顶部当主元，把含参数的行压到最底下，只用行变换化为行阶梯形。核心铁律：在未分类讨论之前，绝对不要拿含参数的表达式做除数（如除以 $a-1$）！`
          },
          {
            title: '第 2 步：盯死最底行做三岔路口分类',
            body: String.raw`盯住行阶梯形最后一行 $(0, \dots, 0, f(a) \mid g(a))$，先解 $f(a)=0$ 和 $g(a)=0$ 找到临界值，再逐一分类：
· 无解：$f(a) = 0$ 且 $g(a) \neq 0$（导致 $R(A) < R(\overline{A})$）；
· 唯一解：$f(a) \neq 0$ 且此时 $R(A) = R(\overline{A}) = n$；
· 无穷多解：$f(a) = 0$ 且 $g(a) = 0$（导致 $R(A) = R(\overline{A}) < n$）。`
          },
          {
            title: '第 3 步：把具体参数值代回求通解',
            body: String.raw`每当讨论到“有无穷多解”的具体参数值（如 $k=1,\ k=-2$），直接把这个数字代回第 1 步的行阶梯形，再花 2 步化成行最简形，按题型 4.2 写出通解！`
          },
          {
            title: '易错检查：临界点全覆盖',
            body: String.raw`检查所有临界点是否都被覆盖（例如 $a=0$、$a=1$、$a\neq 0$ 且 $a\neq 1$ 三类合起来必须覆盖全体实数，不漏边界值）。`
          }
        ],
        demo: {
          title: '极简手算示范：一次看懂无解 / 无穷多解 / 唯一解三情形',
          body: String.raw`讨论参数 $a$ 取何值时，方程组无解、有唯一解、有无穷多解，并在有解时求解：
$$\begin{cases} x_1 + x_2 + x_3 = 1, \\ x_1 + 2x_2 + (a+1)x_3 = 2, \\ 2x_1 + 3x_2 + (a^2+2)x_3 = a + 3. \end{cases}$$

1. 化为行阶梯形（把参数压到最底行）：
$$\overline{A} = \left(\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\ 1 & 2 & a+1 & 2 \\ 2 & 3 & a^2+2 & a+3 \end{array}\right) \xrightarrow{\substack{r_2 - r_1 \\ r_3 - 2r_1}} \left(\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\ 0 & 1 & a & 1 \\ 0 & 1 & a^2 & a+1 \end{array}\right) \xrightarrow{r_3 - r_2} \left(\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\ 0 & 1 & a & 1 \\ 0 & 0 & a(a-1) & a \end{array}\right)$$

2. 盯住最后一行 $(0, 0, a(a-1) \mid a)$，令 $a(a-1)=0$ 得临界点 $a=0$ 和 $a=1$：
· 情形 ①（无解）：当 $a = 1$ 时，最后一行变为 $(0, 0, 0 \mid 1)$，$R(A) = 2 < R(\overline{A}) = 3$，方程组无解。
· 情形 ②（无穷多解）：当 $a = 0$ 时，最后一行变为 $(0, 0, 0 \mid 0)$，$R(A) = R(\overline{A}) = 2 < 3$，有无穷多解。代回行阶梯形化行最简形：
$$\left(\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right) \xrightarrow{r_1 - r_2} \left(\begin{array}{ccc|c} 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right)$$
得同解方程组 $\begin{cases} x_1 = -x_3, \\ x_2 = 1, \end{cases}$ 取 $x_3$ 为自由变量，通解为
$$x = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} + k_1 \begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix} \quad (k_1 \text{ 为任意常数}).$$
· 情形 ③（唯一解）：当 $a \neq 0$ 且 $a \neq 1$ 时，$a(a-1) \neq 0$，$R(A) = R(\overline{A}) = 3 = n$，有唯一解。自下而上回代：
  第 3 行：$a(a-1)x_3 = a \implies x_3 = \frac{1}{a-1}$；
  第 2 行：$x_2 = 1 - a x_3 = 1 - \frac{a}{a-1} = -\frac{1}{a-1}$；
  第 1 行：$x_1 = 1 - x_2 - x_3 = 1 + \frac{1}{a-1} - \frac{1}{a-1} = 1$。
故唯一解为 $x = \left(1,\ -\frac{1}{a-1},\ \frac{1}{a-1}\right)^T$。`
        },
        problems: [
          {
            id: 'p4-1',
            title: '母题 4.1：含参数非齐次线性方程组解的讨论与求解',
            source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 四、计算题二第 1 题（12 分；母题源自第 4 章习题 4.14 第 3(1) 题）',
            question: String.raw`非齐次线性方程组
$$\begin{cases} -2x_1 + x_2 - x_3 = -2, \\ x_1 - 2x_2 + 2x_3 = k, \\ x_1 + x_2 - x_3 = k^2, \end{cases}$$
问当 $k$ 取何值时有解？并求所有解。`,
            eye: String.raw`含单参数 $k$ 的非齐次线性方程组问“何时有解并求所有解”——直接套用增广矩阵行阶梯形 $\to$ 盯最后一行判 $R(A)=R(\overline{A})$ $\to$ 逐一代回求通解！`,
            solution: String.raw`1. 【踩分点：写出正确增广矩阵并化出行阶梯形，4 分】先交换 $r_1 \leftrightarrow r_3$，把不含负号的 $1$ 换到左上角，全程无分数：
$$\overline{A} = \left(\begin{array}{ccc|c} -2 & 1 & -1 & -2 \\ 1 & -2 & 2 & k \\ 1 & 1 & -1 & k^2 \end{array}\right) \xrightarrow{r_1 \leftrightarrow r_3} \left(\begin{array}{ccc|c} 1 & 1 & -1 & k^2 \\ 1 & -2 & 2 & k \\ -2 & 1 & -1 & -2 \end{array}\right) \xrightarrow{\substack{r_2 - r_1 \\ r_3 + 2r_1}} \left(\begin{array}{ccc|c} 1 & 1 & -1 & k^2 \\ 0 & -3 & 3 & k - k^2 \\ 0 & 3 & -3 & 2k^2 - 2 \end{array}\right) \xrightarrow{r_3 + r_2} \left(\begin{array}{ccc|c} 1 & 1 & -1 & k^2 \\ 0 & -3 & 3 & k - k^2 \\ 0 & 0 & 0 & k^2 + k - 2 \end{array}\right)$$

2. 【踩分点：准确解出 k=1 和 k=-2 两个值，2 分】方程组有解 $\iff R(A) = R(\overline{A}) \iff$ 最后一行常数项为 $0$：
$$k^2 + k - 2 = (k - 1)(k + 2) = 0 \implies k = 1 \text{ 或 } k = -2.$$
（且当 $k=1$ 或 $k=-2$ 时，$R(A) = R(\overline{A}) = 2 < 3$，均有无穷多解，自由变量个数为 $3 - 2 = 1$。）

3. 【踩分点：代回 k=1 化行最简形并写出含任意常数通解，3 分】将 $k=1$ 代入第 1 步的行阶梯形（此时 $k^2=1,\ k-k^2=0$）：
$$\left(\begin{array}{ccc|c} 1 & 1 & -1 & 1 \\ 0 & -3 & 3 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right) \xrightarrow{-\frac{1}{3}r_2} \left(\begin{array}{ccc|c} 1 & 1 & -1 & 1 \\ 0 & 1 & -1 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right) \xrightarrow{r_1 - r_2} \left(\begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & -1 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right)$$
同解方程组为 $\begin{cases} x_1 = 1, \\ x_2 = x_3. \end{cases}$ 取 $x_3$ 为自由变量，得特解 $\eta_1 = (1,0,0)^T$、基础解系 $\xi = (0,1,1)^T$，全部解为
$$x = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} + k_1 \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix} \quad (k_1 \text{ 为任意常数}).$$

4. 【踩分点：代回 k=-2 计算无误并写出含任意常数通解，3 分】将 $k=-2$ 代入第 1 步的行阶梯形（此时 $k^2=4,\ k-k^2=-2-4=-6$）：
$$\left(\begin{array}{ccc|c} 1 & 1 & -1 & 4 \\ 0 & -3 & 3 & -6 \\ 0 & 0 & 0 & 0 \end{array}\right) \xrightarrow{-\frac{1}{3}r_2} \left(\begin{array}{ccc|c} 1 & 1 & -1 & 4 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right) \xrightarrow{r_1 - r_2} \left(\begin{array}{ccc|c} 1 & 0 & 0 & 2 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right)$$
同解方程组为 $\begin{cases} x_1 = 2, \\ x_2 = 2 + x_3. \end{cases}$ 得特解 $\eta_2 = (2,2,0)^T$，基础解系仍为 $\xi = (0,1,1)^T$，全部解为
$$x = \begin{pmatrix} 2 \\ 2 \\ 0 \end{pmatrix} + k_1 \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix} \quad (k_1 \text{ 为任意常数}).$$`,
            checkTip: String.raw`10 秒代入原方程组核验：① 把基础解系 $(0,1,1)^T$ 代入左端：$-2(0)+1-1=0,\ 0-2+2=0,\ 0+1-1=0$（全 0）；② 把 $k=-2$ 的特解 $(2,2,0)^T$ 代入：$-4+2-0=-2,\ 2-4+0=-2=k,\ 2+2-0=4=k^2$，严丝合缝！`
          }
        ],
        quiz: [
          {
            id: 'q-c4-3',
            type: 'single',
            stem: String.raw`某含参数 $a$ 的 3 元非齐次线性方程组，其增广矩阵经初等行变换化为行阶梯形 $\left(\begin{array}{ccc|c} 1 & 1 & 2 & 3 \\ 0 & 1 & -1 & 1 \\ 0 & 0 & a(a-1) & a-1 \end{array}\right)$，则该方程组无解的充要条件是：`,
            options: [
              String.raw`$a = 0$`,
              String.raw`$a = 1$`,
              String.raw`$a = 0$ 或 $a = 1$`,
              String.raw`$a \neq 0$ 且 $a \neq 1$`
            ],
            answer: 0,
            explain: String.raw`盯住最底行 $(0, 0, a(a-1) \mid a-1)$：当 $a = 0$ 时最底行变为 $(0, 0, 0 \mid -1)$，$R(A) = 2 < R(\overline{A}) = 3$，方程组无解！当 $a = 1$ 时最底行全为 $0$，有无穷多解；当 $a \neq 0$ 且 $a \neq 1$ 时有唯一解。`
          }
        ]
      },
      {
        id: 'c4-4',
        code: '4.4',
        title: '向量组的秩、极大线性无关组与线性表出',
        tag: 'hot',
        scoreHint: '6/6 卷 100% 必考 10 分大题',
        labId: 'rref',
        trigger: String.raw`题干出现“求向量组的秩和一个极大线性无关组，并把其余向量用所求极大线性无关组线性表示”。`,
        steps: [
          {
            title: '第 1 步：竖着按列拼矩阵（行向量先转置！）',
            body: String.raw`把向量组 $\alpha_1, \alpha_2, \dots, \alpha_m$ 按列拼成矩阵 $A = (\alpha_1, \alpha_2, \dots, \alpha_m)$。红色警报：若题目给的是行向量（没有上标 $^T$），必须先转置成列向量再按列排，写成 $A = (\alpha_1^T, \alpha_2^T, \dots, \alpha_m^T)$，绝不能直接按行排！`
          },
          {
            title: '第 2 步：纯行变换化行最简形',
            body: String.raw`对 $A$ 只作初等行变换（严禁作任何列变换！因为行变换保持列向量的线性关系完全不变），一直化为行最简形矩阵 $C$。`
          },
          {
            title: '第 3 步：读秩 + 回到原向量组找极大无关组',
            body: String.raw`$C$ 的非零行数 $r$ 就是向量组的秩；找出 $C$ 中每个非零行首个 $1$（主元）所在的列号 $j_1, j_2, \dots, j_r$；原向量组中对应列号的 $\alpha_{j_1}, \alpha_{j_2}, \dots, \alpha_{j_r}$ 就是所求的一个极大线性无关组（切忌抄成 $C$ 里的 $(1,0,0)^T$！）。`
          },
          {
            title: '第 4 步：非主元列直接照抄表出系数',
            body: String.raw`看行最简形 $C$ 中每一个非主元列，这一列从第 1 行到第 $r$ 行的数字 $c_1, c_2, \dots, c_r$，直接按顺序就是该向量用极大无关组表出的系数：$\alpha_k = c_1 \alpha_{j_1} + c_2 \alpha_{j_2} + \dots + c_r \alpha_{j_r}$。`
          },
          {
            title: '易错检查：5 秒分量回验',
            body: String.raw`把写好的表出式右侧按分量加一遍，看是否严格等于原多余向量 $\alpha_k$！`
          }
        ],
        demo: {
          title: '极简手算示范：含“跳跃主元列”的极大无关组与表出',
          body: String.raw`求向量组 $\alpha_1=(1,2,1)^T,\ \alpha_2=(2,4,2)^T,\ \alpha_3=(1,1,0)^T,\ \alpha_4=(3,5,2)^T$ 的秩、极大线性无关组，并把其余向量线性表出。

1. 按列拼矩阵并纯行变换化行最简形：
$$A = (\alpha_1, \alpha_2, \alpha_3, \alpha_4) = \begin{pmatrix} 1 & 2 & 1 & 3 \\ 2 & 4 & 1 & 5 \\ 1 & 2 & 0 & 2 \end{pmatrix} \xrightarrow{\substack{r_2 - 2r_1 \\ r_3 - r_1}} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 0 & -1 & -1 \\ 0 & 0 & -1 & -1 \end{pmatrix} \xrightarrow{r_3 - r_2} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 0 & -1 & -1 \\ 0 & 0 & 0 & 0 \end{pmatrix} \xrightarrow{-r_2} \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix} \xrightarrow{r_1 - r_2} \begin{pmatrix} 1 & 2 & 0 & 2 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix} = C$$

2. 读秩与极大无关组：$C$ 有 2 个非零行，故向量组的秩为 2；主元 $1$ 位于第 1 列和第 3 列（跳过第 2 列！），因此原向量组中对应位置的 $\alpha_1, \alpha_3$ 是一个极大线性无关组。

3. 照抄系数写表出式（第 1 行数字配第一个主元向量 $\alpha_1$，第 2 行数字配第二个主元向量 $\alpha_3$）：
· 第 2 列为 $(2, 0, 0)^T \implies \alpha_2 = 2\alpha_1 + 0\alpha_3 = 2\alpha_1$；
· 第 4 列为 $(2, 1, 0)^T \implies \alpha_4 = 2\alpha_1 + 1\alpha_3 = 2\alpha_1 + \alpha_3$。

4. 5 秒验算：$2\alpha_1 + \alpha_3 = (2,4,2)^T + (1,1,0)^T = (3,5,2)^T = \alpha_4$，100% 准确！`
        },
        problems: [
          {
            id: 'p4-3',
            title: '母题 4.3：求向量组的秩、极大线性无关组并线性表出',
            source: '试题/线性代数试卷12.pdf A 卷 四.3 / 试题/18-19线代第二学期A卷.pdf 四.3（10 分双料真题；源自第 4 章习题 4.10(1) & 第九次作业）',
            question: String.raw`求向量组 $\alpha_1=(1,1,1)^T,\ \alpha_2=(1,1,0)^T,\ \alpha_3=(1,0,0)^T,\ \alpha_4=(1,2,-3)^T$ 的一个极大线性无关组，并把其余向量用所求的极大线性无关组线性表出。`,
            eye: String.raw`求极大线性无关组并表出其余向量——直接套用“按列拼矩阵 $\to$ 纯行变换化行最简形 $\to$ 主元列回原组找极大无关组 $\to$ 非主元列直接抄系数”一站式流水线！`,
            solution: String.raw`1. 【踩分点：列排正确且无误化出行最简形，5 分】按列构成矩阵并仅用初等行变换化为行最简形：
$$A = (\alpha_1, \alpha_2, \alpha_3, \alpha_4) = \begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 0 & 2 \\ 1 & 0 & 0 & -3 \end{pmatrix} \xrightarrow{\substack{r_2 - r_1 \\ r_3 - r_1}} \begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & 0 & -1 & 1 \\ 0 & -1 & -1 & -4 \end{pmatrix} \xrightarrow{r_2 \leftrightarrow r_3} \begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & -1 & -1 & -4 \\ 0 & 0 & -1 & 1 \end{pmatrix}$$
$$\xrightarrow{\substack{-r_2 \\ -r_3}} \begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 1 & 4 \\ 0 & 0 & 1 & -1 \end{pmatrix} \xrightarrow{r_1 - r_2} \begin{pmatrix} 1 & 0 & 0 & -3 \\ 0 & 1 & 1 & 4 \\ 0 & 0 & 1 & -1 \end{pmatrix} \xrightarrow{r_2 - r_3} \begin{pmatrix} 1 & 0 & 0 & -3 \\ 0 & 1 & 0 & 5 \\ 0 & 0 & 1 & -1 \end{pmatrix} = C$$

2. 【踩分点：指明秩为 3 且极大无关组为原向量 α1, α2, α3，2 分】由行最简形 $C$ 可见，$R(A) = R(C) = 3$，主元 $1$ 位于第 $1, 2, 3$ 列（构成 3 阶单位子块 $E_3$），故原向量组中对应位置的 $\alpha_1, \alpha_2, \alpha_3$ 是该向量组的一个极大线性无关组。

3. 【踩分点：准确写出线性表出系数，3 分】因初等行变换不改变列向量之间的线性关系，由 $C$ 的第 4 列元素 $(-3, 5, -1)^T$ 直接得：
$$\alpha_4 = -3\alpha_1 + 5\alpha_2 - \alpha_3.$$`,
            checkTip: String.raw`按三个分量算一遍：$-3(1,1,1)^T + 5(1,1,0)^T - (1,0,0)^T = (-3+5-1,\ -3+5-0,\ -3+0-0)^T = (1, 2, -3)^T = \alpha_4$，10 秒验算铁证如山！`
          }
        ],
        quiz: [
          {
            id: 'q-c4-4',
            type: 'single',
            stem: String.raw`向量组 $\alpha_1, \alpha_2, \alpha_3, \alpha_4$ 按列拼成矩阵 $A$ 后，仅作初等行变换化为行最简形 $C = \begin{pmatrix} 1 & 2 & 0 & -1 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{pmatrix}$，则该向量组的一个极大线性无关组及 $\alpha_4$ 的线性表出式为：`,
            options: [
              String.raw`极大无关组为 $\alpha_1, \alpha_2$，$\alpha_4 = -\alpha_1 + 3\alpha_2$`,
              String.raw`极大无关组为 $\alpha_1, \alpha_3$，$\alpha_4 = -\alpha_1 + 3\alpha_3$`,
              String.raw`极大无关组为 $(1,0,0)^T, (0,1,0)^T$，$\alpha_4 = -\alpha_1 + 3\alpha_3$`,
              String.raw`极大无关组为 $\alpha_1, \alpha_3$，$\alpha_4 = \alpha_1 - 3\alpha_3$`
            ],
            answer: 1,
            explain: String.raw`主元 $1$ 位于第 1 列和第 3 列，故回到原向量组取 $\alpha_1, \alpha_3$ 作为极大无关组（切忌抄成 $C$ 里的单位列！）；第 4 列非零元素 $-1, 3$ 按顺序分别配给 $\alpha_1, \alpha_3$，直接得 $\alpha_4 = -\alpha_1 + 3\alpha_3$。`
          }
        ]
      },
      {
        id: 'c4-5',
        code: '4.5',
        title: '向量组线性相关性“四步证明模板”',
        tag: 'hot',
        scoreHint: '5/6 卷必考 6~10 分证明大题',
        labId: 'rref',
        trigger: String.raw`题干出现“已知 $\alpha_1, \dots, \alpha_m$ 线性无关，设有 $\beta_1 = \dots, \beta_m = \dots$，判断/证明 $\beta_1, \dots, \beta_m$ 的线性相关性”，或“已知 $\alpha_1, \alpha_2, \alpha_3$ 是基础解系，证明 $\beta_1, \beta_2, \beta_3$ 也是基础解系”。`,
        steps: [
          {
            title: '第 1 步：设线性组合为 0',
            body: String.raw`写死第一句：“设存在实数 $k_1, k_2, \dots, k_m$，使得 $k_1\beta_1 + k_2\beta_2 + \dots + k_m\beta_m = 0$。”`
          },
          {
            title: '第 2 步：代入展开、按 α 合并同类项',
            body: String.raw`把每个 $\beta_i$ 的表达式代入，拆括号，重新整理成 $(\cdots)\alpha_1 + (\cdots)\alpha_2 + \dots + (\cdots)\alpha_m = 0$。`
          },
          {
            title: '第 3 步：剥离系数得齐次方程组',
            body: String.raw`写死必背套话：“因为 $\alpha_1, \alpha_2, \dots, \alpha_m$ 线性无关，所以每个括号前的系数必全为 $0$”，立刻列出关于 $k_1, k_2, \dots, k_m$ 的齐次线性方程组。`
          },
          {
            title: '第 4 步：算系数行列式 / 秩定乾坤',
            body: String.raw`若系数矩阵是方阵，算行列式 $|C|$（非方阵则用行变换求秩 $R(C)$）：
· $|C| \neq 0$（或 $R(C) = m$）$\implies$ 齐次方程组只有零解 $k_1 = \dots = k_m = 0 \implies \beta_1, \dots, \beta_m$ 线性无关；
· $|C| = 0$（或 $R(C) < m$）$\implies$ 齐次方程组有非零解 $\implies \beta_1, \dots, \beta_m$ 线性相关。`
          },
          {
            title: '加分外挂：证“也是基础解系”三段法',
            body: String.raw`若题目问“证 $\beta_1,\dots,\beta_s$ 也是基础解系”，在四步模板前面加一句“① 由齐次解的线性组合仍是齐次解，知 $\beta_1,\dots,\beta_s$ 均是 $Ax=0$ 的解”；证完线性无关后面加一句“③ 它们共含 $s = n - r$ 个线性无关解向量，故也是 $Ax=0$ 的一个基础解系”，10 分满分直接到手！`
          }
        ],
        demo: {
          title: '极简手算示范：3 个首尾循环和（课件例 4-5-4）',
          body: String.raw`已知 $\alpha_1, \alpha_2, \alpha_3$ 线性无关，证明 $\beta_1 = \alpha_1 + \alpha_2,\ \beta_2 = \alpha_2 + \alpha_3,\ \beta_3 = \alpha_3 + \alpha_1$ 线性无关。

1. 设组合：设存在实数 $k_1, k_2, k_3$，使 $k_1\beta_1 + k_2\beta_2 + k_3\beta_3 = 0$。
2. 代入并按 $\alpha$ 合并：
$$k_1(\alpha_1+\alpha_2) + k_2(\alpha_2+\alpha_3) + k_3(\alpha_3+\alpha_1) = (k_1+k_3)\alpha_1 + (k_1+k_2)\alpha_2 + (k_2+k_3)\alpha_3 = 0.$$
3. 剥离系数：因为 $\alpha_1, \alpha_2, \alpha_3$ 线性无关，故有
$$\begin{cases} k_1 + k_3 = 0, \\ k_1 + k_2 = 0, \\ k_2 + k_3 = 0. \end{cases}$$
4. 算系数行列式下结论：
$$|C| = \begin{vmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{vmatrix} = 1\cdot\begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix} + 1\cdot\begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} = 1 + 1 = 2 \neq 0.$$
故该齐次线性方程组仅有零解 $k_1 = k_2 = k_3 = 0$，因此 $\beta_1, \beta_2, \beta_3$ 线性无关。`
        },
        problems: [
          {
            id: 'p4-4',
            title: '母题 4.4：抽象向量组线性相关性判定与证明',
            source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 五、证明题（6 分；源自第 4 章习题 4.5 第 3 题 & 第七次作业）',
            question: String.raw`已知向量组 $\alpha_1, \alpha_2, \alpha_3, \alpha_4$ 线性无关，设有 $\beta_1 = \alpha_1 + \alpha_2,\ \beta_2 = \alpha_2 + \alpha_3,\ \beta_3 = \alpha_3 + \alpha_4,\ \beta_4 = \alpha_4 + \alpha_1$，判断向量组 $\beta_1, \beta_2, \beta_3, \beta_4$ 的线性相关性并证明。`,
            eye: String.raw`已知 $\alpha$ 线性无关，判断其线性组合 $\beta$ 的相关性——直接套用万金油四步证明模板（无需灵光乍现，按步算行列式必出真相！）。`,
            solution: String.raw`结论先行：向量组 $\beta_1, \beta_2, \beta_3, \beta_4$ 线性相关。【踩分点：明确写出判定结论，1 分】

【方法一：零基础万金油四步模板法（最稳妥、不靠灵感）】
1. 设组合【踩分点：按定义设组合为 0，1 分】：设存在实数 $k_1, k_2, k_3, k_4$，使得 $k_1\beta_1 + k_2\beta_2 + k_3\beta_3 + k_4\beta_4 = 0$。
2. 代入并按 $\alpha$ 合并【踩分点：正确整理出 α1~α4 的系数，1 分】：
$$k_1(\alpha_1+\alpha_2) + k_2(\alpha_2+\alpha_3) + k_3(\alpha_3+\alpha_4) + k_4(\alpha_4+\alpha_1) = 0,$$
合并同类项得：
$$(k_1 + k_4)\alpha_1 + (k_1 + k_2)\alpha_2 + (k_2 + k_3)\alpha_3 + (k_3 + k_4)\alpha_4 = 0.$$
3. 剥离系数得齐次方程组【踩分点：利用 α 线性无关列出齐次方程组，1 分】：因为 $\alpha_1, \alpha_2, \alpha_3, \alpha_4$ 线性无关，故各系数全为 $0$：
$$\begin{cases} k_1 + k_4 = 0, \\ k_1 + k_2 = 0, \\ k_2 + k_3 = 0, \\ k_3 + k_4 = 0. \end{cases}$$
4. 算系数行列式定乾坤【踩分点：算出 |C|=0 推出有非零解，2 分】：按第 1 行展开为
$$|C| = \begin{vmatrix} 1 & 0 & 0 & 1 \\ 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \end{vmatrix} = 1 \cdot (-1)^{1+1} \begin{vmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{vmatrix} + 1 \cdot (-1)^{1+4} \begin{vmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{vmatrix} = 1 - 1 = 0.$$
因为 $|C| = 0$，该齐次方程组存在非零解（如取 $k_1=1, k_2=-1, k_3=1, k_4=-1$），即存在不全为零的数使 $k_1\beta_1 + k_2\beta_2 + k_3\beta_3 + k_4\beta_4 = 0$，故 $\beta_1, \beta_2, \beta_3, \beta_4$ 线性相关。

【方法二：考场 10 秒洞察法（直接构造非零系数）】
直接验证正负交替组合：
$$\beta_1 - \beta_2 + \beta_3 - \beta_4 = (\alpha_1+\alpha_2) - (\alpha_2+\alpha_3) + (\alpha_3+\alpha_4) - (\alpha_4+\alpha_1) = 0.$$
存在不全为零的数 $(1, -1, 1, -1)$ 满足线性组合为 $0$，按定义立得 $\beta_1, \beta_2, \beta_3, \beta_4$ 线性相关。`,
            checkTip: String.raw`对比 3 个循环加（$|C|=2\neq 0$ 无关）与本题 4 个循环加（$|C|=0$ 相关），记死考场神规律：首尾循环相加 $\alpha_1+\alpha_2,\ \alpha_2+\alpha_3,\ \dots,\ \alpha_m+\alpha_1$ 时，$m$ 为奇数必线性无关，$m$ 为偶数必线性相关！`
          }
        ],
        quiz: [
          {
            id: 'q-c4-5',
            type: 'single',
            stem: String.raw`已知向量组 $\alpha_1, \alpha_2, \dots, \alpha_m$ 线性无关，关于向量组相关性，下列结论一定正确的是：`,
            options: [
              String.raw`若把每个向量都砍掉最后一个分量（减维），所得新向量组仍线性无关`,
              String.raw`若给每个向量末尾都添上一个分量（增维），所得新向量组仍线性无关`,
              String.raw`任取 $m+1$ 个 $m$ 维向量，它们可能线性无关`,
              String.raw`当 $m=4$ 时，$\alpha_1+\alpha_2,\ \alpha_2+\alpha_3,\ \alpha_3+\alpha_4,\ \alpha_4+\alpha_1$ 线性无关`
            ],
            answer: 1,
            explain: String.raw`牢记口诀“加维无关减相关，个超维数必相关”！增维保无关（B 对）；减维不一定保无关（A 错）；$m+1$ 个 $m$ 维向量必相关（C 错）；4 个（偶数个）首尾循环和必线性相关（D 错）。`
          },
          {
            id: 'q-c4-6',
            type: 'judge',
            stem: String.raw`若向量组 $\alpha_1, \alpha_2, \alpha_3, \alpha_4, \alpha_5$ 的秩为 $3$，则其中任意 $3$ 个向量都一定线性无关。`,
            options: ['正确', '错误'],
            answer: 1,
            explain: String.raw`错误！秩为 $3$ 只保证“存在” 3 个线性无关向量（且任意 4 个向量必线性相关），但任意挑 3 个可能刚好包含零向量或成比例向量，未必线性无关！`
          }
        ]
      },
      {
        id: 'c4-6',
        code: '4.6',
        title: '利用解的结构秒杀选填题',
        tag: 'hot',
        scoreHint: '选填必考 4~8 分',
        labId: 'rref',
        trigger: String.raw`选填题给出矩阵阶数 $m \times n$、秩 $R(A)$ 和 2~3 个非齐次解 $\alpha_1, \alpha_2, \dots$，要求写出通解；或询问 $c_1\alpha_1 + c_2\alpha_2$ 是不是 $Ax=b$ 或 $Ax=0$ 的解。`,
        steps: [
          {
            title: '第 1 步：数积木块数 n - R(A)',
            body: String.raw`算出基础解系应含向量个数 $s = n - R(A)$（切记 $n$ 是列数即未知数个数，不是行数！）。`
          },
          {
            title: '第 2 步：两解相减造齐次解，拼通解',
            body: String.raw`任意两个非齐次解相减 $\alpha_2 - \alpha_1$ 一定是导出组 $Ax=0$ 的解（若需 2 个齐次解再作 $\alpha_3 - \alpha_1$，并检查两差向量不成比例）。若差向量有公因子（如 $(6,0,4,2)^T$），可约成 $(3,0,2,1)^T$ 让答案更清爽。直接拼出通解：$x = \alpha_1 + k(\alpha_2 - \alpha_1)$（$k$ 为任意常数）。`
          },
          {
            title: '第 3 步：看系数和秒判归属',
            body: String.raw`若 $\eta_1, \eta_2, \dots, \eta_t$ 均为 $Ax=b$ 的解，判断 $c_1\eta_1 + c_2\eta_2 + \dots + c_t\eta_t$：
· 系数和 $c_1 + c_2 + \dots + c_t = 1 \implies$ 仍是非齐次 $Ax=b$ 的解；
· 系数和 $c_1 + c_2 + \dots + c_t = 0 \implies$ 是导出齐次组 $Ax=0$ 的解；
· 系数和既不是 $1$ 也不是 $0 \implies$ 既不是 $Ax=b$ 的解也不是 $Ax=0$ 的解（当 $b\neq 0$ 时）。`
          }
        ],
        demo: {
          title: '极简手算示范：已知两特解写通解 + 系数和秒判',
          body: String.raw`设 $A$ 为 $2 \times 3$ 矩阵，$R(A) = 2$，$\eta_1 = (1,0,2)^T,\ \eta_2 = (3,2,4)^T$ 是 $Ax=b$ 的两个解。
(1) 求 $Ax=b$ 的通解；(2) 判断 $2\eta_1 - \eta_2$ 与 $\eta_1 + \eta_2$ 是否为 $Ax=b$ 的解。

· (1) $n = 3,\ R(A) = 2 \implies$ 基础解系仅需 $3 - 2 = 1$ 个非零齐次解；作差得 $\eta_2 - \eta_1 = (2, 2, 2)^T$，约去公因子 $2$ 取 $\xi_1 = (1, 1, 1)^T$，故通解为
$$x = (1,0,2)^T + k(1,1,1)^T \quad (k \text{ 为任意常数}).$$
· (2) $2\eta_1 - \eta_2$ 的系数和为 $2 + (-1) = 1$，故是 $Ax=b$ 的解；$\eta_1 + \eta_2$ 的系数和为 $1 + 1 = 2 \neq 1$，故不是 $Ax=b$ 的解（事实上 $A(\eta_1 + \eta_2) = 2b$）。`
        },
        problems: [
          {
            id: 'p4-5',
            title: '母题 4.5：利用非齐次解的结构秒杀通解填空',
            source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 一、填空题第 6 题（2 分）',
            question: String.raw`设 $A$ 为 $3 \times 4$ 矩阵，$R(A) = 3$，$\alpha_1 = (2, 0, 5, -1)^T,\ \alpha_2 = (8, 0, 9, 1)^T$ 是非齐次线性方程组 $Ax = b$ 的 $2$ 个解向量，则方程组的通解为 $\underline{\hspace{3cm}}$。`,
            eye: String.raw`给出矩阵尺寸、秩 $R(A)$ 以及两个非齐次特解求通解——直接套用“算 $n-R(A)$ $\to$ 两解作差 $\to$ 非齐特 + 齐通”秒杀公式！`,
            solution: String.raw`1. 【踩分点：用列数 4 减秩 3，得 1 个基础解系向量】$A$ 为 $3 \times 4$ 矩阵，未知数个数 $n = 4$，导出组 $Ax=0$ 的基础解系含 $n - R(A) = 4 - 3 = 1$ 个向量。

2. 【踩分点：两解作差得非零齐次解】因 $\alpha_1, \alpha_2$ 均为 $Ax=b$ 的解，故
$$\alpha_2 - \alpha_1 = (8 - 2,\ 0 - 0,\ 9 - 5,\ 1 - (-1))^T = (6, 0, 4, 2)^T$$
是导出组 $Ax=0$ 的一个非零解。提取公因子 $2$，取 $\xi = (3, 0, 2, 1)^T$ 作为基础解系（直接用 $(6,0,4,2)^T$ 同样满分）。

3. 【踩分点：必写任意常数说明】套“非齐通 = 非齐特 + 齐通”得：
$$x = (2, 0, 5, -1)^T + k(3, 0, 2, 1)^T \quad (k \text{ 为任意常数}).$$`,
            checkTip: String.raw`给 $k$ 代两个数验证是否包含已知两解：令 $k = 0$ 得 $(2,0,5,-1)^T = \alpha_1$；令 $k = 2$ 得 $(2+6, 0+0, 5+4, -1+2)^T = (8,0,9,1)^T = \alpha_2$，两解全落在这条直线上，100% 无误！`
          }
        ],
        quiz: [
          {
            id: 'q-c4-7',
            type: 'single',
            stem: String.raw`设 $\eta_1, \eta_2, \eta_3$ 是非齐次线性方程组 $Ax = b\ (b \neq 0)$ 的三个解，则下列向量中一定仍是 $Ax = b$ 的解的是：`,
            options: [
              String.raw`$\eta_1 + \eta_2 - 2\eta_3$`,
              String.raw`$\eta_1 + \eta_2 + \eta_3$`,
              String.raw`$2\eta_1 - 3\eta_2 + 2\eta_3$`,
              String.raw`$2\eta_1 - \eta_2 + \eta_3$`
            ],
            answer: 2,
            explain: String.raw`系数和秒杀法！$2 + (-3) + 2 = 1 \implies A(2\eta_1 - 3\eta_2 + 2\eta_3) = (2 - 3 + 2)b = b$，必是 $Ax=b$ 的解。A 系数和为 $0$ 是齐次解；B 系数和为 $3$；D 系数和为 $2$。`
          }
        ]
      }
    ],
    pitfalls: [
      {
        point: '1. 极大无关组把向量按行排列',
        wrong: String.raw`看到题目给行向量 $\alpha_1=(1,2,3),\ \alpha_2=\dots$，直接横着一行一行拼成矩阵再做行变换`,
        right: String.raw`无论题给行向量还是列向量，统一竖着按列排（行向量先转置成 $A=(\alpha_1^T, \alpha_2^T, \dots, \alpha_m^T)$），再只做行变换`,
        tip: '求极大，竖着排；行向量，先转置！'
      },
      {
        point: '2. 求表出关系或解方程组混用列变换',
        wrong: String.raw`化简增广矩阵 $\overline{A}$ 或求线性表出矩阵 $A$ 时，为了好算顺手交换了两列或做列倍加`,
        right: String.raw`解方程组、求极大无关组与线性表出，全程只允许初等行变换，严禁动列（仅求矩阵秩时才允许列变换）`,
        tip: '解方程、找表出，死守行变不动列！'
      },
      {
        point: '3. 通解漏写“任意常数”说明',
        wrong: String.raw`只写 $x = \eta_0 + k_1\xi_1 + k_2\xi_2$ 就交卷，不交代 $k_1, k_2$ 是什么`,
        right: String.raw`通解末尾强制加括号注明“（$k_1, k_2$ 为任意常数）”或“（$k_1, k_2 \in \mathbb{R}$）”`,
        tip: '写完通解回头看，任意常数补括号！'
      },
      {
        point: '4. 极大无关组抄成化简后的列',
        wrong: String.raw`化出行最简形 $C=\begin{pmatrix}1&0&-3\\0&1&5\end{pmatrix}$ 后，写“极大无关组为 $(1,0)^T, (0,1)^T$”`,
        right: String.raw`行最简形只用来指路（定位列号），极大无关组必须回到原向量组写 $\alpha_1, \alpha_2$`,
        tip: '最简只指路，骨干回原找！'
      },
      {
        point: '5. 含参讨论直接拿含参式子当分母',
        wrong: String.raw`看到主元是 $a-1$，不做任何讨论直接写 $\frac{1}{a-1}r_2$，把 $a=1$ 的无解/无穷多解情形直接丢光`,
        right: String.raw`先把含参行换到最底行；只要打算除以含参因式，必须先分“$=0$”和“$\neq 0$”两种情况讨论`,
        tip: '见参不乱除，先判零非零！'
      },
      {
        point: '6. 线性无关判定把列数 n 与行数 m 搞混',
        wrong: String.raw`面对 $m \times n$ 矩阵 $A=(\alpha_1,\dots,\alpha_n)$，误以为 $R(A)=m$ 才线性无关（或基础解系个数误算成 $m - R(A)$）`,
        right: String.raw`列向量个数 = 未知数个数 = 列数 $n$：线性无关 $\iff R(A) = n$，线性相关 $\iff R(A) < n$；基础解系个数 $= n - R(A)$`,
        tip: '相关看个数（列），解系减列不减行！'
      }
    ],
    cheat: {
      formulas: [
        {
          name: '齐次 Ax=0 只有零解',
          expr: String.raw`$R(A) = n$（方阵时 $|A| \neq 0$）$\iff$ 只有唯一零解 $x = 0$`,
          note: 'n 是未知数个数（矩阵 A 的列数）'
        },
        {
          name: '齐次 Ax=0 有无穷多非零解',
          expr: String.raw`$R(A) = r < n$（方阵时 $|A| = 0$）$\iff$ 基础解系含 $n - r$ 个向量，$x = k_1\xi_1 + \dots + k_{n-r}\xi_{n-r}$`,
          note: '务必注明 k_1, ..., k_{n-r} 为任意常数'
        },
        {
          name: '非齐次 Ax=b 无解判定',
          expr: String.raw`$R(A) < R(\overline{A})$（出现 $(0,\dots,0 \mid d),\ d\neq 0$ 矛盾行）$\iff$ 无解`,
          note: '方阵时矛盾行必满足 |A| = 0'
        },
        {
          name: '非齐次 Ax=b 唯一解判定',
          expr: String.raw`$R(A) = R(\overline{A}) = n$（方阵时 $|A| \neq 0$）$\iff$ 唯一解（方阵时 $x = A^{-1}b$）`,
          note: '没有自由变量'
        },
        {
          name: '非齐次 Ax=b 无穷多解结构',
          expr: String.raw`$R(A) = R(\overline{A}) = r < n \iff x = \eta_0 + k_1\xi_1 + \dots + k_{n-r}\xi_{n-r}\ (k_i \in \mathbb{R})$`,
          note: '非齐通 = 非齐特 + 齐通'
        },
        {
          name: '相关性 ① 秩判定定理',
          expr: String.raw`$A_{n\times m}=(\alpha_1,\dots,\alpha_m)$：相关 $\iff R(A) < m$；无关 $\iff R(A) = m$`,
          note: '方阵 m=n 时：相关 ⇔ |A|=0，无关 ⇔ |A|≠0'
        },
        {
          name: '相关性 ② 齐次方程判定',
          expr: String.raw`$\alpha_1,\dots,\alpha_m$ 相关 $\iff Ax=0$ 有非零解；无关 $\iff Ax=0$ 只有零解`,
          note: '方程组与向量组互译总桥梁'
        },
        {
          name: '相关性 ③ 以少表多必相关（定理 4.7）',
          expr: String.raw`$\alpha_1,\dots,\alpha_r$ 可由 $\beta_1,\dots,\beta_s$ 线性表出且 $r > s \implies \alpha_1,\dots,\alpha_r$ 必线性相关`,
          note: '逆否：无关组能被另一个组表出 ⇒ r ≤ s'
        },
        {
          name: '相关性 ④ 部分与整体传递',
          expr: String.raw`部分相关 $\implies$ 整体相关；整体无关 $\implies$ 部分无关`,
          note: '反过来均不成立！'
        },
        {
          name: '相关性 ⑤ 增维与减维',
          expr: String.raw`加维保无关（低维无关，添分量仍无关）；减维保相关（高维相关，砍分量仍相关）`,
          note: '选填高频判断考点'
        },
        {
          name: '相关性 ⑥ 唯一表示 & 特殊组',
          expr: String.raw`含零向量必相关；$n+1$ 个 $n$ 维向量必相关；$\alpha_1,\dots,\alpha_m$ 无关而添 $\beta$ 后相关 $\implies \beta$ 唯一表出`,
          note: '证明唯一线性表示大题直接调用'
        }
      ],
      mantras: [
        '极大无关组口诀：列排只行变，化到行最简；主元回原找骨干，多余直接抄系数。',
        '非齐次通解口诀：增广行最简，非齐通等于非齐特加齐通；自由全零得特解，遮右轮一得基系，末尾不忘任意数。',
        '向量组性质口诀：以少表多必相关，部分相关全完蛋；加维无关减相关，个超维数必相关。',
        '相关性证明口诀：先设组合等于零，展开按 α 并同类；剥出系数齐次组，算定行列定生死。'
      ],
      shortcuts: [
        String.raw`非齐次解的线性组合判别：设 $\eta_1, \dots, \eta_s$ 是 $Ax=b\ (b\neq 0)$ 的解，则 $c_1\eta_1 + \dots + c_s\eta_s$ 是 $Ax=b$ 的解 $\iff \sum c_i = 1$；是 $Ax=0$ 的解 $\iff \sum c_i = 0$。特别地，$Ax=b\ (b\neq 0)$ 的解集不是向量空间（$\eta_1 + \eta_2$ 不是解）。`,
        String.raw`秩与极大无关组陷阱：若向量组秩为 $r$，则任意 $r+1$ 个向量必线性相关，但任意 $r$ 个向量未必线性无关（只保证存在 $r$ 个线性无关的）。`,
        String.raw`矩阵等价 vs 向量组等价：向量组等价 $\implies$ 两向量组同秩（反之不成立！同秩未必能互相表出）；同型矩阵等价 $\iff R(A)=R(B)$，但矩阵等价不能推出行/列向量组等价（除非只用纯行变换得行等价，或只用纯列变换得列等价）。`,
        String.raw`首尾循环和相关性速判：若 $\alpha_1,\dots,\alpha_m$ 线性无关，则 $\alpha_1+\alpha_2,\ \alpha_2+\alpha_3,\ \dots,\ \alpha_m+\alpha_1$ 在 $m$ 为奇数时线性无关，$m$ 为偶数时线性相关。`
      ]
    }
  };

  window.LINALG_DATA.chapters.push(ch03, ch04);
})(window);
