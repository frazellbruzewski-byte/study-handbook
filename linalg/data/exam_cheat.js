/* ============================================================
   data/exam_cheat.js
   注册考前 2 小时终极速查表（cheatSheet）+ 本校真题与作业演练库（examBank）
   说明：所有含公式字符串均使用 String.raw`...`，避免单反斜杠转义吞命令。
   ============================================================ */
(function (global) {
  'use strict';

  const DATA = global.LINALG_DATA = global.LINALG_DATA || {};

  /* ==========================================================
     window.LINALG_DATA.cheatSheet
     ========================================================== */
  DATA.cheatSheet = {
    triggers: [
      {
        eye: '算 4 阶数字型行列式',
        action: String.raw`先找某行/列有没有 $\pm 1$ → 用它把同列/同行其他数全消成 $0$ → 按该列/行展开（划掉所在行和列）降成 3 阶！`,
        chapterId: 'ch01',
        secId: 'c1-1',
        tag: 'hot'
      },
      {
        eye: '每行（或每列）元素之和相等',
        action: String.raw`把后 $n-1$ 列全加到第 1 列 → 提公因子（每行相同和）→ 用第 1 行把第 1 列下方全消成 $0$！`,
        chapterId: 'ch01',
        secId: 'c1-2',
        tag: 'hot'
      },
      {
        eye: '只有主对角线 + 第 1 行/列非零（爪型）',
        action: String.raw`用主对角线各行（乘适当倍数）把第 1 行或第 1 列消成 $0$ → 变上下三角（直接乘主对角线）！`,
        chapterId: 'ch01',
        secId: 'c1-2',
        tag: 'mid'
      },
      {
        eye: String.raw`算 $c_1 A_{i1} + c_2 A_{i2} + \dots + c_n A_{in}$`,
        action: String.raw`换一行/列塞系数！把原行列式第 $i$ 行换成 $(c_1,\dots,c_n)$，算新行列式；若给余子式 $M_{ij}$（无正负号），先补座位号 $(-1)^{i+j}$ 换成 $A_{ij}$！`,
        chapterId: 'ch01',
        secId: 'c1-4',
        tag: 'mid'
      },
      {
        eye: String.raw`算 2 阶矩阵的逆 $A^{-1}$`,
        action: String.raw`口诀：主对角互换，副对角变号，再除以行列式 $|A|=ad-bc$！`,
        chapterId: 'ch02',
        secId: 'c2-3',
        tag: 'hot'
      },
      {
        eye: String.raw`给多项式如 $A^2+2A-3E=O$ 求 $A^{-1}$`,
        action: String.raw`移常数项到右边 → 提公因式配成 $A(\dots)=E$（$E$ 为单位阵）→ 括号里就是 $A^{-1}$！`,
        chapterId: 'ch02',
        secId: 'c2-4',
        tag: 'hot'
      },
      {
        eye: String.raw`解矩阵方程 $AX=B$ / $XA=B$ / $AB=2B+A$`,
        action: String.raw`先移项提公因式（别漏 $E$！），$A$ 在左就两边左乘 $A^{-1}$ 得 $X=A^{-1}B$，$A$ 在右就右乘得 $X=BA^{-1}$！`,
        chapterId: 'ch02',
        secId: 'c2-5',
        tag: 'hot'
      },
      {
        eye: String.raw`副对角分块矩阵 $\begin{pmatrix} O & B \\ A & O \end{pmatrix}$ 求逆`,
        action: String.raw`先互换 $A,B$ 位置再各自取逆：$\begin{pmatrix} O & A^{-1} \\ B^{-1} & O \end{pmatrix}$（有系数 $kB$ 别忘变成 $\frac{1}{k}B^{-1}$）！`,
        chapterId: 'ch02',
        secId: 'c2-5',
        tag: 'mid'
      },
      {
        eye: String.raw`求 3 阶逆矩阵 / 解 3 阶 $AX=B$`,
        action: String.raw`左右拼 $(A \mid E)$ 或 $(A \mid B)$ → 全程只做初等行变换 → 左侧变 $E$，右侧直接就是 $A^{-1}$ 或 $A^{-1}B$！`,
        chapterId: 'ch03',
        secId: 'c3-2',
        tag: 'hot'
      },
      {
        eye: String.raw`求矩阵的秩 $R(A)$ / 已知秩求参数`,
        action: String.raw`只做初等行变换化行阶梯形（左下角全 $0$）→ 数非零行数；若给定秩 $r$，令多余行所有元素同时为 $0$！（含参分类讨论见 3.4）`,
        chapterId: 'ch03',
        secId: 'c3-1',
        tag: 'hot'
      },
      {
        eye: '初等矩阵乘原矩阵判断变换',
        action: String.raw`口诀：左行右列！初等矩阵（单位阵做一次变换所得）放左边做行变换，放右边做列变换！`,
        chapterId: 'ch03',
        secId: 'c3-3',
        tag: 'mid'
      },
      {
        eye: '求齐次 / 非齐次方程组通解',
        action: String.raw`增广阵 $\overline{A}=(A\mid b)$ 化行最简形（主元为 $1$ 且上下全 $0$）→ 圈主元列、定自由变量（共 $n-R(A)$ 个）→ 自由变量全 $0$ 得特解 $\eta^*$，轮流取 $1,0$ 得齐次基础解系（最简解积木）→ 写 $x=\eta^*+k_1\xi_1+\dots$（必写任意常数）！`,
        chapterId: 'ch04',
        secId: 'c4-2',
        tag: 'hot'
      },
      {
        eye: String.raw`含参 $k$ 方程组问何时无解/唯一解/无穷解`,
        action: String.raw`增广阵化行阶梯形（左下角全 $0$）→ 死盯最后一行 $(0\ \cdots\ 0\ f(k) \mid g(k))$ → 分 $f(k)\neq 0$（唯一）、$f(k)=0,g(k)\neq 0$（无解）、$f(k)=0,g(k)=0$（无穷多解）讨论！`,
        chapterId: 'ch04',
        secId: 'c4-3',
        tag: 'hot'
      },
      {
        eye: '求向量组的秩、极大无关组并线性表出',
        action: String.raw`向量按列竖拼成矩阵 → 只做行变换化行最简形（主元为 $1$ 且上下全 $0$）→ 主元列对应原向量即极大无关组（最简骨架），非主元列的数字直接就是表出系数！`,
        chapterId: 'ch04',
        secId: 'c4-4',
        tag: 'hot'
      },
      {
        eye: String.raw`证明 $\beta_1,\dots,\beta_m$ 线性无关/相关`,
        action: String.raw`四步模板：设 $k_1\beta_1+\dots+k_m\beta_m=0$ → 代入 $\alpha$ 合并同类项 → 由 $\alpha$ 无关列系数齐次方程 → 算系数行列式/秩判 $k_i$ 是否只能全为 $0$！`,
        chapterId: 'ch04',
        secId: 'c4-5',
        tag: 'hot'
      },
      {
        eye: String.raw`已知 $\lambda$ 是 $A$ 的特征值，求 $f(A)/A^{-1}/A^*$ 特征值`,
        action: String.raw`套壳直接代：$f(\lambda)$、$\lambda^{-1}$、$|A|\lambda^{-1}$；给 $A^2=E$ 直接把 $A$ 换成 $\lambda$ 解 $\lambda^2=1$！`,
        chapterId: 'ch05',
        secId: 'c5-2',
        tag: 'hot'
      },
      {
        eye: '求方阵特征值、特征向量与相似对角化',
        action: String.raw`算 $|\lambda E-A|=0$（先凑公因式，别硬展！）→ 对每个 $\lambda_i$ 解 $(\lambda_i E-A)x=0$ → $k$ 重根查 $n-R(\lambda_i E-A)=k$（解够不够 $k$ 个）→ 按列拼 $P$，顺序对齐 $\Lambda$！`,
        chapterId: 'ch05',
        secId: 'c5-4',
        tag: 'hot'
      },
      {
        eye: '用正交变换化三元二次型为标准形',
        action: String.raw`五步流水线：① 写对称阵 $A$（交叉项除 2）→ ② 求 $\lambda_1,\lambda_2,\lambda_3$ → ③ 求特征向量（重根必做施密特正交化，把斜交掰垂直）→ ④ 全员单位化（除以自身长度）→ ⑤ 按列拼 $Q$，写 $x=Qy$ 与 $f=\lambda_1 y_1^2+\lambda_2 y_2^2+\lambda_3 y_3^2$！`,
        chapterId: 'ch06',
        secId: 'c6-2',
        tag: 'hot'
      },
      {
        eye: '判断具体含参矩阵/二次型何时正定',
        action: String.raw`写出对称阵 $A$ → 算全部顺序主子式（从左上角依次截取的 $1,2,3$ 阶小行列式）$\Delta_1>0,\Delta_2>0,\Delta_3>0$ → 取交集！`,
        chapterId: 'ch06',
        secId: 'c6-4',
        tag: 'hot'
      },
      {
        eye: String.raw`已知 $A,B$ 正定，判断哪个选项不正确`,
        action: String.raw`立刻找 $AB$ 正定（错！$AB$ 甚至不一定对称）！其余 $A+B$、$A^T$、$kA(k>0)$、$A^{-1}$ 全对！`,
        chapterId: 'ch06',
        secId: 'c6-4',
        tag: 'mid'
      }
    ],

    formulasByChapter: [
      {
        chNum: '第 1 章',
        title: '行列式',
        items: [
          {
            k: '三条行/列变换规律',
            v: String.raw`换行/列变号；某行提公因子 $k$ 提一次；倍加 $r_i+kr_j$（一行加另一行倍数）值不变。`,
            tip: '交换变号，倍加不变！'
          },
          {
            k: '转置与代数余子式',
            v: String.raw`$|A^T|=|A|$（转置即行列互换）；$A_{ij}=(-1)^{i+j}M_{ij}$（偶正奇负）；本行乘本行代数余子式 $=D$，异行正交（本行元素乘别行代数余子式）$=0$。`,
            tip: '异行相乘必为 0！'
          },
          {
            k: '三角与副对角行列式',
            v: String.raw`上/下三角 $=a_{11}a_{22}\cdots a_{nn}$（主对角连乘）；副对角 $=(-1)^{\frac{n(n-1)}{2}}a_{1n}a_{2,n-1}\cdots a_{n1}$。`,
            tip: String.raw`$n=2,3$ 副对角为负，$n=4,5$ 为正。`
          },
          {
            k: '奇数阶反对称行列式',
            v: String.raw`若 $A^T=-A$（主对角全 $0$、对称位相反）且阶数 $n$ 为奇数，则 $|A|=0$。`,
            tip: '奇数阶反对称恒为 0！'
          },
          {
            k: '范德蒙德行列式',
            v: String.raw`$\begin{vmatrix}1&1&\cdots&1\\x_1&x_2&\cdots&x_n\\\vdots&&&\vdots\\x_1^{n-1}&x_2^{n-1}&\cdots&x_n^{n-1}\end{vmatrix}=\prod_{1\le j<i\le n}(x_i-x_j)$（每列呈等比幂次）。`,
            tip: '右下减左上（后列减前列），全部相乘！'
          }
        ]
      },
      {
        chNum: '第 2 章',
        title: '矩阵、伴随、逆矩阵与分块',
        items: [
          {
            k: '行列式套娃',
            v: String.raw`$|kA|=k^n|A|$（每行提一次 $k$ 共 $n$ 次），$|AB|=|A||B|$，$|A^{-1}|=|A|^{-1}$，$|A^*|=|A|^{n-1}$，$\big||B|A\big|=|B|^n|A|$。`,
            tip: String.raw`提数字 $k$ 必须带 $n$ 次方！`
          },
          {
            k: '穿脱法则',
            v: String.raw`$(AB)^T=B^TA^T$，$(AB)^{-1}=B^{-1}A^{-1}$，$(AB)^*=B^*A^*$。`,
            tip: '括号拆开必须倒序（先穿后脱）！'
          },
          {
            k: '伴随核心',
            v: String.raw`$AA^*=A^*A=|A|E$，$A^{-1}=\dfrac{1}{|A|}A^*$，$A^*=|A|A^{-1}$（$A^*$ 为代数余子式转置阵）。`,
            tip: '代数余子式排入 $A^*$ 时必须转置（行变列）！'
          },
          {
            k: '2 阶秒逆',
            v: String.raw`$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$。`,
            tip: '主对调，副变号，除行列式！'
          },
          {
            k: '分块求逆',
            v: String.raw`$\begin{pmatrix}A&O\\O&B\end{pmatrix}^{-1}=\begin{pmatrix}A^{-1}&O\\O&B^{-1}\end{pmatrix}$，$\begin{pmatrix}O&B\\A&O\end{pmatrix}^{-1}=\begin{pmatrix}O&A^{-1}\\B^{-1}&O\end{pmatrix}$。`,
            tip: '副对角分块求逆必须先调换 $A,B$ 位置！'
          },
          {
            k: '分块行列式',
            v: String.raw`$\begin{vmatrix}A&C\\O&B\end{vmatrix}=\begin{vmatrix}A&O\\C&B\end{vmatrix}=|A||B|$，$\begin{vmatrix}O&B\\A&O\end{vmatrix}=(-1)^{mn}|A||B|$。`,
            tip: String.raw`$A$ 为 $m$ 阶、$B$ 为 $n$ 阶。`
          }
        ]
      },
      {
        chNum: '第 3 章',
        title: '初等矩阵与矩阵的秩',
        items: [
          {
            k: '三大初等矩阵的逆',
            v: String.raw`$E(i,j)^{-1}=E(i,j)$（互换），$E(i(k))^{-1}=E(i(\frac{1}{k}))$（倍乘），$E(j,i(k))^{-1}=E(j,i(-k))$（倍加）。`,
            tip: '互换不变、倍乘取倒数、倍加反号！'
          },
          {
            k: '秩的范围与转置',
            v: String.raw`$0\le R(A_{m\times n})\le\min(m,n)$；$R(A)=R(A^T)=R(A^TA)$（秩即有效独立行数）。`,
            tip: '秩不超过行数与列数中的较小者！'
          },
          {
            k: '可逆乘与增行增列',
            v: String.raw`$R(PAQ)=R(A)$（$P,Q$ 可逆，相当于只做初等变换）；$R(A)\le R(A\mid\beta)\le R(A)+1$。`,
            tip: '左乘右乘可逆阵秩不变；加一列秩至多 +1！'
          },
          {
            k: '乘积与和的秩',
            v: String.raw`$R(AB)\le\min(R(A),R(B))$；$R(A+B)\le R(A)+R(B)$；若 $AB=O$（$A_{m\times n},B_{n\times s}$），则 $R(A)+R(B)\le n$。`,
            tip: String.raw`$AB=O$ 说明 $B$ 的列全是 $Ax=0$ 的解！`
          },
          {
            k: '伴随矩阵秩三段论',
            v: String.raw`$n\ge2$ 时：$R(A)=n\Rightarrow R(A^*)=n$；$R(A)=n-1\Rightarrow R(A^*)=1$；$R(A)\le n-2\Rightarrow R(A^*)=0$。`,
            tip: '秩差两阶及以上，伴随阵必为零阵！'
          }
        ]
      },
      {
        chNum: '第 4 章',
        title: '线性方程组与向量组',
        items: [
          {
            k: '齐次 Ax=0 解的判定',
            v: String.raw`只有零解 $\iff R(A)=n$；有非零解 $\iff R(A)<n$；基础解系（最简解积木）所含向量个数 $=n-R(A)$。`,
            tip: String.raw`方阵时可看 $|A|\neq0$ / $|A|=0$。`
          },
          {
            k: '非齐次 Ax=b 解的判定',
            v: String.raw`无解 $\iff R(A)<R(\overline{A})$；唯一解 $\iff R(A)=R(\overline{A})=n$；无穷多解 $\iff R(A)=R(\overline{A})<n$（$\overline{A}$ 为增广阵）。`,
            tip: '先比系数秩与增广秩，再比未知数个数 n！'
          },
          {
            k: '非齐次通解结构',
            v: String.raw`$x=\eta^*+k_1\xi_1+\dots+k_{n-r}\xi_{n-r}$（$\eta^*$ 为一组具体特解，$k_1,\dots,k_{n-r}$ 为任意常数）。`,
            tip: '非齐通 = 非齐特 + 齐通；别漏任意常数说明！'
          },
          {
            k: '解的组合系数和',
            v: String.raw`若 $\alpha_1,\alpha_2$ 是 $Ax=b$ 的解，则 $\alpha_2-\alpha_1$ 是 $Ax=0$ 的解；$\lambda_1\alpha_1+\lambda_2\alpha_2$ 是 $Ax=b$ 的解 $\iff \lambda_1+\lambda_2=1$。`,
            tip: '系数和为 1 仍是非齐解，系数和为 0 是齐次解！'
          },
          {
            k: '向量组相关性秒杀',
            v: String.raw`个数 $>$ 维数（$s>n$，向量比坐标多）必相关；含零向量必相关；成比例必相关；部分相关 $\Rightarrow$ 整体相关；整体无关 $\Rightarrow$ 部分无关；低维无关 $\Rightarrow$ 加维无关；高维相关 $\Rightarrow$ 减维相关。`,
            tip: '以少表多必相关（t 个由 s 个表出且 t>s）！'
          },
          {
            k: '秩与极大无关组',
            v: String.raw`向量组秩为 $r$，则任意 $r+1$ 个向量必线性相关（任意 $r$ 个未必无关）；$\alpha_1,\dots,\alpha_s$ 线性无关 $\iff R(\alpha_1,\dots,\alpha_s)=s$。`,
            tip: '相关看个数（列数 s），不是行数！'
          }
        ]
      },
      {
        chNum: '第 5 章',
        title: '特征值与相似矩阵',
        items: [
          {
            k: '两条 10 秒验算铁律',
            v: String.raw`$\lambda_1+\lambda_2+\dots+\lambda_n=\mathrm{tr}(A)=\sum_{i=1}^n a_{ii}$（迹即主对角线之和），$\lambda_1\lambda_2\cdots\lambda_n=|A|$。`,
            tip: '和看迹、积看行列式！'
          },
          {
            k: '套壳映射',
            v: String.raw`$A\leftrightarrow\lambda\Rightarrow kA\leftrightarrow k\lambda$，$A^m\leftrightarrow\lambda^m$，$f(A)\leftrightarrow f(\lambda)$，$A^{-1}\leftrightarrow\lambda^{-1}$，$A^*\leftrightarrow|A|\lambda^{-1}$，$A^T\leftrightarrow\lambda$。`,
            tip: String.raw`$A^*$ 的特征值是 $|A|/\lambda$，别忘乘 $|A|$！`
          },
          {
            k: '相似 6 大不变量',
            v: String.raw`$A\sim B$（存在可逆 $P$ 使 $P^{-1}AP=B$）$\Rightarrow R(A)=R(B)$、$\mathrm{tr}(A)=\mathrm{tr}(B)$、$|A|=|B|$、特征值相同、特征多项式相同、可逆性相同。`,
            tip: '口诀：秩、迹、行、特、多、逆！'
          },
          {
            k: '可相似对角化判据',
            v: String.raw`$n$ 个特征值互不相同 $\Rightarrow$ 一定可对角化；$k$ 重特征值 $\lambda_0$ 可对角化 $\iff n-R(\lambda_0E-A)=k$（能算出 $k$ 个无关特征向量）。`,
            tip: '重根的几何重数（解向量个数）必须够 k 个！'
          },
          {
            k: '实对称阵与列顺序',
            v: String.raw`实对称矩阵（$A^T=A$，沿主对角对称）永远可正交对角化；$A=P\Lambda P^{-1}$ 中 $P$ 的列顺序必须与 $\Lambda$ 对角元一一对应。`,
            tip: '不同特征值的特征向量自动正交（垂直）；重根必须施密特正交化！'
          }
        ]
      },
      {
        chNum: '第 6 章',
        title: '内积、施密特正交化、二次型与正定',
        items: [
          {
            k: '内积、模长与夹角',
            v: String.raw`$[\alpha,\beta]=\alpha^T\beta$（对应位相乘再相加），$\|\alpha\|=\sqrt{[\alpha,\alpha]}$（向量长度），正交（垂直）$\iff[\alpha,\beta]=0$，$\cos\theta=\dfrac{[\alpha,\beta]}{\|\alpha\|\|\beta\|}$，单位化 $\gamma=\dfrac{\beta}{\|\beta\|}$。`,
            tip: '正交向量内积为 0；单位化除以自身模长！'
          },
          {
            k: '施密特正交化（重根救命公式）',
            v: String.raw`$\beta_1=\alpha_1$，$\beta_2=\alpha_2-\dfrac{[\alpha_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1$，$\beta_3=\alpha_3-\dfrac{[\alpha_3,\beta_1]}{[\beta_1,\beta_1]}\beta_1-\dfrac{[\alpha_3,\beta_2]}{[\beta_2,\beta_2]}\beta_2$（减掉已正交方向投影）。`,
            tip: '先正交化（掰垂直），最后全员单位化（变长 1）！'
          },
          {
            k: '正交矩阵 Q',
            v: String.raw`$Q^TQ=E\iff Q^{-1}=Q^T\Rightarrow|Q|=\pm1$；各列（行）都是两两正交（垂直）且长度为 $1$ 的单位向量。`,
            tip: '验算 Q：每列平方和 =1，任意两列内积 =0！'
          },
          {
            k: '二次型矩阵的写法',
            v: String.raw`$f(x)=x^TAx$；对角元 $a_{ii}=x_i^2$ 的系数，非对角元 $a_{ij}=a_{ji}=\frac{1}{2}x_ix_j$ 的系数（交叉项平分到对称两位）。`,
            tip: String.raw`交叉项系数必除以 2！$4x_2x_3$ 对应 $a_{23}=2$，不是 4！`
          },
          {
            k: '实对称阵正定的 5 大等价条件',
            v: String.raw`① $\forall x\neq0,\ x^TAx>0$；② 全部特征值 $\lambda_i>0$；③ 正惯性指数（正平方项个数）$p=n$；④ 全部顺序主子式（左上角截取小行列式）$\Delta_1>0,\Delta_2>0,\dots,\Delta_n>0$；⑤ 与 $E$ 合同（$A=C^TC$，$C$ 可逆）。`,
            tip: String.raw`$A,B$ 正定 $\Rightarrow A+B,A^T,kA(k>0),A^{-1}$ 正定，但 $AB$ 未必正定！`
          },
          {
            k: '等价 / 合同 / 相似',
            v: String.raw`等价：$PAQ=B\iff R(A)=R(B)$（秩相同）；合同：$C^TAC=B\iff$ 正负惯性指数（正负项个数）相同；相似：$P^{-1}AP=B$（特征值等全同）。`,
            tip: '实对称阵下强度：相似 $\Rightarrow$ 合同 $\Rightarrow$ 等价！'
          }
        ]
      }
    ],

    redlines: [
      {
        num: 1,
        title: '行列式变号与幂次',
        detail: String.raw`交换两行/列要变负号，倍加（一行加另一行倍数）不变号；提公因子 $|kA|=k^n|A|$ 必带 $n$ 次方，$\big||B|A\big|=|B|^n|A|$ 也必带 $n$ 次方！`
      },
      {
        num: 2,
        title: String.raw`矩阵不可交换与漏 $E$`,
        detail: String.raw`绝不能随便把 $AB$ 写成 $BA$；提公因式如 $AB-2B=(A-2E)B$ 绝不能漏写单位阵 $E$！`
      },
      {
        num: 3,
        title: '只做行变换铁律',
        detail: String.raw`求逆 $(A\mid E)\to(E\mid A^{-1})$ 和求极大无关组线性表出，全程严禁混用列变换！`
      },
      {
        num: 4,
        title: '极大无关组按列拼、取原向量',
        detail: String.raw`向量必须竖着按列排；答案必须写原向量 $\alpha_{i_1},\alpha_{i_2}$，绝不能抄化简后的列！`
      },
      {
        num: 5,
        title: '通解与特征向量规范尾巴',
        detail: String.raw`方程组通解必写“$k_1,k_2$ 为任意常数”；特征向量必写“$k\neq0$”（零向量绝不是特征向量）！`
      },
      {
        num: 6,
        title: '二次型交叉项必除 2',
        detail: String.raw`看到 $4x_2x_3$，对称阵里填 $2$ 不是 $4$！第一步写错整道 12 分压轴题全崩！`
      },
      {
        num: 7,
        title: '重根必正交化、全员必单位化',
        detail: String.raw`正交变换遇到二重根，必须先检查内积是否为 $0$，不为 $0$ 立即施密特正交化（掰垂直），最后所有特征向量都要除以模长变成单位向量（长 $1$）！`
      },
      {
        num: 8,
        title: String.raw`$P/Q$ 列顺序与 $\Lambda$/标准形一一对应`,
        detail: String.raw`第 1 列放哪个 $\lambda_1$ 的特征向量，对角阵第 1 个元 / $y_1^2$ 的系数就必须是 $\lambda_1$！`
      }
    ],

    pacing: [
      {
        time: '0~25 分钟',
        task: '扫清全部填空 + 选择',
        tip: '遇到卡壳超过 2 分钟立刻先跳过，保大题时间！'
      },
      {
        time: '25~95 分钟',
        task: '稳扎稳打拿下 5~6 道计算大题',
        tip: '每题 10~15 分钟，按步骤工整书写，不跳步拿满过程分。'
      },
      {
        time: '95~108 分钟',
        task: '套四步模板写证明题',
        tip: String.raw`至少把“设线性组合 $=0$ → 代入合并 → 列齐次方程”前 3 步写满拿大半步骤分。`
      },
      {
        time: '108~120 分钟',
        task: '回头攻克标记的选填题 + 逐题扫雷验算',
        tip: '用 5 条 10 秒验算秘籍检查，别空题、别提前交卷。'
      }
    ],

    selfChecks: [
      {
        topic: String.raw`求逆矩阵 $A^{-1}$`,
        method: String.raw`拿原阵 $A$ 的第 1 行乘算出的 $A^{-1}$ 的第 1 列和第 2 列（对应位相乘再相加），看是不是严格等于 $1$ 和 $0$！`
      },
      {
        topic: String.raw`解矩阵方程 $AX=B$`,
        method: String.raw`把算出的 $X$ 代回算 $AX$ 的第 1 行第 1 列和右下角，看是否等于 $B$ 对应元素！`
      },
      {
        topic: String.raw`解方程组通解 $x=\eta^*+k_1\xi_1$`,
        method: String.raw`把特解 $\eta^*$ 代入原方程第 1、2 个式子看是否等于右端 $b$；把基础解系 $\xi_1$ 代入看是否等于 $0$！`
      },
      {
        topic: String.raw`求特征值 $\lambda_i$ 与特征向量 $\xi_i$`,
        method: String.raw`立刻心算 $\sum\lambda_i=\mathrm{tr}(A)$（主对角线之和）与 $\prod\lambda_i=|A|$；把 $\xi_i$ 代入算 $A\xi_i$ 看是否等于 $\lambda_i\xi_i$！`
      },
      {
        topic: String.raw`正交矩阵 $Q$`,
        method: String.raw`扫一眼每列元素平方和是不是严格等于 $1$，任选两列心算内积（对应位相乘求和）是不是严格等于 $0$！`
      }
    ]
  };

  /* ==========================================================
     window.LINALG_DATA.examBank
     24 道客观题（每章 4 题）+ 12 道必考计算/证明大题 = 36 题
     ========================================================== */
  DATA.examBank = [
    /* ---------- 第 1 章 客观题 4 道 ---------- */
    {
      id: 'ex-01',
      paper: '18-19 A 卷（试卷 3-A）',
      source: '试题/18-19线代第二学期A卷.pdf 三.1（同 试卷 1-A 三.1，3 分）',
      chapterId: 'ch01',
      kind: 'single',
      points: 3,
      tag: 'hot',
      stem: String.raw`若 $\begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix} = m$，则 $\begin{vmatrix} a_1 & 2c_1-5b_1 & 3b_1 \\ a_2 & 2c_2-5b_2 & 3b_2 \\ a_3 & 2c_3-5b_3 & 3b_3 \end{vmatrix} = (\quad)$。`,
      options: [
        String.raw`$30m$`,
        String.raw`$-15m$`,
        String.raw`$6m$`,
        String.raw`$-6m$`
      ],
      answer: 3,
      explain: String.raw`**考的是什么套路**：行列式“倍加不变、提公因子、换行/列变号、转置不变”四大变形术——目标把待求行列式一步步还原成已知的 $m$。

**第 1 步（把第 2 列的 $-5b_i$ 消掉）**：
做列变换 $c_2 + \frac{5}{3}c_3$（白话：新第 2 列 = 原第 2 列加上 $\frac{5}{3}$ 倍第 3 列；行列式一列加另一列的倍数，值完全不变）。
逐个元素算新第 2 列：
- 第 1 行：$(2c_1 - 5b_1) + \frac{5}{3}\times(3b_1) = 2c_1 - 5b_1 + 5b_1 = 2c_1$
- 第 2 行：$(2c_2 - 5b_2) + \frac{5}{3}\times(3b_2) = 2c_2 - 5b_2 + 5b_2 = 2c_2$
- 第 3 行：$(2c_3 - 5b_3) + \frac{5}{3}\times(3b_3) = 2c_3 - 5b_3 + 5b_3 = 2c_3$
于是行列式变成：
$$\begin{vmatrix} a_1 & 2c_1 & 3b_1 \\ a_2 & 2c_2 & 3b_2 \\ a_3 & 2c_3 & 3b_3 \end{vmatrix}.$$

**第 2 步（把每列的公因子提出来）**：
第 2 列每个数都有公因子 $2$，提出来；第 3 列每个数都有公因子 $3$，也提出来，合起来外面乘 $2\times 3 = 6$：
$$= 2\times 3\begin{vmatrix} a_1 & c_1 & b_1 \\ a_2 & c_2 & b_2 \\ a_3 & c_3 & b_3 \end{vmatrix} = 6\begin{vmatrix} a_1 & c_1 & b_1 \\ a_2 & c_2 & b_2 \\ a_3 & c_3 & b_3 \end{vmatrix}.$$

**第 3 步（交换列调整顺序 + 转置对比已知条件）**：
现在列顺序是 $(a, c, b)$，我们想变成 $(a, b, c)$，所以把第 2 列和第 3 列互换（$c_2 \leftrightarrow c_3$），注意**交换两列必须乘一个负号 $(-1)$**：
$$= 6\times (-1)\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = -6\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}.$$
最后把行列式做转置（行变成列、列变成行，行列式的值不变）：第 1 列 $(a_1,a_2,a_3)^T$ 躺倒成第 1 行，第 2 列变成第 2 行，第 3 列变成第 3 行，正好就是题目给的 $\begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix} = m$！
所以最终结果 $= -6\times m = -6m$，选 **D**。`
    },
    {
      id: 'ex-02',
      paper: '22-23 第二学期 A 卷',
      source: '试题/7c3d018c50ffd59bd1acdb928539daa2.docx 三.1（2 分）',
      chapterId: 'ch01',
      kind: 'single',
      points: 2,
      tag: 'mid',
      stem: String.raw`已知 $a_{13}a_{2k}a_{34}a_{4l}$ 是 4 阶行列式中带正号的项，则 $(\quad)$。`,
      options: [
        String.raw`$k=1,\ l=2$`,
        String.raw`$k=2,\ l=1$`,
        String.raw`$k=1,\ l=1$`,
        String.raw`$k=2,\ l=2$`
      ],
      answer: 1,
      explain: String.raw`**考的是什么套路**：行列式展开项的“不同行不同列”规则 + 用列标逆序数奇偶判正负号（偶正奇负）。

**第 1 步（先定 $k$ 和 $l$ 只能是谁）**：
行列式每一项都必须从每行、每列各挑 1 个数，不能重复。
看这一项 $a_{13}a_{2k}a_{34}a_{4l}$：
- 行号（第 1 个下标）依次是 $1, 2, 3, 4$，已经按从小到大排好了；
- 列号（第 2 个下标）依次是 $3, k, 4, l$，必须凑齐 $1, 2, 3, 4$ 且不能重复。
因为 $3$ 和 $4$ 已经用掉了，所以 $k$ 和 $l$ 只能一个取 $1$、一个取 $2$（直接排除 C、D）。

**第 2 步（逐个算逆序数，看谁是偶数）**：
逆序数 $\tau$ 的白话算法：**从左往右看每个数，数一数它右边有几个比它小的数，然后全加起来**。
- 试 **A 选项**（$k=1, l=2$），列号排成 $(3, 1, 4, 2)$：
  - $3$ 右边比 $3$ 小的有 $1, 2$ → 共 $2$ 个；
  - $1$ 右边比 $1$ 小的有 无 → 共 $0$ 个；
  - $4$ 右边比 $4$ 小的有 $2$ → 共 $1$ 个；
  - $2$ 右边没有数 → 共 $0$ 个。
  总逆序数 $\tau(3142) = 2 + 0 + 1 + 0 = 3$（奇数），对应符号 $(-1)^3 = -1$（负号，不合题意）。
- 试 **B 选项**（$k=2, l=1$），列号排成 $(3, 2, 4, 1)$：
  - $3$ 右边比 $3$ 小的有 $2, 1$ → 共 $2$ 个；
  - $2$ 右边比 $2$ 小的有 $1$ → 共 $1$ 个；
  - $4$ 右边比 $4$ 小的有 $1$ → 共 $1$ 个；
  - $1$ 右边没有数 → 共 $0$ 个。
  总逆序数 $\tau(3241) = 2 + 1 + 1 + 0 = 4$（偶数），对应符号 $(-1)^4 = +1$（正号，符合题意！）。

故 $k=2, l=1$，选 **B**。`
    },
    {
      id: 'ex-03',
      paper: '试卷 4-B',
      source: '试题/线性代数试卷34.pdf B 卷 填空 3（同 A 卷填空 3，3 分，奇数阶反对称行列式）',
      chapterId: 'ch01',
      kind: 'single',
      points: 3,
      tag: 'mid',
      stem: String.raw`设 $A=\begin{pmatrix}0&1&2\\-1&0&3\\-2&-3&0\end{pmatrix}$，则 $|A|=(\quad)$。`,
      options: [
        String.raw`$0$`,
        String.raw`$6$`,
        String.raw`$12$`,
        String.raw`$-12$`
      ],
      answer: 0,
      explain: String.raw`**考的是什么套路**：奇数阶反对称行列式恒为 $0$（也可以用 3 阶对角线法则直接硬算验证）。

**方法一（秒杀套路：看清结构）**：
观察矩阵 $A$：主对角线全是 $0$，关于主对角线对称的两个数刚好互为相反数（$1$ 对 $-1$，$2$ 对 $-2$，$3$ 对 $-3$）。把 $A$ 转置（行变列）得到：
$$A^T = \begin{pmatrix}0&-1&-2\\1&0&-3\\2&3&0\end{pmatrix} = -A.$$
两边取行列式：
- 左边：转置不改变行列式的值，所以 $|A^T| = |A|$；
- 右边：$A$ 是 **3 阶**矩阵，每行都乘了 $-1$，提公因子要提 3 次，所以 $|-A| = (-1)^3 |A| = -|A|$。
于是 $|A| = -|A| \implies 2|A| = 0 \implies |A| = 0$。

**方法二（不信的话，用 3 阶对角线法则硬算一遍）**：
- 主对角方向 3 条线乘积相加：$0\times 0\times 0 + 1\times 3\times(-2) + 2\times(-1)\times(-3) = 0 + (-6) + 6 = 0$；
- 副对角方向 3 条线乘积相加：$2\times 0\times(-2) + 1\times(-1)\times 0 + 0\times 3\times(-3) = 0 + 0 + 0 = 0$；
- 相减得 $|A| = 0 - 0 = 0$。选 **A**。`
    },
    {
      id: 'ex-04',
      paper: '第 1 章习题 / 第二次作业',
      source: '试题/第1章习题.pdf 习题 1.7 第 2 题（同 11_第二次作业答案）',
      chapterId: 'ch01',
      kind: 'single',
      points: 2,
      tag: 'mid',
      stem: String.raw`设 $D=\begin{vmatrix}1&3&2\\2&-1&1\\0&1&5\end{vmatrix}$，$A_{ij}$ 为元素 $a_{ij}$ 的代数余子式，则 $3A_{13}-A_{23}+A_{33}=(\quad)$。`,
      options: [
        String.raw`$-32$`,
        String.raw`$0$`,
        String.raw`$9$`,
        String.raw`$32$`
      ],
      answer: 1,
      explain: String.raw`**考的是什么套路**：代数余子式“换列塞系数”大法——看到 $c_1 A_{13} + c_2 A_{23} + c_3 A_{33}$，绝对不要一个个硬算 $A_{13},A_{23},A_{33}$，直接把原行列式的**第 3 列**换成前面的系数 $(c_1,c_2,c_3)^T$ 算新行列式就行！

**第 1 步（认出系数并“塞进”第 3 列）**：
题目给的式子是 $3\cdot A_{13} + (-1)\cdot A_{23} + 1\cdot A_{33}$，下标全是第 3 列（$13, 23, 33$），前面配的系数分别是 $3, -1, 1$。
因为 $A_{13}, A_{23}, A_{33}$ 只和第 1、2 列有关，跟第 3 列长什么样无关，所以把原行列式 $D$ 的第 3 列直接替换成 $(3, -1, 1)^T$，新行列式的值就恰好等于 $3A_{13}-A_{23}+A_{33}$：
$$3A_{13}-A_{23}+A_{33} = \begin{vmatrix}1&3&3\\2&-1&-1\\0&1&1\end{vmatrix}.$$

**第 2 步（一眼看出结果）**：
盯住这个新行列式的第 2 列和第 3 列：
- 第 2 列是 $(3, -1, 1)^T$；
- 第 3 列也是 $(3, -1, 1)^T$！
行列式有两列完全一模一样，值必定等于 $0$（如果做列变换 $c_3 - c_2$，第 3 列直接全变成 $0$）。
所以 $3A_{13}-A_{23}+A_{33} = 0$，选 **B**。（口诀：第 2 列元素乘第 3 列代数余子式，叫“异列相乘必为 0”。）`
    },

    /* ---------- 第 2 章 客观题 4 道 ---------- */
    {
      id: 'ex-05',
      paper: '23-24 第一学期期末',
      source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 二.3（2 分）',
      chapterId: 'ch02',
      kind: 'single',
      points: 2,
      tag: 'hot',
      stem: String.raw`若 $n$ 阶方阵 $A$ 满足 $A^2+2A-3E=O$，则 $A^{-1}=(\quad)$。`,
      options: [
        String.raw`$A-3E$`,
        String.raw`$3E-A$`,
        String.raw`$-\frac{1}{3}(A+2E)$`,
        String.raw`$\frac{1}{3}(A+2E)$`
      ],
      answer: 3,
      explain: String.raw`**考的是什么套路**：抽象矩阵多项式求逆——只要把等式硬凑成“$A \times (\text{某个矩阵}) = E$”的样子，括号里那个矩阵就是 $A^{-1}$！

**第 1 步（把带单位阵 $E$ 的常数项移到等号右边）**：
原式：$A^2 + 2A - 3E = O$。
两边同时加上 $3E$，得：
$$A^2 + 2A = 3E.$$

**第 2 步（左边提取公因式 $A$，注意别漏 $E$！）**：
把 $A^2$ 看成 $A\cdot A$，把 $2A$ 看成 $A\cdot(2E)$（矩阵里数字 $2$ 不能单独和矩阵 $A$ 相加，必须带上单位阵 $E$），往左提一个 $A$ 出来：
$$A(A + 2E) = 3E.$$

**第 3 步（把右边的系数 $3$ 除到左边去，让右边只剩 $E$）**：
等号两边同时除以 $3$（即乘以 $\frac{1}{3}$）：
$$A\cdot\left[\frac{1}{3}(A + 2E)\right] = E.$$
根据逆矩阵的定义（谁和 $A$ 乘起来等于 $E$，谁就是 $A^{-1}$），立刻得到：
$$A^{-1} = \frac{1}{3}(A + 2E).$$
选 **D**。`
    },
    {
      id: 'ex-06',
      paper: '18-19 A 卷（试卷 3-A）',
      source: '试题/18-19线代第二学期A卷.pdf 二.4（同 试卷 1-A 二.4，3 分）',
      chapterId: 'ch02',
      kind: 'single',
      points: 3,
      tag: 'hot',
      stem: String.raw`$A$ 为 3 阶方阵，$B$ 为 4 阶方阵，且 $|A|=1,\ |B|=-2$，则 $\big||B|A\big|=(\quad)$。`,
      options: [
        String.raw`$-8$`,
        String.raw`$8$`,
        String.raw`$-2$`,
        String.raw`$2$`
      ],
      answer: 0,
      explain: String.raw`**考的是什么套路**：数乘矩阵的行列式公式 $|kA| = k^n |A|$（外层竖线是行列式，不是绝对值；阶数 $n$ 要看被乘的那个矩阵 $A$ 是几阶！）。

**第 1 步（先把内层的数 $|B|$ 代进去）**：
题目告诉我们 $|B| = -2$，它就是一个普通的数字（不是矩阵）。
把 $|B| = -2$ 直接代入 $\big||B|A\big|$，就变成求：
$$|(-2)A|.$$

**第 2 步（提公因子 $-2$ 必须带 $A$ 的阶数次方）**：
矩阵 $(-2)A$ 是把 $A$ 里的**每一行**都乘以 $-2$。
因为 $A$ 是 **3 阶**方阵（有 3 行；注意 $B$ 是 4 阶是干扰信息，这里数乘作用在 $A$ 上！），所以从第 1 行、第 2 行、第 3 行各提一个 $-2$ 出来，一共提 3 个 $-2$：
$$|(-2)A| = (-2)^3 |A|.$$

**第 3 步（代入 $|A|=1$ 算出结果）**：
先算乘方：$(-2)^3 = (-2)\times(-2)\times(-2) = -8$。
再乘 $|A|=1$：$(-8)\times 1 = -8$。
选 **A**。（防踩坑：行列式可以是负数，千万别把外层竖线当绝对值写成 $8$！）`
    },
    {
      id: 'ex-07',
      paper: '22-23 第二学期 A 卷',
      source: '试题/7c3d018c50ffd59bd1acdb928539daa2.docx 二.2（2 分）',
      chapterId: 'ch02',
      kind: 'single',
      points: 2,
      tag: 'mid',
      stem: String.raw`设 $A$ 为 3 阶矩阵，且 $|A|=4$，则 $|-2A^{-1}|=(\quad)$。`,
      options: [
        String.raw`$-2$`,
        String.raw`$2$`,
        String.raw`$-\frac{1}{2}$`,
        String.raw`$\frac{1}{2}$`
      ],
      answer: 0,
      explain: String.raw`**考的是什么套路**：行列式两条公式连用——提数字 $|kM| = k^n |M|$ + 逆矩阵行列式 $|A^{-1}| = \frac{1}{|A|}$。

**第 1 步（把数字 $-2$ 从行列式里提出来）**：
$A$ 是 3 阶矩阵，所以 $A^{-1}$ 也是 **3 阶**矩阵（有 3 行）。把 $-2$ 从 3 行里各提一次，得到 $(-2)^3$：
$$|-2A^{-1}| = (-2)^3 |A^{-1}| = (-8)\cdot |A^{-1}|.$$

**第 2 步（把 $|A^{-1}|$ 换成 $\frac{1}{|A|}$ 并代入数字）**：
因为 $A\cdot A^{-1} = E$，两边取行列式得 $|A|\cdot|A^{-1}| = |E| = 1$，所以 $|A^{-1}| = \frac{1}{|A|}$。
已知 $|A| = 4$，所以 $|A^{-1}| = \frac{1}{4}$。

**第 3 步（相乘出答案）**：
$$|-2A^{-1}| = (-8) \times \frac{1}{4} = -\frac{8}{4} = -2.$$
选 **A**。（最常见错法：忘了 $(-2)$ 要带 3 次方，错算成 $-2\times\frac{1}{4}=-\frac{1}{2}$ 掉进 C 坑。）`
    },
    {
      id: 'ex-08',
      paper: '23-24 第一学期期末',
      source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 一.3（2 分，同 09_第四次作业 习题 2.13）',
      chapterId: 'ch02',
      kind: 'single',
      points: 2,
      tag: 'hot',
      stem: String.raw`设有可逆矩阵 $A,B$，则分块矩阵 $\begin{pmatrix} O & 2B \\ A & O \end{pmatrix}$ 的逆阵为 $(\quad)$。`,
      options: [
        String.raw`$\begin{pmatrix} O & A^{-1} \\ \frac{1}{2}B^{-1} & O \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} O & \frac{1}{2}B^{-1} \\ A^{-1} & O \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} O & 2B^{-1} \\ A^{-1} & O \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} O & A^{-1} \\ 2B^{-1} & O \end{pmatrix}$`
      ],
      answer: 0,
      explain: String.raw`**考的是什么套路**：副对角分块矩阵求逆——口诀“**先交换位置，再各自取逆**”，而且数字系数取逆要变成倒数！

**第 1 步（先互换两个非零块的位置）**：
原矩阵右上角是 $2B$，左下角是 $A$。
求逆时先把它们对调：右上角换给 $A$，左下角换给 $2B$，先写出框架 $\begin{pmatrix} O & A^{-1} \\ (2B)^{-1} & O \end{pmatrix}$。

**第 2 步（算清楚 $(2B)^{-1}$）**：
谁和 $2B$ 乘起来等于 $E$？显然数字 $2$ 要配 $\frac{1}{2}$、矩阵 $B$ 要配 $B^{-1}$，所以 $(2B)^{-1} = \frac{1}{2}B^{-1}$（千万别写成 $2B^{-1}$！）。
代回去就得到：
$$\begin{pmatrix} O & 2B \\ A & O \end{pmatrix}^{-1} = \begin{pmatrix} O & A^{-1} \\ \frac{1}{2}B^{-1} & O \end{pmatrix}.$$

**第 3 步（用分块乘法直接验算，100% 放心）**：
把原矩阵和 A 选项相乘（按“行乘列”逐块算）：
- 左上块：$O\cdot O + (2B)\cdot\left(\frac{1}{2}B^{-1}\right) = \left(2\times\frac{1}{2}\right)(BB^{-1}) = 1\cdot E = E$；
- 右上块：$O\cdot A^{-1} + (2B)\cdot O = O$；
- 左下块：$A\cdot O + O\cdot\left(\frac{1}{2}B^{-1}\right) = O$；
- 右下块：$A\cdot A^{-1} + O\cdot O = E$。
乘积正好是单位阵 $\begin{pmatrix} E & O \\ O & E \end{pmatrix}$，确认选 **A**！`
    },

    /* ---------- 第 3 章 客观题 4 道 ---------- */
    {
      id: 'ex-09',
      paper: '23-24 第一学期期末',
      source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 一.4（2 分）',
      chapterId: 'ch03',
      kind: 'single',
      points: 2,
      tag: 'hot',
      stem: String.raw`设 $A=\begin{pmatrix}1&2&3&4\\2&3&4&5\\3&4&5&6\\4&5&6&7\end{pmatrix}$，则 $A$ 的秩 $R(A)=(\quad)$。`,
      options: [
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$3$`,
        String.raw`$4$`
      ],
      answer: 1,
      explain: String.raw`**考的是什么套路**：求具体数字矩阵的秩——只做初等行变换，把矩阵化成行阶梯形（左下角全为 $0$），最后**数还剩几个不全为 $0$ 的行**，个数就是秩！

**第 1 步（从下往上用相邻两行相减，瞬间出大片相同行）**：
依次做 $r_4 - r_3$（新第 4 行 = 原第 4 行减第 3 行）、$r_3 - r_2$、$r_2 - r_1$，逐个数字算：
- 新第 4 行：$(4,5,6,7) - (3,4,5,6) = (4-3,\ 5-4,\ 6-5,\ 7-6) = (1,1,1,1)$；
- 新第 3 行：$(3,4,5,6) - (2,3,4,5) = (3-2,\ 4-3,\ 5-4,\ 6-5) = (1,1,1,1)$；
- 新第 2 行：$(2,3,4,5) - (1,2,3,4) = (2-1,\ 3-2,\ 4-3,\ 5-4) = (1,1,1,1)$。
矩阵立刻变成：
$$\begin{pmatrix}1&2&3&4\\1&1&1&1\\1&1&1&1\\1&1&1&1\end{pmatrix}.$$

**第 2 步（把重复的行全消成 $0$，再消第 2 行第 1 个数）**：
第 3、4 行和第 2 行一模一样，做 $r_3 - r_2$、$r_4 - r_2$（对应相减全变 $0$），再做 $r_2 - r_1$：
- 新第 2 行：$(1,1,1,1) - (1,2,3,4) = (1-1,\ 1-2,\ 1-3,\ 1-4) = (0,-1,-2,-3)$。
得到行阶梯形：
$$\begin{pmatrix}1&2&3&4\\0&-1&-2&-3\\0&0&0&0\\0&0&0&0\end{pmatrix}.$$
数一下非零行：第 1 行和第 2 行不全为 $0$，第 3、4 行全为 $0$，共 **2 个非零行**，所以 $R(A)=2$，选 **B**。`
    },
    {
      id: 'ex-10',
      paper: '试卷 1-A',
      source: '试题/线性代数试卷12.pdf A 卷 二.1（3 分）',
      chapterId: 'ch03',
      kind: 'single',
      points: 3,
      tag: 'mid',
      stem: String.raw`若 $A=\begin{pmatrix}1\\1\\2\end{pmatrix}(1,1,2)$，则 $R(A)=(\quad)$。`,
      options: [
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$3$`,
        String.raw`$0$`
      ],
      answer: 0,
      explain: String.raw`**考的是什么套路**：非零“列向量 × 行向量”得到的矩阵，秩永远等于 $1$（也可以直接乘出来化阶梯验证）。

**方法一（直接乘出来看，零基础最踏实）**：
用“左边的行 × 右边的列”算出这个 $3\times 3$ 矩阵的每一个数：
- 第 1 行：$1\times(1,1,2) = (1, 1, 2)$；
- 第 2 行：$1\times(1,1,2) = (1, 1, 2)$；
- 第 3 行：$2\times(1,1,2) = (2, 2, 4)$。
所以
$$A = \begin{pmatrix}1&1&2\\1&1&2\\2&2&4\end{pmatrix}.$$
做行变换 $r_2 - r_1$（$(1,1,2)-(1,1,2)=(0,0,0)$）和 $r_3 - 2r_1$（$(2,2,4)-2\times(1,1,2)=(0,0,0)$），化成阶梯形：
$$\begin{pmatrix}1&1&2\\0&0&0\\0&0&0\end{pmatrix}.$$
只剩 **1 个非零行**，所以 $R(A) = 1$！

**方法二（秒杀结论）**：
只要遇到“非零列向量 $\alpha$ × 非零行向量 $\beta^T$”，每一行都是 $\beta^T$ 的倍数，所以矩阵不是零阵（$R(A)\ge 1$），同时 $R(\alpha\beta^T)\le\min(R(\alpha),R(\beta^T))=1$，两头一夹必得 $R(A)=1$。选 **A**。`
    },
    {
      id: 'ex-11',
      paper: '18-19 A 卷（试卷 3-A）',
      source: '试题/18-19线代第二学期A卷.pdf 二.1（3 分）',
      chapterId: 'ch03',
      kind: 'single',
      points: 3,
      tag: 'hot',
      stem: String.raw`四阶方阵 $A$ 的秩为 $2$，则其伴随矩阵的秩 $R(A^*)=(\quad)$。`,
      options: [
        String.raw`$0$`,
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$4$`
      ],
      answer: 0,
      explain: String.raw`**考的是什么套路**：伴随矩阵的秩“三段论”公式（考前必背送分题）。

**第 1 步（对照公式看档位）**：
对任意 $n$ 阶方阵 $A$（$n\ge 2$），它的伴随矩阵 $A^*$ 的秩只有三种可能：
1. 当 $R(A) = n$（满秩）时，$R(A^*) = n$；
2. 当 $R(A) = n - 1$（差 1 满秩）时，$R(A^*) = 1$；
3. 当 $R(A) \le n - 2$（差 2 阶及以上）时，$R(A^*) = 0$。

**第 2 步（代入本题数字）**：
本题 $A$ 是四阶方阵（$n=4$），$R(A)=2$。
算一下 $n - 2 = 4 - 2 = 2$，正好满足 $R(A) = 2 \le n - 2$！
**为什么一定是 $0$（白话原理）**：
伴随矩阵 $A^*$ 里的每一个元素，都是把 $A$ 划掉一行一列后算出的 **3 阶小行列式**（带正负号）。既然 $A$ 的秩只有 $2$，说明 $A$ 里所有 3 阶小行列式全部等于 $0$！所以 $A^*$ 里每个格子都是 $0$（$A^* = O$），零矩阵的秩就是 $0$。选 **A**。`
    },
    {
      id: 'ex-12',
      paper: '22-23 第二学期 A 卷',
      source: '试题/7c3d018c50ffd59bd1acdb928539daa2.docx 判断 4（同 第3章习题 习题 3.3 第 3 题，2 分）',
      chapterId: 'ch03',
      kind: 'judge',
      points: 2,
      tag: 'mid',
      stem: '两个同阶初等矩阵的乘积仍是初等矩阵。',
      options: ['正确', '错误'],
      answer: 1,
      explain: String.raw`**考的是什么套路**：初等矩阵的定义辨析——“初等矩阵”只能是对单位矩阵 $E$ 做 **1 次**初等变换得到的矩阵，做 2 次（即两个相乘）就不一定能用 1 次变出来了。

**举一个最简单的 2 阶反例算给你看**：
- 取第 1 个初等矩阵 $P_1 = \begin{pmatrix}0&1\\1&0\end{pmatrix}$（把单位阵 $E$ 的第 1、2 行互换，做了 1 次变换）；
- 取第 2 个初等矩阵 $P_2 = \begin{pmatrix}2&0\\0&1\end{pmatrix}$（把单位阵 $E$ 的第 1 行乘以 $2$，做了 1 次变换）。
把它们乘起来（行乘列逐格计算）：
- 左上：$0\times 2 + 1\times 0 = 0$；
- 右上：$0\times 0 + 1\times 1 = 1$；
- 左下：$1\times 2 + 0\times 0 = 2$；
- 右下：$1\times 0 + 0\times 1 = 0$。
得到乘积 $P_1 P_2 = \begin{pmatrix}0&1\\2&0\end{pmatrix}$。
从单位阵 $\begin{pmatrix}1&0\\0&1\end{pmatrix}$ 出发，你无论只换一次行、只乘一次数、还是只加一次倍数，都**不可能只用 1 步**变成 $\begin{pmatrix}0&1\\2&0\end{pmatrix}$（至少要既换行又乘 2，需要 2 步）。
所以两个初等矩阵的乘积一定可逆，但未必仍是初等矩阵！本题说法**错误**，选 **B（错误）**。`
    },

    /* ---------- 第 4 章 客观题 4 道 ---------- */
    {
      id: 'ex-13',
      paper: '23-24 第一学期期末',
      source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 一.6（2 分）',
      chapterId: 'ch04',
      kind: 'single',
      points: 2,
      tag: 'hot',
      stem: String.raw`设 $A$ 为 $3\times4$ 矩阵，$R(A)=3$，$\alpha_1=(2,0,5,-1)^T,\ \alpha_2=(8,0,9,1)^T$ 是非齐次线性方程组 $Ax=b$ 的 2 个解向量，则方程组的通解为 $(\quad)$。`,
      options: [
        String.raw`$x=(2,0,5,-1)^T+k(6,0,4,2)^T,\ k\in\mathbb{R}$`,
        String.raw`$x=(2,0,5,-1)^T+k(8,0,9,1)^T,\ k\in\mathbb{R}$`,
        String.raw`$x=(2,0,5,-1)^T+k_1(3,0,2,1)^T+k_2(6,0,4,2)^T,\ k_1,k_2\in\mathbb{R}$`,
        String.raw`$x=k(3,0,2,1)^T,\ k\in\mathbb{R}$`
      ],
      answer: 0,
      explain: String.raw`**考的是什么套路**：非齐次方程组通解结构“**非齐通 = 1 个非齐特解 + 齐次基础解系**”，以及“两个非齐次解相减 = 齐次方程组的解”。

**第 1 步（先数基础解系要几个向量）**：
$A$ 是 $3\times 4$ 矩阵，说明有 $3$ 个方程、$n=4$ 个未知数（列数 = 未知数个数）。
已知 $R(A)=3$，所以齐次方程组 $Ax=0$ 的基础解系向量个数 $= n - R(A) = 4 - 3 = 1$ 个（只需要找 1 个非零齐次解就行！）。

**第 2 步（两个非齐次解相减，造出齐次解）**：
因为 $A\alpha_1 = b$ 且 $A\alpha_2 = b$，两式相减得 $A(\alpha_2 - \alpha_1) = b - b = 0$，所以 $\alpha_2 - \alpha_1$ 是 $Ax=0$ 的解。
逐个分量相减：
$$\alpha_2 - \alpha_1 = (8-2,\ 0-0,\ 9-5,\ 1-(-1))^T = (6,\ 0,\ 4,\ 2)^T.$$
它不是零向量，而基础解系只需要 $1$ 个向量，所以 $(6,0,4,2)^T$ 直接就是基础解系！

**第 3 步（拼出通解并排查干扰项）**：
拿 $\alpha_1=(2,0,5,-1)^T$ 当特解，加上 $k$ 倍基础解系：
$$x = (2,0,5,-1)^T + k(6,0,4,2)^T,\quad k\in\mathbb{R}.$$
- **A 正确**；
- B 错在把另一个非齐次解 $\alpha_2$ 直接当成了齐次解；
- C 错在给了 2 个参数 $k_1,k_2$（而且 $(6,0,4,2)^T=2(3,0,2,1)^T$ 重复了）；
- D 错在漏掉了前面的非齐次特解。选 **A**。`
    },
    {
      id: 'ex-14',
      paper: '第六次作业（第 4 章）',
      source: '试题/07_第六次作业答案（互评参考） 习题 4.1~4.2（方程组解的判定）',
      chapterId: 'ch04',
      kind: 'judge',
      points: 2,
      tag: 'mid',
      stem: String.raw`设 $A$ 为 $m\times n$ 矩阵，$\overline{A}=(A\mid b)$，若 $R(A)=R(\overline{A})=r<n$，则方程组 $Ax=b$ 必有无穷多解。`,
      options: ['正确', '错误'],
      answer: 0,
      explain: String.raw`**考的是什么套路**：非齐次线性方程组 $Ax=b$ 解的三大判定条件（记住先比两个秩，再比未知数个数 $n$）。

**逐条对照条件**：
1. **有没有解？** 看系数矩阵的秩 $R(A)$ 和增广矩阵的秩 $R(\overline{A})$ 是否相等：
   - 题设 $R(A) = R(\overline{A}) = r$，说明加了右端常数列 $b$ 后没有出现“$0 = \text{非零数}$”这种矛盾方程，所以**一定有解**。
2. **是唯一解还是无穷多解？** 看有效方程数 $r$ 和未知数个数 $n$ 的大小关系：
   - 题设 $r < n$，说明自由变量的个数 $= n - r \ge 1$（至少有 1 个未知数可以随便取值，比如取 $0, 1, 2, \dots$），每取一个值就对应一组解，所以**必有无穷多解**。

顺手复习三种情况：$R(A)<R(\overline{A})$ 无解；$R(A)=R(\overline{A})=n$ 唯一解；$R(A)=R(\overline{A})<n$ 无穷多解。本题说法**正确**，选 **A（正确）**。`
    },
    {
      id: 'ex-15',
      paper: '第八次作业（第 4 章）',
      source: '试题/05_第八次作业答案（互评参考） 习题 4.7~4.8（极大无关组概念辨析）',
      chapterId: 'ch04',
      kind: 'judge',
      points: 2,
      tag: 'mid',
      stem: String.raw`若向量组 $\alpha_1,\alpha_2,\dots,\alpha_s$ 的秩为 $r$，则其中任意 $r$ 个向量都线性无关。`,
      options: ['正确', '错误'],
      answer: 1,
      explain: String.raw`**考的是什么套路**：向量组秩的概念陷阱——把“**存在** $r$ 个线性无关”偷换成了“**任意** $r$ 个都线性无关”。

**用最简单的反例打脸**：
看下面这 3 个 2 维向量：
$$\alpha_1=(1,0)^T,\quad \alpha_2=(2,0)^T,\quad \alpha_3=(0,1)^T.$$
- 拼成矩阵 $\begin{pmatrix}1&2&0\\0&0&1\end{pmatrix}$，有 2 个非零行，所以这个向量组的秩 $r = 2$（因为 $\alpha_1,\alpha_3$ 线性无关）。
- 但如果偏偏挑前 2 个向量 $\alpha_1=(1,0)^T$ 和 $\alpha_2=(2,0)^T$，明显有 $\alpha_2 = 2\alpha_1$（成比例），它们是**线性相关**的！

正确记忆：秩为 $r$ 只保证“**至少存在**一组 $r$ 个向量线性无关”，以及“**任意 $r+1$ 个**向量必线性相关”，绝不保证任意 $r$ 个都无关。本题说法**错误**，选 **B（错误）**。`
    },
    {
      id: 'ex-16',
      paper: '第九次作业（第 4 章）',
      source: '试题/04_第九次作业答案（互评参考） 习题 4.10 第 1 题（同 18-19 A 卷四.3 母题）',
      chapterId: 'ch04',
      kind: 'single',
      points: 3,
      tag: 'hot',
      stem: String.raw`向量组 $\alpha_1=(1,1,1)^T,\ \alpha_2=(1,1,0)^T,\ \alpha_3=(1,0,0)^T,\ \alpha_4=(1,2,-3)^T$ 的秩为 $(\quad)$。`,
      options: [
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$3$`,
        String.raw`$4$`
      ],
      answer: 2,
      explain: String.raw`**考的是什么套路**：求向量组的秩——把每个向量竖着按列排成矩阵，只做初等行变换化成阶梯形，数非零行数。

**第 1 步（按列竖排拼成 $3\times 4$ 矩阵）**：
$$A = (\alpha_1,\alpha_2,\alpha_3,\alpha_4) = \begin{pmatrix}1&1&1&1\\1&1&0&2\\1&0&0&-3\end{pmatrix}.$$

**第 2 步（逐行相减化阶梯形）**：
做 $r_2 - r_1$（新第 2 行 = 原第 2 行减第 1 行）和 $r_3 - r_1$（新第 3 行 = 原第 3 行减第 1 行）：
- 新第 2 行：$(1,1,0,2) - (1,1,1,1) = (1-1,\ 1-1,\ 0-1,\ 2-1) = (0,0,-1,1)$；
- 新第 3 行：$(1,0,0,-3) - (1,1,1,1) = (1-1,\ 0-1,\ 0-1,\ -3-1) = (0,-1,-1,-4)$。
矩阵变成：
$$\begin{pmatrix}1&1&1&1\\0&0&-1&1\\0&-1&-1&-4\end{pmatrix}.$$
把第 2 行和第 3 行互换（$r_2 \leftrightarrow r_3$），让阶梯顺眼：
$$\begin{pmatrix}1&1&1&1\\0&-1&-1&-4\\0&0&-1&1\end{pmatrix}.$$

**第 3 步（数非零行数）**：
左下角已经全是 $0$，三个台阶的主元分别是 $1, -1, -1$，一共有 **3 个非零行**，所以秩为 $3$！
（也可以一眼秒杀：前 3 列构成一个上/下三角型 3 阶行列式，其值 $=1\times(-1)\times(-1)=1\neq 0$，说明秩至少是 $3$；矩阵一共只有 3 行，秩至多是 $3$，两头夹得秩 $=3$。）选 **C**。`
    },

    /* ---------- 第 5 章 客观题 4 道 ---------- */
    {
      id: 'ex-17',
      paper: '23-24 第一学期期末',
      source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 二.7（2 分）',
      chapterId: 'ch05',
      kind: 'single',
      points: 2,
      tag: 'hot',
      stem: String.raw`已知 $3$ 是方阵 $A$ 的一个特征值，则矩阵 $A^2+A-E$ 必有特征值 $(\quad)$。`,
      options: [
        String.raw`$2$`,
        String.raw`$11$`,
        String.raw`$15$`,
        String.raw`$18$`
      ],
      answer: 1,
      explain: String.raw`**考的是什么套路**：矩阵多项式特征值“直接套壳代入”——如果 $\lambda$ 是 $A$ 的特征值，把多项式里的 $A$ 换成 $\lambda$、单位阵 $E$ 换成 $1$，算出来的数就是新矩阵的特征值！

**第 1 步（看懂为什么可以直接代）**：
$3$ 是 $A$ 的特征值，意思是存在非零向量 $\xi$，使得 $A\xi = 3\xi$。
两边再左乘一个 $A$：$A^2\xi = A(A\xi) = A(3\xi) = 3(A\xi) = 3\times 3\xi = 9\xi$；而 $E\xi = 1\cdot\xi$。
把三项拼起来：
$$(A^2 + A - E)\xi = A^2\xi + A\xi - E\xi = 9\xi + 3\xi - 1\xi = (9 + 3 - 1)\xi = 11\xi.$$

**第 2 步（直接算出数值）**：
把 $A \to 3$、$E \to 1$ 代入 $A^2 + A - E$：
$$3^2 + 3 - 1 = 9 + 3 - 1 = 11.$$
所以 $A^2 + A - E$ 必有特征值 $11$，选 **B**。`
    },
    {
      id: 'ex-18',
      paper: '22-23 第二学期 A 卷',
      source: '试题/7c3d018c50ffd59bd1acdb928539daa2.docx 二.4（2 分）',
      chapterId: 'ch05',
      kind: 'single',
      points: 2,
      tag: 'hot',
      stem: String.raw`设方阵 $A$ 满足 $A^2-5A+6E=O$，则 $A$ 必有特征值 $(\quad)$。`,
      options: [
        String.raw`$2$ 或 $3$`,
        String.raw`$-2$ 或 $-3$`,
        String.raw`$1$ 或 $6$`,
        String.raw`$0$`
      ],
      answer: 0,
      explain: String.raw`**考的是什么套路**：给矩阵方程求特征值——把方程里的矩阵 $A$ 直接换成数字 $\lambda$、$E$ 换成 $1$、$O$ 换成 $0$，解普通的一元二次方程就行！

**第 1 步（推导为什么能换）**：
设 $\lambda$ 是 $A$ 的任意一个特征值，$\xi\neq 0$ 是对应的特征向量，即 $A\xi = \lambda\xi$。
用等式左边去乘 $\xi$：
- $A^2\xi = \lambda^2\xi$；
- $-5A\xi = -5\lambda\xi$；
- $+6E\xi = +6\xi$。
因为 $A^2 - 5A + 6E = O$（零矩阵乘任何向量都是零向量），所以：
$$(\lambda^2 - 5\lambda + 6)\xi = 0.$$
因为特征向量 $\xi \neq 0$，所以前面的括号必须等于 $0$：
$$\lambda^2 - 5\lambda + 6 = 0.$$

**第 2 步（十字相乘解一元二次方程）**：
把 $6$ 拆成 $(-2)\times(-3)$，刚好 $(-2)+(-3) = -5$：
$$(\lambda - 2)(\lambda - 3) = 0 \implies \lambda = 2 \text{ 或 } \lambda = 3.$$
选 **A**。（同类题：$A^2=E \Rightarrow \lambda^2=1 \Rightarrow \lambda=\pm 1$。）`
    },
    {
      id: 'ex-19',
      paper: '试卷 1-A',
      source: '试题/线性代数试卷12.pdf A 卷 二.3（3 分）',
      chapterId: 'ch05',
      kind: 'single',
      points: 3,
      tag: 'mid',
      stem: String.raw`设 2 阶方阵 $A$ 的特征值为 $1$ 和 $2$，它们对应的特征向量分别为 $(1,2)^T$ 和 $(1,3)^T$，则 $A=(\quad)$。`,
      options: [
        String.raw`$\begin{pmatrix}-1&1\\-6&4\end{pmatrix}$`,
        String.raw`$\begin{pmatrix}1&0\\0&2\end{pmatrix}$`,
        String.raw`$\begin{pmatrix}-1&1\\6&-4\end{pmatrix}$`,
        String.raw`$\begin{pmatrix}4&-1\\-6&3\end{pmatrix}$`
      ],
      answer: 0,
      explain: String.raw`**考的是什么套路**：已知特征值与特征向量反求原矩阵 $A = P\Lambda P^{-1}$（选择题还有更快的代入验算法：$A\xi_1 = 1\cdot\xi_1$！）。

**方法一（标准公式 $A = P\Lambda P^{-1}$ 逐步算）**：
1. **拼 $P$ 和 $\Lambda$（列顺序必须对齐）**：
   第 1 列放 $\lambda_1=1$ 的向量 $(1,2)^T$，第 2 列放 $\lambda_2=2$ 的向量 $(1,3)^T$：
   $$P = \begin{pmatrix}1&1\\2&3\end{pmatrix},\qquad \Lambda = \begin{pmatrix}1&0\\0&2\end{pmatrix}.$$
2. **用 2 阶求逆口诀算 $P^{-1}$**：
   行列式 $|P| = 1\times 3 - 1\times 2 = 3 - 2 = 1$；主对角 $1,3$ 互换，副对角 $1,2$ 变号，除以 $1$：
   $$P^{-1} = \begin{pmatrix}3&-1\\-2&1\end{pmatrix}.$$
3. **先算 $P\Lambda$（行乘列逐格算）**：
   - 第 1 行：$(1\times 1 + 1\times 0,\ 1\times 0 + 1\times 2) = (1,\ 2)$；
   - 第 2 行：$(2\times 1 + 3\times 0,\ 2\times 0 + 3\times 2) = (2,\ 6)$。
   得 $P\Lambda = \begin{pmatrix}1&2\\2&6\end{pmatrix}$。
4. **再算 $(P\Lambda)P^{-1} = \begin{pmatrix}1&2\\2&6\end{pmatrix}\begin{pmatrix}3&-1\\-2&1\end{pmatrix}$**：
   - 左上：$1\times 3 + 2\times(-2) = 3 - 4 = -1$；
   - 右上：$1\times(-1) + 2\times 1 = -1 + 2 = 1$；
   - 左下：$2\times 3 + 6\times(-2) = 6 - 12 = -6$；
   - 右下：$2\times(-1) + 6\times 1 = -2 + 6 = 4$。
   故 $A = \begin{pmatrix}-1&1\\-6&4\end{pmatrix}$。

**方法二（选择题 5 秒验算秒杀）**：
把 $\xi_1=(1,2)^T$ 代进 A 选项：$\begin{pmatrix}-1&1\\-6&4\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix} = \begin{pmatrix}-1+2\\-6+8\end{pmatrix} = \begin{pmatrix}1\\2\end{pmatrix} = 1\cdot\xi_1$，再代 $\xi_2=(1,3)^T$ 得 $\begin{pmatrix}2\\6\end{pmatrix}=2\cdot\xi_2$，全中！选 **A**。`
    },
    {
      id: 'ex-20',
      paper: '试卷 2-B',
      source: '试题/线性代数试卷12.pdf B 卷 二.3（3 分）',
      chapterId: 'ch05',
      kind: 'single',
      points: 3,
      tag: 'hot',
      stem: String.raw`设三阶矩阵 $A$ 的特征值为 $1,2,2$，且 $A$ 能够相似对角化，则 $R(2E-A)=(\quad)$。`,
      options: [
        String.raw`$0$`,
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$3$`
      ],
      answer: 1,
      explain: String.raw`**考的是什么套路**：矩阵可相似对角化的核心判据——“$k$ 重特征值 $\lambda_0$ 必须能解出 $k$ 个线性无关的特征向量”，套公式 $n - R(\lambda_0 E - A) = k$！

**方法一（直接套公式）**：
1. 找清三个数字：
   - 矩阵阶数 $n = 3$；
   - 重根特征值 $\lambda_0 = 2$；
   - $\lambda_0 = 2$ 在特征值 $1, 2, 2$ 中出现了 2 次，所以重数 $k = 2$。
2. 代入判据公式 $n - R(\lambda_0 E - A) = k$：
   $$3 - R(2E - A) = 2 \implies R(2E - A) = 3 - 2 = 1.$$

**方法二（用相似对角阵直观算）**：
既然 $A$ 能相似对角化，那就存在可逆矩阵 $P$ 使 $P^{-1}AP = \Lambda = \begin{pmatrix}1&0&0\\0&2&0\\0&0&2\end{pmatrix}$。
把 $A$ 换成 $\Lambda$ 后秩不变（相似矩阵秩相等），于是：
$$2E - \Lambda = \begin{pmatrix}2-1&0&0\\0&2-2&0\\0&0&2-2\end{pmatrix} = \begin{pmatrix}1&0&0\\0&0&0\\0&0&0\end{pmatrix}.$$
数一下非零行：只有 1 个非零行！所以 $R(2E - A) = R(2E - \Lambda) = 1$。选 **B**。`
    },

    /* ---------- 第 6 章 客观题 4 道 ---------- */
    {
      id: 'ex-21',
      paper: '22-23 第二学期 A 卷',
      source: '试题/7c3d018c50ffd59bd1acdb928539daa2.docx 二.5（2 分，同 01_第十二次作业 习题 6.10 第 4 题）',
      chapterId: 'ch06',
      kind: 'single',
      points: 2,
      tag: 'hot',
      stem: String.raw`若矩阵 $A=\begin{pmatrix}1&1&2\\1&2&3\\2&3&x\end{pmatrix}$ 为正定矩阵，则 $x$ 满足的条件为 $(\quad)$。`,
      options: [
        String.raw`$x>5$`,
        String.raw`$x>4$`,
        String.raw`$x>-5$`,
        String.raw`$x>0$`
      ],
      answer: 0,
      explain: String.raw`**考的是什么套路**：实对称矩阵正定的最实用判据——**全部顺序主子式（从左上角依次切出的 $1$ 阶、$2$ 阶、$3$ 阶小行列式）全大于 $0$**！

**第 1 步（切左上角 $1\times 1$：算 $\Delta_1$）**：
$$\Delta_1 = 1 > 0 \quad (\text{满足})。$$

**第 2 步（切左上角 $2\times 2$：算 $\Delta_2$）**：
$$\Delta_2 = \begin{vmatrix}1&1\\1&2\end{vmatrix} = 1\times 2 - 1\times 1 = 2 - 1 = 1 > 0 \quad (\text{满足})。$$

**第 3 步（取整个 $3\times 3$：算 $\Delta_3 = |A|$）**：
按第 1 行展开（座位符号规则：行号 + 列号偶正奇负）：
- $a_{11}=1$ 在第 1 行第 1 列（$1+1=2$ 偶，取 $+$），划掉第 1 行第 1 列剩 $\begin{vmatrix}2&3\\3&x\end{vmatrix} = 2x - 9$；
- $a_{12}=1$ 在第 1 行第 2 列（$1+2=3$ 奇，取 $-$），划掉第 1 行第 2 列剩 $\begin{vmatrix}1&3\\2&x\end{vmatrix} = x - 6$；
- $a_{13}=2$ 在第 1 行第 3 列（$1+3=4$ 偶，取 $+$），划掉第 1 行第 3 列剩 $\begin{vmatrix}1&2\\2&3\end{vmatrix} = 3 - 4 = -1$。
合起来逐项去括号：
$$\Delta_3 = (+1)(2x - 9) + (-1)(x - 6) + (+2)(-1) = 2x - 9 - x + 6 - 2 = (2x - x) + (-9 + 6 - 2) = x - 5.$$

**第 4 步（解不等式）**：
正定要求 $\Delta_3 > 0$，即 $x - 5 > 0 \implies x > 5$。选 **A**。`
    },
    {
      id: 'ex-22',
      paper: '18-19 A 卷（试卷 3-A）',
      source: '试题/18-19线代第二学期A卷.pdf 二.5（同 试卷 1-A / 2-B 二.5，3 分）',
      chapterId: 'ch06',
      kind: 'single',
      points: 3,
      tag: 'hot',
      stem: String.raw`二次型 $f(x_1,x_2,x_3)=x^TAx$ 经正交变换化为标准形 $3y_1^2+5y_2^2$，则 $|A|=(\quad)$。`,
      options: [
        String.raw`$0$`,
        String.raw`$15$`,
        String.raw`$8$`,
        String.raw`$30$`
      ],
      answer: 0,
      explain: String.raw`**考的是什么套路**：正交变换下的标准形系数 = 矩阵 $A$ 的全部特征值，再加上“行列式 $|A| = $ 所有特征值连乘”。

**第 1 步（从标准形里读出全部 3 个特征值，别漏掉 $0$！）**：
因为 $f(x_1,x_2,x_3)$ 是 **3 元**二次型，所以对称矩阵 $A$ 是 **3 阶**矩阵，必须有 **3 个**特征值。
把标准形补全成三项：
$$3y_1^2 + 5y_2^2 + 0\cdot y_3^2.$$
正交变换同时是相似变换，不改变特征值，所以标准形的三个系数就是 $A$ 的三个特征值：
$$\lambda_1 = 3,\qquad \lambda_2 = 5,\qquad \lambda_3 = 0.$$

**第 2 步（把三个特征值相乘算 $|A|$）**：
$$|A| = \lambda_1 \cdot \lambda_2 \cdot \lambda_3 = 3 \times 5 \times 0 = 0.$$
只要标准形里缺了某个平方项（系数为 $0$），说明 $0$ 是特征值，行列式 $|A|$ 必定等于 $0$！选 **A**。`
    },
    {
      id: 'ex-23',
      paper: '第十二次作业（第 6 章）',
      source: '试题/01_第十二次作业答案（互评参考） 习题 6.2 第 2(1) 题',
      chapterId: 'ch06',
      kind: 'single',
      points: 2,
      tag: 'mid',
      stem: String.raw`已知线性无关向量组 $\alpha_1=(1,0,1)^T,\ \alpha_2=(1,1,0)^T,\ \alpha_3=(0,1,1)^T$，经施密特正交化得到 $\beta_1,\beta_2,\beta_3$，则 $\beta_2=(\quad)$。`,
      options: [
        String.raw`$\beta_2=(1,0,1)^T$`,
        String.raw`$\beta_2=\left(\frac{1}{2},1,-\frac{1}{2}\right)^T$`,
        String.raw`$\beta_2=(0,1,1)^T$`,
        String.raw`$\beta_2=\left(\frac{1}{2},\frac{1}{2},1\right)^T$`
      ],
      answer: 1,
      explain: String.raw`**考的是什么套路**：施密特正交化前两步公式——$\beta_1 = \alpha_1$，$\beta_2 = \alpha_2 - \dfrac{[\alpha_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1$（先算两个内积，再做向量减法）。

**第 1 步（先定 $\beta_1$）**：
施密特正交化第 1 个向量永远不变：
$$\beta_1 = \alpha_1 = (1, 0, 1)^T.$$

**第 2 步（逐个分量算两个内积：对应位相乘再相加）**：
- 分子 $[\alpha_2, \beta_1] = 1\times 1 + 1\times 0 + 0\times 1 = 1 + 0 + 0 = 1$；
- 分母 $[\beta_1, \beta_1] = 1\times 1 + 0\times 0 + 1\times 1 = 1 + 0 + 1 = 2$。
所以系数的分数是 $\dfrac{[\alpha_2, \beta_1]}{[\beta_1, \beta_1]} = \dfrac{1}{2}$。

**第 3 步（代入公式，逐个分量相减）**：
$$\beta_2 = \alpha_2 - \frac{1}{2}\beta_1 = (1, 1, 0)^T - \frac{1}{2}(1, 0, 1)^T = (1, 1, 0)^T - \left(\frac{1}{2},\ 0,\ \frac{1}{2}\right)^T.$$
按 3 个位置分别减：
- 第 1 位：$1 - \frac{1}{2} = \frac{1}{2}$；
- 第 2 位：$1 - 0 = 1$；
- 第 3 位：$0 - \frac{1}{2} = -\frac{1}{2}$。
得到 $\beta_2 = \left(\frac{1}{2},\ 1,\ -\frac{1}{2}\right)^T$。
（1 秒验算：算 $[\beta_1, \beta_2] = 1\times\frac{1}{2} + 0\times 1 + 1\times\left(-\frac{1}{2}\right) = \frac{1}{2} - \frac{1}{2} = 0$，确实垂直！）选 **B**。`
    },
    {
      id: 'ex-24',
      paper: '线性代数练习题 / 第十二次作业（第 6 章）',
      source: '试题/线性代数练习题.pdf 二.7（2 分，同 第十二次作业 内积与夹角）',
      chapterId: 'ch06',
      kind: 'single',
      points: 2,
      tag: 'mid',
      stem: String.raw`向量 $\alpha=(1,0,-1)$ 与 $\beta=(0,1,-1)$ 的夹角 $\theta=(\quad)$。`,
      options: [
        String.raw`$\frac{\pi}{6}$`,
        String.raw`$\frac{\pi}{4}$`,
        String.raw`$\frac{\pi}{3}$`,
        String.raw`$\frac{\pi}{2}$`
      ],
      answer: 2,
      explain: String.raw`**考的是什么套路**：两向量夹角公式 $\cos\theta = \dfrac{[\alpha,\beta]}{\|\alpha\|\cdot\|\beta\|}$（分子算内积，分母算两个向量的长度乘积）。

**第 1 步（算分子：内积 $[\alpha,\beta]$ = 对应位相乘再相加）**：
$$[\alpha, \beta] = 1\times 0 + 0\times 1 + (-1)\times(-1) = 0 + 0 + 1 = 1.$$

**第 2 步（算分母：两个向量的模长 = 各位平方和再开根号）**：
- $\|\alpha\| = \sqrt{1^2 + 0^2 + (-1)^2} = \sqrt{1 + 0 + 1} = \sqrt{2}$；
- $\|\beta\| = \sqrt{0^2 + 1^2 + (-1)^2} = \sqrt{0 + 1 + 1} = \sqrt{2}$。

**第 3 步（代入公式反查特殊角）**：
$$\cos\theta = \frac{1}{\sqrt{2}\times\sqrt{2}} = \frac{1}{2}.$$
向量夹角范围在 $[0, \pi]$ 之间，余弦等于 $\frac{1}{2}$ 的角是 $60^\circ$，也就是 $\theta = \frac{\pi}{3}$。选 **C**。`
    },

    /* ---------- 必考计算与证明大题 12 道 ---------- */
    {
      id: 'ex-25',
      paper: '22-23 第二学期 A 卷',
      source: '试题/7c3d018c50ffd59bd1acdb928539daa2.docx 四.1（10 分；同 第1章习题 习题 1.8(4)）',
      chapterId: 'ch01',
      kind: 'calc',
      points: 10,
      tag: 'hot',
      stem: String.raw`计算行列式
$$D=\begin{vmatrix}2&1&-5&1\\1&-3&0&-6\\0&2&-1&2\\1&4&-7&6\end{vmatrix}.$$`,
      explain: String.raw`**核心思路**：4 阶数字行列式别硬算！先在第 1 列找一个 $1$ 挪到左上角，用它把第 1 列下面全消成 $0$，再按第 1 列展开降成 3 阶。

**【踩分点 1】交换行把 $1$ 挪到左上角，把第 1 列下方全消成 $0$（5 分）**
观察第 1 列，第 2 行第 1 列正好是 $1$。做 $r_1\leftrightarrow r_2$（把第 1 行和第 2 行互换；**注意：行列式换行必须加一个负号**）：
$$D = -\begin{vmatrix}1&-3&0&-6\\2&1&-5&1\\0&2&-1&2\\1&4&-7&6\end{vmatrix}.$$
现在用第 1 行的“$1$”当工具，把第 1 列下面的 $2$ 和 $1$ 全消成 $0$（第 3 行本来就是 $0$ 不用动）：
- 做 $r_2 - 2r_1$（白话：新第 2 行 = 原第 2 行减去 $2$ 倍第 1 行；倍加不改变行列式的值）：
  $$(2,1,-5,1) - 2\times(1,-3,0,-6) = (2-2,\ 1-(-6),\ -5-0,\ 1-(-12)) = (0,\ 7,\ -5,\ 13).$$
- 做 $r_4 - r_1$（白话：新第 4 行 = 原第 4 行减去第 1 行）：
  $$(1,4,-7,6) - (1,-3,0,-6) = (1-1,\ 4-(-3),\ -7-0,\ 6-(-6)) = (0,\ 7,\ -7,\ 12).$$
代入后得到：
$$D = -\begin{vmatrix}1&-3&0&-6\\0&7&-5&13\\0&2&-1&2\\0&7&-7&12\end{vmatrix}.$$

**【踩分点 2】按第 1 列展开降成 3 阶，再化简算出 $D=27$（5 分）**
- **为什么按第 1 列展开？** 因为第 1 列除了 $a_{11}=1$ 外，下面全是 $0$，展开只剩这一项！
- **确定座位正负号**：$a_{11}=1$ 在第 1 行第 1 列，行号 + 列号 $= 1+1=2$（偶数），座位符号 $(-1)^{1+1}=+1$。
- **划掉第 1 行和第 1 列**，剩下右下角的 3 阶小行列式（别忘了最外面本来就有一个负号！）：
$$D = -\left[(+1)\times 1 \times \begin{vmatrix}7&-5&13\\2&-1&2\\7&-7&12\end{vmatrix}\right] = -\begin{vmatrix}7&-5&13\\2&-1&2\\7&-7&12\end{vmatrix}.$$
看这个 3 阶行列式，第 1 行和第 3 行开头都是 $7$，做 $r_3 - r_1$（新第 3 行 = 原第 3 行减第 1 行）再造一个 $0$：
$$(7,-7,12) - (7,-5,13) = (7-7,\ -7-(-5),\ 12-13) = (0,\ -2,\ -1).$$
$$D = -\begin{vmatrix}7&-5&13\\2&-1&2\\0&-2&-1\end{vmatrix}.$$
按第 3 行展开（第 1 个数是 $0$ 不用算，只需算后两个数）：
- $a_{32}=-2$ 在第 3 行第 2 列（$3+2=5$ 奇，座位符号取 $-$），划掉第 3 行第 2 列剩 $\begin{vmatrix}7&13\\2&2\end{vmatrix} = 7\times 2 - 13\times 2 = 14 - 26 = -12$。
  这一项 $= (-1)\times(-2)\times(-12) = 2\times(-12) = -24$。
- $a_{33}=-1$ 在第 3 行第 3 列（$3+3=6$ 偶，座位符号取 $+$），划掉第 3 行第 3 列剩 $\begin{vmatrix}7&-5\\2&-1\end{vmatrix} = 7\times(-1) - (-5)\times 2 = -7 + 10 = 3$。
  这一项 $= (+1)\times(-1)\times 3 = -3$。
所以 3 阶行列式的值 $= -24 + (-3) = -27$。
加上最外面的负号：
$$D = -(-27) = 27.$$`,
      rubric: [
        String.raw`利用 a21=1 把第 1 列其余元素化为 0（5分）`,
        String.raw`按第 1 列展开并正确计算 3 阶行列式，得 D=27（5分）`
      ]
    },
    {
      id: 'ex-26',
      paper: '18-19 A 卷（试卷 3-A）',
      source: '试题/18-19线代第二学期A卷.pdf 四.1（同 试卷34 A 卷 四.1，10 分）',
      chapterId: 'ch01',
      kind: 'calc',
      points: 10,
      tag: 'hot',
      stem: String.raw`计算行列式
$$D=\begin{vmatrix}1+a&1&1&1\\1&1-a&1&1\\1&1&1+b&1\\1&1&1&1-b\end{vmatrix},$$
其中 $ab\neq0$。`,
      explain: String.raw`**核心思路**：满屏都是 $1$，两列一减就能瞬间消出大片 $0$！千万别硬展开。

**【踩分点 1】作列变换 $c_1-c_2,\ c_3-c_4$ 造 $0$ 并提公因子 $ab$（5 分）**
- 做 $c_1 - c_2$（白话：新第 1 列 = 原第 1 列减去原第 2 列，行列式值不变），从上到下逐个算：
  - 第 1 行：$(1+a) - 1 = a$；
  - 第 2 行：$1 - (1-a) = 1 - 1 + a = a$；
  - 第 3 行：$1 - 1 = 0$；
  - 第 4 行：$1 - 1 = 0$。
- 做 $c_3 - c_4$（新第 3 列 = 原第 3 列减去原第 4 列），从上到下逐个算：
  - 第 1 行：$1 - 1 = 0$；
  - 第 2 行：$1 - 1 = 0$；
  - 第 3 行：$(1+b) - 1 = b$；
  - 第 4 行：$1 - (1-b) = 1 - 1 + b = b$。
于是行列式变成：
$$D = \begin{vmatrix}a&1&0&1\\a&1-a&0&1\\0&1&b&1\\0&1&b&1-b\end{vmatrix}.$$
现在第 1 列全是 $a$ 的倍数，提出公因子 $a$；第 3 列全是 $b$ 的倍数，提出公因子 $b$：
$$D = ab\begin{vmatrix}1&1&0&1\\1&1-a&0&1\\0&1&1&1\\0&1&1&1-b\end{vmatrix}.$$

**【踩分点 2】作 $r_2-r_1$ 后按第 2 行降阶，算出 $D=a^2b^2$（5 分）**
观察第 1 行和第 2 行长得几乎一模一样，做 $r_2 - r_1$（新第 2 行 = 原第 2 行减去第 1 行）：
$$(1,\ 1-a,\ 0,\ 1) - (1,\ 1,\ 0,\ 1) = (1-1,\ (1-a)-1,\ 0-0,\ 1-1) = (0,\ -a,\ 0,\ 0).$$
$$D = ab\begin{vmatrix}1&1&0&1\\0&-a&0&0\\0&1&1&1\\0&1&1&1-b\end{vmatrix}.$$
- **为什么按第 2 行展开？** 因为第 2 行只有 $a_{22}=-a$ 非零，其余三个全是 $0$！
- **定座位符号**：$-a$ 在第 2 行第 2 列，$2+2=4$（偶数），符号 $(-1)^{2+2}=+1$。
- **划掉第 2 行和第 2 列**，剩下 3 阶行列式：
$$D = ab \cdot (+1)(-a) \begin{vmatrix}1&0&1\\0&1&1\\0&1&1-b\end{vmatrix}.$$
再按这个 3 阶行列式的第 1 列展开（只有 $a_{11}=1$ 非零，位于第 1 行第 1 列，符号 $(-1)^{1+1}=+1$；划掉第 1 行第 1 列剩右下角 2 阶）：
$$D = ab(-a)\cdot(+1)\cdot 1\cdot\begin{vmatrix}1&1\\1&1-b\end{vmatrix} = ab(-a)\big[1\times(1-b) - 1\times 1\big] = ab(-a)(-b) = a^2b^2.$$
故 $D = a^2b^2$。`,
      rubric: [
        String.raw`作 c1-c2、c3-c4 制造 0 并正确提出公因子 ab（5分）`,
        String.raw`作 r2-r1 后按第 2 行降阶并算得 D=a^2b^2（5分）`
      ]
    },
    {
      id: 'ex-27',
      paper: '23-24 第一学期期末',
      source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 三.2（9 分）',
      chapterId: 'ch02',
      kind: 'calc',
      points: 9,
      tag: 'hot',
      stem: String.raw`解矩阵方程
$$\begin{pmatrix}3&5\\1&2\end{pmatrix}X=\begin{pmatrix}0&1\\1&0\end{pmatrix}.$$`,
      explain: String.raw`**核心思路**：$AX=B$ 型矩阵方程，因为 $A$ 在 $X$ 的**左边**，所以要先算 $A^{-1}$，再两边同时**左乘** $A^{-1}$ 得 $X=A^{-1}B$（矩阵乘法不能交换，绝对不能右乘！）。

记 $A=\begin{pmatrix}3&5\\1&2\end{pmatrix}$，$B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$。

**【踩分点 1】算行列式 $|A|\neq 0$，证明 $A$ 可逆（3 分）**
2 阶行列式 = 主对角乘积 − 副对角乘积：
$$|A| = \begin{vmatrix}3&5\\1&2\end{vmatrix} = 3\times 2 - 5\times 1 = 6 - 5 = 1 \neq 0.$$
因为 $|A|\neq 0$，所以矩阵 $A$ 可逆。

**【踩分点 2】用 2 阶求逆口诀算出 $A^{-1}$（3 分）**
口诀“**主对调，副变号，再除以 $|A|$**”：
- 主对角线上的 $3$ 和 $2$ 互换位置 → 左上变 $2$，右下变 $3$；
- 副对角线上的 $5$ 和 $1$ 都加负号 → 右上变 $-5$，左下变 $-1$；
- 整体除以 $|A|=1$：
$$A^{-1} = \frac{1}{1}\begin{pmatrix}2&-5\\-1&3\end{pmatrix} = \begin{pmatrix}2&-5\\-1&3\end{pmatrix}.$$

**【踩分点 3】两边左乘 $A^{-1}$，逐格算出 $X$（3 分）**
$$X = A^{-1}B = \begin{pmatrix}2&-5\\-1&3\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}.$$
按“左边行 × 右边列（对应位相乘再相加）”逐格计算：
- 第 1 行第 1 列：$2\times 0 + (-5)\times 1 = 0 - 5 = -5$；
- 第 1 行第 2 列：$2\times 1 + (-5)\times 0 = 2 + 0 = 2$；
- 第 2 行第 1 列：$(-1)\times 0 + 3\times 1 = 0 + 3 = 3$；
- 第 2 行第 2 列：$(-1)\times 1 + 3\times 0 = -1 + 0 = -1$。
故
$$X = \begin{pmatrix}-5&2\\3&-1\end{pmatrix}.$$

**10 秒验算**：算 $AX = \begin{pmatrix}3&5\\1&2\end{pmatrix}\begin{pmatrix}-5&2\\3&-1\end{pmatrix} = \begin{pmatrix}3(-5)+5(3) & 3(2)+5(-1)\\ 1(-5)+2(3) & 1(2)+2(-1)\end{pmatrix} = \begin{pmatrix}0&1\\1&0\end{pmatrix} = B$，完全正确！`,
      rubric: [
        String.raw`计算 |A|=1≠0，说明 A 可逆（3分）`,
        String.raw`正确求得 A^{-1}（3分）`,
        String.raw`左乘 A^{-1} 算得 X 并写出最终矩阵（3分）`
      ]
    },
    {
      id: 'ex-28',
      paper: '试卷 2-B',
      source: '试题/线性代数试卷12.pdf B 卷 四.2（10 分）',
      chapterId: 'ch03',
      kind: 'calc',
      points: 10,
      tag: 'hot',
      stem: String.raw`求矩阵
$$A=\begin{pmatrix}1&1&1\\1&-1&0\\1&0&-1\end{pmatrix}$$
的逆矩阵。`,
      explain: String.raw`**核心思路**：3 阶矩阵求逆，把 $A$ 和单位阵 $E$ 左右拼成 $(A\mid E)$，**全程只做初等行变换**（严禁列变换！），目标把左边变成单位阵 $E$，右边同步变出来的就是 $A^{-1}$。

**【踩分点 1】写出增广矩阵 $(A\mid E)$（2 分）**
$$(A\mid E) = \left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\1&-1&0&0&1&0\\1&0&-1&0&0&1\end{array}\right).$$

**【踩分点 2】只做初等行变换，把左边化为行阶梯形（左下角全 $0$）（5 分）**
① 用第 1 行把第 1 列下方消成 $0$：做 $r_2 - r_1$ 和 $r_3 - r_1$（注意左右 6 列一起减！）：
- 新第 2 行：$(1,-1,0\mid 0,1,0) - (1,1,1\mid 1,0,0) = (0,-2,-1\mid -1,1,0)$；
- 新第 3 行：$(1,0,-1\mid 0,0,1) - (1,1,1\mid 1,0,0) = (0,-1,-2\mid -1,0,1)$。
$$\to \left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&-2&-1&-1&1&0\\0&-1&-2&-1&0&1\end{array}\right).$$
② 第 3 行第 2 个数是 $-1$，比 $-2$ 好用！先交换 $r_2\leftrightarrow r_3$：
$$\to \left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&-1&-2&-1&0&1\\0&-2&-1&-1&1&0\end{array}\right).$$
③ 用第 2 行的 $-1$ 把它下面的 $-2$ 消成 $0$：做 $r_3 - 2r_2$（新第 3 行 = 原第 3 行减去 $2$ 倍第 2 行）：
$$(0,-2,-1\mid -1,1,0) - 2\times(0,-1,-2\mid -1,0,1) = (0,\ -2+2,\ -1+4\mid -1+2,\ 1-0,\ 0-2) = (0,0,3\mid 1,1,-2).$$
$$\to \left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&-1&-2&-1&0&1\\0&0&3&1&1&-2\end{array}\right).$$

**【踩分点 3】从下往上回代把左边变成单位阵 $E$，写出 $A^{-1}$（3 分）**
① 第 3 行乘以 $\frac{1}{3}$（把主元 $3$ 变成 $1$）：
$$\xrightarrow{\frac13 r_3} \left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&-1&-2&-1&0&1\\0&0&1&\frac13&\frac13&-\frac23\end{array}\right).$$
② 用第 3 行的 $1$ 把第 3 列上方消成 $0$：做 $r_2 + 2r_3$ 和 $r_1 - r_3$：
- 新第 2 行：$(0,-1,-2\mid -1,0,1) + 2\times\left(0,0,1\mid \frac13,\frac13,-\frac23\right) = \left(0,-1,0\mid -\frac13,\frac23,-\frac13\right)$；
- 新第 1 行：$(1,1,1\mid 1,0,0) - \left(0,0,1\mid \frac13,\frac13,-\frac23\right) = \left(1,1,0\mid \frac23,-\frac13,\frac23\right)$。
$$\to \left(\begin{array}{ccc|ccc}1&1&0&\frac23&-\frac13&\frac23\\0&-1&0&-\frac13&\frac23&-\frac13\\0&0&1&\frac13&\frac13&-\frac23\end{array}\right).$$
③ 先做 $-r_2$（第 2 行整体变号，让主元 $-1$ 变成 $+1$），得新第 2 行 $\left(0,1,0\mid \frac13,-\frac23,\frac13\right)$；再做 $r_1 - r_2$ 消掉第 1 行第 2 列的 $1$：
- 新第 1 行：$\left(1,1,0\mid \frac23,-\frac13,\frac23\right) - \left(0,1,0\mid \frac13,-\frac23,\frac13\right) = \left(1,0,0\mid \frac13,\frac13,\frac13\right)$。
$$\to \left(\begin{array}{ccc|ccc}1&0&0&\frac13&\frac13&\frac13\\0&1&0&\frac13&-\frac23&\frac13\\0&0&1&\frac13&\frac13&-\frac23\end{array}\right).$$
把右边提取公因子 $\frac{1}{3}$ 写整齐：
$$A^{-1}=\frac13\begin{pmatrix}1&1&1\\1&-2&1\\1&1&-2\end{pmatrix}.$$

**10 秒验算**：拿 $A$ 的第 1 行 $(1,1,1)$ 乘 $A^{-1}$ 的第 1 列 $\frac{1}{3}(1,1,1)^T$ 得 $\frac{1+1+1}{3}=1$；乘第 2 列 $\frac{1}{3}(1,-2,1)^T$ 得 $\frac{1-2+1}{3}=0$，无误！`,
      rubric: [
        String.raw`写出增广矩阵 (A|E)（2分）`,
        String.raw`用初等行变换化为行阶梯形（5分）`,
        String.raw`继续化为 (E|A^{-1}) 并写出正确逆矩阵（3分）`
      ]
    },
    {
      id: 'ex-29',
      paper: '22-23 第二学期 A 卷',
      source: '试题/7c3d018c50ffd59bd1acdb928539daa2.docx 四.3（10 分）',
      chapterId: 'ch04',
      kind: 'calc',
      points: 10,
      tag: 'hot',
      stem: String.raw`求向量组
$$\alpha_1=\begin{pmatrix}1\\0\\2\\0\end{pmatrix},\quad \alpha_2=\begin{pmatrix}0\\3\\1\\0\end{pmatrix},\quad \alpha_3=\begin{pmatrix}3\\3\\7\\0\end{pmatrix},\quad \alpha_4=\begin{pmatrix}-1\\1\\2\\-4\end{pmatrix}$$
的秩和一个极大线性无关组，并用所求的极大无关组表示其余向量。`,
      explain: String.raw`**核心思路**：向量组求秩 + 极大无关组 + 线性表出，铁律就两条——**竖着按列拼矩阵**、**全程只做初等行变换化行最简形**（因为行变换绝不改变各列之间的线性关系！）。

**【踩分点 1】按列拼矩阵并只用行变换化为行最简形（5 分）**
把 4 个向量竖着排成 4 列：
$$(\alpha_1,\alpha_2,\alpha_3,\alpha_4) = \begin{pmatrix}1&0&3&-1\\0&3&3&1\\2&1&7&2\\0&0&0&-4\end{pmatrix}.$$
① 消第 1 列下方的 $2$：做 $r_3 - 2r_1$（新第 3 行 = 原第 3 行减 $2$ 倍第 1 行）：
$$(2,1,7,2) - 2\times(1,0,3,-1) = (2-2,\ 1-0,\ 7-6,\ 2-(-2)) = (0,1,1,4).$$
$$\to \begin{pmatrix}1&0&3&-1\\0&3&3&1\\0&1&1&4\\0&0&0&-4\end{pmatrix}.$$
② 第 3 行第 2 个数是 $1$，比 $3$ 好算，交换 $r_2\leftrightarrow r_3$：
$$\to \begin{pmatrix}1&0&3&-1\\0&1&1&4\\0&3&3&1\\0&0&0&-4\end{pmatrix}.$$
③ 用第 2 行的 $1$ 消第 3 行的 $3$：做 $r_3 - 3r_2$：
$$(0,3,3,1) - 3\times(0,1,1,4) = (0,\ 3-3,\ 3-3,\ 1-12) = (0,0,0,-11).$$
$$\to \begin{pmatrix}1&0&3&-1\\0&1&1&4\\0&0&0&-11\\0&0&0&-4\end{pmatrix}.$$
④ 继续化**行最简形**（把每个台阶首元变 $1$，且它正上方和正下方全消成 $0$）：
- 先做 $-\frac{1}{11}r_3$，第 3 行变成 $(0,0,0,1)$；
- 再用这个 $1$ 把第 4 列其他数全消成 $0$：
  - $r_4 + 4r_3$：$(0,0,0,-4) + 4\times(0,0,0,1) = (0,0,0,0)$；
  - $r_2 - 4r_3$：$(0,1,1,4) - 4\times(0,0,0,1) = (0,1,1,0)$；
  - $r_1 + r_3$：$(1,0,3,-1) + (0,0,0,1) = (1,0,3,0)$。
最终行最简形为：
$$\begin{pmatrix}1&0&3&0\\0&1&1&0\\0&0&0&1\\0&0&0&0\end{pmatrix}.$$

**【踩分点 2】数非零行定秩，找主元列定极大无关组（3 分）**
- 非零行有 3 行，所以向量组的秩 $R(\alpha_1,\alpha_2,\alpha_3,\alpha_4) = 3$。
- 每行首个 $1$（主元）分别落在**第 1 列、第 2 列、第 4 列**。
- 所以一个极大线性无关组就是对应的**原向量** $\alpha_1,\ \alpha_2,\ \alpha_4$（切记写原向量名，绝不能抄化简后的列！）。

**【踩分点 3】直接读出非主元列的线性表出系数（2 分）**
盯住没选上的第 3 列，行最简形里第 3 列从上到下的数字是 $(3, 1, 0, 0)^T$，它们正好依次对应主元列 $\alpha_1, \alpha_2, \alpha_4$ 的系数：
$$\alpha_3 = 3\alpha_1 + 1\cdot\alpha_2 + 0\cdot\alpha_4 = 3\alpha_1 + \alpha_2.$$

**10 秒验算**：把原向量代进去算 $3\alpha_1 + \alpha_2 = 3(1,0,2,0)^T + (0,3,1,0)^T = (3,3,7,0)^T = \alpha_3$，分毫不差！`,
      rubric: [
        String.raw`按列拼出矩阵并只用初等行变换化为行最简形（5分）`,
        String.raw`指出秩为 3，写对极大无关组 α1,α2,α4（3分）`,
        String.raw`正确表出 α3=3α1+α2（2分）`
      ]
    },
    {
      id: 'ex-30',
      paper: '23-24 第一学期期末',
      source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 四.1（12 分；同 第4章习题 习题 4.14 第 3(1) 题、09_第九次作业）',
      chapterId: 'ch04',
      kind: 'calc',
      points: 12,
      tag: 'hot',
      stem: String.raw`非齐次线性方程组
$$\begin{cases}-2x_1+x_2-x_3=-2,\\ x_1-2x_2+2x_3=k,\\ x_1+x_2-x_3=k^2,\end{cases}$$
问当 $k$ 取何值时有解？并求所有解。`,
      explain: String.raw`**核心思路**：含参非齐次方程组，先把增广矩阵 $\overline{A}=(A\mid b)$ 只用行变换化成行阶梯形，盯死最后一行“系数全 $0$ 时右端常数项也必须为 $0$”，算出 $k$ 再分别代入求通解！

**【踩分点 1】化增广矩阵为行阶梯形（4 分）**
写出增广矩阵（竖线左边是 $x_1,x_2,x_3$ 的系数，右边是等号右边的常数）：
$$\overline{A}=\left(\begin{array}{ccc|c}-2&1&-1&-2\\1&-2&2&k\\1&1&-1&k^2\end{array}\right).$$
① 第 3 行开头是 $1$，先做 $r_1\leftrightarrow r_3$ 把 $1$ 挪到左上角方便消元：
$$\to \left(\begin{array}{ccc|c}1&1&-1&k^2\\1&-2&2&k\\-2&1&-1&-2\end{array}\right).$$
② 用第 1 行的 $1$ 消掉第 1 列下方的 $1$ 和 $-2$：
- 做 $r_2 - r_1$（新第 2 行 = 原第 2 行减第 1 行）：
  $$(1,-2,2\mid k) - (1,1,-1\mid k^2) = (1-1,\ -2-1,\ 2-(-1)\mid k-k^2) = (0,-3,3\mid k-k^2).$$
- 做 $r_3 + 2r_1$（新第 3 行 = 原第 3 行加 $2$ 倍第 1 行）：
  $$(-2,1,-1\mid -2) + 2\times(1,1,-1\mid k^2) = (-2+2,\ 1+2,\ -1-2\mid -2+2k^2) = (0,3,-3\mid 2k^2-2).$$
$$\to \left(\begin{array}{ccc|c}1&1&-1&k^2\\0&-3&3&k-k^2\\0&3&-3&2k^2-2\end{array}\right).$$
③ 看第 2 行和第 3 行系数正好互为相反数，直接做 $r_3 + r_2$（新第 3 行 = 原第 3 行加第 2 行）：
$$(0,3,-3\mid 2k^2-2) + (0,-3,3\mid k-k^2) = (0,\ 3-3,\ -3+3\mid (2k^2-2)+(k-k^2)) = (0,0,0\mid k^2+k-2).$$
得到行阶梯形：
$$\left(\begin{array}{ccc|c}1&1&-1&k^2\\0&-3&3&k-k^2\\0&0&0&k^2+k-2\end{array}\right).$$

**【踩分点 2】由有解条件算出 $k$（2 分）**
最后一行翻译成方程就是 $0\cdot x_1 + 0\cdot x_2 + 0\cdot x_3 = k^2 + k - 2$。
要想方程组有解（即 $R(A)=R(\overline{A})$，不出现 $0=\text{非零数}$ 的矛盾），必须让右边等于 $0$：
$$k^2 + k - 2 = 0 \implies (k-1)(k+2) = 0 \implies k = 1 \text{ 或 } k = -2.$$

**【踩分点 3】当 $k=1$ 时求全部解（3 分）**
把 $k=1$ 代入行阶梯形（$k^2=1,\ k-k^2=1-1=0$）：
$$\left(\begin{array}{ccc|c}1&1&-1&1\\0&-3&3&0\\0&0&0&0\end{array}\right).$$
继续化行最简形：
- 做 $-\frac{1}{3}r_2$（第 2 行除以 $-3$）得 $(0,1,-1\mid 0)$；
- 做 $r_1 - r_2$（$(1,1,-1\mid 1)-(0,1,-1\mid 0)=(1,0,0\mid 1)$）：
$$\to \left(\begin{array}{ccc|c}1&0&0&1\\0&1&-1&0\\0&0&0&0\end{array}\right).$$
翻译回方程：$\begin{cases}x_1 = 1,\\ x_2 - x_3 = 0 \implies x_2 = x_3.\end{cases}$
主元在第 1、2 列，所以 $x_3$ 是自由变量：
- **求特解**：令自由变量 $x_3 = 0$，得 $x_1=1,\ x_2=0$，特解 $\eta_1^* = (1,0,0)^T$；
- **求齐次基础解系**：把常数项清零得 $x_1=0,\ x_2=x_3$，令 $x_3=1$，得 $\xi = (0,1,1)^T$。
故 $k=1$ 时通解为：
$$x=\begin{pmatrix}1\\0\\0\end{pmatrix}+k_1\begin{pmatrix}0\\1\\1\end{pmatrix}\quad(k_1\text{ 为任意常数}).$$

**【踩分点 4】当 $k=-2$ 时求全部解（3 分）**
把 $k=-2$ 代入行阶梯形（$k^2=(-2)^2=4,\ k-k^2=-2-4=-6$）：
$$\left(\begin{array}{ccc|c}1&1&-1&4\\0&-3&3&-6\\0&0&0&0\end{array}\right).$$
继续化行最简形：
- 做 $-\frac{1}{3}r_2$（第 2 行除以 $-3$）得 $(0,1,-1\mid 2)$；
- 做 $r_1 - r_2$（$(1,1,-1\mid 4)-(0,1,-1\mid 2)=(1,0,0\mid 2)$）：
$$\to \left(\begin{array}{ccc|c}1&0&0&2\\0&1&-1&2\\0&0&0&0\end{array}\right).$$
翻译回方程：$\begin{cases}x_1 = 2,\\ x_2 - x_3 = 2 \implies x_2 = 2 + x_3.\end{cases}$
- **求特解**：令自由变量 $x_3=0$，得 $x_1=2,\ x_2=2$，特解 $\eta_2^* = (2,2,0)^T$；
- **齐次基础解系**同上为 $\xi = (0,1,1)^T$。
故 $k=-2$ 时通解为：
$$x=\begin{pmatrix}2\\2\\0\end{pmatrix}+k_1\begin{pmatrix}0\\1\\1\end{pmatrix}\quad(k_1\text{ 为任意常数}).$$`,
      rubric: [
        String.raw`化增广矩阵为行阶梯形并正确写出含 k 的最后一行（4分）`,
        String.raw`由 k^2+k-2=0 解得 k=1 或 k=-2（2分）`,
        String.raw`k=1 时化行最简形并写出通解（3分）`,
        String.raw`k=-2 时化行最简形并写出通解（3分）`
      ]
    },
    {
      id: 'ex-31',
      paper: '18-19 A 卷（试卷 3-A）',
      source: '试题/18-19线代第二学期A卷.pdf 四.4（同 试卷34 A 卷 四.4，10 分；同 第4章习题 习题 4.14 第 2(2) 题）',
      chapterId: 'ch04',
      kind: 'calc',
      points: 10,
      tag: 'hot',
      stem: String.raw`求解（用基础解系表示）非齐次线性方程组
$$\begin{cases}x_1+x_2+x_3+x_4+x_5=7,\\ 3x_1+x_2+2x_3+x_4-3x_5=-2,\\ 2x_2+x_3+2x_4+6x_5=23.\end{cases}$$`,
      explain: String.raw`**核心思路**：标准非齐次方程组求解流水线——增广矩阵只做行变换化**行最简形** → 圈主元、定自由变量 → 自由变量全取 $0$ 拿特解 → 常数项清零、自由变量轮流取 $1$ 拿基础解系 → 拼出通解！

**【踩分点 1】写出增广矩阵并化为行最简形（4 分）**
注意第 3 个方程缺少 $x_1$，系数填 $0$：
$$\overline{A}=\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\3&1&2&1&-3&-2\\0&2&1&2&6&23\end{array}\right).$$
① 消第 1 列下方的 $3$：做 $r_2 - 3r_1$（新第 2 行 = 原第 2 行减 $3$ 倍第 1 行）：
$$(3,1,2,1,-3\mid -2) - 3\times(1,1,1,1,1\mid 7) = (3-3,\ 1-3,\ 2-3,\ 1-3,\ -3-3\mid -2-21) = (0,-2,-1,-2,-6\mid -23).$$
$$\to \left(\begin{array}{ccccc|c}1&1&1&1&1&7\\0&-2&-1&-2&-6&-23\\0&2&1&2&6&23\end{array}\right).$$
② 发现第 3 行和第 2 行正好完全相反！做 $r_3 + r_2$，第 3 行全变 $0$：
$$\to \left(\begin{array}{ccccc|c}1&1&1&1&1&7\\0&-2&-1&-2&-6&-23\\0&0&0&0&0&0\end{array}\right).$$
③ 继续化**行最简形**（主元变 $1$，且主元正上方变 $0$）：
- 第 2 行乘以 $-\frac{1}{2}$：$(0,\ 1,\ \frac12,\ 1,\ 3\mid \frac{23}{2})$；
- 做 $r_1 - r_2$ 消掉第 1 行第 2 列的 $1$：
  $$(1,1,1,1,1\mid 7) - \left(0,1,\frac12,1,3\mid \frac{23}{2}\right) = \left(1,\ 0,\ \frac12,\ 0,\ -2\mid 7-\frac{23}{2}\right) = \left(1,\ 0,\ \frac12,\ 0,\ -2\mid -\frac92\right).$$
