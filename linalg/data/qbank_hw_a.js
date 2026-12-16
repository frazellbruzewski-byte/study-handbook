/* ============================================================
   data/qbank_hw_a.js — 题库：前 6 次目录编号作业（第十二次~第七次作业）
   覆盖教材第 6 章 6.1~6.10、第 5 章 5.1~5.4、第 4 章 4.3~4.14
   全部含公式字符串使用 String.raw`...` 防止反斜杠转义
   ============================================================ */
(function (g) {
  'use strict';
  var groups = g.LINALG_QBANK_GROUPS = g.LINALG_QBANK_GROUPS || [];

  /* ==========================================================
     1. 第十二次作业（第 6 章 习题 6.1~6.10）
     ========================================================== */
  groups.push({
    id: 'hw-12',
    category: 'homework',
    title: '第十二次作业（第 6 章 习题 6.1~6.10）',
    shortTitle: '第十二次作业',
    source: '试题/01_第十二次作业答案（互评参考）',
    note: '对应教材第 6 章习题 6.1~6.10（内积、正交变换与二次型）',
    items: [
      {
        id: 'hw-12-6-1',
        no: '习题 6.1 第 1 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`设 $\alpha=(1,2,-1,1)^{\mathrm{T}}$，$\beta=(2,3,1,-1)^{\mathrm{T}}$，求：
(1) $(\alpha,\beta)$；
(2) $(3\alpha-2\beta,\,2\alpha-3\beta)$；
(3) $\|\alpha\|,\ \|\beta\|$；
(4) $\alpha$ 与 $\beta$ 的夹角。`,
        options: [],
        answer: String.raw`(1) $6$；(2) $54$；(3) $\|\alpha\|=\sqrt{7}$，$\|\beta\|=\sqrt{15}$；(4) $\theta=\arccos\dfrac{2\sqrt{105}}{35}$。`,
        explain: String.raw`<p>【踩分点】内积按对应坐标乘积求和；求两线性组合的内积时先分别算出组合向量再作内积；夹角公式为 $\cos\theta=\dfrac{(\alpha,\beta)}{\|\alpha\|\|\beta\|}$。</p>
<p>(1) $(\alpha,\beta)=1\times 2+2\times 3+(-1)\times 1+1\times(-1)=6$。</p>
<p>(2) $3\alpha-2\beta=3(1,2,-1,1)^{\mathrm{T}}-2(2,3,1,-1)^{\mathrm{T}}=(-1,0,-5,5)^{\mathrm{T}}$，$2\alpha-3\beta=2(1,2,-1,1)^{\mathrm{T}}-3(2,3,1,-1)^{\mathrm{T}}=(-4,-5,-5,5)^{\mathrm{T}}$，故 $(3\alpha-2\beta,2\alpha-3\beta)=(-1)(-4)+0(-5)+(-5)(-5)+5\times 5=4+0+25+25=54$。</p>
<p>(3) $\|\alpha\|=\sqrt{1^2+2^2+(-1)^2+1^2}=\sqrt{7}$，$\|\beta\|=\sqrt{2^2+3^2+1^2+(-1)^2}=\sqrt{15}$。</p>
<p>(4) $\cos\theta=\dfrac{6}{\sqrt{7}\sqrt{15}}=\dfrac{6}{\sqrt{105}}=\dfrac{2\sqrt{105}}{35}$，故 $\theta=\arccos\dfrac{2\sqrt{105}}{35}$。</p>`
      },
      {
        id: 'hw-12-6-2-1',
        no: '习题 6.2 第 1 题',
        type: 'judge',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 正交向量组的向量都是非零向量；
(2) 正交向量组是线性无关的向量组；
(3) 若向量 $\alpha$ 与向量组 $\alpha_1,\alpha_2$ 正交，则 $\alpha$ 与 $\alpha_1,\alpha_2$ 的任一线性组合也正交；
(4) $\mathbf{R}^n$ 中的任一正交向量组所包含向量的个数不超过 $n$；
(5) 若 $r(A)=r\lt n$，则 $n$ 元齐次线性方程组 $Ax=0$ 必存在一个含有 $n-r$ 个规范正交的解向量的基础解系。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 正确；(3) 正确；(4) 正确；(5) 正确。`,
        explain: String.raw`<p>(1) 正确。由正交向量组定义（定义 6.5），组内向量两两正交且均为非零向量（通常约定正交向量组不含零向量）。</p>
<p>(2) 正确。由定理 6.1，两两正交的非零向量组线性无关。</p>
<p>(3) 正确。$(\alpha,\alpha_1)=(\alpha,\alpha_2)=0$，则对任意 $k_1,k_2$，$(\alpha,k_1\alpha_1+k_2\alpha_2)=k_1(\alpha,\alpha_1)+k_2(\alpha,\alpha_2)=0$。</p>
<p>(4) 正确。正交向量组线性无关，而 $\mathbf{R}^n$ 中任意 $n+1$ 个向量必线性相关，故正交向量组至多含 $n$ 个向量。</p>
<p>(5) 正确。$r(A)=r\lt n$ 时 $Ax=0$ 的基础解系含 $n-r$ 个线性无关解向量；对其施密特正交化得正交向量组 $\beta_1,\dots,\beta_{n-r}$，再单位化得规范正交向量组 $\eta_1,\dots,\eta_{n-r}$，它们仍是 $Ax=0$ 的解，故构成规范正交的基础解系。</p>`
      },
      {
        id: 'hw-12-6-2-2',
        no: '习题 6.2 第 2 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`把下列向量组用施密特正交化方法化为规范正交向量组：
(1) $\alpha_1=(1,0,1)^{\mathrm{T}},\ \alpha_2=(1,1,0)^{\mathrm{T}},\ \alpha_3=(0,1,1)^{\mathrm{T}}$；
(2) $\alpha_1=(1,1,0,0),\ \alpha_2=(1,0,1,0),\ \alpha_3=(-1,0,0,1)$。`,
        options: [],
        answer: String.raw`(1) $\eta_1=\left(\frac{\sqrt{2}}{2},0,\frac{\sqrt{2}}{2}\right)^{\mathrm{T}}$，$\eta_2=\left(\frac{\sqrt{6}}{6},\frac{\sqrt{6}}{3},-\frac{\sqrt{6}}{6}\right)^{\mathrm{T}}$，$\eta_3=\left(-\frac{\sqrt{3}}{3},\frac{\sqrt{3}}{3},\frac{\sqrt{3}}{3}\right)^{\mathrm{T}}$。
(2) $\eta_1=\left(\frac{\sqrt{2}}{2},\frac{\sqrt{2}}{2},0,0\right)^{\mathrm{T}}$，$\eta_2=\left(\frac{\sqrt{6}}{6},-\frac{\sqrt{6}}{6},\frac{\sqrt{6}}{3},0\right)^{\mathrm{T}}$，$\eta_3=\left(-\frac{\sqrt{3}}{6},\frac{\sqrt{3}}{6},\frac{\sqrt{3}}{6},\frac{\sqrt{3}}{2}\right)^{\mathrm{T}}$。`,
        explain: String.raw`<p>【踩分点】施密特正交化公式：$\beta_1=\alpha_1$，$\beta_2=\alpha_2-\frac{(\alpha_2,\beta_1)}{(\beta_1,\beta_1)}\beta_1$，$\beta_3=\alpha_3-\frac{(\alpha_3,\beta_1)}{(\beta_1,\beta_1)}\beta_1-\frac{(\alpha_3,\beta_2)}{(\beta_2,\beta_2)}\beta_2$；最后逐个除以模长 $\eta_i=\beta_i/\|\beta_i\|$，顺序不能乱。</p>
<p>(1) $\beta_1=(1,0,1)^{\mathrm{T}}$，$\beta_2=(1,1,0)^{\mathrm{T}}-\frac{1}{2}(1,0,1)^{\mathrm{T}}=\left(\frac{1}{2},1,-\frac{1}{2}\right)^{\mathrm{T}}$，$\beta_3=(0,1,1)^{\mathrm{T}}-\frac{1}{2}(1,0,1)^{\mathrm{T}}-\frac{1}{3}\left(\frac{1}{2},1,-\frac{1}{2}\right)^{\mathrm{T}}=\left(-\frac{2}{3},\frac{2}{3},\frac{2}{3}\right)^{\mathrm{T}}$。单位化：$\|\beta_1\|=\sqrt{2}$，$\|\beta_2\|=\sqrt{\frac{3}{2}}$，$\|\beta_3\|=\sqrt{\frac{4}{3}}$，得答案中的 $\eta_1,\eta_2,\eta_3$。</p>
<p>(2) $\beta_1=(1,1,0,0)$，$\beta_2=(1,0,1,0)-\frac{1}{2}(1,1,0,0)=\left(\frac{1}{2},-\frac{1}{2},1,0\right)$，$\beta_3=(-1,0,0,1)-\left(-\frac{1}{2}\right)(1,1,0,0)-\left(-\frac{1}{3}\right)\left(\frac{1}{2},-\frac{1}{2},1,0\right)=\left(-\frac{1}{3},\frac{1}{3},\frac{1}{3},1\right)$。单位化（模长依次 $\sqrt{2},\sqrt{\frac{3}{2}},\sqrt{\frac{4}{3}}$）得答案中的 $\eta_1,\eta_2,\eta_3$。</p>`
      },
      {
        id: 'hw-12-6-3-1',
        no: '习题 6.3 第 1 题',
        type: 'judge',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 正交矩阵是满秩矩阵；
(2) 正交矩阵的转置矩阵等于其逆矩阵；
(3) 若 $A$ 是正交矩阵，则其伴随矩阵 $A^*$ 也是正交矩阵；
(4) 正交矩阵的行向量组和列向量组都是规范正交向量组；
(5) 设 $A$ 为 $n$ 阶对称矩阵，且满足 $A^2+2A=O$，则 $A+E$ 为正交矩阵。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 正确；(3) 正确；(4) 正确；(5) 正确。`,
        explain: String.raw`<p>(1) 正确。$A^{\mathrm{T}}A=E\Rightarrow |A^{\mathrm{T}}A|=|E|\Rightarrow |A|^2=1\Rightarrow |A|=\pm 1\neq 0$，故 $A$ 满秩。</p>
<p>(2) 正确。由 $A^{\mathrm{T}}A=E$ 及逆矩阵定义，$A^{\mathrm{T}}=A^{-1}$。</p>
<p>(3) 正确。$A$ 正交时 $|A|=\pm 1$，$A^*=|A|A^{-1}$，于是 $(A^*)^{\mathrm{T}}A^*=(|A|A^{-1})^{\mathrm{T}}|A|A^{-1}=|A|^2(A^{-1})^{\mathrm{T}}A^{-1}=|A|^2(AA^{\mathrm{T}})^{-1}=|A|^2E^{-1}=E$，故 $A^*$ 为正交矩阵。</p>
<p>(4) 正确。由定理 6.5，正交矩阵的行向量组与列向量组均为规范正交向量组。</p>
<p>(5) 正确。$A^{\mathrm{T}}=A$ 且 $A^2+2A=O$，则 $(A+E)^{\mathrm{T}}(A+E)=(A+E)^2=A^2+2A+E=O+E=E$，故 $A+E$ 为正交矩阵。</p>`
      },
      {
        id: 'hw-12-6-3-2',
        no: '习题 6.3 第 2 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`下列矩阵是否为正交矩阵？
(1) $\begin{pmatrix} 1 & -\frac{1}{2} & \frac{1}{3} \\ -\frac{1}{2} & 1 & \frac{1}{2} \\ \frac{1}{3} & \frac{1}{2} & -1 \end{pmatrix}$；
(2) $\begin{pmatrix} 0 & 1 & 0 \\ \frac{\sqrt{2}}{2} & 0 & \frac{\sqrt{2}}{2} \\ -\frac{\sqrt{2}}{2} & 0 & \frac{\sqrt{2}}{2} \end{pmatrix}$。`,
        options: [],
        answer: String.raw`(1) 不是正交矩阵；(2) 是正交矩阵。`,
        explain: String.raw`<p>【踩分点】按列分块 $A=(\alpha_1,\alpha_2,\alpha_3)$，校验列向量是否两两正交且每个列向量长度为 $1$（即构成规范正交向量组）。</p>
<p>(1) $\|\alpha_1\|=\sqrt{1^2+\left(-\frac{1}{2}\right)^2+\left(\frac{1}{3}\right)^2}=\sqrt{\frac{49}{36}}=\frac{7}{6}\neq 1$，列向量不是单位向量，故 $A$ 不是正交矩阵。</p>
<p>(2) 三列两两内积均为 $0$，且每列长度均为 $1$（满足 $(\alpha_i,\alpha_j)=0\ (i\neq j)$，$(\alpha_i,\alpha_i)=1$），列向量组为规范正交向量组，故 $A$ 是正交矩阵。</p>`
      },
      {
        id: 'hw-12-6-3-3',
        no: '习题 6.3 第 3 题',
        type: 'proof',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`证明：
(1) 设 $A$ 是 $n$ 阶正交矩阵，若 $|A|=-1$，则 $A$ 有特征值 $-1$；
(2) 设 $A$ 是奇数阶正交矩阵，若 $|A|=1$，则 $A$ 有特征值 $1$。`,
        options: [],
        answer: String.raw`(1) 由 $|-E-A|=-|-E-A|$ 得 $|-E-A|=0$，故 $-1$ 是 $A$ 的特征值；
(2) 由 $|E-A|=(-1)^n|E-A|=-|E-A|$（$n$ 为奇数）得 $2|E-A|=0$，故 $1$ 是 $A$ 的特征值。`,
        explain: String.raw`<p>【踩分点】关键是把正交条件写成 $A^{\mathrm{T}}A=AA^{\mathrm{T}}=E$，代入特征行列式并利用转置行列式不变、数乘行列式提 $(-1)^n$。</p>
<p>(1) $A$ 为正交矩阵，则 $AA^{\mathrm{T}}=E$。于是
$$|-E-A|=|-AA^{\mathrm{T}}-A|=|A|\,|-A^{\mathrm{T}}-E|=|A|\,|(-A-E)^{\mathrm{T}}|=|A|\,|-A-E|=(-1)|-E-A|,$$
移项得 $2|-E-A|=0$，即 $|-E-A|=0$，所以 $-1$ 是 $A$ 的特征值。</p>
<p>(2) $|E-A|=|AA^{\mathrm{T}}-A|=|A|\,|A^{\mathrm{T}}-E|=|A|\,|A-E|=|A-E|=(-1)^n|E-A|$。因 $A$ 为奇数阶正交矩阵且 $|A|=1$，$n$ 为奇数，故 $|E-A|=-|E-A|$，即 $2|E-A|=0$，从而 $|E-A|=0$，所以 $1$ 是 $A$ 的特征值。</p>`
      },
      {
        id: 'hw-12-6-4',
        no: '习题 6.4 第 (1)~(5) 题',
        type: 'judge',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 正交变换的矩阵是满秩的；
(2) 恒等线性变换 $x=Ey$ 是正交变换；
(3) 正交变换不改变向量的夹角；
(4) 正交变换不改变三角形的形状；
(5) $x=Qy$ 是 $\mathbf{R}^n$ 上的正交变换，若向量组 $\alpha_1,\alpha_2,\dots,\alpha_n$ 是 $\mathbf{R}^n$ 中的规范正交基，则 $Q^{-1}\alpha_1,Q^{-1}\alpha_2,\dots,Q^{-1}\alpha_n$ 也是 $\mathbf{R}^n$ 中的规范正交基。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 正确；(3) 正确；(4) 正确；(5) 正确。`,
        explain: String.raw`<p>(1) 正确。正交变换的矩阵是正交矩阵，而正交矩阵满足 $|A|=\pm 1\neq 0$，满秩。</p>
<p>(2) 正确。$E^{\mathrm{T}}E=E$，故 $E$ 是正交矩阵，$x=Ey$ 是正交变换。</p>
<p>(3) 正确。正交变换保持内积：$(Qy_1,Qy_2)=(y_1,y_2)$，从而同时保持向量长度与内积，$\cos\theta=\frac{(x_1,x_2)}{\|x_1\|\|x_2\|}$ 不变，夹角不变。</p>
<p>(4) 正确。正交变换保持任意两向量的距离与夹角，因此保持三角形的边长与形状。</p>
<p>(5) 正确。由 $x=Qy$ 得 $y=Q^{-1}x$，显然 $Q$ 可逆，故 $Q^{-1}$ 也是正交矩阵。由定理 6.7，正交变换把规范正交基变为规范正交基，故 $Q^{-1}\alpha_1,\dots,Q^{-1}\alpha_n$ 也是规范化正交基。</p>`
      },
      {
        id: 'hw-12-6-5-1',
        no: '习题 6.5 第 1 题',
        type: 'judge',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) $f(x_1,x_2)=x_1^2-2x_2^2+3x_1x_2+4x_1+5x_2$ 是二次型；
(2) 二次型 $f(x_1,x_2)=x_1^2+2x_2^2$ 是二次型的标准形；
(3) 二次型 $f(x_1,x_2)=x_1^2-x_2^2$ 是二次型的规范形；
(4) 实二次型的矩阵都是实对称矩阵；
(5) 实二次型与实对称矩阵是一一对应的。`,
        options: [],
        answer: String.raw`(1) 错误；(2) 正确；(3) 正确；(4) 正确；(5) 正确。`,
        explain: String.raw`<p>(1) 错误。二次型是二次齐次多项式，而 $f(x_1,x_2)$ 含一次项 $4x_1+5x_2$，不是二次齐次多项式。</p>
<p>(2) 正确。标准形是只含变量平方项、不含交叉项的二次型，$f=x_1^2+2x_2^2$ 符合。</p>
<p>(3) 正确。规范形是平方项系数只取 $1,-1,0$ 的标准形，$f=x_1^2-x_2^2$ 的平方项系数为 $1,-1$，是规范形。</p>
<p>(4) 正确。实二次型 $f=x^{\mathrm{T}}Ax$ 中规定系数矩阵 $A$ 为实对称矩阵（$A^{\mathrm{T}}=A$；交叉项系数 $2a_{ij}$）。</p>
<p>(5) 正确。每个实二次型唯一确定一个实对称矩阵 $A$；反之任给实对称矩阵 $A$，$f=x^{\mathrm{T}}Ax$ 是实二次型，故一一对应。</p>`
      },
      {
        id: 'hw-12-6-5-2',
        no: '习题 6.5 第 2 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`写出下列二次型的矩阵，并求该二次型的秩：
(1) $f=x_1^2+2x_2^2-2x_3^2-4x_1x_2-4x_2x_3$；
(2) $f=x_1^2+x_2^2+x_3^2+x_4^2+2x_1x_2+2x_2x_3+2x_3x_4$。`,
        options: [],
        answer: String.raw`(1) $A=\begin{pmatrix} 1 & -2 & 0 \\ -2 & 2 & -2 \\ 0 & -2 & -2 \end{pmatrix}$，二次型的秩为 $2$；
(2) $A=\begin{pmatrix} 1 & 1 & 0 & 0 \\ 1 & 1 & 1 & 0 \\ 0 & 1 & 1 & 1 \\ 0 & 0 & 1 & 1 \end{pmatrix}$，二次型的秩为 $4$。`,
        explain: String.raw`<p>【踩分点】平方项 $x_i^2$ 的系数放在 $a_{ii}$；交叉项 $x_ix_j$ 的系数除 $2$ 后放在 $a_{ij}=a_{ji}$；二次型的秩等于矩阵 $A$ 的秩 $r(A)$。</p>
<p>(1) 矩阵 $A$ 如答案。对 $A$ 作初等行变换：$r_2+2r_1$ 得 $(0,-2,-2)$ 与 $r_3=(0,-2,-2)$ 成比例，化行阶梯形有 $2$ 个非零行，故 $r(A)=2$，二次型的秩为 $2$。</p>
<p>(2) 交叉项系数均为 $2$，故对应非对角元均为 $1$，矩阵 $A$ 如答案。经初等行变换可化为含 $4$ 个非零行的行阶梯形，$r(A)=4$，二次型的秩为 $4$。</p>`
      },
      {
        id: 'hw-12-6-6',
        no: '习题 6.6 第 (1)~(10) 题',
        type: 'judge',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 合同的矩阵是对方阵而言的；
(2) 对矩阵 $A$ 作合同变换即是对矩阵 $A$ 作初等变换；
(3) 合同的矩阵有相同的秩；
(4) 对称矩阵经合同变换仍化为对称矩阵；
(5) 合同的矩阵必等价；
(6) 等价的矩阵未必合同；
(7) 合同的矩阵未必相似；
(8) 相似的矩阵也未必合同；
(9) 任何一个实对称矩阵 $A$ 都合同于对角矩阵；
(10) 可逆线性变换不改变二次型的秩。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 正确；(3) 正确；(4) 正确；(5) 正确；(6) 正确；(7) 正确；(8) 正确；(9) 正确；(10) 正确。`,
        explain: String.raw`<p>(1) 正确。合同定义为 $P^{\mathrm{T}}AP=B$，其中 $P$ 为可逆方阵，故合同关系是对同阶方阵而言的。</p>
<p>(2) 正确。$P$ 可逆可写成有限个初等矩阵的乘积 $P=P_1P_2\cdots P_s$，则 $P^{\mathrm{T}}AP=P_s^{\mathrm{T}}\cdots P_1^{\mathrm{T}}AP_1\cdots P_s$，等价于对 $A$ 作一系列初等行变换与列变换，故合同变换属于初等变换。</p>
<p>(3) 正确。合同变换即初等变换，初等变换不改变矩阵的秩，故合同的矩阵秩相同。</p>
<p>(4) 正确。见定理 6.9：若 $A^{\mathrm{T}}=A$，则 $(P^{\mathrm{T}}AP)^{\mathrm{T}}=P^{\mathrm{T}}A^{\mathrm{T}}P=P^{\mathrm{T}}AP$，仍为对称矩阵。</p>
<p>(5) 正确。合同变换是初等变换，故经初等变换可互化，必等价。</p>
<p>(6) 正确。合同变换是特殊的一对“行+列”初等变换，一般的初等变换（只做行或只做列）未必是合同变换，故等价矩阵未必合同。</p>
<p>(7) 正确。由 $P^{\mathrm{T}}AP=B$ 一般推不出 $P^{-1}AP=B$（除非 $P$ 为正交矩阵，$P^{-1}=P^{\mathrm{T}}$）。</p>
<p>(8) 正确。由相似 $P^{-1}AP=B$ 一般推不出 $P^{\mathrm{T}}AP=B$。</p>
<p>(9) 正确。见定理 6.10：任意实对称矩阵都可通过合同变换化为对角矩阵（即二次型可经可逆线性变换化为标准形）。</p>
<p>(10) 正确。可逆线性变换 $x=Py$ 把 $f=x^{\mathrm{T}}Ax$ 化为 $y^{\mathrm{T}}(P^{\mathrm{T}}AP)y$，其中 $P$ 可逆，故 $A$ 与 $P^{\mathrm{T}}AP$ 合同，秩相同，即二次型的秩不变。</p>`
      },
      {
        id: 'hw-12-6-7',
        no: '习题 6.7 第 (1)(2) 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`用配方法化下列二次型为标准形：
(1) $f=x_1^2+2x_2^2+x_3^2+2x_1x_2+2x_1x_3+4x_2x_3$；
(2) $f=2x_1x_2+x_1x_3-x_2x_3$。`,
        options: [],
        answer: String.raw`(1) 令 $y_1=x_1+x_2+x_3,\ y_2=x_2+x_3,\ y_3=x_3$，即 $x_1=y_1-y_2,\ x_2=y_2-y_3,\ x_3=y_3$，得 $f=y_1^2+y_2^2-y_3^2$。
(2) 令 $x_1=z_1+z_2+\frac{1}{2}z_3,\ x_2=z_1-z_2-\frac{1}{2}z_3,\ x_3=z_3$，得 $f=2z_1^2-2z_2^2+\frac{1}{2}z_3^2$。`,
        explain: String.raw`<p>(1) 含 $x_1^2$，先合并含 $x_1$ 的项配方：
$$f=(x_1^2+2x_1x_2+2x_1x_3)+2x_2^2+4x_2x_3+x_3^2=(x_1+x_2+x_3)^2+x_2^2+2x_2x_3.$$
再对剩余项配方：$x_2^2+2x_2x_3=(x_2+x_3)^2-x_3^2$，故 $f=(x_1+x_2+x_3)^2+(x_2+x_3)^2-x_3^2$。令 $y_1=x_1+x_2+x_3,\ y_2=x_2+x_3,\ y_3=x_3$，其系数矩阵可逆，逆变换为 $x_1=y_1-y_2,\ x_2=y_2-y_3,\ x_3=y_3$，标准形为 $f=y_1^2+y_2^2-y_3^2$。</p>
<p>(2) 无平方项，先对 $x_1x_2$ 作可逆变换 $x_1=y_1+y_2,\ x_2=y_1-y_2,\ x_3=y_3$，代入得 $f=2y_1^2-2y_2^2+2y_2y_3$。再配方：$f=2y_1^2-2\left(y_2-\frac{1}{2}y_3\right)^2+\frac{1}{2}y_3^2$。令 $z_1=y_1,\ z_2=y_2-\frac{1}{2}y_3,\ z_3=y_3$，即 $y_1=z_1,\ y_2=z_2+\frac{1}{2}z_3,\ y_3=z_3$，合并得 $x_1=z_1+z_2+\frac{1}{2}z_3,\ x_2=z_1-z_2-\frac{1}{2}z_3,\ x_3=z_3$，其行列式为 $-1\neq 0$，标准形为 $f=2z_1^2-2z_2^2+\frac{1}{2}z_3^2$。</p>`
      },
      {
        id: 'hw-12-6-8-1',
        no: '习题 6.8 第 1 题',
        type: 'judge',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) $n$ 阶实对称矩阵有 $n$ 个实特征值；
(2) $n$ 阶方阵的属于不同特征值的特征向量是正交的；
(3) $n$ 阶实对称矩阵的 $k$ 重特征值必对应 $k$ 个线性无关的特征向量；
(4) $n$ 阶实对称矩阵的 $n$ 个特征值必对应 $n$ 个规范正交的特征向量；
(5) 实对称矩阵既合同又相似于对角矩阵。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 错误；(3) 正确；(4) 正确；(5) 正确。`,
        explain: String.raw`<p>(1) 正确。$|\lambda E-A|=0$ 是 $n$ 次方程，有 $n$ 个复根（计重数）；实对称矩阵的特征值全为实数，故有 $n$ 个实特征值。</p>
<p>(2) 错误。一般 $n$ 阶方阵属于不同特征值的特征向量只保证线性无关，不一定正交；只有实对称矩阵（或正规矩阵）才保证属于不同特征值的特征向量正交。</p>
<p>(3) 正确。实对称矩阵可相似对角化，$k$ 重特征值 $\lambda_i$ 对应的线性无关特征向量个数为 $n-r(\lambda_iE-A)=k$。</p>
<p>(4) 正确。对每个 $k$ 重特征值对应的 $k$ 个线性无关特征向量施密特正交化、单位化，得到 $k$ 个规范正交特征向量；不同特征值的特征向量已正交（且实对称矩阵必可对角化），合计 $n$ 个构成规范正交向量组。</p>
<p>(5) 正确。实对称矩阵存在正交矩阵 $Q$ 使 $Q^{-1}AQ=Q^{\mathrm{T}}AQ=\Lambda$，同一个 $Q$ 既说明 $A$ 与 $\Lambda$ 合同，也说明 $A$ 与 $\Lambda$ 相似。</p>`
      },
      {
        id: 'hw-12-6-8-2-1',
        no: '习题 6.8 第 2(1) 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`求正交矩阵，将实对称矩阵
$$A=\begin{pmatrix} 1 & 2 & 2 \\ 2 & 1 & 2 \\ 2 & 2 & 1 \end{pmatrix}$$
化为对角矩阵。`,
        options: [],
        answer: String.raw`$Q=\begin{pmatrix} -\frac{\sqrt{2}}{2} & -\frac{\sqrt{6}}{6} & \frac{\sqrt{3}}{3} \\ \frac{\sqrt{2}}{2} & -\frac{\sqrt{6}}{6} & \frac{\sqrt{3}}{3} \\ 0 & \frac{\sqrt{6}}{3} & \frac{\sqrt{3}}{3} \end{pmatrix}$，$Q^{-1}AQ=Q^{\mathrm{T}}AQ=\operatorname{diag}(-1,-1,5)$。`,
        explain: String.raw`<p>【踩分点】实对称矩阵必可正交对角化；重根的特征向量要先施密特正交化再单位化，各列与对角元顺序一一对应。</p>
<p>特征方程：$|\lambda E-A|=(\lambda+1)^2(\lambda-5)=0$，特征值 $\lambda_1=\lambda_2=-1,\ \lambda_3=5$。</p>
<p>对 $\lambda=-1$：解 $(-E-A)x=0$，基础解系 $\alpha_1=(-1,1,0)^{\mathrm{T}},\ \alpha_2=(-1,0,1)^{\mathrm{T}}$。正交化：$\beta_1=\alpha_1=(-1,1,0)^{\mathrm{T}}$，$\beta_2=\alpha_2-\frac{(\alpha_2,\beta_1)}{(\beta_1,\beta_1)}\beta_1=\left(-\frac{1}{2},-\frac{1}{2},1\right)^{\mathrm{T}}$。</p>
<p>对 $\lambda=5$：解 $(5E-A)x=0$，基础解系 $\alpha_3=(1,1,1)^{\mathrm{T}}$（与 $\beta_1,\beta_2$ 自动正交）。</p>
<p>单位化：$\gamma_1=\left(-\frac{\sqrt{2}}{2},\frac{\sqrt{2}}{2},0\right)^{\mathrm{T}}$，$\gamma_2=\left(-\frac{\sqrt{6}}{6},-\frac{\sqrt{6}}{6},\frac{\sqrt{6}}{3}\right)^{\mathrm{T}}$，$\gamma_3=\left(\frac{\sqrt{3}}{3},\frac{\sqrt{3}}{3},\frac{\sqrt{3}}{3}\right)^{\mathrm{T}}$，拼成 $Q=(\gamma_1,\gamma_2,\gamma_3)$，即 $Q^{-1}AQ=\operatorname{diag}(-1,-1,5)$。</p>`
      },
      {
        id: 'hw-12-6-8-3-3',
        no: '习题 6.8 第 3(3) 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`用正交变换化二次型为标准形：
(3) $f=2x_1x_2+2x_1x_3-2x_1x_4-2x_2x_3+2x_3x_4+2x_2x_4$。`,
        options: [],
        answer: String.raw`$Q=\begin{pmatrix} \frac{\sqrt{2}}{2} & \frac{\sqrt{6}}{6} & \frac{\sqrt{3}}{6} & \frac{1}{2} \\ \frac{\sqrt{2}}{2} & -\frac{\sqrt{6}}{6} & -\frac{\sqrt{3}}{6} & -\frac{1}{2} \\ 0 & \frac{\sqrt{6}}{3} & -\frac{\sqrt{3}}{6} & -\frac{1}{2} \\ 0 & 0 & -\frac{\sqrt{3}}{2} & \frac{1}{2} \end{pmatrix}$，令 $x=Qy$ 得标准形 $f=y_1^2+y_2^2+y_3^2-3y_4^2$。`,
        explain: String.raw`<p>二次型矩阵为
$$A=\begin{pmatrix} 0 & 1 & 1 & -1 \\ 1 & 0 & -1 & 1 \\ 1 & -1 & 0 & 1 \\ -1 & 1 & 1 & 0 \end{pmatrix}.$$
特征方程：$|\lambda E-A|=(\lambda-1)^3(\lambda+3)=0$，特征值 $\lambda_1=\lambda_2=\lambda_3=1,\ \lambda_4=-3$。</p>
<p>对 $\lambda=1$：解 $(E-A)x=0$，得基础解系 $\xi_1=(1,1,0,0)^{\mathrm{T}},\ \xi_2=(1,0,1,0)^{\mathrm{T}},\ \xi_3=(1,0,0,-1)^{\mathrm{T}}$。对 $\lambda=-3$：解 $(-3E-A)x=0$，得基础解系 $\xi_4=(1,-1,-1,1)^{\mathrm{T}}$。</p>
<p>对 $\xi_1,\xi_2,\xi_3$ 施密特正交化：$\beta_1=(1,1,0,0)^{\mathrm{T}}$，$\beta_2=\left(\frac{1}{2},-\frac{1}{2},1,0\right)^{\mathrm{T}}$，$\beta_3=\left(\frac{1}{3},-\frac{1}{3},-\frac{1}{3},-1\right)^{\mathrm{T}}$。单位化得 $\eta_1,\eta_2,\eta_3,\eta_4$（依次为 $\frac{1}{\sqrt2}\beta_1$、$\frac{\sqrt6}{3}\beta_2$、$\frac{\sqrt3}{2}\beta_3$、$\frac{1}{2}\xi_4$），拼成正交矩阵 $Q=(\eta_1,\eta_2,\eta_3,\eta_4)$。经正交变换 $x=Qy$，$f=y_1^2+y_2^2+y_3^2-3y_4^2$。</p>`
      },
      {
        id: 'hw-12-6-9-1',
        no: '习题 6.9 第 1 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`求二次型 $f(x_1,x_2,x_3)=-2x_1x_2+2x_1x_3+2x_2x_3$ 的正、负惯性指标和符号差。`,
        options: [],
        answer: String.raw`正惯性指标为 $2$，负惯性指标为 $1$，符号差为 $1$。`,
        explain: String.raw`<p>二次型的对称矩阵为
$$A=\begin{pmatrix} 0 & -1 & 1 \\ -1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}.$$
特征多项式：
$$|\lambda E-A|=\begin{vmatrix} \lambda & 1 & -1 \\ 1 & \lambda & -1 \\ -1 & -1 & \lambda \end{vmatrix}=(\lambda-1)^2(\lambda+2),$$
故特征值为 $1,1,-2$。经正交变换可化为标准形 $y_1^2+y_2^2-2y_3^2$，从而正惯性指标为 $2$，负惯性指标为 $1$，符号差 $=2-1=1$。</p>`
      },
      {
        id: 'hw-12-6-9-2',
        no: '习题 6.9 第 2 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`已知二次型 $f(x_1,x_2,x_3)=x_1^2-x_2^2+2ax_1x_3+4x_2x_3$ 的负惯性指标是 $1$，求参数 $a$ 的取值范围。`,
        options: [],
        answer: String.raw`$-2\le a\le 2$。`,
        explain: String.raw`<p>用拉格朗日配方法：
$$f=(x_1+ax_3)^2-a^2x_3^2-x_2^2+4x_2x_3=(x_1+ax_3)^2-(x_2-2x_3)^2+(4-a^2)x_3^2.$$
令 $y_1=x_1+ax_3,\ y_2=x_2-2x_3,\ y_3=x_3$（可逆线性变换），得标准形 $f=y_1^2-y_2^2+(4-a^2)y_3^2$。</p>
<p>【踩分点】标准形中已有 $1$ 个负平方项 $-y_2^2$，故负惯性指标为 $1$ 当且仅当 $4-a^2\ge 0$（等于 $0$ 时该项为 $0$，不增加负项），解得 $-2\le a\le 2$。</p>`
      },
      {
        id: 'hw-12-6-10-1',
        no: '习题 6.10 第 1 题',
        type: 'judge',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 若对于某一非零向量 $x$，实二次型 $x^{\mathrm{T}}Ax=0$，则该二次型既不正定也不负定；
(2) 一个实二次型，若不正定则必负定；
(3) $n$ 元实二次型正定的充要条件是其负惯性指标为 $0$；
(4) 若 $n$ 元实二次型的秩小于 $n$，则二次型不正定；
(5) $n$ 阶实对称矩阵 $A$ 正定的充要条件是其 $n$ 个特征值非负；
(6) 正定矩阵是实对称方阵；
(7) 正定矩阵是满秩方阵；
(8) 若 $|A|\le 0$，则实对称矩阵 $A$ 必不正定；
(9) 若 $|A|\lt 0$，则实对称矩阵 $A$ 必负定；
(10) $n$ 阶实对称矩阵 $A$ 负定的充要条件是 $A$ 的各阶顺序主子式均小于零。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 错误；(3) 错误；(4) 正确；(5) 错误；(6) 正确；(7) 正确；(8) 正确；(9) 错误；(10) 错误。`,
        explain: String.raw`<p>(1) 正确。正定要求对任意 $x\neq 0$ 都有 $x^{\mathrm{T}}Ax\gt 0$，负定要求都有 $x^{\mathrm{T}}Ax\lt 0$；存在非零 $x$ 使 $x^{\mathrm{T}}Ax=0$，故既不正定也不负定。</p>
<p>(2) 错误。除正定、负定外，还有半正定、半负定、不定等情形。例如 $f=x_1^2$ 半正定但不正定也不负定。</p>
<p>(3) 错误。正定的充要条件是正惯性指标为 $n$（即 $n$ 个特征值全为正）。负惯性指标为 $0$ 只说明标准形无负平方项，可能含零平方项，例如 $f=x_2^2+2x_3^2$（三元）负惯性指标为 $0$ 但不正定。</p>
<p>(4) 正确。秩小于 $n$ 即 $A$ 不满秩，$|A|=0$，存在非零 $x$ 使 $Ax=0$，从而 $x^{\mathrm{T}}Ax=0$，故不正定（正定矩阵必满秩）。</p>
<p>(5) 错误。应为 $n$ 个特征值全大于 $0$；“非负”允许零特征值，此时只是半正定。</p>
<p>(6) 正确。正定矩阵的定义前提是实二次型的矩阵，故必为实对称方阵。</p>
<p>(7) 正确。正定矩阵的各阶顺序主子式全大于 $0$，特别地 $|A|\gt 0$，故满秩。</p>
<p>(8) 正确。正定的必要条件是最高阶顺序主子式 $|A|\gt 0$；若 $|A|\le 0$，必不正定。</p>
<p>(9) 错误。负定的充要条件是奇数阶顺序主子式为负、偶数阶顺序主子式为正。仅 $|A|\lt 0$ 无法确定是否负定（例如二阶矩阵 $\operatorname{diag}(-1,-1)$ 负定，但 $\begin{pmatrix}1&0\\0&-2\end{pmatrix}$ 中 $|A|\lt 0$ 却不定）。</p>
<p>(10) 错误。应为奇数阶顺序主子式均小于零、偶数阶顺序主子式均大于零。</p>`
      },
      {
        id: 'hw-12-6-10-2',
        no: '习题 6.10 第 2 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`判断下列实二次型的正定性：
(1) $f=10x_1^2+4x_2^2+x_3^2+2x_1x_2-2x_2x_3-4x_1x_3$；
(2) $f=-5x_1^2-6x_2^2-4x_3^2+4x_1x_2+4x_1x_3$；
(3) $f=2x_1^2+x_2^2-4x_1x_2-4x_2x_3$。`,
        options: [],
        answer: String.raw`(1) 正定；(2) 负定；(3) 既非正定也非负定。`,
        explain: String.raw`<p>【踩分点】先用顺序主子式判别：正定需 $\Delta_1,\Delta_2,\Delta_3$ 全 $\gt 0$；负定需 $\Delta_1\lt 0,\ \Delta_2\gt 0,\ \Delta_3\lt 0$。</p>
<p>(1) $A=\begin{pmatrix}10&1&-2\\1&4&-1\\-2&-1&1\end{pmatrix}$，$\Delta_1=10\gt 0$，$\Delta_2=\begin{vmatrix}10&1\\1&4\end{vmatrix}=39\gt 0$，$\Delta_3=|A|=17\gt 0$，故 $A$ 正定，$f$ 正定。</p>
<p>(2) $A=\begin{pmatrix}-5&2&2\\2&-6&0\\2&0&-4\end{pmatrix}$，$\Delta_1=-5\lt 0$，$\Delta_2=\begin{vmatrix}-5&2\\2&-6\end{vmatrix}=26\gt 0$，$\Delta_3=|A|=-80\lt 0$，故 $A$ 负定，$f$ 负定。</p>
<p>(3) $A=\begin{pmatrix}2&-2&0\\-2&1&-2\\0&-2&0\end{pmatrix}$，$\Delta_1=2\gt 0$，$\Delta_2=\begin{vmatrix}2&-2\\-2&1\end{vmatrix}=-2\lt 0$，$\Delta_3=|A|=-8\lt 0$，符号不满足正定或负定的条件，故 $A$ 既非正定又非负定，$f$ 不定。</p>`
      },
      {
        id: 'hw-12-6-10-3',
        no: '习题 6.10 第 3 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`$t$ 取何值时，矩阵 $\begin{pmatrix} 1 & 1 & 2 \\ 1 & t & 0 \\ 2 & 0 & t \end{pmatrix}$ 是正定的？`,
        options: [],
        answer: String.raw`$t\gt 5$。`,
        explain: String.raw`<p>实对称矩阵正定的充要条件是各阶顺序主子式均大于零：
$$\Delta_1=|1|=1\gt 0,\qquad \Delta_2=\begin{vmatrix}1&1\\1&t\end{vmatrix}=t-1\gt 0,$$
$$\Delta_3=\begin{vmatrix}1&1&2\\1&t&0\\2&0&t\end{vmatrix}=t^2-5t=t(t-5)\gt 0.$$
由 $\Delta_2\gt 0$ 得 $t\gt 1$；由 $t(t-5)\gt 0$ 得 $t\lt 0$ 或 $t\gt 5$；取交集得 $t\gt 5$。</p>`
      },
      {
        id: 'hw-12-6-10-4',
        no: '习题 6.10 第 4 题',
        type: 'calc',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`$t$ 取何值时，$f(x_1,x_2,x_3)=x_1^2+2x_2^2+tx_3^2+2x_1x_2+4x_1x_3+6x_2x_3$ 为正定二次型？`,
        options: [],
        answer: String.raw`$t\gt 5$。`,
        explain: String.raw`<p>$f$ 的矩阵为 $A=\begin{pmatrix}1&1&2\\1&2&3\\2&3&t\end{pmatrix}$。由定理 6.20，$f$ 正定 $\iff$ 各阶顺序主子式均大于零：
$$\Delta_1=1\gt 0,\qquad \Delta_2=\begin{vmatrix}1&1\\1&2\end{vmatrix}=1\gt 0,\qquad \Delta_3=|A|=t-5\gt 0,$$
故当 $t\gt 5$ 时 $f$ 为正定二次型。</p>
<p><strong>勘误说明：</strong>原作业答案将 $\Delta_2$ 误印为 $2\gt 0$，正确应为 $\Delta_2=1\gt 0$；最终答案 $t\gt 5$ 不变。</p>`
      },
      {
        id: 'hw-12-6-10-6',
        no: '习题 6.10 第 6 题',
        type: 'proof',
        chapter: 'ch06',
        points: 0,
        stem: String.raw`设 $A$ 为 $n$ 阶正定矩阵，证明 $A^*$ 为正定矩阵。`,
        options: [],
        answer: String.raw`$A^*$ 是实对称矩阵且其特征值 $\frac{|A|}{\lambda_i}$ 全为正，故 $A^*$ 正定。`,
        explain: String.raw`<p>【踩分点】正定矩阵的证明要抓两条：① 实对称；② 特征值全为正（或顺序主子式全正）。</p>
<p>因 $A$ 正定，故 $A$ 为实对称矩阵且其特征值 $\lambda_1,\dots,\lambda_n$ 全为正数，所以 $|A|=\lambda_1\cdots\lambda_n\gt 0$，$A$ 可逆。于是
$$(A^*)^{\mathrm{T}}=(|A|A^{-1})^{\mathrm{T}}=|A|(A^{\mathrm{T}})^{-1}=|A|A^{-1}=A^*,$$
即 $A^*$ 为实对称矩阵。</p>
<p>又 $A^{-1}$ 的特征值为 $\frac{1}{\lambda_i}\gt 0$，而 $A^*=|A|A^{-1}$，故 $A^*$ 的特征值为 $\frac{|A|}{\lambda_i}\gt 0\ (i=1,\dots,n)$。</p>
<p>综上，$A^*$ 是实对称矩阵且全部特征值为正，所以 $A^*$ 是正定矩阵。</p>`
      }
    ]
  });
  /* ==========================================================
     2. 第十一次作业（第 5 章 习题 5.2 后~5.4）
     ========================================================== */
  groups.push({
    id: 'hw-11',
    category: 'homework',
    title: '第十一次作业（第 5 章 习题 5.2~5.4）',
    shortTitle: '第十一次作业',
    source: '试题/02_第十一次作业答案（互评参考）',
    note: '对应教材第 5 章习题 5.2 后~5.4（特征向量性质、相似与相似对角化）',
    items: [
      {
        id: 'hw-11-5-2-1',
        no: '习题 5.2 第 1(2)(3)(9)(10) 题',
        type: 'judge',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(2) 方阵 $A$ 的属于一重特征值的线性无关的特征向量只有一个；
(3) 有 $n$ 个互异的特征值的 $n$ 阶方阵 $A$ 必有 $n$ 个线性无关的特征向量；
(9) 若 $\xi_{i1},\xi_{i2}$ 是矩阵 $A$ 的属于特征值 $\lambda_i$ 的任意两个特征向量，当实数 $k_1,k_2$ 不全为零时，$k_1\xi_{i1}+k_2\xi_{i2}$ 也是 $A$ 的属于特征值 $\lambda_i$ 的特征向量；
(10) 若 $\xi_{i1},\xi_{i2}$ 是矩阵 $A$ 的属于特征值 $\lambda_i$ 的两个线性无关的特征向量，当实数 $k_1,k_2$ 不全为零时，$k_1\xi_{i1}+k_2\xi_{i2}$ 是 $A$ 的属于特征值 $\lambda_i$ 的特征向量。`,
        options: [],
        answer: String.raw`(2) 正确；(3) 正确；(9) 错误；(10) 正确。`,
        explain: String.raw`<p>(2) 正确。一重特征值对应的线性无关特征向量的个数不超过 $1$，而任一特征值至少对应一个线性无关的特征向量，故恰有一个。</p>
<p>(3) 正确。$n$ 个互异特征值各对应一个线性无关特征向量；由定理 5.5，属于不同特征值的特征向量线性无关，故这 $n$ 个特征向量合起来线性无关。</p>
<p>(9) 错误。特征向量必须非零，而 $\xi_{i1},\xi_{i2}$ 可能成比例，例如 $\xi_{i1}=2\xi_{i2}$ 时取 $k_1=1,k_2=-2$，则 $k_1\xi_{i1}+k_2\xi_{i2}=0$，不是特征向量。</p>
<p>(10) 正确。因 $\xi_{i1},\xi_{i2}$ 线性无关，只有 $k_1=k_2=0$ 时 $k_1\xi_{i1}+k_2\xi_{i2}=0$；当 $k_1,k_2$ 不全为零时该组合为非零向量，且由 $A(k_1\xi_{i1}+k_2\xi_{i2})=\lambda_i(k_1\xi_{i1}+k_2\xi_{i2})$，故它是属于 $\lambda_i$ 的特征向量。</p>`
      },
      {
        id: 'hw-11-5-2-6',
        no: '习题 5.2 第 6 题',
        type: 'proof',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`证明：设 $\xi_1,\xi_2$ 分别为 $A$ 的属于特征值 $\lambda_1,\lambda_2$ 的特征向量，且 $\lambda_1\neq\lambda_2$，则 $\xi_1+\xi_2$ 不是 $A$ 的特征向量。`,
        options: [],
        answer: String.raw`反证：若 $\xi_1+\xi_2$ 是属于 $\lambda$ 的特征向量，则 $(\lambda-\lambda_1)\xi_1+(\lambda-\lambda_2)\xi_2=0$；由 $\xi_1,\xi_2$ 线性无关得 $\lambda=\lambda_1=\lambda_2$，与 $\lambda_1\neq\lambda_2$ 矛盾。`,
        explain: String.raw`<p>【踩分点】必须说明 $\xi_1+\xi_2\neq 0$（由属于不同特征值的特征向量线性无关保证），并用到 $\xi_1,\xi_2$ 线性无关。</p>
<p>反证：假设 $\xi_1+\xi_2$ 是 $A$ 的属于特征值 $\lambda$ 的特征向量，则
$$A(\xi_1+\xi_2)=\lambda(\xi_1+\xi_2)=\lambda\xi_1+\lambda\xi_2.$$
另一方面 $A(\xi_1+\xi_2)=A\xi_1+A\xi_2=\lambda_1\xi_1+\lambda_2\xi_2$，故
$$(\lambda-\lambda_1)\xi_1+(\lambda-\lambda_2)\xi_2=0.$$
由 $\lambda_1\neq\lambda_2$ 及定理 5.5，$\xi_1,\xi_2$ 线性无关，因此 $\lambda-\lambda_1=\lambda-\lambda_2=0$，即 $\lambda_1=\lambda_2$，矛盾。故 $\xi_1+\xi_2$ 不是 $A$ 的特征向量。</p>`
      },
      {
        id: 'hw-11-5-2-7',
        no: '习题 5.2 第 7 题',
        type: 'proof',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`设 $A$ 为 $n$ 阶矩阵，证明：齐次线性方程组 $Ax=0$ 有非零解的充要条件是 $A$ 有零特征值。`,
        options: [],
        answer: String.raw`$Ax=0$ 有非零解 $\iff |A|=0\iff |0E-A|=(-1)^n|A|=0\iff 0$ 是 $A$ 的特征值。`,
        explain: String.raw`<p>【踩分点】把“有非零解”“$|A|=0$”“$|0E-A|=0$”三者串成充要链条。</p>
<p>必要性：若 $Ax=0$ 有非零解，则系数行列式 $|A|=0$，于是 $|0E-A|=|-A|=(-1)^n|A|=0$，所以 $0$ 是 $A$ 的特征值。</p>
<p>充分性：若 $0$ 是 $A$ 的特征值，则 $|0E-A|=|-A|=(-1)^n|A|=0$，故 $|A|=0$，从而齐次方程组 $Ax=0$ 有非零解。</p>`
      },
      {
        id: 'hw-11-5-2-8',
        no: '习题 5.2 第 8 题',
        type: 'proof',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`设 $A,B$ 为 $n$ 阶矩阵，且 $A$ 可逆，证明 $AB$ 与 $BA$ 有相同的特征值。`,
        options: [],
        answer: String.raw`证特征多项式相同：$|\lambda E-AB|=|\lambda E-BA|$；或由 $BA=A^{-1}(AB)A$ 知 $AB\sim BA$，相似矩阵特征值相同。`,
        explain: String.raw`<p>【踩分点】“同阶方阵特征值相同”只需证特征多项式相同，或证两矩阵相似。</p>
<p>方法 1（特征多项式）：因 $A$ 可逆，
$$|\lambda E-AB|=|\lambda E-AB|\cdot|A^{-1}A|=|A^{-1}(\lambda E-AB)A|=|\lambda E-BA|,$$
其中 $A^{-1}(\lambda E)A=\lambda E$，$A^{-1}(AB)A=BA$。故 $AB$ 与 $BA$ 的特征多项式相同，特征值相同。</p>
<p>方法 2（相似）：当 $A$ 可逆时，$BA=A^{-1}(AB)A$，即 $AB\sim BA$；相似矩阵有相同的特征多项式与特征值，故 $AB$ 与 $BA$ 特征值相同。</p>`
      },
      {
        id: 'hw-11-5-3-1',
        no: '习题 5.3 第 1 题',
        type: 'judge',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 矩阵 $A=\begin{pmatrix}1&0&0\\0&1&0\\0&0&2\end{pmatrix}$ 与 $B=\begin{pmatrix}1&0&0\\0&2&0\\0&0&1\end{pmatrix}$ 相似；
(2) 若 $A\sim B$，则 $|A|=|B|$；
(3) 若 $A\sim B$，则对于任意常数 $k$，$kE+A$ 与 $kE+B$ 相似；
(4) 若方阵 $A$ 相似于对角矩阵，则 $A$ 必为可逆矩阵；
(5) 若 $A\sim B$，则相应于同一个特征值，$A,B$ 的特征向量也相同。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 正确；(3) 正确；(4) 错误；(5) 错误。`,
        explain: String.raw`<p>(1) 正确。$A$ 与 $B$ 都是对角阵，交换第 2、3 行与第 2、3 列即得 $E(2,3)^{-1}AE(2,3)=B$，故相似。</p>
<p>(2) 正确。$P^{-1}AP=B\Rightarrow |B|=|P^{-1}||A||P|=|A|$。</p>
<p>(3) 正确。$P^{-1}(kE+A)P=kP^{-1}EP+P^{-1}AP=kE+B$，故 $kE+A\sim kE+B$。</p>
<p>(4) 错误。相似于对角矩阵只保证可对角化，不保证可逆；例如零矩阵、$\operatorname{diag}(0,1)$ 都可逆性不成立（本身即对角阵但 $|A|=0$）。</p>
<p>(5) 错误。若 $A\xi=\lambda\xi$，则 $B(P^{-1}\xi)=P^{-1}APP^{-1}\xi=P^{-1}A\xi=\lambda(P^{-1}\xi)$，可见 $B$ 的对应特征向量是 $P^{-1}\xi$，一般不等于 $\xi$。</p>`
      },
      {
        id: 'hw-11-5-3-2',
        no: '习题 5.3 第 2 题',
        type: 'calc',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`矩阵 $A=\begin{pmatrix}2&0&0\\0&0&1\\0&1&x\end{pmatrix}$ 与 $B=\begin{pmatrix}2&0&0\\0&y&0\\0&0&-1\end{pmatrix}$ 相似，求 $x,y$ 的值。`,
        options: [],
        answer: String.raw`$x=0,\ y=1$。`,
        explain: String.raw`<p>【踩分点】相似矩阵有相同的行列式与迹。</p>
<p>由 $A\sim B$ 得 $|A|=|B|$，即 $-2=-2y$，故 $y=1$。</p>
<p>又 $\operatorname{tr}(A)=2+0+x=2+x$，$\operatorname{tr}(B)=2+y-1=2+y-1$，代入 $y=1$ 得 $2+x=2$，故 $x=0$。</p>
<p>检验：$x=0,y=1$ 时 $A$ 的特征值为 $2,1,-1$，与 $B$ 相同，且 $A$ 可对角化，故 $A\sim B$。</p>`
      },
      {
        id: 'hw-11-5-3-3',
        no: '习题 5.3 第 3 题',
        type: 'calc',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`已知矩阵 $A=\begin{pmatrix}4&a\\2&b\end{pmatrix}$，$B=\begin{pmatrix}2&0\\0&-1\end{pmatrix}$，且 $A\sim B$，求 $a,b$ 的值及 $A,B$ 的特征值。`,
        options: [],
        answer: String.raw`$b=-3,\ a=-5$；$A$ 与 $B$ 的特征值均为 $2,-1$。`,
        explain: String.raw`<p>由 $A\sim B$ 得行列式与迹分别相等：
$$|A|=4b-2a=|B|=-2,\qquad \operatorname{tr}(A)=4+b=\operatorname{tr}(B)=2-1=1.$$
由 $4+b=1$ 得 $b=-3$；代入 $4b-2a=-2$ 得 $-12-2a=-2$，解得 $a=-5$。</p>
<p>相似矩阵特征值相同，$B=\operatorname{diag}(2,-1)$ 的特征值为 $2,-1$，故 $A$ 的特征值也为 $2,-1$。</p>`
      },
      {
        id: 'hw-11-5-4-1',
        no: '习题 5.4 第 1 题',
        type: 'judge',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 矩阵 $A=\begin{pmatrix}1&0&0\\0&1&0\\0&0&2\end{pmatrix}$ 与 $B=\begin{pmatrix}1&2&0\\0&1&0\\0&0&2\end{pmatrix}$ 相似；
(2) 若 $n$ 阶方阵 $A$ 相似于对角矩阵，则 $A$ 必有 $n$ 个线性无关的特征向量；
(3) 若 $A\sim B$，则 $A$ 与 $B$ 均相似于同一个对角矩阵；
(4) 若方阵 $A,B$ 有相同的特征值，则 $A\sim B$；
(5) 设 $\lambda$ 为 $n$ 阶方阵 $A$ 的一个 $k$ 重特征值，若 $A$ 相似于对角阵，则 $r(\lambda E-A)=n-k$。`,
        options: [],
        answer: String.raw`(1) 错误；(2) 正确；(3) 错误；(4) 错误；(5) 正确。`,
        explain: String.raw`<p>(1) 错误。$A,B$ 的特征值都是 $\lambda_1=1$（二重），$\lambda_2=2$。对 $B$ 的二重特征值 $1$，$E-B=\begin{pmatrix}0&-2&0\\0&0&0\\0&0&-1\end{pmatrix}$，$r(E-B)=2$，故 $3-r(E-B)=1\lt 2$，属于 $1$ 的线性无关特征向量只有 $1$ 个，$B$ 不可对角化；而 $A$ 是对角阵，可对角化且只能对角化为 $A$，故 $A$ 与 $B$ 不相似。</p>
<p>(2) 正确。$n$ 阶方阵可相似对角化的充要条件是有 $n$ 个线性无关的特征向量（$P$ 的 $n$ 个列向量）。</p>
<p>(3) 错误。$A\sim B$ 时二者未必都可对角化；即使都可对角化，对角矩阵对角元的排列次序也可能不同，不一定化为同一个对角矩阵。</p>
<p>(4) 错误。特征值相同只是相似的必要条件，不是充分条件。反例即 (1) 中 $A$ 与 $B$ 特征值相同但不相似（$B$ 不可对角化）。</p>
<p>(5) 正确。$A$ 可对角化时，$k$ 重特征值 $\lambda$ 对应 $k$ 个线性无关的特征向量，即 $(\lambda E-A)x=0$ 的基础解系含 $k$ 个向量，所以 $n-r(\lambda E-A)=k$，即 $r(\lambda E-A)=n-k$。</p>`
      },
      {
        id: 'hw-11-5-4-2',
        no: '习题 5.4 第 2 题',
        type: 'calc',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`下列矩阵哪些可以相似于对角矩阵？若能相似于对角矩阵，将矩阵相似对角化：
(1) $\begin{pmatrix}1&2\\3&2\end{pmatrix}$；
(2) $\begin{pmatrix}1&-3&3\\3&-5&3\\6&-6&4\end{pmatrix}$；
(3) $\begin{pmatrix}-3&1&-1\\-7&5&-1\\-6&6&-2\end{pmatrix}$；
(4) $\begin{pmatrix}0&1&1&-1\\1&0&-1&1\\1&-1&0&1\\-1&1&1&0\end{pmatrix}$。`,
        options: [],
        answer: String.raw`(1) 可对角化，$P=\begin{pmatrix}1&2\\-1&3\end{pmatrix}$，$\Lambda=\operatorname{diag}(-1,4)$；
(2) 可对角化，$P=\begin{pmatrix}1&-1&1\\1&0&1\\0&1&2\end{pmatrix}$，$\Lambda=\operatorname{diag}(-2,-2,4)$；
(3) 不可对角化（二重特征值 $-2$ 只对应 $1$ 个线性无关的特征向量）；
(4) 可对角化，$P=\begin{pmatrix}1&1&-1&1\\1&0&0&-1\\0&1&0&-1\\0&0&1&1\end{pmatrix}$，$\Lambda=\operatorname{diag}(1,1,1,-3)$。`,
        explain: String.raw`<p>【踩分点】先求特征值，再对每个重根检验 $n-r(\lambda E-A)$ 是否等于重数；可对角化时把对应的线性无关特征向量按列拼成 $P$，对角阵对角元顺序与 $P$ 的列一一对应，并注明 $P^{-1}AP=\Lambda$。</p>
<p>(1) $|\lambda E-A|=(\lambda+1)(\lambda-4)=0$，特征值 $\lambda_1=-1,\lambda_2=4$。$\lambda=-1$ 得 $\xi_1=(1,-1)^{\mathrm{T}}$，$\lambda=4$ 得 $\xi_2=(2,3)^{\mathrm{T}}$。两个互异特征值，必可对角化，取 $P=(\xi_1,\xi_2)$，$\Lambda=\operatorname{diag}(-1,4)$。</p>
<p>(2) $|\lambda E-A|=(\lambda+2)^2(\lambda-4)=0$，特征值 $\lambda_1=\lambda_2=-2,\lambda_3=4$。对 $\lambda=-2$：$(-2E-A)x=0$ 得基础解系 $\xi_1=(1,1,0)^{\mathrm{T}},\ \xi_2=(-1,0,1)^{\mathrm{T}}$，共 $2$ 个线性无关特征向量，等于重数，故可对角化；对 $\lambda=4$：得 $\xi_3=(1,1,2)^{\mathrm{T}}$。取 $P=(\xi_1,\xi_2,\xi_3)$，$\Lambda=\operatorname{diag}(-2,-2,4)$。</p>
<p>(3) $|\lambda E-A|=(\lambda+2)^2(\lambda-4)=0$，特征值 $-2,-2,4$。对二重特征值 $-2$：$-2E-A=\begin{pmatrix}1&-1&1\\7&-7&1\\6&-6&0\end{pmatrix}$，经行变换化为行阶梯形，秩为 $2$，故 $3-r(-2E-A)=1\lt 2$，属于 $-2$ 的线性无关特征向量只有 $1$ 个，不能对角化。</p>
<p>(4) $|\lambda E-A|=(\lambda-1)^3(\lambda+3)=0$，特征值 $1,1,1,-3$。对 $\lambda=1$：$E-A$ 经行变换化为 $\begin{pmatrix}1&-1&-1&1\\0&0&0&0\\0&0&0&0\\0&0&0&0\end{pmatrix}$，基础解系 $\xi_1=(1,1,0,0)^{\mathrm{T}},\ \xi_2=(1,0,1,0)^{\mathrm{T}},\ \xi_3=(-1,0,0,1)^{\mathrm{T}}$，共 $3$ 个，等于重数；对 $\lambda=-3$：得 $\xi_4=(1,-1,-1,1)^{\mathrm{T}}$。故可对角化，取 $P=(\xi_1,\xi_2,\xi_3,\xi_4)$，$\Lambda=\operatorname{diag}(1,1,1,-3)$。</p>`
      },
      {
        id: 'hw-11-5-4-3',
        no: '习题 5.4 第 3 题',
        type: 'proof',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`若 $A$ 可逆，且 $A\sim B$，证明 $A^*\sim B^*$，$A^m\sim B^m$（$m$ 为正整数）。`,
        options: [],
        answer: String.raw`由 $P^{-1}AP=B$ 得 $P^{-1}A^{-1}P=B^{-1}$，两边乘 $|A|=|B|$ 得 $P^{-1}A^*P=B^*$；又 $B^m=(P^{-1}AP)^m=P^{-1}A^mP$，故 $A^*\sim B^*$、$A^m\sim B^m$。`,
        explain: String.raw`<p>【踩分点】相似定义 $P^{-1}AP=B$；伴随公式 $A^*=|A|A^{-1}$；相似矩阵行列式相等。</p>
<p>(1) 因 $A\sim B$，存在可逆矩阵 $P$ 使 $P^{-1}AP=B$。两边取逆得 $P^{-1}A^{-1}P=B^{-1}$（注意 $(P^{-1}AP)^{-1}=P^{-1}A^{-1}P$）。由相似得 $|A|=|B|$，故 $A^*=|A|A^{-1}$、$B^*=|B|B^{-1}$，于是
$$P^{-1}A^*P=P^{-1}(|A|A^{-1})P=|A|P^{-1}A^{-1}P=|B|B^{-1}=B^*,$$
即 $A^*\sim B^*$。</p>
<p>(2) 由 $P^{-1}AP=B$ 得
$$B^m=(P^{-1}AP)^m=P^{-1}A(PP^{-1})A\cdots(PP^{-1})AP=P^{-1}A^mP,$$
故 $A^m\sim B^m$（$m$ 为正整数）。</p>`
      }
    ]
  });
  /* ==========================================================
     3. 第十次作业（第 5 章 习题 5.1~5.2 前）
     ========================================================== */
  groups.push({
    id: 'hw-10',
    category: 'homework',
    title: '第十次作业（第 5 章 习题 5.1~5.2）',
    shortTitle: '第十次作业',
    source: '试题/03_第十次作业答案（互评参考）',
    note: '对应教材第 5 章习题 5.1~5.2 前（特征值与特征向量）',
    items: [
      {
        id: 'hw-10-5-1-1',
        no: '习题 5.1 第 1 题',
        type: 'judge',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) $n$ 阶方阵 $A$ 的特征多项式 $|\lambda E-A|$ 是一个关于 $\lambda$ 的一元 $n$ 次多项式；
(2) 在复数域内，$n$ 阶方阵 $A$ 的特征值有且仅有 $n$ 个；
(3) $(\lambda_0E-A)x=0$ 的解向量是矩阵 $A$ 的属于特征值 $\lambda_0$ 的特征向量；
(4) 设 $\lambda_0$ 是 $n$ 阶方阵 $A$ 的一个特征值，$r(A)=r$，则矩阵 $A$ 的属于特征值 $\lambda_0$ 的线性无关的特征向量有 $r$ 个；
(5) 设有 $n$ 阶方阵 $A$、常数 $\lambda$ 及 $n$ 维向量 $\xi$，$\xi$ 是方阵 $A$ 的属于特征值 $\lambda$ 的特征向量的充分必要条件是 $A\xi=\lambda\xi$。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 正确；(3) 错误；(4) 错误；(5) 正确。`,
        explain: String.raw`<p>(1) 正确。$|\lambda E-A|=\lambda^n+a_1\lambda^{n-1}+\dots+a_{n-1}\lambda+a_n$ 是 $\lambda$ 的 $n$ 次多项式。</p>
<p>(2) 正确。特征方程 $|\lambda E-A|=0$ 是 $n$ 次方程，由代数基本定理在复数域内有且仅有 $n$ 个根（计重数），即 $A$ 有 $n$ 个特征值（计重数）。</p>
<p>(3) 错误。$(\lambda_0E-A)x=0$ 的解向量包含零向量，而特征向量要求是非零向量；应强调其非零解才是特征向量。</p>
<p>(4) 错误。属于 $\lambda_0$ 的线性无关特征向量个数等于 $n-r(\lambda_0E-A)$，不是 $r(A)$；一般 $n-r(\lambda_0E-A)\le n-r(A)$，两者不相等。</p>
<p>(5) 正确。在 $\xi\neq 0$ 的前提下，由特征值与特征向量定义，$A\xi=\lambda\xi\iff(\lambda E-A)\xi=0$，二者等价。</p>`
      },
      {
        id: 'hw-10-5-1-2',
        no: '习题 5.1 第 2(3)(4) 题',
        type: 'calc',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`求下列矩阵的特征值与特征向量：
(3) $A=\begin{pmatrix}-3&1&-1\\-7&5&-1\\-6&6&-2\end{pmatrix}$；
(4) $A=\begin{pmatrix}0&1&1&-1\\1&0&-1&1\\1&-1&0&1\\-1&1&1&0\end{pmatrix}$。`,
        options: [],
        answer: String.raw`(3) $\lambda_1=\lambda_2=-2,\ \lambda_3=4$；属于 $-2$ 的特征向量为 $k_1(1,1,0)^{\mathrm{T}}\ (k_1\neq 0)$，属于 $4$ 的特征向量为 $k_2(0,1,1)^{\mathrm{T}}\ (k_2\neq 0)$。
(4) $\lambda_1=\lambda_2=\lambda_3=1,\ \lambda_4=-3$；属于 $1$ 的特征向量为 $k_1(1,1,0,0)^{\mathrm{T}}+k_2(1,0,1,0)^{\mathrm{T}}+k_3(-1,0,0,1)^{\mathrm{T}}$（$k_1,k_2,k_3$ 不全为零），属于 $-3$ 的特征向量为 $k_4(1,-1,-1,1)^{\mathrm{T}}\ (k_4\neq 0)$。`,
        explain: String.raw`<p>【踩分点】特征向量必须注明 $k_i\neq 0$（或系数不全为零）；$(1,1,0)^{\mathrm{T}}$ 等为 $(λE-A)x=0$ 的基础解系。</p>
<p>(3) 特征方程 $|\lambda E-A|=(\lambda+2)^2(\lambda-4)=0$，特征值 $-2,-2,4$。$\lambda=-2$ 时 $-2E-A=\begin{pmatrix}1&-1&1\\7&-7&1\\6&-6&0\end{pmatrix}\to\begin{pmatrix}1&-1&0\\0&0&1\\0&0&0\end{pmatrix}$，基础解系 $\xi_1=(1,1,0)^{\mathrm{T}}$，特征向量 $k_1(1,1,0)^{\mathrm{T}}$；$\lambda=4$ 时 $4E-A=\begin{pmatrix}7&-1&1\\7&-1&1\\6&-6&6\end{pmatrix}\to\begin{pmatrix}1&0&0\\0&1&-1\\0&0&0\end{pmatrix}$，基础解系 $\xi_2=(0,1,1)^{\mathrm{T}}$，特征向量 $k_2(0,1,1)^{\mathrm{T}}$。</p>
<p>(4) $|\lambda E-A|=(\lambda-1)^3(\lambda+3)=0$，特征值 $1,1,1,-3$。$\lambda=1$ 时 $E-A=\begin{pmatrix}1&-1&-1&1\\-1&1&1&-1\\-1&1&1&-1\\1&-1&-1&1\end{pmatrix}\to\begin{pmatrix}1&-1&-1&1\\0&0&0&0\\0&0&0&0\\0&0&0&0\end{pmatrix}$，基础解系 $\xi_1=(1,1,0,0)^{\mathrm{T}},\ \xi_2=(1,0,1,0)^{\mathrm{T}},\ \xi_3=(-1,0,0,1)^{\mathrm{T}}$，特征向量为 $k_1\xi_1+k_2\xi_2+k_3\xi_3$（$k_1,k_2,k_3$ 不全为零）；$\lambda=-3$ 时 $-3E-A\to$ 行最简形，得基础解系 $\xi_4=(1,-1,-1,1)^{\mathrm{T}}$，特征向量 $k_4\xi_4\ (k_4\neq 0)$。</p>`
      },
      {
        id: 'hw-10-5-2-1',
        no: '习题 5.2 第 1(1)(4)(5)(6)(7)(8) 题',
        type: 'judge',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 方阵 $A$ 的一个特征值至少对应一个线性无关的特征向量；
(4) 对于同一个矩阵来说，一个特征向量只能属于一个特征值；
(5) 若 $n$ 阶方阵 $A$ 不可逆，则必有零特征值；
(6) 设三阶矩阵 $A$ 的特征值为 $1,-1,2$，则矩阵 $2E+A$ 可逆；
(7) 设 $\lambda_0$ 是方阵 $A$ 的一个特征值，则 $k+\lambda_0$ 是矩阵 $kE+A$ 的特征值（$k$ 是常数）；
(8) 如果 $\xi,\eta$ 是 $A$ 的属于特征值 $\lambda_0$ 的特征向量，则其任意线性组合 $k_1\xi+k_2\eta$ 都是 $A$ 的属于 $\lambda_0$ 的特征向量（$k_1,k_2$ 为任意实数）。`,
        options: [],
        answer: String.raw`(1) 正确；(4) 正确；(5) 正确；(6) 正确；(7) 正确；(8) 错误。`,
        explain: String.raw`<p>(1) 正确。$\lambda_0$ 为特征值则 $(\lambda_0E-A)x=0$ 有非零解，取任一非零解向量即为属于 $\lambda_0$ 的特征向量，单个非零向量线性无关。</p>
<p>(4) 正确。若 $A\xi=\lambda_1\xi=\lambda_2\xi$ 且 $\lambda_1\neq\lambda_2$，则 $(\lambda_1-\lambda_2)\xi=0$，与 $\xi\neq 0$ 矛盾。</p>
<p>(5) 正确。$A$ 不可逆 $\iff |A|=0$；又 $|A|=\lambda_1\lambda_2\cdots\lambda_n$（特征值之积），故至少有一个特征值为 $0$。</p>
<p>(6) 正确。$A$ 的特征值为 $1,-1,2$，则 $2E+A$ 的特征值为 $2+1=3,\ 2-1=1,\ 2+2=4$，全不为零，故 $|2E+A|=3\times1\times4=12\neq 0$，可逆。</p>
<p>(7) 正确。若 $A\xi=\lambda_0\xi\ (\xi\neq 0)$，则 $(kE+A)\xi=k\xi+\lambda_0\xi=(k+\lambda_0)\xi$，故 $k+\lambda_0$ 是 $kE+A$ 的特征值。</p>
<p>(8) 错误。当 $k_1=k_2=0$ 时 $k_1\xi+k_2\eta=0$，而零向量不是特征向量；需附加 $k_1,k_2$ 不全为零且 $\xi,\eta$ 线性无关等条件。</p>`
      },
      {
        id: 'hw-10-5-2-2',
        no: '习题 5.2 第 2 题',
        type: 'calc',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`设 $n$ 阶方阵 $A$ 满足等式 $A^2=E$，求 $A$ 的特征值。`,
        options: [],
        answer: String.raw`$A$ 的特征值只能是 $\pm 1$（即 $\lambda=1$ 或 $\lambda=-1$）。`,
        explain: String.raw`<p>设 $A\xi=\lambda\xi\ (\xi\neq 0)$，则 $A^2\xi=\lambda^2\xi$；又 $A^2=E$，故 $A^2\xi=\xi$，从而 $\lambda^2\xi=\xi$，即 $(\lambda^2-1)\xi=0$。因 $\xi\neq 0$，得 $\lambda^2-1=0$，所以 $\lambda=\pm1$。</p>
<p>（多项式法）$A^2=E\Rightarrow A^2-E=O$，特征值满足 $\lambda^2-1=0$，故 $\lambda=\pm1$。</p>`
      },
      {
        id: 'hw-10-5-2-3',
        no: '习题 5.2 第 3 题',
        type: 'calc',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`已知三阶方阵 $A$ 的三个特征值为 $\lambda_1=1,\lambda_2=2,\lambda_3=3$，分别求矩阵 $A^3$、$(2A)^{-1}$ 及 $A^*$ 的特征值。`,
        options: [],
        answer: String.raw`$A^3$ 的特征值为 $1,8,27$；$(2A)^{-1}$ 的特征值为 $\frac{1}{2},\frac{1}{4},\frac{1}{6}$；$A^*$ 的特征值为 $6,3,2$。`,
        explain: String.raw`<p>【踩分点】若 $A\xi=\lambda\xi$，则 $f(A)\xi=f(\lambda)\xi$；对应顺序要与 $\lambda_i=1,2,3$ 一致。</p>
<p>(1) $A^3\xi=\lambda^3\xi$，故 $A^3$ 的特征值为 $1^3,2^3,3^3$，即 $1,8,27$。</p>
<p>(2) $(2A)^{-1}=\frac{1}{2}A^{-1}$，特征值为 $\frac{1}{2\lambda_i}$；故为 $\frac{1}{2},\frac{1}{4},\frac{1}{6}$。</p>
<p>(3) $|A|=\lambda_1\lambda_2\lambda_3=6$，$A^*=|A|A^{-1}$，特征值为 $\frac{|A|}{\lambda_i}=\frac{6}{1},\frac{6}{2},\frac{6}{3}$，即 $6,3,2$。</p>`
      },
      {
        id: 'hw-10-5-2-4',
        no: '习题 5.2 第 4 题',
        type: 'calc',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`已知三阶方阵 $A$ 的三个特征值为 $\lambda_1=1,\lambda_2=-1,\lambda_3=2$，求：
(1) $B=2A^2-A+2E$ 的特征值；
(2) $B=2A^2-A+2E$ 的行列式的值。`,
        options: [],
        answer: String.raw`(1) $B$ 的特征值为 $3,5,8$；(2) $|B|=120$。`,
        explain: String.raw`<p>【踩分点】多项式矩阵 $f(A)$ 的特征值为 $f(\lambda)$，行列式等于全部特征值之积。</p>
<p>(1) 令 $f(\lambda)=2\lambda^2-\lambda+2$，则 $B=f(A)$ 的特征值为 $f(\lambda_i)$：
$$f(1)=2-1+2=3,\quad f(-1)=2+1+2=5,\quad f(2)=8-2+2=8.$$
故 $B$ 的三个特征值为 $3,5,8$。</p>
<p>(2) $|B|=\delta_1\delta_2\delta_3=3\times5\times8=120$。</p>`
      },
      {
        id: 'hw-10-5-2-5',
        no: '习题 5.2 第 5 题',
        type: 'calc',
        chapter: 'ch05',
        points: 0,
        stem: String.raw`设向量 $\xi=\begin{pmatrix}1\\1\\1\end{pmatrix}$ 是矩阵 $A=\begin{pmatrix}a&1&1\\2&0&1\\-1&2&2\end{pmatrix}$ 的属于特征值 $\lambda_0$ 的特征向量，求 $\lambda_0$ 和 $a$。`,
        options: [],
        answer: String.raw`$\lambda_0=3,\ a=1$。`,
        explain: String.raw`<p>由 $A\xi=\lambda_0\xi$ 得
$$\begin{pmatrix}a+2\\3\\3\end{pmatrix}=\lambda_0\begin{pmatrix}1\\1\\1\end{pmatrix},$$
即 $a+2=\lambda_0$，$3=\lambda_0$，$3=\lambda_0$，解得 $\lambda_0=3,\ a=1$。</p>`
      }
    ]
  });
  /* ==========================================================
     4. 第九次作业（第 4 章 习题 4.9~4.14）
     ========================================================== */
  groups.push({
    id: 'hw-09',
    category: 'homework',
    title: '第九次作业（第 4 章 习题 4.9~4.14）',
    shortTitle: '第九次作业',
    source: '试题/04_第九次作业答案（互评参考）',
    note: '对应教材第 4 章习题 4.9~4.14（向量组的秩、极大无关组、齐次/非齐次方程组）',
    items: [
      {
        id: 'hw-09-4-9-1',
        no: '习题 4.9 第 1 题',
        type: 'judge',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) $n$ 维向量空间 $\mathbf{R}^n$ 的秩为 $n$；
(2) 若两个向量组能够互相线性表示，则这两个向量组的秩相等；
(3) 若向量组的秩为 $r$，则该向量组中任意 $r$ 个线性无关的向量构成向量组的极大线性无关组；
(4) 若向量组的秩为 $r$，则该向量组中任何 $r+1$ 个向量皆线性相关；
(5) 若向量组的秩为 $r$，则该向量组中任何含 $r$ 个向量的线性无关组可互相线性表示；
(6) 对矩阵作行初等变换不改变矩阵的行秩；
(7) 对矩阵作列初等变换不改变矩阵的行秩；
(8) 因为矩阵的行向量组的秩等于列向量组的秩，所以矩阵的行向量组与列向量组等价；
(9) 设 $r(A)=r$，则矩阵 $A$ 的任意 $r$ 个行向量线性无关；
(10) 若 $r(A)=r$，则矩阵 $A$ 中与其 $r$ 阶非零子式对应的行、列向量组分别是矩阵 $A$ 的行、列向量组的极大线性无关组。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 正确；(3) 正确；(4) 正确；(5) 正确；(6) 正确；(7) 正确；(8) 错误；(9) 错误；(10) 正确。`,
        explain: String.raw`<p>(1) 正确。$\mathbf{R}^n$ 的标准基 $e_1,\dots,e_n$ 是含 $n$ 个向量的极大线性无关组，故秩为 $n$。</p>
<p>(2) 正确。能互相线性表示即两向量组等价，等价向量组的秩相等。</p>
<p>(3) 正确。秩为 $r$ 时极大无关组含 $r$ 个向量；任意含 $r$ 个向量的线性无关组不能再扩充，否则会得到含 $r+1$ 个向量的无关组，矛盾。</p>
<p>(4) 正确。若存在 $r+1$ 个向量线性无关，则极大无关组至少含 $r+1$ 个向量，与秩为 $r$ 矛盾。</p>
<p>(5) 正确。由 (3) 它们都是原向量组的极大线性无关组，极大线性无关组彼此等价，可互相线性表示。</p>
<p>(6) 正确。行初等变换不改变行向量组的秩（行秩），而矩阵的秩 $=$ 行秩 $=$ 列秩。</p>
<p>(7) 正确。列初等变换不改变矩阵的秩，而矩阵的秩等于行秩，故行秩不变。</p>
<p>(8) 错误。行秩等于列秩只说明数量相等，不说明行向量组与列向量组可以互相表示；两者维数往往不同（$m$ 维行向量与 $n$ 维列向量），不能互相线性表示。</p>
<p>(9) 错误。$r(A)=r$ 只说明行秩为 $r$，即存在 $r$ 个行向量线性无关；并非任意 $r$ 个行向量都线性无关。</p>
<p>(10) 正确。$r$ 阶非零子式对应的 $r$ 个行（列）向量线性无关；又因行秩、列秩均为 $r$，这 $r$ 个向量就是各自向量组的极大线性无关组。</p>`
      },
      {
        id: 'hw-09-4-9-2',
        no: '习题 4.9 第 2(1)(2) 题',
        type: 'calc',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`求下列各向量组的秩：
(1) $\alpha_1=(1,1,1),\ \alpha_2=(1,1,0),\ \alpha_3=(1,0,0),\ \alpha_4=(1,2,-3)$；
(2) $\alpha_1=(5,3,1,8)^{\mathrm{T}},\ \alpha_2=(2,1,0,3)^{\mathrm{T}},\ \alpha_3=(1,1,1,2)^{\mathrm{T}},\ \alpha_4=(1,0,-1,1)^{\mathrm{T}},\ \alpha_5=(3,2,1,5)^{\mathrm{T}}$。`,
        options: [],
        answer: String.raw`(1) 秩为 $3$；(2) 秩为 $2$。`,
        explain: String.raw`<p>【踩分点】把向量组写成矩阵（行向量按行排，列向量按列排），初等行变换不改变秩，矩阵的秩即为向量组的秩。</p>
<p>(1) 以各向量为行作矩阵 $A=\begin{pmatrix}1&1&1\\1&1&0\\1&0&0\\1&2&-3\end{pmatrix}\xrightarrow{r_2-r_1}\begin{pmatrix}1&1&1\\0&0&-1\\1&0&0\\0&1&-4\end{pmatrix}\to\cdots\to\begin{pmatrix}1&1&1\\0&-1&-1\\0&0&-1\\0&0&0\end{pmatrix}$，有 $3$ 个非零行，故 $r(A)=3$，向量组的秩为 $3$。</p>
<p>(2) 以各向量为列作矩阵 $A=(\alpha_1,\dots,\alpha_5)=\begin{pmatrix}5&2&1&1&3\\3&1&1&0&2\\1&0&1&-1&1\\8&3&2&1&5\end{pmatrix}$，经初等行变换化为 $\begin{pmatrix}1&0&1&-1&1\\0&1&-2&3&-1\\0&0&0&0&0\\0&0&0&0&0\end{pmatrix}$，有 $2$ 个非零行，故 $r(A)=2$，向量组的秩为 $2$。</p>`
      },
      {
        id: 'hw-09-4-10',
        no: '习题 4.10 第 (1)(2) 题',
        type: 'calc',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`求出下列各向量组的一个极大线性无关组，并将向量组的其余向量用极大线性无关组线性表示：
(1) $\alpha_1=(1,1,1),\ \alpha_2=(1,1,0),\ \alpha_3=(1,0,0),\ \alpha_4=(1,2,-3)$；
(2) $\alpha_1=(5,3,1,8)^{\mathrm{T}},\ \alpha_2=(2,1,0,3)^{\mathrm{T}},\ \alpha_3=(1,1,1,2)^{\mathrm{T}},\ \alpha_4=(1,0,-1,1)^{\mathrm{T}},\ \alpha_5=(3,2,1,5)^{\mathrm{T}}$。`,
        options: [],
        answer: String.raw`(1) 极大线性无关组 $\alpha_1,\alpha_2,\alpha_3$，且 $\alpha_4=-3\alpha_1+5\alpha_2-\alpha_3$；
(2) 极大线性无关组 $\alpha_1,\alpha_2$，且 $\alpha_3=\alpha_1-2\alpha_2$，$\alpha_4=-\alpha_1+3\alpha_2$，$\alpha_5=\alpha_1-\alpha_2$。`,
        explain: String.raw`<p>【踩分点】求极大无关组与表出系数必须把向量按列拼成矩阵，且全程只做初等行变换；主元列对应的原向量构成极大无关组，行最简形中各列数字即表出系数。</p>
<p>(1) 构造 $A=(\alpha_1^{\mathrm{T}},\alpha_2^{\mathrm{T}},\alpha_3^{\mathrm{T}},\alpha_4^{\mathrm{T}})=\begin{pmatrix}1&1&1&1\\1&1&0&2\\1&0&0&-3\end{pmatrix}$，行变换化为行最简形
$$C=\begin{pmatrix}1&0&0&-3\\0&1&0&5\\0&0&1&-1\end{pmatrix}.$$
主元列为前 3 列，故 $\alpha_1,\alpha_2,\alpha_3$ 是极大线性无关组；由 $C$ 的第 4 列得 $\alpha_4=-3\alpha_1+5\alpha_2-\alpha_3$。</p>
<p>(2) 以 $\alpha_1,\dots,\alpha_5$ 为列作矩阵 $A$，行变换化为
$$C=\begin{pmatrix}1&0&1&-1&1\\0&1&-2&3&-1\\0&0&0&0&0\\0&0&0&0&0\end{pmatrix}.$$
主元列对应 $\alpha_1,\alpha_2$，故极大线性无关组为 $\alpha_1,\alpha_2$；由 $C$ 的后 3 列得 $\alpha_3=\alpha_1-2\alpha_2$，$\alpha_4=-\alpha_1+3\alpha_2$，$\alpha_5=\alpha_1-\alpha_2$。</p>`
      },
      {
        id: 'hw-09-4-13-1',
        no: '习题 4.13 第 1 题',
        type: 'judge',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 若 $\xi_1,\xi_2$ 是 $Ax=0$ 的解向量，则 $\xi_1-\xi_2$ 也是 $Ax=0$ 的解向量；
(2) 若 $\xi_1,\xi_2$ 是 $Ax=0$ 的解向量，则 $\xi_1+2\xi_2$ 也是 $Ax=0$ 的解向量；
(3) 若 $\xi_1,\xi_2$ 是 $Ax=0$ 的基础解系，则 $\xi_1,\xi_1-\xi_2$ 也是 $Ax=0$ 的基础解系；
(4) 设 $Ax=0$ 为 $n$ 元齐次线性方程组且 $r(A)\lt n$，则 $Ax=0$ 的任意 $n-r(A)$ 个线性无关的解向量都是 $Ax=0$ 的基础解系；
(5) 矩阵 $A$ 的列向量组线性相关是齐次线性方程组 $Ax=0$ 有非零解的充分必要条件。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 正确；(3) 正确；(4) 正确；(5) 正确。`,
        explain: String.raw`<p>(1) 正确。$A(\xi_1-\xi_2)=A\xi_1-A\xi_2=0-0=0$。</p>
<p>(2) 正确。$A(\xi_1+2\xi_2)=A\xi_1+2A\xi_2=0+0=0$（齐次方程解的线性组合仍为解）。</p>
<p>(3) 正确。$\xi_1,\xi_1-\xi_2$ 均为 $Ax=0$ 的解；若 $k_1\xi_1+k_2(\xi_1-\xi_2)=0$，则 $(k_1+k_2)\xi_1-k_2\xi_2=0$，由 $\xi_1,\xi_2$ 线性无关得 $k_1=k_2=0$，故二者线性无关，且个数等于基础解系所含向量个数，故也是基础解系。</p>
<p>(4) 正确。解空间维数为 $n-r(A)$；任意 $n-r(A)$ 个线性无关的解向量都构成解空间的一组基，即基础解系。</p>
<p>(5) 正确。设 $A=(\alpha_1,\dots,\alpha_n)$，则 $Ax=0\iff x_1\alpha_1+\dots+x_n\alpha_n=0$；$Ax=0$ 有非零解 $\iff$ 存在不全为零的 $x_i$ 使该组合为零 $\iff$ 列向量组线性相关。</p>`
      },
      {
        id: 'hw-09-4-13-2',
        no: '习题 4.13 第 2(1)(2) 题',
        type: 'calc',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`求下列齐次线性方程组的一个基础解系及通解：
(1) $\begin{cases}x_1-2x_2+3x_3-4x_4=0,\\x_2-x_3+x_4=0,\\x_1+3x_2-3x_4=0,\\-7x_2+3x_3+x_4=0;\end{cases}$
(2) $\begin{cases}x_1-x_2+2x_4+x_5=0,\\3x_1-3x_2+7x_4=0,\\x_1-x_2+2x_3+3x_4+2x_5=0,\\2x_1-2x_2+2x_3+7x_4-3x_5=0.\end{cases}$`,
        options: [],
        answer: String.raw`(1) 基础解系 $\xi=(0,1,2,1)^{\mathrm{T}}$，通解 $x=k\xi$（$k$ 为任意常数）；
(2) 基础解系 $\xi_1=(1,1,0,0,0)^{\mathrm{T}},\ \xi_2=(-7,0,-2,3,1)^{\mathrm{T}}$，通解 $x=k_1\xi_1+k_2\xi_2$（$k_1,k_2$ 为任意常数）。`,
        explain: String.raw`<p>【踩分点】系数矩阵化为行最简形；非主元变量取自由变量，逐个令自由变量组为单位向量求基础解系；通解必须注明任意常数。</p>
<p>(1) 系数矩阵 $A=\begin{pmatrix}1&-2&3&-4\\0&1&-1&1\\1&3&0&-3\\0&-7&3&1\end{pmatrix}$ 行变换化为行最简形
$$\begin{pmatrix}1&0&0&0\\0&1&0&-1\\0&0&1&-2\\0&0&0&0\end{pmatrix}.$$
$r(A)=3\lt 4$，基础解系含 $4-3=1$ 个向量。同解方程组 $x_1=0,\ x_2=x_4,\ x_3=2x_4$。取自由变量 $x_4=1$，得 $\xi=(0,1,2,1)^{\mathrm{T}}$，通解 $x=k(0,1,2,1)^{\mathrm{T}}$。</p>
<p>(2) 系数矩阵行变换化为行最简形
$$\begin{pmatrix}1&-1&0&0&7\\0&0&1&0&2\\0&0&0&1&-3\\0&0&0&0&0\end{pmatrix}.$$
$r(A)=3\lt 5$，基础解系含 $5-3=2$ 个向量。同解方程组 $x_1=x_2-7x_5,\ x_3=-2x_5,\ x_4=3x_5$。取 $(x_2,x_5)=(1,0)$ 得 $\xi_1=(1,1,0,0,0)^{\mathrm{T}}$；取 $(0,1)$ 得 $\xi_2=(-7,0,-2,3,1)^{\mathrm{T}}$。通解 $x=k_1\xi_1+k_2\xi_2$（$k_1,k_2$ 为任意常数）。</p>`
      },
      {
        id: 'hw-09-4-14-1',
        no: '习题 4.14 第 1 题',
        type: 'judge',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 设 $\eta$ 是 $Ax=b$ 的解，$\xi_1,\xi_2$ 是其导出方程组 $Ax=0$ 的解，则 $\xi_1+2\xi_2+\eta$ 是 $Ax=b$ 的解；
(2) 设 $\eta_1,\eta_2$ 是 $Ax=b$ 的解，则 $\frac{1}{2}(\eta_1+\eta_2)+(\eta_1-\eta_2)$ 也是 $Ax=b$ 的解；
(3) 若 $Ax=b$ 有无穷多解，则其全体解向量构成向量空间；
(4) 方程组 $Ax=b$ 有解的充要条件是：列向量 $b$ 是矩阵 $A$ 的列向量组的线性组合；
(5) 若非齐次线性方程组 $Ax=b$ 有解，且 $A$ 的列向量组线性无关，则向量 $b$ 可由 $A$ 的列向量组线性表示且表示式唯一。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 正确；(3) 错误；(4) 正确；(5) 正确。`,
        explain: String.raw`<p>(1) 正确。$\xi_1+2\xi_2$ 是 $Ax=0$ 的解，又 $\eta$ 是 $Ax=b$ 的解，故 $A(\xi_1+2\xi_2+\eta)=0+0+b=b$。</p>
<p>(2) 正确。$\frac{1}{2}(\eta_1+\eta_2)$ 是 $Ax=b$ 的解（$A=\frac12(b+b)=b$），$\eta_1-\eta_2$ 是 $Ax=0$ 的解，二者相加仍为 $Ax=b$ 的解。</p>
<p>(3) 错误。非齐次方程组 $Ax=b$（$b\neq 0$）的解集不包含零向量，对加法与数乘不封闭，不构成向量空间；只有齐次方程组的解集才构成解空间。</p>
<p>(4) 正确。$Ax=b\iff x_1\alpha_1+\dots+x_n\alpha_n=b$，有解等价于 $b$ 可由 $A$ 的列向量组线性表示。</p>
<p>(5) 正确。$Ax=b$ 有解即 $b$ 可由 $A$ 的列向量组线性表示；列向量组线性无关时，表示系数唯一（否则两组系数相减得非零线性关系），故表示式唯一。</p>`
      },
      {
        id: 'hw-09-4-14-2',
        no: '习题 4.14 第 2(1)(2) 题',
        type: 'calc',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`求下列非齐次线性方程组解的结构：
(1) $\begin{cases}x_1+x_2+x_3+x_4+x_5=0,\\2x_1+x_3+x_4-4x_5=-1,\\x_2+2x_3+2x_4+6x_5=2,\\5x_1+4x_2+3x_3+3x_4-x_5=-2;\end{cases}$
(2) $\begin{cases}x_1+x_2+x_3+x_4+x_5=7,\\3x_1+x_2+2x_3+x_4-3x_5=-2,\\2x_2+x_3+2x_4+6x_5=23.\end{cases}$`,
        options: [],
        answer: String.raw`(1) 特解 $\eta_0=(-1,0,1,0,0)^{\mathrm{T}}$，导出组基础解系 $\xi_1=(0,0,-1,1,0)^{\mathrm{T}},\ \xi_2=(3,-2,-2,0,1)^{\mathrm{T}}$，通解 $x=\eta_0+k_1\xi_1+k_2\xi_2$（$k_1,k_2$ 为任意常数）。
(2) 特解 $\eta_0=\left(-\frac{9}{2},\frac{23}{2},0,0,0\right)^{\mathrm{T}}$，导出组基础解系 $\xi_1=\left(-\frac{1}{2},-\frac{1}{2},1,0,0\right)^{\mathrm{T}},\ \xi_2=(0,-1,0,1,0)^{\mathrm{T}},\ \xi_3=(2,-3,0,0,1)^{\mathrm{T}}$，通解 $x=\eta_0+k_1\xi_1+k_2\xi_2+k_3\xi_3$（$k_1,k_2,k_3$ 为任意常数）。`,
        explain: String.raw`<p>【踩分点】增广矩阵 $(A\mid b)$ 只做初等行变换化行最简形；先令自由变量全为 $0$ 求特解 $\eta_0$，再解导出组 $Ax=0$ 求基础解系，最后写 $\eta_0+k_1\xi_1+\dots$ 并注明“为任意常数”。</p>
<p>(1) $(A\mid b)\to\begin{pmatrix}1&0&0&0&-3&-1\\0&1&0&0&2&0\\0&0&1&1&2&1\\0&0&0&0&0&0\end{pmatrix}$，$r(A)=r(A\mid b)=3\lt 5$，有无穷多解。同解方程组 $x_1=-1+3x_5,\ x_2=-2x_5,\ x_3=1-x_4-2x_5$。令 $x_4=x_5=0$ 得特解 $\eta_0=(-1,0,1,0,0)^{\mathrm{T}}$；自由变量 $x_4,x_5$ 依次取 $(1,0),(0,1)$ 得导出组基础解系 $\xi_1=(0,0,-1,1,0)^{\mathrm{T}},\ \xi_2=(3,-2,-2,0,1)^{\mathrm{T}}$，通解如上。</p>
<p>(2) $(A\mid b)\to\begin{pmatrix}1&0&\frac{1}{2}&0&-2&-\frac{9}{2}\\0&1&\frac{1}{2}&1&3&\frac{23}{2}\\0&0&0&0&0&0\end{pmatrix}$，$r(A)=r(A\mid b)=2\lt 5$，有无穷多解。同解方程组 $x_1=-\frac{9}{2}-\frac{1}{2}x_3+2x_5,\ x_2=\frac{23}{2}-\frac{1}{2}x_3-x_4-3x_5$。令 $x_3=x_4=x_5=0$ 得 $\eta_0=\left(-\frac{9}{2},\frac{23}{2},0,0,0\right)^{\mathrm{T}}$；自由变量 $(x_3,x_4,x_5)$ 依次取 $(1,0,0),(0,1,0),(0,0,1)$ 得 $\xi_1=\left(-\frac{1}{2},-\frac{1}{2},1,0,0\right)^{\mathrm{T}},\ \xi_2=(0,-1,0,1,0)^{\mathrm{T}},\ \xi_3=(2,-3,0,0,1)^{\mathrm{T}}$，通解如上。</p>`
      },
      {
        id: 'hw-09-4-14-3',
        no: '习题 4.14 第 3(1) 题',
        type: 'calc',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`问 $a$ 取何值时，下列线性方程组有无穷多解？并给出无穷多解的结构：
$$\begin{cases}-2x_1+x_2+x_3=-2,\\x_1-2x_2+x_3=a,\\x_1+x_2-2x_3=a^2.\end{cases}$$`,
        options: [],
        answer: String.raw`当 $a=1$ 或 $a=-2$ 时有无穷多解：
$a=1$ 时通解为 $(1,0,0)^{\mathrm{T}}+k(1,1,1)^{\mathrm{T}}$；$a=-2$ 时通解为 $(2,2,0)^{\mathrm{T}}+k(1,1,1)^{\mathrm{T}}$（$k$ 为任意常数）。`,
        explain: String.raw`<p>【踩分点】对增广矩阵化行阶梯形，无穷多解条件为 $r(A)=r(A\mid b)\lt n=3$，即最后一行出现 $0=0$ 且系数矩阵秩小于 $3$。</p>
<p>增广矩阵行变换：
$$(A\mid b)\to\begin{pmatrix}1&1&-2&a^2\\0&-3&3&a-a^2\\0&0&0&a^2+a-2\end{pmatrix}.$$
当且仅当 $a^2+a-2=0$，即 $a=1$ 或 $a=-2$ 时，$r(A)=r(A\mid b)=2\lt 3$，方程组有无穷多解。</p>
<p>当 $a=1$ 时：$(A\mid b)\to\begin{pmatrix}1&0&-1&1\\0&1&-1&0\\0&0&0&0\end{pmatrix}$，同解方程组 $x_1=1+x_3,\ x_2=x_3$。取 $x_3=0$ 得特解 $(1,0,0)^{\mathrm{T}}$，导出组基础解系 $(1,1,1)^{\mathrm{T}}$，通解 $(1,0,0)^{\mathrm{T}}+k(1,1,1)^{\mathrm{T}}$。</p>
<p>当 $a=-2$ 时：$(A\mid b)\to\begin{pmatrix}1&0&-1&2\\0&1&-1&2\\0&0&0&0\end{pmatrix}$，同解方程组 $x_1=2+x_3,\ x_2=2+x_3$。取 $x_3=0$ 得特解 $(2,2,0)^{\mathrm{T}}$，通解 $(2,2,0)^{\mathrm{T}}+k(1,1,1)^{\mathrm{T}}$（$k$ 为任意常数）。</p>`
      }
    ]
  });
  /* ==========================================================
     5. 第八次作业（第 4 章 习题 4.7~4.8）
     ========================================================== */
  groups.push({
    id: 'hw-08',
    category: 'homework',
    title: '第八次作业（第 4 章 习题 4.7~4.8）',
    shortTitle: '第八次作业',
    source: '试题/05_第八次作业答案（互评参考）',
    note: '对应教材第 4 章习题 4.7~4.8（向量组等价、极大线性无关组）',
    items: [
      {
        id: 'hw-08-4-7-1',
        no: '习题 4.7 第 1 题',
        type: 'judge',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 等价的向量组所含向量的个数相同；
(2) 如果矩阵 $A$ 经行初等变换化为矩阵 $B$，则矩阵 $A$ 的行向量组与矩阵 $B$ 的行向量组等价；
(3) 如果矩阵 $A,B$ 同型且 $A$ 的行（列）向量组与矩阵 $B$ 的行（列）向量组等价，则矩阵 $A$ 与 $B$ 等价；
(4) 如果矩阵 $A$ 与 $B$ 等价，则矩阵 $A$ 的行向量组与矩阵 $B$ 的行向量组一定等价；
(5) 等价的向量组具有自反、对称、传递性，等价的矩阵也是如此。`,
        options: [],
        answer: String.raw`(1) 错误；(2) 正确；(3) 正确；(4) 错误；(5) 正确。`,
        explain: String.raw`<p>(1) 错误。等价只要求能互相线性表示，向量个数可以不同。例如 $\alpha_1,\alpha_2,\alpha_3$（且 $\alpha_3=\alpha_1+\alpha_2$）与 $\alpha_1,\alpha_2$ 可互相线性表示，但个数不同。</p>
<p>(2) 正确。行初等变换可逆，$B$ 的每个行向量都是 $A$ 的行向量的线性组合；反过来 $A$ 也可由 $B$ 经行变换得到，故 $A$ 的行向量组与 $B$ 的行向量组可互相表示，即等价。</p>
<p>(3) 正确。$A$ 与 $B$ 的行（列）向量组等价，说明 $B$ 的行（列）向量组可由 $A$ 的行（列）向量组表示，且反之亦然；对应初等行（列）变换把 $A$ 化为 $B$ 并把 $B$ 化为 $A$，故 $A$ 与 $B$ 等价。</p>
<p>(4) 错误。矩阵 $A$ 与 $B$ 等价可能用了行变换与列变换混合；只有全部是行变换或全部是列变换，才能保证相应行（列）向量组等价。</p>
<p>(5) 正确。向量组等价与矩阵等价都满足自反、对称、传递。</p>`
      },
      {
        id: 'hw-08-4-7-2',
        no: '习题 4.7 第 2 题',
        type: 'proof',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`证明向量组 $\alpha_1=(1,-1,4),\ \alpha_2=(1,0,3)$ 与向量组 $\beta_1=(1,1,2),\ \beta_2=(0,-1,1)$ 等价。`,
        options: [],
        answer: String.raw`$(\alpha_1,\alpha_2\mid\beta_1,\beta_2)\to\begin{pmatrix}1&0&-1&1\\0&1&2&-1\\0&0&0&0\end{pmatrix}$，得 $\beta_1=-\alpha_1+2\alpha_2,\ \beta_2=\alpha_1-\alpha_2$；反向可得 $\alpha_1=\beta_1+2\beta_2,\ \alpha_2=\beta_1+\beta_2$，故两向量组等价。`,
        explain: String.raw`<p>【踩分点】向量组等价 $\iff$ 两向量组可以互相线性表示；用 $(\alpha_1,\alpha_2\mid\beta_1,\beta_2)$ 行变换比较两向量组的秩与联合秩。</p>
<p>对列排矩阵 $(\alpha_1,\alpha_2\mid\beta_1,\beta_2)=\begin{pmatrix}1&1&1&0\\-1&0&1&-1\\4&3&2&1\end{pmatrix}$ 作初等行变换：
$$\to\begin{pmatrix}1&0&-1&1\\0&1&2&-1\\0&0&0&0\end{pmatrix}.$$
由行最简形：$r(\alpha_1,\alpha_2)=r(\alpha_1,\alpha_2\mid\beta_1,\beta_2)=2$，说明 $\beta_1,\beta_2$ 可由 $\alpha_1,\alpha_2$ 线性表示，且 $\beta_1=-\alpha_1+2\alpha_2,\ \beta_2=\alpha_1-\alpha_2$。同理可验证 $r(\beta_1,\beta_2)=r(\beta_1,\beta_2\mid\alpha_1,\alpha_2)=2$，即 $\alpha_1,\alpha_2$ 也可由 $\beta_1,\beta_2$ 线性表示（具体为 $\alpha_1=\beta_1+2\beta_2,\ \alpha_2=\beta_1+\beta_2$）。故两向量组等价。</p>`
      },
      {
        id: 'hw-08-4-8',
        no: '习题 4.8 第 (1)~(5) 题',
        type: 'judge',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 向量组的极大线性无关组是唯一的；
(2) 极大线性无关组唯一的向量组一定是线性无关的向量组；
(3) 一个向量组若含有非零向量，则该向量组必有极大线性无关组；
(4) 若两个向量组的极大线性无关组之间等价，则两个向量组等价；
(5) 若两个线性无关的向量组能够互相线性表示，则这两个向量组含有相同个数的向量。`,
        options: [],
        answer: String.raw`(1) 错误；(2) 错误；(3) 正确；(4) 正确；(5) 正确。`,
        explain: String.raw`<p>(1) 错误。极大无关组一般不唯一。例如 $\alpha_1=(1,1,1),\alpha_2=(0,2,5),\alpha_3=(1,3,6)=\alpha_1+\alpha_2$ 线性相关，但 $\{\alpha_1,\alpha_2\},\{\alpha_1,\alpha_3\},\{\alpha_2,\alpha_3\}$ 都是极大线性无关组。</p>
<p>(2) 错误。反例：向量组 $\{0,\alpha\}$（$\alpha\neq 0$）含零向量，故线性相关，但其极大线性无关组唯一，为 $\{\alpha\}$。</p>
<p>(3) 正确。所含非零向量必可扩充成极大线性无关组（有限向量组中从任一非零向量出发逐个加入能保持无关的向量，直至不能再扩充）。</p>
<p>(4) 正确。向量组与其极大线性无关组等价；两极大无关组等价，由等价的传递性，两原向量组等价。</p>
<p>(5) 正确。设两线性无关向量组分别含 $r,s$ 个向量，能互相线性表示，由定理 4.7 得 $r\le s$ 且 $s\le r$，故 $r=s$。</p>`
      }
    ]
  });
  /* ==========================================================
     6. 第七次作业（第 4 章 习题 4.3~4.6）
     ========================================================== */
  groups.push({
    id: 'hw-07',
    category: 'homework',
    title: '第七次作业（第 4 章 习题 4.3~4.6）',
    shortTitle: '第七次作业',
    source: '试题/06_第七次作业答案（互评参考）',
    note: '对应教材第 4 章习题 4.3~4.6（向量组线性相关性）',
    items: [
      {
        id: 'hw-07-4-3',
        no: '习题 4.3 第 (1)~(5) 题',
        type: 'judge',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 若两个自由向量长度相同、方向一致，但是起点不同，则这两个向量不同；
(2) 两个方向相同或方向相反的自由向量，必然共线；
(3) 零向量的所有分量为零；
(4) 零向量与任何向量平行或垂直；
(5) 一个 $m\times n$ 矩阵对应一个 $m$ 维列向量组，也对应一个 $n$ 维行向量组，反之亦然。`,
        options: [],
        answer: String.raw`(1) 错误；(2) 正确；(3) 正确；(4) 正确；(5) 正确。`,
        explain: String.raw`<p>(1) 错误。自由向量只由长度和方向决定，与起点无关；长度相同、方向一致即为相同向量。</p>
<p>(2) 正确。方向相同或相反的向量可平移到同一直线上，故共线。</p>
<p>(3) 正确。所有分量均为零的向量称为零向量。</p>
<p>(4) 正确。按约定，零向量与任意向量平行且垂直。</p>
<p>(5) 正确。$m\times n$ 矩阵按行分块得 $m$ 个 $n$ 维行向量，按列分块得 $n$ 个 $m$ 维列向量；反之亦可拼成矩阵。</p>`
      },
      {
        id: 'hw-07-4-4-1',
        no: '习题 4.4 第 1 题',
        type: 'judge',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 若两个向量线性相关，则这两个向量可互相线性表示；
(2) 向量组 $\alpha_1,\alpha_2,\dots,\alpha_m\ (m\ge 2)$ 线性相关的充要条件是 $\alpha_1,\alpha_2,\dots,\alpha_m$ 中任意一个向量都是其余向量的线性组合；
(3) $n$ 维向量组 $\alpha_1,\alpha_2,\dots,\alpha_m$ 线性无关的充要条件是 $\alpha_1,\alpha_2,\dots,\alpha_m$ 中任一向量都不能用其余向量线性表示；
(4) 对于向量组 $\alpha_1,\alpha_2,\dots,\alpha_m$，若 $0\alpha_1+0\alpha_2+\dots+0\alpha_m=0$，则 $\alpha_1,\alpha_2,\dots,\alpha_m$ 线性无关；
(5) 若对于任意一组不全为零的实数 $k_1,k_2,\dots,k_m$，都有 $k_1\alpha_1+k_2\alpha_2+\dots+k_m\alpha_m\neq 0$，则 $\alpha_1,\alpha_2,\dots,\alpha_m$ 线性无关。`,
        options: [],
        answer: String.raw`(1) 错误；(2) 错误；(3) 正确；(4) 错误；(5) 正确。`,
        explain: String.raw`<p>(1) 错误。两个向量线性相关只说明成比例，其中一个可由另一个表示，但若含零向量如 $\beta=0$、$\alpha\neq 0$，则 $\beta=0\alpha$，而 $\alpha$ 不能由零向量线性表示。</p>
<p>(2) 错误。线性相关只保证“至少有一个”向量可由其余向量线性表示，并非“任意一个”。例如 $0,\alpha_2,\alpha_3$ 线性相关，但 $\alpha_2$ 不能由 $0,\alpha_3$ 线性表示。</p>
<p>(3) 正确。线性相关的定义是“存在一个向量可由其余向量线性表示”，其逆否命题即“任一向量都不能由其余向量线性表示”等价于线性无关。</p>
<p>(4) 错误。对任意向量组，取系数全为零都有 $0\alpha_1+\dots+0\alpha_m=0$；线性无关要求“只有”系数全为零时该组合才为零，而不是仅仅存在一组全零系数。</p>
<p>(5) 正确。这是线性无关的等价定义：任意不全为零的系数均使线性组合非零。</p>`
      },
      {
        id: 'hw-07-4-4-2',
        no: '习题 4.4 第 2 题',
        type: 'calc',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`已知向量 $\alpha=(3,5,7,9)$，$\beta=(-1,5,2,0)$，
(1) 如果 $\alpha+\xi=\beta$，求 $\xi$；
(2) 如果 $3\alpha-2\xi=5\beta$，求 $\xi$。`,
        options: [],
        answer: String.raw`(1) $\xi=(-4,0,-5,-9)$；(2) $\xi=\left(7,-5,\frac{11}{2},\frac{27}{2}\right)$。`,
        explain: String.raw`<p>(1) 由 $\alpha+\xi=\beta$ 得 $\xi=\beta-\alpha=(-1,5,2,0)-(3,5,7,9)=(-4,0,-5,-9)$。</p>
<p>(2) 由 $3\alpha-2\xi=5\beta$ 得
$$\xi=\frac{3}{2}\alpha-\frac{5}{2}\beta=\frac{3}{2}(3,5,7,9)-\frac{5}{2}(-1,5,2,0)=\left(\frac{9}{2},\frac{15}{2},\frac{21}{2},\frac{27}{2}\right)-\left(-\frac{5}{2},\frac{25}{2},5,0\right)=\left(7,-5,\frac{11}{2},\frac{27}{2}\right).$$</p>`
      },
      {
        id: 'hw-07-4-4-4-2',
        no: '习题 4.4 第 4(2) 题',
        type: 'calc',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`把向量 $\beta$ 表示成向量 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 的线性组合：
(2) $\alpha_1=(1,1,0,1),\ \alpha_2=(2,1,3,1),\ \alpha_3=(1,1,0,0),\ \alpha_4=(0,1,-1,-1),\ \beta=(0,0,0,1)$。`,
        options: [],
        answer: String.raw`$\beta=\alpha_1-\alpha_3$，即 $(k_1,k_2,k_3,k_4)=(1,0,-1,0)$。`,
        explain: String.raw`<p>设 $\beta=k_1\alpha_1+k_2\alpha_2+k_3\alpha_3+k_4\alpha_4$，转置后得非齐次线性方程组，增广矩阵为 $(\alpha_1^{\mathrm{T}},\alpha_2^{\mathrm{T}},\alpha_3^{\mathrm{T}},\alpha_4^{\mathrm{T}}\mid\beta^{\mathrm{T}})$：
$$\begin{pmatrix}1&2&1&0&0\\1&1&1&1&0\\0&3&0&-1&0\\1&1&0&-1&1\end{pmatrix}\to\begin{pmatrix}1&0&0&0&1\\0&1&0&0&0\\0&0&1&0&-1\\0&0&0&1&0\end{pmatrix}.$$
得唯一解 $k_1=1,\ k_2=0,\ k_3=-1,\ k_4=0$，故 $\beta=\alpha_1-\alpha_3$。（验证：$(1,1,0,1)-(1,1,0,0)=(0,0,0,1)$。）</p>`
      },
      {
        id: 'hw-07-4-5-1',
        no: '习题 4.5 第 1 题',
        type: 'judge',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 设 $\alpha_1,\alpha_2,\dots,\alpha_m$ 是一组 $n$ 维向量，当齐次线性方程组 $k_1\alpha_1+k_2\alpha_2+\dots+k_m\alpha_m=0$ 有非零解时，向量组 $\alpha_1,\alpha_2,\dots,\alpha_m$ 线性相关；
(2) 设 $\alpha_1,\alpha_2,\dots,\alpha_m$ 是一组 $n$ 维列向量，令 $A=(\alpha_1,\alpha_2,\dots,\alpha_m)$。若向量组 $\alpha_1,\alpha_2,\dots,\alpha_m$ 线性无关，则 $r(A)=m$；
(3) 设 $\alpha_1,\alpha_2,\dots,\alpha_m$ 是一组 $n$ 维向量，当 $\alpha_1,\alpha_2,\dots,\alpha_m$ 线性无关时，齐次线性方程组 $k_1\alpha_1+k_2\alpha_2+\dots+k_m\alpha_m=0$ 只有零解；
(4) 设 $\alpha_1,\alpha_2,\dots,\alpha_m$ 是一组 $m$ 维行向量，令 $A=(\alpha_1^{\mathrm{T}},\alpha_2^{\mathrm{T}},\dots,\alpha_m^{\mathrm{T}})$。若 $|A|=0$，则向量组 $\alpha_1,\alpha_2,\dots,\alpha_m$ 线性相关；
(5) 设 $\alpha_1,\alpha_2,\dots,\alpha_m$ 是一组 $m$ 维列向量，令 $A=(\alpha_1,\alpha_2,\dots,\alpha_m)$。若向量组 $\alpha_1,\alpha_2,\dots,\alpha_m$ 线性无关，则 $|A|\neq 0$。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 正确；(3) 正确；(4) 正确；(5) 正确。`,
        explain: String.raw`<p>(1) 正确。方程组有非零解即存在不全为零的 $k_1,\dots,k_m$ 使 $k_1\alpha_1+\dots+k_m\alpha_m=0$，正是线性相关的定义。</p>
<p>(2) 正确。列向量组线性无关 $\iff$ 以它们为列的矩阵 $A$ 的秩等于向量个数 $m$（定理 4.4）。</p>
<p>(3) 正确。$\alpha_1,\dots,\alpha_m$ 线性无关 $\iff$ $A=(\alpha_1,\dots,\alpha_m)$ 的秩为 $m$（未知数个数）$\iff$ 齐次方程组 $A(k_1,\dots,k_m)^{\mathrm{T}}=0$ 只有零解。</p>
<p>(4) 正确。$A$ 为 $m$ 阶方阵，$|A|=0\Rightarrow r(A)\lt m=$ 向量个数，由定理 4.4，列向量组线性相关；行向量组与列向量组具有相同的线性相关性，故 $\alpha_1,\dots,\alpha_m$ 线性相关。</p>
<p>(5) 正确。$\alpha_1,\dots,\alpha_m$ 线性无关 $\Rightarrow r(A)=m$；$A$ 是 $m$ 阶方阵，满秩即 $|A|\neq 0$。</p>`
      },
      {
        id: 'hw-07-4-5-2',
        no: '习题 4.5 第 2 题',
        type: 'calc',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`判断下列向量组的线性相关性：
(1) $\alpha_1=(1,1,1),\ \alpha_2=(0,2,5),\ \alpha_3=(1,3,6)$；
(2) $\beta_1=(1,-1,2,4)^{\mathrm{T}},\ \beta_2=(0,3,1,2)^{\mathrm{T}},\ \beta_3=(3,0,7,14)^{\mathrm{T}}$；
(3) $\gamma_1=(1,1,3,1)^{\mathrm{T}},\ \gamma_2=(4,1,-3,2)^{\mathrm{T}},\ \gamma_3=(1,0,-1,2)^{\mathrm{T}}$。`,
        options: [],
        answer: String.raw`(1) 线性相关；(2) 线性相关；(3) 线性无关。`,
        explain: String.raw`<p>【踩分点】把向量组构成矩阵（列向量按列排），作初等行变换求秩：秩 $\lt$ 向量个数则线性相关；秩 $=$ 向量个数则线性无关。</p>
<p>(1) 以列排 $A=(\alpha_1^{\mathrm{T}},\alpha_2^{\mathrm{T}},\alpha_3^{\mathrm{T}})=\begin{pmatrix}1&0&1\\1&2&3\\1&5&6\end{pmatrix}\to\begin{pmatrix}1&0&1\\0&1&1\\0&0&0\end{pmatrix}$，$r(A)=2\lt 3$，故线性相关（也可直接观察 $\alpha_3=\alpha_1+\alpha_2$）。</p>
<p>(2) 以列排 $A=\begin{pmatrix}1&0&3\\-1&3&0\\2&1&7\\4&2&14\end{pmatrix}\to\begin{pmatrix}1&0&3\\0&1&1\\0&0&0\\0&0&0\end{pmatrix}$，$r(A)=2\lt 3$，故线性相关（事实上 $\beta_3=3\beta_1+\beta_2$）。</p>
<p>(3) 以列排 $A=\begin{pmatrix}1&4&1\\1&1&0\\3&-3&-1\\1&2&2\end{pmatrix}\to\begin{pmatrix}1&4&1\\0&-3&-1\\0&0&1\\0&0&0\end{pmatrix}$，$r(A)=3=$ 向量个数，故线性无关。</p>`
      },
      {
        id: 'hw-07-4-5-3',
        no: '习题 4.5 第 3 题',
        type: 'proof',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`设 $\beta_1=\alpha_1+\alpha_2$，$\beta_2=\alpha_2+\alpha_3$，$\beta_3=\alpha_3+\alpha_4$，$\beta_4=\alpha_4+\alpha_1$，证明向量组 $\beta_1,\beta_2,\beta_3,\beta_4$ 线性相关。`,
        options: [],
        answer: String.raw`存在不全为零的系数 $1,-1,1,-1$ 使 $\beta_1-\beta_2+\beta_3-\beta_4=0$，故 $\beta_1,\beta_2,\beta_3,\beta_4$ 线性相关。`,
        explain: String.raw`<p>【踩分点】证明线性相关只需找到一组不全为零的系数使线性组合为零向量。</p>
<p>方法 1（定义法）：直接计算
$$\beta_1-\beta_2+\beta_3-\beta_4=(\alpha_1+\alpha_2)-(\alpha_2+\alpha_3)+(\alpha_3+\alpha_4)-(\alpha_4+\alpha_1)=0.$$
其中系数 $k_1=1,\ k_2=-1,\ k_3=1,\ k_4=-1$ 不全为零，故 $\beta_1,\beta_2,\beta_3,\beta_4$ 线性相关。</p>
<p>方法 2（秩法）：设 $\alpha_i$ 为列向量，则 $(\beta_1,\beta_2,\beta_3,\beta_4)=(\alpha_1,\alpha_2,\alpha_3,\alpha_4)A$，其中 $A=\begin{pmatrix}1&0&0&1\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{pmatrix}$。$|A|=0$（第 1 行减第 2 行加第 3 行减第 4 行为零），故 $r(A)\lt 4$；又 $r(\beta_1,\dots,\beta_4)\le r(A)\lt 4$，故 $\beta$ 组线性相关。</p>`
      },
      {
        id: 'hw-07-4-6',
        no: '习题 4.6 第 (1)~(10) 题',
        type: 'judge',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
(1) 某向量组有 3 个向量，其中两个向量线性相关，则该向量组必线性相关；
(2) 某向量组有 3 个向量，其中两个向量线性无关，则该向量组必线性无关；
(3) 某线性无关的向量组包含 3 个向量，这 3 个向量皆为非零向量且两两线性无关；
(4) 某向量组包含 3 个向量，这 3 个向量两两线性无关，则该向量组线性无关；
(5) 某三维向量组包含 5 个向量，该向量组一定线性相关；
(6) 某三维向量组线性无关，则该向量组至多含有 3 个向量；
(7) 某三维向量组线性无关，将各向量分别添加 3 个分量得到的六维向量组也线性无关；
(8) 某二维向量组线性相关，将各向量分别添加 1 个分量得到的三维向量组也线性相关；
(9) 设三维向量组 $\alpha_1,\alpha_2$ 线性无关，若某三维向量 $\beta$ 不能由 $\alpha_1,\alpha_2$ 线性表示，则向量组 $\alpha_1,\alpha_2,\beta$ 线性无关；
(10) $A$ 为 $n$ 阶方阵，$|A|=0$，则 $A$ 中必有某一行（或列）可以由其余行（列）线性表示。`,
        options: [],
        answer: String.raw`(1) 正确；(2) 错误；(3) 正确；(4) 错误；(5) 正确；(6) 正确；(7) 正确；(8) 错误；(9) 正确；(10) 正确。`,
        explain: String.raw`<p>(1) 正确。部分相关则整体相关（性质 4.4）。</p>
<p>(2) 错误。部分无关不能推出整体无关。例如 $\alpha_1=(1,2)^{\mathrm{T}},\alpha_2=(3,4)^{\mathrm{T}}$ 线性无关，而 $\alpha_3=(5,6)^{\mathrm{T}}$ 加入后，3 个二维向量必线性相关。</p>
<p>(3) 正确。线性无关组不含零向量，且整体无关则任意部分组无关，故两两线性无关。</p>
<p>(4) 错误。两两无关不等于整体无关。例如 $\alpha_1=(1,2)^{\mathrm{T}},\alpha_2=(3,4)^{\mathrm{T}},\alpha_3=(5,6)^{\mathrm{T}}$ 任意两个不成比例故两两无关，但 3 个二维向量线性相关（且 $\alpha_1-2\alpha_2+\alpha_3=0$）。</p>
<p>(5) 正确。3 维向量组中任意 4 个向量线性相关，由部分相关则整体相关，5 个三维向量必线性相关。</p>
<p>(6) 正确。$n$ 维空间任意 $n+1$ 个向量线性相关，故三维线性无关组至多含 3 个向量。</p>
<p>(7) 正确。线性无关向量组各添加一个分量后仍线性无关（性质 4.6），连续添加 3 个分量仍线性无关。</p>
<p>(8) 错误。反例：二维向量组 $\alpha_1=(1,0)^{\mathrm{T}},\alpha_2=(0,0)^{\mathrm{T}}$ 含零向量故线性相关；各添加分量 $6$ 得 $\beta_1=(1,0,6)^{\mathrm{T}},\beta_2=(0,0,6)^{\mathrm{T}}$，二者不成比例，线性无关。</p>
<p>(9) 正确。反证：若 $\alpha_1,\alpha_2,\beta$ 线性相关，而 $\alpha_1,\alpha_2$ 线性无关，由性质 4.7 得 $\beta$ 可由 $\alpha_1,\alpha_2$ 线性表示，与已知矛盾。</p>
<p>(10) 正确。$|A|=0\Rightarrow r(A)\lt n$，故 $A$ 的行向量组（列向量组）线性相关；由定义至少有一个向量可由其余向量线性表示，即存在某一行（列）能由其余行（列）线性表示。</p>`
      }
    ]
  });
})(window);
