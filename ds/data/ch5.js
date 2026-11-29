/* ============================================================
   data/ch5.js — 第 5 章 树和二叉树（全书第一大章）
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {

  /* ==================== 5.1 树的定义与术语 ==================== */
  "s5-1": {
    codes: {
      c1: {
        name: "tree_struct.c", hl: [5, 6], src: String.raw`/* 树的孩子兄弟表示法（又叫"二叉链表表示法"）：左孩子、右兄弟 */
typedef struct CSNode {
    ElemType          data;
    struct CSNode    *firstchild;    /* ★指向第一个孩子 */
    struct CSNode    *nextsibling;   /* ★指向下一个兄弟 */
} CSNode, *CSTree;

/* 为什么用它？因为"多叉"不好存，"二叉"好存 ——
   用"左孩子右兄弟"就能把任意一棵树变成一棵二叉树（见 5.7 节）。
   这也是教材说"最常用、最合理"的树的存储结构。 */

/* 另外两种：双亲表示法（每个结点存 parent 下标，找双亲 O(1)、找孩子 O(n)）
             孩子链表表示法（每个结点挂一条孩子链） */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>📌</i>考频雷达：术语本身不直接考，但所有计算题都靠它</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春 选 5 / 2018-19 判 6 / 2020-21 判 4</b>：树的定义边界（空树、二叉树是不是树的特例）</li>
      <li><b>2019-20 判 7 / 2020-21 判 7</b>：1025 个结点的树高度可能是 100（<b>对</b>）——考的就是"树可以退化成链"</li>
      <li><b>2019-20 选 10 / 2020-21 选 10</b>：度为 4 的树求叶子数（<b>82</b>）——用到"结点数 = 度之和 + 1"</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：家谱</h3>
  <div class="analogy">
    <span class="em">🌳</span>
    <div class="tx"><b>树就是一张家谱：一个老祖宗，往下分出若干支。</b><br>
    · <b>结点的度</b> = 这个人有几个孩子<br>
    · <b>树的度</b> = 全家族里孩子最多的那个人，有几个孩子<br>
    · <b>叶子</b> = 没有后代的人（终端结点）<br>
    · <b>层次</b> = 第几代（老祖宗是第 1 层）<br>
    · <b>高度（深度）</b> = 一共传了几代<br><br>
    <b>关键</b>：树是<b>递归定义</b>的——"一棵树由根和若干棵子树组成"，每棵子树又是一棵树。
    这句话正是后面所有递归算法的来源。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：术语表 + 一条万能公式</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>术语</th><th>定义</th><th>易错点</th></tr></thead>
    <tbody>
      <tr><td><b>结点的度</b></td><td>该结点拥有的<b>子树个数</b>（即孩子数）</td><td>叶子结点的度为 0</td></tr>
      <tr><td><b>树的度</b></td><td>树内各结点度的<b>最大值</b></td><td>不是"度之和"</td></tr>
      <tr><td><b>叶子（终端）</b></td><td>度为 0 的结点</td><td>—</td></tr>
      <tr><td><b>分支结点</b></td><td>度 &gt; 0 的结点（非终端）</td><td>—</td></tr>
      <tr><td><b>层次</b></td><td>根为第 <b>1</b> 层，往下递增</td><td>有的书从 0 开始，看题目约定</td></tr>
      <tr><td><b>树的高度（深度）</b></td><td>结点的<b>最大层次</b></td><td>只有一个结点时高度为 1</td></tr>
      <tr><td><b>路径长度</b></td><td>路径上<b>边的条数</b></td><td>不是结点数</td></tr>
      <tr><td><b>森林</b></td><td>m（m≥0）棵互不相交的树的集合</td><td>树删掉根就成了森林</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">树的万能公式（所有结点计算题的源头）</div>
    $$\text{结点总数} = \sum_{i}(\text{度为 } i \text{ 的结点数} \times i) + 1 \;=\; \text{所有结点的度之和} + 1$$
    <div class="note">为什么 +1？因为<b>除根以外，每个结点都恰好是某人的一个孩子</b>，而"孩子总数"就是"度之和"。
    所以：<b>结点数 = 孩子总数 + 根 = 度之和 + 1</b>。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>度之和加一，等于结点数</b>」—— 这一条能推出第 5.2 节的所有公式</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：数度、数层、数叶子</h3>
  <div class="sop">
    <div class="st"><b>画图或列表：</b>把每个结点的度写下来（孩子数）。</div>
    <div class="st"><b>分类计数：</b>n₀、n₁、n₂……分别有多少个。</div>
    <div class="st"><b>代入公式：</b>n = n₀+n₁+n₂+… = (0×n₀ + 1×n₁ + 2×n₂ + …) + 1。</div>
    <div class="st"><b>解方程求未知量</b>（通常求 n₀）。</div>
  </div>
  <div class="prose">
    <p><b>真题演算（2019-20 选 10）</b>：度 4 的树，20 个度 4、10 个度 3、1 个度 2、10 个度 1，求叶子。</p>
    <p>设叶子 n₀。总结点 N = n₀ + 10 + 1 + 10 + 20 = n₀ + 41；
    又 N = 度之和 + 1 = (0·n₀ + 1×10 + 2×1 + 3×10 + 4×20) + 1 = 10+2+30+80+1 = 123。</p>
    <p>所以 n₀ = 123 − 41 = <b>82</b> ✔</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：树的存储结构（重点看"孩子兄弟"）</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">三种存法各有用途：<b>双亲表示法</b>找父亲快（并查集用它）、<b>孩子链表</b>找孩子快、
  <b>孩子兄弟</b>最通用（能转成二叉树）。<b>教材点名"最常用最合理"的是孩子兄弟链表。</b></p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把"树的度"当成"度之和"。</b>
  树的度是<b>最大值</b>（比如"度为 4 的树"意思是没有结点的孩子超过 4 个）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为"高度一定 ≈ log n"。</b>
  树可以退化成一条链：1025 个结点的树<b>高度最大就是 1025</b>，所以"高度可能是 100"是对的。
  <b>2016-17 与 2019-20、2020-21 判断都考这句。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把二叉树当成树的特例。</b>
  二叉树<b>可以为空</b>、左右子树<b>严格有序</b>，这两点都不是普通树的性质。
  <b>2020-21 判断 4「二叉树是树的特例」答案是错。</b></div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 一棵树有 3 个度 3 的结点、2 个度 2 的结点、4 个度 1 的结点，叶子有几个？</summary>
    <div class="ex-body">
      <p>度之和 = 3×3 + 2×2 + 1×4 = 9+4+4 = 17 → 总结点 = 18。</p>
      <p>非叶结点 = 3+2+4 = 9 → 叶子 = 18 − 9 = <b>9</b> 个。</p>
      <p class="small muted">也可直接用 n₀ = 1 + Σ(度−1)×nᵢ = 1 + 2×3 + 1×2 + 0×4 = 9 ✔</p>
    </div>
  </details>
  <div class="quiz" data-q="s5-1-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>一棵有 n 个结点的树，其所有结点的度数之和为（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>n − 1</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>n</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>n + 1</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>2n − 1</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>除根外每个结点都是某人的孩子，孩子总数 = n−1 = 度之和。这是"度之和 + 1 = 结点数"的另一种问法。</div>
  </div>
</section>
`
  },

  /* ==================== 5.2 二叉树性质 ==================== */
  "s5-2": {
    codes: {
      c1: {
        name: "bi_props.c", hl: [4, 5], src: String.raw`/* 二叉树的五条性质，用代码"验算"比死记更牢 */
/* ① 第 i 层最多 2^(i-1) 个结点 */
int maxAtLevel(int i) { return 1 << (i - 1); }          /* 2 的 i-1 次方 */

/* ② 深度为 h 的二叉树最多 2^h - 1 个结点（满二叉树） */
int maxNodes(int h) { return (1 << h) - 1; }

/* ③ 叶子数 n0 = 度为2的结点数 n2 + 1  ← 最重要 */
/* 推导：结点数 n = n0+n1+n2；又 n = 边数+1 = (n1+2n2)+1
        两式相减：n0+n1+n2 = n1+2n2+1 ⇒ n0 = n2 + 1 */

/* ④ 完全二叉树 n 个结点，高度 h = ⌊log2 n⌋ + 1 */
int heightOfComplete(int n) { int h = 0; while (n > 0) { n >>= 1; h++; } return h; }

/* ⑤ 完全二叉树叶子数 = ⌈n/2⌉（向上取整） */
int leavesOfComplete(int n) { return (n + 1) / 2; }`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：5 套全中，判断/选择必考</h3>
  <div class="prose">
    <ul>
      <li><b>2016-17 选 5</b>：10 个度 2、5 个度 1 → 度 0 的结点有（<b>11</b>）个</li>
      <li><b>2016-17 填 7</b>：50 个叶子 → 总结点至少（<b>99</b>）</li>
      <li><b>2019-20 判 6</b>：3 个结点可构造 6 种不同二叉树（<b>错</b>，是 5 种）</li>
      <li><b>2019-20 选 10 / 2020-21 选 10</b>：度 4 的树求叶子（<b>82</b>）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：为什么 n₀ = n₂ + 1？</h3>
  <div class="analogy">
    <span class="em">👨‍👩‍👧</span>
    <div class="tx"><b>把每个"度为 2 的结点"想成一个生了两个孩子的家长。</b><br>
    每生两个孩子，就多出 2 个结点，但"叶子"只增加了 <b>1 个净额</b>——因为家长自己从叶子变成了分支结点。<br><br>
    更严谨的看法：<b>每个度为 2 的结点"消耗"1 个叶子位、产出 2 个孩子</b>，净增 1 个叶子。
    从最初的 1 个叶子（只有根）开始，每来一个 n₂，叶子就 +1 → <b>n₀ = n₂ + 1</b>。</div>
  </div>
  <div class="prose"><p>这条性质<b>与 n₁ 无关</b>：度为 1 的结点只是"把叶子往上挪了一层"，不改变叶子总数。</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：五条性质（必背）</h3>
  <div class="formula">
    <div class="lab">二叉树五条性质</div>
    <p style="margin:6px 0;font-size:14px">
    ① 第 $i$ 层最多 $2^{i-1}$ 个结点<br>
    ② 深度为 $h$ 的二叉树最多 $2^{h}-1$ 个结点（即"满二叉树"）<br>
    ③ <b>$n_0 = n_2 + 1$</b>（叶子数 = 度 2 结点数 + 1）<br>
    ④ 完全二叉树 $n$ 个结点，高度 $h=\lfloor\log_2 n\rfloor+1$<br>
    ⑤ 完全二叉树叶子数 $=\lceil n/2\rceil$
    </p>
    <div class="note">③ 是<b>唯一一条"任何二叉树都成立"的关系式</b>，也是所有结点计算题的核心方程。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>题目给的条件</th><th>怎么算</th></tr></thead>
    <tbody>
      <tr><td>给 n₀，求总结点<b>最少</b></td><td>最少时没有度为 1 的结点 → $n = n_0 + n_2 = 2n_0 - 1$</td></tr>
      <tr><td>给 n₂ 和 n₁，求 n₀</td><td>直接 $n_0 = n_2+1$（与 n₁ 无关）</td></tr>
      <tr><td>给总结点 n，求叶子</td><td>若为完全二叉树：$\lceil n/2\rceil$；一般二叉树无法确定</td></tr>
      <tr><td>给高度 h，求最多/最少结点</td><td>最多 $2^h-1$；最少 $h$（退化成链）</td></tr>
      <tr><td>度为 $m$ 的树，给各类结点数</td><td>用 $n=\sum i\cdot n_i+1$ 解方程</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>零等于二加一</b>」（n₀ = n₂ + 1）；「<b>满树二的 h 次减一</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：结点计算题三步</h3>
  <div class="sop">
    <div class="st"><b>设未知数：</b>通常是 n₀（叶子），其他按题目给的写。</div>
    <div class="st"><b>列两个式子：</b>① 结点总数 n = n₀+n₁+n₂+…　② n = 度之和 + 1。</div>
    <div class="st"><b>相减消元</b>，求出未知量。<b>不要试图背结论，每次现推 20 秒。</b></div>
  </div>
  <div class="prose">
    <p><b>真题演算（2016-17 选 5）</b>：二叉树有 10 个度 2、5 个度 1，求度 0 的个数。</p>
    <p>直接套 n₀ = n₂ + 1 = 10 + 1 = <b>11</b>。度 1 的个数是干扰项，用不上。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：五条性质的"验算器"</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">把这段跑一遍，输入几个 n 看看叶子数、高度，比背公式直观。
  注意 <code>1 &lt;&lt; (i-1)</code> 就是 $2^{i-1}$，位运算比 pow 快也准。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为 n₀ = n₂ + 1 只对完全二叉树成立。</b>
  它对<b>任何非空二叉树</b>都成立（推导只用了"每个结点最多两个孩子"）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：求"最少结点"时忘了可以没有度为 1 的结点。</b>
  50 个叶子 → 最少 99 个结点（49 个度 2 + 50 个叶子），<b>不是 100</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：3 个结点能构造几种二叉树？</b>
  <b>5 种</b>（卡特兰数 $C_3=5$），不是 6 种。<b>2019-20 判断 6 就考这个数字。</b></div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 一棵二叉树有 50 个叶子结点，则其总结点数至少是多少？</summary>
    <div class="ex-body">
      <p>n₀ = 50 ⇒ n₂ = 49。要让总结点最少，就让 n₁ = 0。</p>
      <p>n = n₀ + n₂ = 50 + 49 = <b>99</b> ✔（2016-17 填空 7）</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 深度为 8 的二叉树最多有多少个结点？若它是完全二叉树，至少有多少个结点？</summary>
    <div class="ex-body">
      <p>最多 = 满二叉树 = $2^8-1$ = <b>255</b>。</p>
      <p>最少 = 前 7 层满 + 第 8 层 1 个 = 127 + 1 = <b>128</b>。</p>
    </div>
  </details>
  <div class="quiz" data-q="s5-2-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>一棵二叉树有 10 个度为 2 的结点、5 个度为 1 的结点，则叶子结点的个数是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>9</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>11</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>15</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>不确定</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>n₀ = n₂ + 1 = 11。度为 1 的结点数是干扰项（2016-17 单选 5 原题，很多人选了 9 或 15）。</div>
  </div>
</section>
`
  },

  /* ==================== 5.3 完全二叉树 ==================== */
  "s5-3": {
    codes: {
      c1: {
        name: "complete.c", hl: [4, 6], src: String.raw`/* 完全二叉树按层序编号（从 1 开始），则有三个"下标公式" */
/* 编号为 i 的结点： */
/*   左孩子 = 2i        （若 2i <= n 则存在） */
/*   右孩子 = 2i + 1    （若 2i+1 <= n 则存在） */
/*   双亲   = ⌊i/2⌋     （i > 1 时存在） */

bool isLeaf(int i, int n) { return i > n / 2; }   /* ★叶子：i > ⌊n/2⌋ */
bool hasLeft(int i, int n) { return 2 * i <= n; }
bool hasRight(int i, int n) { return 2 * i + 1 <= n; }

/* 例：n=100 的完全二叉树，第 60 个结点有没有孩子？
   ⌊100/2⌋ = 50，而 60 > 50 ⇒ 它是叶子，度为 0（2016 春选 10 的原题） */

/* 顺序存储：数组下标 0 号单元不用，1 号存根 —— 这样公式最干净 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：5 套考了 5 次，是最"稳定"的考点</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春 选 10</b>：100 个结点的完全二叉树，第 60 个结点的度是（<b>0</b>）</li>
      <li><b>2018-19 选 7</b>：1001 个结点的完全二叉树，叶子有（<b>501</b>）个</li>
      <li><b>2019-20 选 9</b>：第 6 层有 8 个叶子，结点最多（<b>111</b>）个</li>
      <li><b>2016-17 填 6 / 2018-19 填 5</b>：高度 8 / 5 的完全二叉树至少（<b>64 / 8</b>）个叶子</li>
      <li><b>2019-20 填 6</b>：高度 6 的完全二叉树至多（<b>32</b>）个叶子</li>
      <li><b>2016 春 填 4</b>：49 个结点的完全二叉树，叶子（<b>25</b>）、度 2（<b>24</b>）、只有左孩子（<b>1</b>）、只有右孩子（<b>0</b>）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：从上到下、从左到右"填格子"</h3>
  <div class="analogy">
    <span class="em">🧱</span>
    <div class="tx"><b>完全二叉树 = 一层一层往里填座位，每层从左往右填满才开下一层。</b><br>
    · 所以<b>只有最后一层可能没填满</b>，而且缺的一定是<b>右边</b>。<br>
    · 正因为"填得这么整齐"，它的结点<b>可以用数组下标算亲属关系</b>：
    第 i 个的左孩子一定是第 2i 个，父亲一定是第 ⌊i/2⌋ 个。<br><br>
    <b>这就是堆排序能用数组实现的原因</b>（第 8 章）。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：编号公式 + 三组"极值"结论</h3>
  <div class="formula">
    <div class="lab">完全二叉树的编号关系（1-based）</div>
    $$\text{左孩子}=2i,\qquad \text{右孩子}=2i+1,\qquad \text{双亲}=\Big\lfloor \frac{i}{2}\Big\rfloor$$
    <div class="note">判叶子最快的一句话：<b>编号 i &gt; ⌊n/2⌋ 的结点全是叶子</b>。因为前 ⌊n/2⌋ 个结点才有孩子。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>题目问</th><th>结论</th><th>怎么来的</th></tr></thead>
    <tbody>
      <tr><td>n 个结点的完全二叉树，叶子数</td><td class="c">$\lceil n/2\rceil$</td><td>n 为偶数取 n/2，奇数取 (n+1)/2</td></tr>
      <tr><td>高度 h 的完全二叉树，<b>最少</b>叶子</td><td class="c">$2^{h-2}$</td><td>前 h-1 层满、第 h 层只有 1 个结点</td></tr>
      <tr><td>高度 h 的完全二叉树，<b>最多</b>叶子</td><td class="c">$2^{h-1}$</td><td>满二叉树时，最后一层全是叶子</td></tr>
      <tr><td>n 个结点的完全二叉树，高度</td><td class="c">$\lfloor\log_2 n\rfloor+1$</td><td>$2^{h-1}\le n<2^h$</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>最少叶子「<b>二的 h 减二次</b>」、最多叶子「<b>二的 h 减一次</b>」—— 差一层就是差一倍</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：三种题型各一句话</h3>
  <div class="sop">
    <div class="st"><b>问"某结点的度"：</b>算 ⌊n/2⌋，比它大就是叶子（度 0）；等于它就是"只有左孩子"（度 1）；小于它就是度 2。</div>
    <div class="st"><b>问"叶子数"：</b>⌈n/2⌉，直接算。</div>
    <div class="st"><b>问"高度 h 的极值叶子"：</b>最少 $2^{h-2}$、最多 $2^{h-1}$。</div>
    <div class="st"><b>问"第 k 层有 x 个叶子，求结点最多"：</b>先补满前 k 层，再算这层有多少个"有孩子"的，往下一层铺。</div>
  </div>
  <div class="prose">
    <p><b>难题演算（2019-20 选 9）</b>：第 6 层有 8 个叶子，求结点最多。</p>
    <p>第 6 层共 $2^5=32$ 个位置；8 个是叶子 ⇒ 其余 <b>24 个有孩子</b> ⇒ 第 7 层有 48 个结点（每个有孩子的至少 1 个左孩子，求"最多"就都按有左孩子算）。</p>
    <p>总数 = 1+2+4+8+16+32+48 = <b>111</b> ✔</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：三个下标公式 + 判叶子</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small"><code>i &gt; n/2</code> 这个判叶子条件，在第 8 章"堆排序建堆从 ⌊n/2⌋ 开始"会再出现一次——
  <b>因为 ⌊n/2⌋ 之后的结点都是叶子，不需要"向下筛选"。</b>两处是同一个知识。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把"完全二叉树"和"满二叉树"混了。</b>
  <b>满</b>：每层都满（结点数 $2^h-1$）；<b>完全</b>：只有最后一层可以不满，且靠左对齐。
  <b>满一定完全，完全不一定满。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：叶子数公式记成 ⌊n/2⌋。</b>
  应为 <b>⌈n/2⌉</b>。n=49 时 ⌈24.5⌉ = <b>25</b>（2016 春填空 4 的答案），写成 24 就错了。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把"最少叶子"算成 $2^{h-1}$。</b>
  高度 8 的完全二叉树<b>最少</b>叶子是 $2^6=64$（不是 128）。128 是"最多"。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：数组从 0 开始存却用 2i 公式。</b>
  0-based 时公式变成：左孩子 $2i+1$、右 $2i+2$、双亲 $\lfloor(i-1)/2\rfloor$。<b>看清题目约定。</b></div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 49 个结点的完全二叉树：叶子几个？度为 2 的几个？只有左孩子的几个？只有右孩子的几个？</summary>
    <div class="ex-body">
      <p>叶子 = ⌈49/2⌉ = <b>25</b>。</p>
      <p>度为 2：n₂ = n₀ − 1 = <b>24</b>。</p>
      <p>只有左孩子：⌊n/2⌋ = 24 号结点是最后一个"有孩子"的，它只有左孩子（第 48 个），<b>所以是 1 个</b>。</p>
      <p>只有右孩子：<b>0 个</b>（完全二叉树不允许"有右无左"）。</p>
      <p class="small muted">2016 春填空 4 的四个空，答案依次是 25、24、1、0。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 1001 个结点的完全二叉树，叶子有多少个？</summary>
    <div class="ex-body">
      <p>⌈1001/2⌉ = <b>501</b>。（2018-19 单选 7）</p>
      <p class="small muted">也可以用 n₀ = n₂+1 且 n = n₀+n₂ 推：1001 = 2n₀−1 ⇒ n₀ = 501。</p>
    </div>
  </details>
  <div class="quiz" data-q="s5-3-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>若某完全二叉树的结点个数为 100，则第 60 个结点的度为（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>0</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>1</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>2</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>不确定</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>⌊100/2⌋ = 50，编号 &gt; 50 的结点都没有孩子 ⇒ 第 60 个是<b>叶子，度为 0</b>。
    <b>答案 A</b>。（2016 春单选 10 原题；选项顺序不同，请注意你卷面上的字母。）</div>
  </div>
</section>
`
  },

  /* ==================== 5.4 四种遍历 ==================== */
  "s5-4": {
    codes: {
      c1: {
        name: "traverse.c", hl: [3, 5, 7], src: String.raw`/* 三种递归遍历：代码完全一样，只有 visit 的位置不同 */
void PreOrder(BiTree T)  { if (T) { visit(T); PreOrder(T->lchild);  PreOrder(T->rchild);  } }  /* 根左右 */
void InOrder(BiTree T)   { if (T) { InOrder(T->lchild);  visit(T);  InOrder(T->rchild);  } }  /* 左根右 */
void PostOrder(BiTree T) { if (T) { PostOrder(T->lchild); PostOrder(T->rchild); visit(T); } }  /* 左右根 */

/* 记忆法：visit 在"第几个位置"就是第几种序 ——
   前序：visit 第一个；中序：visit 中间；后序：visit 最后 */

/* 层序遍历：必须借助队列，一层一层来 */
void LevelOrder(BiTree T)
{
    Queue Q; InitQueue(Q);
    if (T != NULL) EnQueue(Q, T);
    while (!QueueEmpty(Q)) {
        BiTree p; DeQueue(Q, p);
        visit(p);                              /* ★出队就访问 */
        if (p->lchild) EnQueue(Q, p->lchild);  /* ★左孩子入队 */
        if (p->rchild) EnQueue(Q, p->rchild);  /* ★右孩子入队 */
    }
}`
      },
      c2: {
        name: "inorder_stack.c", hl: [5, 7], src: String.raw`/* 中序遍历的非递归写法：用栈模拟递归 */
void InOrder2(BiTree T)
{
    Stack S; InitStack(S);
    BiTree p = T;
    while (p != NULL || !StackEmpty(S)) {
        if (p != NULL) { Push(S, p); p = p->lchild; }   /* ★一路向左，沿途压栈 */
        else {
            Pop(S, p);  visit(p);                      /* ★弹出即访问（左子树已走完） */
            p = p->rchild;                             /* 转向右子树 */
        }
    }
}
/* 前序非递归：入栈前访问；后序最难，需要双栈或记录上一个访问的结点 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：每年必有，最少 9 分</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春 计算 2（9 分）</b>：写出一棵二叉树的先序、中序、后序序列</li>
      <li><b>2018-19 综合 4（10 分）</b>：由先序+中序画树，再转森林</li>
      <li><b>2020-21 综合 3（10 分）</b>：给残缺的三序，补全并画树</li>
      <li><b>2018-19 判 6 / 2020-21 选 9</b>：遍历序列的性质、线索树</li>
    </ul>
    <p class="small muted">这一节是所有"树的大题"的地基。<b>遍历写不出来，后面的还原、线索、哈夫曼全部无从下手。</b></p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：绕树走一圈，什么时候"打卡"决定顺序</h3>
  <div class="analogy">
    <span class="em">🚶</span>
    <div class="tx"><b>想象你沿树的轮廓逆时针走一圈，每个结点有"左边""下边""右边"三个打卡点。</b><br>
    · <b>先序</b>：第一次经过结点（左边）就打卡 → <b>根左右</b><br>
    · <b>中序</b>：从左子树回来、准备进右子树时（下边）打卡 → <b>左根右</b><br>
    · <b>后序</b>：右子树也走完、要离开时（右边）打卡 → <b>左右根</b><br><br>
    <b>同一个走法，三个打卡时机 = 三种遍历。</b>这就是为什么代码只差一行。</div>
  </div>
  <div class="prose">
    <p><b>层序</b>不一样：它是"从上到下、从左到右"逐层扫描，<b>靠队列</b>实现（先进先出保证顺序）。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：四种遍历与两条"必然规律"</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>遍历</th><th>顺序</th><th>第一个访问</th><th>最后一个访问</th><th>靠什么实现</th></tr></thead>
    <tbody>
      <tr><td><b>先序</b> PreOrder</td><td>根 → 左 → 右</td><td><b>根</b></td><td>最右下的结点</td><td>递归 / 栈</td></tr>
      <tr><td><b>中序</b> InOrder</td><td>左 → 根 → 右</td><td>最左下的结点</td><td>最右下的结点</td><td>递归 / 栈</td></tr>
      <tr><td><b>后序</b> PostOrder</td><td>左 → 右 → 根</td><td>最左下的结点</td><td><b>根</b></td><td>递归 / 双栈</td></tr>
      <tr><td><b>层序</b> LevelOrder</td><td>逐层、从左到右</td><td><b>根</b></td><td>最右下</td><td><b>队列</b></td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">两条必须记住的规律</div>
    <p style="margin:6px 0;font-size:14px">
    ① <b>先序的第一个 = 后序的最后一个 = 根</b>（这两个序列"夹"住了根）<br>
    ② 若<b>先序与中序相同</b> ⇒ 所有结点都<b>没有左孩子</b>；若<b>后序与中序相同</b> ⇒ 都<b>没有右孩子</b>
    </p>
    <div class="note">② 的推导：先序"根左右"= 中序"左根右"，只有当"左"为空时两者才相同。
    <b>2018-19 判断 6「先序与中序序列一定不相同」答案是错</b>——单支树就会相同。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>先序根在前，后序根在后，中序根在中间；层序靠队列</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：写字序列的"三遍法"</h3>
  <div class="sop">
    <div class="st"><b>先标出根</b>，然后<b>用笔把树分成"根 / 左子树 / 右子树"三块</b>（画虚线）。</div>
    <div class="st"><b>按顺序写三块</b>：先序写「根、左、右」，中序写「左、根、右」，后序写「左、右、根」。</div>
    <div class="st"><b>对每一块递归重复</b>——但不用真递归，直接在纸上从左往右"扫"一遍即可。</div>
    <div class="st"><b>层序单独处理</b>：一行一行写，每行从左到右。</div>
  </div>
  <div class="prose">
    <p><b>真题演算（2016 春计算 2）</b>：树的先序是 ABDGCEF，答案给的中序 DGBAECF、后序 GDBEFCA。</p>
    <p>用它反推结构：根 A；左子树 {B,D,G}，右子树 {C,E,F,B?}… 你可以用 5.5 节的还原法验证，
    还可以去「实验室 → 二叉树」输入这两个序列让程序画出来对照。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：三个递归 + 一个队列 + 一个栈</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small"><b>这三种遍历的代码必须能默写</b>——大纲里"编程题可能考树（递归）"就指望这三段。
  注意 <code>if (T)</code> 是出口，也是"空树"的保护。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">非递归版是"递归转栈"的直接应用：<b>一路向左压栈，弹出来就访问，再转向右子树</b>。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把中序写成"根左右"。</b>
  中序是<b>左根右</b>——名字里的"中"指<b>根在中间</b>，不是"从中间开始"。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：层序遍历用栈。</b>
  层序必须用<b>队列</b>（先进先出）。用栈会变成"深度优先"的变形，顺序全乱。
  这也解释了 2016 春选 8：邻接表 BFS 用队列。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为"先序+后序"能唯一确定二叉树。</b>
  <b>不能</b>。例如先序 AB、后序 BA，无法判断 B 是左孩子还是右孩子。<b>必须有中序。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：写序列时漏掉叶子或重复写。</b>
  自检方法：<b>三个序列的字符个数必须都等于结点数</b>，且字符集合完全相同。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 二叉树：A 的左孩子 B、右孩子 C；B 的左孩子 D、右孩子 E；E 的右孩子 G；C 的右孩子 F。写出四种遍历。</summary>
    <div class="ex-body">
      <p>先序（根左右）：<b>A B D E G C F</b></p>
      <p>中序（左根右）：<b>D B E G A C F</b>　<span class="small muted">（注意 G 在 E 之后、A 之前；F 在 C 之前）</span></p>
      <p>后序（左右根）：<b>D G E B F C A</b></p>
      <p>层序：<b>A B C D E F G</b></p>
      <p class="small muted">这棵树就是「实验室 → 二叉树」里预置的那棵，可以点「播放」对照顺序。
      自检：三个序列都含 7 个字母，且集合相同。</p>
    </div>
  </details>
  <div class="quiz" data-q="s5-4-q1" data-ans="D">
    <div class="q-head"><span class="qn">1</span><span>实现二叉树<b>层序</b>遍历时，通常借助（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>栈</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>递归</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>数组</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>队列</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>层序要"先进先出"（先入队的先访问、它的孩子后入队），所以用队列。用栈会变成深度优先。</div>
  </div>
</section>
`
  },

  /* ==================== 5.5 由遍历序列还原 ==================== */
  "s5-5": {
    codes: {
      c1: {
        name: "build_tree.c", hl: [4, 5], src: String.raw`/* 由【先序 + 中序】还原二叉树 */
BiTree Build(char pre[], char in[], int ps, int pe, int is, int ie)
{
    if (ps > pe) return NULL;                  /* ★出口：区间为空 */
    char root = pre[ps];                       /* ★先序第一个是根 */
    int k = is;
    while (in[k] != root) k++;                 /* ★在中序里找根的位置 */
    int leftLen = k - is;                      /* 左子树的结点个数 */
    BiTree T = (BiTree)malloc(sizeof(BTNode));
    T->data = root;
    T->lchild = Build(pre, in, ps + 1, ps + leftLen, is, k - 1);          /* 左子树 */
    T->rchild = Build(pre, in, ps + leftLen + 1, pe, k + 1, ie);          /* 右子树 */
    return T;
}
/* 【后序 + 中序】：根在后序的"最后一个"，其余完全一样
   【先序 + 后序】：不能唯一确定！因为分不清单孩子是左还是右 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：3 套出过大题，占 10 分</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 综合 4（10 分）</b>：先序 ABDFCEGH + 中序 BFDAGEHC → 画树 + 转森林</li>
      <li><b>2020-21 综合 3（10 分）</b>：给三条<b>都有残缺</b>的序列，互补还原 + 补全</li>
      <li><b>2016 春 计算 2（9 分）</b>：给树写三序（反向练习）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：先序给"谁是根"，中序给"左右怎么分"</h3>
  <div class="analogy">
    <span class="em">🔪</span>
    <div class="tx"><b>还原二叉树 = 反复做"切一刀"的动作。</b><br>
    · <b>先序</b>告诉你：这一段里<b>第一个</b>就是根（像切蛋糕时先看到最上面那颗樱桃）。<br>
    · <b>中序</b>告诉你：根在中间的位置，<b>左边全是左子树、右边全是右子树</b>（这就是那一刀）。<br>
    · 切完之后，对左右两段<b>各重复一次</b>——递归。<br><br>
    所以还原题就是"<b>找根 → 切两半 → 对每半重复</b>"，本质是同一个动作做 n 次。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：哪两种组合能还原？</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>组合</th><th>能否唯一确定</th><th>原因</th></tr></thead>
    <tbody>
      <tr><td><b>先序 + 中序</b></td><td class="badge-ok">能</td><td>先序定位根，中序分左右</td></tr>
      <tr><td><b>后序 + 中序</b></td><td class="badge-ok">能</td><td>后序最后一个定位根，中序分左右</td></tr>
      <tr><td><b>层序 + 中序</b></td><td class="badge-ok">能</td><td>层序第一个是根，中序分左右</td></tr>
      <tr><td><b>先序 + 后序</b></td><td class="badge-no">不能</td><td>分不清"只有一个孩子"时是左还是右</td></tr>
      <tr><td>先序 + 层序</td><td class="badge-no">不能</td><td>信息不足以定左右</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">还原的核心公式（区间划分）</div>
    <p style="margin:6px 0;font-size:13.6px">
    设根在中序里的位置是 $k$，中序区间 $[is, ie]$，先序区间 $[ps, pe]$。<br>
    左子树结点数 $L = k - is$。<br>
    左子树：先序 $[ps+1,\ ps+L]$，中序 $[is,\ k-1]$<br>
    右子树：先序 $[ps+L+1,\ pe]$，中序 $[k+1,\ ie]$
    </p>
    <div class="note">这四个区间是写代码时的全部内容。<b>手算时不需要它们，但写代码/看代码时必须对上。</b></div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>先序找根、中序切刀、左右递归</b>」—— 后序就把"第一个"换成"最后一个"</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：真题原题的完整还原</h3>
  <div class="sop">
    <div class="st"><b>先序第一个 = 根。</b>2018-19 题：先序 ABDFCEGH → 根是 <b>A</b>。</div>
    <div class="st"><b>在中序里找根，切两半。</b>中序 BFDAGEHC → A 在中间，左边 <b>BFD</b>（左子树 3 个），右边 <b>GEHC</b>（右子树 4 个）。</div>
    <div class="st"><b>对左子树重复：</b>先序对应 BDF，根是 <b>B</b>；中序 BFD 里 B 在最左 → 左空、右 FD；再对 FD：先序 D 在前 → 根 D，中序 FD 里 F 在 D 左 → <b>D 的左孩子是 F</b>。</div>
    <div class="st"><b>对右子树重复：</b>先序 CEGH，根是 <b>C</b>；中序 GEHC 里 C 在最右 → 左 GEH、右空；GEH 的先序 E 在前 → 根 E，中序 GEH 里 E 在中间 → 左 G、右 H。</div>
  </div>
  <div class="prose">
    <p><b>最终结构</b>：A( 左 B( 左空, 右 D( 左 F, 右空 ) ), 右 C( 左 E( 左 G, 右 H ), 右空 ) )</p>
    <p><b>验算后序</b>：F D B G H E C A = <b>FDBGHECA</b>。写出你画的树的后序，与这个对照，一致就说明画对了。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：递归还原（四个区间）</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small"><code>leftLen = k - is</code> 是整段代码的关键：<b>它把"中序里的长度"翻译成"先序里的长度"</b>。
  这两套区间能对上，代码就对了。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：用先序 + 后序去还原。</b>
  不唯一！例如先序 AB、后序 BA，B 既可能是左孩子也可能是右孩子。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：左右子树区间算错一位。</b>
  左子树先序是 $[ps+1,\ ps+L]$，<b>不是</b> $[ps+1,\ ps+L-1]$。差一位就会漏结点或越界。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：画完不复核。</b>
  一定要用"后序"或"层序"验算一遍——<b>这是 10 分大题唯一可靠的自检手段</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 先序 ABDFCEGH、中序 BFDAGEHC，求后序。</summary>
    <div class="ex-body">
      <p>按上面 SOP 还原后，后序 = <b>F D B G H E C A</b>（写作 FDBGHECA）。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 后序 DABEC、中序 DEBAC，求先序。</summary>
    <div class="ex-body">
      <p>后序最后是 C → 根 C。中序 DEBAC 里 C 在最右 → 左子树 {D,E,B,A}，右空。</p>
      <p>后序 DABE 里最后是 E → 左子树的根 E。中序 DEBA 里 E 在第 2 位 → E 的左是 D，右是 BA。</p>
      <p>BA 的后序是 AB → 根 B（后序最后），中序 BA 里 B 在右 → B 的左是 A。</p>
      <p>结构：C( 左 E( 左 D, 右 B( 左 A ) ) ) → 先序 = <b>C E D B A</b>。</p>
    </div>
  </details>
  <div class="quiz" data-q="s5-5-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>下列哪一组序列<b>不能</b>唯一确定一棵二叉树？（　　）</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>先序 + 中序</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>先序 + 后序</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>后序 + 中序</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>层序 + 中序</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>先序与后序都只能定"根"，无法区分"单孩子是左还是右"，所以不唯一。必须有<b>中序</b>来切左右。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">综合 4（10 分）：先序 ABDFCEGH + 中序 BFDAGEHC</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">综合 3（10 分）：残缺三序互补还原</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016spring"><span class="yr">2016春</span><span class="qt">计算 2（9 分）：给树写三序（反向练习）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 5.6 线索二叉树 ==================== */
  "s5-6": {
    codes: {
      c1: {
        name: "thread.c", hl: [5, 6, 12], src: String.raw`/* 线索二叉树：把"空指针域"利用起来，指向遍历的前驱/后继 */
typedef struct ThreadNode {
    ElemType data;
    struct ThreadNode *lchild, *rchild;
    int ltag, rtag;        /* ★0 = 指向孩子（Link），1 = 指向前驱/后继（Thread） */
} ThreadNode, *ThreadTree;

/* 中序线索化（核心三句） */
void InThread(ThreadTree &p, ThreadTree &pre)
{
    if (p != NULL) {
        InThread(p->lchild, pre);        /* 递归左子树 */
        if (p->lchild == NULL) {         /* ★左空 → 建前驱线索 */
            p->lchild = pre;  p->ltag = 1;
        }
        if (pre != NULL && pre->rchild == NULL) {  /* ★前驱的右空 → 建后继线索 */
            pre->rchild = p;  pre->rtag = 1;
        }
        pre = p;                         /* ★pre 跟上 */
        InThread(p->rchild, pre);        /* 递归右子树 */
    }
}
/* n 个结点的二叉树有 n+1 个空指针域，线索化正好把它们用满 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>📌</i>考频雷达：1 分选择题，但概念必须清楚</h3>
  <div class="prose">
    <ul>
      <li><b>2020-21 选 9</b>：线索二叉树中，结点 p 没有左子树的充要条件是（<b>p.ltag = 1</b>）</li>
      <li>复习提纲点名的考点：「已知一棵二叉树，求其先序线索二叉树、中序线索二叉树、后序线索二叉树」</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：把"空着的抽屉"贴上"上一站/下一站"的标签</h3>
  <div class="analogy">
    <span class="em">🧵</span>
    <div class="tx"><b>二叉树里有很多结点的孩子指针是空的（叶子的两个、单孩子的那个）。</b><br>
    这些空位扔着也是浪费——<b>不如写上"我在遍历序列里的前一个/后一个是谁"</b>。<br><br>
    但这样一来，"这个指针到底指孩子、还是指前驱？"就分不清了，<b>所以每个指针配一个标签位（ltag / rtag）</b>：<br>
    · <b>tag = 0</b>：正常指孩子（"<b>L</b>ink"）<br>
    · <b>tag = 1</b>：指前驱/后继（"<b>T</b>hread"线索）</div>
  </div>
  <div class="prose">
    <p><b>为什么值得做？</b>普通二叉树找"中序后继"要重新遍历，$O(n)$；线索化之后<b>直接顺着线索走，$O(1)$</b>。
    代价是多存两个 tag（通常各 1 bit）。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：tag 的含义 + 找后继</h3>
  <div class="formula">
    <div class="lab">两个标志位的含义（2020-21 选 9 的答案就在这）</div>
    <p style="margin:6px 0;font-size:14px">
    <b>ltag = 0</b>：lchild 指向<b>左孩子</b>；<b>ltag = 1</b>：lchild 指向<b>前驱</b><br>
    <b>rtag = 0</b>：rchild 指向<b>右孩子</b>；<b>rtag = 1</b>：rchild 指向<b>后继</b>
    </p>
    <div class="note">所以「p 没有左子树」⇔ <b>ltag == 1</b>。注意<b>不能</b>用 <code>p.lchild == NULL</code> 判断——
    线索化之后，原来空的指针已经被填上了前驱地址，<b>不再是 NULL</b>。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>要找</th><th>方法</th></tr></thead>
    <tbody>
      <tr><td><b>中序后继</b></td><td>若 <code>rtag==1</code> → 后继就是 <code>rchild</code>；否则后继是<b>右子树中最左下的结点</b></td></tr>
      <tr><td><b>中序前驱</b></td><td>若 <code>ltag==1</code> → 前驱就是 <code>lchild</code>；否则前驱是<b>左子树中最右下的结点</b></td></tr>
      <tr><td><b>先序后继</b></td><td>有左孩子则左孩子；否则有右孩子则右孩子；都没有则顺着线索</td></tr>
    </tbody>
  </table></div>
  <div class="prose">
    <h4>n 个结点为什么有 n+1 个空指针域？</h4>
    <p>每个结点有 2 个指针域，共 2n 个；非空指针域就是<b>边的条数 = n−1</b>；所以空指针域 = 2n − (n−1) = <b>n+1</b>。
    线索化正好把这 n+1 个空位全部利用。</p>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>零指孩子，一指线索</b>」；空指针域有 <b>n+1</b> 个</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：画中序线索树</h3>
  <div class="sop">
    <div class="st"><b>先写出中序序列</b>（左根右），这是"线索的走向"。</div>
    <div class="st"><b>逐个结点看：左指针空吗？</b>空 → 画虚线指向中序序列里的<b>前一个</b>结点，标 ltag=1。</div>
    <div class="st"><b>右指针空吗？</b>空 → 画虚线指向<b>后一个</b>结点，标 rtag=1。</div>
    <div class="st"><b>不空的指针画实线</b>，标 tag=0。首结点的前驱、末结点的后继指向 NULL。</div>
  </div>
  <div class="prose"><p class="small muted"><b>实线=孩子，虚线=线索</b>，这是答题纸上的标准画法，阅卷老师一眼就能看懂。</p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：中序线索化的三句</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">三句核心：<b>左空建前驱、前驱的右空建后继、pre 跟上</b>。这里的 <code>pre</code> 必须是<b>引用</b>（<code>&amp;pre</code>），
  否则递归回去 pre 就丢了——又是 0.3 节那个问题。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：用 <code>lchild == NULL</code> 判断"没有左子树"。</b>
  线索化后它可能存着前驱地址，<b>不是 NULL</b>。必须看 <b>ltag</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把 tag 的方向记反。</b>
  <b>tag=1 才是线索</b>（可以想成"1 根线"）；tag=0 是正常的孩子指针。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为线索树"不能遍历"。</b>
  恰恰相反，线索化的目的就是<b>不用栈、不用递归</b>也能遍历（空间 $O(1)$）。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 一棵有 10 个结点的二叉树，线索化后共有多少个线索（指向前驱/后继的指针）？</summary>
    <div class="ex-body">
      <p>空指针域有 n+1 = <b>11</b> 个，全部被线索占用，其中首结点的前驱与末结点的后继指向 NULL。</p>
      <p>所以严格意义上的"有效线索"可能略少，但<b>被线索化的指针域共 11 个</b>。</p>
    </div>
  </details>
  <div class="quiz" data-q="s5-6-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>线索二叉树中，结点 p 没有左子树的充要条件是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span><code>p.lchild == NULL</code></span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span><code>p.ltag == 1</code></span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span><code>p.ltag == 1 且 p.lchild == NULL</code></span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>以上都不对</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>ltag=1 就表示 lchild 域存的是前驱线索而非左孩子，因此"没有左子树"。
    <b>2020-21 单选 9 原题</b>；C 之所以错，是因为线索化后 lchild 已被填成前驱地址，通常不为 NULL。</div>
  </div>
</section>
`
  },

  /* ==================== 5.7 树、森林与二叉树转换 ==================== */
  "s5-7": {
    codes: {
      c1: {
        name: "tree2bitree.c", hl: [4, 5], src: String.raw`/* 树 → 二叉树：口诀"左孩子右兄弟"
   ① 每个结点，把它【第一个孩子】变成它的【左孩子】
   ② 把它【其余兄弟】依次挂在【右孩子链】上
   ③ 根结点没有兄弟，所以转换后【根没有右子树】 */

/* 二叉树 → 树：反过来
   ① 左孩子仍是孩子
   ② 右孩子链上的结点，都是"左孩子那个结点的兄弟"
*/

/* 森林 → 二叉树：
   ① 先把每棵树各自转成二叉树
   ② 再把各棵树的根，用"右孩子"串起来（第一棵树的根当总根） */

/* 重要结论（2020-21 填空 5）：
   森林 F 有 n 个非终端结点 → 转换后的二叉树 B 中，
   右指针域为空的结点有 n+1 个
   原因：每个非终端结点在 B 中都有一条"左孩子"边（它的第一个孩子），
        而最右边的那个孩子没有右兄弟，所以右指针为空；
        再加上整棵 B 的根（若它无右子树）→ 共 n+1 个 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：1 道填空 + 1 道判断，2 分</h3>
  <div class="prose">
    <ul>
      <li><b>2020-21 填 5</b>：森林 F 有 15 条边…（这是另一题）<b>本题</b>：F 有 n 个非终端结点 → B 中右指针域为空的结点有（<b>n+1</b>）个</li>
      <li><b>2018-19 判 7</b>：把一棵树转换为二叉树后，这棵二叉树的形态是唯一的（<b>对</b>）</li>
      <li><b>2018-19 填 8</b>：森林 15 条边、25 个顶点 → 包含（<b>10</b>）棵树</li>
      <li><b>2016 春 计算 6（6 分）</b>：把给定的树转换成二叉树</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：把"多叉"压成"二叉"</h3>
  <div class="analogy">
    <span class="em">🌲</span>
    <div class="tx"><b>树的孩子可以有 1 个、2 个、10 个，不好存；二叉树最多 2 个，好存。</b><br>
    于是有个天才想法：<b>让每个结点只保留两个指针，一个指向"我的第一个孩子"，一个指向"我的下一个弟弟"。</b><br><br>
    这样：<br>
    · 想知道我有几个孩子？<b>顺着"弟弟链"数</b>（左孩子的右链）<br>
    · 想知道我爹是谁？这个表示法做不到（要另外找）<br><br>
    <b>口诀"左孩子右兄弟"</b>就是这么来的。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三种转换 + 四个结论</h3>
  <div class="formula">
    <div class="lab">树的存储：孩子兄弟表示法</div>
    $$\text{firstchild} \to \text{第一个孩子},\qquad \text{nextsibling} \to \text{下一个兄弟}$$
    <div class="note">这正好对应二叉树的 <code>lchild</code> 与 <code>rchild</code> —— 所以<b>任何树都能唯一地转成一棵二叉树</b>（2018-19 判断 7 的答案）。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>转换</th><th>操作</th><th>结论</th></tr></thead>
    <tbody>
      <tr><td><b>树 → 二叉树</b></td><td>左孩子右兄弟</td><td>二叉树的<b>根一定没有右子树</b>；形态唯一</td></tr>
      <tr><td><b>二叉树 → 树</b></td><td>左孩子是孩子，右链是兄弟</td><td>若根有右子树，则它对应的是<b>森林</b>而不是单棵树</td></tr>
      <tr><td><b>森林 → 二叉树</b></td><td>各树先转二叉树，再把根用右链串起来</td><td>树的棵数 = 二叉树中"根 + 右链"上的结点数</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">两个"数数"结论（填空常考）</div>
    <p style="margin:6px 0;font-size:13.8px">
    ① <b>森林的树的棵数 = 顶点数 − 边数</b>（每棵树：n 个顶点 n−1 条边）<br>
    &nbsp;&nbsp;&nbsp;2018-19 填空 8：25 个顶点、15 条边 → 25−15 = <b>10</b> 棵树<br>
    ② <b>F 有 n 个非终端结点 → B 中右指针为空的结点 = n+1 个</b>
    </p>
    <div class="note">② 的直觉：每个非终端结点都有一个"最右边的孩子"，它的右指针必然为空；再加上 B 的根没有右子树，所以是 n+1。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>左孩子、右兄弟</b>」；「<b>树数 = 点减边</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：树转二叉树四步</h3>
  <div class="sop">
    <div class="st"><b>给每个结点"加线"</b>：把它与所有孩子连起来（保持原有的父子关系）。</div>
    <div class="st"><b>"断线"</b>：除了<b>第一个孩子</b>，与其他孩子的连线都断开。</div>
    <div class="st"><b>"转线"</b>：把断开的那些兄弟，改成横向相连（兄弟链）。</div>
    <div class="st"><b>整理</b>：把横向的兄弟链作为"右孩子"画下来，垂直的第一个孩子作为"左孩子"。</div>
  </div>
  <div class="prose"><p class="small muted">这是教材的"加线—断线—转线"三步法，和"左孩子右兄弟"是同一件事的两种说法。
  <b>画完检查：根结点一定没有右孩子。</b></p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：转换规则写成注释</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">这段注释请当作"答题模板"背：<b>三条转换规则 + 两个数数结论</b>，覆盖了所有相关真题。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：转完之后根有右孩子。</b>
  <b>单棵树</b>转成的二叉树，<b>根一定没有右子树</b>（根没有兄弟）。若画出了右孩子，说明你把森林当成树了。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把"森林的树数"算成顶点数减 1。</b>
  公式是 <b>顶点数 − 边数</b>（每棵树少一条边）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为转换"不唯一"。</b>
  给定树（或森林），转换结果<b>唯一</b>——2018-19 判断 7 就是考这句，答案是<b>对</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 森林有 25 个顶点、15 条边，共有几棵树？</summary>
    <div class="ex-body">
      <p>每棵树：顶点数 = 边数 + 1。设 k 棵树，则总顶点 = 总边数 + k ⇒ 25 = 15 + k ⇒ <b>k = 10</b> ✔（2018-19 填空 8）</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 森林 F 有 n 个非终端结点，转成二叉树 B 后，右指针域为空的结点有几个？</summary>
    <div class="ex-body">
      <p><b>n + 1 个</b>。（2020-21 填空 5）</p>
      <p>每个非终端结点的"最右孩子"没有右兄弟 → 右指针空，共 n 个；再加 B 的根（无右子树）→ n+1。</p>
    </div>
  </details>
  <div class="quiz" data-q="s5-7-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>将一棵树转换为二叉树后，该二叉树的（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>根结点有右子树</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>根结点一定有左、右子树</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>根结点没有右子树</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>形态不唯一</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>根没有兄弟，所以没有右孩子；转换结果唯一（2018-19 判断 7）。</div>
  </div>
</section>
`
  },

  /* ==================== 5.8 哈夫曼树与编码 ==================== */
  "s5-8": {
    codes: {
      c1: {
        name: "huffman_build.c", hl: [6, 7], src: String.raw`/* 哈夫曼树构造：每次取两个权值最小的树合并，新根权值为二者之和 */
/* n 个叶子 → 共 2n-1 个结点，且【没有度为 1 的结点】 */

typedef struct {
    int weight;
    int parent, lchild, rchild;   /* 静态三叉链表：用数组下标代替指针 */
} HTNode, *HuffmanTree;

void Select(HuffmanTree HT, int n, int &s1, int &s2)
{   /* 在 1..n 中找两个 parent==0 且权值最小的结点 */
    s1 = s2 = 0;
    for (int i = 1; i <= n; i++) {
        if (HT[i].parent != 0) continue;
        if (s1 == 0 || HT[i].weight < HT[s1].weight) { s2 = s1; s1 = i; }
        else if (s2 == 0 || HT[i].weight < HT[s2].weight) { s2 = i; }
    }
}

/* 构造完成后，从叶子往根走，左 0 右 1，得到每个字符的编码
   注意：哈夫曼树【不唯一】（左右可交换、同权值可换序），但【WPL 唯一】 */`
      },
      c2: {
        name: "wpl.c", hl: [5], src: String.raw`/* 计算 WPL 两种方法，结果一定相同 */
/* 方法一：Σ(叶子权值 × 该叶子的深度) */
int WPL1(int w[], int depth[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += w[i] * depth[i];
    return s;
}

/* 方法二：Σ(所有【非叶结点】的权值) —— 用来验算最快！ */
int WPL2(int internalWeights[], int cnt) {
    int s = 0;
    for (int i = 0; i < cnt; i++) s += internalWeights[i];
    return s;
}
/* 例：权值 4,5,6,8,10,14,15,20,23,35
   合并过程：9,14,19,28,34,43,62,78,140
   WPL = 9+14+19+28+34+43+62+78+140 = 427 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：5 套全中，10~15 分的大题</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春 计算 4（15 分）/ 2016-17 操作 3（15 分）</b>：频度 0.07,0.19,0.02,0.06,0.32,0.03,0.21,0.10 → 哈夫曼树 + 编码 + 等长码 + <b>WPL=2.61</b>（两套完全同题）</li>
      <li><b>2018-19 综合 2（10 分）</b>：8 字符权值 7,19,2,6,32,3,21,10 → 树 + 编码 + 等长码</li>
      <li><b>2019-20 综合 1（10 分）/ 2020-21 综合 1（10 分）</b>：A~K 共 10 个字符 → 树 + 编码</li>
    </ul>
    <p class="small muted"><b>这是全书最稳的 10 分。</b>题型五年不变，步骤固定，练 3 遍就能满分。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：让常用的字"走近路"</h3>
  <div class="analogy">
    <span class="em">🏷</span>
    <div class="tx"><b>给每个字符发一个"二进制门牌号"，要求不能有歧义（一个号码不能是另一个的前缀）。</b><br>
    最笨的办法：8 个字符各发 3 位（000~111），<b>不管用得多不多，一律 3 位</b>。<br><br>
    <b>哈夫曼的想法</b>：用得多的字符（如 e、空格）发<b>短码</b>（1~2 位），用得少的发<b>长码</b>。
    平均下来总长度更短——<b>这就是"最优前缀码"</b>。<br><br>
    怎么保证"短码"够用？<b>把常用的放在离根近的地方</b>，也就是用"每次合并最小的两个"来构建。</div>
  </div>
  <div class="prose">
    <p><b>WPL（带权路径长度）</b>衡量的就是"平均码长"：<b>权值越大、路径越短，WPL 越小</b>。哈夫曼树就是 WPL 最小的那棵。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三步构造 + 两个公式</h3>
  <div class="sop">
    <div class="st"><b>把所有权值写成一片"森林"</b>（每个权值是一棵单结点树）。</div>
    <div class="st"><b>反复取两个最小的</b>，合并成一棵新树，新根权值 = 两者之和，把新树放回森林。</div>
    <div class="st"><b>重复到只剩一棵树</b>，那就是哈夫曼树。<b>左 0 右 1</b>，从根到叶的路径就是编码。</div>
  </div>
  <div class="formula">
    <div class="lab">WPL 的两种算法（互为验算）</div>
    $$\text{WPL}=\sum_{i=1}^{n} w_i \times l_i \;=\; \sum_{\text{所有非叶结点}} \text{权值}$$
    <div class="note">第二种算法是<b>考场神器</b>：只要把每次合并产生的新权值加起来即可，不用去数每片叶子的深度。
    两种算法结果必须相同，<b>可以用来自查</b>。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>结论</th><th>内容</th><th>用途</th></tr></thead>
    <tbody>
      <tr><td>结点总数</td><td>$2n-1$（n 个叶子）</td><td>问"哈夫曼树有多少个结点"</td></tr>
      <tr><td>度为 1 的结点</td><td><b>0 个</b></td><td>判断题常考；也是 $n_0=n_2+1$ 的直接后果</td></tr>
      <tr><td>树是否唯一</td><td><b>不唯一</b>（左右可换、同权可换序）</td><td>但 <b>WPL 唯一</b>，编码长度分布也唯一</td></tr>
      <tr><td>编码性质</td><td><b>前缀码</b>（任一编码都不是另一个的前缀）</td><td>所以解码无歧义</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>两个最小先合并，左零右一得编码；WPL 等于非叶和</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：真题原题的完整演算</h3>
  <div class="sop">
    <div class="st"><b>先排序</b>：4,5,6,8,10,14,15,20,23,35（2019-20 的 A~K 权值）。</div>
    <div class="st"><b>逐次合并，把新权值抄在右边</b>：4+5=9；6+8=14；9+10=19；14+14=28；15+19=34；20+23=43；28+34=62；35+43=78；62+78=140。</div>
    <div class="st"><b>WPL = 所有新生成的权值之和</b>：9+14+19+28+34+43+62+78+140 = <b>427</b>。</div>
    <div class="st"><b>画树并标 0/1</b>，从根走到每个叶子，读出编码。</div>
  </div>
  <div class="prose">
    <p><b>为什么 WPL 一定是 427？</b>因为哈夫曼树虽然形态不唯一（同权值谁左谁右可换），但<b>WPL 恒等于所有内结点权值之和</b>，
    而内结点权值完全由"合并顺序"决定、与左右无关。<b>所以你可以放心大胆地用自己的合并顺序。</b></p>
    <p class="small muted">对比 2016 春那组小数：0.07,0.19,0.02,0.06,0.32,0.03,0.21,0.10（就是上面这组 ×0.01 再打乱），
    官方答案 WPL = 2.61 —— 与 261 相差 100 倍，<b>只是权值单位不同，本质同一个答案</b>。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：构造 + WPL 验算</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">考试一般不要求写完整构造代码，但 <code>Select</code> 里"找两个最小"的逻辑值得看一眼——
  它就是"两个最小先合并"的直译。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small"><b>第二种算法（内结点求和）是考场验算的最快手段</b>，强烈建议每道哈夫曼题都用它自查一遍。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：合并时忘记"新权值要放回森林"。</b>
  合并出 9 之后，下一轮要在 {9,6,8,…} 里继续找最小的两个，<b>而不是从原始权值里找</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：左 0 右 1 中途换了规矩。</b>
  整棵树必须<b>统一</b>（要么全"左 0 右 1"，要么全反过来）。中途换会导致编码无法解码。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为"哈夫曼树唯一，编码也唯一"。</b>
  树不唯一、编码不唯一，<b>但 WPL 唯一、码长的分布唯一</b>（高频字一定码短）。答题时写"哈夫曼树不唯一"通常不扣分。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：把"等长编码"也算成哈夫曼编码。</b>
  题目常要求"另给一种等长编码"（如 8 个字符用 3 位），<b>那是固定长度</b>，
  2016 春真题就要求同时给出两种编码并比较 WPL（2.61 vs 3）。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题（真题原题）</h3>
  <details class="ex"><summary>例 1 ｜ 频度 0.07,0.19,0.02,0.06,0.32,0.03,0.21,0.10，求哈夫曼编码与 WPL，并给出等长编码对比。</summary>
    <div class="ex-body">
      <p><b>① 放大 100 倍</b>：7,19,2,6,32,3,21,10（避免小数运算）。</p>
      <p><b>② 合并</b>：2+3=5；5+6=11；7+10=17；11+17=28；19+21=40；28+32=60；40+60=100。</p>
      <p><b>③ WPL</b> = 5+11+17+28+40+60+100 = <b>261</b>（对应小数版 2.61）。</p>
      <p><b>④ 等长编码</b>：8 个字符需 3 位 → WPL = 3 × (0.07+0.19+0.02+0.06+0.32+0.03+0.21+0.10) = 3 × 1 = <b>3</b>。</p>
      <p><b>⑤ 结论</b>：2.61 &lt; 3，<b>哈夫曼编码优于等长编码</b>（这正是真题答案的最后一问）。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 10 个字符权值 4,5,6,8,10,14,15,20,23,35，哈夫曼树有多少个结点？WPL 是多少？</summary>
    <div class="ex-body">
      <p>结点数 = 2n − 1 = 2×10 − 1 = <b>19</b>。</p>
      <p>WPL = 9+14+19+28+34+43+62+78+140 = <b>427</b>（与 2019-20/2020-21 那组权值是同一组数）。</p>
    </div>
  </details>
  <div class="quiz" data-q="s5-8-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>若哈夫曼树有 n 个叶子结点，则该树的结点总数为（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>2n − 1</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>2n</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>2n + 1</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>不确定</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>哈夫曼树没有度为 1 的结点，故 n = n₀ + n₂ 且 n₀ = n₂ + 1 ⇒ n = 2n₀ − 1 = 2n − 1。
    <span class="small muted">教材原题：199 个结点的哈夫曼树有 100 个叶子（2×100−1=199 ✔）。</span></div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">综合 1（10 分）：A~K 权值构造哈夫曼树 + 编码</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">综合 1（10 分）：同类型（权值顺序不同）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">综合 2（10 分）：8 字符 7,19,2,6,32,3,21,10</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016spring"><span class="yr">2016春</span><span class="qt">计算 4（15 分）：频度题 + 等长码 + WPL 比较</span><span class="ar">→</span></a>
</section>
`
  }

});
