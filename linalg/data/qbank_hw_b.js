/* ============================================================
   data/qbank_hw_b.js — 作业题库（后 6 次目录编号：第六次 ~ 第一次作业）
   对应目录：试题/07_第六次作业 ... 试题/12_第一次作业
   注：所有含公式字符串均使用 String.raw 模板，避免 LaTeX 反斜杠被转义
   ============================================================ */
(function (g) {
  'use strict';
  var groups = g.LINALG_QBANK_GROUPS = g.LINALG_QBANK_GROUPS || [];

  /* ==========================================================
     第六次作业（试题/07_第六次作业答案（互评参考））
     教材第 4 章 习题 4.1~4.2
     ========================================================== */
  groups.push({
    id: 'hw-06',
    category: 'homework',
    title: '第六次作业（第 4 章 习题 4.1~4.2）',
    shortTitle: '第六次作业',
    source: '试题/07_第六次作业答案（互评参考）',
    note: '对应教材第 4 章习题 4.1（判断 10 小题）与习题 4.2 第 1 题（4 个方程组）、第 3 题（含参数 a,b 讨论），按教材题号拆为 3 项。',
    items: [
      {
        id: 'hw-06-4-1',
        no: '习题 4.1',
        type: 'judge',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由（共 10 小题）：
（1）用高斯消元法解线性方程组时，对增广矩阵的初等变换，仅限于行及交换两列的变换；
（2）无论是齐次还是非齐次线性方程组，只要系数矩阵的秩等于未知量的个数，就一定有唯一解；
（3）若方程组系数矩阵的秩等于方程的个数，则方程组有解；
（4）若方程组系数矩阵的秩小于方程的个数，则方程组有无穷多解；
（5）非齐次线性方程组有唯一解时，方程的个数必等于未知量的个数；
（6）$n$ 个方程 $n$ 个未知量的线性方程组有唯一解的充要条件是方程组的系数矩阵满秩；
（7）若齐次线性方程组系数矩阵的列数大于行数，则该方程组有非零解；
（8）3 个方程 4 个未知量的线性方程组有无穷多解；
（9）两个同解的线性方程组的系数矩阵有相同的秩；
（10）两个皆为 3 个方程 4 个未知量的方程组，若它们的系数矩阵有相同的秩，则两个方程组同解。`,
        options: [],
        answer: String.raw`（1）正确；（2）错误；（3）正确；（4）错误；（5）错误；（6）正确；（7）正确；（8）错误；（9）正确；（10）错误。`,
        explain: String.raw`（1）正确。对增广矩阵作行变换以及交换两列的变换，得到的新方程组与原方程组同解（交换未知量列只相当于重新排列未知量次序）。
（2）错误。对非齐次方程组 $Ax=b$，$r(A)=n$ 不能推出 $r(\overline{A})=r(A)$，方程组可能无解；只有齐次方程组 $Ax=0$ 在 $r(A)=n$ 时才必只有零解。
（3）正确。设方程个数为 $m$，则 $r(A)=m$。又 $r(A)\le r(\overline{A})\le m$，故 $r(\overline{A})=m=r(A)$，方程组有解。
（4）错误。$r(A)$ 小于方程个数 $m$ 不能确定 $r(\overline{A})$ 是否等于 $r(A)$，非齐次方程组可能无解；即使有解，解的个数也要看 $r(A)$ 与未知量个数 $n$ 的关系，$r(A)\lt n$ 才有无穷多解。
（5）错误。非齐次方程组有唯一解的条件是 $r(A)=r(\overline{A})=n$（$n$ 为未知量个数），并不是方程个数必须等于未知量个数。
（6）正确。$n$ 元 $n$ 个方程的线性方程组有唯一解 $\iff r(A)=n \iff |A|\ne 0 \iff$ 系数矩阵满秩。
（7）正确。设 $A_{m\times n}$，列数 $n\gt m$。因 $r(A)\le m\lt n$，即 $r(A)\lt n$，故齐次方程组 $Ax=0$ 有非零解。
（8）错误。齐次情形（3 个方程 4 个未知量）必有无穷多解，但非齐次情形还要求 $r(A)=r(\overline{A})$，否则可能无解。
（9）正确。两方程组同解（无解除外）时，增广矩阵经行变换化出的行最简形相同（零行个数可能不同），故系数矩阵与增广矩阵都有相同的秩。
（10）错误。系数矩阵同秩不能保证增广矩阵同秩，可能有一个无解；即使两者增广矩阵也同秩，行最简形仍未必相同，故未必同解。`
      },
      {
        id: 'hw-06-4-2-1',
        no: '习题 4.2 第 1 题',
        type: 'calc',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`用高斯消元法解下列线性方程组：
（1）$\begin{cases} 2x_1-x_2+3x_3=3,\\ 3x_1+x_2-5x_3=0,\\ 4x_1-x_2+x_3=3,\\ x_1+3x_2-13x_3=-6; \end{cases}$
（2）$\begin{cases} x_1+x_2+x_3=1,\\ x_1+2x_2-5x_3=2,\\ 2x_1+3x_2-4x_3=5; \end{cases}$
（3）$\begin{cases} x_1-2x_2+3x_3-4x_4=4,\\ x_2-x_3+x_4=-3,\\ x_1+3x_2-3x_4=1,\\ -7x_2+3x_3+x_4=-3; \end{cases}$
（4）$\begin{cases} 2x_1-4x_2+2x_3+7x_4=0,\\ 3x_1-6x_2+4x_3+3x_4=0,\\ 5x_1-10x_2+4x_3+25x_4=0. \end{cases}$`,
        options: [],
        answer: String.raw`（1）唯一解 $x_1=1,\ x_2=2,\ x_3=1$；
（2）无解；
（3）无穷多解，通解 $x_1=-8,\ x_2=3+k,\ x_3=6+2k,\ x_4=k$（$k$ 为任意常数）；
（4）无穷多解，通解 $x_1=2k_1-11k_2,\ x_2=k_1,\ x_3=\frac{15}{2}k_2,\ x_4=k_2$（$k_1,k_2$ 为任意常数）。`,
        explain: String.raw`（1）增广矩阵行变换：
$$\left(\begin{array}{ccc|c} 2 & -1 & 3 & 3 \\ 3 & 1 & -5 & 0 \\ 4 & -1 & 1 & 3 \\ 1 & 3 & -13 & -6 \end{array}\right)\xrightarrow{r_1\leftrightarrow r_4}\left(\begin{array}{ccc|c} 1 & 3 & -13 & -6 \\ 3 & 1 & -5 & 0 \\ 4 & -1 & 1 & 3 \\ 2 & -1 & 3 & 3 \end{array}\right)\xrightarrow[r_3-4r_1,\ r_4-2r_1]{r_2-3r_1}\left(\begin{array}{ccc|c} 1 & 3 & -13 & -6 \\ 0 & -8 & 34 & 18 \\ 0 & -13 & 53 & 27 \\ 0 & -7 & 29 & 15 \end{array}\right)$$
$$\xrightarrow{r_2\leftarrow r_2-r_4}\left(\begin{array}{ccc|c} 1 & 3 & -13 & -6 \\ 0 & -1 & 5 & 3 \\ 0 & -13 & 53 & 27 \\ 0 & -7 & 29 & 15 \end{array}\right)\xrightarrow[r_4-7r_2]{r_3-13r_2}\left(\begin{array}{ccc|c} 1 & 3 & -13 & -6 \\ 0 & -1 & 5 & 3 \\ 0 & 0 & -12 & -12 \\ 0 & 0 & -6 & -6 \end{array}\right)\xrightarrow[r_4-\frac{1}{2}r_3]{r_3\div(-12)}\left(\begin{array}{ccc|c} 1 & 3 & -13 & -6 \\ 0 & -1 & 5 & 3 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right).$$
$r(A)=r(\overline{A})=3=n$，有唯一解。回代：$x_3=1$；$-x_2+5=3\Rightarrow x_2=2$；$x_1+6-13=-6\Rightarrow x_1=1$。故解为 $(1,2,1)^T$。
（2）$\overline{A}\xrightarrow{r_2-r_1,\ r_3-2r_1}\left(\begin{array}{ccc|c}1&1&1&1\\0&1&-6&1\\0&1&-6&3\end{array}\right)\xrightarrow{r_3-r_2}\left(\begin{array}{ccc|c}1&1&1&1\\0&1&-6&1\\0&0&0&2\end{array}\right)$。$r(A)=2\ne r(\overline{A})=3$，故无解。
（3）增广矩阵：
$$\overline{A}=\left(\begin{array}{cccc|c}1&-2&3&-4&4\\0&1&-1&1&-3\\1&3&0&-3&1\\0&-7&3&1&-3\end{array}\right)\xrightarrow{r_3-r_1,\ r_4+7r_2}\left(\begin{array}{cccc|c}1&-2&3&-4&4\\0&1&-1&1&-3\\0&5&-3&1&-3\\0&0&-4&8&-24\end{array}\right)\xrightarrow{r_3-5r_2}\left(\begin{array}{cccc|c}1&-2&3&-4&4\\0&1&-1&1&-3\\0&0&2&-4&12\\0&0&-4&8&-24\end{array}\right)\xrightarrow{r_4+2r_3}\left(\begin{array}{cccc|c}1&-2&3&-4&4\\0&1&-1&1&-3\\0&0&2&-4&12\\0&0&0&0&0\end{array}\right).$$
$r(A)=r(\overline{A})=3\lt 4$，有无穷多解。化简得同解方程组 $x_1=-8,\ x_2=3+x_4,\ x_3=6+2x_4$。令自由变量 $x_4=k$，通解为 $(-8,\ 3+k,\ 6+2k,\ k)^T$（$k$ 为任意常数）。
（4）齐次方程组只对系数矩阵作行变换：
$$A=\left(\begin{array}{cccc}2&-4&2&7\\3&-6&4&3\\5&-10&4&25\end{array}\right)\xrightarrow{r_2+r_1,\ r_1\leftrightarrow r_2,\ r_2-2r_1,\ r_3-5r_1}\left(\begin{array}{cccc}1&-2&2&-4\\0&0&-2&15\\0&0&-6&45\end{array}\right)\xrightarrow{r_3-3r_2,\ r_1+r_2,\ r_2\div(-2)}\left(\begin{array}{cccc}1&-2&0&11\\0&0&1&-\frac{15}{2}\\0&0&0&0\end{array}\right).$$
$r(A)=2\lt 4$，有非零解。同解方程组 $x_1=2x_2-11x_4,\ x_3=\frac{15}{2}x_4$。取 $x_2=k_1,\ x_4=k_2$，得通解 $(2k_1-11k_2,\ k_1,\ \frac{15}{2}k_2,\ k_2)^T$（$k_1,k_2$ 为任意常数）。`
      },
      {
        id: 'hw-06-4-2-3',
        no: '习题 4.2 第 3 题',
        type: 'calc',
        chapter: 'ch04',
        points: 0,
        stem: String.raw`当 $a,b$ 取何值时，线性方程组
$$\begin{cases}x_1+x_2+x_3+x_4=0,\\ x_2+2x_3+2x_4=1,\\ -x_2+(a-3)x_3-2x_4=b,\\ 3x_1+2x_2+x_3+ax_4=-1\end{cases}$$
无解？有唯一解？有无穷多解？在有解的情况下求出它的全部解。`,
        options: [],
        answer: String.raw`当 $a=1$ 且 $b\ne -1$ 时无解；
当 $a=1$ 且 $b=-1$ 时有无穷多解，全部解为 $x=(-1+k_1+k_2,\ 1-2k_1-2k_2,\ k_1,\ k_2)^T$（$k_1,k_2$ 为任意常数）；
当 $a\ne 1$ 时有唯一解，$x_1=\frac{b-a+2}{a-1},\ x_2=\frac{a-2b-3}{a-1},\ x_3=\frac{b+1}{a-1},\ x_4=0$。`,
        explain: String.raw`对增广矩阵作行初等变换：
$$\tilde{A}=\left(\begin{array}{cccc|c}1&1&1&1&0\\0&1&2&2&1\\0&-1&a-3&-2&b\\3&2&1&a&-1\end{array}\right)\xrightarrow{r_3+r_2,\ r_4-3r_1+r_2}\left(\begin{array}{cccc|c}1&1&1&1&0\\0&1&2&2&1\\0&0&a-1&0&b+1\\0&0&0&a-1&0\end{array}\right)=B.$$
其中 $r_4$ 的变换为：先 $r_4-3r_1$ 得 $[0,-1,-2,a-3,-1]$，再 $r_4+r_2$ 得 $[0,0,0,a-1,0]$。
① 当 $a=1$ 且 $b\ne -1$ 时，第三行为 $(0,0,0,0\mid b+1)$（$b+1\ne 0$），$r(A)=2\lt r(\overline{A})=3$，方程组无解。
② 当 $a=1$ 且 $b=-1$ 时，第三、四行全为零，$r(A)=r(\overline{A})=2\lt 4$，有无穷多解。$B$ 化为
$$\left(\begin{array}{cccc|c}1&1&1&1&0\\0&1&2&2&1\\0&0&0&0&0\\0&0&0&0&0\end{array}\right)\xrightarrow{r_1-r_2}\left(\begin{array}{cccc|c}1&0&-1&-1&-1\\0&1&2&2&1\\0&0&0&0&0\\0&0&0&0&0\end{array}\right),$$
故 $x_1=-1+x_3+x_4,\ x_2=1-2x_3-2x_4$。令 $x_3=k_1,\ x_4=k_2$，得全部解 $(-1+k_1+k_2,\ 1-2k_1-2k_2,\ k_1,\ k_2)^T$（$k_1,k_2$ 为任意常数）。
③ 当 $a\ne 1$ 时，$a-1\ne 0$，$r(A)=r(\overline{A})=4=n$，有唯一解。对 $B$ 继续行变换：
$$\xrightarrow{r_3\div(a-1),\ r_4\div(a-1)}\left(\begin{array}{cccc|c}1&1&1&1&0\\0&1&2&2&1\\0&0&1&0&\frac{b+1}{a-1}\\0&0&0&1&0\end{array}\right)\xrightarrow{r_2-2r_3,\ r_1-r_2,\ \dots}\left(\begin{array}{cccc|c}1&0&0&0&\frac{b-a+2}{a-1}\\0&1&0&0&\frac{a-2b-3}{a-1}\\0&0&1&0&\frac{b+1}{a-1}\\0&0&0&1&0\end{array}\right).$$
故唯一解为 $x_1=\frac{b-a+2}{a-1},\ x_2=\frac{a-2b-3}{a-1},\ x_3=\frac{b+1}{a-1},\ x_4=0$。`
      }
    ]
  });

  /* ==========================================================
     第五次作业（试题/08_第五次作业答案（互评参考））
     教材第 3 章 习题 3.1~3.7、3.9（原作业未含 3.8）
     ========================================================== */
  groups.push({
    id: 'hw-05',
    category: 'homework',
    title: '第五次作业（第 3 章 习题 3.1~3.9）',
    shortTitle: '第五次作业',
    source: '试题/08_第五次作业答案（互评参考）',
    note: '对应教材第 3 章习题 3.1~3.7 与 3.9（原作业未布置 3.8，故无 3.8 题；3.7 第 2 题(2) OCR 末尾漏印秩结论，已按行阶梯形补算为 $r=4$）。按教材题号拆为 19 项。',
    items: [
      {
        id: 'hw-05-3-1',
        no: '习题 3.1',
        type: 'judge',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由（共 5 小题）：
（1）线性方程组 $Ax=b$ 的解由其增广矩阵唯一确定；
（2）线性方程组的某一方程两端同乘以某一常数 $k$ 不会改变该方程组的同解性；
（3）用常数 $k$ 乘以矩阵 $A$ 的某行或某列元素即是对矩阵 $A$ 作倍法变换；
（4）对线性方程组作同解变换相当于对其增广矩阵作初等变换；
（5）对线性方程组的增广矩阵作初等变换相当于对该方程组作同解变换。`,
        options: [],
        answer: String.raw`（1）正确；（2）错误；（3）错误；（4）正确；（5）错误。`,
        explain: String.raw`（1）正确。线性方程组 $Ax=b$ 与其增广矩阵一一对应，所以解由增广矩阵唯一确定。
（2）错误。若 $k=0$，方程两端同乘 $0$ 会把该方程变成 $0=0$，相当于消去该方程，新方程组与原方程组不一定同解。
（3）错误。倍法变换定义中要求所乘常数 $k\ne 0$。
（4）正确。线性方程组的同解变换与其增广矩阵的行初等变换是一一对应的。
（5）错误。矩阵的初等变换既有行变换又有列变换；对增广矩阵作列变换，所得方程组与原方程组一般不同解。`
      },
      {
        id: 'hw-05-3-2-1',
        no: '习题 3.2 第 1 题',
        type: 'judge',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由（共 5 小题）：
（1）对单位矩阵实施初等变换得到的矩阵是初等矩阵；
（2）对初等矩阵实施一次初等变换得到的矩阵仍是初等矩阵；
（3）初等矩阵的转置是初等矩阵；
（4）初等矩阵的乘积是可逆的；
（5）初等矩阵的逆方阵仍是与原初等矩阵相同的初等矩阵。`,
        options: [],
        answer: String.raw`（1）错误；（2）错误；（3）正确；（4）正确；（5）错误。`,
        explain: String.raw`（1）错误。初等矩阵的定义是：对单位矩阵实施**一次**初等变换所得的矩阵；说“实施初等变换”未限定一次，不一定是初等矩阵。
（2）错误。对初等矩阵再作一次（或多次）初等变换，结果一般是若干个初等矩阵的乘积，未必仍是初等矩阵。
（3）正确。三类初等矩阵转置后仍为初等矩阵：$E^{\mathrm{T}}(i,j)=E(i,j)$，$E^{\mathrm{T}}(i(k))=E(i(k))$，$E^{\mathrm{T}}(j,i(k))=E(i,j(k))$。
（4）正确。初等矩阵都可逆，可逆矩阵的乘积也可逆。
（5）错误。初等矩阵的逆仍是同类型的初等矩阵，但未必与原矩阵相同：$[E(i(k))]^{-1}=E(i(1/k))$，$[E(j,i(k))]^{-1}=E(j,i(-k))$，一般不等于原矩阵。`
      },
      {
        id: 'hw-05-3-2-2',
        no: '习题 3.2 第 2 题',
        type: 'proof',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`证明：若 $k\ne 0$，则初等矩阵 $E\left(i\left(\frac{1}{k}\right)\right)$、$E(j,i(-k))$ 可逆。`,
        options: [],
        answer: String.raw`两者均可逆，且 $[E(i(1/k))]^{-1}=E(i(k))$，$[E(j,i(-k))]^{-1}=E(j,i(k))$。`,
        explain: String.raw`由行列式性质：对单位矩阵 $E$ 作倍法变换 $r_i\times\frac{1}{k}$ 得 $E(i(1/k))$，故 $|E(i(1/k))|=\frac{1}{k}|E|=\frac{1}{k}\ne 0$，可逆。
对单位矩阵 $E$ 作消法变换 $r_j+(-k)r_i$ 得 $E(j,i(-k))$，倍加变换不改变行列式，故 $|E(j,i(-k))|=|E|=1\ne 0$，可逆。
也可直接验证互逆关系：$E(i(1/k))E(i(k))=E$，$E(j,i(-k))E(j,i(k))=E$，故二者均可逆。`
      },
      {
        id: 'hw-05-3-3-1',
        no: '习题 3.3 第 1 题',
        type: 'calc',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`设对某 $3\times 4$ 矩阵 $A$ 作如下初等变换：
$$A\xrightarrow{c_1\leftrightarrow c_2}B\xrightarrow{r_2\times 6}C\xrightarrow{r_3+2r_1}D\xrightarrow{c_3+c_1}F\xrightarrow{r_1\leftrightarrow r_3}M.$$
试将矩阵 $M$ 表示成矩阵 $A$ 与初等矩阵的乘积形式。`,
        options: [],
        answer: String.raw`$$M=E(1,3)\,E(3,1(2))\,E(2(6))\,A\,E(1,2)\,E^{\mathrm{T}}(3,1(1)).$$`,
        explain: String.raw`按“左行右列，先做贴着 $A$”逐次翻译：
$A\xrightarrow{c_1\leftrightarrow c_2}B\iff B=AE(1,2)$；
$B\xrightarrow{r_2\times 6}C\iff C=E(2(6))B$；
$C\xrightarrow{r_3+2r_1}D\iff D=E(3,1(2))C$；
$D\xrightarrow{c_3+c_1}F\iff F=DE^{\mathrm{T}}(3,1(1))$；
$F\xrightarrow{r_1\leftrightarrow r_3}M\iff M=E(1,3)F$。
依次代入得
$$M=E(1,3)E(3,1(2))E(2(6))A\,E(1,2)E^{\mathrm{T}}(3,1(1)).$$
注意两次列变换都右乘在 $A$ 的右侧，且先做的 $E(1,2)$ 在左、后做的 $E^{\mathrm{T}}(3,1(1))$ 在右；三次行变换都左乘在左侧，后做的乘在最左。`
      },
      {
        id: 'hw-05-3-3-2',
        no: '习题 3.3 第 2 题',
        type: 'calc',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`设对某三阶方阵 $A$ 实施以下行初等变换化为单位矩阵 $E$：
$$A\xrightarrow{r_2+(-2)r_1}B\xrightarrow{r_2\leftrightarrow r_3}E.$$
求方阵 $A$。`,
        options: [],
        answer: String.raw`$$A=\begin{pmatrix}1&0&0\\2&0&1\\0&1&0\end{pmatrix}.$$`,
        explain: String.raw`由“左行右列”得 $B=E(2,1(-2))A$，$E=E(2,3)B=E(2,3)E(2,1(-2))A$，故
$$A=E(2,1(-2))^{-1}E(2,3)^{-1}=E(2,1(2))E(2,3).$$
计算：
$$A=\begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix}=\begin{pmatrix}1&0&0\\2&0&1\\0&1&0\end{pmatrix}.$$
验算：对 $A$ 作 $r_2-2r_1$ 得 $\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix}$，再交换第 2、3 行恰得 $E$。`
      },
      {
        id: 'hw-05-3-3-3',
        no: '习题 3.3 第 3 题',
        type: 'single',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`设 $A$ 是三阶方阵，将 $A$ 的第 1 列与第 2 列交换得 $B$，再把 $B$ 的第 2 列加到第 3 列得 $C$，则满足 $AQ=C$ 的矩阵 $Q$ 为（ ）。`,
        options: [
          String.raw`$\begin{pmatrix}0&1&0\\1&0&0\\1&0&1\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}0&1&0\\1&0&1\\0&0&1\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}0&1&0\\1&0&0\\0&1&1\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}0&1&1\\1&0&0\\0&0&1\end{pmatrix}$`
        ],
        answer: 'D',
        explain: String.raw`按“左行右列”：交换第 1、2 列得 $B=AQ_1$，其中 $Q_1=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}$；再把第 2 列加到第 3 列得 $C=BQ_2$，其中 $Q_2=\begin{pmatrix}1&0&0\\0&1&1\\0&0&1\end{pmatrix}$。
