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
        action: String.raw`先找某行/列有没有 $\pm 1$ → 用它把同列/同行其他数全消成 $0$ → 按该列/行展开降成 3 阶！`,
        chapterId: 'ch01',
        secId: 'c1-1',
        tag: 'hot'
      },
      {
        eye: '每行（或每列）元素之和相等',
        action: String.raw`把后 $n-1$ 列全加到第 1 列 → 提公因子 → 用第 1 行把第 1 列下方全消成 $0$！`,
        chapterId: 'ch01',
        secId: 'c1-2',
        tag: 'hot'
      },
      {
        eye: '只有主对角线 + 第 1 行/列非零（爪型）',
        action: String.raw`用主对角线各行（乘适当倍数）把第 1 行或第 1 列消成 $0$ → 变上下三角！`,
        chapterId: 'ch01',
        secId: 'c1-2',
        tag: 'mid'
      },
      {
        eye: String.raw`算 $c_1 A_{i1} + c_2 A_{i2} + \dots + c_n A_{in}$`,
        action: String.raw`换一行/列塞系数！把原行列式第 $i$ 行换成 $(c_1,\dots,c_n)$，算新行列式；若给余子式 $M_{ij}$，先补正负号 $(-1)^{i+j}$ 换成 $A_{ij}$！`,
        chapterId: 'ch01',
        secId: 'c1-4',
        tag: 'mid'
      },
      {
        eye: String.raw`算 2 阶矩阵的逆 $A^{-1}$`,
        action: String.raw`口诀：主对调，副变号，再除以行列式 $|A|=ad-bc$！`,
        chapterId: 'ch02',
        secId: 'c2-3',
        tag: 'hot'
      },
      {
        eye: String.raw`给多项式如 $A^2+2A-3E=O$ 求 $A^{-1}$`,
        action: String.raw`移常数项到右边 → 提公因式配成 $A(\dots)=E$ → 括号里就是 $A^{-1}$！`,
        chapterId: 'ch02',
        secId: 'c2-4',
        tag: 'hot'
      },
      {
        eye: String.raw`解矩阵方程 $AX=B$ / $XA=B$ / $AB=2B+A$`,
        action: String.raw`先移项提公因式（别漏 $E$！），左乘配左逆 $X=A^{-1}B$，右乘配右逆 $X=BA^{-1}$！`,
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
        action: String.raw`拼 $(A \mid E)$ 或 $(A \mid B)$ → 只做初等行变换 → 左侧变 $E$，右侧即 $A^{-1}$ 或 $A^{-1}B$！`,
        chapterId: 'ch03',
        secId: 'c3-2',
        tag: 'hot'
      },
      {
        eye: String.raw`求矩阵的秩 $R(A)$ / 已知秩求参数`,
        action: String.raw`只做初等行变换化行阶梯形 → 数非零行数；若给定秩 $r$，令多余行所有元素同时为 $0$！（含参分类讨论见 3.4）`,
        chapterId: 'ch03',
        secId: 'c3-1',
        tag: 'hot'
      },
      {
        eye: '初等矩阵乘原矩阵判断变换',
        action: String.raw`口诀：左行右列！初等矩阵放左边做行变换，放右边做列变换！`,
        chapterId: 'ch03',
        secId: 'c3-3',
        tag: 'mid'
      },
      {
        eye: '求齐次 / 非齐次方程组通解',
        action: String.raw`增广阵 $\overline{A}=(A\mid b)$ 化行最简形 → 圈主元列、定自由变量（共 $n-R(A)$ 个）→ 自由变量全 $0$ 得特解 $\eta^*$，轮流取 $1,0$ 得齐次基础解系 → 写 $x=\eta^*+k_1\xi_1+\dots$（必写任意常数）！`,
        chapterId: 'ch04',
        secId: 'c4-2',
        tag: 'hot'
      },
      {
        eye: String.raw`含参 $k$ 方程组问何时无解/唯一解/无穷解`,
        action: String.raw`增广阵化行阶梯形 → 死盯最后一行 $(0\ \cdots\ 0\ f(k) \mid g(k))$ → 分 $f(k)\neq 0$（唯一）、$f(k)=0,g(k)\neq 0$（无解）、$f(k)=0,g(k)=0$（无穷多解）讨论！`,
        chapterId: 'ch04',
        secId: 'c4-3',
        tag: 'hot'
      },
      {
        eye: '求向量组的秩、极大无关组并线性表出',
        action: String.raw`向量按列拼矩阵 → 只做行变换化行最简形 → 主元列对应原向量即极大无关组，非主元列的数字直接就是表出系数！`,
        chapterId: 'ch04',
        secId: 'c4-4',
        tag: 'hot'
      },
      {
        eye: String.raw`证明 $\beta_1,\dots,\beta_m$ 线性无关/相关`,
        action: String.raw`四步模板：设 $k_1\beta_1+\dots+k_m\beta_m=0$ → 代入 $\alpha$ 合并同类项 → 由 $\alpha$ 无关列系数齐次方程 → 算系数行列式/秩判 $k_i$ 是否全为 $0$！`,
        chapterId: 'ch04',
        secId: 'c4-5',
        tag: 'hot'
      },
      {
        eye: String.raw`已知 $\lambda$ 是 $A$ 的特征值，求 $f(A)/A^{-1}/A^*$ 特征值`,
        action: String.raw`套壳直接代：$f(\lambda)$、$\lambda^{-1}$、$|A|\lambda^{-1}$；给 $A^2=E$ 直接解 $\lambda^2=1$！`,
        chapterId: 'ch05',
        secId: 'c5-2',
        tag: 'hot'
      },
      {
        eye: '求方阵特征值、特征向量与相似对角化',
        action: String.raw`算 $|\lambda E-A|=0$（先凑公因式，别硬展！）→ 对每个 $\lambda_i$ 解 $(\lambda_i E-A)x=0$ → $k$ 重根查 $n-R(\lambda_i E-A)=k$ → 按列拼 $P$，顺序对齐 $\Lambda$！`,
        chapterId: 'ch05',
        secId: 'c5-4',
        tag: 'hot'
      },
      {
        eye: '用正交变换化三元二次型为标准形',
        action: String.raw`五步流水线：① 写对称阵 $A$（交叉项除 2）→ ② 求 $\lambda_1,\lambda_2,\lambda_3$ → ③ 求特征向量（重根必做施密特正交化）→ ④ 全员单位化 → ⑤ 按列拼 $Q$，写 $x=Qy$ 与 $f=\lambda_1 y_1^2+\lambda_2 y_2^2+\lambda_3 y_3^2$！`,
        chapterId: 'ch06',
        secId: 'c6-2',
        tag: 'hot'
      },
      {
        eye: '判断具体含参矩阵/二次型何时正定',
        action: String.raw`写出对称阵 $A$ → 算全部顺序主子式 $\Delta_1>0,\Delta_2>0,\Delta_3>0$ → 取交集！`,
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
            v: String.raw`换行/列变号；某行提公因子 $k$ 提一次；倍加 $r_i+kr_j$ 值不变。`,
            tip: '交换变号，倍加不变！'
          },
          {
            k: '转置与代数余子式',
            v: String.raw`$|A^T|=|A|$；$A_{ij}=(-1)^{i+j}M_{ij}$；本行乘本行代数余子式 $=D$，本行乘异行代数余子式 $=0$。`,
            tip: '异行相乘必为 0！'
          },
          {
            k: '三角与副对角行列式',
            v: String.raw`上/下三角 $=a_{11}a_{22}\cdots a_{nn}$；副对角 $=(-1)^{\frac{n(n-1)}{2}}a_{1n}a_{2,n-1}\cdots a_{n1}$。`,
            tip: String.raw`$n=2,3$ 副对角为负，$n=4,5$ 为正。`
          },
          {
            k: '奇数阶反对称行列式',
            v: String.raw`若 $A^T=-A$ 且阶数 $n$ 为奇数，则 $|A|=0$。`,
            tip: '奇数阶反对称恒为 0！'
          },
          {
            k: '范德蒙德行列式',
            v: String.raw`$\begin{vmatrix}1&1&\cdots&1\\x_1&x_2&\cdots&x_n\\\vdots&&&\vdots\\x_1^{n-1}&x_2^{n-1}&\cdots&x_n^{n-1}\end{vmatrix}=\prod_{1\le j<i\le n}(x_i-x_j)$。`,
            tip: '右下减左上，全部相乘！'
          }
        ]
      },
      {
        chNum: '第 2 章',
        title: '矩阵、伴随、逆矩阵与分块',
        items: [
          {
            k: '行列式套娃',
            v: String.raw`$|kA|=k^n|A|$，$|AB|=|A||B|$，$|A^{-1}|=|A|^{-1}$，$|A^*|=|A|^{n-1}$，$\big||B|A\big|=|B|^n|A|$。`,
            tip: String.raw`提数字 $k$ 必须带 $n$ 次方！`
          },
          {
            k: '穿脱法则',
            v: String.raw`$(AB)^T=B^TA^T$，$(AB)^{-1}=B^{-1}A^{-1}$，$(AB)^*=B^*A^*$。`,
            tip: '括号拆开必须倒序！'
          },
          {
            k: '伴随核心',
            v: String.raw`$AA^*=A^*A=|A|E$，$A^{-1}=\dfrac{1}{|A|}A^*$，$A^*=|A|A^{-1}$。`,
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
            v: String.raw`$E(i,j)^{-1}=E(i,j)$，$E(i(k))^{-1}=E(i(\frac{1}{k}))$，$E(j,i(k))^{-1}=E(j,i(-k))$。`,
            tip: '互换不变、倍乘取倒数、倍加反号！'
          },
          {
            k: '秩的范围与转置',
            v: String.raw`$0\le R(A_{m\times n})\le\min(m,n)$；$R(A)=R(A^T)=R(A^TA)$。`,
            tip: '秩不超过行数与列数中的较小者！'
          },
          {
            k: '可逆乘与增行增列',
            v: String.raw`$R(PAQ)=R(A)$（$P,Q$ 可逆）；$R(A)\le R(A\mid\beta)\le R(A)+1$。`,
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
            v: String.raw`只有零解 $\iff R(A)=n$；有非零解 $\iff R(A)<n$；基础解系所含向量个数 $=n-R(A)$。`,
            tip: String.raw`方阵时可看 $|A|\neq0$ / $|A|=0$。`
          },
          {
            k: '非齐次 Ax=b 解的判定',
            v: String.raw`无解 $\iff R(A)<R(\overline{A})$；唯一解 $\iff R(A)=R(\overline{A})=n$；无穷多解 $\iff R(A)=R(\overline{A})<n$。`,
            tip: '先比系数秩与增广秩，再比未知数个数 n！'
          },
          {
            k: '非齐次通解结构',
            v: String.raw`$x=\eta^*+k_1\xi_1+\dots+k_{n-r}\xi_{n-r}$（$k_1,\dots,k_{n-r}$ 为任意常数）。`,
            tip: '非齐通 = 非齐特 + 齐通；别漏任意常数说明！'
          },
          {
            k: '解的组合系数和',
            v: String.raw`若 $\alpha_1,\alpha_2$ 是 $Ax=b$ 的解，则 $\alpha_2-\alpha_1$ 是 $Ax=0$ 的解；$\lambda_1\alpha_1+\lambda_2\alpha_2$ 是 $Ax=b$ 的解 $\iff \lambda_1+\lambda_2=1$。`,
            tip: '系数和为 1 仍是非齐解，系数和为 0 是齐次解！'
          },
          {
            k: '向量组相关性秒杀',
            v: String.raw`个数 $>$ 维数（$s>n$）必相关；含零向量必相关；成比例必相关；部分相关 $\Rightarrow$ 整体相关；整体无关 $\Rightarrow$ 部分无关；低维无关 $\Rightarrow$ 加维无关；高维相关 $\Rightarrow$ 减维相关。`,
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
            v: String.raw`$\lambda_1+\lambda_2+\dots+\lambda_n=\mathrm{tr}(A)=\sum_{i=1}^n a_{ii}$，$\lambda_1\lambda_2\cdots\lambda_n=|A|$。`,
            tip: '和看迹、积看行列式！'
          },
          {
            k: '套壳映射',
            v: String.raw`$A\leftrightarrow\lambda\Rightarrow kA\leftrightarrow k\lambda$，$A^m\leftrightarrow\lambda^m$，$f(A)\leftrightarrow f(\lambda)$，$A^{-1}\leftrightarrow\lambda^{-1}$，$A^*\leftrightarrow|A|\lambda^{-1}$，$A^T\leftrightarrow\lambda$。`,
            tip: String.raw`$A^*$ 的特征值是 $|A|/\lambda$，别忘乘 $|A|$！`
          },
          {
            k: '相似 6 大不变量',
            v: String.raw`$A\sim B\Rightarrow R(A)=R(B)$、$\mathrm{tr}(A)=\mathrm{tr}(B)$、$|A|=|B|$、特征值相同、特征多项式相同、可逆性相同。`,
            tip: '口诀：秩、迹、行、特、多、逆！'
          },
          {
            k: '可相似对角化判据',
            v: String.raw`$n$ 个特征值互不相同 $\Rightarrow$ 一定可对角化；$k$ 重特征值 $\lambda_0$ 可对角化 $\iff n-R(\lambda_0E-A)=k$。`,
            tip: '重根的几何重数必须够 k 个！'
          },
          {
            k: '实对称阵与列顺序',
            v: String.raw`实对称矩阵（$A^T=A$）永远可正交对角化；$A=P\Lambda P^{-1}$ 中 $P$ 的列顺序必须与 $\Lambda$ 对角元一一对应。`,
            tip: '不同特征值的特征向量自动正交；重根必须施密特正交化！'
          }
        ]
      },
      {
        chNum: '第 6 章',
        title: '内积、施密特正交化、二次型与正定',
        items: [
          {
            k: '内积、模长与夹角',
            v: String.raw`$[\alpha,\beta]=\alpha^T\beta$，$\|\alpha\|=\sqrt{[\alpha,\alpha]}$，正交 $\iff[\alpha,\beta]=0$，$\cos\theta=\dfrac{[\alpha,\beta]}{\|\alpha\|\|\beta\|}$，单位化 $\gamma=\dfrac{\beta}{\|\beta\|}$。`,
            tip: '正交向量内积为 0；单位化除以自身模长！'
          },
          {
            k: '施密特正交化（重根救命公式）',
            v: String.raw`$\beta_1=\alpha_1$，$\beta_2=\alpha_2-\dfrac{[\alpha_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1$，$\beta_3=\alpha_3-\dfrac{[\alpha_3,\beta_1]}{[\beta_1,\beta_1]}\beta_1-\dfrac{[\alpha_3,\beta_2]}{[\beta_2,\beta_2]}\beta_2$。`,
            tip: '先正交化，最后全员单位化！'
          },
          {
            k: '正交矩阵 Q',
            v: String.raw`$Q^TQ=E\iff Q^{-1}=Q^T\Rightarrow|Q|=\pm1$；各列（行）都是两两正交的单位向量。`,
            tip: '验算 Q：每列平方和 =1，任意两列内积 =0！'
          },
          {
            k: '二次型矩阵的写法',
            v: String.raw`$f(x)=x^TAx$；对角元 $a_{ii}=x_i^2$ 的系数，非对角元 $a_{ij}=a_{ji}=\frac{1}{2}x_ix_j$ 的系数。`,
            tip: String.raw`交叉项系数必除以 2！$4x_2x_3$ 对应 $a_{23}=2$，不是 4！`
          },
          {
            k: '实对称阵正定的 5 大等价条件',
            v: String.raw`① $\forall x\neq0,\ x^TAx>0$；② 全部特征值 $\lambda_i>0$；③ 正惯性指数 $p=n$；④ 全部顺序主子式 $\Delta_1>0,\Delta_2>0,\dots,\Delta_n>0$；⑤ 与 $E$ 合同（$A=C^TC$，$C$ 可逆）。`,
            tip: String.raw`$A,B$ 正定 $\Rightarrow A+B,A^T,kA(k>0),A^{-1}$ 正定，但 $AB$ 未必正定！`
          },
          {
            k: '等价 / 合同 / 相似',
            v: String.raw`等价：$PAQ=B\iff R(A)=R(B)$；合同：$C^TAC=B\iff$ 正负惯性指数相同；相似：$P^{-1}AP=B$。`,
            tip: '实对称阵下强度：相似 $\Rightarrow$ 合同 $\Rightarrow$ 等价！'
          }
        ]
      }
    ],

    redlines: [
      {
        num: 1,
        title: '行列式变号与幂次',
        detail: String.raw`交换两行/列要变负号，倍加不变号；提公因子 $|kA|=k^n|A|$ 必带 $n$ 次方，$\big||B|A\big|=|B|^n|A|$ 也必带 $n$ 次方！`
      },
      {
        num: 2,
        title: String.raw`矩阵不可交换与漏 $E$`,
        detail: String.raw`绝不能随便把 $AB$ 写成 $BA$；提公因式如 $AB-2B=(A-2E)B$ 绝不能漏写 $E$！`
      },
      {
        num: 3,
        title: '只做行变换铁律',
        detail: String.raw`求逆 $(A\mid E)\to(E\mid A^{-1})$ 和求极大无关组线性表出，严禁混用列变换！`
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
        detail: String.raw`正交变换遇到二重根，必须先检查内积是否为 $0$，不为 $0$ 立即施密特正交化，最后所有特征向量都要除以模长变成单位向量！`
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
        method: String.raw`拿原阵 $A$ 的第 1 行乘算出的 $A^{-1}$ 的第 1 列和第 2 列，看是不是严格等于 $1$ 和 $0$！`
      },
      {
        topic: String.raw`解矩阵方程 $AX=B$`,
        method: String.raw`把算出的 $X$ 代回算 $AX$ 的第 1 行第 1 列和右下角，看是否等于 $B$ 对应元素！`
      },
      {
        topic: String.raw`解方程组通解 $x=\eta^*+k_1\xi_1$`,
        method: String.raw`把特解 $\eta^*$ 代入原方程第 1、2 个式子看是否等于右端 $b$；把 $\xi_1$ 代入看是否等于 $0$！`
      },
      {
        topic: String.raw`求特征值 $\lambda_i$ 与特征向量 $\xi_i$`,
        method: String.raw`立刻心算 $\sum\lambda_i=\mathrm{tr}(A)$ 与 $\prod\lambda_i=|A|$；把 $\xi_i$ 代入算 $A\xi_i$ 看是否等于 $\lambda_i\xi_i$！`
      },
      {
        topic: '正交矩阵 $Q$',
        method: String.raw`扫一眼每列元素平方和是不是严格等于 $1$，任选两列心算内积是不是严格等于 $0$！`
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
      explain: String.raw`第 2 列加上第 3 列的 $\frac{5}{3}$ 倍，$-5b_i$ 被消去，倍加不改变行列式：
$$\begin{vmatrix} a_1 & 2c_1-5b_1 & 3b_1 \\ a_2 & 2c_2-5b_2 & 3b_2 \\ a_3 & 2c_3-5b_3 & 3b_3 \end{vmatrix}=\begin{vmatrix} a_1 & 2c_1 & 3b_1 \\ a_2 & 2c_2 & 3b_2 \\ a_3 & 2c_3 & 3b_3 \end{vmatrix}=2\times3\begin{vmatrix} a_1 & c_1 & b_1 \\ a_2 & c_2 & b_2 \\ a_3 & c_3 & b_3 \end{vmatrix}.$$
交换第 2、3 列变号：$6\times\left(-\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}\right)=6\times(-m)=-6m$。选 D。`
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
      explain: String.raw`行标已按自然序 $1,2,3,4$ 排列，列标排列为 $(3,k,4,l)$，必须是 $1,2,3,4$ 的排列，故 $\{k,l\}=\{1,2\}$。若 $k=2,l=1$，排列为 $3241$，逆序数 $\tau(3241)=2+1+1+0=4$ 为偶数，取正号；若 $k=1,l=2$，排列为 $3142$，逆序数 $\tau(3142)=2+0+1+0=3$ 为奇数，取负号。故选 B。`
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
      explain: String.raw`$A$ 是 3 阶反对称矩阵（$A^T=-A$）。由 $|A|=|A^T|=|-A|=(-1)^3|A|=-|A|$ 得 $2|A|=0$，故 $|A|=0$。一般结论：奇数阶反对称行列式恒等于 $0$。选 A。`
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
      explain: String.raw`注意第 2 列元素恰为 $a_{12}=3,\ a_{22}=-1,\ a_{32}=1$。由“某列元素乘另一列对应代数余子式之和为 $0$”的展开定理推广，
$$3A_{13}+(-1)A_{23}+1\cdot A_{33}=a_{12}A_{13}+a_{22}A_{23}+a_{32}A_{33}=0.$$
故选 B。（顺便 $D=-32$，所以 $A_{11}+3A_{12}+2A_{13}=D=-32$，这是干扰项来源。）`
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
      explain: String.raw`移项得 $A^2+2A=3E$，即 $A(A+2E)=3E$，两边除以 $3$：
$$A\cdot\frac{1}{3}(A+2E)=E.$$
由逆矩阵定义得 $A^{-1}=\frac{1}{3}(A+2E)$，选 D。`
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
      explain: String.raw`$|B|=-2$ 是一个数，内层行列式即 $|(-2)A|$。$A$ 为 3 阶方阵，提常数 $-2$ 必须带 3 次方：
$$\big||B|A\big|=|(-2)A|=(-2)^3|A|=-8\times1=-8.$$
选 A。注意 $\big||B|A\big|$ 不是绝对值。`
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
      explain: String.raw`$|-2A^{-1}|=(-2)^3|A^{-1}|=-8\cdot\frac{1}{|A|}=-8\cdot\frac{1}{4}=-2$。选 A。常见错法：忘记 $(-2)^3$ 这个 3 次方，只写成 $-2\cdot\frac14$。`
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
      explain: String.raw`副对角分块求逆口诀：先交换两个对角块位置，再各自取逆。$(2B)^{-1}=\frac{1}{2}B^{-1}$（不是 $2B^{-1}$），故
$$\begin{pmatrix} O & 2B \\ A & O \end{pmatrix}^{-1}=\begin{pmatrix} O & A^{-1} \\ \frac{1}{2}B^{-1} & O \end{pmatrix}.$$
选 A。验算：$\begin{pmatrix} O & 2B \\ A & O \end{pmatrix}\begin{pmatrix} O & A^{-1} \\ \frac{1}{2}B^{-1} & O \end{pmatrix}=\begin{pmatrix} E & O \\ O & E \end{pmatrix}$。`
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
      explain: String.raw`从下往上作相邻行相减：$r_4-r_3=r_3-r_2=r_2-r_1=(1,1,1,1)$，后三行全与 $(1,1,1,1)$ 成比例。再作行变换可化为
$$\begin{pmatrix}1&2&3&4\\0&1&1&1\\0&0&0&0\\0&0&0&0\end{pmatrix},$$
有 2 个非零行，故 $R(A)=2$。选 B。`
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
      explain: String.raw`$A=\alpha\beta^T$ 是秩 1 矩阵，其中 $\alpha=(1,1,2)^T\neq0,\ \beta^T=(1,1,2)\neq0$。因为 $A\neq O$，所以 $R(A)\ge1$；又 $R(A)\le\min(R(\alpha),R(\beta^T))=1$，故 $R(A)=1$。选 A。`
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
      explain: String.raw`$n=4$，$R(A)=2\le n-2$，故 $A$ 的所有 3 阶子式全为 $0$，即每个代数余子式 $A_{ij}=0$，所以 $A^*=O$，$R(A^*)=0$。选 A。伴随矩阵秩三段论：$R(A)=n\Rightarrow R(A^*)=n$；$R(A)=n-1\Rightarrow R(A^*)=1$；$R(A)\le n-2\Rightarrow R(A^*)=0$。`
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
      explain: String.raw`错误。两个初等矩阵的乘积一定可逆，但未必仍是初等矩阵。例如 $E(1,2)E(1(2))=\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}2&0\\0&1\end{pmatrix}=\begin{pmatrix}0&1\\2&0\end{pmatrix}$，它不是对单位阵做一次初等变换得到的，故不是初等矩阵。`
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
      explain: String.raw`未知数个数 $n=4$（矩阵列数），基础解系含 $n-R(A)=4-3=1$ 个向量。两非齐次解作差：
$$\alpha_2-\alpha_1=(8-2,0-0,9-5,1-(-1))^T=(6,0,4,2)^T=2(3,0,2,1)^T,$$
它是导出组 $Ax=0$ 的非零解，可作为基础解系（写成 $(6,0,4,2)^T$ 或约成 $(3,0,2,1)^T$ 均可）。故通解 $x=\alpha_1+k(6,0,4,2)^T$，选 A。C 给了两个成比例的“基础解系”向量；D 漏掉非齐次特解；B 把另一个特解当成齐次解。`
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
      explain: String.raw`正确。$R(A)=R(\overline{A})$ 保证 $Ax=b$ 有解；又 $r<n$，自由变量个数 $n-r>0$，故有无穷多解。对照：$R(A)<R(\overline{A})$ 无解；$R(A)=R(\overline{A})=n$ 唯一解。`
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
      explain: String.raw`错误。秩为 $r$ 只说明存在 $r$ 个线性无关的向量（极大无关组含 $r$ 个向量），并不保证“任意 $r$ 个”都无关；但任意 $r+1$ 个向量必线性相关。反例：向量组 $(1,0)^T,(2,0)^T,(0,1)^T$ 的秩为 $2$，但前两个向量线性相关。`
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
      explain: String.raw`按列竖排拼成矩阵，只作初等行变换化行最简形：
$$(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=\begin{pmatrix}1&1&1&1\\1&1&0&2\\1&0&0&-3\end{pmatrix}\to\begin{pmatrix}1&0&0&-3\\0&1&0&5\\0&0&1&-1\end{pmatrix}.$$
有 3 个非零行，故秩为 $3$，选 C。同时可读出 $\alpha_4=-3\alpha_1+5\alpha_2-\alpha_3$。`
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
      explain: String.raw`若 $A\xi=\lambda\xi\ (\xi\neq0)$，则 $(A^2+A-E)\xi=(\lambda^2+\lambda-1)\xi$。代入 $\lambda=3$：
$$3^2+3-1=11.$$
选 B。`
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
      explain: String.raw`设 $\lambda$ 为 $A$ 的任一特征值，$A\xi=\lambda\xi\ (\xi\neq0)$，则
$$(A^2-5A+6E)\xi=(\lambda^2-5\lambda+6)\xi=0\implies\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)=0,$$
故 $\lambda=2$ 或 $3$。选 A。同理 $A^2=E\Rightarrow\lambda^2=1\Rightarrow\lambda=\pm1$。`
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
      explain: String.raw`令 $P=\begin{pmatrix}1&1\\2&3\end{pmatrix}$，$\Lambda=\begin{pmatrix}1&0\\0&2\end{pmatrix}$，则 $|P|=3-2=1$，$P^{-1}=\begin{pmatrix}3&-1\\-2&1\end{pmatrix}$。由 $AP=P\Lambda$ 得
$$A=P\Lambda P^{-1}=\begin{pmatrix}1&1\\2&3\end{pmatrix}\begin{pmatrix}1&0\\0&2\end{pmatrix}\begin{pmatrix}3&-1\\-2&1\end{pmatrix}=\begin{pmatrix}1&2\\2&6\end{pmatrix}\begin{pmatrix}3&-1\\-2&1\end{pmatrix}=\begin{pmatrix}-1&1\\-6&4\end{pmatrix}.$$
选 A。`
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
      explain: String.raw`二重特征值 $\lambda=2$ 对应 $k=2$ 个线性无关特征向量。由可对角化判据 $n-R(\lambda_0E-A)=k$，得 $3-R(2E-A)=2$，故 $R(2E-A)=1$，选 B。也可由 $A\sim\Lambda=\mathrm{diag}(1,2,2)$，相似保秩，$R(2E-A)=R(2E-\Lambda)=R(\mathrm{diag}(1,0,0))=1$。`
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
      explain: String.raw`用顺序主子式判定：
$$\Delta_1=1>0,\qquad \Delta_2=\begin{vmatrix}1&1\\1&2\end{vmatrix}=1>0,$$
$$\Delta_3=|A|=1\cdot(2x-9)-1\cdot(x-6)+2\cdot(3-4)=x-5.$$
正定要求 $\Delta_3>0\Rightarrow x>5$。选 A。（注意 $\Delta_2=1$，不要误算成 2。）`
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
      explain: String.raw`正交变换不改变特征值，标准形的系数就是 $A$ 的特征值，故 $\lambda_1=3,\ \lambda_2=5,\ \lambda_3=0$（缺 $y_3^2$ 项即系数为 0）。于是
$$|A|=\lambda_1\lambda_2\lambda_3=3\times5\times0=0.$$
选 A。`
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
      explain: String.raw`取 $\beta_1=\alpha_1=(1,0,1)^T$。计算 $[\alpha_2,\beta_1]=1\times1+1\times0+0\times1=1$，$[\beta_1,\beta_1]=1^2+0^2+1^2=2$。于是
$$\beta_2=\alpha_2-\frac{[\alpha_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1=(1,1,0)^T-\frac12(1,0,1)^T=\left(\frac12,1,-\frac12\right)^T.$$
选 B。`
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
      explain: String.raw`$[\alpha,\beta]=1\times0+0\times1+(-1)\times(-1)=1$，$\|\alpha\|=\sqrt{1^2+0^2+(-1)^2}=\sqrt2$，$\|\beta\|=\sqrt{0^2+1^2+(-1)^2}=\sqrt2$。故
$$\cos\theta=\frac{[\alpha,\beta]}{\|\alpha\|\|\beta\|}=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12\implies\theta=\frac{\pi}{3}.$$
选 C。`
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
      explain: String.raw`利用第 2 行第 1 列的 $1$ 消元（也可先交换 $r_1\leftrightarrow r_2$）。作 $r_1\leftrightarrow r_2$，行列式变号：
$$D=-\begin{vmatrix}1&-3&0&-6\\2&1&-5&1\\0&2&-1&2\\1&4&-7&6\end{vmatrix}.$$
再作 $r_2-2r_1,\ r_4-r_1$，把第 1 列化为仅剩主元：
$$D=-\begin{vmatrix}1&-3&0&-6\\0&7&-5&13\\0&2&-1&2\\0&7&-7&12\end{vmatrix}=-\begin{vmatrix}7&-5&13\\2&-1&2\\7&-7&12\end{vmatrix}.$$
对 3 阶行列式作 $r_3-r_1$：
$$D=-\begin{vmatrix}7&-5&13\\2&-1&2\\0&-2&-1\end{vmatrix}.$$
计算该 3 阶行列式得 $-27$，故 $D=-(-27)=27$。`,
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
      explain: String.raw`作列变换 $c_1-c_2,\ c_3-c_4$ 制造大量 $0$：
$$D=\begin{vmatrix}a&1&0&1\\a&1-a&0&1\\0&1&b&1\\0&1&b&1-b\end{vmatrix}.$$
第 1 列提出公因子 $a$、第 3 列提出公因子 $b$：
$$D=ab\begin{vmatrix}1&1&0&1\\1&1-a&0&1\\0&1&1&1\\0&1&1&1-b\end{vmatrix}.$$
作 $r_2-r_1$：
$$D=ab\begin{vmatrix}1&1&0&1\\0&-a&0&0\\0&1&1&1\\0&1&1&1-b\end{vmatrix}.$$
按第 2 行展开（元素 $-a$ 位于第 2 行第 2 列，符号 $(-1)^{2+2}=+$）：
$$D=ab\cdot(-a)\begin{vmatrix}1&0&1\\0&1&1\\0&1&1-b\end{vmatrix}=ab(-a)\begin{vmatrix}1&1\\1&1-b\end{vmatrix}=ab(-a)(-b)=a^2b^2.$$
故 $D=a^2b^2$。`,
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
      explain: String.raw`记 $A=\begin{pmatrix}3&5\\1&2\end{pmatrix}$，$B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$。先算 $|A|=3\times2-5\times1=1\neq0$，故 $A$ 可逆。由 2 阶求逆口诀（主对调、副变号、除行列式）：
$$A^{-1}=\begin{pmatrix}2&-5\\-1&3\end{pmatrix}.$$
方程 $AX=B$ 两边左乘 $A^{-1}$（不可右乘！）：
$$X=A^{-1}B=\begin{pmatrix}2&-5\\-1&3\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}.$$
验算：$AX=\begin{pmatrix}3&5\\1&2\end{pmatrix}\begin{pmatrix}-5&2\\3&-1\end{pmatrix}=\begin{pmatrix}0&1\\1&0\end{pmatrix}=B$。`,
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
      explain: String.raw`构造 $(A\mid E)$，全程只作初等行变换：
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\1&-1&0&0&1&0\\1&0&-1&0&0&1\end{array}\right)
\xrightarrow{\substack{r_2-r_1\\r_3-r_1}}
\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&-2&-1&-1&1&0\\0&-1&-2&-1&0&1\end{array}\right).$$
交换 $r_2\leftrightarrow r_3$：
$$\xrightarrow{r_2\leftrightarrow r_3}
\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&-1&-2&-1&0&1\\0&-2&-1&-1&1&0\end{array}\right)
\xrightarrow{r_3-2r_2}
\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&-1&-2&-1&0&1\\0&0&3&1&1&-2\end{array}\right).$$
第 3 行除以 3，再回代消去上方元素：
$$\xrightarrow{\frac13 r_3}
\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&-1&-2&-1&0&1\\0&0&1&\frac13&\frac13&-\frac23\end{array}\right)
\xrightarrow{r_2+2r_3,\ r_1-r_3}
\left(\begin{array}{ccc|ccc}1&1&0&\frac23&-\frac13&\frac23\\0&-1&0&-\frac13&\frac23&-\frac13\\0&0&1&\frac13&\frac13&-\frac23\end{array}\right).$$
作 $-r_2$ 后，再作 $r_1-r_2$：
$$\to\left(\begin{array}{ccc|ccc}1&0&0&\frac13&\frac13&\frac13\\0&1&0&\frac13&-\frac23&\frac13\\0&0&1&\frac13&\frac13&-\frac23\end{array}\right).$$
故
$$A^{-1}=\frac13\begin{pmatrix}1&1&1\\1&-2&1\\1&1&-2\end{pmatrix}.$$
验算：$A\cdot\frac13\begin{pmatrix}1&1&1\\1&-2&1\\1&1&-2\end{pmatrix}=E$。`,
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
      explain: String.raw`把向量按列竖排拼成矩阵 $(\alpha_1,\alpha_2,\alpha_3,\alpha_4)$，只作初等行变换化行最简形：
$$\begin{pmatrix}1&0&3&-1\\0&3&3&1\\2&1&7&2\\0&0&0&-4\end{pmatrix}
\xrightarrow{r_3-2r_1}
\begin{pmatrix}1&0&3&-1\\0&3&3&1\\0&1&1&4\\0&0&0&-4\end{pmatrix}
\xrightarrow{r_2\leftrightarrow r_3}
\begin{pmatrix}1&0&3&-1\\0&1&1&4\\0&3&3&1\\0&0&0&-4\end{pmatrix}$$
$$\xrightarrow{r_3-3r_2}
\begin{pmatrix}1&0&3&-1\\0&1&1&4\\0&0&0&-11\\0&0&0&-4\end{pmatrix}
\to\begin{pmatrix}1&0&3&0\\0&1&1&0\\0&0&0&1\\0&0&0&0\end{pmatrix}.$$
主元位于第 1、2、4 列，故 $R(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=3$，一个极大线性无关组为 $\alpha_1,\alpha_2,\alpha_4$。第 3 列对应行最简形元素 $(3,1,0,0)^T$，故
$$\alpha_3=3\alpha_1+\alpha_2.$$
验算：$3\alpha_1+\alpha_2=(3,0,6,0)^T+(0,3,1,0)^T=(3,3,7,0)^T=\alpha_3$。`,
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
      explain: String.raw`对增广矩阵 $\overline{A}=(A\mid b)$ 只作初等行变换：
$$\overline{A}=\left(\begin{array}{ccc|c}-2&1&-1&-2\\1&-2&2&k\\1&1&-1&k^2\end{array}\right)
\xrightarrow{r_1\leftrightarrow r_3}
\left(\begin{array}{ccc|c}1&1&-1&k^2\\1&-2&2&k\\-2&1&-1&-2\end{array}\right)$$
$$\xrightarrow{\substack{r_2-r_1\\r_3+2r_1}}
\left(\begin{array}{ccc|c}1&1&-1&k^2\\0&-3&3&k-k^2\\0&3&-3&2k^2-2\end{array}\right)
\xrightarrow{r_3+r_2}
\left(\begin{array}{ccc|c}1&1&-1&k^2\\0&-3&3&k-k^2\\0&0&0&k^2+k-2\end{array}\right).$$
有解 $\iff R(A)=R(\overline{A})\iff$ 最后一行常数项为 $0$：
$$k^2+k-2=(k-1)(k+2)=0\implies k=1\ \text{或}\ k=-2.$$
**当 $k=1$ 时**：代入行阶梯形并继续化行最简形，
$$\left(\begin{array}{ccc|c}1&1&-1&1\\0&-3&3&0\\0&0&0&0\end{array}\right)\to\left(\begin{array}{ccc|c}1&0&0&1\\0&1&-1&0\\0&0&0&0\end{array}\right),$$
即 $x_1=1,\ x_2=x_3$。令自由变量 $x_3=0$ 得特解 $(1,0,0)^T$，齐次基础解系 $(0,1,1)^T$，通解
$$x=\begin{pmatrix}1\\0\\0\end{pmatrix}+k_1\begin{pmatrix}0\\1\\1\end{pmatrix}\quad(k_1\in\mathbb{R}).$$
**当 $k=-2$ 时**：$k^2=4,\ k-k^2=-6$，行阶梯形为
$$\left(\begin{array}{ccc|c}1&1&-1&4\\0&-3&3&-6\\0&0&0&0\end{array}\right)\to\left(\begin{array}{ccc|c}1&0&0&2\\0&1&-1&2\\0&0&0&0\end{array}\right),$$
即 $x_1=2,\ x_2=2+x_3$。令 $x_3=0$ 得特解 $(2,2,0)^T$，通解
$$x=\begin{pmatrix}2\\2\\0\end{pmatrix}+k_1\begin{pmatrix}0\\1\\1\end{pmatrix}\quad(k_1\in\mathbb{R}).$$
综上：$k=1$ 或 $k=-2$ 时方程组有无穷多解，通解如上（$k_1$ 为任意常数）。`,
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
      explain: String.raw`写出增广矩阵 $\overline{A}$，只作初等行变换：
$$\overline{A}=\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\3&1&2&1&-3&-2\\0&2&1&2&6&23\end{array}\right)
\xrightarrow{r_2-3r_1}
\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\0&-2&-1&-2&-6&-23\\0&2&1&2&6&23\end{array}\right)$$
$$\xrightarrow{r_3+r_2}
\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\0&-2&-1&-2&-6&-23\\0&0&0&0&0&0\end{array}\right).$$
继续化为行最简形（第 2 行除以 $-2$，再消去第 1 行中 $x_2$ 的系数）：
$$\to\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\0&1&\frac12&1&3&\frac{23}{2}\\0&0&0&0&0&0\end{array}\right)
\to\left(\begin{array}{ccccc|c}1&0&\frac12&0&-2&-\frac92\\0&1&\frac12&1&3&\frac{23}{2}\\0&0&0&0&0&0\end{array}\right).$$
$R(A)=R(\overline{A})=2$，未知数个数 $n=5$，基础解系含 $5-2=3$ 个向量，取自由变量 $x_3,x_4,x_5$。
令 $x_3=x_4=x_5=0$，得特解
$$\eta_0=\left(-\frac92,\ \frac{23}{2},\ 0,\ 0,\ 0\right)^T.$$
令常数项为 $0$，自由变量分别取 $(1,0,0),(0,1,0),(0,0,1)$，得基础解系
$$\xi_1=\left(-\frac12,-\frac12,1,0,0\right)^T,\quad
\xi_2=(0,-1,0,1,0)^T,\quad
\xi_3=(2,-3,0,0,1)^T.$$
故通解为
$$x=\begin{pmatrix}-\frac92\\ \frac{23}{2}\\0\\0\\0\end{pmatrix}+k_1\begin{pmatrix}-\frac12\\-\frac12\\1\\0\\0\end{pmatrix}+k_2\begin{pmatrix}0\\-1\\0\\1\\0\end{pmatrix}+k_3\begin{pmatrix}2\\-3\\0\\0\\1\end{pmatrix}\quad(k_1,k_2,k_3\in\mathbb{R}).$$
验算：将 $\eta_0$ 代回原方程三式分别得 $7,-2,23$；$\xi_1,\xi_2,\xi_3$ 代回齐次组均得 $0$。（也可取 $x_2,x_4,x_5$ 为自由变量，得到无分数的等价通解。）`,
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
      explain: String.raw`特征多项式：
$$|\lambda E-A|=\begin{vmatrix}\lambda-3&-1\\-5&\lambda+1\end{vmatrix}=(\lambda-3)(\lambda+1)-5=\lambda^2-2\lambda-8=(\lambda-4)(\lambda+2),$$
故特征值为 $\lambda_1=4,\ \lambda_2=-2$。
当 $\lambda_1=4$ 时，解 $(4E-A)x=0$：
$$4E-A=\begin{pmatrix}1&-1\\-5&5\end{pmatrix}\to\begin{pmatrix}1&-1\\0&0\end{pmatrix},$$
基础解系 $\xi_1=(1,1)^T$，对应全部特征向量为 $k_1(1,1)^T\ (k_1\neq0)$。
当 $\lambda_2=-2$ 时，解 $(-2E-A)x=0$：
$$-2E-A=\begin{pmatrix}-5&-1\\-5&-1\end{pmatrix}\to\begin{pmatrix}1&1\\0&0\end{pmatrix},$$
基础解系 $\xi_2=(1,-5)^T$，对应全部特征向量为 $k_2(1,-5)^T\ (k_2\neq0)$。
因为 2 阶方阵 $A$ 有两个互不相同的特征值 $4,-2$，所以 $A$ 可以相似对角化。取
$$P=\begin{pmatrix}1&1\\1&-5\end{pmatrix},\qquad P^{-1}AP=\begin{pmatrix}4&0\\0&-2\end{pmatrix}.$$
验算：$\mathrm{tr}(A)=3+(-1)=2=4+(-2)$，$|A|=3\times(-1)-5=-8=4\times(-2)$。`,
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
      explain: String.raw`(1) 平方项系数放对角元，交叉项系数 $4$ 除以 $2$ 后对称放在 $(2,3)$ 与 $(3,2)$ 位置：
$$A=\begin{pmatrix}2&0&0\\0&1&2\\0&2&4\end{pmatrix}.$$
(2) 求特征值：
$$|\lambda E-A|=\begin{vmatrix}\lambda-2&0&0\\0&\lambda-1&-2\\0&-2&\lambda-4\end{vmatrix}=(\lambda-2)[(\lambda-1)(\lambda-4)-4]=\lambda(\lambda-2)(\lambda-5),$$
故 $\lambda_1=0,\ \lambda_2=2,\ \lambda_3=5$。
求对应特征向量：
- 对 $\lambda_1=0$，解 $(-A)x=0$，得 $\xi_1=(0,-2,1)^T$；
- 对 $\lambda_2=2$，解 $(2E-A)x=0$，得 $\xi_2=(1,0,0)^T$；
- 对 $\lambda_3=5$，解 $(5E-A)x=0$，得 $\xi_3=(0,1,2)^T$。
三个特征值互不相同，特征向量已两两正交（可直接验算内积为 $0$）。单位化得
$$\eta_1=\left(0,-\frac2{\sqrt5},\frac1{\sqrt5}\right)^T,\quad \eta_2=(1,0,0)^T,\quad \eta_3=\left(0,\frac1{\sqrt5},\frac2{\sqrt5}\right)^T.$$
按列拼成正交矩阵
$$Q=\begin{pmatrix}0&1&0\\-\frac2{\sqrt5}&0&\frac1{\sqrt5}\\\frac1{\sqrt5}&0&\frac2{\sqrt5}\end{pmatrix}.$$
作正交变换 $x=Qy$，即
$$\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}0&1&0\\-\frac2{\sqrt5}&0&\frac1{\sqrt5}\\\frac1{\sqrt5}&0&\frac2{\sqrt5}\end{pmatrix}\begin{pmatrix}y_1\\y_2\\y_3\end{pmatrix},$$
二次型化为标准形
$$f=0\cdot y_1^2+2y_2^2+5y_3^2=2y_2^2+5y_3^2.$$
其中 $Q$ 的第 1、2、3 列分别对应 $\lambda_1=0,\lambda_2=2,\lambda_3=5$，切勿错位。`,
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
      explain: String.raw`二次型矩阵（交叉项系数除以 2）：
$$A=\begin{pmatrix}1&-2&2\\-2&4&-4\\2&-4&4\end{pmatrix}.$$
特征多项式：
$$|\lambda E-A|=\begin{vmatrix}\lambda-1&2&-2\\2&\lambda-4&4\\-2&4&\lambda-4\end{vmatrix}=\lambda^2(\lambda-9),$$
故 $\lambda_1=\lambda_2=0,\ \lambda_3=9$。
对二重根 $\lambda=0$，解 $-Ax=0$，得两个线性无关特征向量
$$\xi_1=(2,1,0)^T,\qquad \xi_2=(-2,0,1)^T.$$
二者内积 $[\xi_1,\xi_2]=-4\neq0$，必须施密特正交化：
$$\beta_1=\xi_1=(2,1,0)^T,\qquad
\beta_2=\xi_2-\frac{[\xi_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1=(-2,0,1)^T+\frac45(2,1,0)^T=\left(-\frac25,\frac45,1\right)^T.$$
同向放大 5 倍取整数向量 $\beta_2=(-2,4,5)^T$（不改变正交性）。
对 $\lambda_3=9$，解 $(9E-A)x=0$，得特征向量 $\xi_3=(1,-2,2)^T$（与 $\beta_1,\beta_2$ 自动正交）。
单位化：
$$\eta_1=\left(\frac2{\sqrt5},\frac1{\sqrt5},0\right)^T,\quad
\eta_2=\left(-\frac2{3\sqrt5},\frac4{3\sqrt5},\frac5{3\sqrt5}\right)^T,\quad
\eta_3=\left(\frac13,-\frac23,\frac23\right)^T.$$
按列拼出正交矩阵
$$Q=\begin{pmatrix}\frac2{\sqrt5}&-\frac2{3\sqrt5}&\frac13\\ \frac1{\sqrt5}&\frac4{3\sqrt5}&-\frac23\\ 0&\frac5{3\sqrt5}&\frac23\end{pmatrix}.$$
作正交变换 $x=Qy$，二次型化为标准形
$$f=0\cdot y_1^2+0\cdot y_2^2+9y_3^2=9y_3^2.$$
注意：$\lambda=0$ 为重根，若不做施密特正交化直接拼 $Q$，则 $Q^TQ\neq E$，会扣 3~5 分！`,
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
      explain: String.raw`**证明**：设数 $k_1,k_2,k_3$ 使
$$k_1\beta_1+k_2\beta_2+k_3\beta_3=0.$$
代入 $\beta_i$ 并按 $\alpha_1,\alpha_2,\alpha_3$ 合并同类项：
$$k_1(\alpha_1-2\alpha_2)+k_2(\alpha_2-2\alpha_3)+k_3(\alpha_3-2\alpha_1)=0,$$
即
$$(k_1-2k_3)\alpha_1+(-2k_1+k_2)\alpha_2+(-2k_2+k_3)\alpha_3=0.$$
因为 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，所以各系数必须全为 $0$：
$$\begin{cases}k_1-2k_3=0,\\ -2k_1+k_2=0,\\ -2k_2+k_3=0.\end{cases}$$
其系数行列式
$$|C|=\begin{vmatrix}1&0&-2\\-2&1&0\\0&-2&1\end{vmatrix}=1\cdot(1\cdot1-0\cdot(-2))-0+(-2)\cdot((-2)\cdot(-2)-1\cdot0)=1-8=-7\neq0.$$
由克拉默法则（或齐次方程组只有零解），该齐次方程组仅有零解 $k_1=k_2=k_3=0$。因此按定义，$\beta_1,\beta_2,\beta_3$ 线性无关。证毕。`,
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
      explain: String.raw`**证明**：
(1) 先证 $H$ 是对称矩阵。注意 $x^Tx$ 是一个数，$xx^T$ 是 $n$ 阶矩阵，且 $(xx^T)^T=(x^T)^Tx^T=xx^T$。于是
$$H^T=(E-2xx^T)^T=E^T-2(xx^T)^T=E-2xx^T=H,$$
故 $H$ 是对称矩阵。
(2) 再证 $HH^T=E$。由 $H^T=H$ 得 $HH^T=H^2$，展开：
$$H^2=(E-2xx^T)(E-2xx^T)=E-4xx^T+4xx^Txx^T.$$
利用矩阵乘法结合律与已知条件 $x^Tx=1$（数）：
$$xx^Txx^T=x(x^Tx)x^T=x\cdot1\cdot x^T=xx^T.$$
因此
$$H^2=E-4xx^T+4xx^T=E.$$
故 $HH^T=E$，即 $H$ 是正交矩阵。证毕。`,
      rubric: [
        String.raw`利用转置性质证明 H^T=H，得出 H 对称（5分）`,
        String.raw`由 H^T=H 得 HH^T=H^2 并展开（2分）`,
        String.raw`利用 x^Tx=1 化简 xx^Txx^T=xx^T（2分）`,
        String.raw`合并得 H^2=E，从而 HH^T=E（1分）`
      ]
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
