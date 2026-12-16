/* ============================================================
   data/ch5.js — 第 5 章 树和二叉树
   由 scripts/ds-build/build-chapters.py 自动生成，请勿手改
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {
  /* ==================== s5-1 树的基本概念与术语 ==================== */
  "s5-1": {
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>第 5 章 考频雷达与本章导读</h3>
  <div class="prose">
<p>树和二叉树是历年大题的高频章节：<b>遍历序列、由序列还原二叉树、哈夫曼树/WPL、树与二叉树转换</b>几乎每年都出现（2016 春考了遍历序列、AOE、树转二叉树；2018–2019 考了先序+中序还原二叉树并转森林、Prim；2019–2020、2020–2021 都考了哈夫曼树与编码、遍历还原）。先把题眼表记熟：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>看到题眼</th><th>立刻调用</th></tr></thead><tbody>
<tr><td>给结点度分布求叶子数/结点总数</td><td>$n_0=n_2+1$（二叉树）；一般树 $n_0=1+\sum_{i\ge2}(i-1)n_i$</td></tr>
<tr><td>完全二叉树第 $i$ 个结点的孩子/双亲</td><td>1 起始：左 $2i$、右 $2i+1$、父 $\lfloor i/2\rfloor$；0 起始：左 $2i+1$、右 $2i+2$、父 $\lfloor(i-1)/2\rfloor$</td></tr>
<tr><td>求叶子数、高度、结点数、复制/交换树</td><td>递归：空树返回 0/NULL；否则“左+右+根”拆成子问题</td></tr>
<tr><td>给前序+中序，或后序+中序</td><td>前序/后序<b>定根</b>，中序<b>用根的位置切左右子树</b>，递归</td></tr>
<tr><td>只给前序+后序</td><td>不唯一（无法判断单孩子是左还是右）；只有满二叉树才可唯一</td></tr>
<tr><td>遍历不用递归</td><td>栈：先序“根左右”、中序“一路向左入栈”、后序可双栈；层次用队列</td></tr>
<tr><td>线索二叉树</td><td>空指针变前驱/后继线索；<code>ltag=1</code> 指前驱，<code>rtag=1</code> 指后继；中序线索最常考</td></tr>
<tr><td>普通树/森林转二叉树</td><td><b>左孩子右兄弟</b>；树先根=二叉树先序，树后根/森林中序=二叉树中序</td></tr>
<tr><td>哈夫曼树/最短编码/带权路径长 WPL</td><td>每次从森林中选<b>两个权值最小</b>的根合并，新根权=两者之和；WPL=权×路径长之和=所有新建内部结点权值之和</td></tr>
<tr><td>二叉排序树</td><td>左&lt;根&lt;右，中序有序；详见第 7 章</td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>5.1.1 树的定义与直觉</h3>
  <div class="prose">
<p>树是 $n\ge0$ 个结点的有限集。若 $n=0$ 称为空树；若非空，则：</p>
<ol>
<li>有且仅有一个根结点；</li>
<li>除根外，其余结点可分为 $m&gt;0$ 个互不相交的有限集 $T_1,\ldots,T_m$，每个集合本身又是一棵树，称为根的子树。</li>
</ol>
<p>直觉：<b>树是“一对多”的层次结构</b>。根在最上面，一个结点可以有很多孩子；而每个非根结点<b>有且只有一个双亲</b>。这与线性表“一对一”不同，与图“多对多”也不同。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.1.2 必背术语（只考选择/填空中的精确含义）</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>术语</th><th>含义</th><th>易混点</th></tr></thead><tbody>
<tr><td>根（root）</td><td>唯一没有双亲的结点</td><td>根没有前驱</td></tr>
<tr><td>叶子/终端结点</td><td>度为 0 的结点（没有孩子）</td><td>空树没有叶子</td></tr>
<tr><td>分支/内部结点</td><td>度不为 0 的结点</td><td>根也可能是分支结点</td></tr>
<tr><td>结点的度</td><td>该结点拥有的<b>子树/孩子个数</b></td><td>不是“层数”</td></tr>
<tr><td>树的度</td><td>树中所有结点度的<b>最大值</b></td><td>树的度是最大度，不是度之和</td></tr>
<tr><td>孩子/双亲</td><td>结点子树的根是其孩子，该结点是双亲</td><td>每个非根恰有一个双亲</td></tr>
<tr><td>兄弟</td><td>同一双亲的孩子</td><td>堂兄弟是双亲同层但非同一双亲</td></tr>
<tr><td>祖先/子孙</td><td>从根到某结点路径上的所有结点都是其祖先；其子树中任一点是子孙</td><td>自身一般不计入真祖先/真子孙</td></tr>
<tr><td>层次</td><td>根为第 1 层，孩子为第 2 层，依此类推</td><td>根层=1</td></tr>
<tr><td>树的深度/高度</td><td>所有结点中最大的层数</td><td>空树深度 0；只有根深度 1</td></tr>
<tr><td>有序树/无序树</td><td>子树从左到右有次序不能交换 / 可交换</td><td>二叉树是有序树</td></tr>
<tr><td>森林</td><td>$m\ge0$ 棵互不相交的树的集合</td><td>删去树根就得到森林</td></tr>
</tbody></table></div>
<p><b>路径</b>：从根到某结点经过的结点序列；路径长度通常指路径上的边数（有的题指结点数，按题意）。结点的层次减 1 = 根到该结点的路径边数。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.1.3 度与结点数的关系（大题常用）</h3>
  <div class="prose">
<p>设度为 $i$ 的结点有 $n_i$ 个，树中共 $n=\sum_i n_i$ 个结点。树的总结点数比边数多 1，而每个度为 $i$ 的结点向下连出 $i$ 条边，所以边数 $e=n-1=\sum_i i\,n_i$。两式相减：</p>
<div class="formula">$$
n-\sum_i i n_i=1\ \Longrightarrow\ n_0=\sum_{i\ge2}(i-1)n_i+1=1+n_2+2n_3+3n_4+\cdots
$$</div>
<p><b>例（2019–2020 真题）</b>：一棵度为 4 的树中，度为 4 的结点 20 个，度为 3 的结点 10 个，度为 2 的结点 1 个，度为 1 的结点 10 个，求叶子数 $n_0$。</p>
<p>代入：</p>
<div class="formula">$$
n_0=1+1\cdot n_2+2\cdot n_3+3\cdot n_4
=1+1\times1+2\times10+3\times20
=1+1+20+60=\mathbf{82}.
$$</div>
<p>核对：总结点数 $n=n_0+n_1+n_2+n_3+n_4=82+10+1+10+20=123$；度数之和 $4\times20+3\times10+2\times1+1\times10=80+30+2+10=122=n-1$ ✔。选项 B（82）。</p>
  </div>
</section>`
  },
  /* ==================== s5-2 二叉树定义、性质与存储结构 ==================== */
  "s5-2": {
    codes: {
      c1: { name: "bitnode.c", src: String.raw`typedef char TElemType;
typedef struct BiTNode {
    TElemType data;                  // 数据域
    struct BiTNode *lchild, *rchild; // 左、右孩子指针（没有孩子时为 NULL）
} BiTNode, *BiTree;` },
      c2: { name: "tritnode.c", src: String.raw`typedef struct TriTNode {
    TElemType data;
    struct TriTNode *lchild, *parent, *rchild; // 左右孩子 + 双亲指针
} TriTNode, *TriTree;` },
      c3: { name: "createbitree.c", src: String.raw`// 输入如 "ABD##E##CF###"（按先序递归创建）
void CreateBiTree(BiTree &T) {
    char ch;
    cin >> ch;                       // 读入下一个字符
    if (ch == '#') {                 // '#' 表示空树
        T = NULL;                    // 当前子树为空
    } else {
        T = new BiTNode;             // 申请根结点
        T->data = ch;                // 根的数据
        CreateBiTree(T->lchild);     // 递归创建左子树
        CreateBiTree(T->rchild);     // 递归创建右子树
    }
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.2.1 定义、五种基本形态与特殊二叉树</h3>
  <div class="prose">
<p>二叉树是 $n\ge0$ 个结点的有限集：或为空树；或由一个根和两棵互不相交的、分别称为左子树和右子树的二叉树组成。<b>二叉树是有序树</b>，左、右子树不能互换。注意：二叉树<b>不是</b>一般树的特殊情形（一般树可以有 1 个孩子而不分左右，二叉树即便只有 1 个孩子也要区分是在左边还是右边；二叉树结点的度 $\le2$ 但位置有左右次序）。</p>
<p>3 个结点的二叉树有 <b>5 种</b>形态（根+左、根+右、根+左+右、根-左-左链、根-右-右链，其中左右位置不同算不同）；3 个结点的普通树只有 <b>2 种</b>形态（链状、根带两孩子，孩子不区分左右）。</p>
<ul>
<li><b>满二叉树</b>：深度为 $k$ 且恰有 $2^k-1$ 个结点的二叉树（每一层都满）。</li>
<li><b>完全二叉树</b>：深度为 $k$、有 $n$ 个结点，且每个结点都与深度为 $k$ 的满二叉树中编号 $1\sim n$ 的结点一一对应。直觉：<b>前 $k-1$ 层全满，最后一层结点从左到右连续填，中间不能有空缺</b>。</li>
</ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.2.2 二叉树五个性质（必须会推导）</h3>
  <div class="prose">
<p><b>性质 1</b>：第 $i$ 层至多有 $2^{i-1}$ 个结点（$i\ge1$）。 推导：第 1 层只有根，$2^0=1$；第 2 层最多 $2$ 个；每个结点最多 2 个孩子，第 $i$ 层最多是上一层 2 倍，故 $2^{i-1}$。第 $i$ 层至少有 1 个结点（只要树高够）。</p>
<p><b>性质 2</b>：深度为 $h$ 的二叉树至多有 $2^h-1$ 个结点。 推导：各层最多相加 $1+2+4+\cdots+2^{h-1}=2^h-1$；深度为 $h$ 至少有 $h$ 个结点。</p>
<p><b>性质 3（最高频）</b>：任何非空二叉树，若度为 2 的结点数 $n_2$，叶子数 $n_0$，则</p>
<div class="formula">$$
\boxed{n_0=n_2+1.}
$$</div>
<p>推导：结点总数 $n=n_0+n_1+n_2$；总边数 $n-1=n_1+2n_2$。两式相减： $n-(n-1)=(n_0+n_1+n_2)-(n_1+2n_2)=n_0-n_2=1$，所以 $n_0=n_2+1$。</p>
<div class="formula"><p><b>例</b>：一棵二叉树有 50 个叶子，总结点数最少是多少？ 由 $n_2=n_0-1=49$，每个非叶结点都有 2 个孩子时（没有度为 1 的结点）总结点最少：$n=n_0+n_2=50+49=99$，即 $2n_0-1$（这也是满二叉树/哈夫曼树条件）。答案 99。若问“最多”则其余全为度 1 结点，可任意多，但有限高度时另有算法。</p></div>
<p><b>性质 4</b>：具有 $n$ 个结点的完全二叉树深度为</p>
<div class="formula">$$
\boxed{h=\lfloor\log_2 n\rfloor+1=\lceil\log_2(n+1)\rceil.}
$$</div>
<p>推导：深度为 $h$ 的完全二叉树，前 $h-1$ 层满共有 $2^{h-1}-1$ 个，最后一层至少有 1 个、至多有 $2^{h-1}$ 个，所以</p>
<div class="formula">$$
2^{h-1}\le n\le 2^h-1\quad\Longrightarrow\quad h-1\le\log_2 n&lt;h,
$$</div>
<p>故整数 $h=\lfloor\log_2 n\rfloor+1$。</p>
<p><b>完全二叉树的叶子/度为 1/度为 2 结点数公式</b>：完全二叉树中只有一个孩子的结点最多一个，即 $n_1\in\{0,1\}$。由 $n=n_0+n_1+n_2$ 和 $n_0=n_2+1$ 得 $n=2n_2+n_1+1$。</p>
<ul>
<li>$n$ 为偶数 ⇒ $n_1=1,\ n_2=\frac n2-1,\ n_0=\frac n2$；</li>
<li>$n$ 为奇数 ⇒ $n_1=0,\ n_2=\frac{n-1}{2},\ n_0=\frac{n+1}{2}$。</li>
</ul>
<p>合并为 $n_0=\lfloor\frac{n+1}{2}\rfloor=\lceil\frac n2\rceil$。例：$n=5000$（偶数）⇒ 叶子 $n_0=2500$；$n=700$ ⇒ 叶子 350；$n=63$ ⇒ 叶子 $(63+1)/2=32$。</p>
<p><b>高频变形</b>：</p>
<ul>
<li>高度为 8 的完全二叉树<b>至少</b>有多少叶子？高度为 8 的完全二叉树最少结点数是前 7 层满 + 第 8 层 1 个，$n_{\min}=2^7-1+1=128$（偶数），叶子 $=128/2=\mathbf{64}$。</li>
<li>高度为 6 的完全二叉树<b>至多</b>有多少叶子？结点最多为满二叉树 $2^6-1=63$（奇数），叶子 $=(63+1)/2=\mathbf{32}$。</li>
<li>12 个结点的完全二叉树，$n_0=6$，$n_2=5$，$n_1=1$ ✔。</li>
<li>100 个结点的完全二叉树，最后一个非叶结点编号是 $\lfloor100/2\rfloor=50$，所以编号 60 的结点没有孩子，度为 0。</li>
</ul>
<p><b>性质 5（完全二叉树编号关系）</b>：对 $n$ 个结点的完全二叉树按层从上到下、每层从左到右编号 <code>1..n</code>：</p>
<ul>
<li>结点 $i$ 的左孩子编号为 $2i$（若 $2i\le n$），右孩子编号为 $2i+1$（若 $2i+1\le n$）；</li>
<li>结点 $i$ 的双亲编号为 $\lfloor i/2\rfloor$（$i&gt;1$）；</li>
<li>编号 $1\sim\lfloor n/2\rfloor$ 为分支结点，编号 $\lfloor n/2\rfloor+1\sim n$ 为叶子结点。</li>
</ul>
<p><b>推导</b>：按层看，第 $i$ 个结点前面有 $i-1$ 个结点；第 1 个孩子是第 $2i$ 个结点，因为每个前面的结点贡献 2 个孩子位置；第 2 个孩子是 $2i+1$。反过来解 $2i\le k\le2i+1$ 得父 $\lfloor k/2\rfloor$。</p>
<p><b>0 起始编号换算</b>（C 数组常用，结点存 <code>T[0..n-1]</code>）：令 1 起始编号 $i_1=i_0+1$，代入 $2i_1$ 得左孩子编号 $2(i_0+1)$（1 起始），换成 0 起始为 $2i_0+1$；右孩子 $2i_0+2$；双亲 $\lfloor(i_0-1)/2\rfloor$。例如 $i_0=0$ 左孩子 1、右孩子 2；$i_0=1$ 双亲 0。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.2.3 二叉树的存储结构</h3>
  <div class="prose">
<p><b>（1）顺序存储</b>：按完全二叉树的层序编号，把结点依次存入一维数组（1 起始 <code>T[1..n]</code>）。不存在的结点位置留空（记 <code>^</code> 或特殊值）。</p>
<ul>
<li>完全二叉树/满二叉树：数组几乎不浪费，且可由编号直接算孩子和双亲。</li>
<li>一般二叉树（尤其右斜树）：必须补空位才能保持编号关系，$k$ 层单链可能要占 $2^k-1$ 个槽位，空间浪费极大。所以顺序存储<b>适合完全二叉树</b>，不能一概说“二叉树都适合顺序存”。</li>
</ul>
<p><b>（2）二叉链表</b>：每个结点存数据、左孩子指针、右孩子指针。</p>
<div class="code-slot" data-code="c1"></div>
<p><b>空指针域个数推导</b>：$n$ 个结点共有 $2n$ 个指针域；除根外每个结点恰被一个双亲指针指向，共有 $n-1$ 个非空指针，所以空指针域 $=2n-(n-1)=\mathbf{n+1}$。这些空指针正好可以用来做线索（5.5 节）。$n=15$ 时空链域 $=16$。</p>
<p><b>（3）三叉链表</b>：在二叉链表基础上增加一个 <code>parent</code> 双亲指针，方便向上找双亲，空间换操作方便。</p>
<div class="code-slot" data-code="c2"></div>
<p><b>按先序序列（带 <code>#</code> 表示空树）建二叉链表</b>：</p>
<div class="code-slot" data-code="c3"></div>
  </div>
</section>`
  },
  /* ==================== s5-3 二叉树遍历：递归、非递归栈与层次遍历 ==================== */
  "s5-3": {
    codes: {
      c1: { name: "preorder.c", src: String.raw`// 先序遍历 DLR：根 → 左 → 右
void PreOrder(BiTree T) {
    if (T == NULL) return;           // 空树：递归出口，直接返回
    visit(T);                        // 访问根结点（如输出 T->data）
    PreOrder(T->lchild);             // 递归遍历左子树
    PreOrder(T->rchild);             // 递归遍历右子树
}

// 中序遍历 LDR：左 → 根 → 右
void InOrder(BiTree T) {
    if (T == NULL) return;           // 空树返回
    InOrder(T->lchild);              // 先递归遍历左子树
    visit(T);                        // 再访问根结点
    InOrder(T->rchild);              // 最后递归遍历右子树
}

// 后序遍历 LRD：左 → 右 → 根
void PostOrder(BiTree T) {
    if (T == NULL) return;           // 空树返回
    PostOrder(T->lchild);            // 先左子树
    PostOrder(T->rchild);            // 再右子树
    visit(T);                        // 最后访问根
}` },
      c2: { name: "preorder_nonrec.c", src: String.raw`void PreOrder_NonRec(BiTree T) {
    BiTNode *p;
    InitStack(S);                    // 初始化空栈
    if (T != NULL) Push(S, T);       // 根非空才入栈
    while (!StackEmpty(S)) {         // 栈不空说明还有未访问分支
        Pop(S, p);                   // 弹出当前应访问的结点
        visit(p);                    // 访问它
        if (p->rchild != NULL) Push(S, p->rchild); // 右孩子先入栈（后访问）
        if (p->lchild != NULL) Push(S, p->lchild); // 左孩子后入栈（先弹出访问）
    }
}` },
      c3: { name: "inorder_nonrec.c", src: String.raw`void InOrder_NonRec(BiTree T) {
    BiTNode *p = T;                  // p 指向当前待处理结点
    InitStack(S);                    // 初始化栈
    while (p != NULL || !StackEmpty(S)) { // 当前子树未空或栈中还有祖先待访问
        while (p != NULL) {          // 一路向左，把沿途结点都压栈
            Push(S, p);              // 保存祖先，回头访问根
            p = p->lchild;           // 继续往左走
        }
        if (!StackEmpty(S)) {        // 左边走到头，检查栈
            Pop(S, p);               // 弹出“最左下的祖先”
            visit(p);                // 此时左子树已访问完，访问根
            p = p->rchild;           // 转向右子树继续中序
        }
    }
}` },
      c4: { name: "postorder_nonrec.c", src: String.raw`void PostOrder_NonRec(BiTree T) {
    BiTNode *p;
    InitStack(S1); InitStack(S2);    // 两个辅助栈
    if (T != NULL) Push(S1, T);      // 根进入 S1
    while (!StackEmpty(S1)) {
        Pop(S1, p);                  // 从 S1 拿出一个结点
        Push(S2, p);                 // 立刻压入 S2（S2 收集“根-右-左”序列）
        if (p->lchild != NULL) Push(S1, p->lchild); // 先压左，后弹出晚
        if (p->rchild != NULL) Push(S1, p->rchild); // 后压右，先弹出
    }
    while (!StackEmpty(S2)) {        // 逆序弹出 S2
        Pop(S2, p);
        visit(p);                    // 得到“左-右-根”后序
    }
}` },
      c5: { name: "levelorder.c", src: String.raw`void LevelOrder(BiTree T) {
    BiTNode *p;
    InitQueue(Q);                    // 初始化空队列
    if (T != NULL) EnQueue(Q, T);    // 根入队
    while (!QueueEmpty(Q)) {         // 队列不空
        DeQueue(Q, p);               // 队头出队
        visit(p);                    // 访问该结点
        if (p->lchild != NULL) EnQueue(Q, p->lchild); // 左孩子先入队
        if (p->rchild != NULL) EnQueue(Q, p->rchild); // 右孩子后入队
    }
}` }
    },
    html: String.raw`<section class="mod" data-k="ref">
  <h3 class="mt"><i>🎯</i>5.3.1 四种遍历的定义与口诀</h3>
  <div class="prose">
<p>遍历（周游）是按某条搜索路线访问每个结点恰好一次。若限定先左后右，按访问根的时机分三种：</p>
<ul>
<li><b>前序/先序遍历（DLR）</b>：先访问根 D，再前序遍历左子树 L，再前序遍历右子树 R。</li>
<li><b>中序遍历（LDR）</b>：先中序遍历左子树 L，再访问根 D，再中序遍历右子树 R。</li>
<li><b>后序遍历（LRD）</b>：先后序遍历左子树 L，再后序遍历右子树 R，最后访问根 D。</li>
<li><b>层序遍历</b>：从根开始按层从上到下、同一层从左到右依次访问（借助队列）。</li>
</ul>
<p>口诀：<b>前序“根左右”，中序“左根右”，后序“左右根”；层序“按层从左到右”</b>。</p>
<p><b>贯穿本章的示例二叉树 $T_0$</b>（后面栈变化、线索化、遍历应用都复用它）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">          A
        /   \
       B     C
      / \     \
     D   E     F
        /
       G</pre>
<p>它的四种序列（务必先自己遮住右边默写一遍）：</p>
<ul>
<li>先序 <code>A B D E G C F</code></li>
<li>中序 <code>D B G E A C F</code></li>
<li>后序 <code>D G E B F C A</code></li>
<li>层序 <code>A B C D E F G</code></li>
</ul>
<p><b>递归执行直觉</b>：三种递归算法访问路径完全一样，每个结点从进入递归到返回会经过 3 次——第 1 次经过时访问得到先序，第 2 次经过时访问得到中序，第 3 次经过时访问得到后序。所以三种序列本质是“同一递归路线，输出时机不同”。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.3.2 三种递归遍历代码（带注释）</h3>
  <div class="prose">
<div class="code-slot" data-code="c1"></div>
<p>时间复杂度都是 $O(n)$（每个结点访问一次）；递归栈最大深度等于树高 $h$，空间复杂度 $O(h)$，最坏（单链）$O(n)$。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.3.3 非递归遍历：栈代码 + 逐操作栈变化表</h3>
  <div class="prose">
<p>非递归遍历的核心是<b>用栈保存“访问到某个结点时，还需回头处理的分支”</b>。</p>
<h4>（1）先序非递归（根左右）</h4>
<p>思路：根先访问；为了先左后右，入栈时<b>先压右孩子，再压左孩子</b>，这样左孩子会在栈顶先弹出。</p>
<div class="code-slot" data-code="c2"></div>
<p><b>$T_0$ 的栈变化表</b>（栈写为“底→顶”，顶在右边）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>操作步</th><th>具体操作</th><th>栈（底→顶）</th><th>输出序列</th></tr></thead><tbody>
<tr><td>0</td><td>初始化</td><td><code>[]</code></td><td>空</td></tr>
<tr><td>1</td><td>根 <code>A</code> 入栈</td><td><code>[A]</code></td><td>空</td></tr>
<tr><td>2</td><td>弹出 <code>A</code> 并访问；先压右 <code>C</code>，再压左 <code>B</code></td><td><code>[C, B]</code></td><td><code>A</code></td></tr>
<tr><td>3</td><td>弹出 <code>B</code> 并访问；先压右 <code>E</code>，再压左 <code>D</code></td><td><code>[C, E, D]</code></td><td><code>A B</code></td></tr>
<tr><td>4</td><td>弹出 <code>D</code> 并访问；<code>D</code> 无孩子，不入栈</td><td><code>[C, E]</code></td><td><code>A B D</code></td></tr>
<tr><td>5</td><td>弹出 <code>E</code> 并访问；先压右（空），再压左 <code>G</code></td><td><code>[C, G]</code></td><td><code>A B D E</code></td></tr>
<tr><td>6</td><td>弹出 <code>G</code> 并访问；无孩子</td><td><code>[C]</code></td><td><code>A B D E G</code></td></tr>
<tr><td>7</td><td>弹出 <code>C</code> 并访问；右孩子 <code>F</code> 入栈</td><td><code>[F]</code></td><td><code>A B D E G C</code></td></tr>
<tr><td>8</td><td>弹出 <code>F</code> 并访问；无孩子</td><td><code>[]</code></td><td><code>A B D E G C F</code></td></tr>
</tbody></table></div>
<p>栈空结束，先序序列 <code>A B D E G C F</code>。</p>
<h4>（2）中序非递归（左根右）</h4>
<p>思路：从当前结点出发，<b>能往左就一直压栈并往左走</b>；走不动（<code>p==NULL</code>）就弹栈访问，然后转向弹出结点的右子树。</p>
<div class="code-slot" data-code="c3"></div>
<p><b>$T_0$ 的中序栈变化表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步</th><th>操作（当前指针/弹栈访问）</th><th>栈（底→顶）</th><th>下一步指针</th><th>输出序列</th></tr></thead><tbody>
<tr><td>0</td><td><code>p=A</code>，初始化</td><td><code>[]</code></td><td><code>A</code></td><td>空</td></tr>
<tr><td>1</td><td>压 <code>A</code>，向左</td><td><code>[A]</code></td><td><code>B</code></td><td>空</td></tr>
<tr><td>2</td><td>压 <code>B</code>，向左</td><td><code>[A, B]</code></td><td><code>D</code></td><td>空</td></tr>
<tr><td>3</td><td>压 <code>D</code>，向左</td><td><code>[A, B, D]</code></td><td><code>NULL</code></td><td>空</td></tr>
<tr><td>4</td><td>左空，弹 <code>D</code> 访问，转 <code>D-&gt;rchild</code></td><td><code>[A, B]</code></td><td><code>NULL</code></td><td><code>D</code></td></tr>
<tr><td>5</td><td>栈顶 <code>B</code> 弹出访问，转 <code>B-&gt;rchild=E</code></td><td><code>[A]</code></td><td><code>E</code></td><td><code>D B</code></td></tr>
<tr><td>6</td><td>压 <code>E</code>，向左到 <code>G</code>；压 <code>G</code>，向左</td><td><code>[A, E, G]</code></td><td><code>NULL</code></td><td><code>D B</code></td></tr>
<tr><td>7</td><td>弹 <code>G</code> 访问，转 <code>G-&gt;rchild</code></td><td><code>[A, E]</code></td><td><code>NULL</code></td><td><code>D B G</code></td></tr>
<tr><td>8</td><td>弹 <code>E</code> 访问，转 <code>E-&gt;rchild</code></td><td><code>[A]</code></td><td><code>NULL</code></td><td><code>D B G E</code></td></tr>
<tr><td>9</td><td>弹 <code>A</code> 访问，转 <code>A-&gt;rchild=C</code></td><td><code>[]</code></td><td><code>C</code></td><td><code>D B G E A</code></td></tr>
<tr><td>10</td><td>压 <code>C</code>，向左为空</td><td><code>[C]</code></td><td><code>NULL</code></td><td><code>D B G E A</code></td></tr>
<tr><td>11</td><td>弹 <code>C</code> 访问，转 <code>C-&gt;rchild=F</code></td><td><code>[]</code></td><td><code>F</code></td><td><code>D B G E A C</code></td></tr>
<tr><td>12</td><td>压 <code>F</code>，向左为空</td><td><code>[F]</code></td><td><code>NULL</code></td><td>同上</td></tr>
<tr><td>13</td><td>弹 <code>F</code> 访问，转右空；栈空且 <code>p=NULL</code> 结束</td><td><code>[]</code></td><td><code>NULL</code></td><td><code>D B G E A C F</code></td></tr>
</tbody></table></div>
<h4>（3）后序非递归（左右根）——双栈法</h4>
<p>思路：设置两个栈 <code>S1</code>、<code>S2</code>。<code>S1</code> 做类似先序的“根→右→左”处理（弹出根后先压左、再压右，这样右先出），每个弹出的结点立即压入 <code>S2</code>；最后把 <code>S2</code> 从栈顶到栈底依次弹出，正好是“左→右→根”。也可用单栈+记录上次访问指针实现，这里双栈法最不容易写错。</p>
<div class="code-slot" data-code="c4"></div>
<p><b>$T_0$ 的后序双栈变化表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步</th><th>操作</th><th><code>S1</code>（底→顶）</th><th><code>S2</code>（底→顶）</th><th>说明</th></tr></thead><tbody>
<tr><td>0</td><td>初始化，压 <code>A</code> 入 <code>S1</code></td><td><code>[A]</code></td><td><code>[]</code></td><td>—</td></tr>
<tr><td>1</td><td>弹出 <code>A</code> 压 <code>S2</code>；压左 <code>B</code>、压右 <code>C</code> 入 <code>S1</code></td><td><code>[B, C]</code></td><td><code>[A]</code></td><td><code>C</code> 将在下一步先出</td></tr>
<tr><td>2</td><td>弹出 <code>C</code> 压 <code>S2</code>；压右 <code>F</code> 入 <code>S1</code></td><td><code>[B, F]</code></td><td><code>[A, C]</code></td><td><code>C</code> 无左</td></tr>
<tr><td>3</td><td>弹出 <code>F</code> 压 <code>S2</code>；无孩子</td><td><code>[B]</code></td><td><code>[A, C, F]</code></td><td>—</td></tr>
<tr><td>4</td><td>弹出 <code>B</code> 压 <code>S2</code>；压左 <code>D</code>、右 <code>E</code> 入 <code>S1</code></td><td><code>[D, E]</code></td><td><code>[A, C, F, B]</code></td><td><code>E</code> 先出</td></tr>
<tr><td>5</td><td>弹出 <code>E</code> 压 <code>S2</code>；压左 <code>G</code> 入 <code>S1</code></td><td><code>[D, G]</code></td><td><code>[A, C, F, B, E]</code></td><td><code>E</code> 无右</td></tr>
<tr><td>6</td><td>弹出 <code>G</code> 压 <code>S2</code>；无孩子</td><td><code>[D]</code></td><td><code>[A, C, F, B, E, G]</code></td><td>—</td></tr>
<tr><td>7</td><td>弹出 <code>D</code> 压 <code>S2</code>；无孩子</td><td><code>[]</code></td><td><code>[A, C, F, B, E, G, D]</code></td><td><code>S1</code> 空</td></tr>
<tr><td>8</td><td>依次弹出 <code>S2</code>（顶是 <code>D</code>）输出</td><td><code>[]</code></td><td>逐渐空</td><td><code>D G E B F C A</code></td></tr>
</tbody></table></div>
<p>核对：后序为 <code>D G E B F C A</code>，与定义一致。</p>
<div class="formula"><p>也可用 <code>S2</code> 中先压入的是“根-右-左”，最后逆序输出；<b>不要在代码里直接把 <code>S2</code> 从底到顶输出</b>，那会变成 <code>A C F B E G D</code>。</p></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.3.4 层序遍历：队列实现</h3>
  <div class="prose">
<p>思路：根入队；只要队列非空，队头结点出队并访问，然后把它<b>非空的左孩子、右孩子依次入队</b>（先左后右）。</p>
<div class="code-slot" data-code="c5"></div>
<p><b>$T_0$ 的队列变化表</b>（队头在左）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步</th><th>出队访问</th><th>入队（左后右）</th><th>访问后队列</th><th>输出</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>根 <code>A</code></td><td><code>[A]</code></td><td>空</td></tr>
<tr><td>1</td><td><code>A</code></td><td><code>B, C</code></td><td><code>[B, C]</code></td><td><code>A</code></td></tr>
<tr><td>2</td><td><code>B</code></td><td><code>D, E</code></td><td><code>[C, D, E]</code></td><td><code>A B</code></td></tr>
<tr><td>3</td><td><code>C</code></td><td><code>F</code></td><td><code>[D, E, F]</code></td><td><code>A B C</code></td></tr>
<tr><td>4</td><td><code>D</code></td><td>无</td><td><code>[E, F]</code></td><td><code>A B C D</code></td></tr>
<tr><td>5</td><td><code>E</code></td><td><code>G</code></td><td><code>[F, G]</code></td><td><code>A B C D E</code></td></tr>
<tr><td>6</td><td><code>F</code></td><td>无</td><td><code>[G]</code></td><td><code>A B C D E F</code></td></tr>
<tr><td>7</td><td><code>G</code></td><td>无</td><td><code>[]</code></td><td><code>A B C D E F G</code></td></tr>
</tbody></table></div>
<p>时间复杂度 $O(n)$，队列最多同时存一层/相邻层结点，空间 $O(n)$（最坏）。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>先序非递归入栈顺序是“<b>先右后左</b>”；若先压左再压右，出栈会先右后左，得到“根右左”。</li>
<li>中序非递归弹出访问后，一定要转向 <code>p=p-&gt;rchild</code>，不能又回到左子树。</li>
<li>后序双栈法中 <code>S1</code> 压栈是“先左后右”，<code>S2</code> 收集的是“根-右-左”，最终弹出逆序才是“左-右-根”；若用单栈写法，必须记录上一次访问的结点判断右子树是否已处理。</li>
<li>层序遍历借助的是<b>队列（先进先出）</b>，不是栈；DFS 深度优先遍历才借助栈/递归。</li>
<li>递归算法空间复杂度：平均/平衡树 $O(\log n)$，最坏单链 $O(n)$，不要一概写 $O(1)$。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s5-4 由遍历序列还原二叉树 ==================== */
  "s5-4": {
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.4.1 三条结论先背熟</h3>
  <div class="prose">
<ol>
<li><b>前序 + 中序</b>（各结点值互不相同）可唯一确定一棵二叉树。</li>
<li><b>后序 + 中序</b>可唯一确定一棵二叉树。</li>
<li><b>前序 + 后序不能唯一确定二叉树</b>（只有满二叉树时才能唯一确定）。</li>
<li>层次序列 + 中序也可唯一确定（了解，考得少）。</li>
</ol>
<p>原因一句话：<b>前序/后序负责“找根”，中序负责“用根的位置切出左、右子树”</b>。前序和后序都只能告诉你根是谁，却不能区分只有一个孩子时它在左还是右，所以前+后不唯一。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.4.2 通用分割模板（下标闭区间）</h3>
  <div class="prose">
<p><b>模板 A：前序 <code>pre[pl..pr]</code> + 中序 <code>in[il..ir]</code></b></p>
<ol>
<li>前序区间第一个元素 <code>pre[pl]</code> 就是当前子树根 <code>root</code>。</li>
<li>在中序区间 <code>in[il..ir]</code> 中找到 <code>root</code> 的位置 $k$。</li>
<li>左子树结点数 $L=k-il$，右子树结点数 $R=ir-k$。</li>
<li>左子树：前序 <code>pre[pl+1..pl+L]</code>，中序 <code>in[il..k-1]</code>；右子树：前序 <code>pre[pl+L+1..pr]</code>，中序 <code>in[k+1..ir]</code>。</li>
<li>对左右区间分别递归，区间为空时返回 <code>NULL</code>。</li>
</ol>
<p><b>模板 B：后序 <code>post[pl..pr]</code> + 中序 <code>in[il..ir]</code></b></p>
<ol>
<li>后序区间最后一个元素 <code>post[pr]</code> 是根 <code>root</code>。</li>
<li>在中序中找到 <code>root</code> 位置 $k$。</li>
<li>$L=k-il$，$R=ir-k$。</li>
<li>左子树：后序 <code>post[pl..pl+L-1]</code>，中序 <code>in[il..k-1]</code>；右子树：后序 <code>post[pl+L..pr-1]</code>，中序 <code>in[k+1..ir]</code>。</li>
<li>递归左右。</li>
</ol>
<div class="mnemonic"><p><b>口诀</b>：<b>前序取头、后序取尾、中序找根分左右；左子树长度由中序根左边元素个数决定。</b></p></div>
<p>手写分割时建议画一个三列表：<code>当前子问题 | 当前先序/后序区间 | 当前中序区间 | 根 | 左长 L | 左子问题 | 右子问题</code>，每层填一行，绝不出错。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.4.3 例 1：前序 + 中序（题库高频）</h3>
  <div class="prose">
<p>已知先序 <code>ABDECF</code>，中序 <code>DBEAFC</code>，求后序并画树。</p>
<p><b>逐步分割</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>子问题</th><th>先序区间</th><th>中序区间</th><th>根（先序首）</th><th>根在中序位置</th><th>左长 $L$</th><th>左子树</th><th>右子树</th></tr></thead><tbody>
<tr><td>整棵树</td><td><code>ABDECF</code></td><td><code>DBEAFC</code></td><td><code>A</code></td><td><code>DBE</code> / <b>A</b> / <code>FC</code>（第 4 位）</td><td>3</td><td>先 <code>BDE</code>，中 <code>DBE</code></td><td>先 <code>CF</code>，中 <code>FC</code></td></tr>
<tr><td>A 的左子树</td><td><code>BDE</code></td><td><code>DBE</code></td><td><code>B</code></td><td><code>D</code> / <b>B</b> / <code>E</code>（第 2 位）</td><td>1</td><td>先 <code>D</code>，中 <code>D</code> → 叶子 <code>D</code></td><td>先 <code>E</code>，中 <code>E</code> → 叶子 <code>E</code></td></tr>
<tr><td>A 的右子树</td><td><code>CF</code></td><td><code>FC</code></td><td><code>C</code></td><td><code>F</code> / <b>C</b>（第 2 位）</td><td>1</td><td>先 <code>F</code>，中 <code>F</code> → 叶子 <code>F</code></td><td>空</td></tr>
</tbody></table></div>
<p>画树（B 有左右孩子 D、E；C 只有左孩子 F）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">          A
        /   \
       B     C
      / \   /
     D   E F</pre>
<ul>
<li>后序（左→右→根）：D E B → F C → A，后序序列 <b><code>DEBFCA</code></b>。</li>
<li>层序：A B C D E F。</li>
</ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.4.4 例 2：中序 + 后序（PPT 原例）</h3>
  <div class="prose">
<p>已知中序 <code>BDCEAFHG</code>，后序 <code>DECBHGFA</code>，还原二叉树并求先序。</p>
<p><b>逐步分割</b>（根从后序<b>末尾</b>取）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>子问题</th><th>后序区间</th><th>中序区间</th><th>根（后序尾）</th><th>中序切分</th><th>左长 $L$</th><th>左子树（后/中）</th><th>右子树（后/中）</th></tr></thead><tbody>
<tr><td>整棵树</td><td><code>DECBHGFA</code></td><td><code>BDCEAFHG</code></td><td><code>A</code></td><td><code>BDCE</code> / <b>A</b> / <code>FHG</code></td><td>4</td><td>后 <code>DECB</code> / 中 <code>BDCE</code></td><td>后 <code>HGF</code> / 中 <code>FHG</code></td></tr>
<tr><td>A 的左子树</td><td><code>DECB</code></td><td><code>BDCE</code></td><td><code>B</code></td><td>（空）/ <b>B</b> / <code>DCE</code></td><td>0</td><td>空</td><td>后 <code>DEC</code> / 中 <code>DCE</code></td></tr>
<tr><td>B 的右子树</td><td><code>DEC</code></td><td><code>DCE</code></td><td><code>C</code></td><td><code>D</code> / <b>C</b> / <code>E</code></td><td>1</td><td>后 <code>D</code> / 中 <code>D</code> → <code>D</code></td><td>后 <code>E</code> / 中 <code>E</code> → <code>E</code></td></tr>
<tr><td>A 的右子树</td><td><code>HGF</code></td><td><code>FHG</code></td><td><code>F</code></td><td>（空）/ <b>F</b> / <code>HG</code></td><td>0</td><td>空</td><td>后 <code>HG</code> / 中 <code>HG</code></td></tr>
<tr><td>F 的右子树</td><td><code>HG</code></td><td><code>HG</code></td><td><code>G</code></td><td><code>H</code> / <b>G</b></td><td>1</td><td>后 <code>H</code> / 中 <code>H</code> → <code>H</code></td><td>空</td></tr>
</tbody></table></div>
<p>画树：A 左孩子 B，B 的右孩子 C，C 左 D 右 E；A 右孩子 F，F 右孩子 G，G 左孩子 H。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">          A
        /   \
       B     F
        \     \
         C     G
        / \   /
       D   E H</pre>
<ul>
<li>先序：A →（B C D E）→（F G H）= <b><code>ABCDEFGH</code></b>。</li>
<li>核对中序：B D C E A F H G ✔；后序：D E C B H G F A ✔。</li>
</ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.4.5 例 3：2018–2019 真题风格（先序 + 中序，再转树/森林）</h3>
  <div class="prose">
<p>已知先序 <code>ABDFCEGH</code>，中序 <code>BFDAGEHC</code>，要求画二叉树并转成对应的树或森林。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>子问题</th><th>先序</th><th>中序</th><th>根</th><th>中序切分</th><th>左长 $L$</th><th>左子树（先/中）</th><th>右子树（先/中）</th></tr></thead><tbody>
<tr><td>整棵树</td><td><code>ABDFCEGH</code></td><td><code>BFDAGEHC</code></td><td><code>A</code></td><td><code>BFD</code> / <b>A</b> / <code>GEHC</code></td><td>3</td><td>先 <code>BDF</code> / 中 <code>BFD</code></td><td>先 <code>CEGH</code> / 中 <code>GEHC</code></td></tr>
<tr><td>左子树</td><td><code>BDF</code></td><td><code>BFD</code></td><td><code>B</code></td><td>（空）/ <b>B</b> / <code>FD</code></td><td>0</td><td>空</td><td>先 <code>DF</code> / 中 <code>FD</code></td></tr>
<tr><td>B 的右子树</td><td><code>DF</code></td><td><code>FD</code></td><td><code>D</code></td><td><code>F</code> / <b>D</b></td><td>1</td><td>先 <code>F</code> / 中 <code>F</code> → <code>F</code></td><td>空</td></tr>
<tr><td>右子树</td><td><code>CEGH</code></td><td><code>GEHC</code></td><td><code>C</code></td><td><code>GEH</code> / <b>C</b></td><td>3</td><td>先 <code>EGH</code> / 中 <code>GEH</code></td><td>空</td></tr>
<tr><td>C 的左子树</td><td><code>EGH</code></td><td><code>GEH</code></td><td><code>E</code></td><td><code>G</code> / <b>E</b> / <code>H</code></td><td>1</td><td>先 <code>G</code> / 中 <code>G</code> → <code>G</code></td><td>先 <code>H</code> / 中 <code>H</code> → <code>H</code></td></tr>
</tbody></table></div>
<p>二叉树如下（B 只有右孩子 D，D 只有左孩子 F；C 只有左孩子 E，E 左 G 右 H）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">           A
         /   \
        B     C
         \   /
         D  E
        /  / \
       F  G   H</pre>
<ul>
<li>核对先序：A B D F C E G H ✔；中序：B F D A G E H C ✔。</li>
<li>该二叉树根 A 的右指针指向 C，所以按“左孩子右兄弟”逆转换时，A 和 C 会成为森林中两棵树的根（详见 5.6 节）；若题目要求转成树或森林，必须先观察根是否有右子树：根右空则对应一棵树，根右非空则对应森林。</li>
</ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.4.6 为什么前序 + 后序不唯一？</h3>
  <div class="prose">
<p>取最简反例：先序 <code>ABC</code>，后序 <code>CBA</code>。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">      树 T1                     树 T2
        A                        A
       /                        /
      B                        B
     /                          \
    C                            C</pre>
<ul>
<li>$T_1$：A 左孩子 B，B 左孩子 C。先序 A B C，后序 C B A。</li>
<li>$T_2$：A 左孩子 B，B 右孩子 C。先序 A B C，后序 C B A。</li>
</ul>
<p>两者先序、后序完全相同，却不是同一棵树。原因：<b>根 A 只有一个孩子 B，前序和后序都无法判断 B 是左孩子还是右孩子；同理 B 只有一个孩子 C 时也无法判断左右。</b> 当且仅当树是满二叉树（每个非叶结点都有两个非空孩子）时，前序+后序才能唯一确定。考试若问“哪两种遍历可唯一确定”，答“前序+中序”或“后序+中序”，不要答前序+后序。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>后序定根看<b>最后</b>一个字符，前序定根看<b>第一个</b>字符；后续递归时后序右子树的区间是 <code>post[pl+L..pr-1]</code>（把最后的根去掉再切）。</li>
<li>中序切分必须用<b>根在中序中的位置</b>，不是前序位置；切出的左长 $L$ 用于切前序/后序。</li>
<li>空左子树（$L=0$）不要漏掉；不要默认树一定“饱满”。</li>
<li>若序列中有重复字符，唯一性不成立（题目一般声明互不相同）；画完务必用已知两种序列逐个核对一遍。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s5-5 线索二叉树 ==================== */
  "s5-5": {
    codes: {
      c1: { name: "bithrnode.c", src: String.raw`typedef enum { Link = 0, Thread = 1 } PointerTag; // Link: 指针指向孩子；Thread: 指针是线索
typedef struct BiThrNode {
    TElemType data;                  // 数据域
    struct BiThrNode *lchild, *rchild; // 左、右指针域（可能指向孩子，也可能是线索）
    PointerTag ltag, rtag;           // 标志域：0 表示孩子，1 表示线索
} BiThrNode, *BiThrTree;` },
      c2: { name: "inthreading.c", src: String.raw`BiThrTree pre = NULL;                // 全局变量：记录中序序列中当前结点的前驱

void InThreading(BiThrTree p) {
    if (p == NULL) return;           // 空子树直接返回
    InThreading(p->lchild);          // 先递归线索化左子树
    if (p->lchild == NULL) {         // 当前结点没有左孩子
        p->ltag = Thread;            // 左标志改为线索
        p->lchild = pre;             // 左指针指向前驱（最左结点的 pre 为 NULL）
    } else {
        p->ltag = Link;              // 有左孩子，左指针仍是孩子
    }
    if (pre != NULL && pre->rchild == NULL) { // 前驱没有右孩子
        pre->rtag = Thread;          // 给前驱的右标志改为线索
        pre->rchild = p;             // 前驱的右指针指向当前结点（后继）
    }
    pre = p;                         // 当前结点成为下一个结点的前驱
    InThreading(p->rchild);          // 再递归线索化右子树
}
// 调用后还需收尾：if (pre != NULL) { pre->rtag = Thread; pre->rchild = NULL; }
// 并在建树时把每个结点的 ltag、rtag 初始化为 Link(0)。` },
      c3: { name: "s5_5_code3.c", src: String.raw`BiThrTree InPrev(BiThrTree p) {
    if (p->ltag == Thread)           // 左标志是线索：lchild 直接就是前驱
        return p->lchild;
    BiThrTree q = p->lchild;         // 否则有左子树，前驱在左子树中
    while (q != NULL && q->rtag == Link) // 一路向右找左子树的最右结点
        q = q->rchild;
    return q;                        // 该最右结点不能再往右走（rtag=Thread）即为前驱
}` },
      c4: { name: "s5_5_code4.c", src: String.raw`BiThrTree InNext(BiThrTree p) {
    if (p->rtag == Thread)           // 右标志是线索：rchild 直接就是后继
        return p->rchild;
    BiThrTree q = p->rchild;         // 否则有右子树，后继在右子树中
    while (q != NULL && q->ltag == Link) // 一路向左找右子树的最左结点
        q = q->lchild;
    return q;                        // 最左结点（ltag=Thread）即为后继
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.5.1 为什么要线索化</h3>
  <div class="prose">
<p>$n$ 个结点的二叉链表有 $n+1$ 个空指针域，白白浪费；同时普通二叉树只能从父到子，想找某结点在中序序列中的<b>直接前驱/直接后继</b>必须从根重新遍历。线索化就是：<b>利用这些空指针域存放遍历次序下的前驱或后继指针（称为线索）</b>，为了区分“存的是孩子还是线索”，每个结点增加两个标志位 <code>ltag</code>、<code>rtag</code>。</p>
<p>结点结构：</p>
<div class="code-slot" data-code="c1"></div>
<div class="tb-wrap"><table class="tb"><thead><tr><th>标志</th><th>值为 0（Link）</th><th>值为 1（Thread）</th></tr></thead><tbody>
<tr><td><code>ltag</code></td><td><code>lchild</code> 指向左孩子</td><td><code>lchild</code> 指向该结点在相应遍历次序下的<b>直接前驱</b></td></tr>
<tr><td><code>rtag</code></td><td><code>rchild</code> 指向右孩子</td><td><code>rchild</code> 指向该结点在相应遍历次序下的<b>直接后继</b></td></tr>
</tbody></table></div>
<p>按线索对应的遍历次序可分为先序线索二叉树、中序线索二叉树、后序线索二叉树；<b>考试 95% 考中序线索化</b>。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.5.2 中序线索化算法（<code>pre</code> 指针）</h3>
  <div class="prose">
<p>中序递归遍历时，访问结点的顺序是“左→根→右”。用全局指针 <code>pre</code> 记录<b>刚刚访问过的上一个结点</b>（当前结点的中序前驱）：</p>
<div class="code-slot" data-code="c2"></div>
<div class="formula"><p>更完整的教材实现会加一个头结点，让最左结点的前驱线索和最右结点的后继线索都指向头结点，形成循环线索链表；考试手算时用 <code>^</code> 表示空即可，尾结点 <code>rchild=NULL</code>。</p></div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>5.5.3 对 $T_0$ 中序线索化：逐步写 + 最终表</h3>
  <div class="prose">
<p>$T_0$ 的中序序列是：</p>
<div class="formula">$$
\boxed{D\to B\to G\to E\to A\to C\to F}
$$</div>
<p>依次看每个结点在原树中是否有左/右孩子，以及它在序列中的前驱/后继：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>访问次序</th><th>当前结点 <code>p</code>（中序）</th><th>左孩子情况与 <code>ltag/lchild</code></th><th>前驱 <code>pre</code> 的右孩子情况与 <code>rtag/rchild</code>（给前驱填后继）</th><th>更新 <code>pre</code></th></tr></thead><tbody>
<tr><td>1</td><td><code>D</code></td><td>无左孩子 ⇒ <code>ltag[D]=1</code>，<code>lchild[D]=NULL</code>（前驱为空 <code>^</code>）</td><td><code>pre</code> 为空，暂不填后继</td><td><code>pre=D</code></td></tr>
<tr><td>2</td><td><code>B</code></td><td>有左孩子 <code>D</code> ⇒ <code>ltag[B]=0</code></td><td><code>pre=D</code> 无右孩子 ⇒ <code>rtag[D]=1</code>，<code>rchild[D]=B</code>（D 的后继 B）</td><td><code>pre=B</code></td></tr>
<tr><td>3</td><td><code>G</code></td><td>无左孩子 ⇒ <code>ltag[G]=1</code>，<code>lchild[G]=B</code>（前驱 B）</td><td><code>pre=B</code> 有右孩子 <code>E</code>，不改 B 的右指针（<code>rtag[B]=0</code>）</td><td><code>pre=G</code></td></tr>
<tr><td>4</td><td><code>E</code></td><td>有左孩子 <code>G</code> ⇒ <code>ltag[E]=0</code></td><td><code>pre=G</code> 无右孩子 ⇒ <code>rtag[G]=1</code>，<code>rchild[G]=E</code>（前驱 G 的后继 E）</td><td><code>pre=E</code></td></tr>
<tr><td>5</td><td><code>A</code></td><td>有左孩子 <code>B</code> ⇒ <code>ltag[A]=0</code></td><td><code>pre=E</code> 无右孩子 ⇒ <code>rtag[E]=1</code>，<code>rchild[E]=A</code>（E 的后继 A）</td><td><code>pre=A</code></td></tr>
<tr><td>6</td><td><code>C</code></td><td>无左孩子 ⇒ <code>ltag[C]=1</code>，<code>lchild[C]=A</code>（前驱 A）</td><td><code>pre=A</code> 有右孩子 <code>C</code>，不改 A（<code>rtag[A]=0</code>）</td><td><code>pre=C</code></td></tr>
<tr><td>7</td><td><code>F</code></td><td>无左孩子 ⇒ <code>ltag[F]=1</code>，<code>lchild[F]=C</code>（前驱 C）</td><td><code>pre=C</code> 有右孩子 <code>F</code>，不改 C（<code>rtag[C]=0</code>）</td><td><code>pre=F</code></td></tr>
<tr><td>收尾</td><td>—</td><td>—</td><td><code>pre=F</code> 无右孩子 ⇒ <code>rtag[F]=1</code>，<code>rchild[F]=NULL</code>（后继空 <code>^</code>）</td><td>结束</td></tr>
</tbody></table></div>
<p><b>最终各结点的左右指针与标志</b>（把表抄成“线索树存储图”即可）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>结点</th><th><code>lchild</code></th><th><code>ltag</code></th><th><code>rchild</code></th><th><code>rtag</code></th><th>说明</th></tr></thead><tbody>
<tr><td>D</td><td><code>NULL</code>（<code>^</code>）</td><td>1</td><td><code>B</code></td><td>1</td><td>左指针空（最左）；右指针⇒后继 B</td></tr>
<tr><td>B</td><td><code>D</code>（真左孩子）</td><td>0</td><td><code>E</code>（真右孩子）</td><td>0</td><td>左右都是孩子，无线索</td></tr>
<tr><td>G</td><td><code>B</code></td><td>1</td><td><code>E</code></td><td>1</td><td>左⇒前驱 B；右⇒后继 E</td></tr>
<tr><td>E</td><td><code>G</code>（真左孩子）</td><td>0</td><td><code>A</code></td><td>1</td><td>左是孩子；右⇒后继 A</td></tr>
<tr><td>A</td><td><code>B</code>（真左孩子）</td><td>0</td><td><code>C</code>（真右孩子）</td><td>0</td><td>左右都是孩子</td></tr>
<tr><td>C</td><td><code>A</code></td><td>1</td><td><code>F</code>（真右孩子）</td><td>0</td><td>左⇒前驱 A；右是孩子</td></tr>
<tr><td>F</td><td><code>C</code></td><td>1</td><td><code>NULL</code>（<code>^</code>）</td><td>1</td><td>左⇒前驱 C；右空（最右）</td></tr>
</tbody></table></div>
<p><b>用文字画出线索指向</b>（实线为原树孩子，<code>⇢</code> 为线索）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">            A (ltag=0,rtag=0)
          /                    \
     B (0,0)                  C (ltag=1, rtag=0)
     /      \                    \          ⇢ lchild[C]=A （前驱）
  D(1,1)   E (0,1)               F (1,1)
   ⇢          /                 ⇢ lchild[F]=C（前驱）
 rchild[D]=B G(1,1)
             ⇢ lchild[G]=B（前驱）
             ⇢ rchild[G]=E（后继）   rchild[E]=A（后继）</pre>
<p>整理成纯线索关系列表（考前检查用）：</p>
<ul>
<li>前驱线索 <code>ltag=1</code>：<code>D.lchild=^</code>（无前驱），<code>G.lchild=B</code>，<code>C.lchild=A</code>，<code>F.lchild=C</code>。</li>
<li>后继线索 <code>rtag=1</code>：<code>D.rchild=B</code>，<code>G.rchild=E</code>，<code>E.rchild=A</code>，<code>F.rchild=^</code>（无后继）。</li>
<li>其余 <code>ltag=0</code> 的结点（B、E、A）保留真实左孩子；<code>rtag=0</code> 的结点（B、A、C）保留真实右孩子。</li>
</ul>
<div class="formula"><p>检查技巧：把中序序列 <code>D B G E A C F</code> 写成一排，对每个结点：</p>
<ul>
<li>若它<b>没有左孩子</b>，左边相邻的结点就是它的前驱（最左没有前驱，画 <code>^</code>）；</li>
<li>若它<b>没有右孩子</b>，右边相邻的结点就是它的后继（最右没有后继，画 <code>^</code>）。</li>
</ul>
<p>这就是手算中序线索最快的核对方法。注意“有左孩子”的结点不能画前驱线索，即使它在序列中有前驱；“没有左孩子”的结点才把左指针改成前驱。</p></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.5.4 在线索树中找前驱、后继（中序）</h3>
  <div class="prose">
<p><b>找中序前驱 <code>InPrev(p)</code></b>：</p>
<div class="code-slot" data-code="c3"></div>
<p><b>找中序后继 <code>InNext(p)</code></b>：</p>
<div class="code-slot" data-code="c4"></div>
<p><b>用 $T_0$ 验证（背这两句话：有线索直接走，没线索去子树找最右/最左）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>求什么</th><th>判断</th><th>走法</th><th>结果</th></tr></thead><tbody>
<tr><td><code>InNext(D)</code></td><td><code>rtag[D]=1</code></td><td>直接取 <code>rchild[D]</code></td><td><code>B</code></td></tr>
<tr><td><code>InPrev(B)</code></td><td><code>ltag[B]=0</code> 有左子树</td><td>左子树根 <code>D</code>，<code>D.rtag=1</code> 不再右走</td><td><code>D</code></td></tr>
<tr><td><code>InNext(B)</code></td><td><code>rtag[B]=0</code> 有右子树</td><td>右子树根 <code>E</code> → 沿左孩子到 <code>G</code>（<code>G.ltag=1</code> 停止）</td><td><code>G</code></td></tr>
<tr><td><code>InPrev(A)</code></td><td><code>ltag[A]=0</code> 有左子树</td><td>左子树根 <code>B</code> → 沿右孩子 <code>E</code>（<code>E.rtag=1</code> 停止）</td><td><code>E</code></td></tr>
<tr><td><code>InNext(C)</code></td><td><code>rtag[C]=0</code> 有右子树</td><td>右子树根 <code>F</code>，<code>F.ltag=1</code> 停止</td><td><code>F</code></td></tr>
<tr><td><code>InPrev(C)</code></td><td><code>ltag[C]=1</code></td><td>直接取 <code>lchild[C]</code></td><td><code>A</code></td></tr>
<tr><td><code>InPrev(F)</code></td><td><code>ltag[F]=1</code></td><td>直接取 <code>lchild[F]</code></td><td><code>C</code></td></tr>
</tbody></table></div>
<p><b>中序线索树遍历</b>：找到中序第一个结点（从根一路向左到 <code>ltag=1</code> 的最左结点），然后不断 <code>p=InNext(p)</code>，直到 <code>p</code> 的后继为空/头结点，时间 $O(n)$、额外空间 $O(1)$。这比递归遍历省栈空间。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>标志位方向容易反：<b><code>ltag=1</code> 指前驱，<code>rtag=1</code> 指后继</b>；<code>=0</code> 才指向真实孩子（按教材/PPT 定义）。</li>
<li>先序线索、后序线索中“前驱/后继”按对应遍历序列定义，不是中序；且后序线索找前驱/后继通常需要知道双亲，考试手算几乎只考中序线索。</li>
<li>$n$ 个结点的二叉链表有 $n+1$ 个空指针域，全部改为线索（含首尾两个指向空/头结点的线索）共有 $n+1$ 条线索；不要把空孩子指针还当 0 条。</li>
<li>线索树中 <code>lchild/rchild</code> 为 <code>NULL</code> 只可能出现在没有前驱/后继的端点（若加头结点则都指向头结点），中间结点的空指针都已经存了线索。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s5-6 树、森林与二叉树的转换及遍历对应 ==================== */
  "s5-6": {
    codes: {
      c1: { name: "csnode.c", src: String.raw`typedef struct CSNode {
    ElemType data;                        // 结点数据
    struct CSNode *firstchild, *nextsibling; // 指向第一个孩子、下一个右兄弟
} CSNode, *CSTree;` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.6.1 树的存储：孩子兄弟表示法</h3>
  <div class="prose">
<p>树最常用的链式存储是<b>孩子兄弟表示法（二叉链表表示）</b>，每个结点两个指针：</p>
<div class="code-slot" data-code="c1"></div>
<ul>
<li><code>firstchild</code>：指向该结点的<b>第一个（最左边）孩子</b>；</li>
<li><code>nextsibling</code>：指向该结点的<b>下一个兄弟</b>。</li>
</ul>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>5.6.2 树 → 二叉树（左孩子右兄弟）逐步</h3>
  <div class="prose">
<p>转换口诀：<b>“左指针存第一个孩子，右指针存下一个兄弟”</b>；加线、去线、旋转三步：</p>
<ol>
<li><b>加线</b>：在所有相邻的兄弟结点之间连一条水平线（同一双亲的相邻孩子）。</li>
<li><b>去线</b>：对每个结点，只保留它与<b>第一个孩子</b>之间的连线，删去它与其余孩子的连线。</li>
<li><b>旋转并整理</b>：以根为轴顺时针旋转约 $45^\circ$，原来“第一个孩子”的边变成左孩子指针，原来“兄弟”的水平边变成右孩子指针。</li>
</ol>
<p><b>示例树 $T$</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">             A
          /  |  \
         B   C   D
        / \      |
       E   F     G
           |
           H</pre>
<p>兄弟关系：<code>A</code> 的孩子 B、C、D 互为兄弟；<code>B</code> 的孩子 E、F 互为兄弟；<code>F</code> 的孩子只有 H；<code>D</code> 的孩子只有 G。</p>
<p><b>第 1 步：加兄弟线</b>（B-C-D、E-F；H、G 没有兄弟）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">             A
          /  |  \
         B---C---D
        / \      |
       E---F     G
           |
           H</pre>
<p><b>第 2 步：去线</b>——每个结点只留最左孩子边：A 只留 A-B；B 只留 B-E；F 只留 F-H；D 只留 D-G；去掉 A-C、A-D、B-F。</p>
<p><b>第 3 步：按“左孩子右兄弟”整理成二叉树</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>结点</th><th><code>firstchild</code>（左孩子）</th><th><code>nextsibling</code>（右孩子）</th></tr></thead><tbody>
<tr><td>A</td><td>B（第一个孩子）</td><td>空（根无兄弟）</td></tr>
<tr><td>B</td><td>E（第一个孩子）</td><td>C（下一个兄弟）</td></tr>
<tr><td>C</td><td>空（无孩子）</td><td>D（下一个兄弟）</td></tr>
<tr><td>D</td><td>G（第一个孩子）</td><td>空</td></tr>
<tr><td>E</td><td>空</td><td>F（下一个兄弟）</td></tr>
<tr><td>F</td><td>H（第一个孩子）</td><td>空（F 是 B 最后一个孩子）</td></tr>
<tr><td>G</td><td>空</td><td>空</td></tr>
<tr><td>H</td><td>空</td><td>空</td></tr>
</tbody></table></div>
<p>对应的二叉树（左分支为第一个孩子，右分支为兄弟）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">             A
            /
           B
          / \
         E   C
          \   \
           F   D
          /   /
         H   G</pre>
<p>核对：从二叉树根 A 一路沿<b>左孩子</b>走可找到原树最左边的深层路径 A-B-E；沿<b>右孩子</b>走是同一层兄弟 B-C-D、E-F。转换得到的二叉树是<b>唯一</b>的（因为树有序、孩子兄弟关系确定）。</p>
<p><b>反过来：二叉树 → 树/森林</b>：若二叉树根没有右孩子，它对应一棵树；若根有右孩子，则沿根的右链拆开，每一段对应一棵树，构成森林。具体还原：每个结点的左孩子仍是它的第一个孩子；每个结点的右孩子变成它的“下一个兄弟”；再把这种二叉结构展开成一般树。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.6.3 森林 → 二叉树</h3>
  <div class="prose">
<p>森林是若干棵互不相交的树。转换规则：</p>
<ol>
<li>先把森林中每一棵树分别按“左孩子右兄弟”转成二叉树；</li>
<li>从第一棵二叉树开始，<b>后一棵树的根作为前一棵树根的右孩子</b>依次连起来（因为各树根彼此视为兄弟）。</li>
</ol>
<p><b>示例森林 $F$</b>（三棵树）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">T1:       A          T2:     D         T3:     F
         / \                /                  |
        B   C              E                   G</pre>
<ul>
<li>T1 转成二叉树：A 左孩子 B，B 的右孩子 C（B 与 C 是兄弟），A 右空。</li>
<li>T2 转成二叉树：D 左孩子 E。</li>
<li>T3 转成二叉树：F 左孩子 G。</li>
<li>连森林：A 的右孩子置为 D；D 的右孩子置为 F。</li>
</ul>
<p>最终二叉树：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">             A
           /   \
          B     D
           \   / \
            C E   F
                 /
                G</pre>
<p>核对：</p>
<ul>
<li>先序：A B C D E F G = 森林先序（T1 A B C，T2 D E，T3 F G）。</li>
<li>二叉树的中序：B C A E D G F；森林后序（T1 B C A，T2 E D，T3 G F）= B C A E D G F ✔。</li>
</ul>
<p><b>2019–2020 真题填空</b>：若森林 $F$ 有 3 棵树，结点数分别为 $M_1,M_2,M_3$，转换成的二叉树根结点的<b>右子树</b>上有多少个结点？答案：$M_2+M_3$。因为 T2、T3 的根成为 A 的右链，A 右孩子 D 的整棵子树包含 T2 和 T3 的全部结点；A 本身是根（对应 T1 根），不包含在“根的右子树”里。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.6.4 树、森林遍历与二叉树遍历的对应关系</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>树/森林的遍历</th><th>定义直觉</th><th>对应二叉树的遍历</th></tr></thead><tbody>
<tr><td>树的先根遍历</td><td>先访问根，再从左到右先根遍历每棵子树</td><td><b>先序遍历</b></td></tr>
<tr><td>树的后根遍历</td><td>从左到右后根遍历每棵子树，最后访问根</td><td><b>中序遍历</b></td></tr>
<tr><td>森林的先序遍历</td><td>依次对森林中每棵树先根遍历</td><td><b>先序遍历</b></td></tr>
<tr><td>森林的后序（有的书叫中序）遍历</td><td>依次对森林中每棵树后根遍历</td><td><b>中序遍历</b></td></tr>
</tbody></table></div>
<p>例子验证：$T$ 的先根遍历：A，然后 B（E，F（H）），C，D（G） ⇒ <code>A B E F H C D G</code>；对应二叉树先序也是 <code>A B E F H C D G</code>。 $T$ 的后根遍历：B 的子树 E、F（H）→ F 的后根 H,F，E → <code>E H F B</code>，C，D 的 G → <code>G D</code>，最后 A ⇒ <code>E H F B C G D A</code>；对应二叉树中序：E H F B C G D A ✔。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>转换时“左孩子右兄弟”：<b>右指针永远不是原树的孩子</b>，而是兄弟；不要把原树的孩子 B 的右孩子 C 误认为 C 是 B 的孩子。</li>
<li>森林转二叉树时，各树根之间是兄弟关系，所以第二棵树的根接在第一棵树根的<b>右指针</b>上。</li>
<li>对应关系别弄反：树/森林的先序 ↔ 二叉树先序；树的后根/森林的中序（后序）↔ 二叉树<b>中序</b>，不是后序。</li>
<li>二叉树根有右子树 ⇒ 它对应的是森林而不是一棵树（除非题目把森林当树的特例）。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s5-7 哈夫曼树与哈夫曼编码 ==================== */
  "s5-7": {
    codes: {
      c1: { name: "select.c", src: String.raw`typedef struct {
    int weight;                      // 结点权值
    int parent, lchild, rchild;      // 双亲、左孩子、右孩子下标，0 表示无
} HTNode, *HuffmanTree;
typedef char **HuffmanCode;          // 动态分配编码表：HC[1..n] 为各字符编码串

// 在 HT[1..range] 中选 parent==0 且权值最小的两个结点，下标存入 s1、s2（s1 更小）
void Select(HuffmanTree HT, int range, int &s1, int &s2) {
    s1 = s2 = 0;
    for (int i = 1; i <= range; ++i) {
        if (HT[i].parent != 0) continue;      // 已合并的结点不再选
        if (s1 == 0 || HT[i].weight < HT[s1].weight) { // 新的最小
            s2 = s1;                          // 原最小降为第二小
            s1 = i;
        } else if (s2 == 0 || HT[i].weight < HT[s2].weight) { // 新的第二小
            s2 = i;
        }
    }
}

// 构造哈夫曼树：w[1..n] 为 n 个叶子的权值
void CreateHuffmanTree(HuffmanTree &HT, int *w, int n) {
    if (n <= 1) return;                  // 0/1 个叶子无需构造
    int m = 2 * n - 1;                   // 总结点数 2n-1
    HT = new HTNode[m + 1];              // 0 号不用，使用 HT[1..m]
    for (int i = 1; i <= m; ++i) {       // 初始化全部结点
        HT[i].weight = 0;
        HT[i].parent = HT[i].lchild = HT[i].rchild = 0;
    }
    for (int i = 1; i <= n; ++i)         // 前 n 个是叶子，读入/写入权值
        HT[i].weight = w[i];
    for (int i = n + 1; i <= m; ++i) {   // 依次生成 n-1 个内部结点
        int s1, s2;
        Select(HT, i - 1, s1, s2);       // 从已有结点中选两个最小且未合并的根
        HT[s1].parent = i;               // s1 的双亲设为新结点 i
        HT[s2].parent = i;               // s2 的双亲设为 i
        HT[i].lchild = s1;               // s1 作为左孩子
        HT[i].rchild = s2;               // s2 作为右孩子
        HT[i].weight = HT[s1].weight + HT[s2].weight; // 新权=左右权之和
    }
}

// 从叶子向上回溯求每个字符的哈夫曼编码，结果存入 HC[1..n]
void CreateHuffmanCode(HuffmanTree HT, HuffmanCode &HC, int n) {
    HC = new char*[n + 1];               // 1..n 号字符的编码指针表
    char *cd = new char[n];              // 临时工作区，最长编码 n-1 位 + '\0'
    cd[n - 1] = '\0';                    // 字符串结束符
    for (int i = 1; i <= n; ++i) {       // 逐个叶子求编码
        int start = n - 1;               // 从后往前填，start 指向当前空位
        int c = i;                       // c 是当前结点（从叶子向上爬）
        int f = HT[i].parent;            // f 是 c 的双亲
        while (f != 0) {                 // 未到根
            --start;                     // 向前移一格准备放 0/1
            if (HT[f].lchild == c)       // 当前结点是双亲的左孩子
                cd[start] = '0';         // 左分支记 0
            else
                cd[start] = '1';         // 右分支记 1
            c = f;                       // 继续向上
            f = HT[f].parent;
        }
        HC[i] = new char[n - start];     // 为第 i 个编码分配恰好空间
        strcpy(HC[i], &cd[start]);       // 从 start 起到结束复制编码
    }
    delete [] cd;                        // 释放临时空间
}` }
    },
    html: String.raw`<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>5.7.1 直觉与 WPL</h3>
  <div class="prose">
<p>给 $n$ 个带权叶子 $w_1,\ldots,w_n$，构造一棵二叉树，使叶子权值越大离根越近（路径越短），从而让</p>
<div class="formula">$$
\boxed{\text{WPL}=\sum_{i=1}^{n} w_i\,l_i}
$$</div>
<p>最小，其中 $l_i$ 是从根到第 $i$ 个叶子的<b>路径长度（边数，根深度为 0）</b>。WPL 称为树的<b>带权路径长度</b>；WPL 最小的二叉树叫<b>最优二叉树</b>，即<b>哈夫曼树（Huffman Tree）</b>。它也是<b>前缀编码</b>的编码树：字符只在叶子上，左分支标 0、右分支标 1，则任一字符编码都不是另一字符编码的前缀，译码无歧义。</p>
<p><b>一个便于检验的恒等式</b>：构造过程中每合并一次产生一个新内部结点（权为两个子根权之和），</p>
<div class="formula">$$
\text{WPL}=\sum_{\text{叶子}} w_i l_i=\sum_{\text{所有新建内部结点}} \text{该内部结点权值}.
$$</div>
<p>考试算出 WPL 后可以用“内部结点权和”快速复核。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>5.7.2 哈夫曼树构造算法（手工画表标准流程）</h3>
  <div class="prose">
<ol>
<li>把 $n$ 个权值各看成一棵只有根的二叉树，组成森林 $F$，并按权值从小到大排好（权相等时按题目原始顺序/字符顺序，自定一个稳定约定）。</li>
<li><b>从 $F$ 中选两个根权值最小的树</b>作为左右子树，新建一个根，其权值为两者之和；约定<b>权小者放左、权大者放右</b>（相等时先出现者放左）。</li>
<li>从 $F$ 中删除这两棵树，把新树插回 $F$，仍按权值递增排列。</li>
<li>重复步骤 2、3，共合并 $n-1$ 次，直到 $F$ 中只剩一棵树，它就是哈夫曼树。</li>
</ol>
<div class="formula"><p><b>核心</b>：每次选<b>两个最小</b>，不是选一个最小；新根权值是<b>和</b>，合并后仍参与后续“选最小”。一共新建 $n-1$ 个内部结点，加上 $n$ 个叶子，总结点数恒为</p></div>
<div class="formula">$$
\boxed{2n-1}.
$$</div>
<p>哈夫曼树中<b>没有度为 1 的结点</b>（每个内部结点都是由两棵树合并而来，有左右两个孩子）；它不一定是完全二叉树。若 $n\le1$ 这是特殊情况，无需合并。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>5.7.3 示例 1：$w=\{7,5,2,4\}$（PPT 原例）</h3>
  <div class="prose">
<p>初始排序（小→大）：<code>2, 4, 5, 7</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>合并前森林 $F$（按权排序）</th><th>选中的两个最小根</th><th>新结点权</th><th>合并后森林 $F$</th><th>新边（左/右）</th></tr></thead><tbody>
<tr><td>1</td><td><code>[2, 4, 5, 7]</code></td><td>2 和 4</td><td>$6$</td><td><code>[5, 6, 7]</code></td><td>6→2（左，0），6→4（右，1）</td></tr>
<tr><td>2</td><td><code>[5, 6, 7]</code></td><td>5 和 6</td><td>$11$</td><td><code>[7, 11]</code></td><td>11→5（左，0），11→6（右，1）</td></tr>
<tr><td>3</td><td><code>[7, 11]</code></td><td>7 和 11</td><td>$18$</td><td><code>[18]</code></td><td>18→7（左，0），18→11（右，1）</td></tr>
</tbody></table></div>
<p>最终哈夫曼树：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">              18
            /    \
           7      11
                 /  \
                5    6
                    / \
                   2   4</pre>
<p>左 0 右 1 编码：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>字符（权）</th><th>7</th><th>5</th><th>2</th><th>4</th></tr></thead><tbody>
<tr><td>编码</td><td><code>0</code></td><td><code>10</code></td><td><code>110</code></td><td><code>111</code></td></tr>
<tr><td>路径长 $l_i$</td><td>1</td><td>2</td><td>3</td><td>3</td></tr>
<tr><td>$w_i l_i$</td><td>$7$</td><td>$10$</td><td>$6$</td><td>$12$</td></tr>
</tbody></table></div>
<div class="formula">$$
\text{WPL}=7\times1+5\times2+2\times3+4\times3=7+10+6+12=\mathbf{35}.
$$</div>
<p>复核：新建内部结点权权和 $=6+11+18=35$ ✔。也可以故意用等长编码算得 $7\times2+5\times2+2\times2+4\times2=36$，可见哈夫曼编码更省。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>5.7.4 示例 2：字符频率 $C:2,\ A:4,\ S:2,\ T:3,\ B:3$（PPT 原例）</h3>
  <div class="prose">
<p>初始按（权值，原始顺序）排序：<code>C(2), S(2), T(3), B(3), A(4)</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>合并前森林（按权值稳定排序）</th><th>选两个最小</th><th>新权</th><th>合并后森林</th><th>说明</th></tr></thead><tbody>
<tr><td>1</td><td><code>C(2), S(2), T(3), B(3), A(4)</code></td><td>C(2), S(2)</td><td>$4$</td><td><code>T(3), B(3), A(4), N1(4)</code></td><td>新结点 $N_1=C+S$，权4；同权时原有 A(4) 在先</td></tr>
<tr><td>2</td><td><code>T(3), B(3), A(4), N1(4)</code></td><td>T(3), B(3)</td><td>$6$</td><td><code>A(4), N1(4), N2(6)</code></td><td>新结点 $N_2=T+B$</td></tr>
<tr><td>3</td><td><code>A(4), N1(4), N2(6)</code></td><td>A(4), N1(4)</td><td>$8$</td><td><code>N2(6), N3(8)</code></td><td>新结点 $N_3=A+N_1$</td></tr>
<tr><td>4</td><td><code>N2(6), N3(8)</code></td><td>N2(6), N3(8)</td><td>$14$</td><td><code>[14]</code></td><td>根结点 $N_4$</td></tr>
</tbody></table></div>
<p>树形态：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">                 14
              /      \
            6          8
          /   \      /   \
        T(3) B(3)  A(4)   4
                         /  \
                       C(2) S(2)</pre>
<p>编码（左 0 右 1）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>字符</th><th>C</th><th>A</th><th>S</th><th>T</th><th>B</th></tr></thead><tbody>
<tr><td>权（频数）</td><td>2</td><td>4</td><td>2</td><td>3</td><td>3</td></tr>
<tr><td>编码</td><td><code>110</code></td><td><code>10</code></td><td><code>111</code></td><td><code>00</code></td><td><code>01</code></td></tr>
<tr><td>路径长</td><td>3</td><td>2</td><td>3</td><td>2</td><td>2</td></tr>
<tr><td>权×长</td><td>6</td><td>8</td><td>6</td><td>6</td><td>6</td></tr>
</tbody></table></div>
<div class="formula">$$
\text{WPL}=2\times3+4\times2+2\times3+3\times2+3\times2=6+8+6+6+6=\mathbf{32}.
$$</div>
<p>复核内部结点权和：$4+6+8+14=32$ ✔。 注意：如果把第 3 轮同权 4 的左右次序交换，A 变到右边、CS 变到左边，则 A 编码可能变成 <code>110</code>、C/S 变成 <code>100</code>/<code>101</code>，<b>编码变了但 WPL 仍为 32</b>——这就是“哈夫曼树/编码不唯一，WPL 最优值唯一”。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>5.7.5 示例 3：$w=\{70,50,20,40\}$（PPT 原题表格对应）</h3>
  <div class="prose">
<p>初始森林排序：<code>[20, 40, 50, 70]</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>合并前森林</th><th>选两个最小</th><th>新权</th><th>合并后森林</th><th>左右子</th></tr></thead><tbody>
<tr><td>1</td><td><code>20, 40, 50, 70</code></td><td>20, 40</td><td>$60$</td><td><code>50, 60, 70</code></td><td>60 左 20、右 40</td></tr>
<tr><td>2</td><td><code>50, 60, 70</code></td><td>50, 60</td><td>$110$</td><td><code>70, 110</code></td><td>110 左 50、右 60</td></tr>
<tr><td>3</td><td><code>70, 110</code></td><td>70, 110</td><td>$180$</td><td><code>180</code></td><td>180 左 70、右 110</td></tr>
</tbody></table></div>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">               180
             /     \
           70      110
                  /   \
                50    60
                     /  \
                   20   40</pre>
<p>编码：70→<code>0</code>，50→<code>10</code>，20→<code>110</code>，40→<code>111</code>。</p>
<div class="formula">$$
\text{WPL}=70\times1+50\times2+20\times3+40\times3=70+100+60+120=\mathbf{350}
=60+110+180.
$$</div>
<p><b>真题旁证</b>：2019–2020 与 2020–2021 真题都给了 10 个字符权值（两套仅字符顺序/个别名字不同，排序后权值集合均为 $4,5,6,8,10,14,15,20,23,35$）。按上述算法合并得到内部结点权和 $140+78+62+43+34+28+19+14+9=427$，即 WPL $=427$（由于并列权值，不同左右安排编码会变，但 WPL 始终 427）。大题写构造过程时务必把每轮森林列表写全。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.7.6 哈夫曼编码构造代码（数组实现，带注释）</h3>
  <div class="prose">
<p>使用顺序结构数组 <code>HT[1..2n-1]</code>，<code>0</code> 号单元不用；叶结点初值 <code>lchild=rchild=parent=0</code>。</p>
<div class="code-slot" data-code="c1"></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>建树时先选<b>两个</b>最小；新结点权是“和”，插入森林后仍按大小排序；不要忘记把旧的两个根从“候选根”中删除（用 <code>parent</code> 标记）。</li>
<li>总节点数 $2n-1$，不是 $2n$；WPL 是<b>叶子</b>权×路径长，不带内部结点权（但可用内部权之和复核）。</li>
<li>左右孩子交换不改变 WPL，但会交换 0/1 编码；如果题目要求“左小右大/左0右1”，按题目约定写，并明确自己的约定。若没有约定，写出一棵合法哈夫曼树及对应编码即可。</li>
<li>前缀码判断：任何一字符编码都不是另一字符编码的前缀；如 <code>(0,1,00,11)</code> 不是前缀码，因为 <code>0</code> 是 <code>00</code> 的前缀。</li>
<li>编码写成从根到叶子的顺序（代码从叶子向根回溯，因此填在临时数组时是从后往前填）。</li>
</ol></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.7.7 编码与译码：一步不跳</h3>
  <div class="prose">
<p>仍用示例 2 的编码表：<code>T=00, B=01, A=10, C=110, S=111</code>。编码串 <code>ABAC</code>：</p>
<ul>
<li>A → <code>10</code></li>
<li>B → <code>01</code></li>
<li>A → <code>10</code></li>
<li>C → <code>110</code></li>
</ul>
<p>拼接得比特流 <code>10 01 10 110</code> = <b><code>100110110</code></b>。</p>
<p><b>译码（从根出发，读 0 向左、读 1 向右，到叶子输出字符并回根）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>比特序号</th><th class="c">读入位</th><th>当前所在结点出发</th><th>走法</th><th>到达</th><th>是否叶子/输出</th><th>已译出</th></tr></thead><tbody>
<tr><td>1</td><td class="c">1</td><td>根 14</td><td>向右</td><td>结点 8</td><td>否</td><td>—</td></tr>
<tr><td>2</td><td class="c">0</td><td>结点 8</td><td>向左</td><td>叶子 A</td><td>是，输出 <b>A</b>，回到根</td><td>A</td></tr>
<tr><td>3</td><td class="c">0</td><td>根 14</td><td>向左</td><td>结点 6</td><td>否</td><td>A</td></tr>
<tr><td>4</td><td class="c">1</td><td>结点 6</td><td>向右</td><td>叶子 B</td><td>是，输出 <b>B</b>，回到根</td><td>AB</td></tr>
<tr><td>5</td><td class="c">1</td><td>根 14</td><td>向右</td><td>结点 8</td><td>否</td><td>AB</td></tr>
<tr><td>6</td><td class="c">0</td><td>结点 8</td><td>向左</td><td>叶子 A</td><td>是，输出 <b>A</b>，回到根</td><td>ABA</td></tr>
<tr><td>7</td><td class="c">1</td><td>根 14</td><td>向右</td><td>结点 8</td><td>否</td><td>ABA</td></tr>
<tr><td>8</td><td class="c">1</td><td>结点 8</td><td>向右</td><td>结点 4</td><td>否</td><td>ABA</td></tr>
<tr><td>9</td><td class="c">0</td><td>结点 4</td><td>向左</td><td>叶子 C</td><td>是，输出 <b>C</b>，回到根</td><td><b>ABAC</b></td></tr>
</tbody></table></div>
<p>得到 <code>ABAC</code>，与原文一致。前缀码保证译码时不会出现“还没到叶子就歧义分叉”的情况。</p>
  </div>
</section>`
  },
  /* ==================== s5-8 二叉树常考代码题模板与 BST 简述 ==================== */
  "s5-8": {
    codes: {
      c1: { name: "height.c", src: String.raw`int Height(BiTree T) {
    if (T == NULL) return 0;             // 空树高度为 0
    int lh = Height(T->lchild);          // 递归求左子树高度
    int rh = Height(T->rchild);          // 递归求右子树高度
    return (lh > rh ? lh : rh) + 1;      // 左右较大者加根这一层
}` },
      c2: { name: "leafcount.c", src: String.raw`int LeafCount(BiTree T) {
    if (T == NULL) return 0;             // 空树无叶子
    if (T->lchild == NULL && T->rchild == NULL) // 左右都空：当前结点就是叶子
        return 1;
    return LeafCount(T->lchild) + LeafCount(T->rchild); // 否则叶子在左右子树中
}` },
      c3: { name: "nodecount.c", src: String.raw`int NodeCount(BiTree T) {
    if (T == NULL) return 0;             // 空树结点数 0
    return NodeCount(T->lchild) + NodeCount(T->rchild) + 1; // 左+右+当前根
}` },
      c4: { name: "swaptree.c", src: String.raw`void SwapTree(BiTree T) {
    if (T == NULL) return;               // 空树不处理
    BiTNode *tmp = T->lchild;            // 暂存左孩子
    T->lchild = T->rchild;               // 左指针改指原右子树
    T->rchild = tmp;                     // 右指针改指原左子树
    SwapTree(T->lchild);                 // 递归交换已经换到左边的原子树
    SwapTree(T->rchild);                 // 递归交换换到右边的原子树
}` },
      c5: { name: "levelcount.c", src: String.raw`int LevelCount(BiTree T, int k) {
    if (T == NULL || k < 1) return 0;    // 空树或层号非法
    if (k == 1) return 1;                // 当前根就是这一棵子树的第 1 层
    return LevelCount(T->lchild, k - 1) + LevelCount(T->rchild, k - 1); // 去左右子树找第 k-1 层
}` },
      c6: { name: "copytree.c", src: String.raw`BiTree CopyTree(BiTree T) {
    if (T == NULL) return NULL;          // 空树复制仍为空
    BiTNode *p = new BiTNode;            // 为当前根申请新结点
    p->data = T->data;                   // 复制根的数据
    p->lchild = CopyTree(T->lchild);     // 递归复制左子树并接上
    p->rchild = CopyTree(T->rchild);     // 递归复制右子树并接上
    return p;                            // 返回新子树根
}` },
      c7: { name: "iscomplete.c", src: String.raw`bool IsComplete(BiTree T) {
    if (T == NULL) return true;          // 空树通常规定为完全二叉树
    Queue Q;
    InitQueue(Q);
    EnQueue(Q, T);                       // 根入队
    bool seenEmpty = false;              // 是否已经遇到过空孩子（含空指针）
    while (!QueueEmpty(Q)) {
        BiTNode *p;
        DeQueue(Q, p);                   // 取出队头（可能为 NULL）
        if (p == NULL) {                 // 遇到空位
            seenEmpty = true;            // 之后的层序位置必须全为空
            continue;
        }
        if (seenEmpty) return false;     // 空位后又出现非空结点 ⇒ 不满足完全性
        EnQueue(Q, p->lchild);           // 左孩子入队（空也入队占位）
        EnQueue(Q, p->rchild);           // 右孩子入队
    }
    return true;                         // 每个非空结点都按层连续出现
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.8 二叉排序树（只做简述，详见第 7 章）</h3>
  <div class="prose">
<p>二叉排序树（BST）或者为空，或者满足：左子树上所有结点的值都小于根结点值，右子树上所有结点的值都大于根结点值，左右子树也分别是二叉排序树。核心性质：<b>中序遍历序列严格递增</b>。插入时从根比较，小往左、大往右，直到空位置挂上新结点；删除较复杂（叶子直接删、单孩子顶替、双孩子用中序前驱/后继替换）。查找成功/失败的平均查找长度 ASL 与树的形态有关，平衡时 $O(\log n)$、退化成单链时 $O(n)$；平衡二叉树（AVL）、B 树、哈希查找等全部放在<b>第 7 章查找</b>复习，这里只需记住定义与“中序有序”。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>5.9 二叉树常考代码题模板（带注释）</h3>
  <div class="prose">
<p>这些题都是“递归三步”：<b>空树怎么返回 → 否则对左右子树递归 → 合并结果/处理根</b>。写代码前先想清楚“空树返回值”和“当前根做什么”。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.9.1 求二叉树高度（深度）</h3>
  <div class="prose">
<div class="code-slot" data-code="c1"></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.9.2 求叶子结点个数</h3>
  <div class="prose">
<div class="code-slot" data-code="c2"></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.9.3 求结点总数</h3>
  <div class="prose">
<div class="code-slot" data-code="c3"></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.9.4 交换左右子树</h3>
  <div class="prose">
<div class="code-slot" data-code="c4"></div>
<p>先交换根的孩子还是先递归左右都可以，只要两棵子树都交换到；核心是<b>交换的是指针，不是结点值</b>（若只交换 <code>data</code> 而不交换子树结构，形态不变）。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.9.5 求第 $k$ 层结点个数</h3>
  <div class="prose">
<div class="code-slot" data-code="c5"></div>
<p>例如对 $T_0$，<code>LevelCount(T0,3)</code>：根 A 找第 3 层 = 左子树找第 2 层（B 的孩子 D、E，共2个）+ 右子树找第 2 层（C 的右孩子 F，1个）=3，对应第 3 层 D、E、F。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.9.6 复制一棵二叉树</h3>
  <div class="prose">
<div class="code-slot" data-code="c6"></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>5.9.7 判断是否为完全二叉树（BFS 队列法）</h3>
  <div class="prose">
<p>完全二叉树的层序中，一旦出现空孩子位置，后续就不能再出现非空结点。因此把空孩子也入队，遇到空后设标志；若之后又弹出非空结点，就不是完全二叉树。</p>
<div class="code-slot" data-code="c7"></div>
<div class="formula"><p>若题目不让把 <code>NULL</code> 入队，可改写成“层序遍历并记录结点数/空缺标志”的版本；核心仍是<b>空位后不得再出现非空</b>。该写法每个结点最多进出队列一次（含空指针约 $2n+1$ 个），时间 $O(n)$、空间 $O(n)$。</p></div>
<p><b>判断题对照</b>：完全二叉树中若结点没有左孩子，则它必是叶子（对，因为左孩子位置空后不能再有右孩子或更后面的结点）；但在一般二叉树中不对，可以有右孩子而无左孩子。</p>
  </div>
</section>`
  },
  /* ==================== s5-9 考前 3 分钟速记与自测 ==================== */
  "s5-9": {
    codes: {
      c1: { name: "height.c", src: String.raw`int Height(BiTree T) {
    if (T == NULL) return 0;          // 空树高度 0
    int lh = Height(T->lchild);       // 左子树高度
    int rh = Height(T->rchild);       // 右子树高度
    return (lh > rh ? lh : rh) + 1;   // 较大者加根层
}` }
    },
    html: String.raw`<section class="mod" data-k="ref">
  <h3 class="mt"><i>🎯</i>🎯 第 5 章 考前 3 分钟速记</h3>
  <div class="prose">
<ol>
<li>树的度=最大孩子数；$n$ 个结点树有 $n-1$ 条边、$\sum\deg=n-1$；一般树 $n_0=1+\sum_{i\ge2}(i-1)n_i$。</li>
<li>二叉树：第 $i$ 层最多 $2^{i-1}$；高 $h$ 最多 $2^h-1$；$n_0=n_2+1$；$n=n_0+n_1+n_2$。</li>
<li>完全二叉树高 $h=\lfloor\log_2 n\rfloor+1$，叶子 $n_0=\lfloor(n+1)/2\rfloor$；1 起始左 $2i$ 右 $2i+1$ 父 $\lfloor i/2\rfloor$，0 起始左 $2i+1$ 右 $2i+2$ 父 $\lfloor(i-1)/2\rfloor$。</li>
<li>二叉链表 $n$ 结点有 $2n$ 个指针域、$n-1$ 个非空、$n+1$ 个空指针域；三叉链表多 <code>parent</code>。</li>
<li>先序根左右、中序左根右、后序左右根、层序用队列；非递归先序根入栈“先压右再压左”，中序一路向左压栈，后序双栈反装。</li>
<li>前序+中序 / 后序+中序唯一；前序取头、后序取尾，中序根左个数切左右；前序+后序不唯一（满二叉树才唯一）。</li>
<li>线索树：<code>ltag=1</code> 指前驱，<code>rtag=1</code> 指后继；无左找前驱（看左边相邻），无右找后继（看右边相邻）；有左子树找前驱=左子树最右，有右子树找后继=右子树最左；线索数 $n+1$。</li>
<li>树→二叉树：左孩子右兄弟，唯一；森林根之间用右指针串；树先根/森林先序=二叉树先序，树后根/森林中序=二叉树中序。</li>
<li>哈夫曼：每次合两个最小，新权=和，$n$ 叶总节点 $2n-1$，无度 1 结点；WPL $=\sum w_il_i$=内部结点权和；左 0 右 1，前缀码；树/编码不唯一，最优 WPL 唯一。</li>
<li>二叉树代码：空树先返回；高度=左右较大+1；叶子=左右空返回1；总数=左+右+1；第 $k$ 层转为左右第 $k-1$ 层；完全二叉树 BFS 遇空后禁止非空。</li>
</ol>
  </div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🧪</i>🧪 第 5 章 自测题（8 题，先遮答案做）</h3>
  <div class="quiz" data-q="s5-9-q1" data-ans="B">
  <div class="q-head"><span class="qn">1</span><span>【选择】一棵度为 4 的树中，度为 4 的结点有 20 个，度为 3 的结点有 10 个，度为 2 的结点有 1 个，度为 1 的结点有 10 个，则叶子结点个数为（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>41</span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>82</span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>113</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>122</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b><b>B（82）</b>。$n_0=1+\sum_{i\ge2}(i-1)n_i=1+1\times1+2\times10+3\times20=1+1+20+60=82$。核对边数 $122$、总结点 $123$。</div>
</div>
<details class="ex"><summary>第 2 题（填空） ｜ 高度为 8 的完全二叉树至少有 <code>____</code> 个叶子结点；高度为 6 的完全二叉树至多有 <code>____</code> 个叶子结点；有 5000 个结点的完全二叉树有 <code>____</code> 个叶子结点。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><b>64；32；2500</b>。高度 8 最少结点 $2^7=128$（偶数），叶子 $128/2=64$；高度 6 最多结点 $63$（奇数），叶子 $(63+1)/2=32$；$n=5000$ 偶数，叶子 $5000/2=2500$。</p>
  </div>
</details>
<details class="ex"><summary>第 3 题（遍历） ｜ 已知二叉树先序序列为 <code>ABDECF</code>，中序序列为 <code>DBEAFC</code>，写出后序序列与层序序列，并画出二叉树。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>后序 <b><code>DEBFCA</code></b>；层序 <b><code>ABCDEF</code></b>（按层：A；B,C；D,E,F）。树：A 左 B 右 C；B 左 D 右 E；C 左 F。简解：先序首 A 为根，中序 <code>DBE|A|FC</code> 得左 3 右 2，再递归分割。</p>
  </div>
</details>
<details class="ex"><summary>第 4 题（还原） ｜ 已知二叉树中序序列 <code>BDCEAFHG</code>，后序序列 <code>DECBHGFA</code>，写出先序序列，并指出根 <code>A</code> 的右孩子是谁。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>先序 <b><code>ABCDEFGH</code></b>；A 的右孩子是 <b><code>F</code></b>。简解：后序尾 A 为根，中序 <code>BDCE|A|FHG</code>，左子树根 B（只有右子树 C，C 左 D 右 E）；右子树根 F（只有右子树 G，G 左 H）。先序 A + <code>BCDE</code> + <code>FGH</code>。</p>
  </div>
</details>
<details class="ex"><summary>第 5 题（线索树） ｜ 第 5.3 节示例二叉树 $T_0$（先序 <code>ABDEGCF</code>，中序 <code>DBGEACF</code>，共 7 个结点）进行中序线索化。求：线索（含空指针改成的线索）总条数；结点 <code>B</code> 的中序后继；结点 <code>A</code> 的中序前驱；结点 <code>F</code> 的 <code>ltag</code>、<code>lchild</code> 分别是什么。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>线索总数 <b>$n+1=8$</b>；B 的中序后继 <b><code>G</code></b>（B 有右子树，找右子树最左：E→G）；A 的中序前驱 <b><code>E</code></b>（A 有左子树，找左子树最右：B→E）；F 的 <code>ltag=1</code>、<code>lchild=C</code>（F 无左孩子，前驱为中序相邻的 C）。</p>
  </div>
</details>
<details class="ex"><summary>第 6 题（树/森林） ｜ 一棵树中，A 有三个孩子 B、C、D；B 有两个孩子 E、F；D 有一个孩子 G。按“左孩子右兄弟”转成二叉树后，写出 B 的左右孩子、C 的右孩子、D 的左孩子分别是谁；若森林由 3 棵树组成，结点数分别为 $M_1,M_2,M_3$，对应二叉树的根结点的右子树有多少个结点？</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>B 的左孩子 <b>E</b>、右孩子 <b>C</b>；C 的右孩子 <b>D</b>；D 的左孩子 <b>G</b>；根结点右子树有 <b>$M_2+M_3$</b> 个结点。</p>
  </div>
</details>
<details class="ex"><summary>第 7 题（哈夫曼） ｜ 对权值集合 $\{7,5,2,4\}$ 构造哈夫曼树（约定小权在左），写出各叶子的编码和 WPL，并说明总结点数；若改为等长编码，WPL 是多少？</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>编码（按小权在左/先出现者左）：7=<code>0</code>，5=<code>10</code>，2=<code>110</code>，4=<code>111</code>；<b>WPL=35</b>；总节点数 <b>$2\times4-1=7$</b>；等长编码 WPL $=(7+5+2+4)\times2=36$。</p>
  </div>
</details>
<details class="ex"><summary>第 8 题（代码题） ｜ 写出求二叉树高度的递归算法（C/C++ 教材风格，带注释），并说明时间复杂度和最坏空间复杂度。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><div class="code-slot" data-code="c1"></div>
<p>时间复杂度 $O(n)$（每结点访问一次）；递归栈最坏（单链）$O(n)$，平衡时 $O(\log n)$。</p>
  </div>
</details>
</section>`
  }
});