故 $Q=Q_1Q_2=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&0&0\\0&1&1\\0&0&1\end{pmatrix}=\begin{pmatrix}0&1&1\\1&0&0\\0&0&1\end{pmatrix}$，选 D。
秒杀验算：令 $A=E$，则 $Q$ 就是 $E$ 依次作 $c_1\leftrightarrow c_2$、$c_3+c_2$ 的结果，正好为 D。`
      },
      {
        id: 'hw-05-3-4-1',
        no: '习题 3.4 第 1 题',
        type: 'judge',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由（共 5 小题）：
（1）任一方阵都能够用行初等变换化为单位矩阵；
（2）任一可逆矩阵都等于若干初等矩阵的乘积；
（3）任一矩阵若能表示为初等矩阵的乘积，则该矩阵一定可逆；
（4）对单位矩阵实施任一初等变换所得到的矩阵一定是可逆矩阵；
（5）任一可逆矩阵通过列初等变换也可化为单位矩阵。`,
        options: [],
        answer: String.raw`（1）错误；（2）正确；（3）正确；（4）正确；（5）正确。`,
        explain: String.raw`（1）错误。只有可逆矩阵才能用行初等变换化为单位矩阵；不可逆方阵行变换后必出现零行，不可能化为 $E$。
（2）正确。可逆方阵可以表示为有限个初等矩阵的乘积（由 $A^{-1}$ 可化为初等矩阵乘积，再取逆）。
（3）正确。初等矩阵均可逆，可逆矩阵的乘积仍可逆，故该矩阵可逆。
（4）正确。对单位矩阵作一次初等变换所得的矩阵就是初等矩阵，初等矩阵可逆。
（5）正确。行变换与列变换的地位对等，可逆矩阵既能用行变换化为 $E$，也能用列变换化为 $E$。`
      },
      {
        id: 'hw-05-3-4-2',
        no: '习题 3.4 第 2 题',
        type: 'calc',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`用行初等变换将可逆矩阵 $A=\begin{pmatrix}3&-1&0\\-2&1&1\\2&-1&4\end{pmatrix}$ 化为单位矩阵。`,
        options: [],
        answer: String.raw`$A$ 可经行初等变换化为 $E_3$，过程见解析。`,
        explain: String.raw`$$A=\begin{pmatrix}3&-1&0\\-2&1&1\\2&-1&4\end{pmatrix}\xrightarrow{r_1+r_2}\begin{pmatrix}1&0&1\\-2&1&1\\2&-1&4\end{pmatrix}\xrightarrow[r_3-2r_1]{r_2+2r_1}\begin{pmatrix}1&0&1\\0&1&3\\0&-1&2\end{pmatrix}$$
$$\xrightarrow{r_3+r_2}\begin{pmatrix}1&0&1\\0&1&3\\0&0&5\end{pmatrix}\xrightarrow{r_3\div 5}\begin{pmatrix}1&0&1\\0&1&3\\0&0&1\end{pmatrix}\xrightarrow[r_1-r_3]{r_2-3r_3}\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}=E_3.$$`
      },
      {
        id: 'hw-05-3-5-1',
        no: '习题 3.5 第 1(1) 题',
        type: 'calc',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`用初等变换求矩阵 $A=\begin{pmatrix}2&2&3\\1&-1&0\\-2&2&1\end{pmatrix}$ 的逆矩阵。`,
        options: [],
        answer: String.raw`$$A^{-1}=\begin{pmatrix}\frac{1}{4}&-1&-\frac{3}{4}\\\frac{1}{4}&-2&-\frac{3}{4}\\0&2&1\end{pmatrix}.$$`,
        explain: String.raw`因 $|A|=-4\ne 0$，$A$ 可逆。构造 $(A\mid E)$ 并只作初等行变换：
$$(A\mid E)=\left(\begin{array}{ccc|ccc}2&2&3&1&0&0\\1&-1&0&0&1&0\\-2&2&1&0&0&1\end{array}\right)\xrightarrow{r_1\leftrightarrow r_2}\left(\begin{array}{ccc|ccc}1&-1&0&0&1&0\\2&2&3&1&0&0\\-2&2&1&0&0&1\end{array}\right)$$
$$\xrightarrow[r_3+2r_1]{r_2-2r_1}\left(\begin{array}{ccc|ccc}1&-1&0&0&1&0\\0&4&3&1&-2&0\\0&0&1&0&2&1\end{array}\right)\xrightarrow{r_2-3r_3}\left(\begin{array}{ccc|ccc}1&-1&0&0&1&0\\0&4&0&1&-8&-3\\0&0&1&0&2&1\end{array}\right)$$
$$\xrightarrow{r_2\div 4}\left(\begin{array}{ccc|ccc}1&-1&0&0&1&0\\0&1&0&\frac{1}{4}&-2&-\frac{3}{4}\\0&0&1&0&2&1\end{array}\right)\xrightarrow{r_1+r_2}\left(\begin{array}{ccc|ccc}1&0&0&\frac{1}{4}&-1&-\frac{3}{4}\\0&1&0&\frac{1}{4}&-2&-\frac{3}{4}\\0&0&1&0&2&1\end{array}\right).$$
故 $A^{-1}=\begin{pmatrix}\frac{1}{4}&-1&-\frac{3}{4}\\\frac{1}{4}&-2&-\frac{3}{4}\\0&2&1\end{pmatrix}$。`
      },
      {
        id: 'hw-05-3-5-2',
        no: '习题 3.5 第 2 题',
        type: 'calc',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`设 $A=\begin{pmatrix}1&2&3\\2&2&1\\3&4&3\end{pmatrix}$，$B=\begin{pmatrix}3&2\\1&4\end{pmatrix}$，$C=\begin{pmatrix}1&3\\2&0\\3&1\end{pmatrix}$，求矩阵 $X$，使 $AXB=C$。`,
        options: [],
        answer: String.raw`$$X=\begin{pmatrix}\frac{3}{10}&\frac{1}{10}\\\frac{1}{5}&-\frac{3}{5}\\-\frac{1}{5}&\frac{3}{5}\end{pmatrix}.$$`,
        explain: String.raw`因 $|A|=2\ne 0$，$|B|=10\ne 0$，故 $A,B$ 可逆，且
$$A^{-1}=\begin{pmatrix}1&3&-2\\-\frac{3}{2}&-3&\frac{5}{2}\\1&1&-1\end{pmatrix},\qquad B^{-1}=\begin{pmatrix}\frac{2}{5}&-\frac{1}{5}\\-\frac{1}{10}&\frac{3}{10}\end{pmatrix}.$$
由 $AXB=C$ 得 $X=A^{-1}CB^{-1}$。先算
$$A^{-1}C=\begin{pmatrix}1&3&-2\\-\frac{3}{2}&-3&\frac{5}{2}\\1&1&-1\end{pmatrix}\begin{pmatrix}1&3\\2&0\\3&1\end{pmatrix}=\begin{pmatrix}1&1\\0&-2\\0&2\end{pmatrix},$$
再算
$$X=\begin{pmatrix}1&1\\0&-2\\0&2\end{pmatrix}\begin{pmatrix}\frac{2}{5}&-\frac{1}{5}\\-\frac{1}{10}&\frac{3}{10}\end{pmatrix}=\begin{pmatrix}\frac{3}{10}&\frac{1}{10}\\\frac{1}{5}&-\frac{3}{5}\\-\frac{1}{5}&\frac{3}{5}\end{pmatrix}.$$`
      },
      {
        id: 'hw-05-3-5-3',
        no: '习题 3.5 第 3 题',
        type: 'calc',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`已知 $A=\begin{pmatrix}1&2&-3\\3&2&-4\\2&-1&0\end{pmatrix}$，$B=\begin{pmatrix}1&-3&0\\10&2&7\\10&7&8\end{pmatrix}$，试用行初等变换求 $A^{-1}B$。`,
        options: [],
        answer: String.raw`$$A^{-1}B=\begin{pmatrix}6&4&5\\2&1&2\\3&3&3\end{pmatrix}.$$`,
        explain: String.raw`依据 $(A\mid B)\xrightarrow{\text{行初等变换}}(E\mid A^{-1}B)$：
$$(A\mid B)=\left(\begin{array}{ccc|ccc}1&2&-3&1&-3&0\\3&2&-4&10&2&7\\2&-1&0&10&7&8\end{array}\right)\xrightarrow[r_3-2r_1]{r_2-3r_1}\left(\begin{array}{ccc|ccc}1&2&-3&1&-3&0\\0&-4&5&7&11&7\\0&-5&6&8&13&8\end{array}\right)$$
$$\xrightarrow{r_2-r_3}\left(\begin{array}{ccc|ccc}1&2&-3&1&-3&0\\0&1&-1&-1&-2&-1\\0&-5&6&8&13&8\end{array}\right)\xrightarrow[r_1-2r_2]{r_3+5r_2}\left(\begin{array}{ccc|ccc}1&0&-1&3&1&2\\0&1&-1&-1&-2&-1\\0&0&1&3&3&3\end{array}\right)$$
$$\xrightarrow[r_1+r_3]{r_2+r_3}\left(\begin{array}{ccc|ccc}1&0&0&6&4&5\\0&1&0&2&1&2\\0&0&1&3&3&3\end{array}\right).$$
所以 $A^{-1}B=\begin{pmatrix}6&4&5\\2&1&2\\3&3&3\end{pmatrix}$。`
      },
      {
        id: 'hw-05-3-5-5',
        no: '习题 3.5 第 5 题',
        type: 'proof',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`设 $A$ 是 $n$ 阶可逆矩阵，将 $A$ 的第 $i$ 行和第 $j$ 行对换后得到矩阵 $B$。证明 $B$ 可逆，并求 $AB^{-1}$。`,
        options: [],
        answer: String.raw`$B$ 可逆，且 $AB^{-1}=E(i,j)$。`,
        explain: String.raw`由于 $A$ 可逆，则 $|A|\ne 0$。矩阵 $B$ 是交换 $A$ 的第 $i$ 行与第 $j$ 行所得，故 $|B|=-|A|\ne 0$，从而 $B$ 可逆。
又交换两行相当于左乘换法初等矩阵 $E(i,j)$，故 $B=E(i,j)A$。于是
$$AB^{-1}=A(E(i,j)A)^{-1}=AA^{-1}E(i,j)^{-1}=E(i,j)^{-1}=E(i,j).$$
（最后一个等号用了换法初等矩阵自逆：$E(i,j)^{-1}=E(i,j)$。）`
      },
      {
        id: 'hw-05-3-6-1',
        no: '习题 3.6 第 1 题',
        type: 'judge',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由（共 5 小题）：
（1）设 $n$ 阶方阵 $A,B$ 满足 $r(A)\gt 0$，$r(B)\gt 0$，则 $r(A+B)\gt 0$；
（2）若矩阵 $A$ 中有一个 $r$ 阶子式不等于零，则 $r(A)\ge r$；
（3）若矩阵 $A$ 中有一个 $r+1$ 阶子式为零，则 $r(A)\lt r+1$；
（4）若矩阵 $A$ 的所有 $r+1$ 阶子式等于零，则 $r(A)\le r$；
（5）对于 $n$ 阶方阵 $A$，若 $A$ 为满秩矩阵，则 $r(A)=n$。`,
        options: [],
        answer: String.raw`（1）错误；（2）正确；（3）错误；（4）正确；（5）正确。`,
        explain: String.raw`（1）错误。取 $A\ne O$，$B=-A$，则 $r(A)\gt 0$，$r(B)=r(-A)=r(A)\gt 0$，但 $A+B=O$，$r(A+B)=0$。
（2）正确。$A$ 中存在一个 $r$ 阶非零子式，说明 $A$ 中非零子式的最高阶数至少为 $r$，即 $r(A)\ge r$。
（3）错误。仅有一个 $r+1$ 阶子式为零，不能说明所有 $r+1$ 阶子式都为零，也不能说明其他阶子式的情况，因此得不出 $r(A)\lt r+1$。
（4）正确。所有 $r+1$ 阶子式全为零时，由行列式展开可知所有阶数大于或等于 $r+1$ 的子式均为零，故非零子式的最高阶数至多为 $r$，即 $r(A)\le r$。
（5）正确。$n$ 阶方阵满秩 $\iff |A|\ne 0 \iff r(A)=n$。`
      },
      {
        id: 'hw-05-3-6-2',
        no: '习题 3.6 第 2 题',
        type: 'calc',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`求下列矩阵的秩：
（1）$A=\begin{pmatrix}1&2&3\\4&5&6\\2&1&0\end{pmatrix}$；
（2）$B=\begin{pmatrix}2&1&0&0\\0&1&0&3\\0&0&0&0\end{pmatrix}$。`,
        options: [],
        answer: String.raw`（1）$r(A)=2$；（2）$r(B)=2$。`,
        explain: String.raw`（1）$A$ 的最高阶子式为三阶行列式：
$$|A|=\begin{vmatrix}1&2&3\\4&5&6\\2&1&0\end{vmatrix}\xrightarrow{r_2-4r_1,\ r_3-2r_1}\begin{vmatrix}1&2&3\\0&-3&-6\\0&-3&-6\end{vmatrix}=0,$$
而二阶子式 $\begin{vmatrix}1&2\\4&5\end{vmatrix}=-3\ne 0$，所以 $r(A)=2$。
（2）$B$ 已是行阶梯形矩阵，非零行有 2 行，故 $r(B)=2$。`
      },
      {
        id: 'hw-05-3-6-3',
        no: '习题 3.6 第 3 题',
        type: 'calc',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`确定 $x$ 与 $y$ 的值，使矩阵
$$A=\begin{pmatrix}1&1&1&1&1\\3&2&1&-3&x\\0&1&2&6&3\\5&4&3&-1&y\end{pmatrix}$$
的秩等于 2。`,
        options: [],
        answer: String.raw`$x=0,\ y=2$。`,
        explain: String.raw`$A$ 中有二阶子式不为零，故 $r(A)\ge 2$。要使 $r(A)=2$，必须使 $A$ 的所有三阶子式均为零。特别地，下列两个含 $x,y$ 的三阶子式必须为零：
$$\begin{vmatrix}1&1&1\\1&-3&x\\2&6&3\end{vmatrix}=-4x,\qquad \begin{vmatrix}1&1&1\\2&6&3\\3&-1&y\end{vmatrix}=4y-8.$$
令 $-4x=0$、$4y-8=0$，解得 $x=0,\ y=2$。
检验：代入 $x=0,y=2$ 后，第 2 行为第 1 行与第 3 行的线性组合 $r_2=3r_1-r_3$，第 4 行为 $r_4=5r_1-r_3$，且 $r_1,r_3$ 线性无关，故 $r(A)=2$。`
      },
      {
        id: 'hw-05-3-7-1',
        no: '习题 3.7 第 1 题',
        type: 'judge',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由（共 5 小题）：
（1）设矩阵 $A,B$ 同型等秩，则矩阵 $A$ 经过一系列初等变换可化为矩阵 $B$；
（2）列初等变换不改变矩阵的秩；
（3）任何一个矩阵都可以通过行初等变换化为标准形；
（4）任何一个可逆矩阵只通过行初等变换就可以化为标准形；
（5）对于矩阵 $A,B$，若存在满秩矩阵 $P,Q$，使得 $B=PAQ$，则 $r(A)=r(B)$。`,
        options: [],
        answer: String.raw`（1）正确；（2）正确；（3）错误；（4）正确；（5）正确。`,
        explain: String.raw`（1）正确。同型等秩的矩阵 $A,B$ 可分别经初等变换化为同一个标准形 $D$；再将 $B\to D$ 的变换逆过来施加于 $D$，即可把 $D$ 化为 $B$，故 $A\to D\to B$。
（2）正确。初等变换（包括行变换与列变换）都不改变矩阵的秩。
（3）错误。例如 $A=\begin{pmatrix}1&1&3&0\\0&0&3&2\\0&0&0&0\end{pmatrix}$ 仅用行变换化为行最简形 $\begin{pmatrix}1&1&0&-2\\0&0&1&\frac{2}{3}\\0&0&0&0\end{pmatrix}$ 后仍不是标准形，必须再作列变换（如交换列等）才能化为标准形。
（4）正确。可逆矩阵的标准形是单位矩阵 $E$，而可逆矩阵仅用行初等变换即可化为 $E$。
（5）正确。满秩矩阵可表示为有限个初等矩阵的乘积，故 $B=PAQ$ 相当于对 $A$ 作一系列初等行、列变换得到 $B$，初等变换不改变秩，因此 $r(A)=r(B)$。`
      },
      {
        id: 'hw-05-3-7-2',
        no: '习题 3.7 第 2 题',
        type: 'calc',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`求下列矩阵的秩：
（1）$\begin{pmatrix}1&-1&5&-1\\1&1&-2&3\\3&-1&8&1\\1&3&-9&7\end{pmatrix}$；
（2）$\begin{pmatrix}0&1&1&-1&2\\0&2&-2&-2&0\\0&-1&-1&1&1\\1&1&0&1&-1\end{pmatrix}$。`,
        options: [],
        answer: String.raw`（1）秩为 $2$；（2）秩为 $4$。`,
        explain: String.raw`（1）对矩阵作行初等变换：
$$\begin{pmatrix}1&-1&5&-1\\1&1&-2&3\\3&-1&8&1\\1&3&-9&7\end{pmatrix}\xrightarrow[r_3-3r_1,\ r_4-r_1]{r_2-r_1}\begin{pmatrix}1&-1&5&-1\\0&2&-7&4\\0&2&-7&4\\0&4&-14&8\end{pmatrix}\xrightarrow[r_4-2r_2]{r_3-r_2}\begin{pmatrix}1&-1&5&-1\\0&2&-7&4\\0&0&0&0\\0&0&0&0\end{pmatrix}.$$
非零行有 2 行，故秩为 2。
（2）作行初等变换：
$$\xrightarrow{r_1\leftrightarrow r_4}\begin{pmatrix}1&1&0&1&-1\\0&2&-2&-2&0\\0&-1&-1&1&1\\0&1&1&-1&2\end{pmatrix}\xrightarrow[r_3+r_2,\ r_4-r_2]{r_2\div 2}\begin{pmatrix}1&1&0&1&-1\\0&1&-1&-1&0\\0&0&-2&0&1\\0&0&2&0&2\end{pmatrix}\xrightarrow{r_4+r_3}\begin{pmatrix}1&1&0&1&-1\\0&1&-1&-1&0\\0&0&-2&0&1\\0&0&0&0&3\end{pmatrix}.$$
行阶梯形有 4 个非零行，故秩为 4。（原 OCR 末尾漏印结论，此结论按行阶梯形补算。）`
      },
      {
        id: 'hw-05-3-9-1',
        no: '习题 3.9 第 1 题',
        type: 'judge',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由（共 5 小题）：
（1）如果矩阵 $A$ 与 $B$ 等价，则矩阵 $A$ 经过初等变换可化为矩阵 $B$；
（2）如果矩阵 $A,B$ 满足 $r(A)=r(B)$，则矩阵 $A$ 与 $B$ 等价；
（3）任一矩阵的行阶梯矩阵都与其标准形等价；
（4）$n$ 阶可逆方阵等价于 $n$ 阶单位矩阵 $E$；
（5）若 $n$ 阶方阵 $A$ 等价于 $n$ 阶单位矩阵 $E$，则 $|A|\ne 0$。`,
        options: [],
        answer: String.raw`（1）正确；（2）错误；（3）正确；（4）正确；（5）正确。`,
        explain: String.raw`（1）正确。这是等价矩阵的定义：$A$ 经有限次初等变换可化为 $B$。
（2）错误。还需要 $A,B$ 同型（行数、列数分别相同）；不同型的矩阵即使秩相等也不可能经初等变换互化。
（3）正确。行阶梯形矩阵与标准形秩相同、同型，故二者等价（行阶梯形再经列变换等可化为标准形）。
（4）正确。$n$ 阶可逆方阵的秩为 $n$，单位矩阵 $E$ 的秩也为 $n$，同型等秩故等价。
（5）正确。等价矩阵有相同的秩，$A$ 等价于 $E$ 则 $r(A)=r(E)=n$，即 $|A|\ne 0$。`
      },
      {
        id: 'hw-05-3-9-2',
        no: '习题 3.9 第 2 题',
        type: 'single',
        chapter: 'ch03',
        points: 0,
        stem: String.raw`与矩阵 $A=\begin{pmatrix}1&2&0\\2&4&0\\0&0&9\end{pmatrix}$ 等价的矩阵是（ ）。`,
        options: [
          String.raw`$\begin{pmatrix}1&0&0\\0&0&0\\0&0&0\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}1&0&0\\0&2&0\\0&0&0\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}1&0&0\\0&2&0\\0&0&3\end{pmatrix}$`,
          String.raw`以上都不对`
        ],
        answer: 'B',
        explain: String.raw`矩阵 $A$ 的第 2 行是第 1 行的 2 倍，故 $|A|=0$；但右下角二阶子式 $\begin{vmatrix}4&0\\0&9\end{vmatrix}=36\ne 0$（或直接看第 1 行与第 3 行线性无关），故 $r(A)=2$。