得到行最简形：
$$\left(\begin{array}{ccccc|c}1&0&\frac12&0&-2&-\frac92\\0&1&\frac12&1&3&\frac{23}{2}\\0&0&0&0&0&0\end{array}\right).$$

**【踩分点 2】定秩与自由变量（2 分）**
非零行有 2 行，所以 $R(A)=R(\overline{A})=2$；未知数共 $n=5$ 个，所以基础解系含 $5-2=3$ 个向量。
主元落在第 1 列（$x_1$）和第 2 列（$x_2$），因此把剩下的 $x_3, x_4, x_5$ 选为**自由变量**，移到等号右边：
$$\begin{cases}x_1 = -\dfrac92 - \dfrac12 x_3 + 2x_5,\\[4pt] x_2 = \dfrac{23}{2} - \dfrac12 x_3 - x_4 - 3x_5.\end{cases}$$

**【踩分点 3】求一个非齐次特解 $\eta_0$（2 分）**
令自由变量全为 $0$（即 $x_3=0,\ x_4=0,\ x_5=0$），直接代入上面两式：
$$x_1 = -\frac92,\qquad x_2 = \frac{23}{2}.$$
得特解 $\eta_0=\left(-\dfrac92,\ \dfrac{23}{2},\ 0,\ 0,\ 0\right)^T$。

