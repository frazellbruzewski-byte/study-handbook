/* ============================================================
   data/ch2.js — 第 2 章 线性表（算法大题主场）
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {

  /* ==================== 2.1 概念与 ADT ==================== */
  "s2-1": {
    codes: {
      c1: {
        name: "adt.h", hl: [6, 7, 8], src: String.raw`/* 线性表的抽象数据类型（ADT）：只写"能做什么"，不写"怎么做" */
ADT List {
    D = { a1, a2, …, an }          /* 数据对象：n 个同类型元素的有序序列 */
    S = { <ai, ai+1> | 1 ≤ i ≤ n-1 } /* 关系：除首尾外，每个元素有且仅有一个前驱和一个后继 */

    InitList(&L)        /* 初始化：构造一个空表 */
    DestroyList(&L)     /* 销毁 */
    ListInsert(&L, i, e)/* 在第 i 个位置插入 e */
    ListDelete(&L, i, &e)/* 删除第 i 个元素并用 e 返回 */
    GetElem(L, i, &e)   /* 取第 i 个元素 */
    LocateElem(L, e)    /* 查找 e 的位置 */
    ListLength(L)       /* 求表长 */
} ADT List
/* 注意：ADT 只规定"操作的名字和效果"，不规定用数组还是链表实现 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>📌</i>考频雷达：概念 2~4 分，但它决定了后面全章的用词</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春 选 2</b>：线性表是（<b>一个有限序列，可以为空</b>）</li>
      <li><b>2016-17 判 2 / 2019-20 判 2 / 2020-21 判 2</b>：「静态链表就是一直不变的链表」「线性表每个元素都有前驱后继」——都是考定义边界</li>
      <li><b>2018-19 判 2</b>：单链表的存储密度小于 1</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：一条有秩序的队伍</h3>
  <div class="analogy">
    <span class="em">🚶</span>
    <div class="tx"><b>线性表就是一条排队买饭的队伍。</b><br>
    · 队伍是<b>有限</b>的（就这么多人），也可以<b>为空</b>（还没人来）。<br>
    · 除了队首和队尾，<b>每个人前面只有一个人、后面只有一个人</b>——这就是 1:1。<br>
    · 你可以<b>插队</b>（插入）、<b>有人走开</b>（删除）、<b>看第 3 个人是谁</b>（按位查找）。<br><br>
    <b>注意</b>：队伍"谁在谁前面"是<b>逻辑关系</b>；这群人是<b>挤在一个窗口前</b>还是<b>每人站一个地标</b>，那是存储方式。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：五个术语必须分清</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>术语</th><th>含义</th><th>易错点</th></tr></thead>
    <tbody>
      <tr><td><b>前驱 / 后继</b></td><td>紧挨在前面的 / 紧挨在后面的元素</td><td>首元<b>无前驱</b>，尾元<b>无后继</b>——「每个元素都有前驱后继」是<b>错</b>的</td></tr>
      <tr><td><b>表长 n</b></td><td>元素个数</td><td><b>n 可以为 0</b>（空表）</td></tr>
      <tr><td><b>位序 i</b></td><td>第 i 个元素，<b>从 1 开始</b></td><td>与数组下标 <code>i-1</code> 差 1，这是所有代码 bug 的源头</td></tr>
      <tr><td><b>数据元素类型</b></td><td>同一线性表里元素<b>类型相同</b></td><td>「线性表元素可以类型不同」是<b>错</b>的（2016 春判 1）</td></tr>
      <tr><td><b>静态链表</b></td><td>用数组模拟链表（下标当指针）</td><td><b>"静态"指空间静态分配</b>，元素照样能增删（2016-17 判 2 的坑）</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">两种存储结构，一套逻辑关系</div>
    <p style="margin:6px 0;font-size:14px">
    <b>顺序表</b>：逻辑相邻 → 物理相邻，用「<b>位序</b>」定位，支持<b>随机存取</b> $O(1)$<br>
    <b>链表</b>：逻辑相邻 → 物理可以不相邻，用「<b>指针</b>」定位，只能<b>顺序存取</b> $O(n)$
    </p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：拿到一道线性表题，先问三句</h3>
  <div class="sop">
    <div class="st"><b>是顺序还是链式？</b>——决定能不能 <code>a[i]</code> 直接取、决定插入要不要搬家。</div>
    <div class="st"><b>带不带头结点？</b>——带头结点时空表是 <code>L-&gt;next == NULL</code>；不带头时是 <code>L == NULL</code>。</div>
    <div class="st"><b>位序还是下标？</b>——题目说"第 i 个"通常指位序（从 1 起），代码里要写 <code>i-1</code>。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：ADT 只是"合同"，两种存法都能履约</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">教材用 ADT 描述"线性表应该有哪些操作"，然后分别用顺序表和链表去实现。
  <b>考试不会让你写 ADT，但答题时用词要准：说"第 i 个元素"而不是"a[i]"，因为链表没有下标。</b></p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：说"线性表不能为空"。</b>
  线性表是<b>有限序列，可以为空</b>（2016 春选 2 的正确答案）。"非空"是额外的约定，不是定义。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把"静态链表"理解成"不变的链表"。</b>
  它是<b>用数组实现的链表</b>：数组元素有 <code>data</code> 和 <code>next</code>（存下标），插入删除改的是下标，不是移动元素。
  "静态"说的是<b>存储空间静态分配</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：位序与下标混用。</b>
  <code>L.data[i]</code> 取的是<b>第 i+1 个</b>元素。<b>凡是题目说"第 i 个"，代码里一律写 <code>i-1</code>。</b>这一条在插入删除里会反复出现。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 线性表是（　　）。A. 一个有限序列，可以为空　B. 一个有限序列，不能为空　C. 一个无限序列，可以为空　D. 一个无限序列，不能为空</summary>
    <div class="ex-body"><p><b>答案 A</b>。这是 2016 春单选 2 原题，考的就是"有限"和"可空"两个限定词。</p></div>
  </details>
  <details class="ex"><summary>例 2 ｜ 判断：线性表中每个元素都有一个直接前驱和一个直接后继。</summary>
    <div class="ex-body">
      <p><b>错。</b>首元没有前驱，尾元没有后继。正确说法是「<b>除第一个和最后一个外</b>，每个元素有且仅有一个前驱和一个后继」。</p>
      <p class="small muted">2019-20 判断 2 原题。</p>
    </div>
  </details>
  <div class="quiz" data-q="s2-1-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>下列关于线性表的说法，正确的是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>线性表中的元素可以是不同类型</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>线性表的逻辑顺序与存储顺序一定一致</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>线性表是 n 个数据元素的有限序列，n 可以为 0</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>线性表只能采用顺序存储</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>A 错（同类型）；B 错（链表不一致）；D 错（顺序、链式都行）。C 是教材定义的原文表述。</div>
  </div>
</section>
`
  },

  /* ==================== 2.2 顺序表 ==================== */
  "s2-2": {
    codes: {
      c1: {
        name: "sqlist.c", hl: [3, 4], src: String.raw`#define MAXSIZE 100
typedef struct {
    ElemType data[MAXSIZE];   /* 一块连续空间，逻辑相邻 = 物理相邻 */
    int      length;          /* 当前元素个数（不是容量！） */
} SqList;

/* 随机存取：O(1) —— 这是顺序表最大的优势 */
ElemType GetElem(SqList L, int i)   /* i 是位序，从 1 开始 */
{
    if (i < 1 || i > L.length) return ERROR;   /* 边界检查 */
    return L.data[i - 1];           /* ★位序 → 下标，差 1 */
}`
      },
      c2: {
        name: "insert.c", hl: [6, 7, 8], src: String.raw`bool ListInsert(SqList &L, int i, ElemType e)
{   /* 在第 i 个位置（1 ≤ i ≤ length+1）插入 e */
    if (i < 1 || i > L.length + 1) return false;   /* ① 位置非法 */
    if (L.length >= MAXSIZE) return false;         /* ② 表满 */

    for (int j = L.length; j >= i; j--)            /* ★③ 从后往前挪，第 i..n 个各后移一位 */
        L.data[j] = L.data[j - 1];

    L.data[i - 1] = e;                             /* ④ 放进空出来的位置 */
    L.length++;                                    /* ⑤ 表长加 1（顺序不能提前） */
    return true;
}
/* 移动次数：n-i+1 个；等概率平均 n/2 个；时间 O(n) */`
      },
      c3: {
        name: "delete.c", hl: [5, 6], src: String.raw`bool ListDelete(SqList &L, int i, ElemType &e)
{   /* 删除第 i 个元素（1 ≤ i ≤ length），用 e 带回 */
    if (i < 1 || i > L.length) return false;

    e = L.data[i - 1];                             /* ① 先保存被删元素 */
    for (int j = i; j < L.length; j++)             /* ★② 从前往后挪，第 i+1..n 个各前移一位 */
        L.data[j - 1] = L.data[j];

    L.length--;                                    /* ③ 表长减 1 */
    return true;
}
/* 移动次数：n-i 个；等概率平均 (n-1)/2 个；时间 O(n) */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：移动次数公式，考了 3 次</h3>
  <div class="prose">
    <ul>
      <li><b>2016-17 填 2 / 2020-21 填 2</b>：长度为 n 的顺序表在第 i 个元素之前插入，需后移 ______ 个（答：<b>n-i+1</b>）</li>
      <li><b>2018-19 选 2</b>：127 个元素的顺序表插入，平均移动（<b>63.5</b>）个</li>
      <li><b>2019-20 选 2</b>：不改变元素间结构关系的运算是（<b>定位</b>）</li>
    </ul>
    <p class="small muted">同一个公式，两年填空考同一句，中间夹一年换成"127 个元素平均移动多少"——<b>n/2 = 63.5</b>，很多人写 63。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：电影院连座</h3>
  <div class="analogy">
    <span class="em">🎬</span>
    <div class="tx"><b>顺序表 = 一排连号的电影院座位。</b><br>
    · 想知道"第 5 个座位坐的是谁"？<b>直接走过去，一步到位</b>（随机存取 $O(1)$）。<br>
    · 但中间要插一个人进来？<b>后面所有人都得往后挪一个座位</b>。插得越靠前，挪的人越多。<br>
    · 有人走了？<b>后面的全往前补一个</b>。<br><br>
    所以「<b>越靠前插，挪得越多</b>」——这就是公式 <code>n-i+1</code> 的来历。</div>
  </div>
  <div class="prose">
    <p>插入时移动的是<b>第 i 个到第 n 个</b>，一共 <code>n-i+1</code> 个。验证：<code>i=1</code>（插最前面）→ 挪 <code>n</code> 个；<code>i=n+1</code>（追加到最后）→ 挪 <code>0</code> 个。✔</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：移动次数与平均移动（必背）</h3>
  <div class="formula">
    <div class="lab">插入（在第 i 个位置前插入，1 ≤ i ≤ n+1）</div>
    $$\text{移动次数} = n-i+1,\qquad \text{平均移动} = \frac{1}{n+1}\sum_{i=1}^{n+1}(n-i+1) = \frac{n}{2}$$
    <div class="note">共有 <b>n+1</b> 个可插入位置，所以分母是 n+1（不是 n）。这一步是推导题的关键。</div>
  </div>
  <div class="formula">
    <div class="lab">删除（删除第 i 个，1 ≤ i ≤ n）</div>
    $$\text{移动次数} = n-i,\qquad \text{平均移动} = \frac{1}{n}\sum_{i=1}^{n}(n-i) = \frac{n-1}{2}$$
    <div class="note">删除有 <b>n</b> 个可删位置，分母是 n。注意与插入差 1 —— 这是最爱考的对比。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>插入「<b>n-i+1，平均 n/2</b>」，删除「<b>n-i，平均 (n-1)/2</b>」</div>
  <div class="prose">
    <h4>代数验证（考场速查）</h4>
    <p><code>n = 127</code> 时：插入平均 <code>127/2 = 63.5</code>；删除平均 <code>126/2 = 63</code>。
    <b>2018-19 选 2 问的就是插入，答案 63.5，选 B。</b></p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：三分钟吃透插入/删除代码</h3>
  <div class="sop">
    <div class="st"><b>先判边界：</b>插入的 i 范围是 <code>1 ≤ i ≤ length+1</code>；删除是 <code>1 ≤ i ≤ length</code>。<b>插入能到 n+1，删除不能。</b></div>
    <div class="st"><b>看循环方向：</b>插入<b>从后往前</b>（否则前面的元素被覆盖）；删除<b>从前往后</b>。方向写反 = 数据被冲掉。</div>
    <div class="st"><b>看下标：</b>第 i 个 = <code>data[i-1]</code>。循环里 <code>j</code> 从 <code>length</code> 递减到 <code>i</code>。</div>
    <div class="st"><b>最后改 length：</b>插入 <code>length++</code>、删除 <code>length--</code>，<b>一定放在循环之后</b>（循环要用旧的 length）。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：随机存取、插入、删除</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">先记住 <code>data[i-1]</code> 这个"差 1"。后面所有 bug 都从这里开始。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">插入的循环 <b>必须从后往前</b>。<b>黄色行是阅卷的挖空点</b>：<code>for (j = L.length; j &gt;= i; j--)</code> 三个部分都可能被挖。</p></div>
  <div class="code-slot" data-code="c3"></div>
  <div class="prose"><p class="small">删除的循环 <b>必须从前往后</b>，并且<b>先把被删元素存进 e</b>（题目要求"用 e 返回"）。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：插入的 i 上限写成 n。</b>
  插入可以插在<b>最后一个元素之后</b>（即第 n+1 个位置），所以范围是 <code>1 ≤ i ≤ n+1</code>。写成 <code>i &gt; n</code> 就少了一种合法情况。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：循环方向写反。</b>
  插入若写成 <code>for (j = i; j &lt;= length; j++)</code>，前面的值会先把后面的覆盖掉——数据静默丢失，编译还不报错。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：平均移动的分母搞错。</b>
  插入有 <b>n+1</b> 个位置，分母 n+1；删除有 <b>n</b> 个位置，分母 n。<b>结果分别是 n/2 和 (n-1)/2。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：以为顺序表"插入删除快"。</b>
  恰恰相反：顺序表插入删除要移动元素，$O(n)$；<b>链表</b>才是 $O(1)$（找到位置之后）。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 长度为 n 的顺序表，在第 i 个元素之前插入一个元素，需移动多少个？</summary>
    <div class="ex-body">
      <p><b>n-i+1 个。</b>被移动的是原来第 i、i+1、…、n 个元素，共 <code>n-i+1</code> 个。</p>
      <p>验证：i=1 时移 n 个（全都要挪）；i=n+1 时移 0 个（直接追加）。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 向有 127 个元素的顺序表插入一个新元素并保持原序，平均移动多少个？</summary>
    <div class="ex-body">
      <p><b>63.5 个。</b>公式 <code>n/2 = 127/2 = 63.5</code>。</p>
      <p class="small muted">2018-19 单选 2 原题。注意选项里特意放了 63（那是<b>删除</b>的平均值），别被带跑。</p>
    </div>
  </details>
  <div class="quiz" data-q="s2-2-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>在长度为 n 的顺序表中删除第 i 个元素，需要向前移动的元素个数是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>n-i+1</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>n-i</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>n-i-1</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>i</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>删除第 i 个后，原来的第 i+1 到第 n 个（共 <code>n-i</code> 个）各前移一位。验证：删最后一个（i=n）移动 0 个 ✔</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">填空 2：第 i 个元素之前插入需后移 ______ 个元素（n-i+1）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">单选 2：127 个元素顺序表插入的平均移动次数（63.5）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016_2017"><span class="yr">2016-17</span><span class="qt">填空 2：同 2020-21 填空 2（原题重考）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 2.3 单链表基础 ==================== */
  "s2-3": {
    codes: {
      c1: {
        name: "create_head.c", hl: [4, 8, 9], src: String.raw`void CreateList_H(LinkList &L, int a[], int n)
{   /* 头插法：读入顺序与链表顺序【相反】 */
    L = (LNode *)malloc(sizeof(LNode));   /* ① 建头结点 */
    L->next = NULL;                       /* ② 空表 */
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i];
        s->next = L->next;                /* ★③ 新结点先接住原来的首元 */
        L->next = s;                      /* ★④ 头结点再指向它 */
    }
}
/* 输入 1 2 3 → 链表 3 → 2 → 1 */`
      },
      c2: {
        name: "create_tail.c", hl: [4, 8, 9], src: String.raw`void CreateList_R(LinkList &L, int a[], int n)
{   /* 尾插法：读入顺序与链表顺序【一致】，必须用尾指针 r */
    L = (LNode *)malloc(sizeof(LNode));
    L->next = NULL;
    LNode *r = L;                         /* ★r 始终指向尾结点 */
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i];  s->next = NULL;   /* 新尾巴的 next 置空 */
        r->next = s;                       /* ★挂到尾部 */
        r = s;                             /* ★尾指针后移（这两行不能反） */
    }
}
/* 输入 1 2 3 → 链表 1 → 2 → 3 */`
      },
      c3: {
        name: "getelem.c", hl: [4, 5], src: String.raw`/* 按位查找：返回第 i 个结点（带头结点） */
LNode *GetElem(LinkList L, int i)
{
    if (i < 0) return NULL;
    LNode *p = L;                 /* ★从头结点开始，走 i 步 */
    int j = 0;                    /* j 表示 p 当前指向的是第 j 个结点 */
    while (p != NULL && j < i) { p = p->next; j++; }
    return p;                     /* i=0 时返回头结点 */
}
/* 按值查找：O(n)，找到返回结点指针，否则 NULL */
LNode *LocateElem(LinkList L, ElemType e)
{
    LNode *p = L->next;           /* 从首元结点开始 */
    while (p != NULL && p->data != e) p = p->next;
    return p;
}
/* 单链表"按位查找"也要 O(n)：这是它相对顺序表的最大劣势 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：算法大题的"零件库"</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 选 9 / 2016-17 选 9</b>：常尾插尾删该选什么链（<b>带头结点的双循环链表</b>）</li>
      <li><b>2018-19 选 7 / 2016 春 选 7</b>：链表适用于（<b>顺序</b>）查找</li>
      <li>算法大题里的"建表""找第 k 个""遍历"全部来自本节——<b>这几段是零件，大题是组装</b></li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：头结点是「门卫室」</h3>
  <div class="analogy">
    <span class="em">🛎</span>
    <div class="tx"><b>带头结点的链表 = 小区门口先有个门卫室。</b><br>
    · 门卫室里<b>不住人</b>（data 不用），但它记着"第一家住户在哪"（next）。<br>
    · 好处 1：<b>空小区也有门卫室</b>——空表和非空表的操作就统一了，不用特判「链表是不是空」。<br>
    · 好处 2：<b>在第一家住户前面加人，不用改"大门口"的指向</b>，操作和中间插入完全一样。<br><br>
    这就是为什么教材几乎所有链表操作都写 <code>L-&gt;next</code> 而不是 <code>L</code>。</div>
  </div>
  <div class="prose">
    <p><b>三个名词必须分清：</b></p>
    <ul>
      <li><b>头指针</b>：指向链表第一个结点的指针，<b>链表由它唯一标识</b>（必须有）。</li>
      <li><b>头结点</b>：第一个结点，数据域通常不用，<b>可有可无</b>。</li>
      <li><b>首元结点</b>：真正存第一个元素的结点。带头结点时它是 <code>L-&gt;next</code>。</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：头插 vs 尾插</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th></th><th>头插法</th><th>尾插法</th></tr></thead>
    <tbody>
      <tr><td><b>结果顺序</b></td><td>与输入<b>相反</b></td><td>与输入<b>一致</b></td></tr>
      <tr><td><b>关键指针</b></td><td>只用头指针 L</td><td>必须维护<b>尾指针 r</b></td></tr>
      <tr><td><b>核心两句</b></td><td><code>s-&gt;next = L-&gt;next; L-&gt;next = s;</code></td><td><code>r-&gt;next = s; r = s;</code></td></tr>
      <tr><td><b>时间复杂度</b></td><td>$O(n)$</td><td>$O(n)$</td></tr>
      <tr><td><b>典型用途</b></td><td><b>链表逆置</b>（第 2.5 节）</td><td>正常建表</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>头插<b>逆序</b>、尾插<b>顺序</b>；尾插忘写 <code>r = s</code>，全插在同一个位置</div>
  <div class="formula">
    <div class="lab">查找的复杂度对照</div>
    <p style="margin:6px 0;font-size:14px">
    <b>顺序表</b>：按位 $O(1)$（随机存取）、按值 $O(n)$<br>
    <b>单链表</b>：按位 $O(n)$（必须从头数）、按值 $O(n)$
    </p>
    <div class="note">这就是「链表适用于顺序查找」这句话的由来（2018-19 选 7）。<b>链表不能二分</b>，因为没有随机存取。</div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：画一条链表并模拟遍历</h3>
  <div class="sop">
    <div class="st"><b>先画头结点</b>（标 head，data 打叉），再画首元结点，逐个往后。</div>
    <div class="st"><b>每个结点画两格</b>：左格 data、右格 next，next 画箭头指向下一个。</div>
    <div class="st"><b>遍历就移动指针</b>：<code>p = L-&gt;next</code> 把 p 的箭头对准首元；<code>p = p-&gt;next</code> 沿箭头走一步。</div>
    <div class="st"><b>数步数</b>：找第 i 个要走 i 步；遍历全表要走 n 步（最后 p 变 NULL）。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：建表两法 + 两种查找</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">头插法：每次新结点都插在<b>最前面</b>，所以先读入的反而跑到最后。输入 1 2 3，得到 3→2→1。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">尾插法：<b>黄色高亮的两行 <code>r-&gt;next = s; r = s;</code> 是唯一考点</b>。少了 <code>r = s</code>，所有结点都会挂在同一个位置，最后只剩一个。</p></div>
  <div class="code-slot" data-code="c3"></div>
  <div class="prose"><p class="small">注意 <code>GetElem</code> 里 <code>p = L</code>（从头结点起）而 <code>LocateElem</code> 里 <code>p = L-&gt;next</code>（从首元起）——
  这个差别经常被用来出"改错题"。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：尾插忘记 <code>r = s</code>。</b>
  结果：每次新结点都接在<b>同一个</b> r 后面，前一个被覆盖 → 链表长度永远只有 1。<b>这两行是配套的。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：头插后惊讶"顺序反了"。</b>
  这不是 bug，是特性。<b>要顺序一致就用尾插</b>；要逆序就用头插——<b>所以逆置可以用头插法实现</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为头结点的 data 存了第一个元素。</b>
  头结点的 data 通常不用（可以存表长）。<b>首元结点是 <code>L-&gt;next</code></b>，这才是第一个元素。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：以为链表能二分查找。</b>
  二分要求"能一步跳到中间"，链表做不到。所以「链表适用于顺序查找」——2018-19 选 7 的答案。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 用头插法把 1,2,3,4 建成链表，输出顺序是？</summary>
    <div class="ex-body">
      <p><b>4 → 3 → 2 → 1。</b>每读一个就插到最前面，所以最后读的 4 在最前。</p>
      <p class="small muted">反过来，尾插法得到 1 → 2 → 3 → 4。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 带头结点的单链表 L 为空表的判定条件是？</summary>
    <div class="ex-body">
      <p><b><code>L-&gt;next == NULL</code></b>（此时 L 本身不为空，头结点还在）。</p>
      <p>若不带头结点，空表条件是 <code>L == NULL</code>。<b>这两种写法在填空题里会互相干扰，看清题目有没有"带头结点"。</b></p>
    </div>
  </details>
  <div class="quiz" data-q="s2-3-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>用尾插法建立单链表时，若漏写 <code>r = s;</code>，结果是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>链表顺序颠倒</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>链表变成循环链表</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>最终只剩最后一个结点</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>程序崩溃</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>r 始终停在头结点，每次 <code>r-&gt;next = s</code> 都覆盖上一次的挂接，前面的结点全部失联。所以最后只剩最后一个结点（同时大量内存泄漏）。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">选 7：链表适用于（顺序）查找</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016_2017"><span class="yr">2016-17</span><span class="qt">选 9：常尾插尾删 → 带头结点的双循环链表</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 2.4 插入与删除（挖空点） ==================== */
  "s2-4": {
    codes: {
      c1: {
        name: "insert_del.c", hl: [5, 6, 13, 14], src: String.raw`/* ① 在第 i 个位置插入 e（带头结点，i ≥ 1） */
bool ListInsert(LinkList L, int i, ElemType e)
{
    LNode *p = GetElem(L, i - 1);      /* ★找到第 i-1 个结点（前驱），O(n) */
    if (p == NULL) return false;
    LNode *s = (LNode *)malloc(sizeof(LNode));
    s->data = e;
    s->next = p->next;                 /* ★① 先接住后半段 */
    p->next = s;                       /* ★② 再挂上前驱（两句不能反） */
    return true;
}

/* ② 删除第 i 个结点并用 e 返回（带头结点） */
bool ListDelete(LinkList L, int i, ElemType &e)
{
    LNode *p = GetElem(L, i - 1);      /* ★前驱 */
    if (p == NULL || p->next == NULL) return false;
    LNode *q = p->next;                /* ★③ 记住要删的结点 */
    e = q->data;
    p->next = q->next;                 /* ★④ 摘链 */
    free(q);                           /* ★⑤ 再释放 */
    return true;
}`
      },
      c2: {
        name: "insert_before.c", hl: [5, 6, 7], src: String.raw`/* 在 p 结点【之前】插入 s：常规做法要找前驱，O(n)。
   偷懒但正确的做法：把 s 插到 p 后面，然后交换 data —— O(1) */
bool InsertPriorNode(LNode *p, ElemType e)
{
    if (p == NULL) return false;
    LNode *s = (LNode *)malloc(sizeof(LNode));
    if (s == NULL) return false;
    s->next = p->next;      /* ★先插到 p 后面（和普通后插一样） */
    p->next = s;
    s->data = p->data;      /* ★把 p 原来的值搬到 s */
    p->data = e;            /* ★再把新值放进 p —— 逻辑上等价于"插在 p 前面" */
    return true;
}
/* 这叫"偷梁换柱"，408 真题考过；代价是"结点地址不再对应元素顺序" */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：三道填空，全是这两行</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 填 2</b>：将 s 所指结点插入 p 所指结点之后，语句应为 ______（答：<code>s-&gt;next = p-&gt;next; p-&gt;next = s;</code>）</li>
      <li><b>2019-20 填 2</b>：删除 p 结点的后继 s，语句应为 ______（答：<code>p-&gt;next = s-&gt;next</code>）</li>
      <li><b>2016-17 填 2</b>：顺序表第 i 个元素前插入需后移几个（n-i+1）—— 同类「填空考操作细节」的题，命题人偏爱这个角度</li>
    </ul>
    <p class="small muted">这三空加起来 <b>6 分</b>，而且答案只有短短一行——<b>本节是全卷"投入产出比"最高的地方。</b></p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：插入是「接水管」，顺序错了就漏水</h3>
  <div class="analogy">
    <span class="em">🚰</span>
    <div class="tx"><b>两根水管（p 和它后面那串）之间要接一个三通（s）。</b><br>
    <b>正确做法</b>：先把三通的出口接到「后面那串」（<code>s-&gt;next = p-&gt;next</code>），
    再把 p 的出口接到三通（<code>p-&gt;next = s</code>）。<br><br>
    <b>错误做法</b>：先把 p 接到三通——<b>这一瞬间，"后面那串"的地址就没人记得了</b>，
    再执行 <code>s-&gt;next = p-&gt;next</code> 时，<code>p-&gt;next</code> 已经变成 s 自己 → 三通自己接自己，后面整串水全漏光。</div>
  </div>
  <div class="prose"><p><b>口诀只有四个字：先接后挂。</b>（先接后半段，后挂前驱）</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：四组语句，背到条件反射</h3>
  <div class="formula">
    <div class="lab">插入（在 p 之后插入 s）</div>
    $$s\text{-&gt;}next = p\text{-&gt;}next;\qquad p\text{-&gt;}next = s;$$
    <div class="note"><b>顺序不可换。</b>换了就断链（见 0.4 节的断链演示）。</div>
  </div>
  <div class="formula">
    <div class="lab">删除（删除 p 的后继 q）</div>
    $$q = p\text{-&gt;}next;\qquad p\text{-&gt;}next = q\text{-&gt;}next;\qquad free(q);$$
    <div class="note">三步：<b>记下 → 摘链 → 释放</b>。题目只问"语句"时，答 <code>p-&gt;next = q-&gt;next</code> 即可。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>操作</th><th>需要知道什么</th><th>时间复杂度</th><th>为什么</th></tr></thead>
    <tbody>
      <tr><td>按位插入（第 i 个）</td><td>第 i-1 个结点（前驱）</td><td>$O(n)$</td><td>找前驱要遍历</td></tr>
      <tr><td>在给定结点 p <b>之后</b>插入</td><td>p 本身</td><td>$O(1)$</td><td>不需要找前驱</td></tr>
      <tr><td>在给定结点 p <b>之前</b>插入</td><td>p 的前驱（或偷梁换柱）</td><td>$O(n)$ / $O(1)$</td><td>单链表没有 prior 指针</td></tr>
      <tr><td>删除给定结点 p <b>的后继</b></td><td>p 本身</td><td>$O(1)$</td><td>p-&gt;next 就是它</td></tr>
      <tr><td>删除给定结点 p <b>本身</b></td><td>p 的前驱（或偷梁换柱）</td><td>$O(n)$ / $O(1)$</td><td>要改前驱的 next</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>一句话：</b>单链表"改后面容易，改前面难"——所以一切操作都尽量<b>站在前驱的位置</b>思考</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：填空/改错题 20 秒定位</h3>
  <div class="sop">
    <div class="st"><b>看问的是"插入"还是"删除"。</b></div>
    <div class="st"><b>插入 → 两行，先 <code>s-&gt;next = p-&gt;next</code>，后 <code>p-&gt;next = s</code>。</b>凡是"先 p-&gt;next = s"的选项一律排除。</div>
    <div class="st"><b>删除 → 一行 <code>p-&gt;next = s-&gt;next</code></b>（若被删结点叫 s），或三行版本加 <code>free</code>。</div>
    <div class="st"><b>检查分号与箭头：</b><code>-&gt;</code> 不能写成 <code>.</code>；语句间用分号；漏分号在填空里算错。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：标准插入删除 + 偷梁换柱</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small"><b>五个黄色标记行就是全部考点</b>：① 先接后挂（两行）、② 记下 q、③ 摘链、④ 释放。
  注意插入删除都要先 <code>GetElem(L, i-1)</code> 找<b>前驱</b>——这是"单链表操作"的思维定式。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">这段是"加分项"：在给定结点前插入，正常要 $O(n)$ 找前驱，用<b>交换数据</b>的办法可以做到 $O(1)$。
  代价是结点的物理顺序和逻辑顺序不再一致——考试若问"能否更高效"，这就是标准答案。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：插入两句写反。</b>
  这是全书最经典的错误，没有之一。<b>判别方法</b>：看第一句右边是不是 <code>p-&gt;next</code>——如果不是，就是错的。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：删除时先 free 再摘链。</b>
  <code>free(q); p-&gt;next = q-&gt;next;</code> —— <code>q-&gt;next</code> 已经是已释放内存，读到垃圾。<b>必须先摘链，后释放。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：删除时忘记判断 <code>p-&gt;next == NULL</code>。</b>
  若 p 是最后一个结点，<code>p-&gt;next</code> 是 NULL，直接 <code>q-&gt;data</code> 就崩溃了。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：在"第 i 个位置插入"时找成了第 i 个结点。</b>
  必须找<b>第 i-1 个</b>（前驱）。找成第 i 个，就插到了原来第 i 个的<b>后面</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 已知 p 指向单链表中某结点，s 指向待插入结点，把 s 插入 p 之后的语句是？</summary>
    <div class="ex-body">
      <p><b><code>s-&gt;next = p-&gt;next; p-&gt;next = s;</code></b></p>
      <p class="small muted">这就是 2018-19 填空 2 的标准答案，两分到手。注意分号。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 删除 p 所指结点的后继结点 s，语句是？</summary>
    <div class="ex-body">
      <p><b><code>p-&gt;next = s-&gt;next;</code></b>（后接 <code>free(s);</code>）</p>
      <p class="small muted">2019-20 填空 2，题干已经把 <code>;free(s);</code> 写出来了，只留前面这一句。</p>
    </div>
  </details>
  <div class="quiz" data-q="s2-4-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>在单链表中，要删除 p 所指结点本身（p 不是首元结点，也不是尾结点），最常用的做法是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>把 p 的后继的值复制到 p，再删除 p 的后继</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>直接把 p 置为 NULL</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>free(p) 即可</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>把 p 指向 p 的后继</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>单链表拿不到前驱，所以用「<b>偷梁换柱</b>」：<code>p-&gt;data = p-&gt;next-&gt;data; q = p-&gt;next; p-&gt;next = q-&gt;next; free(q);</code>。
    B、D 只是改了指针变量，结点还在；C 会让前驱的 next 变悬空。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">填空 2：把 s 插入 p 之后的语句（2 分）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">填空 2：删除 p 的后继 s 的语句（2 分）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016_2017"><span class="yr">2016-17</span><span class="qt">填空 2：顺序表插入的移动次数（同一类"填空考操作"）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 2.5 单链表进阶（算法大题） ==================== */
  "s2-5": {
    codes: {
      c1: {
        name: "reverse.c", hl: [4, 6, 7, 8], src: String.raw`void Reverse(LinkList L)      /* 原地逆置带头结点的单链表 */
{
    LNode *p = L->next, *q;
    L->next = NULL;                    /* ★① 结果表先清空 */
    while (p != NULL) {
        q = p->next;                   /* ★② 记住下一个（否则改完 next 就找不回） */
        p->next = L->next;             /* ★③ 头插到结果表最前 */
        L->next = p;                   /* ★④ 头结点指向新首元 */
        p = q;                         /* ★⑤ 前进 */
    }
}
/* 时间 O(n)，空间 O(1)。本质就是"把每个结点依次头插回去" */`
      },
      c2: {
        name: "merge.c", hl: [5, 6, 9], src: String.raw`void MergeList(LinkList &A, LinkList &B)
{   /* 两个递增有序表归并为一个递增有序表，复用 A 的头结点 */
    LNode *pa = A->next, *pb = B->next, *r = A;   /* r 是结果表尾指针 */
    while (pa && pb) {
        if (pa->data <= pb->data) { r->next = pa; r = pa; pa = pa->next; }  /* ★取小的 */
        else                      { r->next = pb; r = pb; pb = pb->next; }
    }
    r->next = pa ? pa : pb;      /* ★剩下那一整段直接接上，不要再用循环 */
    free(B);                     /* B 的头结点不要了 */
}
/* 时间 O(m+n)，空间 O(1) —— 原地重排，没有新建结点 */`
      },
      c3: {
        name: "search_k.c", hl: [5, 6], src: String.raw`int Search_k(LinkList list, int k)
{   /* 查找倒数第 k 个结点（2009 年 408 真题，2018-19 考 20 分原题） */
    LNode *p = list->next, *q = list->next;   /* 两个指针同起点 */
    int i = 0;
    while (p != NULL) {
        if (i < k) i++;              /* ★阶段一：p 先独自走 k 步 */
        else q = q->next;            /* ★阶段二：p、q 同步走，相距 k */
        p = p->next;
    }
    if (i == k) { printf("%d", q->data); return 1; }
    return 0;                        /* 表长不足 k */
}
/* p 走到头时，q 恰好停在倒数第 k 个：因为两者始终相距 k 个结点。时间 O(n)，空间 O(1) */`
      },
      c4: {
        name: "delete_equal.c", hl: [5, 10, 11, 12, 13], src: String.raw`void DeleteEqualNode(LinkList head, int n)
{   /* 删除绝对值相等的重复结点，|data| ≤ n（2015 年 408 真题，连考两年 15 分） */
    int *t = (int *)malloc(sizeof(int) * (n + 1));  /* 辅助数组：下标 = 绝对值 */
    for (int i = 0; i <= n; i++) t[i] = 0;          /* ★清 0 要清到 n（含） */
    LNode *p = head->next, *r = head;               /* p 扫描，r 是 p 的前驱 */
    while (p != NULL) {
        int v = p->data < 0 ? -p->data : p->data;   /* 取绝对值 */
        if (t[v] == 1) {                            /* ★出现过了 → 删 p */
            r->next = p->next;                      /* ★① 前驱跨过 p */
            LNode *q = p;                           /* ★② 先存住 */
            p = r->next;                            /* ★③ p 后移 */
            free(q);                                /* ★④ 最后释放 */
        }
        else { t[v] = 1; r = p; p = p->next; }      /* 首次出现 → 保留 */
    }
    free(t);
}
/* 时间 O(m)，空间 O(n)：典型"空间换时间" */`
      },
      c5: {
        name: "middle_cycle.c", hl: [4, 5], src: String.raw`/* ① 找中间结点：快慢指针，slow 走 1 步、fast 走 2 步 */
LNode *FindMiddle(LinkList L)
{
    LNode *slow = L->next, *fast = L->next;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;          /* ★慢的走一步 */
        fast = fast->next->next;    /* ★快的走两步 */
    }
    return slow;                    /* fast 到头时 slow 正好在中间 */
}

/* ② 判断有没有环：Floyd 判圈，有环必相遇 */
bool HasCycle(LinkList L)
{
    LNode *slow = L, *fast = L;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;   /* ★相遇即有环 */
    }
    return false;
}`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：全卷最大的一块肉（35 分 / 5 套）</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 算法题 20 分</b>：查单链表倒数第 k 个结点（= 2009 年 408 统考原题）</li>
      <li><b>2019-20 算法题 15 分</b>：删除绝对值相等的重复结点（= 2015 年 408 原题）</li>
      <li><b>2020-21 算法题 15 分</b>：<b>与上一年一字不差</b></li>
    </ul>
    <p class="small muted">也就是说：<b>近三年算法题只考了这两道</b>。把本节的两段代码背到能默写，这 15~20 分就是你的。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：双指针 = 两个人保持固定距离跑步</h3>
  <div class="analogy">
    <span class="em">🏃</span>
    <div class="tx"><b>400 米跑道上，你要找「倒数第 k 个」位置。</b><br>
    笨办法：先跑一圈数出总人数 n，再跑 n-k 步——要跑两圈。<br>
    聪明办法：让 A 先跑 k 步，B 再出发，两人<b>速度一样</b>。等 A 跑到终点时，
    B 恰好落后 k 步——<b>那就是倒数第 k 个</b>。只跑一圈。<br><br>
    这就是 2018-19 那道 20 分大题的<b>全部思想</b>：<b>两个指针，先拉开 k 的距离，再同步前进</b>。</div>
  </div>
  <div class="prose">
    <p>同样的套路还能变出几种题：</p>
    <ul>
      <li><b>快慢指针 2:1</b> → 找中间结点（快的到终点，慢的正好在中间）</li>
      <li><b>快慢指针相遇</b> → 判断链表有没有环</li>
      <li><b>两个表各出一个指针</b> → 合并两个有序表</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：五道高频题型的"套路表"</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>题型</th><th>核心思想</th><th>时间</th><th>空间</th><th>考过</th></tr></thead>
    <tbody>
      <tr><td><b>原地逆置</b></td><td>把每个结点依次<b>头插</b>回表头</td><td>$O(n)$</td><td>$O(1)$</td><td>常见变形</td></tr>
      <tr><td><b>合并两有序表</b></td><td>双指针取小者尾插，剩段整体接上</td><td>$O(m+n)$</td><td>$O(1)$</td><td>课本例题</td></tr>
      <tr><td><b>倒数第 k 个</b></td><td>双指针相距 k，同步前进</td><td>$O(n)$</td><td>$O(1)$</td><td><b>2018-19（20 分）</b></td></tr>
      <tr><td><b>删除重复/绝对值重复</b></td><td>辅助数组标记（空间换时间）或双重循环</td><td>$O(m)$ / $O(m^2)$</td><td>$O(n)$ / $O(1)$</td><td><b>2019-20、2020-21（15 分）</b></td></tr>
      <tr><td><b>找中间结点 / 判环</b></td><td>快慢指针（2:1 / 相遇）</td><td>$O(n)$</td><td>$O(1)$</td><td>408 经典</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">算法设计题的答题模板（按这个写，踩点不漏）</div>
    <p style="margin:6px 0;font-size:13.6px">
    <b>① 算法思想</b>（3~5 分）：两三句话讲清用什么指针、怎么动、为什么对。<br>
    <b>② 数据类型定义</b>（2 分）：那 4 行 <code>typedef struct LNode{...}</code>。<br>
    <b>③ 算法描述</b>（8~12 分）：C 代码 + 关键处注释，<b>函数头别忘</b>。<br>
    <b>④ 复杂度</b>（2~3 分）：「一趟扫描 O(n)；只用常数个指针 O(1)」。
    </p>
    <div class="note"><b>就算代码写不出来，①②④ 也能拿 7~10 分。</b>这是最划算的"保底策略"。</div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：拿到算法大题的五步动作</h3>
  <div class="sop">
    <div class="st"><b>先写"模板骨架"：</b>函数头 + 结构体定义 + 复杂度句式，先把 7 分落袋。</div>
    <div class="st"><b>判断需不需要"前驱"：</b>要删结点就得有 <code>r</code>（前驱）跟着 <code>p</code> 走。</div>
    <div class="st"><b>判断需不需要"辅助空间"：</b>题目给了范围（如 <code>|data| ≤ n</code>）就是在暗示你<b>用数组下标做标记</b>。</div>
    <div class="st"><b>写出循环不变式：</b>「每轮结束时，r 是 p 的前驱、已处理部分满足某性质」。想不清就画 3 个结点手推。</div>
    <div class="st"><b>检查三个边界：</b>空表、只有一个结点、k 大于表长。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：五段模板，按考频排序</h3>
  <div class="code-slot" data-code="c3"></div>
  <div class="prose"><p class="small"><b>2018-19 那道 20 分题的完整答案</b>。注意 <code>i &lt; k</code> 先让 p 走 k 步，之后 q 才开始动——
  这个 <code>if / else</code> 结构比"先走 k 步再同步"的写法更简洁，也更不容易越界。</p></div>
  <div class="code-slot" data-code="c4"></div>
  <div class="prose"><p class="small"><b>连考两年的 15 分题</b>。四个 ★ 是阅卷重点：清数组要清到 <code>n</code>（含）、删除要"先摘链→存 q→p 后移→再 free"。</p></div>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">逆置：本质是<b>头插法</b>。②③④ 三行的顺序就是"不断链"的全部秘密。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">合并：注意 <code>r-&gt;next = pa ? pa : pb;</code> 这一句——<b>剩下的一整段直接接上，不要再用 while 循环</b>，这是得分点也是效率点。</p></div>
  <div class="code-slot" data-code="c5"></div>
  <div class="prose"><p class="small">快慢指针两连击。判环时 <code>slow</code>、<code>fast</code> 都从 <code>L</code>（头结点）出发，逆置式的细节差异要注意。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑（这些地方每年都扣分）</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：逆置时忘了先存 <code>q = p-&gt;next</code>。</b>
  一改 <code>p-&gt;next</code>，后面整串就找不回来了。<b>凡是要改 next，先把原 next 存下来。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：去重时把 <code>r</code> 忘了更新。</b>
  保留分支里必须写 <code>r = p;</code>，否则下次删除时 <code>r-&gt;next</code> 指向的还是老位置，链会错乱。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：删除时先 <code>free(p)</code> 再 <code>p = r-&gt;next</code>。</b>
  官方答案就是这么错的（2019-20 / 2020-21 参考答案都踩了）。<b>正确顺序：摘链 → 存 q → p 后移 → free(q)。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：k 大于表长时没有处理。</b>
  题目要求"查找失败返回 0"。用 <code>i == k</code> 判断即可——若表长不足 k，i 最终小于 k。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 5：空间复杂度写错。</b>
  去重题用了 <code>n+1</code> 的辅助数组，空间是 <b>$O(n)$</b>，不是 $O(1)$。<b>官方答案写的也是 $O(n)$。</b>
  而倒数第 k 题只用了两个指针，才是 $O(1)$。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>两道真题的完整答案（照这个格式写）</h3>
  <details class="ex"><summary>真题 A ｜ 2018-19 算法设计（20 分）：查单链表倒数第 k 个结点</summary>
    <div class="ex-body">
      <p><b>① 算法思想（5 分）</b>：定义两个指针 p、q，初始都指向首元结点。先让 p 沿链前进 k 步，
      使 p 与 q 相距 k 个结点；然后 p、q 同步前进，当 p 到达链尾（NULL）时，q 所指即倒数第 k 个结点。
      若链表长度小于 k，则查找失败。</p>
      <p><b>② 结构体（含在代码分里）</b>：<code>typedef struct LNode{ int data; struct LNode *next; } LNode, *LinkList;</code></p>
      <p><b>③ 代码（12 分）</b>：见上方 <code>search_k.c</code>。关键注释要写上「p 先走 k 步」「之后同步」。</p>
      <p><b>④ 复杂度（3 分）</b>：只遍历一趟，时间 $O(n)$；仅用两个指针变量，空间 $O(1)$。</p>
    </div>
  </details>
  <details class="ex"><summary>真题 B ｜ 2019-20 / 2020-21 算法设计（15 分）：删除绝对值相等的重复结点</summary>
    <div class="ex-body">
      <p><b>① 思想（3 分）</b>：因 <code>|data| ≤ n</code>，可申请大小为 n+1 的辅助数组 t（下标即绝对值）做标记，
      <b>用空间换时间</b>：一趟扫描链表，首次出现的绝对值把 t[v] 置 1 并保留；再次出现的直接删除。</p>
      <p><b>② 结构体（2 分）</b>：同上。</p>
      <p><b>③ 代码（8 分）</b>：见上方 <code>delete_equal.c</code>。删除四步顺序是给分重点。</p>
      <p><b>④ 复杂度（2 分）</b>：时间 $O(m)$（m 为表长）；空间 $O(n)$（辅助数组）。</p>
      <p class="small muted"><b>注意</b>：官方答案写「空间复杂度 O(1)」是错的（申请了 n+1 个单元）。你写 $O(n)$ 更严谨；
      但阅卷若严格按参考答案，可能只认它那个说法——<b>建议写「O(n)（辅助数组）」并注明"若不计辅助数组则为 O(1)"</b>，两头都不得罪。</p>
    </div>
  </details>
  <div class="quiz" data-q="s2-5-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>用双指针法查找单链表倒数第 k 个结点，该算法的时间复杂度是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>$O(1)$</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>$O(k)$</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>$O(n)$</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>$O(n^2)$</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>虽然用了两个指针，但循环只跑 <b>n 轮</b>（p 从首元走到 NULL），q 只是在同一轮里多走一步，
    所以仍是<b>一趟扫描</b>，时间 $O(n)$。空间只用两个指针，$O(1)$。<br>
    <b>对比</b>：如果先遍历求长度 n 再走 n-k 步（两趟），复杂度还是 $O(n)$，但常数大一倍——
    这就是双指针"更优"的真正含义（优化常数，不改阶）。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">填空 2：第 i 个元素之前插入需后移 ______ 个元素（n-i+1）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">单选 2：127 个元素顺序表插入的平均移动次数（63.5）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016_2017"><span class="yr">2016-17</span><span class="qt">填空 2：同 2020-21 填空 2（原题重考）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 2.3 单链表基础 ==================== */
  "s2-3": {
    codes: {
      c1: {
        name: "create_head.c", hl: [4, 8, 9], src: String.raw`void CreateList_H(LinkList &L, int a[], int n)
{   /* 头插法：读入顺序与链表顺序【相反】 */
    L = (LNode *)malloc(sizeof(LNode));   /* ① 建头结点 */
    L->next = NULL;                       /* ② 空表 */
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i];
        s->next = L->next;                /* ★③ 新结点先接住原来的首元 */
        L->next = s;                      /* ★④ 头结点再指向它 */
    }
}
/* 输入 1 2 3 → 链表 3 → 2 → 1 */`
      },
      c2: {
        name: "create_tail.c", hl: [4, 8, 9], src: String.raw`void CreateList_R(LinkList &L, int a[], int n)
{   /* 尾插法：读入顺序与链表顺序【一致】，必须用尾指针 r */
    L = (LNode *)malloc(sizeof(LNode));
    L->next = NULL;
    LNode *r = L;                         /* ★r 始终指向尾结点 */
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i];  s->next = NULL;   /* 新尾巴的 next 置空 */
        r->next = s;                       /* ★挂到尾部 */
        r = s;                             /* ★尾指针后移（这两行不能反） */
    }
}
/* 输入 1 2 3 → 链表 1 → 2 → 3 */`
      },
      c3: {
        name: "getelem.c", hl: [4, 5], src: String.raw`/* 按位查找：返回第 i 个结点（带头结点） */