四个选项中，A 的秩为 1，B 的秩为 2，C 的秩为 3。同型矩阵等价的充要条件是秩相等，所以只有 B 与 $A$ 等价。`
      }
    ]
  });

  /* ==========================================================
     第四次作业（试题/09_第四次作业评分标准及答案（互评参考））
     教材第 2 章 习题 2.11~2.13
     ========================================================== */
  groups.push({
    id: 'hw-04',
    category: 'homework',
    title: '第四次作业（第 2 章 习题 2.11~2.13）',
    shortTitle: '第四次作业',
    source: '试题/09_第四次作业评分标准及答案（互评参考）',
    note: '对应教材第 2 章习题 2.11 第(1)题、习题 2.12 第 2、3 题、习题 2.13 第(1)题，按教材题号拆为 4 项（原作业仅布置各题指定小问）。',
    items: [
      {
        id: 'hw-04-2-11-1',
        no: '习题 2.11 第(1)题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`用分块法求下列矩阵 $A,B$ 的乘积 $AB$：
$$A=\begin{pmatrix}1&0&0&0\\0&1&0&0\\-1&2&1&0\\1&1&0&1\end{pmatrix},\qquad B=\begin{pmatrix}1&0&3&2\\-1&2&0&1\\1&0&4&1\\1&-1&0&0\end{pmatrix}.$$`,
        options: [],
        answer: String.raw`$$AB=\begin{pmatrix}1&0&3&2\\-1&2&0&1\\-2&4&1&1\\1&1&3&3\end{pmatrix}.$$`,
        explain: String.raw`按 $2\times 2$ 分块：