**【踩分点 4】求齐次基础解系并写出通解（2 分）**
把常数项 $-\frac92,\ \frac{23}{2}$ 清零，得到导出齐次方程组：
$$\begin{cases}x_1 = -\dfrac12 x_3 + 2x_5,\\[4pt] x_2 = -\dfrac12 x_3 - x_4 - 3x_5.\end{cases}$$
让自由变量 $(x_3, x_4, x_5)$ 轮流取 $(1,0,0)$、$(0,1,0)$、$(0,0,1)$：
- 取 $(1,0,0)$：$x_1 = -\frac12,\ x_2 = -\frac12 \implies \xi_1 = \left(-\frac12,\ -\frac12,\ 1,\ 0,\ 0\right)^T$；
- 取 $(0,1,0)$：$x_1 = 0,\ x_2 = -1 \implies \xi_2 = (0,\ -1,\ 0,\ 1,\ 0)^T$；
- 取 $(0,0,1)$：$x_1 = 2,\ x_2 = -3 \implies \xi_3 = (2,\ -3,\ 0,\ 0,\ 1)^T$。
拼出最终通解（别漏写任意常数说明！）：
$$x=\begin{pmatrix}-\frac92\\ \frac{23}{2}\\0\\0\\0\end{pmatrix}+k_1\begin{pmatrix}-\frac12\\-\frac12\\1\\0\\0\end{pmatrix}+k_2\begin{pmatrix}0\\-1\\0\\1\\0\end{pmatrix}+k_3\begin{pmatrix}2\\-3\\0\\0\\1\end{pmatrix}\quad(k_1,k_2,k_3\text{ 为任意常数}).$$