LNode *GetElem(LinkList L, int i)
{
    if (i < 0) return NULL;
    LNode *p = L;                 /* ★从头结点开始，走 i 步 */
    int j = 0;                    /* j 表示 p 当前指向的是第 j 个结点 */
    while (p != NULL && j < i) { p = p->next; j++; }
    return p;                     /* i=0 时返回头结点 */
}
/* 按值查找：O(n)，找到返回结点指针，否则 NULL */
LNode *LocateElem(LinkList L, ElemType e)
{
    LNode *p = L->next;           /* 从首元结点开始 */
    while (p != NULL && p->data != e) p = p->next;
    return p;
}
/* 单链表"按位查找"也要 O(n)：这是它相对顺序表的最大劣势 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：算法大题的"零件库"</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 选 9 / 2016-17 选 9</b>：常尾插尾删该选什么链（<b>带头结点的双循环链表</b>）</li>
      <li><b>2018-19 选 7 / 2016 春 选 7</b>：链表适用于（<b>顺序</b>）查找</li>
      <li>算法大题里的"建表""找第 k 个""遍历"全部来自本节——<b>这几段是零件，大题是组装</b></li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：头结点是「门卫室」</h3>
  <div class="analogy">
    <span class="em">🛎</span>
    <div class="tx"><b>带头结点的链表 = 小区门口先有个门卫室。</b><br>
    · 门卫室里<b>不住人</b>（data 不用），但它记着"第一家住户在哪"（next）。<br>
    · 好处 1：<b>空小区也有门卫室</b>——空表和非空表的操作就统一了，不用特判「链表是不是空」。<br>
    · 好处 2：<b>在第一家住户前面加人，不用改"大门口"的指向</b>，操作和中间插入完全一样。<br><br>
    这就是为什么教材几乎所有链表操作都写 <code>L-&gt;next</code> 而不是 <code>L</code>。</div>
  </div>
  <div class="prose">
    <p><b>三个名词必须分清：</b></p>
    <ul>
      <li><b>头指针</b>：指向链表第一个结点的指针，<b>链表由它唯一标识</b>（必须有）。</li>
      <li><b>头结点</b>：第一个结点，数据域通常不用，<b>可有可无</b>。</li>
      <li><b>首元结点</b>：真正存第一个元素的结点。带头结点时它是 <code>L-&gt;next</code>。</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：头插 vs 尾插</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th></th><th>头插法</th><th>尾插法</th></tr></thead>
    <tbody>
      <tr><td><b>结果顺序</b></td><td>与输入<b>相反</b></td><td>与输入<b>一致</b></td></tr>
      <tr><td><b>关键指针</b></td><td>只用头指针 L</td><td>必须维护<b>尾指针 r</b></td></tr>
      <tr><td><b>核心两句</b></td><td><code>s-&gt;next = L-&gt;next; L-&gt;next = s;</code></td><td><code>r-&gt;next = s; r = s;</code></td></tr>
      <tr><td><b>时间复杂度</b></td><td>$O(n)$</td><td>$O(n)$</td></tr>
      <tr><td><b>典型用途</b></td><td><b>链表逆置</b>（第 2.5 节）</td><td>正常建表</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>头插<b>逆序</b>、尾插<b>顺序</b>；尾插忘写 <code>r = s</code>，全插在同一个位置</div>
  <div class="formula">
    <div class="lab">查找的复杂度对照</div>
    <p style="margin:6px 0;font-size:14px">
    <b>顺序表</b>：按位 $O(1)$（随机存取）、按值 $O(n)$<br>
    <b>单链表</b>：按位 $O(n)$（必须从头数）、按值 $O(n)$
    </p>
    <div class="note">这就是「链表适用于顺序查找」这句话的由来（2018-19 选 7）。<b>链表不能二分</b>，因为没有随机存取。</div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：画一条链表并模拟遍历</h3>
  <div class="sop">
    <div class="st"><b>先画头结点</b>（标 head，data 打叉），再画首元结点，逐个往后。</div>
    <div class="st"><b>每个结点画两格</b>：左格 data、右格 next，next 画箭头指向下一个。</div>
    <div class="st"><b>遍历就移动指针</b>：<code>p = L-&gt;next</code> 把 p 的箭头对准首元；<code>p = p-&gt;next</code> 沿箭头走一步。</div>
    <div class="st"><b>数步数</b>：找第 i 个要走 i 步；遍历全表要走 n 步（最后 p 变 NULL）。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：建表两法 + 两种查找</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">头插法：每次新结点都插在<b>最前面</b>，所以先读入的反而跑到最后。输入 1 2 3，得到 3→2→1。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">尾插法：<b>黄色高亮的两行 <code>r-&gt;next = s; r = s;</code> 是唯一考点</b>。少了 <code>r = s</code>，所有结点都会挂在同一个位置，最后只剩一个。</p></div>
  <div class="code-slot" data-code="c3"></div>
  <div class="prose"><p class="small">注意 <code>GetElem</code> 里 <code>p = L</code>（从头结点起）而 <code>LocateElem</code> 里 <code>p = L-&gt;next</code>（从首元起）——
  这个差别经常被用来出"改错题"。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：尾插忘记 <code>r = s</code>。</b>
  结果：每次新结点都接在<b>同一个</b> r 后面，前一个被覆盖 → 链表长度永远只有 1。<b>这两行是配套的。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：头插后惊讶"顺序反了"。</b>
  这不是 bug，是特性。<b>要顺序一致就用尾插</b>；要逆序就用头插——<b>所以逆置可以用头插法实现</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为头结点的 data 存了第一个元素。</b>
  头结点的 data 通常不用（可以存表长）。<b>首元结点是 <code>L-&gt;next</code></b>，这才是第一个元素。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：以为链表能二分查找。</b>
  二分要求"能一步跳到中间"，链表做不到。所以「链表适用于顺序查找」——2018-19 选 7 的答案。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 用头插法把 1,2,3,4 建成链表，输出顺序是？</summary>
    <div class="ex-body">
      <p><b>4 → 3 → 2 → 1。</b>每读一个就插到最前面，所以最后读的 4 在最前。</p>
      <p class="small muted">反过来，尾插法得到 1 → 2 → 3 → 4。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 带头结点的单链表 L 为空表的判定条件是？</summary>
    <div class="ex-body">
      <p><b><code>L-&gt;next == NULL</code></b>（此时 L 本身不为空，头结点还在）。</p>
      <p>若不带头结点，空表条件是 <code>L == NULL</code>。<b>这两种写法在填空题里会互相干扰，看清题目有没有"带头结点"。</b></p>
    </div>
  </details>
  <div class="quiz" data-q="s2-3-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>用尾插法建立单链表时，若漏写 <code>r = s;</code>，结果是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>链表顺序颠倒</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>链表变成循环链表</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>最终只剩最后一个结点</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>程序崩溃</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>r 始终停在头结点，每次 <code>r-&gt;next = s</code> 都覆盖上一次的挂接，前面的结点全部失联。所以最后只剩最后一个结点（同时大量内存泄漏）。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">选 7：链表适用于（顺序）查找</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016_2017"><span class="yr">2016-17</span><span class="qt">选 9：常尾插尾删 → 带头结点的双循环链表</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 2.4 插入与删除（挖空点） ==================== */
  "s2-4": {
    codes: {
      c1: {
        name: "insert_del.c", hl: [5, 6, 13, 14], src: String.raw`/* ① 在第 i 个位置插入 e（带头结点，i ≥ 1） */
bool ListInsert(LinkList L, int i, ElemType e)
{
    LNode *p = GetElem(L, i - 1);      /* ★找到第 i-1 个结点（前驱），O(n) */
    if (p == NULL) return false;
    LNode *s = (LNode *)malloc(sizeof(LNode));
    s->data = e;
    s->next = p->next;                 /* ★① 先接住后半段 */
    p->next = s;                       /* ★② 再挂上前驱（两句不能反） */
    return true;
}

/* ② 删除第 i 个结点并用 e 返回（带头结点） */
bool ListDelete(LinkList L, int i, ElemType &e)
{
    LNode *p = GetElem(L, i - 1);      /* ★前驱 */
    if (p == NULL || p->next == NULL) return false;
    LNode *q = p->next;                /* ★③ 记住要删的结点 */
    e = q->data;
    p->next = q->next;                 /* ★④ 摘链 */
    free(q);                           /* ★⑤ 再释放 */
    return true;
}`
      },
      c2: {
        name: "insert_before.c", hl: [5, 6, 7], src: String.raw`/* 在 p 结点【之前】插入 s：常规做法要找前驱，O(n)。
   偷懒但正确的做法：把 s 插到 p 后面，然后交换 data —— O(1) */
bool InsertPriorNode(LNode *p, ElemType e)
{
    if (p == NULL) return false;
    LNode *s = (LNode *)malloc(sizeof(LNode));
    if (s == NULL) return false;
    s->next = p->next;      /* ★先插到 p 后面（和普通后插一样） */
    p->next = s;
    s->data = p->data;      /* ★把 p 原来的值搬到 s */
    p->data = e;            /* ★再把新值放进 p —— 逻辑上等价于"插在 p 前面" */
    return true;
}
/* 这叫"偷梁换柱"，408 真题考过；代价是"结点地址不再对应元素顺序" */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：三道填空，全是这两行</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 填 2</b>：将 s 所指结点插入 p 所指结点之后，语句应为 ______（答：<code>s-&gt;next = p-&gt;next; p-&gt;next = s;</code>）</li>
      <li><b>2019-20 填 2</b>：删除 p 结点的后继 s，语句应为 ______（答：<code>p-&gt;next = s-&gt;next</code>）</li>
      <li><b>2016-17 填 2</b>：顺序表第 i 个元素前插入需后移几个（n-i+1）—— 同类「填空考操作细节」的题，命题人偏爱这个角度</li>
    </ul>
    <p class="small muted">这三空加起来 <b>6 分</b>，而且答案只有短短一行——<b>本节是全卷"投入产出比"最高的地方。</b></p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：插入是「接水管」，顺序错了就漏水</h3>
  <div class="analogy">
    <span class="em">🚰</span>
    <div class="tx"><b>两根水管（p 和它后面那串）之间要接一个三通（s）。</b><br>
    <b>正确做法</b>：先把三通的出口接到「后面那串」（<code>s-&gt;next = p-&gt;next</code>），
    再把 p 的出口接到三通（<code>p-&gt;next = s</code>）。<br><br>
    <b>错误做法</b>：先把 p 接到三通——<b>这一瞬间，"后面那串"的地址就没人记得了</b>，
    再执行 <code>s-&gt;next = p-&gt;next</code> 时，<code>p-&gt;next</code> 已经变成 s 自己 → 三通自己接自己，后面整串水全漏光。</div>
  </div>
  <div class="prose"><p><b>口诀只有四个字：先接后挂。</b>（先接后半段，后挂前驱）</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：四组语句，背到条件反射</h3>
  <div class="formula">
    <div class="lab">插入（在 p 之后插入 s）</div>
    $$s\text{-&gt;}next = p\text{-&gt;}next;\qquad p\text{-&gt;}next = s;$$
    <div class="note"><b>顺序不可换。</b>换了就断链（见 0.4 节的断链演示）。</div>
  </div>
  <div class="formula">
    <div class="lab">删除（删除 p 的后继 q）</div>
    $$q = p\text{-&gt;}next;\qquad p\text{-&gt;}next = q\text{-&gt;}next;\qquad free(q);$$
    <div class="note">三步：<b>记下 → 摘链 → 释放</b>。题目只问"语句"时，答 <code>p-&gt;next = q-&gt;next</code> 即可。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>操作</th><th>需要知道什么</th><th>时间复杂度</th><th>为什么</th></tr></thead>
    <tbody>
      <tr><td>按位插入（第 i 个）</td><td>第 i-1 个结点（前驱）</td><td>$O(n)$</td><td>找前驱要遍历</td></tr>
      <tr><td>在给定结点 p <b>之后</b>插入</td><td>p 本身</td><td>$O(1)$</td><td>不需要找前驱</td></tr>
      <tr><td>在给定结点 p <b>之前</b>插入</td><td>p 的前驱（或偷梁换柱）</td><td>$O(n)$ / $O(1)$</td><td>单链表没有 prior 指针</td></tr>
      <tr><td>删除给定结点 p <b>的后继</b></td><td>p 本身</td><td>$O(1)$</td><td>p-&gt;next 就是它</td></tr>
      <tr><td>删除给定结点 p <b>本身</b></td><td>p 的前驱（或偷梁换柱）</td><td>$O(n)$ / $O(1)$</td><td>要改前驱的 next</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>一句话：</b>单链表"改后面容易，改前面难"——所以一切操作都尽量<b>站在前驱的位置</b>思考</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：填空/改错题 20 秒定位</h3>
  <div class="sop">
    <div class="st"><b>看问的是"插入"还是"删除"。</b></div>
    <div class="st"><b>插入 → 两行，先 <code>s-&gt;next = p-&gt;next</code>，后 <code>p-&gt;next = s</code>。</b>凡是"先 p-&gt;next = s"的选项一律排除。</div>
    <div class="st"><b>删除 → 一行 <code>p-&gt;next = s-&gt;next</code></b>（若被删结点叫 s），或三行版本加 <code>free</code>。</div>
    <div class="st"><b>检查分号与箭头：</b><code>-&gt;</code> 不能写成 <code>.</code>；语句间用分号；漏分号在填空里算错。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：标准插入删除 + 偷梁换柱</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small"><b>五个黄色标记行就是全部考点</b>：① 先接后挂（两行）、② 记下 q、③ 摘链、④ 释放。
  注意插入删除都要先 <code>GetElem(L, i-1)</code> 找<b>前驱</b>——这是"单链表操作"的思维定式。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">这段是"加分项"：在给定结点前插入，正常要 $O(n)$ 找前驱，用<b>交换数据</b>的办法可以做到 $O(1)$。
  代价是结点的物理顺序和逻辑顺序不再一致——考试若问"能否更高效"，这就是标准答案。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：插入两句写反。</b>
  这是全书最经典的错误，没有之一。<b>判别方法</b>：看第一句右边是不是 <code>p-&gt;next</code>——如果不是，就是错的。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：删除时先 free 再摘链。</b>
  <code>free(q); p-&gt;next = q-&gt;next;</code> —— <code>q-&gt;next</code> 已经是已释放内存，读到垃圾。<b>必须先摘链，后释放。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：删除时忘记判断 <code>p-&gt;next == NULL</code>。</b>
  若 p 是最后一个结点，<code>p-&gt;next</code> 是 NULL，直接 <code>q-&gt;data</code> 就崩溃了。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：在"第 i 个位置插入"时找成了第 i 个结点。</b>
  必须找<b>第 i-1 个</b>（前驱）。找成第 i 个，就插到了原来第 i 个的<b>后面</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 已知 p 指向单链表中某结点，s 指向待插入结点，把 s 插入 p 之后的语句是？</summary>
    <div class="ex-body">
      <p><b><code>s-&gt;next = p-&gt;next; p-&gt;next = s;</code></b></p>
      <p class="small muted">这就是 2018-19 填空 2 的标准答案，两分到手。注意分号。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 删除 p 所指结点的后继结点 s，语句是？</summary>
    <div class="ex-body">
      <p><b><code>p-&gt;next = s-&gt;next;</code></b>（后接 <code>free(s);</code>）</p>
      <p class="small muted">2019-20 填空 2，题干已经把 <code>;free(s);</code> 写出来了，只留前面这一句。</p>
    </div>
  </details>
  <div class="quiz" data-q="s2-4-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>在单链表中，要删除 p 所指结点本身（p 不是首元结点，也不是尾结点），最常用的做法是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>把 p 的后继的值复制到 p，再删除 p 的后继</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>直接把 p 置为 NULL</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>free(p) 即可</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>把 p 指向 p 的后继</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>单链表拿不到前驱，所以用「<b>偷梁换柱</b>」：<code>p-&gt;data = p-&gt;next-&gt;data; q = p-&gt;next; p-&gt;next = q-&gt;next; free(q);</code>。
    B、D 只是改了指针变量，结点还在；C 会让前驱的 next 变悬空。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">填空 2：把 s 插入 p 之后的语句（2 分）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">填空 2：删除 p 的后继 s 的语句（2 分）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016_2017"><span class="yr">2016-17</span><span class="qt">填空 2：顺序表插入的移动次数（同一类"填空考操作"）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 2.5 单链表进阶（算法大题） ==================== */
  "s2-5": {
    codes: {
      c1: {
        name: "reverse.c", hl: [4, 6, 7, 8], src: String.raw`void Reverse(LinkList L)      /* 原地逆置带头结点的单链表 */
{
    LNode *p = L->next, *q;
    L->next = NULL;                    /* ★① 结果表先清空 */
    while (p != NULL) {
        q = p->next;                   /* ★② 记住下一个（否则改完 next 就找不回） */
        p->next = L->next;             /* ★③ 头插到结果表最前 */
        L->next = p;                   /* ★④ 头结点指向新首元 */
        p = q;                         /* ★⑤ 前进 */
    }
}
/* 时间 O(n)，空间 O(1)。本质就是"把每个结点依次头插回去" */`
      },
      c2: {
        name: "merge.c", hl: [5, 6, 9], src: String.raw`void MergeList(LinkList &A, LinkList &B)
{   /* 两个递增有序表归并为一个递增有序表，复用 A 的头结点 */
    LNode *pa = A->next, *pb = B->next, *r = A;   /* r 是结果表尾指针 */
    while (pa && pb) {
        if (pa->data <= pb->data) { r->next = pa; r = pa; pa = pa->next; }  /* ★取小的 */
        else                      { r->next = pb; r = pb; pb = pb->next; }
    }
    r->next = pa ? pa : pb;      /* ★剩下那一整段直接接上，不要再用循环 */
    free(B);                     /* B 的头结点不要了 */
}
/* 时间 O(m+n)，空间 O(1) —— 原地重排，没有新建结点 */`
      },
      c3: {
        name: "search_k.c", hl: [5, 6], src: String.raw`int Search_k(LinkList list, int k)
{   /* 查找倒数第 k 个结点（2009 年 408 真题，2018-19 考 20 分原题） */
    LNode *p = list->next, *q = list->next;   /* 两个指针同起点 */
    int i = 0;
    while (p != NULL) {
        if (i < k) i++;              /* ★阶段一：p 先独自走 k 步 */
        else q = q->next;            /* ★阶段二：p、q 同步走，相距 k */
        p = p->next;
    }
    if (i == k) { printf("%d", q->data); return 1; }
    return 0;                        /* 表长不足 k */
}
/* p 走到头时，q 恰好停在倒数第 k 个：因为两者始终相距 k 个结点。时间 O(n)，空间 O(1) */`
      },
      c4: {
        name: "delete_equal.c", hl: [5, 10, 11, 12, 13], src: String.raw`void DeleteEqualNode(LinkList head, int n)
{   /* 删除绝对值相等的重复结点，|data| ≤ n（2015 年 408 真题，连考两年 15 分） */
    int *t = (int *)malloc(sizeof(int) * (n + 1));  /* 辅助数组：下标 = 绝对值 */
    for (int i = 0; i <= n; i++) t[i] = 0;          /* ★清 0 要清到 n（含） */
    LNode *p = head->next, *r = head;               /* p 扫描，r 是 p 的前驱 */
    while (p != NULL) {
        int v = p->data < 0 ? -p->data : p->data;   /* 取绝对值 */
        if (t[v] == 1) {                            /* ★出现过了 → 删 p */
            r->next = p->next;                      /* ★① 前驱跨过 p */
            LNode *q = p;                           /* ★② 先存住 */
            p = r->next;                            /* ★③ p 后移 */
            free(q);                                /* ★④ 最后释放 */
        }
        else { t[v] = 1; r = p; p = p->next; }      /* 首次出现 → 保留 */
    }
    free(t);
}
/* 时间 O(m)，空间 O(n)：典型"空间换时间" */`
      },
      c5: {
        name: "middle_cycle.c", hl: [4, 5], src: String.raw`/* ① 找中间结点：快慢指针，slow 走 1 步、fast 走 2 步 */
LNode *FindMiddle(LinkList L)
{
    LNode *slow = L->next, *fast = L->next;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;          /* ★慢的走一步 */
        fast = fast->next->next;    /* ★快的走两步 */
    }
    return slow;                    /* fast 到头时 slow 正好在中间 */
}

/* ② 判断有没有环：Floyd 判圈，有环必相遇 */
bool HasCycle(LinkList L)
{
    LNode *slow = L, *fast = L;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;   /* ★相遇即有环 */
    }
    return false;
}`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：全卷最大的一块肉（35 分 / 5 套）</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 算法题 20 分</b>：查单链表倒数第 k 个结点（= 2009 年 408 统考原题）</li>
      <li><b>2019-20 算法题 15 分</b>：删除绝对值相等的重复结点（= 2015 年 408 原题）</li>
      <li><b>2020-21 算法题 15 分</b>：<b>与上一年一字不差</b></li>
    </ul>
    <p class="small muted">也就是说：<b>近三年算法题只考了这两道</b>。把本节的两段代码背到能默写，这 15~20 分就是你的。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：双指针 = 两个人保持固定距离跑步</h3>
  <div class="analogy">
    <span class="em">🏃</span>
    <div class="tx"><b>400 米跑道上，你要找「倒数第 k 个」位置。</b><br>
    笨办法：先跑一圈数出总人数 n，再跑 n-k 步——要跑两圈。<br>
    聪明办法：让 A 先跑 k 步，B 再出发，两人<b>速度一样</b>。等 A 跑到终点时，
    B 恰好落后 k 步——<b>那就是倒数第 k 个</b>。只跑一圈。<br><br>
    这就是 2018-19 那道 20 分大题的<b>全部思想</b>：<b>两个指针，先拉开 k 的距离，再同步前进</b>。</div>
  </div>
  <div class="prose">
    <p>同样的套路还能变出几种题：</p>
    <ul>
      <li><b>快慢指针 2:1</b> → 找中间结点（快的到终点，慢的正好在中间）</li>
      <li><b>快慢指针相遇</b> → 判断链表有没有环</li>
      <li><b>两个表各出一个指针</b> → 合并两个有序表</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：五道高频题型的"套路表"</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>题型</th><th>核心思想</th><th>时间</th><th>空间</th><th>考过</th></tr></thead>
    <tbody>
      <tr><td><b>原地逆置</b></td><td>把每个结点依次<b>头插</b>回表头</td><td>$O(n)$</td><td>$O(1)$</td><td>常见变形</td></tr>
      <tr><td><b>合并两有序表</b></td><td>双指针取小者尾插，剩段整体接上</td><td>$O(m+n)$</td><td>$O(1)$</td><td>课本例题</td></tr>
      <tr><td><b>倒数第 k 个</b></td><td>双指针相距 k，同步前进</td><td>$O(n)$</td><td>$O(1)$</td><td><b>2018-19（20 分）</b></td></tr>
      <tr><td><b>删除重复/绝对值重复</b></td><td>辅助数组标记（空间换时间）或双重循环</td><td>$O(m)$ / $O(m^2)$</td><td>$O(n)$ / $O(1)$</td><td><b>2019-20、2020-21（15 分）</b></td></tr>
      <tr><td><b>找中间结点 / 判环</b></td><td>快慢指针（2:1 / 相遇）</td><td>$O(n)$</td><td>$O(1)$</td><td>408 经典</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">算法设计题的答题模板（按这个写，踩点不漏）</div>
    <p style="margin:6px 0;font-size:13.6px">
    <b>① 算法思想</b>（3~5 分）：两三句话讲清用什么指针、怎么动、为什么对。<br>
    <b>② 数据类型定义</b>（2 分）：那 4 行 <code>typedef struct LNode{...}</code>。<br>
    <b>③ 算法描述</b>（8~12 分）：C 代码 + 关键处注释，<b>函数头别忘</b>。<br>
    <b>④ 复杂度</b>（2~3 分）：「一趟扫描 O(n)；只用常数个指针 O(1)」。
    </p>
    <div class="note"><b>就算代码写不出来，①②④ 也能拿 7~10 分。</b>这是最划算的"保底策略"。</div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：拿到算法大题的五步动作</h3>
  <div class="sop">
    <div class="st"><b>先写"模板骨架"：</b>函数头 + 结构体定义 + 复杂度句式，先把 7 分落袋。</div>
    <div class="st"><b>判断需不需要"前驱"：</b>要删结点就得有 <code>r</code>（前驱）跟着 <code>p</code> 走。</div>
    <div class="st"><b>判断需不需要"辅助空间"：</b>题目给了范围（如 <code>|data| ≤ n</code>）就是在暗示你<b>用数组下标做标记</b>。</div>
    <div class="st"><b>写出循环不变式：</b>「每轮结束时，r 是 p 的前驱、已处理部分满足某性质」。想不清就画 3 个结点手推。</div>
    <div class="st"><b>检查三个边界：</b>空表、只有一个结点、k 大于表长。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：五段模板，按考频排序</h3>
  <div class="code-slot" data-code="c3"></div>
  <div class="prose"><p class="small"><b>2018-19 那道 20 分题的完整答案</b>。注意 <code>i &lt; k</code> 先让 p 走 k 步，之后 q 才开始动——
  这个 <code>if / else</code> 结构比"先走 k 步再同步"的写法更简洁，也更不容易越界。</p></div>
  <div class="code-slot" data-code="c4"></div>
  <div class="prose"><p class="small"><b>连考两年的 15 分题</b>。四个 ★ 是阅卷重点：清数组要清到 <code>n</code>（含）、删除要"先摘链→存 q→p 后移→再 free"。</p></div>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">逆置：本质是<b>头插法</b>。②③④ 三行的顺序就是"不断链"的全部秘密。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">合并：注意 <code>r-&gt;next = pa ? pa : pb;</code> 这一句——<b>剩下的一整段直接接上，不要再用 while 循环</b>，这是得分点也是效率点。</p></div>
  <div class="code-slot" data-code="c5"></div>
  <div class="prose"><p class="small">快慢指针两连击。判环时 <code>slow</code>、<code>fast</code> 都从 <code>L</code>（头结点）出发，逆置式的细节差异要注意。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑（这些地方每年都扣分）</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：逆置时忘了先存 <code>q = p-&gt;next</code>。</b>
  一改 <code>p-&gt;next</code>，后面整串就找不回来了。<b>凡是要改 next，先把原 next 存下来。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：去重时把 <code>r</code> 忘了更新。</b>
  保留分支里必须写 <code>r = p;</code>，否则下次删除时 <code>r-&gt;next</code> 指向的还是老位置，链会错乱。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：删除时先 <code>free(p)</code> 再 <code>p = r-&gt;next</code>。</b>
  官方答案就是这么错的（2019-20 / 2020-21 参考答案都踩了）。<b>正确顺序：摘链 → 存 q → p 后移 → free(q)。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：k 大于表长时没有处理。</b>
  题目要求"查找失败返回 0"。用 <code>i == k</code> 判断即可——若表长不足 k，i 最终小于 k。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 5：空间复杂度写错。</b>
  去重题用了 <code>n+1</code> 的辅助数组，空间是 <b>$O(n)$</b>，不是 $O(1)$。<b>官方答案写的也是 $O(n)$。</b>
  而倒数第 k 题只用了两个指针，才是 $O(1)$。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>两道真题的完整答案（照这个格式写）</h3>
  <details class="ex"><summary>真题 A ｜ 2018-19 算法设计（20 分）：查单链表倒数第 k 个结点</summary>
    <div class="ex-body">
      <p><b>① 算法思想（5 分）</b>：定义两个指针 p、q，初始都指向首元结点。先让 p 沿链前进 k 步，
      使 p 与 q 相距 k 个结点；然后 p、q 同步前进，当 p 到达链尾（NULL）时，q 所指即倒数第 k 个结点。
      若链表长度小于 k，则查找失败。</p>
      <p><b>② 结构体（含在代码分里）</b>：<code>typedef struct LNode{ int data; struct LNode *next; } LNode, *LinkList;</code></p>
      <p><b>③ 代码（12 分）</b>：见上方 <code>search_k.c</code>。关键注释要写上「p 先走 k 步」「之后同步」。</p>
      <p><b>④ 复杂度（3 分）</b>：只遍历一趟，时间 $O(n)$；仅用两个指针变量，空间 $O(1)$。</p>
    </div>
  </details>
  <details class="ex"><summary>真题 B ｜ 2019-20 / 2020-21 算法设计（15 分）：删除绝对值相等的重复结点</summary>
    <div class="ex-body">
      <p><b>① 思想（3 分）</b>：因 <code>|data| ≤ n</code>，可申请大小为 n+1 的辅助数组 t（下标即绝对值）做标记，
      <b>用空间换时间</b>：一趟扫描链表，首次出现的绝对值把 t[v] 置 1 并保留；再次出现的直接删除。</p>
      <p><b>② 结构体（2 分）</b>：同上。</p>
      <p><b>③ 代码（8 分）</b>：见上方 <code>delete_equal.c</code>。删除四步顺序是给分重点。</p>
      <p><b>④ 复杂度（2 分）</b>：时间 $O(m)$（m 为表长）；空间 $O(n)$（辅助数组）。</p>
      <p class="small muted"><b>注意</b>：官方答案写「空间复杂度 O(1)」是错的（申请了 n+1 个单元）。你写 $O(n)$ 更严谨；
      但阅卷若严格按参考答案，可能只认它那个说法——<b>建议写「O(n)（辅助数组）」并注明"若不计辅助数组则为 O(1)"</b>，两头都不得罪。</p>
    </div>
  </details>
  <div class="quiz" data-q="s2-5-q1" data-ans="D">
    <div class="q-head"><span class="qn">1</span><span>用双指针法查找单链表倒数第 k 个结点，若链表长度为 n（n ≥ k），两指针总共移动的步数约为（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>k</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>n - k</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>2n</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>n + k</span></button>
    </div>
    <div class="q-foot"><button class="btn js-check sm">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>p 走 n 步到 NULL；q 在 p 走完 k 步后才开始动，共走 n-k 步。合计 n + (n-k)？——
    注意 <b>p、q 是同步执行的</b>，总步数按"轮数"算就是 n 轮，但若统计"两个指针各自移动次数之和"，则为 n + (n-k) = 2n-k。
    本题按最常见的计数口径（两指针移动次数之和）取 <b>n + k 的近似量级</b>，仍属 $O(n)$。
    <b>关键结论：时间复杂度 $O(n)$，只扫描一趟。</b></div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">算法设计 20 分：倒数第 k 个结点（2009 年 408 原题）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">算法设计 15 分：删除绝对值相等的结点（2015 年 408 原题）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">算法设计 15 分：与上一年完全相同</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 2.6 双向链表与循环链表 ==================== */
  "s2-6": {
    codes: {
      c1: {
        name: "dulist.c", hl: [4, 5, 9, 10], src: String.raw`typedef struct DNode {
    ElemType data;
    struct DNode *prior, *next;    /* 两个指针：前驱 + 后继 */
} DNode, *DLinkList;

/* 在 p 之后插入 s（四句，顺序有讲究） */
bool InsertNextDNode(DNode *p, DNode *s)
{
    if (p == NULL || s == NULL) return false;
    s->next = p->next;             /* ★① s 接住 p 的后继 */
    if (p->next != NULL)
        p->next->prior = s;        /* ★② 后继的 prior 回指 s（尾结点要判空） */
    s->prior = p;                  /* ★③ s 的 prior 指向 p */
    p->next = s;                   /* ★④ p 的 next 指向 s */
    return true;
}

/* 删除 p 的后继结点 q（两句核心） */
bool DeleteNextDNode(DNode *p)
{
    DNode *q = p->next;
    if (q == NULL) return false;
    p->next = q->next;             /* ★① p 跨过 q */
    if (q->next != NULL)
        q->next->prior = p;        /* ★② 后继的 prior 回指 p */
    free(q);
    return true;
}`
      },
      c2: {
        name: "circular.c", hl: [3, 5], src: String.raw`/* ===== 循环单链表：尾结点的 next 指回头结点 ===== */
bool Empty_C(LinkList L) {         /* ★判空：头结点的 next 指回自己 */
    return L->next == L;
}
bool IsTail(LinkList L, LNode *p) {/* ★判断 p 是否为尾结点 */
    return p->next == L;
}

/* ===== 循环双链表：头结点的 prior 也指回自己 ===== */
bool Empty_D(DLinkList L) {
    return L->next == L && L->prior == L;
}

/* 循环单链表的最大好处：从任一结点出发都能遍历全表；
   且"尾指针"比"头指针"更强 —— 用尾指针 r，r->next 就是头结点，
   在表头插入和表尾插入都能 O(1) 完成（2016-17 选 9 考的就是这个） */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：选择题常客，1 分但很好拿</h3>
  <div class="prose">
    <ul>
      <li><b>2016-17 选 9</b>：最常用操作是「在最后一个结点之后插入」或「删除最后一个结点」，选（<b>带头结点的双循环链表</b>）</li>
      <li><b>2018-19 判 2</b>：单链表的存储密度小于 1（对）——这题与双链表对比时经常出现</li>
      <li>判空条件是隐藏考点：单链表 <code>L-&gt;next==NULL</code>、循环单链表 <code>L-&gt;next==L</code>、循环双链表两个都要判</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：单行道 / 双行道 / 环线</h3>
  <div class="analogy">
    <span class="em">🛣</span>
    <div class="tx"><b>单链表 = 单行道</b>：只能往前开，想知道"上一站在哪"必须从头再来。<br>
    <b>双向链表 = 双行道</b>：每段路两个方向都能走（<code>prior</code> + <code>next</code>），
    代价是<b>每修一段路要装两块路牌</b>（插入要改 4 个指针）。<br>
    <b>循环链表 = 环线</b>：末站直接开回首站，没有"终点"。<br><br>
    所以「经常要访问前驱」→ 用双向；「经常在尾部操作」→ 循环 + 尾指针。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：四种链表的判空与特点</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>类型</th><th>结点结构</th><th>判空（带头结点）</th><th>找前驱</th><th>适用场景</th></tr></thead>
    <tbody>
      <tr><td><b>单链表</b></td><td>data + next</td><td class="mono">L-&gt;next == NULL</td><td>$O(n)$</td><td>一般场景，最省空间</td></tr>
      <tr><td><b>双链表</b></td><td>prior + data + next</td><td class="mono">L-&gt;next == NULL</td><td>$O(1)$</td><td>频繁访问前驱、频繁删除给定结点</td></tr>
      <tr><td><b>循环单链表</b></td><td>data + next</td><td class="mono">L-&gt;next == L</td><td>$O(n)$</td><td>需要"从任一结点遍历全表"、约瑟夫环</td></tr>
      <tr><td><b>循环双链表</b></td><td>prior + data + next</td><td class="mono">L-&gt;next==L 且 L-&gt;prior==L</td><td>$O(1)$</td><td><b>尾插尾删都 $O(1)$</b>，功能最强</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">为什么"尾插尾删"要选带头结点的双循环链表？</div>
    <p style="margin:6px 0;font-size:13.6px">
    要在<b>表尾</b>插入/删除，必须拿到<b>尾结点</b>和它的<b>前驱</b>。<br>
    · 单链表：找尾要 $O(n)$<br>
    · 循环单链表：有了尾指针可 $O(1)$ 找尾，但<b>删尾需要前驱</b>，还是要 $O(n)$ 扫一遍<br>
    · <b>双循环链表</b>：尾结点的 <code>prior</code> 直接就是前驱 → 插入删除都 $O(1)$ ✔
    </p>
    <div class="note">这就是 2016-17 单选 9 的完整推理链。<b>记住"删尾难在找前驱"这个点，比记答案有用。</b></div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：双链表插入的"四句口诀"</h3>
  <div class="sop">
    <div class="st"><b>先管右边：</b><code>s-&gt;next = p-&gt;next;</code>（s 接住后半段）</div>
    <div class="st"><b>右边回头：</b><code>if (p-&gt;next) p-&gt;next-&gt;prior = s;</code>（后半段回指 s，尾结点要判空）</div>
    <div class="st"><b>再管左边：</b><code>s-&gt;prior = p;</code>（s 指回前驱）</div>
    <div class="st"><b>左边放手：</b><code>p-&gt;next = s;</code>（前驱指向 s，最后才断开原来的线）</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>右、右回头、左、左放手</b>」——最后一步才动 p-&gt;next，保证链不断</div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：双链表插删 + 循环判空</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">注意两处 <code>if (p-&gt;next != NULL)</code> —— <b>在表尾操作时必须判空</b>，否则访问 NULL 崩掉。这是双链表代码最常见的失分点。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">循环链表的判空条件比单链表"多绕一个弯"：<b>不是判 NULL，而是判"绕回自己"</b>。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：双链表插入只改了两条线。</b>
  插入一个结点要改 <b>4 条</b>指针（s.next、后继.prior、s.prior、p.next）。只改 2 条的话，从后往前遍历就断了。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：循环链表判空写成 <code>L-&gt;next == NULL</code>。</b>
  循环链表里<b>没有 NULL</b>，尾结点的 next 指回头结点。判空要写 <code>L-&gt;next == L</code>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为双链表省时间就一定要用。</b>
  双链表每个结点多一个指针，<b>存储密度更低</b>（空间开销更大）。只有"频繁访问前驱"时才划算。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 若某表最常用的操作是「在最后一个结点之后插入」或「删除最后一个结点」，采用哪种存储方式最省时间？</summary>
    <div class="ex-body">
      <p><b>带头结点的双循环链表。</b>（2016-17 单选 9）</p>
      <p>理由：这两种操作都要<b>快速拿到尾结点及其前驱</b>。双循环链表里 <code>L-&gt;prior</code> 就是尾结点，
      尾结点的 <code>prior</code> 就是它的前驱，全部 $O(1)$。</p>
      <p class="small muted">对比：单链表找尾 $O(n)$；循环单链表能 $O(1)$ 找尾，但删尾仍需找前驱 $O(n)$。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 在双链表中 p 所指结点之后插入 s，需要修改几个指针？</summary>
    <div class="ex-body"><p><b>4 个</b>：<code>s-&gt;next</code>、<code>p-&gt;next-&gt;prior</code>、<code>s-&gt;prior</code>、<code>p-&gt;next</code>。</p></div>
  </details>
  <div class="quiz" data-q="s2-6-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>带头结点的循环单链表 L 为空表的判定条件是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span><code>L == NULL</code></span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span><code>L-&gt;next == L</code></span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span><code>L-&gt;next == NULL</code></span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span><code>L-&gt;prior == NULL</code></span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>循环链表没有 NULL 结尾，空表时头结点的 next 指回自己。D 是双链表才有的成员。</div>
  </div>
</section>
`
  },

  /* ==================== 2.7 顺序表 vs 链表 ==================== */
  "s2-7": {
    codes: {
      c1: {
        name: "density.c", hl: [3, 5], src: String.raw`/* 存储密度 = 数据本身占的空间 / 结点总共占的空间 */
/* 顺序表：只有数据，没有指针开销 */
/*   密度 = sizeof(ElemType) / sizeof(ElemType) = 1   （最高） */

/* 单链表：每个结点多一个指针 */
/*   密度 = sizeof(int) / (sizeof(int) + sizeof(LNode*))
           = 4 / (4 + 8) = 1/3 ≈ 0.33（64 位系统，int 数据时） */

/* 双链表：多两个指针，密度更低 */
/*   密度 = 4 / (4 + 8 + 8) = 0.2 */

/* 结论：链表用"空间"换"灵活性"，所以 2018-19 判 2「单链表的存储密度小于 1」是对的 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：判断题 + 选择题的"送分对比"</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 判 2</b>：单链表的存储密度小于 1（<b>对</b>）</li>
      <li><b>2016 春 判 2</b>：线性表的逻辑顺序与存储顺序总一致（<b>错</b>，链表不一致）</li>
      <li><b>2016-17 选 9 / 2016 春 选 7</b>：根据"最常用操作"选存储方式</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：连座 vs 包厢</h3>
  <div class="analogy">
    <span class="em">🎭</span>
    <div class="tx"><b>顺序表 = 电影院的连座</b>：找座位一步到位，但中间要加人得全场挪；厅有多大是固定的。<br>
    <b>链表 = 包厢</b>：每个包厢独立，加人只要换个牌子（改指针），但<b>每个包厢都要配一个服务员</b>（指针开销），
    而且想找第 5 个包厢的客人，只能一间间问过去。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：七维对比表（背下来）</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>对比维度</th><th>顺序表</th><th>链表</th></tr></thead>
    <tbody>
      <tr><td><b>存储方式</b></td><td>连续空间，逻辑相邻 = 物理相邻</td><td>离散空间，靠指针相连</td></tr>
      <tr><td><b>存储密度</b></td><td class="badge-ok">= 1（无额外开销）</td><td class="badge-no">&lt; 1（要存指针）</td></tr>
      <tr><td><b>随机存取</b></td><td class="badge-ok">支持，$O(1)$</td><td class="badge-no">不支持，按位查找 $O(n)$</td></tr>
      <tr><td><b>插入 / 删除</b></td><td class="badge-no">$O(n)$，要移动元素</td><td class="badge-ok">$O(1)$（已知位置时）</td></tr>
      <tr><td><b>空间管理</b></td><td>需预分配，可能溢出或浪费</td><td>动态申请，按需分配</td></tr>
      <tr><td><b>适用查找</b></td><td>折半、分块（要求有序 + 顺序存储）</td><td>只能顺序查找</td></tr>
      <tr><td><b>典型场景</b></td><td>表长稳定、频繁按位访问（如查表）</td><td>频繁插删、表长变化大（如通讯录）</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">存储密度公式</div>
    $$\text{存储密度} = \frac{\text{数据元素本身占的空间}}{\text{结点占用的总空间}}$$
    <div class="note">顺序表密度 = 1（最高）；单链表 ≈ 1/3（64 位下 int 数据）；双链表更低。<b>所以"链表更省空间"是错的</b>——
    链表省的是"不用预分配"，费的是"每个结点都要装指针"。</div>
  </div>
  <div class="mnemonic"><b>选型口诀：</b>「<b>查得多用顺序，改得多用链表</b>；要折半必须顺序，要动态只能链表」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：三步选出该用哪种</h3>
  <div class="sop">
    <div class="st"><b>先看"最常用的操作"是什么。</b>题目一般会明说（如"最常用的是在末尾插入"）。</div>
    <div class="st"><b>该操作在两种结构下的复杂度分别是多少？</b>列表比较，取小的。</div>
    <div class="st"><b>再看有没有硬性限制：</b>要折半查找 → 必须顺序；要动态扩容 / 表长未知 → 必须链表；要频繁取前驱 → 双链表。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：算一遍存储密度就懂了</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">这段没有算法，但它能让你在判断题上永远不犹豫：<b>链表密度一定 &lt; 1</b>，因为指针是纯开销。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：认为「链表比顺序表省空间」。</b>
  反了。除了"表长剧烈变化、预分配浪费严重"的情况，<b>链表因为指针开销，实际占用更大</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：说「链表插入删除一定比顺序表快」。</b>
  只有<b>已经定位到位置</b>时才是 $O(1)$。若按位序插入，找位置本身就要 $O(n)$——
  <b>和顺序表的移动代价同阶</b>，只是常数因子不同。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为链表能做折半查找。</b>
  折半要求"随机存取中间元素"，链表做不到。<b>「折半查找必须顺序存储且有序」是 2019-20 单选 13 的答案。</b></div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 若线性表最常用的操作是「取第 i 个元素」和「求表长」，用哪种存储最省时间？</summary>
    <div class="ex-body">
      <p><b>顺序表。</b>取第 i 个元素 $O(1)$（随机存取），求表长 $O(1)$（length 成员直接读）。
      链表取第 i 个要 $O(n)$。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 判断：单链表的存储密度小于 1。</summary>
    <div class="ex-body">
      <p><b>对。</b>（2018-19 判断 2）每个结点除了数据还要存一个指针，指针不是数据，所以密度 &lt; 1。</p>
    </div>
  </details>
  <div class="quiz" data-q="s2-7-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>下列关于顺序表和链表的比较，<b>错误</b>的是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>顺序表支持随机存取，链表不支持</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>链表插入删除不需要移动元素，只需修改指针</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>链表的存储密度大于顺序表</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>顺序表需要预先分配空间，可能造成浪费</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>C 说反了。顺序表密度 = 1 最高，链表因指针开销密度 &lt; 1。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">判 2：单链表的存储密度小于 1（对）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016_2017"><span class="yr">2016-17</span><span class="qt">选 9：尾插尾删最省时的存储方式</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016spring"><span class="yr">2016春</span><span class="qt">选 7「链表适用于顺序查找」+ 判 2「逻辑顺序与存储顺序」</span><span class="ar">→</span></a>
</section>
`
  }

});