$$A=\begin{pmatrix}E&O\\A_1&E\end{pmatrix},\quad A_1=\begin{pmatrix}-1&2\\1&1\end{pmatrix};\qquad B=\begin{pmatrix}B_1\\B_2\end{pmatrix},\quad B_1=\begin{pmatrix}1&0&3&2\\-1&2&0&1\end{pmatrix},\quad B_2=\begin{pmatrix}1&0&4&1\\1&-1&0&0\end{pmatrix}.$$
于是
$$AB=\begin{pmatrix}E&O\\A_1&E\end{pmatrix}\begin{pmatrix}B_1\\B_2\end{pmatrix}=\begin{pmatrix}B_1\\A_1B_1+B_2\end{pmatrix}.$$
计算 $A_1B_1=\begin{pmatrix}-1&2\\1&1\end{pmatrix}\begin{pmatrix}1&0&3&2\\-1&2&0&1\end{pmatrix}=\begin{pmatrix}-3&4&-3&0\\0&2&3&3\end{pmatrix}$，再加 $B_2$ 得
$$A_1B_1+B_2=\begin{pmatrix}-2&4&1&1\\1&1&3&3\end{pmatrix}.$$
故 $AB=\begin{pmatrix}1&0&3&2\\-1&2&0&1\\-2&4&1&1\\1&1&3&3\end{pmatrix}$。`
      },
      {
        id: 'hw-04-2-12-2',
        no: '习题 2.12 第 2 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`设 $A$ 为 $3\times 3$ 矩阵，$|A|=2$，将 $A$ 按列分块为 $A=(A_1,A_2,A_3)$，其中 $A_j\ (j=1,2,3)$ 是 $A$ 的第 $j$ 列，求以下行列式的值：
（1）$|A_3,\ 3A_2,\ 2A_1|$；
（2）$|A_3-2A_1,\ 3A_2,\ A_1|$。`,
        options: [],
        answer: String.raw`（1）$-12$；（2）$-6$。`,
        explain: String.raw`（1）按列提公因子并交换两列：
$$|A_3,\ 3A_2,\ 2A_1|=3\times 2\,|A_3,A_2,A_1|=6\times(-1)|A_1,A_2,A_3|=-6\times 2=-12.$$
（2）利用行列式对第一列的线性性质拆分：
$$|A_3-2A_1,\ 3A_2,\ A_1|=|A_3,\ 3A_2,\ A_1|-2|A_1,\ 3A_2,\ A_1|.$$
后一项有两列相同（均为 $A_1$），行列式为 $0$；前一项提公因子 $3$ 并交换第一、三列（变号）：
$$|A_3,\ 3A_2,\ A_1|=3|A_3,A_2,A_1|=-3|A_1,A_2,A_3|=-3\times 2=-6.$$
故原式 $=-6$。`
      },
      {
        id: 'hw-04-2-12-3',
        no: '习题 2.12 第 3 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`若 $\alpha_1,\alpha_2,\alpha_3,\beta_1,\beta_2$ 都是四维列向量，且四阶行列式 $|\alpha_1,\alpha_2,\alpha_3,\beta_1|=m$，$|\alpha_1,\alpha_2,\beta_2,\alpha_3|=n$，求行列式 $|\alpha_3,\alpha_2,\alpha_1,\beta_1+\beta_2|$ 的值。`,
        options: [],
        answer: String.raw`$n-m$。`,
        explain: String.raw`按第四列的线性性质拆分：
$$|\alpha_3,\alpha_2,\alpha_1,\beta_1+\beta_2|=|\alpha_3,\alpha_2,\alpha_1,\beta_1|+|\alpha_3,\alpha_2,\alpha_1,\beta_2|.$$
第一项 $|\alpha_3,\alpha_2,\alpha_1,\beta_1|$：将前三个列从 $(1,2,3)$ 逆序为 $(3,2,1)$ 需 3 次列交换，故 $=-|\alpha_1,\alpha_2,\alpha_3,\beta_1|=-m$。
第二项 $|\alpha_3,\alpha_2,\alpha_1,\beta_2|$：与 $|\alpha_1,\alpha_2,\beta_2,\alpha_3|$ 相比，列排列由 $(1,2,3,4)$ 的对应顺序变到 $(4,2,1,3)$，逆序数为 $4$（偶排列），故符号相同，等于 $|\alpha_1,\alpha_2,\beta_2,\alpha_3|=n$。
所以原式 $=-m+n=n-m$。`
      },
      {
        id: 'hw-04-2-13-1',
        no: '习题 2.13 第(1)题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`用分块法求下列矩阵的逆矩阵：
$$\begin{pmatrix}5&2&0&0\\2&1&0&0\\0&0&1&-2\\0&0&1&1\end{pmatrix}.$$`,
        options: [],
        answer: String.raw`$$\begin{pmatrix}1&-2&0&0\\-2&5&0&0\\0&0&\frac{1}{3}&\frac{2}{3}\\0&0&-\frac{1}{3}&\frac{1}{3}\end{pmatrix}.$$`,
        explain: String.raw`令 $A=\begin{pmatrix}A_1&O\\O&A_2\end{pmatrix}$，其中 $A_1=\begin{pmatrix}5&2\\2&1\end{pmatrix}$，$A_2=\begin{pmatrix}1&-2\\1&1\end{pmatrix}$。则
$$A^{-1}=\begin{pmatrix}A_1^{-1}&O\\O&A_2^{-1}\end{pmatrix}.$$
$|A_1|=5\times 1-2\times 2=1$，故 $A_1^{-1}=\begin{pmatrix}1&-2\\-2&5\end{pmatrix}$；
$|A_2|=1\times 1-(-2)\times 1=3$，故 $A_2^{-1}=\frac{1}{3}\begin{pmatrix}1&2\\-1&1\end{pmatrix}=\begin{pmatrix}\frac{1}{3}&\frac{2}{3}\\-\frac{1}{3}&\frac{1}{3}\end{pmatrix}$。
拼回得 $A^{-1}=\begin{pmatrix}1&-2&0&0\\-2&5&0&0\\0&0&\frac{1}{3}&\frac{2}{3}\\0&0&-\frac{1}{3}&\frac{1}{3}\end{pmatrix}$。`
      }
    ]
  });

  /* ==========================================================
     第三次作业（试题/10_第三次作业评分标准及答案（互评参考））
     教材第 2 章 习题 2.1~2.10
     ========================================================== */
  groups.push({
    id: 'hw-03',
    category: 'homework',
    title: '第三次作业（第 2 章 习题 2.1~2.10）',
    shortTitle: '第三次作业',
    source: '试题/10_第三次作业评分标准及答案（互评参考）',
    note: '对应教材第 2 章习题 2.1~2.10，按教材题号拆为 29 项（保留原作业布置的指定小问；2.6 作业头 OCR 仅列 1(1)、2，但解析页含第 3 题，已一并收录）。',
    items: [
      {
        id: 'hw-03-2-1',
        no: '习题 2.1',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`某学院 $A,B,C,D$ 共 4 个本科专业举办专业间学生足球友谊赛，预赛采取单循环赛，即各专业之间都要进行一场比赛。胜一场得 3 分，平一场得 1 分，负一场得 0 分。已知第一阶段比赛结果：$A$ 胜 $B$、平 $C$、负于 $D$；$B$ 胜 $C$、负于 $D$；$C$ 平 $D$。试用矩阵表示四个专业之间对阵的得分情况，并按得分从高到低确定两支参加冠亚军决赛的队伍（矩阵中本队间对应元素取 0）。`,
        options: [],
        answer: String.raw`得分矩阵（行表示本队，列表示对手，顺序 $A,B,C,D$）：
$$\begin{pmatrix}0&3&1&0\\0&0&3&0\\1&0&0&1\\3&3&1&0\end{pmatrix}.$$
各队得分依次为 $A=4,\ B=3,\ C=2,\ D=7$，参加决赛的两支队伍为 $D$ 和 $A$。`,
        explain: String.raw`逐场填分：$A$ 行：对 $B$ 胜得 3，对 $C$ 平得 1，对 $D$ 负得 0，故 $(0,3,1,0)$；$B$ 行：对 $A$ 负 0，对 $C$ 胜 3，对 $D$ 负 0，故 $(0,0,3,0)$；$C$ 行：对 $A$ 平 1，对 $B$ 负 0，对 $D$ 平 1，故 $(1,0,0,1)$；$D$ 行：对 $A$ 胜 3，对 $B$ 胜 3，对 $C$ 平 1，故 $(3,3,1,0)$。
各行元素求和即为该队总得分：$A$ 行 $0+3+1+0=4$，$B$ 行 $3$，$C$ 行 $2$，$D$ 行 $3+3+1=7$。得分从高到低为 $D(7),A(4),B(3),C(2)$，故决赛队伍为 $D$ 和 $A$。`
      },
      {
        id: 'hw-03-2-2-1',
        no: '习题 2.2 第 1 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`设 $A=\begin{pmatrix}2x+z&y\\-x&z\end{pmatrix}$，$B=\begin{pmatrix}y&-z\\z&-1\end{pmatrix}$，且 $A=B$，求 $x,y,z$。`,
        options: [],
        answer: String.raw`$x=1,\ y=1,\ z=-1$。`,
        explain: String.raw`由矩阵相等，对应位置元素相等：
$$2x+z=y,\quad y=-z,\quad -x=z,\quad z=-1.$$
由 $z=-1$ 得 $-x=-1\Rightarrow x=1$；$y=-z=1$。验算 $2x+z=2-1=1=y$，满足全部方程。故 $x=1,\ y=1,\ z=-1$。`
      },
      {
        id: 'hw-03-2-2-2',
        no: '习题 2.2 第 2(2) 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`计算：
$$2\begin{pmatrix}3&1&1\\2&1&2\\1&2&3\end{pmatrix}+5\begin{pmatrix}-1&1&-1\\-2&-1&0\\-1&0&1\end{pmatrix}.$$`,
        options: [],
        answer: String.raw`$$\begin{pmatrix}1&7&-3\\-6&-3&4\\-3&4&11\end{pmatrix}.$$`,
        explain: String.raw`分别数乘：
$$2\begin{pmatrix}3&1&1\\2&1&2\\1&2&3\end{pmatrix}=\begin{pmatrix}6&2&2\\4&2&4\\2&4&6\end{pmatrix},\qquad 5\begin{pmatrix}-1&1&-1\\-2&-1&0\\-1&0&1\end{pmatrix}=\begin{pmatrix}-5&5&-5\\-10&-5&0\\-5&0&5\end{pmatrix}.$$
对应元素相加得
$$\begin{pmatrix}6-5&2+5&2-5\\4-10&2-5&4+0\\2-5&4+0&6+5\end{pmatrix}=\begin{pmatrix}1&7&-3\\-6&-3&4\\-3&4&11\end{pmatrix}.$$`
      },
      {
        id: 'hw-03-2-2-3',
        no: '习题 2.2 第 3 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`已知 $A=\begin{pmatrix}-1&4&3&1\\0&3&-2&1\\5&6&0&2\end{pmatrix}$，$B=\begin{pmatrix}3&2&0&-2\\1&3&-5&6\\1&1&2&3\end{pmatrix}$，且 $A+2X=B$，求 $X$。`,
        options: [],
        answer: String.raw`$$X=\begin{pmatrix}2&-1&-\frac{3}{2}&-\frac{3}{2}\\\frac{1}{2}&0&-\frac{3}{2}&\frac{5}{2}\\-2&-\frac{5}{2}&1&\frac{1}{2}\end{pmatrix}.$$`,
        explain: String.raw`由 $A+2X=B$ 得 $X=\frac{1}{2}(B-A)$：
$$B-A=\begin{pmatrix}3+1&2-4&0-3&-2-1\\1-0&3-3&-5+2&6-1\\1-5&1-6&2-0&3-2\end{pmatrix}=\begin{pmatrix}4&-2&-3&-3\\1&0&-3&5\\-4&-5&2&1\end{pmatrix}.$$
乘以 $\frac{1}{2}$ 得
$$X=\begin{pmatrix}2&-1&-\frac{3}{2}&-\frac{3}{2}\\\frac{1}{2}&0&-\frac{3}{2}&\frac{5}{2}\\-2&-\frac{5}{2}&1&\frac{1}{2}\end{pmatrix}.$$`
      },
      {
        id: 'hw-03-2-2-4',
        no: '习题 2.2 第 4 题',
        type: 'proof',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`若 $A,B$ 均为对称矩阵，$k$ 为任意常数，证明 $kA$、$A+B$ 皆是对称矩阵。`,
        options: [],
        answer: String.raw`证明见解析。`,
        explain: String.raw`因 $A,B$ 为对称矩阵，则 $A^{\mathrm{T}}=A$，$B^{\mathrm{T}}=B$。由转置与数乘、加法的运算律：
$$(kA)^{\mathrm{T}}=kA^{\mathrm{T}}=kA,\qquad (A+B)^{\mathrm{T}}=A^{\mathrm{T}}+B^{\mathrm{T}}=A+B.$$
所以 $kA$ 与 $A+B$ 的转置都等于自身，故皆为对称矩阵。`
      },
      {
        id: 'hw-03-2-3-1',
        no: '习题 2.3 第 1 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`计算：
（1）$\begin{pmatrix}4&3&1\\-1&-2&3\\5&7&0\end{pmatrix}\begin{pmatrix}7\\2\\1\end{pmatrix}$；
（2）$\begin{pmatrix}2&2\\-1&0\\0&1\end{pmatrix}\begin{pmatrix}2&3\\-2&1\end{pmatrix}$；
（3）$\begin{pmatrix}d_1&0&\cdots&0\\0&d_2&\cdots&0\\\vdots&\vdots&&\vdots\\0&0&\cdots&d_n\end{pmatrix}\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}\end{pmatrix}$。`,
        options: [],
        answer: String.raw`（1）$\begin{pmatrix}35\\-8\\49\end{pmatrix}$；