**10 秒验算**：把 $\eta_0$ 代入第 1 个原方程：$-\frac92 + \frac{23}{2} + 0 + 0 + 0 = \frac{14}{2} = 7$，正确！`,
      rubric: [
        String.raw`写出增广矩阵并化为行阶梯形/行最简形（4分）`,
        String.raw`确定 R(A)=R(A增广)=2 与自由变量个数 3（2分）`,
        String.raw`正确写出非齐次特解 η0（2分）`,
        String.raw`正确写出基础解系 ξ1,ξ2,ξ3 及含任意常数的通解（2分）`
      ]
    },
    {
      id: 'ex-32',
      paper: '23-24 第一学期期末',
      source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 四.3（10 分）',
      chapterId: 'ch05',
      kind: 'calc',
      points: 10,
      tag: 'hot',
      stem: String.raw`已知矩阵
$$A=\begin{pmatrix}3&1\\5&-1\end{pmatrix},$$
求矩阵 $A$ 的特征值与特征向量，并判断 $A$ 是否可以对角化。`,
      explain: String.raw`**核心思路**：求特征值与特征向量标准三步——① 解 $|\lambda E-A|=0$ 得 $\lambda$；② 对每个 $\lambda$ 解齐次方程 $(\lambda E-A)x=0$ 得特征向量（必写 $k\neq 0$）；③ 看特征值是否互异（或重根解够不够）判能否对角化。

