/* ============================================================
   data/ch0.js  —  序章 开卷有益
   内容标准：直觉 → 定义 → 公式速查 → SOP → 例题 → 避坑 → 自测
   TeX 中的反斜杠用双写（\\frac、\\begin）以穿过 JS 字符串转义。
   ============================================================ */
window.LINALG_DATA = window.LINALG_DATA || {};

window.LINALG_DATA.ch0 = {
  sections: {

    '0.1': {
      intuition:
        '<p>很多人对线性代数的第一印象是"一堆看不懂的符号"。其实整本书从头到尾只在回答三个问题：</p>' +
        '<p><b>① 这组方程有没有解？② 有几组解？③ 解长什么样？</b></p>' +
        '<p>举个最简单的例子。你要解</p>' +
        '<p style="text-align:center">$2x+3y=8,\\qquad x-y=-1$</p>' +
        '<p>几何上，这就是<b>两条直线的交点</b>。两条线交于一点 → 唯一解；两条线平行 → 无解；两条线重合 → 无穷多解。' +
        '如果是三个未知数三个方程，那就变成"三张平面交于一点"。</p>' +
        '<p>于是出现两个麻烦：<b>写起来太长</b>（每次都要抄一遍 $x,y,z$），<b>看不出来结构</b>（到底哪条线和哪条线平行？）。' +
        '线性代数的全部技术，就是为了解决这两个麻烦：</p>' +
        '<ul>' +
        '<li>把系数抽出来排成一个方块 → 这就是<span class="hl">矩阵</span>，写起来短了；</li>' +
        '<li>对方块做"不改变解"的变形（换行、倍乘、倍加）→ 这就是<span class="hl">初等变换</span>，结构看得见了；</li>' +
        '<li>变形到什么程度算"看清了"？→ 这就是<span class="hl">行最简形</span>与<span class="hl">秩</span>。</li>' +
        '</ul>' +
        '<p>所以第 1–4 章是一条线：<b>行列式（判断有没有唯一解）→ 矩阵（把运算打包）→ 初等变换（唯一的手上功夫）→ 线性方程组（正面解决问题）</b>。' +
        '第 5–6 章是第二条线：<b>换一组更好的坐标，把矩阵变成对角形</b>，也就是特征值与二次型。</p>',

      analogy: {
        ico: '🧃',
        body: '<p>把矩阵想成一台<b>榨汁机</b>：你从上面扔进去一个向量（水果），下面出来另一个向量（果汁）。</p>' +
          '<p>这台机器有几个可量化的指标：</p>' +
          '<p>· <b>行列式</b> = 它的"体积刻度"——放进去 1 升的空间，出来变成几升（可能是 0，那就是被压扁了）；</p>' +
          '<p>· <b>特征向量</b> = 那些"进去什么方向、出来还是什么方向"的特殊水果，只是被拉长/压短了若干倍，这个倍数就是<b>特征值</b>；</p>' +
          '<p>· <b>逆矩阵</b> = 反向榨汁机，把果汁还原成水果（只有当机器没把空间压扁时才存在）。</p>' +
          '<p>而<b>初等变换</b>就是"允许你操作机器但不改变它榨出来的东西"——这正是解方程时最需要的能力。</p>'
      },

      definition:
        '<p><b>线性方程组</b>的一般形式（$m$ 个方程、$n$ 个未知量）：</p>' +
        '<p style="text-align:center">$\\begin{cases} a_{11}x_1+a_{12}x_2+\\cdots+a_{1n}x_n=b_1 \\\\ a_{21}x_1+a_{22}x_2+\\cdots+a_{2n}x_n=b_2 \\\\ \\qquad\\cdots\\cdots\\cdots \\\\ a_{m1}x_1+a_{m2}x_2+\\cdots+a_{mn}x_n=b_m \\end{cases}$</p>' +
        '<p>把系数按"<b>行 = 方程、列 = 未知量</b>"的位置排成一个矩形数表，记作 $A$，称为<b>系数矩阵</b>；' +
        '把常数项排成一列记作 $b$；把未知量排成一列记作 $x$。于是整个方程组可以压缩成一行：</p>' +
        '<p style="text-align:center">$Ax=b$</p>' +
        '<p>这一步缩写不是"记号游戏"：正因为写成了 $Ax=b$，我们才能问出"$A$ 能不能求逆"、"$A$ 的秩是多少"、"$b$ 是不是 $A$ 的列向量的线性组合"——' +
        '而这些问题的答案，恰好就是"有没有解、有几组解"。</p>',

      extra:
        '<h3 style="font-size:15px;margin:22px 0 10px">同一件事的三种看法</h3>' +
        '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px;min-width:520px">' +
        '<thead><tr style="color:var(--ink-3);font-size:11.5px;text-align:left">' +
        '<th style="padding:8px 10px;border-bottom:1px solid var(--line-2);font-weight:600">视角</th>' +
        '<th style="padding:8px 10px;border-bottom:1px solid var(--line-2);font-weight:600">$Ax=b$ 在说什么</th>' +
        '<th style="padding:8px 10px;border-bottom:1px solid var(--line-2);font-weight:600">"有解"意味着</th></tr></thead><tbody>' +
        '<tr><td style="padding:9px 10px;border-bottom:1px solid var(--line)"><b>代数</b></td>' +
        '<td style="padding:9px 10px;border-bottom:1px solid var(--line)">$m$ 个方程联立，求公共解</td>' +
        '<td style="padding:9px 10px;border-bottom:1px solid var(--line)">各方程不互相矛盾</td></tr>' +
        '<tr><td style="padding:9px 10px;border-bottom:1px solid var(--line)"><b>几何</b></td>' +
        '<td style="padding:9px 10px;border-bottom:1px solid var(--line)">直线/平面/超平面求交</td>' +
        '<td style="padding:9px 10px;border-bottom:1px solid var(--line)">这些图形有公共点</td></tr>' +
        '<tr><td style="padding:9px 10px"><b>变换</b></td>' +
        '<td style="padding:9px 10px">$A$ 把向量 $x$ 变成向量 $b$</td>' +
        '<td style="padding:9px 10px">$b$ 落在 $A$ 的"像空间"里</td></tr>' +
        '</tbody></table></div>' +
        '<p style="font-size:12.5px;color:var(--ink-3);margin-top:10px">这三种说法在第 4 章会被证明是<b>完全等价</b>的。' +
        '考试里最值钱的能力，就是在三种语言之间自由翻译：看到"$r(A)=r(A|b)=n$"要能立刻翻译成"三张平面交于一点"。</p>' +
        '<div class="analogy" style="margin-top:16px">' +
        '<span class="an-ico">🧭</span><div class="an-body">' +
        '<b>本手册的读法</b>：先看"人话直觉"建立画面 → 再看公式速查卡记住结论 → 然后<b>动手跟一遍 SOP</b> → ' +
        '做例题时先只看思路，卡住了再展开 → 最后做自测。做错的题会自动进错题本，按 1/2/4/7/15 天复习。' +
        '不要跳过 SOP 直接看答案，那是"看懂了"而不是"会做了"。</div></div>',

      formulas: [
        {
          name: '线性方程组的矩阵形式',
          tex: 'Ax=b,\\quad A\\in\\mathbb{R}^{m\\times n},\\ x\\in\\mathbb{R}^{n},\\ b\\in\\mathbb{R}^{m}',
          cond: '$A$ 的第 $i$ 行就是第 $i$ 个方程的系数',
          mnemonic: '行对方程，列对未知量',
          use: '把方程组整体当成"一个对象"来研究，而不是逐个方程看'
        },
        {
          name: '矩阵乘法的定义（第 $i$ 行第 $j$ 列）',
          tex: '(AB)_{ij}=\\sum_{k=1}^{n} a_{ik}b_{kj}',
          cond: '$A$ 的列数必须等于 $B$ 的行数，否则不能乘',
          mnemonic: '左行右列，逐个相乘再相加',
          use: '所有矩阵计算的地基；也是"变换复合"的代数表达'
        },
        {
          name: '二阶行列式 = 面积',
          tex: '\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}=ad-bc',
          cond: '只对 2 阶成立（3 阶要用 6 项展开或化三角）',
          mnemonic: '主对角积减副对角积',
          use: '$|\\det A|$ = 变换把面积放大的倍数；$\\det A=0$ ⟺ 压扁 ⟺ 不可逆'
        },
        {
          name: '特征值与特征向量',
          tex: 'Ax=\\lambda x,\\quad x\\neq 0',
          cond: '$A$ 为方阵；$x$ 必须是非零向量',
          mnemonic: '方向不变，只被拉长 λ 倍',
          use: '第 5、6 章的全部内容都从这一行出发'
        }
      ],

      sop: {
        title: '本手册的使用流程（也是最高效的复习流程）',
        steps: [
          { t: '<b>先扫考频标签。</b>看到 🔥 必考 就慢下来，看到 🔎 选学 就快速过一眼结论。',
            hint: '7 套真题统计出来的，不是猜的。🔥 的小节占了卷面 60 分以上。' },
          { t: '<b>读"人话直觉"，在脑子里画出画面。</b>画不出来就去「可视化实验室」玩 30 秒对应的工具。',
            hint: '例如学行列式之前，先拖一下 2D 画板，看 det 从 1 变到 3 时正方形变成多大。' },
          { t: '<b>把公式速查卡抄一遍到纸上</b>（手写，不是复制）。只抄公式 + 适用条件 + 口诀三行。',
            hint: '适用条件比公式本身更容易被考到，例如 $|kA|=k^n|A|$ 的 $n$ 次方。' },
          { t: '<b>遮住答案做例题。</b>先只看"思路提示"，自己写第一步；写不下去再看"第 1 步"，最后才看完整过程。',
            hint: '能复述过程 ≠ 能独立写出过程。考场上只有后者算分。' },
          { t: '<b>做自测，错的立刻进错题本。</b>当天不重做，交给 1 天后的第一次复习。',
            hint: '艾宾浩斯曲线：1 / 2 / 4 / 7 / 15 天。当天重做只是短期记忆，没用。' }
        ]
      },

      examples: [
        {
          name: '例 0.1',
          title: '把方程组写成矩阵形式',
          src: '基础必会',
          problem: '将方程组 $\\begin{cases} 2x+y-z=8 \\\\ -3x-y+2z=-11 \\\\ -2x+y+2z=-3 \\end{cases}$ 写成 $Ax=b$ 的形式，并说出 $A$、$x$、$b$ 各是几行几列。',
          hint: '先数未知量个数（决定列数），再数方程个数（决定行数）。系数按原位置抄，缺项补 0。',
          steps: '<p><b>第 1 步：定阶。</b>3 个未知量 $x,y,z$ → $A$ 有 3 列；3 个方程 → $A$ 有 3 行。所以 $A$ 是 $3\\times 3$，$x$ 是 $3\\times 1$，$b$ 是 $3\\times 1$。</p>' +
            '<p><b>第 2 步：按行抄系数。</b>第 1 行来自第 1 个方程，$x,y,z$ 的系数依次是 $2,1,-1$。</p>',
          answer:
            '<p>$$A=\\begin{pmatrix} 2 & 1 & -1 \\\\ -3 & -1 & 2 \\\\ -2 & 1 & 2 \\end{pmatrix},\\quad x=\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix},\\quad b=\\begin{pmatrix} 8 \\\\ -11 \\\\ -3 \\end{pmatrix}$$</p>' +
            '<p>于是 $Ax=b$ 就是原方程组。注意三件事：</p>' +
            '<ul><li>常数列 $b$ <b>不进</b> $A$；要把它们并在一起写成 $3\\times 4$ 的矩阵，那叫<b>增广矩阵</b> $(A|b)$，是第 4 章的主要工具。</li>' +
            '<li>$A$ 里全是数字，$x$ 里全是未知量，两者不能混着写。</li>' +
            '<li>如果某个方程缺 $z$，那一行第 3 个位置要写 $0$，不能空着。</li></ul>' +
            '<p><b>验算：</b>把 $A$ 的第 1 行乘 $x$ 展开，得到 $2x+1y+(-1)z$，与第 1 个方程左边一致 ✓</p>'
        },
        {
          name: '例 0.2',
          title: '矩阵把单位正方形变成了什么',
          src: '建立几何直觉',
          problem: '设 $A=\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$。求单位正方形四个顶点 $(0,0),(1,0),(1,1),(0,1)$ 在 $A$ 作用下的像，并求像的面积。',
          hint: '矩阵乘向量：$A\\binom{x}{y}=\\binom{2x+y}{x+2y}$。把四个顶点分别代进去，再算这四个像点围成的面积。',
          steps: '<p><b>第 1 步：写出作用公式。</b>$A\\binom{x}{y}=\\binom{2x+y}{x+2y}$。</p>' +
            '<p><b>第 2 步：代入四个顶点。</b>$(0,0)\\mapsto(0,0)$，$(1,0)\\mapsto(2,1)$，$(1,1)\\mapsto(3,3)$，$(0,1)\\mapsto(1,2)$。</p>',
          answer:
            '<p>四个像点连起来是一个<b>平行四边形</b>，两条边向量分别是 $(2,1)$ 和 $(1,2)$。面积用叉积（或二阶行列式）：</p>' +
            '<p>$$S=\\left|\\begin{vmatrix} 2 & 1 \\\\ 1 & 2 \\end{vmatrix}\\right|=|2\\cdot 2-1\\cdot 1|=3$$</p>' +
            '<p>也就是说：<b>矩阵 $A$ 把原来面积 1 的正方形，放大成了面积 3 的平行四边形，倍数正好是 $|\\det A|$。</b></p>' +
            '<p>这个结论对任何 $2\\times 2$ 矩阵、任何图形都成立：<b>面积倍数 = $|\\det A|$</b>。' +
            '如果 $\\det A=0$，面积倍数就是 0，平面被压成一条线——这正是"不可逆"的几何含义。</p>' +
            '<p>👉 现在去「可视化实验室 → 2D 线性变换画板」，把矩阵改成 $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$，' +
            '你会看到 det 显示 3、面积跟着变 3 倍，两条橙色虚线就是特征向量方向（$\\lambda=3$ 和 $\\lambda=1$）。</p>'
        }
      ],

      pitfalls: [
        '<b>把矩阵当成"数字表格"，按位置逐个运算。</b>矩阵乘法是"左行右列"的点积，不是对应位置相乘（对应位置相乘叫 Hadamard 积，考试不考）。$\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}\\begin{pmatrix}2&3\\\\4&5\\end{pmatrix}$ 的结果是后者本身，不是 $\\begin{pmatrix}2&0\\\\0&5\\end{pmatrix}$。',
        '<b>以为 $AB=BA$。</b>矩阵乘法一般不满足交换律。这是第 2 章最容易失分的地方，判断题年年出：由 $AB=AC$ <b>不能</b>推出 $B=C$（因为 $A$ 可能不可逆）。',
        '<b>把 $A\\neq O$ 当成"$A$ 可逆"。</b>两者毫无关系。$\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}\\neq O$ 但不可逆。可逆的判据只有一个：$|A|\\neq 0$。',
        '<b>忘记"适用条件"。</b>公式速查卡里每一行都标了条件。例如 $|kA|=k^{n}|A|$ 的 $n$ 是<b>阶数</b>，3 阶方阵乘 2 要乘 $2^3=8$，不是 2。'
      ],

      quiz: [
        {
          type: 'judge',
          stem: '两个矩阵必须"同型"（行数、列数都相同）才能相加。',
          answer: 0,
          explain: '对。加法是逐元素相加，位置必须一一对应，所以必须同型。但<b>乘法</b>不要求同型，只要求"左矩阵的列数 = 右矩阵的行数"。'
        },
        {
          type: 'choice',
          stem: '行列式 $\\begin{vmatrix} 2 & 1 \\\\ 1 & 2 \\end{vmatrix}$ 的值是：',
          opts: ['$3$', '$-3$', '$5$', '$1$'],
          answer: 0,
          explain: '$ad-bc = 2\\times 2 - 1\\times 1 = 3$。几何含义：这个矩阵把面积放大 3 倍。'
        },
        {
          type: 'input',
          stem: '设 $A=\\begin{pmatrix}1&0\\\\0&2\\end{pmatrix}$，它把单位正方形变成的图形面积是原来的几倍？（填数字）',
          answer: '2',
          alts: ['2倍', '两倍'],
          explain: '$\\det A=1\\times 2-0\\times 0=2$，所以面积放大 2 倍。这正是"对角矩阵 = 沿坐标轴方向分别拉伸"的直观含义。'
        }
      ],

      examRefs: []
    }

  }
};