（2）$\begin{pmatrix}0&8\\-2&-3\\-2&1\end{pmatrix}$；
（3）$\begin{pmatrix}d_1a_{11}&d_1a_{12}&\cdots&d_1a_{1n}\\d_2a_{21}&d_2a_{22}&\cdots&d_2a_{2n}\\\vdots&\vdots&&\vdots\\d_na_{n1}&d_na_{n2}&\cdots&d_na_{nn}\end{pmatrix}$。`,
        explain: String.raw`（1）$4\times7+3\times2+1\times1=35$；$(-1)\times7+(-2)\times2+3\times1=-8$；$5\times7+7\times2+0\times1=49$。结果为 $\begin{pmatrix}35\\-8\\49\end{pmatrix}$。
（2）第一行：$2\times2+2\times(-2)=0$，$2\times3+2\times1=8$；第二行：$(-1)\times2+0= -2$，$(-1)\times3+0=-3$；第三行：$0+1\times(-2)=-2$，$0+1\times1=1$。结果为 $\begin{pmatrix}0&8\\-2&-3\\-2&1\end{pmatrix}$。
（3）左乘对角矩阵相当于把第 $i$ 行乘以 $d_i$，故结果第 $i$ 行为 $(d_ia_{i1},d_ia_{i2},\dots,d_ia_{in})$。`
      },
      {
        id: 'hw-03-2-3-2',
        no: '习题 2.3 第 2 题',
        type: 'judge',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
（1）$AB=O$，则 $A=O$ 或 $B=O$；
（2）$AB=E$，则 $A=B=E$。`,
        options: [],
        answer: String.raw`（1）错误；（2）错误。`,
        explain: String.raw`（1）错误。矩阵乘法有零因子，例如
$$A=\begin{pmatrix}0&0\\0&1\end{pmatrix}\ne O,\quad B=\begin{pmatrix}0&1\\0&0\end{pmatrix}\ne O,\quad AB=\begin{pmatrix}0&0\\0&0\end{pmatrix}=O.$$
（2）错误。$AB=E$ 只能说明 $A,B$ 互为逆矩阵，不一定都等于 $E$。例如
$$A=\begin{pmatrix}1&-1&3\\2&-1&4\\-1&2&-4\end{pmatrix},\quad B=\begin{pmatrix}-4&2&-1\\4&-1&2\\3&-1&1\end{pmatrix}$$
满足 $AB=E$，但 $A\ne E,\ B\ne E$。`
      },
      {
        id: 'hw-03-2-3-3',
        no: '习题 2.3 第 3(2) 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`求与矩阵 $\begin{pmatrix}1&0&0\\0&2&0\\0&0&3\end{pmatrix}$ 可交换的矩阵。`,
        options: [],
        answer: String.raw`$$\begin{pmatrix}a&0&0\\0&b&0\\0&0&c\end{pmatrix},\quad a,b,c\text{ 为任意常数}.$$`,
        explain: String.raw`设 $X=\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{pmatrix}$ 与 $D=\operatorname{diag}(1,2,3)$ 可交换，则 $DX=XD$：
$$DX=\begin{pmatrix}a_{11}&a_{12}&a_{13}\\2a_{21}&2a_{22}&2a_{23}\\3a_{31}&3a_{32}&3a_{33}\end{pmatrix},\qquad XD=\begin{pmatrix}a_{11}&2a_{12}&3a_{13}\\a_{21}&2a_{22}&3a_{23}\\a_{31}&2a_{32}&3a_{33}\end{pmatrix}.$$
比较对应元素：$a_{12}=2a_{12}\Rightarrow a_{12}=0$，$a_{13}=3a_{13}\Rightarrow a_{13}=0$，$2a_{21}=a_{21}\Rightarrow a_{21}=0$，$2a_{23}=3a_{23}\Rightarrow a_{23}=0$，$3a_{31}=a_{31}\Rightarrow a_{31}=0$，$3a_{32}=2a_{32}\Rightarrow a_{32}=0$。对角元任意，故 $X=\operatorname{diag}(a,b,c)$（$a,b,c$ 为任意常数）。`
      },
      {
        id: 'hw-03-2-4-1',
        no: '习题 2.4 第 1 题',
        type: 'judge',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
（1）$(A-B)(A+B)=A^2-B^2$；
（2）$A^2=E$，则 $A=\pm E$；
（3）设 $A,E$ 为 $n$ 阶方阵，则 $(A-E)(A+E)=(A+E)(A-E)$。`,
        options: [],
        answer: String.raw`（1）错误；（2）错误；（3）正确。`,
        explain: String.raw`（1）错误。一般矩阵乘法不满足交换律：
$$(A-B)(A+B)=A^2+AB-BA-B^2,$$
只有当 $AB=BA$ 时才等于 $A^2-B^2$。
（2）错误。例如 $A=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ 满足 $A^2=E$，但 $A\ne E$ 且 $A\ne -E$。
（3）正确。单位矩阵 $E$ 与任意方阵可交换，展开得
$$(A-E)(A+E)=A^2+AE-EA-E^2=A^2-E=(A+E)(A-E).$$`
      },
      {
        id: 'hw-03-2-4-2',
        no: '习题 2.4 第 2 题',
        type: 'proof',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`如果 $A=\frac{1}{2}(B+E)$，证明 $A^2=A$ 的充分必要条件是 $B^2=E$。`,
        options: [],
        answer: String.raw`证明见解析。`,
        explain: String.raw`因为 $E$ 与 $B$ 可交换，
$$A^2=\left(\frac{1}{2}(B+E)\right)^2=\frac{1}{4}(B^2+2B+E).$$
于是
$$A^2=A\iff \frac{1}{4}(B^2+2B+E)=\frac{1}{2}(B+E)\iff B^2+2B+E=2B+2E\iff B^2=E.$$
故 $A^2=A$ 的充分必要条件是 $B^2=E$。`
      },
      {
        id: 'hw-03-2-4-3',
        no: '习题 2.4 第 3(1) 题',
        type: 'proof',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`若 $n$ 阶方阵 $A,B$ 满足 $A^2=A$，$B^2=B$，证明：如果 $(A+B)^2=A+B$，则 $AB+BA=O$。`,
        options: [],
        answer: String.raw`证明见解析。`,
        explain: String.raw`将 $(A+B)^2=A+B$ 展开：
$$A^2+AB+BA+B^2=A+B.$$
代入 $A^2=A$、$B^2=B$，得
$$A+AB+BA+B=A+B\implies AB+BA=O.$$`
      },
      {
        id: 'hw-03-2-4-4',
        no: '习题 2.4 第 4(2) 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`计算 $\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}^n$，$n\ge 2$。`,
        options: [],
        answer: String.raw`当 $n=2$ 时为 $\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$；当 $n\ge 3$ 时为 $O$。`,
        explain: String.raw`记 $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$。直接计算：
$$N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix},\qquad N^3=N^2N=O.$$
故 $n=2$ 时 $N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$；当 $n\ge 3$ 时 $N^n=O$。`
      },
      {
        id: 'hw-03-2-5-1',
        no: '习题 2.5 第 1 题',
        type: 'judge',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
（1）设 $A,B,E$ 为 $n$ 阶方阵，则行列式 $|A+BA|=0$ 的充要条件是 $|A|=0$ 或 $|E+B|=0$；
（2）设 $A$ 为 $n\times 1$ 矩阵，$B$ 为 $1\times n$ 矩阵，则 $|AB|=|A||B|$；
（3）设 $A,B$ 为 $n$ 阶方阵，则 $|(AB)^{\mathrm{T}}|=|AB|^{\mathrm{T}}=|AB|$。`,
        options: [],
        answer: String.raw`（1）正确；（2）错误；（3）正确。`,
        explain: String.raw`（1）正确。因 $A+BA=(E+B)A$，故
$$|A+BA|=|(E+B)A|=|E+B|\,|A|,$$
其为零当且仅当 $|E+B|=0$ 或 $|A|=0$。
（2）错误。当 $n\ne 1$ 时 $A,B$ 不是方阵，$|A|,|B|$ 无意义；$AB$ 是 $n$ 阶方阵，但一般不能写成 $|A||B|$。
（3）正确。由转置与乘积的行列式性质：
$$|(AB)^{\mathrm{T}}|=|B^{\mathrm{T}}A^{\mathrm{T}}|=|B^{\mathrm{T}}|\,|A^{\mathrm{T}}|=|B|\,|A|=|AB|=|AB|^{\mathrm{T}}.$$
（这里 $|AB|$ 是一个数，其转置等于自身。）`
      },
      {
        id: 'hw-03-2-5-2',
        no: '习题 2.5 第 2 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`设 $A$ 为三阶矩阵，$B$ 为四阶矩阵，且 $|A|=2$，$|B|=1$，求 $\left|2\left|B^{\mathrm{T}}B\right|A\right|$ 的值。`,
        options: [],
        answer: String.raw`$16$。`,
        explain: String.raw`先算数量 $|B^{\mathrm{T}}B|$：$B$ 为四阶方阵，
$$|B^{\mathrm{T}}B|=|B^{\mathrm{T}}|\,|B|=|B|^2=1^2=1.$$
于是原式为 $|2\cdot 1\cdot A|=|2A|$。$A$ 为三阶方阵，按数乘行列式性质 $|kA|=k^3|A|$：
$$\left|2\left|B^{\mathrm{T}}B\right|A\right|=|2A|=2^3|A|=8\times 2=16.$$`
      },
      {
        id: 'hw-03-2-5-3',
        no: '习题 2.5 第 3 题',
        type: 'proof',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`设 $A$ 为 $n$ 阶反对称矩阵，证明 $|A^2-E|=(-1)^n|A+E|^2$。`,
        options: [],
        answer: String.raw`证明见解析。`,
        explain: String.raw`因 $A$ 为反对称矩阵，$A^{\mathrm{T}}=-A$。利用 $A^2-E=(A-E)(A+E)$：
$$|A^2-E|=|A-E|\,|A+E|.$$
又
$$|A-E|=|(A-E)^{\mathrm{T}}|=|A^{\mathrm{T}}-E|=|-A-E|=|-(A+E)|=(-1)^n|A+E|.$$
代入得
$$|A^2-E|=(-1)^n|A+E|\cdot|A+E|=(-1)^n|A+E|^2.$$`
      },
      {
        id: 'hw-03-2-6-1',
        no: '习题 2.6 第 1(1) 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`求矩阵 $A=\begin{pmatrix}1&1&-1\\1&2&-3\\0&1&1\end{pmatrix}$ 的伴随矩阵 $A^*$。`,
        options: [],
        answer: String.raw`$$A^*=\begin{pmatrix}5&-2&-1\\-1&1&2\\1&-1&1\end{pmatrix}.$$`,
        explain: String.raw`逐个计算代数余子式 $A_{ij}=(-1)^{i+j}M_{ij}$：
$$A_{11}=5,\quad A_{12}=-1,\quad A_{13}=1;$$
$$A_{21}=-2,\quad A_{22}=1,\quad A_{23}=-1;$$
$$A_{31}=-1,\quad A_{32}=2,\quad A_{33}=1.$$
伴随矩阵由代数余子式按列排成（注意转置）：
$$A^*=\begin{pmatrix}A_{11}&A_{21}&A_{31}\\A_{12}&A_{22}&A_{32}\\A_{13}&A_{23}&A_{33}\end{pmatrix}=\begin{pmatrix}5&-2&-1\\-1&1&2\\1&-1&1\end{pmatrix}.$$`
      },
      {
        id: 'hw-03-2-6-2',
        no: '习题 2.6 第 2 题',
        type: 'proof',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`设 $A$ 为 $n$ 阶矩阵，若 $|A|\ne 0$，证明：$|A^*|=|A|^{n-1}$。`,
        options: [],
        answer: String.raw`证明见解析。`,
        explain: String.raw`由伴随矩阵公式 $AA^*=|A|E$，两边取行列式：
$$|AA^*|=\left||A|E\right|.$$
左边 $=|A|\,|A^*|$；右边因 $|A|$ 是数量，$n$ 阶数量阵的行列式为 $|A|^n$，故
$$|A|\,|A^*|=|A|^n.$$
因 $|A|\ne 0$，两边同除以 $|A|$ 得 $|A^*|=|A|^{n-1}$。`
      },
      {
        id: 'hw-03-2-6-3',
        no: '习题 2.6 第 3 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`设 $A=(a_{ij})$ 是三阶非零矩阵，$A^*=A^{\mathrm{T}}$，其中 $A^*$ 为 $A$ 的伴随矩阵。若 $a_{11},a_{12},a_{13}$ 为三个相等的正数，求 $a_{11}$。`,
        options: [],
        answer: String.raw`$a_{11}=\frac{\sqrt{3}}{3}$。`,
        explain: String.raw`由 $A^*=A^{\mathrm{T}}$ 及 $AA^*=|A|E$，有
$$|A|^2=|A|\,|A^{\mathrm{T}}|=|AA^*|=\left||A|E_3\right|=|A|^3,$$
故 $|A|^2(|A|-1)=0$，即 $|A|=0$ 或 $|A|=1$。
又 $A^*=A^{\mathrm{T}}$ 说明代数余子式 $A_{ij}=a_{ij}$，特别地 $A_{11}=a_{11},A_{12}=a_{12},A_{13}=a_{13}$。由行列式按第 1 行展开：
$$|A|=a_{11}A_{11}+a_{12}A_{12}+a_{13}A_{13}=a_{11}^2+a_{12}^2+a_{13}^2=3a_{11}^2\ne 0,$$
所以 $|A|=1$，即 $3a_{11}^2=1$。又 $a_{11}\gt 0$，故 $a_{11}=\frac{\sqrt{3}}{3}$。`
      },
      {
        id: 'hw-03-2-7-1',
        no: '习题 2.7 第 1 题',
        type: 'judge',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
（1）若矩阵 $A\ne O$，则 $A$ 可逆；
（2）对于单位矩阵 $E$，$E^{-1}=E$；
（3）若 $|AB|\ne 0$，则 $A,B$ 可逆。`,
        options: [],
        answer: String.raw`（1）错误；（2）正确；（3）错误。`,
        explain: String.raw`（1）错误。例如 $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}\ne O$，但 $|A|=0$，不可逆。