**【踩分点 1】算特征多项式 $|\lambda E-A|=0$，求得特征值（4 分）**
构造 $\lambda E - A$（主对角线变成 $\lambda - a_{ii}$，非对角线全部取相反数）：
$$|\lambda E-A|=\begin{vmatrix}\lambda-3&-1\\-5&\lambda-(-1)\end{vmatrix}=\begin{vmatrix}\lambda-3&-1\\-5&\lambda+1\end{vmatrix}.$$
用 2 阶行列式“主对角乘积 − 副对角乘积”展开：
$$=(\lambda-3)(\lambda+1) - (-1)\times(-5) = (\lambda^2 + \lambda - 3\lambda - 3) - 5 = \lambda^2 - 2\lambda - 8.$$
十字相乘分解（$-8 = (-4)\times 2$，且 $-4+2=-2$）：
$$(\lambda - 4)(\lambda + 2) = 0 \implies \lambda_1 = 4,\quad \lambda_2 = -2.$$
（**10 秒验算**：特征值和 $=4+(-2)=2$，主对角之和 $3+(-1)=2$；特征值积 $=4\times(-2)=-8$，$|A|=3(-1)-1\times 5=-8$，全对！）

**【踩分点 2】当 $\lambda_1=4$ 时求特征向量（2 分）**
把 $\lambda=4$ 代入 $\lambda E - A$：
$$4E - A = \begin{pmatrix}4-3 & -1\\ -5 & 4+1\end{pmatrix} = \begin{pmatrix}1&-1\\-5&5\end{pmatrix}.$$
做行变换 $r_2 + 5r_1$（$(-5,5)+5\times(1,-1)=(0,0)$）：
$$\to \begin{pmatrix}1&-1\\0&0\end{pmatrix}.$$
翻译成方程：$x_1 - x_2 = 0 \implies x_1 = x_2$。取自由变量 $x_2 = 1$，得 $x_1 = 1$，即基础解系 $\xi_1 = (1,1)^T$。
故 $\lambda_1=4$ 对应的全部特征向量为 $k_1(1,1)^T$（$k_1\neq 0$）。

