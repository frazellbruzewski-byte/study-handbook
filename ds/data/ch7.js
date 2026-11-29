/* ============================================================
   data/ch7.js — 第 7 章 查找
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {

  /* ==================== 7.1 概念与 ASL ==================== */
  "s7-1": {
    codes: {
      c1: {
        name: "asl.c", hl: [4, 5], src: String.raw`/* ASL（平均查找长度）= Σ(每个元素的比较次数 × 查找概率)
   等概率时概率都是 1/n，所以：ASL = Σ(比较次数) / n */

/* 例：3 个元素，比较次数分别为 1、2、3 */
double aslSuccess(int cmp[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += cmp[i];
    return (double)s / n;          /* ★分母是"元素个数" */
}

/* 失败 ASL：对每个"可能失败的入口"求比较次数再平均
   ★★分母是"入口个数"：哈希表里是【模数 p】，不是表长！ */
double aslFail(int cmp[], int p) {
    int s = 0;
    for (int i = 0; i < p; i++) s += cmp[i];
    return (double)s / p;
}`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：概念本身不考，但 ASL 是每年大题的落点</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 填 9</b>：n 个元素顺序查找等概率下 ASL（<b>(n+1)/2</b>）</li>
      <li><b>5 套大题</b>：哈希题必问 ASL 成功 / 失败（2016春、2016-17、2018-19、2019-20、2020-21）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：平均要翻几页</h3>
  <div class="analogy">
    <span class="em">📖</span>
    <div class="tx"><b>ASL = 平均要比较几次才能找到。</b>就像"平均翻几页能查到这个词"。<br>
    找第 1 个元素比 1 次，第 2 个比 2 次……第 n 个比 n 次，
    <b>平均就是 (1+2+…+n)/n = (n+1)/2</b>。<br><br>
    两个 ASL 要分清：<br>
    · <b>ASL成功</b>：查找的 key <b>在表里</b>时，平均比几次<br>
    · <b>ASL失败</b>：查找的 key <b>不在表里</b>时，平均比几次（一直比到"确定没有"为止）</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：静态 vs 动态 + ASL 的定义</h3>
  <div class="formula">
    <div class="lab">ASL 的定义</div>
    $$ASL=\sum_{i=1}^{n}P_i\times C_i \quad\xrightarrow{\text{等概率}}\quad ASL=\frac{1}{n}\sum_{i=1}^{n}C_i$$
    <div class="note">$P_i$ 是查找第 i 个元素的概率，$C_i$ 是找到它需要的比较次数。<b>等概率时就是"比较次数求平均"。</b></div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th></th><th>静态查找表</th><th>动态查找表</th></tr></thead>
    <tbody>
      <tr><td><b>操作</b></td><td>只查询、不修改</td><td>可插入、删除</td></tr>
      <tr><td><b>典型结构</b></td><td>顺序表、有序表（折半）、分块</td><td>BST、AVL、B 树、哈希表</td></tr>
      <tr><td><b>判断口诀</b></td><td>「只读」</td><td>「会改结构」</td></tr>
    </tbody>
  </table></div>
  <div class="prose">
    <p><b>2019-20 判断 9</b>：「查找过程中若不存在则将其插入，这种方式既适合动态查找表又适合静态查找表」——
    答案是<b>错</b>，因为<b>会修改表结构，只适合动态查找表</b>。</p>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>成功除以元素数，失败除以入口数</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：三步算 ASL</h3>
  <div class="sop">
    <div class="st"><b>列出每个元素的比较次数</b>（或每个地址的探测次数）。</div>
    <div class="st"><b>求和</b>。</div>
    <div class="st"><b>除以个数</b>：成功 → 元素个数 n；失败 → 入口个数（哈希表是<b>模数 p</b>）。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：两个 ASL 的分母不同</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small"><b>两个函数的参数名就是答案</b>：成功是 <code>n</code>（元素个数），失败是 <code>p</code>（模数/入口数）。
  这一点在第 7.9 节会展开成"全书第一送命题"。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把"静态/动态"按"数据是否变化"判断。</b>
  判断依据是<b>查找操作本身会不会改变表结构</b>，不是数据本身变不变。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：ASL 失败也除以元素个数。</b>
  失败时根本没有"元素"可数，要按<b>入口</b>（哈希地址）平均。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 表中有 6 个元素，等概率查找，比较次数分别为 1,1,1,2,2,3，求 ASL成功。</summary>
    <div class="ex-body">
      <p>Σ = 1+1+1+2+2+3 = 10；ASL = 10/6 = <b>1.67</b>。</p>
    </div>
  </details>
  <div class="quiz" data-q="s7-1-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>下列查找方法中，属于<b>动态</b>查找的是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>折半查找</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>二叉排序树查找</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>顺序查找</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>分块查找</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>BST 支持插入与删除，属于动态查找表；其余三种只查询、不改变结构。</div>
  </div>
</section>
`
  },

  /* ==================== 7.2 顺序查找 ==================== */
  "s7-2": {
    codes: {
      c1: {
        name: "seqsearch.c", hl: [4, 5], src: String.raw`/* 顺序查找（带哨兵）：把待查值放在 a[0]，从后往前找，省掉边界判断 */
int Search_Seq(int a[], int n, int key)
{
    a[0] = key;                 /* ★哨兵：省掉 i>=1 的越界判断 */
    int i = n;
    while (a[i] != key) i--;    /* ★从后往前扫 */
    return i;                   /* 返回 0 表示失败 */
}
/* ASL成功 = (n+1)/2；ASL失败 = n+1（比到哨兵）
   时间 O(n)；对表是否有序没有要求 */

/* 如果表是有序的，失败时可以提前结束：
   一旦 a[i] < key 就说明不存在，不必扫到表头 —— ASL失败 降到约 n/2+... */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：1 道填空，公式送分</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 填 9</b>：n 个元素的查找表顺序查找，等概率下 ASL成功 = （<b>(n+1)/2</b>）</li>
      <li><b>2018-19 选 6 类题</b>：链表适用于（<b>顺序</b>）查找——顺序查找是链表的唯一选择</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：一排抽屉一个个拉</h3>
  <div class="analogy">
    <span class="em">🗄</span>
    <div class="tx"><b>要找的东西可能在任何抽屉里，只能从第一个开始一个个拉开看。</b><br>
    · 在最坏情况下要拉 n 次；<b>平均 n/2 次</b>（(n+1)/2）。<br>
    · 好处：<b>不需要排序，也不要求连续存储</b>——链表也能用。<br>
    · 坏处：慢，$O(n)$。<br><br>
    <b>哨兵</b>是个小技巧：把要找的值先塞进 0 号抽屉，这样"拉到头"时一定拉得到，
    <b>循环里就少了一句边界判断</b>。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：两个 ASL 与"有序时的优化"</h3>
  <div class="formula">
    <div class="lab">顺序查找的 ASL（等概率）</div>
    $$ASL_{\text{成功}}=\frac{1+2+\dots+n}{n}=\frac{n+1}{2}\qquad ASL_{\text{失败}}=n+1$$
    <div class="note">失败为什么是 n+1？因为要一直比到<b>哨兵</b>（第 0 个位置），共 n+1 次比较。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>情形</th><th>ASL失败</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>无序表 + 哨兵</td><td class="c">$n+1$</td><td>必须扫完整个表</td></tr>
      <tr><td><b>有序表</b>（可提前终止）</td><td class="c">$\approx \dfrac{n}{2}+\dfrac{n}{n+1}$</td><td>一旦发现 a[i] &lt; key 就停</td></tr>
    </tbody>
  </table></div>
  <div class="prose"><p class="small muted">教材给的有序表失败 ASL 是 $\frac{n}{2}+\frac{n}{n+1}$（不同教材写法略有差异），
  考试若只问"无序顺序查找"，答 <b>n+1</b> 即可。</p></div>
  <div class="mnemonic"><b>口诀：</b>「<b>成功 (n+1)/2，失败 n+1</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：数比较次数</h3>
  <div class="sop">
    <div class="st"><b>成功：</b>第 i 个元素要比 i 次（从 1 数到 i）。</div>
    <div class="st"><b>失败：</b>无序表要比 n 次（都看完）+ 1 次（哨兵）= n+1。</div>
    <div class="st"><b>求平均：</b>成功除以 n，失败不用除（只有一种失败情形，就是从表头比到表尾）。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：哨兵写法</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">哨兵的作用只有一个：<b>把"数组越界判断"和"值相等判断"合并成一次比较</b>，
  循环体少一句、快一倍。这是工程技巧，也是教材喜欢考的小点。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把 ASL失败 也除以 n。</b>
  失败只有一种情形（比完全表），不需要平均。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为顺序查找要求表有序。</b>
  <b>不要求</b>——这正是它相对折半的唯一优势（也是链表只能用它的原因）。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 长度为 10 的顺序表，顺序查找的 ASL成功 与 ASL失败 分别是？</summary>
    <div class="ex-body">
      <p>ASL成功 = (10+1)/2 = <b>5.5</b>；ASL失败 = 10+1 = <b>11</b>。</p>
    </div>
  </details>
  <div class="quiz" data-q="s7-2-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>对 n 个元素的查找表进行顺序查找，等概率下查找成功的平均查找长度为（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>(n+1)/2</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>n/2</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>n</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>log₂n</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>(1+2+…+n)/n = (n+1)/2。<b>2019-20 填空 9 原题。</b>注意与"顺序表插入平均移动 n/2"区分。</div>
  </div>
</section>
`
  },

  /* ==================== 7.3 折半查找 ==================== */
  "s7-3": {
    codes: {
      c1: {
        name: "bsearch.c", hl: [4, 5, 6], src: String.raw`/* 折半查找：要求【顺序存储 + 有序】 */
int Binary_Search(int a[], int n, int key)
{
    int low = 0, high = n - 1, mid;
    while (low <= high) {
        mid = (low + high) / 2;             /* ★取中间 */
        if (a[mid] == key) return mid;      /* 找到 */
        else if (a[mid] > key) high = mid - 1;  /* ★去左半区 */
        else low = mid + 1;                 /* ★去右半区 */
    }
    return -1;                              /* 失败 */
}
/* 判定树是一棵平衡二叉树，高度 = ⌈log₂(n+1)⌉
   最大比较次数 = ⌊log₂n⌋ + 1
   ASL成功 ≈ log₂(n+1) − 1 */`
      },
      c2: {
        name: "judge_tree.c", hl: [3], src: String.raw`/* 判定树：把 mid 作为根，递归画出左右子区间，就是一棵二叉排序树 */
/* 例：n=10（下标 1..10），mid = ⌊(1+10)/2⌋ = 5 → 根是第 5 个元素
   左子树 [1..4]，mid=2 → 第 2 个元素；右子树 [6..10]，mid=8 → 第 8 个元素
   继续分下去，得到的判定树高度 ⌈log₂11⌉ = 4，即最多比较 4 次 */

/* 判定树的用途：
   ① 直接看出最大比较次数 = 树高
   ② 数出每层的结点数，就能算 ASL成功 = Σ(层号 × 该层结点数)/n */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：5 套全中，最稳的 1~2 分</h3>
  <div class="prose">
    <ul>
      <li><b>2016-17 填 10</b>：n 个记录的有序表折半查找，最大比较次数（<b>⌊log₂n⌋+1</b>）</li>
      <li><b>2018-19 选 9</b>：长度 16 的有序表查不存在元素，最多比较（<b>5</b>）次</li>
      <li><b>2019-20 选 13</b>：折半查找要求（<b>顺序存储 + 有序</b>）</li>
      <li><b>2019-20 选 14 / 2020-21 选 14</b>：查 58 的比较序列（<b>20,70,30,50</b>）——<b>两年同题</b></li>
      <li><b>2016 春 填 3</b>：有序表折半查 20 与 11 的比较次数</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：猜数字游戏</h3>
  <div class="analogy">
    <span class="em">🎯</span>
    <div class="tx"><b>"我想了个 1~100 的数，你猜，我告诉你大了还是小了。"</b><br>
    最聪明的猜法：<b>每次猜中间</b>（50 → 25/75 → …），最多 7 次必中。<br>
    因为每猜一次，<b>范围就砍一半</b>：100 → 50 → 25 → 12 → 6 → 3 → 1，7 次到 1。<br><br>
    这就是折半查找，$2^7=128>100$ ⇒ 最多 7 次（$\lfloor\log_2 100\rfloor+1=7$）。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：判定树与三个数字</h3>
  <div class="formula">
    <div class="lab">折半查找的三个关键数字</div>
    <p style="margin:6px 0;font-size:14px">
    <b>判定树高度</b> $=\lceil\log_2(n+1)\rceil$<br>
    <b>最大比较次数</b> $=\lfloor\log_2 n\rfloor+1$（等于树高）<br>
    <b>$ASL_{\text{成功}}$</b> $\approx \log_2(n+1)-1$
    </p>
    <div class="note"><b>问"复杂度"答 $O(\log n)$；问"次数"答具体整数。</b>这两个问题两个答案，别混（第 1.3 节的坑又出现了）。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>前提</th><th>为什么</th></tr></thead>
    <tbody>
      <tr><td><b>必须顺序存储</b></td><td>要能 $O(1)$ 跳到中间元素；<b>链表做不到</b></td></tr>
      <tr><td><b>必须有序</b></td><td>靠"比大小"决定往哪半边找</td></tr>
    </tbody>
  </table></div>
  <div class="prose">
    <p><b>判定树怎么画？</b>把每次的 <code>mid</code> 当根：第一次的 mid 是总根，然后左半区、右半区各递归。
    画出来是一棵<b>平衡二叉树</b>，<b>第 k 层结点对应"比较了 k 次才找到"的元素</b>。</p>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>折半必须顺序且有序；次数 = log₂n 向下取整 + 1</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：写出查找过程（真题原题）</h3>
  <div class="sop">
    <div class="st"><b>标出下标</b>（1~n 或 0~n−1，看题目）。</div>
    <div class="st"><b>算 mid</b>：<code>mid = ⌊(low+high)/2⌋</code>（向下取整）。</div>
    <div class="st"><b>比大小</b>：相等 → 成功；key 更小 → <code>high = mid−1</code>；更大 → <code>low = mid+1</code>。</div>
    <div class="st"><b>重复到 low &gt; high</b>，把每次比较的元素按顺序写出来。</div>
  </div>
  <div class="prose">
    <p><b>真题演算（查 58）</b>：有序表 {4,6,10,12,20,30,50,70,88,100}，下标 1~10。</p>
    <p>mid=⌊(1+10)/2⌋=5 → <b>20</b>（58&gt;20，low=6）；mid=⌊(6+10)/2⌋=8 → <b>70</b>（58&lt;70，high=7）；
    mid=⌊(6+7)/2⌋=6 → <b>30</b>（58&gt;30，low=7）；mid=7 → <b>50</b>（58&gt;50，low=8）；
    low=8&gt;high=7 → <b>失败</b>。</p>
    <p>比较序列 = <b>20, 70, 30, 50</b> ✔（2019-20 与 2020-21 连续两年考这题）</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：折半查找 + 判定树</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">三处黄色行是全部要点：<b>取中间</b>、<b>去左半</b>（high=mid−1）、<b>去右半</b>（low=mid+1）。
  写成 <code>high=mid</code> 会死循环——这是最经典的错误。</p></div>
  <div class="code-slot" data-code="c2"></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：<code>high = mid</code> 而不是 <code>mid-1</code>。</b>
  当区间只剩 2 个元素时会死循环。<b>必须 ±1</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为链表也能折半。</b>
  折半必须能"一步跳到中间"，链表只能顺序走 ⇒ <b>不能用</b>（2019-20 选 13）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：最大比较次数少算 1。</b>
  n=16 时是 5 次（不是 4）。公式 $\lfloor\log_2 16\rfloor+1=5$。<b>2018-19 选 9 就考这个。</b></div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 对 1000 个元素的有序表折半查找，最多比较几次？</summary>
    <div class="ex-body">
      <p>$\lfloor\log_2 1000\rfloor+1=9+1=$ <b>10</b> 次。（$2^9=512<1000<1024=2^{10}$）</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 长度为 11 的有序表，其折半查找判定树的高度是多少？</summary>
    <div class="ex-body">
      <p>$\lceil\log_2(11+1)\rceil=\lceil\log_2 12\rceil=$ <b>4</b>。</p>
      <p class="small muted">验证：11 个元素的判定树，前 3 层最多 1+2+4=7 个，还剩 4 个要放第 4 层 ⇒ 高度 4 ✔</p>
    </div>
  </details>
  <div class="quiz" data-q="s7-3-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>已知一个长度为 16 的顺序表，元素按关键字有序排列，采用折半查找一个<b>不存在</b>的元素，比较次数最多是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>4</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>5</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>6</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>7</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>$\lfloor\log_2 16\rfloor+1=4+1=5$。查不存在的元素也要比到叶子（或外部结点），
    次数同样是树高。<b>2018-19 单选 9 原题。</b></div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">选 14：查 58 的比较序列（20,70,30,50）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">选 13 折半前提 + 选 14 查 58 序列</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">选 9：长度 16 查不存在元素的最多比较次数（5）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 7.4 分块查找 ==================== */
  "s7-4": {
    codes: {
      c1: {
        name: "block.c", hl: [4, 5], src: String.raw`/* 分块查找（索引顺序查找）：块间有序、块内无序 */
/* 结构：把表分成 b 块，每块 s 个元素；建一张索引表，记录每块的"最大关键字"和"起始地址" */

/* 查找分两步：
   ① 在【索引表】里确定目标在哪一块（索引表有序，可折半；块少也可顺序）
   ② 在【块内】顺序查找                                          */

/* ASL = ASL索引 + ASL块内
   顺序查索引：(b+1)/2；块内顺序：(s+1)/2
   ⇒ ASL ≈ (b+1)/2 + (s+1)/2 = (b+s)/2 + 1
   当 b = s = √n 时取最小值 ⇒ ASL ≈ √n + 1  */

/* 例：n=100，分成 10 块每块 10 个 → ASL = (10+1)/2 + (10+1)/2 = 11 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>📌</i>考频雷达：真题未直接考，但大纲在列</h3>
  <div class="prose">
    <ul>
      <li>5 套真题没有单独考分块查找，但复习提纲写了「静态查找：顺序查找、折半查找、分块查找」</li>
      <li>常与"三种静态查找的 ASL 比较"一起出选择题</li>
      <li>核心结论只有一个：<b>最佳块长 = √n，此时 ASL ≈ √n + 1</b></li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：先查目录，再翻正文</h3>
  <div class="analogy">
    <span class="em">📚</span>
    <div class="tx"><b>查字典：先按拼音找到"L"那一叠，再在这一叠里一页页翻。</b><br>
    · <b>块间有序</b>：L 开头的词一定在 L 那叠里，不用看别的叠（这就是"索引表"）。<br>
    · <b>块内无序</b>：L 那叠内部不用排好，一个个翻就行。<br><br>
    所以分块查找 = <b>折半的优点（块间可快速定位）+ 顺序的优点（块内不用排序）</b>，
    代价是要多存一张索引表。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：ASL 公式与最佳分块</h3>
  <div class="formula">
    <div class="lab">分块查找的 ASL</div>
    $$ASL=\underbrace{\frac{b+1}{2}}_{\text{索引表（顺序）}}+\underbrace{\frac{s+1}{2}}_{\text{块内（顺序）}}=\frac{b+s}{2}+1$$
    <div class="note">n 个元素分 b 块、每块 s 个，则 $n=bs$。由均值不等式，<b>$b=s=\sqrt{n}$ 时 $b+s$ 最小</b>，
    此时 $ASL\approx\sqrt{n}+1$。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>查找方法</th><th>存储要求</th><th>ASL成功</th><th>量级</th></tr></thead>
    <tbody>
      <tr><td>顺序查找</td><td>无要求</td><td>$(n+1)/2$</td><td class="c">$O(n)$</td></tr>
      <tr><td><b>分块查找</b></td><td>块间有序 + 索引表</td><td>$\frac{b+s}{2}+1$</td><td class="c">$O(\sqrt n)$</td></tr>
      <tr><td>折半查找</td><td>顺序 + 有序</td><td>$\approx\log_2(n+1)-1$</td><td class="c">$O(\log n)$</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>块间有序、块内无序；块长取根号，ASL 约根号</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：三步</h3>
  <div class="sop">
    <div class="st"><b>看索引表找块</b>：目标值 ≤ 某块的"最大关键字"就落在这一块。</div>
    <div class="st"><b>块内顺序找</b>：从该块起始地址往后扫。</div>
    <div class="st"><b>算 ASL</b>：$(b+1)/2+(s+1)/2$，注意 b 是块数、s 是每块元素数。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：ASL 计算与最佳分块</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">这段说明一件事：<b>分块查找的"最优"是算出来的</b>——$b=s=\sqrt n$。
  考试若问"1000 个元素最佳分块"，答 32 块 × 32 个（$\sqrt{1000}\approx31.6$）。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为"块内有序"。</b>
  分块查找只要求<b>块间</b>有序，块内可以无序（这正是它的价值）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：ASL 忘了加两次。</b>
  要算"查索引"+"块内"两段，漏一段就少一半。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 100 个元素分 10 块，用顺序查找索引表，ASL 是多少？如何分块最优？</summary>
    <div class="ex-body">
      <p>b=10, s=10 ⇒ ASL = (10+1)/2 + (10+1)/2 = 5.5+5.5 = <b>11</b>。</p>
      <p>最优分块：$b=s=\sqrt{100}=10$，<b>本例已经是最优</b>，ASL ≈ √100+1 = 11 ✔</p>
    </div>
  </details>
  <div class="quiz" data-q="s7-4-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>分块查找要求数据（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>全部有序</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>全部无序</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>块间有序、块内可无序</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>块间无序、块内有序</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>块间必须有序（才能用索引定位），块内随意。这是分块查找与折半的本质区别。</div>
  </div>
</section>
`
  },

  /* ==================== 7.5 BST ==================== */
  "s7-5": {
    codes: {
      c1: {
        name: "bst.c", hl: [4, 5, 9], src: String.raw`/* 二叉排序树：左子树全部 < 根 < 右子树全部 */
typedef struct BSTNode {
    int key;
    struct BSTNode *lchild, *rchild;
} BSTNode, *BSTree;

/* 查找：比根小往左，比根大往右 */
BSTNode *BST_Search(BSTree T, int key)
{
    while (T != NULL && key != T->key) {
        if (key < T->key) T = T->lchild;   /* ★小了往左 */
        else              T = T->rchild;   /* ★大了往右 */
    }
    return T;                               /* NULL 表示没找到 */
}

/* 插入：找到空位置挂上去（一定插在叶子位置） */
bool BST_Insert(BSTree &T, int key)
{
    if (T == NULL) {                        /* ★找到空位，建结点 */
        T = (BSTNode *)malloc(sizeof(BSTNode));
        T->key = key;  T->lchild = T->rchild = NULL;
        return true;
    }
    if (key == T->key) return false;        /* 已存在，不插 */
    else if (key < T->key) return BST_Insert(T->lchild, key);
    else                   return BST_Insert(T->rchild, key);
}
/* 中序遍历 BST 一定得到【升序】序列 —— 这是最重要的性质 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：3 套考过，含一道 9 分操作题</h3>
  <div class="prose">
    <ul>
      <li><b>2016-17 操作 4（9 分）</b>：依次输入 (30,15,28,20,10,12,68,35,50) 构造 BST，要求画出全过程</li>
      <li><b>2020-21 选 15</b>：四个插入序列中，构造出的 BST 与众不同的是哪个（答案 B）</li>
      <li><b>2016 春 判 4</b>：中序遍历 BST 得到升序序列（<b>对</b>）</li>
      <li><b>2019-20 判 9 / 2020-21 判 6、判 9</b>：BST 删除后重插、动态/静态查找表</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：一本会"自动排序"的字典</h3>
  <div class="analogy">
    <span class="em">🌲</span>
    <div class="tx"><b>BST 的规则只有一句话：左边都比根小，右边都比根大。</b><br>
    · 查找：像猜数字，比根小就往左走，比根大就往右走——<b>每走一步砍掉一半</b>（如果树够平衡）。<br>
    · 插入：一路比较走到空位，挂在叶子上。<br>
    · <b>中序遍历</b>（左根右）：因为"左都小、右都大"，所以输出一定是<b>从小到大</b>。<br><br>
    但注意：<b>BST 不一定平衡</b>。如果按 1,2,3,4,5 顺序插入，树会退化成一条链——查找又变成 $O(n)$。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三种操作 + 一条性质</h3>
  <div class="formula">
    <div class="lab">BST 的核心性质</div>
    $$\text{中序遍历 BST}\ \Longrightarrow\ \text{升序序列}\qquad
    \text{平均查找}\ O(\log n),\ \text{最坏}\ O(n)$$
    <div class="note">最坏情况就是"退化成单支树"（插入序列本身有序时）。<b>这正是 AVL 要解决的问题。</b></div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>操作</th><th>做法</th><th>复杂度</th></tr></thead>
    <tbody>
      <tr><td><b>查找</b></td><td>比根小往左、大往右</td><td>$O(\text{树高})$</td></tr>
      <tr><td><b>插入</b></td><td>查找失败的位置就是插入位置（一定在叶子）</td><td>$O(\text{树高})$</td></tr>
      <tr><td><b>删除 · 叶子</b></td><td>直接删</td><td>$O(\text{树高})$</td></tr>
      <tr><td><b>删除 · 只有一棵子树</b></td><td>用子树顶替它的位置</td><td>$O(\text{树高})$</td></tr>
      <tr><td><b>删除 · 有两棵子树</b></td><td>用<b>中序前驱</b>（左子树最大）或<b>中序后继</b>（右子树最小）顶替，再删那个替代者</td><td>$O(\text{树高})$</td></tr>
    </tbody>
  </table></div>
  <div class="prose">
    <p><b>2020-21 判断 6</b>「BST 删除某结点后又将其插入，所得树与原树相同」——<b>错</b>。
    若删的是有两棵子树的结点，替代者会改变结构，重新插入后位置不同。</p>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>左小右大，中序升序；插入必在叶，删除看孩子数</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：构造 BST（2016-17 那道 9 分题）</h3>
  <div class="sop">
    <div class="st"><b>第一个数就是根。</b>(30,15,28,20,10,12,68,35,50) → 根是 <b>30</b>。</div>
    <div class="st"><b>后续每个数，从根开始比较</b>：小往左、大往右，走到空位就挂上。</div>
    <div class="st"><b>每一步都画一次树</b>（题目要求"详细过程"，每插一个画一次才给满分）。</div>
    <div class="st"><b>最后中序遍历验算</b>：应该得到升序序列。</div>
  </div>
  <div class="prose">
    <p><b>完整过程</b>：</p>
    <p class="small">30；15（&lt;30，左）；28（&lt;30 左→&gt;15 右）；20（&lt;30 左→&gt;15 右→&lt;28 左）；
    10（&lt;30 左→&lt;15 左）；12（&lt;30 左→&lt;15 左→&gt;10 右）；68（&gt;30 右）；35（&gt;30 右→&lt;68 左）；
    50（&gt;30 右→&lt;68 左→&gt;35 右）。</p>
    <p><b>中序验算</b>：10,12,15,20,28,30,35,50,68 —— 升序 ✔</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：查找与插入</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">注意 <code>BST_Insert</code> 的形参是 <code>BSTree &amp;T</code>——因为它要修改指针本身（把新结点挂上去）。
  又是 0.3 节那个知识。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为 BST 一定平衡。</b>
  按有序序列插入会退化成链，查找变 $O(n)$。<b>BST 只保证"有序"，不保证"平衡"。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把"中序升序"记成"先序升序"。</b>
  是<b>中序</b>（左根右）。2016 春判断 4 就考这句。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：删除有两个孩子的结点时直接删。</b>
  必须用中序前驱/后继顶替，否则树会断。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 依次插入 50,30,70,20,40,60,80，画出 BST，并写出查找 40 的比较序列。</summary>
    <div class="ex-body">
      <p>结构：50 为根；30、70 为左右孩子；20、40 是 30 的左右孩子；60、80 是 70 的左右孩子。这恰好是一棵<b>满二叉树</b>。</p>
      <p>查找 40：50 → 30 → 40，共 <b>3</b> 次。</p>
    </div>
  </details>
  <div class="quiz" data-q="s7-5-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>对二叉排序树进行（　　）遍历，可以得到按关键字升序排列的序列。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>中序</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>先序</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>后序</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>层序</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>中序是"左根右"，而 BST 左子树全小于根、右子树全大于根，所以输出必然升序。<b>2016 春判断 4 原句。</b></div>
  </div>
</section>
`
  },

  /* ==================== 7.6 AVL ==================== */
  "s7-6": {
    codes: {
      c1: {
        name: "avl.c", hl: [6, 7], src: String.raw`/* 平衡二叉树：|左子树高 - 右子树高| <= 1，且左右子树也都是 AVL */
typedef struct AVLNode {
    int key, height;                  /* height 存以该结点为根的子树高度 */
    struct AVLNode *lchild, *rchild;
} AVLNode, *AVLTree;

int Height(AVLTree T) { return T ? T->height : 0; }
int BF(AVLTree T) { return T ? Height(T->lchild) - Height(T->rchild) : 0; }  /* 平衡因子 */

/* 四种失衡及对应旋转（口诀见正文）：
   LL（左孩子的左子树太高）→ 右旋一次
   RR（右孩子的右子树太高）→ 左旋一次
   LR（左孩子的右子树太高）→ 先左旋再右旋
   RL（右孩子的左子树太高）→ 先右旋再左旋 */

/* 高度为 h 的 AVL 最少结点数递推：N(h) = N(h-1) + N(h-2) + 1
   N(1)=1, N(2)=2 ⇒ 1,2,4,7,12,20,33,54,88,…  （h=8 时 54） */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：填空考"最少结点"，选择考"旋转类型"</h3>
  <div class="prose">
    <ul>
      <li><b>2020-21 填 8</b>：高度为 8 的平衡二叉树，结点数至少有（<b>54</b>）个</li>
      <li><b>复习提纲点名</b>：「二叉平衡树的构建：平衡因子，构建二叉排序树过程中进行调整（LL，RR，LR，RL）」</li>
      <li>408 高频：给一个插入序列，问"插入后属于哪种旋转"</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：歪了就"掰正"</h3>
  <div class="analogy">
    <span class="em">⚖️</span>
    <div class="tx"><b>AVL 就是"会自我纠正的 BST"。</b><br>
    每次插入后检查：<b>左右子树高度差</b>（平衡因子）是否超过 1？超了就<b>旋转</b>把它掰正。<br><br>
    为什么要掰？因为 BST 一旦退化成链，查找就慢成 $O(n)$。
    <b>AVL 保证树高始终是 $O(\log n)$，所以查找稳定在 $O(\log n)$。</b><br><br>
    代价：每次插入/删除可能要旋转，代码复杂、常数大。<b>所以是"用一点时间换稳定的性能"。</b></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：四种失衡与旋转口诀</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>类型</th><th>怎么判断</th><th>怎么转</th></tr></thead>
    <tbody>
      <tr><td><b>LL</b></td><td>新结点插在<b>左孩子的左子树</b>，导致左左偏高</td><td><b>右旋</b>一次</td></tr>
      <tr><td><b>RR</b></td><td>插在<b>右孩子的右子树</b></td><td><b>左旋</b>一次</td></tr>
      <tr><td><b>LR</b></td><td>插在<b>左孩子的右子树</b></td><td><b>先左旋（把它变成 LL）再右旋</b></td></tr>
      <tr><td><b>RL</b></td><td>插在<b>右孩子的左子树</b></td><td><b>先右旋（变成 RR）再左旋</b></td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>哪边高，往反方向转；名字里的第二个字母决定先转哪边</b>」<br>
  LL/RR 转一次，LR/RL 转两次（先把它掰成 LL/RR 的样子）</div>
  <div class="formula">
    <div class="lab">高度 h 的 AVL 最少结点数（2020-21 填空 8）</div>
    $$N(h)=N(h-1)+N(h-2)+1,\qquad N(1)=1,\ N(2)=2$$
    <div class="note">序列：1, 2, 4, 7, 12, 20, 33, <b>54</b>, 88 ……
    <b>h=8 时是 54</b>。这个数列和斐波那契很像，只多了一个 +1。</div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：插入后判断要不要转</h3>
  <div class="sop">
    <div class="st"><b>先按 BST 规则插入</b>，从上往下找空位挂上。</div>
    <div class="st"><b>从插入点往上回溯</b>，算每个祖先的平衡因子（左高−右高）。</div>
    <div class="st"><b>找到第一个 |BF| &gt; 1 的结点</b>（最小失衡子树根），看新结点在它的哪一侧的哪一侧。</div>
    <div class="st"><b>按类型旋转</b>：LL 右旋、RR 左旋、LR 先左后右、RL 先右后左。</div>
    <div class="st"><b>旋转后检查</b>：中序序列必须仍是有序的（旋转不改变中序）。</div>
  </div>
  <div class="prose">
    <p><b>例</b>：依次插入 3, 2, 1。插入 1 后，结点 3 的 BF = 2（左高 2、右高 0）→ 新结点在 3 的<b>左孩子的左子树</b> → <b>LL 型，右旋一次</b>，
    2 成为根，3 变成 2 的右孩子。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：平衡因子与四种旋转</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">考试不会让你写旋转代码（太长），但<b>要能看图说出"这是 LR 型，先左旋再右旋"</b>。
  代码只是帮你理解"旋转到底改了什么指针"。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把 LR 的旋转顺序写成"先右后左"。</b>
  LR = <b>先左旋（对左孩子）</b>再右旋（对失衡结点）。记法：名字里<b>后一个字母 R</b> 对应"先左旋"。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：高度 h 的 AVL 最少结点算成 $2^{h-1}$。</b>
  那是"最多"或"完全二叉树"的数。AVL 的"最少"是 1,2,4,7,12,20,33,54 这个数列。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为旋转会破坏 BST 性质。</b>
  旋转<b>不改变中序序列</b>，所以 BST 性质一定保持。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 依次插入 1,2,3,4,5，画出每次插入后的 AVL 树。</summary>
    <div class="ex-body">
      <p>1；插入 2 → 1(右2)；插入 3 → 1-2-3 右右偏高（RR）→ 左旋 → <b>2(左1, 右3)</b>；</p>
      <p>插入 4 → 挂在 3 的右边，2 的 BF=−2（RR）→ 左旋 → <b>2(左1, 右3(右4))</b>；</p>
      <p>插入 5 → 3 的 BF=−2（RR）→ 左旋 → <b>2(左1, 右4(左3,右5))</b>。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 高度为 5 的平衡二叉树最少有多少个结点？</summary>
    <div class="ex-body">
      <p>N(1)=1, N(2)=2, N(3)=4, N(4)=7, N(5)=<b>12</b>。</p>
      <p class="small muted">递推：N(5)=N(4)+N(3)+1 = 7+4+1 = 12 ✔</p>
    </div>
  </details>
  <div class="quiz" data-q="s7-6-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>高度为 8 的平衡二叉树，其结点数至少有（　　）个。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>128</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>33</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>54</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>88</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>N(h)=N(h-1)+N(h-2)+1，序列 1,2,4,7,12,20,33,<b>54</b>。<b>2020-21 填空 8 原题。</b>
    128 是"高度 8 的完全二叉树最少结点数"，两者别混。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">填空 8：高度 8 的 AVL 最少结点数（54）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 7.7 B 树 ==================== */
  "s7-7": {
    codes: {
      c1: {
        name: "btree.c", hl: [5, 6], src: String.raw`/* m 阶 B 树的五条硬性规定（判断/填空常考） */
/* ① 每个结点最多 m 棵子树、m-1 个关键字
   ② 根结点：至少 2 棵子树（除非整棵树只有根，此时可以 0 个关键字）
   ③ 非根非叶结点：至少 ⌈m/2⌉ 棵子树、⌈m/2⌉-1 个关键字
   ④ 所有叶结点（失败结点）都在同一层 —— 绝对平衡
   ⑤ 结点的关键字有序，且 k[i] 左侧子树的所有关键字 < k[i] < 右侧子树 */

/* 为什么 B 树适合磁盘？
   ① 树高低：m 阶 B 树的高度约为 log_m(n)，比二叉树的 log_2(n) 小得多
   ② 一个结点存多个关键字，正好对应磁盘"一次读一个块"
   ③ 所以查一个关键字只需读很少几次磁盘 —— 减少 I/O 才是关键 */

/* B+ 树的区别：
   ① 只有叶结点存实际数据（或指向数据的指针），内部结点只做索引
   ② 叶结点之间用链表串起来，支持范围查询
   ③ 所有关键字都出现在叶结点中（内部结点的关键字会重复出现） */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>📌</i>考频雷达：本校真题未直接考，大纲在列</h3>
  <div class="prose">
    <ul>
      <li>5 套真题没有出现 B 树，但复习提纲写了「B 树概念」，PPT 里 B 树 8 处、B+ 树 12 处</li>
      <li>常见考法：<b>m 阶 B 树的关键字个数范围</b>、<b>B 树与 B+ 树的区别</b>（选择题）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：一棵"矮胖"的查找树</h3>
  <div class="analogy">
    <span class="em">🌳</span>
    <div class="tx"><b>二叉树是"瘦高个"，B 树是"矮胖子"。</b><br>
    为什么矮胖好？因为<b>磁盘读一次很慢</b>（寻道 + 旋转，毫秒级），而内存比较很快（纳秒级）。<br>
    所以：<b>宁可一次读进来一大块（一个结点存几百个关键字），也不要多读几次</b>。<br><br>
    一棵 100 阶的 B 树，3 层就能存下百万级数据 —— <b>查一个关键字只要 3 次磁盘读</b>。
    二叉树要 20 层，就是 20 次磁盘读。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：m 阶 B 树的"数字范围"</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>结点类型</th><th>子树数</th><th>关键字数</th></tr></thead>
    <tbody>
      <tr><td><b>根结点</b></td><td>2 ~ m</td><td>1 ~ m−1</td></tr>
      <tr><td><b>非根非叶</b></td><td>$\lceil m/2\rceil$ ~ m</td><td>$\lceil m/2\rceil-1$ ~ m−1</td></tr>
      <tr><td><b>叶结点（失败结点）</b></td><td>0</td><td>0（都在同一层）</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">关键关系：关键字数 = 子树数 − 1</div>
    $$n_{\text{子树}}=n_{\text{关键字}}+1$$
    <div class="note">所以"m 阶"= <b>最多 m 棵子树</b> = <b>最多 m−1 个关键字</b>。这两个数差 1，是最容易记混的地方。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th></th><th>B 树</th><th>B+ 树</th></tr></thead>
    <tbody>
      <tr><td>数据存在哪</td><td>每个结点都可存数据</td><td><b>只有叶结点存数据</b>，内部结点只做索引</td></tr>
      <tr><td>关键字是否重复</td><td>不重复</td><td><b>内部结点的关键字会在叶子里再出现一次</b></td></tr>
      <tr><td>叶结点是否相连</td><td>不相连</td><td><b>用链表串起来</b>（支持范围查询）</td></tr>
      <tr><td>查找路径</td><td>可能在内部结点就找到</td><td><b>一定要走到叶子</b>（路径长度稳定）</td></tr>
      <tr><td>典型用途</td><td>文件系统</td><td><b>数据库索引</b>（MySQL 的 InnoDB）</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>m 阶：最多 m 个子树、m−1 个关键字；根至少 2 个，其余至少一半</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：算 m 阶 B 树的关键字范围</h3>
  <div class="sop">
    <div class="st"><b>先确定阶 m</b>（题目会说"5 阶 B 树"）。</div>
    <div class="st"><b>每个结点最多</b> m−1 个关键字。</div>
    <div class="st"><b>非根结点最少</b> ⌈m/2⌉−1 个关键字。</div>
    <div class="st"><b>根结点最少</b> 1 个（除非树空）。</div>
  </div>
  <div class="prose">
    <p><b>例：5 阶 B 树</b>——每个结点最多 4 个关键字、5 棵子树；除根外每个结点至少 ⌈5/2⌉−1 = <b>2</b> 个关键字、3 棵子树。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：五条规定 + B/B+ 区别（注释即答案）</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">这段是"概念题答案卡"。<b>B 树考的都是"规定"，不是代码</b>——所以背这五条就够了。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把"m 阶"当成"m 个关键字"。</b>
  m 阶 = 最多 <b>m 棵子树</b> = 最多 <b>m−1 个关键字</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为 B 树"不平衡"。</b>
  B 树是<b>绝对平衡</b>的：所有叶结点（失败结点）都在同一层。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把 B+ 树说成"B 树的变种，数据存在所有结点"。</b>
  正好相反：<b>B+ 树只有叶子存数据</b>，内部结点纯索引。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 一棵 4 阶 B 树，每个结点最多和最少各有多少个关键字？</summary>
    <div class="ex-body">
      <p>最多 m−1 = <b>3</b> 个；非根结点最少 ⌈4/2⌉−1 = <b>1</b> 个；根最少 1 个。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 为什么数据库索引用 B+ 树而不是 B 树？</summary>
    <div class="ex-body">
      <p>三个原因：① 内部结点不存数据 → <b>同样大小的结点能存更多关键字 → 树更矮 → 磁盘 I/O 更少</b>；
      ② 所有查询都要走到叶子 → <b>查找性能稳定</b>；③ 叶子有链表 → <b>范围查询（BETWEEN、ORDER BY）非常快</b>。</p>
    </div>
  </details>
  <div class="quiz" data-q="s7-7-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>一棵 m 阶 B 树中，每个结点最多含有（　　）个关键字。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>m</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>m−1</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>⌈m/2⌉</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>2m</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>m 阶 = 最多 m 棵子树；关键字数 = 子树数 − 1 ⇒ 最多 m−1 个。</div>
  </div>
</section>
`
  },

  /* ==================== 7.8 哈希构造 ==================== */
  "s7-8": {
    codes: {
      c1: {
        name: "hash.c", hl: [4, 5, 8], src: String.raw`/* 哈希表：由关键字直接算出存储地址，理想情况 O(1) */
#define M 13                      /* 表长 */
int HT[M];

int Hash(int key) { return key % 13; }   /* ★除留余数法：p 取不大于表长的最大质数 */

/* ① 线性探测：冲突就往后一个个找 */
int Insert_Linear(int key)
{
    int h = Hash(key), i = 0;
    while (HT[(h + i) % M] != 0 && i < M) i++;   /* ★(h+i)%M 往后找 */
    if (i == M) return -1;                        /* 表满 */
    HT[(h + i) % M] = key;
    return i + 1;                                 /* 返回比较次数 */
}

/* ② 平方探测：±1², ±2², …（2020-21 考的就是这个） */
/*    H_i = (H(key) ± i²) % M     —— 能减少"堆积"，但可能探测不到所有位置 */

/* ③ 拉链法：每个地址挂一条链表，冲突就挂上去（不占用别的地址）
   ④ 再散列：换一个哈希函数再算一次 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：5 套全中，10~13 分大题</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春 计算 1（13 分）/ 2016-17 操作 1（13 分）</b>：H=key%13 线性探测、ht[0..13]、ASL 成功 + 失败</li>
      <li><b>2018-19 综合 1（10 分）</b>：H=key%13 线性探测、ASL 成功 + 失败</li>
      <li><b>2019-20 综合 2（10 分）</b>：H=(key×3)%11 线性探测、地址 0~10</li>
      <li><b>2020-21 综合 2（10 分）</b>：H=key%7、表长 10、<b>平方探测</b>（首次改题型）</li>
    </ul>
    <p class="small muted"><b>年年必考，而且只考"构造 + 算 ASL"。</b>把本节和 7.9 节练透，这 10 分稳拿。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：按学号找宿舍</h3>
  <div class="analogy">
    <span class="em">🏠</span>
    <div class="tx"><b>哈希 = "用学号直接算出宿舍号"。</b><br>
    · 规则：宿舍号 = 学号 % 100（除留余数）。<br>
    · 冲突：202415 和 202515 算出来都是 15 号房 —— <b>两个人抢一间</b>。<br>
    · 解决冲突的办法：<br>
    &nbsp;&nbsp;<b>线性探测</b>：15 号有人，就看 16、17……（排队往后挪）<br>
    &nbsp;&nbsp;<b>平方探测</b>：15 有人，试 16（+1²）、14（−1²）、19（+2²）……（跳着找，减少扎堆）<br>
    &nbsp;&nbsp;<b>拉链法</b>：15 号房里挂一串床位（一个地址挂一条链表）</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：四种冲突处理方法</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>方法</th><th>公式</th><th>特点</th></tr></thead>
    <tbody>
      <tr><td><b>线性探测</b></td><td>$H_i=(H(key)+i)\bmod m$</td><td>简单；但会"<b>堆积</b>"（连续占满一片）</td></tr>
      <tr><td><b>平方探测</b></td><td>$H_i=(H(key)\pm i^2)\bmod m$</td><td>减少堆积；<b>但未必能探测到所有位置</b></td></tr>
      <tr><td><b>拉链法</b></td><td>同义词挂成链表</td><td>不占别的地址；<b>删除方便</b></td></tr>
      <tr><td><b>再散列</b></td><td>换一个哈希函数重算</td><td>计算量大，少用</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">哈希函数：除留余数法（考试只用这一种）</div>
    $$H(key)=key\bmod p,\qquad p\le m\ \text{且}\ p\ \text{为质数}$$
    <div class="note">$m$ 是表长。取质数是为了<b>让关键字分布更均匀</b>（合数会让某些位重复）。
    <b>这个 $p$ 后面会决定"失败 ASL 的分母"</b>，务必记住它。</div>
  </div>
  <div class="prose">
    <p><b>装填因子</b> $\alpha=\dfrac{n}{m}$（已存元素数 / 表长）。$\alpha$ 越大，冲突越多，ASL 越大。
    <b>哈希表的 ASL 只与 $\alpha$ 有关，与表长无关</b>——这是"2016-17 判断 9"的考点（原句说"与处理冲突的方法无关"，答案是错）。</p>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>除留余数取质数；线性往后、平方跳、拉链挂串</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：构造哈希表（真题步骤）</h3>
  <div class="sop">
    <div class="st"><b>按题目给的哈希函数，逐个算 H(key)</b>，写在草稿上。</div>
    <div class="st"><b>空位就放</b>；<b>冲突就按规则挪</b>（线性 +1,+2…；平方 ±1²,±2²…；拉链挂链表）。</div>
    <div class="st"><b>每放一个就记下"比较了几次"</b>（探测次数），这是算 ASL 的原始数据。</div>
    <div class="st"><b>画成表格</b>：地址 0~m−1 一行、关键字一行、比较次数一行。</div>
  </div>
  <div class="prose">
    <p><b>真题演算（2016 春）</b>：关键字 (6,40,23,1,68,33,84,27,42,11,36,53)，H=key%13，线性探测，ht[0..13]。</p>
    <p class="small">6→6；40→1；23→10；1→1 冲突→2；68→3；33→7；84→6 冲突→7 冲突→8；27→1 冲突→2→3→4；
    42→3 冲突→4→5；11→11；36→10 冲突→11→12；53→1 冲突→2…→9。</p>
    <p><b>表</b>：0空，1:40，2:1，3:68，4:27，5:42，6:6，7:33，8:84，9:53，10:23，11:11，12:36，13空</p>
    <p><b>比较次数</b>：1,2,1,4,3,1,1,3,9,1,1,3（按关键字顺序）→ Σ=30，ASL成功 = 30/12 = <b>2.5</b> ✔ 与官方答案一致</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：线性探测 + 平方探测</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">注意 <code>(h + i) % M</code> 里的取模——<b>线性探测是环形的</b>，走到表尾会绕回 0。
  这一点在手算时也要照做（2018-19 那题就有绕回）。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：平方探测写成 +1,+2,+3。</b>
  那是线性探测。平方探测是 <b>±1², ±2², ±3²</b>，即 +1,−1,+4,−4,+9…</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：线性探测不取模。</b>
  走到表尾要<b>绕回 0</b>（<code>% M</code>），否则会越界。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为"哈希表查找一定是 O(1)"。</b>
  理想情况是 $O(1)$，但有冲突时要探测，实际是 $O(1+\alpha)$ 量级。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：把"比较次数"记成"地址"。</b>
  ASL 要的是<b>比较次数</b>，不是最终存放的地址。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 关键字 {32,13,49,24,38,21,4,12}，H=(key×3)%11，线性探测，表长 11。构造哈希表。</summary>
    <div class="ex-body">
      <p>32→96%11=8；13→39%11=6；49→147%11=4；24→72%11=6 冲突→7；38→114%11=4 冲突→5；
      21→63%11=8 冲突→9；4→12%11=1；12→36%11=3。</p>
      <p><b>表</b>：0空，1:4，2空，3:12，4:49，5:38，6:13，7:24，8:32，9:21，10空</p>
      <p class="small muted">这就是 2019-20 综合题 2 的原题（表长 0~10 共 11 个位置）。</p>
    </div>
  </details>
  <div class="quiz" data-q="s7-8-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>采用除留余数法构造哈希函数时，模数 p 通常取（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>任意正整数</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>表长 m 的倍数</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>不大于表长 m 的最大质数</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>2 的幂</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>取质数能让关键字散列更均匀；取 2 的幂或合数会让某些位重复，冲突集中。</div>
  </div>
</section>
`
  },

  /* ==================== 7.9 哈希 ASL ==================== */
  "s7-9": {
    codes: {
      c1: {
        name: "asl_hash.c", hl: [5, 9, 14], src: String.raw`/* 成功 ASL：对每个【已存元素】数它被找到需要比较几次，再除以【元素个数 n】 */
double ASL_Succ(int cmp[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += cmp[i];
    return (double)s / n;              /* ★分母 = 元素个数 */
}

/* 失败 ASL：对每个【可能的哈希地址】数"要比较几次才能确定它不在表里"，再除以【模数 p】 */
double ASL_Fail(int HT[], int M, int p) {
    int s = 0;
    for (int h = 0; h < p; h++) {      /* ★只遍历 0..p-1 这 p 个入口 */
        int i = 0;
        while (HT[(h + i) % M] != 0) i++;   /* 一直比到遇到空位 */
        s += i + 1;                    /* ★+1 是"最后那次遇到空位的比较" */
    }
    return (double)s / p;              /* ★★分母 = 模数 p，不是表长 M！ */
}
/* 这一条就是全书第一送命题：表长 14、模数 13 时，分母写 13 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：5 套全中，且"失败 ASL"是压轴一问</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春（13 分）</b>：ASL成功 = 30/12 = 2.5；ASL失败 = 91/13 = 7</li>
      <li><b>2018-19（10 分）</b>：ASL成功 = 16/10 = 1.6；ASL失败 = 35/13</li>
      <li><b>2019-20（10 分）</b>：ASL成功 = 11/8 = 1.375；ASL失败 = 39/11</li>
      <li><b>2020-21（10 分）</b>：只问 ASL成功 = 15/8</li>
    </ul>
    <p class="small muted"><b>每题都有"成功"这一问，"失败"考了 3 次。</b>而失败那一问的分母，就是全卷最容易丢分的地方。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：失败 ASL 到底在数什么？</h3>
  <div class="analogy">
    <span class="em">🎯</span>
    <div class="tx"><b>假设你要找一个"不存在的学号"，会发生什么？</b><br>
    先算哈希地址（比如算出 6 号房），去 6 号房看：<b>有人，但不是我要的</b> → 按规则看 7 号 → 还是不对 → 看 8 号……<br>
    <b>直到遇到"空房间"才能确定：这人根本没住进来。</b><br><br>
    所以"失败 ASL"数的是：<b>从每个可能的入口出发，走到第一个空位要经过几个房间</b>（含最后那个空房间）。</div>
  </div>
  <div class="prose">
    <p><b>关键问题：从哪些入口出发？</b>只有<b>哈希函数能算出来的那些地址</b>。
    H(key)=key%13 只能算出 0~12，共 <b>13 个入口</b>——所以分母是 13，不是表长 14。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：两个 ASL 的对错判据</h3>
  <div class="formula">
    <div class="lab">两个分母（全书最贵的一条）</div>
    $$ASL_{\text{成功}}=\frac{\sum \text{每个元素的比较次数}}{\boxed{n\ (\text{元素个数})}}\qquad
    ASL_{\text{失败}}=\frac{\sum \text{每个入口的探测次数}}{\boxed{p\ (\text{模数，不是表长！})}}$$
    <div class="note"><b>铁证（2016 春真题）</b>：H(key)=key%13，哈希表 ht[0..13] —— <b>表长是 14</b>，
    但官方答案的失败 ASL 写成 $\frac{1+13+12+\cdots+2}{13}=\frac{91}{13}=7$ —— <b>分母 13、共 13 项</b>。</div>
  </div>
  <div class="prose">
    <h4>为什么 13 号单元不参与？</h4>
    <p>因为 <code>key%13</code> 的结果永远落在 0~12，<b>13 号单元永远不会被直接散列到</b>。
    它只能被"线性探测绕过来"占用，不是"入口"。<b>失败时要平均的是"入口"，不是"格子"。</b></p>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>题目给的条件</th><th>ASL成功分母</th><th>ASL失败分母</th></tr></thead>
    <tbody>
      <tr><td>H(key)=key%13，表长 14</td><td class="c">12（元素个数）</td><td class="c"><b>13</b>（模数）</td></tr>
      <tr><td>H=key%7，表长 10</td><td class="c">8</td><td class="c"><b>7</b></td></tr>
      <tr><td>H=(3key)%11，地址 0~10</td><td class="c">8</td><td class="c"><b>11</b></td></tr>
      <tr><td>拉链法</td><td class="c">元素个数</td><td class="c">表长 m（每个地址一条链）</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>成功数人，失败数门</b>」—— 成功按"元素"平均，失败按"入口（模数）"平均</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：失败 ASL 的完整算法</h3>
  <div class="sop">
    <div class="st"><b>先画出最终哈希表</b>（哪些地址有元素、哪些是空）。</div>
    <div class="st"><b>对每个地址 h = 0 ~ p−1</b>：从 h 开始按探测规则往后数，<b>数到"遇到空位"为止</b>，把这个次数记下来（含最后那次空位比较）。</div>
    <div class="st"><b>把这 p 个数加起来</b>。</div>
    <div class="st"><b>除以 p</b>（模数），得到 ASL失败。</div>
  </div>
  <div class="prose">
    <p><b>真题演算（2018-19）</b>：表为 0空、1:27、2:40、3:3、4:29、5空、6:19、7:33、8:71、9空、10:23、11:11、12:36。</p>
    <p>逐地址数（线性探测，遇空即停）：</p>
    <p class="small">h=0：t[0] 空 → 1　　h=1：1,2,3,4,5空 → 5　　h=2：2,3,4,5 → 4　　h=3：3,4,5 → 3　　h=4：4,5 → 2<br>
    h=5：5 空 → 1　　h=6：6,7,8,9空 → 4　　h=7：7,8,9 → 3　　h=8：8,9 → 2　　h=9：1<br>
    h=10：10,11,12,0空 → 4　　h=11：11,12,0 → 3　　h=12：12,0 → 2</p>
    <p>Σ = 1+5+4+3+2+1+4+3+2+1+4+3+2 = <b>35</b> ⇒ ASL失败 = 35/13 ≈ <b>2.69</b> ✔ 与官方答案 35/13 一致</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：两个分母的对比</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">把 <code>ASL_Fail</code> 里那个 <code>p</code> 记住：<b>它是模数，不是 <code>M</code>（表长）</b>。
  代码里两个变量故意分开命名，就是为了提醒这件事。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑（这一节全是坑）</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：失败 ASL 除以表长。</b>
  <b>全书第一送命题。</b>2016 春表长 14、模数 13，官方答案分母是 13。除以 14 就全错。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：数到最后"有元素"就停。</b>
  必须数到<b>遇到空位</b>——空位才是"确定没有"的证据。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：忘了最后那次"遇到空位"的比较。</b>
  比如 h=0 本身就是空，答案是 <b>1</b>（不是 0）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：成功 ASL 除以表长。</b>
  成功只对"已有的元素"平均，分母是<b>元素个数</b>（2019-20 是 8，不是 11）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 5：线性探测绕回时忘了继续数。</b>
  h=10 在 13 个格子的表里会走到 12 再绕到 0——<b>绕回也要算</b>，这正是 2018-19 那道题 h=10 得 4 的原因。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题（真题原题）</h3>
  <details class="ex"><summary>例 1 ｜ 2016 春：12 个关键字、H=key%13、ht[0..13]、线性探测。求 ASL成功 与 ASL失败。</summary>
    <div class="ex-body">
      <p>比较次数（6,40,23,1,68,33,84,27,42,11,36,53）：1,1,1,2,1,1,3,4,3,1,3,9 ——<b>注意按关键字原序</b>。</p>
      <p>Σ = 30 ⇒ ASL成功 = 30/12 = <b>2.5</b>。</p>
      <p>失败：13 个入口，逐个数到空位：(1,13,12,11,10,9,8,7,6,5,4,3,2) ⇒ Σ = 91 ⇒ ASL失败 = 91/13 = <b>7</b>。</p>
      <p class="small muted">这就是"分母 13 不是 14"的铁证。若除以 14 得 6.5，<b>判 0 分</b>。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 2020-21：8 个关键字、H=key%7、表长 10、平方探测。求 ASL成功。</summary>
    <div class="ex-body">
      <p>表：0:14、1:1、2:9、3:23、4:84、6:55、7:20、9:27。</p>
      <p>比较次数：14:1、1:1、9:1、23:2、84:3、27:4、55:1、20:2 ⇒ Σ = <b>15</b>，ASL成功 = 15/8 = <b>1.875</b>。</p>
      <p class="small muted">官方答案写 15/8 ✔。平方探测要注意 27 走了 6→7→0→9 共 4 次。</p>
    </div>
  </details>
  <div class="quiz" data-q="s7-9-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>哈希函数 H(key)=key%13，哈希表长度为 14（ht[0..13]），线性探测处理冲突。则计算<b>查找失败</b>的平均查找长度时，分母应为（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>14（表长）</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>13（模数）</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>12（元素个数）</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>15</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>哈希函数只能算出 0~12 这 <b>13 个入口</b>，13 号单元不是入口，不该平摊。
    <b>2016 春真题的官方答案就是 91/13 = 7。</b>这是全书最容易丢分的 3 分。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2016spring"><span class="yr">2016春</span><span class="qt">计算 1（13 分）：成功 2.5、失败 91/13=7（分母 13 的铁证）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">综合 1（10 分）：成功 1.6、失败 35/13</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">综合 2（10 分）：成功 1.375、失败 39/11</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">综合 2（10 分）：平方探测、成功 15/8</span><span class="ar">→</span></a>
</section>
`
  }

});