（2）正确。由 $EE=E$ 知 $E$ 的逆矩阵就是 $E$。
（3）错误。题中 $A,B$ 未必是方阵，例如 $A=\begin{pmatrix}1&0&1\\0&1&0\end{pmatrix}$（$2\times 3$），$B=\begin{pmatrix}1&0\\0&1\\0&0\end{pmatrix}$（$3\times 2$），则 $AB=E_2$，$|AB|=1\ne 0$，但 $A,B$ 都不是方阵，谈不上可逆。`
      },
      {
        id: 'hw-03-2-7-2',
        no: '习题 2.7 第 2(1) 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`利用伴随矩阵求矩阵 $A=\begin{pmatrix}1&1&-1\\1&2&-3\\0&1&1\end{pmatrix}$ 的逆矩阵。`,
        options: [],
        answer: String.raw`$$A^{-1}=\frac{1}{3}\begin{pmatrix}5&-2&-1\\-1&1&2\\1&-1&1\end{pmatrix}=\begin{pmatrix}\frac{5}{3}&-\frac{2}{3}&-\frac{1}{3}\\-\frac{1}{3}&\frac{1}{3}&\frac{2}{3}\\\frac{1}{3}&-\frac{1}{3}&\frac{1}{3}\end{pmatrix}.$$`,
        explain: String.raw`由习题 2.6 第 1(1) 题知
$$A^*=\begin{pmatrix}5&-2&-1\\-1&1&2\\1&-1&1\end{pmatrix}.$$
计算行列式：
$$|A|=\begin{vmatrix}1&1&-1\\1&2&-3\\0&1&1\end{vmatrix}\xrightarrow{r_2-r_1}\begin{vmatrix}1&1&-1\\0&1&-2\\0&1&1\end{vmatrix}\xrightarrow{r_3-r_2}\begin{vmatrix}1&1&-1\\0&1&-2\\0&0&3\end{vmatrix}=3\ne 0.$$
故 $A$ 可逆，且 $A^{-1}=\frac{1}{|A|}A^*=\frac{1}{3}\begin{pmatrix}5&-2&-1\\-1&1&2\\1&-1&1\end{pmatrix}$。`
      },
      {
        id: 'hw-03-2-7-3',
        no: '习题 2.7 第 3 题',
        type: 'proof',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`证明：若 $n$ 阶方阵 $A$ 可逆，则其伴随矩阵 $A^*$ 也可逆。`,
        options: [],
        answer: String.raw`证明见解析。`,
        explain: String.raw`由 $AA^*=|A|E$ 两边取行列式得 $|A|\,|A^*|=|A|^n$。因 $A$ 可逆，$|A|\ne 0$，故
$$|A^*|=|A|^{n-1}\ne 0.$$
方阵 $A^*$ 的行列式非零，所以 $A^*$ 可逆。`
      },
      {
        id: 'hw-03-2-8-1',
        no: '习题 2.8 第 1 题',
        type: 'judge',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由：
（1）设 $A,B$ 为 $n$ 阶方阵，若 $AB=E$，则 $A,B$ 均可逆；
（2）设 $A,B$ 为 $n$ 阶方阵，若 $A^{-1}=B$，则 $AB=E$；
（3）设 $A,B$ 为 $n$ 阶方阵，若 $AB=E$，则 $A$ 可逆，且 $B$ 是 $A$ 唯一的逆方阵。`,
        options: [],
        answer: String.raw`（1）正确；（2）正确；（3）正确。`,
        explain: String.raw`（1）正确。由 $AB=E$ 得 $|A|\,|B|=|E|=1$，故 $|A|\ne 0$、$|B|\ne 0$，所以 $A,B$ 均可逆。
（2）正确。若 $A^{-1}=B$，按逆矩阵定义两边左乘 $A$ 得 $AB=AA^{-1}=E$。
（3）正确。由 $AB=E$ 知 $|A|\,|B|=1$，故 $|A|\ne 0$，$A$ 可逆；再由逆方阵唯一性（或 $A^{-1}AB=A^{-1}E\Rightarrow B=A^{-1}$），$B$ 就是 $A$ 的逆矩阵且唯一。`
      },
      {
        id: 'hw-03-2-8-2',
        no: '习题 2.8 第 2 题',
        type: 'proof',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`（1）若 $A^3-A^2+2A-E=O$，证明 $A$ 可逆，并求 $A^{-1}$；
（2）若 $A^2-A-4E=O$，证明 $A+E$ 可逆，并求 $(A+E)^{-1}$。`,
        options: [],
        answer: String.raw`（1）$A^{-1}=A^2-A+2E$；
（2）$(A+E)^{-1}=\frac{1}{2}(A-2E)=\frac{1}{2}A-E$。`,
        explain: String.raw`（1）由 $A^3-A^2+2A-E=O$ 移项并提取 $A$：
$$A(A^2-A+2E)=E.$$
由可逆矩阵定义，$A$ 可逆，且 $A^{-1}=A^2-A+2E$。
（2）由 $A^2-A-4E=O$ 得 $A^2-A-2E=2E$，左边因式分解：
$$(A+E)(A-2E)=A^2-A-2E=2E,$$
即 $(A+E)\cdot\frac{1}{2}(A-2E)=E$。故 $A+E$ 可逆，且
$$(A+E)^{-1}=\frac{1}{2}(A-2E)=\frac{1}{2}A-E.$$`
      },
      {
        id: 'hw-03-2-9-1',
        no: '习题 2.9 第 1 题',
        type: 'judge',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`判断下列命题是否正确并说明理由（共 5 小题）：
（1）设 $A,B$ 为 $n$ 阶方阵，若 $A-B$ 可逆，则 $A,B$ 可逆；
（2）设 $A$ 为 $n$ 阶可逆方阵，对于任意常数 $k$，$(kA)^{-1}=k^{-1}A^{-1}$；
（3）设 $A,B$ 为 $n$ 阶可逆方阵，$(A^{\mathrm{T}}B^{\mathrm{T}})^{-1}=(A^{-1}B^{-1})^{\mathrm{T}}$；
（4）设 $P$ 为可逆矩阵，若 $B=P^{-1}AP$，则 $|B|=|A|$；
（5）若 $A$ 为 $n$ 阶可逆方阵且 $A^{-1}=A^{\mathrm{T}}$，则 $|A|=\pm 1$。`,
        options: [],
        answer: String.raw`（1）错误；（2）错误；（3）正确；（4）正确；（5）正确。`,
        explain: String.raw`（1）错误。例如 $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，$B=\begin{pmatrix}0&0\\0&-1\end{pmatrix}$，则 $A-B=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ 可逆，但 $A,B$ 都不可逆。
（2）错误。当 $k=0$ 时 $kA=O$ 不可逆，$k^{-1}$ 无意义；正确的结论需 $k\ne 0$。
（3）正确。$(A^{\mathrm{T}}B^{\mathrm{T}})^{-1}=((BA)^{\mathrm{T}})^{-1}=((BA)^{-1})^{\mathrm{T}}=(A^{-1}B^{-1})^{\mathrm{T}}$。
（4）正确。$|B|=|P^{-1}AP|=|P^{-1}|\,|A|\,|P|=|A|$。
（5）正确。由 $A^{-1}=A^{\mathrm{T}}$ 得 $AA^{\mathrm{T}}=E$，取行列式 $|A|^2=1$，故 $|A|=\pm 1$。`
      },
      {
        id: 'hw-03-2-9-2',
        no: '习题 2.9 第 2 题',
        type: 'proof',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`设 $A,B$ 为 $n$ 阶可逆矩阵，证明：
（1）$(AB)^*=B^*A^*$；
（2）$(A^*)^{\mathrm{T}}=(A^{\mathrm{T}})^*$。`,
        options: [],
        answer: String.raw`证明见解析。`,
        explain: String.raw`由 $A^*=|A|A^{-1}$（$A$ 可逆）出发：
（1）$AB$ 可逆，且
$$(AB)^*=|AB|(AB)^{-1}=|A|\,|B|\,B^{-1}A^{-1}=(|B|B^{-1})(|A|A^{-1})=B^*A^*.$$
（2）
$$(A^*)^{\mathrm{T}}=\left(|A|A^{-1}\right)^{\mathrm{T}}=|A|(A^{-1})^{\mathrm{T}}=|A|(A^{\mathrm{T}})^{-1}=|A^{\mathrm{T}}|(A^{\mathrm{T}})^{-1}=(A^{\mathrm{T}})^*.$$`
      },
      {
        id: 'hw-03-2-9-3',
        no: '习题 2.9 第 3 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`设 $A$ 为 $n$ 阶可逆矩阵，$|A|=2$，计算 $\left|\left(\frac{1}{2}A\right)^{-1}-3A^*\right|$。`,
        options: [],
        answer: String.raw`$\frac{(-4)^n}{2}$。`,
        explain: String.raw`因 $|A|=2$：
$$\left(\frac{1}{2}A\right)^{-1}=2A^{-1},\qquad A^*=|A|A^{-1}=2A^{-1}.$$
所以
$$\left(\frac{1}{2}A\right)^{-1}-3A^*=2A^{-1}-6A^{-1}=-4A^{-1}.$$
取行列式（$A^{-1}$ 为 $n$ 阶）：
$$\left|-4A^{-1}\right|=(-4)^n|A^{-1}|=(-4)^n\cdot\frac{1}{|A|}=\frac{(-4)^n}{2}.$$`
      },
      {
        id: 'hw-03-2-10-1',
        no: '习题 2.10 第 1(1) 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`利用逆矩阵求解线性方程组：
$$\begin{cases}-x_1+2x_2-4x_3=-1,\\ 2x_1-x_2+4x_3=0,\\ x_1-x_2+3x_3=1.\end{cases}$$`,
        options: [],
        answer: String.raw`$x_1=-3,\ x_2=2,\ x_3=2$。`,
        explain: String.raw`写成 $Ax=b$，其中 $A=\begin{pmatrix}-1&2&-4\\2&-1&4\\1&-1&3\end{pmatrix}$，$b=\begin{pmatrix}-1\\0\\1\end{pmatrix}$。
计算 $|A|=-1\ne 0$，故 $A$ 可逆；直接验证 $A^2=E$（或由伴随矩阵求逆）得
$$A^{-1}=A=\begin{pmatrix}-1&2&-4\\2&-1&4\\1&-1&3\end{pmatrix}.$$
所以
$$x=A^{-1}b=\begin{pmatrix}-1&2&-4\\2&-1&4\\1&-1&3\end{pmatrix}\begin{pmatrix}-1\\0\\1\end{pmatrix}=\begin{pmatrix}-3\\2\\2\end{pmatrix}.$$
故 $x_1=-3,\ x_2=2,\ x_3=2$。`
      },
      {
        id: 'hw-03-2-10-2',
        no: '习题 2.10 第 2(1) 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`解矩阵方程：
$$\begin{pmatrix}1&2&3\\0&1&2\\4&5&3\end{pmatrix}X=\begin{pmatrix}1&2\\0&1\\-1&0\end{pmatrix}.$$`,
        options: [],
        answer: String.raw`$$X=\frac{1}{3}\begin{pmatrix}8&5\\-10&-7\\5&5\end{pmatrix}.$$`,
        explain: String.raw`记 $A=\begin{pmatrix}1&2&3\\0&1&2\\4&5&3\end{pmatrix}$，$C=\begin{pmatrix}1&2\\0&1\\-1&0\end{pmatrix}$。$|A|=-3\ne 0$，故 $A$ 可逆，方程两边左乘 $A^{-1}$ 得 $X=A^{-1}C$。
由伴随矩阵或行变换求得
$$A^{-1}=\begin{pmatrix}\frac{7}{3}&-3&-\frac{1}{3}\\-\frac{8}{3}&3&\frac{2}{3}\\\frac{4}{3}&-1&-\frac{1}{3}\end{pmatrix}.$$
于是
$$X=A^{-1}C=\begin{pmatrix}\frac{7}{3}&-3&-\frac{1}{3}\\-\frac{8}{3}&3&\frac{2}{3}\\\frac{4}{3}&-1&-\frac{1}{3}\end{pmatrix}\begin{pmatrix}1&2\\0&1\\-1&0\end{pmatrix}=\frac{1}{3}\begin{pmatrix}8&5\\-10&-7\\5&5\end{pmatrix}.$$`
      },
      {
        id: 'hw-03-2-10-3',
        no: '习题 2.10 第 3 题',
        type: 'calc',
        chapter: 'ch02',
        points: 0,
        stem: String.raw`设矩阵 $A,B$ 满足关系式 $AB=2B+A$，且 $A=\begin{pmatrix}3&0&1\\1&1&0\\0&1&4\end{pmatrix}$，求矩阵 $B$。`,
        options: [],
        answer: String.raw`$$B=\begin{pmatrix}5&-2&-2\\4&-3&-2\\-2&2&3\end{pmatrix}.$$`,
        explain: String.raw`由 $AB=2B+A$ 移项得 $AB-2B=A$，即 $(A-2E)B=A$。计算
$$A-2E=\begin{pmatrix}3&0&1\\1&1&0\\0&1&4\end{pmatrix}-\begin{pmatrix}2&0&0\\0&2&0\\0&0&2\end{pmatrix}=\begin{pmatrix}1&0&1\\1&-1&0\\0&1&2\end{pmatrix}.$$
其行列式 $|A-2E|=1\cdot(-2)-0+1\cdot1=-1\ne 0$，故可逆，且有
$$(A-2E)^{-1}=\begin{pmatrix}2&-1&-1\\2&-2&-1\\-1&1&1\end{pmatrix}.$$
所以
$$B=(A-2E)^{-1}A=\begin{pmatrix}2&-1&-1\\2&-2&-1\\-1&1&1\end{pmatrix}\begin{pmatrix}3&0&1\\1&1&0\\0&1&4\end{pmatrix}=\begin{pmatrix}5&-2&-2\\4&-3&-2\\-2&2&3\end{pmatrix}.$$`
      }
    ]
  });

  /* ==========================================================
     第二次作业（试题/11_第二次作业评分标准及答案（互评参考））
     教材第 1 章 习题 1.4~1.8
     ========================================================== */
  groups.push({
    id: 'hw-02',
    category: 'homework',
    title: '第二次作业（第 1 章 习题 1.4~1.8）',
    shortTitle: '第二次作业',
    source: '试题/11_第二次作业评分标准及答案（互评参考）',
    note: '对应教材第 1 章习题 1.4~1.8，按教材题号拆为 11 项（保留原作业布置的指定小问）。习题 1.7 第 1 题按作业解析页题干（第 1 列元素 1,-3,2）收录并验算得 a=2/3；该题 PDF OCR 存在字符顺序偏差，以作业解析为准。',
    items: [
      {
        id: 'hw-02-1-4-1',
        no: '习题 1.4 第 1 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`用行列式的性质计算下列行列式：
（1）$\begin{vmatrix}132&264\\66&198\end{vmatrix}$；
（2）$\begin{vmatrix}1&6&2\\1&2&2\\2&3&4\end{vmatrix}$。`,
        options: [],
        answer: String.raw`（1）$8712$；（2）$0$。`,
        explain: String.raw`（1）第 1 行各元素有公因子 $66$（$132=66\times 2$，$264=66\times 4$），第 2 行各元素也有公因子 $66$（$66=66\times 1$，$198=66\times 3$），两行分别提取：
$$\begin{vmatrix}132&264\\66&198\end{vmatrix}=66^2\begin{vmatrix}2&4\\1&3\end{vmatrix}=66^2(2\times 3-4\times 1)=4356\times 2=8712.$$
（2）观察第 1 列 $(1,1,2)^T$ 与第 3 列 $(2,2,4)^T=2(1,1,2)^T$ 成比例，由行列式性质（两列成比例则行列式为 $0$）得 $\begin{vmatrix}1&6&2\\1&2&2\\2&3&4\end{vmatrix}=0$。`
      },
      {
        id: 'hw-02-1-4-2',
        no: '习题 1.4 第 2 题',
        type: 'proof',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`设 $a,b,c$ 为非零常数，用行列式的性质证明：
$$D=\begin{vmatrix}0&-a&b\\a&0&-c\\-b&c&0\end{vmatrix}=0.$$`,
        options: [],
        answer: String.raw`证明见解析。`,
        explain: String.raw`记 $\Delta=\begin{vmatrix}0&-a&b\\a&0&-c\\-b&c&0\end{vmatrix}$，对应矩阵为 $M$，则 $M^{\mathrm{T}}=-M$。由行列式转置不变性与数乘性质：
$$\Delta=|M|=|M^{\mathrm{T}}|=|-M|=(-1)^3|M|=-\Delta.$$
于是 $2\Delta=0$，故 $\Delta=0$，即 $D=0$。（也可直接看出奇数阶反对称行列式必为 $0$。）`
      },
      {
        id: 'hw-02-1-5-1',
        no: '习题 1.5 第 1 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`用行列式的性质计算下列行列式：
（2）$\begin{vmatrix}6&2&2&2\\2&6&2&2\\2&2&6&2\\2&2&2&6\end{vmatrix}$；
（3）$\begin{vmatrix}3&1&-1&2\\-5&1&3&-4\\2&0&1&-1\\1&-5&3&-3\end{vmatrix}$。`,
        options: [],
        answer: String.raw`（2）$768$；（3）$40$。`,
        explain: String.raw`（2）每行都有公因子 $2$，提出 $4$ 个 $2$ 得 $2^4$ 倍矩阵（对角元 $3$、其余为 $1$）。再把第 2、3、4 列都加到第 1 列，第 1 列全为 $6$，提取 $6$；然后作 $r_i-r_1\ (i=2,3,4)$ 化为上三角：
$$\begin{vmatrix}6&2&2&2\\2&6&2&2\\2&2&6&2\\2&2&2&6\end{vmatrix}=2^4\times 6\begin{vmatrix}1&1&1&1\\1&3&1&1\\1&1&3&1\\1&1&1&3\end{vmatrix}=2^4\times 6\begin{vmatrix}1&1&1&1\\0&2&0&0\\0&0&2&0\\0&0&0&2\end{vmatrix}=16\times 6\times 8=768.$$
（3）交换第 1、2 列（提出负号），再以第 1 列首元 $1$ 消去下方，最后化为上三角：
$$\begin{vmatrix}3&1&-1&2\\-5&1&3&-4\\2&0&1&-1\\1&-5&3&-3\end{vmatrix}=-\begin{vmatrix}1&3&-1&2\\1&-5&3&-4\\0&2&1&-1\\-5&1&3&-3\end{vmatrix}\xrightarrow{r_2-r_1,\ r_4+5r_1}-\begin{vmatrix}1&3&-1&2\\0&-8&4&-6\\0&2&1&-1\\0&16&-2&7\end{vmatrix}$$
$$\xrightarrow{r_2\leftrightarrow r_3}\begin{vmatrix}1&3&-1&2\\0&2&1&-1\\0&-8&4&-6\\0&16&-2&7\end{vmatrix}\xrightarrow[r_4-8r_2]{r_3+4r_2}\begin{vmatrix}1&3&-1&2\\0&2&1&-1\\0&0&8&-10\\0&0&-10&15\end{vmatrix}.$$
再作 $r_3\div 2$、$r_4\div 5$ 并交换 $r_3\leftrightarrow r_4$，原行列式等于 $-10$ 倍新行列式：
$$=-10\begin{vmatrix}1&3&-1&2\\0&2&1&-1\\0&0&-2&3\\0&0&4&-5\end{vmatrix}\xrightarrow{r_4+2r_3}-10\begin{vmatrix}1&3&-1&2\\0&2&1&-1\\0&0&-2&3\\0&0&0&1\end{vmatrix}=-10\times 1\times 2\times(-2)\times 1=40.$$`
      },
      {
        id: 'hw-02-1-5-2',
        no: '习题 1.5 第 2 题',
        type: 'proof',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`用行列式的性质证明：
$$\begin{vmatrix}a_1+ka_2+la_3&a_2+ma_3&a_3\\b_1+kb_2+lb_3&b_2+mb_3&b_3\\c_1+kc_2+lc_3&c_2+mc_3&c_3\end{vmatrix}=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}.$$`,
        options: [],
        answer: String.raw`证明见解析。`,
        explain: String.raw`对左边行列式依次作倍加列变换（不改变行列式的值）：