**【踩分点 3】当 $\lambda_2=-2$ 时求特征向量（2 分）**
把 $\lambda=-2$ 代入 $\lambda E - A$：
$$-2E - A = \begin{pmatrix}-2-3 & -1\\ -5 & -2+1\end{pmatrix} = \begin{pmatrix}-5&-1\\-5&-1\end{pmatrix}.$$
做 $r_2 - r_1$ 把第 2 行消成 $0$，再做 $-r_1$（第 1 行变正号）：
$$\to \begin{pmatrix}5&1\\0&0\end{pmatrix}.$$
翻译成方程：$5x_1 + x_2 = 0 \implies x_2 = -5x_1$。取自由变量 $x_1 = 1$，得 $x_2 = -5$，即基础解系 $\xi_2 = (1,-5)^T$。
故 $\lambda_2=-2$ 对应的全部特征向量为 $k_2(1,-5)^T$（$k_2\neq 0$）。

**【踩分点 4】判断是否可对角化，并写出 $P$ 与 $\Lambda$（2 分）**
因为 2 阶方阵 $A$ 有 **2 个互不相同的特征值** $4$ 和 $-2$，所以 $A$ **可以相似对角化**。
把 $\xi_1,\xi_2$ 按列拼成 $P$，对角阵 $\Lambda$ 按同样顺序放 $\lambda_1,\lambda_2$：
$$P=\begin{pmatrix}1&1\\1&-5\end{pmatrix},\qquad P^{-1}AP=\Lambda=\begin{pmatrix}4&0\\0&-2\end{pmatrix}.$$`,
      rubric: [
        String.raw`正确写出特征多项式并解得 λ1=4, λ2=-2（4分）`,
        String.raw`λ=4 时求对特征向量 k1(1,1)^T, k1≠0（2分）`,
        String.raw`λ=-2 时求对特征向量 k2(1,-5)^T, k2≠0（2分）`,
        String.raw`说明有 2 个互异特征值故可相似对角化，并写出 P、Λ（2分）`
      ]
    },
    {
      id: 'ex-33',
      paper: '23-24 第一学期期末',
      source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf 四.4（12 分）',
      chapterId: 'ch06',
      kind: 'calc',
      points: 12,
      tag: 'hot',
      stem: String.raw`设有二次型 $f(x_1,x_2,x_3)=2x_1^2+x_2^2+4x_3^2+4x_2x_3$。
