/* ============================================================
   data/ch1.js — 第 1 章 绪论
   由 scripts/ds-build/build-chapters.py 自动生成，请勿手改
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {
  /* ==================== s1-1 数据结构基本概念与术语 ==================== */
  "s1-1": {
    html: "<section class=\"mod\" data-k=\"freq\">\n  <h3 class=\"mt\"><i>🔥</i>第 1 章 考频雷达与本章导读</h3>\n  <div class=\"prose\">\n<div class=\"formula\"><p><b>本章地位</b>：期末必考 1~2 道选择/填空 + 通常 1 道时间复杂度计算题。核心只有两块：<b>基本概念辨析</b>（逻辑结构 vs 存储结构、数据元素 vs 数据项）和<b>时间/空间复杂度速算</b>（数循环次数、递归式速判）。概念题靠“题眼对照表”秒选，复杂度题靠“找最深层基本语句 + 算频度 + 取最高阶”。</p></div>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>1.1.1 数据、数据元素、数据项、数据对象</h3>\n  <div class=\"prose\">\n<p><b>直觉</b>：把“学生信息表”想成一本档案册：</p>\n<ul>\n<li>整本档案册里所有记录 = <b>数据</b>；</li>\n<li>其中一条学生记录 = <b>数据元素</b>（基本单位，也叫结点/记录）；</li>\n<li>记录里的“学号”“姓名”每一格 = <b>数据项</b>（最小单位，不可再分，也叫域）；</li>\n<li>全部学生记录的集合 = <b>数据对象</b>（性质相同的数据元素的集合）。</li>\n</ul>\n<p><b>关系链</b>：数据 $\\supset$ 数据对象 $\\supset$ 数据元素 $\\supset$ 数据项。</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>术语</th><th>定义</th><th>记忆/例子</th></tr></thead><tbody>\n<tr><td>数据（Data）</td><td>所有能输入计算机、描述客观事物的符号</td><td>数值、字符、图像、音频都是数据</td></tr>\n<tr><td>数据元素（Data Element）</td><td>数据的<b>基本单位</b>，也称结点、记录</td><td>一个学生记录、链表中的一个结点</td></tr>\n<tr><td>数据项（Data Item）</td><td>有独立含义的数据<b>最小单位</b>，也称域</td><td>学号、姓名、成绩</td></tr>\n<tr><td>数据对象（Data Object）</td><td>性质相同的数据元素的集合，是数据的子集</td><td>全体学生记录、整数集合</td></tr>\n<tr><td>数据结构（Data Structure）</td><td>相互之间存在一种或多种特定关系的<b>数据元素的集合</b></td><td>带“结构”的数据元素集合</td></tr>\n</tbody></table></div>\n<div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><b>⚠️ 易错坑（真题判断）</b>：“数据元素是数据的最小单位”是<b>错</b>的，<b>数据项</b>才是最小单位；数据元素是<b>基本单位</b>。判断题原题：2018-2019、2016-2017 均考到。</div></div></div></div>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>1.1.2 逻辑结构：数据元素之间“抽象的关系”</h3>\n  <div class=\"prose\">\n<p><b>直觉</b>：逻辑结构是<b>站在用户角度</b>看数据之间“谁挨着谁”，<b>与计算机怎么存无关</b>。就像看家谱图，不管你家谱画在纸上还是存电脑里，父子关系本身不变。</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>逻辑结构</th><th>元素间关系</th><th>直观比喻</th><th>典型例子</th></tr></thead><tbody>\n<tr><td>集合</td><td>除“同属一个集合”外无其他关系</td><td>一堆散放的球</td><td>整数集合、学生集合</td></tr>\n<tr><td>线性结构</td><td>一对一：有且仅有一个开始和一个终端结点，其余每个结点最多一个直接前驱和一个直接后继</td><td>排队买票的人链</td><td><b>线性表、栈、队列、串、数组</b></td></tr>\n<tr><td>树形结构</td><td>一对多：一个结点可有多个直接后继，除根外每个结点最多一个前驱</td><td>公司组织架构、目录树</td><td>树、二叉树</td></tr>\n<tr><td>图形结构</td><td>多对多：一个结点可有多个直接前驱和多个直接后继</td><td>地铁线路图、社交网络</td><td>图、网</td></tr>\n</tbody></table></div>\n<p><b>考点辨析</b>：</p>\n<ul>\n<li>逻辑结构的划分方法一：线性结构 vs 非线性结构（树、图、集合都属于非线性结构）；划分方法二：集合、线性结构、树形结构、图形结构四类。2016 春真题填空：“对于给定的 n 个元素，可以构造出的逻辑结构有<b>集合、线性结构、树型结构、图结构</b>四种”。</li>\n<li><b>栈和队列的逻辑结构都是线性结构</b>（元素一对一），它们的区别只是<b>运算规则不同</b>（栈先进后出、队列先进先出）。2016 春真题：“栈的特点是<b>后进先出</b>；队列的特点是<b>先进先出</b>；栈和队列都是<b>操作受限的线性表</b>。”</li>\n<li>逻辑结构与计算机无关（2016 春选择第 1 题答案：<b>逻辑结构</b>）。</li>\n</ul>\n<div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><b>⚠️ 易错坑</b>：判断“某种结构是线性还是非线性”不要被存储方式迷惑；栈、队列、串、数组在逻辑上都属于线性结构。</div></div></div></div>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>1.1.3 存储结构（物理结构）</h3>\n  <div class=\"prose\">\n<p><b>直觉</b>：逻辑结构说“谁和谁有关系”，存储结构说“这些关系在内存里怎么摆”。同一个逻辑结构可以有不同摆法，所以<b>逻辑结构唯一（由问题决定），存储结构不唯一</b>。</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>存储结构</th><th>做法</th><th>存储单元</th><th>优点</th><th>缺点</th><th>典型</th></tr></thead><tbody>\n<tr><td>顺序存储</td><td>用<b>相对位置</b>表示逻辑关系：逻辑相邻的元素物理上也相邻</td><td>连续</td><td>可随机存取、存储密度高</td><td>插入删除要移动元素、需预分配/扩容</td><td>顺序表、顺序栈、循环队列数组</td></tr>\n<tr><td>链式存储</td><td>用<b>指针</b>表示逻辑关系：结点任意存放，靠指针串起来</td><td>不连续</td><td>插入删除方便、空间动态</td><td>只能顺序存取、指针额外占空间</td><td>单链表、链栈、链队列</td></tr>\n<tr><td>索引存储</td><td>存元素同时另建索引表（关键字，地址）</td><td>可连续/不连续</td><td>检索快</td><td>索引表占额外空间</td><td>索引文件</td></tr>\n<tr><td>散列存储（哈希）</td><td>由关键字直接算存储地址</td><td>—</td><td>查找快</td><td>可能冲突</td><td>哈希表</td></tr>\n</tbody></table></div>\n<p><b>顺序存储地址计算（必背）</b>：设每个元素占 $c$ 个存储单元，首元素地址为 $\\mathrm{Loc}(a_1)$，则第 $i$ 个元素地址为</p>\n<div class=\"formula\">$$\\mathrm{Loc}(a_i)=\\mathrm{Loc}(a_1)+(i-1)\\times c$$</div>\n<p>因此<b>访问第 $i$ 个元素时间 $O(1)$</b>，这就是顺序表的<b>随机存取</b>特性（不是“顺序存取”）。</p>\n<div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><b>⚠️ 易错坑</b>：选择题常把“顺序表适宜随机存取，链表适宜顺序存取”反过来说。记牢：<b>顺序表能直接算地址 = 随机存取；链表必须从头顺着找 = 顺序存取</b>。另外公式里是 $(i-1)$ 不是 $i$，因为首元素不需要偏移。</div></div></div></div>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>1.1.4 数据的运算与数据结构三要素</h3>\n  <div class=\"prose\">\n<p><b>数据结构三要素</b>：① 逻辑结构；② 存储结构；③ 数据的运算（运算的定义针对逻辑结构，运算的实现针对存储结构）。</p>\n<ul>\n<li>常见运算：插入、删除、修改、查找、排序等；</li>\n<li>重要结论：<b>逻辑结构和存储结构都相同，但运算规则不同，则数据结构不同</b>——最典型例子就是<b>栈和队列</b>；</li>\n<li><b>运算的实现依赖于存储结构</b>：同样是“取第 i 个元素”，顺序表 $O(1)$，单链表 $O(n)$。</li>\n</ul>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>1.1.5 抽象数据类型 ADT 与类 C 语言约定</h3>\n  <div class=\"prose\">\n<p><b>直觉</b>：ADT 就像一个“遥控器说明书”：只告诉你有哪些按钮（操作）和按了会怎样，不告诉你里面电路怎么焊（实现细节）。<b>信息隐蔽、使用与实现分离</b>。</p>\n<ul>\n<li>ADT 三元组：$\\mathrm{ADT}=(D,S,P)$，其中 $D$ 是数据对象，$S$ 是 $D$ 上的关系集，$P$ 是 $D$ 上的基本操作集。</li>\n<li>教材用<b>类 C 语言</b>（介于伪码和 C 之间）描述算法，常用约定见第 0 章 0.7 节：<br>```c<br>#define OK 1<br>#define ERROR 0<br>#define OVERFLOW -2<br>typedef int Status;<br>typedef int ElemType;<br>```</li>\n</ul>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>题眼</th><th>答案</th></tr></thead><tbody>\n<tr><td>ADT 三元组 $(D,S,P)$ 中 $D,S,P$ 分别表示</td><td>数据对象、数据关系、基本操作</td></tr>\n<tr><td>ADT 的好处/目的</td><td>信息隐蔽、数据封装、使用与实现分离</td></tr>\n<tr><td>数据结构三要素</td><td>逻辑结构、存储结构、数据的运算</td></tr>\n</tbody></table></div>\n  </div>\n</section>"
  },
  /* ==================== s1-2 算法与算法的 5 大特性 ==================== */
  "s1-2": {
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>1.2.1 算法的定义与 5 特性</h3>
  <div class="prose">
<p><b>直觉</b>：算法就是“一份有限步骤的菜谱”——照着做，一定能在有限步内端出菜；每一步说清楚不模棱两可；允许没有原料（0 个输入）但不能没有菜（至少 1 个输出）。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>特性</th><th>含义</th><th>考试易错点</th></tr></thead><tbody>
<tr><td><b>有穷性</b></td><td>算法必须在执行<b>有穷步</b>后结束，每步在有限时间内完成</td><td>程序可以死循环，但<b>算法必须有穷</b>；算法≠程序</td></tr>
<tr><td><b>确定性</b></td><td>每条指令有确切含义，无歧义；相同输入相同执行路径和输出</td><td>“随机性算法”不是传统意义算法的确定性</td></tr>
<tr><td><b>可行性（有效性）</b></td><td>算法中每条运算都是足够基本的、可以通过已实现的操作有限次完成</td><td>不能把“求方程根”一步当基本操作</td></tr>
<tr><td><b>输入</b></td><td>有 <b>0 个或多个</b>输入</td><td>可以没有输入（如求 1~100 的和）</td></tr>
<tr><td><b>输出</b></td><td>有 <b>1 个或多个</b>输出（处理结果）</td><td><b>至少 1 个输出</b>，没有输出的不是算法</td></tr>
</tbody></table></div>
<p><b>算法设计的 4 个评价目标</b>（好算法标准）：<b>正确性、可读性、健壮性、高效性（时间代价低、空间代价低）</b>。</p>
<p><b>算法效率度量方法</b>：</p>
<ul>
<li><b>事后统计</b>：先运行再计时——依赖硬件、软件环境，需先实现程序，缺点多；</li>
<li><b>事前分析估计</b>：只与算法策略、问题规模、编程语言/编译质量/机器速度（粗略看主要看前两项）有关，用<b>渐近时间复杂度</b>分析，是考试默认方法。</li>
</ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>1.2.2 语句频度与时间复杂度定义</h3>
  <div class="prose">
<p><b>直觉</b>：$T(n)$ 是“基本语句重复执行的次数”随规模 $n$ 的增长函数；$T(n)=O(f(n))$ 的意思是“当 $n$ 很大时，$T(n)$ 的增长速度不会超过 $f(n)$ 的常数倍”。</p>
<p><b>数学定义</b>：若存在正常数 $C$ 和 $n_0$，使得当 $n\ge n_0$ 时恒有</p>
<div class="formula">$$0\le T(n)\le C\cdot f(n)$$</div>
<p>则记 $T(n)=O(f(n))$。</p>
<p><b>三步速算法</b>：</p>
<ol>
<li>找出<b>执行次数最多的基本语句</b>（通常是嵌套最深层循环体或最内层语句）；</li>
<li>算出它的<b>语句频度</b> $f(n)$（精确求和式）；</li>
<li><b>只保留最高阶项、去掉最高阶系数</b>，写成 $O(\cdot)$。</li>
</ol>
<p><b>常见复杂度从低到高</b>（$n$ 很大时）：</p>
<div class="formula">$$O(1) &lt; O(\log_2 n) &lt; O(n) &lt; O(n\log_2 n) &lt; O(n^2) &lt; O(n^3) &lt; O(2^n) &lt; O(n!)$$</div>
<ul>
<li>$O(1)$：常数阶，数组随机存取、顺序栈入出栈；</li>
<li>$O(\log_2 n)$：对数阶，二分查找、倍增循环；</li>
<li>$O(n)$：线性阶，单层循环/遍历链表；</li>
<li>$O(n\log_2 n)$：线性对数阶，归并排序/堆排序、$T(n)=2T(n/2)+O(n)$；</li>
<li>$O(n^2)$：平方阶，冒泡/简单选择/插入排序、双重循环；</li>
<li>$O(2^n)$：指数阶，汉诺塔、朴素斐波那契递归；$n!$ 阶乘阶（全排列）。</li>
</ul>
<div class="formula"><p><b>提示</b>：复杂度是<b>增长率</b>比较，不是具体运行秒数；$n$ 较小时 $O(n^2)$ 可能比 $O(n\log_2 n)$ 还快，但考试“时间复杂度”一律指渐近趋势。</p></div>
  </div>
</section>`
  },
  /* ==================== s1-3 时间复杂度速算与 14 道步步拆解 ==================== */
  "s1-3": {
    codes: {
      c1: { name: "s1_3_code1.c", src: String.raw`for (i = 0; i < n; i++)
    if (a[i] == e) return i + 1; // 找到返回 1~n 的位置
return 0;                         // 没找到返回 0` },
      c2: { name: "s1_3_code2.c", src: String.raw`int sum = 0;
for (int i = 1; i <= n; i++) {  // 循环 n 次
    sum += i;                   // 基本语句
}` },
      c3: { name: "s1_3_code3.c", src: String.raw`for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
        c[i][j] = a[i][j] + b[i][j];  // 基本语句` },
      c4: { name: "s1_3_code4.c", src: String.raw`for (int i = 1; i <= n; i++)
    for (int j = 1; j <= i; j++)
        x++;  // 基本语句` },
      c5: { name: "s1_3_code5.c", src: String.raw`for (i = 1; i <= n; i++)
    for (j = 1; j <= i; j++)
        for (k = 1; k <= j; k++)
            x = x + 1;  // 基本语句` },
      c6: { name: "s1_3_code6.c", src: String.raw`for (i = 1; i <= n; i = i * 2)
    x++;  // 基本语句` },
      c7: { name: "s1_3_code7.c", src: String.raw`int x = 1;
while (x < n)
    x = x * 3;  // 基本语句` },
      c8: { name: "s1_3_code8.c", src: String.raw`for (i = 1; i <= n; i = i * 2)
    for (j = 1; j <= n; j++)
        s++;  // 基本语句` },
      c9: { name: "s1_3_code9.c", src: String.raw`for (i = 1; i * i <= n; i++)
    for (j = 1; j <= n; j++)
        x++;  // 基本语句` },
      c10: { name: "s1_3_code10.c", src: String.raw`for (i = 0; i < n; i++)
    for (j = 0; j < n; j++)
        if (i + j < n)
            x++;  // 基本语句` },
      c11: { name: "s1_3_code11.c", src: String.raw`int l = 0, r = n - 1;
while (l <= r) {
    int mid = (l + r) / 2;
    if (a[mid] == x) break;
    else if (a[mid] < x) l = mid + 1;
    else r = mid - 1;
}` },
      c12: { name: "f.c", src: String.raw`int f(int n) {
    if (n <= 1) return 1;   // 递归出口 T(1)=O(1)
    return f(n - 1) + 1;    // 每次规模减 1，做一次常数加法
}` },
      c13: { name: "f.c", src: String.raw`void f(int n) {
    if (n <= 1) return;
    f(n / 2);                  // 左半：T(n/2)
    f(n / 2);                  // 右半：T(n/2)
    for (int i = 0; i < n; i++)
        x++;                   // 合并代价：O(n)
}` },
      c14: { name: "f.c", src: String.raw`int f(int n) {
    if (n <= 1) return 1;
    return f(n - 1) + f(n - 1) + 1;  // 两次调用 n-1，再做常数加法
}` },
      c15: { name: "s1_3_code15.c", src: String.raw`// 第一段
for (i = 0; i < n; i++) x++;
// 第二段
for (i = 0; i < n; i++)
    for (j = 0; j < n; j++) y++;

// 第三段：单链表遍历（设表长 n）
p = L->next;
while (p != NULL) { p = p->next; }   // 每个结点走一次，共 n 次` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>1.3.1 循环速算模板表</h3>
  <div class="prose">
<p><b>直觉</b>：看到循环先判断“循环变量怎么变”：</p>
<ul>
<li>每次 <code>+1</code> 或 <code>-1</code>：线性级别，循环次数约 $n$；</li>
<li>每次 <code>*2</code> / <code>*3</code> / <code>/2</code>：对数级别，循环次数约 $\log_2 n$（底数不同只差常数倍，统一写成 $O(\log_2 n)$ 或 $O(\log n)$）；</li>
<li>两层独立循环：次数相乘；两层相关循环（内层上限依赖外层）：求和式。</li>
</ul>
<div class="tb-wrap"><table class="tb"><thead><tr><th>代码模式</th><th>频度/次数</th><th>时间复杂度</th></tr></thead><tbody>
<tr><td><code>for(i=0;i&lt;n;i++) x++;</code></td><td>$n$</td><td>$O(n)$</td></tr>
<tr><td><code>for(i=1;i&lt;=n;i++) for(j=1;j&lt;=n;j++) x++;</code></td><td>$n^2$</td><td>$O(n^2)$</td></tr>
<tr><td><code>for(i=1;i&lt;=n;i++) for(j=1;j&lt;=i;j++) x++;</code></td><td>$\sum_{i=1}^{n}i=\frac{n(n+1)}{2}$</td><td>$O(n^2)$</td></tr>
<tr><td><code>for(i=1;i&lt;=n;i++) for(j=1;j&lt;=i;j++) for(k=1;k&lt;=j;k++) x++;</code></td><td>$\sum_{i=1}^{n}\sum_{j=1}^{i}j=\frac{n(n+1)(n+2)}{6}$</td><td>$O(n^3)$</td></tr>
<tr><td><code>for(i=1;i&lt;=n;i*=2) x++;</code></td><td>$\lfloor\log_2 n\rfloor+1$</td><td>$O(\log n)$</td></tr>
<tr><td><code>while(x&lt;n) x=x*3;</code>（$x$ 初值 1）</td><td>$\lceil\log_3 n\rceil$</td><td>$O(\log n)$</td></tr>
<tr><td><code>while(n&gt;1) n=n/2;</code></td><td>$\lfloor\log_2 n\rfloor$</td><td>$O(\log n)$</td></tr>
<tr><td><code>for(i=1;i*i&lt;=n;i++) x++;</code></td><td>$\lfloor\sqrt{n}\rfloor$</td><td>$O(\sqrt n)$</td></tr>
<tr><td><code>for(i=1;i&lt;=n;i++) for(j=1;j*j&lt;=n;j++) x++;</code></td><td>$n\lfloor\sqrt n\rfloor$</td><td>$O(n\sqrt n)$</td></tr>
<tr><td>两个顺序循环，分别 $O(n)$、$O(n^2)$</td><td>相加 $n+n^2$</td><td>$O(n^2)$（取最大）</td></tr>
<tr><td><code>for(i=1;i&lt;=n;i*=2) for(j=1;j&lt;=n;j++) x++;</code></td><td>$n(\lfloor\log_2 n\rfloor+1)$</td><td>$O(n\log n)$</td></tr>
<tr><td>二分查找 <code>while(l&lt;=r){ mid=(l+r)/2; ... l=mid+1 或 r=mid-1; }</code></td><td>每次区间减半，最多 $\lfloor\log_2 n\rfloor+1$ 次</td><td>$O(\log n)$</td></tr>
</tbody></table></div>
<p><b>求和公式必备</b>（手算大题会用到）：</p>
<div class="formula">$$\sum_{i=1}^{n}i=\frac{n(n+1)}{2},\qquad \sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}{6},\qquad \sum_{i=1}^{n}2^i=2^{n+1}-2$$</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>1.3.2 递归式速判（主定理 + 递归树）</h3>
  <div class="prose">
<p><b>直觉</b>：递归复杂度看“每次把问题切成几块、每块多大、切之前/合并要花多少”。</p>
<ul>
<li><b>主定理（分治型，$a\ge1,b&gt;1$）</b>：$T(n)=aT(n/b)+O(n^d)$，比较 $d$ 与 $\log_b a$：<br>• $d&gt;\log_b a$：$T(n)=O(n^d)$（合并代价占主导）；<br>• $d=\log_b a$：$T(n)=O(n^d\log n)$（每层总代价相同，共 $\log_b n$ 层）；<br>• $d&lt;\log_b a$：$T(n)=O(n^{\log_b a})$（叶子数量占主导）。</li>
<li><b>减治型（每次只减 1）</b>：$T(n)=T(n-1)+O(1)\Rightarrow O(n)$；$T(n)=2T(n-1)+O(1)\Rightarrow O(2^n)$。</li>
</ul>
<div class="tb-wrap"><table class="tb"><thead><tr><th>递归式</th><th>速判过程</th><th>结果</th></tr></thead><tbody>
<tr><td>$T(n)=T(n-1)+O(1)$，$T(1)=O(1)$</td><td>展开 $n-1$ 层，每层 $O(1)$</td><td>$O(n)$</td></tr>
<tr><td>$T(n)=2T(n-1)+O(1)$</td><td>递归树每层翻倍：$1+2+4+\cdots+2^{n-1}=2^n-1$</td><td>$O(2^n)$</td></tr>
<tr><td>$T(n)=T(n/2)+O(1)$</td><td>$a=1,b=2,d=0$，$\log_2 1=0=d$</td><td>$O(\log n)$</td></tr>
<tr><td>$T(n)=T(n/2)+O(n)$</td><td>$a=1,b=2,d=1$，$d&gt;\log_2 1=0$</td><td>$O(n)$</td></tr>
<tr><td>$T(n)=2T(n/2)+O(1)$</td><td>$a=2,b=2,d=0$，$\log_2 2=1&gt;d$</td><td>$O(n)$</td></tr>
<tr><td>$T(n)=2T(n/2)+O(n)$</td><td>$a=2,b=2,d=1$，$d=\log_2 2=1$</td><td>$O(n\log n)$</td></tr>
<tr><td>$T(n)=2T(n/2)+O(n^2)$</td><td>$a=2,b=2,d=2$，$d&gt;\log_2 2=1$</td><td>$O(n^2)$</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：$T(n)=2T(n/2)+O(n)$ 不是 $O(n^2)$！每层合并总代价都是 $n$，一共 $\log_2 n$ 层，所以是 $O(n\log n)$。$T(n)=T(n-1)+O(1)$ 是 $O(n)$ 不是 $O(1)$。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>1.3.3 最好、最坏、平均时间复杂度</h3>
  <div class="prose">
<p><b>直觉</b>：同样一段查找代码，运气好第一个就找到，运气差找到表尾或找不到；考试分别问：</p>
<ul>
<li><b>最好情况</b>：最有利输入下的复杂度；</li>
<li><b>最坏情况</b>：最不利输入下的复杂度（最常用，保证上限）；</li>
<li><b>平均情况</b>：所有可能输入等概率出现时的期望复杂度（通常需先声明“等概率假设”）。</li>
</ul>
<p><b>顺序查找例子</b>（在长度 $n$ 的数组 <code>a[0..n-1]</code> 中找 <code>e</code>）：</p>
<div class="code-slot" data-code="c1"></div>
<div class="tb-wrap"><table class="tb"><thead><tr><th>情况</th><th>比较次数</th><th>复杂度</th></tr></thead><tbody>
<tr><td>最好（<code>a[0]==e</code>）</td><td>$1$</td><td>$O(1)$</td></tr>
<tr><td>最坏（<code>a[n-1]==e</code> 或找不到）</td><td>$n$</td><td>$O(n)$</td></tr>
<tr><td>平均（查找成功且等概率落在每个位置）</td><td>$\frac{1+2+\cdots+n}{n}=\frac{n+1}{2}$</td><td>$O(n)$</td></tr>
<tr><td>平均（查找成功/不成功各 $1/2$ 概率且等概率）</td><td>不成功要比较 $n$ 次，$\frac{1}{2}\cdot\frac{n+1}{2}+\frac{1}{2}\cdot n$</td><td>仍为 $O(n)$</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：真题判断“算法的时间复杂度取决于问题的规模和待处理问题的初态”是<b>对</b>的（同一顺序查找，最好/最坏次数不同）；但答平均复杂度时必须写清概率假设，不能想当然认为平均一定比最坏好一个量级。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🧪</i>1.3.4 14 道复杂度速算练习（步步拆解，禁止跳步）</h3>
  <div class="prose">
<div class="formula"><p>以下每题都按“① 找基本语句 → ② 设循环变量/列频度 → ③ 求和 → ④ 取最高阶”四步走。</p></div>
<h4>练习 1：单层循环</h4>
<div class="code-slot" data-code="c2"></div>
<p><b>步步拆解</b>：① 基本语句 <code>sum += i;</code>；② <code>i</code> 从 1 到 $n$ 每次加 1，共执行 $n$ 次，频度 $f(n)=n$；③ 已是单项式；④ 取最高阶得 $T(n)=O(n)$。 <b>答案</b>：$O(n)$。 ⚠️ 坑：<code>i&lt;=n</code> 与 <code>i&lt;n</code> 只差常数次，复杂度不变。</p>
<h4>练习 2：双层独立循环（矩阵加法/乘法雏形）</h4>
<div class="code-slot" data-code="c3"></div>
<p><b>步步拆解</b>：① 基本语句是最内层赋值；② 外层 $i$ 跑 $n$ 次，对每个 $i$ 内层 $j$ 跑 $n$ 次，频度 $f(n)=n\times n=n^2$；③ 最高阶是 $n^2$；④ $T(n)=O(n^2)$。 <b>答案</b>：$O(n^2)$。 ⚠️ 坑：若内层上限是 <code>m</code> 不是 <code>n</code>，则 $O(mn)$，两个变量都要保留。</p>
<h4>练习 3：内层依赖外层（上三角）</h4>
<div class="code-slot" data-code="c4"></div>
<p><b>步步拆解</b>：① 基本语句 <code>x++;</code>；② 外层固定 $i$ 时，内层 $j$ 从 1 到 $i$，执行 $i$ 次；③ 总频度</p>
<div class="formula">$$f(n)=\sum_{i=1}^{n}i=1+2+\cdots+n=\frac{n(n+1)}{2}=\frac{1}{2}n^2+\frac{1}{2}n$$</div>
<p>④ 去掉低阶项 $\frac{1}{2}n$ 和系数 $\frac{1}{2}$，得 $T(n)=O(n^2)$。验证 $n=3$：$1+2+3=6=\frac{3\times4}{2}$。 <b>答案</b>：$O(n^2)$。 ⚠️ 坑：看到两层循环不要一律 $O(n^2)$，若内层固定 $i$ 次且外层到 $n$ 就是 $O(n^2)$；但内层若是 <code>j&lt;=sqrt(n)</code> 就是 $O(n\sqrt n)$，必须写出求和。</p>
<h4>练习 4：三层相关循环（课件例 2 原题）</h4>
<div class="code-slot" data-code="c5"></div>
<p><b>步步拆解</b>：① 基本语句 <code>x=x+1;</code>；② 对固定的 $i,j$，最内层 $k$ 跑 $j$ 次，所以先对 $j$ 求和得 $\sum_{j=1}^{i}j=\frac{i(i+1)}{2}$；③ 再对 $i$ 求和：</p>
<div class="formula">$$f(n)=\sum_{i=1}^{n}\frac{i(i+1)}{2}=\frac{1}{2}\left(\sum_{i=1}^{n}i^2+\sum_{i=1}^{n}i\right)=\frac{1}{2}\left[\frac{n(n+1)(2n+1)}{6}+\frac{n(n+1)}{2}\right]=\frac{n(n+1)(n+2)}{6}$$</div>
<p>代入 $n=3$：$i=1$ 贡献 1 次，$i=2$ 贡献 $1+2=3$ 次，$i=3$ 贡献 $1+2+3=6$ 次，总 $10=\frac{3\times4\times5}{6}$ ✓；④ 最高次为 $n^3$，$T(n)=O(n^3)$。 <b>答案</b>：$O(n^3)$。 ⚠️ 坑：不要误算成 $O(n^2)$；关键在第三层 $k$ 跑到 $j$，不是每个 $(i,j)$ 只执行一次。</p>
<h4>练习 5：倍增循环（<code>i*=2</code>，高频题）</h4>
<div class="code-slot" data-code="c6"></div>
<p><b>步步拆解</b>：① 基本语句 <code>x++;</code>；② 设循环执行了 $t$ 次，第 $k$ 次执行后 $i=2^k$（$k=0,1,\dots,t-1$ 时进入循环）；继续条件为 $i\le n$，最后一次进入时 $2^{t-1}\le n$，即 $t-1\le\log_2 n$，所以 $t=\lfloor\log_2 n\rfloor+1$；③ 频度 $\lfloor\log_2 n\rfloor+1$；④ 常数 $+1$ 忽略，$T(n)=O(\log n)$。 验证 $n=8$：$i=1,2,4,8$ 共 4 次 $=\lfloor\log_2 8\rfloor+1=4$ ✓；$n=7$：$i=1,2,4$ 共 3 次 $=\lfloor\log_2 7\rfloor+1=3$ ✓。 <b>答案</b>：$O(\log n)$（底数默认 2）。 ⚠️ 坑：写成 $O(\log_2 n)$ 也可以，但不要写 $O(n\log n)$；如果循环体里还套了一层 $O(n)$ 的循环，才升级为 $O(n\log n)$。</p>
<h4>练习 6：三倍增长循环（<code>x=x*3</code>）</h4>
<div class="code-slot" data-code="c7"></div>
<p><b>步步拆解</b>：① 基本语句 <code>x=x*3;</code>；② 第 $k$ 次执行后 $x=3^k$，只要 $3^{k-1}&lt;n$ 就会执行第 $k$ 次；设执行 $t$ 次后首次满足 $3^t\ge n$，则 $t=\lceil\log_3 n\rceil$；③ 频度 $\lceil\log_3 n\rceil$；④ 用换底公式 $\log_3 n=\frac{\log_2 n}{\log_2 3}=\frac{1}{\log_2 3}\log_2 n$，只差常数系数，$T(n)=O(\log n)$。 验证 $n=27$：$x=1\to3\to9\to27$，循环执行 3 次 $=\log_3 27$ ✓；$n=10$：$1\to3\to9\to27$，执行 3 次 $=\lceil\log_3 10\rceil=3$ ✓。 <b>答案</b>：$O(\log n)$。 ⚠️ 坑：底数 3 不影响 Big-O 写法，但手算次数时要用 $\log_3 n$，别写成 $\log_2 n$ 的具体数值。</p>
<h4>练习 7：倍增外层 + 线性内层</h4>
<div class="code-slot" data-code="c8"></div>
<p><b>步步拆解</b>：① 基本语句 <code>s++;</code>；② 外层按练习 5 共执行 $\lfloor\log_2 n\rfloor+1$ 轮；固定每轮外层，内层 $j$ 从 1 到 $n$ 执行 $n$ 次；③ 总频度 $f(n)=n(\lfloor\log_2 n\rfloor+1)=n\log_2 n+n$；④ 去掉低阶 $n$，保留最高阶 $n\log_2 n$，$T(n)=O(n\log n)$。 <b>答案</b>：$O(n\log n)$。 ⚠️ 坑：这是“外层对数、内层线性”，乘起来是 $n\log n$，不要写成 $O(n^2)$ 或 $O(\log n)$。</p>
<h4>练习 8：平方根循环</h4>
<div class="code-slot" data-code="c9"></div>
<p><b>步步拆解</b>：① 基本语句 <code>x++;</code>；② 外层条件 $i^2\le n$ 即 $i\le\lfloor\sqrt n\rfloor$，共 $\lfloor\sqrt n\rfloor$ 轮；每轮内层执行 $n$ 次；③ 总频度 $f(n)=n\lfloor\sqrt n\rfloor\le n\sqrt n=n^{3/2}$；④ 取最高阶得 $T(n)=O(n\sqrt n)$。 <b>答案</b>：$O(n\sqrt n)$。 ⚠️ 坑：不要漏乘内层的 $n$；若只有外层单层平方根循环，则是 $O(\sqrt n)$。</p>
<h4>练习 9：条件过滤循环</h4>
<div class="code-slot" data-code="c10"></div>
<p><b>步步拆解</b>：① 基本语句是 <code>x++</code>（<code>if</code> 判断本身也执行 $n^2$ 次，同阶或更高但同阶）；② 固定 $i$ 时，$j$ 满足 $0\le j&lt;n-i$，共 $n-i$ 个；③ 总执行次数</p>
<div class="formula">$$f(n)=\sum_{i=0}^{n-1}(n-i)=n+(n-1)+\cdots+1=\frac{n(n+1)}{2}$$</div>
<p>④ 最高阶 $n^2$，$T(n)=O(n^2)$。验证 $n=2$：$(i,j)=(0,0),(0,1),(1,0)$ 共 3 次 $=\frac{2\times3}{2}$ ✓。 <b>答案</b>：$O(n^2)$。 ⚠️ 坑：即使 <code>if</code> 让次数减半，仍与 $n^2$ 同阶，不要把 $\frac12 n^2$ 写成 $O(n)$。</p>
<h4>练习 10：二分查找</h4>
<div class="code-slot" data-code="c11"></div>
<p><b>步步拆解</b>：① 基本语句是循环体内的比较与更新；② 设查找区间长度为 $L$，每轮比较后区间长度至多变为 $\lfloor L/2\rfloor$；第 $k$ 轮后长度 $\le n/2^k$；③ 当区间长度降到 1 以下（或找到）停止，令 $n/2^k\approx1$ 得 $k\approx\log_2 n$，精确最多 $\lfloor\log_2 n\rfloor+1$ 次（顺序表/有序表折半查找真题：$n$ 个记录最大比较次数为 $\lfloor\log_2 n\rfloor+1$）；④ $T(n)=O(\log n)$。 <b>答案</b>：$O(\log n)$。 ⚠️ 坑：二分查找的前提是<b>有序顺序表</b>（链表不能随机取中点，不能直接二分）；比较次数公式 $\lfloor\log_2 n\rfloor+1$ 是填空题常考。</p>
<h4>练习 11：线性递归 <code>T(n)=T(n-1)+O(1)</code></h4>
<div class="code-slot" data-code="c12"></div>
<p><b>步步拆解</b>：① 设 $T(n)$ 为执行 <code>f(n)</code> 的时间；② 递归式 $T(n)=T(n-1)+O(1)$，展开：</p>
<div class="formula">$$T(n)=T(n-1)+c=T(n-2)+2c=\cdots=T(1)+(n-1)c=O(n)$$</div>
<p>③ 调用栈深度为 $n$；④ 时间 $T(n)=O(n)$，递归栈空间 $O(n)$。 <b>答案</b>：时间 $O(n)$，空间（递归栈）$O(n)$。 ⚠️ 坑：别看到递归就以为 $O(2^n)$，只递归调用一次且规模减 1 是线性；但空间不是 $O(1)$，每层调用栈保存现场。</p>
<h4>练习 12：分治递归 <code>T(n)=2T(n/2)+O(n)</code></h4>
<div class="code-slot" data-code="c13"></div>
<p><b>步步拆解</b>：① 设 $T(n)$ 为执行 <code>f(n)</code> 的时间；② 两次子调用各 $T(n/2)$，循环 $n$ 次，得</p>
<div class="formula">$$T(n)=2T(n/2)+O(n)$$</div>
<p>③ 用主定理：$a=2,b=2,d=1$，$\log_2 a=\log_2 2=1=d$，属于相等情形，乘一个 $\log$ 因子：$O(n^1\log_2 n)=O(n\log n)$； 也可用<b>递归树</b>验证：第 0 层合并代价 $n$，第 1 层两个子问题各 $n/2$ 共 $n$，第 $k$ 层共 $2^k\cdot\frac{n}{2^k}=n$，共 $\log_2 n$ 层，总 $n\log_2 n$。 <b>答案</b>：$O(n\log n)$。 ⚠️ 坑：每层总代价相同，所以是 $n\log n$，不是 $n^2$；同样形式也是归并排序、快速排序平均情况的时间复杂度。</p>
<h4>练习 13：指数递归 <code>T(n)=2T(n-1)+O(1)</code></h4>
<div class="code-slot" data-code="c14"></div>
<p><b>步步拆解</b>：① 设 $T(n)$ 为执行时间；② $T(n)=2T(n-1)+c$，$T(1)=c$；③ 迭代展开：</p>
<div class="formula">$$T(n)=2T(n-1)+c=2[2T(n-2)+c]+c=2^2T(n-2)+2c+c=\cdots=2^{n-1}T(1)+(2^{n-1}-1)c=O(2^n)$$</div>
<p>④ 递归调用树共有约 $2^{n-1}$ 个叶子，每层节点数翻倍；空间为递归深度 $O(n)$。 <b>答案</b>：时间 $O(2^n)$，空间 $O(n)$。 ⚠️ 坑：这是“每次调用两次、规模只减 1”，所以指数级；不要和练习 12 的 $T(n)=2T(n/2)+O(n)$ 混淆，后者规模减半，是 $n\log n$。</p>
<h4>练习 14：顺序段取最大阶 + 双指针遍历</h4>
<div class="code-slot" data-code="c15"></div>
<p><b>步步拆解</b>：① 第一段基本语句 <code>x++</code> 频度 $n$；② 第二段 <code>y++</code> 频度 $n^2$；③ 两段是顺序关系，总执行时间 $T(n)=O(n)+O(n^2)$，取最高阶 $O(n^2)$；④ 第三段遍历单链表每个结点访问一次（<code>p=p-&gt;next</code> 走 $n$ 次），$O(n)$；单链表找倒数第 k 个用双指针也是一次遍历 $O(n)$。 <b>答案</b>：前两段合计 $O(n^2)$；链表遍历 $O(n)$。 ⚠️ 坑：顺序段落相加取最大阶而不是相乘；只有嵌套才相乘。</p>
  </div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>1.3.5 复杂度练习易错汇总</h3>
  <div class="prose">
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑 1</b>：循环条件是 <code>&lt;</code> 还是 <code>&lt;=</code>、初值从 0 还是 1 开始，通常只影响常数项，但<b>求和上下限</b>会影响是否出现 $n(n+1)/2$ 这类因子，答题时最好写出求和式再化简。 <b>⚠️ 易错坑 2</b>：底数不同不影响 Big-O（$\log_2 n,\log_3 n,\ln n$ 都是 $O(\log n)$），但题目若问“循环体执行多少次”要老老实实按底数算。 <b>⚠️ 易错坑 3</b>：递归式先看“调用几次”和“规模怎么变”：一次调用规模减 1 → $O(n)$；两次调用规模减 1 → $O(2^n)$；两次调用规模减半 + 线性合并 → $O(n\log n)$。 <b>⚠️ 易错坑 4</b>：问“平均时间复杂度”若没有给概率模型，默认按等概率或直接答最坏/平均同阶 $O(n)$，并注明假设。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s1-4 空间复杂度 ==================== */
  "s1-4": {
    codes: {
      c1: { name: "s1_4_code1.c", src: String.raw`for (i = 0; i < n / 2; i++) {
    int t = a[i];              // 只借用 1 个临时变量
    a[i] = a[n - i - 1];
    a[n - i - 1] = t;
}` },
      c2: { name: "s1_4_code2.c", src: String.raw`for (i = 0; i < n; i++) b[i] = a[n - i - 1];
for (i = 0; i < n; i++) a[i] = b[i];` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>1.4.1 定义与原地工作</h3>
  <div class="prose">
<p><b>直觉</b>：空间复杂度看算法运行时<b>额外借用了多少辅助空间</b>（不算输入数据本身占的空间、不算程序代码本身），记作 $S(n)=O(f(n))$。如果只用常数个临时变量（几个 <code>int</code>、几个指针），就叫<b>原地工作</b>，$S(n)=O(1)$。</p>
<p><b>算法 1：原地逆序（只用 1 个临时变量）</b>：</p>
<div class="code-slot" data-code="c1"></div>
<p>辅助空间只有 <code>t</code>、<code>i</code> 两个变量：$S(n)=O(1)$，时间 $O(n)$。</p>
<p><b>算法 2：另开一个数组 <code>b[n]</code></b>：</p>
<div class="code-slot" data-code="c2"></div>
<p>辅助数组 <code>b</code> 需要 $n$ 个元素：$S(n)=O(n)$，时间 $O(n)$。注意算法 2 的 <code>a[i] = b[i]</code> 不是原地交换，必须额外数组。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：空间复杂度只算<b>辅助空间</b>，输入数组 <code>a</code> 本身不算；但函数里 <code>malloc/new</code> 出来的辅助数组、递归调用栈的深度要算。真题 2018-2019 填空“算法分析的两个主要方面是时间复杂度和<b>空间复杂度</b>”。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>1.4.2 递归与动态数组的空间复杂度</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>场景</th><th>空间复杂度</th><th>说明</th></tr></thead><tbody>
<tr><td>顺序表插入/删除/查找</td><td>$O(1)$</td><td>只移动原数组元素，不额外开数组</td></tr>
<tr><td>链表建立/遍历</td><td>$O(1)$ 辅助（若不计链表结点本身）</td><td>只借用几个指针变量</td></tr>
<tr><td>递归阶乘 <code>Fact(n)</code></td><td>$O(n)$</td><td>每层调用栈保存参数和返回地址，共 $n$ 层</td></tr>
<tr><td>递归斐波那契（朴素）</td><td>$O(n)$</td><td>递归深度 $n$，不是 $O(2^n)$</td></tr>
<tr><td>汉诺塔 <code>hanoi(n)</code></td><td>$O(n)$</td><td>递归栈深度 $n$（时间 $O(2^n)$）</td></tr>
<tr><td>数组逆序算法 1 / 算法 2</td><td>$O(1)$ / $O(n)$</td><td>原地工作 vs 辅助数组</td></tr>
<tr><td>链表删除绝对值相同结点（2019-2020 算法题）</td><td>辅助数组 $t[n+1]$ 为 $O(n)$</td><td>用空间换时间，时间 $O(m)$（$m$ 为链表长度）；注：该年参考答案文字写“空间复杂度为 $O(1)$”与所开 $n+1$ 数组矛盾，按定义应为 $O(n)$，本文以定义为准并注明</td></tr>
</tbody></table></div>
<div class="formula"><p><b>提示</b>：真题参考答案若与定义矛盾，主观题按教材定义写清“辅助数组大小 $n+1$，故辅助空间 $O(n)$”；如果只写复杂度分值很小，重点写清算法思想与代码。</p></div>
  </div>
</section>`
  },
  /* ==================== s1-5 本章题眼、考前 3 分钟速记与自测 ==================== */
  "s1-5": {
    codes: {
      c1: { name: "s1_5_code1.c", src: String.raw`for (int i = 1; i <= n; i *= 2)
    for (int j = 1; j <= n; j++)
        x++;` },
      c2: { name: "s1_5_code2.c", src: String.raw`int i = 1, s = 0;
while (i <= n) {
    for (int j = 1; j <= i; j++) s++;
    i = i * 3;
}` }
    },
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>1.5 本章题眼对照表</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>看到题眼关键词</th><th>秒选/秒答</th><th>依据</th></tr></thead><tbody>
<tr><td>“数据的最小单位”</td><td>数据项（<b>不是</b>数据元素）</td><td>数据元素是基本单位</td></tr>
<tr><td>“与计算机无关的结构”</td><td>逻辑结构</td><td>逻辑结构独立于存储</td></tr>
<tr><td>“逻辑结构唯一/存储结构不唯一”</td><td>对</td><td>同一逻辑结构可有顺序/链式等多种存储</td></tr>
<tr><td>“栈和队列逻辑结构相同但数据结构不同”</td><td>运算不同</td><td>数据结构三要素含运算</td></tr>
<tr><td>“栈/队列/串/数组属于什么结构”</td><td>线性结构（栈/队列是操作受限的线性表）</td><td>逻辑结构一对一</td></tr>
<tr><td>“算法的 5 特性”</td><td>有穷性、确定性、可行性、输入（0+）、输出（1+）</td><td>程序可有穷也可死循环，算法必须有穷</td></tr>
<tr><td>“求时间复杂度步骤”</td><td>找最深层基本语句 → 算频度 → 取最高阶去系数</td><td>$T(n)=O(f(n))$</td></tr>
<tr><td>“<code>i*=2</code> / <code>x*=3</code> / 二分查找”</td><td>$O(\log n)$</td><td>每轮规模变 1/2 或 1/3</td></tr>
<tr><td>“两层独立循环”</td><td>$O(n^2)$；乘起来</td><td>频度 $n\cdot n$</td></tr>
<tr><td>“内层到 <code>i</code> 或三层到 <code>j</code>”</td><td>列求和 $\frac{n(n+1)}2$、$\frac{n(n+1)(n+2)}6$</td><td>仍为 $O(n^2)$、$O(n^3)$</td></tr>
<tr><td>“$T(n)=T(n-1)+O(1)$”</td><td>$O(n)$</td><td>减治，展开 $n$ 层</td></tr>
<tr><td>“$T(n)=2T(n/2)+O(n)$”</td><td>$O(n\log n)$</td><td>主定理 $d=\log_b a$ / 递归树每层 $n$</td></tr>
<tr><td>“$T(n)=2T(n-1)+O(1)$”</td><td>$O(2^n)$</td><td>每次翻倍，叶子约 $2^n$</td></tr>
<tr><td>“查找平均比较次数（等概率成功）”</td><td>$(n+1)/2$，复杂度 $O(n)$</td><td>等差求和除 $n$</td></tr>
<tr><td>“逆序数组最少空间”</td><td>$O(1)$（原地首尾交换）</td><td>只借 1 个临时变量</td></tr>
<tr><td>“递归调用栈空间”</td><td>$O(\text{递归深度})$</td><td>阶乘 $O(n)$，汉诺塔 $O(n)$</td></tr>
<tr><td>“原地工作”</td><td>$S(n)=O(1)$</td><td>辅助空间常数个变量</td></tr>
<tr><td>“顺序存储地址公式”</td><td>$\mathrm{Loc}(a_i)=\mathrm{Loc}(a_1)+(i-1)c$</td><td>随机存取 $O(1)$</td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🎯</i>1.6 🎯 考前 3 分钟速记</h3>
  <div class="prose">
<ol>
<li><b>数据 &gt; 数据元素 &gt; 数据项</b>：数据元素是基本单位，数据项是最小单位。</li>
<li><b>逻辑结构 4 类</b>：集合、线性（一对一）、树形（一对多）、图形（多对多）；<b>存储结构</b>：顺序、链式、索引、散列；逻辑结构唯一，存储不唯一，运算实现依赖存储。</li>
<li><b>数据结构三要素</b>：逻辑结构、存储结构、数据的运算；栈与队列逻辑结构相同，运算规则不同（LIFO vs FIFO），都是操作受限的线性表。</li>
<li><b>算法 5 特性</b>：有穷性、确定性、可行性、输入（0 个或多个）、输出（<b>至少 1 个</b>）；算法≠程序。</li>
<li><b>复杂度三步</b>：找最深层基本语句 → 写频度求和式 → 只留最高阶、去系数。</li>
<li><b>循环速判</b>：每次 <code>+1</code> 线性；<code>i*=2</code>/<code>i/=2</code>/<code>x*=3</code> 对数 $O(\log n)$；两层独立相乘；内层依赖外层的求和；顺序段相加取最大阶。</li>
<li><b>必背求和</b>：$\sum_{i=1}^{n}i=\frac{n(n+1)}2$；$\sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}6$；三层 $i\le j\le k$ 为 $\frac{n(n+1)(n+2)}6=O(n^3)$。</li>
<li><b>递归速判</b>：$T(n)=T(n-1)+O(1)=O(n)$；$T(n)=2T(n-1)+O(1)=O(2^n)$；$T(n)=T(n/2)+O(1)=O(\log n)$；$T(n)=2T(n/2)+O(n)=O(n\log n)$。</li>
<li><b>最好/最坏/平均</b>：顺序查找最好 $O(1)$、最坏 $O(n)$、平均（等概率成功）$\frac{n+1}2=O(n)$；时间复杂度取决于问题规模和输入初态。</li>
<li><b>空间复杂度只算辅助空间</b>：原地工作 $O(1)$；递归看深度 $O(\text{深度})$；辅助数组 $O(\text{数组长度})$。</li>
</ol>
  </div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🧪</i>1.7 🧪 自测题（8 题，附答案与简解）</h3>
  <div class="quiz" data-q="s1-5-q1" data-ans="C">
  <div class="q-head"><span class="qn">1</span><span>【选择】下列关于数据结构的说法，正确的是（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>数据项是数据的基本单位</span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>数据的逻辑结构与计算机的存储方式密切相关</span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>栈和队列的逻辑结构相同，都是线性结构，只是运算规则不同</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>顺序存储结构的逻辑结构与物理结构一定不同</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b><b>C</b>。A 错：数据元素是基本单位，数据项是最小单位；B 错：逻辑结构与计算机无关；D 错：顺序存储可以实现逻辑相邻=物理相邻，也可以不同（如顺序表存储的是线性逻辑结构，二者在顺序表中一致，但“一定不同”错误）。</div>
</div>
<details class="ex"><summary>第 2 题（填空） ｜ 数据结构的三要素是：逻辑结构、______ 和 ______。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><b>存储结构（物理结构）</b>、<b>数据的运算</b>。</p>
  </div>
</details>
<div class="quiz" data-q="s1-5-q2" data-ans="B">
  <div class="q-head"><span class="qn">3</span><span>【选择】下列程序段的时间复杂度是（ ）。</span></div>
<div style="padding:0 15px 6px"><div class="code-slot" data-code="c1"></div></div>
  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>$O(n)$</span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>$O(n\log n)$</span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>$O(n^2)$</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>$O(\log n)$</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b><b>B</b>。外层 <code>i*=2</code> 共 $\lfloor\log_2 n\rfloor+1$ 轮，内层 $n$ 次，频度 $n(\lfloor\log_2 n\rfloor+1)=O(n\log n)$。</div>
</div>
<details class="ex"><summary>第 4 题（计算） ｜ 写出下列程序段的时间复杂度，并写出基本语句的频度 $f(n)$。</summary>
  <div class="ex-body">
<div class="code-slot" data-code="c2"></div>
<p><b>参考答案与解析：</b></p><p>外层 $i=1,3,9,\dots$，执行 $t=\lfloor\log_3 n\rfloor+1$ 轮；第 $k$ 轮（$i=3^k$，$k=0,1,\dots,t-1$）内层执行 $i$ 次，故</p>
<div class="formula">$$f(n)=1+3+9+\cdots+3^{t-1}=\frac{3^t-1}{3-1}=\frac{3^{\lfloor\log_3 n\rfloor+1}-1}{2}=O(n)$$</div>
<p>所以 $T(n)=O(n)$。⚠️ 关键：内层次数就是 $i$，而 $i$ 按几何级数增长，总和与最后一个 $i$ 同阶 $O(n)$，不是 $O(n\log_3 n)$。</p>
  </div>
</details>
<details class="ex"><summary>第 5 题（填空） ｜ 已知递归方程 $T(n)=2T(n/2)+O(n)$（$T(1)=O(1)$），则 $T(n)=$ ______；若改为 $T(n)=T(n-1)+O(1)$，则 $T(n)=$ ______。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>$O(n\log n)$；$O(n)$。</p>
  </div>
</details>
<details class="ex"><summary>第 6 题（计算） ｜ 在长度为 $n$ 的顺序表中进行等概率顺序查找（查找成功的 $n$ 个位置等概率），求最好、最坏、平均比较次数及平均时间复杂度。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>最好 $1$ 次，$O(1)$；最坏 $n$ 次（最后才找到或找不到），$O(n)$；平均 $\frac{1+2+\cdots+n}{n}=\frac{n+1}{2}$ 次，$O(n)$。</p>
  </div>
</details>
<details class="ex"><summary>第 7 题（判断） ｜ （1）算法必须在有穷步内结束，程序也必须在有限步内结束。（2）算法可以没有输入，但必须有至少一个输出。（3）$O(n\log n)$ 一定比 $O(n^2)$ 的时间复杂度低。（4）用 $O(1)$ 辅助空间把数组逆序是可能的。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>（1）<b>错</b>，程序可以死循环/无限运行，算法必须有穷；（2）<b>对</b>；（3）通常对（$n$ 很大时 $n\log_2 n=o(n^2)$），注意复杂度比较是渐近意义；（4）<b>对</b>，首尾交换只需一个临时变量，$S(n)=O(1)$。</p>
  </div>
</details>
<details class="ex"><summary>第 8 题（简答） ｜ 将一维数组 <code>a[0..n-1]</code> 中 $n$ 个数逆序存放，给出两种算法并分别说明时间复杂度和空间复杂度。真题 2018-2019 判断“算法的时间复杂度取决于问题的规模和待处理问题的初态”是否正确？为什么？</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>算法 1：<code>for(i=0;i&lt;n/2;i++){ t=a[i]; a[i]=a[n-1-i]; a[n-1-i]=t; }</code>，时间 $O(n)$，空间 $O(1)$（原地工作）。 算法 2：另开 <code>b[n]</code>，先 <code>b[i]=a[n-1-i]</code>，再复制回 <code>a</code>，时间 $O(n)$，空间 $O(n)$。 真题判断：<b>正确</b>。时间复杂度不仅与问题规模 $n$ 有关，还与输入数据初态有关，例如顺序查找最好 $O(1)$、最坏/平均 $O(n)$；同规模下初态不同基本语句执行次数不同。</p>
  </div>
</details>
</section>`
  }
});