先作 $c_1-lc_3$ 与 $c_2-mc_3$，消去第 3 列的 $l,m$ 倍：
$$\text{左}=\begin{vmatrix}a_1+ka_2&a_2&a_3\\b_1+kb_2&b_2&b_3\\c_1+kc_2&c_2&c_3\end{vmatrix};$$
再作 $c_1-kc_2$，消去第 2 列的 $k$ 倍，即得
$$\text{左}=\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}=\text{右}.$$`
      },
      {
        id: 'hw-02-1-5-3',
        no: '习题 1.5 第 3 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`计算 $n$ 阶行列式：
$$\begin{vmatrix}1&1&1&\cdots&1\\1&2&1&\cdots&1\\1&1&3&\cdots&1\\\vdots&\vdots&\vdots&&\vdots\\1&1&1&\cdots&n\end{vmatrix}.$$`,
        options: [],
        answer: String.raw`$(n-1)!$。`,
        explain: String.raw`把第 1 行的 $-1$ 倍分别加到第 $2,3,\dots,n$ 行（即 $r_i-r_1$，$i=2,\dots,n$），化为上三角行列式：
$$\begin{vmatrix}1&1&1&\cdots&1\\1&2&1&\cdots&1\\1&1&3&\cdots&1\\\vdots&\vdots&\vdots&&\vdots\\1&1&1&\cdots&n\end{vmatrix}=\begin{vmatrix}1&1&1&\cdots&1\\0&1&0&\cdots&0\\0&0&2&\cdots&0\\\vdots&\vdots&\vdots&&\vdots\\0&0&0&\cdots&n-1\end{vmatrix}=1\times 1\times 2\times\cdots\times(n-1)=(n-1)!.$$`
      },
      {
        id: 'hw-02-1-6-1',
        no: '习题 1.6 第 1 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`已知行列式 $\begin{vmatrix}1&0&-2\\-3&2&1\\2&-2&6\end{vmatrix}$，分别写出 $-3$ 和 $6$ 的余子式、代数余子式。`,
        options: [],
        answer: String.raw`$-3$ 的余子式为 $\begin{vmatrix}0&-2\\-2&6\end{vmatrix}=-4$，代数余子式为 $4$；
$6$ 的余子式为 $\begin{vmatrix}1&0\\-3&2\end{vmatrix}=2$，代数余子式为 $2$。`,
        explain: String.raw`$-3$ 位于第 2 行第 1 列，划去第 2 行、第 1 列得余子式
$$M_{21}=\begin{vmatrix}0&-2\\-2&6\end{vmatrix}=0\times 6-(-2)\times(-2)=-4,$$
代数余子式 $A_{21}=(-1)^{2+1}M_{21}=-(-4)=4$。
$6$ 位于第 3 行第 3 列，划去第 3 行、第 3 列得余子式
$$M_{33}=\begin{vmatrix}1&0\\-3&2\end{vmatrix}=1\times 2-0=2,$$
代数余子式 $A_{33}=(-1)^{3+3}M_{33}=2$。`
      },
      {
        id: 'hw-02-1-6-2',
        no: '习题 1.6 第 2 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`计算下列行列式：
（1）$\begin{vmatrix}-1&2&3&3\\1&0&0&0\\6&1&2&0\\9&2&6&5\end{vmatrix}$；
（3）$\begin{vmatrix}1&1&1&1\\1&2&3&4\\1&3&6&10\\1&4&10&20\end{vmatrix}$；
（5）$\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}$。`,
        options: [],
        answer: String.raw`（1）$-11$；（3）$1$；（5）$(c-b)(c-a)(b-a)$。`,
        explain: String.raw`（1）第 2 行只有 $a_{21}=1$ 非零，按第 2 行展开：
$$\begin{vmatrix}-1&2&3&3\\1&0&0&0\\6&1&2&0\\9&2&6&5\end{vmatrix}=1\cdot(-1)^{2+1}\begin{vmatrix}2&3&3\\1&2&0\\2&6&5\end{vmatrix}=-\begin{vmatrix}2&3&3\\1&2&0\\2&6&5\end{vmatrix}.$$
计算三阶行列式：$2(10-0)-3(5-0)+3(6-4)=20-15+6=11$，故原式 $=-11$。
（3）作 $r_2-r_1,\ r_3-r_1,\ r_4-r_1$，再作 $r_3-2r_2,\ r_4-3r_2$，最后 $r_4-3r_3$：
$$\begin{vmatrix}1&1&1&1\\1&2&3&4\\1&3&6&10\\1&4&10&20\end{vmatrix}\xrightarrow{r_i-r_1}\begin{vmatrix}1&1&1&1\\0&1&2&3\\0&2&5&9\\0&3&9&19\end{vmatrix}\xrightarrow[r_4-3r_2]{r_3-2r_2}\begin{vmatrix}1&1&1&1\\0&1&2&3\\0&0&1&3\\0&0&3&10\end{vmatrix}\xrightarrow{r_4-3r_3}\begin{vmatrix}1&1&1&1\\0&1&2&3\\0&0&1&3\\0&0&0&1\end{vmatrix}=1.$$
（5）这是三阶范德蒙德行列式，直接套公式：
$$\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}=(c-b)(c-a)(b-a).$$`
      },
      {
        id: 'hw-02-1-6-3',
        no: '习题 1.6 第 3 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`计算 $n$ 阶行列式：
$$\begin{vmatrix}a&b&0&\cdots&0&0\\0&a&b&\cdots&0&0\\0&0&a&\cdots&0&0\\\vdots&\vdots&\vdots&&\vdots&\vdots\\0&0&0&\cdots&a&b\\b&0&0&\cdots&0&a\end{vmatrix}.$$`,
        options: [],
        answer: String.raw`$a^n+(-1)^{n+1}b^n$。`,
        explain: String.raw`按第 1 列展开，第 1 列只有第 1 行元素 $a$ 与第 $n$ 行元素 $b$：
- $a$ 的代数余子式：去掉第 1 行第 1 列后是上三角行列式，对角元全为 $a$，贡献 $a\cdot a^{n-1}=a^n$；
- $b$ 位于 $(n,1)$，符号 $(-1)^{n+1}$，去掉第 $n$ 行第 1 列后为下（上）三角行列式，对角元全为 $b$，贡献 $(-1)^{n+1}b\cdot b^{n-1}=(-1)^{n+1}b^n$。
故原式 $=a^n+(-1)^{n+1}b^n$。`
      },
      {
        id: 'hw-02-1-7-1',
        no: '习题 1.7 第 1 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`三阶行列式 $D$ 中，第 1 列元素分别为 $1,-3,2$，第 3 列元素的余子式依次为 $2,a,-2$，求 $a$ 的值。`,
        options: [],
        answer: String.raw`$a=\frac{2}{3}$。`,
        explain: String.raw`由行列式性质（异乘变零定理）：第 1 列元素与第 3 列对应元素的代数余子式乘积之和等于 $0$。
第 3 列三个元素的余子式依次为 $2,a,-2$，对应的代数余子式为
$$A_{13}=(-1)^{1+3}\cdot 2=2,\quad A_{23}=(-1)^{2+3}\cdot a=-a,\quad A_{33}=(-1)^{3+3}\cdot(-2)=-2.$$
代入得
$$1\cdot 2+(-3)(-a)+2\cdot(-2)=0\implies 2+3a-4=0\implies a=\frac{2}{3}.$$`
      },
      {
        id: 'hw-02-1-7-2',
        no: '习题 1.7 第 2 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`设 $D=\begin{vmatrix}1&3&2\\2&-1&1\\0&1&5\end{vmatrix}$，$M_{ij},A_{ij}$ 分别为 $D$ 中元素 $a_{ij}$ 的余子式和代数余子式，计算：
（1）$A_{11}+3A_{12}+2A_{13}$；
（2）$3A_{13}-A_{23}+A_{33}$；
（3）$M_{21}-M_{22}+M_{23}$。`,
        options: [],
        answer: String.raw`（1）$-32$；（2）$0$；（3）$9$。`,
        explain: String.raw`先算 $D=-32$：$D=1\times(-5-1)-3\times(10-0)+2\times(2-0)=-6-30+4=-32$。
（1）第 1 行元素为 $1,3,2$，$A_{11},A_{12},A_{13}$ 正是第 1 行元素的代数余子式，故按第 1 行展开：
$$A_{11}+3A_{12}+2A_{13}=D=-32.$$
（2）$D$ 的第 2 列元素恰为 $3,-1,1$，而 $A_{13},A_{23},A_{33}$ 是第 3 列元素的代数余子式；第 2 列元素与第 3 列代数余子式乘积之和为 $0$，故
$$3A_{13}-A_{23}+A_{33}=0.$$
（3）由 $A_{21}=-M_{21}$，$A_{22}=M_{22}$，$A_{23}=-M_{23}$ 得
$$M_{21}-M_{22}+M_{23}=-A_{21}-A_{22}-A_{23}.$$
这相当于把 $D$ 的第 2 行元素换成 $(-1,-1,-1)$ 后按第 2 行展开的行列式：
$$D^*=\begin{vmatrix}1&3&2\\-1&-1&-1\\0&1&5\end{vmatrix}=1(-5+1)-3(-5-0)+2(-1-0)=-4+15-2=9.$$
故 $M_{21}-M_{22}+M_{23}=9$。`
      },
      {
        id: 'hw-02-1-8-1',
        no: '习题 1.8 第 1 题（1）（3）',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`用克拉默法则求解下列线性方程组：
（1）$\begin{cases}x_1+2x_2+4x_3=31,\\ 5x_1+x_2+2x_3=29,\\ 3x_1-x_2+x_3=10;\end{cases}$
（3）$\begin{cases}x_1-x_2+x_3-2x_4=2,\\ 2x_1-x_3+4x_4=4,\\ 3x_1+x_2+x_3=-1,\\ x_1-2x_2+x_3-2x_4=4.\end{cases}$`,
        options: [],
        answer: String.raw`（1）$x_1=3,\ x_2=4,\ x_3=5$；
（3）$x_1=3,\ x_2=-2,\ x_3=-8,\ x_4=-\frac{5}{2}$。`,
        explain: String.raw`（1）系数行列式