(1) 写出二次型的矩阵；
(2) 用正交变换法化二次型为标准形，并写出所用的正交变换。`,
      explain: String.raw`**核心思路**：正交变换化标准形“五步流水线”——① 写对称阵 $A$（交叉项必除 2）；② 求特征值；③ 求特征向量；④ 检查正交并全员单位化；⑤ 按顺序拼 $Q$、写 $x=Qy$ 和标准形！

**【踩分点 1】写出二次型的对称矩阵 $A$（2 分）**
- 平方项系数直接填主对角线：$2x_1^2 \to a_{11}=2$，$1x_2^2 \to a_{22}=1$，$4x_3^2 \to a_{33}=4$；
- 交叉项系数**必须除以 2** 后平分到对称的两个格子：$+4x_2x_3 \to a_{23}=a_{32}=\frac{4}{2}=2$；
- 没出现的交叉项（$x_1x_2$ 和 $x_1x_3$）全填 $0$：
$$A=\begin{pmatrix}2&0&0\\0&1&2\\0&2&4\end{pmatrix}.$$

**【踩分点 2】求 $A$ 的全部特征值（3 分）**
$$|\lambda E-A|=\begin{vmatrix}\lambda-2&0&0\\0&\lambda-1&-2\\0&-2&\lambda-4\end{vmatrix}.$$
**为什么按第 1 行展开？** 因为第 1 行只有第 1 个数 $\lambda-2$ 非零，后面全是 $0$！
- $\lambda-2$ 在第 1 行第 1 列（$1+1=2$ 偶，符号 $+$），划掉第 1 行第 1 列剩右下角 2 阶行列式：
$$=(\lambda-2)\begin{vmatrix}\lambda-1&-2\\-2&\lambda-4\end{vmatrix} = (\lambda-2)\big[(\lambda-1)(\lambda-4) - (-2)\times(-2)\big]$$
$$=(\lambda-2)\big[(\lambda^2 - 5\lambda + 4) - 4\big] = (\lambda-2)(\lambda^2 - 5\lambda) = \lambda(\lambda-2)(\lambda-5) = 0.$$
解得三个特征值：$\lambda_1=0,\ \lambda_2=2,\ \lambda_3=5$。
（**10 秒验算**：和 $=0+2+5=7 = 2+1+4=\mathrm{tr}(A)$，正确！）

**【踩分点 3】分别求出三个特征向量（3 分）**
- **当 $\lambda_1=0$ 时**，解 $(0E-A)x=0$：
  $$-A=\begin{pmatrix}-2&0&0\\0&-1&-2\\0&-2&-4\end{pmatrix} \xrightarrow{r_3-2r_2} \begin{pmatrix}-2&0&0\\0&-1&-2\\0&0&0\end{pmatrix} \xrightarrow{-\frac12 r_1,\ -r_2} \begin{pmatrix}1&0&0\\0&1&2\\0&0&0\end{pmatrix}.$$
  得 $x_1=0,\ x_2=-2x_3$。取 $x_3=1$，得特征向量 $\xi_1=(0,-2,1)^T$。
- **当 $\lambda_2=2$ 时**，解 $(2E-A)x=0$：
  $$2E-A=\begin{pmatrix}0&0&0\\0&1&-2\\0&-2&-2\end{pmatrix} \xrightarrow{r_3+2r_2} \begin{pmatrix}0&0&0\\0&1&-2\\0&0&-6\end{pmatrix}.$$
  由第 3 行 $-6x_3=0 \implies x_3=0$；代回第 2 行 $x_2 - 2(0)=0 \implies x_2=0$；$x_1$ 为自由变量，取 $x_1=1$，得 $\xi_2=(1,0,0)^T$。
- **当 $\lambda_3=5$ 时**，解 $(5E-A)x=0$：
  $$5E-A=\begin{pmatrix}3&0&0\\0&4&-2\\0&-2&1\end{pmatrix} \xrightarrow{r_2+2r_3} \begin{pmatrix}3&0&0\\0&0&0\\0&-2&1\end{pmatrix}.$$
  得 $x_1=0,\ -2x_2+x_3=0 \implies x_3=2x_2$。取 $x_2=1$，得 $\xi_3=(0,1,2)^T$。

