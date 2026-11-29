/* ============================================================
   data/ch1.js — 第 1 章 绪论
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {

  /* ---------------- 1.3 时间复杂度 ---------------- */
  "s1-3": {
    codes: {
      c1: {
        name: "O_n.c", hl: [2, 3], src: String.raw`int sum = 0;                 // ① 初始化：只执行 1 次
for (int i = 1; i <= n; i++) // ② 循环判断执行 n+1 次，循环体 n 次
    sum += i;                // ③ 基本语句：执行 n 次  ← 只数它
return sum;                  // ④ 收尾：1 次`
      },
      c2: {
        name: "O_n2.c", hl: [4], src: String.raw`int cnt = 0;
for (int i = 1; i <= n; i++)        // 外层 n 次
    for (int j = 1; j <= n; j++)    // 内层每次都跑满 n 次
        cnt++;                      // 基本语句：n × n = n² 次  ← 考试就考这一行
/* 如果内层写成 for (j = i; j <= n; j++)
   总次数 = n + (n-1) + … + 1 = n(n+1)/2
   但去掉系数与低阶后，仍然是 O(n²) —— 这是最爱挖的坑 */`
      },
      c3: {
        name: "O_logn.c", hl: [2, 3], src: String.raw`int x = 2;
while (x < n / 8)   // 每轮把 x 翻倍：2 → 4 → 8 → … 循环 k 次后 x = 2^(k+1)
    x = x * 2;      // 停止条件 2^(k+1) ≥ n/8  ⇒  k ≈ log₂n - 4
// 结论：执行次数与 log₂n 同阶 ⇒ O(log n)
// 注意：n/8 只是常数因子，写成 n/8、n/100、n 都不影响阶！`
      },
      c4: {
        name: "merge_sort.c", hl: [4, 7], src: String.raw`void MergeSort(int a[], int low, int high)
{
    if (low >= high) return;                  // 递归出口：区间只剩 1 个元素
    int mid = (low + high) / 2;
    MergeSort(a, low, mid);                   // 子问题 1：T(n/2)
    MergeSort(a, mid + 1, high);              // 子问题 2：T(n/2)
    Merge(a, low, mid, high);                 // 合并：O(n)
}
/* 于是 T(n) = 2·T(n/2) + O(n)  ⇒  T(n) = O(n log n)
   对照：二分查找 T(n) = T(n/2) + O(1)   ⇒ O(log n)
        斐波那契 T(n) = T(n-1) + T(n-2) ⇒ O(2ⁿ)（指数爆炸）
   凡是递归，先写递推式，别靠肉眼猜。 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：5 套真题命中 5 套，且算法大题必答</h3>
  <div class="prose">
    <p>这一节的知识点<b>从来不单独出现</b>，它总是以两种方式藏在你面前：</p>
    <ul>
      <li><b>客观题直接考</b>：给一段 3~5 行的循环代码，问时间复杂度（2018-19 单选 1、2016-17 单选 1）。</li>
      <li><b>填空考「两个方面」</b>：算法分析的两个主要方面是 <code>时间复杂度</code> 和 <code>空间复杂度</code>（2019-20 填空 1、2018-19 填空 1）。</li>
      <li><b>算法大题第 4 问必答</b>：15~20 分的编程题，最后一问永远是「说明你所设计算法的时间复杂度和空间复杂度」，占 2~3 分。</li>
    </ul>
    <p class="small muted">一句话：<b>这 2 分是全卷最便宜的分</b>，但每年都有人写成「时间复杂度 O(1)」——因为没搞懂到底在数什么。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：时间复杂度到底在「数」什么？</h3>
  <div class="analogy">
    <span class="em">🏃</span>
    <div class="tx"><b>类比：从教室后排走到讲台要多久？</b><br>
    你数的是「<b>走了多少步</b>」，而不是「花了几秒」——因为每个人的步速不同（CPU 快慢不同）。
    时间复杂度数的也是「<b>基本操作执行了多少次</b>」，而不是「跑了几毫秒」。<br>
    更重要的是：老师只关心 <b>「人数翻倍，步数会变成几倍」</b>。50 人的队伍变 100 人，是走 2 倍还是 4 倍还是只多 1 步？
    这就是 $O(n)$、$O(n^2)$、$O(\log n)$ 的区别。</div>
  </div>
  <div class="prose">
    <p>把它压缩成一句话：<b>时间复杂度 = 基本语句执行次数 $f(n)$ 的增长趋势，只保留最高阶、丢掉系数。</b></p>
    <p>为什么可以丢系数？看这张表就懂了 —— 当 $n$ 很大时，高阶项会把低阶项和系数彻底"淹没"：</p>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>$n$</th><th class="c">$n$</th><th class="c">$n^2$</th><th class="c">$n^2/2+n/2$</th><th class="c">$2^n$</th></tr></thead>
    <tbody>
      <tr><td>10</td><td class="c">10</td><td class="c">100</td><td class="c">55</td><td class="c">1024</td></tr>
      <tr><td>100</td><td class="c">100</td><td class="c">10 000</td><td class="c">5 050</td><td class="c">天文数字</td></tr>
      <tr><td>1 000</td><td class="c">1 000</td><td class="c">1 000 000</td><td class="c">500 500</td><td class="c">算不出来</td></tr>
      <tr><td>10 000</td><td class="c">10 000</td><td class="c">100 000 000</td><td class="c">50 005 000</td><td class="c">宇宙毁灭</td></tr>
    </tbody>
  </table></div>
  <div class="prose"><p class="small muted">看到没：$n^2/2+n/2$ 和 $n^2$ 在 $n=10000$ 时只差 2 倍，而 $n$ 与 $n^2$ 差 10000 倍。
  所以 <b>$n^2/2+n/2$ 与 $n^2$ 是"同一档"</b>，都记作 $O(n^2)$。</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念与公式</h3>
  <div class="prose">
    <h4>1. 大 O 的严格定义（知道意思即可，不会让你证）</h4>
    <p>若存在正常数 $C$ 和 $n_0$，使得当 $n \ge n_0$ 时恒有 $T(n) \le C\cdot f(n)$，则记作：</p>
  </div>
  <div class="formula">
    <div class="lab">大 O 记号</div>
    $$T(n) = O\big(f(n)\big) \iff \exists\, C>0,\ n_0>0,\ \forall n\ge n_0:\ T(n)\le C\cdot f(n)$$
    <div class="note">大白话：$T(n)$ 长得<b>不比</b> $f(n)$ 快 —— 大 O 描述的是<b>上界</b>。所以 $O(n)$ 的算法也可以说成 $O(n^2)$（虽然没人这么干）。</div>
  </div>
  <div class="prose"><h4>2. 必须背下来的量级阶梯</h4></div>
  <div class="formula">
    <div class="lab">常用复杂度由小到大</div>
    $$O(1) < O(\log_2 n) < O(n) < O(n\log_2 n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$$
    <div class="note">口诀：<b>常对线，线对方，方立指阶</b> —— 常数、对数、线性、线性对数、平方、立方、指数、阶乘。</div>
  </div>
  <div class="mnemonic"><b>三步口诀：</b>只留最高阶 · 丢掉常数系数 · 底数不写</div>

  <div class="prose">
    <h4>3. 三条运算法则（推导时全靠它）</h4>
    <ul>
      <li><b>加法法则（取最大）</b>：$O(f)+O(g)=O(\max(f,g))$。两段代码顺序执行，取慢的那段。</li>
      <li><b>乘法法则（嵌套相乘）</b>：$O(f)\times O(g)=O(f\cdot g)$。循环嵌套就是相乘。</li>
      <li><b>常数不计</b>：$O(3n)=O(n)$，$O(n/2)=O(n)$，$O(2n^2+n+5)=O(n^2)$，$O(\log_2 n)=O(\log_{10} n)$。</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算大 O 的四步 SOP（照着填就行）</h3>
  <div class="sop">
    <div class="st"><b>找基本语句</b>：循环<b>最内层</b>那条"干活"的语句（赋值、加法、比较），它被执行得最多。</div>
    <div class="st"><b>数执行次数 $f(n)$</b>：单层循环 = 循环次数；双层 = 外层次数 × 内层次数；<code>while</code> 看变量怎么变。</div>
    <div class="st"><b>只留最高阶</b>：$3n^2+2n+7 \Rightarrow n^2$；$n+n\log n \Rightarrow n\log n$。</div>
    <div class="st"><b>去系数写 $O(\cdot)$</b>：$5n^2 \Rightarrow O(n^2)$。三个字符收工。</div>
  </div>
  <div class="prose">
    <p><b>专门针对 <code>while</code> 的第 2 步技巧</b>——当循环变量是"翻倍/减半"时，直接套这个公式：</p>
  </div>
  <div class="formula">
    <div class="lab">折半 / 翻倍型循环</div>
    $$\text{若每轮 } i \leftarrow i\times 2 \text{ 或 } i \leftarrow i/2,\ \text{则循环次数} = \left\lfloor \log_2 n \right\rfloor + 1 = O(\log n)$$
    <div class="note">判断标志：只要看到 <code>i*=2</code>、<code>i/=2</code>、<code>x=x*2</code>、<code>high=mid-1</code>，<b>答案一定是 $O(\log n)$</b>。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>四段代码：把「数次数」变成条件反射</h3>
  <div class="prose"><p class="small muted">黄色高亮行 = <b>考试最爱挖空/改错的位置</b>。看完代码请立刻自己数一遍，别直接看结论。</p></div>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">① 单层循环：基本语句执行 $n$ 次 ⇒ $T(n)=n+3$ ⇒ <b>$O(n)$</b>。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">② 双层循环：$n\times n$ ⇒ <b>$O(n^2)$</b>。注意注释里那个陷阱：内层从 $i$ 开始，总数变成 $\frac{n(n+1)}{2}$，<b>但阶不变</b>。</p></div>
  <div class="code-slot" data-code="c3"></div>
  <div class="prose"><p class="small">③ 折半循环：<b>$O(\log n)$</b>。这就是 2018-19 单选 1 的原题代码（只是把 <code>n</code> 换成 <code>n/8</code>）。</p></div>
  <div class="code-slot" data-code="c4"></div>
  <div class="prose"><p class="small">④ 递归：<b>写不出递推式就别硬猜</b>。考试只需要写出 $T(n)$ 那一行 + 结论。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑：这 4 个地方每年都有人翻车</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：看到 <code>n/8</code> 就答 $O(n)$。</b>
  错。<code>while (x &lt; n/8) x = x*2;</code> 里 <code>n/8</code> 只是常数因子，循环次数是 $\log_2(n/8)=\log_2 n-3$，<b>仍然是 $O(\log n)$</b>。
  2018-19 单选 1 的正确答案就是 $O(\log_2 n)$。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把内层循环次数当成常数。</b>
  <code>for(j=i; j&lt;=n; j++)</code> 的执行次数是 $n-i+1$，累加得 $\frac{n(n+1)}{2}$。
  有人写成 $O(n)$，因为"内层看着像少跑几次"——<b>少一半还是同阶，$O(n^2)$</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把「折半查找的比较次数」直接写成 $\log_2 n$。</b>
  问"最多比较多少次"时，正确答案是 $\lfloor \log_2 n\rfloor + 1$（判定树的高度，含根那一层）。
  <b>问复杂度答 $O(\log n)$，问次数答 $\lfloor\log_2 n\rfloor+1$</b> —— 两个问题两个答案。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：递归只看表面。</b>
  归并排序里只有一句 <code>merge()</code> 看着像 $O(n)$，但它是<b>递归</b>的，必须写递推式 $T(n)=2T(n/2)+O(n)$ 才能得出 $O(n\log n)$。
  <b>凡是递归，先写递推式</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题（先自己算，再展开对答案）</h3>

  <details class="ex"><summary>例 1 ｜ 把下面四个函数按增长速度从小到大排序：$n^{1/2}$、$n\log n$、$(\log n)^2$、$n^{2/3}$</summary>
    <div class="ex-body">
      <p><b>思路</b>：都取 $\log$ 后比大小最稳（把指数拉下来变成系数）。</p>
      <ul>
        <li>$n^{1/2} \to \tfrac12\log n$，$n^{2/3}\to\tfrac23\log n$，$n\log n \to \log n+\log\log n \approx \log n$，$(\log n)^2 \to 2\log\log n$。</li>
        <li>含 $\log\log n$ 的最小 ⇒ $(\log n)^2$ 增长最慢。</li>
      </ul>
      <p><b>答案</b>：$(\log n)^2 < n^{1/2} < n^{2/3} < n\log n$。</p>
      <p class="small muted">易错点：很多人把 $n\log n$ 排到 $n^{2/3}$ 前面 —— 因为 $n^{2/3}$ 的指数更大，$n^{2/3}$ 增长更快。</p>
    </div>
  </details>

  <details class="ex"><summary>例 2 ｜ 分析：<code>for(i=1;i&lt;=n;i=i*2) for(j=1;j&lt;=i;j++) x++;</code></summary>
    <div class="ex-body">
      <p><b>思路</b>：外层是翻倍型，$i$ 取值 $1,2,4,\dots,2^k$（$2^k\le n$）；内层执行 $i$ 次。</p>
      <p>总次数 $=1+2+4+\dots+2^k=2^{k+1}-1$，其中 $k=\lfloor\log_2 n\rfloor$，所以约等于 $2n-1$。</p>
      <p><b>答案</b>：$T(n)=O(n)$。<span class="pill star">易错</span> 千万别答 $O(n\log n)$ —— 内层次数<b>不是</b>每层都跑满 $n$ 次。</p>
    </div>
  </details>

  <details class="ex"><summary>例 3 ｜ 设 $T(n)=2T(n/2)+n$，$T(1)=1$，求 $T(n)$</summary>
    <div class="ex-body">
      <p><b>思路</b>：逐层展开，看每层总和。</p>
      <p>第 1 层：$2T(n/2)+n$；第 2 层：$4T(n/4)+2n$；……第 $k$ 层：$2^kT(n/2^k)+kn$。</p>
      <p>令 $n/2^k=1$ ⇒ $k=\log_2 n$。此时 $T(n)=n\cdot T(1)+n\log_2 n=n+n\log_2 n$。</p>
      <p><b>答案</b>：$T(n)=O(n\log n)$。这正是归并排序的复杂度。</p>
    </div>
  </details>

  <div class="prose"><h4>随堂自测</h4></div>
  <div class="quiz" data-q="s1-3-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>下列程序段的时间复杂度是：<br><code>i=1; while(i&lt;=n) i=i*3;</code></span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>$O(n)$</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>$O(\log_3 n)$</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>$O(n\log n)$</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>$O(3^n)$</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>$i$ 依次取 $1,3,9,\dots,3^k$，停止条件 $3^k>n$ ⇒ $k=\log_3 n$。虽然写作 $\log_3 n$，但<b>底数不影响阶</b>，写成 $O(\log n)$ 也完全正确。</div>
  </div>

  <div class="quiz" data-q="s1-3-q2" data-ans="C">
    <div class="q-head"><span class="qn">2</span><span>算法分析的两个主要方面是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>正确性与可读性</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>数据复杂度与程序复杂度</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>时间复杂度与空间复杂度</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>最坏情况与平均情况</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>标准表述见教材：算法效率的度量主要从<b>时间</b>和<b>空间</b>两个维度进行。2019-20 填空 1、2018-19 填空 1 考的都是这句原话（一个给时间问空间，一个反过来问）。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题（点开可直接看原题）</h3>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">单选 1：<code>x=2; while(x&lt;n/8) x=x*2;</code> 的时间复杂度</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016_2017"><span class="yr">2016-17</span><span class="qt">单选 1：算法的计算量的大小称为计算的（复杂性）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">填空 1：算法分析的两个主要方面是 ____ 和空间复杂度</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">填空 1 + 算法题第 4 问：时空复杂度分析（2 分踩分点）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ---------------- 1.1 基本概念 ---------------- */
  "s1-1": {
    codes: {
      c1: {
        name: "same_logic_two_store.c", hl: [3, 6], src: String.raw`/* 同一个逻辑结构（线性表 1:1），可以有三种存储结构 */

/* ① 顺序存储：用数组，元素挨着放 */
int  seq[5] = {3, 8, 1, 6, 9};      /* 逻辑上相邻 → 物理上也相邻 */

/* ② 链式存储：用结点 + 指针，元素散落各处 */
typedef struct LNode { int data; struct LNode *next; } LNode;
/* 逻辑上相邻 → 物理上不一定相邻，靠 next 串起来 */

/* ③ 索引存储：主表 + 索引表（第 7 章分块查找用这个） */
/* ④ 散列存储：由关键字直接算出地址（第 7 章哈希表） */

/* 结论：逻辑结构讨论"谁挨着谁"，存储结构讨论"在内存里怎么摆"。
   前者与计算机无关，后者才依赖机器。 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：5 套真题，5 套都考</h3>
  <div class="prose">
    <p>本章分值是全书最低（均值 4.4），但这一节的<b>命中率是 100%</b>，而且全是"送分题"：</p>
    <ul>
      <li><b>2016 春 选 1</b> / <b>2020-21 选 1</b>：与计算机无关的是数据的（<b>逻辑</b>）结构</li>
      <li><b>2020-21 填 1</b> / <b>2016-17 填 1</b>：数据的逻辑结构是指 ______（数据元素之间逻辑关系的总体）</li>
      <li><b>2019-20 选 1</b>：数据元素是数据的最小单位？（错，<b>数据项</b>才是）</li>
      <li><b>2018-19 判 3</b>：逻辑结构可分为线性结构和非线性结构（对）</li>
      <li><b>2016 春 填 5</b>：n 个元素的四种逻辑结构 —— 集合、线性、树、图</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：一张表，两种问法</h3>
  <div class="analogy">
    <span class="em">📋</span>
    <div class="tx"><b>班级花名册。</b><br>
    问「<b>谁排在谁后面</b>」——这是<b>逻辑结构</b>：一条 1:1 的队，跟用什么本子记没关系。<br>
    问「<b>这份名单是写在一个本子上，还是每页一张卡片用绳子串起来</b>」——这是<b>存储结构</b>：这才涉及"怎么放"。<br><br>
    所以「与计算机无关」的永远是<b>逻辑结构</b>；换台电脑、换个语言，1:1 的关系不会变。</div>
  </div>
  <div class="prose">
    <p>再往下一层：花名册里的一行（张三、男、18）是一个<b>数据元素</b>；这一行里的"张三""男""18"是<b>数据项</b>。
    <b>数据项不可再分，所以它是最小单位；数据元素是"整体上被当作一个东西处理"的基本单位。</b></p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三层数据 + 两种结构</h3>
  <div class="formula">
    <div class="lab">数据的三个层次</div>
    <p style="margin:6px 0;font-size:14.5px">
    <b>数据</b>（所有能输入计算机的符号）&nbsp;⊃&nbsp;
    <b>数据元素</b>（基本单位，整体处理）&nbsp;⊃&nbsp;
    <b>数据项</b>（<b>最小单位</b>，不可再分）
    </p>
    <div class="note">考法就一句：问「最小单位」答<b>数据项</b>，问「基本单位」答<b>数据元素</b>。这两个词每年都有人写反。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>逻辑结构（4 类）</th><th>元素关系</th><th>典型例子</th><th>对应章节</th></tr></thead>
    <tbody>
      <tr><td><b>集合</b></td><td>只是"同属一个集合"，别无关系</td><td>一堆无序的整数</td><td>—</td></tr>
      <tr><td><b>线性结构</b></td><td>1 : 1（一个前驱、一个后继）</td><td>线性表、栈、队列、串、数组</td><td>第 2~4 章</td></tr>
      <tr><td><b>树型结构</b></td><td>1 : n（一个前驱、多个后继）</td><td>家谱、目录树、二叉树</td><td>第 5 章</td></tr>
      <tr><td><b>图型结构</b></td><td>n : n（多对多）</td><td>地铁网、社交关系</td><td>第 6 章</td></tr>
    </tbody>
  </table></div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>存储结构（4 类）</th><th>怎么放</th><th>优点</th><th>缺点</th></tr></thead>
    <tbody>
      <tr><td><b>顺序存储</b></td><td>一块连续空间，逻辑相邻物理也相邻</td><td>可随机存取、省空间</td><td>插删要搬家、大小固定</td></tr>
      <tr><td><b>链式存储</b></td><td>结点散落，靠指针相连</td><td>插删只改指针、动态扩容</td><td>不能随机存取、指针费空间</td></tr>
      <tr><td><b>索引存储</b></td><td>主表 + 索引表（关键字 → 地址）</td><td>查找快</td><td>索引表额外占空间</td></tr>
      <tr><td><b>散列存储</b></td><td>由关键字直接算出地址</td><td>查找 $O(1)$</td><td>有冲突、不支持有序遍历</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>逻辑四类<b>集线树图</b>；存储四类<b>顺链索散</b></div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：概念判断题 30 秒定生死</h3>
  <div class="sop">
    <div class="st"><b>先问自己：</b>这句话描述的是「<b>谁挨着谁</b>」还是「<b>在内存里怎么摆</b>」？前者是逻辑，后者是存储。</div>
    <div class="st"><b>看到"与计算机无关 / 独立于机器"</b> → 一定选<b>逻辑结构</b>。</div>
    <div class="st"><b>看到"最小单位"</b> → <b>数据项</b>；「基本单位」→ <b>数据元素</b>；「数据的集合」→ 数据结构。</div>
    <div class="st"><b>看到"逻辑顺序 = 存储顺序"</b> → 这是<b>顺序存储</b>才成立的，链表不成立 → 判断题答<b>错</b>。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：同一份逻辑，三种存法</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">这段代码没有任何算法，它只想让你看清一件事：<b>「线性表」这个逻辑结构，既可以用数组实现，也可以用链表实现</b>——
  逻辑结构是"需求"，存储结构是"实现方案"。这也解释了为什么第 2 章要花整整一章讲"顺序表 vs 链表"。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把「数据元素」当成最小单位。</b>
  这是 5 套卷里出现次数最多的判断/选择题陷阱（2019-20 选 1、2020-21 判 1、2016-17 判 1 都在考它）。
  <b>数据项才是最小单位。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把「数据的逻辑结构」答成「存储方式」。</b>
  填空题标准答案是「<b>数据元素之间逻辑关系的总体</b>」或「数据的组织形式」。只写"数据的存储方式"零分。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为"数据结构 = 数据类型"。</b>
  数据类型是编程语言的概念（int、float），数据结构讨论的是<b>关系 + 操作</b>。两者不是一回事。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 下列叙述中正确的是：A. 数据元素是数据的最小单位　B. 数据项是数据的基本单位　C. 数据结构是带有结构的各数据项的集合　D. 一些表面上很不相同的数据可以有相同的逻辑结构</summary>
    <div class="ex-body">
      <p><b>答案 D</b>。A、B 把两个概念说反了；C 应为「<b>数据元素</b>的集合」，不是数据项。</p>
      <p>D 为什么对？「学生表」和「图书表」内容完全不同，但<b>逻辑结构都是线性表</b>——这正是"逻辑结构独立于具体数据"的体现。</p>
      <p class="small muted">这是 2019-20 单选 1 原题，四个选项全是从教材概念里挑出来的"半对半错"句子。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 判断题：线性表的逻辑顺序与存储顺序总是一致的。</summary>
    <div class="ex-body">
      <p><b>错。</b>只有<b>顺序存储</b>时才一致；<b>链式存储</b>时逻辑上相邻的两个元素，物理地址可以隔得很远。</p>
      <p class="small muted">2016 春判断 2 原题。这类题的关键是意识到"线性表"只规定了逻辑关系，没规定存法。</p>
    </div>
  </details>
  <div class="quiz" data-q="s1-1-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>以下关于数据结构的说法，正确的是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>数据的存储结构与计算机无关</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>数据的逻辑结构分为顺序结构和链式结构</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>数据的逻辑结构分为线性结构和非线性结构</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>顺序存储的插入删除比链式存储更方便</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>A 说反了（存储结构才依赖计算机）；B 把存储结构的分类安到了逻辑结构上；D 说反了（顺序存储插删要移动大量元素）。C 正是 2018-19 判断 3 的考点。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">选 1「与计算机无关的是逻辑结构」+ 填 1「逻辑结构是指…」</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">选 1：数据元素 / 数据项 / 逻辑结构 四个选项辨析</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">判 3：逻辑结构分为线性结构和非线性结构</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016_2017"><span class="yr">2016-17</span><span class="qt">填 1 + 判 1（数据元素是数据的最小单位）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ---------------- 1.2 算法与五特性 ---------------- */
  "s1-2": {
    codes: {
      c1: {
        name: "algorithm_vs_program.c", hl: [4, 6], src: String.raw`/* 这是算法：满足有穷性（循环 n 次后一定停） */
int sumTo(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++) s += i;
    return s;
}

/* 这不是算法：违背"有穷性"（n 有限但循环永不停止） */
void notAlgorithm(void) {
    int i = 0;
    while (1) { i++; }      /* 死循环 —— 程序可以这样，算法不行 */
}

/* 也不是算法：违背"确定性"（同样的输入可能给出不同结果） */
int notDeterministic(void) {
    return rand();          /* 结果不确定 */
}`
      },
      c2: {
        name: "five_features.c", hl: [3, 5], src: String.raw`/* 用求最大公约数检验五特性 */
int gcd(int m, int n)
{   /* 输入：m、n（有 0 个或多个输入都行，本例 2 个） */
    while (n != 0) {          /* 有穷性：每次 n 严格变小，必然终止 */
        int r = m % n;        /* 确定性：同样的 m、n 一定算出同样的 r */
        m = n;
        n = r;                /* 可行性：取模、赋值都是基本运算能实现的 */
    }
    return m;                 /* 输出：至少一个输出 */
}
/* 五特性：有穷性、确定性、可行性、输入、输出 —— 缺一不可 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：低频但零成本</h3>
  <div class="prose">
    <p>直接考的不多，但一旦考就是 1~2 分的白给题：</p>
    <ul>
      <li><b>2016-17 单 1</b>：算法的计算量的大小称为计算的（<b>复杂性</b>）</li>
      <li><b>2019-20 判 1</b>：算法的优劣与算法描述语言无关，与所用计算机有关（<b>错</b>，都无关）</li>
      <li>五特性本身：常作为选择题的干扰项出现（"算法必须有输入"是经典错误选项）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：菜谱 vs 做菜</h3>
  <div class="analogy">
    <span class="em">🍳</span>
    <div class="tx"><b>算法是菜谱，程序是做出来的那道菜。</b><br>
    同一份菜谱（算法），可以用中餐灶、电磁炉、柴火灶（不同语言/机器）做出来，味道（结果）应该一样。<br>
    菜谱必须<b>写得完</b>（有穷性）、<b>步骤不含糊</b>（确定性）、<b>家里做得到</b>（可行性）、
    <b>说清要什么食材</b>（输入，可以不要）、<b>最后得有菜上桌</b>（输出，必须有）。</div>
  </div>
  <div class="prose">
    <p>这张类比能直接解掉两个常见陷阱：</p>
    <ul>
      <li><b>「算法必须有输入」→ 错。</b>菜谱可以"用冰箱里现有的东西随便炒"，即 <b>0 个输入</b>也合法（比如"输出 1 到 100 的和"）。但<b>输出必须有</b>，否则做它干嘛。</li>
      <li><b>「程序 = 算法」→ 错。</b>程序可以永不终止（操作系统就是个死循环），<b>算法必须有穷</b>。</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：五特性 + 四条设计目标</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>特性</th><th>含义</th><th>反例（考法）</th></tr></thead>
    <tbody>
      <tr><td><b>有穷性</b></td><td>执行<b>有穷步</b>之后结束，每步都在有穷时间内完成</td><td>死循环 = 不是算法</td></tr>
      <tr><td><b>确定性</b></td><td>每条指令含义明确、无二义；同样输入必得同样输出</td><td>输出随机数、依赖未定义行为</td></tr>
      <tr><td><b>可行性</b></td><td>每步都能用基本运算执行有穷次实现</td><td>"求 π 的精确值"（无穷步）</td></tr>
      <tr><td><b>输入</b></td><td><b>0 个或多个</b></td><td>陷阱：说"必须有输入"是错的</td></tr>
      <tr><td><b>输出</b></td><td><b>1 个或多个</b>（必须有）</td><td>陷阱：说"可以没有输出"是错的</td></tr>
    </tbody>
  </table></div>
  <div class="prose">
    <h4>评价算法好坏的四个维度（不是"五特性"，别混）</h4>
    <ul>
      <li><b>正确性</b>：能得出正确结果（最基本）</li>
      <li><b>可读性</b>：别人看得懂</li>
      <li><b>健壮性</b>：输入非法数据时能合理处理，不崩</li>
      <li><b>高效性</b>：<b>时间复杂度 + 空间复杂度</b> ← 这就是填空题问的"两个方面"</li>
    </ul>
  </div>
  <div class="mnemonic"><b>口诀：</b>五特性「<b>有确可，入可零，出必有</b>」；四目标「<b>正可健高</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：判断"这是不是算法"</h3>
  <div class="sop">
    <div class="st">看<b>会不会停</b>：有没有明确的终止条件？没有 → 违背有穷性。</div>
    <div class="st">看<b>结果唯一吗</b>：同样的输入跑两次结果一样吗？不一样 → 违背确定性。</div>
    <div class="st">看<b>每步做不做得到</b>：有没有"求精确值""无限精度"这类做不到的操作？有 → 违背可行性。</div>
    <div class="st">看<b>有没有输出</b>：只算不输出 → 违背输出特性。<b>输入可以是 0 个，不算错。</b></div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：三段对照，一眼看出谁不是算法</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">中段那个死循环在操作系统里是正常的（事件循环），但作为"算法"它不合格——<b>有穷性是算法与程序的分界线</b>。</p></div>
  <div class="code-slot" data-code="c2"></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：「算法必须有输入」。</b>
  错。输入可以是 <b>0 个</b>（如"输出 1+2+…+100 的结果"），但<b>输出至少 1 个</b>。这两个字每年都换着考。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把「五特性」和「四个评价目标」混为一谈。</b>
  五特性是"算不算算法"，四目标是"算法好不好"。填空题问"算法分析的两个方面"答的是<b>时间复杂度与空间复杂度</b>（属于四目标里的高效性）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：认为「算法优劣与所用计算机有关」。</b>
  2019-20 判断 1 就考这句，答案是<b>错</b>——与语言、机器都无关，评价的是算法本身。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 下列关于算法的说法，错误的是：A. 算法必须有输出　B. 算法必须有输入　C. 算法必须在有穷步内结束　D. 算法的每一步必须确定无二义</summary>
    <div class="ex-body"><p><b>答案 B。</b>输入可以为 0 个，输出必须 ≥ 1 个。</p></div>
  </details>
  <details class="ex"><summary>例 2 ｜ 判断：算法的计算量大小称为计算的复杂性。</summary>
    <div class="ex-body">
      <p><b>对。</b>这是 2016-17 单选 1 的原句（答案"复杂性"）。它和"时间复杂度"是一回事的不同说法。</p>
    </div>
  </details>
  <div class="quiz" data-q="s1-2-q1" data-ans="D">
    <div class="q-head"><span class="qn">1</span><span>算法分析的目的是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>找出数据结构的合理性</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>研究算法中的输入和输出的关系</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>分析算法的易懂性和文档性</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>分析算法的效率以求改进</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>算法分析 = 估计算法所需的<b>时间与空间</b>资源，目的是判断优劣、指导改进。这正是"两个方面"那句话的另一种问法。</div>
  </div>
</section>
`
  },

  /* ---------------- 1.4 空间复杂度 ---------------- */
  "s1-4": {
    codes: {
      c1: {
        name: "space_o1.c", hl: [3, 4], src: String.raw`/* 空间 O(1)：只用了几个临时变量，与 n 无关 —— 叫"原地工作" */
void reverseArray(int a[], int n)
{
    for (int i = 0, j = n - 1; i < j; i++, j--) {   /* ★只有 i、j、t 三个变量 */
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }
}
/* 不管 n 是一万还是一亿，额外空间始终是这 3 个 int */`
      },
      c2: {
        name: "space_on.c", hl: [4], src: String.raw`/* 空间 O(n)：额外开了一个和 n 同规模的数组 —— 这叫"辅助空间" */
void mergeTwo(int a[], int b[], int c[], int n, int m)
{
    int *tmp = (int *)malloc(sizeof(int) * (n + m));   /* ★额外 n+m 个单元 */
    /* ……归并过程…… */
    free(tmp);
}
/* 归并排序就是典型：时间 O(n log n)，空间 O(n) —— 用空间换时间 */`
      },
      c3: {
        name: "space_recursion.c", hl: [3], src: String.raw`/* 递归的空间 = 递归深度 × 每帧大小，不要写成 O(1) */
int fact(int n)
{
    if (n <= 1) return 1;     /* ★每层调用占一帧，共 n 帧 → 空间 O(n) */
    return n * fact(n - 1);
}

/* 对照：二分查找递归版，深度 log₂n → 空间 O(log n)
   而它的循环版只用了 low/high/mid 三个变量 → 空间 O(1) */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：2 分填空 + 算法题最后一问</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 填 1</b>：算法分析的两个主要方面是 ______ 和空间复杂度（答：时间复杂度）</li>
      <li><b>2018-19 填 1</b>：算法分析的两个主要方面是时间复杂度和 ______（答：空间复杂度）</li>
      <li><b>算法大题第 4 问</b>：说明你所设计算法的时空复杂度（2~3 分）——这一问几乎每年都问</li>
    </ul>
    <p class="small muted">同一句话，正着问、反着问，两年各考一次。<b>这 2 分必须拿满。</b></p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：空间复杂度数的是「借来的桌子」</h3>
  <div class="analogy">
    <span class="em">🪑</span>
    <div class="tx"><b>你在教室整理一堆试卷。</b><br>
    如果<b>就在原桌上</b>把两堆试卷倒过来放——只借了一个"临时空位"（几个变量），这叫 <b>$O(1)$，原地工作</b>。<br>
    如果<b>另搬一张大桌子</b>，把 n 份试卷先摊到新桌上再收——借的空间随试卷数量增长，这叫 <b>$O(n)$ 辅助空间</b>。</div>
  </div>
  <div class="prose">
    <p><b>关键</b>：空间复杂度数的是「<b>额外</b>借的空间」，<b>不数输入数据本身占的那块</b>。
    输入数组 <code>a[n]</code> 是题目给的，不算你的开销；你为了排序新建的 <code>tmp[n]</code> 才算。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三种典型情况</h3>
  <div class="formula">
    <div class="lab">空间复杂度的定义</div>
    $$S(n) = O\big(g(n)\big)\quad\text{——只统计「除输入以外」的辅助空间}$$
    <div class="note">所以「就地逆置」「冒泡排序」「堆排序」都是 $O(1)$；「归并排序」「辅助数组去重」都是 $O(n)$。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>情形</th><th>空间</th><th>典型算法</th><th>怎么判断</th></tr></thead>
    <tbody>
      <tr><td>只用了若干个变量</td><td class="c">$O(1)$</td><td>就地逆置、冒泡、选择、堆排、快排（递归栈另算）</td><td>数一数循环里新开的变量个数，与 n 无关</td></tr>
      <tr><td>开了与 n 同规模的数组/链表</td><td class="c">$O(n)$</td><td>归并排序、辅助数组去重、建新表</td><td>找 <code>malloc(sizeof(T) * n)</code> 这类语句</td></tr>
      <tr><td>递归调用</td><td class="c">$O(\text{深度})$</td><td>阶乘 $O(n)$、二分 $O(\log n)$、快排平均 $O(\log n)$、最坏 $O(n)$</td><td><b>递归深度 × 每帧大小</b></td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">常见复杂度对照（时间与空间一起记）</div>
    <p style="margin:6px 0;font-size:13.8px">
    排序：插入/冒泡/选择/希尔/堆 → 时间见总表，<b>空间全是 $O(1)$</b>（堆排也是！）<br>
    归并 → 时间 $O(n\log n)$，<b>空间 $O(n)$</b>（唯一一个要大空间的）<br>
    快排 → 时间平均 $O(n\log n)$，<b>空间 $O(\log n)$（递归栈）</b>
    </p>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>归并费空间，其余都就地</b>；快排看栈深，log 到 n」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：三步写出空间复杂度</h3>
  <div class="sop">
    <div class="st"><b>划掉输入：</b>题目给的数组、链表本身不算，只看你<b>新申请</b>的。</div>
    <div class="st"><b>数新申请：</b>有没有 <code>malloc/new</code>？申请了几个？是不是与 n 有关？</div>
    <div class="st"><b>看递归：</b>有递归就加上「深度 × 每帧」。<b>纯循环的算法一般就是 $O(1)$。</b></div>
  </div>
  <div class="prose">
    <p><b>答题模板（直接背，2 分到手）</b>：</p>
  </div>
  <div class="formula">
    <div class="lab">算法题第 4 问的标准句式</div>
    <p style="margin:6px 0;font-size:13.8px">
    「该算法对长度为 $m$ 的链表进行<b>一趟扫描</b>，时间复杂度为 $O(m)$；<br>
    仅使用了<b>常数个</b>指针变量（或：申请了大小为 $n+1$ 的辅助数组），空间复杂度为 $O(1)$（或 $O(n)$）。」
    </p>
    <div class="note">2019-20 / 2020-21 官方答案就是这么写的，阅卷按"时间一句 + 空间一句"给分。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：三种空间的实拍对比</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">① 就地逆置：<b>$O(1)$</b>。这是第 2 章单链表逆置的空间分析原型。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">② 归并：<b>$O(n)$</b>。<b>「用空间换时间」</b>这个词就是从这来的。</p></div>
  <div class="code-slot" data-code="c3"></div>
  <div class="prose"><p class="small">③ 递归：很多人写代码时忘了这一项，把 $O(n)$ 说成 $O(1)$，白白丢分。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把输入数组算进空间复杂度。</b>
  「对数组 a[n] 排序，空间复杂度是多少？」若只是原地排序，答案是 <b>$O(1)$</b>，不是 $O(n)$——<b>a 是题目给的，不是算法借的。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：忽略递归栈。</b>
  归并排序的递归版空间是 $O(n)$（辅助数组）+ $O(\log n)$（栈），取大的仍是 $O(n)$；
  但快排的 $O(\log n)$ 完全来自栈，漏掉就错了。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为"空间复杂度小"一定更好。</b>
  哈希表用 $O(n)$ 空间换来 $O(1)$ 查找；辅助数组去重也是空间换时间。<b>考试问"能不能更高效"，往往就是暗示你用空间换时间。</b>
  2019-20 算法题的标准答案第一句就是「可以考虑用空间换时间的方法」。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 单链表原地逆置的时间与空间复杂度分别是？</summary>
    <div class="ex-body">
      <p><b>时间 $O(n)$，空间 $O(1)$。</b></p>
      <p>时间：每个结点访问一次。空间：只用了 <code>p</code>、<code>q</code> 两个指针，与 n 无关。</p>
      <p class="small muted">注意别写成 $O(n)$ 空间——<b>没有任何新结点被申请</b>，只是把 next 箭头反了个方向。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 顺序表删除所有值为 x 的元素（要求空间 $O(1)$），怎么做？</summary>
    <div class="ex-body">
      <p>用「<b>双指针覆盖法</b>」：<code>k</code> 记录保留元素个数，遍历时把不等于 x 的元素往前挪到 <code>a[k++]</code>，最后 <code>length = k</code>。</p>
      <p>时间 $O(n)$（一趟），空间 $O(1)$（只用 k）。<b>这比"发现一个就整体前移"的 $O(n^2)$ 写法好得多</b>，也是算法题常见加分点。</p>
    </div>
  </details>
  <div class="quiz" data-q="s1-4-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>对 n 个元素进行归并排序，其空间复杂度为（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>$O(1)$</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>$O(n)$</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>$O(\log n)$</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>$O(n\log n)$</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>归并需要一个与原数组等长的辅助数组来暂存合并结果，故为 $O(n)$。<b>这是八大排序里唯一空间不是 $O(1)$ 的（基数排序另算 $O(n+r)$）。</b></div>
  </div>
</section>
`
  }

});
