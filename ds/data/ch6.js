/* ============================================================
   data/ch6.js — 第 6 章 图
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {

  /* ==================== 6.1 术语与性质 ==================== */
  "s6-1": {
    codes: {
      c1: {
        name: "graph_props.c", hl: [3, 4], src: String.raw`/* 图的三条"数数"公式，考场上直接套 */

/* ① 无向图：所有顶点的度数之和 = 边数的 2 倍 */
int sumDegreeUndirected(int e) { return 2 * e; }

/* ② 有向图：所有顶点的入度之和 = 出度之和 = 边数 */
/*    Σ入度 = Σ出度 = e  —— 每条边贡献 1 个出度和 1 个入度 */

/* ③ 完全图：任意两顶点间都有边 */
int edgesCompleteUndirected(int n) { return n * (n - 1) / 2; }  /* C(n,2) */
int edgesCompleteDirected(int n)   { return n * (n - 1); }      /* 有向每对两条 */

/* 关键推论（真题高频）：
   ④ n 个顶点的连通图【至少】n-1 条边（就是生成树）
   ⑤ n 个顶点【保证无论如何都连通】的【最少】边数 = C(n-1,2) + 1
      ——先让 n-1 个点构成完全图（最坏情况），再加 1 条边把最后一个点连上
   ⑥ 非连通无向图有 e 条边，【最少】顶点数 = 使 C(m,2) >= e 的最小 m，再 +1 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：5 套考了 5 次，"度之和 = 2e"是必背句</h3>
  <div class="prose">
    <ul>
      <li><b>2016-17 选 6 / 2019-20 选 11</b>：所有顶点度数之和 = 边数的（<b>2</b>）倍——<b>两年同题</b></li>
      <li><b>2018-19 选 8</b>：7 个顶点保证连通，最少边数（<b>16</b>）</li>
      <li><b>2016-17 填 8</b>：非连通无向图 28 条边，至少（<b>9</b>）个顶点</li>
      <li><b>2019-20 填 7</b>：非连通无向图 6 条边，至少（<b>5</b>）个顶点</li>
      <li><b>2016 春 填 1</b>：入度之和 = 出度之和的（<b>1</b>）倍；n 个顶点的无向图连通分量最少（<b>1</b>）个、最多（<b>n</b>）个</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：每条边"两只手各拉一次"</h3>
  <div class="analogy">
    <span class="em">🤝</span>
    <div class="tx"><b>把一条边想成一次握手。</b><br>
    握一次手，<b>两个人各增加 1 度</b> → 所以「度数之和 = 2 × 握手次数」。<br><br>
    有向图则是"一次单向传球"：<b>传球的人出度 +1、接球的人入度 +1</b>，
    所以「入度之和 = 出度之和 = 传球次数（边数）」。</div>
  </div>
  <div class="prose">
    <p>这条公式能反推出两个常考的极值：</p>
    <ul>
      <li><b>非连通图最少顶点：</b>要让 e 条边塞得下又连不起来，就得先尽量"挤"成完全图，再加 1 个孤立点。</li>
      <li><b>保证连通的最少边：</b>最坏情况是 n−1 个点先抱团成完全图、剩 1 个点孤立，此时再多 1 条边就必然连通。</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：六条必背公式</h3>
  <div class="formula">
    <div class="lab">图的六条"数数"公式</div>
    <p style="margin:6px 0;font-size:13.6px">
    ① 无向图：$\sum\deg(v)=2e$<br>
    ② 有向图：$\sum \text{入度}=\sum \text{出度}=e$<br>
    ③ 无向完全图：$e=\dfrac{n(n-1)}{2}$；有向完全图：$e=n(n-1)$<br>
    ④ n 顶点连通图<b>至少</b> $n-1$ 条边（生成树）<br>
    ⑤ n 顶点<b>保证连通</b>的<b>最少</b>边数 $=\dfrac{(n-1)(n-2)}{2}+1$<br>
    ⑥ 非连通图有 e 条边，<b>最少</b>顶点 = 满足 $\dfrac{m(m-1)}{2}\ge e$ 的最小 $m$，再 $+1$
    </p>
    <div class="note">⑤ 的答案：n=7 时 $\frac{6\times5}{2}+1=15+1=$ <b>16</b>（2018-19 选 8）。
    ⑥ 的答案：e=28 时 $K_8=28$ ⇒ 8+1=<b>9</b>；e=6 时 $K_4=6$ ⇒ 4+1=<b>5</b>。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>概念</th><th>定义</th><th>易错</th></tr></thead>
    <tbody>
      <tr><td><b>连通图</b></td><td>任意两顶点间都有路径</td><td>有向图叫<b>强连通</b></td></tr>
      <tr><td><b>连通分量</b></td><td>无向图的极大连通子图</td><td>"极大"= 不能再加顶点</td></tr>
      <tr><td><b>生成树</b></td><td>含全部 n 个顶点、只有 n−1 条边的连通子图</td><td><b>n 个顶点、n−1 条边、无回路</b>，三者等价</td></tr>
      <tr><td><b>网</b></td><td>带权的图</td><td>MST/最短路径都在"网"上讨论</td></tr>
      <tr><td><b>稠密 vs 稀疏</b></td><td>$e$ 接近 $n^2$ 为稠密，$e\ll n^2$ 为稀疏</td><td>决定用邻接矩阵还是邻接表</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>度之和等于二倍边</b>」；「<b>生成树：n 点 n−1 边</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：极值题的固定套路</h3>
  <div class="sop">
    <div class="st"><b>看到"至少多少顶点"</b>：先想"最多能塞多少条边"（完全图），再 +1 个孤立点。</div>
    <div class="st"><b>看到"保证连通最少边"</b>：先让 n−1 个点完全图，再 +1。</div>
    <div class="st"><b>看到"度之和"</b>：直接 2e；题目给度序列时，先验 Σ度 是否为偶数（奇数则不存在这样的图）。</div>
    <div class="st"><b>看到"生成树"</b>：边数一定 n−1，别被"最小"两个字带偏（那是 MST，要算权值）。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：六条公式的"计算器"</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">把这段当"公式卡"看即可。考场上真正要写的是<b>推导一句话</b>：
  "先让 n−1 个顶点构成完全图共 C(n−1,2) 条边，再加 1 条边连接剩下那个顶点，故为 C(n−1,2)+1"。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把"度之和"当成边数。</b>
  是 <b>2 倍</b>关系。2016-17 与 2019-20 单选都考这句。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：非连通图的顶点数少算 1。</b>
  "28 条边至少 9 个顶点"——不能只答 8（8 个顶点构成 K₈ 是<b>连通</b>的，不符合"非连通"）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为"n 个顶点 n−1 条边"一定连通。</b>
  反例：3 个顶点 2 条边，若两条边都从同一点出发，仍可能不连通（如 a-b, a-c 连通；但 a-b, c-d 需要 4 点）。
  <b>正确表述：n 点、n−1 边、连通 三者同时成立时才是树。</b></div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 7 个顶点的无向图，至少多少条边才能保证无论如何都连通？</summary>
    <div class="ex-body">
      <p>最坏情况：6 个顶点先抱团成完全图，用掉 C(6,2)=15 条边，第 7 个点还是孤立的。</p>
      <p>此时再加 1 条边，第 7 个点必被连上 ⇒ <b>16 条</b>。（2018-19 选 8）</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 一个非连通无向图有 28 条边，至少几个顶点？</summary>
    <div class="ex-body">
      <p>K₈ 有 28 条边且连通；要"非连通"，就得再多一个孤立顶点 ⇒ <b>9 个</b>。（2016-17 填空 8）</p>
      <p class="small muted">6 条边同理：K₄=6 ⇒ 4+1=<b>5</b> 个（2019-20 填空 7）。</p>
    </div>
  </details>
  <div class="quiz" data-q="s6-1-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>在一个无向图中，所有顶点的度数之和等于所有边数的（　　）倍。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>1/2</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>1</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>2</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>4</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>每条边给两个端点各贡献 1 度 ⇒ Σ度 = 2e。这是 2016-17 与 2019-20 的同一道题。</div>
  </div>
</section>
`
  },

  /* ==================== 6.2 邻接矩阵 ==================== */
  "s6-2": {
    codes: {
      c1: {
        name: "matrix.c", hl: [4, 5], src: String.raw`#define MAXV 100
typedef struct {
    int  edges[MAXV][MAXV];   /* 边表：edges[i][j]=1 表示有边（或存权值） */
    int  vexnum, arcnum;      /* 顶点数、边数 */
    char vex[MAXV];           /* 顶点表（存名字） */
} MGraph;

/* 无向图：矩阵一定【对称】，所以只需存上三角/下三角 */
/* 有向图：不一定对称；行 = 出边，列 = 入边 */

/* 重要计数（真题原句）：
   ① 无向图：矩阵中非零元个数 = 2e（每条边对称出现两次）
   ② n 个顶点的连通图：至少有 2(n-1) 个非零元  ← 2018-19 填空 7
   ③ 有向图：非零元个数 = e（不重复）
   ④ 顶点 i 的度 = 第 i 行非零元个数（无向图）；出度 = 行和，入度 = 列和（有向图） */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：4 套大题 + 2 道填空，都靠它</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 填 7</b>：n 个顶点的连通图用邻接矩阵表示，至少（<b>2(n−1)</b>）个非零元素</li>
      <li><b>2016-17 选 3 / 2019-20 选 12 / 2020-21 选 12</b>：邻接矩阵对称性、下三角全零与拓扑序列</li>
      <li><b>2016 春 计算 3、2016-17 操作 2、2019-20 综合 4</b>：三道大题都要求「写出邻接矩阵」</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：一张"谁和谁认识"的表格</h3>
  <div class="analogy">
    <span class="em">📋</span>
    <div class="tx"><b>邻接矩阵就是一张通讯录表格：行是人、列也是人，交叉处打勾表示"认识"。</b><br>
    · 无向图：<b>A 认识 B ⇔ B 认识 A</b>，所以表格沿对角线<b>对称</b>。<br>
    · 有向图：<b>A 关注 B ≠ B 关注 A</b>，所以不一定对称。<b>行是"我关注谁"（出度），列是"谁关注我"（入度）</b>。<br><br>
    好处：查"两人认不认识"只要看一眼格子，$O(1)$。<br>
    坏处：n 个人就要 n×n 个格子，<b>人少还好，人一多全是空格浪费</b>。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：四个"数格子"结论</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>问题</th><th>答案</th><th>为什么</th></tr></thead>
    <tbody>
      <tr><td>无向图非零元个数</td><td class="c">$2e$</td><td>每条边在对称位置出现两次</td></tr>
      <tr><td>有向图非零元个数</td><td class="c">$e$</td><td>不重复</td></tr>
      <tr><td>n 顶点<b>连通图</b>至少几个非零元</td><td class="c">$2(n-1)$</td><td>连通至少要 n−1 条边（生成树）⇒ 2(n−1)</td></tr>
      <tr><td>顶点 i 的度（无向）</td><td class="c">第 i 行非零元个数</td><td>行和 = 度</td></tr>
      <tr><td>有向图出度 / 入度</td><td class="c">行和 / 列和</td><td>行管出、列管入</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">空间与适用场景</div>
    $$\text{空间} = O(n^2)\quad\text{（与边数无关）}$$
    <div class="note"><b>稠密图</b>（$e$ 接近 $n^2$）用邻接矩阵合适；<b>稀疏图</b>用邻接表。
    这也是 2016-17 选 6「无向图的邻接矩阵必定对称」的由来。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>无向对称两倍边，有向行出列入</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：画邻接矩阵（大题必考）</h3>
  <div class="sop">
    <div class="st"><b>先把顶点按给定顺序排好</b>（一般 1,2,3… 或 A,B,C…），行、列都按这个顺序。</div>
    <div class="st"><b>逐条边填 1</b>：无向图 (u,v) 要填 <b>两个</b>格子 [u][v] 和 [v][u]；有向图 u→v 只填 [u][v]。</div>
    <div class="st"><b>对角线</b>：无自环时全填 0。</div>
    <div class="st"><b>自查</b>：无向图必须对称；行和非零个数之和 = 2e。</div>
  </div>
  <div class="prose"><p class="small muted">答题时务必<b>画成方阵并标出行列号</b>，只写 0/1 不标号容易被扣格式分。</p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：邻接矩阵的定义与四个结论</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">注意 <code>edges[MAXV][MAXV]</code> 是 <b>$n^2$ 个 int</b>——100 个顶点就要 40KB。
  稀疏图用这个结构会大量浪费，所以第 6.3 节要讲邻接表。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：无向图只填了一个格子。</b>
  邻接矩阵必须<b>成对填</b>。[u][v] 与 [v][u] 都要写 1，否则非零元个数就变成了 e 而不是 2e。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把"至少 2(n−1) 个非零元"答成 n−1。</b>
  那是<b>边数</b>；矩阵里每条边占两个格子。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为有向图邻接矩阵也对称。</b>
  2016-17 判断 8「有向图的邻接矩阵是对称的」答案是<b>错</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 无向图 G 有 5 个顶点、7 条边，其邻接矩阵中非零元素有多少个？若只存上三角，需要多少单元？</summary>
    <div class="ex-body">
      <p>非零元 = 2e = <b>14</b> 个。</p>
      <p>上三角（含对角线）共 $\frac{5\times6}{2}=15$ 个单元，够存（含 5 个对角 0）。</p>
    </div>
  </details>
  <div class="quiz" data-q="s6-2-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>具有 n 个顶点的连通图用邻接矩阵表示时，该矩阵至少有（　　）个非零元素。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>n−1</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>2(n−1)</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>n</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>2n</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>连通至少 n−1 条边，无向图每条边在矩阵里占 2 个格子 ⇒ 至少 2(n−1) 个非零元。<b>2018-19 填空 7 原题。</b></div>
  </div>
</section>
`
  },

  /* ==================== 6.3 邻接表 / 逆邻接表 / 十字链表 ==================== */
  "s6-3": {
    codes: {
      c1: {
        name: "adjlist.c", hl: [5, 6, 12], src: String.raw`/* 邻接表 = 顶点数组 + 每个顶点挂一条"出边链表" */
typedef struct ArcNode {          /* 边结点 */
    int adjvex;                   /* 这条边指向哪个顶点（下标） */
    struct ArcNode *nextarc;      /* 下一条出边 */
    int weight;                   /* 权值（网才需要） */
} ArcNode;

typedef struct VNode {            /* 顶点结点 */
    char data;                    /* 顶点信息 */
    ArcNode *firstarc;            /* ★指向第一条出边 */
} VNode, AdjList[MAXV];

typedef struct { AdjList vertices; int vexnum, arcnum; } ALGraph;

/* 关键计数：
   ① 无向图：边结点共 2e 个（每条边被两个顶点各挂一次）
   ② 有向图：边结点共 e 个（只挂出边）
   ③ 逆邻接表：挂的是"入边"，边结点数同样为 e
   ④ 空间：O(n + e) —— 稀疏图比邻接矩阵省得多 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：大题必画，占 9~13 分</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春 计算 3（9 分）/ 2016-17 操作 2（13 分）/ 2019-20 综合 4（10 分）/ 2020-21 综合 4（10 分）</b>：
      都要求写「邻接表」与「逆邻接表」——<b>4 套卷 4 次，几乎年年考</b></li>
      <li><b>2018-19 综合 3（10 分）</b>：先写邻接表，再用 Prim 求 MST</li>
      <li><b>2016-17 填 7</b>：n 顶点连通图邻接矩阵至少 2(n−1) 个非零元（矩阵与表的对照）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：每个人手里一张"我认识谁"的名单</h3>
  <div class="analogy">
    <span class="em">📇</span>
    <div class="tx"><b>邻接矩阵是"全班点名册"（人人都有一行，空格一大堆）；邻接表是"每个人的通讯录"（只记认识的人）。</b><br>
    · <b>邻接表</b>：A 的名单上写着 B、C → 表示 A 认识 B、C（<b>出边</b>）。<br>
    · <b>逆邻接表</b>：A 的名单上写着"谁认识 A" → 用来快速找<b>入边</b>。<br><br>
    为什么需要两个？因为邻接表找"我认识谁"很快，找"谁认识我"却要<b>翻遍所有人的名单</b>。
    逆邻接表就是专门解决这个问题的。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三种存储对照</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>结构</th><th>怎么挂</th><th>边结点个数</th><th>空间</th><th>擅长</th></tr></thead>
    <tbody>
      <tr><td><b>邻接矩阵</b></td><td>n×n 表格</td><td>—</td><td class="c">$O(n^2)$</td><td>判两点是否相邻 $O(1)$</td></tr>
      <tr><td><b>邻接表</b></td><td>每个顶点挂<b>出边</b></td><td>无向 2e / 有向 e</td><td class="c">$O(n+e)$</td><td>找所有出边、DFS/BFS</td></tr>
      <tr><td><b>逆邻接表</b></td><td>每个顶点挂<b>入边</b></td><td>e</td><td class="c">$O(n+e)$</td><td>找所有入边（求入度）</td></tr>
      <tr><td><b>十字链表</b></td><td>每个边结点同时挂在<b>行链</b>和<b>列链</b>上</td><td>e</td><td class="c">$O(n+e)$</td><td>既有出边又有入边，还能改</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">为什么无向图边结点是 2e？</div>
    <p style="margin:6px 0;font-size:14px">
    无向边 (u,v) <b>既算 u 的出边、也算 v 的出边</b>，所以在 u 的链表里存一次、在 v 的链表里再存一次 → 共 2e 个结点。
    </p>
    <div class="note">有向边 u→v 只算 u 的出边 → e 个。这也是"邻接表里无向图边结点是有向图两倍"的原因。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>邻接表挂出边，逆邻接表挂入边；无向两倍，有向一份</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：画邻接表与逆邻接表（大题步骤）</h3>
  <div class="sop">
    <div class="st"><b>先画顶点列</b>：竖着写 1,2,…,n，每个后面留一个箭头位。</div>
    <div class="st"><b>邻接表：</b>按顶点顺序，把每个顶点的<b>出边</b>依次串成链表（顺序一般按终点升序）。</div>
    <div class="st"><b>逆邻接表：</b>同样结构，但把边反过来——<b>谁的入边就挂在谁名下</b>。</div>
    <div class="st"><b>自查：</b>邻接表里数一数边结点总数（无向 2e、有向 e）；每个顶点的链表长度 = 出度（或入度）。</div>
  </div>
  <div class="prose">
    <p><b>真题演算（2016 春计算 3）</b>：有向边 A→B, A→C, C→D, D→A。</p>
    <p><b>邻接表</b>：A → B → C → ∧；B → ∧；C → D → ∧；D → A → ∧。</p>
    <p><b>逆邻接表</b>（谁指向我）：A ← D；B ← A；C ← A；D ← C。写成链表：A → D → ∧；B → A → ∧；C → A → ∧；D → C → ∧。</p>
    <p>对照官方答案：邻接表 A:[B,C]、B:空、C:[D]、D:[A]；逆邻接表 A:[D]、B:[A]、C:[A]、D:[C] ✔ 完全一致。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：邻接表的结构与四个计数</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">注意 <code>ArcNode</code>（边结点）和 <code>VNode</code>（顶点结点）是<b>两种不同的结构</b>，
  这是邻接表最容易写错的地方——顶点的 data 和边的 adjvex 别搞混。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：无向图邻接表只挂了一次。</b>
  无向边 (u,v) 要在 <b>u 和 v 两条链表</b>里各出现一次。<b>只挂一次是最常见的错。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：逆邻接表方向搞反。</b>
  逆邻接表挂的是"<b>指向我的边</b>"。若 A→B，则在 <b>B</b> 的逆邻接表里出现 A。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：链表结尾忘画 ∧。</b>
  大题评分会看"链尾是否为空"，漏了 ∧ 会被扣格式分。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 有向图有 6 个顶点、10 条边。邻接表与逆邻接表各有几个边结点？</summary>
    <div class="ex-body">
      <p>邻接表（挂出边）= e = <b>10</b> 个；逆邻接表（挂入边）= e = <b>10</b> 个。</p>
      <p class="small muted">若是无向图 10 条边，则邻接表有 <b>20</b> 个边结点。</p>
    </div>
  </details>
  <div class="quiz" data-q="s6-3-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>一个有 n 个顶点、e 条边的<b>无向图</b>，其邻接表中边结点的个数为（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>n</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>e</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>2e</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>n+e</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>无向边在两个端点的链表里各存一次 ⇒ 2e。有向图则是 e。</div>
  </div>
</section>
`
  },

  /* ==================== 6.4 DFS 与 BFS ==================== */
  "s6-4": {
    codes: {
      c1: {
        name: "dfs_bfs.c", hl: [5, 6], src: String.raw`/* DFS：一条道走到黑，用【栈】（递归或显式栈） */
void DFS(ALGraph G, int v, bool visited[])
{
    visited[v] = true;  visit(v);              /* 访问并标记 */
    for (ArcNode *p = G.vertices[v].firstarc; p; p = p->nextarc) {
        int w = p->adjvex;
        if (!visited[w]) DFS(G, w, visited);   /* ★没访问过就立刻钻进去 */
    }
}

/* BFS：一层一层扩散，用【队列】 */
void BFS(ALGraph G, int v, bool visited[])
{
    Queue Q; InitQueue(Q);
    visited[v] = true;  visit(v);  EnQueue(Q, v);
    while (!QueueEmpty(Q)) {
        int u; DeQueue(Q, u);
        for (ArcNode *p = G.vertices[u].firstarc; p; p = p->nextarc) {
            int w = p->adjvex;
            if (!visited[w]) {                  /* ★入队时就标记，防止重复入队 */
                visited[w] = true;  visit(w);  EnQueue(Q, w);
            }
        }
    }
}
/* 复杂度：邻接矩阵 O(n²)；邻接表 O(n+e) */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：选择题考"用什么实现"，大题考"写序列"</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春 选 8</b>：邻接表实现 BFS 时通常采用（<b>队列</b>）</li>
      <li><b>2020-21 选 11</b>：给 V、E 判断 DFS 序列（答案 a,e,d,f,c,b）</li>
      <li><b>2019-20 判 8 / 2018-19 判 8</b>：不同遍历方法得到的生成树是否可能相同</li>
      <li><b>2020-21 综合 4（10 分）</b>：由"田径赛冲突表"建图，写出 DFS 与 BFS 序列</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：走迷宫</h3>
  <div class="analogy">
    <span class="em">🌀</span>
    <div class="tx"><b>DFS（深度优先）</b>：走到岔路口随便选一条，<b>一直走到底</b>，撞墙了再退回来换下一条——像"一条道走到黑"。<br>
    <b>BFS（广度优先）</b>：站在起点，<b>先把一步能到的全走一遍</b>，再走两步能到的，一层层向外扩散——像"水波纹"。<br><br>
    所以：<b>DFS 用栈</b>（后进的先退，正好是"退回去"），<b>BFS 用队列</b>（先进的先出，正好是"一层层"）。</div>
  </div>
  <div class="prose">
    <p><b>为什么要记录 visited？</b>因为图有环，不标记就会无限绕圈。<b>这是图遍历区别于树遍历的唯一新增步骤。</b></p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：两种遍历的对照 + 序列唯一性</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th></th><th>DFS 深度优先</th><th>BFS 广度优先</th></tr></thead>
    <tbody>
      <tr><td><b>辅助结构</b></td><td><b>栈</b>（递归也是栈）</td><td><b>队列</b></td></tr>
      <tr><td><b>走法</b></td><td>一条路走到底，回溯</td><td>一层一层扩散</td></tr>
      <tr><td><b>类似树的</b></td><td>先序遍历</td><td>层序遍历</td></tr>
      <tr><td><b>时间复杂度</b></td><td>矩阵 $O(n^2)$ / 表 $O(n+e)$</td><td>同左</td></tr>
      <tr><td><b>空间</b></td><td>$O(n)$（栈深 / 队列长）</td><td>$O(n)$</td></tr>
      <tr><td><b>用途</b></td><td>判连通、求连通分量、拓扑排序的基础</td><td>无权图最短路径（边数最少）</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">序列到底唯不唯一？</div>
    <p style="margin:6px 0;font-size:14px">
    <b>逻辑上不唯一</b>（邻接点先访问哪个都行）；<b>但存储结构确定后，按存储顺序遍历就唯一了</b>。
    </p>
    <div class="note">所以考试题一定会给你图或邻接表，并隐含"按顶点编号/字母顺序"的约定。<b>2019-20 判断 8「不同遍历方法得到的生成树有可能相同」答案是 对</b>——
    结构简单的图（如一条链）DFS 和 BFS 会得到同一棵生成树。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>深搜用栈、广搜用队</b>」；「<b>入队即标记</b>」防重复</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：写 DFS / BFS 序列</h3>
  <div class="sop">
    <div class="st"><b>把邻接表列出来</b>（每个顶点的邻接点按题目给人的顺序排）。</div>
    <div class="st"><b>DFS：</b>从起点开始，<b>沿第一个未访问的邻接点一直往下</b>；无路可走就回溯到上一个还有未访问邻接点的顶点。</div>
    <div class="st"><b>BFS：</b>起点入队；每次出队就把它<b>所有未访问的邻接点</b>依次入队并输出。</div>
    <div class="st"><b>自查：</b>序列长度必须等于顶点数（连通图）；每个顶点只出现一次。</div>
  </div>
  <div class="prose">
    <p><b>真题演算（2020-21 选 11）</b>：V={a,b,c,d,e,f}，E={(a,b),(a,e),(a,c),(b,e),(c,f),(f,d),(e,d)}，从 a 出发 DFS。</p>
    <p>a 的邻接点（按字母序）：b, c, e → 先走 b；b 的未访问邻接点：e → 走 e；e 的未访问：d → 走 d；
    d 的未访问：f → 走 f；f 的未访问：c → 走 c。得 <b>a,e,d,f,c,b</b>。</p>
    <p class="small muted">注意：如果一开始按 a→b 走，序列会是 a,b,e,d,f,c；官方答案 a,e,d,f,c,b 对应的是"a 先走 e"的顺序。
    <b>这说明序列依赖邻接点的排列顺序</b>——考试要看清题目给的存储顺序。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：DFS 递归 + BFS 队列</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small"><b>BFS 里最容易错的一句是"入队时就标记"</b>。写成了出队才标记，同一个顶点会被多个邻居重复入队，
  轻则序列有重复、重则内存爆掉。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：忘记 visited 数组。</b>
  有环图会死循环。这是图遍历与树遍历唯一的结构差异。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：BFS 出队时才标记。</b>
  必须在<b>入队时</b>标记，否则重复入队。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为 DFS 序列唯一。</b>
  它依赖邻接点的顺序。<b>答题时按题目给的图/表顺序走</b>，别自己想当然。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：非连通图只从一个点遍历。</b>
  要<b>对每个未访问顶点再启动一次</b>，否则会漏掉其他连通分量。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 邻接矩阵存储的图，DFS 的时间复杂度是多少？为什么？</summary>
    <div class="ex-body">
      <p><b>$O(n^2)$。</b>因为要检查每个顶点的所有可能邻接点，邻接矩阵有 $n$ 行，每行要扫 $n$ 列。</p>
      <p>邻接表则是 $O(n+e)$——只扫实际存在的边。</p>
    </div>
  </details>
  <div class="quiz" data-q="s6-4-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>用邻接表表示图进行广度优先遍历时，通常是采用（　　）来实现算法的。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>队列</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>栈</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>树</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>图</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>BFS 要"先进先出"地逐层扩散，必须用队列。<b>2016 春单选 8 原题。</b></div>
  </div>
</section>
`
  },

  /* ==================== 6.5 Prim ==================== */
  "s6-5": {
    codes: {
      c1: {
        name: "prim.c", hl: [6, 7], src: String.raw`/* Prim：从某个顶点出发，每次把"离当前树最近"的那个顶点拉进来 */
void Prim(MGraph G, int start)
{
    int lowcost[MAXV];      /* lowcost[i] = 顶点 i 到当前生成树的最短边长（0 表示已在树中） */
    int closest[MAXV];      /* 记录 i 是"通过谁"连进来的，用来输出边 */
    for (int i = 0; i < G.vexnum; i++) { lowcost[i] = G.edges[start][i]; closest[i] = start; }
    lowcost[start] = 0;                    /* 起点入树 */

    for (int k = 1; k < G.vexnum; k++) {   /* 还要加入 n-1 个顶点 */
        int min = INF, v = -1;
        for (int i = 0; i < G.vexnum; i++)  /* ★找 lowcost 最小的未入树顶点 */
            if (lowcost[i] != 0 && lowcost[i] < min) { min = lowcost[i]; v = i; }
        printf("边 (%d,%d) 权 %d\n", closest[v], v, min);
        lowcost[v] = 0;                     /* ★v 入树 */
        for (int i = 0; i < G.vexnum; i++)  /* ★用 v 更新其他顶点的 lowcost */
            if (lowcost[i] != 0 && G.edges[v][i] < lowcost[i]) { lowcost[i] = G.edges[v][i]; closest[i] = v; }
    }
}
/* 时间 O(n²)，与边数无关 ⇒ 适合【稠密图】 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：2018-19 考了 10 分大题</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 综合 3（10 分）</b>：给无向图，要求「从顶点 0 出发，按普里姆算法求最小生成树（给出详细过程）」</li>
      <li><b>2019-20 填 8</b>：Prim 与 Kruskal 得到的最小生成树形态可能不同，但（<b>权值之和</b>）相同</li>
      <li><b>2016 春 选 9</b>：任何一个无向连通图的最小生成树（<b>一棵或多棵</b>）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：从一个村庄开始修路</h3>
  <div class="analogy">
    <span class="em">🛣</span>
    <div class="tx"><b>你是施工队长，要在 n 个村庄之间修最便宜的路网（保证都连通）。</b><br>
    <b>Prim 的做法</b>：先站在 1 号村，然后<b>每次挑"离已经通路的那片区域最近"的村庄</b>，修一条路把它连进来。<br>
    反复 n−1 次，路网就建好了。<br><br>
    注意"最近"是<b>相对于整片已连通的区域</b>，不是相对于某个村——这是 Prim 与"随便连"的区别。</div>
  </div>
  <div class="prose">
    <p><b>为什么它一定最优？</b>因为每一步都取当前能取的最便宜边，且不会形成环（新点一定在树外）。
    这叫"贪心"，Prim 是贪心算法能保证最优的经典例子。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：Prim 的三个要点</h3>
  <div class="formula">
    <div class="lab">Prim 算法骨架</div>
    <p style="margin:6px 0;font-size:14px">
    ① 任选一个顶点入树（题目常指定起点）<br>
    ② 重复 n−1 次：<b>在所有"一端在树内、一端在树外"的边里挑权值最小的</b>，把那条边和那个新顶点并入<br>
    ③ 直到 n 个顶点全部入树
    </p>
    <div class="note">复杂度 $O(n^2)$，<b>只与顶点数有关、与边数无关</b> ⇒ <b>适合稠密图</b>。这是与 Kruskal 最本质的区别。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>易混点</th><th>正确说法</th></tr></thead>
    <tbody>
      <tr><td>MST 是否唯一</td><td><b>不一定</b>——当有相等权值的边时可能有多棵（2016 春选 9：一棵或多棵）</td></tr>
      <tr><td>不同算法的 MST</td><td>形态可能不同，但<b>总权值一定相同</b>（2019-20 填 8）</td></tr>
      <tr><td>MST 的边数</td><td>一定是 <b>n−1</b> 条</td></tr>
      <tr><td>适用图</td><td>只有<b>连通无向网</b>才有生成树；非连通图只有"生成森林"</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>Prim 看顶点（稠密），Kruskal 看边（稀疏）</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：Prim 填表法（大题就拿这个格式写）</h3>
  <div class="sop">
    <div class="st"><b>画一张表：</b>列是所有顶点，第一行标"是否入树"，第二行标"当前最小边权"。</div>
    <div class="st"><b>起点入树</b>，把起点到各点的边权填进表（无边填 ∞）。</div>
    <div class="st"><b>每轮：找表里最小的数</b> → 那条边入选，对应顶点入树 → <b>用它的边更新整张表</b>（取更小的）。</div>
    <div class="st"><b>重复 n−1 轮</b>，把每轮选的边按顺序写出来（这就是"详细过程"的分）。</div>
  </div>
  <div class="prose">
    <p><b>答题格式示例</b>（阅卷看的就是这个过程）：</p>
    <p class="small">第 1 轮：选边 (0,2) 权 1；(0,2) 入树<br>
    第 2 轮：选边 (2,5) 权 4；…<br>
    最后：MST 的边集 = {(0,2),(2,5),…}，总权值 = 19</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：lowcost 数组就是那张表</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small"><code>lowcost[i]</code> 就是你手算时表格里的"当前最小边权"，<code>0</code> 表示已入树。
  每次循环做两件事：<b>找最小</b>、<b>用它更新别人</b>——和你手算的动作一模一样。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：只写"选了哪些边"，不写过程。</b>
  题目要求"给出详细过程"，<b>每轮的选择都要写</b>。只给最终边集通常只能拿一半分。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为 MST 唯一。</b>
  有等权边时不唯一。<b>2018-19 综合 3 的评分标准写明"或其他形式酌情给分"</b>，所以只要你选的边集总权值最小就对。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把 Prim 用在非连通图上。</b>
  非连通图没有生成树，只有<b>生成森林</b>（每个连通分量各一棵）。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 一个连通网有 6 个顶点，Prim 算法要执行几轮？选出几条边？</summary>
    <div class="ex-body">
      <p>执行 <b>n−1 = 5</b> 轮，选出 <b>5</b> 条边（生成树的边数）。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 为什么说 Prim 适合稠密图？</summary>
    <div class="ex-body">
      <p>Prim 的复杂度是 $O(n^2)$，<b>只跟顶点数有关</b>。稠密图边数接近 $n^2$，用 Kruskal 要排序 $O(e\log e)$ 反而更慢；
      而稀疏图边少，Kruskal 更快。</p>
    </div>
  </details>
  <div class="quiz" data-q="s6-5-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>任何一个无向连通图的最小生成树（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>只有一棵</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>一棵或多棵</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>一定有多棵</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>可能不存在</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>连通图一定有生成树（存在性没问题）；但有等权边时可能有多棵。<b>2016 春单选 9 原题。</b></div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">综合 3（10 分）：从顶点 0 出发 Prim 求 MST（含邻接表）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">填空 8：Prim 与 Kruskal 的 MST 权值之和相同</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 6.6 Kruskal ==================== */
  "s6-6": {
    codes: {
      c1: {
        name: "kruskal.c", hl: [5, 6], src: String.raw`/* Kruskal：把所有边按权值从小到大排序，依次"能加就加"（不形成环就加） */
/* 判环用【并查集】：两端点已在同一集合 → 加了就成环，跳过 */

int parent[MAXV];
int Find(int x) {                        /* 查根 + 路径压缩 */
    while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
    return x;
}
bool Union(int a, int b) {
    int ra = Find(a), rb = Find(b);
    if (ra == rb) return false;          /* ★同一集合 → 成环，不能加 */
    parent[ra] = rb;  return true;
}

void Kruskal(Edge edges[], int e, int n)
{
    sort(edges, e);                      /* ① 按权值升序排序 */
    for (int i = 0; i < n; i++) parent[i] = i;
    int cnt = 0;
    for (int i = 0; i < e && cnt < n - 1; i++) {   /* ② 最多选 n-1 条边 */
        if (Union(edges[i].u, edges[i].v)) {       /* ★③ 不形成环就选 */
            printf("选边 (%d,%d) 权 %d\n", edges[i].u, edges[i].v, edges[i].w);
            cnt++;
        }
    }
}
/* 时间 O(e log e)（排序主导），与顶点数关系不大 ⇒ 适合【稀疏图】 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：与 Prim 成对出现</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 填 8</b>：两种算法得到的最小生成树形态可能不一样，但（<b>权值之和</b>）一样</li>
      <li><b>2016-17 填 9</b>：n 个顶点的连通图的生成树含有（<b>n−1</b>）条边</li>
      <li><b>复习提纲点名</b>：「使用 prim 算法和 kruskal 算法求最小生成树」</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：先修最便宜的路，能修就修</h3>
  <div class="analogy">
    <span class="em">🧱</span>
    <div class="tx"><b>Kruskal 的思路更"直白"：把所有候选路段按造价排个队，从最便宜的开始。</b><br>
    · 拿起最便宜的那条：<b>能修就修</b>（两端还没连通）。<br>
    · 拿起下一条：<b>如果两端已经能互相到达，修了就是绕圈</b>，扔掉。<br>
    · 一直挑到修满 n−1 条为止。<br><br>
    所以 Kruskal 的关键动作是<b>"判断两端是否已连通"</b>——这就是并查集要干的事。</div>
  </div>
  <div class="prose"><p>与 Prim 对比：<b>Prim 是"从一片区域向外长"，Kruskal 是"从一堆散点向内连"</b>。两条路都通向同一棵（或同权值的）MST。</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：Prim vs Kruskal 对照</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th></th><th>Prim</th><th>Kruskal</th></tr></thead>
    <tbody>
      <tr><td><b>思路</b></td><td>从一个顶点出发，逐步<b>扩张</b></td><td>按权值<b>挑边</b>，不形成环就加</td></tr>
      <tr><td><b>关键操作</b></td><td>找"离树最近的顶点"</td><td>判"两端是否已连通"（并查集）</td></tr>
      <tr><td><b>时间复杂度</b></td><td class="c">$O(n^2)$</td><td class="c">$O(e\log e)$</td></tr>
      <tr><td><b>适合</b></td><td><b>稠密图</b>（边多）</td><td><b>稀疏图</b>（边少）</td></tr>
      <tr><td><b>结果</b></td><td colspan="2" class="c">都是 MST；形态可能不同，<b>总权值一定相同</b></td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">一个必须能说清的问题：MST 为什么可能不唯一？</div>
    <p style="margin:6px 0;font-size:14px">
    当图中存在<b>权值相同的边</b>时，选这条还是那条都能得到最小总权值 ⇒ 有多棵 MST。<br>
    若所有边权互不相同，则 MST <b>唯一</b>。
    </p>
    <div class="note">所以 2019-20 填空 8 的答案只能是"<b>权值之和</b>"——形态是不保证一样的。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>Prim 加点，Kruskal 加边</b>；加边要判环，判环靠并查」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：Kruskal 五步</h3>
  <div class="sop">
    <div class="st"><b>把所有权值从小到大排序</b>（写成一列，方便划掉）。</div>
    <div class="st"><b>从最小的开始</b>：看这条边的两个端点是否已经连通（能不能从一个走到另一个）。</div>
    <div class="st"><b>没连通 → 选它</b>，在图上把它画粗；<b>已连通 → 跳过</b>（会成环）。</div>
    <div class="st"><b>选满 n−1 条就停</b>（不用再看剩下的边）。</div>
    <div class="st"><b>把选中的边权加起来</b>，顺便验算与 Prim 的结果是否一致。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：Kruskal + 并查集判环</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">并查集的两个函数 <code>Find</code> / <code>Union</code> 是 Kruskal 的全部技术难点。
  <b><code>Find(a) == Find(b)</code> 就说明会成环</b>——这一句就是"判环"。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：选边时不判环。</b>
  直接按权值取前 n−1 条会取出一条路径甚至一个环，<b>不是生成树</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：忘记"选满 n−1 条就停"。</b>
  继续选下去一定成环。n−1 是生成树的固定边数。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为 Kruskal 一定比 Prim 快。</b>
  稠密图上 $O(e\log e)$ 远大于 $O(n^2)$，<b>Prim 更快</b>。要看图的稠密程度。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 一个连通网有 8 个顶点、20 条边，用 Kruskal 和 Prim 哪个更合适？</summary>
    <div class="ex-body">
      <p>$n=8$，完全图也只有 28 条边，20 条边已属<b>较稠密</b>。Prim 是 $O(64)$，Kruskal 要 $O(20\log 20)$ 加并查集操作——
      其实两者差不多，但<b>按教材标准答案：稠密图选 Prim</b>。</p>
      <p class="small muted">判断题/选择题按"稠密→Prim，稀疏→Kruskal"回答即可。</p>
    </div>
  </details>
  <div class="quiz" data-q="s6-6-q1" data-ans="D">
    <div class="q-head"><span class="qn">1</span><span>使用 Prim 算法和 Kruskal 算法得到的最小生成树形态可能不一样，但是得到的最小生成树的（　　）一样。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>边数不一样但权值一样</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>顶点顺序</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>边的集合</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>权值之和</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>MST 的边数一定都是 n−1，权值之和一定相同；但具体选了哪些边可能不同。<b>2019-20 填空 8 原题。</b></div>
  </div>
</section>
`
  },

  /* ==================== 6.7 Dijkstra ==================== */
  "s6-7": {
    codes: {
      c1: {
        name: "dijkstra.c", hl: [7, 8], src: String.raw`/* Dijkstra：单源最短路径，每次"确定"一个离源点最近的顶点 */
void Dijkstra(MGraph G, int v0, int dist[], int path[])
{
    bool S[MAXV] = { false };            /* S[i]=true 表示 i 的最短路径已确定 */
    for (int i = 0; i < G.vexnum; i++) { dist[i] = G.edges[v0][i]; path[i] = -1; }
    S[v0] = true;  dist[v0] = 0;

    for (int k = 1; k < G.vexnum; k++) {
        int min = INF, v = -1;
        for (int i = 0; i < G.vexnum; i++)          /* ★在未确定的点里找 dist 最小的 */
            if (!S[i] && dist[i] < min) { min = dist[i]; v = i; }
        if (v == -1) break;
        S[v] = true;                                 /* ★v 的最短路径从此确定，不再改 */
        for (int i = 0; i < G.vexnum; i++)           /* ★用 v 做中转，松弛其他点 */
            if (!S[i] && dist[v] + G.edges[v][i] < dist[i]) {
                dist[i] = dist[v] + G.edges[v][i];  path[i] = v;
            }
    }
}
/* 时间 O(n²)。注意：Dijkstra 不能处理【负权边】——一旦确定就不再改，负权会破坏这个前提 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：复习提纲点名，408 高频</h3>
  <div class="prose">
    <ul>
      <li><b>复习提纲原文</b>：「最短路径：Dijkstra——单源最短路径算法，一次求 n−1 条最短路径，路径长度依次递增」</li>
      <li>本校 5 套真题未直接出大题，但**选择题随时可能出现**（与 Floyd 一起考"适用场景"）</li>
      <li>与第 6.5 节 Prim 结构几乎一样——<b>会了 Prim 就会 Dijkstra</b>，只是"距离"的定义变了</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：从家出发，一圈圈算出"到各处最快多久"</h3>
  <div class="analogy">
    <span class="em">🗺</span>
    <div class="tx"><b>你站在家（源点），想知道到每个地方的最短时间。</b><br>
    先看"一步能到的地方"，其中<b>最近的那个一定已经是最优了</b>（不可能有更绕但更快的方式，因为所有路都是正的）。<br>
    然后把它当作"已经确定"，<b>用它去更新别的地方</b>："从家到 A 再走 A→B，会不会比原来更近？"<br>
    反复这个过程，就一定能把所有点的最短距离都确定下来。</div>
  </div>
  <div class="prose">
    <p><b>为什么"最近的那个一定最优"？</b>因为边权都是非负的——绕路只会更长。
    <b>一旦出现负权边，这个前提就崩了</b>，所以 Dijkstra 不能处理负权图。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：dist / path 两个数组</h3>
  <div class="formula">
    <div class="lab">两个数组的含义</div>
    <p style="margin:6px 0;font-size:14px">
    <b>dist[i]</b>：当前已知的"源点 → i"的最短距离（可能会被不断改小）<br>
    <b>path[i]</b>：i 在最短路径上的<b>前驱</b>（用来回溯出整条路径）<br>
    <b>S[i]</b>：i 的最短路径是否已"最终确定"
    </p>
    <div class="note">注意 <code>dist</code> 会被改小（松弛），但<b>一旦 S[i]=true 就不再改</b>——这就是"确定"的含义。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>算法</th><th>解决什么</th><th>复杂度</th><th>能否负权</th><th>能否多源</th></tr></thead>
    <tbody>
      <tr><td><b>Dijkstra</b></td><td>单源最短路径</td><td class="c">$O(n^2)$</td><td class="badge-no">不能</td><td class="badge-no">不能</td></tr>
      <tr><td><b>Floyd</b></td><td>任意两点间最短路径</td><td class="c">$O(n^3)$</td><td class="badge-ok">可以（无负环）</td><td class="badge-ok">可以</td></tr>
      <tr><td><b>BFS</b></td><td>无权图最短路径（边数最少）</td><td class="c">$O(n+e)$</td><td>—</td><td class="badge-no">不能</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>Dijkstra 单源不能负，Floyd 多源三重循环</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：Dijkstra 填表法（最稳的答题格式）</h3>
  <div class="sop">
    <div class="st"><b>画表：</b>列是顶点，行是"第几轮"。第一轮填"源点到各点的直接距离"（无边填 ∞）。</div>
    <div class="st"><b>每轮找最小值</b>：在"未确定"的列里挑最小的，<b>把它标为确定</b>（画个圈）。</div>
    <div class="st"><b>用它松弛</b>：对这个新确定的点 v，检查所有未确定的 i：<code>dist[v]+w(v,i) &lt; dist[i]</code>？是就更新。</div>
    <div class="st"><b>重复 n−1 轮</b>，最后一行就是最终的最短距离。</div>
  </div>
  <div class="prose">
    <p><b>示例（源点 v0，6 个顶点）</b>：</p>
    <p class="small">第 1 轮：dist = [0, 6, 4, 5, ∞, ∞] → 最小是 4（v2），v2 确定<br>
    第 2 轮：用 v2 松弛 → dist = [0, 6, 4, 5, 9, ∞] → 最小是 5（v3），v3 确定<br>
    第 3 轮：用 v3 松弛 → dist = [0, 6, 4, 5, 9, 7] → 最小是 6（v1），v1 确定……</p>
    <p class="small muted">这种写法既能展示过程、又不容易算错，是阅卷最喜欢的格式。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：Dijkstra 与 Prim 的"同构"</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">把这段和 6.5 节的 Prim 代码并排看：<b>结构几乎一样</b>，区别只在
  Prim 的 <code>lowcost[i]</code> 是"到树的距离"，Dijkstra 的 <code>dist[i]</code> 是"到源点的距离"。
  <b>记住一个，另一个自然会。</b></p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：每轮只在"未确定"的点里找最小。</b>
  已确定的点不再参与比较，否则会重复选同一个点。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为 Dijkstra 能处理负权。</b>
  <b>不能</b>。它的正确性依赖"已确定的点不会再变短"，负权会打破这个前提。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把 Dijkstra 当成"求所有点对"。</b>
  它一次只算<b>一个源点</b>到其余各点。要求任意两点之间用 <b>Floyd</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ Dijkstra 算法执行过程中，dist 数组的值会不会变大？</summary>
    <div class="ex-body">
      <p><b>不会。</b>只可能被"改小"（松弛），一旦某点被确定（S[i]=true），它就不再变化。</p>
      <p>这正是算法正确的关键：<b>路径长度是依次递增地被确定的</b>（复习提纲原话）。</p>
    </div>
  </details>
  <div class="quiz" data-q="s6-7-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>Dijkstra 算法不适用于下列哪种图？（　　）</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>无向图</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>有向图</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>含负权边的图</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>稠密图</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>Dijkstra 依赖"最近的点一旦确定就不再变短"，负权边会破坏这一前提。含负权要用 Bellman-Ford 一类算法。</div>
  </div>
</section>
`
  },

  /* ==================== 6.8 Floyd ==================== */
  "s6-8": {
    codes: {
      c1: {
        name: "floyd.c", hl: [4, 5], src: String.raw`/* Floyd：多源最短路径，三重循环，代码短到不可思议 */
void Floyd(int dist[][MAXV], int path[][MAXV], int n)
{
    for (int k = 0; k < n; k++)              /* ★最外层必须是"中转点 k" */
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                    path[i][j] = path[k][j];  /* 记录路径 */
                }
}
/* 时间 O(n³)，空间 O(n²)。思想：允许经过 0..k 号顶点中转，逐步放宽
   注意：k 必须在最外层！写成 i,j,k 就错了（会漏掉某些组合） */

/* Floyd 可以处理负权边（只要没有负权回路）；Dijkstra 不行 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>📌</i>考频雷达：与 Dijkstra 成对考"区别"</h3>
  <div class="prose">
    <ul>
      <li>本校真题未直接考，但 408 里 Floyd 的三重循环顺序（<b>k 必须在最外层</b>）是经典陷阱</li>
      <li>选择题常问：「求任意两点间最短路径用哪个算法」→ <b>Floyd</b></li>
      <li>也可能考复杂度：$O(n^3)$ 时间、$O(n^2)$ 空间</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：允许"经过某个城市中转"</h3>
  <div class="analogy">
    <span class="em">✈️</span>
    <div class="tx"><b>想知道任意两个城市之间的最便宜机票。</b><br>
    Floyd 的思路：<b>先假设只能直飞</b>；然后问"如果允许在 1 号城市中转，会不会更便宜？"——把所有组合更新一遍；
    再问"允许经过 1 号或 2 号中转"；……直到允许经过所有城市。<br><br>
    每次放宽一个"中转城市"，答案就逼近一步。<b>n 次之后，就是真正的任意两点最短路径。</b></div>
  </div>
  <div class="prose"><p>所以 Floyd 的核心是那句 <code>dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])</code>——
  <b>不经过 k  vs  绕道 k，取小的</b>。</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三重循环与状态含义</h3>
  <div class="formula">
    <div class="lab">状态转移（就这一行）</div>
    $$D^{(k)}[i][j]=\min\Big(D^{(k-1)}[i][j],\ D^{(k-1)}[i][k]+D^{(k-1)}[k][j]\Big)$$
    <div class="note">$D^{(k)}$ 表示"只允许经过前 k 个顶点中转"时的最短距离矩阵。
    <b>k 从 0 到 n−1 走一遍，$D^{(n)}$ 就是最终答案。</b></div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>要点</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td><b>循环顺序</b></td><td><b>k 必须最外层</b>。写成 i,j,k 会漏解（每次只能用一个中转点）</td></tr>
      <tr><td><b>复杂度</b></td><td>时间 $O(n^3)$，空间 $O(n^2)$</td></tr>
      <tr><td><b>负权</b></td><td><b>可以</b>（只要没有负权回路）</td></tr>
      <tr><td><b>初始化</b></td><td>$D[i][i]=0$；有边填权值；无边填 ∞</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>k 在外、i j 在内；不绕 vs 绕 k，取最小</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：手算 Floyd（矩阵迭代）</h3>
  <div class="sop">
    <div class="st"><b>写出初始矩阵</b> $D^{(0)}$：对角线 0、有边填权、无边填 ∞。</div>
    <div class="st"><b>逐个中转点 k</b>：对每一对 (i,j)，算 $D[i][k]+D[k][j]$，比原来的小就替换。</div>
    <div class="st"><b>技巧：</b>只看第 k 行和第 k 列，其他格子"能变小才改"，不用全算。</div>
    <div class="st"><b>做 n 遍</b>（k=0,1,…,n−1），最后得到的矩阵就是答案。</div>
  </div>
  <div class="prose"><p class="small muted">手算时一定要<b>一轮一轮写矩阵</b>，不要跳步——跳步几乎必错。</p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：四行核心</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">这是全书最短的核心算法（4 行）。<b>唯一要记的是循环顺序</b>：
  <code>k</code> 一定在最外面。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：循环写错顺序。</b>
  写成 <code>for i / for j / for k</code> 会得到错误结果——因为那相当于"每对 (i,j) 只允许一次中转"。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把 Floyd 和 Dijkstra 的适用场景搞反。</b>
  <b>单源 → Dijkstra；多源（任意两点）→ Floyd。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为 Floyd 不能处理负权。</b>
  它能（只要没有负权<b>回路</b>）；不能处理负权的是 Dijkstra。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ Floyd 的时间复杂度是多少？若要存 100 个顶点的图，空间要多大？</summary>
    <div class="ex-body">
      <p>时间 $O(n^3)=10^6$ 次操作（100 个顶点时）。空间 $O(n^2)$：两个 100×100 的 int 矩阵（dist 和 path）≈ 80KB。</p>
    </div>
  </details>
  <div class="quiz" data-q="s6-8-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>求图中任意两个顶点之间的最短路径，应使用（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>Floyd 算法</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>Dijkstra 算法</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>Prim 算法</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>Kruskal 算法</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>Floyd 一次算出所有点对；Dijkstra 是单源（要算所有点对得跑 n 次，$O(n^3)$ 但常数更大）。</div>
  </div>
</section>
`
  },

  /* ==================== 6.9 拓扑排序 ==================== */
  "s6-9": {
    codes: {
      c1: {
        name: "topo.c", hl: [6, 7], src: String.raw`/* 拓扑排序：反复找"入度为 0"的顶点，输出并删掉它的出边 */
bool TopoSort(ALGraph G, int topo[])
{
    int indegree[MAXV] = { 0 };
    for (int v = 0; v < G.vexnum; v++)                 /* ① 统计入度 */
        for (ArcNode *p = G.vertices[v].firstarc; p; p = p->nextarc)
            indegree[p->adjvex]++;

    Stack S; InitStack(S);
    for (int v = 0; v < G.vexnum; v++) if (indegree[v] == 0) Push(S, v);  /* ★入度为 0 的入栈 */
    int cnt = 0;
    while (!StackEmpty(S)) {
        int v; Pop(S, v);  topo[cnt++] = v;             /* ② 输出 */
        for (ArcNode *p = G.vertices[v].firstarc; p; p = p->nextarc) {
            int w = p->adjvex;
            if (--indegree[w] == 0) Push(S, w);         /* ★③ 入度减 1，变 0 就入栈 */
        }
    }
    return cnt == G.vexnum;      /* ④ 输出数 < n ⇒ 有环，拓扑排序不存在 */
}
/* 时间 O(n+e)。用栈或队列都可以，结果可能不同但都合法 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：4 套考了 4 次，填空原句</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 填 10 / 2020-21 填 10</b>：拓扑排序是通过在有向图中反复选择（<b>入度为零</b>）的顶点来完成的</li>
      <li><b>2016 春 填 6</b>：拓扑排序算法通过重复选择具有（<b>0</b>）个前驱顶点的过程完成</li>
      <li><b>2019-20 选 12 / 2020-21 选 12</b>：邻接矩阵下三角全零 → 拓扑序列<b>存在，可能不唯一</b></li>
    </ul>
    <p class="small muted">同一句话，换三种问法（入度为 0 / 0 个前驱 / 没有前驱），<b>4 套卷都在考它。</b></p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：排课表</h3>
  <div class="analogy">
    <span class="em">📅</span>
    <div class="tx"><b>选课有先修关系：学"数据结构"之前必须先学"程序设计"。</b><br>
    现在要把所有课排个顺序，使得<b>每门课的先修课都排在它前面</b>。<br><br>
    做法很自然：<b>先找"没有任何先修要求"的课</b>，排掉它；然后这门课"解锁"了后续课程——把它的要求去掉，再看谁变成了"没有要求"的……<br>
    反复下去，如果<b>最后还有课排不进去，就说明存在循环依赖</b>（A 要 B、B 要 A），无解。</div>
  </div>
  <div class="prose"><p><b>AOV 网</b>就是这种"顶点表示活动、边表示先后关系"的有向图。拓扑排序就是求它的一个合法执行顺序。</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：四个必须记住的结论</h3>
  <div class="formula">
    <div class="lab">拓扑排序的四步</div>
    <p style="margin:6px 0;font-size:14px">
    ① 统计所有顶点的<b>入度</b><br>
    ② 把入度为 0 的顶点放入栈（或队列）<br>
    ③ 弹出一个输出，<b>把它所有出边的终点入度减 1</b>；减到 0 就入栈<br>
    ④ 重复到栈空。<b>若输出个数 &lt; n，说明有环</b>
    </p>
    <div class="note">第 ④ 步是判环的方法：<b>有环的图不存在拓扑序列</b>（这是 AOV 网能否安排的关键）。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>结论</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>序列是否唯一</td><td><b>不一定</b>。同时有多个入度为 0 的顶点时，先选哪个都合法</td></tr>
      <tr><td>什么时候唯一</td><td>每一步都<b>只有一个</b>入度为 0 的顶点时</td></tr>
      <tr><td>什么样的图有拓扑序列</td><td><b>有向无环图（DAG）</b></td></tr>
      <tr><td>邻接矩阵下三角全零意味着</td><td>所有边都从小编号指向大编号 ⇒ <b>无环</b>，序列<b>存在</b>；但可能不唯一</td></tr>
      <tr><td>时间复杂度</td><td>邻接表 $O(n+e)$</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>找零入度、删它的边、再看谁变零</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：写拓扑序列</h3>
  <div class="sop">
    <div class="st"><b>先把每个顶点的入度标在图上</b>（箭头指向它的数量）。</div>
    <div class="st"><b>挑一个入度为 0 的顶点</b>写进序列，<b>划掉它和它的所有出边</b>，被划掉的边的终点入度减 1。</div>
    <div class="st"><b>重复</b>，直到所有顶点都被划掉。</div>
    <div class="st"><b>检查：</b>若中途找不到入度为 0 的顶点却还有剩余，说明<b>有环</b>。</div>
  </div>
  <div class="prose">
    <p><b>2019-20 选 12 的推理</b>：邻接矩阵主对角线以下全为 0，说明<b>只存在从小编号指向大编号的边</b>
    （因为 a[i][j]=1 表示 i→j，下三角为 0 意味着不会有"大→小"的边）。</p>
    <p>这样的图一定无环（编号递增，不可能绕回来）⇒ 序列<b>存在</b>；但若存在互不相邻的顶点，顺序可换 ⇒ <b>可能不唯一</b>。答案 C。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：拓扑排序 + 判环</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">最后那句 <code>return cnt == G.vexnum;</code> 就是"判环"——
  <b>输出不足 n 个，说明剩下的点互相卡住（有环）。</b>这一步常被忽略，但它是 AOV 网可解性的判据。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：填空写成"出度为 0"。</b>
  是<b>入度</b>为 0（没有前驱 = 没有箭头指向它）。写成出度就完全反了。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为拓扑序列唯一。</b>
  只有"每步仅一个入度 0 顶点"时才唯一。一般情况不唯一，<b>题目问"是否唯一"要答"不一定"</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把拓扑排序用在无向图上。</b>
  它只对有向图（AOV 网）有意义。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 有向图 V={1,2,3,4}，E={1→2, 1→3, 2→4, 3→4}，拓扑序列有哪些？</summary>
    <div class="ex-body">
      <p>入度：1:0、2:1、3:1、4:2。</p>
      <p>先输出 1（唯一入度 0）→ 2、3 的入度变 0 → 顺序可以是 2 再 3，或 3 再 2 → 最后 4。</p>
      <p>所以有两个序列：<b>1,2,3,4</b> 和 <b>1,3,2,4</b>。<b>证明拓扑序列不唯一。</b></p>
    </div>
  </details>
  <div class="quiz" data-q="s6-9-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>拓扑排序是通过在有向图中反复选择（　　）的顶点来完成的。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>出度为零</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>入度为零</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>度数最大</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>权值最小</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>入度为 0 表示"没有前驱"，可以先做。<b>2018-19 与 2020-21 填空 10 的同一道题。</b></div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">填空 10：反复选择入度为 0 的顶点</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">填空 10：同题（两年重复）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">选 12：邻接矩阵下三角全零 → 拓扑序列存在可能不唯一</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 6.10 关键路径 ==================== */
  "s6-10": {
    codes: {
      c1: {
        name: "aoe.c", hl: [6, 7], src: String.raw`/* AOE 网：边表示活动，顶点表示事件。求关键路径 = 求 ve、vl、e、l */

/* ① 拓扑排序的同时求 ve（事件最早发生时间）：ve[j] = max(ve[i] + w(i,j)) */
/* ② 逆拓扑序求 vl（事件最迟发生时间）：vl[i] = min(vl[j] - w(i,j)) */
/* ③ 活动 a=<i,j> 的两个时间： */
/*      e(a) = ve[i]            —— 活动最早开工 = 起点的最早发生时间 */
/*      l(a) = vl[j] - w(i,j)   —— 活动最迟开工 = 终点的最迟发生 - 工期 */
/* ④ 关键活动：e(a) == l(a)，即"没有机动时间"的活动 */
/* ⑤ 关键路径：由关键活动连成的、从源点到汇点的路径，长度 = 工期（最长的路径） */

/* 例（2016 春真题）：ve = [0,6,4,5,7,7,16,14,18]，vl[8]=18
   关键路径有两条：0→1→4→6→8 和 0→1→4→7→8，工期 18 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：2016 春一道 13 分大题</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春 计算 5（13 分）</b>：给 AOE 网，问①所有关键路径 ②工期 ③事件⑦的最早完成时间 ④活动 a7 的最早开工时间</li>
      <li><b>复习提纲点名</b>：「求 AOE 图的关键路径：事件最早/最迟发生时间，活动最早/最迟开始时间」</li>
    </ul>
    <p class="small muted">这题看起来吓人，其实是<b>四张表按顺序填</b>，一步都不会错。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：装修房子的"最长那条链"</h3>
  <div class="analogy">
    <span class="em">🏠</span>
    <div class="tx"><b>装修有先后：水电 → 瓦工 → 木工 → 油漆。也有些活可以并行（买家具）。</b><br>
    整个工程要多久？<b>不是所有活加起来，而是"最长的那条链"</b>——因为其他活可以在这条链的空隙里完成。<br><br>
    那条最长的链就是<b>关键路径</b>；链上的活就是<b>关键活动</b>，<b>它们一天都不能拖</b>（拖一天，整个工期就延一天）。
    不在链上的活有"机动时间"，晚几天也没事。</div>
  </div>
  <div class="prose"><p>所以关键路径 = <b>从源点到汇点的最长路径</b>，其长度就是<b>最短工期</b>。这个"最长即最短"的反差，是本节最反直觉也最常考的点。</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：四个量的定义与关系</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>量</th><th>含义</th><th>求法</th></tr></thead>
    <tbody>
      <tr><td><b>ve(i)</b></td><td>事件（顶点）i 的<b>最早</b>发生时间</td><td>从源点<b>正向</b>推：$ve(j)=\max\{ve(i)+w(i,j)\}$</td></tr>
      <tr><td><b>vl(i)</b></td><td>事件（顶点）i 的<b>最迟</b>发生时间</td><td>从汇点<b>逆向</b>推：$vl(i)=\min\{vl(j)-w(i,j)\}$</td></tr>
      <tr><td><b>e(a)</b></td><td>活动（边）a 的<b>最早</b>开工时间</td><td>$e(a)=ve(\text{起点})$</td></tr>
      <tr><td><b>l(a)</b></td><td>活动 a 的<b>最迟</b>开工时间</td><td>$l(a)=vl(\text{终点})-w(a)$</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">判关键活动的唯一标准</div>
    $$e(a)=l(a)\ \Longleftrightarrow\ \text{该活动没有机动时间（时间余量为 0）}\ \Longleftrightarrow\ \text{关键活动}$$
    <div class="note">注意区分：<b>ve/vl 是"事件（顶点）"的时间，e/l 是"活动（边）"的时间</b>。
    题目问"事件⑦最早什么时候"要答 ve，问"活动 a7 最早开工"要答 e——<b>2016 春那题就同时问了这两种</b>。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>正推取最大得 ve，逆推取最小得 vl；e 看起点，l 看终点减工期</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：2016 春真题完整演算</h3>
  <div class="sop">
    <div class="st"><b>① 正向推 ve（拓扑序）</b>：ve[源点]=0；每个顶点的 ve = 所有"指向它的边"的 (ve[起点]+权值) 的<b>最大值</b>。</div>
    <div class="st"><b>② 逆向推 vl</b>：vl[汇点]=ve[汇点]=工期；每个顶点 vl = 所有"从它出发的边"的 (vl[终点]−权值) 的<b>最小值</b>。</div>
    <div class="st"><b>③ 算每条边的 e 与 l</b>：e=ve[起点]，l=vl[终点]−权值。</div>
    <div class="st"><b>④ e=l 的边就是关键活动</b>，把它们连起来即关键路径。</div>
  </div>
  <div class="prose">
    <p><b>真题数据</b>：a1(0→1)=6, a2(0→2)=4, a3(0→3)=5, a4(1→4)=1, a5(2→4)=1, a6(3→5)=2,
    a7(4→6)=9, a8(4→7)=7, a9(5→7)=4, a10(6→8)=2, a11(7→8)=4。</p>
    <p><b>ve</b>：v0=0；v1=6；v2=4；v3=5；v4=max(6+1, 4+1)=<b>7</b>；v5=5+2=7；v6=7+9=<b>16</b>；
    v7=max(7+7, 7+4)=<b>14</b>；v8=max(16+2, 14+4)=<b>18</b>。</p>
    <p><b>工期 = 18</b>（③ 事件⑦最早 = ve[7] = <b>14</b>；④ 活动 a7 最早开工 = ve[4] = <b>7</b>）。</p>
    <p><b>vl</b>：v8=18；v7=18−4=14；v6=18−2=16；v5=14−4=10；v4=min(16−9, 14−7)=min(7,7)=<b>7</b>；
    v3=10−2=8；v2=7−1=6；v1=min(7−1)=6；v0=min(6−6, 6−4, 8−5)=0。</p>
    <p><b>关键活动</b>（e=l）：a1(e=0,l=0)✔、a4(e=6,l=6)✔、a7(e=7,l=7)✔、a8(e=7,l=7)✔、a10(e=16,l=16)✔、a11(e=14,l=14)✔。</p>
    <p><b>关键路径</b>：0→1→4→6→8（长度 6+1+9+2=18）和 0→1→4→7→8（6+1+7+4=18），<b>两条</b> ✔ 与官方答案一致。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：四个量的计算规则</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">考试不会要求写完整代码，但<b>这五行注释就是答题公式</b>，抄到卷面上再代数字即可。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把"关键路径"理解成"最短路径"。</b>
  它是<b>最长</b>的路径（正因为最长，才决定了工期）。名字里的"关键"不是"最短"。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：ve 正推忘了取最大值。</b>
  一个事件可能有多个前驱，必须<b>等所有前驱都完成</b>才能开始 ⇒ 取 max。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：vl 逆推忘了取最小值。</b>
  一个事件可能有多条后续路径，必须<b>保证所有后续都能按时完成</b> ⇒ 取 min。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：把"事件最早"和"活动最早开工"混为一谈。</b>
  事件⑦最早是 ve[7]=14；活动 a7 的最早开工是它的<b>起点</b> v4 的 ve=7。<b>2016 春真题同时问这两个。</b></div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 若某关键活动的工期缩短 1 天，整个工程会缩短 1 天吗？</summary>
    <div class="ex-body">
      <p><b>不一定。</b>若存在<b>多条</b>关键路径（如 2016 春那题有两条），只缩短其中一条上的活动，
      另一条仍决定工期 ⇒ <b>工期不变</b>。</p>
      <p>只有把<b>所有</b>关键路径上的活动同时缩短，工期才会变短。这是"多关键路径"的经典陷阱。</p>
    </div>
  </details>
  <div class="quiz" data-q="s6-10-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>在 AOE 网中，关键路径是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>从源点到汇点的最短路径</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>包含边数最多的路径</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>从源点到汇点的最长路径</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>权值最小的路径</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>关键路径是从源点到汇点的<b>最长</b>路径，其长度就是完成工程的最短时间。这也是为什么"关键活动没有机动时间"。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2016spring"><span class="yr">2016春</span><span class="qt">计算 5（13 分）：AOE 网关键路径 01468 / 01478、工期 18、ve[7]=14、a7 最早 7</span><span class="ar">→</span></a>
</section>
`
  }

});