**【踩分点 4】全员单位化并按顺序拼出正交矩阵 $Q$（2 分）**
三个特征值互不相同，特征向量已经自动两两正交（验算 $[\xi_1,\xi_3]=0\times 0+(-2)\times 1+1\times 2=0$），**无需施密特正交化**，直接逐个除以自身模长（各位平方和开根号）单位化：
- $\|\xi_1\|=\sqrt{0^2+(-2)^2+1^2}=\sqrt{5} \implies \eta_1=\left(0,\ -\dfrac{2}{\sqrt{5}},\ \dfrac{1}{\sqrt{5}}\right)^T$；
- $\|\xi_2\|=\sqrt{1^2+0^2+0^2}=1 \implies \eta_2=(1,\ 0,\ 0)^T$；
- $\|\xi_3\|=\sqrt{0^2+1^2+2^2}=\sqrt{5} \implies \eta_3=\left(0,\ \dfrac{1}{\sqrt{5}},\ \dfrac{2}{\sqrt{5}}\right)^T$。
按 $\lambda_1=0,\ \lambda_2=2,\ \lambda_3=5$ 的顺序竖着拼成正交矩阵 $Q=(\eta_1,\eta_2,\eta_3)$：
$$Q=\begin{pmatrix}0&1&0\\-\frac2{\sqrt5}&0&\frac1{\sqrt5}\\\frac1{\sqrt5}&0&\frac2{\sqrt5}\end{pmatrix}.$$

**【踩分点 5】写出正交变换与标准形（2 分）**
作正交变换 $x=Qy$，即
$$\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}0&1&0\\-\frac2{\sqrt5}&0&\frac1{\sqrt5}\\\frac1{\sqrt5}&0&\frac2{\sqrt5}\end{pmatrix}\begin{pmatrix}y_1\\y_2\\y_3\end{pmatrix},$$
二次型化为标准形（$y_1^2, y_2^2, y_3^2$ 的系数必须严格对应 $Q$ 第 1、2、3 列的特征值 $0, 2, 5$）：
$$f = 0\cdot y_1^2 + 2y_2^2 + 5y_3^2 = 2y_2^2 + 5y_3^2.$$`,
      rubric: [
        String.raw`正确写出二次型对称矩阵 A（2分）`,
        String.raw`正确求得特征值 λ1=0, λ2=2, λ3=5（3分）`,
        String.raw`正确求出三个特征向量（3分）`,
        String.raw`正确单位化并按序拼出正交矩阵 Q（2分）`,
        String.raw`写出正交变换 x=Qy 与标准形 f=2y_2^2+5y_3^2（2分）`
      ]
    },
    {
      id: 'ex-34',
      paper: '18-19 A 卷（试卷 3-A）',
      source: '试题/18-19线代第二学期A卷.pdf 四.5（同 试卷34 A 卷 四.5，10 分；同 线性代数练习题 四.15）',
      chapterId: 'ch06',
      kind: 'calc',
      points: 10,
      tag: 'hot',
      stem: String.raw`用正交变换化二次型
$$f(x_1,x_2,x_3)=x_1^2+4x_2^2+4x_3^2-4x_1x_2+4x_1x_3-8x_2x_3$$
为标准形。`,
      explain: String.raw`**核心思路**：本题是正交变换压轴题的**重根终极形态**！遇到二重特征值时，算出的两个特征向量不一定垂直，必须先做**施密特正交化**，再全员单位化！

**【踩分点 1】写出二次型的对称矩阵 $A$（1 分）**
主对角填平方项系数 $1,4,4$；交叉项系数全部除以 $2$（$-4\to -2$，$+4\to +2$，$-8\to -4$）：
$$A=\begin{pmatrix}1&-2&2\\-2&4&-4\\2&-4&4\end{pmatrix}.$$

**【踩分点 2】巧用行列变换求特征值，绝不硬展（3 分）**
$$|\lambda E-A|=\begin{vmatrix}\lambda-1&2&-2\\2&\lambda-4&4\\-2&4&\lambda-4\end{vmatrix}.$$
① 做 $r_2 + r_3$（把第 3 行加到第 2 行，瞬间凑出公因子 $\lambda$）：
新第 2 行 $= (2-2,\ (\lambda-4)+4,\ 4+(\lambda-4)) = (0,\ \lambda,\ \lambda)$。
提第 2 行公因子 $\lambda$ 出来：
$$=\lambda\begin{vmatrix}\lambda-1&2&-2\\0&1&1\\-2&4&\lambda-4\end{vmatrix}.$$
② 做 $c_3 - c_2$（新第 3 列 = 原第 3 列减第 2 列，把第 2 行再消出一个 $0$）：
新第 3 列 $= (-2-2,\ 1-1,\ (\lambda-4)-4)^T = (-4,\ 0,\ \lambda-8)^T$：
$$=\lambda\begin{vmatrix}\lambda-1&2&-4\\0&1&0\\-2&4&\lambda-8\end{vmatrix}.$$
③ 按第 2 行展开（只有 $a_{22}=1$ 非零，位于第 2 行第 2 列，符号 $(-1)^{2+2}=+1$；划掉第 2 行第 2 列）：
$$=\lambda\cdot(+1)\cdot 1\cdot\begin{vmatrix}\lambda-1&-4\\-2&\lambda-8\end{vmatrix} = \lambda\big[(\lambda-1)(\lambda-8) - (-4)(-2)\big] = \lambda(\lambda^2-9\lambda+8-8) = \lambda^2(\lambda-9) = 0.$$
解得特征值：$\lambda_1 = \lambda_2 = 0$（二重根），$\lambda_3 = 9$。
（**10 秒验算**：和 $=0+0+9=9 = 1+4+4=\mathrm{tr}(A)$，正确！）

**【踩分点 3】求二重根 $\lambda=0$ 的特征向量并做施密特正交化（3 分）**
解 $(0E-A)x=0$：
$$-A=\begin{pmatrix}-1&2&-2\\2&-4&4\\-2&4&-4\end{pmatrix} \xrightarrow{\substack{r_2+2r_1\\ r_3-2r_1}} \begin{pmatrix}-1&2&-2\\0&0&0\\0&0&0\end{pmatrix} \xrightarrow{-r_1} \begin{pmatrix}1&-2&2\\0&0&0\\0&0&0\end{pmatrix}.$$
得 $x_1 = 2x_2 - 2x_3$。自由变量 $(x_2,x_3)$ 分别取 $(1,0)$ 和 $(0,1)$：
- 取 $(1,0)$：$x_1 = 2\times 1 - 0 = 2 \implies \xi_1 = (2,1,0)^T$；
- 取 $(0,1)$：$x_1 = 0 - 2\times 1 = -2 \implies \xi_2 = (-2,0,1)^T$。
**检查是否正交**：$[\xi_1,\xi_2] = 2\times(-2) + 1\times 0 + 0\times 1 = -4 \neq 0$（不垂直！必须施密特正交化！）：
- 取 $\beta_1 = \xi_1 = (2,1,0)^T$，算 $[\beta_1,\beta_1] = 2^2+1^2+0^2 = 5$；
- 套公式 $\beta_2 = \xi_2 - \dfrac{[\xi_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1 = (-2,0,1)^T - \dfrac{-4}{5}(2,1,0)^T = (-2,0,1)^T + \left(\dfrac85,\ \dfrac45,\ 0\right)^T = \left(-\dfrac25,\ \dfrac45,\ 1\right)^T$。
为了避免后面算模长带分数，把 $\beta_2$ 整体乘以 $5$（放大不改变方向和垂直性），改取整数向量 $\beta_2 = (-2,4,5)^T$。
（验算 $[\beta_1,\beta_2] = 2(-2)+1(4)+0(5)=0$，垂直了！）

**【踩分点 4】求 $\lambda_3=9$ 的特征向量并全员单位化拼出 $Q$（2 分）**
解 $(9E-A)x=0$：
$$9E-A=\begin{pmatrix}8&2&-2\\2&5&4\\-2&4&5\end{pmatrix}.$$
做 $r_1 - 4r_2$（$(8-8,\ 2-20,\ -2-16)=(0,-18,-18)$）和 $r_3 + r_2$（$(-2+2,\ 4+5,\ 5+4)=(0,9,9)$），第 1 行除以 $-18$ 得 $(0,1,1)$，用它消掉第 3 行，再交换 $r_1\leftrightarrow r_2$：
$$\to \begin{pmatrix}2&5&4\\0&1&1\\0&0&0\end{pmatrix} \xrightarrow{r_1-4r_2} \begin{pmatrix}2&1&0\\0&1&1\\0&0&0\end{pmatrix}.$$
得 $2x_1+x_2=0$（即 $x_2=-2x_1$）且 $x_2+x_3=0$（即 $x_3=-x_2=2x_1$）。取 $x_1=1$，得 $\xi_3=(1,-2,2)^T$（与 $\beta_1,\beta_2$ 自动正交）。
全员除以模长单位化：
- $\|\beta_1\|=\sqrt{2^2+1^2+0^2}=\sqrt{5} \implies \eta_1=\left(\dfrac2{\sqrt5},\ \dfrac1{\sqrt5},\ 0\right)^T$；
- $\|\beta_2\|=\sqrt{(-2)^2+4^2+5^2}=\sqrt{4+16+25}=\sqrt{45}=3\sqrt5 \implies \eta_2=\left(-\dfrac2{3\sqrt5},\ \dfrac4{3\sqrt5},\ \dfrac5{3\sqrt5}\right)^T$；
- $\|\xi_3\|=\sqrt{1^2+(-2)^2+2^2}=\sqrt{9}=3 \implies \eta_3=\left(\dfrac13,\ -\dfrac23,\ \dfrac23\right)^T$。
按列拼出正交矩阵：
$$Q=\begin{pmatrix}\frac2{\sqrt5}&-\frac2{3\sqrt5}&\frac13\\ \frac1{\sqrt5}&\frac4{3\sqrt5}&-\frac23\\ 0&\frac5{3\sqrt5}&\frac23\end{pmatrix}.$$

**【踩分点 5】写出正交变换与标准形（1 分）**
作正交变换 $x=Qy$，二次型化为标准形：
$$f = 0\cdot y_1^2 + 0\cdot y_2^2 + 9y_3^2 = 9y_3^2.$$`,
      rubric: [
        String.raw`写出二次型矩阵 A（1分）`,
        String.raw`求得特征值 λ1=λ2=0, λ3=9（3分）`,
        String.raw`求出 λ=0 的两个特征向量并做施密特正交化（3分）`,
        String.raw`求出 λ=9 的特征向量并全部单位化拼出 Q（2分）`,
        String.raw`写出正交变换与标准形 f=9y3^2（1分）`
      ]
    },
    {
      id: 'ex-35',
      paper: '22-23 第二学期 A 卷',
      source: '试题/7c3d018c50ffd59bd1acdb928539daa2.docx 五、证明题（10 分）',
      chapterId: 'ch04',
      kind: 'calc',
      points: 10,
      tag: 'hot',
      stem: String.raw`已知向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，且
$$\beta_1=\alpha_1-2\alpha_2,\quad \beta_2=\alpha_2-2\alpha_3,\quad \beta_3=\alpha_3-2\alpha_1.$$
证明：向量组 $\beta_1,\beta_2,\beta_3$ 线性无关。`,
      explain: String.raw`**核心思路**：线代最稳的 10 分“四步模板证明题”——要证 $\beta_1,\beta_2,\beta_3$ 线性无关，按定义就是证“只要 $k_1\beta_1+k_2\beta_2+k_3\beta_3=0$，就只能推出 $k_1=k_2=k_3=0$”！

**证明**：

**【踩分点 1】设线性组合为 $0$，把 $\beta_1,\beta_2,\beta_3$ 代进去（3 分）**
设有实数 $k_1,k_2,k_3$，使得
$$k_1\beta_1 + k_2\beta_2 + k_3\beta_3 = 0.$$
把题目给的三个式子原样代入：
$$k_1(\alpha_1 - 2\alpha_2) + k_2(\alpha_2 - 2\alpha_3) + k_3(\alpha_3 - 2\alpha_1) = 0.$$

**【踩分点 2】拆括号按 $\alpha_1,\alpha_2,\alpha_3$ 合并同类项，列出齐次方程组（3 分）**
拆开括号：
$$k_1\alpha_1 - 2k_1\alpha_2 + k_2\alpha_2 - 2k_2\alpha_3 + k_3\alpha_3 - 2k_3\alpha_1 = 0.$$
把含 $\alpha_1$、含 $\alpha_2$、含 $\alpha_3$ 的项分别归堆合并：
$$(k_1 - 2k_3)\alpha_1 + (-2k_1 + k_2)\alpha_2 + (-2k_2 + k_3)\alpha_3 = 0.$$
因为已知 $\alpha_1,\alpha_2,\alpha_3$ **线性无关**，所以前面三个括号里的系数必须同时等于 $0$：
$$\begin{cases}1\cdot k_1 + 0\cdot k_2 - 2\cdot k_3 = 0,\\ -2\cdot k_1 + 1\cdot k_2 + 0\cdot k_3 = 0,\\ 0\cdot k_1 - 2\cdot k_2 + 1\cdot k_3 = 0.\end{cases}$$

**【踩分点 3】算出这个齐次方程组的系数行列式 $|C|\neq 0$（2 分）**
写出系数行列式并按第 1 行展开（座位符号：行号 + 列号偶正奇负）：
$$|C| = \begin{vmatrix}1&0&-2\\-2&1&0\\0&-2&1\end{vmatrix}.$$
- 第 1 行第 1 列是 $1$（$1+1=2$ 偶，取 $+$），划掉第 1 行第 1 列剩 $\begin{vmatrix}1&0\\-2&1\end{vmatrix} = 1\times 1 - 0\times(-2) = 1$；
- 第 1 行第 2 列是 $0$，这一项直接为 $0$；
- 第 1 行第 3 列是 $-2$（$1+3=4$ 偶，取 $+$），划掉第 1 行第 3 列剩 $\begin{vmatrix}-2&1\\0&-2\end{vmatrix} = (-2)\times(-2) - 1\times 0 = 4$。
合起来：
$$|C| = (+1)\times 1 + 0 + (+1)\times(-2)\times 4 = 1 - 8 = -7 \neq 0.$$

**【踩分点 4】收尾下结论（2 分）**
因为齐次线性方程组的系数行列式 $|C| = -7 \neq 0$，由克拉默法则可知，该方程组**只有唯一零解** $k_1 = k_2 = k_3 = 0$。
因此根据线性无关的定义，向量组 $\beta_1,\beta_2,\beta_3$ 线性无关。证毕。`,
      rubric: [
        String.raw`设 k1β1+k2β2+k3β3=0 并代入展开（3分）`,
        String.raw`按 α1,α2,α3 合并同类项，利用其线性无关列出齐次方程组（3分）`,
        String.raw`正确计算系数行列式 |C|=-7≠0（2分）`,
        String.raw`得出仅有零解 k1=k2=k3=0，从而 β1,β2,β3 线性无关（2分）`
      ]
    },
    {
      id: 'ex-36',
      paper: '试卷 1-A',
      source: '试题/线性代数试卷12.pdf A 卷 五、证明题（10 分）',
      chapterId: 'ch06',
      kind: 'calc',
      points: 10,
      tag: 'hot',
      stem: String.raw`设 $H=E-2xx^T$，其中 $x=(x_1,x_2,\dots,x_n)^T$ 满足 $x^Tx=1$，$E$ 为 $n$ 阶单位矩阵。证明：$H$ 是对称矩阵，且 $HH^T=E$。`,
      explain: String.raw`**核心思路**：这是一道极其经典的代数恒等变形证明题——只考两条基本功：① 转置的穿脱法则 $(AB)^T = B^TA^T$；② 区分清楚 **$x^Tx$ 是一个普通数字（$1\times 1$）**，而 **$xx^T$ 是一个 $n\times n$ 方阵**，且矩阵乘法满足结合律！

**证明**：

**【踩分点 1】利用转置性质证明 $H^T = H$，得出 $H$ 是对称矩阵（5 分）**
要证一个矩阵是对称矩阵，按定义只需证明它的转置等于它自己，即 $H^T = H$。
对 $H = E - 2xx^T$ 两边同时取转置：
$$H^T = (E - 2xx^T)^T.$$
按转置规则一步步拆开：
- 加减法拆开：$(E - 2xx^T)^T = E^T - 2(xx^T)^T$；
- 单位矩阵转置不变：$E^T = E$；
- 乘积转置要倒序（穿脱法则 $(AB)^T = B^TA^T$），且转置两次还原（$(x^T)^T = x$）：
  $$(xx^T)^T = (x^T)^T \cdot x^T = x x^T.$$
代回去得：
$$H^T = E - 2xx^T = H.$$
因此，$H$ 是对称矩阵。

**【踩分点 2】由 $H^T=H$ 把 $HH^T$ 写成 $H^2$ 并按分配律展开（2 分）**
因为第 (1) 步已经证出 $H^T = H$，所以
$$HH^T = H\cdot H = H^2 = (E - 2xx^T)(E - 2xx^T).$$
像多项式一样逐项乘开（注意保留矩阵左右顺序）：
$$= E\cdot E - E\cdot(2xx^T) - (2xx^T)\cdot E + (2xx^T)(2xx^T).$$
因为任何矩阵乘单位阵 $E$ 都不变（$E\cdot E=E$，$E\cdot xx^T = xx^T\cdot E = xx^T$），合并中间两项得：
$$H^2 = E - 2xx^T - 2xx^T + 4(xx^T)(xx^T) = E - 4xx^T + 4xx^Txx^T.$$

**【踩分点 3】用结合律凑出已知条件 $x^Tx=1$ 化简（2 分）**
把 $xx^Txx^T$ 中间的 $x^Tx$ 用括号单独括起来（矩阵乘法满足结合律，可以任意重新加括号，只要不交换左右顺序）：
$$xx^Txx^T = x(x^Tx)x^T.$$
题目已知 $x^Tx = 1$（这是一个数字 $1$，直接消掉）：
$$x(x^Tx)x^T = x \cdot 1 \cdot x^T = xx^T.$$

**【踩分点 4】代回合并得 $HH^T = E$（1 分）**
把 $xx^Txx^T = xx^T$ 代回第 2 步的式子：
$$HH^T = H^2 = E - 4xx^T + 4xx^T = E.$$
（顺便说明：满足 $HH^T=E$ 的方阵 $H$ 还是正交矩阵。）证毕。`,
      rubric: [
        String.raw`利用转置性质证明 H^T=H，得出 H 对称（5分）`,
        String.raw`由 H^T=H 得 HH^T=H^2 并展开（2分）`,
        String.raw`利用 x^Tx=1 化简 xx^Txx^T=xx^T（2分）`,
        String.raw`合并得 H^2=E，从而 HH^T=E（1分）`
      ]
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
