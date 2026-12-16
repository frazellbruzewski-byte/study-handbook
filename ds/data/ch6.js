/* ============================================================
   data/ch6.js — 第 6 章 图
   由 scripts/ds-build/build-chapters.py 自动生成，请勿手改
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {
  /* ==================== s6-1 图的基本概念与数量关系 ==================== */
  "s6-1": {
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>第 6 章 考频雷达与本章导读</h3>
  <div class="prose">
<p>图是“多对多”的非线性结构，也是期末<b>大题最集中、最能拉开分差</b>的一章。近年真题反复出现：邻接矩阵/邻接表/逆邻接表（2016 春、2016–17、2019–20）、DFS/BFS 序列（2018–19、2020–21）、Prim 构造最小生成树（2018–19 大题）、哈夫曼与关键路径（2016 春大题考 AOE 关键路径）。本章手算题全部按“<b>画表→逐轮更新→还原答案</b>”训练，禁止心算跳步。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>看到题眼</th><th>立刻调用</th></tr></thead><tbody>
<tr><td>有/无向图边数、度、连通性</td><td>握手定理：无向 $\sum\deg=2e$；有向 $\sum in=\sum out=e$</td></tr>
<tr><td>存储图、判断稠密/稀疏、求度</td><td>稠密用邻接矩阵 $O(n^2)$；稀疏用邻接表/十字链表/邻接多重表 $O(n+e)$；逆邻接表/十字链表 <code>firstin</code> 求入度</td></tr>
<tr><td>给邻接表问遍历序列</td><td>先按表头链接顺序画邻接表，再 DFS（栈/递归）或 BFS（队列）；<b>头插法会倒序</b></td></tr>
<tr><td>求最小代价连接所有点</td><td>MST：Prim（归并顶点）或 Kruskal（归并边）；稠密 Prim $O(n^2)$，稀疏 Kruskal $O(e\log e)$</td></tr>
<tr><td>求一个源点到其余各点最短路、边权非负</td><td>Dijkstra，维护 <code>S、dist、path</code>，选最小、松弛</td></tr>
<tr><td>求所有顶点对最短路、或含负权边</td><td>Floyd，$A^{(k)}[i][j]=\min(A^{(k-1)}[i][j],A^{(k-1)}[i][k]+A^{(k-1)}[k][j])$，$O(n^3)$</td></tr>
<tr><td>含负权边单源最短路</td><td>Dijkstra 不行；用 Bellman–Ford / SPFA（若有负环则最短路无定义）</td></tr>
<tr><td>课程/任务先后依赖、判断有向图有无环</td><td>AOV 网：拓扑排序；输出顶点数 $&lt;n$ 说明有环</td></tr>
<tr><td>工程最短工期、关键活动/关键路径</td><td>AOE 网：先正序拓扑算 <code>ve</code>，再逆序算 <code>vl</code>；活动 $e=ve(\text{弧尾})$、$l=vl(\text{弧头})-d$，$l-e=0$ 即关键活动</td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.1.1 定义与术语（先把人话说清）</h3>
  <div class="prose">
<p>图 $G=(V,E)$，$V$ 是顶点（数据元素）的非空有限集，$E$ 是边的有限集（可以为空，此时只有顶点没有边）。</p>
<ul>
<li><b>无向图</b>：边没有方向，记作 $(u,v)$，$(u,v)$ 与 $(v,u)$ 是同一条边。  </li>
<li><b>有向图</b>：边有方向，称为弧，记作 $\langle u,v\rangle$，$u$ 是弧尾、$v$ 是弧头。</li>
<li><b>简单图</b>：不存在顶点到自身的边（自环），也不存在重复边。本章默认都是简单图。</li>
<li><b>完全图</b>：任意两个不同顶点之间都有边。$n$ 个顶点的无向完全图有 $\binom n2=\frac{n(n-1)}2$ 条边；有向完全图每对顶点间两个方向都有弧，共 $n(n-1)$ 条弧。</li>
<li><b>顶点 $v$ 的度</b>：无向图中与 $v$ 关联的边数，记为 $TD(v)$。有向图中，<b>入度 $ID(v)$</b> = 以 $v$ 为弧头的弧数；<b>出度 $OD(v)$</b> = 以 $v$ 为弧尾的弧数；<b>度 $TD(v)=ID(v)+OD(v)$</b>。</li>
<li><b>路径</b>：顶点与边的交替序列；<b>路径长度</b>是路径上边/弧的数目（带权网中也可指权值之和）。<b>简单路径</b>是顶点不重复的路径；<b>回路/环</b>是起点=终点的路径；<b>简单回路</b>是除起点终点外顶点不重复的回路。</li>
<li><b>连通</b>：无向图中任意两个顶点之间都存在路径，则图是连通图。有向图中任意两个顶点 $u,v$ 之间既存在 $u\to v$ 路径又存在 $v\to u$ 路径，称<b>强连通图</b>。</li>
<li><b>连通分量</b>：无向图中的<b>极大连通子图</b>（“极大”指再加入任何不在其中的顶点就不再连通）。有向图的<b>强连通分量</b>是极大强连通子图。</li>
<li><b>生成树</b>：包含连通图全部 $n$ 个顶点的<b>极小连通子图</b>，恰有 $n-1$ 条边；无向连通图的生成树一般不唯一。非连通图的每个连通分量各取一棵生成树，合起来叫生成森林。</li>
<li><b>网</b>：边或弧带权值的图称为网（带权连通图也常称连通网）。</li>
<li><b>子图</b>：顶点集和边集分别是原图顶点集、边集的子集的图（注意：选边时边两端顶点都要选）。</li>
<li><b>稀疏图/稠密图</b>：边数 $e$ 远小于 $n^2$ 为稀疏图，接近 $n^2$ 为稠密图（没有严格界限，按存储/算法选择时使用）。</li>
</ul>
<div class="formula"><p>树/森林与图的关系：<b>树是连通且无回路的无向图</b>，有 $n$ 个顶点就有 $n-1$ 条边；<b>森林</b>是无回路的无向图（可以不连通），若有 $n$ 个顶点、$e$ 条边，则森林中有 $n-e$ 棵树。例如森林 $F$ 有 25 个顶点、15 条边，则有 $25-15=10$ 棵树（2018–19 真题填空）。</p></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.1.2 必背数量关系与推导</h3>
  <div class="prose">
<p><b>握手定理（无向图）</b>：每条无向边给两个端点各贡献 1 度，所以</p>
<div class="formula">$$
\boxed{\sum_{v\in V} TD(v)=2e}.
$$</div>
<p>因此“所有顶点的度数之和等于边数的 <b>2</b> 倍”；任意图中奇度顶点个数必为偶数（可由和是偶数推出）。</p>
<p><b>有向图</b>：每条弧 $\langle u,v\rangle$ 给 $u$ 的出度贡献 1、给 $v$ 的入度贡献 1，所以</p>
<div class="formula">$$
\boxed{\sum_{v\in V} OD(v)=\sum_{v\in V} ID(v)=e},\qquad
\sum_v TD(v)=2e.
$$</div>
<p><b>常用极值表</b>（$n$ 个顶点、简单图）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>问题</th><th>最大值/最小值</th><th>说明</th></tr></thead><tbody>
<tr><td>无向完全图边数</td><td>$\frac{n(n-1)}2$</td><td>每对顶点一条边</td></tr>
<tr><td>有向完全图弧数</td><td>$n(n-1)$</td><td>每对有序顶点一条弧</td></tr>
<tr><td>无向连通图最少边数</td><td>$n-1$</td><td>生成树；$n=1$ 时为 0</td></tr>
<tr><td>无向非连通图最多边数</td><td>$\frac{(n-1)(n-2)}2$</td><td>让 $n-1$ 个点构成完全图，剩 1 个孤立点</td></tr>
<tr><td>有向强连通图最少弧数（$n\ge2$）</td><td>$n$</td><td>构成一个有向环</td></tr>
<tr><td>森林/生成树边数</td><td>生成树 $n-1$；森林 $n-k$（$k$ 棵树）</td><td>无回路</td></tr>
</tbody></table></div>
<p><b>利用“非连通最大边数”求顶点数</b>：</p>
<ul>
<li><b>2016–2017 真题</b>：$G$ 是非连通无向图，共有 28 条边，至少有多少顶点？  <br>当顶点数 $n$ 固定时，非连通图最多边数是 $\frac{(n-1)(n-2)}2$（$n-1$ 个点完全图 + 1 个孤立点）。要能装下 28 条边，需 $\frac{(n-1)(n-2)}2\ge28$。试 $n=8$：$\frac{7\times6}{2}=21&lt;28$，不够；$n=9$：$\frac{8\times7}{2}=28$，可以（$K_8$ 加一个孤立点，正好 28 条边且非连通）。所以至少有 $\boxed{9}$ 个顶点。</li>
<li><b>2019–2020 真题改编</b>：非连通无向图共有 6 条边，至少多少顶点？$\frac{(n-1)(n-2)}2\ge6$，$n=5$ 时 $\frac{4\times3}{2}=6$，可以（$K_4$+孤立点）；$n=4$ 不够。答案 $\boxed{5}$。</li>
</ul>
<p><b>度序列反向求顶点数</b>：已知无向图有 16 条边，度为 4 的顶点有 3 个，度为 3 的顶点有 4 个，其余顶点度都小于 3（即 $\le2$），求最少顶点数。 总度数 $=2\times16=32$。已用的度数和 $=3\times4+4\times3=12+12=24$，还剩度数和 $32-24=8$。为了让顶点尽量少，其余每个顶点度取最大 2，需要 $8\div2=4$ 个顶点；总顶点至少 $3+4+4=11$ 个（可构造：再加 4 个度 2 的顶点）。答案 11（题库该题选 B）。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>无向图度求和是 $2e$；有向图所有顶点入度和=出度和=$e$，但总度数和仍是 $2e$。</li>
<li>连通分量/强连通分量强调“<b>极大</b>”，不是“极小”；生成树/极小连通子图强调“极小”（再删一条边就不连通），两者方向别记反。</li>
<li>有向完全图是 $n(n-1)$ 条弧（两个方向都算），无向完全图才是 $\frac{n(n-1)}2$；题库中“有向图最多边数”也考 $n(n-1)$。</li>
<li>非连通无向图最多边数是 $K_{n-1}$+孤立点，不是 $K_{n-1}$ 后就完事；求“至少顶点”用不等式取最小整数。</li>
<li>强连通至少 $n$ 条弧（有向环），别与无向连通图至少 $n-1$ 条边混淆。</li>
<li>图可以只有顶点没有边（$E=\varnothing$），不是必须至少一条边。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s6-2 图的存储结构（邻接矩阵/邻接表/十字链表） ==================== */
  "s6-2": {
    codes: {
      c1: { name: "s6_2_code1.c", src: String.raw`#define MVNum 100                     // 最大顶点数
#define INF 0x3f3f3f3f                // 表示无穷大（足够大且相加不溢出）
typedef char VerTexType;              // 顶点数据类型
typedef int ArcType;                  // 边上权值类型
typedef struct {
    VerTexType vexs[MVNum];           // 顶点表：vexs[0..vexnum-1]
    ArcType arcs[MVNum][MVNum];       // 邻接矩阵：arcs[i][j] 存边/权
    int vexnum, arcnum;               // 当前顶点数、边/弧数
} AMGraph;` },
      c2: { name: "createudn.c", src: String.raw`// 创建无向网 G（带权），顶点从 0 开始编号
void CreateUDN(AMGraph &G) {
    int i, j, k;
    cin >> G.vexnum >> G.arcnum;                 // 读入顶点数和边数
    for (i = 0; i < G.vexnum; ++i)
        cin >> G.vexs[i];                         // 读入顶点表
    for (i = 0; i < G.vexnum; ++i)                // 初始化邻接矩阵
        for (j = 0; j < G.vexnum; ++j)
            G.arcs[i][j] = (i == j ? 0 : INF);    // 对角线 0，其余先置无穷
    for (k = 0; k < G.arcnum; ++k) {              // 逐条读入边
        VerTexType v1, v2; ArcType w;
        cin >> v1 >> v2 >> w;                     // 一条边及权值
        i = LocateVex(G, v1);                     // 找到顶点在表中的下标（0 起始）
        j = LocateVex(G, v2);
        G.arcs[i][j] = w;                         // 无向边双向存权
        G.arcs[j][i] = w;
    }
}` },
      c3: { name: "arcnode.c", src: String.raw`#define MVNum 100
typedef struct ArcNode {                 // 边/弧结点
    int adjvex;                          // 该边所指向的顶点的下标
    struct ArcNode *nextarc;             // 指向下一条边/弧
    int info;                            // 边权等附加信息（无权图可不用）
} ArcNode;
typedef struct VNode {                   // 顶点表头结点
    VerTexType data;                     // 顶点数据
    ArcNode *firstarc;                   // 指向第一条依附于该顶点的边/弧
} VNode, AdjList[MVNum];
typedef struct {
    AdjList vertices;                    // 邻接表：vertices[0..vexnum-1]
    int vexnum, arcnum;                  // 顶点数、边/弧数
} ALGraph;` },
      c4: { name: "createudg_al.c", src: String.raw`// 创建无向图 G 的邻接表（无权）
void CreateUDG_AL(ALGraph &G) {
    cin >> G.vexnum >> G.arcnum;                  // 顶点数、边数
    for (int i = 0; i < G.vexnum; ++i) {          // 输入各顶点，初始化表头
        cin >> G.vertices[i].data;
        G.vertices[i].firstarc = NULL;
    }
    for (int k = 0; k < G.arcnum; ++k) {          // 逐条输入无向边 (v1,v2)
        VerTexType v1, v2; cin >> v1 >> v2;
        int i = LocateVex(G, v1), j = LocateVex(G, v2);
        ArcNode *p1 = new ArcNode;                // 为顶点 i 生成边结点
        p1->adjvex = j;                           // 邻接点为 j
        p1->nextarc = G.vertices[i].firstarc;     // 头插：原表头接在后面
        G.vertices[i].firstarc = p1;              // 新结点成为表头
        ArcNode *p2 = new ArcNode;                // 无向边还要为 j 生成对称结点
        p2->adjvex = i;
        p2->nextarc = G.vertices[j].firstarc;
        G.vertices[j].firstarc = p2;
    }
}` },
      c5: { name: "arcbox.c", src: String.raw`typedef struct ArcBox {                  // 十字链表弧结点
    int tailvex, headvex;                // 弧尾、弧头下标
    struct ArcBox *hlink, *tlink;        // 同弧头链、同弧尾链
    InfoType info;                       // 权值等
} ArcBox;
typedef struct VexNode {                 // 顶点结点
    VerTexType data;                     // 顶点数据
    ArcBox *firstin, *firstout;          // 第一条入弧、第一条出弧
} VexNode, OrthList[MVNum];
typedef struct {
    OrthList xlist;                      // 顶点表
    int vexnum, arcnum;                  // 顶点数、弧数
} OLGraph;` },
      c6: { name: "ebox.c", src: String.raw`typedef struct EBox {                    // 邻接多重表的边结点
    int mark;                            // 访问标记
    int ivex, jvex;                      // 边的两个端点下标
    struct EBox *ilink, *jlink;          // 分别指向依附于 ivex、jvex 的下一条边
    InfoType info;                       // 边权等
} EBox;
typedef struct VexBox {                  // 顶点结点
    VerTexType data;
    EBox *firstedge;                     // 第一条依附于该顶点的边
} VexBox, AMLGraph[MVNum];
typedef struct {
    AMLGraph adjmulist;
    int vexnum, edgenum;
} AMLGraph;` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.2 图的存储结构</h3>
  <div class="prose">
<p>图有四类常考存储：<b>邻接矩阵（顺序）、邻接表（链式）、十字链表（有向图）、邻接多重表（无向图）</b>。先记住适用对象：邻接矩阵适合稠密图、空间 $O(n^2)$；邻接表/十字链表/邻接多重表适合稀疏图，空间 $O(n+e)$（无向邻接表因每条边存两次为 $O(n+2e)$，也记 $O(n+e)$）。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.2.1 邻接矩阵（数组表示法）</h3>
  <div class="prose">
<p>用一维数组 <code>vexs[0..n-1]</code> 存顶点表，用二维数组 <code>arcs[0..n-1][0..n-1]</code> 存邻接矩阵：</p>
<ul>
<li>无权图：有边/弧则 <code>arcs[i][j]=1</code>，无边/弧则 <code>0</code>，对角线一般 0。</li>
<li>带权网：有边/弧存权值 $w$；无边/弧存 <code>INF</code>（$\infty$，代码用 <code>INF</code> 或 <code>MaxInt</code>），对角线 <code>arcs[i][i]=0</code>（表示到自身距离 0，便于最短路算法）。</li>
</ul>
<div class="code-slot" data-code="c1"></div>
<p><b>无向图邻接矩阵性质</b>：</p>
<ol>
<li>矩阵<b>对称</b>：<code>arcs[i][j]=arcs[j][i]</code>；有向图邻接矩阵一般不对称。</li>
<li>顶点 $i$ 的度 = 第 $i$ 行（或第 $i$ 列）中 <code>1</code>/非零非∞元素的个数。</li>
<li>无向图边数 $e$ = 矩阵上三角（不含对角线）中非零元素个数；或总非零元素除以 2。</li>
<li>判断 $i,j$ 间是否有边 $O(1)$；求某顶点的邻接点要扫描整行 $O(n)$。</li>
</ol>
<p><b>有向图邻接矩阵性质</b>：</p>
<ul>
<li>第 $i$ <b>行</b>元素之和 = 顶点 $i$ 的<b>出度</b> $OD(v_i)$；</li>
<li>第 $i$ <b>列</b>元素之和 = 顶点 $i$ 的<b>入度</b> $ID(v_i)$；</li>
<li>度 $TD(v_i)=$ 行和$+$列和。</li>
</ul>
<p><b>空间复杂度</b>：$n$ 个顶点不管边多边少都开 $n\times n$ 个单元，空间 $O(n^2)$；稀疏图会非常浪费。<b>带权网</b>邻接矩阵中 <code>INF</code> 表示无边，求解最短路时需用 <code>INF</code> 判断。</p>
<p><b>建图代码（无向网，邻接矩阵）</b>：</p>
<div class="code-slot" data-code="c2"></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.2.2 邻接表（链式表示法）</h3>
  <div class="prose">
<p>对每个顶点 $v_i$ 建一个单链表：表头结点存顶点数据 <code>data</code> 和指向第一条边/弧的指针 <code>firstarc</code>；每个表结点（边结点）存邻接点下标 <code>adjvex</code>、指向下一条边的指针 <code>nextarc</code>，以及权值 <code>info</code>（无权图可省略 <code>info</code>）。</p>
<div class="code-slot" data-code="c3"></div>
<p><b>用头插法建邻接表</b>（教材 PPT 算法，注意顺序会反转）：</p>
<div class="code-slot" data-code="c4"></div>
<p><b>存储性质</b>：</p>
<ul>
<li><b>无向图</b>：$n$ 个顶点、$e$ 条边，每条边两个方向各存一个边结点，共 $2e$ 个边结点，加上 $n$ 个表头，空间 $O(n+2e)=O(n+e)$。顶点 $i$ 的度 = 其边链表中结点个数。求所有邻接点沿 <code>firstarc</code> 扫描即可；但判断 $(i,j)$ 是否有边需要扫描 $i$ 的链表，最坏 $O(n)$。</li>
<li><b>有向图</b>：只存出边时，共 $e$ 个边结点，空间 $O(n+e)$；顶点 $i$ 的出度 = 其链表长度；入度不能直接看出，可遍历所有链表数 <code>adjvex==i</code> 的次数，或另建<b>逆邻接表</b>（把每条弧按弧头建表，表里存弧尾）。</li>
<li><b>邻接表不唯一</b>：同一个图，边的输入顺序不同、用头插还是尾插不同，各链表结点次序不同；但邻接矩阵（顶点编号固定时）是唯一的。</li>
</ul>
<p><b>逆邻接表</b>：与邻接表对称，对每个顶点 $v_i$ 建立所有<b>指向它的弧</b>组成的链表（存弧尾编号）。有向图中：邻接表求<b>出度</b>方便，逆邻接表求<b>入度</b>方便；两者空间都是 $O(n+e)$，边结点总数都是 $e$。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>6.2.3 实例：同一个无向图的矩阵 ↔ 邻接表逐步转换</h3>
  <div class="prose">
<p>设无向图 $U$ 有 5 个顶点 <code>0,1,2,3,4</code>，按如下顺序输入 6 条边：</p>
<div class="formula">$$
(0,1),(0,2),(1,2),(1,3),(2,4),(3,4).
$$</div>
<p><b>它的邻接矩阵</b>（行、列均按顶点 0~4 排列，1 表示有边）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th><code>arcs[i][j]</code></th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>行和=度</th></tr></thead><tbody>
<tr><td><b>0</b></td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>2</td></tr>
<tr><td><b>1</b></td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>3</td></tr>
<tr><td><b>2</b></td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>3</td></tr>
<tr><td><b>3</b></td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>2</td></tr>
<tr><td><b>4</b></td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>2</td></tr>
</tbody></table></div>
<p>度之和 $2+3+3+2+2=12=2\times6$ ✔。</p>
<p><b>矩阵 → 邻接表（头插法）逐步</b>：逐行 $i=0,1,2,3,4$ 扫描 $j=0..4$，若 <code>arcs[i][j]=1</code> 就新建 <code>ArcNode(adjvex=j)</code> 头插到 <code>vertices[i].firstarc</code>。我们按“逐条边输入并用头插法”的过程列表，等价于矩阵逐行头插：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>输入边</th><th>对顶点 $u$ 头插（新链）</th><th>对顶点 $v$ 头插（新链）</th><th>当前各链表（头→尾）</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td>—</td><td>—</td><td>全空</td></tr>
<tr><td>1</td><td>(0,1)</td><td>0 插入 1</td><td>1 插入 0</td><td>L0:<code>[1]</code>，L1:<code>[0]</code></td></tr>
<tr><td>2</td><td>(0,2)</td><td>0 插入 2 → <code>[2,1]</code></td><td>2 插入 0 → <code>[0]</code></td><td>L0:<code>[2,1]</code>，L1:<code>[0]</code>，L2:<code>[0]</code></td></tr>
<tr><td>3</td><td>(1,2)</td><td>1 插入 2 → <code>[2,0]</code></td><td>2 插入 1 → <code>[1,0]</code></td><td>L1:<code>[2,0]</code>，L2:<code>[1,0]</code></td></tr>
<tr><td>4</td><td>(1,3)</td><td>1 插入 3 → <code>[3,2,0]</code></td><td>3 插入 1 → <code>[1]</code></td><td>L1:<code>[3,2,0]</code>，L3:<code>[1]</code></td></tr>
<tr><td>5</td><td>(2,4)</td><td>2 插入 4 → <code>[4,1,0]</code></td><td>4 插入 2 → <code>[2]</code></td><td>L2:<code>[4,1,0]</code>，L4:<code>[2]</code></td></tr>
<tr><td>6</td><td>(3,4)</td><td>3 插入 4 → <code>[4,1]</code></td><td>4 插入 3 → <code>[3,2]</code></td><td>L3:<code>[4,1]</code>，L4:<code>[3,2]</code></td></tr>
</tbody></table></div>
<p>最终邻接表：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>顶点 $i$</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody>
<tr><td>链表（头→尾，<code>firstarc</code> 开始）</td><td><code>2 → 1</code></td><td><code>3 → 2 → 0</code></td><td><code>4 → 1 → 0</code></td><td><code>4 → 1</code></td><td><code>3 → 2</code></td></tr>
<tr><td>长度=度</td><td>2</td><td>3</td><td>3</td><td>2</td><td>2</td></tr>
</tbody></table></div>
<p><b>观察头插法的“反序”</b>：输入边顺序是 <code>(0,1)</code> 在前、<code>(0,2)</code> 在后，但 0 的链表最终是 <code>2→1</code>，即<b>后输入的边在链表前面</b>。所以题目若给输入边序列和头插法，必须要按头插法得到链表，不能按边输入顺序直接访问。若题目直接给了邻接表图，就按表里链头到链尾的顺序遍历。</p>
<p><b>矩阵 → 邻接表通用步骤</b>（若要求顺序与列号一致，可改用尾插或建好后逆置）：</p>
<ol>
<li>建 $n$ 个空表，<code>firstarc[i]=NULL</code>。</li>
<li>对每一行 $i$，令 $j=0..n-1$：若 <code>arcs[i][j]</code> 为真（无权图 <code>==1</code>，带权网 <code>!=INF &amp;&amp; !=0</code>），生成 <code>ArcNode</code>，<code>adjvex=j</code>，头插到第 $i$ 个链表。</li>
<li>无向图矩阵本身对称，逐行处理会把每条边在两个端点各插一次，正好得到 $2e$ 个边结点；有向图逐行只插出边，正好 $e$ 个。</li>
</ol>
<p><b>邻接表 → 邻接矩阵通用步骤</b>：</p>
<ol>
<li>将矩阵 $n\times n$ 全部初始化为 0（无权）或 <code>INF</code>/对角线 0（带权网）。</li>
<li>对每个顶点 $i=0..n-1$，从 <code>p=vertices[i].firstarc</code> 开始沿 <code>nextarc</code> 遍历它的链表；每遇到一个边结点 <code>p</code>，执行 <code>arcs[i][p-&gt;adjvex] = 1</code>（带权网填 <code>p-&gt;info</code>）。</li>
<li>若原图是无向图且邻接表只给了出边/不对称表，还要对称赋 <code>arcs[p-&gt;adjvex][i]</code>；标准无向邻接表每条边已在两边各存一个结点，直接逐表填即可。最后矩阵非零（非∞）元素个数：无向为 $2e$，有向为 $e$。</li>
</ol>
<p><b>总结表：矩阵与邻接表的区别</b></p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>比较项</th><th>邻接矩阵</th><th>邻接表</th></tr></thead><tbody>
<tr><td>存储方式</td><td>二维数组顺序存储</td><td>顶点表顺序 + 边链表链式</td></tr>
<tr><td>空间复杂度</td><td>$O(n^2)$</td><td>无向 $O(n+2e)=O(n+e)$；有向 $O(n+e)$</td></tr>
<tr><td>唯一性</td><td>顶点编号固定后唯一</td><td>不唯一（边结点次序任意）</td></tr>
<tr><td>求顶点邻接点</td><td>扫描整行，$O(n)$</td><td>沿链表，$O(deg(v))$ 时间</td></tr>
<tr><td>判断边 $(u,v)$ 是否存在</td><td>$O(1)$ 直接看矩阵元素</td><td>要扫描 $u$ 的链表，最坏 $O(n)$</td></tr>
<tr><td>求无向图顶点度</td><td>行和（或列和）</td><td>该顶点链表长度</td></tr>
<tr><td>求有向图入/出度</td><td>行和=出度，列和=入度</td><td>邻接表链表长=出度；入度需逆邻接表/另数</td></tr>
<tr><td>适用图</td><td>稠密图</td><td>稀疏图</td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.2.4 十字链表（有向图的链式存储）</h3>
  <div class="prose">
<p>十字链表的顶点结点存 <code>data</code>、<code>firstin</code>（指向第一条<b>入边</b>，即弧头为该顶点的第一条弧）、<code>firstout</code>（指向第一条<b>出边</b>，即弧尾为该顶点的第一条弧）。</p>
<p>弧结点存 5 个域：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>域</th><th>含义</th></tr></thead><tbody>
<tr><td><code>tailvex</code></td><td>弧尾顶点在顶点表中的下标</td></tr>
<tr><td><code>headvex</code></td><td>弧头顶点在顶点表中的下标</td></tr>
<tr><td><code>hlink</code></td><td>指向<b>下一条弧头相同</b>的弧（入边链的下一个）</td></tr>
<tr><td><code>tlink</code></td><td>指向<b>下一条弧尾相同</b>的弧（出边链的下一个）</td></tr>
<tr><td><code>info</code></td><td>弧的权值等附加信息（可省略）</td></tr>
</tbody></table></div>
<div class="code-slot" data-code="c5"></div>
<p><b>举例</b>：有向图 $D$ 顶点 <code>0,1,2,3</code>，6 条弧按顺序</p>
<div class="formula">$$
a_1:0\to1,\ a_2:0\to2,\ a_3:1\to2,\ a_4:2\to0,\ a_5:2\to3,\ a_6:3\to1.
$$</div>
<p>为方便核对，下面挂链用<b>尾插</b>（保持输入先后；若用头插，同一链的次序反过来）：</p>
<p><b>顶点结点的两条链</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>顶点</th><th>出度</th><th>出弧链 <code>firstout</code>（沿 <code>tlink</code>）</th><th>入度</th><th>入弧链 <code>firstin</code>（沿 <code>hlink</code>）</th></tr></thead><tbody>
<tr><td>0</td><td>2</td><td><code>a1(0→1) → a2(0→2)</code></td><td>1</td><td><code>a4(2→0)</code></td></tr>
<tr><td>1</td><td>1</td><td><code>a3(1→2)</code></td><td>2</td><td><code>a1(0→1) → a6(3→1)</code></td></tr>
<tr><td>2</td><td>2</td><td><code>a4(2→0) → a5(2→3)</code></td><td>2</td><td><code>a2(0→2) → a3(1→2)</code></td></tr>
<tr><td>3</td><td>1</td><td><code>a6(3→1)</code></td><td>1</td><td><code>a5(2→3)</code></td></tr>
</tbody></table></div>
<p><b>弧结点的链接域</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>弧</th><th>tailvex→headvex</th><th><code>tlink</code>（同弧尾下一条）</th><th><code>hlink</code>（同弧头下一条）</th></tr></thead><tbody>
<tr><td>$a_1$</td><td>0→1</td><td>$a_2$</td><td>$a_6$</td></tr>
<tr><td>$a_2$</td><td>0→2</td><td>空</td><td>$a_3$</td></tr>
<tr><td>$a_3$</td><td>1→2</td><td>空</td><td>空</td></tr>
<tr><td>$a_4$</td><td>2→0</td><td>$a_5$</td><td>空</td></tr>
<tr><td>$a_5$</td><td>2→3</td><td>空</td><td>空</td></tr>
<tr><td>$a_6$</td><td>3→1</td><td>空</td><td>空</td></tr>
</tbody></table></div>
<p><b>十字链表的优点</b>：沿 <code>firstout</code> + <code>tlink</code> 可快速求一个顶点的<b>出度</b>及其所有出边；沿 <code>firstin</code> + <code>hlink</code> 可快速求<b>入度</b>及其所有入边；同时便于有向图遍历。空间 $O(n+e)$（$n$ 个顶点结点 + $e$ 个弧结点），适合稀疏有向图。注意：<b>有向图</b>用十字链表；无向图有对应的<b>邻接多重表</b>。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.2.5 邻接多重表（无向图的链式存储）</h3>
  <div class="prose">
<p>邻接表存无向图时每条边要存两次（$2e$ 个边结点）；如果经常要<b>遍历某顶点的边、删除边、标记边是否访问</b>，可用<b>邻接多重表</b>：<b>每条无向边只存一个边结点</b>，同时挂在它两个端点的链表中。</p>
<ul>
<li>顶点结点：<code>data</code>（顶点数据）、<code>firstedge</code>（指向第一条依附于该顶点的边）。</li>
<li>边结点 6 个域：</li>
</ul>
<div class="tb-wrap"><table class="tb"><thead><tr><th>域</th><th>含义</th></tr></thead><tbody>
<tr><td><code>mark</code></td><td>标记域，记录该边是否被访问/搜索过</td></tr>
<tr><td><code>ivex</code></td><td>边的一个端点顶点下标</td></tr>
<tr><td><code>ilink</code></td><td>指向下一条依附于 <code>ivex</code> 的边</td></tr>
<tr><td><code>jvex</code></td><td>边的另一个端点顶点下标</td></tr>
<tr><td><code>jlink</code></td><td>指向下一条依附于 <code>jvex</code> 的边</td></tr>
<tr><td><code>info</code></td><td>边权等</td></tr>
</tbody></table></div>
<div class="code-slot" data-code="c6"></div>
<p><b>例：对 6.2.3 的无向图 $U$ 建邻接多重表</b>。边按输入顺序编号：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>边结点</th><th>端点 <code>(ivex, jvex)</code></th><th><code>ilink</code>（同 <code>ivex</code> 链下一条）</th><th><code>jlink</code>（同 <code>jvex</code> 链下一条）</th></tr></thead><tbody>
<tr><td>$e_1$</td><td>(0,1)</td><td>$e_2$</td><td>$e_3$</td></tr>
<tr><td>$e_2$</td><td>(0,2)</td><td>空</td><td>$e_3$</td></tr>
<tr><td>$e_3$</td><td>(1,2)</td><td>$e_4$</td><td>$e_5$</td></tr>
<tr><td>$e_4$</td><td>(1,3)</td><td>空</td><td>$e_6$</td></tr>
<tr><td>$e_5$</td><td>(2,4)</td><td>空</td><td>$e_6$</td></tr>
<tr><td>$e_6$</td><td>(3,4)</td><td>空</td><td>空</td></tr>
</tbody></table></div>
<p>顶点表头 <code>firstedge</code>：0→$e_1$，1→$e_1$，2→$e_2$，3→$e_4$，4→$e_5$。</p>
<p>核对各顶点边链：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">顶点0: e1 --(ilink)→ e2 --(ilink)→ NULL           （e1,e2 的 ivex 都是0）
顶点1: e1 --(jlink)→ e3 --(ilink)→ e4 --(ilink)→ NULL
顶点2: e2 --(jlink)→ e3 --(jlink)→ e5 --(ilink)→ NULL
顶点3: e4 --(jlink)→ e6 --(ilink)→ NULL
顶点4: e5 --(jlink)→ e6 --(jlink)→ NULL</pre>
<p>顶点 2 的链：$e_2=(0,2)$ 中 2 是 <code>jvex</code>，走 <code>jlink</code> 到 $e_3=(1,2)$ 中 2 也是 <code>jvex</code>，走 <code>jlink</code> 到 $e_5=(2,4)$ 中 2 是 <code>ivex</code>，走 <code>ilink</code> 到空。正确。</p>
<ul>
<li>空间：$n$ 个顶点结点 + $e$ 个边结点，$O(n+e)$，比邻接表少存一半边结点。</li>
<li>求顶点度：遍历其 <code>firstedge</code> 链，每经过一个边结点该顶点出现一次就计数 1（无自环时就是链上边结点个数）。</li>
<li>删除边 $(u,v)$：只需找到对应一个边结点，改它前后相邻边的对应指针并释放一个结点即可（邻接表要删两个结点）。</li>
<li>与十字链表的区别：十字链表弧结点有向（tail/head 两个方向各有两条链，<code>hlink</code> 同弧头、<code>tlink</code> 同弧尾）；邻接多重表无向（每条边一个结点，<code>ilink</code> 对 ivex、<code>jlink</code> 对 jvex，两个端点各挂一条链）。</li>
</ul>
<p><b>四种存储结构对照</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>存储结构</th><th>适用图</th><th>每个边/弧存几次</th><th>空间</th><th>想求的东西</th></tr></thead><tbody>
<tr><td>邻接矩阵</td><td>任意（稠密图）</td><td>矩阵对称占两格</td><td>$O(n^2)$</td><td>判边 $O(1)$、有向行出列入、无向行和度</td></tr>
<tr><td>邻接表</td><td>任意（稀疏图）</td><td>无向 2 次；有向 1 次（出边）</td><td>无向 $O(n+2e)$，有向 $O(n+e)$</td><td>出边/出度直接；入度用逆邻接表</td></tr>
<tr><td>十字链表</td><td><b>有向图</b>（稀疏）</td><td>每条弧 1 个弧结点</td><td>$O(n+e)$</td><td>出弧、入弧都方便（<code>firstout</code> / <code>firstin</code>）</td></tr>
<tr><td>邻接多重表</td><td><b>无向图</b>（稀疏）</td><td>每条边 1 个边结点</td><td>$O(n+e)$</td><td>无向图边遍历、删边、标记边方便</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>邻接矩阵空间是 $O(n^2)$，邻接表是 $O(n+e)$（无向别忘 $n+2e$ 也只是同阶 $O(n+e)$）；问“无向图邻接表边结点数”答 $2e$，不是 $e$。</li>
<li>邻接表不唯一，题目若给“某个邻接表”才能得到确定遍历顺序；若只给图，遍历序列常不唯一（除非指定按编号从小到大或给定表顺序）。</li>
<li>无向图邻接矩阵对称，有向图不一定；有向图行和=出度，列和=入度，不要看反。</li>
<li>带权网无边/弧用 <code>INF</code>，不是 0；对角线用 0，否则最短路/Dijkstra 初始化会错。</li>
<li>逆邻接表存的是<b>入边</b>（弧尾编号），不是把原邻接表每条边反向；它和邻接表的边结点总数都为 $e$（有向图）。</li>
<li>十字链表用于<b>有向图</b>，邻接多重表用于<b>无向图</b>；邻接多重表每个边结点同时有两个端点域 <code>ivex/jvex</code>，不要和十字链表的 <code>tailvex/headvex</code> 混写。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s6-3 图的遍历：DFS 与 BFS ==================== */
  "s6-3": {
    codes: {
      c1: { name: "dfs_am.c", src: String.raw`bool visited[MVNum];                  // 全局访问标志数组，初值 false

// 邻接矩阵版 DFS：从顶点 v 开始，递归深度优先
void DFS_AM(AMGraph G, int v) {
    cout << v;                        // 访问顶点 v（输出其编号/名字）
    visited[v] = true;                // 标记 v 已访问
    for (int w = 0; w < G.vexnum; ++w) { // 按编号 0..n-1 检查 v 的所有邻接点
        if (G.arcs[v][w] != 0 && G.arcs[v][w] != INF && !visited[w])
            DFS_AM(G, w);             // w 未访问且有边，递归从 w 深入
    }
}

// 邻接矩阵版 DFS 全图遍历（处理非连通图）
void DFSTraverse_AM(AMGraph G) {
    for (int v = 0; v < G.vexnum; ++v) visited[v] = false; // 初始化
    for (int v = 0; v < G.vexnum; ++v)                    // 按编号找各连通分量起点
        if (!visited[v]) DFS_AM(G, v);                     // 未访问就启动一次 DFS
}

// 邻接表版 DFS：从顶点 v 开始，沿边链表顺序递归
void DFS_AL(ALGraph G, int v) {
    cout << v;                        // 访问 v
    visited[v] = true;                // 标记已访问
    ArcNode *p = G.vertices[v].firstarc; // p 指向 v 的第一条出边/邻边
    while (p != NULL) {               // 沿链表逐个邻接点检查
        int w = p->adjvex;            // w 是 v 的一个邻接点
        if (!visited[w]) DFS_AL(G, w); // w 未访问则递归深入
        p = p->nextarc;               // 继续看 v 的下一条邻边
    }
}

// 邻接表版 DFS 全图遍历
void DFSTraverse_AL(ALGraph G) {
    for (int v = 0; v < G.vexnum; ++v) visited[v] = false;
    for (int v = 0; v < G.vexnum; ++v)
        if (!visited[v]) DFS_AL(G, v);
}` },
      c2: { name: "bfs_am.c", src: String.raw`// 邻接矩阵版 BFS：从顶点 v 开始，借助队列按层扩展
void BFS_AM(AMGraph G, int v) {
    Queue Q;
    InitQueue(Q);                     // 初始化空队列
    cout << v;                        // 访问起点
    visited[v] = true;                // 标记起点已访问
    EnQueue(Q, v);                    // 起点入队
    while (!QueueEmpty(Q)) {          // 队列非空就继续扩展
        int u;
        DeQueue(Q, u);                // 队头 u 出队，准备扫描它的邻接点
        for (int w = 0; w < G.vexnum; ++w) { // 扫描邻接矩阵第 u 行
            if (G.arcs[u][w] != 0 && G.arcs[u][w] != INF && !visited[w]) {
                cout << w;            // 首次发现 w，立即访问
                visited[w] = true;    // 立刻标记，避免同一层重复入队
                EnQueue(Q, w);        // w 入队，等待以后扩展它的邻居
            }
        }
    }
}

// 邻接表版 BFS：从顶点 v 开始
void BFS_AL(ALGraph G, int v) {
    Queue Q;
    InitQueue(Q);
    cout << v;                        // 访问起点
    visited[v] = true;
    EnQueue(Q, v);                    // 起点入队
    while (!QueueEmpty(Q)) {
        int u;
        DeQueue(Q, u);                // 队头出队
        ArcNode *p = G.vertices[u].firstarc; // 扫描 u 的边链表
        while (p != NULL) {
            int w = p->adjvex;        // u 的邻接点
            if (!visited[w]) {        // 尚未访问
                cout << w;            // 访问 w
                visited[w] = true;    // 标记已访问
                EnQueue(Q, w);        // w 入队
            }
            p = p->nextarc;           // 下一条邻边
        }
    }
}

// 邻接表版 BFS 全图遍历（非连通图逐个分量处理）
void BFSTraverse_AL(ALGraph G) {
    for (int v = 0; v < G.vexnum; ++v) visited[v] = false;
    for (int v = 0; v < G.vexnum; ++v)
        if (!visited[v]) BFS_AL(G, v);
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.3.1 共同点与关键辅助数组</h3>
  <div class="prose">
<p>图的遍历是从某顶点出发，沿边访问每个顶点<b>恰好一次</b>。图可能不连通、可能有回路，所以必须设一个 <code>visited[0..n-1]</code> 布尔数组，初值为 <code>false</code>（或 0）；每访问一个顶点就置 <code>true</code>，防止绕环重复访问。对非连通图，外层要按顶点编号循环：若某顶点未访问，就从它开始再作一次 DFS/BFS，直到全部顶点访问完。</p>
<ul>
<li><b>深度优先搜索 DFS</b>：一条路走到黑，走不动再回溯，类似树的先序遍历；可用递归（系统栈）或显式栈。</li>
<li><b>广度优先搜索 BFS</b>：先访问所有邻接点，再一层层向外扩展，类似树的层序遍历；必须用<b>队列</b>（先进先出）。</li>
</ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.3.2 DFS 代码（邻接矩阵 + 邻接表，带注释）</h3>
  <div class="prose">
<div class="code-slot" data-code="c1"></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.3.3 BFS 代码（邻接矩阵 + 邻接表，带注释）</h3>
  <div class="prose">
<div class="code-slot" data-code="c2"></div>
<div class="formula"><p><b>重要细节</b>：BFS 中一旦发现未访问的邻接点 <code>w</code>，必须<b>先访问、立即置 <code>visited[w]=true</code> 再入队</b>，这样同一层其他顶点再到 <code>w</code> 时不会重复入队；若等出队才标记，会出现重复访问。</p></div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>6.3.4 手算遍历序列：矩阵与邻接表结果为何不同？</h3>
  <div class="prose">
<p>继续用 6.2 的无向图 $U$（顶点 0~4，边 <code>(0,1),(0,2),(1,2),(1,3),(2,4),(3,4)</code>），从顶点 <b>0</b> 出发。注意这里必须先明确用哪种存储、邻接点按什么顺序扫描：</p>
<ul>
<li><b>邻接矩阵</b>：扫描列号按 <code>0→1→2→3→4</code> 递增，所以邻接点总按编号从小到大试。</li>
<li><b>邻接表（上面头插法建好的表）</b>：扫描链表按 <code>firstarc</code> 开始顺序：<br>• <code>L0: 2 → 1</code><br>• <code>L1: 3 → 2 → 0</code><br>• <code>L2: 4 → 1 → 0</code><br>• <code>L3: 4 → 1</code><br>• <code>L4: 3 → 2</code></li>
</ul>
<h4>（1）邻接矩阵 DFS 逐步（递归栈）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步</th><th>操作/当前结点</th><th>扫描到的邻接点与决定</th><th>递归调用栈（底→顶）</th><th>visited 集合</th><th>输出序列</th></tr></thead><tbody>
<tr><td>0</td><td>初始化</td><td>全 false</td><td><code>[]</code></td><td><code>{}</code></td><td>空</td></tr>
<tr><td>1</td><td>从 0 开始 <code>DFS(0)</code></td><td>访问 0；行 0 邻接点 1,2，先遇 1 未访问</td><td><code>[0]</code></td><td><code>{0}</code></td><td><code>0</code></td></tr>
<tr><td>2</td><td><code>DFS(1)</code></td><td>访问 1；行 1 邻接点 0(已看),2 未访问</td><td><code>[0,1]</code></td><td><code>{0,1}</code></td><td><code>0,1</code></td></tr>
<tr><td>3</td><td><code>DFS(2)</code></td><td>访问 2；行 2 邻接点 0,1 已访问，4 未访问</td><td><code>[0,1,2]</code></td><td><code>{0,1,2}</code></td><td><code>0,1,2</code></td></tr>
<tr><td>4</td><td><code>DFS(4)</code></td><td>访问 4；行 4 邻接点 2 已访问，3 未访问</td><td><code>[0,1,2,4]</code></td><td><code>{0,1,2,4}</code></td><td><code>0,1,2,4</code></td></tr>
<tr><td>5</td><td><code>DFS(3)</code></td><td>访问 3；行 3 邻接点 1,4 都已访问</td><td><code>[0,1,2,4,3]</code></td><td><code>{0,1,2,3,4}</code></td><td><code>0,1,2,4,3</code></td></tr>
<tr><td>6</td><td>依次返回</td><td>3→4→2→1→0 各步无未访问邻接点</td><td>空</td><td>全部</td><td>结束</td></tr>
</tbody></table></div>
<p>DFS 序列（邻接矩阵）：<b><code>0, 1, 2, 4, 3</code></b>。</p>
<h4>（2）邻接表 DFS 逐步（递归栈）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步</th><th>操作/当前结点</th><th>扫描该结点链表并决定</th><th>递归栈</th><th>visited</th><th>输出</th></tr></thead><tbody>
<tr><td>1</td><td><code>DFS_AL(0)</code></td><td>访问0；L0 <code>2→1</code>，第一个 2 未访问 → 深入 2</td><td><code>[0]</code></td><td><code>{0}</code></td><td><code>0</code></td></tr>
<tr><td>2</td><td><code>DFS_AL(2)</code></td><td>访问2；L2 <code>4→1→0</code>，第一个 4 未访问 → 深入 4</td><td><code>[0,2]</code></td><td><code>{0,2}</code></td><td><code>0,2</code></td></tr>
<tr><td>3</td><td><code>DFS_AL(4)</code></td><td>访问4；L4 <code>3→2</code>，第一个 3 未访问 → 深入 3</td><td><code>[0,2,4]</code></td><td><code>{0,2,4}</code></td><td><code>0,2,4</code></td></tr>
<tr><td>4</td><td><code>DFS_AL(3)</code></td><td>访问3；L3 <code>4→1</code>，4 已访问，接着 1 未访问 → 深入 1</td><td><code>[0,2,4,3]</code></td><td><code>{0,2,3,4}</code></td><td><code>0,2,4,3</code></td></tr>
<tr><td>5</td><td><code>DFS_AL(1)</code></td><td>访问1；L1 <code>3→2→0</code> 全部已访问</td><td><code>[0,2,4,3,1]</code></td><td>全部</td><td><code>0,2,4,3,1</code></td></tr>
<tr><td>6</td><td>逐层返回</td><td>1→3→4→2→0 都无未访问邻接点</td><td>空</td><td>全部</td><td>结束</td></tr>
</tbody></table></div>
<p>DFS 序列（邻接表）：<b><code>0, 2, 4, 3, 1</code></b>。 对比：矩阵因先看到 1 而走 <code>0→1→2→4→3</code>；邻接表因 L0 头插后第一个是 2，走 <code>0→2→4→3→1</code>。<b>同一张图，存储/链表顺序不同，DFS 序列不同，但都是合法 DFS 序列</b>。考研/期末选择题若问“不可能得到的 DFS 序列”，就是利用顺序可变来排除非法序列。</p>
<h4>（3）邻接矩阵 BFS 逐步（队列）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步</th><th>出队 u</th><th>扫描邻接点并按编号入队</th><th>访问后队列（左为队头）</th><th>输出序列</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>起点 0 访问入队</td><td><code>[0]</code></td><td><code>0</code></td></tr>
<tr><td>1</td><td>0</td><td>行0：1 未访问→访问入队；2 未访问→访问入队</td><td><code>[1, 2]</code></td><td><code>0,1,2</code></td></tr>
<tr><td>2</td><td>1</td><td>行1：0 已；2 已；3 未访问→访问入队</td><td><code>[2, 3]</code></td><td><code>0,1,2,3</code></td></tr>
<tr><td>3</td><td>2</td><td>行2：0、1 已；4 未访问→访问入队</td><td><code>[3, 4]</code></td><td><code>0,1,2,3,4</code></td></tr>
<tr><td>4</td><td>3</td><td>行3：1、4 都已访问，无新点</td><td><code>[4]</code></td><td>不变</td></tr>
<tr><td>5</td><td>4</td><td>行4：2、3 都已访问</td><td><code>[]</code></td><td>结束</td></tr>
</tbody></table></div>
<p>BFS 序列（邻接矩阵）：<b><code>0, 1, 2, 3, 4</code></b>。</p>
<h4>（4）邻接表 BFS 逐步（队列）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步</th><th>出队 u</th><th>按链表顺序扫描</th><th>首次访问并入队</th><th>队列（左队头）</th><th>输出序列</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>起点 0 访问入队</td><td>0</td><td><code>[0]</code></td><td><code>0</code></td></tr>
<tr><td>1</td><td>0</td><td>L0 <code>2→1</code></td><td>2 未访问→访问入队；1 未访问→访问入队</td><td><code>[2, 1]</code></td><td><code>0,2,1</code></td></tr>
<tr><td>2</td><td>2</td><td>L2 <code>4→1→0</code></td><td>4 未访问→访问入队；1、0 已访问</td><td><code>[1, 4]</code></td><td><code>0,2,1,4</code></td></tr>
<tr><td>3</td><td>1</td><td>L1 <code>3→2→0</code></td><td>3 未访问→访问入队；2、0 已访问</td><td><code>[4, 3]</code></td><td><code>0,2,1,4,3</code></td></tr>
<tr><td>4</td><td>4</td><td>L4 <code>3→2</code></td><td>都访问过，无入队</td><td><code>[3]</code></td><td>不变</td></tr>
<tr><td>5</td><td>3</td><td>L3 <code>4→1</code></td><td>都访问过，无入队</td><td><code>[]</code></td><td>结束</td></tr>
</tbody></table></div>
<p>BFS 序列（邻接表）：<b><code>0, 2, 1, 4, 3</code></b>。</p>
<div class="mnemonic"><p><b>手算口诀</b>：<b>先确定存储顺序，再写遍历</b>。 DFS：访问一个点后，立刻沿它邻接表中第一个未访问邻接点继续深入，直到不能走再退回；BFS：队列里按“发现顺序”排队，谁先被访问谁先出队扩展。每访问一个点马上打勾（写入 visited），不要重复输出。</p></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.3.5 复杂度与比较</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>算法</th><th>邻接矩阵</th><th>邻接表</th><th>辅助空间</th></tr></thead><tbody>
<tr><td>DFS</td><td>$O(n^2)$：每个顶点都要扫描所在行 $n$ 个元素</td><td>$O(n+e)$：每个顶点访问一次 + 每条边/弧结点扫描常数次</td><td>递归栈/栈最坏 $O(n)$ + visited $O(n)$</td></tr>
<tr><td>BFS</td><td>$O(n^2)$：每个顶点出队后扫描整行 $n$ 个元素</td><td>$O(n+e)$：每个顶点出队一次 + 每条边结点扫描常数次</td><td>队列最坏 $O(n)$ + visited $O(n)$</td></tr>
</tbody></table></div>
<ul>
<li>两个算法在<b>邻接矩阵</b>上时间都是 $O(n^2)$，在<b>邻接表</b>上都是 $O(n+e)$；与 DFS/BFS 本身无关，只取决于存储结构。</li>
<li>空间复杂度（不含图本身、只算辅助）：都是 $O(n)$（visited 数组 + 最坏 O(n) 的栈/队列）。</li>
<li>题目若给非连通图，外层循环会从每个未访问顶点再启动一次，时间复杂度不变（无非多做几次顶点检查）。</li>
<li>性质：对无向图，若从任一顶点出发一次 DFS/BFS 就能访问全部顶点，则该图<b>连通</b>（反过来连通图从任意点出发都能一次访问完）；对有向图，从某个顶点一次遍历访问全部，不一定是强连通（只说明该点能到达所有点）。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>DFS 用栈（递归），BFS 用队列；选择题常把两者辅助结构对调考。</li>
<li>邻接矩阵 DFS/BFS 时间 $O(n^2)$ 不是 $O(n+e)$；邻接表是 $O(n+e)$，不要写 $O(n^2)$ 或 $O(e)$。</li>
<li>BFS 入队前就要打 <code>visited=true</code>；否则可能重复访问。</li>
<li>同一图遍历序列可能不唯一：邻接表边结点顺序、起点不同都会变；判断序列是否合法要检查是否满足遍历规则。</li>
<li>头插法使后输入的邻接点排在链表前面，手算时务必按题目规定的建表方式先画表。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s6-4 最小生成树（一）：Prim 算法 ==================== */
  "s6-4": {
    codes: {
      c1: { name: "minispantree_prim.c", src: String.raw`// Prim 算法：从顶点 u 出发构造连通网 G 的最小生成树，输出各条树边
void MiniSpanTree_Prim(AMGraph G, int u) {
    int lowcost[MVNum], adjvex[MVNum];     // lowcost: 到 U 的最小边权；adjvex: 该边在 U 中的端点
    int n = G.vexnum;                      // 顶点数
    for (int i = 0; i < n; ++i) {          // 初始化：U 初始只有 u
        if (i == u) {
            lowcost[i] = 0;                // 0 表示该顶点已在 U 中
            adjvex[i] = -1;
        } else {
            lowcost[i] = G.arcs[u][i];     // u 到 i 的边权（无边为 INF）
            adjvex[i] = u;                 // 目前候选边都来自 u
        }
    }
    int total = 0;                         // 记录 MST 总权值（可选）
    for (int round = 1; round < n; ++round) { // 还需把 n-1 个顶点加入 U
        int k = -1, min = INF;             // 本轮选出的顶点 k 和最小 lowcost
        for (int j = 0; j < n; ++j) {      // 在 V-U 中找 lowcost 最小者
            if (lowcost[j] != 0 && lowcost[j] < min) {
                min = lowcost[j];
                k = j;
            }
        }
        if (k == -1) {                     // 找不到可加入的顶点：图不连通
            cout << "图不连通，不存在生成树" << endl;
            return;
        }
        cout << "边 (" << adjvex[k] << ", " << k << ")，权 " << min << endl; // 输出树边
        total += min;                      // 累加权值
        lowcost[k] = 0;                    // 顶点 k 加入 U（0 作为已选标记）
        for (int j = 0; j < n; ++j) {      // 用新加入的 k 更新其余顶点到 U 的最小边
            if (lowcost[j] != 0 && G.arcs[k][j] < lowcost[j]) {
                lowcost[j] = G.arcs[k][j]; // 更小的跨切分边出现
                adjvex[j] = k;             // j 的候选双亲改为 k
            }
        }
    }
    cout << "MST 总权值 = " << total << endl;
}` }
    },
    html: String.raw`<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>6.4.1 直觉与 <code>closedge</code> 两个数组</h3>
  <div class="prose">
<p>最小生成树（MST）是带权连通无向网（无向带权连通图）中<b>边权之和最小</b>的生成树。它必须满足三条：只用网中边；恰好用 $n-1$ 条边连接 $n$ 个顶点；不产生回路。</p>
<ul>
<li><b>Prim（普里姆）——“归并顶点、加点法”</b>：从某个顶点开始，把已选顶点集合记作 $U$，其余记作 $V-U$。每一步都在“一端在 $U$、另一端在 $V-U$”的所有边中选权值最小的边，把它的 $V-U$ 端点加入 $U$，重复 $n-1$ 次。直觉：像一棵树从起点“长”出去，每次用最便宜的跨边把一个新顶点接进来。</li>
<li><b>为什么正确（切分性质/贪心）</b>：任何把顶点分成两部分的切分，跨越切分的最小权边一定可以属于某棵 MST。每步选跨越 $(U,V-U)$ 的最小边安全。</li>
</ul>
<p>为了快速选最小边，设两个数组：</p>
<ul>
<li><code>lowcost[i]</code>：顶点 $i$（$i\in V-U$）到当前集合 $U$ 的所有边中的最小权值；若 $i\in U$，令 <code>lowcost[i]=0</code> 作已选标记；若尚无边连到 $U$，为 <code>INF</code>。</li>
<li><code>adjvex[i]</code>：$i$ 取得这个最小权值时，在 $U$ 中的那个端点（即 $i$ 的新双亲）。</li>
</ul>
<p>每次选 <code>lowcost</code> 最小且非 0 的顶点 $k$，输出边 <code>(adjvex[k], k)</code> 与其权 <code>lowcost[k]</code>；把 $k$ 加入 $U$（<code>lowcost[k]=0</code>）；然后用 $k$ 到各未选顶点 $j$ 的边 <code>G.arcs[k][j]</code> 尝试更新：若 <code>G.arcs[k][j] &lt; lowcost[j]</code>，则令 <code>lowcost[j]=G.arcs[k][j]</code>、<code>adjvex[j]=k</code>。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>6.4.2 手算模板：6 个顶点的经典网</h3>
  <div class="prose">
<p>设无向网 $N$ 有顶点 $v_0,v_1,v_2,v_3,v_4,v_5$，10 条边如下：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>边</th><th>权</th><th>边</th><th>权</th></tr></thead><tbody>
<tr><td>$(v_0,v_1)$</td><td>6</td><td>$(v_1,v_2)$</td><td>5</td></tr>
<tr><td>$(v_0,v_2)$</td><td>1</td><td>$(v_1,v_4)$</td><td>3</td></tr>
<tr><td>$(v_0,v_3)$</td><td>5</td><td>$(v_2,v_3)$</td><td>5</td></tr>
<tr><td>$(v_2,v_4)$</td><td>6</td><td>$(v_2,v_5)$</td><td>4</td></tr>
<tr><td>$(v_3,v_5)$</td><td>2</td><td>$(v_4,v_5)$</td><td>6</td></tr>
</tbody></table></div>
<p>从顶点 <b>$v_0$</b> 出发执行 Prim。约定：<code>lowcost</code> 相同且都最小时取编号小的顶点；更新用严格 <code>&lt;</code>，相等时保留原 <code>adjvex</code>（不同约定得到同权 MST，可能边不同）。</p>
<p><b>初始化</b>：$U=\{v_0\}$。只看与 $v_0$ 直接相连的边：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>候选顶点 $i\in V-U$</th><th>$v_1$</th><th>$v_2$</th><th>$v_3$</th><th>$v_4$</th><th>$v_5$</th></tr></thead><tbody>
<tr><td><code>lowcost[i]</code></td><td>6</td><td><b>1</b></td><td>5</td><td>$\infty$</td><td>$\infty$</td></tr>
<tr><td><code>adjvex[i]</code></td><td>$v_0$</td><td>$v_0$</td><td>$v_0$</td><td>—</td><td>—</td></tr>
</tbody></table></div>
<p><b>逐轮表</b>（每行“本轮开始 closedge”就是上一行更新后的结果；<code>i: low(adj)</code> 表示 <code>lowcost[i]=low</code>、<code>adjvex[i]=adj</code>）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>加入前 $U$</th><th>本轮开始 <code>closedge</code>（仅列 $V-U$）</th><th>选中点 $k$（最小 lowcost）</th><th>加入的边 / 权</th><th>加入后 $U$</th><th>用 $k$ 松弛后的 <code>closedge</code>（下一轮开始）</th></tr></thead><tbody>
<tr><td>1</td><td>$\{v_0\}$</td><td>$v_1:6(v_0),\ v_2:\mathbf1(v_0),\ v_3:5(v_0),\ v_4:\infty,\ v_5:\infty$</td><td>$v_2$（1）</td><td>$(v_0,v_2)$ / 1</td><td>$\{v_0,v_2\}$</td><td>看 $v_2$ 的边：$v_1$ 经 $v_2$ 权 5 &lt;6 ⇒ $v_1:5(v_2)$；$v_3$ 经 $v_2$ 权 5 不小于 5 ⇒ 保留 $v_3:5(v_0)$；$v_4$ 经 $v_2$ 权 6 ⇒ $v_4:6(v_2)$；$v_5$ 经 $v_2$ 权 4 ⇒ $v_5:4(v_2)$</td></tr>
<tr><td>2</td><td>$\{v_0,v_2\}$</td><td>$v_1:5(v_2),\ v_3:5(v_0),\ v_4:6(v_2),\ v_5:\mathbf4(v_2)$</td><td>$v_5$（4）</td><td>$(v_2,v_5)$ / 4</td><td>$\{v_0,v_2,v_5\}$</td><td>看 $v_5$ 的边：$v_3$ 经 $v_5$ 权 2 &lt;5 ⇒ $v_3:2(v_5)$；$v_4$ 经 $v_5$ 权 6 不小于 6 ⇒ 保留 $v_4:6(v_2)$；$v_1$ 不变 $5(v_2)$</td></tr>
<tr><td>3</td><td>$\{v_0,v_2,v_5\}$</td><td>$v_1:5(v_2),\ v_3:\mathbf2(v_5),\ v_4:6(v_2)$</td><td>$v_3$（2）</td><td>$(v_5,v_3)$ / 2</td><td>$\{v_0,v_2,v_5,v_3\}$</td><td>看 $v_3$ 的边：到已选点 $v_0,v_2,v_5$ 的边不走；$v_1$、$v_4$ 与 $v_3$ 无边，<code>closedge</code> 不变：$v_1:5(v_2),\ v_4:6(v_2)$</td></tr>
<tr><td>4</td><td>$\{v_0,v_2,v_5,v_3\}$</td><td>$v_1:\mathbf5(v_2),\ v_4:6(v_2)$</td><td>$v_1$（5）</td><td>$(v_2,v_1)$ / 5</td><td>$\{v_0,v_2,v_5,v_3,v_1\}$</td><td>看 $v_1$ 的边：$v_4$ 经 $v_1$ 权 3 &lt;6 ⇒ $v_4:3(v_1)$</td></tr>
<tr><td>5</td><td>$\{v_0,v_2,v_5,v_3,v_1\}$</td><td>$v_4:\mathbf3(v_1)$</td><td>$v_4$（3）</td><td>$(v_1,v_4)$ / 3</td><td>$\{v_0,v_1,v_2,v_3,v_4,v_5\}$</td><td>$V-U=\varnothing$，结束</td></tr>
</tbody></table></div>
<p><b>Prim 所得 MST 边</b>（按选择先后，箭头左边是 <code>adjvex</code> 端点）：</p>
<div class="formula">$$
(v_0,v_2)=1,\quad (v_2,v_5)=4,\quad (v_5,v_3)=2,\quad (v_2,v_1)=5,\quad (v_1,v_4)=3.
$$</div>
<p>总权 $=1+4+2+5+3=\mathbf{15}$。形状：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">v0 ──1── v2 ──5── v1 ──3── v4
           │
           4
           │
          v5 ──2── v3</pre>
<div class="pit"><span class="em">⚠️</span><div class="tx"><p>注意 Prim 选的边按权值顺序是 $1,4,2,5,3$，<b>不是全局排序</b>；它每一步只看“跨当前切分”的最小边。这正是它与 Kruskal 的不同。</p></div></div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>6.4.3 Prim 代码模板（邻接矩阵，带注释）</h3>
  <div class="prose">
<div class="code-slot" data-code="c1"></div>
<p>复杂度：邻接矩阵 + 数组每次扫描 $O(n)$ 选点、$O(n)$ 更新，共 $n-1$ 轮，时间 $O(n^2)$；辅助空间 $O(n)$。适合<b>稠密图</b>（边多）。若改用邻接表 + 小顶堆，可做到 $O(e\log n)$，适合稀疏图；考试默认写邻接矩阵 $O(n^2)$。Prim 从不同起点可能得到不同形态的 MST（权值相同），但不会得到非最小权值的树。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li><code>lowcost</code> 初始只填 $u$ 的邻接边权，无边填 <code>INF</code>；不是全部填 0。</li>
<li>选点时只在 <code>lowcost != 0</code>（未入 $U$）中找最小；每轮先选点输出边，再把它的 <code>lowcost</code> 置 0 标记入 $U$，最后用它的边更新别人。</li>
<li>更新条件严格 <code>&lt;</code>；相等不更新会保持原先 <code>adjvex</code>；若用 <code>&lt;=</code> 结果树形可能变，但总权最小不变。</li>
<li>表里 <code>V-U</code> 的 <code>lowcost</code> 是“到<b>整个 U</b> 的最小边”，不是只到刚加入顶点的边；更新要取较小者。</li>
<li>图为非连通时某轮找不到 <code>k</code>，Prim 只能得到生成森林；MST 的前提是连通网。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s6-5 最小生成树（二）：Kruskal 算法 ==================== */
  "s6-5": {
    codes: {
      c1: { name: "find.c", src: String.raw`// 并查集查找：返回 x 所在集合的根；路径压缩
int Find(int parent[], int x) {
    while (parent[x] != x) {             // 若 x 不是根
        parent[x] = parent[parent[x]];   // 路径压缩：直接指到爷爷，降低后续查找深度
        x = parent[x];                   // 继续向根爬
    }
    return x;                            // 返回根
}

// 合并 a、b 所在集合；若本来同一集合返回 false，否则合并并返回 true
bool Union(int parent[], int rank[], int a, int b) {
    int ra = Find(parent, a);            // a 的根
    int rb = Find(parent, b);            // b 的根
    if (ra == rb) return false;          // 同一集合：加边会成环
    if (rank[ra] < rank[rb]) swap(ra, rb); // 让较矮的树根成为新根（按秩合并）
    parent[rb] = ra;                     // rb 挂到 ra 下
    if (rank[ra] == rank[rb]) ++rank[ra]; // 两树等高时新树高度加 1
    return true;                         // 合并成功，可加入该边
}

typedef struct { int u, v, w; } Edge;    // 边类型：两端点 + 权
bool cmpEdge(const Edge &a, const Edge &b) {
    return a.w < b.w;                    // 按权值升序（相等顺序任意）
}

// Kruskal：n 个顶点、e 条边，mst[] 返回选中的 n-1 条边
bool Kruskal(int n, Edge edges[], int e, Edge mst[]) {
    sort(edges, edges + e, cmpEdge);     // 第一步：全部边按权排序 O(e log e)
    int parent[MVNum], rank[MVNum];
    for (int i = 0; i < n; ++i) {        // 初始化并查集：每个顶点单独成集
        parent[i] = i;
        rank[i] = 0;
    }
    int cnt = 0;                         // 已选边数
    int total = 0;                       // 总权值（可选）
    for (int i = 0; i < e && cnt < n - 1; ++i) { // 依次扫描边，选够 n-1 条即停
        int u = edges[i].u, v = edges[i].v, w = edges[i].w;
        if (Union(parent, rank, u, v)) { // 两端不同集合：不成环，安全选入
            mst[cnt++] = edges[i];       // 保存树边
            total += w;                  // 累加权值
        }                                // 若 Union 返回 false：成环，丢弃
    }
    return cnt == n - 1;                 // 选满 n-1 条说明连通；否则图不连通
}` }
    },
    html: String.raw`<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>6.5.1 直觉与并查集判环</h3>
  <div class="prose">
<ul>
<li><b>Kruskal（克鲁斯卡尔）——“归并边、加边法”</b>：把所有边按权值从小到大排序；依次取下一条边，如果它的两个端点当前属于<b>不同连通分量</b>（加入后不成环），就选入生成树并把两个分量合并；否则丢弃（成环）。选够 $n-1$ 条边即结束；若扫描完仍不足 $n-1$ 条则图不连通，无生成树。</li>
<li><b>并查集（Union-Find）</b>：维护每个顶点所在的连通分量。<code>Find(x)</code> 返回 $x$ 的根（代表元），<code>Union(a,b)</code> 合并两个不同集合。判断边 $(u,v)$ 是否成环：<code>Find(u)==Find(v)</code> 则已成环，丢弃；否则选入并合并。</li>
<li>贪心正确性：按权从小到大扫描，不成环就选，相当于每步选当前最短的安全边；MST 的 $n-1$ 条边可从空集逐步长成。</li>
</ul>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>6.5.2 同一个网的 Kruskal 全表</h3>
  <div class="prose">
<p>仍用 6.4 的网 $N$（6 个顶点、10 条边）。<b>第一步：排序</b>（权相等时按 $(u,v)$ 编号升序固定顺序；实际考试按你写出的排序表来即可）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>排序序号</th><th>边 $(u,v)$</th><th>权 $w$</th><th>排序序号</th><th>边 $(u,v)$</th><th>权 $w$</th></tr></thead><tbody>
<tr><td>1</td><td>$(0,2)$</td><td>1</td><td>6</td><td>$(1,2)$</td><td>5</td></tr>
<tr><td>2</td><td>$(3,5)$</td><td>2</td><td>7</td><td>$(2,3)$</td><td>5</td></tr>
<tr><td>3</td><td>$(1,4)$</td><td>3</td><td>8</td><td>$(0,1)$</td><td>6</td></tr>
<tr><td>4</td><td>$(2,5)$</td><td>4</td><td>9</td><td>$(2,4)$</td><td>6</td></tr>
<tr><td>5</td><td>$(0,3)$</td><td>5</td><td>10</td><td>$(4,5)$</td><td>6</td></tr>
</tbody></table></div>
<p><b>第二步：逐条判环（并查集）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>当前边 $(u,v,w)$</th><th><code>Find(u)</code> 集合</th><th><code>Find(v)</code> 集合</th><th><code>Find(u)==Find(v)</code>？</th><th>动作</th><th>已选边数</th><th>累计权值</th><th>选后各连通分量</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td>—</td><td>—</td><td>—</td><td>初始化 6 个单点集</td><td>0</td><td>0</td><td><code>{0},{1},{2},{3},{4},{5}</code></td></tr>
<tr><td>1</td><td>$(0,2,1)$</td><td>0 所在 <code>{0}</code></td><td>2 所在 <code>{2}</code></td><td>否</td><td><b>选入</b>，合并</td><td>1</td><td>1</td><td><code>{0,2},{1},{3},{4},{5}</code></td></tr>
<tr><td>2</td><td>$(3,5,2)$</td><td><code>{3}</code></td><td><code>{5}</code></td><td>否</td><td><b>选入</b>，合并</td><td>2</td><td>3</td><td><code>{0,2},{1},{3,5},{4}</code></td></tr>
<tr><td>3</td><td>$(1,4,3)$</td><td><code>{1}</code></td><td><code>{4}</code></td><td>否</td><td><b>选入</b>，合并</td><td>3</td><td>6</td><td><code>{0,2},{1,4},{3,5}</code></td></tr>
<tr><td>4</td><td>$(2,5,4)$</td><td>2 属于 <code>{0,2}</code></td><td>5 属于 <code>{3,5}</code></td><td>否</td><td><b>选入</b>，合并</td><td>4</td><td>10</td><td><code>{0,2,3,5},{1,4}</code></td></tr>
<tr><td>5</td><td>$(0,3,5)$</td><td><code>{0,2,3,5}</code></td><td>同 <code>{0,2,3,5}</code></td><td><b>是</b></td><td>丢弃：会成环 <code>0-2-5-3-0</code></td><td>4</td><td>10</td><td>不变</td></tr>
<tr><td>6</td><td>$(1,2,5)$</td><td><code>{1,4}</code></td><td>2 属于 <code>{0,2,3,5}</code></td><td>否</td><td><b>选入</b>，合并</td><td>5</td><td>15</td><td><code>{0,1,2,3,4,5}</code>（已连通，可停止）</td></tr>
<tr><td>7</td><td>$(2,3,5)$</td><td>全部同一集合</td><td>同一集合</td><td>是</td><td>丢弃（成环）</td><td>5</td><td>15</td><td>完成</td></tr>
<tr><td>8</td><td>$(0,1,6)$</td><td>同一集合</td><td>同一集合</td><td>是</td><td>丢弃（成环）</td><td>5</td><td>15</td><td>完成</td></tr>
<tr><td>9</td><td>$(2,4,6)$</td><td>同一集合</td><td>同一集合</td><td>是</td><td>丢弃（成环）</td><td>5</td><td>15</td><td>完成</td></tr>
<tr><td>10</td><td>$(4,5,6)$</td><td>同一集合</td><td>同一集合</td><td>是</td><td>丢弃（成环）</td><td>5</td><td>15</td><td>完成</td></tr>
</tbody></table></div>
<p><b>Kruskal 选中的 MST 边</b>：$(0,2)=1,\ (3,5)=2,\ (1,4)=3,\ (2,5)=4,\ (1,2)=5$，总权 $=1+2+3+4+5=\mathbf{15}$。与 Prim 得到的 5 条边集合完全相同（本图虽然有权 5、6 的重复，但该 MST 恰好唯一）。一般图中若存在多条相同权值的边形成可替换选择，Prim 与 Kruskal 可能得到<b>不同形状</b>的 MST，但<b>总权值一定相同</b>。</p>
<p><b>为什么单独比较边权会出错？</b> 例如本题第 5 条边 $(0,3,5)$ 权为 5，比第 9、10 条边权 6 小，但选它会在已连通的 $\{0,2,3,5\}$ 内形成环 $0\to2\to5\to3\to0$，必须跳过。<b>判环不是看边权大小，而是看两端是否已连通。</b>Kruskal 贪心选的是“不成环的当前最小边”。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>6.5.3 并查集与 Kruskal 代码模板（带注释）</h3>
  <div class="prose">
<div class="code-slot" data-code="c1"></div>
<ul>
<li><b>时间复杂度</b>：排序 $O(e\log e)$；并查集 $e$ 次操作，路径压缩+按秩合并近似 $O(e\alpha(n))$（可看作常数级）；总时间 $O(e\log e)$（有时写 $O(e\log e+e\alpha(n))$，简写 $O(e\log e)$）。若边已排好序，则 $O(e\alpha(n))$。</li>
<li><b>空间复杂度</b>：边数组 $O(e)$ + 并查集 $O(n)$；总共 $O(n+e)$。</li>
<li>适合<b>稀疏图</b>（边少排序快）；稠密图边数 $e\approx n^2$ 时 $O(e\log e)\approx O(n^2\log n)$，不如 Prim 数组法 $O(n^2)$。</li>
</ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.5.4 Prim 与 Kruskal 对照及常考判断</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>比较项</th><th>Prim</th><th>Kruskal</th></tr></thead><tbody>
<tr><td>基本思想</td><td>归并顶点、加点；维护 <code>lowcost/adjvex</code></td><td>归并边、加边；全局边排序 + 并查集判环</td></tr>
<tr><td>每一步</td><td>选跨越 $(U,V-U)$ 的最小边</td><td>选当前不成环的最小边</td></tr>
<tr><td>时间复杂度</td><td>邻接矩阵 $O(n^2)$；堆优化 $O(e\log n)$</td><td>$O(e\log e)$（排序主导）+ 并查集</td></tr>
<tr><td>空间复杂度</td><td>$O(n)$（矩阵本身 $O(n^2)$ 不算）</td><td>$O(n+e)$</td></tr>
<tr><td>适合图</td><td><b>稠密图</b>（$e$ 大）</td><td><b>稀疏图</b>（$e$ 小）</td></tr>
<tr><td>结果</td><td>都得到 MST；总权值相同</td><td>总权值相同；多条 MST 时形态可能不同</td></tr>
</tbody></table></div>
<p><b>常考判断题</b>：</p>
<ul>
<li>“Prim 和 Kruskal 得到的最小生成树形态可能不同，但总权值一定相同”——对。</li>
<li>“若连通网中各边权值互不相同，则 MST 唯一”——对（边权全异是唯一性的充分条件；不是必要条件，如 6.4 的图有相同权但 MST 仍唯一）。</li>
<li>“从图中挑 $n-1$ 条权值最小的边就一定构成 MST”——错。可能含回路或使图不连通；必须按 Prim/Kruskal 的规则保证“不成环且连接所有点”。</li>
<li>“MST 中每条树边的权值都一定小于任何未选边”——错。MST 只保证总权最小；一条未选边若不在某树边的“环替换关系”里，它甚至可以比某条树边小（例如一座权 5 的桥连接两个内部边权都小于 1 的稠密子图，内部有一条未选边权 1）。准确性质：对每条未选边 $(u,v)$，它和树上路径构成环，其权不小于该路径上的最大边权（否则可替换得更小）。</li>
<li>“取不同的起点，Prim 算法得到的 MST 总权值一样”——对；具体形态可能因并列最小边而不同。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>Kruskal 必须先按权排序再逐条判环，不能边遍历原图边选。</li>
<li>判环用并查集找根，不能只看“边的另一端有没有访问过”（有向/无向都不行，会漏判多边环）。</li>
<li>选到 $n-1$ 条边后可以停止；若扫描完仍少于 $n-1$，输出“图不连通，无 MST”，不要硬凑。</li>
<li>等权边排序次序不同可能得到不同 MST，但写表时要固定一个顺序并前后一致；作答时写出总权与所选边即可。</li>
<li>并查集初始化 <code>parent[i]=i</code>；合并前先 <code>Find</code>，合并后只改根结点的 parent，不要把所有元素逐个改一遍（除非你愿意 $O(n)$ 但没必要）。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s6-6 最短路径（一）：Dijkstra 算法 ==================== */
  "s6-6": {
    codes: {
      c1: { name: "dijkstra.c", src: String.raw`// Dijkstra：求有向网/无向网 G 中源点 v0 到其余各顶点的最短路径
// 输出：dist[i] 为最短距离；path[i] 为最短路径上 i 的前驱（源点为 -1）
void Dijkstra(AMGraph G, int v0, int dist[], int path[]) {
    int n = G.vexnum;                    // 顶点数
    bool S[MVNum];                       // S[i]=true 表示 i 已确定最短路径
    for (int i = 0; i < n; ++i) {        // 初始化
        S[i] = false;                    // 初始 S 为空
        dist[i] = G.arcs[v0][i];         // 先取源点到 i 的直达距离（无边为 INF）
        if (dist[i] < INF && i != v0)    // 有直达边且不是源点自身
            path[i] = v0;                // i 的前驱初始为源点 v0
        else
            path[i] = -1;                // 无直达边：前驱暂记为 -1
    }
    S[v0] = true;                        // 源点加入 S
    dist[v0] = 0;                        // 源点到自身距离 0
    path[v0] = -1;                       // 源点没有前驱
    for (int round = 1; round < n; ++round) { // 还需要确定 n-1 个顶点
        int u = -1, min = INF;           // 本轮选出的顶点 u 及其 dist
        for (int j = 0; j < n; ++j) {    // 在 V-S 中找 dist 最小者
            if (!S[j] && dist[j] < min) {
                min = dist[j];
                u = j;
            }
        }
        if (u == -1) break;              // 剩余顶点都不可达，提前结束
        S[u] = true;                     // u 的最短路已确定，加入 S
        for (int v = 0; v < n; ++v) {    // 用 u 松弛所有未确定顶点 v
            if (!S[v] && G.arcs[u][v] < INF &&
                dist[u] + G.arcs[u][v] < dist[v]) { // 经 u 到 v 更短且不溢出
                dist[v] = dist[u] + G.arcs[u][v];   // 更新最短路长度
                path[v] = u;                        // v 的前驱改为 u
            }
        }
    }
}` }
    },
    html: String.raw`<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>6.6.1 直觉与三个辅助数组</h3>
  <div class="prose">
<p><b>单源最短路径</b>：给定源点 $v_0$，求它到其余每个顶点的最短路径长度及路径。Dijkstra（迪杰斯特拉）适用于<b>边权非负</b>的有向网或无向网。</p>
<p>把顶点分成两个集合：</p>
<ul>
<li>$S$：已经确定最短路径的顶点集合（初始只含源点 $v_0$）；</li>
<li>$V-S$：尚未确定的顶点。</li>
</ul>
<p>维护：</p>
<ul>
<li><code>dist[v]</code>（也记 <code>D[v]</code>）：当前从 $v_0$ 到 $v$ 的“已知最短路径长度上界”；初始为直达边权 <code>G.arcs[v0][v]</code>（无边为 <code>INF</code>），$v_0$ 自己为 0。</li>
<li><code>path[v]</code>：当前最短路径上 $v$ 的<b>前驱顶点</b>下标；初始若 $v_0$ 到 $v$ 有直达边则 <code>path[v]=v0</code>，否则 <code>-1</code>；源点 <code>path[v0]=-1</code>。</li>
<li><code>S[v]</code>：布尔数组，是否已确定最短路径。</li>
</ul>
<p><b>每轮操作</b>：</p>
<ol>
<li>在 $V-S$ 中选 <code>dist[u]</code> 最小的顶点 $u$（贪心选择），把 $u$ 加入 $S$（确定 <code>dist[u]</code> 已是最短）。</li>
<li><b>松弛（relax）</b>：对每个仍在 $V-S$ 的邻接点 $v$，若 <code>dist[u] + G.arcs[u][v] &lt; dist[v]</code>，则更新 <code>dist[v] = dist[u] + G.arcs[u][v]</code>，并把 <code>path[v] = u</code>（$v$ 改由 $u$ 过来更短）。</li>
<li>重复 $n-1$ 轮（源点已初始入 $S$），直到所有可达顶点都加入 $S$；剩余 <code>dist=INF</code> 的顶点不可达。</li>
</ol>
<p><b>为什么要求非负权？</b>当 $u$ 是未确定顶点中 <code>dist</code> 最小者时，任何从 $v_0$ 到 $u$ 的其他路径若先经过某个未确定顶点 $x$，则到 $x$ 已经至少 <code>dist[u]</code>，再加上非负的剩余边不会更短，所以 $u$ 的当前 <code>dist</code> 可以直接确定为最终最短路。若存在负权边，后面经过某个未确定顶点再加负权边可能把 $u$ 的距离改小，Dijkstra 的“已确定”就错了。反例：$0\to1=1$，$0\to2=2$，$2\to1=-2$。Dijkstra 先选 1（距离 1）定死，之后 2 距离 2 松弛 1 得 0 却不能再改 1，错误输出 1；真正最短路是 $0\to2\to1$，长为 $2+(-2)=0$。<b>含负权边改用 Bellman–Ford / SPFA；所有点对可用 Floyd。</b></p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>6.6.2 完整示例 1：6 个顶点的有向网（从 $v_0$ 出发）</h3>
  <div class="prose">
<p>有向边（弧）及权值：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>弧</th><th>权</th><th>弧</th><th>权</th></tr></thead><tbody>
<tr><td>$v_0\to v_1$</td><td>10</td><td>$v_1\to v_2$</td><td>10</td></tr>
<tr><td>$v_0\to v_2$</td><td>30</td><td>$v_1\to v_4$</td><td>20</td></tr>
<tr><td>$v_0\to v_3$</td><td>50</td><td>$v_2\to v_3$</td><td>10</td></tr>
<tr><td>$v_2\to v_4$</td><td>50</td><td>$v_3\to v_4$</td><td>10</td></tr>
<tr><td>$v_3\to v_5$</td><td>30</td><td>$v_4\to v_5$</td><td>20</td></tr>
</tbody></table></div>
<p><b>初始化</b>：$S=\{v_0\}$。<code>dist</code> 取 $v_0$ 的直达弧：到 $v_1=10,v_2=30,v_3=50,v_4=\infty,v_5=\infty$；<code>path</code> 对应有直达边的记为 0，否则 -1：</p>
<div class="formula">$$
\text{dist}=[0,10,30,50,\infty,\infty],\qquad
\text{path}=[-1,0,0,0,-1,-1].
$$</div>
<p><b>逐轮表格</b>（每轮先“选最小”，再“松弛”；<code>-</code> 表示不可达/无前驱）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>加入前 $S$</th><th>选最小未确定顶点 $u$（<code>dist[u]</code>）</th><th>加入后 $S$</th><th>本轮松弛：检查 $u$ 的出弧并更新</th><th>更新后 <code>dist[0..5]</code></th><th>更新后 <code>path[0..5]</code></th></tr></thead><tbody>
<tr><td>初始</td><td>$\varnothing$</td><td>—</td><td>$\{0\}$</td><td>由源点直达初始化</td><td><code>[0, 10, 30, 50, ∞, ∞]</code></td><td><code>[-1, 0, 0, 0, -1, -1]</code></td></tr>
<tr><td>1</td><td>$\{0\}$</td><td>$u=1$（10）</td><td>$\{0,1\}$</td><td>$1\to2$：$10+10=20&lt;30$ ⇒ <code>dist[2]=20,path[2]=1</code>；$1\to4$：$10+20=30&lt;\infty$ ⇒ <code>dist[4]=30,path[4]=1</code>；其余出弧无/不减</td><td><code>[0, 10, **20**, 50, **30**, ∞]</code></td><td><code>[-1, 0, **1**, 0, **1**, -1]</code></td></tr>
<tr><td>2</td><td>$\{0,1\}$</td><td>$u=2$（20）</td><td>$\{0,1,2\}$</td><td>$2\to3$：$20+10=30&lt;50$ ⇒ <code>dist[3]=30,path[3]=2</code>；$2\to4$：$20+50=70$ 不小于 30，不改</td><td><code>[0, 10, 20, **30**, 30, ∞]</code></td><td><code>[-1, 0, 1, **2**, 1, -1]</code></td></tr>
<tr><td>3</td><td>$\{0,1,2\}$</td><td>$u=3$（30；与 4 并列 30，取编号小的 3）</td><td>$\{0,1,2,3\}$</td><td>$3\to4$：$30+10=40$ 不小于 30，不改；$3\to5$：$30+30=60&lt;\infty$ ⇒ <code>dist[5]=60,path[5]=3</code></td><td><code>[0, 10, 20, 30, 30, **60**]</code></td><td><code>[-1, 0, 1, 2, 1, **3**]</code></td></tr>
<tr><td>4</td><td>$\{0,1,2,3\}$</td><td>$u=4$（30）</td><td>$\{0,1,2,3,4\}$</td><td>$4\to5$：$30+20=50&lt;60$ ⇒ <code>dist[5]=50,path[5]=4</code></td><td><code>[0, 10, 20, 30, 30, **50**]</code></td><td><code>[-1, 0, 1, 2, 1, **4**]</code></td></tr>
<tr><td>5</td><td>$\{0,1,2,3,4\}$</td><td>$u=5$（50）</td><td>$\{0,1,2,3,4,5\}$</td><td>$v_5$ 无出弧，无更新</td><td><code>[0, 10, 20, 30, 30, 50]</code></td><td><code>[-1, 0, 1, 2, 1, 4]</code></td></tr>
</tbody></table></div>
<div class="formula"><p>注：表中加粗仅用于强调本轮变化；实际答题直接写数组。第 3 轮 $v_3$ 与 $v_4$ 的 <code>dist</code> 都是 30，本表取编号小者先加入；即使先选 $v_4$，最终距离相同，只是中间顺序不同。</p></div>
<p><b>路径还原</b>（从终点沿 <code>path</code> 一直往回走到源点，再倒序）：<code>path[v]</code> 是 $v$ 的前驱。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>终点</th><th>沿 <code>path</code> 反向回溯</th><th>倒序得最短路径</th><th>路径长 <code>dist</code></th></tr></thead><tbody>
<tr><td>$v_1$</td><td>$1 \leftarrow 0$</td><td>$v_0\to v_1$</td><td>10</td></tr>
<tr><td>$v_2$</td><td>$2 \leftarrow 1 \leftarrow 0$</td><td>$v_0\to v_1\to v_2$</td><td>10+10=20</td></tr>
<tr><td>$v_3$</td><td>$3 \leftarrow 2 \leftarrow 1 \leftarrow 0$</td><td>$v_0\to v_1\to v_2\to v_3$</td><td>10+10+10=30</td></tr>
<tr><td>$v_4$</td><td>$4 \leftarrow 1 \leftarrow 0$</td><td>$v_0\to v_1\to v_4$</td><td>10+20=30</td></tr>
<tr><td>$v_5$</td><td>$5 \leftarrow 4 \leftarrow 1 \leftarrow 0$</td><td>$v_0\to v_1\to v_4\to v_5$</td><td>10+20+20=50</td></tr>
</tbody></table></div>
<p>注意 $v_5$ 的最短路并不是最初直接设想的经 $v_3$ 的 60，而是在第 4 轮被 $v_4$ 松弛成 50；这正是 Dijkstra 每轮都要“松弛更新”的原因。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>6.6.3 完整示例 2：5 个顶点的有向网（多条候选路径更新）</h3>
  <div class="prose">
<p>有向边：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>弧</th><th>权</th><th>弧</th><th>权</th></tr></thead><tbody>
<tr><td>$0\to1$</td><td>4</td><td>$0\to2$</td><td>1</td></tr>
<tr><td>$2\to1$</td><td>2</td><td>$1\to3$</td><td>5</td></tr>
<tr><td>$2\to3$</td><td>8</td><td>$2\to4$</td><td>10</td></tr>
<tr><td>$3\to4$</td><td>2</td><td>—</td><td>—</td></tr>
</tbody></table></div>
<p>从源点 <b>0</b> 出发。</p>
<p><b>初始化</b>：$S=\{0\}$，<code>dist[0..4]=[0,4,1,∞,∞]</code>，<code>path=[-1,0,0,-1,-1]</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>加入前 $S$</th><th>选中 $u$（dist）</th><th>加入后 $S$</th><th>本轮松弛更新</th><th>更新后 <code>dist[0..4]</code></th><th>更新后 <code>path[0..4]</code></th></tr></thead><tbody>
<tr><td>初始</td><td>$\varnothing$</td><td>—</td><td>$\{0\}$</td><td>源点直达初始化</td><td><code>[0,4,1,∞,∞]</code></td><td><code>[-1,0,0,-1,-1]</code></td></tr>
<tr><td>1</td><td>$\{0\}$</td><td>$2$（1）</td><td>$\{0,2\}$</td><td>$2\to1$：$1+2=3&lt;4$ ⇒ <code>dist[1]=3,path[1]=2</code>；$2\to3$：$1+8=9&lt;∞$ ⇒ <code>dist[3]=9,path[3]=2</code>；$2\to4$：$1+10=11&lt;∞$ ⇒ <code>dist[4]=11,path[4]=2</code></td><td><code>[0,**3**,1,**9**,**11**]</code></td><td><code>[-1,**2**,0,**2**,**2**]</code></td></tr>
<tr><td>2</td><td>$\{0,2\}$</td><td>$1$（3）</td><td>$\{0,1,2\}$</td><td>$1\to3$：$3+5=8&lt;9$ ⇒ <code>dist[3]=8,path[3]=1</code>（$1$ 无到 $4$ 的弧）</td><td><code>[0,3,1,**8**,11]</code></td><td><code>[-1,2,0,**1**,2]</code></td></tr>
<tr><td>3</td><td>$\{0,1,2\}$</td><td>$3$（8）</td><td>$\{0,1,2,3\}$</td><td>$3\to4$：$8+2=10&lt;11$ ⇒ <code>dist[4]=10,path[4]=3</code></td><td><code>[0,3,1,8,**10**]</code></td><td><code>[-1,2,0,1,**3**]</code></td></tr>
<tr><td>4</td><td>$\{0,1,2,3\}$</td><td>$4$（10）</td><td>$\{0,1,2,3,4\}$</td><td>无出弧，无更新</td><td><code>[0,3,1,8,10]</code></td><td><code>[-1,2,0,1,3]</code></td></tr>
</tbody></table></div>
<p><b>路径还原</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>终点</th><th>回溯</th><th>最短路径</th><th>长度</th></tr></thead><tbody>
<tr><td>1</td><td>$1\leftarrow2\leftarrow0$</td><td>$0\to2\to1$</td><td>$1+2=3$（比直达 4 短）</td></tr>
<tr><td>2</td><td>$2\leftarrow0$</td><td>$0\to2$</td><td>1</td></tr>
<tr><td>3</td><td>$3\leftarrow1\leftarrow2\leftarrow0$</td><td>$0\to2\to1\to3$</td><td>$1+2+5=8$（比经 $2\to3$ 的 9 短）</td></tr>
<tr><td>4</td><td>$4\leftarrow3\leftarrow1\leftarrow2\leftarrow0$</td><td>$0\to2\to1\to3\to4$</td><td>$1+2+5+2=10$（比 $0\to2\to4$ 的 11 短）</td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>6.6.4 Dijkstra 代码模板（邻接矩阵，带注释）</h3>
  <div class="prose">
<div class="code-slot" data-code="c1"></div>
<p><b>路径输出</b>：从终点 <code>v</code> 反复 <code>v=path[v]</code> 直到源点，把经过的顶点压栈再依次弹出，得到正向路径。若某顶点 <code>dist[i]==INF</code>（或 <code>path</code> 始终 -1 且非源点），说明源点不可达该点。</p>
<ul>
<li>时间复杂度：邻接矩阵 + 数组选最小，共 $n-1$ 轮，每轮选点 $O(n)$ + 松弛 $O(n)$，总 $O(n^2)$。若用邻接表 + 优先队列（堆）可优化到 $O((n+e)\log n)$（或写 $O(e\log n)$）。</li>
<li>空间复杂度：辅助数组 $O(n)$（不计图本身）。</li>
<li>适用：<b>单源、边权非负</b>；不能处理负权边（除非所有边权非负；负权无负环也不行），也不能直接求所有点对（需对每个源点跑一次，$O(n^3)$ 或 $O(n(n+e)\log n)$；所有点对稠密图用 Floyd 更直接）。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li><code>path[v]</code> 存的是<b>前驱</b>（从哪来），恢复路径要从终点倒着走再反转；有的教材存后继 <code>next</code>，看清定义。</li>
<li>初始 <code>dist</code> 是源点的<b>直达边</b>，没有直达就是 <code>INF</code>，不要全部初始化为 0 或任意大；源点 <code>dist=0</code>。</li>
<li>每轮先选点加入 $S$，再用它松弛；已加入 $S$ 的顶点不再修改（非负权下已最优）。</li>
<li>更新条件是 <code>dist[u] + w &lt; dist[v]</code> 且 <code>!S[v]</code>；漏掉 <code>!S[v]</code> 可能把已确定点改乱（非负权下即便改了也不会更小，但逻辑要正确）。</li>
<li>别忘加边权，比较的是“经过 u 到 v 的总距离”和原 <code>dist[v]</code>；<code>INF+权</code> 要防止溢出（先判 <code>G.arcs[u][v] &lt; INF</code>）。</li>
<li>有负权边时 Dijkstra 不一定正确，这是选择题最爱考的适用条件。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s6-7 最短路径（二）：Floyd 算法 ==================== */
  "s6-7": {
    codes: {
      c1: { name: "floyd.c", src: String.raw`// Floyd：求所有顶点对的最短路径长度 dist[i][j] 及 next[i][j]（i 到 j 路径上 i 的下一跳）
void Floyd(AMGraph G, int dist[][MVNum], int next[][MVNum]) {
    int n = G.vexnum;
    for (int i = 0; i < n; ++i) {          // 初始化 A^(-1)
        for (int j = 0; j < n; ++j) {
            dist[i][j] = G.arcs[i][j];      // 直达边权或 INF；对角线已在建图时置 0
            if (i != j && dist[i][j] < INF)
                next[i][j] = j;             // 有直达弧：i 的下一跳是 j
            else
                next[i][j] = -1;            // 不可达或无下一跳
        }
    }
    for (int k = 0; k < n; ++k) {           // 逐步允许 k 作为中间顶点
        for (int i = 0; i < n; ++i) {       // 起点 i
            if (dist[i][k] == INF) continue; // i 到 k 不可达，无需尝试
            for (int j = 0; j < n; ++j) {   // 终点 j
                if (dist[k][j] == INF) continue; // k 到 j 不可达，跳过
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j]; // 经 k 更短，更新距离
                    next[i][j] = next[i][k]; // 路径改为先走 i->k 的那条路
                }
            }
        }
    }
    // 若需检测负权回路：结束后若存在 dist[i][i] < 0，则有负权环
}` }
    },
    html: String.raw`<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>6.7.1 直觉与动态规划递推</h3>
  <div class="prose">
<p>Dijkstra 求的是“一个源点到其余各点”；若要求<b>所有顶点对</b>之间的最短路径，可以对每个顶点各跑一次 Dijkstra，但更常考的是 <b>Floyd（弗洛伊德）算法</b>：三重循环、代码极短、允许负权边（只要无负权回路）。</p>
<p>定义 $A^{(k)}[i][j]$ 为：从顶点 $i$ 到顶点 $j$、且<b>中间只允许经过编号不超过 $k$ 的顶点</b>时的最短路径长度。初始化 $A^{(-1)}$：</p>
<ul>
<li>$i=j$ 时 $A^{(-1)}[i][i]=0$；</li>
<li>$i\ne j$ 且有边/弧 $i\to j$ 权 $w$ 时，$A^{(-1)}[i][j]=w$（若有重边取最小）；</li>
<li>无边/弧时 $A^{(-1)}[i][j]=\infty$。</li>
</ul>
<p>加入第 $k$ 个顶点作为“可中转站”，从 $i$ 到 $j$ 要么不经过 $k$（保持 $A^{(k-1)}[i][j]$），要么经过 $k$（先 $i\to k$ 再 $k\to j$，中间只经 $&lt;k$ 的点）：$A^{(k-1)}[i][k]+A^{(k-1)}[k][j]$。取较小：</p>
<div class="formula">$$
\boxed{A^{(k)}[i][j]=\min\Big\{A^{(k-1)}[i][j],\ A^{(k-1)}[i][k]+A^{(k-1)}[k][j]\Big\},}
$$</div>
<p>对 $k=0,1,\ldots,n-1$（0 起始编号）依次计算。最终 $A^{(n-1)}[i][j]$ 就是所有点对最短路长度。</p>
<div class="formula"><p><b>为什么 $k$ 必须放最外层？</b> $A^{(k)}$ 要用到上一阶段 $A^{(k-1)}$ 的整张表；把 $k$ 放最外层，循环体内原地更新 $A[i][j]$ 时，本阶段 $k$ 列的 $A[i][k]$ 与 $k$ 行的 $A[k][j]$ 在无负环前提下不会因本轮被改坏（经过 $k$ 到 $k$ 不会更短），所以可原地。若把 $k$ 放最内层，阶段次序就乱了。</p></div>
<p><b>负权回路检测</b>：算完后若存在 $i$ 使 $A[i][i]&lt;0$，说明存在从 $i$ 出发回到 $i$ 的负权回路，最短路不存在（可以无限小）；否则负权边可正常求最短路。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>6.7.2 完整示例：4 个顶点的有向带权图</h3>
  <div class="prose">
<p>有向边：$0\to1=3$，$0\to2=8$，$1\to2=2$，$1\to3=5$，$2\to3=1$，$3\to0=4$。记 $\infty$ 为不可达。</p>
<p><b>初始矩阵 $A^{(-1)}$（尚不允许任何中间点）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>从\到</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody>
<tr><td><b>0</b></td><td>0</td><td>3</td><td>8</td><td>$\infty$</td></tr>
<tr><td><b>1</b></td><td>$\infty$</td><td>0</td><td>2</td><td>5</td></tr>
<tr><td><b>2</b></td><td>$\infty$</td><td>$\infty$</td><td>0</td><td>1</td></tr>
<tr><td><b>3</b></td><td>4</td><td>$\infty$</td><td>$\infty$</td><td>0</td></tr>
</tbody></table></div>
<p>（这里按与递推式一致的“0 起始编号”记法：初始为 $A^{(-1)}$，允许经过 0 后为 $A^{(0)}$，依此类推；若从 1 起始编号，则初始写 $A^{(0)}$，递推轮次上标整体加 1，本质完全相同。）</p>
<p><b>第 1 轮：允许经过顶点 0</b>，检查所有 $A[i][0]+A[0][j]$ 是否更小：</p>
<ul>
<li>$3$ 行经 0：$A[3][0]=4$，$4+A[0][1]=4+3=7&lt;\infty$ ⇒ 更新 $A[3][1]=7$；$4+8=12&lt;\infty$ ⇒ 更新 $A[3][2]=12$；$4+A[0][3]=4+\infty$ 不变；$A[3][3]=0$ 不变。</li>
<li>其他行到 0 均 $\infty$，无更新。得到 $A^{(0)}$：</li>
</ul>
<div class="tb-wrap"><table class="tb"><thead><tr><th>从\到</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody>
<tr><td><b>0</b></td><td>0</td><td>3</td><td>8</td><td>$\infty$</td></tr>
<tr><td><b>1</b></td><td>$\infty$</td><td>0</td><td>2</td><td>5</td></tr>
<tr><td><b>2</b></td><td>$\infty$</td><td>$\infty$</td><td>0</td><td>1</td></tr>
<tr><td><b>3</b></td><td>4</td><td><b>7</b></td><td><b>12</b></td><td>0</td></tr>
</tbody></table></div>
<p><b>第 2 轮：允许经过 1</b>，看 $A[i][1]+A[1][j]$：</p>
<ul>
<li>行 0：$A[0][1]=3$。到 2：$3+2=5&lt;8$ ⇒ $A[0][2]=5$；到 3：$3+5=8&lt;\infty$ ⇒ $A[0][3]=8$；到 0/1 不变。</li>
<li>行 3：$A[3][1]=7$。到 2：$7+2=9&lt;12$ ⇒ $A[3][2]=9$；到 3：$7+5=12&gt;0$ 不变；到 0：$7+\infty$ 不变。</li>
<li>行 1、2 中到 1 为 0 或 $\infty$，无更小。得到 $A^{(1)}$：</li>
</ul>
<div class="tb-wrap"><table class="tb"><thead><tr><th>从\到</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody>
<tr><td><b>0</b></td><td>0</td><td>3</td><td><b>5</b></td><td><b>8</b></td></tr>
<tr><td><b>1</b></td><td>$\infty$</td><td>0</td><td>2</td><td>5</td></tr>
<tr><td><b>2</b></td><td>$\infty$</td><td>$\infty$</td><td>0</td><td>1</td></tr>
<tr><td><b>3</b></td><td>4</td><td>7</td><td><b>9</b></td><td>0</td></tr>
</tbody></table></div>
<p><b>第 3 轮：允许经过 2</b>，看 $A[i][2]+A[2][j]$：</p>
<ul>
<li>行 0：$A[0][2]=5$，到 3：$5+1=6&lt;8$ ⇒ $A[0][3]=6$；到 0、1、2 不变。</li>
<li>行 1：$A[1][2]=2$，到 3：$2+1=3&lt;5$ ⇒ $A[1][3]=3$；到 0/1/2 不变。</li>
<li>行 3：$A[3][2]=9$，到 3：$9+1=10&gt;0$ 不变；到 0、1 仍是 $\infty$ 或 7 不变。得到 $A^{(2)}$：</li>
</ul>
<div class="tb-wrap"><table class="tb"><thead><tr><th>从\到</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody>
<tr><td><b>0</b></td><td>0</td><td>3</td><td>5</td><td><b>6</b></td></tr>
<tr><td><b>1</b></td><td>$\infty$</td><td>0</td><td>2</td><td><b>3</b></td></tr>
<tr><td><b>2</b></td><td>$\infty$</td><td>$\infty$</td><td>0</td><td>1</td></tr>
<tr><td><b>3</b></td><td>4</td><td>7</td><td>9</td><td>0</td></tr>
</tbody></table></div>
<p><b>第 4 轮：允许经过 3</b>，看 $A[i][3]+A[3][j]$：</p>
<ul>
<li>行 0：$A[0][3]=6$。到 0：$6+4=10&gt;0$；到 1：$6+7=13&gt;3$；到 2：$6+9=15&gt;5$；到 3：$6+0=6$ 不变。行 0 不变。</li>
<li>行 1：$A[1][3]=3$。到 0：$3+4=7&lt;\infty$ ⇒ $A[1][0]=7$；到 1：$3+7=10&gt;0$；到 2：$3+9=12&gt;2$；到 3：$3+0=3$ 不变。</li>
<li>行 2：$A[2][3]=1$。到 0：$1+4=5&lt;\infty$ ⇒ $A[2][0]=5$；到 1：$1+7=8&lt;\infty$ ⇒ $A[2][1]=8$；到 2：$1+9=10&gt;0$；到 3：$1+0=1$ 不变。</li>
<li>行 3：$A[3][3]=0$，加回自身不变。得到最终 <b>$A^{(3)}$</b>（4 个顶点全部轮完）：</li>
</ul>
<div class="tb-wrap"><table class="tb"><thead><tr><th>从\到</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody>
<tr><td><b>0</b></td><td>0</td><td>3</td><td>5</td><td>6</td></tr>
<tr><td><b>1</b></td><td><b>7</b></td><td>0</td><td>2</td><td>3</td></tr>
<tr><td><b>2</b></td><td><b>5</b></td><td><b>8</b></td><td>0</td><td>1</td></tr>
<tr><td><b>3</b></td><td>4</td><td>7</td><td>9</td><td>0</td></tr>
</tbody></table></div>
<p>例如 $A[2][1]=8$：路径 $2\to3\to0\to1$，长度 $1+4+3=8$；$A[1][0]=7$：路径 $1\to2\to3\to0$，长度 $2+1+4=7$；$A[0][3]=6$：路径 $0\to1\to2\to3$，长度 $3+2+1=6$。对角元全为 0，无负权回路。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>6.7.3 Floyd 代码模板与路径恢复（带注释）</h3>
  <div class="prose">
<div class="code-slot" data-code="c1"></div>
<p><b>按 <code>next</code> 还原路径</b>：从起点 $i$ 开始，当前 <code>u=i</code>，只要 <code>u!=j</code> 就输出 <code>u</code> 并令 <code>u=next[u][j]</code>，最后输出 <code>j</code>。若 <code>next[i][j]==-1</code> 且 $i\ne j$ 说明不可达。 （也可用 <code>path[i][j]=path[i][k]</code> 存后继；或者维护 <code>road[i][j]</code> 存中间点；考试若只要距离写最终矩阵即可。）</p>
<ul>
<li>时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$（存 <code>dist</code> 和 <code>next</code>；若只求距离则一个矩阵）。</li>
<li>适用：<b>所有顶点对</b>最短路；<b>允许负权边</b>（只要没有负权回路）；有负权回路时最短路无定义，可检测 <code>dist[i][i]&lt;0</code>。</li>
<li>对比：Dijkstra 适合单源非负权，堆优化 $O((n+e)\log n)$；Floyd 代码简单、$O(n^3)$，稠密图求所有点对直接用 Floyd。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>初始化时对角线必须为 0，无边为 <code>INF</code>；若对角线忘了 0，经过自己会错。</li>
<li>更新用上一阶段数据，但代码原地更新时 <code>k</code> 在最外层；循环顺序 <code>k→i→j</code>，不要写成 <code>i→j→k</code>。</li>
<li>做加法前判 <code>dist[i][k]&lt;INF &amp;&amp; dist[k][j]&lt;INF</code>，否则 <code>INF+负权</code> 或溢出可能变成负数误更新。</li>
<li><code>dist[i][i]&lt;0</code> 判断负权回路；普通负权边不会使对角元变负（无负环）。</li>
<li>手算每轮只需检查所有“经新中间点”的候选，把矩阵中变小的格加粗/圈出，行列要对应好。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s6-8 拓扑排序（AOV 网） ==================== */
  "s6-8": {
    codes: {
      c1: { name: "topologicalsort.c", src: String.raw`// 拓扑排序：成功返回 true 并写入 topo[0..n-1]；有环返回 false
bool TopologicalSort(ALGraph G, int topo[]) {
    int indegree[MVNum];                 // 各顶点入度
    int n = G.vexnum;
    for (int i = 0; i < n; ++i) indegree[i] = 0; // 入度清零
    for (int i = 0; i < n; ++i) {        // 遍历所有出边，统计入度
        ArcNode *p = G.vertices[i].firstarc;
        while (p != NULL) {
            ++indegree[p->adjvex];       // 有一条 i → p->adjvex，入度加 1
            p = p->nextarc;
        }
    }
    int S[MVNum], top = -1;              // 用数组模拟栈：top 为栈顶下标，-1 表示空
    for (int i = 0; i < n; ++i)
        if (indegree[i] == 0) S[++top] = i; // 初始入度 0 的顶点全部入栈
    int count = 0;                        // 已输出顶点个数
    while (top != -1) {                   // 栈不空
        int u = S[top--];                 // 弹出栈顶 u
        topo[count++] = u;                // 输出 u（存入拓扑序列）
        ArcNode *p = G.vertices[u].firstarc;
        while (p != NULL) {               // 删去 u 的全部出边
            int v = p->adjvex;
            --indegree[v];                // v 的入度减 1
            if (indegree[v] == 0)         // 若变成 0，成为新的可输出顶点
                S[++top] = v;             // 入栈（若用队列则此处 EnQueue）
            p = p->nextarc;
        }
    }
    return count == n;                    // 全部输出才无环；否则有环
}` }
    },
    html: String.raw`<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>6.8.1 AOV 网与拓扑排序直觉</h3>
  <div class="prose">
<p><b>AOV 网（Activity On Vertices）</b>：用<b>顶点表示活动</b>，有向弧 $\langle u,v\rangle$ 表示“活动 $u$ 必须先于活动 $v$ 进行”（先修关系）。例如课程表：C1 高等数学、C2 程序设计基础无先修；C3 离散数学需 C1、C2；学 C4 数据结构需 C3、C2……</p>
<p>AOV 网中若存在有向环，表示活动先后关系自相矛盾（A 等 B、B 等 A），无法排出合法次序，称为死锁；所以 AOV 网必须是有向无环图（DAG）。</p>
<p><b>拓扑排序</b>：把 DAG 的顶点排成一个线性序列，使对每条有向边 $\langle u,v\rangle$，$u$ 在序列中都排在 $v$ 前面。等价的 <b>Kahn 算法（反复删入度为 0 的顶点）</b>：</p>
<ol>
<li>算出每个顶点的入度；</li>
<li>把所有入度为 0 的顶点放入一个栈（或队列）；</li>
<li>只要栈/队列非空：取出一个 $u$ 输出，并“删除”$u$ 的所有出边 $\langle u,v\rangle$：把 $v$ 的入度减 1；若 $v$ 的入度变成 0，就把 $v$ 放入栈/队列；</li>
<li>输出顶点数 <code>count</code>：若 <code>count==n</code>，得到拓扑序列；若 <code>count&lt;n</code>，说明剩下的顶点入度都 $&gt;0$，有向图中有环，拓扑排序不存在/失败。</li>
</ol>
<p><b>结果不唯一</b>：只要同一时刻有多个入度为 0 的顶点，先取哪个都可以，所以拓扑序列通常有多个。用<b>队列</b>是 FIFO、用<b>栈</b>是 LIFO，一般会得到不同的序列；若用最小堆每次取编号最小的 0 入度点，可得到字典序最小的拓扑序。<b>拓扑序列唯一的充要条件</b>：每一步当前入度为 0 的顶点都恰好只有一个（等价于拓扑序列中相邻两个顶点之间都有弧）。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>6.8.2 完整示例：6 个顶点的 DAG（队列 vs 栈）</h3>
  <div class="prose">
<p>有向图顶点 <code>0..5</code>，有向边：</p>
<div class="formula">$$
0\to1,\quad 0\to2,\quad 1\to4,\quad 2\to3,\quad 2\to4,\quad 3\to5,\quad 4\to5.
$$</div>
<p>邻接表（按边列出的顺序）：<code>0:[1,2]</code>，<code>1:[4]</code>，<code>2:[3,4]</code>，<code>3:[5]</code>，<code>4:[5]</code>，<code>5:[]</code>。 初始入度 <code>indeg[0..5]</code>：<code>[0,1,1,1,2,2]</code>（0 没有前驱，1 来自0，2 来自0，3 来自2，4 来自1、2，5 来自3、4）。</p>
<h4>（1）用队列：先进先出</h4>
<p><b>初始</b>：队列 <code>Q=[0]</code>（唯一入度 0 的顶点），<code>out=[]</code>，<code>indeg=[0,1,1,1,2,2]</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>出队输出 $u$</th><th>从 $u$ 出发的边（删边并减入度）</th><th>入度变化后 <code>indeg[0..5]</code></th><th>新入度 0 入队</th><th>队列（左队头）</th><th>已输出序列</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>初始化：入度 0 的 0 入队</td><td><code>[0,1,1,1,2,2]</code></td><td>0</td><td><code>[0]</code></td><td>空</td></tr>
<tr><td>1</td><td>0</td><td>0→1：<code>indeg[1]</code> 1→0；0→2：<code>indeg[2]</code> 1→0</td><td><code>[0,0,0,1,2,2]</code></td><td>1,2 依次入队</td><td><code>[1,2]</code></td><td><code>0</code></td></tr>
<tr><td>2</td><td>1</td><td>1→4：<code>indeg[4]</code> 2→1（不为 0，不入队）</td><td><code>[0,0,0,1,1,2]</code></td><td>无</td><td><code>[2]</code></td><td><code>0,1</code></td></tr>
<tr><td>3</td><td>2</td><td>2→3：<code>indeg[3]</code> 1→0；2→4：<code>indeg[4]</code> 1→0</td><td><code>[0,0,0,0,0,2]</code></td><td>3,4 依次入队</td><td><code>[3,4]</code></td><td><code>0,1,2</code></td></tr>
<tr><td>4</td><td>3</td><td>3→5：<code>indeg[5]</code> 2→1</td><td><code>[0,0,0,0,0,1]</code></td><td>无</td><td><code>[4]</code></td><td><code>0,1,2,3</code></td></tr>
<tr><td>5</td><td>4</td><td>4→5：<code>indeg[5]</code> 1→0</td><td><code>[0,0,0,0,0,0]</code></td><td>5 入队</td><td><code>[5]</code></td><td><code>0,1,2,3,4</code></td></tr>
<tr><td>6</td><td>5</td><td>5 无出边</td><td><code>[0,0,0,0,0,0]</code></td><td>无</td><td><code>[]</code></td><td><code>0,1,2,3,4,5</code></td></tr>
</tbody></table></div>
<p>输出数 <code>count=6=n</code>，拓扑序列 <b><code>0,1,2,3,4,5</code></b>。核对每条边：0 在 1,2 前；1 在 4 前；2 在 3,4 前；3,4 在 5 前 ✔。</p>
<h4>（2）用栈：后进先出</h4>
<p>按“0 出栈后，把它的出边邻接点按邻接表顺序 <code>1,2</code> 依次压栈”，则 2 在栈顶先出：</p>
<p><b>初始</b>：栈 <code>S=[0]</code>（栈顶在右），<code>out=[]</code>，<code>indeg=[0,1,1,1,2,2]</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>出栈输出 $u$</th><th>删边与入度变化</th><th>变化后 <code>indeg</code></th><th>新 0 入度顶点及压栈（按邻接表顺序）</th><th>栈（底→顶）</th><th>已输出序列</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>初始入度 0：0 入栈</td><td><code>[0,1,1,1,2,2]</code></td><td>0</td><td><code>[0]</code></td><td>空</td></tr>
<tr><td>1</td><td>0</td><td>0→1、0→2 各减 1</td><td><code>[0,0,0,1,2,2]</code></td><td>1、2 依次压栈</td><td><code>[1,2]</code></td><td><code>0</code></td></tr>
<tr><td>2</td><td>2</td><td>2→3：1→0；2→4：2→1</td><td><code>[0,0,0,0,1,2]</code></td><td>3 压栈</td><td><code>[1,3]</code></td><td><code>0,2</code></td></tr>
<tr><td>3</td><td>3</td><td>3→5：2→1</td><td><code>[0,0,0,0,1,1]</code></td><td>无</td><td><code>[1]</code></td><td><code>0,2,3</code></td></tr>
<tr><td>4</td><td>1</td><td>1→4：1→0</td><td><code>[0,0,0,0,0,1]</code></td><td>4 压栈</td><td><code>[4]</code></td><td><code>0,2,3,1</code></td></tr>
<tr><td>5</td><td>4</td><td>4→5：1→0</td><td><code>[0,0,0,0,0,0]</code></td><td>5 压栈</td><td><code>[5]</code></td><td><code>0,2,3,1,4</code></td></tr>
<tr><td>6</td><td>5</td><td>5 无出边</td><td><code>[0,0,0,0,0,0]</code></td><td>无</td><td><code>[]</code></td><td><code>0,2,3,1,4,5</code></td></tr>
</tbody></table></div>
<p>输出 <b><code>0,2,3,1,4,5</code></b>（同样合法，可作为选择题正确拓扑序之一）。注意本表中栈与队列的差别来自“同一时刻多个 0 入度顶点取谁”；若题目只给图不给数据结构，任何满足边先后顺序的拓扑序列都正确。</p>
<h4>（3）检测环</h4>
<p>把上面的图改成一个 3 顶点有向环 $0\to1\to2\to0$：每个顶点入度都为 1，初始就没有入度 0 的顶点，栈/队列为空，<code>count=0&lt;3</code>，算法结束并报告“有环，无拓扑序列”。更一般地，若 <code>count&lt;n</code>，未输出的顶点中每个入度都至少 1，沿入边走必回到已走过顶点，故剩余子图必含环。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>6.8.3 拓扑排序代码模板（邻接表 + 栈，带注释）</h3>
  <div class="prose">
<div class="code-slot" data-code="c1"></div>
<ul>
<li>时间复杂度：邻接表 $O(n+e)$（统计入度扫所有边一次，每个顶点入/出栈一次，每条边减一次入度）；邻接矩阵 $O(n^2)$（找 0 入度和删除边需扫描矩阵）。</li>
<li>空间复杂度 $O(n)$（<code>indegree</code>、栈/队列、<code>topo</code> 数组）。</li>
<li>用队列版本把 <code>S</code> 换 <code>Queue</code>，<code>Pop</code> 换 <code>DeQueue</code>、入栈换 <code>EnQueue</code> 即可；<code>count&lt;n</code> 判环逻辑不变。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>入度是“指向该顶点的边数”，不是出度；每次删的是 $u$ 的<b>出边</b>，减的是邻接点 $v$ 的入度。</li>
<li>顶点入度减到 0 后才入栈/队；不是一删边就入。</li>
<li>输出 <code>count&lt;n</code> 表示有环；不要输出剩余顶点硬凑序列。</li>
<li>拓扑序列不唯一；题目若给“某序列是否可为拓扑序”，逐条边检查“起点是否在终点前”。</li>
<li>2019–2020 真题点睛：若邻接矩阵主对角线<b>以下</b>元素全为 0，说明不存在从编号大顶点指向编号小顶点的弧，所有弧从小编号指向大编号（若仅用零元素判有边），因此不可能有环，拓扑序列<b>存在</b>；但对没有边相连的顶点次序可交换，故<b>可能不唯一</b>（选 C“存在，可能不唯一”）。注意若题目说的是“主对角线以上全为 0”则所有弧从大编号到小编号，同样无环（拓扑序为降序），结合方向判断。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s6-9 关键路径（AOE 网） ==================== */
  "s6-9": {
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>6.9.1 四个时间量：先分清“事件”和“活动”</h3>
  <div class="prose">
<p><b>AOE 网（Activity On Edges）</b>：用<b>顶点表示事件</b>（时刻/状态），用<b>有向边表示活动</b>，边的权值表示活动持续时间。有向边 $\langle v_j,v_k\rangle$ 表示活动从事件 $v_j$ 发生后开始，做完后事件 $v_k$ 才发生；一个顶点事件发生当且仅当它的所有入边活动都完成。整个 AOE 网有一个入度为 0 的源点（工程开始事件）和一个出度为 0 的汇点（工程完成事件），通常为 DAG。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>概念</th><th>含义</th></tr></thead><tbody>
<tr><td>事件 $v_k$ 的最早发生时间 $ve[k]$</td><td>从源点到 $v_k$ 的<b>最长路径长度</b>；早于此时间事件不能发生</td></tr>
<tr><td>事件 $v_k$ 的最迟发生时间 $vl[k]$</td><td>在不推迟整个工程（汇点）完成时间的前提下，$v_k$ 允许的最晚发生时间</td></tr>
<tr><td>活动 $a_i=\langle v_j,v_k\rangle$ 的最早开始时间 $e[i]$</td><td>弧尾事件最早发生就能开始：$e[i]=ve[j]$</td></tr>
<tr><td>活动 $a_i$ 的最迟开始时间 $l[i]$</td><td>为保证弧头事件不迟于 $vl[k]$，最晚须在 $vl[k]-d$ 开始：$l[i]=vl[k]-d$</td></tr>
<tr><td>时间余量/松弛</td><td>$l[i]-e[i]$；若 $=0$，活动没有机动时间，为<b>关键活动</b></td></tr>
<tr><td>关键路径</td><td>从源点到汇点、全部由关键活动组成的路径；其长度 = 工程最短工期 $=ve[\text{汇点}]$</td></tr>
</tbody></table></div>
<p><b>AOV 与 AOE 对比</b>：AOV 顶点是活动、边是先后约束，用于拓扑排序；AOE 边是活动（带持续时间）、顶点是事件，用于估算工期/找关键活动。</p>
<p><b>计算公式</b>（$d_{jk}$ 为弧 $\langle v_j,v_k\rangle$ 的持续时间）：</p>
<div class="formula">$$
\boxed{ve[\text{源}]=0,\qquad ve[k]=\max_{\langle j,k\rangle\in E}\{ve[j]+d_{jk}\}}
$$</div>
<p>（按拓扑序从源向汇正推，取 <b>max</b>）</p>
<div class="formula">$$
\boxed{vl[\text{汇}]=ve[\text{汇}],\qquad vl[j]=\min_{\langle j,k\rangle\in E}\{vl[k]-d_{jk}\}}
$$</div>
<p>（按逆拓扑序从汇向源反推，取 <b>min</b>）</p>
<p>活动 $a_i=\langle j,k\rangle$，持续 $d_{jk}$：</p>
<div class="formula">$$
\boxed{e[i]=ve[j],\qquad l[i]=vl[k]-d_{jk},\qquad \text{余量}=l[i]-e[i].}
$$</div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>6.9.2 完整示例 1（单条关键路径）</h3>
  <div class="prose">
<p>AOE 网有事件 <code>0..5</code>，源点 0，汇点 5，8 项活动：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>活动</th><th>弧（事件→事件）</th><th>持续 $d$</th><th>活动</th><th>弧（事件→事件）</th><th>持续 $d$</th></tr></thead><tbody>
<tr><td>$a_1$</td><td>$0\to1$</td><td>2</td><td>$a_2$</td><td>$0\to2$</td><td>3</td></tr>
<tr><td>$a_3$</td><td>$1\to3$</td><td>4</td><td>$a_4$</td><td>$1\to4$</td><td>3</td></tr>
<tr><td>$a_5$</td><td>$2\to3$</td><td>5</td><td>$a_6$</td><td>$2\to4$</td><td>2</td></tr>
<tr><td>$a_7$</td><td>$3\to5$</td><td>3</td><td>$a_8$</td><td>$4\to5$</td><td>4</td></tr>
</tbody></table></div>
<p><b>第 1 步：求拓扑序并正推 $ve$</b>。一个拓扑序：<code>0,1,2,3,4,5</code>（0 在 1、2 前；1、2 都在 3、4 前；3、4 在 5 前）。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>顺序/事件</th><th>用到的入边候选 $ve[\text{尾}]+d$</th><th>$ve$ 值</th></tr></thead><tbody>
<tr><td>源点 0</td><td>规定</td><td>$ve[0]=0$</td></tr>
<tr><td>1</td><td>来自0：$ve[0]+2=0+2=2$</td><td>$ve[1]=2$</td></tr>
<tr><td>2</td><td>来自0：$ve[0]+3=0+3=3$</td><td>$ve[2]=3$</td></tr>
<tr><td>3</td><td>来自1：$ve[1]+4=2+4=6$；来自2：$ve[2]+5=3+5=8$</td><td>$\max(6,8)=\mathbf{8}$</td></tr>
<tr><td>4</td><td>来自1：$ve[1]+3=2+3=5$；来自2：$ve[2]+2=3+2=5$</td><td>$\max(5,5)=\mathbf{5}$</td></tr>
<tr><td>5（汇点）</td><td>来自3：$ve[3]+3=8+3=11$；来自4：$ve[4]+4=5+4=9$</td><td>$\max(11,9)=\mathbf{11}$</td></tr>
</tbody></table></div>
<p>即</p>
<div class="formula">$$
ve[0..5]=[0,2,3,8,5,11],\qquad \text{最短工期}=ve[5]=\mathbf{11}.
$$</div>
<p><b>第 2 步：逆拓扑序反推 $vl$</b>。从汇点开始令 $vl[5]=ve[5]=11$，按 <code>5,4,3,2,1,0</code>（或任何逆拓扑序）计算：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>事件（逆序）</th><th>用到的出边候选 $vl[\text{头}]-d$</th><th>$vl$ 值</th></tr></thead><tbody>
<tr><td>5（汇）</td><td>规定 $vl[5]=ve[5]$</td><td>$vl[5]=11$</td></tr>
<tr><td>4</td><td>出边到5：$vl[5]-4=11-4=7$</td><td>$vl[4]=7$</td></tr>
<tr><td>3</td><td>出边到5：$vl[5]-3=11-3=8$</td><td>$vl[3]=8$</td></tr>
<tr><td>2</td><td>到3：$vl[3]-5=8-5=3$；到4：$vl[4]-2=7-2=5$</td><td>$\min(3,5)=\mathbf{3}$</td></tr>
<tr><td>1</td><td>到3：$vl[3]-4=8-4=4$；到4：$vl[4]-3=7-3=4$</td><td>$\min(4,4)=\mathbf{4}$</td></tr>
<tr><td>0（源）</td><td>到1：$vl[1]-2=4-2=2$；到2：$vl[2]-3=3-3=0$</td><td>$\min(2,0)=\mathbf{0}$</td></tr>
</tbody></table></div>
<div class="formula">$$
vl[0..5]=[0,4,3,8,7,11].
$$</div>
<p><b>第 3 步：逐项活动算 $e,l$，$l-e=0$ 为关键活动</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>活动</th><th>弧 $j\to k$</th><th>持续 $d$</th><th>最早开始 $e=ve[j]$</th><th>最迟开始 $l=vl[k]-d$</th><th>余量 $l-e$</th><th class="c">是否关键</th></tr></thead><tbody>
<tr><td>$a_1$</td><td>$0\to1$</td><td>2</td><td>$ve[0]=0$</td><td>$vl[1]-2=4-2=2$</td><td>2</td><td class="c">否</td></tr>
<tr><td>$a_2$</td><td>$0\to2$</td><td>3</td><td>$ve[0]=0$</td><td>$vl[2]-3=3-3=0$</td><td><b>0</b></td><td class="c"><b>是</b></td></tr>
<tr><td>$a_3$</td><td>$1\to3$</td><td>4</td><td>$ve[1]=2$</td><td>$vl[3]-4=8-4=4$</td><td>2</td><td class="c">否</td></tr>
<tr><td>$a_4$</td><td>$1\to4$</td><td>3</td><td>$ve[1]=2$</td><td>$vl[4]-3=7-3=4$</td><td>2</td><td class="c">否</td></tr>
<tr><td>$a_5$</td><td>$2\to3$</td><td>5</td><td>$ve[2]=3$</td><td>$vl[3]-5=8-5=3$</td><td><b>0</b></td><td class="c"><b>是</b></td></tr>
<tr><td>$a_6$</td><td>$2\to4$</td><td>2</td><td>$ve[2]=3$</td><td>$vl[4]-2=7-2=5$</td><td>2</td><td class="c">否</td></tr>
<tr><td>$a_7$</td><td>$3\to5$</td><td>3</td><td>$ve[3]=8$</td><td>$vl[5]-3=11-3=8$</td><td><b>0</b></td><td class="c"><b>是</b></td></tr>
<tr><td>$a_8$</td><td>$4\to5$</td><td>4</td><td>$ve[4]=5$</td><td>$vl[5]-4=11-4=7$</td><td>2</td><td class="c">否</td></tr>
</tbody></table></div>
<p><b>结论</b>：关键活动为 $a_2,a_5,a_7$；它们首尾相接形成关键路径</p>
<div class="formula">$$
\boxed{0\xrightarrow{a_2(3)}2\xrightarrow{a_5(5)}3\xrightarrow{a_7(3)}5}
$$</div>
<p>长度 $3+5+3=11=ve[5]$；工程最短工期为 <b>11</b>。其余非关键活动有余量（$a_1,a_3,a_4,a_6,a_8$ 余量均为 2），在不超过余量内拖延不影响总工期。事件余量 $vl-ve$：$v_0:0,v_1:2,v_2:0,v_3:0,v_4:2,v_5:0$，恰与所在路径对应，但<b>判定活动是否关键要看活动自身的 $l-e$</b>。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>6.9.3 完整示例 2（两条关键路径，事件全为关键事件但活动未必全关键）</h3>
  <div class="prose">
<p>仍取 6 个事件 <code>0..5</code>，源点 0，汇点 5，8 项活动：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>活动</th><th>弧</th><th>持续 $d$</th><th>活动</th><th>弧</th><th>持续 $d$</th></tr></thead><tbody>
<tr><td>$a_1$</td><td>$0\to1$</td><td>3</td><td>$a_2$</td><td>$0\to2$</td><td>2</td></tr>
<tr><td>$a_3$</td><td>$1\to3$</td><td>2</td><td>$a_4$</td><td>$1\to4$</td><td>4</td></tr>
<tr><td>$a_5$</td><td>$2\to3$</td><td>4</td><td>$a_6$</td><td>$2\to4$</td><td>2</td></tr>
<tr><td>$a_7$</td><td>$3\to5$</td><td>3</td><td>$a_8$</td><td>$4\to5$</td><td>2</td></tr>
</tbody></table></div>
<p><b>第 1 步：正推 $ve$</b>（拓扑序 <code>0,1,2,3,4,5</code>）：</p>
<ul>
<li>$ve[0]=0$。</li>
<li>$ve[1]=ve[0]+3=3$；$ve[2]=ve[0]+2=2$。</li>
<li>$ve[3]=\max\{ve[1]+2,\ ve[2]+4\}=\max\{3+2=5,\ 2+4=6\}=\mathbf6$（经 2 更长）。</li>
<li>$ve[4]=\max\{ve[1]+4,\ ve[2]+2\}=\max\{3+4=7,\ 2+2=4\}=\mathbf7$（经 1 更长）。</li>
<li>$ve[5]=\max\{ve[3]+3,\ ve[4]+2\}=\max\{6+3=9,\ 7+2=9\}=\mathbf9$。</li>
</ul>
<div class="formula">$$
ve[0..5]=[0,3,2,6,7,9],\qquad \text{工期}=9.
$$</div>
<p><b>第 2 步：逆推 $vl$</b>：$vl[5]=9$。</p>
<ul>
<li>$vl[4]=vl[5]-2=9-2=7$。</li>
<li>$vl[3]=vl[5]-3=9-3=6$。</li>
<li>$vl[2]=\min\{vl[3]-4,\ vl[4]-2\}=\min\{6-4=2,\ 7-2=5\}=\mathbf2$。</li>
<li>$vl[1]=\min\{vl[3]-2,\ vl[4]-4\}=\min\{6-2=4,\ 7-4=3\}=\mathbf3$。</li>
<li>$vl[0]=\min\{vl[1]-3,\ vl[2]-2\}=\min\{3-3=0,\ 2-2=0\}=\mathbf0$。</li>
</ul>
<div class="formula">$$
vl[0..5]=[0,3,2,6,7,9].
$$</div>
<p>注意这里每个事件都有 $ve[v]=vl[v]$：所有事件都没有时间余量，但这<b>不代表所有活动都关键</b>，下一步见分晓。</p>
<p><b>第 3 步：活动表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>活动</th><th>弧 $j\to k$</th><th>$d$</th><th>$e=ve[j]$</th><th>$l=vl[k]-d$</th><th>余量 $l-e$</th><th class="c">关键？</th></tr></thead><tbody>
<tr><td>$a_1$</td><td>$0\to1$</td><td>3</td><td>0</td><td>$vl[1]-3=3-3=0$</td><td><b>0</b></td><td class="c"><b>是</b></td></tr>
<tr><td>$a_2$</td><td>$0\to2$</td><td>2</td><td>0</td><td>$vl[2]-2=2-2=0$</td><td><b>0</b></td><td class="c"><b>是</b></td></tr>
<tr><td>$a_3$</td><td>$1\to3$</td><td>2</td><td>$ve[1]=3$</td><td>$vl[3]-2=6-2=4$</td><td>1</td><td class="c">否</td></tr>
<tr><td>$a_4$</td><td>$1\to4$</td><td>4</td><td>3</td><td>$vl[4]-4=7-4=3$</td><td><b>0</b></td><td class="c"><b>是</b></td></tr>
<tr><td>$a_5$</td><td>$2\to3$</td><td>4</td><td>$ve[2]=2$</td><td>$vl[3]-4=6-4=2$</td><td><b>0</b></td><td class="c"><b>是</b></td></tr>
<tr><td>$a_6$</td><td>$2\to4$</td><td>2</td><td>2</td><td>$vl[4]-2=7-2=5$</td><td>3</td><td class="c">否</td></tr>
<tr><td>$a_7$</td><td>$3\to5$</td><td>3</td><td>$ve[3]=6$</td><td>$vl[5]-3=9-3=6$</td><td><b>0</b></td><td class="c"><b>是</b></td></tr>
<tr><td>$a_8$</td><td>$4\to5$</td><td>2</td><td>$ve[4]=7$</td><td>$vl[5]-2=9-2=7$</td><td><b>0</b></td><td class="c"><b>是</b></td></tr>
</tbody></table></div>
<p><b>结论</b>：关键活动为 $a_1,a_2,a_4,a_5,a_7,a_8$。从源点 0 沿关键活动走到汇点 5：</p>
<ul>
<li>分支 0→1（$a_1$）→4（$a_4$）→5（$a_8$）：路径 $0\to1\to4\to5$，长度 $3+4+2=9$；</li>
<li>分支 0→2（$a_2$）→3（$a_5$）→5（$a_7$）：路径 $0\to2\to3\to5$，长度 $2+4+3=9$。</li>
</ul>
<p>所以有<b>两条关键路径</b>：</p>
<div class="formula">$$
\boxed{0\xrightarrow{a_1}1\xrightarrow{a_4}4\xrightarrow{a_8}5},\qquad
\boxed{0\xrightarrow{a_2}2\xrightarrow{a_5}3\xrightarrow{a_7}5}.
$$</div>
<p>工程最短工期为 <b>9</b>。$a_3$ 的余量 1、$a_6$ 的余量 3，虽连接的两个事件都“关键”，活动本身仍不是关键活动——这是最容易误判的地方。</p>
  </div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>6.9.4 关键路径的考试结论与易错点</h3>
  <div class="prose">
<ul>
<li><b>求法流程</b>：拓扑排序 → 正序算 <code>ve</code>（取 max）→ 汇点 <code>vl=ve</code> 逆序算 <code>vl</code>（取 min）→ 对每条活动算 <code>e,l,余量</code> → 余量 0 为关键活动 → 从源到汇串出关键路径。</li>
<li>工期：整个工程至少需要的时间 $=ve[\text{汇点}]=$ 关键路径长度（最长路径）。</li>
<li><b>多条关键路径</b>：只缩短一条关键路径上的非公共活动，不能缩短总工期；必须缩短所有关键路径（或它们的公共部分），还要注意压缩后可能使原本非关键路径变成关键路径。延长任一关键活动会使总工期延长同样时长（因为它所在的关键路径变长，至少超过原工期）。</li>
<li>关键路径可能不唯一；关键活动构成的子图可能有分支（如示例 2），但每条关键路径长度都等于 $ve[\text{汇点}]$。</li>
<li>若图中某活动余量 $l-e&gt;0$，适当拖延不超过余量（且不与其他拖延叠加超过同一路径余量）不影响工期；若 $l-e&lt;0$ 说明计算错误或网络有负权/负环（AOE 活动时间非负）。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li><code>ve</code> 取 <b>max</b>（等待所有入活动完成，取最长）；<code>vl</code> 取 <b>min</b>（不能拖累任何后继，取最紧约束）。乘反是零分重灾区。</li>
<li><code>vl[汇点] = ve[汇点]</code>，不是 0；<code>e[i]</code> 用<b>弧尾</b>的 <code>ve</code>，<code>l[i]</code> 用<b>弧头</b>的 <code>vl</code> 减活动时间；别写成 <code>vl[弧尾]-d</code>。</li>
<li>事件 $ve=vl$ 不代表它所连的活动都关键（示例 2 的 $a_3,a_6$）；必须对每条活动单独算 $e,l$ 和余量。</li>
<li>关键路径是<b>最长</b>路径（决定工期），不是最短路径；求“最短工期”本质上求最长路径。</li>
<li>多条关键路径时只压缩一条不一定能缩短总工期；缩短后要重新计算，可能有新关键路径出现。</li>
<li>拓扑序不唯一不影响 <code>ve、vl</code> 的最终值（同一 DAG 各事件的最早/最迟时间是唯一的），但正推必须按拓扑序，逆推必须按逆拓扑序。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s6-10 图算法题眼对照、3 分钟速记与自测 ==================== */
  "s6-10": {
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>6.10 图算法题眼对照与选择</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>题目关键词/场景</th><th>首选算法或结论</th><th>复杂度/备注</th></tr></thead><tbody>
<tr><td>求单源最短路径，边权非负</td><td><b>Dijkstra</b></td><td>邻接矩阵+数组 $O(n^2)$；堆优化 $O((n+e)\log n)$</td></tr>
<tr><td>求所有顶点对之间的最短路径</td><td><b>Floyd</b></td><td>$O(n^3)$、$O(n^2)$；稠密图、代码短；也可每个源跑 Dijkstra</td></tr>
<tr><td>有负权边的单源最短路（无负环）</td><td><b>Bellman–Ford / SPFA</b></td><td>$O(ne)$；Dijkstra <b>不能</b>用于负权边</td></tr>
<tr><td>有负权边的所有点对最短路（无负环）</td><td><b>Floyd</b>（或每点 Bellman–Ford）</td><td>负环存在则最短路无定义，可检测 $A[i][i]&lt;0$</td></tr>
<tr><td>最小代价连通所有顶点/铺网线</td><td><b>Prim / Kruskal（MST）</b></td><td>稠密图 Prim $O(n^2)$；稀疏图 Kruskal $O(e\log e)$；MST 总权唯一、形态可能不同</td></tr>
<tr><td>有先后依赖、课程先修、任务调度能否完成</td><td><b>拓扑排序</b></td><td>AOV 网；$O(n+e)$；输出数 $&lt;n$ 说明有环</td></tr>
<tr><td>工期最短、关键活动、关键路径、AOE 网</td><td><b>关键路径</b></td><td>先正推 <code>ve</code>（max）再逆推 <code>vl</code>（min）；余量 0 是关键活动</td></tr>
<tr><td>无权图单源最少边数/最少步数/六度空间</td><td><b>BFS</b></td><td>按层扩展，首次到达即最少边数；队列</td></tr>
<tr><td>连通分量、可达性、判断连通/强连通</td><td><b>DFS 或 BFS</b></td><td>从每个未访问顶点启动；无向连通一次遍历即可，有向一次 DFS 只说明起点可达性</td></tr>
<tr><td>有向图是否有环</td><td><b>拓扑排序</b>（或 DFS 三色/回边）</td><td>拓扑输出数 $&lt;n$ 等价于有环</td></tr>
<tr><td>无向图是否有环 / 动态加边判环</td><td><b>并查集</b>（Kruskal 判环）或 DFS</td><td>加边两端已同集合则有环</td></tr>
<tr><td>图遍历用栈还是队列</td><td>DFS → 栈/递归；BFS → 队列</td><td>邻接矩阵 $O(n^2)$；邻接表 $O(n+e)$</td></tr>
<tr><td>稠密图 vs 稀疏图存储</td><td>稠密邻接矩阵 $O(n^2)$；稀疏邻接表/十字链表/邻接多重表 $O(n+e)$</td><td>有向图入出度用十字链表，无向图避免双存用邻接多重表</td></tr>
</tbody></table></div>
<p><b>一句话选算法</b>：</p>
<ul>
<li>“一个点到其余点” → Dijkstra（非负）；“所有点对” → Floyd；出现“负权” → 排除 Dijkstra。</li>
<li>“连通所有点、总代价最小” → MST（Prim/Kruskal）；“先后顺序/能否排完” → 拓扑；“工期/关键活动” → AOE 关键路径。</li>
<li>“最少步数/无权最短路” → BFS；“一条路走到底/连通性” → DFS。</li>
</ul>
<div class="formula"><p><b>补充说明（超纲但常作为选择题干扰）</b>：Bellman–Ford 每次对所有边做松弛共 $n-1$ 轮，可处理负权边并检测负环（第 $n$ 轮还能松弛说明有负环），时间 $O(ne)$；SPFA 是队列优化版，最坏仍 $O(ne)$。Floyd 也可处理负权边但同样不能有负环。若题目只要求“用本章算法”，单源非负选 Dijkstra，所有点对选 Floyd。</p></div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🎯</i>🎯 第 6 章 考前 3 分钟速记</h3>
  <div class="prose">
<ol>
<li>无向图 $\sum\deg=2e$；有向图 $\sum in=\sum out=e$；无向完全图 $\frac{n(n-1)}2$ 条边，有向完全图 $n(n-1)$ 条弧；非连通图最多 $K_{n-1}$+孤立点共 $\frac{(n-1)(n-2)}2$ 条边。</li>
<li>生成树：连通图含全部 $n$ 个顶点的极小连通子图，$n-1$ 条边；森林有 $n$ 点 $e$ 边则有 $n-e$ 棵树。</li>
<li>邻接矩阵空间 $O(n^2)$，无向对称，行和=无向度；有向行和=出度、列和=入度。邻接表空间无向 $O(n+2e)=O(n+e)$，有向 $O(n+e)$，不唯一，头插法倒序。</li>
<li>十字链表用于有向图（<code>firstin/firstout</code>、<code>tailvex/headvex/hlink/tlink</code>）；邻接多重表用于无向图（<code>mark,ivex,ilink,jvex,jlink,info</code>，每边只存一个结点）；空间均 $O(n+e)$。</li>
<li>DFS 用栈/递归，类似先序；BFS 用队列，类似层序。邻接矩阵两者都 $O(n^2)$，邻接表都 $O(n+e)$；辅助空间都 $O(n)$；visited 入队/访问前立即置 true。</li>
<li>Prim：加点法，<code>lowcost/adjvex</code>，每轮选最小 <code>lowcost</code> 加入 $U$ 再用新点松弛；数组实现 $O(n^2)$，适合稠密图。</li>
<li>Kruskal：边按权升序，并查集判环，<code>Find(u)!=Find(v)</code> 才选并合并；选满 $n-1$ 条结束；排序 $O(e\log e)$，适合稀疏图。</li>
<li>Dijkstra：单源非负权；<code>S、dist、path</code>；每轮选未确定中 <code>dist</code> 最小者入 $S$，用其出边松弛 <code>dist[u]+w&lt;dist[v]</code>；数组实现 $O(n^2)$；负权边不能用。</li>
<li>Floyd：所有点对，$A^{(k)}[i][j]=\min(A^{(k-1)}[i][j],A^{(k-1)}[i][k]+A^{(k-1)}[k][j])$；三重循环 $k$ 最外层，$O(n^3)$；支持负权边无负环，$A[i][i]&lt;0$ 检负环。</li>
<li>拓扑排序：反复取入度 0 顶点输出并删出边；用栈/队列均可结果不唯一；输出数 $&lt;n$ 说明有环。  <br><b>关键路径</b>：AOE 中 <code>ve</code> 正推取 max，<code>vl</code> 汇=ve 逆推取 min；活动 $e=ve[\text{尾}]$、$l=vl[\text{头}]-d$，余量 $l-e=0$ 为关键活动，关键路径长度=最短工期。</li>
</ol>
  </div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🧪</i>🧪 第 6 章 自测题（8 题，先遮答案做）</h3>
  <details class="ex"><summary>第 1 题（填空） ｜ (1) 一个非连通无向图共有 28 条边，则该图至少有 <code>____</code> 个顶点；(2) 具有 $n$ 个顶点的连通无向图，其生成树含 <code>____</code> 条边；(3) 若森林 $F$ 有 15 条边、25 个顶点，则 $F$ 包含 <code>____</code> 棵树。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><b>9；$n-1$；10</b>。 (1) 非连通最多边数 $\frac{(n-1)(n-2)}2\ge28$，$n=8$ 时 21 不够，$n=9$ 时 $\frac{8\times7}{2}=28$ 可行（$K_8$+孤立点）； (2) 生成树含全部 $n$ 个顶点、极小连通，边数固定 $n-1$（树边数=顶点数-1）； (3) 森林棵数 $=n-e=25-15=10$。</p>
  </div>
</details>
<details class="ex"><summary>第 2 题（遍历） ｜ 第 6.2.3 节无向图 $U$ 的邻接表（头插法结果）为：</summary>
  <div class="ex-body">
<p><code>L0: 2→1</code>，<code>L1: 3→2→0</code>，<code>L2: 4→1→0</code>，<code>L3: 4→1</code>，<code>L4: 3→2</code>。 从顶点 0 出发，写出在<b>该邻接表</b>上的 DFS 序列和 BFS 序列（按链表顺序访问）。</p>
<p><b>参考答案与解析：</b></p><p><b>DFS：<code>0, 2, 4, 3, 1</code>；BFS：<code>0, 2, 1, 4, 3</code></b>。 DFS 沿 L0 先 2，L2 先 4，L4 先 3，L3 下一个未访问 1；BFS 0 的邻接点按 L0 顺序访问 2、1 入队，再 2 带出 4，再 1 带出 3（按队列逐层）。注意若用邻接矩阵按编号升序则结果不同（DFS <code>0,1,2,4,3</code>，BFS <code>0,1,2,3,4</code>）。</p>
  </div>
</details>
<details class="ex"><summary>第 3 题（MST） ｜ 无向带权图有顶点 0~3，边 $(0,1,1),(0,2,4),(0,3,3),(1,2,2),(2,3,5)$。写出 Kruskal 选中的边（按权从小到大选）及 MST 总权值。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>排序边：$(0,1,1),(1,2,2),(0,3,3),(0,2,4),(2,3,5)$。依次选：</p>
<ul>
<li>$(0,1,1)$：0、1 不同集合，选；</li>
<li>$(1,2,2)$：2 与 $\{0,1\}$ 不同，选；</li>
<li>$(0,3,3)$：3 不同，选；此时已选 3 条边，4 个顶点全部连通，停止。  <br>选中的边：<b>$(0,1),(1,2),(0,3)$</b>，总权 $1+2+3=\mathbf6$。后两条 $(0,2,4),(2,3,5)$ 会成环，不选。</li>
</ul>
  </div>
</details>
<details class="ex"><summary>第 4 题（Dijkstra） ｜ 第 6.6.3 节 5 顶点有向网从源点 0 出发，求到顶点 4 的最短距离与路径；若把边 $2\to1$ 的权改成 $-5$，Dijkstra 还能否正确求最短路？应换什么算法？</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>最短距离 <b>10</b>，路径 <b>$0\to2\to1\to3\to4$</b>（$1+2+5+2=10$）。 简解：初始化 $dist=[0,4,1,\infty,\infty]$；选 2（1）松弛 1→3、3→9、4→11；选 1（3）松弛 3 到 8；选 3（8）松弛 4 到 10；选 4（10）结束。 若 $2\to1$ 权改为 $-5$：<b>不能用 Dijkstra</b>（出现负权边，已确定顶点可能还能被负边改进）；应改用 <b>Bellman–Ford 或 SPFA</b>（若无负环）。</p>
  </div>
</details>
<details class="ex"><summary>第 5 题（拓扑排序） ｜ DAG 的边为 $0\to1,0\to2,1\to4,2\to3,2\to4,3\to5,4\to5$。若用栈，0 出栈后按顺序先把 1、2 压栈，写出得到的拓扑序列；若算法结束时只输出了 3 个顶点就退出循环，说明什么？</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>拓扑序列 <b><code>0, 2, 3, 1, 4, 5</code></b>（按题意栈操作：0 出栈后压 1、2，栈顶 2 先出；2 使 3 入度变 0 压栈；3 出；1 出后使 4 入度变 0；4 出后使 5 入度变 0；最后 5）。 若只输出 3 个顶点，说明图中<b>存在有向环</b>，剩余顶点入度都不为 0，无法继续拓扑排序（不是图不连通，是 AOV 网有环导致死锁）。</p>
  </div>
</details>
<details class="ex"><summary>第 6 题（关键路径） ｜ AOE 网有事件 0~3、活动 $0\to1$ 持续 2，$0\to2$ 持续 3，$1\to3$ 持续 4，$2\to3$ 持续 2。求工程最短工期、关键路径，以及活动 $0\to2$ 的时间余量。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><b>最短工期 6</b>；关键路径 <b>$0\to1\to3$</b>（活动 $0\to1$ 与 $1\to3$）；活动 $0\to2$ 的时间余量 <b>1</b>。 简解：$ve[1]=2$，$ve[2]=3$，$ve[3]=\max(2+4=6,3+2=5)=6$；$vl[3]=6$，$vl[1]=6-4=2$，$vl[2]=6-2=4$，$vl[0]=\min(2-2=0,4-3=1)=0$。活动 $0\to2$：$e=ve[0]=0$，$l=vl[2]-3=4-3=1$，余量 $1-0=1$。</p>
  </div>
</details>
<details class="ex"><summary>第 7 题（算法选择） ｜ 填空：</summary>
  <div class="ex-body">
<p>(1) 求所有顶点对之间最短路，且图中有负权边但无负环，宜用 <code>____</code>； (2) 课程先修关系判断能否排出学习顺序，用 <code>____</code>； (3) 稠密带权连通图求最小生成树，数组实现宜用 <code>____</code>（复杂度 <code>____</code>）； (4) 单源最短路中含负权边，Dijkstra 是否可用？<code>____</code>，应改用 <code>____</code>。</p>
<p><b>参考答案与解析：</b></p><p>(1) <b>Floyd</b>；(2) <b>拓扑排序</b>；(3) <b>Prim</b>，复杂度 <b>$O(n^2)$</b>（稠密图；Kruskal 为 $O(e\log e)$，边多时不占优）；(4) <b>不可用</b>（Dijkstra 要求边权非负），应改用 <b>Bellman–Ford / SPFA</b>。</p>
  </div>
</details>
<details class="ex"><summary>第 8 题（代码/简答） ｜ (1) 完成 Kruskal 判环选边条件：<code>if (________________) mst[cnt++] = edges[i];</code></summary>
  <div class="ex-body">
<p>(2) 拓扑排序中若最终输出顶点数 <code>count &lt; G.vexnum</code>，说明有向图 <code>________</code>；若要求判断无向图加边是否成环，并查集应检查 <code>________</code>。</p>
<p><b>参考答案与解析：</b></p><p>(1) <code>Union(parent, rank, u, v)</code> 为真，或等价写 <code>Find(parent, u) != Find(parent, v)</code>（两端不在同一连通分量，加入不成环）； (2) 存在<b>有向环（回路）</b>；无向图并查集检查加入边 $(u,v)$ 时 <code>Find(u) == Find(v)</code>（相同集合则会成环，不能加入；不同集合才合并）。</p>
  </div>
</details>
</section>`
  }
});
