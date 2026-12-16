/* ============================================================
   data/qbank_practice.js — 《线性代数练习题》全量题库
   来源：_parsed/exam/pdfs/线性代数练习题.md（原卷：试题/线性代数练习题.pdf）
   题号按原卷：一、判断题 20；二、填空题 15；三、选择题 15；
              四、计算题 18；五、证明题或应用题 5；合计 73 题。
   所有含公式字符串均使用 String.raw 模板，数学中 <、> 统一写作 \lt、\gt。
   ============================================================ */
(function (g) {
  'use strict';
  var groups = g.LINALG_QBANK_GROUPS = g.LINALG_QBANK_GROUPS || [];
  groups.push({
    id: 'practice-bank',
    category: 'practice',
    title: '线性代数练习题（全量题库）',
    shortTitle: '练习题',
    source: '试题/线性代数练习题.pdf',
    note: '按原卷题型与题号全量整理；计算题四.7 已按勘误采用正确值 -11/5。',
    items: [
      /* ==================== 一、判断题（20 题，每题 2 分） ==================== */
      {
        id: 'practice-1-1', no: '一.1', type: 'judge', chapter: 'ch01', points: 2,
        stem: String.raw`将行列式的任意两行交换，所得到的新行列式与原行列式相等。`,
        options: [],
        answer: String.raw`错误（F）`,
        explain: String.raw`<p>错误。行列式的性质是：<strong>交换行列式的任意两行（列），行列式变号</strong>，即新行列式等于原行列式的相反数 $-D$，一般并不相等（只有 $D=0$ 时才相等）。</p>`
      },
      {
        id: 'practice-1-2', no: '一.2', type: 'judge', chapter: 'ch02', points: 2,
        stem: String.raw`若矩阵 $A$ 满足 $A^2 = A$，则 $A = E$ 或 $A = O$。`,
        options: [],
        answer: String.raw`错误（F）`,
        explain: String.raw`<p>错误。$A^2=A$ 等价于 $A(A-E)=O$，但矩阵乘积为零不能推出某个因子为零（矩阵有零因子）。</p><p>反例：$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，有 $A^2=A$，但 $A\neq E$ 且 $A\neq O$。</p>`
      },
      {
        id: 'practice-1-3', no: '一.3', type: 'judge', chapter: 'ch02', points: 2,
        stem: String.raw`矩阵 $A,B,C$ 均为 $n$ 阶方阵，若 $|A|\neq 0$ 且 $AB=AC$，则有 $B=C$。`,
        options: [],
        answer: String.raw`正确（T）`,
        explain: String.raw`<p>正确。$|A|\neq 0$ 说明 $A$ 可逆，存在 $A^{-1}$。在 $AB=AC$ 两边同时左乘 $A^{-1}$：</p><p>$$A^{-1}AB=A^{-1}AC \implies EB=EC \implies B=C.$$</p>`
      },
      {
        id: 'practice-1-4', no: '一.4', type: 'judge', chapter: 'ch03', points: 2,
        stem: String.raw`初等矩阵的转置矩阵仍是初等矩阵。`,
        options: [],
        answer: String.raw`正确（T）`,
        explain: String.raw`<p>正确。三类初等矩阵转置后分别仍为初等矩阵：对换阵 $E_{ij}^{T}=E_{ji}=E_{ij}$；倍乘阵 $E_i(k)^{T}=E_i(k)$；倍加阵 $E_{ij}(k)^{T}=E_{ji}(k)$。</p>`
      },
      {
        id: 'practice-1-5', no: '一.5', type: 'judge', chapter: 'ch04', points: 2,
        stem: String.raw`若 $n$ 阶矩阵 $A$ 不可逆，则 $A$ 的 $n$ 个行（列）向量一定是线性相关的。`,
        options: [],
        answer: String.raw`正确（T）`,
        explain: String.raw`<p>正确。$A$ 不可逆 $\iff |A|=0 \iff R(A)\lt n$。$n$ 个行向量（或列向量）的秩小于向量个数 $n$，故必线性相关。</p>`
      },
      {
        id: 'practice-1-6', no: '一.6', type: 'judge', chapter: 'ch03', points: 2,
        stem: String.raw`初等变换都不改变矩阵的秩。`,
        options: [],
        answer: String.raw`正确（T）`,
        explain: String.raw`<p>正确。对矩阵作一次初等行（列）变换，相当于左（右）乘一个可逆的初等矩阵，而可逆矩阵不改变矩阵的秩，所以初等变换不改变秩。</p>`
      },
      {
        id: 'practice-1-7', no: '一.7', type: 'judge', chapter: 'ch04', points: 2,
        stem: String.raw`如果非齐次线性方程组有两个不同的解，则其导出组必有非零解。`,
        options: [],
        answer: String.raw`正确（T）`,
        explain: String.raw`<p>正确。设 $\eta_1\neq \eta_2$ 都是 $Ax=b$ 的解，则 $A(\eta_1-\eta_2)=A\eta_1-A\eta_2=b-b=0$，且 $\eta_1-\eta_2\neq 0$，所以 $\eta_1-\eta_2$ 是导出组 $Ax=0$ 的非零解。</p>`
      },
      {
        id: 'practice-1-8', no: '一.8', type: 'judge', chapter: 'ch04', points: 2,
        stem: String.raw`设 $\xi_1,\xi_2$ 是 $Ax=0$ 的解向量，则 $2\xi_1+\xi_2$ 仍是 $Ax=0$ 的解向量。`,
        options: [],
        answer: String.raw`正确（T）`,
        explain: String.raw`<p>正确。齐次线性方程组的解集是线性空间，对线性运算封闭：$A(2\xi_1+\xi_2)=2A\xi_1+A\xi_2=2\cdot 0+0=0$。</p>`
      },
      {
        id: 'practice-1-9', no: '一.9', type: 'judge', chapter: 'ch05', points: 2,
        stem: String.raw`实对称矩阵的不同特征值的特征向量是正交的，但不是线性无关的。`,
        options: [],
        answer: String.raw`错误（F）`,
        explain: String.raw`<p>错误。实对称矩阵属于不同特征值的特征向量确实正交；而<strong>非零的正交向量组一定线性无关</strong>，所以它们既正交又线性无关，并非“不是线性无关的”。</p>`
      },
      {
        id: 'practice-1-10', no: '一.10', type: 'judge', chapter: 'ch06', points: 2,
        stem: String.raw`$n$ 元实二次型为正定二次型的充要条件是其负惯性指数为 $0$。`,
        options: [],
        answer: String.raw`错误（F）`,
        explain: String.raw`<p>错误。负惯性指数 $q=0$ 只说明标准形中没有负平方项（没有负的特征值），但还可能有零特征值，即正惯性指数 $p\lt n$。正定的充要条件是 $p=n$（所有 $n$ 个特征值全大于 $0$）。</p><p>反例：$n=2$ 时 $f=x_1^2$ 的 $q=0$，但取 $x=(0,1)^T\neq 0$ 有 $f=0$，不满足正定定义。</p>`
      },
      {
        id: 'practice-1-11', no: '一.11', type: 'judge', chapter: 'ch01', points: 2,
        stem: String.raw`如果行列式 $D$ 中有两列完全相同，则 $D=0$。`,
        options: [],
        answer: String.raw`正确（T）`,
        explain: String.raw`<p>正确。交换这两列后行列式变号，但两列相同交换后仍是原行列式，故 $D=-D\Rightarrow 2D=0\Rightarrow D=0$。更一般地，有两列（行）成比例的行列式等于 $0$。</p>`
      },
      {
        id: 'practice-1-12', no: '一.12', type: 'judge', chapter: 'ch03', points: 2,
        stem: String.raw`对初等矩阵实施一次初等变换得到的矩阵仍是初等矩阵。`,
        options: [],
        answer: String.raw`错误（F）`,
        explain: String.raw`<p>错误。初等矩阵是由单位矩阵 $E$ 经过<strong>一次</strong>初等变换得到的矩阵；对初等矩阵再作一次初等变换，可能得到与 $E$ 相差两行（列）的矩阵，不再是初等矩阵。</p><p>反例：$E_{12}(1)=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 是初等矩阵，对其作 $r_1+r_2$ 得 $\begin{pmatrix}1&1\\1&2\end{pmatrix}$，不是初等矩阵。</p>`
      },
      {
        id: 'practice-1-13', no: '一.13', type: 'judge', chapter: 'ch03', points: 2,
        stem: String.raw`若 $m\times n$ 矩阵 $A$ 中有一个 $r+1$ 阶子式等于零，则 $r(A)\leq r$。`,
        options: [],
        answer: String.raw`错误（F）`,
        explain: String.raw`<p>错误。秩是矩阵中<strong>非零子式的最高阶数</strong>；必须所有 $r+1$ 阶子式全为零，才能断定 $r(A)\leq r$。只有“某一个”$r+1$ 阶子式为零，不能限制秩的大小。</p><p>反例：$3$ 阶单位矩阵 $E_3$ 的秩为 $3$，但取 $r=1$，子式 $\begin{vmatrix}1&0\\0&0\end{vmatrix}=0$ 是 $2$ 阶零子式，仍然有 $r(A)=3\gt 1$。</p>`
      },
      {
        id: 'practice-1-14', no: '一.14', type: 'judge', chapter: 'ch06', points: 2,
        stem: String.raw`任何一个实对称方阵都合同于对角矩阵。`,
        options: [],
        answer: String.raw`正确（T）`,
        explain: String.raw`<p>正确。实对称矩阵必可正交对角化：存在正交矩阵 $Q$，使 $Q^TAQ=Q^{-1}AQ=\Lambda$（对角矩阵）。由于 $Q$ 可逆，这正说明 $A$ 与对角矩阵 $\Lambda$ 合同（也是相似）。</p>`
      },
      {
        id: 'practice-1-15', no: '一.15', type: 'judge', chapter: 'ch02', points: 2,
        stem: String.raw`若 $A\neq O$，则矩阵 $A$ 可逆。`,
        options: [],
        answer: String.raw`错误（F）`,
        explain: String.raw`<p>错误。非零矩阵不一定可逆，可逆要求 $|A|\neq 0$。反例：$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}\neq O$，但 $|A|=0$，不可逆。</p>`
      },
      {
        id: 'practice-1-16', no: '一.16', type: 'judge', chapter: 'ch05', points: 2,
        stem: String.raw`$P$ 为可逆矩阵且 $B=P^{-1}AP$，则 $|A|=|B|$。`,
        options: [],
        answer: String.raw`正确（T）`,
        explain: String.raw`<p>正确。由行列式乘法公式：$|B|=|P^{-1}AP|=|P^{-1}||A||P|=|P|^{-1}|A||P|=|A|$。即相似矩阵的行列式相等。</p>`
      },
      {
        id: 'practice-1-17', no: '一.17', type: 'judge', chapter: 'ch01', points: 2,
        stem: String.raw`$a_{13}a_{21}a_{32}a_{44}$ 是四阶行列式展开式中的一项，该项所带符号为负。`,
        options: [],
        answer: String.raw`错误（F）`,
        explain: String.raw`<p>错误。该项行标按自然顺序 $1,2,3,4$ 排列，列标排列为 $(3,1,2,4)$。其逆序数 $\tau(3,1,2,4)=2$（$3$ 在 $1,2$ 前面，共 $2$ 个逆序），为偶数，故符号为 $(-1)^{2}=+1$，是<strong>正号</strong>。</p>`
      },
      {
        id: 'practice-1-18', no: '一.18', type: 'judge', chapter: 'ch02', points: 2,
        stem: String.raw`矩阵 $A,B,C$ 均为 $n$ 阶方阵，若 $AB=AC$，则有 $B=C$。`,
        options: [],
        answer: String.raw`错误（F）`,
        explain: String.raw`<p>错误。矩阵乘法不满足一般消去律，只有当 $A$ 可逆时才能由 $AB=AC$ 得 $B=C$。</p><p>反例：$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，$B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$，$C=O$，则 $AB=AC=O$，但 $B\neq C$。</p>`
      },
      {
        id: 'practice-1-19', no: '一.19', type: 'judge', chapter: 'ch06', points: 2,
        stem: String.raw`$n$ 阶实对称矩阵 $A$ 负定的充要条件是矩阵 $A$ 的 $n$ 个特征值都是负数。`,
        options: [],
        answer: String.raw`正确（T）`,
        explain: String.raw`<p>正确。实对称矩阵可经正交变换化为标准形 $\sum_{i=1}^{n}\lambda_i y_i^2$，其中 $\lambda_i$ 是 $A$ 的特征值。$A$ 负定即对任意 $x\neq 0$ 恒有 $x^TAx\lt 0$，这等价于标准形中每个 $\lambda_i\lt 0$（若某个 $\lambda_i\ge 0$，取对应的 $y_i\neq 0$ 即使二次型 $\ge 0$）。</p>`
      },
      {
        id: 'practice-1-20', no: '一.20', type: 'judge', chapter: 'ch04', points: 2,
        stem: String.raw`设 $\alpha_1,\alpha_2,\alpha_3$ 是齐次线性方程组 $Ax=0$ 的基础解系，则 $\alpha_1-\alpha_2,\ \alpha_2-\alpha_3,\ \alpha_3-\alpha_1$ 也是 $Ax=0$ 的基础解系。`,
        options: [],
        answer: String.raw`错误（F）`,
        explain: String.raw`<p>错误。这三个向量确实仍是 $Ax=0$ 的解（解空间封闭），但它们满足</p><p>$$(\alpha_1-\alpha_2)+(\alpha_2-\alpha_3)+(\alpha_3-\alpha_1)=0,$$</p><p>即三者线性相关，而基础解系必须线性无关（且原方程组基础解系含 $3$ 个向量，三者只张成 $2$ 维子空间），所以它们不能构成基础解系。</p>`
      },

      /* ==================== 二、填空题（15 题，每题 2 分） ==================== */
      {
        id: 'practice-2-1', no: '二.1', type: 'fill', chapter: 'ch01', points: 2,
        stem: String.raw`行列式 $\begin{vmatrix}1&2&5\\3&1&-1\\2&0&2\end{vmatrix}$ 中元素 $0$ 的代数余子式等于 ______。`,
        options: [],
        answer: String.raw`$16$`,
        explain: String.raw`<p>元素 $0$ 位于第 $3$ 行第 $2$ 列（$a_{32}=0$）。划去第 $3$ 行、第 $2$ 列，余下的二阶行列式为 $M_{32}=\begin{vmatrix}1&5\\3&-1\end{vmatrix}$。</p><p>$$A_{32}=(-1)^{3+2}M_{32}=-\big[1\times(-1)-5\times 3\big]=-(-1-15)=16.$$</p>`
      },
      {
        id: 'practice-2-2', no: '二.2', type: 'fill', chapter: 'ch02', points: 2,
        stem: String.raw`设 $A=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$，$P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，则 $AP=$ ______。`,
        options: [],
        answer: String.raw`$\begin{pmatrix}4&1\\5&2\\6&3\end{pmatrix}$`,
        explain: String.raw`<p>右乘矩阵 $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ 的作用是<strong>交换 $A$ 的第 $1$、$2$ 列</strong>。因此</p><p>$$AP=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}4&1\\5&2\\6&3\end{pmatrix}.$$</p>`
      },
      {
        id: 'practice-2-3', no: '二.3', type: 'fill', chapter: 'ch04', points: 2,
        stem: String.raw`若向量组 $\alpha_1=(1,-1,1)^T,\ \alpha_2=(1,2,2)^T,\ \alpha_3=(0,3,t)^T$ 线性相关，则 $t=$ ______。`,
        options: [],
        answer: String.raw`$1$`,
        explain: String.raw`<p>$3$ 个 $3$ 维向量线性相关 $\iff$ 以它们为列构成的行列式等于 $0$：</p><p>$$\begin{vmatrix}1&1&0\\-1&2&3\\1&2&t\end{vmatrix}=3(t-1)=0.$$</p><p>因为 $3\neq 0$，所以 $t-1=0$，解得 $t=1$。</p>`
      },
      {
        id: 'practice-2-4', no: '二.4', type: 'fill', chapter: 'ch05', points: 2,
        stem: String.raw`设 $A$ 为 $3$ 阶方阵，且 $A$ 的特征值为 $1,2,-2$，则 $|A|$ 的代数余子式 $A_{11}+A_{22}+A_{33}$ 之和为 ______。（提示：考虑 $A^*$ 的迹）`,
        options: [],
        answer: String.raw`$-4$`,
        explain: String.raw`<p>关键结论：$A_{11}+A_{22}+A_{33}=\mathrm{tr}(A^*)$（伴随矩阵的迹）。</p><p>先算 $|A|=1\times 2\times(-2)=-4$。由特征值套壳映射 $A^*\mapsto \dfrac{|A|}{\lambda}$，得 $A^*$ 的三个特征值为 $\dfrac{-4}{1}=-4,\ \dfrac{-4}{2}=-2,\ \dfrac{-4}{-2}=2$。</p><p>故 $A_{11}+A_{22}+A_{33}=\mathrm{tr}(A^*)=-4+(-2)+2=-4$。</p>`
      },
      {
        id: 'practice-2-5', no: '二.5', type: 'fill', chapter: 'ch04', points: 2,
        stem: String.raw`若 $A$ 为 $5\times 6$ 矩阵，齐次线性方程组 $Ax=0$ 的基础解系中解向量的个数为 $2$，则 $r(A)=$ ______。`,
        options: [],
        answer: String.raw`$4$`,
        explain: String.raw`<p>未知量个数 $n=6$。齐次方程组基础解系所含向量个数为 $n-r(A)$，因此</p><p>$$6-r(A)=2\implies r(A)=4.$$</p>`
      },
      {
        id: 'practice-2-6', no: '二.6', type: 'fill', chapter: 'ch01', points: 2,
        stem: String.raw`四阶行列式中，带负号且包含 $a_{23}$ 和 $a_{31}$ 的项是 ______。`,
        options: [],
        answer: String.raw`$a_{14}a_{23}a_{31}a_{42}$`,
        explain: String.raw`<p>四阶行列式的每一项取自不同行、不同列。已取 $a_{23}$（第 $2$ 行第 $3$ 列）和 $a_{31}$（第 $3$ 行第 $1$ 列），剩下第 $1,4$ 行与第 $2,4$ 列配对，共两种可能：</p><p>① $a_{12}a_{23}a_{31}a_{44}$，列标排列 $(2,3,1,4)$ 的逆序数为 $2$，符号为正；</p><p>② $a_{14}a_{23}a_{31}a_{42}$，列标排列 $(4,3,1,2)$ 的逆序数为 $5$，符号为负。</p><p>故带负号的项是 $a_{14}a_{23}a_{31}a_{42}$。</p>`
      },
      {
        id: 'practice-2-7', no: '二.7', type: 'fill', chapter: 'ch06', points: 2,
        stem: String.raw`向量 $\alpha=(1,0,-1)$ 与 $\beta=(0,1,-1)$ 的夹角 $\theta=$ ______。`,
        options: [],
        answer: String.raw`$\dfrac{\pi}{3}$`,
        explain: String.raw`<p>内积 $[\alpha,\beta]=1\times 0+0\times 1+(-1)\times(-1)=1$；</p><p>模长 $\|\alpha\|=\sqrt{1^2+0^2+(-1)^2}=\sqrt{2}$，$\|\beta\|=\sqrt{0^2+1^2+(-1)^2}=\sqrt{2}$。</p><p>$$\cos\theta=\frac{[\alpha,\beta]}{\|\alpha\|\|\beta\|}=\frac{1}{\sqrt{2}\cdot\sqrt{2}}=\frac{1}{2}\implies \theta=\frac{\pi}{3}.$$</p>`
      },
      {
        id: 'practice-2-8', no: '二.8', type: 'fill', chapter: 'ch02', points: 2,
        stem: String.raw`设方阵 $A$ 满足 $A^2+A-4E=O$，则 $(A-E)^{-1}=$ ______。`,
        options: [],
        answer: String.raw`$\dfrac{1}{2}(A+2E)$`,
        explain: String.raw`<p>把方程配方凑出因子 $A-E$：由 $A^2+A-4E=O$ 得 $A^2+A=4E$，两边减去 $2E$：</p><p>$$A^2+A-2E=2E\implies (A-E)(A+2E)=2E.$$</p><p>两边除以 $2$：$(A-E)\cdot\dfrac{1}{2}(A+2E)=E$，故 $(A-E)^{-1}=\dfrac{1}{2}(A+2E)$。</p>`
      },
      {
        id: 'practice-2-9', no: '二.9', type: 'fill', chapter: 'ch04', points: 2,
        stem: String.raw`若非齐次线性方程组 $Ax=b$ 有唯一解，则导出方程组 $Ax=0$ ______（填“仅有零解”或“有非零解”）。`,
        options: [],
        answer: String.raw`仅有零解`,
        explain: String.raw`<p>若 $Ax=0$ 有非零解 $\xi\neq 0$，则当 $\eta$ 是 $Ax=b$ 的一个解时，$\eta+k\xi$ 对任意 $k$ 都是 $Ax=b$ 的解，解不唯一，矛盾。因此导出组 $Ax=0$ 只能<strong>仅有零解</strong>（此时 $A$ 为可逆方阵且 $r(A)=n$）。</p>`
      },
      {
        id: 'practice-2-10', no: '二.10', type: 'fill', chapter: 'ch05', points: 2,
        stem: String.raw`设三阶方阵 $A$ 的特征值为 $1,2,3$，则 $|-A^*+3A+2E|=$ ______。`,
        options: [],
        answer: String.raw`$-45$`,
        explain: String.raw`<p>先算 $|A|=1\times 2\times 3=6\neq 0$，故 $A$ 可逆。对 $A$ 套壳：$A^*\mapsto \dfrac{|A|}{\lambda}$，于是 $-A^*+3A+2E$ 的特征值为</p><p>$$\mu(\lambda)=-\frac{6}{\lambda}+3\lambda+2.$$</p><p>分别代入 $\lambda=1,2,3$：$\mu_1=-6+3+2=-1$；$\mu_2=-3+6+2=5$；$\mu_3=-2+9+2=9$。</p><p>故行列式 $|-A^*+3A+2E|=\mu_1\mu_2\mu_3=(-1)\times 5\times 9=-45$。</p>`
      },
      {
        id: 'practice-2-11', no: '二.11', type: 'fill', chapter: 'ch02', points: 2,
        stem: String.raw`四阶方阵 $A$ 的秩为 $2$，则 $r(A^*)=$ ______。`,
        options: [],
        answer: String.raw`$0$`,
        explain: String.raw`<p>$n$ 阶矩阵 $A$ 的伴随矩阵秩的结论：$r(A)=n\Rightarrow r(A^*)=n$；$r(A)=n-1\Rightarrow r(A^*)=1$；$r(A)\lt n-1\Rightarrow r(A^*)=0$。</p><p>本题 $n=4$，$r(A)=2\lt 3=n-1$，所有 $3$ 阶子式全为 $0$，故 $A^*=O$，$r(A^*)=0$。</p>`
      },
      {
        id: 'practice-2-12', no: '二.12', type: 'fill', chapter: 'ch05', points: 2,
        stem: String.raw`$n$ 阶方阵 $A$ 的秩小于 $n$，则其必有特征值 ______。`,
        options: [],
        answer: String.raw`$0$`,
        explain: String.raw`<p>$r(A)\lt n\iff |A|=0\iff |0E-A|=0$，即 $\lambda=0$ 满足特征方程，所以 $A$ 必有特征值 $0$（这与“$A$ 不可逆 $\iff 0$ 是 $A$ 的特征值”等价）。</p>`
      },
      {
        id: 'practice-2-13', no: '二.13', type: 'fill', chapter: 'ch01', points: 2,
        stem: String.raw`$2n+1$ 阶行列式的元素满足 $a_{ij}=-a_{ji}$，则该行列式的值为 ______。`,
        options: [],
        answer: String.raw`$0$`,
        explain: String.raw`<p>由 $a_{ij}=-a_{ji}$ 知 $A^T=-A$（奇数阶反对称矩阵），利用转置行列式值不变：</p><p>$$|A|=|A^T|=|-A|=(-1)^{2n+1}|A|=-|A|.$$</p><p>故 $2|A|=0\implies |A|=0$。</p>`
      },
      {
        id: 'practice-2-14', no: '二.14', type: 'fill', chapter: 'ch01', points: 2,
        stem: String.raw`$A$ 为 $3$ 阶方阵，$B$ 为 $4$ 阶方阵，且 $|A|=1,\ |B|=-2$，则 $\big||B|A\big|=$ ______。`,
        options: [],
        answer: String.raw`$-8$`,
        explain: String.raw`<p>先算数 $|B|=-2$，所以 $|B|A=(-2)A$。$A$ 是 $3$ 阶矩阵，数 $-2$ 乘 $A$ 的每一行，故行列式提公因子要提 $3$ 次：</p><p>$$\big||B|A\big|=|-2A|=(-2)^3|A|=(-8)\times 1=-8.$$</p>`
      },
      {
        id: 'practice-2-15', no: '二.15', type: 'fill', chapter: 'ch06', points: 2,
        stem: String.raw`二次型 $f(x_1,x_2,x_3)=(x_1,x_2,x_3)A(x_1,x_2,x_3)^T$ 经正交变换化为标准形 $3y_1^2+5y_2^2$，则 $|A|=$ ______。`,
        options: [],
        answer: String.raw`$0$`,
        explain: String.raw`<p>正交变换 $x=Qy$ 下 $Q^TAQ=Q^{-1}AQ=\Lambda$，所以标准形 $3y_1^2+5y_2^2$ 的系数就是 $A$ 的全部特征值：$\lambda_1=3,\ \lambda_2=5,\ \lambda_3=0$（缺 $y_3^2$ 项说明有特征值 $0$）。</p><p>故 $|A|=\lambda_1\lambda_2\lambda_3=3\times 5\times 0=0$。</p>`
      },

      /* ==================== 三、选择题（15 题，每题 2 分） ==================== */
      {
        id: 'practice-3-1', no: '三.1', type: 'single', chapter: 'ch02', points: 2,
        stem: String.raw`已知方阵 $A$ 满足 $A^2-A-2E=O$，则 $(A-E)^{-1}=$（　）。`,
        options: [
          String.raw`$-\dfrac{1}{2}A$`,
          String.raw`$\dfrac{1}{2}A$`,
          String.raw`$A+E$`,
          String.raw`$A-2E$`
        ],
        answer: String.raw`B`,
        explain: String.raw`<p>由 $A^2-A-2E=O$ 得 $A^2-A=2E$，即 $A(A-E)=2E$。两边除以 $2$ 并注意矩阵与自身多项式可交换：</p><p>$$(A-E)\cdot\frac{1}{2}A=\frac{1}{2}(A^2-A)=\frac{1}{2}\cdot 2E=E.$$</p><p>所以 $(A-E)^{-1}=\dfrac{1}{2}A$，选 B。</p>`
      },
      {
        id: 'practice-3-2', no: '三.2', type: 'single', chapter: 'ch02', points: 2,
        stem: String.raw`设矩阵 $A=\begin{pmatrix}1&0&0\\0&2&5\\0&1&3\end{pmatrix}$，则 $A^{-1}$ 为（　）。`,
        options: [
          String.raw`$\begin{pmatrix}1&0&0\\0&-3&5\\0&1&-2\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}1&0&0\\0&3&5\\0&1&2\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}1&0&0\\0&2&-5\\0&-1&3\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}1&0&0\\0&3&-5\\0&-1&2\end{pmatrix}$`
        ],
        answer: String.raw`D`,
        explain: String.raw`<p>$A$ 是分块对角矩阵 $\mathrm{diag}\left(1,\ B\right)$，其中 $B=\begin{pmatrix}2&5\\1&3\end{pmatrix}$。二阶矩阵求逆口诀“主对调、副变号、除以行列式”：$|B|=2\times 3-5\times 1=1$，</p><p>$$B^{-1}=\begin{pmatrix}3&-5\\-1&2\end{pmatrix}.$$</p><p>故 $A^{-1}=\begin{pmatrix}1&0&0\\0&3&-5\\0&-1&2\end{pmatrix}$，选 D。</p>`
      },
      {
        id: 'practice-3-3', no: '三.3', type: 'single', chapter: 'ch03', points: 2,
        stem: String.raw`已知 $A$ 是一个 $3\times 4$ 矩阵，下列命题中正确的是（　）。`,
        options: [
          String.raw`若矩阵 $A$ 中所有 $3$ 阶子式都为 $0$，则 $r(A)=2$`,
          String.raw`若 $A$ 中存在 $2$ 阶子式不为 $0$，则 $r(A)=2$`,
          String.raw`若 $r(A)=2$，则 $A$ 中所有 $3$ 阶子式都为 $0$`,
          String.raw`若 $r(A)=2$，则 $A$ 中所有 $2$ 阶子式都不为 $0$`
        ],
        answer: String.raw`C`,
        explain: String.raw`<p>秩 $r(A)$ 是非零子式的最高阶数。</p><p>A 错：所有 $3$ 阶子式为 $0$ 只能得 $r(A)\leq 2$，可能等于 $0$ 或 $1$；B 错：存在 $2$ 阶非零子式只能得 $r(A)\ge 2$，也可能等于 $3$；</p><p>C 正确：$r(A)=2$ 说明没有 $3$ 阶非零子式，故所有 $3$ 阶子式全为 $0$；D 错：$r(A)=2$ 只保证至少有一个 $2$ 阶子式非零，不可能所有 $2$ 阶子式都非零（否则秩至少 $3$）。选 C。</p>`
      },
      {
        id: 'practice-3-4', no: '三.4', type: 'single', chapter: 'ch04', points: 2,
        stem: String.raw`下列命题正确的是（　）。`,
        options: [
          String.raw`若向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性相关，则 $\alpha_1$ 一定可由 $\alpha_2,\alpha_3$ 线性表示`,
          String.raw`若向量组 $\alpha_1,\alpha_2$ 线性无关，则 $\alpha_1,\alpha_2,\alpha_3$ 线性无关`,
          String.raw`若向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性相关，则 $\alpha_1,\alpha_2$ 线性相关`,
          String.raw`若向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，则其中任意一个向量均不可由其余向量线性表示`
        ],
        answer: String.raw`D`,
        explain: String.raw`<p>A 错：线性相关只能说明至少有一个向量可由其余向量表示，不一定是 $\alpha_1$；B 错：无关组添加向量后可能变成相关（如 $\alpha_3=\alpha_1+\alpha_2$）；C 错：整体相关不代表部分相关（如 $\alpha_1=(1,0),\alpha_2=(0,1),\alpha_3=\alpha_1+\alpha_2$ 整体相关，但 $\alpha_1,\alpha_2$ 无关）。</p><p>D 正确：若某个向量可由其余向量线性表示，则整个向量组必线性相关，与线性无关矛盾。选 D。</p>`
      },
      {
        id: 'practice-3-5', no: '三.5', type: 'single', chapter: 'ch05', points: 2,
        stem: String.raw`设 $A$ 是 $3$ 阶方阵，$P=(\alpha_1,\alpha_2,\alpha_3)$ 为可逆矩阵，且 $P^{-1}AP=\begin{pmatrix}1&&\\&1&\\&&2\end{pmatrix}$，令 $Q=(2\alpha_3,\alpha_1,\alpha_2)$，则 $Q^{-1}AQ=$（　）。`,
        options: [
          String.raw`$\begin{pmatrix}2&&\\&1&\\&&1\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}4&&\\&1&\\&&1\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}1&&\\&1&\\&&2\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}2&&\\&1&\\&&2\end{pmatrix}$`
        ],
        answer: String.raw`A`,
        explain: String.raw`<p>由 $P^{-1}AP=\mathrm{diag}(1,1,2)$ 得 $AP=P\,\mathrm{diag}(1,1,2)$，按列看即</p><p>$$A\alpha_1=\alpha_1,\quad A\alpha_2=\alpha_2,\quad A\alpha_3=2\alpha_3.$$</p><p>对 $Q=(2\alpha_3,\alpha_1,\alpha_2)$ 逐列作用 $A$：</p><p>$$A(2\alpha_3)=2A\alpha_3=4\alpha_3=2\cdot(2\alpha_3),\quad A\alpha_1=1\cdot\alpha_1,\quad A\alpha_2=1\cdot\alpha_2.$$</p><p>所以 $AQ=Q\,\mathrm{diag}(2,1,1)$，即 $Q^{-1}AQ=\mathrm{diag}(2,1,1)$，选 A。</p>`
      },
      {
        id: 'practice-3-6', no: '三.6', type: 'single', chapter: 'ch02', points: 2,
        stem: String.raw`设 $A,B$ 为 $n$ 阶方阵，则下列结论成立的是（　）。`,
        options: [
          String.raw`$|AB|=|BA|$`,
          String.raw`$AB=BA$`,
          String.raw`$|A+B|=|A|+|B|$`,
          String.raw`$(A+B)^{-1}=A^{-1}+B^{-1}$`
        ],
        answer: String.raw`A`,
        explain: String.raw`<p>A 正确：$|AB|=|A||B|=|B||A|=|BA|$。B 错：矩阵乘法一般不可交换；C 错：行列式对加法不成立（行列式不是线性函数）；D 错：和的逆没有这种分配律。选 A。</p>`
      },
      {
        id: 'practice-3-7', no: '三.7', type: 'single', chapter: 'ch02', points: 2,
        stem: String.raw`设 $n$ 阶方阵 $A,B,C$ 满足 $AB=BC=CA=E$，则 $A^2+B^2+C^2=$（　）。`,
        options: [
          String.raw`$3E$`,
          String.raw`$2E$`,
          String.raw`$E$`,
          String.raw`$O$`
        ],
        answer: String.raw`A`,
        explain: String.raw`<p>由 $AB=E$ 知 $B=A^{-1}$；由 $BC=E$ 知 $C=B^{-1}=(A^{-1})^{-1}=A$。所以 $A=C$。再由 $CA=E$ 得 $A^2=E$，从而 $B=A^{-1}=A$，即 $A=B=C$ 且 $A^2=B^2=C^2=E$。</p><p>故 $A^2+B^2+C^2=3E$，选 A。</p>`
      },
      {
        id: 'practice-3-8', no: '三.8', type: 'single', chapter: 'ch04', points: 2,
        stem: String.raw`设向量组 $\alpha_1,\alpha_2,\alpha_3,\beta$ 线性相关，向量组 $\alpha_2,\alpha_3,\alpha_4,\beta$ 线性无关，则（　）。`,
        options: [
          String.raw`$\beta$ 能由向量组 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 线性表示`,
          String.raw`$\alpha_1$ 能由向量组 $\alpha_2,\alpha_3,\alpha_4,\beta$ 线性表示`,
          String.raw`向量组 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 线性相关`,
          String.raw`向量组 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 线性无关`
        ],
        answer: String.raw`B`,
        explain: String.raw`<p>因为 $\alpha_2,\alpha_3,\alpha_4,\beta$ 线性无关，它的部分组 $\alpha_2,\alpha_3,\beta$ 也线性无关。</p><p>又 $\alpha_1,\alpha_2,\alpha_3,\beta$ 线性相关，且 $\alpha_2,\alpha_3,\beta$ 线性无关，所以线性相关的组合中 $\alpha_1$ 的系数必不为 $0$，从而 $\alpha_1$ 可由 $\alpha_2,\alpha_3,\beta$ 线性表示，当然也可由 $\alpha_2,\alpha_3,\alpha_4,\beta$ 线性表示。选 B。</p>`
      },
      {
        id: 'practice-3-9', no: '三.9', type: 'single', chapter: 'ch05', points: 2,
        stem: String.raw`设矩阵 $A=\begin{pmatrix}0&2&-3\\-1&3&-3\\1&-2&a\end{pmatrix}$ 相似于矩阵 $B=\begin{pmatrix}1&-2&0\\0&b&0\\0&3&1\end{pmatrix}$，则（　）。`,
        options: [
          String.raw`$a=3,\ b=4$`,
          String.raw`$a=4,\ b=5$`,
          String.raw`$a=1,\ b=2$`,
          String.raw`$a=0,\ b=1$`
        ],
        answer: String.raw`B`,
        explain: String.raw`<p>相似矩阵的迹与行列式相等。</p><p>迹相等：$\mathrm{tr}(A)=0+3+a=a+3$，$\mathrm{tr}(B)=1+b+1=b+2$，故 $b=a+1$。</p><p>行列式相等：$B$ 是下三角分块形式，$|B|=1\cdot b\cdot 1=b$。对 $|A|$ 作 $r_3+r_2$：</p><p>$$|A|=\begin{vmatrix}0&2&-3\\-1&3&-3\\1&-2&a\end{vmatrix}\overset{r_3+r_2}{=}\begin{vmatrix}0&2&-3\\-1&3&-3\\0&1&a-3\end{vmatrix}=2(a-3)+3=2a-3.$$</p><p>由 $2a-3=b=a+1$ 得 $a=4,\ b=5$，选 B。</p>`
      },
      {
        id: 'practice-3-10', no: '三.10', type: 'single', chapter: 'ch05', points: 2,
        stem: String.raw`关于 $n$ 阶方阵 $A$ 和 $B$，下列结论正确的是（　）。`,
        options: [
          String.raw`若 $A$ 和 $B$ 等价，则 $A$ 和 $B$ 相似`,
          String.raw`若 $A$ 和 $B$ 相似，则 $A$ 和 $B$ 等价`,
          String.raw`若 $A$ 和 $B$ 合同，则 $A$ 和 $B$ 相似`,
          String.raw`若 $A$ 和 $B$ 相似，则 $A$ 和 $B$ 合同`
        ],
        answer: String.raw`B`,
        explain: String.raw`<p>相似 $A\sim B$ 即存在可逆 $P$ 使 $P^{-1}AP=B$；等价 $A\cong B$ 即存在可逆 $P,Q$ 使 $PAQ=B$（同秩）。</p><p>相似 $\implies$ 秩相同 $\implies$ 等价，所以 B 正确。反之等价不一定相似（A 错）；合同只看正负惯性指数，不一定相似（C 错）；一般方阵相似也不一定合同（D 错，只有实对称矩阵相似才必合同）。选 B。</p>`
      },
      {
        id: 'practice-3-11', no: '三.11', type: 'single', chapter: 'ch01', points: 2,
        stem: String.raw`若 $\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}=m$，则 $\begin{vmatrix}a_1&2c_1-5b_1&3b_1\\a_2&2c_2-5b_2&3b_2\\a_3&2c_3-5b_3&3b_3\end{vmatrix}=$（　）。`,
        options: [
          String.raw`$30m$`,
          String.raw`$-15m$`,
          String.raw`$6m$`,
          String.raw`$-6m$`
        ],
        answer: String.raw`D`,
        explain: String.raw`<p>把新行列式按列记为 $D'=\det(a,\ 2c-5b,\ 3b)$，其中 $a,b,c$ 分别是原行列式的第 $1,2,3$ 列。</p><p>第 $2$ 列减去第 $3$ 列的适当倍数不改变行列式：第 $2$ 列 $2c-5b$ 加上 $5b$ 得 $2c$。再分别从第 $2$ 列提出 $2$、从第 $3$ 列提出 $3$：</p><p>$$D'=3\det(a,2c-5b,b)=3\det(a,2c,b)=6\det(a,c,b).$$</p><p>交换 $b,c$ 两列变号：$\det(a,c,b)=-\det(a,b,c)=-m$。故 $D'=6(-m)=-6m$，选 D。</p>`
      },
      {
        id: 'practice-3-12', no: '三.12', type: 'single', chapter: 'ch02', points: 2,
        stem: String.raw`矩阵 $A,B,A+B$ 和 $A^{-1}+B^{-1}$ 均为可逆矩阵，则 $(A^{-1}+B^{-1})^{-1}=$（　）。`,
        options: [
          String.raw`$A^{-1}+B^{-1}$`,
          String.raw`$A+B$`,
          String.raw`$A(A+B)^{-1}B$`,
          String.raw`$(A+B)^{-1}$`
        ],
        answer: String.raw`C`,
        explain: String.raw`<p>注意 $A^{-1}+B^{-1}=A^{-1}(A+B)B^{-1}$（右边展开：$A^{-1}AB^{-1}+A^{-1}BB^{-1}=B^{-1}+A^{-1}$，与左边相等）。所以</p><p>$$(A^{-1}+B^{-1})^{-1}=\big(A^{-1}(A+B)B^{-1}\big)^{-1}=B(A+B)^{-1}A.$$</p><p>又验证选项 C：$(A^{-1}+B^{-1})\cdot A(A+B)^{-1}B=(E+B^{-1}A)(A+B)^{-1}B=B^{-1}(B+A)(A+B)^{-1}B=E$，故 $(A^{-1}+B^{-1})^{-1}=A(A+B)^{-1}B$。选 C。</p>`
      },
      {
        id: 'practice-3-13', no: '三.13', type: 'single', chapter: 'ch04', points: 2,
        stem: String.raw`向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 的秩不为 $0$ 的充要条件是（　）。`,
        options: [
          String.raw`该向量组中至少有一个非零向量`,
          String.raw`该向量组中的向量全都是非零向量`,
          String.raw`该向量组线性无关`,
          String.raw`该向量组线性相关`
        ],
        answer: String.raw`A`,
        explain: String.raw`<p>向量组的秩等于其极大线性无关组所含向量个数。秩不为 $0$ 当且仅当至少存在一个非零向量（一个非零向量本身线性无关，秩至少为 $1$）；若全为零向量则秩为 $0$。故选 A。B 是充分不必要，C、D 与秩是否为零无关。</p>`
      },
      {
        id: 'practice-3-14', no: '三.14', type: 'single', chapter: 'ch05', points: 2,
        stem: String.raw`$\xi_1,\xi_2$ 分别为 $n$ 阶方阵 $A$ 对应于特征值 $\lambda_1,\lambda_2$ 的特征向量，则（　）。`,
        options: [
          String.raw`当 $\lambda_1=\lambda_2$ 时，$\xi_1,\xi_2$ 一定成比例`,
          String.raw`当 $\lambda_1=\lambda_2$ 时，$\xi_1,\xi_2$ 一定不成比例`,
          String.raw`当 $\lambda_1\neq\lambda_2$ 时，$\xi_1,\xi_2$ 一定成比例`,
          String.raw`当 $\lambda_1\neq\lambda_2$ 时，$\xi_1,\xi_2$ 一定不成比例`
        ],
        answer: String.raw`D`,
        explain: String.raw`<p>不同特征值对应的特征向量线性无关；两个向量线性无关就是<strong>不成比例</strong>，所以 $\lambda_1\neq\lambda_2$ 时 $\xi_1,\xi_2$ 一定不成比例，D 正确、C 错误。同一特征值的特征向量可以成比例也可以不成比例（如二重根有两个线性无关特征向量），所以 A、B 都不一定。选 D。</p>`
      },
      {
        id: 'practice-3-15', no: '三.15', type: 'single', chapter: 'ch04', points: 2,
        stem: String.raw`设 $A$ 为 $m\times n$ 矩阵，齐次线性方程组 $Ax=0$ 仅有零解，则下列选项正确的是（　）。`,
        options: [
          String.raw`$A$ 的列向量组线性无关`,
          String.raw`$A$ 的列向量组线性相关`,
          String.raw`$A$ 的行向量组线性无关`,
          String.raw`$A$ 的行向量组线性相关`
        ],
        answer: String.raw`A`,
        explain: String.raw`<p>把 $A$ 按列分块为 $A=(\alpha_1,\dots,\alpha_n)$，则 $Ax=x_1\alpha_1+\dots+x_n\alpha_n$。$Ax=0$ 仅有零解 $x=0$，等价于列向量组 $\alpha_1,\dots,\alpha_n$ 线性无关（此时 $r(A)=n\leq m$）。行向量组是否无关不能确定，故选 A。</p>`
      },

      /* ==================== 四、计算题（18 题，每题 10 分） ==================== */
      {
        id: 'practice-4-1', no: '四.1', type: 'calc', chapter: 'ch01', points: 10,
        stem: String.raw`计算行列式 $D=\begin{vmatrix}2021&1&2&3\\1&-1&-2&-3\\2&1&1&5\\3&2&9&-3\end{vmatrix}$。`,
        options: [],
        answer: String.raw`$D=2022$`,
        explain: String.raw`<p>观察第 $2$ 行 $(1,-1,-2,-3)$，它与第 $1$ 行后三个数正好互为相反数。作 $r_1\leftarrow r_1+r_2$，行列式值不变：</p><p>$$D=\begin{vmatrix}2022&0&0&0\\1&-1&-2&-3\\2&1&1&5\\3&2&9&-3\end{vmatrix}=2022\begin{vmatrix}-1&-2&-3\\1&1&5\\2&9&-3\end{vmatrix}.$$</p><p>对三阶行列式作 $r_2+r_1$、$r_3+2r_1$：</p><p>$$\begin{vmatrix}-1&-2&-3\\0&-1&2\\0&5&-9\end{vmatrix}=(-1)\begin{vmatrix}-1&2\\5&-9\end{vmatrix}=(-1)\big[(-1)(-9)-2\times 5\big]=(-1)(9-10)=1.$$</p><p>所以 $D=2022\times 1=2022$。</p>`
      },
      {
        id: 'practice-4-2', no: '四.2', type: 'calc', chapter: 'ch03', points: 10,
        stem: String.raw`讨论矩阵 $A=\begin{pmatrix}1&1&2&3&1\\1&3&6&1&3\\3&-1&p&15&3\\1&-5&-10&12&t\end{pmatrix}$ 的秩。`,
        options: [],
        answer: String.raw`当 $p\neq -2$ 时，$r(A)=4$；当 $p=-2$ 且 $t\neq 1$ 时，$r(A)=4$；当 $p=-2$ 且 $t=1$ 时，$r(A)=3$。`,
        explain: String.raw`<p>只作初等行变换：$r_2-r_1$，再将其乘 $\dfrac12$；$r_3-3r_1$ 后加上 $4$ 倍新第 $2$ 行；$r_4-r_1$ 后加上 $6$ 倍新第 $2$ 行，得</p><p>$$A\to\begin{pmatrix}1&1&2&3&1\\0&1&2&-1&1\\0&0&p+2&2&4\\0&0&0&3&t+5\end{pmatrix}.$$</p><p>（1）若 $p+2\neq 0$，即 $p\neq -2$，第 $1,2,3,4$ 行前四列构成上三角且对角元 $1,1,p+2,3$ 均非零，故 $r(A)=4$。</p><p>（2）若 $p=-2$，第 $3$ 行为 $(0,0,0,2,4)$，化为 $(0,0,0,1,2)$；第 $4$ 行 $(0,0,0,3,t+5)$ 减去 $3$ 倍第 $3$ 行得 $(0,0,0,0,t-1)$。此时：</p><p>当 $t\neq 1$ 时，$t-1\neq 0$，$r(A)=4$；当 $t=1$ 时，最后一行全为 $0$，$r(A)=3$。</p><p>综上：$p\neq -2$ 时 $r(A)=4$；$p=-2$ 且 $t\neq 1$ 时 $r(A)=4$；$p=-2$ 且 $t=1$ 时 $r(A)=3$。</p>`
      },
      {
        id: 'practice-4-3', no: '四.3', type: 'calc', chapter: 'ch04', points: 10,
        stem: String.raw`求向量组 $\alpha_1=\begin{pmatrix}1\\0\\4\end{pmatrix},\ \alpha_2=\begin{pmatrix}2\\1\\-5\end{pmatrix},\ \alpha_3=\begin{pmatrix}3\\1\\-1\end{pmatrix},\ \alpha_4=\begin{pmatrix}1\\1\\-9\end{pmatrix}$ 的秩和一个极大线性无关组，并用所求的极大无关组表示其余向量。`,
        options: [],
        answer: String.raw`秩为 $2$；$\alpha_1,\alpha_2$ 是一个极大线性无关组，且 $\alpha_3=\alpha_1+\alpha_2,\ \alpha_4=-\alpha_1+\alpha_2$。`,
        explain: String.raw`<p>把向量按列拼成矩阵并作初等行变换：</p><p>$$(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=\begin{pmatrix}1&2&3&1\\0&1&1&1\\4&-5&-1&-9\end{pmatrix}\to\begin{pmatrix}1&2&3&1\\0&1&1&1\\0&-13&-13&-13\end{pmatrix}\to\begin{pmatrix}1&0&1&-1\\0&1&1&1\\0&0&0&0\end{pmatrix}.$$</p><p>行最简形非零行数为 $2$，故向量组的秩为 $2$。主元所在列为第 $1,2$ 列，所以 $\alpha_1,\alpha_2$ 是一个极大线性无关组。</p><p>由行最简形第 $3$ 列 $=$ 第 $1$ 列 $+$ 第 $2$ 列，第 $4$ 列 $=$ $-$第 $1$ 列 $+$ 第 $2$ 列，得</p><p>$$\alpha_3=\alpha_1+\alpha_2,\qquad \alpha_4=-\alpha_1+\alpha_2.$$</p><p>（也可取 $\alpha_1,\alpha_4$ 为极大无关组，此时 $\alpha_2=\alpha_1+\alpha_4,\ \alpha_3=2\alpha_1+\alpha_4$。）</p>`
      },
      {
        id: 'practice-4-4', no: '四.4', type: 'calc', chapter: 'ch04', points: 10,
        stem: String.raw`求非齐次线性方程组 $\begin{cases}x_1+x_2-3x_3-x_4=1\\3x_1+4x_2-4x_3-2x_4=4\\2x_1+3x_2-x_3-x_4=3\end{cases}$ 的通解。`,
        options: [],
        answer: String.raw`通解为 $\begin{pmatrix}x_1\\x_2\\x_3\\x_4\end{pmatrix}=\begin{pmatrix}0\\1\\0\\0\end{pmatrix}+k_1\begin{pmatrix}8\\-5\\1\\0\end{pmatrix}+k_2\begin{pmatrix}2\\-1\\0\\1\end{pmatrix}$（$k_1,k_2$ 为任意常数）。`,
        explain: String.raw`<p>写出增广矩阵并作初等行变换：</p><p>$$\tilde A=\left(\begin{array}{cccc|c}1&1&-3&-1&1\\3&4&-4&-2&4\\2&3&-1&-1&3\end{array}\right)\to\left(\begin{array}{cccc|c}1&1&-3&-1&1\\0&1&5&1&1\\0&1&5&1&1\end{array}\right)\to\left(\begin{array}{cccc|c}1&0&-8&-2&0\\0&1&5&1&1\\0&0&0&0&0\end{array}\right).$$</p><p>所以 $r(A)=r(\tilde A)=2\lt 4$，方程组有无穷多解，同解方程组为</p><p>$$\begin{cases}x_1-8x_3-2x_4=0,\\x_2+5x_3+x_4=1.\end{cases}$$</p><p>取自由未知量 $x_3=k_1,\ x_4=k_2$，得</p><p>$$\begin{cases}x_1=8k_1+2k_2,\\x_2=1-5k_1-k_2,\\x_3=k_1,\\x_4=k_2.\end{cases}$$</p><p>写成向量形式：$\eta=(0,1,0,0)^T+k_1(8,-5,1,0)^T+k_2(2,-1,0,1)^T$（$k_1,k_2$ 为任意常数）。</p>`
      },
      {
        id: 'practice-4-5', no: '四.5', type: 'calc', chapter: 'ch06', points: 10,
        stem: String.raw`用正交变换 $x=Qy$ 化二次型 $f(x_1,x_2,x_3)=2x_1^2+2x_2^2+3x_3^2+2x_1x_2$ 为标准形，写出相应的正交变换及所化成的标准形。`,
        options: [],
        answer: String.raw`$Q=\begin{pmatrix}\frac{\sqrt2}{2}&0&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\\0&1&0\end{pmatrix}$，经 $x=Qy$ 化为 $f=3y_1^2+3y_2^2+y_3^2$。`,
        explain: String.raw`<p>第 1 步：写实对称矩阵（交叉项 $2x_1x_2$ 除以 $2$ 得 $1$）：</p><p>$$A=\begin{pmatrix}2&1&0\\1&2&0\\0&0&3\end{pmatrix}.$$</p><p>第 2 步：求特征值。</p><p>$$|\lambda E-A|=\begin{vmatrix}\lambda-2&-1&0\\-1&\lambda-2&0\\0&0&\lambda-3\end{vmatrix}=(\lambda-3)\big[(\lambda-2)^2-1\big]=(\lambda-3)^2(\lambda-1)=0,$$</p><p>得 $\lambda_1=\lambda_2=3,\ \lambda_3=1$。</p><p>第 3 步：求特征向量。对 $\lambda=3$，解 $(3E-A)x=0$，即 $\begin{pmatrix}1&-1&0\\-1&1&0\\0&0&0\end{pmatrix}x=0$，得 $x_1=x_2$，$x_3$ 自由，基础解系 $\xi_1=(1,1,0)^T,\ \xi_2=(0,0,1)^T$；二者内积为 $0$，已正交。对 $\lambda=1$，解 $(E-A)x=0$，即 $\begin{pmatrix}-1&-1&0\\-1&-1&0\\0&0&-2\end{pmatrix}x=0$，得 $x_1=-x_2,\ x_3=0$，取 $\xi_3=(-1,1,0)^T$。不同特征值对应的特征向量自动正交，验证 $[\xi_1,\xi_3]=-1+1=0$，$[\xi_2,\xi_3]=0$。</p><p>第 4 步：单位化。$\|\xi_1\|=\sqrt2,\ \|\xi_2\|=1,\ \|\xi_3\|=\sqrt2$，故</p><p>$$\gamma_1=\begin{pmatrix}\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}\\0\end{pmatrix},\quad \gamma_2=\begin{pmatrix}0\\0\\1\end{pmatrix},\quad \gamma_3=\begin{pmatrix}-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}\\0\end{pmatrix}.$$</p><p>第 5 步：按特征值 $3,3,1$ 的顺序拼成正交矩阵 $Q=(\gamma_1,\gamma_2,\gamma_3)$，即</p><p>$$Q=\begin{pmatrix}\frac{\sqrt2}{2}&0&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\\0&1&0\end{pmatrix}.$$</p><p>经正交变换 $x=Qy$，原二次型化为标准形 $f=3y_1^2+3y_2^2+y_3^2$。</p>`
      },
      {
        id: 'practice-4-6', no: '四.6', type: 'calc', chapter: 'ch01', points: 10,
        stem: String.raw`求行列式 $D=\begin{vmatrix}3&-5&2&1\\1&1&0&-5\\-1&3&1&3\\2&-4&-1&-3\end{vmatrix}$。`,
        options: [],
        answer: String.raw`$D=40$`,
        explain: String.raw`<p>利用第 $2$ 行的 $1$ 造零：作列变换 $c_2-c_1$、$c_4+5c_1$，得</p><p>$$D=\begin{vmatrix}3&-8&2&16\\1&0&0&0\\-1&4&1&-2\\2&-6&-1&7\end{vmatrix}.$$</p><p>按第 $2$ 行展开（元素 $1$ 位于 $(2,1)$，符号 $(-1)^{2+1}=-1$）：</p><p>$$D=-\begin{vmatrix}-8&2&16\\4&1&-2\\-6&-1&7\end{vmatrix}.$$</p><p>再作列变换 $c_1-4c_2$、$c_3+2c_2$（以第 $2$ 列的 $1$ 造零）：</p><p>$$D=-\begin{vmatrix}-16&0&20\\4&1&-2\\-2&0&5\end{vmatrix}.$$</p><p>按第 $2$ 列展开（$1$ 位于 $(2,2)$，符号 $+1$）：</p><p>$$D=-\begin{vmatrix}-16&20\\-2&5\end{vmatrix}=-\big[(-16)\times 5-20\times(-2)\big]=-(-80+40)=40.$$</p>`
      },
      {
        id: 'practice-4-7', no: '四.7', type: 'calc', chapter: 'ch02', points: 10,
        stem: String.raw`求矩阵 $A=\begin{pmatrix}2&1&-3\\1&2&-2\\-1&3&2\end{pmatrix}$ 的逆矩阵。`,
        options: [],
        answer: String.raw`$A^{-1}=\begin{pmatrix}2&-\frac{11}{5}&\frac{4}{5}\\0&\frac{1}{5}&\frac{1}{5}\\1&-\frac{7}{5}&\frac{3}{5}\end{pmatrix}$`,
        explain: String.raw`<p>先算行列式：按第 $1$ 行展开，</p><p>$$|A|=2\begin{vmatrix}2&-2\\3&2\end{vmatrix}-1\begin{vmatrix}1&-2\\-1&2\end{vmatrix}+(-3)\begin{vmatrix}1&2\\-1&3\end{vmatrix}=2\times 10-0-3\times 5=5\neq 0,$$</p><p>故 $A$ 可逆。求各元素的代数余子式并转置得伴随矩阵</p><p>$$A^*=\begin{pmatrix}10&-11&4\\0&1&1\\5&-7&3\end{pmatrix}.$$</p><p>于是</p><p>$$A^{-1}=\frac{1}{|A|}A^*=\frac{1}{5}\begin{pmatrix}10&-11&4\\0&1&1\\5&-7&3\end{pmatrix}=\begin{pmatrix}2&-\frac{11}{5}&\frac{4}{5}\\0&\frac{1}{5}&\frac{1}{5}\\1&-\frac{7}{5}&\frac{3}{5}\end{pmatrix}.$$</p><p>（也可对 $(A\mid E)$ 作初等行变换化为 $(E\mid A^{-1})$ 得到同一结果。）</p><p><strong>勘误说明：</strong>参考答案方法二把 $A^{-1}$ 第一行第二列误印为 $-\dfrac15$，正确值是 $-\dfrac{11}{5}$；代回验证 $AA^{-1}=E$ 可确认本答案无误。</p>`
      },
      {
        id: 'practice-4-8', no: '四.8', type: 'calc', chapter: 'ch04', points: 10,
        stem: String.raw`求向量组 $\alpha_1=\begin{pmatrix}1\\-1\\0\\0\end{pmatrix},\ \alpha_2=\begin{pmatrix}-1\\2\\1\\-1\end{pmatrix},\ \alpha_3=\begin{pmatrix}0\\1\\1\\-1\end{pmatrix},\ \alpha_4=\begin{pmatrix}-1\\3\\2\\1\end{pmatrix},\ \alpha_5=\begin{pmatrix}-2\\6\\4\\1\end{pmatrix}$ 的一个极大线性无关组，并用该极大线性无关组表示剩余的向量。`,
        options: [],
        answer: String.raw`秩为 $3$，$\alpha_1,\alpha_2,\alpha_4$ 是一个极大线性无关组；$\alpha_3=\alpha_1+\alpha_2$，$\alpha_5=\frac13\alpha_1+\frac23\alpha_2+\frac53\alpha_4$。`,
        explain: String.raw`<p>把五个向量按列拼成矩阵并作初等行变换：</p><p>$$(\alpha_1,\alpha_2,\alpha_3,\alpha_4,\alpha_5)=\begin{pmatrix}1&-1&0&-1&-2\\-1&2&1&3&6\\0&1&1&2&4\\0&-1&-1&1&1\end{pmatrix}\to\begin{pmatrix}1&-1&0&-1&-2\\0&1&1&2&4\\0&1&1&2&4\\0&-1&-1&1&1\end{pmatrix}$$</p><p>$$\to\begin{pmatrix}1&-1&0&-1&-2\\0&1&1&2&4\\0&0&0&0&0\\0&0&0&3&5\end{pmatrix}\to\begin{pmatrix}1&0&1&0&\frac13\\0&1&1&0&\frac23\\0&0&0&1&\frac53\\0&0&0&0&0\end{pmatrix}.$$</p><p>行最简形有 $3$ 个非零行，故秩为 $3$；主元列为第 $1,2,4$ 列，所以 $\alpha_1,\alpha_2,\alpha_4$ 是一个极大线性无关组。</p><p>看第 $3$ 列：$1\cdot$第 $1$ 列 $+1\cdot$第 $2$ 列，得 $\alpha_3=\alpha_1+\alpha_2$（$\alpha_4$ 系数为 $0$）。</p><p>看第 $5$ 列：$\frac13\cdot$第 $1$ 列 $+\frac23\cdot$第 $2$ 列 $+\frac53\cdot$第 $4$ 列，得</p><p>$$\alpha_5=\frac13\alpha_1+\frac23\alpha_2+\frac53\alpha_4.$$</p>`
      },
      {
        id: 'practice-4-9', no: '四.9', type: 'calc', chapter: 'ch06', points: 10,
        stem: String.raw`求一个正交变换 $x=Qy$，把二次型 $f(x_1,x_2,x_3)=2x_1^2+2x_2^2+x_3^2+2x_1x_2+4x_1x_3+4x_2x_3$ 化为标准形。`,
        options: [],
        answer: String.raw`$Q=\begin{pmatrix}-\frac{\sqrt2}{2}&-\frac{\sqrt6}{6}&\frac{\sqrt3}{3}\\\frac{\sqrt2}{2}&-\frac{\sqrt6}{6}&\frac{\sqrt3}{3}\\0&\frac{\sqrt6}{3}&\frac{\sqrt3}{3}\end{pmatrix}$，经 $x=Qy$ 化为 $f=y_1^2-y_2^2+5y_3^2$。`,
        explain: String.raw`<p>第 1 步：写实对称矩阵（交叉项系数均除以 $2$）：</p><p>$$A=\begin{pmatrix}2&1&2\\1&2&2\\2&2&1\end{pmatrix}.$$</p><p>第 2 步：求特征值。</p><p>$$|\lambda E-A|=\begin{vmatrix}\lambda-2&-1&-2\\-1&\lambda-2&-2\\-2&-2&\lambda-1\end{vmatrix}=(\lambda-1)(\lambda+1)(\lambda-5)=0,$$</p><p>得 $\lambda_1=1,\ \lambda_2=-1,\ \lambda_3=5$（查迹 $1-1+5=5=2+2+1$，通过）。</p><p>第 3 步：求特征向量并单位化。</p><p>对 $\lambda_1=1$：解 $(E-A)x=0$，得基础解系 $\xi_1=(-1,1,0)^T$，$\|\xi_1\|=\sqrt2$，</p><p>$$\eta_1=\left(-\frac{\sqrt2}{2},\frac{\sqrt2}{2},0\right)^T.$$</p><p>对 $\lambda_2=-1$：解 $(-E-A)x=0$，得基础解系 $\xi_2=(-1,-1,2)^T$（取整数），$\|\xi_2\|=\sqrt6$，</p><p>$$\eta_2=\left(-\frac{\sqrt6}{6},-\frac{\sqrt6}{6},\frac{\sqrt6}{3}\right)^T.$$</p><p>对 $\lambda_3=5$：解 $(5E-A)x=0$，得基础解系 $\xi_3=(1,1,1)^T$，$\|\xi_3\|=\sqrt3$，</p><p>$$\eta_3=\left(\frac{\sqrt3}{3},\frac{\sqrt3}{3},\frac{\sqrt3}{3}\right)^T.$$</p><p>由于特征值互不相同，实对称矩阵的特征向量已两两正交，只需单位化。</p><p>第 4 步：按特征值 $1,-1,5$ 的顺序拼正交矩阵</p><p>$$Q=(\eta_1,\eta_2,\eta_3)=\begin{pmatrix}-\frac{\sqrt2}{2}&-\frac{\sqrt6}{6}&\frac{\sqrt3}{3}\\\frac{\sqrt2}{2}&-\frac{\sqrt6}{6}&\frac{\sqrt3}{3}\\0&\frac{\sqrt6}{3}&\frac{\sqrt3}{3}\end{pmatrix}.$$</p><p>故正交变换 $x=Qy$ 将二次型化为标准形 $f=y_1^2-y_2^2+5y_3^2$。</p>`
      },
      {
        id: 'practice-4-10', no: '四.10', type: 'calc', chapter: 'ch04', points: 10,
        stem: String.raw`求非齐次线性方程组 $\begin{cases}x_1+x_2+x_3+x_4=3\\x_1+2x_2+x_3-x_4=2\\2x_1+x_2+x_3+x_4=1\end{cases}$ 的通解。`,
        options: [],
        answer: String.raw`通解为 $\begin{pmatrix}x_1\\x_2\\x_3\\x_4\end{pmatrix}=\begin{pmatrix}-2\\-1\\6\\0\end{pmatrix}+k\begin{pmatrix}0\\2\\-3\\1\end{pmatrix}$（$k$ 为任意常数）。`,
        explain: String.raw`<p>写出增广矩阵并化行最简形：</p><p>$$\tilde A=\left(\begin{array}{cccc|c}1&1&1&1&3\\1&2&1&-1&2\\2&1&1&1&1\end{array}\right)\to\left(\begin{array}{cccc|c}1&1&1&1&3\\0&1&0&-2&-1\\0&-1&-1&-1&-5\end{array}\right)\to\left(\begin{array}{cccc|c}1&1&1&1&3\\0&1&0&-2&-1\\0&0&-1&-3&-6\end{array}\right)$$</p><p>$$\to\left(\begin{array}{cccc|c}1&0&1&3&4\\0&1&0&-2&-1\\0&0&1&3&6\end{array}\right)\to\left(\begin{array}{cccc|c}1&0&0&0&-2\\0&1&0&-2&-1\\0&0&1&3&6\end{array}\right).$$</p><p>所以 $r(A)=r(\tilde A)=3\lt 4$，有无穷多解，同解方程组为</p><p>$$\begin{cases}x_1=-2,\\x_2-2x_4=-1,\\x_3+3x_4=6.\end{cases}$$</p><p>取自由未知量 $x_4=k$，则 $x_1=-2,\ x_2=2k-1,\ x_3=-3k+6,\ x_4=k$，通解为</p><p>$$\begin{pmatrix}x_1\\x_2\\x_3\\x_4\end{pmatrix}=\begin{pmatrix}-2\\-1\\6\\0\end{pmatrix}+k\begin{pmatrix}0\\2\\-3\\1\end{pmatrix}\quad(k\text{ 为任意常数}).$$</p>`
      },
      {
        id: 'practice-4-11', no: '四.11', type: 'calc', chapter: 'ch01', points: 10,
        stem: String.raw`计算行列式 $D=\begin{vmatrix}1+a&1&1&1\\1&1-a&1&1\\1&1&1+b&1\\1&1&1&1-b\end{vmatrix}$，其中 $ab\neq 0$。`,
        options: [],
        answer: String.raw`$D=a^2b^2$`,
        explain: String.raw`<p>作行变换 $r_1\leftarrow r_1-r_2$、$r_3\leftarrow r_3-r_4$，得</p><p>$$D=\begin{vmatrix}a&a&0&0\\1&1-a&1&1\\0&0&b&b\\1&1&1&1-b\end{vmatrix}.$$</p><p>第 $1$ 行提出 $a$、第 $3$ 行提出 $b$：</p><p>$$D=ab\begin{vmatrix}1&1&0&0\\1&1-a&1&1\\0&0&1&1\\1&1&1&1-b\end{vmatrix}.$$</p><p>再作列变换 $c_2\leftarrow c_2-c_1$：</p><p>$$D=ab\begin{vmatrix}1&0&0&0\\1&-a&1&1\\0&0&1&1\\1&0&1&1-b\end{vmatrix}.$$</p><p>按第 $1$ 行展开，再按第 $1$ 列展开三阶行列式：</p><p>$$D=ab\begin{vmatrix}-a&1&1\\0&1&1\\0&1&1-b\end{vmatrix}=ab\cdot(-a)\begin{vmatrix}1&1\\1&1-b\end{vmatrix}=ab\cdot(-a)\cdot(-b)=a^2b^2.$$</p><p>因为 $ab\neq 0$，结果即为 $a^2b^2$。</p>`
      },
      {
        id: 'practice-4-12', no: '四.12', type: 'calc', chapter: 'ch02', points: 10,
        stem: String.raw`用初等变换法求矩阵 $\begin{pmatrix}2&2&2\\2&2&-2\\2&-2&2\end{pmatrix}$ 的逆矩阵。`,
        options: [],
        answer: String.raw`$A^{-1}=\begin{pmatrix}0&\frac14&\frac14\\\frac14&0&-\frac14\\\frac14&-\frac14&0\end{pmatrix}$`,
        explain: String.raw`<p>设 $A=\begin{pmatrix}2&2&2\\2&2&-2\\2&-2&2\end{pmatrix}$。构造 $(A\mid E)$ 并作初等行变换，或先算 $|A|$ 与 $A^*$：</p><p>$$|A|=2(4-4)-2(4+4)+2(-4-4)=-32\neq 0,$$</p><p>故 $A$ 可逆。求伴随矩阵得</p><p>$$A^*=\begin{pmatrix}0&-8&-8\\-8&0&8\\-8&8&0\end{pmatrix}.$$</p><p>于是</p><p>$$A^{-1}=\frac{1}{|A|}A^*=-\frac{1}{32}\begin{pmatrix}0&-8&-8\\-8&0&8\\-8&8&0\end{pmatrix}=\begin{pmatrix}0&\frac14&\frac14\\\frac14&0&-\frac14\\\frac14&-\frac14&0\end{pmatrix}.$$</p><p>用 $(A\mid E)\to(E\mid A^{-1})$ 的初等行变换法同样得到上述结果。</p>`
      },
      {
        id: 'practice-4-13', no: '四.13', type: 'calc', chapter: 'ch04', points: 10,
        stem: String.raw`求向量 $\alpha_1=(1,1,1),\ \alpha_2=(1,1,0),\ \alpha_3=(1,0,0),\ \alpha_4=(1,2,-3)$ 的一个极大线性无关组，并把其余向量用所求的极大线性无关组线性表出。`,
        options: [],
        answer: String.raw`秩为 $3$，$\alpha_1,\alpha_2,\alpha_3$ 是一个极大线性无关组，且 $\alpha_4=-3\alpha_1+5\alpha_2-\alpha_3$。`,
        explain: String.raw`<p>把向量按列拼成矩阵并作初等行变换：</p><p>$$(\alpha_1^T,\alpha_2^T,\alpha_3^T,\alpha_4^T)=\begin{pmatrix}1&1&1&1\\1&1&0&2\\1&0&0&-3\end{pmatrix}\to\begin{pmatrix}1&0&0&-3\\1&1&0&2\\1&1&1&1\end{pmatrix}\to\begin{pmatrix}1&0&0&-3\\0&1&0&5\\0&1&1&4\end{pmatrix}\to\begin{pmatrix}1&0&0&-3\\0&1&0&5\\0&0&1&-1\end{pmatrix}.$$</p><p>行最简形秩为 $3$，主元列为第 $1,2,3$ 列，所以 $\alpha_1,\alpha_2,\alpha_3$ 是一个极大线性无关组。</p><p>第 $4$ 列表明 $\beta_4=-3\beta_1+5\beta_2-\beta_3$，对应原向量组：</p><p>$$\alpha_4=-3\alpha_1+5\alpha_2-\alpha_3.$$</p><p>验证：$-3(1,1,1)+5(1,1,0)-(1,0,0)=(-3+5-1,-3+5,-3+3)=(1,2,-3)=\alpha_4$。</p>`
      },
      {
        id: 'practice-4-14', no: '四.14', type: 'calc', chapter: 'ch04', points: 10,
        stem: String.raw`求解非齐次线性方程组 $\begin{cases}x_1+x_2+x_3+x_4+x_5=7,\\3x_1+x_2+2x_3+x_4-3x_5=-2,\\2x_2+x_3+2x_4+6x_5=23,\end{cases}$ 并用基础解系表示其通解。`,
        options: [],
        answer: String.raw`通解 $\eta=\begin{pmatrix}-16\\0\\23\\0\\0\end{pmatrix}+k_1\begin{pmatrix}1\\1\\-2\\0\\0\end{pmatrix}+k_2\begin{pmatrix}1\\0\\-2\\1\\0\end{pmatrix}+k_3\begin{pmatrix}5\\0\\-6\\0\\1\end{pmatrix}$（$k_1,k_2,k_3$ 为任意常数）。`,
        explain: String.raw`<p>写出增广矩阵并作初等行变换：</p><p>$$\tilde A=\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\3&1&2&1&-3&-2\\0&2&1&2&6&23\end{array}\right)\to\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\0&2&1&2&6&23\\0&2&1&2&6&23\end{array}\right)\to\left(\begin{array}{ccccc|c}1&-1&0&-1&-5&-16\\0&2&1&2&6&23\\0&0&0&0&0&0\end{array}\right).$$</p><p>所以 $r(A)=r(\tilde A)=2\lt 5$，有无穷多解。同解方程组为</p><p>$$\begin{cases}x_1-x_2-x_4-5x_5=-16,\\2x_2+x_3+2x_4+6x_5=23.\end{cases}$$</p><p>取自由未知量 $(x_2,x_4,x_5)$。令其为零得特解 $\eta_0=(-16,0,23,0,0)^T$。</p><p>导出组中分别令 $(x_2,x_4,x_5)=(1,0,0),(0,1,0),(0,0,1)$，得基础解系</p><p>$$\xi_1=(1,1,-2,0,0)^T,\quad \xi_2=(1,0,-2,1,0)^T,\quad \xi_3=(5,0,-6,0,1)^T.$$</p><p>故通解为 $\eta=\eta_0+k_1\xi_1+k_2\xi_2+k_3\xi_3$，即</p><p>$$\eta=\begin{pmatrix}-16\\0\\23\\0\\0\end{pmatrix}+k_1\begin{pmatrix}1\\1\\-2\\0\\0\end{pmatrix}+k_2\begin{pmatrix}1\\0\\-2\\1\\0\end{pmatrix}+k_3\begin{pmatrix}5\\0\\-6\\0\\1\end{pmatrix}\quad(k_1,k_2,k_3\text{ 为任意常数}).$$</p>`
      },
      {
        id: 'practice-4-15', no: '四.15', type: 'calc', chapter: 'ch06', points: 10,
        stem: String.raw`用正交变换化二次型 $f(x_1,x_2,x_3)=x_1^2+4x_2^2+4x_3^2-4x_1x_2+4x_1x_3-8x_2x_3$ 为标准形。`,
        options: [],
        answer: String.raw`$Q=\begin{pmatrix}\frac{2}{\sqrt5}&-\frac{2}{3\sqrt5}&\frac13\\\frac{1}{\sqrt5}&\frac{4}{3\sqrt5}&-\frac23\\0&\frac{5}{3\sqrt5}&\frac23\end{pmatrix}$，经 $x=Qy$ 化为 $f=9y_3^2$。`,
        explain: String.raw`<p>第 1 步：写实对称矩阵。交叉项系数分别除以 $2$：$-4x_1x_2\mapsto -2$，$4x_1x_3\mapsto 2$，$-8x_2x_3\mapsto -4$，得</p><p>$$A=\begin{pmatrix}1&-2&2\\-2&4&-4\\2&-4&4\end{pmatrix}.$$</p><p>第 2 步：求特征值。$A$ 的三行成比例（$R(A)=1$），故必有二重特征值 $0$，另一个特征值等于 $\mathrm{tr}(A)=1+4+4=9$。规范地写：</p><p>$$|\lambda E-A|=\begin{vmatrix}\lambda-1&2&-2\\2&\lambda-4&4\\-2&4&\lambda-4\end{vmatrix}\overset{r_2+r_3}{=}\begin{vmatrix}\lambda-1&2&-2\\0&\lambda&\lambda\\-2&4&\lambda-4\end{vmatrix}\overset{c_3-c_2}{=}\begin{vmatrix}\lambda-1&2&-4\\0&\lambda&0\\-2&4&\lambda-8\end{vmatrix}=\lambda^2(\lambda-9)=0,$$</p><p>得 $\lambda_1=\lambda_2=0,\ \lambda_3=9$。</p><p>第 3 步：求特征向量。对 $\lambda=0$，</p><p>$$0E-A=\begin{pmatrix}-1&2&-2\\2&-4&4\\-2&4&-4\end{pmatrix}\xrightarrow{\substack{r_2+2r_1,\ r_3-2r_1\\-r_1}}\begin{pmatrix}1&-2&2\\0&0&0\\0&0&0\end{pmatrix},$$</p><p>同解方程 $x_1=2x_2-2x_3$，分别取 $(x_2,x_3)=(1,0),(0,1)$ 得 $\xi_1=(2,1,0)^T,\ \xi_2=(-2,0,1)^T$。</p><p>对 $\lambda_3=9$，</p><p>$$9E-A=\begin{pmatrix}8&2&-2\\2&5&4\\-2&4&5\end{pmatrix}\xrightarrow{r_3+r_2}\begin{pmatrix}8&2&-2\\2&5&4\\0&9&9\end{pmatrix}\xrightarrow{\frac19 r_3}\begin{pmatrix}8&2&-2\\2&5&4\\0&1&1\end{pmatrix}\xrightarrow{\substack{r_1-2r_3\\r_2-5r_3}}\begin{pmatrix}8&0&-4\\2&0&-1\\0&1&1\end{pmatrix}$$</p><p>$$\xrightarrow{\frac18 r_1}\begin{pmatrix}1&0&-\frac12\\2&0&-1\\0&1&1\end{pmatrix}\xrightarrow{r_2-2r_1}\begin{pmatrix}1&0&-\frac12\\0&0&0\\0&1&1\end{pmatrix}\xrightarrow{r_2\leftrightarrow r_3}\begin{pmatrix}1&0&-\frac12\\0&1&1\\0&0&0\end{pmatrix},$$</p><p>同解方程 $x_1=\frac12 x_3,\ x_2=-x_3$，取 $x_3=2$ 得 $\xi_3=(1,-2,2)^T$。</p><p>第 4 步：重根施密特正交化。检验内积：$[\xi_1,\xi_2]=2\times(-2)+1\times 0+0\times 1=-4\neq 0$，必须正交化。</p><p>令 $\beta_1=\xi_1=(2,1,0)^T$，则 $[\beta_1,\beta_1]=5$，</p><p>$$\beta_2=\xi_2-\frac{[\xi_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1=\begin{pmatrix}-2\\0\\1\end{pmatrix}-\frac{-4}{5}\begin{pmatrix}2\\1\\0\end{pmatrix}=\begin{pmatrix}-\frac25\\\frac45\\1\end{pmatrix}.$$</p><p>乘以 $5$ 去分母，取同向整数向量 $\tilde\beta_2=(-2,4,5)^T$，其模长 $\|\tilde\beta_2\|=\sqrt{4+16+25}=3\sqrt5$；且 $\|\beta_1\|=\sqrt5$，$\|\xi_3\|=\sqrt{1+4+4}=3$。单位化得</p><p>$$\gamma_1=\begin{pmatrix}\frac{2}{\sqrt5}\\\frac{1}{\sqrt5}\\0\end{pmatrix},\quad \gamma_2=\begin{pmatrix}-\frac{2}{3\sqrt5}\\\frac{4}{3\sqrt5}\\\frac{5}{3\sqrt5}\end{pmatrix},\quad \gamma_3=\begin{pmatrix}\frac13\\-\frac23\\\frac23\end{pmatrix}.$$</p><p>第 5 步：按特征值 $0,0,9$ 的顺序拼成正交矩阵</p><p>$$Q=(\gamma_1,\gamma_2,\gamma_3)=\begin{pmatrix}\frac{2}{\sqrt5}&-\frac{2}{3\sqrt5}&\frac13\\\frac{1}{\sqrt5}&\frac{4}{3\sqrt5}&-\frac23\\0&\frac{5}{3\sqrt5}&\frac23\end{pmatrix}.$$</p><p>经正交变换 $x=Qy$，原二次型化为标准形 $f=0y_1^2+0y_2^2+9y_3^2=9y_3^2$。</p>`
      },
      {
        id: 'practice-4-16', no: '四.16', type: 'calc', chapter: 'ch04', points: 10,
        stem: String.raw`当 $a$ 取何值时，方程组 $\begin{cases}x_1+x_2+x_3+x_4+x_5=a\\3x_1+2x_2+x_3+x_4-3x_5=0\\x_2+2x_3+2x_4+6x_5=3\\5x_1+4x_2+3x_3+3x_4-x_5=2\end{cases}$ 有解？在方程组有解时求出其通解。`,
        options: [],
        answer: String.raw`当且仅当 $a=1$ 时有解；通解为 $x=(-2,3,0,0,0)^T+k_1(1,-2,1,0,0)^T+k_2(1,-2,0,1,0)^T+k_3(5,-6,0,0,1)^T$（$k_1,k_2,k_3$ 为任意常数）。`,
        explain: String.raw`<p>写出增广矩阵并作初等行变换：</p><p>$$(A\mid b)=\left(\begin{array}{ccccc|c}1&1&1&1&1&a\\3&2&1&1&-3&0\\0&1&2&2&6&3\\5&4&3&3&-1&2\end{array}\right)\to\left(\begin{array}{ccccc|c}1&1&1&1&1&a\\0&-1&-2&-2&-6&-3a\\0&1&2&2&6&3\\0&-1&-2&-2&-6&2-5a\end{array}\right)$$</p><p>$$\to\left(\begin{array}{ccccc|c}1&1&1&1&1&a\\0&1&2&2&6&3a\\0&0&0&0&0&3-3a\\0&0&0&0&0&2-2a\end{array}\right)\to\left(\begin{array}{ccccc|c}1&0&-1&-1&-5&-2a\\0&1&2&2&6&3a\\0&0&0&0&0&3-3a\\0&0&0&0&0&2-2a\end{array}\right).$$</p><p>方程组有解当且仅当 $r(A)=r(A\mid b)$。最后两行要求 $3-3a=0$ 且 $2-2a=0$，两式同时成立当且仅当 $a=1$。</p><p>当 $a=1$ 时，$r(A)=r(A\mid b)=2\lt 5$，有无穷多解，同解方程组为</p><p>$$\begin{cases}x_1-x_3-x_4-5x_5=-2,\\x_2+2x_3+2x_4+6x_5=3.\end{cases}$$</p><p>取自由未知量 $x_3=k_1,\ x_4=k_2,\ x_5=k_3$，解得</p><p>$$\begin{cases}x_1=-2+k_1+k_2+5k_3,\\x_2=3-2k_1-2k_2-6k_3,\\x_3=k_1,\\x_4=k_2,\\x_5=k_3.\end{cases}$$</p><p>向量形式：$\eta=(-2,3,0,0,0)^T+k_1(1,-2,1,0,0)^T+k_2(1,-2,0,1,0)^T+k_3(5,-6,0,0,1)^T$（$k_1,k_2,k_3$ 为任意常数）。</p>`
      },
      {
        id: 'practice-4-17', no: '四.17', type: 'calc', chapter: 'ch04', points: 10,
        stem: String.raw`判断向量组 $\alpha_1=\begin{pmatrix}1\\1\\1\\2\end{pmatrix},\ \alpha_2=\begin{pmatrix}0\\2\\1\\3\end{pmatrix},\ \alpha_3=\begin{pmatrix}3\\1\\0\\1\end{pmatrix},\ \alpha_4=\begin{pmatrix}2\\-4\\-3\\1\end{pmatrix}$ 的线性相关性。`,
        options: [],
        answer: String.raw`向量组线性无关（$R(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=4$）。`,
        explain: String.raw`<p>把向量按列拼成矩阵并作初等行变换：</p><p>$$(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=\begin{pmatrix}1&0&3&2\\1&2&1&-4\\1&1&0&-3\\2&3&1&1\end{pmatrix}\to\begin{pmatrix}1&0&3&2\\0&2&-2&-6\\0&1&-3&-5\\0&3&-5&-3\end{pmatrix}\to\begin{pmatrix}1&0&3&2\\0&1&-1&-3\\0&1&-3&-5\\0&3&-5&-3\end{pmatrix}$$</p><p>$$\to\begin{pmatrix}1&0&3&2\\0&1&-1&-3\\0&0&-2&-2\\0&0&-2&6\end{pmatrix}\to\begin{pmatrix}1&0&3&2\\0&1&-1&-3\\0&0&1&1\\0&0&0&8\end{pmatrix}.$$</p><p>行阶梯形有 $4$ 个非零行（主元分别为 $1,1,1,8$），故 $r(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=4$，等于向量个数，所以向量组线性无关。</p>`
      },
      {
        id: 'practice-4-18', no: '四.18', type: 'calc', chapter: 'ch05', points: 10,
        stem: String.raw`判断矩阵 $A=\begin{pmatrix}4&6&0\\-3&-5&0\\-3&-6&1\end{pmatrix}$ 能否相似于对角矩阵。若能相似于对角矩阵，将其相似对角化。`,
        options: [],
        answer: String.raw`能相似对角化；$P=\begin{pmatrix}-2&0&-1\\1&0&1\\0&1&1\end{pmatrix}$，$\Lambda=\begin{pmatrix}1&0&0\\0&1&0\\0&0&-2\end{pmatrix}$，满足 $P^{-1}AP=\Lambda$。`,
        explain: String.raw`<p>第 1 步：求特征值。按第 $3$ 列展开：</p><p>$$|\lambda E-A|=\begin{vmatrix}\lambda-4&-6&0\\3&\lambda+5&0\\3&6&\lambda-1\end{vmatrix}=(\lambda-1)\begin{vmatrix}\lambda-4&-6\\3&\lambda+5\end{vmatrix}=(\lambda-1)(\lambda^2+\lambda-2)=(\lambda-1)^2(\lambda+2)=0,$$</p><p>得 $\lambda_1=\lambda_2=1$（二重根），$\lambda_3=-2$。查迹：$1+1-2=0=4-5+1$，通过。</p><p>第 2 步：对二重根 $\lambda=1$，检验 $n-R(E-A)$：</p><p>$$E-A=\begin{pmatrix}-3&-6&0\\3&6&0\\3&6&0\end{pmatrix}\to\begin{pmatrix}1&2&0\\0&0&0\\0&0&0\end{pmatrix}.$$</p><p>秩为 $1$，故 $3-R(E-A)=2$，恰好等于重数 $2$，所以 $A$ 能相似对角化。同解方程 $x_1+2x_2=0$，$x_3$ 自由，取 $(x_2,x_3)=(1,0),(0,1)$ 得</p><p>$$\xi_1=\begin{pmatrix}-2\\1\\0\end{pmatrix},\qquad \xi_2=\begin{pmatrix}0\\0\\1\end{pmatrix}.$$</p><p>第 3 步：对单根 $\lambda=-2$，解 $(-2E-A)x=0$：</p><p>$$-2E-A=\begin{pmatrix}-6&-6&0\\3&3&0\\3&6&-3\end{pmatrix}\to\begin{pmatrix}1&1&0\\0&1&-1\\0&0&0\end{pmatrix},$$</p><p>同解方程 $x_1=-x_2,\ x_2=x_3$，取 $x_3=1$ 得 $\xi_3=(-1,1,1)^T$。</p><p>第 4 步：按列拼 $P$，同时按相同顺序排 $\Lambda$：</p><p>$$P=\begin{pmatrix}-2&0&-1\\1&0&1\\0&1&1\end{pmatrix},\qquad \Lambda=\begin{pmatrix}1&0&0\\0&1&0\\0&0&-2\end{pmatrix}.$$</p><p>经计算 $|P|=1\neq 0$，且 $AP=P\Lambda$，故 $P^{-1}AP=\Lambda$，$A$ 能相似对角化。</p>`
      },

      /* ==================== 五、证明题或应用题（5 题，每题 10 分） ==================== */
      {
        id: 'practice-5-1', no: '五.1', type: 'calc', chapter: 'ch02', points: 10,
        stem: String.raw`密码学中将信息代码称为密码，尚未转换成密码的文字信息称为明文，由密码表示的信息称为密文。现借助矩阵乘法、矩阵的逆等数学工具进行加密解密工作。空格与英文字母对应数字：空格 $=0$，A $=1$，B $=2$，C $=3$，……，X $=24$，Y $=25$，Z $=26$。发送信息时从左到右每三个字母为一组，按对应表找出数字，每组构成一个三维列向量，即得 $X_1,X_2$。利用加密矩阵 $A=\begin{pmatrix}2&1&0\\1&1&1\\2&2&1\end{pmatrix}$，得 $AX_1=Y_1,\ AX_2=Y_2$。若收到密文 $21,14,27,44,40,72$，即 $(Y_1,Y_2)=\begin{pmatrix}21&44\\14&40\\27&72\end{pmatrix}$，求发送的明文信息。`,
        options: [],
        answer: String.raw`明文信息为 HEALTH`,
        explain: String.raw`<p>记 $Y_1=\begin{pmatrix}21\\14\\27\end{pmatrix}$，$Y_2=\begin{pmatrix}44\\40\\72\end{pmatrix}$，则 $(Y_1,Y_2)=\begin{pmatrix}21&44\\14&40\\27&72\end{pmatrix}$，且 $A(X_1,X_2)=(Y_1,Y_2)$。</p><p>先求加密矩阵的逆。$|A|=-1\neq 0$，计算得</p><p>$$A^{-1}=\begin{pmatrix}1&1&-1\\-1&-2&2\\0&2&-1\end{pmatrix}.$$</p><p>故</p><p>$$(X_1,X_2)=A^{-1}(Y_1,Y_2)=\begin{pmatrix}1&1&-1\\-1&-2&2\\0&2&-1\end{pmatrix}\begin{pmatrix}21&44\\14&40\\27&72\end{pmatrix}=\begin{pmatrix}8&12\\5&20\\1&8\end{pmatrix}.$$</p><p>即 $X_1=(8,5,1)^T$，$X_2=(12,20,8)^T$。查表：$8\to$ H，$5\to$ E，$1\to$ A，$12\to$ L，$20\to$ T，$8\to$ H。</p><p>所以发送的明文信息为 <strong>HEALTH</strong>。</p>`
      },
      {
        id: 'practice-5-2', no: '五.2', type: 'proof', chapter: 'ch06', points: 10,
        stem: String.raw`设 $A,B$ 均是 $n$ 阶正定矩阵。(1) 证明：$A+B$ 是实对称矩阵；(2) 证明：$A+B$ 是正定矩阵。`,
        options: [],
        answer: String.raw`证明见解析`,
        explain: String.raw`<p>(1) 因为 $A,B$ 都是正定矩阵，而只有实对称矩阵才谈正定性，所以 $A^T=A,\ B^T=B$。于是</p><p>$$(A+B)^T=A^T+B^T=A+B,$$</p><p>故 $A+B$ 是实对称矩阵。</p><p>(2) 由 (1) 知 $A+B$ 实对称。对任意 $n$ 维非零列向量 $x\neq 0$，由 $A,B$ 正定有</p><p>$$x^TAx\gt 0,\qquad x^TBx\gt 0.$$</p><p>因此</p><p>$$x^T(A+B)x=x^TAx+x^TBx\gt 0+0=0.$$</p><p>按定义，$A+B$ 是正定矩阵。证毕。</p>`
      },
      {
        id: 'practice-5-3', no: '五.3', type: 'proof', chapter: 'ch04', points: 10,
        stem: String.raw`如果向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 线性无关，而向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s,\beta$ 线性相关，证明向量 $\beta$ 可由向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 线性表示，且表达式唯一。`,
        options: [],
        answer: String.raw`证明见解析`,
        explain: String.raw`<p><strong>存在性：</strong>因为 $\alpha_1,\cdots,\alpha_s,\beta$ 线性相关，存在不全为 $0$ 的数 $k_1,\cdots,k_s,l$ 使</p><p>$$k_1\alpha_1+\cdots+k_s\alpha_s+l\beta=0.$$</p><p>若 $l=0$，则 $k_1,\cdots,k_s$ 不全为 $0$ 且 $k_1\alpha_1+\cdots+k_s\alpha_s=0$，这与 $\alpha_1,\cdots,\alpha_s$ 线性无关矛盾。故 $l\neq 0$，于是</p><p>$$\beta=-\frac{k_1}{l}\alpha_1-\frac{k_2}{l}\alpha_2-\cdots-\frac{k_s}{l}\alpha_s,$$</p><p>即 $\beta$ 可由 $\alpha_1,\cdots,\alpha_s$ 线性表示。</p><p><strong>唯一性：</strong>假设有两种表示</p><p>$$\beta=m_1\alpha_1+\cdots+m_s\alpha_s,\qquad \beta=n_1\alpha_1+\cdots+n_s\alpha_s.$$</p><p>两式相减得</p><p>$$(m_1-n_1)\alpha_1+\cdots+(m_s-n_s)\alpha_s=0.$$</p><p>因为 $\alpha_1,\cdots,\alpha_s$ 线性无关，所以 $m_i-n_i=0$，即 $m_i=n_i\ (i=1,\cdots,s)$，故表达式唯一。证毕。</p>`
      },
      {
        id: 'practice-5-4', no: '五.4', type: 'proof', chapter: 'ch02', points: 10,
        stem: String.raw`设方阵 $A$ 满足 $A^3-A^2+2A-E=O$，证明：$A-E$ 可逆，并求出 $A-E$ 的逆矩阵。`,
        options: [],
        answer: String.raw`$A-E$ 可逆，且 $(A-E)^{-1}=-A^2-2E$`,
        explain: String.raw`<p>由 $A^3-A^2+2A-E=O$ 得 $A^3-A^2+2A=E$。把左边前两项与后两项分别提出 $A-E$：</p><p>$$A^2(A-E)+2(A-E)=A^3-A^2+2A-2E=E-2E=-E.$$</p><p>即</p><p>$$(A^2+2E)(A-E)=-E.$$</p><p>两边乘以 $-1$：</p><p>$$(-A^2-2E)(A-E)=E.$$</p><p>由于 $A$ 的多项式与 $(A-E)$ 可交换，也有 $(A-E)(-A^2-2E)=E$。按逆矩阵定义，$A-E$ 可逆，且</p><p>$$(A-E)^{-1}=-A^2-2E.$$</p><p>证毕。</p>`
      },
      {
        id: 'practice-5-5', no: '五.5', type: 'proof', chapter: 'ch06', points: 10,
        stem: String.raw`设 $A$ 是正交矩阵，且 $|A|\lt 0$，证明：矩阵 $A+E$ 不可逆。`,
        options: [],
        answer: String.raw`证明见解析`,
        explain: String.raw`<p>因为 $A$ 是正交矩阵，所以 $AA^T=E$，且 $|A|^2=|A||A^T|=|AA^T|=|E|=1$，即 $|A|=\pm 1$。又已知 $|A|\lt 0$，故 $|A|=-1$。</p><p>于是</p><p>$$|A+E|=|A+AA^T|=|A(E+A^T)|=|A|\cdot|E+A^T|.$$</p><p>代入 $|A|=-1$，并利用转置行列式不变 $|E+A^T|=|(E+A)^T|=|E+A|$：</p><p>$$|A+E|=-|E+A^T|=-|E+A|=-|A+E|.$$</p><p>移项得 $2|A+E|=0$，故 $|A+E|=0$，所以 $A+E$ 不可逆。证毕。</p>`
      }
    ]
  });
})(window);
