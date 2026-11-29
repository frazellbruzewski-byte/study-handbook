/* ============================================================
   data/ch3.js — 第 3 章 栈和队列
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {

  /* ==================== 3.1 栈与顺序栈 ==================== */
  "s3-1": {
    codes: {
      c1: {
        name: "sqstack.c", hl: [4, 9, 10], src: String.raw`#define MAXSIZE 100
typedef struct {
    ElemType data[MAXSIZE];
    int      top;          /* 栈顶元素的下标；空栈时 top = -1 */
} SqStack;

void InitStack(SqStack &S) { S.top = -1; }              /* ★空栈：top = -1 */
bool StackEmpty(SqStack S) { return S.top == -1; }       /* ★判空 */
bool StackFull(SqStack S)  { return S.top == MAXSIZE - 1; } /* ★判满 */

bool Push(SqStack &S, ElemType x)
{
    if (S.top == MAXSIZE - 1) return false;  /* 上溢 overflow */
    S.data[++S.top] = x;      /* ★先加 top，再存值（两句合成一句） */
    return true;
}
bool Pop(SqStack &S, ElemType &x)
{
    if (S.top == -1) return false;           /* 下溢 underflow */
    x = S.data[S.top--];      /* ★先取值，再减 top */
    return true;
}
bool GetTop(SqStack S, ElemType &x)
{
    if (S.top == -1) return false;
    x = S.data[S.top];        /* 只读，不动 top */
    return true;
}`
      },
      c2: {
        name: "shared_stack.c", hl: [3, 6], src: String.raw`/* 两栈共享一块空间 V[0..m-1]：栈 1 从左往右长，栈 2 从右往左长 */
typedef struct {
    ElemType data[MAXSIZE];
    int top[2];               /* top[0] 栈1栈顶，top[1] 栈2栈顶 */
} DStack;

void InitDStack(DStack &S) { S.top[0] = -1; S.top[1] = MAXSIZE; }

bool PushD(DStack &S, int i, ElemType x)   /* i = 0 或 1 */
{
    if (S.top[0] + 1 == S.top[1]) return false;   /* ★栈满：两个栈顶相邻 */
    if (i == 0) S.data[++S.top[0]] = x;           /* 栈1 往右长 */
    else        S.data[--S.top[1]] = x;           /* 栈2 往左长 */
    return true;
}
/* 这就是 2020-21 单选 3 的答案：栈满条件 top[1] + 1 == top[2]（写成 top[0]+1==top[1]） */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：选择填空的稳定得分点</h3>
  <div class="prose">
    <ul>
      <li><b>2020-21 选 3</b>：两栈共享 V[1..m]，栈满条件是（<b>top[1]+1 == top[2]</b>）</li>
      <li><b>2019-20 判 3</b>：「栈不允许插入和删除元素」（<b>错</b>，只允许在栈顶操作）</li>
      <li><b>2018-19 选 3</b>：栈+队列联动，出队序列已知求<b>栈的最小容量</b></li>
      <li><b>2016 春 填 7</b>：栈的特点（<b>后进先出</b>）、队列的特点（先进先出）、二者都是<b>操作受限的线性表</b></li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：一摞盘子</h3>
  <div class="analogy">
    <span class="em">🍽</span>
    <div class="tx"><b>食堂的一摞盘子，你只能从最上面拿、也只能往最上面放。</b><br>
    · 最后放上去的盘子，最先被拿走 → <b>后进先出（LIFO）</b><br>
    · 想拿最底下那个？<b>必须先把上面全搬走</b> —— 这就是栈"不支持随机访问"的直观解释<br>
    · 盘子摞满了还往上放 → <b>上溢（overflow）</b>；一个都没有还要拿 → <b>下溢（underflow）</b></div>
  </div>
  <div class="prose">
    <p>关键定位：<b>栈是"操作受限的线性表"</b>——它还是 1:1 的线性关系，只是把插入删除<b>限定在同一端</b>。
    这句话是 2016 春填空 7 的标准答案，也是理解后面所有"受限"结构（队列、串）的钥匙。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：top 到底指哪？</h3>
  <div class="prose"><p>这是顺序栈唯一的坑：<b>top 有两种约定，代码完全不同</b>，看书/看题时必须先确认。</p></div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>约定</th><th>空栈时 top</th><th>入栈</th><th>出栈</th><th>判满</th></tr></thead>
    <tbody>
      <tr><td><b>top 指向栈顶元素</b>（教材、本书采用）</td><td class="mono">-1</td><td class="mono">data[++top] = x</td><td class="mono">x = data[top--]</td><td class="mono">top == MAXSIZE-1</td></tr>
      <tr><td><b>top 指向栈顶的上一个空位</b></td><td class="mono">0</td><td class="mono">data[top++] = x</td><td class="mono">x = data[--top]</td><td class="mono">top == MAXSIZE</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>先加后存、先取后减</b>」—— 加/减永远挨着 top，存/取永远挨着 data</div>
  <div class="formula">
    <div class="lab">两栈共享空间（2020-21 选 3）</div>
    <p style="margin:6px 0;font-size:14px">
    栈 1 底在 V[1]，向右长（top[1] 增大）；栈 2 底在 V[m]，向左长（top[2] 减小）。<br>
    <b>栈满的充要条件：top[1] + 1 == top[2]</b>（两个栈顶之间再没有空位）
    </p>
    <div class="note">为什么不写成 <code>top[1] == top[2]</code>？因为那样两个栈顶就<b>重合在同一个单元</b>，已经冲突了。
    必须"相邻但不相撞"就算满。</div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：模拟一段入栈出栈</h3>
  <div class="sop">
    <div class="st"><b>画一个竖着的格子列</b>，标上 0,1,2,…，top 画在格子右边。</div>
    <div class="st"><b>入栈：</b>top 往上爬一格，把值写进去。</div>
    <div class="st"><b>出栈：</b>读 top 那格的值，然后 top 往下退一格（格子里残留的值不算数了）。</div>
    <div class="st"><b>取栈顶：</b>只读，top 不动。</div>
  </div>
  <div class="prose"><p class="small muted">去「可视化实验室 → 栈·队列」点几下，比看十行文字快。</p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：顺序栈全套 + 两栈共享</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small"><b>黄色三行是全部考点</b>：<code>++S.top</code>、<code>S.top--</code>、判满条件。
  注意 <code>GetTop</code> 和 <code>Pop</code> 的区别——一个只读、一个要改 top。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">两栈共享是"空间利用率"的经典设计：<b>只有当两个栈顶相遇时才溢出</b>，比各分一半灵活得多。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：入栈写成 <code>S.data[S.top++] = x;</code></b>
  这是"top 指向下一个空位"的写法。<b>两种约定不能混用</b>——混用会导致第一个元素丢失或越界。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为栈"不能插入删除"。</b>
  栈当然能插入删除，只是<b>只能在栈顶</b>。2019-20 判断 3 就考这个字眼。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：两栈共享的判满写成 <code>top[1] == top[2]</code>。</b>
  正确的是 <code>top[1] + 1 == top[2]</code>（相邻即满）。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 若栈顶指针 top 初值为 -1，经过 push(a)、push(b)、pop()、push(c) 后，栈内元素从底到顶是？</summary>
    <div class="ex-body">
      <p>push(a) → [a]，top=0；push(b) → [a,b]，top=1；pop() 弹出 b，top=0；push(c) → [a,c]，top=1。</p>
      <p><b>答案：从底到顶 a, c。</b></p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 2019-20 判断 3：「栈不允许在插入元素和删除元素」是否正确？</summary>
    <div class="ex-body">
      <p><b>错。</b>原句本身语义都不通（少了"栈顶"）。正确表述：<b>栈只允许在栈顶进行插入和删除</b>。</p>
    </div>
  </details>
  <div class="quiz" data-q="s3-1-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>设顺序栈 S 的 top 指向栈顶元素，初值 -1，容量 MAXSIZE。则栈满的条件是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span><code>S.top == MAXSIZE</code></span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span><code>S.top == 0</code></span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span><code>S.top == MAXSIZE - 1</code></span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span><code>S.top == -1</code></span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>top 最大只能到 MAXSIZE-1（最后一个下标）。<code>top == -1</code> 是空栈，<code>top == MAXSIZE</code> 已经越界。</div>
  </div>
</section>
`
  },

  /* ==================== 3.2 链栈与出栈序列 ==================== */
  "s3-2": {
    codes: {
      c1: {
        name: "linkstack.c", hl: [4, 5, 10], src: String.raw`typedef struct LNode {
    ElemType      data;
    struct LNode *next;
} LNode, *LinkStack;          /* 链栈直接用单链表，栈顶 = 首元结点 */

void InitStack(LinkStack &S) { S = NULL; }      /* ★空栈：头指针为 NULL（不带头结点最省事） */
bool StackEmpty(LinkStack S) { return S == NULL; }

bool Push(LinkStack &S, ElemType x)
{
    LNode *s = (LNode *)malloc(sizeof(LNode));
    if (s == NULL) return false;
    s->data = x;
    s->next = S;              /* ★头插：新结点成为新栈顶 */
    S = s;                    /* 必须改 S 本身 → 形参要 &S */
    return true;
}
bool Pop(LinkStack &S, ElemType &x)
{
    if (S == NULL) return false;
    LNode *q = S;
    x = q->data;
    S = S->next;              /* ★栈顶下移 = 删首元 */
    free(q);
    return true;
}
/* 链栈不存在"栈满"，只有内存不足；所有操作 O(1) */`
      },
      c2: {
        name: "legal_seq.c", hl: [4, 6], src: String.raw`/* 判定一个出栈序列是否合法：直接模拟 */
bool Legal(int in[], int out[], int n)
{
    int st[100], top = -1;    /* 模拟栈 */
    int i = 0, j = 0;         /* i: 入栈序列指针  j: 出栈序列指针 */
    while (j < n) {
        if (top >= 0 && st[top] == out[j]) { top--; j++; }  /* ★栈顶正好是要出的，弹出 */
        else if (i < n) { st[++top] = in[i++]; }            /* ★否则继续入栈 */
        else return false;                                   /* 入完了还对不上 → 非法 */
    }
    return true;
}
/* 另一个等价判据：对序列中任一元素，它后面所有比它小的元素必须"降序"出现 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：4 套卷考了 4 次，全是这个套路</h3>
  <div class="prose">
    <ul>
      <li><b>2016-17 填 3 / 2020-21 填 3</b>：1234 要得到 1342，操作串是（<b>SXSSXSXX</b>）——<b>同一题考了两次</b></li>
      <li><b>2018-19 填 3</b>：a~e 依次入栈，以 d 开头的出栈序列有（<b>4</b>）个</li>
      <li><b>2019-20 选 3</b>：不允许连续三次出栈，<b>不可能</b>得到的序列是</li>
      <li><b>2016 春 判 3</b>：输入 ABCDE，输出<b>不一定</b>是 ABCDE（对）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：为什么出栈序列不是随便排的？</h3>
  <div class="analogy">
    <span class="em">🚪</span>
    <div class="tx"><b>一列人依次走进一条死胡同，胡同只有一个人宽。</b><br>
    进去的顺序是 1、2、3、4，但<b>谁先出来取决于"什么时候转身"</b>。<br>
    如果 1、2 都进去了，1 想出来？<b>不行——2 挡着。</b><br><br>
    所以有一条铁律：<b>若 a 比 b 先进栈，且 a 比 b 后出栈，那么所有在 a 之后、b 之前入栈的元素，出栈顺序必须与入栈相反。</b>
    翻译成人话：<b>一旦某个大数进了栈，比它小的数就只能"倒着"出来。</b></div>
  </div>
  <div class="prose">
    <p><b>秒判法</b>：看出栈序列里每个元素<b>后面</b>那些比它小的元素——它们必须是<b>递减</b>的。一旦出现"小的在前、更小的在后"（递增），就非法。</p>
    <p>例：序列 <code>3 1 2</code>。看 3 后面比它小的：1、2 —— 是递增的 → <b>非法</b>（因为 1 和 2 都在栈里，只能 2 先出）。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：合法序列的个数（卡特兰数）</h3>
  <div class="formula">
    <div class="lab">n 个元素依次入栈，可能的合法出栈序列个数</div>
    $$C_n = \frac{1}{n+1}\binom{2n}{n} = \frac{(2n)!}{n!\,(n+1)!}$$
    <div class="note">这叫<b>卡特兰数</b>。它同时还是"n 个结点能构成多少种不同二叉树"的答案——同一个数，两种场景。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>n</th><th class="c">1</th><th class="c">2</th><th class="c">3</th><th class="c">4</th><th class="c">5</th><th class="c">6</th></tr></thead>
    <tbody>
      <tr><td><b>合法序列数</b></td><td class="c">1</td><td class="c">2</td><td class="c">5</td><td class="c">14</td><td class="c">42</td><td class="c">132</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>必背：</b>n=3 → <b>5</b> 种；n=4 → <b>14</b> 种（选择题直接问，别现场推）</div>
  <div class="prose">
    <h4>链栈：把单链表的"头"当栈顶</h4>
    <p>链栈的<b>栈顶就是首元结点</b>：入栈 = 头插，出栈 = 删首元，都是 $O(1)$。
    <b>链栈没有"栈满"</b>（除非内存耗尽），这是它相对顺序栈的唯一优势。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：写操作串（S 入栈 / X 出栈）</h3>
  <div class="sop">
    <div class="st"><b>把目标序列写在下面</b>，从左到右一个一个"凑"。</div>
    <div class="st"><b>要出的数还没在栈顶？</b>就一直 <b>S</b>（入栈），直到它进栈。</div>
    <div class="st"><b>到栈顶了</b> → 写 <b>X</b>（出栈），然后看下一个目标数。</div>
    <div class="st"><b>写完检查：</b>S 的个数 = X 的个数 = n（每个元素进一次出一次）。</div>
  </div>
  <div class="prose">
    <p><b>验算 1234 → 1342</b>：要出 1 → S1 X1；要出 3 → S2 S3 X3；要出 4 → S4 X4；剩下 2 → X2。</p>
    <p>操作串 = <b>S X S S X S X X</b> ✔（正好 8 个字符，4 个 S、4 个 X）</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：链栈 + 合法性判定</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">链栈的 <code>Push</code>/<code>Pop</code> 都要改 <code>S</code> 本身（换栈顶），所以形参<b>必须是 <code>&amp;S</code></b>——
  这正是 0.3 节讲的"改指针本身要传引用"。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">考场上不必写代码，但<b>用这个思路手推</b>最稳：拿一支笔画个栈，按序列一个个试。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为"任意排列都可能是出栈序列"。</b>
  n 个元素只有 $C_n$ 种合法序列，远小于 $n!$。n=3 时 6 种排列里只有 5 种合法（<code>3 1 2</code> 非法）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：写操作串时 S 和 X 的个数不相等。</b>
  每个元素必须"进一次、出一次"，所以 <b>S 的个数 = X 的个数 = n</b>。这是最快的自检。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为链栈会"栈满"。</b>
  链栈是动态申请，只有内存不足，没有"容量上限"。<b>判满只在顺序栈里存在。</b></div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 入栈顺序 1234，下列哪个<b>不可能</b>是出栈序列？A. 1342　B. 4321　C. 3241　D. 4123</summary>
    <div class="ex-body">
      <p><b>D 不可能。</b>若 4 先出，说明 1234 全部已入栈，此时栈内从底到顶是 1,2,3，只能按 3,2,1 的顺序出。
      所以 4 之后必然是 3，D 中 4 后面是 1 → 非法。</p>
      <p>用"降序判据"更快：4 后面比它小的有 1,2,3，是否递减？1,2,3 是递增 → 非法 ✔</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ a,b,c,d,e 依次入栈，以 d 开头的出栈序列共有几个？</summary>
    <div class="ex-body">
      <p><b>4 个。</b>（2018-19 填空 3）</p>
      <p>d 开头 ⇒ a,b,c 已在栈中（栈顶 c），e 还没入栈。d 出栈后，剩下 a,b,c 只能按 c,b,a 出，e 可以插在任意位置：</p>
      <ul>
        <li>d c b a e</li>
        <li>d c b e a（先出 c,b，再放 e 出 e，最后 a）</li>
        <li>d c e b a</li>
        <li>d e c b a</li>
      </ul>
      <p>共 <b>4</b> 个 ✔ 注意 e 不能排在 c 前面再出 b（因为 e 一入栈就压在 c 上面）。</p>
    </div>
  </details>
  <div class="quiz" data-q="s3-2-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>3 个元素依次入栈，共可能得到多少种不同的出栈序列？（　　）</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>3</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>5</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>6</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>8</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>卡特兰数 $C_3=\frac{1}{4}\binom{6}{3}=5$。6 种排列中唯一非法的是 <code>3 1 2</code>。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">填空 3：1234 → 1342 的操作串（SXSSXSXX）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">填空 3：以 d 开头的出栈序列个数（4）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">选 3：不允许连续三次出栈，不可能的序列</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 3.3 中缀转后缀 ==================== */
  "s3-3": {
    codes: {
      c1: {
        name: "infix2postfix.c", hl: [6, 9, 13], src: String.raw`/* 中缀转后缀（逆波兰）：操作数直接输出，运算符按优先级进出栈 */
void InfixToPostfix(char *exp, char *out)
{
    char st[100]; int top = -1, k = 0;
    for (int i = 0; exp[i] != '\0'; i++) {
        char c = exp[i];
        if (c >= '0' && c <= '9') { out[k++] = c; }        /* ① 操作数：直接输出 */
        else if (c == '(') { st[++top] = c; }              /* ★② 左括号：入栈 */
        else if (c == ')') {
            while (top >= 0 && st[top] != '(') out[k++] = st[top--];  /* ★③ 右括号：弹到左括号 */
            if (top >= 0) top--;                           /* 丢掉左括号（不输出） */
        }
        else {                                             /* ④ 运算符 */
            while (top >= 0 && prec(st[top]) >= prec(c)) out[k++] = st[top--]; /* ★同级也要弹 */
            st[++top] = c;
        }
    }
    while (top >= 0) out[k++] = st[top--];                 /* ⑤ 收尾：弹出剩余运算符 */
    out[k] = '\0';
}`
      },
      c2: {
        name: "eval_postfix.c", hl: [5, 6], src: String.raw`/* 后缀表达式求值：遇到数字入栈，遇到运算符就弹出两个算完再压回 */
int EvalPostfix(char *s)
{
    int st[100], top = -1;
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] >= '0' && s[i] <= '9') st[++top] = s[i] - '0';
        else {
            int b = st[top--];         /* ★先弹出的是右操作数 */
            int a = st[top--];         /* ★后弹出的是左操作数 */
            switch (s[i]) {
                case '+': st[++top] = a + b; break;
                case '-': st[++top] = a - b; break;   /* 注意 a-b 不是 b-a */
                case '*': st[++top] = a * b; break;
                case '/': st[++top] = a / b; break;
            }
        }
    }
    return st[top];
}`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>📌</i>考频雷达：真题未直接考，但它是"栈的应用"的标准答案</h3>
  <div class="prose">
    <p>5 套真题里没有单独考它，但它在两个地方随时可能出现：</p>
    <ul>
      <li><b>选择题</b>：给一个中缀表达式问后缀形式（408 高频，本校历年未考但大纲在列）</li>
      <li><b>简答题</b>：「栈有哪些典型应用」——表达式求值、递归、括号匹配、迷宫求解，是标准答案</li>
    </ul>
    <p class="small muted">而且它是理解"栈为什么有用"的最好例子：<b>运算符的优先级是"嵌套"的，而栈天生擅长处理嵌套。</b></p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：先记"谁等谁"，再决定谁先出</h3>
  <div class="analogy">
    <span class="em">🧮</span>
    <div class="tx"><b>算式 a+b*c 里，乘号"插队"了。</b><br>
    人脑会自动先算 b*c，但计算机从左往右读，读到 b 的时候还不知道后面有没有更高优先级的运算符——
    所以它必须<b>先把 + 存起来等着</b>，等看到 * 才知道 * 要先算。<br><br>
    <b>那个"等着的地方"就是栈。</b>后进来的运算符优先级更高，就先算它——正好是栈的"后进先出"。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：四条规则就够</h3>
  <div class="formula">
    <div class="lab">中缀 → 后缀的四条规则</div>
    <p style="margin:6px 0;font-size:14px">
    ① 遇到<b>操作数</b>：直接输出<br>
    ② 遇到<b>左括号</b>：直接入栈（它的栈内优先级最低，保证括号内先算完）<br>
    ③ 遇到<b>右括号</b>：弹栈并输出，直到遇到左括号，左括号弹出后<b>丢弃</b><br>
    ④ 遇到<b>运算符</b>：先把栈内所有<b>优先级 ≥ 它</b>的运算符弹出输出，再把自己入栈
    </p>
    <div class="note">注意 ④ 里的"<b>≥</b>"——<b>同级也要弹</b>，这保证了左结合（a-b-c 算成 (a-b)-c）。写成 "&gt;" 就会变成右结合，结果错。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>运算符</th><th class="c">栈外优先级（读入时）</th><th class="c">栈内优先级（比较时）</th></tr></thead>
    <tbody>
      <tr><td class="mono">(</td><td class="c">最高（直接入栈）</td><td class="c"><b>最低</b>（保证括号内不被弹出）</td></tr>
      <tr><td class="mono">* /</td><td class="c">2</td><td class="c">2</td></tr>
      <tr><td class="mono">+ -</td><td class="c">1</td><td class="c">1</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>数直接走，左括号进，右括号清，运算符看级别</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：一张表两列，五分钟搞定</h3>
  <div class="sop">
    <div class="st"><b>画两列：</b>左边"运算符栈"（栈顶在右），右边"输出"。</div>
    <div class="st"><b>从左到右读，按四条规则处理</b>，每读一个字符就更新一次表。</div>
    <div class="st"><b>读完表达式后，把栈里剩的全弹出</b>追加到输出。</div>
    <div class="st"><b>自检：</b>输出里操作数个数 = 原式操作数个数；运算符个数相同；括号一个不剩。</div>
  </div>
  <div class="prose">
    <p><b>完整演示：3 + 4 * 2 / ( 1 - 5 )</b></p>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>读入</th><th>动作</th><th>运算符栈</th><th>输出</th></tr></thead>
    <tbody>
      <tr><td class="mono">3</td><td>操作数，直接输出</td><td class="mono">空</td><td class="mono">3</td></tr>
      <tr><td class="mono">+</td><td>栈空，入栈</td><td class="mono">+</td><td class="mono">3</td></tr>
      <tr><td class="mono">4</td><td>输出</td><td class="mono">+</td><td class="mono">3 4</td></tr>
      <tr><td class="mono">*</td><td>* 优先级 &gt; +，不弹，入栈</td><td class="mono">+ *</td><td class="mono">3 4</td></tr>
      <tr><td class="mono">2</td><td>输出</td><td class="mono">+ *</td><td class="mono">3 4 2</td></tr>
      <tr><td class="mono">/</td><td>/ 与 * 同级 → 弹 * 输出，再入 /</td><td class="mono">+ /</td><td class="mono">3 4 2 *</td></tr>
      <tr><td class="mono">(</td><td>左括号入栈</td><td class="mono">+ / (</td><td class="mono">3 4 2 *</td></tr>
      <tr><td class="mono">1</td><td>输出</td><td class="mono">+ / (</td><td class="mono">3 4 2 * 1</td></tr>
      <tr><td class="mono">-</td><td>栈顶是 (，不弹，入栈</td><td class="mono">+ / ( -</td><td class="mono">3 4 2 * 1</td></tr>
      <tr><td class="mono">5</td><td>输出</td><td class="mono">+ / ( -</td><td class="mono">3 4 2 * 1 5</td></tr>
      <tr><td class="mono">)</td><td>弹到 (，输出 -，丢弃 (</td><td class="mono">+ /</td><td class="mono">3 4 2 * 1 5 -</td></tr>
      <tr><td>结束</td><td>弹出剩余 / +</td><td class="mono">空</td><td class="mono"><b>3 4 2 * 1 5 - / +</b></td></tr>
    </tbody>
  </table></div>
  <div class="prose"><p class="small muted">结果 <code>3 4 2 * 1 5 - / +</code> 代回验算：(1-5)=-4，4*2=8，8/(-4)=-2，3+(-2)=1 ✔ 与原式 3+4*2/(1-5)=1 一致。</p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：转换 + 求值</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">三处黄色行是易错点：左括号直接入栈、右括号弹到左括号、同级运算符也要弹。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small"><b>后缀求值的关键是"弹出顺序"</b>：先弹出的是<b>右操作数</b>，后弹出的是左操作数。写成 <code>b-a</code> 就全错了。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：遇到同级运算符不弹栈。</b>
  <code>a-b-c</code> 若同级不弹，会得到 <code>a b c - -</code>（右结合，算成 a-(b-c)）；正确是 <code>a b - c -</code>。差一个 <code>≥</code> 号。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把左括号输出了。</b>
  括号只用于"分段"，<b>不进后缀表达式</b>。右括号处理完要把左括号<b>弹出丢弃</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：后缀求值时两个操作数顺序弄反。</b>
  <code>8 4 /</code> 是 8÷4=2，不是 4÷8。栈是"后进先出"，所以先弹的是<b>右边的数</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 中缀表达式 A+B*(C-D)-E/F 的后缀形式是？</summary>
    <div class="ex-body">
      <p>逐步：A → 输出 A；+ 入栈；B 输出 → <code>A B</code>；* 优先级高入栈；(<b>(</b>) 入栈；C 输出 → <code>A B C</code>；
      - 入栈；D 输出 → <code>A B C D</code>；) 弹出 - 输出 → <code>A B C D -</code>，丢括号；
      - 到来时弹出 * 和 + → <code>A B C D - * +</code>，- 入栈；E 输出；/ 优先级高入栈；F 输出；
      收尾弹 / 和 - → <b>A B C D - * + E F / -</b></p>
      <p class="small muted">验算：A+B*(C-D)-E/F ✔ 结构完全一致。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 后缀表达式 3 4 2 * 1 5 - / + 的值是多少？</summary>
    <div class="ex-body">
      <p>3 入栈 → [3]；4 → [3,4]；2 → [3,4,2]；* → 4*2=8 → [3,8]；1 → [3,8,1]；5 → [3,8,1,5]；
      - → 1-5=-4 → [3,8,-4]；/ → 8/(-4)=-2 → [3,-2]；+ → 3+(-2)=<b>1</b></p>
    </div>
  </details>
  <div class="quiz" data-q="s3-3-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>中缀表达式 <code>a+b*c</code> 对应的后缀表达式是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>a b c + *</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>a b c * +</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>+ a * b c</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>a b + c *</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>b*c 先算，再把结果与 a 相加 → <code>a b c * +</code>。D 是 (a+b)*c 的后缀，注意区别。</div>
  </div>
</section>
`
  },

  /* ==================== 3.4 递归与栈 ==================== */
  "s3-4": {
    codes: {
      c1: {
        name: "recursion_stack.c", hl: [4, 6], src: String.raw`/* 递归的本质：系统用"函数调用栈"替你保存了现场 */
int fact(int n)
{
    if (n <= 1) return 1;        /* ★出口：对应"栈底"那一层 */
    return n * fact(n - 1);      /* ★每次调用压一帧：保存 n 和返回地址 */
}

/* 等价的非递归写法：自己用一个显式栈保存"还没乘的 n" */
int fact_iter(int n)
{
    int st[100], top = -1, r = 1;
    while (n > 1) st[++top] = n--;   /* 先把 2..n 全部压栈 */
    while (top >= 0) r *= st[top--]; /* 再逐个弹出相乘 */
    return r;
}
/* 两段代码做的事完全一样，只是一个用系统栈、一个用自己开的栈 */`
      },
      c2: {
        name: "hanoi.c", hl: [5, 6], src: String.raw`/* 汉诺塔：把 n 个盘子从 A 经 B 移到 C —— 递归思维的经典考题 */
void Hanoi(int n, char A, char B, char C)
{
    if (n == 1) { printf("%c -> %c\n", A, C); return; }  /* ★出口：只剩一个直接搬 */
    Hanoi(n - 1, A, C, B);        /* ★先把上面 n-1 个挪到 B（借助 C） */
    printf("%c -> %c\n", A, C);   /* 把最大的那个搬到 C */
    Hanoi(n - 1, B, A, C);        /* ★再把 B 上的 n-1 个挪到 C（借助 A） */
}
/* 移动次数 T(n) = 2T(n-1) + 1，T(1)=1 ⇒ T(n) = 2^n - 1
   n=64 时约 1.8×10^19 次，每秒一次也要 5800 亿年 —— 这就是"指数爆炸" */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：选择题固定考"递归必须有什么"</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 选 5 / 2020-21 选 5</b>：一个递归算法必须包括（<b>终止条件和递归部分</b>）——<b>连续两年同题</b></li>
      <li><b>2016-17 判 3 / 2020-21 判 3</b>：任何一个递归过程都可以转换成非递归过程（<b>对</b>）</li>
      <li>隐含考点：递归的空间复杂度 = 递归深度（算法大题第 4 问经常考）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：递归是「系统替你记着账」</h3>
  <div class="analogy">
    <span class="em">📚</span>
    <div class="tx"><b>你在做一叠数学题，每道题都要先算下一道。</b><br>
    你不可能同时记住所有题——于是你把「算到哪了」写在便利贴上，<b>一张压一张</b>贴在桌上。<br>
    最底下的便利贴是第 1 题，最上面是最后一题。<b>算完最后一题（出口），从最上面一张开始往回撕</b>。<br><br>
    那叠便利贴就是<b>调用栈</b>；每张便利贴就是一"帧"（保存了参数、局部变量、返回地址）。</div>
  </div>
  <div class="prose">
    <p>所以两句结论天然成立：</p>
    <ul>
      <li><b>递归一定能改成非递归</b>（2016-17 判 3 的答案）——你自己开一个栈模拟那叠便利贴就行了。</li>
      <li><b>递归的空间开销 = 栈的深度</b>——不是 $O(1)$，这一点在算法题里经常被扣分。</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：递归三要素与三种复杂度</h3>
  <div class="formula">
    <div class="lab">递归三要素（缺一不可，2019-20 选 5 考的就是这个）</div>
    <p style="margin:6px 0;font-size:14px">
    <b>① 终止条件</b>（递归出口）：什么时候直接返回，不再调用自己<br>
    <b>② 递归部分</b>：把问题交给"规模更小的同类问题"<br>
    <b>③ 规模缩小</b>：每次调用参数必须向出口靠近（否则死递归）
    </p>
    <div class="note">题目问"递归算法必须包括"，标准答案就两项：<b>终止条件 + 递归部分</b>。别多写"迭代部分"（那是错的）。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>递归式</th><th>例子</th><th>时间</th><th>空间（栈深）</th></tr></thead>
    <tbody>
      <tr><td class="mono">T(n)=T(n-1)+O(1)</td><td>阶乘、求链表长度、汉诺塔（另算）</td><td>$O(n)$</td><td>$O(n)$</td></tr>
      <tr><td class="mono">T(n)=T(n/2)+O(1)</td><td>二分查找（递归版）</td><td>$O(\log n)$</td><td>$O(\log n)$</td></tr>
      <tr><td class="mono">T(n)=2T(n/2)+O(n)</td><td>归并排序、快排（平均）</td><td>$O(n\log n)$</td><td>$O(\log n)$（快排）</td></tr>
      <tr><td class="mono">T(n)=2T(n-1)+1</td><td>汉诺塔</td><td>$O(2^n)$</td><td>$O(n)$</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>递归三问「<b>什么时候停？规模怎么小？答案怎么拼？</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：把递归"展开成栈"</h3>
  <div class="sop">
    <div class="st"><b>竖着写一列：</b>每调用一次就往下一行，左边写参数。</div>
    <div class="st"><b>画到触发出口</b>，那一行标上"return 值"。</div>
    <div class="st"><b>从最底下一行往上"回填"</b>，每层把子结果代入本层的表达式。</div>
    <div class="st"><b>数一数有几行</b>，那就是栈的最大深度（空间复杂度）。</div>
  </div>
  <div class="prose"><p class="small muted">这个方法对 fact(4)、TreeDepth、Hanoi(3) 都适用，考场上比"脑内模拟"可靠得多。</p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：递归 ↔ 非递归 的等价改写</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">把这两段并排看，你就明白"递归就是系统帮你开了个栈"。<b>2016-17 判断 3 的答案就藏在这里。</b></p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">汉诺塔是"指数级递归"的标准例子。考试常问：<b>n 个盘子要移动几次？</b>答 <code>2^n - 1</code>。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：答"递归必须包括迭代部分"。</b>
  2019-20 与 2020-21 单选都把这个当干扰项。<b>递归和迭代是两种并列的实现方式</b>，不是包含关系。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把递归的空间复杂度写成 $O(1)$。</b>
  递归要用栈，深度就是空间开销。阶乘 $O(n)$、二分 $O(\log n)$——<b>这是算法题第 4 问的常见失分点。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为递归一定比循环慢。</b>
  时间复杂度往往相同（如二分查找两种写法都是 $O(\log n)$），差别在<b>常数因子和栈空间</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 汉诺塔 3 个盘子需要移动几次？4 个呢？</summary>
    <div class="ex-body">
      <p>公式 $2^n-1$：3 个 → <b>7</b> 次；4 个 → <b>15</b> 次。</p>
      <p class="small muted">递推验证：T(1)=1，T(2)=2×1+1=3，T(3)=2×3+1=7，T(4)=2×7+1=15 ✔</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 递归求单链表长度，空间复杂度是多少？</summary>
    <div class="ex-body">
      <p><b>$O(n)$。</b>因为递归深度等于表长，每层一帧。写成 $O(1)$ 是错的——<b>虽然它只用了"一个指针"</b>，
      但栈帧是隐式开销，必须算。</p>
      <p class="small muted">对比：循环版求长度只用常数个变量，才是 $O(1)$。</p>
    </div>
  </details>
  <div class="quiz" data-q="s3-4-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>一个递归算法必须包括（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>递归部分</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>终止条件和递归部分</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>终止条件和迭代部分</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>迭代部分</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>没有终止条件会无限递归（栈溢出）；没有递归部分就不是递归。这是 2019-20 选 5 与 2020-21 选 5 的同一道题。</div>
  </div>
</section>
`
  },

  /* ==================== 3.5 循环队列 ==================== */
  "s3-5": {
    codes: {
      c1: {
        name: "cq_sacrifice.c", hl: [4, 10, 11], src: String.raw`/* 方案一（教材默认）：牺牲一个单元来区分空与满 */
#define MAXSIZE 50
typedef struct {
    ElemType data[MAXSIZE];
    int front, rear;      /* front 指向队头元素；rear 指向队尾元素的【下一个】位置 */
} SqQueue;

void InitQueue(SqQueue &Q) { Q.front = Q.rear = 0; }

bool QueueEmpty(SqQueue Q) { return Q.front == Q.rear; }               /* ★判空 */
bool QueueFull(SqQueue Q)  { return (Q.rear + 1) % MAXSIZE == Q.front; } /* ★判满（牺牲一个单元） */
int  QueueLength(SqQueue Q){ return (Q.rear - Q.front + MAXSIZE) % MAXSIZE; } /* ★队长公式 */

bool EnQueue(SqQueue &Q, ElemType x)
{
    if ((Q.rear + 1) % MAXSIZE == Q.front) return false;   /* 队满 */
    Q.data[Q.rear] = x;                                    /* ★先放 */
    Q.rear = (Q.rear + 1) % MAXSIZE;                       /* ★再移尾指针 */
    return true;
}
bool DeQueue(SqQueue &Q, ElemType &x)
{
    if (Q.front == Q.rear) return false;                   /* 队空 */
    x = Q.data[Q.front];                                   /* ★先取 */
    Q.front = (Q.front + 1) % MAXSIZE;                     /* ★再移头指针 */
    return true;
}`
      },
      c2: {
        name: "cq_tag.c", hl: [3, 7], src: String.raw`/* 方案二：加一个 tag 标志，可以不牺牲单元（2016-17 选 9 的变体思路） */
typedef struct {
    ElemType data[MAXSIZE];
    int front, rear;
    int tag;        /* ★tag=0 表示"最近一次是出队"，tag=1 表示"最近一次是入队" */
} SqQueue2;

bool QueueEmpty2(SqQueue2 Q) { return Q.front == Q.rear && Q.tag == 0; }  /* ★空：相等且刚出队 */
bool QueueFull2(SqQueue2 Q)  { return Q.front == Q.rear && Q.tag == 1; }  /* ★满：相等且刚入队 */
/* 入队后置 tag=1，出队后置 tag=0，这样就永远能区分"空"和"满" */

/* 方案三：直接设计数器 size / length
   size == 0 → 空；size == MAXSIZE → 满；队头 = (front + size) % MAXSIZE
   最简单但多占 4 字节，工程里最常用 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：5 套考了 5 次，判空条件是"必背句"</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 填 4 / 2019-20 填 3</b>：最大容量 n 的循环队列队空条件（<b>rear == front</b>）——<b>两年同题</b></li>
      <li><b>2018-19 选 4</b>：front 指队头、rear 指队尾，初始为空且第 1 个元素存 A[0] → 初始 <b>front=0, rear=n-1</b></li>
      <li><b>2019-20 选 4 / 2020-21 选 4</b>：打印机缓冲区 → <b>队列</b>（连续两年同题）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：跑道上的两个队员</h3>
  <div class="analogy">
    <span class="em">🏟</span>
    <div class="tx"><b>把队列想成环形跑道，front 是队头、rear 是队尾。</b><br>
    · 出队：front 往前挪一格；入队：rear 往前挪一格。<b>跑到尽头就绕回 0</b>（这就是 <code>% MAXSIZE</code>）。<br>
    · 问题来了：<b>front 和 rear 重合时，是"空"还是"满"？</b>两种都有可能！<br>
    · 解决：<b>规定 rear 永远指向"最后一个元素的下一个空位"，并且永远空着一个格子不用</b>——
    这样重合必是空；(rear+1)%M == front 必是满。</div>
  </div>
  <div class="prose"><p>这就是"<b>牺牲一个单元</b>"的由来。<b>容量为 MAXSIZE 的循环队列，实际最多存 MAXSIZE-1 个元素</b>——这句话是判断题常客。</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三种方案对照（必背）</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>方案</th><th>判空</th><th>判满</th><th>容量</th><th>评价</th></tr></thead>
    <tbody>
      <tr><td><b>① 牺牲一个单元</b><br>（教材默认）</td><td class="mono">front == rear</td><td class="mono">(rear+1)%M == front</td><td class="c">M-1</td><td>不用额外变量，但要浪费一格</td></tr>
      <tr><td><b>② 设标志 tag</b></td><td class="mono">front==rear &amp;&amp; tag==0</td><td class="mono">front==rear &amp;&amp; tag==1</td><td class="c">M</td><td>空间不浪费，每次操作要维护 tag</td></tr>
      <tr><td><b>③ 设计数器 size</b></td><td class="mono">size == 0</td><td class="mono">size == M</td><td class="c">M</td><td><b>最直观</b>，工程常用，多 4 字节</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">两个必须背下来的公式</div>
    $$\text{队长度} = (rear - front + M)\bmod M \qquad \text{队满} = \big[(rear+1)\bmod M == front\big]$$
    <div class="note">队长度那个 <code>+M</code> 是为了防止 <code>rear - front</code> 为负（C 语言里负数取模还是负的！）。
    <b>漏掉 +M 是代码题最常见的错。</b></div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>空看相等，满看差一</b>」—— 空是 front==rear，满是 rear 再走一步就撞上 front</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：模拟入队出队</h3>
  <div class="sop">
    <div class="st"><b>画 M 个格子排成一圈</b>（或画成一行，标上"到头绕回 0"）。</div>
    <div class="st"><b>入队：</b>写在 rear 位置，然后 rear = (rear+1) % M。</div>
    <div class="st"><b>出队：</b>读 front 位置，然后 front = (front+1) % M。</div>
    <div class="st"><b>每一步都算一次</b>队长度 <code>(rear-front+M)%M</code>，你会发现永远不会超过 M-1。</div>
  </div>
  <div class="prose">
    <p><b>真题里的"初始指针"怎么定？</b>（2018-19 选 4）</p>
    <p>题设：front 指队头元素、rear 指队尾元素（注意不是"下一个空位"），要求第 1 个元素存 A[0]。</p>
    <p>第 1 个元素入队时，要先 <code>rear = (rear+1)%n</code> 再写入 → 要写入 A[0]，初始 rear 必须是 <b>n-1</b>；
    而 front 直接指 A[0] → <b>front = 0</b>。答案 <b>(0, n-1)</b>。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：牺牲单元版 + tag 版</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">三个黄色行就是全部考点：<b>判满</b>、<b>先放后移</b>、<b>先取后移</b>。注意入队/出队都是"先操作数据，再移动指针"。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">tag 方案告诉你"为什么可以不牺牲单元"。考试若问"还有别的办法吗"，答这个或计数器即可。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：判满写成 <code>rear == front</code>。</b>
  那和判空撞车了！<b>判满是 <code>(rear+1)%M == front</code></b>，差一个"1"。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：队长公式漏掉 <code>+M</code>。</b>
  当 rear 绕回前面时 <code>rear-front</code> 是负数，C 里 <code>-3 % 50</code> 还是 <b>-3</b>，不是 47。
  必须写 <code>(rear - front + M) % M</code>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为容量 M 的循环队列能存 M 个。</b>
  牺牲单元方案下<b>最多存 M-1 个</b>。要存满 M 个，数组就得开 M+1。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：入队时先移指针再放数据。</b>
  那会跳过第一个位置。顺序永远是<b>先放 <code>data[rear]</code>，再 <code>rear=(rear+1)%M</code></b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 容量 M=10 的循环队列，front=3、rear=8，队中有几个元素？若再入队 3 个，rear 变成多少？</summary>
    <div class="ex-body">
      <p>队长度 = (8-3+10)%10 = <b>5</b>。</p>
      <p>再入队 3 个：rear = (8+3)%10 = <b>1</b>（绕回）。此时队长度 = (1-3+10)%10 = <b>8</b>。</p>
      <p class="small muted">注意：此时还剩 1 个空位（M-1=9 是上限），再入队 1 个就满了。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 为什么循环队列要"牺牲一个单元"？不牺牲会怎样？</summary>
    <div class="ex-body">
      <p>因为不牺牲时，<b>队空和队满都是 front == rear</b>，无法区分。牺牲一格后，
      队满时 rear 与 front 永远"差一格"，与"相等"区分开了。</p>
      <p>不想浪费就加 tag 或计数器。</p>
    </div>
  </details>
  <div class="quiz" data-q="s3-5-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>设循环队列的最大容量为 n，队尾指针为 rear、队头指针为 front，则队空的条件是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span><code>rear == front</code></span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span><code>(rear+1) % n == front</code></span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span><code>rear == n</code></span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span><code>front == 0</code></span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>空是"相等"，满是"差一格"。B 是判满条件。<b>这是 2018-19 填空 4 与 2019-20 填空 3 的原题。</b></div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">填空 3：队空条件 rear==front · 选 4：打印机缓冲区是队列</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">填空 4 + 选 4：队空条件 / 循环队列初始指针</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">选 4：打印机缓冲区（与上一年同题）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 3.6 链队列 ==================== */
  "s3-6": {
    codes: {
      c1: {
        name: "linkqueue.c", hl: [5, 8, 14, 15], src: String.raw`typedef struct LNode {          /* 队列结点 */
    ElemType data;
    struct LNode *next;
} LNode;
typedef struct {                /* 链队列：头尾两个指针 */
    LNode *front, *rear;        /* front 指向头结点，rear 指向队尾结点 */
} LinkQueue;

void InitQueue(LinkQueue &Q)
{
    Q.front = Q.rear = (LNode *)malloc(sizeof(LNode));  /* ★建头结点，两者都指向它 */
    Q.front->next = NULL;                                /* 空队列 */
}
bool QueueEmpty(LinkQueue Q) { return Q.front == Q.rear; }  /* ★判空：两个指针重合 */

bool EnQueue(LinkQueue &Q, ElemType x)
{
    LNode *s = (LNode *)malloc(sizeof(LNode));
    if (s == NULL) return false;
    s->data = x;  s->next = NULL;
    Q.rear->next = s;            /* ★挂到队尾之后 */
    Q.rear = s;                  /* ★尾指针后移（与尾插法建表一模一样） */
    return true;
}
bool DeQueue(LinkQueue &Q, ElemType &x)
{
    if (Q.front == Q.rear) return false;      /* 队空 */
    LNode *p = Q.front->next;                 /* ★真正的队头元素是头结点的后继 */
    x = p->data;
    Q.front->next = p->next;                  /* 摘链 */
    if (Q.rear == p) Q.rear = Q.front;        /* ★★队列只剩一个元素时，删完要重置 rear */
    free(p);
    return true;
}`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：1 分选择题，但有个"坑"值 2 分</h3>
  <div class="prose">
    <ul>
      <li><b>2016-17 选 10</b>：用单链表表示的链式队列，队头在链表的（<b>链头</b>）位置</li>
      <li>隐含考点：<b>删除最后一个元素后 rear 必须重置</b>——这是链队列唯一容易写错的地方，也是 408 改错题的常客</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：一根绳子两头拉</h3>
  <div class="analogy">
    <span class="em">🧵</span>
    <div class="tx"><b>链队列 = 一根绳子，一头进（队尾 rear）、一头出（队头 front）。</b><br>
    · 入队：在 <b>rear</b> 那端接一个新结点，rear 往前移 —— 这不就是<b>尾插法</b>吗？<br>
    · 出队：从 <b>front</b> 那端剪掉一个结点 —— 这就是<b>删除首元结点</b>。<br><br>
    所以链队列的技巧你其实已经会了：<b>入队=尾插，出队=删首元，只是要同时维护两个指针</b>。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：为什么队头在"链头"？</h3>
  <div class="formula">
    <div class="lab">队列的两个操作方向决定了指针位置</div>
    <p style="margin:6px 0;font-size:14px">
    队列要求：<b>一端进、另一端出</b>，且进出都必须是 $O(1)$。<br>
    单链表只有"头"这一端是 $O(1)$ 插入/删除的（有头结点、有 front 指针）；尾端若没有 rear 指针，插入就要 $O(n)$。<br>
    → 所以：<b>队头放在链头</b>（front 指向头结点，出队删首元），<b>队尾放在链尾</b>（rear 指向尾结点，入队尾插）。
    </p>
    <div class="note">这就是 2016-17 单选 10 的完整推理：<b>队头在链头，队尾在链尾</b>。若反过来（头进尾出），两个操作都会变成 $O(n)$。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>对比项</th><th>循环队列（顺序）</th><th>链队列</th></tr></thead>
    <tbody>
      <tr><td>判空</td><td class="mono">front == rear</td><td class="mono">front == rear（都指向头结点）</td></tr>
      <tr><td>判满</td><td class="mono">(rear+1)%M == front</td><td><b>不存在</b>（动态申请）</td></tr>
      <tr><td>容量</td><td>固定 M-1</td><td>理论上无限（受内存限制）</td></tr>
      <tr><td>空间</td><td>连续，无指针开销</td><td>每个结点多一个指针</td></tr>
      <tr><td>适用</td><td>长度可预估（如缓冲区）</td><td>长度变化大</td></tr>
    </tbody>
  </table></div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：链队列出队的三个边界</h3>
  <div class="sop">
    <div class="st"><b>队空</b>（front==rear）：直接返回失败。</div>
    <div class="st"><b>一般情况</b>：<code>p = front-&gt;next</code>，摘链，free。</div>
    <div class="st"><b>只剩一个元素</b>（<code>rear == p</code>）：删完后<b>必须让 rear = front</b>，否则 rear 变野指针。</div>
  </div>
  <div class="prose"><p class="small muted">第 3 条是唯一的难点，也几乎是唯一的考点。记住：<b>rear 永远必须指向一个真实存在的结点</b>。</p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：链队列全套</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">四行黄色标记：<b>建头结点</b>、<b>判空</b>、<b>尾插两步</b>、<b>删到只剩一个时重置 rear</b>。
  最后这一条如果漏了，下一次入队就会往已释放的内存上挂——崩溃点离错误点很远，最难查。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：出队时忘了判断"只剩一个元素"。</b>
  删完之后 <code>rear</code> 还指着已释放的结点。下一次入队 <code>Q.rear-&gt;next = s</code> 就写到了垃圾内存。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把队头写在链尾。</b>
  <code>front</code> 在链尾的话，出队要找到它的前驱——$O(n)$。队列的意义就没了。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为链队列有"队满"。</b>
  链队列动态申请，<b>只有内存不足，没有队满条件</b>。这和循环队列是本质区别。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 带头结点的链队列为空时，front 和 rear 的关系是？</summary>
    <div class="ex-body">
      <p><b>front == rear，且都指向头结点</b>（此时 <code>front-&gt;next == NULL</code>）。</p>
      <p class="small muted">注意不是 <code>front == NULL</code>——那是"不带头结点"的写法。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 链队列中删除最后一个元素后，若忘记重置 rear，会发生什么？</summary>
    <div class="ex-body">
      <p><code>rear</code> 仍指向已被 <code>free</code> 的结点（悬空指针）。下次入队执行 <code>Q.rear-&gt;next = s</code> 时，
      写的是已释放内存——<b>行为未定义，可能崩溃，也可能悄悄破坏别处数据</b>。</p>
    </div>
  </details>
  <div class="quiz" data-q="s3-6-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>用单链表（带头结点）表示链式队列时，队头位于（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>链头（头结点之后）</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>链尾</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>链中</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>不能确定</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>出队要删首元结点（$O(1)$），所以队头在链头；入队用尾指针尾插（$O(1)$），队尾在链尾。
    <b>2016-17 单选 10 原题。</b></div>
  </div>
</section>
`
  }

});