$$D=\begin{vmatrix}1&2&4\\5&1&2\\3&-1&1\end{vmatrix}=-27\ne 0,$$
方程组有唯一解。计算
$$D_1=\begin{vmatrix}31&2&4\\29&1&2\\10&-1&1\end{vmatrix}=-81,\quad D_2=\begin{vmatrix}1&31&4\\5&29&2\\3&10&1\end{vmatrix}=-108,\quad D_3=\begin{vmatrix}1&2&31\\5&1&29\\3&-1&10\end{vmatrix}=-135.$$
由克拉默法则 $x_1=\frac{D_1}{D}=3,\ x_2=\frac{D_2}{D}=4,\ x_3=\frac{D_3}{D}=5$。
（3）系数行列式
$$D=\begin{vmatrix}1&-1&1&-2\\2&0&-1&4\\3&1&1&0\\1&-2&1&-2\end{vmatrix}=2\ne 0,$$
有唯一解。计算得
$$D_1=6,\quad D_2=-4,\quad D_3=-16,\quad D_4=-5.$$
故 $x_1=\frac{6}{2}=3,\ x_2=\frac{-4}{2}=-2,\ x_3=\frac{-16}{2}=-8,\ x_4=-\frac{5}{2}$。`
      }
    ]
  });

  /* ==========================================================
     第一次作业（试题/12_第一次作业答案（作为互评参考））
     教材第 1 章 习题 1.1~1.3
     ========================================================== */
  groups.push({
    id: 'hw-01',
    category: 'homework',
    title: '第一次作业（第 1 章 习题 1.1~1.3）',
    shortTitle: '第一次作业',
    source: '试题/12_第一次作业答案（作为互评参考）',
    note: '对应教材第 1 章习题 1.1~1.3，按教材题号拆为 11 项（保留原作业布置的指定小问：(1)(3)(5)、2(2) 等）。',
    items: [
      {
        id: 'hw-01-1-1-1',
        no: '习题 1.1 第 1 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`计算下列行列式：
（1）$\begin{vmatrix}2&1\\-1&3\end{vmatrix}$；
（3）$\begin{vmatrix}3&6&1\\1&0&5\\3&1&7\end{vmatrix}$；
（5）$\begin{vmatrix}3&6&9\\0&2&8\\0&0&3\end{vmatrix}$。`,
        options: [],
        answer: String.raw`（1）$7$；（3）$34$；（5）$18$。`,
        explain: String.raw`（1）二阶行列式对角线法则：$2\times 3-1\times(-1)=6+1=7$。
（3）三阶行列式按对角线法则展开：
$$3\times 0\times 7+6\times 5\times 3+1\times 1\times 1-1\times 0\times 3-5\times 1\times 3-7\times 6\times 1=0+90+1-0-15-42=34.$$
（5）上三角行列式等于主对角线元素之积：$3\times 2\times 3=18$。`
      },
      {
        id: 'hw-01-1-1-2',
        no: '习题 1.1 第 2(2) 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`求解线性方程组：
$$\begin{cases}x_1-2x_2+x_3=-2,\\ 2x_1+x_2-3x_3=1,\\ -x_1+x_2-x_3=0.\end{cases}$$`,
        options: [],
        answer: String.raw`$x_1=1,\ x_2=2,\ x_3=1$。`,
        explain: String.raw`系数行列式
$$D=\begin{vmatrix}1&-2&1\\2&1&-3\\-1&1&-1\end{vmatrix}=-5\ne 0.$$
计算
$$D_1=\begin{vmatrix}-2&-2&1\\1&1&-3\\0&1&-1\end{vmatrix}=-5,\quad D_2=\begin{vmatrix}1&-2&1\\2&1&-3\\-1&0&-1\end{vmatrix}=-10,\quad D_3=\begin{vmatrix}1&-2&-2\\2&1&1\\-1&1&0\end{vmatrix}=-5.$$
由克拉默法则 $x_1=\frac{D_1}{D}=1,\ x_2=\frac{D_2}{D}=2,\ x_3=\frac{D_3}{D}=1$。`
      },
      {
        id: 'hw-01-1-1-3',
        no: '习题 1.1 第 3 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`解方程：$\begin{vmatrix}3&1&x\\4&x&0\\1&0&x\end{vmatrix}=0$。`,
        options: [],
        answer: String.raw`$x=0$ 或 $x=2$。`,
        explain: String.raw`计算三阶行列式（按第 3 列或对角线展开）：
$$\begin{vmatrix}3&1&x\\4&x&0\\1&0&x\end{vmatrix}=3\cdot x\cdot x-4\cdot x\cdot x+0-x\cdot x=2x^2-4x=2x(x-2).$$
由 $2x(x-2)=0$ 得 $x_1=0,\ x_2=2$。`
      },
      {
        id: 'hw-01-1-2-1',
        no: '习题 1.2 第 1 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`确定下列排列的逆序数，并确定排列的奇偶性：
（1）$25143$；（2）$6573421$；（3）$135\cdots(2n-1)246\cdots(2n)$。`,
        options: [],
        answer: String.raw`（1）$\tau=5$，奇排列；（2）$\tau=18$，偶排列；
（3）$\tau=\frac{n(n-1)}{2}$；当 $n=4k$ 或 $4k+1$ 时为偶排列，当 $n=4k+2$ 或 $4k+3$ 时为奇排列。`,
        explain: String.raw`（1）$25143$：各数右侧比它小的个数依次为 $1,3,0,1,0$，逆序数 $\tau=1+3+0+1=5$，为奇排列。
（2）$6573421$：各数右侧比它小的个数依次为 $5,4,4,2,2,1,0$，总和 $\tau=18$，为偶排列。
（3）$135\cdots(2n-1)246\cdots(2n)$：奇数中 $1$ 后面比它小的有 $0$ 个，$3$ 后面有 $2$ 共 $1$ 个，$5$ 后面有 $2,4$ 共 $2$ 个，……，$2n-1$ 后面有 $2,4,\dots,2n-2$ 共 $n-1$ 个；偶数之间按从小到大排列无逆序。故
$$\tau=1+2+\cdots+(n-1)=\frac{n(n-1)}{2}.$$
$\frac{n(n-1)}{2}$ 为偶数当且仅当 $n\equiv 0$ 或 $1\pmod 4$，即 $n=4k$ 或 $4k+1$ 时为偶排列；$n=4k+2$ 或 $4k+3$ 时为奇排列。`
      },
      {
        id: 'hw-01-1-2-2',
        no: '习题 1.2 第 2 题',
        type: 'fill',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`若 9 级排列 $69i73k218$ 是偶排列，问 $i,k$ 各等于什么？`,
        options: [],
        answer: String.raw`$i=4,\ k=5$。`,
        explain: String.raw`9 级排列由 $1\sim 9$ 组成，已出现 $6,9,7,3,2,1,8$，缺 $4,5$，故 $\{i,k\}=\{4,5\}$。
若 $i=4,k=5$，排列为 $694735218$，其逆序数
$$\tau=5+7+3+4+2+2+1+0=24,$$
为偶数，是偶排列。若 $i=5,k=4$，排列 $695734218$ 由前者交换 $4,5$ 两个数得到，对换改变排列奇偶性，故为奇排列。因此 $i=4,\ k=5$。`
      },
      {
        id: 'hw-01-1-2-3',
        no: '习题 1.2 第 3 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`自然数 $1,2,3,4,5,6$ 的 6 级排列共有多少个？奇排列、偶排列各有多少个？`,
        options: [],
        answer: String.raw`共有 $6!=720$ 个；奇排列、偶排列各有 $\frac{6!}{2}=360$ 个。`,
        explain: String.raw`$1,2,3,4,5,6$ 的 6 级排列总数为 $6!=720$。由定理：全部 $n$ 级排列中奇排列与偶排列各占一半（对换任意两个数可使奇偶性互换并建立一一对应），所以奇排列、偶排列各有 $\frac{6!}{2}=360$ 个。`
      },
      {
        id: 'hw-01-1-2-4',
        no: '习题 1.2 第 4 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`下列乘积中，哪些是三阶行列式的项？若是，该项的符号是正还是负？
（1）$a_{21}a_{33}a_{12}$；（2）$a_{12}a_{23}a_{33}$；（3）$a_{33}a_{22}a_{11}$。`,
        options: [],
        answer: String.raw`（1）是，负号；（2）不是；（3）是，正号。`,
        explain: String.raw`三阶行列式的项必须是位于不同行、不同列的 3 个元素的乘积，其符号由行下标自然排列时列下标排列的逆序数奇偶决定：偶为正，奇为负。
（1）$a_{21}a_{33}a_{12}$ 的行标为 $2,3,1$，按行自然顺序重排得 $a_{12}a_{21}a_{33}$，列标排列 $213$ 的逆序数为 $1$（奇），是行列式的项且带负号。
（2）$a_{12}a_{23}a_{33}$ 中 $a_{23}$ 与 $a_{33}$ 都在第 3 列，位于同一列，不是三阶行列式的项。
（3）$a_{33}a_{22}a_{11}=a_{11}a_{22}a_{33}$，行列不同，列标排列 $123$ 的逆序数为 $0$（偶），是行列式的项且带正号。`
      },
      {
        id: 'hw-01-1-3-1',
        no: '习题 1.3 第 1 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`确定下列五阶行列式的项所带的符号：
（1）$a_{12}a_{23}a_{34}a_{41}a_{55}$；
（2）$a_{31}a_{42}a_{23}a_{14}a_{55}$；
（3）$a_{31}a_{42}a_{24}a_{13}a_{55}$。`,
        options: [],
        answer: String.raw`（1）负号；（2）负号；（3）正号。`,
        explain: String.raw`（1）行下标为自然顺序 $12345$，列下标排列 $23415$ 的逆序数 $\tau=1+1+1+0=3$（奇），故带负号。
（2）列下标为自然顺序 $12345$，行下标排列 $34215$ 的逆序数 $\tau=2+2+1+0=5$（奇），故带负号。
（3）分别计算行、列下标逆序数之和：行下标 $34215$ 的逆序数为 $5$，列下标 $12435$ 的逆序数为 $1$，总和 $5+1=6$（偶），故带正号。`
      },
      {
        id: 'hw-01-1-3-2',
        no: '习题 1.3 第 2 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`写出四阶行列式中含有 $a_{32}$ 且带有负号的项。`,
        options: [],
        answer: String.raw`$a_{11}a_{23}a_{32}a_{44}$、$a_{13}a_{24}a_{32}a_{41}$、$a_{14}a_{21}a_{32}a_{43}$。`,
        explain: String.raw`项含 $a_{32}$（第 3 行第 2 列），其余 3 个元素的行下标只能取 $1,2,4$，列下标只能取 $1,3,4$。令行下标按自然顺序排列，所有含 $a_{32}$ 的项共 $3!=6$ 个：
$$a_{11}a_{23}a_{32}a_{44},\ a_{13}a_{24}a_{32}a_{41},\ a_{14}a_{21}a_{32}a_{43},\ a_{14}a_{23}a_{32}a_{41},\ a_{13}a_{21}a_{32}a_{44},\ a_{11}a_{24}a_{32}a_{43}.$$
它们的列下标排列依次为 $1324,\ 3421,\ 4123,\ 4321,\ 3124,\ 1423$，逆序数分别为：
- $1324$：$\tau=1$（奇）；
- $3421$：$\tau=2+2+1=5$（奇）；
- $4123$：$\tau=3$（奇）；
- $4321$：$\tau=6$（偶）；
- $3124$：$\tau=2$（偶）；
- $1423$：$\tau=2$（偶）。
前三个为奇数，后三个为偶数。因此带负号的项为前三个：
$$a_{11}a_{23}a_{32}a_{44},\quad a_{13}a_{24}a_{32}a_{41},\quad a_{14}a_{21}a_{32}a_{43}.$$`
      },
      {
        id: 'hw-01-1-3-3',
        no: '习题 1.3 第 3 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`用行列式的定义计算下列行列式：
（1）$\begin{vmatrix}0&0&1&0\\1&0&0&0\\0&0&0&1\\0&1&0&0\end{vmatrix}$；
（2）$\begin{vmatrix}a&b&-a&c\\-a&b&c&0\\b&-a&0&0\\-b&0&0&0\end{vmatrix}$；
（3）$\begin{vmatrix}0&1&0&\cdots&0\\0&0&2&\cdots&0\\\vdots&\vdots&\vdots&&\vdots\\0&0&0&\cdots&n-1\\n&0&0&\cdots&0\end{vmatrix}$。`,
        options: [],
        answer: String.raw`（1）$-1$；（2）$abc^2$；（3）$(-1)^{n-1}n!$。`,
        explain: String.raw`（1）非零项只有 $a_{13}a_{21}a_{34}a_{42}=1$，列标排列 $3142$ 的逆序数 $\tau=3$（奇），符号 $(-1)^3=-1$，故行列式值为 $-1$。
（2）非零项只有副对角线上的 4 个元素乘积 $a_{14}a_{23}a_{32}a_{41}=c\cdot c\cdot(-a)\cdot(-b)=abc^2$，列标排列 $4321$ 的逆序数 $\tau=6$（偶），符号 $+1$，故行列式值为 $abc^2$。
（3）非零项只有 $a_{12}a_{23}\cdots a_{n-1,n}a_{n1}=1\cdot 2\cdots(n-1)\cdot n=n!$，列标排列 $23\cdots n1$ 的逆序数为 $n-1$，符号 $(-1)^{n-1}$，故行列式值为 $(-1)^{n-1}n!$。`
      },
      {
        id: 'hw-01-1-3-4',
        no: '习题 1.3 第 4 题',
        type: 'calc',
        chapter: 'ch01',
        points: 0,
        stem: String.raw`根据行列式的定义，确定函数 $f(x)=\begin{vmatrix}x&x&1&0\\1&x&2&3\\2&3&x&2\\1&1&2&x\end{vmatrix}$ 中 $x^3$ 的系数。`,
        options: [],
        answer: String.raw`$-1$。`,
        explain: String.raw`$f(x)$ 中含 $x^3$ 的项必须由 3 个含 $x$ 的元素与 1 个常数元素相乘得到（且来自不同行、不同列）。行列式中含 $x$ 的位置为 $(1,1),(1,2),(2,2),(3,3),(4,4)$。
若选 $(1,1),(2,2),(3,3)$，则第 4 行只能选 $(4,4)$（也含 $x$），得到 $x^4$ 而非 $x^3$；类似地选 $(1,1),(2,2),(4,4)$ 或 $(1,1),(3,3),(4,4)$ 也会取到 $(3,3)$ 或 $(2,2)$ 的 $x$ 变成 $x^4$。唯一得到 $x^3$ 的选择是 $(1,2),(2,1),(3,3),(4,4)$，即项
$$a_{12}a_{21}a_{33}a_{44}=x\cdot 1\cdot x\cdot x=x^3.$$
其列标排列为 $2134$，逆序数为 $1$（奇），符号为 $-1$，故该项为 $-x^3$，$x^3$ 的系数为 $-1$。`
      }
    ]
  });

})(window);
