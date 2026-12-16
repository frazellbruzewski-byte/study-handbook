/* ============================================================
   data/qbank_exams.js
   河南农业大学《线性代数》期末试卷全量题库（6 组 / 133 题）
   说明：全部含公式字符串使用 String.raw`...`；数学不等式用 \lt / \gt。
   ============================================================ */
(function (g) {
  'use strict';
  var groups = g.LINALG_QBANK_GROUPS = g.LINALG_QBANK_GROUPS || [];

  groups.push({
    id: 'exam-2324-1',
    category: 'exam',
    title: '23-24 第一学期期末卷',
    shortTitle: '23-24 期末',
    source: '试题/河南农业大学《线性代数》2023-2024学年第一学期期末试卷.pdf（并交叉核对 试题/微信图片_20261120123534~53.jpg）',
    note: '原卷 23 题（填空 8 + 单选 8 + 计算一 2 + 计算二 4 + 证明 1）；三.1 第 4 列原件裁切，未猜补；一.2 原卷第 2 列印刷疑似笔误，按字面保留并注明',
    items: [
      {
        id: 'exam-2324-1-f1',
        no: '一.1',
        type: 'fill',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`计算矩阵乘积：$\begin{pmatrix}1&2\\0&3\\-1&4\end{pmatrix}\begin{pmatrix}2&-1&5\\1&3&0\end{pmatrix}=$ ____。`,
        answer: String.raw`$\begin{pmatrix}4&5&5\\3&9&0\\2&13&-5\end{pmatrix}$`,
        explain: String.raw`<p><b>题眼：</b>矩阵乘法“左行乘右列”，左矩阵 $3\times2$、右矩阵 $2\times3$，内维相同，结果应为 $3\times3$ 矩阵。</p><p>逐格计算：$(1,1)$ 格 $=1\times2+2\times1=4$；$(1,2)$ 格 $=1\times(-1)+2\times3=5$；$(1,3)$ 格 $=1\times5+2\times0=5$；同理第 2 行为 $(3,9,0)$，第 3 行为 $(2,13,-5)$。</p><p>故乘积为 $\begin{pmatrix}4&5&5\\3&9&0\\2&13&-5\end{pmatrix}$。</p>`
      },
      {
        id: 'exam-2324-1-f2',
        no: '一.2',
        type: 'fill',
        chapter: 'ch01',
        points: 2,
        stem: String.raw`设 $A=(\alpha_1,\alpha_2,\alpha_3)$，且 $|A|=1$，$A_1=(\alpha_1,\,2\alpha_2-3\alpha_2,\,3\alpha_3)$，则 $|A_1|=$ ____。`,
        answer: String.raw`按原卷字面为 $-3$（若第 2 列原意为 $2\alpha_2-3\alpha_1$，则为 $6$；此处原卷疑似笔误）`,
        explain: String.raw`<p><b>题眼：</b>行列式按列线性拆开，单列提公因子。</p><p>按原卷字面，$2\alpha_2-3\alpha_2=-\alpha_2$，故第 2 列提出 $-1$、第 3 列提出 $3$：$|A_1|=1\cdot(-1)\cdot3\,|\alpha_1,\alpha_2,\alpha_3|=-3|A|=-3\times1=-3$。</p><p><b>勘误说明：</b>原卷第 2 列印作 $2\alpha_2-3\alpha_2$，命题人很可能原意为 $2\alpha_2-3\alpha_1$；若按 $2\alpha_2-3\alpha_1$ 计算，则 $|A_1|=|\alpha_1,2\alpha_2,3\alpha_3|-|\alpha_1,3\alpha_1,3\alpha_3|=6|A|-0=6$。考试遇到原卷印刷歧义时以卷面字面为准并留意向监考确认。</p>`
      },
      {
        id: 'exam-2324-1-f3',
        no: '一.3',
        type: 'fill',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`设有可逆矩阵 $A,B$，则分块矩阵 $\begin{pmatrix}O&2B\\A&O\end{pmatrix}$ 的逆阵为 ____。`,
        answer: String.raw`$\begin{pmatrix}O&A^{-1}\\\frac{1}{2}B^{-1}&O\end{pmatrix}$`,
        explain: String.raw`<p><b>题眼：</b>副对角分块矩阵求逆——先交换两个对角块位置，再各自取逆。</p><p>设逆阵为 $\begin{pmatrix}O&A^{-1}\\C&O\end{pmatrix}$，与原矩阵相乘：$\begin{pmatrix}O&2B\\A&O\end{pmatrix}\begin{pmatrix}O&A^{-1}\\C&O\end{pmatrix}=\begin{pmatrix}2BC&O\\O&AA^{-1}\end{pmatrix}$。要有 $2BC=E$，需 $C=(2B)^{-1}=\frac12B^{-1}$。</p><p>故逆阵为 $\begin{pmatrix}O&A^{-1}\\\frac12B^{-1}&O\end{pmatrix}$。切记 $(2B)^{-1}=\frac12B^{-1}$，不是 $2B^{-1}$。</p>`
      },
      {
        id: 'exam-2324-1-f4',
        no: '一.4',
        type: 'fill',
        chapter: 'ch03',
        points: 2,
        stem: String.raw`设 $A=\begin{pmatrix}1&2&3&4\\2&3&4&5\\3&4&5&6\\4&5&6&7\end{pmatrix}$，则 $A$ 的秩 $R(A)=$ ____。`,
        answer: String.raw`$2$`,
        explain: String.raw`<p><b>题眼：</b>行（列）成等差数列的矩阵，相邻两行相减会出现大量相同行。</p><p>作 $r_4-r_3,\ r_3-r_2,\ r_2-r_1$，后三行都变成 $(1,1,1,1)$；继续消元可化为 $\begin{pmatrix}1&2&3&4\\0&1&1&1\\0&0&0&0\\0&0&0&0\end{pmatrix}$，非零行有 2 行。</p><p>故 $R(A)=2$。</p>`
      },
      {
        id: 'exam-2324-1-f5',
        no: '一.5',
        type: 'fill',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`设 $A,B$ 均为 $n$ 阶方阵，则 $(A+B)(A-B)=A^2-B^2$ 的充分必要条件为 ____。`,
        answer: String.raw`$AB=BA$（即 $A$ 与 $B$ 可交换）`,
        explain: String.raw`<p><b>题眼：</b>矩阵乘法不可交换，展开后看交叉项能否抵消。</p><p>$(A+B)(A-B)=A^2-AB+BA-B^2$。要它等于 $A^2-B^2$，当且仅当 $-AB+BA=O$，即 $AB=BA$。</p><p>故充分必要条件为 $AB=BA$（$A,B$ 可交换）。</p>`
      },
      {
        id: 'exam-2324-1-f6',
        no: '一.6',
        type: 'fill',
        chapter: 'ch04',
        points: 2,
        stem: String.raw`设 $A$ 为 $3\times4$ 矩阵，$R(A)=3$，$\alpha_1=(2,0,5,-1)^T$，$\alpha_2=(8,0,9,1)^T$ 是非齐次线性方程组 $Ax=b$ 的 2 个解向量，则方程组的通解为 ____。`,
        answer: String.raw`$x=(2,0,5,-1)^T+k(3,0,2,1)^T$（$k$ 为任意常数；写成 $k(6,0,4,2)^T$ 亦等价）`,
        explain: String.raw`<p><b>题眼：</b>“非齐通 = 非齐特 + 齐通”；两非齐解作差得齐次解。</p><p>未知数个数 $n=4$（列数），基础解系含 $n-R(A)=4-3=1$ 个向量。</p><p>$\alpha_2-\alpha_1=(8-2,0-0,9-5,1-(-1))^T=(6,0,4,2)^T=2(3,0,2,1)^T$，取 $\xi=(3,0,2,1)^T$ 为基础解系。</p><p>故通解为 $x=\alpha_1+k\xi=(2,0,5,-1)^T+k(3,0,2,1)^T$，$k$ 为任意常数。</p>`
      },
      {
        id: 'exam-2324-1-f7',
        no: '一.7',
        type: 'fill',
        chapter: 'ch04',
        points: 2,
        stem: String.raw`向量组 $\alpha_1=(1,2,1,3)$，$\alpha_2=(4,-1,-5,-6)$，$\alpha_3=(1,-3,-4,-7)$ 线性 ____。`,
        answer: String.raw`相关`,
        explain: String.raw`<p><b>题眼：</b>3 个 4 维向量判断相关性，找一组不全为零的线性组合等于零。</p><p>观察并验证 $11\alpha_1-5\alpha_2+9\alpha_3=0$：第 1 分量 $11-20+9=0$，第 2 分量 $22+5-27=0$，第 3 分量 $11+25-36=0$，第 4 分量 $33+30-63=0$。</p><p>存在不全为零的系数 $11,-5,9$ 使组合为零，故向量组<b>线性相关</b>。（等价地 $\alpha_3=-\frac{11}{9}\alpha_1+\frac{5}{9}\alpha_2$。）</p>`
      },
      {
        id: 'exam-2324-1-f8',
        no: '一.8',
        type: 'fill',
        chapter: 'ch05',
        points: 2,
        stem: String.raw`若 $A^2=I$（即 $A^2=E$），则 $A$ 的特征值是 ____。`,
        answer: String.raw`$1$ 或 $-1$（即 $\lambda=\pm1$）`,
        explain: String.raw`<p><b>题眼：</b>已知矩阵多项式方程求特征值——套壳代入 $f(\lambda)=0$。</p><p>设 $A\xi=\lambda\xi\ (\xi\neq0)$，则 $A^2\xi=\lambda^2\xi$。由 $A^2=E$ 得 $\lambda^2\xi=\xi$，即 $(\lambda^2-1)\xi=0$，故 $\lambda^2=1$，$\lambda=\pm1$。</p><p>所以 $A$ 的特征值是 $1$ 或 $-1$。（这是 23-24 填空 8，也是第十次作业习题 5.2 第 2 题原题。）</p>`
      },
      {
        id: 'exam-2324-1-s1',
        no: '二.1',
        type: 'single',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`设 $A,B,C$ 均为 $n$ 阶矩阵，则下列结论中正确的是（　　）。`,
        options: [
          String.raw`$AB=BA$`,
          String.raw`若 $AB=O$，则 $A,B$ 中必有一个为零矩阵`,
          String.raw`$|AB|=|BA|$`,
          String.raw`若 $AB=AC$，则必有 $B=C$`
        ],
        answer: String.raw`C（$|AB|=|BA|$）`,
        explain: String.raw`<p><b>题眼：</b>矩阵乘法四大陷阱：不可交换、有零因子、无消去律。</p><p>A 错：矩阵乘法一般不满足交换律；B 错：$AB=O$ 不一定有 $A=O$ 或 $B=O$；D 错：$A$ 不可逆时不能由 $AB=AC$ 消去 $A$；C 对：$|AB|=|A||B|=|B||A|=|BA|$。</p><p>故选 C。</p>`
      },
      {
        id: 'exam-2324-1-s2',
        no: '二.2',
        type: 'single',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`下列二阶矩阵不可逆的是（　　）。`,
        options: [
          String.raw`$\begin{pmatrix}1&1\\-2&-6\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}1&-2\\1&3\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}1&3\\-2&-6\end{pmatrix}$`,
          String.raw`$\begin{pmatrix}0&1\\-1&5\end{pmatrix}$`
        ],
        answer: String.raw`C`,
        explain: String.raw`<p><b>题眼：</b>2 阶矩阵可逆 $\iff ad-bc\neq0$。</p><p>A：$1\times(-6)-1\times(-2)=-4\neq0$；B：$1\times3-(-2)\times1=5\neq0$；C：$1\times(-6)-3\times(-2)=-6+6=0$；D：$0\times5-1\times(-1)=1\neq0$。</p><p>只有 C 的行列式为 $0$，不可逆。选 C。</p>`
      },
      {
        id: 'exam-2324-1-s3',
        no: '二.3',
        type: 'single',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`若 $n$ 阶方阵 $A$ 满足 $A^2+2A-3I=O$（$I$ 即 $E$），则矩阵 $A$ 可逆，且 $A^{-1}=$（　　）。`,
        options: [
          String.raw`$A-3I$`,
          String.raw`$3I-A$`,
          String.raw`$-\frac13(A+2I)$`,
          String.raw`$\frac13(A+2I)$`
        ],
        answer: String.raw`D（$\frac13(A+2I)$）`,
        explain: String.raw`<p><b>题眼：</b>由矩阵多项式配凑 $A\cdot B=E$，则 $B=A^{-1}$。</p><p>移项：$A^2+2A=3E$，提公因式：$A(A+2E)=3E$，两边除以 3：$A\cdot\frac13(A+2E)=E$。</p><p>由逆矩阵定义得 $A^{-1}=\frac13(A+2E)$（$I=E$）。选 D。</p>`
      },
      {
        id: 'exam-2324-1-s4',
        no: '二.4',
        type: 'single',
        chapter: 'ch03',
        points: 2,
        stem: String.raw`从矩阵 $A$ 中添加一列得到矩阵 $B$，则矩阵 $A,B$ 的秩的关系是（　　）。`,
        options: [
          String.raw`$R(A)\le R(B)$`,
          String.raw`$R(A)=R(B)$`,
          String.raw`$R(A)\ge R(B)$`,
          String.raw`无法确定`
        ],
        answer: String.raw`A（$R(A)\le R(B)$）`,
        explain: String.raw`<p><b>题眼：</b>增加一列，列向量组扩大了，秩不会减小。</p><p>添加一列相当于列向量组由原来的部分组扩充为整体组；整体组的极大无关组至少能包含原来的极大无关组，故 $R(B)\ge R(A)$。又每加一列秩至多增加 1，所以 $R(A)\le R(B)\le R(A)+1$。</p><p>选 A。</p>`
      },
      {
        id: 'exam-2324-1-s5',
        no: '二.5',
        type: 'single',
        chapter: 'ch04',
        points: 2,
        stem: String.raw`设向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 的秩为 $r$，则（　　）。`,
        options: [
          String.raw`必有 $r\lt s$`,
          String.raw`向量组中任意 $r$ 个向量线性相关`,
          String.raw`向量组中任意 $r+1$ 个向量必线性相关`,
          String.raw`向量组中任意 $r$ 个向量线性无关`
        ],
        answer: String.raw`C（任意 $r+1$ 个向量必线性相关）`,
        explain: String.raw`<p><b>题眼：</b>秩 $r$ = 极大线性无关组含 $r$ 个向量。</p><p>由极大无关组的性质，任意 $r+1$ 个向量都能由这 $r$ 个向量线性表示，因而必线性相关，C 正确。A 错：可能 $s=r$（本身无关）；B、D 错：秩为 $r$ 只保证“存在”$r$ 个无关向量，不保证“任意”$r$ 个都相关或都无关。</p><p>选 C。</p>`
      },
      {
        id: 'exam-2324-1-s6',
        no: '二.6',
        type: 'single',
        chapter: 'ch04',
        points: 2,
        stem: String.raw`设 $A$ 是 $m\times n$ 矩阵，则线性方程组 $Ax=0$ 有非零解的充要条件是（　　）。`,
        options: [
          String.raw`矩阵 $A$ 的秩 $R(A)=m$`,
          String.raw`矩阵 $A$ 的秩 $R(A)=n$`,
          String.raw`矩阵 $A$ 的秩 $R(A)\lt m$`,
          String.raw`矩阵 $A$ 的秩 $R(A)\lt n$`
        ],
        answer: String.raw`D（$R(A)\lt n$）`,
        explain: String.raw`<p><b>题眼：</b>齐次方程组有非零解 $\iff$ 基础解系向量个数 $n-R(A)\gt0$。</p><p>未知数个数是列数 $n$（不是行数 $m$！）。$Ax=0$ 有非零解 $\iff R(A)\lt n$。若 $R(A)=n$ 则只有零解。</p><p>选 D。</p>`
      },
      {
        id: 'exam-2324-1-s7',
        no: '二.7',
        type: 'single',
        chapter: 'ch05',
        points: 2,
        stem: String.raw`已知 $3$ 是方阵 $A$ 的一个特征值，则 $A^2+A-I$ 必有特征值（　　）。`,
        options: [String.raw`$2$`, String.raw`$11$`, String.raw`$15$`, String.raw`$18$`],
        answer: String.raw`B（$11$）`,
        explain: String.raw`<p><b>题眼：</b>若 $\lambda$ 是 $A$ 的特征值，则 $f(A)$ 的特征值是 $f(\lambda)$。</p><p>$f(\lambda)=\lambda^2+\lambda-1$，代入 $\lambda=3$：$3^2+3-1=11$。</p><p>选 B。</p>`
      },
      {
        id: 'exam-2324-1-s8',
        no: '二.8',
        type: 'single',
        chapter: 'ch06',
        points: 2,
        stem: String.raw`若 $A$ 与 $B$ 为同阶正定矩阵，则下列结论中不正确的是（　　）。`,
        options: [
          String.raw`$A+B$ 正定`,
          String.raw`$A^T$ 正定`,
          String.raw`$kA\ (k\gt0)$ 正定`,
          String.raw`$AB$ 正定`
        ],
        answer: String.raw`D（$AB$ 正定不正确）`,
        explain: String.raw`<p><b>题眼：</b>正定矩阵必为实对称矩阵；$AB$ 一般连对称都不满足。</p><p>$A,B$ 正定 $\Rightarrow A^T=A$、$B^T=B$，且对任意 $x\neq0$ 有 $x^TAx\gt0,\ x^TBx\gt0$。于是 $x^T(A+B)x\gt0$，$x^T(kA)x=k\,x^TAx\gt0\ (k\gt0)$，故 A、B、C 都正确。</p><p>而 $(AB)^T=B^TA^T=BA$，一般 $AB\neq BA$，故 $AB$ 不一定是对称矩阵，更不一定正定。选 D。</p>`
      },
      {
        id: 'exam-2324-1-c1',
        no: '三.1',
        type: 'calc',
        chapter: 'ch01',
        points: 9,
        stem: String.raw`设 $D$ 为如下 4 阶行列式（原卷扫描件第 4 列被物理裁切，仅前 3 列可确认）：
$$D=\begin{vmatrix}-2&2&-4&\cdots\\4&-1&3&\cdots\\3&1&-2&\cdots\\2&0&5&\cdots\end{vmatrix}$$
求：(1) 行列式 $D$ 的值；(2) $4A_{12}-8A_{22}-6A_{32}-4A_{42}$ 的值（其中 $A_{ij}$ 为元素 $a_{ij}$ 的代数余子式）。`,
        answer: String.raw`(1) 原卷扫描裁切、无法完整确定，本题不作猜补；(2) $0$`,
        explain: String.raw`<p><b>题眼：</b>(2) 是第 2 列代数余子式的线性组合，系数恰好等于第 1 列元素的 $-2$ 倍——用“异列展开为零”秒杀。</p><p><b>第 (1) 问：</b>原卷扫描件第 4 列被物理裁切，无法确认全部元素（尤其第 3 行第 4 列），因此 $D$ 的值无法完整确定。按规范<b>原卷扫描裁切、无法完整确定，本题不作猜补</b>。</p><p><b>第 (2) 问：</b>第 1 列元素为 $(a_{11},a_{21},a_{31},a_{41})^T=(-2,4,3,2)^T$，而系数 $(4,-8,-6,-4)^T=-2\,(-2,4,3,2)^T$。由行列式展开定理的推广，某列元素与另一列对应代数余子式乘积之和为 $0$：
$$a_{11}A_{12}+a_{21}A_{22}+a_{31}A_{32}+a_{41}A_{42}=0.$$
所以
$$4A_{12}-8A_{22}-6A_{32}-4A_{42}=-2(a_{11}A_{12}+a_{21}A_{22}+a_{31}A_{32}+a_{41}A_{42})=-2\times0=0.$$</p>`
      },
      {
        id: 'exam-2324-1-c2',
        no: '三.2',
        type: 'calc',
        chapter: 'ch02',
        points: 9,
        stem: String.raw`解矩阵方程
$$\begin{pmatrix}3&5\\1&2\end{pmatrix}X=\begin{pmatrix}0&1\\1&0\end{pmatrix}.$$`,
        answer: String.raw`$X=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$`,
        explain: String.raw`<p><b>题眼：</b>形如 $AX=B$，先判 $A$ 可逆，再左乘 $A^{-1}$ 得 $X=A^{-1}B$。</p><p>记 $A=\begin{pmatrix}3&5\\1&2\end{pmatrix}$，$B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$。计算 $|A|=3\times2-5\times1=1\neq0$，故 $A$ 可逆。</p><p>由 2 阶求逆口诀“主对调、副变号、除行列式”：$A^{-1}=\begin{pmatrix}2&-5\\-1&3\end{pmatrix}$。</p><p>两边左乘 $A^{-1}$：$X=A^{-1}B=\begin{pmatrix}2&-5\\-1&3\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$。</p><p>验算：$AX=\begin{pmatrix}3&5\\1&2\end{pmatrix}\begin{pmatrix}-5&2\\3&-1\end{pmatrix}=\begin{pmatrix}0&1\\1&0\end{pmatrix}=B$。</p>`
      },
      {
        id: 'exam-2324-1-c3',
        no: '四.1',
        type: 'calc',
        chapter: 'ch04',
        points: 12,
        stem: String.raw`非齐次线性方程组
$$\begin{cases}-2x_1+x_2-x_3=-2,\\ x_1-2x_2+2x_3=k,\\ x_1+x_2-x_3=k^2,\end{cases}$$
问当 $k$ 取何值时有解？并求所有解。`,
        answer: String.raw`当 $k=1$ 或 $k=-2$ 时有解（均有无穷多解）。$k=1$ 时 $x=(1,0,0)^T+k_1(0,1,1)^T$；$k=-2$ 时 $x=(2,2,0)^T+k_1(0,1,1)^T$（$k_1$ 为任意常数）`,
        explain: String.raw`<p><b>题眼：</b>含参数非齐次方程组，增广矩阵化行阶梯形，盯最后一行常数项是否为 $0$。</p><p>对增广矩阵只作初等行变换：
$$\overline{A}=\left(\begin{array}{ccc|c}-2&1&-1&-2\\1&-2&2&k\\1&1&-1&k^2\end{array}\right)
\xrightarrow{r_1\leftrightarrow r_3}
\left(\begin{array}{ccc|c}1&1&-1&k^2\\1&-2&2&k\\-2&1&-1&-2\end{array}\right)$$
$$\xrightarrow{\substack{r_2-r_1\\r_3+2r_1}}
\left(\begin{array}{ccc|c}1&1&-1&k^2\\0&-3&3&k-k^2\\0&3&-3&2k^2-2\end{array}\right)
\xrightarrow{r_3+r_2}
\left(\begin{array}{ccc|c}1&1&-1&k^2\\0&-3&3&k-k^2\\0&0&0&k^2+k-2\end{array}\right).$$
有解 $\iff R(A)=R(\overline{A})\iff$ 最后一行常数项为 $0$：
$$k^2+k-2=(k-1)(k+2)=0\implies k=1\ \text{或}\ k=-2.$$
此时均有 $R(A)=R(\overline{A})=2\lt3$，有无穷多解。</p><p><b>当 $k=1$ 时：</b>
$$\left(\begin{array}{ccc|c}1&1&-1&1\\0&-3&3&0\\0&0&0&0\end{array}\right)\to\left(\begin{array}{ccc|c}1&0&0&1\\0&1&-1&0\\0&0&0&0\end{array}\right),$$
特解 $(1,0,0)^T$，基础解系 $(0,1,1)^T$，通解 $x=(1,0,0)^T+k_1(0,1,1)^T\ (k_1\in\mathbb{R})$。</p><p><b>当 $k=-2$ 时：</b>
$$\left(\begin{array}{ccc|c}1&1&-1&4\\0&-3&3&-6\\0&0&0&0\end{array}\right)\to\left(\begin{array}{ccc|c}1&0&0&2\\0&1&-1&2\\0&0&0&0\end{array}\right),$$
特解 $(2,2,0)^T$，基础解系仍为 $(0,1,1)^T$，通解 $x=(2,2,0)^T+k_1(0,1,1)^T\ (k_1\in\mathbb{R})$。</p>`
      },
      {
        id: 'exam-2324-1-c4',
        no: '四.2',
        type: 'calc',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`求向量组
$$\alpha_1=(1,2,1,1)^T,\quad \alpha_2=(-1,3,4,2)^T,\quad \alpha_3=(-2,1,3,1)^T,\quad \alpha_4=(1,2,6,1)^T$$
的一个极大无关组和这个向量组的秩。`,
        answer: String.raw`秩为 $3$；一个极大无关组为 $\alpha_1,\alpha_2,\alpha_4$，且 $\alpha_3=-\alpha_1+\alpha_2$`,
        explain: String.raw`<p><b>题眼：</b>向量组求秩与极大无关组——按列竖排拼矩阵，只作初等行变换化行最简形。</p><p>构造 $(\alpha_1,\alpha_2,\alpha_3,\alpha_4)$：
$$\begin{pmatrix}1&-1&-2&1\\2&3&1&2\\1&4&3&6\\1&2&1&1\end{pmatrix}
\xrightarrow{\substack{r_2-2r_1\\r_3-r_1\\r_4-r_1}}
\begin{pmatrix}1&-1&-2&1\\0&5&5&0\\0&5&5&5\\0&3&3&0\end{pmatrix}$$
$$\xrightarrow{\substack{r_3-r_2\\5r_4-3r_2}}
\begin{pmatrix}1&-1&-2&1\\0&5&5&0\\0&0&0&5\\0&0&0&0\end{pmatrix}
\to\begin{pmatrix}1&0&-1&0\\0&1&1&0\\0&0&0&1\\0&0&0&0\end{pmatrix}.$$
行最简形有 3 个非零行，故秩为 $3$；主元列是第 1、2、4 列，对应原向量 $\alpha_1,\alpha_2,\alpha_4$ 构成一个极大无关组（必须写原向量，不能抄化简后的列）。</p><p>第 3 列对应行最简形元素 $(-1,1,0,0)^T$，故 $\alpha_3=-\alpha_1+\alpha_2$。验算：$-\alpha_1+\alpha_2=(-1-1,-2+3,-1+4,-1+2)^T=(-2,1,3,1)^T=\alpha_3$。</p>`
      },
      {
        id: 'exam-2324-1-c5',
        no: '四.3',
        type: 'calc',
        chapter: 'ch05',
        points: 10,
        stem: String.raw`已知矩阵
$$A=\begin{pmatrix}3&1\\5&-1\end{pmatrix},$$
求矩阵 $A$ 的特征值与特征向量，并判断 $A$ 是否可以对角化。`,
        answer: String.raw`$\lambda_1=4$ 对应 $k_1(1,1)^T\ (k_1\neq0)$；$\lambda_2=-2$ 对应 $k_2(1,-5)^T\ (k_2\neq0)$；有 2 个互异特征值，故 $A$ 可以对角化`,
        explain: String.raw`<p><b>题眼：</b>求 $|\lambda E-A|=0$ 的根 → 对每个 $\lambda$ 解 $(\lambda E-A)x=0$ → 看无关特征向量个数判能否对角化。</p><p>特征多项式：
$$|\lambda E-A|=\begin{vmatrix}\lambda-3&-1\\-5&\lambda+1\end{vmatrix}=(\lambda-3)(\lambda+1)-5=\lambda^2-2\lambda-8=(\lambda-4)(\lambda+2),$$
故特征值 $\lambda_1=4,\ \lambda_2=-2$。</p><p>$\lambda_1=4$ 时，$4E-A=\begin{pmatrix}1&-1\\-5&5\end{pmatrix}\to\begin{pmatrix}1&-1\\0&0\end{pmatrix}$，基础解系 $\xi_1=(1,1)^T$，对应全部特征向量 $k_1(1,1)^T\ (k_1\neq0)$。</p><p>$\lambda_2=-2$ 时，$-2E-A=\begin{pmatrix}-5&-1\\-5&-1\end{pmatrix}\to\begin{pmatrix}1&1\\0&0\end{pmatrix}$，基础解系 $\xi_2=(1,-5)^T$，对应全部特征向量 $k_2(1,-5)^T\ (k_2\neq0)$。</p><p>2 阶方阵 $A$ 有 2 个互不相同的特征值，故有 2 个线性无关特征向量，$A$ 可以相似对角化。取 $P=\begin{pmatrix}1&1\\1&-5\end{pmatrix}$，则 $P^{-1}AP=\begin{pmatrix}4&0\\0&-2\end{pmatrix}$。验算：$\mathrm{tr}(A)=2=4+(-2)$，$|A|=-8=4\times(-2)$。</p>`
      },
      {
        id: 'exam-2324-1-c6',
        no: '四.4',
        type: 'calc',
        chapter: 'ch06',
        points: 12,
        stem: String.raw`设有二次型 $f(x_1,x_2,x_3)=2x_1^2+x_2^2+4x_3^2+4x_2x_3$。
(1) 写出二次型的矩阵；
(2) 用正交变换法化二次型为标准形。`,
        answer: String.raw`(1) $A=\begin{pmatrix}2&0&0\\0&1&2\\0&2&4\end{pmatrix}$；(2) 取 $Q=\begin{pmatrix}0&1&0\\-\frac2{\sqrt5}&0&\frac1{\sqrt5}\\\frac1{\sqrt5}&0&\frac2{\sqrt5}\end{pmatrix}$，作 $x=Qy$，得 $f=2y_2^2+5y_3^2$`,
        explain: String.raw`<p><b>题眼：</b>三元二次型正交变换五步流水线：写 $A$（交叉项除 2）→ 求特征值 → 求特征向量 → 单位化拼 $Q$ → 写标准形。</p><p><b>(1)</b> 平方项系数放对角元，交叉项 $4x_2x_3$ 除以 2 后对称放在 $(2,3),(3,2)$：
$$A=\begin{pmatrix}2&0&0\\0&1&2\\0&2&4\end{pmatrix}.$$</p><p><b>(2)</b> 求特征值：
$$|\lambda E-A|=\begin{vmatrix}\lambda-2&0&0\\0&\lambda-1&-2\\0&-2&\lambda-4\end{vmatrix}=(\lambda-2)[(\lambda-1)(\lambda-4)-4]=\lambda(\lambda-2)(\lambda-5),$$
故 $\lambda_1=0,\ \lambda_2=2,\ \lambda_3=5$。</p><p>对应特征向量：$\lambda_1=0$ 得 $\xi_1=(0,-2,1)^T$；$\lambda_2=2$ 得 $\xi_2=(1,0,0)^T$；$\lambda_3=5$ 得 $\xi_3=(0,1,2)^T$。三个特征值互异，特征向量已两两正交。</p><p>单位化：$\eta_1=(0,-\frac2{\sqrt5},\frac1{\sqrt5})^T$，$\eta_2=(1,0,0)^T$，$\eta_3=(0,\frac1{\sqrt5},\frac2{\sqrt5})^T$。按列拼成正交矩阵
$$Q=\begin{pmatrix}0&1&0\\-\frac2{\sqrt5}&0&\frac1{\sqrt5}\\\frac1{\sqrt5}&0&\frac2{\sqrt5}\end{pmatrix}.$$
作正交变换 $x=Qy$，得标准形 $f=0y_1^2+2y_2^2+5y_3^2=2y_2^2+5y_3^2$。注意 $Q$ 的列顺序与标准形系数顺序一一对应。</p>`
      },
      {
        id: 'exam-2324-1-p1',
        no: '五',
        type: 'proof',
        chapter: 'ch04',
        points: 6,
        stem: String.raw`已知向量组 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 线性无关，设有
$$\beta_1=\alpha_1+\alpha_2,\quad \beta_2=\alpha_2+\alpha_3,\quad \beta_3=\alpha_3+\alpha_4,\quad \beta_4=\alpha_4+\alpha_1,$$
判断向量组 $\beta_1,\beta_2,\beta_3,\beta_4$ 的线性相关性并证明。`,
        answer: String.raw`线性相关`,
        explain: String.raw`<p><b>题眼：</b>循环相加结构，先尝试直接组合出零向量。</p><p><b>证明：</b>直接计算
$$\beta_1-\beta_2+\beta_3-\beta_4=(\alpha_1+\alpha_2)-(\alpha_2+\alpha_3)+(\alpha_3+\alpha_4)-(\alpha_4+\alpha_1)=0.$$
存在不全为零的系数 $1,-1,1,-1$，使 $\beta_1,\beta_2,\beta_3,\beta_4$ 的线性组合等于零向量。按线性相关定义，向量组 $\beta_1,\beta_2,\beta_3,\beta_4$ <b>线性相关</b>。</p><p><b>规律：</b>首尾循环相加 $\alpha_1+\alpha_2,\alpha_2+\alpha_3,\dots,\alpha_m+\alpha_1$，$m$ 为奇数时线性无关、$m$ 为偶数时线性相关。</p>`
      }
    ]
  });

  groups.push({
    id: 'exam-2223-a',
    category: 'exam',
    title: '22-23 第二学期 A 卷',
    shortTitle: '22-23 A 卷',
    source: '试题/7c3d018c50ffd59bd1acdb928539daa2.docx（内嵌照片 image1/image2，经 _work/exam_blueprint.md 4.2 人工清洗与原图核对）',
    note: '原卷 26 题（判断 10 + 填空 5 + 选择 5 + 计算 5 + 证明 1）；OCR 漏识/误识处已按 blueprint 4.2 与原图校正（四.1 补回第 2 行；四.3 的 α3 已校正；三.1/三.2 已清洗）',
    items: [
      {
        id: 'exam-2223-a-j1',
        no: '一.1',
        type: 'judge',
        chapter: 'ch01',
        points: 2,
        stem: String.raw`行列式任意两行元素不成比例，则行列式一定不为零。`,
        answer: String.raw`错误（F）`,
        explain: String.raw`<p><b>题眼：</b>两行不成比例只是“任意两行线性无关”的必要表象，3 阶以上可能存在三行线性相关但两两不成比例。</p><p>反例：$D=\begin{vmatrix}1&2&3\\4&5&6\\7&8&9\end{vmatrix}=0$，但任意两行都不成比例。</p><p>故命题错误（F）。（仅 2 阶行列式时，两行不成比例才等价于行列式非零。）</p>`
      },
      {
        id: 'exam-2223-a-j2',
        no: '一.2',
        type: 'judge',
        chapter: 'ch05',
        points: 2,
        stem: String.raw`若矩阵 $A$ 满足 $A^2=A$，则 $|A|=1$ 或 $|A|=0$。`,
        answer: String.raw`正确（T）`,
        explain: String.raw`<p><b>题眼：</b>由矩阵多项式 $A^2-A=O$ 推特征值满足 $\lambda^2-\lambda=0$。</p><p>设 $\lambda$ 为 $A$ 的任一特征值，则 $\lambda^2=\lambda$，故 $\lambda=0$ 或 $1$。所有特征值乘积等于 $|A|$，所以 $|A|=0$ 或 $1$。</p><p>故命题正确（T）。</p>`
      },
      {
        id: 'exam-2223-a-j3',
        no: '一.3',
        type: 'judge',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`设 $B,C,X$ 都是 $n$ 阶方阵，$B$ 可逆，且 $XB=C$，则 $X=B^{-1}C$。`,
        answer: String.raw`错误（F）`,
        explain: String.raw`<p><b>题眼：</b>$X$ 在 $B$ 的左边，要消去 $B$ 应在等式<b>右边</b>乘 $B^{-1}$。</p><p>由 $XB=C$ 两边右乘 $B^{-1}$，得 $X=CB^{-1}$，而不是 $B^{-1}C$。矩阵乘法不可交换，左右乘位置必须对应。</p><p>故命题错误（F）。</p>`
      },
      {
        id: 'exam-2223-a-j4',
        no: '一.4',
        type: 'judge',
        chapter: 'ch03',
        points: 2,
        stem: String.raw`两个初等矩阵的乘积矩阵仍是初等矩阵。`,
        answer: String.raw`错误（F）`,
        explain: String.raw`<p><b>题眼：</b>初等矩阵乘积一定可逆，但未必还是一次初等变换对应的矩阵。</p><p>反例：$E(1,2)E(1(2))=\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}2&0\\0&1\end{pmatrix}=\begin{pmatrix}0&1\\2&0\end{pmatrix}$，它不是对单位阵做一次初等变换得到的矩阵，不是初等矩阵。</p><p>故命题错误（F）。</p>`
      },
      {
        id: 'exam-2223-a-j5',
        no: '一.5',
        type: 'judge',
        chapter: 'ch04',
        points: 2,
        stem: String.raw`若存在不全为零的数 $k_1,k_2,k_3$，使得 $k_1\alpha_1+k_2\alpha_2+k_3\alpha_3=0$，则向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性相关。`,
        answer: String.raw`正确（T）`,
        explain: String.raw`<p><b>题眼：</b>这正是线性相关的定义。</p><p>存在不全为零的一组系数使向量组的线性组合等于零向量，则称该向量组线性相关。</p><p>故命题正确（T）。</p>`
      },
      {
        id: 'exam-2223-a-j6',
        no: '一.6',
        type: 'judge',
        chapter: 'ch04',
        points: 2,
        stem: String.raw`设 $A$ 为 4 阶矩阵且 $r(A)=2$，则矩阵 $A$ 的任意 2 个列向量线性无关。`,
        answer: String.raw`错误（F）`,
        explain: String.raw`<p><b>题眼：</b>秩为 $r$ 只说明“存在”$r$ 个线性无关的列向量，不说明“任意”$r$ 个都无关。</p><p>反例：$A=\begin{pmatrix}1&1&0&0\\0&0&1&0\\0&0&0&0\\0&0&0&0\end{pmatrix}$，$r(A)=2$，但第 1、2 列完全相同，线性相关。</p><p>故命题错误（F）。</p>`
      },
      {
        id: 'exam-2223-a-j7',
        no: '一.7',
        type: 'judge',
        chapter: 'ch05',
        points: 2,
        stem: String.raw`设 $n$ 阶矩阵 $A$ 与 $B$ 相似，则对任意常数 $k$，$kE-A$ 与 $kE-B$ 相似。`,
        answer: String.raw`正确（T）`,
        explain: String.raw`<p><b>题眼：</b>用相似定义 $B=P^{-1}AP$ 直接凑。</p><p>因 $A\sim B$，存在可逆矩阵 $P$ 使 $B=P^{-1}AP$。则
$$kE-B=kE-P^{-1}AP=P^{-1}(kE-A)P,$$
故 $kE-A\sim kE-B$。</p><p>所以命题正确（T）。</p>`
      },
      {
        id: 'exam-2223-a-j8',
        no: '一.8',
        type: 'judge',
        chapter: 'ch04',
        points: 2,
        stem: String.raw`设 $V_1,V_2$ 是 $Ax=b$ 的解向量，则 $2V_1-V_2$ 仍是 $Ax=b$ 的解向量。`,
        answer: String.raw`正确（T）`,
        explain: String.raw`<p><b>题眼：</b>解的线性组合系数之和 $=2+(-1)=1$，仍是非齐次解。</p><p>因为 $AV_1=b,\ AV_2=b$，所以
$$A(2V_1-V_2)=2AV_1-AV_2=2b-b=b.$$
故 $2V_1-V_2$ 仍是 $Ax=b$ 的解。命题正确（T）。</p>`
      },
      {
        id: 'exam-2223-a-j9',
        no: '一.9',
        type: 'judge',
        chapter: 'ch05',
        points: 2,
        stem: String.raw`实对称矩阵一定可以相似对角化。`,
        answer: String.raw`正确（T）`,
        explain: String.raw`<p><b>题眼：</b>实对称矩阵的必考性质。</p><p>实对称矩阵的特征值全为实数，且属于不同特征值的特征向量必正交；重根也有足够多的线性无关特征向量，因此一定能（正交）相似对角化，即存在正交矩阵 $Q$ 使 $Q^TAQ=\Lambda$。</p><p>故命题正确（T）。</p>`
      },
      {
        id: 'exam-2223-a-j10',
        no: '一.10',
        type: 'judge',
        chapter: 'ch06',
        points: 2,
        stem: String.raw`$n$ 元实二次型的系数矩阵不一定是实对称矩阵。`,
        answer: String.raw`错误（F）`,
        explain: String.raw`<p><b>题眼：</b>二次型的矩阵写法规定交叉项系数除以 2 后对称放置。</p><p>任意实二次型 $f(x)=x^TAx$ 总可以取 $A$ 为实对称矩阵（若原矩阵不对称，可用 $\frac{A+A^T}{2}$ 代替且二次型值不变）。二次型的系数矩阵就是实对称矩阵。</p><p>故命题错误（F）。</p>`
      },
      {
        id: 'exam-2223-a-f1',
        no: '二.1',
        type: 'fill',
        chapter: 'ch01',
        points: 2,
        stem: String.raw`行列式 $\begin{vmatrix}1&2&5\\3&1&-1\\2&0&2\end{vmatrix}$ 中的代数余子式 $A_{11}+A_{13}=$ ____。`,
        answer: String.raw`$0$`,
        explain: String.raw`<p><b>题眼：</b>代数余子式 $A_{ij}=(-1)^{i+j}M_{ij}$，注意符号与划行划列。</p><p>$A_{11}=(-1)^{1+1}\begin{vmatrix}1&-1\\0&2\end{vmatrix}=1\times(2-0)=2$。</p><p>$A_{13}=(-1)^{1+3}\begin{vmatrix}3&1\\2&0\end{vmatrix}=1\times(0-2)=-2$。</p><p>故 $A_{11}+A_{13}=2+(-2)=0$。</p>`
      },
      {
        id: 'exam-2223-a-f2',
        no: '二.2',
        type: 'fill',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`设 $A$ 为 3 阶矩阵，且 $|A|=4$，则 $|-2A^{-1}|=$ ____。`,
        answer: String.raw`$-2$`,
        explain: String.raw`<p><b>题眼：</b>数乘矩阵的行列式提 $n$ 次方，逆矩阵行列式取倒数。</p><p>$|-2A^{-1}|=(-2)^3|A^{-1}|=-8\cdot\frac1{|A|}=-8\cdot\frac14=-2$。</p><p>故填 $-2$。</p>`
      },
      {
        id: 'exam-2223-a-f3',
        no: '二.3',
        type: 'fill',
        chapter: 'ch04',
        points: 2,
        stem: String.raw`已知列向量组 $\alpha,\beta,\gamma$ 线性无关，则 $r(\alpha,\alpha+\beta,\alpha+\beta+\gamma)=$ ____。`,
        answer: String.raw`$3$`,
        explain: String.raw`<p><b>题眼：</b>线性无关向量组经可逆线性变换得到的新向量组仍线性无关。</p><p>由
$$(\alpha,\ \alpha+\beta,\ \alpha+\beta+\gamma)=(\alpha,\beta,\gamma)\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix},$$
过渡矩阵为上三角矩阵，行列式 $=1\neq0$，可逆，故新向量组线性无关，秩为 $3$。</p><p>故填 $3$。</p>`
      },
      {
        id: 'exam-2223-a-f4',
        no: '二.4',
        type: 'fill',
        chapter: 'ch05',
        points: 2,
        stem: String.raw`设 $A$ 满足 $A^2-5A+6E=O$，则 $A$ 必有特征值 ____。`,
        answer: String.raw`$2$ 或 $3$`,
        explain: String.raw`<p><b>题眼：</b>$f(A)=O\Rightarrow f(\lambda)=0$。</p><p>设 $\lambda$ 为 $A$ 的特征值，$A\xi=\lambda\xi\ (\xi\neq0)$，则 $(A^2-5A+6E)\xi=(\lambda^2-5\lambda+6)\xi=0$，故
$$\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)=0\implies\lambda=2\ \text{或}\ 3.$$
故填 $2$ 或 $3$。</p>`
      },
      {
        id: 'exam-2223-a-f5',
        no: '二.5',
        type: 'fill',
        chapter: 'ch06',
        points: 2,
        stem: String.raw`若矩阵 $A=\begin{pmatrix}1&1&2\\1&2&3\\2&3&x\end{pmatrix}$ 为正定矩阵，则 $x$ 满足的条件为 ____。`,
        answer: String.raw`$x\gt5$`,
        explain: String.raw`<p><b>题眼：</b>顺序主子式全大于 0。</p><p>$\Delta_1=1\gt0$；$\Delta_2=\begin{vmatrix}1&1\\1&2\end{vmatrix}=2-1=1\gt0$；$\Delta_3=|A|=1(2x-9)-1(x-6)+2(3-4)=x-5$。</p><p>要求 $\Delta_3\gt0$，故 $x\gt5$。填 $x\gt5$。</p>`
      },
      {
        id: 'exam-2223-a-s1',
        no: '三.1',
        type: 'single',
        chapter: 'ch01',
        points: 2,
        stem: String.raw`已知 $a_{13}a_{2k}a_{34}a_{4l}$ 是 4 阶行列式中带正号的项，则（　　）。`,
        options: [
          String.raw`$k=1,\ l=2$`,
          String.raw`$k=2,\ l=1$`,
          String.raw`$k=1,\ l=1$`,
          String.raw`$k=2,\ l=2$`
        ],
        answer: String.raw`B（$k=2,\ l=1$）`,
        explain: String.raw`<p><b>题眼：</b>行标已为自然序 $1,2,3,4$，列标排列 $(3,k,4,l)$ 的逆序数决定符号，偶数为正、奇数为负。</p><p>列标必须是 $1,2,3,4$ 的排列，故 $\{k,l\}=\{1,2\}$。若 $k=2,l=1$，排列 $3241$，逆序数 $\tau=4$ 为偶数，带正号；若 $k=1,l=2$，排列 $3142$，逆序数 $\tau=3$ 为奇数，带负号。</p><p>故选 B。</p>`
      },
      {
        id: 'exam-2223-a-s2',
        no: '三.2',
        type: 'single',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`已知 $A,B,C$ 均为 $n$ 阶矩阵，下列说法正确的是（　　）。`,
        options: [
          String.raw`若 $AB=AC$，且 $A\neq O$，则 $B=C$`,
          String.raw`若 $AB=O$，则 $A=O$ 或 $B=O$`,
          String.raw`$(A+B)(A-B)=A^2-B^2$`,
          String.raw`若 $AB=O$，且 $|A|\neq0$，则 $B=O$`
        ],
        answer: String.raw`D`,
        explain: String.raw`<p><b>题眼：</b>矩阵无消去律、有零因子、不可交换；但可逆矩阵可以消去。</p><p>A 错：$A\neq O$ 不可逆时不能消去；B 错：$AB=O$ 不一定有 $A=O$ 或 $B=O$；C 错：$(A+B)(A-B)=A^2-AB+BA-B^2\neq A^2-B^2$（一般 $AB\neq BA$）；D 对：$|A|\neq0$ 说明 $A$ 可逆，左乘 $A^{-1}$ 得 $B=A^{-1}O=O$。</p><p>故选 D。</p>`
      },
      {
        id: 'exam-2223-a-s3',
        no: '三.3',
        type: 'single',
        chapter: 'ch04',
        points: 2,
        stem: String.raw`已知 $A$ 为 $n$ 阶矩阵，下列命题中错误的是（　　）。`,
        options: [
          String.raw`若 $|A|\neq0$，则 $R(A)=n$`,
          String.raw`若线性方程组 $AX=0$ 有非零解，则 $R(A)\lt n$`,
          String.raw`若线性方程组 $AX=b$ 有解，则 $R(A)\lt n$`,
          String.raw`若线性方程组 $AX=b$ 有唯一解，则 $R(A)=n$`
        ],
        answer: String.raw`C`,
        explain: String.raw`<p><b>题眼：</b>$Ax=b$ 有解只需 $R(A)=R(\overline A)$，不要求 $R(A)\lt n$；有唯一解才是 $R(A)=R(\overline A)=n$。</p><p>A、B 正确（方阵 $|A|\neq0\iff R(A)=n$；齐次有非零解 $\iff R(A)\lt n$）；D 正确（唯一解 $\iff R(A)=R(\overline A)=n$）。C 错误：$Ax=b$ 有解时若 $R(A)=n$ 是唯一解，并非一定 $R(A)\lt n$。</p><p>故选 C。</p>`
      },
      {
        id: 'exam-2223-a-s4',
        no: '三.4',
        type: 'single',
        chapter: 'ch06',
        points: 2,
        stem: String.raw`已知向量 $\alpha_1,\alpha_2$ 是实对称矩阵的两个不同特征值的特征向量，则 $\alpha_1,\alpha_2$ 的内积为（　　）。`,
        options: [String.raw`$1$`, String.raw`$-1$`, String.raw`$0$`, String.raw`不确定`],
        answer: String.raw`C（$0$）`,
        explain: String.raw`<p><b>题眼：</b>实对称矩阵属于不同特征值的特征向量必正交。</p><p>设 $A\alpha_1=\lambda_1\alpha_1,\ A\alpha_2=\lambda_2\alpha_2$，$\lambda_1\neq\lambda_2$。由 $A^T=A$ 可推出 $(\lambda_1-\lambda_2)\alpha_1^T\alpha_2=0$，故 $\alpha_1^T\alpha_2=[\alpha_1,\alpha_2]=0$。</p><p>选 C。</p>`
      },
      {
        id: 'exam-2223-a-s5',
        no: '三.5',
        type: 'single',
        chapter: 'ch06',
        points: 2,
        stem: String.raw`设 $n$ 阶矩阵 $A$ 与 $B$ 合同，则（　　）。`,
        options: [
          String.raw`$A\sim B$（相似）`,
          String.raw`$A=B$`,
          String.raw`$|A|=|B|$`,
          String.raw`$A\cong B$（等价）`
        ],
        answer: String.raw`D（$A\cong B$，即等价）`,
        explain: String.raw`<p><b>题眼：</b>合同 $C^TAC=B\ (C$ 可逆$)$ 蕴含等价（同型且同秩），但不一定相似。</p><p>由 $C$ 可逆，取 $P=C^T,\ Q=C$，有 $PAQ=B$，故 $A,B$ 等价，D 正确。合同一般不同行列式（除非 $|C^T C|=1$），也不一定相似或相等，A、B、C 均不一定成立。</p><p>选 D。</p>`
      },
      {
        id: 'exam-2223-a-c1',
        no: '四.1',
        type: 'calc',
        chapter: 'ch01',
        points: 10,
        stem: String.raw`计算行列式
$$D=\begin{vmatrix}2&1&-5&1\\1&-3&0&-6\\0&2&-1&2\\1&4&-7&6\end{vmatrix}.$$`,
        answer: String.raw`$D=27$`,
        explain: String.raw`<p><b>题眼：</b>数字型 4 阶行列式，第 2 行第 1 列有 $1$，用它把第 1 列其余元素全消成 $0$ 再降阶。</p><p>作 $r_1\leftrightarrow r_2$（行列式变号）：
$$D=-\begin{vmatrix}1&-3&0&-6\\2&1&-5&1\\0&2&-1&2\\1&4&-7&6\end{vmatrix}
\xrightarrow{\substack{r_2-2r_1\\r_4-r_1}}
-\begin{vmatrix}1&-3&0&-6\\0&7&-5&13\\0&2&-1&2\\0&7&-7&12\end{vmatrix}.$$
按第 1 列展开：
$$D=-\begin{vmatrix}7&-5&13\\2&-1&2\\7&-7&12\end{vmatrix}
\xrightarrow{r_3-r_1}
-\begin{vmatrix}7&-5&13\\2&-1&2\\0&-2&-1\end{vmatrix}.$$
计算 3 阶行列式：$7[(-1)(-1)-2(-2)]+5[2(-1)-2\cdot0]+13[2(-2)-(-1)\cdot0]=35-10-52=-27$。故 $D=-(-27)=27$。</p>`
      },
      {
        id: 'exam-2223-a-c2',
        no: '四.2',
        type: 'calc',
        chapter: 'ch02',
        points: 10,
        stem: String.raw`设矩阵
$$A=\begin{pmatrix}1&-2&0\\4&-6&3\\2&-3&2\end{pmatrix},$$
求 $A$ 的逆矩阵 $A^{-1}$。`,
        answer: String.raw`$A^{-1}=\begin{pmatrix}-3&4&-6\\-2&2&-3\\0&-1&2\end{pmatrix}$`,
        explain: String.raw`<p><b>题眼：</b>3 阶求逆优先用 $(A\mid E)\xrightarrow{\text{仅初等行变换}}(E\mid A^{-1})$，也可用伴随矩阵法。</p><p>先算 $|A|=1\cdot(-12+9)-(-2)(8-6)= -3+4=1\neq0$，故 $A$ 可逆。</p><p>对 $(A\mid E)$ 作初等行变换（只做行变换）：
$$\left(\begin{array}{ccc|ccc}1&-2&0&1&0&0\\4&-6&3&0&1&0\\2&-3&2&0&0&1\end{array}\right)\longrightarrow\left(\begin{array}{ccc|ccc}1&0&0&-3&4&-6\\0&1&0&-2&2&-3\\0&0&1&0&-1&2\end{array}\right).$$
故 $A^{-1}=\begin{pmatrix}-3&4&-6\\-2&2&-3\\0&-1&2\end{pmatrix}$。</p><p>验算：$A A^{-1}=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}=E$。</p>`
      },
      {
        id: 'exam-2223-a-c3',
        no: '四.3',
        type: 'calc',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`求向量组
$$\alpha_1=\begin{pmatrix}1\\0\\2\\0\end{pmatrix},\quad \alpha_2=\begin{pmatrix}0\\3\\1\\0\end{pmatrix},\quad \alpha_3=\begin{pmatrix}3\\3\\7\\0\end{pmatrix},\quad \alpha_4=\begin{pmatrix}-1\\1\\2\\-4\end{pmatrix}$$
的秩和一个极大线性无关组，并用所求的极大无关组表示其余向量。`,
        answer: String.raw`秩为 $3$；一个极大无关组为 $\alpha_1,\alpha_2,\alpha_4$，且 $\alpha_3=3\alpha_1+\alpha_2$`,
        explain: String.raw`<p><b>题眼：</b>按列竖排拼矩阵，只做初等行变换化行最简形；主元列对应原向量即极大无关组。</p><p>构造 $(\alpha_1,\alpha_2,\alpha_3,\alpha_4)$：
$$\begin{pmatrix}1&0&3&-1\\0&3&3&1\\2&1&7&2\\0&0&0&-4\end{pmatrix}
\xrightarrow{r_3-2r_1}
\begin{pmatrix}1&0&3&-1\\0&3&3&1\\0&1&1&4\\0&0&0&-4\end{pmatrix}
\xrightarrow{r_2\leftrightarrow r_3}
\begin{pmatrix}1&0&3&-1\\0&1&1&4\\0&3&3&1\\0&0&0&-4\end{pmatrix}$$
$$\xrightarrow{r_3-3r_2}
\begin{pmatrix}1&0&3&-1\\0&1&1&4\\0&0&0&-11\\0&0&0&-4\end{pmatrix}
\to\begin{pmatrix}1&0&3&0\\0&1&1&0\\0&0&0&1\\0&0&0&0\end{pmatrix}.$$
主元位于第 1、2、4 列，故秩为 $3$，一个极大线性无关组为 $\alpha_1,\alpha_2,\alpha_4$。第 3 列对应行最简形 $(3,1,0,0)^T$，故 $\alpha_3=3\alpha_1+\alpha_2$。</p><p>验算：$3\alpha_1+\alpha_2=(3,0,6,0)^T+(0,3,1,0)^T=(3,3,7,0)^T=\alpha_3$。</p>`
      },
      {
        id: 'exam-2223-a-c4',
        no: '四.4',
        type: 'calc',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`讨论线性方程组
$$\begin{cases}x_1+x_2+x_3+x_4=1,\\ x_2+2x_3+2x_4=6,\\ 3x_1+2x_2+x_3+x_4=a,\end{cases}$$
当参数 $a$ 取何值时，方程组无解？有无穷多解？在方程组有无穷多解的情况下，求出其通解。`,
        answer: String.raw`$a\neq-3$ 时无解；$a=-3$ 时有无穷多解，通解 $x=(-5,6,0,0)^T+k_1(1,-2,1,0)^T+k_2(1,-2,0,1)^T$（$k_1,k_2$ 为任意常数）`,
        explain: String.raw`<p><b>题眼：</b>含参非齐次方程组，只看增广矩阵化阶梯形后最后一行的常数项。</p><p>对增广矩阵作初等行变换：
$$\overline{A}=\left(\begin{array}{cccc|c}1&1&1&1&1\\0&1&2&2&6\\3&2&1&1&a\end{array}\right)
\xrightarrow{r_3-3r_1}
\left(\begin{array}{cccc|c}1&1&1&1&1\\0&1&2&2&6\\0&-1&-2&-2&a-3\end{array}\right)
\xrightarrow{r_3+r_2}
\left(\begin{array}{cccc|c}1&1&1&1&1\\0&1&2&2&6\\0&0&0&0&a+3\end{array}\right).$$
当 $a+3\neq0$，即 $a\neq-3$ 时，$R(A)=2\lt R(\overline A)=3$，方程组<b>无解</b>。</p><p>当 $a=-3$ 时，$R(A)=R(\overline A)=2\lt4$，有无穷多解。继续化行最简形：
$$\to\left(\begin{array}{cccc|c}1&0&-1&-1&-5\\0&1&2&2&6\\0&0&0&0&0\end{array}\right).$$
取 $x_3,x_4$ 为自由变量，令全为 $0$ 得特解 $\eta^*=(-5,6,0,0)^T$；齐次组分别令 $(x_3,x_4)=(1,0),(0,1)$ 得基础解系 $\xi_1=(1,-2,1,0)^T,\ \xi_2=(1,-2,0,1)^T$。</p><p>故通解为 $x=(-5,6,0,0)^T+k_1(1,-2,1,0)^T+k_2(1,-2,0,1)^T$（$k_1,k_2$ 为任意常数）。</p>`
      },
      {
        id: 'exam-2223-a-c5',
        no: '四.5',
        type: 'calc',
        chapter: 'ch06',
        points: 10,
        stem: String.raw`用正交变换 $x=Qy$ 将二次型
$$f(x_1,x_2,x_3)=x_1^2+x_2^2+x_3^2+2x_1x_3$$
化为标准形，写出相应的正交变换 $x=Qy$ 及所化成的标准形。`,
        answer: String.raw`取 $Q=\begin{pmatrix}-\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\\0&1&0\\\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\end{pmatrix}$，作 $x=Qy$，化为 $f=y_2^2+2y_3^2$`,
        explain: String.raw`<p><b>题眼：</b>三元二次型正交变换：写矩阵 → 求特征值 → 求特征向量 → 单位化拼 $Q$ → 写标准形。</p><p>二次型矩阵（平方项系数放对角，交叉项 $2x_1x_3$ 除以 2 得非对角元 $1$）：
$$A=\begin{pmatrix}1&0&1\\0&1&0\\1&0&1\end{pmatrix}.$$
特征多项式 $|\lambda E-A|=\begin{vmatrix}\lambda-1&0&-1\\0&\lambda-1&0\\-1&0&\lambda-1\end{vmatrix}=\lambda(\lambda-1)(\lambda-2)$，特征值 $\lambda_1=0,\ \lambda_2=1,\ \lambda_3=2$。</p><p>对应特征向量：$\lambda_1=0$ 得 $\xi_1=(-1,0,1)^T$；$\lambda_2=1$ 得 $\xi_2=(0,1,0)^T$；$\lambda_3=2$ 得 $\xi_3=(1,0,1)^T$。不同特征值对应的特征向量已两两正交。</p><p>单位化：$\eta_1=(-\frac{\sqrt2}{2},0,\frac{\sqrt2}{2})^T$，$\eta_2=(0,1,0)^T$，$\eta_3=(\frac{\sqrt2}{2},0,\frac{\sqrt2}{2})^T$。按列拼得
$$Q=\begin{pmatrix}-\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\\0&1&0\\\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\end{pmatrix}.$$
作正交变换 $x=Qy$，标准形为 $f=0y_1^2+1y_2^2+2y_3^2=y_2^2+2y_3^2$。</p>`
      },
      {
        id: 'exam-2223-a-p1',
        no: '五',
        type: 'proof',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`已知向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，且
$$\beta_1=\alpha_1-2\alpha_2,\quad \beta_2=\alpha_2-2\alpha_3,\quad \beta_3=\alpha_3-2\alpha_1.$$
证明：向量组 $\beta_1,\beta_2,\beta_3$ 线性无关。`,
        answer: String.raw`证明见解析（系数行列式 $|C|=-7\neq0$，仅有零解 $k_1=k_2=k_3=0$）`,
        explain: String.raw`<p><b>题眼：</b>抽象向量组线性无关证明四步模板：设组合为零 → 代入合并 → 由 $\alpha_i$ 无关得齐次方程 → 算系数行列式。</p><p><b>证明：</b>设 $k_1\beta_1+k_2\beta_2+k_3\beta_3=0$，代入 $\beta_i$ 并按 $\alpha_1,\alpha_2,\alpha_3$ 合并：
$$k_1(\alpha_1-2\alpha_2)+k_2(\alpha_2-2\alpha_3)+k_3(\alpha_3-2\alpha_1)=0,$$
即
$$(k_1-2k_3)\alpha_1+(-2k_1+k_2)\alpha_2+(-2k_2+k_3)\alpha_3=0.$$
因 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，各系数全为 $0$：
$$\begin{cases}k_1-2k_3=0,\\ -2k_1+k_2=0,\\ -2k_2+k_3=0.\end{cases}$$
系数行列式
$$|C|=\begin{vmatrix}1&0&-2\\-2&1&0\\0&-2&1\end{vmatrix}=1-8=-7\neq0.$$
故该齐次方程组仅有零解 $k_1=k_2=k_3=0$，所以 $\beta_1,\beta_2,\beta_3$ 线性无关。证毕。</p>`
      }
    ]
  });

  groups.push({
    id: 'exam-1819a',
    category: 'exam',
    title: '18-19 第二学期 A 卷（同 试卷 34 A 卷）',
    shortTitle: '18-19 A 卷',
    source: '试题/18-19线代第二学期A卷.pdf（原题）；参考答案来自 试题/线性代数试卷34.pdf A 卷',
    note: '原卷 21 题（判断 5 + 填空 5 + 选择 5 + 计算 5 + 证明 1）；18-19 A 卷与试卷 34 A 卷为完全同卷，合并为 1 组，答案按试卷 34 A 卷参考答案并经验算核对',
    items: [
      {
        id: 'exam-1819a-j1',
        no: '一.1',
        type: 'judge',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`若 $A\neq O$，则矩阵 $A$ 可逆。`,
        answer: String.raw`错误（×）`,
        explain: String.raw`<p><b>题眼：</b>“非零矩阵”不等于“可逆矩阵”，可逆要求 $|A|\neq0$。</p><p>反例：$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}\neq O$，但 $|A|=0$，不可逆。</p><p>故命题错误（×）。</p>`
      },
      {
        id: 'exam-1819a-j2',
        no: '一.2',
        type: 'judge',
        chapter: 'ch05',
        points: 2,
        stem: String.raw`$P$ 为可逆矩阵且 $B=P^{-1}AP$，则 $|A|=|B|$。`,
        answer: String.raw`正确（√）`,
        explain: String.raw`<p><b>题眼：</b>相似矩阵的行列式相等。</p><p>由 $B=P^{-1}AP$ 得 $|B|=|P^{-1}||A||P|=|P|^{-1}|A||P|=|A|$。</p><p>故命题正确（√）。</p>`
      },
      {
        id: 'exam-1819a-j3',
        no: '一.3',
        type: 'judge',
        chapter: 'ch01',
        points: 2,
        stem: String.raw`$a_{13}a_{21}a_{32}a_{44}$ 是四阶行列式展开式中的一项，该项所带符号为负。`,
        answer: String.raw`错误（×）`,
        explain: String.raw`<p><b>题眼：</b>行标按自然序 $1,2,3,4$，看列标排列的逆序数奇偶。</p><p>列标排列为 $3,1,2,4$，逆序数 $\tau(3124)=2$（$3$ 在 $1,2$ 前面），为偶数，应带<b>正号</b>。</p><p>故命题“带负号”错误（×）。</p>`
      },
      {
        id: 'exam-1819a-j4',
        no: '一.4',
        type: 'judge',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`矩阵 $A,B,C$ 均为 $n$ 阶方阵，若 $AB=AC$，则有 $B=C$。`,
        answer: String.raw`错误（×）`,
        explain: String.raw`<p><b>题眼：</b>矩阵没有一般消去律，只有 $A$ 可逆时才能消去。</p><p>反例：$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，$B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$，$C=O$，则 $AB=AC=O$，但 $B\neq C$。</p><p>故命题错误（×）。</p>`
      },
      {
        id: 'exam-1819a-j5',
        no: '一.5',
        type: 'judge',
        chapter: 'ch06',
        points: 2,
        stem: String.raw`$n$ 阶实对称矩阵 $A$ 负定的充要条件是矩阵 $A$ 的 $n$ 个特征值都是负数。`,
        answer: String.raw`正确（√）`,
        explain: String.raw`<p><b>题眼：</b>实对称矩阵正定/负定的特征值判别法。</p><p>对实对称矩阵 $A$，$A$ 负定 $\iff$ 对任意 $x\neq0$ 有 $x^TAx\lt0\iff$ 全部特征值 $\lambda_i\lt0$。</p><p>故命题正确（√）。</p>`
      },
      {
        id: 'exam-1819a-f1',
        no: '二.1',
        type: 'fill',
        chapter: 'ch03',
        points: 3,
        stem: String.raw`四阶方阵 $A$ 的秩为 $2$，则 $r(A^*)=$ ____。`,
        answer: String.raw`$0$`,
        explain: String.raw`<p><b>题眼：</b>伴随矩阵秩三段论：$R(A)=n\Rightarrow n$；$R(A)=n-1\Rightarrow1$；$R(A)\le n-2\Rightarrow0$。</p><p>这里 $n=4,\ R(A)=2\le4-2$，故 $A$ 的 3 阶子式全为 $0$，所有代数余子式 $A_{ij}=0$，所以 $A^*=O$，$r(A^*)=0$。</p><p>填 $0$。</p>`
      },
      {
        id: 'exam-1819a-f2',
        no: '二.2',
        type: 'fill',
        chapter: 'ch05',
        points: 3,
        stem: String.raw`$n$ 阶方阵 $A$ 的秩小于 $n$，则其必有特征值 ____。`,
        answer: String.raw`$0$`,
        explain: String.raw`<p><b>题眼：</b>$R(A)\lt n\iff |A|=0\iff\lambda=0$ 是特征值。</p><p>因为 $R(A)\lt n$，故 $|A|=0$，从而 $|0E-A|=|-A|=(-1)^n|A|=0$，说明 $\lambda=0$ 是特征方程 $|\lambda E-A|=0$ 的根。</p><p>故必有特征值 $0$。</p>`
      },
      {
        id: 'exam-1819a-f3',
        no: '二.3',
        type: 'fill',
        chapter: 'ch01',
        points: 3,
        stem: String.raw`$2n+1$ 阶行列式的元素满足 $a_{ij}=-a_{ji}$，则该行列式的值为 ____。`,
        answer: String.raw`$0$`,
        explain: String.raw`<p><b>题眼：</b>奇数阶反对称行列式恒为 $0$。</p><p>设该行列式为 $D$，对应矩阵 $A$ 满足 $A^T=-A$，阶数为奇数 $2n+1$。则
$$D=|A|=|A^T|=|-A|=(-1)^{2n+1}|A|=-|A|=-D,$$
故 $2D=0$，即 $D=0$。</p><p>填 $0$。</p>`
      },
      {
        id: 'exam-1819a-f4',
        no: '二.4',
        type: 'fill',
        chapter: 'ch02',
        points: 3,
        stem: String.raw`$A$ 为 3 阶方阵，$B$ 为 4 阶方阵且 $|A|=1,\ |B|=-2$，则 $\big||B|A\big|=$ ____。`,
        answer: String.raw`$-8$`,
        explain: String.raw`<p><b>题眼：</b>$\big||B|A\big|$ 中内层 $|B|=-2$ 是数，$A$ 为 3 阶矩阵，提数 $k$ 要带 $3$ 次方。</p><p>$\big||B|A\big|=|(-2)A|=(-2)^3|A|=-8\times1=-8$。</p><p>填 $-8$。</p>`
      },
      {
        id: 'exam-1819a-f5',
        no: '二.5',
        type: 'fill',
        chapter: 'ch06',
        points: 3,
        stem: String.raw`二次型 $f(x_1,x_2,x_3)=(x_1,x_2,x_3)A(x_1,x_2,x_3)^T$ 经正交变换化为标准形 $3y_1^2+5y_2^2$，则 $|A|=$ ____。`,
        answer: String.raw`$0$`,
        explain: String.raw`<p><b>题眼：</b>正交变换后标准形系数就是 $A$ 的特征值；缺 $y_3^2$ 项说明有一个特征值为 $0$。</p><p>由标准形 $3y_1^2+5y_2^2$ 知 $A$ 的特征值为 $3,5,0$，故 $|A|=3\times5\times0=0$。</p><p>填 $0$。</p>`
      },
      {
        id: 'exam-1819a-s1',
        no: '三.1',
        type: 'single',
        chapter: 'ch01',
        points: 3,
        stem: String.raw`若 $\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}=m$，则 $\begin{vmatrix}a_1&2c_1-5b_1&3b_1\\a_2&2c_2-5b_2&3b_2\\a_3&2c_3-5b_3&3b_3\end{vmatrix}=(\quad)$。`,
        options: [String.raw`$30m$`, String.raw`$-15m$`, String.raw`$6m$`, String.raw`$-6m$`],
        answer: String.raw`D（$-6m$）`,
        explain: String.raw`<p><b>题眼：</b>先用列倍加消去 $-5b_i$，再提公因子、交换列、用转置不变。</p><p>第 2 列加第 3 列的 $\frac53$ 倍：原式 $=\begin{vmatrix}a_1&2c_1&3b_1\\a_2&2c_2&3b_2\\a_3&2c_3&3b_3\end{vmatrix}=2\times3\begin{vmatrix}a&c&b\end{vmatrix}$（记三列为 $a,b,c$）。交换第 2、3 列变号得 $6(-|a,b,c|)=-6m$。</p><p>选 D。</p>`
      },
      {
        id: 'exam-1819a-s2',
        no: '三.2',
        type: 'single',
        chapter: 'ch02',
        points: 3,
        stem: String.raw`矩阵 $A,B,A+B$ 和 $A^{-1}+B^{-1}$ 均为可逆矩阵，则 $(A^{-1}+B^{-1})^{-1}=(\quad)$。`,
        options: [
          String.raw`$A^{-1}+B^{-1}$`,
          String.raw`$A+B$`,
          String.raw`$A(A+B)^{-1}B$`,
          String.raw`$(A+B)^{-1}$`
        ],
        answer: String.raw`C（$A(A+B)^{-1}B$）`,
        explain: String.raw`<p><b>题眼：</b>提公因式凑成“乘积的逆”。</p><p>注意 $A^{-1}+B^{-1}=B^{-1}(A+B)A^{-1}$，验证：$B^{-1}(A+B)A^{-1}=B^{-1}AA^{-1}+B^{-1}BA^{-1}=B^{-1}+A^{-1}$。</p><p>于是
$$(A^{-1}+B^{-1})^{-1}=\big(B^{-1}(A+B)A^{-1}\big)^{-1}=A(A+B)^{-1}B.$$
选 C。</p>`
      },
      {
        id: 'exam-1819a-s3',
        no: '三.3',
        type: 'single',
        chapter: 'ch04',
        points: 3,
        stem: String.raw`向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 的秩不为 $0$ 的充要条件是（　　）。`,
        options: [
          String.raw`该向量组中至少有一个非零向量`,
          String.raw`该向量组中的向量全都是非零向量`,
          String.raw`该向量组线性无关`,
          String.raw`该向量组线性相关`
        ],
        answer: String.raw`A（至少有一个非零向量）`,
        explain: String.raw`<p><b>题眼：</b>向量组的秩 $=0\iff$ 所有向量都是零向量。</p><p>因此秩不为 $0$ 的充要条件是向量组中至少有一个非零向量，A 正确。全为非零向量不一定秩非零？其实全非零当然也至少有一个非零，但 B 只是充分不必要（可以部分为零）；线性无关/相关与秩是否为 0 无关。</p><p>选 A。</p>`
      },
      {
        id: 'exam-1819a-s4',
        no: '三.4',
        type: 'single',
        chapter: 'ch05',
        points: 3,
        stem: String.raw`$\xi_1,\xi_2$ 分别为 $n$ 阶方阵 $A$ 对应于特征值 $\lambda_1,\lambda_2$ 的特征向量，则（　　）。`,
        options: [
          String.raw`当 $\lambda_1=\lambda_2$ 时，$\xi_1,\xi_2$ 一定成比例`,
          String.raw`当 $\lambda_1=\lambda_2$ 时，$\xi_1,\xi_2$ 一定不成比例`,
          String.raw`当 $\lambda_1\neq\lambda_2$ 时，$\xi_1,\xi_2$ 一定成比例`,
          String.raw`当 $\lambda_1\neq\lambda_2$ 时，$\xi_1,\xi_2$ 一定不成比例`
        ],
        answer: String.raw`D`,
        explain: String.raw`<p><b>题眼：</b>不同特征值对应的特征向量必线性无关（不成比例）；同一特征值的特征向量可能成比例也可能不成比例。</p><p>若 $\lambda_1\neq\lambda_2$ 而 $\xi_1=k\xi_2$，则 $A\xi_1=\lambda_1\xi_1$ 且 $A\xi_1=kA\xi_2=k\lambda_2\xi_2=\lambda_2\xi_1$，得 $(\lambda_1-\lambda_2)\xi_1=0$，与 $\xi_1\neq0$ 矛盾，故必不成比例。选 D。</p>`
      },
      {
        id: 'exam-1819a-s5',
        no: '三.5',
        type: 'single',
        chapter: 'ch05',
        points: 3,
        stem: String.raw`关于矩阵 $A,B$，下列结论正确的是（　　）。`,
        options: [
          String.raw`若 $A$ 和 $B$ 等价，则 $A$ 和 $B$ 相似`,
          String.raw`若 $A$ 和 $B$ 相似，则 $A$ 和 $B$ 等价`,
          String.raw`若 $A$ 和 $B$ 合同，则 $A$ 和 $B$ 相似`,
          String.raw`若 $A$ 和 $B$ 相似，则 $A$ 和 $B$ 合同`
        ],
        answer: String.raw`B（相似 $\Rightarrow$ 等价）`,
        explain: String.raw`<p><b>题眼：</b>等价只看秩；相似是 $P^{-1}AP=B$，合同是 $C^TAC=B$。</p><p>若 $A\sim B$，则存在可逆 $P$ 使 $P^{-1}AP=B$，取 $P,Q=P^{-1}$ 即得 $A$ 与 $B$ 等价，B 正确。反之等价未必相似（如 $\begin{pmatrix}1&0\\0&1\end{pmatrix}$ 与 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 同秩但不相似）；合同一般也不一定相似；相似也不一定合同（除非实对称等特殊情形）。</p><p>选 B。</p>`
      },
      {
        id: 'exam-1819a-c1',
        no: '四.1',
        type: 'calc',
        chapter: 'ch01',
        points: 10,
        stem: String.raw`计算行列式
$$D=\begin{vmatrix}1+a&1&1&1\\1&1-a&1&1\\1&1&1+b&1\\1&1&1&1-b\end{vmatrix},$$
其中 $ab\neq0$。`,
        answer: String.raw`$D=a^2b^2$`,
        explain: String.raw`<p><b>题眼：</b>含参对称结构 4 阶行列式，作 $c_1-c_2,\ c_3-c_4$ 制造大量 $0$，再提公因子。</p><p>作列变换 $c_1-c_2,\ c_3-c_4$：
$$D=\begin{vmatrix}a&1&0&1\\a&1-a&0&1\\0&1&b&1\\0&1&b&1-b\end{vmatrix}.$$
第 1 列提 $a$、第 3 列提 $b$：
$$D=ab\begin{vmatrix}1&1&0&1\\1&1-a&0&1\\0&1&1&1\\0&1&1&1-b\end{vmatrix}
\xrightarrow{r_2-r_1}
ab\begin{vmatrix}1&1&0&1\\0&-a&0&0\\0&1&1&1\\0&1&1&1-b\end{vmatrix}.$$
按第 2 行展开（$-a$ 在第 2 行第 2 列，符号 $+$）：
$$D=ab(-a)\begin{vmatrix}1&0&1\\0&1&1\\0&1&1-b\end{vmatrix}=ab(-a)\begin{vmatrix}1&1\\1&1-b\end{vmatrix}=ab(-a)(-b)=a^2b^2.$$</p>`
      },
      {
        id: 'exam-1819a-c2',
        no: '四.2',
        type: 'calc',
        chapter: 'ch03',
        points: 10,
        stem: String.raw`用初等变换求矩阵
$$A=\begin{pmatrix}2&2&2\\2&2&-2\\2&-2&2\end{pmatrix}$$
的逆矩阵。`,
        answer: String.raw`$A^{-1}=\frac14\begin{pmatrix}0&1&1\\1&0&-1\\1&-1&0\end{pmatrix}$`,
        explain: String.raw`<p><b>题眼：</b>题目要求“用初等变换”，构造 $(A\mid E)$，全程只做初等行变换化为 $(E\mid A^{-1})$。</p><p>先把三行都乘以 $\frac12$ 化简：
$$\left(\begin{array}{ccc|ccc}2&2&2&1&0&0\\2&2&-2&0&1&0\\2&-2&2&0&0&1\end{array}\right)
\to\left(\begin{array}{ccc|ccc}1&1&1&\frac12&0&0\\1&1&-1&0&\frac12&0\\1&-1&1&0&0&\frac12\end{array}\right).$$
继续作 $r_2-r_1,\ r_3-r_1$，再消元化为行最简形，可得
$$\to\left(\begin{array}{ccc|ccc}1&0&0&0&\frac14&\frac14\\0&1&0&\frac14&0&-\frac14\\0&0&1&\frac14&-\frac14&0\end{array}\right).$$
故
$$A^{-1}=\frac14\begin{pmatrix}0&1&1\\1&0&-1\\1&-1&0\end{pmatrix}.$$
验算：$A\cdot\frac14\begin{pmatrix}0&1&1\\1&0&-1\\1&-1&0\end{pmatrix}=E$。</p>`
      },
      {
        id: 'exam-1819a-c3',
        no: '四.3',
        type: 'calc',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`求向量组 $\alpha_1=(1,1,1)$，$\alpha_2=(1,1,0)$，$\alpha_3=(1,0,0)$，$\alpha_4=(1,2,-3)$ 的一个极大线性无关组，并把其余向量用所求的极大线性无关组线性表出。`,
        answer: String.raw`一个极大线性无关组为 $\alpha_1,\alpha_2,\alpha_3$，且 $\alpha_4=-3\alpha_1+5\alpha_2-\alpha_3$（秩为 $3$）`,
        explain: String.raw`<p><b>题眼：</b>按列拼矩阵，只作行变换化行最简形；主元列对应原向量为极大无关组。</p><p>把四个向量竖排按列拼成矩阵：
$$\begin{pmatrix}1&1&1&1\\1&1&0&2\\1&0&0&-3\end{pmatrix}
\xrightarrow{\substack{r_2-r_1\\r_3-r_1}}
\begin{pmatrix}1&1&1&1\\0&0&-1&1\\0&-1&-1&-4\end{pmatrix}
\to\begin{pmatrix}1&0&0&-3\\0&1&0&5\\0&0&1&-1\end{pmatrix}.$$
主元列为第 1、2、3 列，故秩为 $3$，一个极大线性无关组为 $\alpha_1,\alpha_2,\alpha_3$。</p><p>第 4 列对应 $(-3,5,-1)^T$，故 $\alpha_4=-3\alpha_1+5\alpha_2-\alpha_3$。验算：$-3(1,1,1)+5(1,1,0)-(1,0,0)=(1,2,-3)=\alpha_4$。</p>`
      },
      {
        id: 'exam-1819a-c4',
        no: '四.4',
        type: 'calc',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`求解（用基础解系表示）非齐次线性方程组
$$\begin{cases}x_1+x_2+x_3+x_4+x_5=7,\\ 3x_1+x_2+2x_3+x_4-3x_5=-2,\\ 2x_2+x_3+2x_4+6x_5=23.\end{cases}$$`,
        answer: String.raw`通解 $x=\left(-\frac92,\frac{23}{2},0,0,0\right)^T+k_1\left(-\frac12,-\frac12,1,0,0\right)^T+k_2(0,-1,0,1,0)^T+k_3(2,-3,0,0,1)^T$（$k_1,k_2,k_3$ 为任意常数）`,
        explain: String.raw`<p><b>题眼：</b>非齐次方程组通解：增广矩阵化行最简形 → 求特解 + 基础解系。</p><p>写出增广矩阵并作行变换：
$$\overline A=\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\3&1&2&1&-3&-2\\0&2&1&2&6&23\end{array}\right)
\xrightarrow{r_2-3r_1}
\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\0&-2&-1&-2&-6&-23\\0&2&1&2&6&23\end{array}\right)$$
$$\xrightarrow{r_3+r_2}
\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\0&-2&-1&-2&-6&-23\\0&0&0&0&0&0\end{array}\right)
\to\left(\begin{array}{ccccc|c}1&0&\frac12&0&-2&-\frac92\\0&1&\frac12&1&3&\frac{23}{2}\\0&0&0&0&0&0\end{array}\right).$$
$R(A)=R(\overline A)=2$，$n=5$，基础解系含 $5-2=3$ 个向量，取自由变量 $x_3,x_4,x_5$。</p><p>令 $x_3=x_4=x_5=0$ 得特解 $\eta_0=(-\frac92,\frac{23}{2},0,0,0)^T$；令常数项为 $0$，自由变量轮流取单位向量，得基础解系
$$\xi_1=\left(-\frac12,-\frac12,1,0,0\right)^T,\quad \xi_2=(0,-1,0,1,0)^T,\quad \xi_3=(2,-3,0,0,1)^T.$$
故通解为 $\eta_0+k_1\xi_1+k_2\xi_2+k_3\xi_3$（$k_1,k_2,k_3$ 为任意常数）。注意原方程第 3 式为 $6x_5$，不要写成 $x_5$。</p>`
      },
      {
        id: 'exam-1819a-c5',
        no: '四.5',
        type: 'calc',
        chapter: 'ch06',
        points: 10,
        stem: String.raw`用正交变换化二次型
$$f(x_1,x_2,x_3)=x_1^2+4x_2^2+4x_3^2-4x_1x_2+4x_1x_3-8x_2x_3$$
为标准形。`,
        answer: String.raw`作 $x=Qy$，其中 $Q=\begin{pmatrix}\frac2{\sqrt5}&-\frac2{3\sqrt5}&\frac13\\\frac1{\sqrt5}&\frac4{3\sqrt5}&-\frac23\\0&\frac5{3\sqrt5}&\frac23\end{pmatrix}$，化为 $f=9y_3^2$`,
        explain: String.raw`<p><b>题眼：</b>重根特征值必做施密特正交化，最后全员单位化。</p><p>二次型矩阵（交叉项系数除以 2）：
$$A=\begin{pmatrix}1&-2&2\\-2&4&-4\\2&-4&4\end{pmatrix}.$$
特征多项式 $|\lambda E-A|=\lambda^2(\lambda-9)$，故 $\lambda_1=\lambda_2=0,\ \lambda_3=9$。</p><p>对 $\lambda=0$，解 $-Ax=0$ 得 $\xi_1=(2,1,0)^T,\ \xi_2=(-2,0,1)^T$。二者内积 $[\xi_1,\xi_2]=-4\neq0$，必须施密特正交化：
$$\beta_1=\xi_1=(2,1,0)^T,\quad
\beta_2=\xi_2-\frac{[\xi_2,\beta_1]}{[\beta_1,\beta_1]}\beta_1=(-2,0,1)^T+\frac45(2,1,0)^T=\left(-\frac25,\frac45,1\right)^T.$$
同向放大 5 倍取 $\beta_2=(-2,4,5)^T$。对 $\lambda_3=9$，解 $(9E-A)x=0$ 得 $\xi_3=(1,-2,2)^T$。</p><p>单位化：$\eta_1=(\frac2{\sqrt5},\frac1{\sqrt5},0)^T$，$\eta_2=(-\frac2{3\sqrt5},\frac4{3\sqrt5},\frac5{3\sqrt5})^T$，$\eta_3=(\frac13,-\frac23,\frac23)^T$。按列拼得
$$Q=\begin{pmatrix}\frac2{\sqrt5}&-\frac2{3\sqrt5}&\frac13\\ \frac1{\sqrt5}&\frac4{3\sqrt5}&-\frac23\\ 0&\frac5{3\sqrt5}&\frac23\end{pmatrix}.$$
作正交变换 $x=Qy$，标准形为 $f=0y_1^2+0y_2^2+9y_3^2=9y_3^2$。</p>`
      },
      {
        id: 'exam-1819a-p1',
        no: '五',
        type: 'proof',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`如果向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 线性无关，而向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s,\beta$ 线性相关，证明向量 $\beta$ 可由向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 线性表示，且表达式唯一。`,
        answer: String.raw`证明见解析（先证存在性，再证唯一性）`,
        explain: String.raw`<p><b>题眼：</b>唯一线性表示定理：无关组添一个向量变相关，则该向量必可由原无关组唯一表出。</p><p><b>存在性：</b>因 $\alpha_1,\dots,\alpha_s,\beta$ 线性相关，存在不全为零的数 $k_1,\dots,k_s,l$ 使
$$k_1\alpha_1+\cdots+k_s\alpha_s+l\beta=0.$$
若 $l=0$，则 $k_1,\dots,k_s$ 不全为零且 $k_1\alpha_1+\cdots+k_s\alpha_s=0$，与 $\alpha_1,\dots,\alpha_s$ 线性无关矛盾。故 $l\neq0$，于是
$$\beta=-\frac{k_1}{l}\alpha_1-\cdots-\frac{k_s}{l}\alpha_s,$$
即 $\beta$ 可由 $\alpha_1,\dots,\alpha_s$ 线性表示。</p><p><b>唯一性：</b>若 $\beta=m_1\alpha_1+\cdots+m_s\alpha_s$ 且 $\beta=n_1\alpha_1+\cdots+n_s\alpha_s$，两式相减得
$$(m_1-n_1)\alpha_1+\cdots+(m_s-n_s)\alpha_s=0.$$
由 $\alpha_1,\dots,\alpha_s$ 线性无关，得 $m_i-n_i=0$，即 $m_i=n_i\ (i=1,\dots,s)$，故表达式唯一。证毕。</p>`
      }
    ]
  });

  groups.push({
    id: 'exam-12a',
    category: 'exam',
    title: '试卷 12 A 卷',
    shortTitle: '试卷 12 A',
    source: '试题/线性代数试卷12.pdf 前半部分（A 卷原题与官方参考答案）',
    note: '原卷 21 题（判断 5 + 填空 5 + 选择 5 + 计算 5 + 证明 1）；答案附官方参考解析并逐题核验',
    items: [
      {
        id: 'exam-12a-j1',
        no: '一.1',
        type: 'judge',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`设 $A$ 是 $n$ 阶可逆矩阵，对于任意常数 $k$，$(kA)^{-1}=k^{-1}A^{-1}$。`,
        answer: String.raw`错误（F）`,
        explain: String.raw`<p><b>题眼：</b>数乘矩阵求逆公式 $(kA)^{-1}=k^{-1}A^{-1}$ 成立的前提是 $k\neq0$。</p><p>题目说“任意常数 $k$”，当 $k=0$ 时 $kA=O$ 不可逆，$k^{-1}$ 也不存在。因此命题错误（F）。</p><p>正确表述：设 $A$ 可逆且 $k\neq0$，则 $(kA)^{-1}=k^{-1}A^{-1}$。</p>`
      },
      {
        id: 'exam-12a-j2',
        no: '一.2',
        type: 'judge',
        chapter: 'ch04',
        points: 2,
        stem: String.raw`基础解系包含的向量的个数不会大于系数矩阵的秩。`,
        answer: String.raw`错误（F）`,
        explain: String.raw`<p><b>题眼：</b>基础解系个数 $=n-R(A)$（$n$ 为列数/未知数个数），与 $R(A)$ 的大小无固定大小关系。</p><p>例如 $A$ 为 $1\times3$ 矩阵且 $R(A)=1$，则基础解系含 $3-1=2$ 个向量，$2\gt1$。故命题错误（F）。</p>`
      },
      {
        id: 'exam-12a-j3',
        no: '一.3',
        type: 'judge',
        chapter: 'ch01',
        points: 2,
        stem: String.raw`$a_{13}a_{21}a_{32}a_{44}$ 是四阶行列式展开式中的一项，该项所带符号为负。`,
        answer: String.raw`错误（F）`,
        explain: String.raw`<p><b>题眼：</b>行标按自然序 $1,2,3,4$，列标排列 $3,1,2,4$ 的逆序数决定符号。</p><p>$\tau(3124)=2$ 为偶数，故该项应带正号，命题“带负号”错误（F）。</p>`
      },
      {
        id: 'exam-12a-j4',
        no: '一.4',
        type: 'judge',
        chapter: 'ch05',
        points: 2,
        stem: String.raw`若 $n$ 阶方阵 $A$ 的特征根均为单根，则 $A$ 一定可以相似对角化。`,
        answer: String.raw`正确（T）`,
        explain: String.raw`<p><b>题眼：</b>$n$ 个特征值互不相同 $\Rightarrow$ 有 $n$ 个线性无关特征向量 $\Rightarrow$ 可相似对角化。</p><p>特征根均为单根即 $n$ 个特征值两两不同，每个特征值至少对应一个特征向量，且不同特征值的特征向量线性无关，故可对角化。命题正确（T）。</p>`
      },
      {
        id: 'exam-12a-j5',
        no: '一.5',
        type: 'judge',
        chapter: 'ch06',
        points: 2,
        stem: String.raw`$n$ 阶实对称矩阵 $A$ 正定的充要条件是矩阵 $A$ 的 $n$ 个特征值都是正数。`,
        answer: String.raw`正确（T）`,
        explain: String.raw`<p><b>题眼：</b>实对称矩阵正定的五大等价条件之一：全部特征值大于 0。</p><p>实对称矩阵可正交对角化，$x^TAx$ 在标准形下为 $\sum\lambda_i y_i^2$，故 $A$ 正定 $\iff$ 所有 $\lambda_i\gt0$。命题正确（T）。</p>`
      },
      {
        id: 'exam-12a-f1',
        no: '二.1',
        type: 'fill',
        chapter: 'ch03',
        points: 3,
        stem: String.raw`若 $A=(1,1,2)^T(1,1,2)$，则 $r(A)=$ ____。`,
        answer: String.raw`$1$`,
        explain: String.raw`<p><b>题眼：</b>非零列向量乘非零行向量是秩 1 矩阵。</p><p>记 $\alpha=(1,1,2)^T,\ \beta^T=(1,1,2)$，则 $A=\alpha\beta^T\neq O$，故 $R(A)\ge1$；又 $R(A)\le\min(R(\alpha),R(\beta^T))=1$，故 $R(A)=1$。</p><p>填 $1$。</p>`
      },
      {
        id: 'exam-12a-f2',
        no: '二.2',
        type: 'fill',
        chapter: 'ch02',
        points: 3,
        stem: String.raw`设 3 阶方阵 $A$ 满足 $A^2+A-6E=O$，则 $(A+E)^{-1}=$ ____。`,
        answer: String.raw`$\frac16A$`,
        explain: String.raw`<p><b>题眼：</b>配凑成 $(A+E)\cdot(\ )=E$。</p><p>由 $A^2+A-6E=O$ 得 $A^2+A=6E$，即 $A(A+E)=6E$，也就是 $(A+E)\cdot\frac16A=E$。</p><p>故 $(A+E)^{-1}=\frac16A$。</p>`
      },
      {
        id: 'exam-12a-f3',
        no: '二.3',
        type: 'fill',
        chapter: 'ch05',
        points: 3,
        stem: String.raw`设 2 阶方阵 $A$ 的特征值为 $1$ 和 $2$，它们对应的特征向量分别是 $(1,2)^T$ 和 $(1,3)^T$，则 $A=$ ____。`,
        answer: String.raw`$\begin{pmatrix}-1&1\\-6&4\end{pmatrix}$`,
        explain: String.raw`<p><b>题眼：</b>已知特征值与特征向量反求 $A=P\Lambda P^{-1}$。</p><p>令 $P=\begin{pmatrix}1&1\\2&3\end{pmatrix}$，$\Lambda=\begin{pmatrix}1&0\\0&2\end{pmatrix}$，则 $|P|=1$，$P^{-1}=\begin{pmatrix}3&-1\\-2&1\end{pmatrix}$。</p><p>$A=P\Lambda P^{-1}=\begin{pmatrix}1&1\\2&3\end{pmatrix}\begin{pmatrix}1&0\\0&2\end{pmatrix}\begin{pmatrix}3&-1\\-2&1\end{pmatrix}=\begin{pmatrix}1&2\\2&6\end{pmatrix}\begin{pmatrix}3&-1\\-2&1\end{pmatrix}=\begin{pmatrix}-1&1\\-6&4\end{pmatrix}$。</p>`
      },
      {
        id: 'exam-12a-f4',
        no: '二.4',
        type: 'fill',
        chapter: 'ch02',
        points: 3,
        stem: String.raw`$A$ 为 3 阶方阵，$B$ 为 4 阶方阵且 $|A|=1,\ |B|=-2$，则 $\big||B|A\big|=$ ____。`,
        answer: String.raw`$-8$`,
        explain: String.raw`<p><b>题眼：</b>$|B|=-2$ 是数，提到 3 阶矩阵 $A$ 前面要带 3 次方。</p><p>$\big||B|A\big|=|(-2)A|=(-2)^3|A|=-8\times1=-8$。</p><p>填 $-8$。</p>`
      },
      {
        id: 'exam-12a-f5',
        no: '二.5',
        type: 'fill',
        chapter: 'ch06',
        points: 3,
        stem: String.raw`二次型 $f(x_1,x_2,x_3)=(x_1,x_2,x_3)A(x_1,x_2,x_3)^T$ 经正交变换化为标准形 $3y_1^2+5y_2^2$，则 $|A|=$ ____。`,
        answer: String.raw`$0$`,
        explain: String.raw`<p><b>题眼：</b>标准形系数即 $A$ 的特征值，缺 $y_3^2$ 说明 $\lambda_3=0$。</p><p>特征值为 $3,5,0$，故 $|A|=3\times5\times0=0$。填 $0$。</p>`
      },
      {
        id: 'exam-12a-s1',
        no: '三.1',
        type: 'single',
        chapter: 'ch01',
        points: 3,
        stem: String.raw`若 $\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}=m$，则 $\begin{vmatrix}a_1&2c_1-5b_1&3b_1\\a_2&2c_2-5b_2&3b_2\\a_3&2c_3-5b_3&3b_3\end{vmatrix}=(\quad)$。`,
        options: [String.raw`$30m$`, String.raw`$-15m$`, String.raw`$6m$`, String.raw`$-6m$`],
        answer: String.raw`D（$-6m$）`,
        explain: String.raw`<p><b>题眼：</b>第 2 列先加第 3 列的 $\frac53$ 倍消去 $-5b_i$，再提公因子并交换列。</p><p>原式 $=\begin{vmatrix}a&2c&3b\end{vmatrix}=6\begin{vmatrix}a&c&b\end{vmatrix}=-6\begin{vmatrix}a&b&c\end{vmatrix}=-6m$。选 D。</p>`
      },
      {
        id: 'exam-12a-s2',
        no: '三.2',
        type: 'single',
        chapter: 'ch02',
        points: 3,
        stem: String.raw`矩阵 $A,B$ 是 $n$ 阶方阵，$A\neq O$ 且 $AB=O$，则（　　）。`,
        options: [
          String.raw`$B=O$`,
          String.raw`$|B|=0$ 或 $|A|=0$`,
          String.raw`$BA=O$`,
          String.raw`$(A+B)^2=A^2+B^2$`
        ],
        answer: String.raw`B（$|B|=0$ 或 $|A|=0$）`,
        explain: String.raw`<p><b>题眼：</b>$AB=O$ 且 $A\neq O$，说明 $B$ 的列向量是 $Ax=0$ 的非零解，$B$ 必不可逆。</p><p>反证：若 $B$ 可逆，则由 $AB=O$ 右乘 $B^{-1}$ 得 $A=O$，与 $A\neq O$ 矛盾。所以 $|B|=0$，从而“$|B|=0$ 或 $|A|=0$”成立。A、C、D 均不一定成立。选 B。</p>`
      },
      {
        id: 'exam-12a-s3',
        no: '三.3',
        type: 'single',
        chapter: 'ch03',
        points: 3,
        stem: String.raw`设 $n$ 阶方阵 $A$ 经初等变换后得到方阵 $B$，则（　　）。`,
        options: [
          String.raw`$|A|=|B|$`,
          String.raw`$|A|\neq|B|$`,
          String.raw`$|A||B|\gt0$`,
          String.raw`若 $|A|=0$，则 $|B|=0$`
        ],
        answer: String.raw`D`,
        explain: String.raw`<p><b>题眼：</b>初等变换不改变矩阵的秩，从而不改变可逆性。</p><p>若 $|A|=0$，则 $R(A)\lt n$；初等变换保秩，故 $R(B)=R(A)\lt n$，所以 $|B|=0$，D 正确。初等倍乘、互换会改变行列式值，A、B、C 不一定。选 D。</p>`
      },
      {
        id: 'exam-12a-s4',
        no: '三.4',
        type: 'single',
        chapter: 'ch05',
        points: 3,
        stem: String.raw`若 $A$ 和 $B$ 相似，则（　　）。`,
        options: [
          String.raw`$\lambda E-A=\lambda E-B$`,
          String.raw`$|A|=|B|$`,
          String.raw`对于相同的特征值，两个矩阵有相同的特征向量`,
          String.raw`$A,B$ 均与同一个对角矩阵相似`
        ],
        answer: String.raw`B（$|A|=|B|$）`,
        explain: String.raw`<p><b>题眼：</b>相似矩阵有相同的特征多项式、特征值、行列式、迹、秩。</p><p>由 $B=P^{-1}AP$ 得 $|B|=|A|$，B 正确。A 错：$\lambda E-A$ 与 $\lambda E-B$ 一般不相等；C 错：相似矩阵同一特征值的特征向量不一定相同；D 错：$A$ 不一定能对角化。选 B。</p>`
      },
      {
        id: 'exam-12a-s5',
        no: '三.5',
        type: 'single',
        chapter: 'ch04',
        points: 3,
        stem: String.raw`若 $\alpha,\beta,\gamma$ 线性无关，$\alpha,\beta,\delta$ 线性相关，则（　　）。`,
        options: [
          String.raw`$\alpha$ 能由 $\beta,\gamma,\delta$ 线性表示`,
          String.raw`$\beta$ 不能由 $\alpha,\gamma,\delta$ 线性表示`,
          String.raw`$\delta$ 能由 $\alpha,\beta,\gamma$ 线性表示`,
          String.raw`$\delta$ 不能由 $\alpha,\beta,\gamma$ 线性表示`
        ],
        answer: String.raw`C`,
        explain: String.raw`<p><b>题眼：</b>整体无关推部分无关，部分相关则新增向量可由其余部分表出。</p><p>由 $\alpha,\beta,\gamma$ 无关知 $\alpha,\beta$ 无关；又 $\alpha,\beta,\delta$ 相关，由唯一线性表示定理知 $\delta$ 可由 $\alpha,\beta$ 线性表示，自然也能由 $\alpha,\beta,\gamma$ 线性表示。选 C。</p>`
      },
      {
        id: 'exam-12a-c1',
        no: '四.1',
        type: 'calc',
        chapter: 'ch01',
        points: 10,
        stem: String.raw`求行列式
$$D=\begin{vmatrix}1&2&3&4\\2&0&1&2\\3&-1&1&0\\1&2&0&-5\end{vmatrix}.$$`,
        answer: String.raw`$D=45$`,
        explain: String.raw`<p><b>题眼：</b>第 1 行第 1 列有 $1$，用它把第 1 列下方全消为 $0$，再按第 1 列展开降阶。</p><p>作 $r_2-2r_1,\ r_3-3r_1,\ r_4-r_1$：
$$D=\begin{vmatrix}1&2&3&4\\0&-4&-5&-6\\0&-7&-8&-12\\0&0&-3&-9\end{vmatrix}
=\begin{vmatrix}-4&-5&-6\\-7&-8&-12\\0&-3&-9\end{vmatrix}.$$
计算 3 阶行列式：
$$=(-4)\big[(-8)(-9)-(-12)(-3)\big]-(-5)\big[(-7)(-9)-0\big]+(-6)\big[(-7)(-3)-0\big]$$
$$=-4(72-36)+5(63)-6(21)=-144+315-126=45.$$
故 $D=45$。</p>`
      },
      {
        id: 'exam-12a-c2',
        no: '四.2',
        type: 'calc',
        chapter: 'ch02',
        points: 10,
        stem: String.raw`求矩阵
$$A=\begin{pmatrix}2&2&3\\1&-1&0\\-1&2&1\end{pmatrix}$$
的逆矩阵。`,
        answer: String.raw`$A^{-1}=\begin{pmatrix}1&-4&-3\\1&-5&-3\\-1&6&4\end{pmatrix}$`,
        explain: String.raw`<p><b>题眼：</b>3 阶求逆，可用伴随矩阵法 $A^{-1}=\frac1{|A|}A^*$（注意代数余子式要转置）。</p><p>计算行列式：
$$|A|=2\begin{vmatrix}-1&0\\2&1\end{vmatrix}-2\begin{vmatrix}1&0\\-1&1\end{vmatrix}+3\begin{vmatrix}1&-1\\-1&2\end{vmatrix}=2(-1)-2(1)+3(1)=-1\neq0.$$
故 $A$ 可逆。逐个求代数余子式并转置排入伴随矩阵：
$$A^*=\begin{pmatrix}-1&4&3\\-1&5&3\\1&-6&-4\end{pmatrix}.$$
于是
$$A^{-1}=\frac1{|A|}A^*=-A^*=\begin{pmatrix}1&-4&-3\\1&-5&-3\\-1&6&4\end{pmatrix}.$$
验算 $AA^{-1}=E$。</p>`
      },
      {
        id: 'exam-12a-c3',
        no: '四.3',
        type: 'calc',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`求向量组 $\alpha_1=(1,1,1)^T$，$\alpha_2=(1,1,0)^T$，$\alpha_3=(1,0,0)^T$，$\alpha_4=(1,2,-3)^T$ 的一个极大线性无关组，并把其余向量用所求的极大线性无关组线性表出。`,
        answer: String.raw`一个极大线性无关组为 $\alpha_1,\alpha_2,\alpha_3$，且 $\alpha_4=-3\alpha_1+5\alpha_2-\alpha_3$（秩为 $3$）`,
        explain: String.raw`<p><b>题眼：</b>按列拼矩阵，只作行变换化行最简形；主元列回到原向量写极大无关组。</p><p>$(\alpha_1,\alpha_2,\alpha_3,\alpha_4)=\begin{pmatrix}1&1&1&1\\1&1&0&2\\1&0&0&-3\end{pmatrix}\to\begin{pmatrix}1&0&0&-3\\0&1&0&5\\0&0&1&-1\end{pmatrix}$。</p><p>主元列是第 1、2、3 列，故秩为 $3$，一个极大无关组为 $\alpha_1,\alpha_2,\alpha_3$；第 4 列给出 $\alpha_4=-3\alpha_1+5\alpha_2-\alpha_3$。</p><p>验算：$-3(1,1,1)^T+5(1,1,0)^T-(1,0,0)^T=(1,2,-3)^T=\alpha_4$。</p>`
      },
      {
        id: 'exam-12a-c4',
        no: '四.4',
        type: 'calc',
        chapter: 'ch06',
        points: 10,
        stem: String.raw`已知二次型 $f(x_1,x_2,x_3)=2x_1^2+3x_2^2+3x_3^2+4x_2x_3$ 通过正交变换 $x=Qy$ 化为标准形 $f=y_1^2+2y_2^2+5y_3^2$，求正交矩阵 $Q$。</p>`,
        answer: String.raw`$Q=\begin{pmatrix}0&1&0\\\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\end{pmatrix}$`,
        explain: String.raw`<p><b>题眼：</b>标准形系数直接给出特征值的顺序 $\lambda_1=1,\lambda_2=2,\lambda_3=5$，求对应特征向量、单位化并按此顺序按列拼 $Q$。</p><p>二次型矩阵 $A=\begin{pmatrix}2&0&0\\0&3&2\\0&2&3\end{pmatrix}$。分别解 $(E-A)x=0$、$(2E-A)x=0$、$(5E-A)x=0$：</p><p>$\lambda_1=1$ 得 $\alpha_1=(0,1,-1)^T$；$\lambda_2=2$ 得 $\alpha_2=(1,0,0)^T$；$\lambda_3=5$ 得 $\alpha_3=(0,1,1)^T$。不同特征值对应的特征向量已两两正交。</p><p>单位化：$\eta_1=(0,\frac{\sqrt2}{2},-\frac{\sqrt2}{2})^T$，$\eta_2=(1,0,0)^T$，$\eta_3=(0,\frac{\sqrt2}{2},\frac{\sqrt2}{2})^T$。严格按 $1,2,5$ 顺序拼得
$$Q=\begin{pmatrix}0&1&0\\\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\end{pmatrix}.$$</p>`
      },
      {
        id: 'exam-12a-c5',
        no: '四.5',
        type: 'calc',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`求解（用基础解系表示）非齐次线性方程组
$$\begin{cases}x_1+x_2+x_3+x_4=3,\\ x_1+2x_2+x_3-x_4=2,\\ 2x_1+x_2+x_3+x_4=1.\end{cases}$$`,
        answer: String.raw`通解 $x=(-2,-1,6,0)^T+c(0,2,-3,1)^T$（$c$ 为任意常数）`,
        explain: String.raw`<p><b>题眼：</b>非齐次方程组通解 = 非齐次特解 + 齐次基础解系；$n=4,\ r=3$，基础解系含 1 个向量。</p><p>对增广矩阵作初等行变换：
$$\left(\begin{array}{cccc|c}1&1&1&1&3\\1&2&1&-1&2\\2&1&1&1&1\end{array}\right)
\xrightarrow{\substack{r_2-r_1\\r_3-2r_1}}
\left(\begin{array}{cccc|c}1&1&1&1&3\\0&1&0&-2&-1\\0&-1&-1&-1&-5\end{array}\right)$$
$$\to\left(\begin{array}{cccc|c}1&0&0&0&-2\\0&1&0&-2&-1\\0&0&1&3&6\end{array}\right).$$
$R(A)=R(\overline A)=3\lt4$，有无穷多解，取 $x_4$ 为自由变量。</p><p>令 $x_4=0$ 得特解 $\gamma_0=(-2,-1,6,0)^T$；令 $x_4=1$ 代入导出齐次组得基础解系 $\eta=(0,2,-3,1)^T$。</p><p>故通解 $x=\gamma_0+c\eta=(-2,-1,6,0)^T+c(0,2,-3,1)^T$（$c$ 为任意常数）。</p>`
      },
      {
        id: 'exam-12a-p1',
        no: '五',
        type: 'proof',
        chapter: 'ch06',
        points: 10,
        stem: String.raw`设 $H=E-2xx^T$，其中 $x=(x_1,x_2,\dots,x_n)^T$ 满足 $x^Tx=1$，$E$ 为 $n$ 阶单位矩阵。证明：$H$ 是对称矩阵，且 $HH^T=E$。`,
        answer: String.raw`证明见解析（$H^T=H$，且 $H^2=E$）`,
        explain: String.raw`<p><b>题眼：</b>Householder 矩阵：利用 $(xx^T)^T=xx^T$ 与 $x^Tx=1$（数）。</p><p><b>对称性：</b>
$$H^T=(E-2xx^T)^T=E^T-2(xx^T)^T=E-2xx^T=H.$$
故 $H$ 是对称矩阵。</p><p><b>正交性：</b>由 $H^T=H$ 得 $HH^T=H^2$，展开：
$$H^2=(E-2xx^T)^2=E-4xx^T+4xx^Txx^T.$$
利用结合律与 $x^Tx=1$：
$$xx^Txx^T=x(x^Tx)x^T=x\cdot1\cdot x^T=xx^T.$$
故 $H^2=E-4xx^T+4xx^T=E$，即 $HH^T=E$。证毕。</p>`
      }
    ]
  });

  groups.push({
    id: 'exam-12b',
    category: 'exam',
    title: '试卷 12 B 卷',
    shortTitle: '试卷 12 B',
    source: '试题/线性代数试卷12.pdf 后半部分（B 卷原题与官方参考答案）',
    note: '原卷 21 题（判断 5 + 填空 5 + 选择 5 + 计算 5 + 证明 1）；一.4 官方答案栏印作 F，经逆序数核验应为 T（疑似官方答案笔误），其余按官方参考答案核验',
    items: [
      {
        id: 'exam-12b-j1',
        no: '一.1',
        type: 'judge',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`设 $A$ 是 $n$ 阶可逆矩阵，对于任意常数 $k$，$(kA)^{-1}=k^{-1}A^{-1}$。`,
        answer: String.raw`错误（F）`,
        explain: String.raw`<p><b>题眼：</b>需 $k\neq0$，否则 $kA=O$ 不可逆且 $k^{-1}$ 无意义。</p><p>题目中“任意常数 $k$”包含 $k=0$，此时不成立。故命题错误（F）。</p>`
      },
      {
        id: 'exam-12b-j2',
        no: '一.2',
        type: 'judge',
        chapter: 'ch03',
        points: 2,
        stem: String.raw`若 5 阶矩阵 $A$ 的所有 3 阶子式均为 $0$，则 $r(A)\lt3$。`,
        answer: String.raw`正确（T）`,
        explain: String.raw`<p><b>题眼：</b>矩阵的秩等于最高阶非零子式的阶数。</p><p>所有 3 阶子式全为 $0$，说明不存在非零的 3 阶子式，故最高阶非零子式阶数小于 3，即 $r(A)\lt3$。命题正确（T）。</p>`
      },
      {
        id: 'exam-12b-j3',
        no: '一.3',
        type: 'judge',
        chapter: 'ch04',
        points: 2,
        stem: String.raw`若 $AX=0$ 有非零解的充要条件是 $A$ 的列向量组线性相关。`,
        answer: String.raw`正确（T）`,
        explain: String.raw`<p><b>题眼：</b>方程组 $Ax=0$ 即 $x_1\alpha_1+\cdots+x_n\alpha_n=0$，非零解对应不全为零的系数。</p><p>设 $A=(\alpha_1,\dots,\alpha_n)$，则 $Ax=x_1\alpha_1+\cdots+x_n\alpha_n$。$Ax=0$ 有非零解 $\iff$ 存在不全为零的 $x_i$ 使列向量的线性组合为零 $\iff$ 列向量组线性相关。命题正确（T）。</p>`
      },
      {
        id: 'exam-12b-j4',
        no: '一.4',
        type: 'judge',
        chapter: 'ch01',
        points: 2,
        stem: String.raw`$a_{12}a_{24}a_{33}a_{41}$ 是四阶行列式展开式中的一项，该项所带符号是正。`,
        answer: String.raw`正确（T）`,
        explain: String.raw`<p><b>题眼：</b>行标已按 $1,2,3,4$ 排列，列标排列为 $2,4,3,1$，逆序数为偶数则带正号。</p><p>$\tau(2431)=1+2+1+0=4$ 为偶数，故该项带正号，命题正确（T）。<b>注：</b>官方参考答案栏此处印作 F，经逆序数严格核验应为 T，归为官方答案印刷笔误。</p>`
      },
      {
        id: 'exam-12b-j5',
        no: '一.5',
        type: 'judge',
        chapter: 'ch06',
        points: 2,
        stem: String.raw`$n$ 阶实对称矩阵 $A$ 正定的充要条件是 $|A|\gt0$。`,
        answer: String.raw`错误（F）`,
        explain: String.raw`<p><b>题眼：</b>$|A|\gt0$ 只是正定的必要条件，不是充分条件；正定需全部特征值 $\gt0$ 或全部顺序主子式 $\gt0$。</p><p>反例：$A=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$ 为实对称矩阵，$|A|=1\gt0$，但特征值为 $-1,-1$，是负定矩阵，不是正定矩阵。故命题错误（F）。</p>`
      },
      {
        id: 'exam-12b-f1',
        no: '二.1',
        type: 'fill',
        chapter: 'ch02',
        points: 3,
        stem: String.raw`设 3 阶方阵 $A$ 满足 $A^2+A-6E=O$，则 $(A+E)^{-1}=$ ____。`,
        answer: String.raw`$\frac16A$`,
        explain: String.raw`<p><b>题眼：</b>移项配凑 $(A+E)B=E$。</p><p>由 $A^2+A-6E=O$ 得 $A(A+E)=6E$，即 $(A+E)\cdot\frac16A=E$，故 $(A+E)^{-1}=\frac16A$。</p>`
      },
      {
        id: 'exam-12b-f2',
        no: '二.2',
        type: 'fill',
        chapter: 'ch04',
        points: 3,
        stem: String.raw`设 $n$ 元非齐次线性方程组 $AX=b$ 的两个解为 $\xi_1,\xi_2\ (\xi_1\neq\xi_2)$，$A$ 的秩为 $n-1$，则 $AX=b$ 的一般解可表示为 ____。`,
        answer: String.raw`$\xi_1+k(\xi_2-\xi_1)$（$k$ 为任意常数）`,
        explain: String.raw`<p><b>题眼：</b>非齐通 = 非齐特 + 齐通；基础解系个数 $n-R(A)=n-(n-1)=1$。</p><p>两非齐次解之差 $\xi_2-\xi_1$ 是 $AX=0$ 的解；因 $\xi_1\neq\xi_2$，它是非零齐次解，且基础解系只含 1 个向量，故 $\xi_2-\xi_1$ 可作基础解系。</p><p>一般解（通解）为 $x=\xi_1+k(\xi_2-\xi_1)$，$k$ 为任意常数。写成 $\xi_2+k(\xi_2-\xi_1)$ 或 $\xi_1+k(\xi_1-\xi_2)$ 也等价。</p>`
      },
      {
        id: 'exam-12b-f3',
        no: '二.3',
        type: 'fill',
        chapter: 'ch05',
        points: 3,
        stem: String.raw`设三阶矩阵 $A$ 的特征值为 $1,2,2$，且 $A$ 能够相似对角化，则 $r(2E-A)=$ ____。`,
        answer: String.raw`$1$`,
        explain: String.raw`<p><b>题眼：</b>可对角化判据：$k$ 重特征值满足 $n-R(\lambda_0E-A)=k$。</p><p>二重根 $\lambda=2$ 对应 $k=2$ 个线性无关特征向量，故 $3-R(2E-A)=2$，得 $R(2E-A)=1$。</p><p>填 $1$。</p>`
      },
      {
        id: 'exam-12b-f4',
        no: '二.4',
        type: 'fill',
        chapter: 'ch02',
        points: 3,
        stem: String.raw`$A$ 为 3 阶方阵，$B$ 为 4 阶方阵且 $|A|=2,\ |B|=-2$，则 $\big||A|B\big|=$ ____。`,
        answer: String.raw`$-32$`,
        explain: String.raw`<p><b>题眼：</b>$|A|=2$ 是数，$B$ 为 4 阶方阵，提数 $2$ 要带 $4$ 次方。</p><p>$\big||A|B\big|=|2B|=2^4|B|=16\times(-2)=-32$。</p><p>填 $-32$。</p>`
      },
      {
        id: 'exam-12b-f5',
        no: '二.5',
        type: 'fill',
        chapter: 'ch06',
        points: 3,
        stem: String.raw`二次型 $f(x_1,x_2,x_3)=(x_1,x_2,x_3)^TA(x_1,x_2,x_3)$ 经正交变换化为标准形 $2y_1^2+4y_2^2$，则 $|A|=$ ____。`,
        answer: String.raw`$0$`,
        explain: String.raw`<p><b>题眼：</b>标准形系数 $2,4$ 为特征值，缺 $y_3^2$ 项对应特征值 $0$。</p><p>特征值为 $2,4,0$，故 $|A|=2\times4\times0=0$。填 $0$。</p>`
      },
      {
        id: 'exam-12b-s1',
        no: '三.1',
        type: 'single',
        chapter: 'ch01',
        points: 3,
        stem: String.raw`$\begin{vmatrix}100&103&204\\200&199&395\\300&301&600\end{vmatrix}=(\quad)$。`,
        options: [String.raw`$1000$`, String.raw`$-1000$`, String.raw`$2000$`, String.raw`$-2000$`],
        answer: String.raw`D（$-2000$）`,
        explain: String.raw`<p><b>题眼：</b>行间成倍数关系，用 $r_2-2r_1,\ r_3-3r_1$ 化出两个 $0$。</p><p>作 $r_2-2r_1,\ r_3-3r_1$：
$$D=\begin{vmatrix}100&103&204\\0&-7&-13\\0&-8&-12\end{vmatrix}=100\begin{vmatrix}-7&-13\\-8&-12\end{vmatrix}=100(84-104)=-2000.$$
选 D。</p>`
      },
      {
        id: 'exam-12b-s2',
        no: '三.2',
        type: 'single',
        chapter: 'ch02',
        points: 3,
        stem: String.raw`设 $A,B$ 是 $n$ 阶对称矩阵，则下面结论不正确的是（　　）。`,
        options: [
          String.raw`$A+B$ 是对称矩阵`,
          String.raw`$AB$ 是对称矩阵`,
          String.raw`$A^m+B^m$ 是对称矩阵（$m$ 为正整数）`,
          String.raw`$BA^T+AB^T$ 是对称矩阵`
        ],
        answer: String.raw`B（$AB$ 不一定是对称矩阵）`,
        explain: String.raw`<p><b>题眼：</b>$(AB)^T=B^TA^T=BA$，一般 $BA\neq AB$。</p><p>A：$(A+B)^T=A^T+B^T=A+B$ 对称；B：$(AB)^T=B^TA^T=BA$，只有 $AB=BA$ 时才对称，一般不对；C：$(A^m)^T=(A^T)^m=A^m$，同理 $B^m$ 对称，故和对称；D：$(BA^T+AB^T)^T=AB^T+BA^T$，与原式相同，对称。选 B。</p>`
      },
      {
        id: 'exam-12b-s3',
        no: '三.3',
        type: 'single',
        chapter: 'ch04',
        points: 3,
        stem: String.raw`向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 的秩为 $r$，则（　　）。`,
        options: [
          String.raw`$r\lt s$`,
          String.raw`向量组中任何小于 $r$ 个向量的部分组都是线性无关的`,
          String.raw`向量组中任意 $r$ 个向量线性无关`,
          String.raw`向量组中任意 $r+1$ 个向量都是线性相关的`
        ],
        answer: String.raw`D`,
        explain: String.raw`<p><b>题眼：</b>秩为 $r$ 的向量组，任意 $r+1$ 个向量必线性相关。</p><p>A 错：可能 $s=r$；B、C 错：秩为 $r$ 只保证存在 $r$ 个无关向量，不保证任意 $r$ 个或任何小于 $r$ 个的部分组都无关；D 是极大无关组基本性质，正确。选 D。</p>`
      },
      {
        id: 'exam-12b-s4',
        no: '三.4',
        type: 'single',
        chapter: 'ch05',
        points: 3,
        stem: String.raw`若 $A$ 和 $B$ 相似，则（　　）。`,
        options: [
          String.raw`$\lambda E-A=\lambda E-B$`,
          String.raw`$|A|=|B|$`,
          String.raw`对于相同的特征值，两个矩阵有相同的特征向量`,
          String.raw`$A,B$ 均与同一个对角矩阵相似`
        ],
        answer: String.raw`B（$|A|=|B|$）`,
        explain: String.raw`<p><b>题眼：</b>相似矩阵有相同的特征多项式、行列式、迹、秩、特征值。</p><p>由 $B=P^{-1}AP$ 得 $|B|=|A|$，B 正确；A、C、D 均不一定成立（$A$ 未必可对角化）。选 B。</p>`
      },
      {
        id: 'exam-12b-s5',
        no: '三.5',
        type: 'single',
        chapter: 'ch04',
        points: 3,
        stem: String.raw`若 $\alpha,\beta,\gamma$ 线性无关，$\alpha,\beta,\delta$ 线性相关，则（　　）。`,
        options: [
          String.raw`$\alpha$ 能由 $\beta,\gamma,\delta$ 线性表示`,
          String.raw`$\beta$ 不能由 $\alpha,\gamma,\delta$ 线性表示`,
          String.raw`$\delta$ 能由 $\alpha,\beta,\gamma$ 线性表示`,
          String.raw`$\delta$ 不能由 $\alpha,\beta,\gamma$ 线性表示`
        ],
        answer: String.raw`C`,
        explain: String.raw`<p><b>题眼：</b>$\alpha,\beta$ 无关而 $\alpha,\beta,\delta$ 相关，则 $\delta$ 可由 $\alpha,\beta$ 唯一线性表出。</p><p>因而 $\delta$ 当然能由 $\alpha,\beta,\gamma$ 线性表示，选 C。</p>`
      },
      {
        id: 'exam-12b-c1',
        no: '四.1',
        type: 'calc',
        chapter: 'ch01',
        points: 10,
        stem: String.raw`求行列式
$$D=\begin{vmatrix}3&1&1&1\\1&3&1&1\\1&1&3&1\\1&1&1&3\end{vmatrix}.$$`,
        answer: String.raw`$D=48$`,
        explain: String.raw`<p><b>题眼：</b>每行元素之和相等（都为 6），把其余各列加到第 1 列，提公因子后再消元。</p><p>作 $c_1\leftarrow c_1+c_2+c_3+c_4$：
$$D=\begin{vmatrix}6&1&1&1\\6&3&1&1\\6&1&3&1\\6&1&1&3\end{vmatrix}=6\begin{vmatrix}1&1&1&1\\1&3&1&1\\1&1&3&1\\1&1&1&3\end{vmatrix}.$$
作 $r_2-r_1,\ r_3-r_1,\ r_4-r_1$：
$$D=6\begin{vmatrix}1&1&1&1\\0&2&0&0\\0&0&2&0\\0&0&0&2\end{vmatrix}=6\times1\times2\times2\times2=48.$$</p>`
      },
      {
        id: 'exam-12b-c2',
        no: '四.2',
        type: 'calc',
        chapter: 'ch03',
        points: 10,
        stem: String.raw`求矩阵
$$A=\begin{pmatrix}1&1&1\\1&-1&0\\1&0&-1\end{pmatrix}$$
的逆矩阵。`,
        answer: String.raw`$A^{-1}=\frac13\begin{pmatrix}1&1&1\\1&-2&1\\1&1&-2\end{pmatrix}$`,
        explain: String.raw`<p><b>题眼：</b>构造 $(A\mid E)$，只作初等行变换化为 $(E\mid A^{-1})$。</p><p>
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\1&-1&0&0&1&0\\1&0&-1&0&0&1\end{array}\right)
\xrightarrow{\substack{r_2-r_1\\r_3-r_1}}
\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&-2&-1&-1&1&0\\0&-1&-2&-1&0&1\end{array}\right)$$
$$\to\left(\begin{array}{ccc|ccc}1&0&0&\frac13&\frac13&\frac13\\0&1&0&\frac13&-\frac23&\frac13\\0&0&1&\frac13&\frac13&-\frac23\end{array}\right).$$
故
$$A^{-1}=\frac13\begin{pmatrix}1&1&1\\1&-2&1\\1&1&-2\end{pmatrix}.$$
验算 $AA^{-1}=E$。</p>`
      },
      {
        id: 'exam-12b-c3',
        no: '四.3',
        type: 'calc',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`求向量组 $\alpha_1=(2,4,2)^T$，$\alpha_2=(1,1,0)^T$，$\alpha_3=(2,3,1)^T$，$\alpha_4=(3,5,2)^T$ 的一个极大线性无关组，并把其余向量用所求的极大线性无关组线性表出。`,
        answer: String.raw`一个极大线性无关组为 $\alpha_1,\alpha_2$，且 $\alpha_3=\frac12\alpha_1+\alpha_2$，$\alpha_4=\alpha_1+\alpha_2$（秩为 $2$）`,
        explain: String.raw`<p><b>题眼：</b>按列竖排，只作行变换化行最简形，主元列对应原向量。</p><p>
$$\begin{pmatrix}2&1&2&3\\4&1&3&5\\2&0&1&2\end{pmatrix}
\to\begin{pmatrix}2&1&2&3\\0&-1&-1&-1\\0&0&0&0\end{pmatrix}
\to\begin{pmatrix}1&0&\frac12&1\\0&1&1&1\\0&0&0&0\end{pmatrix}.$$
主元列是第 1、2 列，故秩为 $2$，极大线性无关组为 $\alpha_1,\alpha_2$。第 3、4 列分别给出 $\alpha_3=\frac12\alpha_1+\alpha_2$，$\alpha_4=\alpha_1+\alpha_2$。</p><p>验算：$\frac12(2,4,2)^T+(1,1,0)^T=(2,3,1)^T=\alpha_3$；$(2,4,2)^T+(1,1,0)^T=(3,5,2)^T=\alpha_4$。</p>`
      },
      {
        id: 'exam-12b-c4',
        no: '四.4',
        type: 'calc',
        chapter: 'ch06',
        points: 10,
        stem: String.raw`已知二次型 $f(x_1,x_2,x_3)=2x_1^2+3x_2^2+3x_3^2+4x_2x_3$ 通过正交变换 $x=Qy$ 化为标准形 $f=y_1^2+2y_2^2+5y_3^2$，求正交矩阵 $Q$。`,
        answer: String.raw`$Q=\begin{pmatrix}0&1&0\\\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\end{pmatrix}$`,
        explain: String.raw`<p><b>题眼：</b>标准形系数给出特征值顺序 $1,2,5$，分别求特征向量并单位化，按 $1,2,5$ 顺序拼列。</p><p>$A=\begin{pmatrix}2&0&0\\0&3&2\\0&2&3\end{pmatrix}$。$\lambda_1=1$ 对应 $\xi_1=(0,1,-1)^T$；$\lambda_2=2$ 对应 $\xi_2=(1,0,0)^T$；$\lambda_3=5$ 对应 $\xi_3=(0,1,1)^T$，三者已两两正交。</p><p>单位化得 $\eta_1=(0,\frac{\sqrt2}{2},-\frac{\sqrt2}{2})^T$，$\eta_2=(1,0,0)^T$，$\eta_3=(0,\frac{\sqrt2}{2},\frac{\sqrt2}{2})^T$，故 $Q=(\eta_1,\eta_2,\eta_3)$ 为所求。</p>`
      },
      {
        id: 'exam-12b-c5',
        no: '四.5',
        type: 'calc',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`求解（用基础解系表示）非齐次线性方程组
$$\begin{cases}2x_1+x_2-x_3=1,\\ 4x_1+2x_2-2x_3=2.\end{cases}$$`,
        answer: String.raw`通解 $x=(0,1,0)^T+k_1\left(-\frac12,1,0\right)^T+k_2\left(\frac12,0,1\right)^T$（$k_1,k_2$ 为任意常数）`,
        explain: String.raw`<p><b>题眼：</b>两个方程成比例，实际只有一个独立方程；4 个未知数？这里是 3 个未知数，$n=3,R(A)=1$，基础解系含 $3-1=2$ 个向量。</p><p>
$$\overline A=\left(\begin{array}{ccc|c}2&1&-1&1\\4&2&-2&2\end{array}\right)\to\left(\begin{array}{ccc|c}2&1&-1&1\\0&0&0&0\end{array}\right).$$
取 $x_2,x_3$ 为自由变量：令 $(x_2,x_3)=(1,0)$ 得特解 $\eta=(0,1,0)^T$。</p><p>导出齐次组 $2x_1+x_2-x_3=0$：取 $(x_2,x_3)=(1,0)$ 得 $\xi_1=(-\frac12,1,0)^T$；取 $(0,1)$ 得 $\xi_2=(\frac12,0,1)^T$。故通解 $x=\eta+k_1\xi_1+k_2\xi_2$（$k_1,k_2$ 为任意常数）。</p>`
      },
      {
        id: 'exam-12b-p1',
        no: '五',
        type: 'proof',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`已知 $\alpha_1=\begin{pmatrix}1\\-1\\1\end{pmatrix}$，$\alpha_2=\begin{pmatrix}-1\\0\\1\end{pmatrix}$，$\alpha_3=\begin{pmatrix}1\\3\\-2\end{pmatrix}$，证明：$\alpha_1,\alpha_2,\alpha_3$ 线性无关。`,
        answer: String.raw`证明见解析（系数行列式 $|A|=-5\neq0$）`,
        explain: String.raw`<p><b>题眼：</b>3 个 3 维向量判无关，直接算它们按列拼成的行列式是否非零。</p><p><b>证明：</b>令 $A=(\alpha_1,\alpha_2,\alpha_3)=\begin{pmatrix}1&-1&1\\-1&0&3\\1&1&-2\end{pmatrix}$。计算
$$|A|=1\cdot(0\cdot(-2)-3\cdot1)-(-1)\cdot((-1)(-2)-3\cdot1)+1\cdot((-1)\cdot1-0\cdot1)$$
$$=-3+(2-3)-1=-5\neq0.$$
故 $R(\alpha_1,\alpha_2,\alpha_3)=3$，等于向量个数，因此 $\alpha_1,\alpha_2,\alpha_3$ 线性无关。证毕。</p>`
      }
    ]
  });

  groups.push({
    id: 'exam-34b',
    category: 'exam',
    title: '试卷 34 B 卷',
    shortTitle: '试卷 34 B',
    source: '试题/线性代数试卷34.pdf 后半部分（B 卷原题与官方参考答案）',
    note: '原卷 21 题（判断 5 + 填空 5 + 选择 5 + 计算 5 + 证明 1）；按 blueprint 4.2 修正三.4 官方错答（应为 D）与四.5 单位化漏负号（γ1 应为 (1/3,2/3,-2/3)^T）',
    items: [
      {
        id: 'exam-34b-j1',
        no: '一.1',
        type: 'judge',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`若 $|AB|\neq0$，则矩阵 $A,B$ 均为可逆矩阵。`,
        answer: String.raw`正确（√）`,
        explain: String.raw`<p><b>题眼：</b>$|AB|=|A||B|$，乘积行列式非零则两个因子都非零。</p><p>由 $|AB|=|A||B|\neq0$，得 $|A|\neq0$ 且 $|B|\neq0$，故 $A,B$ 均可逆。命题正确（√）。</p>`
      },
      {
        id: 'exam-34b-j2',
        no: '一.2',
        type: 'judge',
        chapter: 'ch05',
        points: 2,
        stem: String.raw`$P$ 为可逆矩阵，若 $B=P^{-1}AP$，则 $|A|=|B|$。`,
        answer: String.raw`正确（√）`,
        explain: String.raw`<p><b>题眼：</b>相似矩阵行列式相等。</p><p>$|B|=|P^{-1}||A||P|=|A|$。故命题正确（√）。</p>`
      },
      {
        id: 'exam-34b-j3',
        no: '一.3',
        type: 'judge',
        chapter: 'ch02',
        points: 2,
        stem: String.raw`矩阵 $A,B$ 均为 $n$ 阶方阵，若 $AB=O$，则有 $A=O$ 或 $B=O$。`,
        answer: String.raw`错误（×）`,
        explain: String.raw`<p><b>题眼：</b>矩阵有零因子，$AB=O$ 不一定推出某个为零矩阵。</p><p>反例：$A=\begin{pmatrix}1&0\\0&0\end{pmatrix}\neq O$，$B=\begin{pmatrix}0&0\\0&1\end{pmatrix}\neq O$，但 $AB=O$。故命题错误（×）。</p>`
      },
      {
        id: 'exam-34b-j4',
        no: '一.4',
        type: 'judge',
        chapter: 'ch01',
        points: 2,
        stem: String.raw`$a_{12}a_{24}a_{33}a_{41}$ 是四阶行列式展开式中的一项，该项所带符号为负。`,
        answer: String.raw`错误（×）`,
        explain: String.raw`<p><b>题眼：</b>列标排列 $2,4,3,1$ 的逆序数决定符号。</p><p>$\tau(2431)=1+2+1+0=4$ 为偶数，该项带正号，命题“带负号”错误（×）。</p>`
      },
      {
        id: 'exam-34b-j5',
        no: '一.5',
        type: 'judge',
        chapter: 'ch06',
        points: 2,
        stem: String.raw`$n$ 阶实对称矩阵 $A$ 正定的充要条件是矩阵 $A$ 的 $n$ 个特征值都是正数。`,
        answer: String.raw`正确（√）`,
        explain: String.raw`<p><b>题眼：</b>实对称矩阵正定 $\iff$ 所有特征值大于 $0$。</p><p>实对称矩阵正交对角化后标准形为 $\sum\lambda_i y_i^2$，正定等价于每个 $\lambda_i\gt0$。命题正确（√）。</p>`
      },
      {
        id: 'exam-34b-f1',
        no: '二.1',
        type: 'fill',
        chapter: 'ch03',
        points: 3,
        stem: String.raw`五阶方阵 $A$ 的秩为 $3$，则 $r(A^*)=$ ____。`,
        answer: String.raw`$0$`,
        explain: String.raw`<p><b>题眼：</b>$n=5,\ R(A)=3\le n-2=3$，伴随矩阵秩三段论第三段。</p><p>因为 $R(A)\le5-2$，所有 4 阶子式均为 $0$，即每个代数余子式为 $0$，故 $A^*=O$，$r(A^*)=0$。</p><p>填 $0$。</p>`
      },
      {
        id: 'exam-34b-f2',
        no: '二.2',
        type: 'fill',
        chapter: 'ch05',
        points: 3,
        stem: String.raw`$n$ 阶方阵 $A$ 的行列式值为 $5$，则矩阵 $B=AA^*$ 必有特征值 ____。`,
        answer: String.raw`$5$`,
        explain: String.raw`<p><b>题眼：</b>伴随核心公式 $AA^*=|A|E$。</p><p>由 $B=AA^*=|A|E=5E$，数量矩阵 $5E$ 的特征值全为 $5$（$n$ 重）。故 $B$ 必有特征值 $5$。</p><p>填 $5$。</p>`
      },
      {
        id: 'exam-34b-f3',
        no: '二.3',
        type: 'fill',
        chapter: 'ch01',
        points: 3,
        stem: String.raw`$2n+1$ 阶行列式的元素满足 $a_{ij}=-a_{ji}$，则该行列式的值为 ____。`,
        answer: String.raw`$0$`,
        explain: String.raw`<p><b>题眼：</b>奇数阶反对称行列式等于 $0$。</p><p>设行列式为 $D$，则 $D=|A|=|A^T|=|-A|=(-1)^{2n+1}|A|=-D$，故 $2D=0$，$D=0$。</p><p>填 $0$。</p>`
      },
      {
        id: 'exam-34b-f4',
        no: '二.4',
        type: 'fill',
        chapter: 'ch02',
        points: 3,
        stem: String.raw`$A$ 为 3 阶方阵，$B$ 为 4 阶方阵且 $|A|=1,\ |B|=-2$，则 $\big||A|B\big|=$ ____。`,
        answer: String.raw`$-2$`,
        explain: String.raw`<p><b>题眼：</b>$\big||A|B\big|$ 中 $|A|=1$ 是数，$B$ 为 4 阶方阵。</p><p>$\big||A|B\big|=|1\cdot B|=1^4|B|=|B|=-2$。</p><p>填 $-2$。</p>`
      },
      {
        id: 'exam-34b-f5',
        no: '二.5',
        type: 'fill',
        chapter: 'ch06',
        points: 3,
        stem: String.raw`二次型 $f(x_1,x_2,x_3)=(x_1,x_2,x_3)^TA(x_1,x_2,x_3)$ 经正交变换化为标准形 $3y_1^2+5y_2^2$，则 $|A|=$ ____。`,
        answer: String.raw`$0$`,
        explain: String.raw`<p><b>题眼：</b>标准形系数即特征值，缺 $y_3^2$ 说明 $\lambda_3=0$。</p><p>特征值为 $3,5,0$，故 $|A|=3\times5\times0=0$。填 $0$。</p>`
      },
      {
        id: 'exam-34b-s1',
        no: '三.1',
        type: 'single',
        chapter: 'ch01',
        points: 3,
        stem: String.raw`$\begin{vmatrix}103&100&204\\199&200&395\\301&300&600\end{vmatrix}=(\quad)$。`,
        options: [String.raw`$1000$`, String.raw`$-1000$`, String.raw`$2000$`, String.raw`$-2000$`],
        answer: String.raw`C（$2000$）`,
        explain: String.raw`<p><b>题眼：</b>第 2 行、第 3 行分别接近第 1 行的 2 倍、3 倍，作 $r_2-2r_1,\ r_3-3r_1$。</p><p>作 $r_2-2r_1,\ r_3-3r_1$：
$$D=\begin{vmatrix}103&100&204\\-7&0&-13\\-8&0&-12\end{vmatrix}=100\cdot(-1)^{1+2}\begin{vmatrix}-7&-13\\-8&-12\end{vmatrix}=-100(84-104)=2000.$$
选 C。</p>`
      },
      {
        id: 'exam-34b-s2',
        no: '三.2',
        type: 'single',
        chapter: 'ch02',
        points: 3,
        stem: String.raw`$n$ 阶方阵 $A,B,C$ 满足 $AB=BC=CA=E$，则 $A^2+B^2+C^2=(\quad)$。`,
        options: [String.raw`$3E$`, String.raw`$2E$`, String.raw`$E$`, String.raw`$O$`],
        answer: String.raw`A（$3E$）`,
        explain: String.raw`<p><b>题眼：</b>方阵的左右逆相等，三个等式循环推出 $A,B,C$ 互相相等且平方等于 $E$。</p><p>由 $AB=E$ 知 $B=A^{-1}$ 且 $BA=E$。由 $BC=E$ 得 $C=B^{-1}=A$；于是 $CA=A^2=E$，且 $B=A^{-1}=A$，$C=A$。</p><p>所以 $A^2=B^2=C^2=E$，原式 $=3E$。选 A。</p>`
      },
      {
        id: 'exam-34b-s3',
        no: '三.3',
        type: 'single',
        chapter: 'ch04',
        points: 3,
        stem: String.raw`向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 的秩为 $r$，则（　　）。`,
        options: [
          String.raw`$r\lt s$`,
          String.raw`向量组中任何小于 $r$ 个向量的部分组都是线性无关的`,
          String.raw`向量组中任意 $r$ 个向量线性无关`,
          String.raw`向量组中任意 $r+1$ 个向量都是线性相关的`
        ],
        answer: String.raw`D`,
        explain: String.raw`<p><b>题眼：</b>极大无关组含 $r$ 个向量，任意 $r+1$ 个向量必线性相关。</p><p>A 不一定（可能 $s=r$）；B、C 把“存在”误当“任意”；D 正确。选 D。</p>`
      },
      {
        id: 'exam-34b-s4',
        no: '三.4',
        type: 'single',
        chapter: 'ch05',
        points: 3,
        stem: String.raw`$\xi_1,\xi_2$ 分别为 $n$ 阶方阵 $A$ 对应于特征值 $\lambda_1,\lambda_2$ 的特征向量，则（　　）。`,
        options: [
          String.raw`当 $\lambda_1=\lambda_2$ 时，$\xi_1,\xi_2$ 一定成比例`,
          String.raw`当 $\lambda_1=\lambda_2$ 时，$\xi_1,\xi_2$ 一定不成比例`,
          String.raw`当 $\lambda_1\neq\lambda_2$ 时，$\xi_1,\xi_2$ 一定成比例`,
          String.raw`当 $\lambda_1\neq\lambda_2$ 时，$\xi_1,\xi_2$ 一定不成比例`
        ],
        answer: String.raw`D（修正官方错答：原答案印 C，正确为 D）`,
        explain: String.raw`<p><b>题眼：</b>不同特征值对应的特征向量必线性无关，因而不成比例；同一特征值的特征向量可成比例也可不成比例。</p><p>若 $\lambda_1\neq\lambda_2$ 而 $\xi_1=k\xi_2$，则 $A\xi_1=\lambda_1\xi_1$ 又 $A(k\xi_2)=k\lambda_2\xi_2=\lambda_2\xi_1$，得 $(\lambda_1-\lambda_2)\xi_1=0$，与 $\xi_1\neq0$ 矛盾。故 $\xi_1,\xi_2$ 一定不成比例，选 D。（与 18-19 A 卷三.4 完全同题；官方 B 卷答案栏印作 C 为错印，已按 4.2 节勘误。）</p>`
      },
      {
        id: 'exam-34b-s5',
        no: '三.5',
        type: 'single',
        chapter: 'ch05',
        points: 3,
        stem: String.raw`关于矩阵 $A,B$，下列结论正确的是（　　）。`,
        options: [
          String.raw`若 $A$ 和 $B$ 等价，则 $A$ 和 $B$ 相似`,
          String.raw`若 $A$ 和 $B$ 相似，则 $A$ 和 $B$ 等价`,
          String.raw`若 $A$ 和 $B$ 合同，则 $A$ 和 $B$ 相似`,
          String.raw`若 $A$ 和 $B$ 相似，则 $A$ 和 $B$ 合同`
        ],
        answer: String.raw`B（相似 $\Rightarrow$ 等价）`,
        explain: String.raw`<p><b>题眼：</b>相似 $P^{-1}AP=B$ 本身就是一种等价变换（左乘 $P^{-1}$、右乘 $P$）。</p><p>故相似必等价，B 正确；反之等价只看秩，不一定相似；合同也不一定相似；相似也不一定合同。选 B。</p>`
      },
      {
        id: 'exam-34b-c1',
        no: '四.1',
        type: 'calc',
        chapter: 'ch01',
        points: 10,
        stem: String.raw`计算行列式
$$D=\begin{vmatrix}2+x&2&2&2\\2&2-x&2&2\\2&2&2+y&2\\2&2&2&2-y\end{vmatrix},$$
其中 $xy\neq0$。`,
        answer: String.raw`$D=x^2y^2$`,
        explain: String.raw`<p><b>题眼：</b>对角元加减 $x,y$，作 $c_1-c_2,\ c_3-c_4$ 制造大量 $0$。</p><p>作 $c_1-c_2,\ c_3-c_4$：
$$D=\begin{vmatrix}x&2&0&2\\x&2-x&0&2\\0&2&y&2\\0&2&y&2-y\end{vmatrix}.$$
第 1 列提 $x$、第 3 列提 $y$：
$$D=xy\begin{vmatrix}1&2&0&2\\1&2-x&0&2\\0&2&1&2\\0&2&1&2-y\end{vmatrix}
\xrightarrow{r_2-r_1}
xy\begin{vmatrix}1&2&0&2\\0&-x&0&0\\0&2&1&2\\0&2&1&2-y\end{vmatrix}.$$
按第 2 行展开（$-x$ 位于 $(2,2)$，符号 $+$）：
$$D=xy(-x)\begin{vmatrix}1&0&2\\0&1&2\\0&1&2-y\end{vmatrix}=xy(-x)\begin{vmatrix}1&2\\1&2-y\end{vmatrix}=xy(-x)(-y)=x^2y^2.$$</p>`
      },
      {
        id: 'exam-34b-c2',
        no: '四.2',
        type: 'calc',
        chapter: 'ch03',
        points: 10,
        stem: String.raw`用初等变换求矩阵
$$A=\begin{pmatrix}1&1&1\\1&1&-1\\1&-1&1\end{pmatrix}$$
的逆矩阵。`,
        answer: String.raw`$A^{-1}=\frac12\begin{pmatrix}0&1&1\\1&0&-1\\1&-1&0\end{pmatrix}$`,
        explain: String.raw`<p><b>题眼：</b>“用初等变换”即对 $(A\mid E)$ 只作初等行变换化为 $(E\mid A^{-1})$。</p><p>
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\1&1&-1&0&1&0\\1&-1&1&0&0&1\end{array}\right)
\xrightarrow{\substack{r_2-r_1\\r_3-r_1}}
\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&0&-2&-1&1&0\\0&-2&0&-1&0&1\end{array}\right)$$
$$\to\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&0&\frac12&0&-\frac12\\0&0&1&\frac12&-\frac12&0\end{array}\right)
\to\left(\begin{array}{ccc|ccc}1&0&0&0&\frac12&\frac12\\0&1&0&\frac12&0&-\frac12\\0&0&1&\frac12&-\frac12&0\end{array}\right).$$
故
$$A^{-1}=\frac12\begin{pmatrix}0&1&1\\1&0&-1\\1&-1&0\end{pmatrix}.$$
验算 $AA^{-1}=E$。</p>`
      },
      {
        id: 'exam-34b-c3',
        no: '四.3',
        type: 'calc',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`求向量组 $\alpha_1=(2,4,2)^T$，$\alpha_2=(1,1,0)^T$，$\alpha_3=(2,3,1)^T$，$\alpha_4=(3,5,2)^T$ 的一个极大线性无关组，并把其余向量用所求的极大线性无关组线性表出。`,
        answer: String.raw`一个极大线性无关组为 $\alpha_1,\alpha_2$，且 $\alpha_3=\frac12\alpha_1+\alpha_2$，$\alpha_4=\alpha_1+\alpha_2$（秩为 $2$）`,
        explain: String.raw`<p><b>题眼：</b>按列拼矩阵，只作行变换化行最简形，主元列对应原向量。</p><p>
$$\begin{pmatrix}2&1&2&3\\4&1&3&5\\2&0&1&2\end{pmatrix}
\to\begin{pmatrix}2&1&2&3\\0&-1&-1&-1\\0&0&0&0\end{pmatrix}
\to\begin{pmatrix}1&0&\frac12&1\\0&1&1&1\\0&0&0&0\end{pmatrix}.$$
主元列是第 1、2 列，故秩为 $2$，极大线性无关组为 $\alpha_1,\alpha_2$。第 3、4 列给出 $\alpha_3=\frac12\alpha_1+\alpha_2$，$\alpha_4=\alpha_1+\alpha_2$。</p><p>验算略（同试卷 12 B 四.3）。</p>`
      },
      {
        id: 'exam-34b-c4',
        no: '四.4',
        type: 'calc',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`求解（用基础解系表示）非齐次线性方程组
$$\begin{cases}x_1+x_2+x_3+x_4+x_5=7,\\ 3x_1+2x_2+x_3+x_4-3x_5=-2,\\ x_2+2x_3+2x_4+6x_5=23,\\ 5x_1+4x_2+3x_3+3x_4-x_5=12.\end{cases}$$`,
        answer: String.raw`通解 $x=(-16,23,0,0,0)^T+k_1(1,-2,1,0,0)^T+k_2(1,-2,0,1,0)^T+k_3(5,-6,0,0,1)^T$（$k_1,k_2,k_3$ 为任意常数）`,
        explain: String.raw`<p><b>题眼：</b>4 个方程 5 个未知数，增广矩阵化行最简形；很可能有多余方程。</p><p>对增广矩阵作初等行变换：
$$\overline A=\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\3&2&1&1&-3&-2\\0&1&2&2&6&23\\5&4&3&3&-1&12\end{array}\right)
\xrightarrow{\substack{r_2-3r_1\\r_4-5r_1}}
\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\0&-1&-2&-2&-6&-23\\0&1&2&2&6&23\\0&-1&-2&-2&-6&-23\end{array}\right)$$
$$\xrightarrow{\substack{r_3+r_2\\r_4-r_2}}
\left(\begin{array}{ccccc|c}1&1&1&1&1&7\\0&-1&-2&-2&-6&-23\\0&0&0&0&0&0\\0&0&0&0&0&0\end{array}\right)
\to\left(\begin{array}{ccccc|c}1&0&-1&-1&-5&-16\\0&1&2&2&6&23\\0&0&0&0&0&0\\0&0&0&0&0&0\end{array}\right).$$
$R(A)=R(\overline A)=2$，$n=5$，基础解系含 3 个向量，取 $x_3,x_4,x_5$ 为自由变量。</p><p>令自由变量全为 $0$ 得特解 $\eta=(-16,23,0,0,0)^T$；齐次通解由 $x_1=x_3+x_4+5x_5,\ x_2=-2x_3-2x_4-6x_5$ 得基础解系
$$\xi_1=(1,-2,1,0,0)^T,\quad \xi_2=(1,-2,0,1,0)^T,\quad \xi_3=(5,-6,0,0,1)^T.$$
故通解 $x=\eta+k_1\xi_1+k_2\xi_2+k_3\xi_3$（$k_1,k_2,k_3$ 为任意常数）。</p>`
      },
      {
        id: 'exam-34b-c5',
        no: '四.5',
        type: 'calc',
        chapter: 'ch06',
        points: 10,
        stem: String.raw`用正交变换化二次型
$$f(x_1,x_2,x_3)=2x_1^2+5x_2^2+5x_3^2+4x_1x_2-4x_1x_3-8x_2x_3$$
为标准形。`,
        answer: String.raw`作 $x=Qy$，其中 $Q=\begin{pmatrix}\frac13&0&\frac{2\sqrt2}{3}\\\frac23&\frac{\sqrt2}{2}&-\frac{\sqrt2}{6}\\-\frac23&\frac{\sqrt2}{2}&\frac{\sqrt2}{6}\end{pmatrix}$，化为 $f=10y_1^2+y_2^2+y_3^2$`,
        explain: String.raw`<p><b>题眼：</b>重根 $\lambda=1$ 必须施密特正交化；单根 $\lambda=10$ 的特征向量单位化时注意负号，答案已按 4.2 节勘误修正。</p><p>二次型矩阵
$$A=\begin{pmatrix}2&2&-2\\2&5&-4\\-2&-4&5\end{pmatrix}.$$
特征多项式 $|\lambda E-A|=-(\lambda-10)(\lambda-1)^2$，故 $\lambda_1=10,\ \lambda_2=\lambda_3=1$。</p><p>$\lambda_1=10$：解 $(10E-A)x=0$ 得 $\xi_1=(1,2,-2)^T$。$\lambda=1$：解 $(E-A)x=0$ 得 $\xi_2=(0,1,1)^T,\ \xi_3=(2,0,1)^T$。</p><p>对二重根特征向量正交化：$\eta_2=\xi_2=(0,1,1)^T$，$\eta_3=\xi_3-\frac{(\xi_3,\eta_2)}{(\eta_2,\eta_2)}\eta_2=(2,0,1)^T-\frac12(0,1,1)^T=(2,-\frac12,\frac12)^T$。</p><p>单位化：$\gamma_1=\frac{1}{3}(1,2,-2)^T=(\frac13,\frac23,-\frac23)^T$（<b>修正官方漏负号</b>），$\gamma_2=(0,\frac{\sqrt2}{2},\frac{\sqrt2}{2})^T$，$\gamma_3=(\frac{2\sqrt2}{3},-\frac{\sqrt2}{6},\frac{\sqrt2}{6})^T$。按列拼得
$$Q=\begin{pmatrix}\frac13&0&\frac{2\sqrt2}{3}\\\frac23&\frac{\sqrt2}{2}&-\frac{\sqrt2}{6}\\-\frac23&\frac{\sqrt2}{2}&\frac{\sqrt2}{6}\end{pmatrix}.$$
作正交变换 $x=Qy$，二次型化为标准形 $f=10y_1^2+y_2^2+y_3^2$。</p>`
      },
      {
        id: 'exam-34b-p1',
        no: '五',
        type: 'proof',
        chapter: 'ch04',
        points: 10,
        stem: String.raw`已知 $\alpha_1,\alpha_2,\alpha_3$ 是齐次线性方程组 $Ax=0$ 的一个基础解系，证明 $\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_1$ 也是该方程组的一个基础解系。`,
        answer: String.raw`证明见解析（仍为解；线性无关；个数为 3 恰等于基础解系维数）`,
        explain: String.raw`<p><b>题眼：</b>证“也是基础解系”要证三点：是解、线性无关、向量个数等于解空间维数。</p><p><b>证明：</b>(1) 因为 $\alpha_1,\alpha_2,\alpha_3$ 都是 $Ax=0$ 的解，所以它们的线性组合 $\alpha_1+\alpha_2,\ \alpha_2+\alpha_3,\ \alpha_3+\alpha_1$ 仍是 $Ax=0$ 的解。</p><p>(2) 设 $k_1(\alpha_1+\alpha_2)+k_2(\alpha_2+\alpha_3)+k_3(\alpha_3+\alpha_1)=0$，合并得
$$(k_1+k_3)\alpha_1+(k_1+k_2)\alpha_2+(k_2+k_3)\alpha_3=0.$$
由 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，得
$$\begin{cases}k_1+k_3=0,\\ k_1+k_2=0,\\ k_2+k_3=0.\end{cases}$$
其系数行列式 $\begin{vmatrix}1&0&1\\1&1&0\\0&1&1\end{vmatrix}=2\neq0$，故只有零解 $k_1=k_2=k_3=0$，所以 $\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_1$ 线性无关。</p><p>(3) 原基础解系含 3 个向量，故 $Ax=0$ 的基础解系应含 3 个向量。上述三个解线性无关且个数为 3，因此它们也是 $Ax=0$ 的一个基础解系。证毕。</p>`
      }
    ]
  });

})(window);
