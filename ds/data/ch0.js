/* ============================================================
   data/ch0.js — 第 0 章 C 语言指针与结构体前置通关营
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {

  /* ==================== 0.1 内存地址与指针直觉 ==================== */
  "s0-1": {
    codes: {
      c1: {
        name: "addr.c", hl: [3, 4, 5], src: String.raw`#include <stdio.h>
int main(void) {
    int a = 10;              /* 在内存里开一个 4 字节的格子，起名叫 a，放进 10 */
    int *p = &a;             /* 再开一个 8 字节的格子叫 p，里面放的是 a 的门牌号 */
    printf("a 的值      = %d\n", a);         /* 10        —— 柜子里的东西 */
    printf("a 的地址    = %p\n", (void *)&a); /* 0x7ffd…  —— 柜子的门牌号 */
    printf("p 的值      = %p\n", (void *)p);  /* 同上，p 里存的就是这个号 */
    printf("p 自己的地址= %p\n", (void *)&p); /* 另一个号：p 这个柜子也有门牌 */
    printf("*p 的值     = %d\n", *p);        /* 10        —— 按号取物 */
    *p = 99;                                  /* 按号开柜，把里面的东西换成 99 */
    printf("a 现在变成  = %d\n", a);         /* 99 —— a 和 *p 是同一个柜子！ */
    return 0;
}`
      },
      c2: {
        name: "ptr_type.c", hl: [2, 3], src: String.raw`int a = 0x12345678;
int  *pi = &a;             /* 指向 int：解引用读 4 个字节 */
char *pc = (char *)&a;     /* 指向 char：解引用只读 1 个字节 */

printf("%d\n", *pi);   /* 305419896（完整 4 字节） */
printf("%d\n", *pc);   /* 120（0x78，只读到最低那 1 个字节） */
/* 结论：指针的"类型"决定了 *(解引用) 时要读几个字节、以及 p+1 走多远 */`
      },
      c3: {
        name: "step.c", hl: [3, 4], src: String.raw`int  a[3] = {1, 2, 3};
int *p = a;                       /* 数组名就是首元素地址 */
printf("%p\n", (void *)p);        /* 假设 0x1000 */
printf("%p\n", (void *)(p + 1));  /* 0x1004 —— 加了 sizeof(int)=4，不是加 1 */
char *q = (char *)p;
printf("%p\n", (void *)(q + 1));  /* 0x1001 —— char 步长才是 1 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>这一章不直接考，但每道链表题都在考它</h3>
  <div class="prose">
    <p>第 0 章在卷面上<b>没有独立分值</b>，但它决定了三件事：</p>
    <ul>
      <li><b>填空题</b>：5 套卷子里有 3 套考了「单链表插入/删除的语句」，那正是本章内容（2016-17 填空 2、2018-19 填空 2、2019-20 填空 2）。</li>
      <li><b>算法大题</b>：15~20 分的单链表编程题，写不出 <code>p = p-&gt;next</code> 就一分没有。</li>
      <li><b>第 5 章二叉树</b>：所有递归遍历都建立在「函数调用 = 压栈」这个直觉上。</li>
    </ul>
    <p class="small muted">所以这一章的正确心态是：<b>不求快，求「看得见」</b>。下面每一节都配内存格子图，请一定在纸上跟着画一遍。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：内存就是一排带门牌号的储物柜</h3>
  <div class="analogy">
    <span class="em">🗄</span>
    <div class="tx"><b>把内存想成游泳馆的储物柜。</b><br>
    每个柜子有一个<b>门牌号</b>（地址，比如 0x7ffd1234），柜子里可以放东西（值）。<br>
    · <b>变量</b> = 你给某个柜子起的<b>外号</b>（<code>int a</code> 就是「3 号柜」）<br>
    · <code>&amp;a</code> = 查这个外号对应的<b>门牌号</b><br>
    · <b>指针变量</b> = 一个<b>专门用来抄门牌号的小本子</b>（<code>int *p</code>）<br>
    · <code>*p</code> = 翻本子、按号码去开那个柜子</div>
  </div>
  <div class="prose">
    <p>关键的一句：<b>指针不是"特殊的东西"，它就是一个普通变量，只不过里面存的是地址而不是数字。</b></p>
    <p>所以「指针占几个字节」有确定答案：<b>64 位系统上永远是 8 字节</b>（门牌号长度固定），
    跟它指向 <code>int</code> 还是 <code>double</code> 无关。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：<code>*</code> 和 <code>&amp;</code> 各有两副面孔</h3>
  <div class="prose">
    <p>零基础最容易晕的地方，就是这两个符号在<b>不同位置</b>含义完全不同。请把这张表抄在笔记本第一页：</p>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>写法</th><th>出现位置</th><th>读作</th><th>含义</th></tr></thead>
    <tbody>
      <tr><td class="mono">int *p;</td><td>类型声明里</td><td>「p 是 int 指针」</td><td>声明一个能存 int 地址的变量</td></tr>
      <tr><td class="mono">*p</td><td>表达式里</td><td>「p 指向的那个东西」</td><td><b>解引用</b>：按地址去取值（可读可写）</td></tr>
      <tr><td class="mono">&amp;a</td><td>表达式里</td><td>「a 的地址」</td><td><b>取地址</b>：拿到门牌号</td></tr>
      <tr><td class="mono">int &amp;r = a;</td><td>类型声明里（C++）</td><td>「r 是 a 的别名」</td><td><b>引用</b>：不是指针，是同一个柜子的第二个外号（0.3 节细讲）</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">一句话记牢</div>
    <p style="margin:6px 0;font-size:14.5px"><b>声明看右边，使用看左边。</b><br>
    声明 <code>int *p</code> 里的 <code>*</code> 是「我是个指针」的标记；<br>
    使用 <code>*p</code> 里的 <code>*</code> 才是「去那个地址取值」的动作。</p>
  </div>
  <div class="prose">
    <h4>指针的步长：<code>p+1</code> 到底加了多少？</h4>
    <p>答案：<b>加了 <code>sizeof(指针指向的类型)</code> 个字节</b>。<code>int *</code> 加 4，<code>char *</code> 加 1，<code>LNode *</code> 加一个结点的大小。</p>
    <p>这就是为什么第 4 章 <code>A[i][j]</code> 的地址公式里总有一个「每个元素占几个存储单元」——本质都是步长。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：看到指针题，先画「三列格子图」</h3>
  <div class="sop">
    <div class="st"><b>画两列：</b>左边写「变量名」，右边写「值」。值这一列里，普通变量写数字，指针写箭头 + 目标变量名。</div>
    <div class="st"><b>标地址：</b>在变量名上方随便编一个地址（如 0x100、0x104），指针的值就填那个地址。</div>
    <div class="st"><b>执行一句、改一次图：</b><code>*p = 99</code> 就去 p 箭头指着的那个格子里改数字；<code>p = &amp;b</code> 就把 p 的箭头改指向 b。</div>
    <div class="st"><b>对照检查：</b>题目问 <code>a</code> 的值，就看 a 那个格子里现在写着什么——不要凭感觉，看你的图。</div>
  </div>
  <div class="prose"><p class="small muted">这套图画熟了，第 2 章单链表的插入删除（箭头改指向）就是同一件事，只是格子之间有 <code>next</code> 相连。</p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：把「看不见的地址」打印出来</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">自己跑一遍，把输出抄下来。注意 <code>&amp;a</code> 与 <code>p</code> 打印出来<b>是同一个数</b>，而 <code>&amp;p</code> 是另一个数——这就是「p 也有自己的柜子」。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">这段解释了<b>为什么指针必须区分类型</b>：类型决定了「一次读几个字节」。</p></div>
  <div class="code-slot" data-code="c3"></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：<code>int *p;</code> 之后直接 <code>*p = 5;</code></b>
  p 里是随机垃圾值（野指针），写进去可能直接让程序崩，也可能悄悄改坏别的变量。
  <b>声明指针时要么给初值，要么置 NULL。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把 <code>p</code> 和 <code>*p</code> 混着用。</b>
  <code>printf("%d", p)</code> 打印的是地址（格式符该用 <code>%p</code>），<code>printf("%d", *p)</code> 才是值。
  考试改错题最爱在这里埋雷。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为 <code>p+1</code> 是地址加 1。</b>
  <code>int *p</code> 的 <code>p+1</code> 是加 4 个字节；这在数组、链表遍历里都对，但在「按字节拷贝」的题里必须强转 <code>char *</code>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 下面程序输出什么？<code>int a=5,b=8; int *p=&amp;a,*q=&amp;b; *p=*q; printf("%d,%d",a,b);</code></summary>
    <div class="ex-body">
      <p><b>逐步走</b>：<code>*p = *q</code> 是「把 q 指向的<b>值</b>（8）赋给 p 指向的<b>格子</b>」，所以 a 变成 8。</p>
      <p><b>答案</b>：8,8。注意 <code>*p=*q</code> <b>不会</b>让 p 改指向 b——那是 <code>p=q</code> 才做的事。</p>
      <p class="small muted">对比记忆：<code>p=q</code> 改箭头，<code>*p=*q</code> 改值。这四个字符的差别，是无数人的第一道坎。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ <code>int a[5]; int *p=a; printf("%d", (int)(&amp;a[3]-&amp;a[0]));</code> 输出？</summary>
    <div class="ex-body">
      <p>两个同类型指针相减，结果是<b>相隔的元素个数</b>，不是字节数。所以输出 <b>3</b>。</p>
      <p>若写成 <code>(char*)&amp;a[3] - (char*)&amp;a[0]</code>，结果才是 12（3×4 字节）。</p>
    </div>
  </details>
  <div class="quiz" data-q="s0-1-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>在 64 位系统中，<code>sizeof(int *)</code> 的值是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>4</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>取决于它指向什么类型</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>8</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>16</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>指针存的是地址，64 位系统地址长度固定 8 字节，与指向类型无关。<b>「类型」影响的是解引用读几个字节和步长，不影响指针自身大小。</b></div>
  </div>
</section>
`
  },

  /* ==================== 0.2 struct / typedef / -> ==================== */
  "s0-2": {
    codes: {
      c1: {
        name: "struct_basic.c", hl: [8, 9, 10], src: String.raw`struct student {        /* 定义一种"档案卡"的格式（此时还没分配内存） */
    int  no;            /* 学号 */
    char name[20];      /* 姓名 */
    int  score;         /* 成绩 */
};                      /* ← 这个分号千万不能少，考试改错常考 */

int main(void) {
    struct student s;                 /* 现在才真正开出一张卡 */
    s.no = 1001;                      /* 用变量访问成员：点号 . */
    struct student *p = &s;           /* p 指向这张卡 */
    p->score = 90;                    /* 用指针访问成员：箭头 -> */
    printf("%d %d\n", s.score, (*p).score);  /* 90 90，两种写法完全等价 */
    return 0;
}`
      },
      c2: {
        name: "typedef_lnode.c", hl: [4, 9], src: String.raw`/* 教材/考试的标准写法，一字不差地背下来 */
typedef struct LNode {
    ElemType      data;      /* 数据域 */
    struct LNode *next;      /* 指针域：指向"和自己同类型"的结点 */
} LNode, *LinkList;

/* 这一句同时干了三件事： */
/* ① 定义了一个结构体类型 struct LNode */
/* ② 给它起别名 LNode      → 以后写 LNode 就等于 struct LNode */
/* ③ 给"指针类型"起别名 LinkList → LinkList 等价于 LNode * */

/* 于是下面两种写法完全等价： */
LNode    *p;   /* 明说：p 是结点指针 */
LinkList  p;   /* 同义：LinkList 本身就是"结点指针"这个类型 */`
      },
      c3: {
        name: "self_ref.c", hl: [3], src: String.raw`/* 为什么 next 前面必须写 struct LNode * 而不能写 LNode * ？ */
typedef struct LNode {
    int data;
    struct LNode *next;   /* ✔ 正确：此时 LNode 这个别名还没生效 */
    /* LNode *next; */    /* ✘ 错误：编译器还不知道 LNode 是什么 */
} LNode, *LinkList;
/* 这是"先有鸡还是先有蛋"的经典问题：结构体内部只能用 struct 标签自引用 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：算法大题的 2 分「白送分」</h3>
  <div class="prose">
    <p>评分标准里，算法设计题的第 ② 步固定是「<b>给出单链表结点的数据类型定义</b>」，值 <b>2 分</b>：</p>
    <ul>
      <li>2019-20 / 2020-21：算法题 15 分 = 思想 3 + <b>结构体 2</b> + 代码 8 + 复杂度 2</li>
      <li>2018-19：算法题 20 分，结构体定义含在代码 12 分里</li>
    </ul>
    <p>也就是说：<b>只要你能默写出那 4 行 <code>typedef</code>，开场就先拿 2 分</b>，哪怕后面的代码写不出来。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：结构体是「一张档案卡」</h3>
  <div class="analogy">
    <span class="em">🗂</span>
    <div class="tx"><b>数组是「一排同样的抽屉」，结构体是「一张多栏表格」。</b><br>
    学生档案卡上有：学号、姓名、成绩——<b>类型不同，但属于同一个人</b>。<br>
    链表结点也一样：<code>data</code>（数据）+ <code>next</code>（指向下一个结点的线）。
    这张卡 + 那根线，就是链表的最小单位。</div>
  </div>
  <div class="prose">
    <p>而 <code>struct LNode</code> 里的 <code>next</code> 是个<b>指向自己的指针</b>——就像档案卡背面写着「下一张卡在哪个抽屉」。
    <b>卡片靠这个号码串成一条链，这就是链表。</b></p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：<code>.</code> 与 <code>-&gt;</code> 的唯一区别</h3>
  <div class="formula">
    <div class="lab">访问成员的两种写法</div>
    <p style="margin:6px 0;font-size:14.5px">
    <b>变量.成员</b>　　<code>s.data</code>　　（左边是<b>结构体变量</b>）<br>
    <b>指针-&gt;成员</b>　<code>p-&gt;data</code>　　（左边是<b>结构体指针</b>）<br>
    等价关系：<code>p-&gt;data</code> ≡ <code>(*p).data</code>
    </p>
    <div class="note">记忆：<b>点号前面是"东西"，箭头前面是"地址"。</b><code>p-&gt;data</code> 读作「p 指向的那个结点的 data」。</div>
  </div>
  <div class="prose">
    <h4>把 <code>typedef struct LNode {...} LNode, *LinkList;</code> 拆开看</h4>
    <p>这句声明是全书出现频率最高的一行，也是最多人「会抄不会讲」的一行。它等价于下面三段：</p>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>等价拆解</th><th>含义</th></tr></thead>
    <tbody>
      <tr><td class="mono">struct LNode { ElemType data; struct LNode *next; };</td><td>定义结构体类型，正式名字叫 <code>struct LNode</code></td></tr>
      <tr><td class="mono">typedef struct LNode LNode;</td><td>给类型起短名：以后 <code>LNode</code> = <code>struct LNode</code></td></tr>
      <tr><td class="mono">typedef struct LNode *LinkList;</td><td>给「指向该结构体的指针」起名：<code>LinkList</code> = <code>LNode *</code></td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>一句话：</b><code>LNode</code> 是<b>结点</b>，<code>LinkList</code> 是<b>结点指针</b>——<code>LNode *p</code> 与 <code>LinkList p</code> 是同一种东西</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：默写那 4 行（考前闭眼写 10 遍）</h3>
  <div class="sop">
    <div class="st">写 <code>typedef struct LNode {</code> —— <b>LNode 这个名字先出现一次，作为标签</b>。</div>
    <div class="st">写 <code>ElemType data;</code>（教材用 ElemType / int 都对，题目说整数就写 <code>int</code>）。</div>
    <div class="st">写 <code>struct LNode *next;</code> —— 注意<b>必须带 struct</b>，这是唯一会扣分的细节。</div>
    <div class="st">写 <code>} LNode, *LinkList;</code> —— <b>花括号后面这个分号不能漏</b>，漏了编译器会报一串莫名其妙的错。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：从「档案卡」到「链表结点」</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">先用普通结构体建立直觉：<code>s.score</code> 与 <code>p-&gt;score</code> 改的是<b>同一张卡</b>。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small"><b>这就是考试要默写的那 4 行</b>（黄色高亮）。注意第 9 行的 <code>*LinkList</code> 前面的星号——它在给「指针类型」起名。</p></div>
  <div class="code-slot" data-code="c3"></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：typedef 之后还画蛇添足写 <code>struct</code>。</b>
  既然 <code>LNode</code> 已经是类型名，就写 <code>LNode *p;</code>；如果没 typedef，就<b>必须</b>写 <code>struct LNode</code>。
  两者不能混着来——<code>LNode</code> 前面再加 <code>struct</code> 会报「未定义的类型」。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：对结构体变量用箭头。</b>
  <code>s-&gt;data</code>（s 是变量）会编译报错；<code>p.data</code>（p 是指针）也会报错。记住：<b>左值是指针用箭头，是实体用点</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为 <code>LNode</code> 和 <code>LinkList</code> 可以互换。</b>
  <code>LNode L;</code> 会真的开出一整个结点（约 16 字节）；<code>LinkList L;</code> 只开 8 字节的指针。<b>一个是卡，一个是卡的号码。</b></div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 判断：<code>typedef struct { int data; } Node;</code> 之后可以直接写 <code>struct Node n;</code> 吗？</summary>
    <div class="ex-body">
      <p><b>不能。</b>这种写法叫「匿名结构体 + typedef」，它<b>只有别名 <code>Node</code>，没有标签 <code>Node</code></b>。
      所以只能写 <code>Node n;</code>。</p>
      <p class="small muted">对比：<code>typedef struct LNode {...} LNode;</code> 既有标签又有别名，两种写法都行。考试里按教材写法（带标签）最保险。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 已知 <code>LNode *p</code>，下列哪个<b>不能</b>表示 p 所指结点的 data？<br>A. <code>p-&gt;data</code>　B. <code>(*p).data</code>　C. <code>*p.data</code>　D. <code>(*(&amp;(*p))).data</code></summary>
    <div class="ex-body">
      <p><b>答案 C</b>。因为 <code>.</code> 的优先级高于 <code>*</code>，<code>*p.data</code> 被解释成 <code>*(p.data)</code>——而 p 是指针，没有成员，
      直接编译错误。<b>这也是 C 语言要发明 <code>-&gt;</code> 这个符号的原因。</b></p>
    </div>
  </details>
  <div class="quiz" data-q="s0-2-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>在 <code>typedef struct LNode { int data; struct LNode *next; } LNode, *LinkList;</code> 之后，下列说法<b>错误</b>的是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span><code>LNode *p;</code> 与 <code>LinkList p;</code> 等价</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span><code>LinkList *p;</code> 表示 p 是一个结点</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span><code>LNode a[10];</code> 是合法的</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span><code>struct LNode *q;</code> 也是合法的</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b><code>LinkList</code> 本身就是 <code>LNode *</code>，所以 <code>LinkList *p</code> 是 <code>LNode **p</code>（二级指针，指向"结点指针"），<b>不是结点</b>。B 错误。</div>
  </div>
</section>
`
  },

  /* ==================== 0.3 值传递 / 指针 / 引用 ==================== */
  "s0-3": {
    codes: {
      c1: {
        name: "swap_value.c", hl: [3, 4, 5], src: String.raw`void swap(int x, int y)   /* 值传递：x、y 是 a、b 的"复印件" */
{
    int t = x;            /* ★改的是复印件 */
    x = y;
    y = t;
}                         /* 函数一结束，复印件被销毁，a、b 纹丝不动 */

int main(void) {
    int a = 1, b = 2;
    swap(a, b);
    printf("%d %d\n", a, b);   /* 输出 1 2 —— 交换失败！ */
}`
      },
      c2: {
        name: "swap_ptr.c", hl: [3, 4, 5], src: String.raw`void swap(int *x, int *y)  /* 指针传递：x 收到的是 a 的地址 */
{
    int t = *x;            /* ★按地址去 a 的格子里取 1 */
    *x = *y;               /* ★把 b 的值写进 a 的格子 */
    *y = t;                /* ★把 1 写进 b 的格子 */
}
/* 关键：函数里改的不是 x、y 本身，而是它们"指向的格子" */

int main(void) {
    int a = 1, b = 2;
    swap(&a, &b);          /* 传地址 */
    printf("%d %d\n", a, b);   /* 输出 2 1 —— 成功 */
}`
      },
      c3: {
        name: "swap_ref.cpp", hl: [1, 3], src: String.raw`void swap(int &x, int &y)  /* 引用传递（C++）：x 就是 a 的"别名" */
{
    int t = x;   /* 这里的 x 不是复印件，就是 a 本人 */
    x = y;
    y = t;
}
/* 调用时和值传递写法一样：swap(a, b); 不用写 & */

/* 教材里到处出现的 InitList(LinkList &L) 就是这种写法。
   纯 C 没有引用，等价写法是二级指针：
   void InitList(LinkList *L) { *L = (LNode*)malloc(sizeof(LNode)); (*L)->next = NULL; }
   调用：InitList(&L); */`
      },
      c4: {
        name: "initlist.c", hl: [3, 12], src: String.raw`/* ===== 版本 A：教材写法（C++ 引用）===== */
void InitList(LinkList &L)          /* ★L 是实参的别名 */
{
    L = (LNode *)malloc(sizeof(LNode));  /* ★改的是"实参本身"：让它指向新头结点 */
    if (L == NULL) return;               /* 申请失败保护 */
    L->next = NULL;                      /* 头结点的 next 置空 = 空表 */
}

/* ===== 版本 B：如果不加 & ，会发生什么？===== */
void InitList_WRONG(LinkList L)     /* 值传递：L 只是实参的复印件 */
{
    L = (LNode *)malloc(sizeof(LNode));  /* 只改了复印件 */
    L->next = NULL;
}   /* 函数返回后，实参仍然是 NULL —— 白干 */

/* ===== 版本 C：纯 C 的二级指针写法 ===== */
void InitList_C(LinkList *L)
{
    *L = (LNode *)malloc(sizeof(LNode));
    if (*L == NULL) return;
    (*L)->next = NULL;
}
/* 调用：InitList_C(&L); */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：全书最贵的一节</h3>
  <div class="prose">
    <p>这一节不直接出题，但它决定了你能不能<b>看懂教材上的每一段链表代码</b>，也决定了算法大题能不能写对。</p>
    <ul>
      <li>教材里满屏的 <code>InitList(LinkList &amp;L)</code>、<code>CreateList_H(LinkList &amp;L, ...)</code>——那个 <code>&amp;</code> 让无数人卡住。</li>
      <li>历年算法大题的标准答案里，函数头都是 <code>void DeleteEqualNode(LinkList head, int n)</code> 这种<b>不带 &amp;</b> 的写法，为什么？</li>
      <li>填空题「删除 p 的后继 s」答案是 <code>p-&gt;next = s-&gt;next</code>——为什么这样就能改到链？</li>
    </ul>
    <p class="small muted">看懂本节，上面三个问题的答案都是同一句话：<b>你改的是「指针指向的格子」还是「指针本身」？</b></p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：复印件 / 门牌号 / 别名</h3>
  <div class="analogy">
    <span class="em">📄</span>
    <div class="tx"><b>你要我帮你改一份文件，有三种给法：</b><br>
    ① <b>值传递</b>：你把文件<b>复印</b>一份给我。我在复印件上怎么改，你的原件都不变。<br>
    ② <b>指针传递</b>：你把<b>门牌号</b>给我。我拿着号去你家，直接在原件上改——改得动。<br>
    ③ <b>引用传递</b>：你直接说「<b>我家就是你家</b>」。我写的每个字都落在你原件上，连"按门牌号找"这一步都省了。</div>
  </div>
  <div class="prose">
    <p>对应到 C 语言：函数调用时，<b>实参的值被复制一份给形参</b>——这是铁律，永远如此。</p>
    <p>所以「指针传递能改到实参」并没有破坏铁律，而是：<b>被复制的那个值是地址，而地址指向的东西没被复制。</b>
    你在函数里通过这个地址改的，是真正的原件。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：一句话判断「能不能改到实参」</h3>
  <div class="formula">
    <div class="lab">黄金判据</div>
    <p style="margin:6px 0;font-size:15px"><b>看函数体里改的是 <code>L</code> 还是 <code>*L</code> / <code>L-&gt;x</code>。</b></p>
    <p style="margin:6px 0;font-size:13.8px">
    · 改 <code>L-&gt;next</code>、<code>p-&gt;data</code> → 改的是<b>别人家的东西</b>，传值就够（<code>LinkList L</code> 即可）<br>
    · 改 <code>L</code> 本身（如 <code>L = malloc(...)</code>） → 改的是<b>指针自己</b>，必须 <code>LinkList &amp;L</code>（C++）或 <code>LinkList *L</code>（纯 C）</p>
    <div class="note">教材为什么给所有链表函数都加 <code>&amp;</code>？因为<b>加了一劳永逸</b>——不管改不改指针本身都能用。这是工程习惯，不是语法必需。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>写法</th><th>形参是什么</th><th>能否改变实参指向</th><th>典型场景</th></tr></thead>
    <tbody>
      <tr><td class="mono">void f(LinkList L)</td><td>指针的<b>副本</b></td><td class="badge-no">不能</td><td>只遍历、只改结点内容（如 <code>L-&gt;next</code>）</td></tr>
      <tr><td class="mono">void f(LinkList &amp;L)</td><td>实参的<b>别名</b>（C++）</td><td class="badge-ok">能</td><td>初始化、头插建表、销毁、逆置（可能要换头）</td></tr>
      <tr><td class="mono">void f(LinkList *L)</td><td>指向指针的<b>指针</b>（纯 C）</td><td class="badge-ok">能（写 <code>*L</code>）</td><td>同上，纯 C 环境</td></tr>
      <tr><td class="mono">void f(LNode n)</td><td>整个结点的<b>副本</b></td><td class="badge-no">不能</td><td>几乎不用（结构体拷贝代价大）</td></tr>
    </tbody>
  </table></div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：三步判断函数能不能生效</h3>
  <div class="sop">
    <div class="st"><b>找函数头：</b>形参有没有 <code>&amp;</code>、有没有 <code>*</code>？没有 → 形参全是副本。</div>
    <div class="st"><b>看赋值目标：</b>函数体里对形参写的赋值语句，左边是 <code>L</code> 还是 <code>L-&gt;…</code> 还是 <code>*L</code>？</div>
    <div class="st"><b>下结论：</b>左边是 <code>L</code>（光杆）→ 实参不变；左边带 <code>-&gt;</code> 或 <code>*</code> → 实参指向的内容变了。</div>
  </div>
  <div class="prose"><p class="small muted">用这个 SOP 去看教材任何一段链表代码，30 秒就能判断它到底改了什么。这也是「改错题」的通用解法。</p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：三个 swap 与三个 InitList</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">① 值传递：<b>交换失败</b>。这就是先修教程【案例 8】要解决的那个问题。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">② 指针传递：<b>成功</b>。注意函数里写的是 <code>*x</code> 而不是 <code>x</code>——这一个星号是全节的灵魂。</p></div>
  <div class="code-slot" data-code="c3"></div>
  <div class="prose"><p class="small">③ 引用传递：调用处不写 <code>&amp;</code>，函数里也不写 <code>*</code>，因为 <code>x</code> 就是 <code>a</code>。</p></div>
  <div class="code-slot" data-code="c4"></div>
  <div class="prose"><p class="small">④ 三个 InitList 摆在一起，你就能一眼看出：<b>只有带 <code>&amp;</code> 或 <code>*</code> 的版本才真的把 L 指向了新结点。</b></p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为「传了指针就一定改得动」。</b>
  <code>void f(LinkList L) { L = (LNode*)malloc(...); }</code> —— 传的确实是指针，但改的是<b>指针自己（副本）</b>，实参照样是 NULL。
  <b>「传指针」和「改指针指向的东西」是两件事。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：在纯 C 里照抄教材的 <code>&amp;L</code>。</b>
  <code>&amp;</code> 是 C++ 语法，<code>.c</code> 文件里编译不过（MSVC 会报「此处需要类型说明符」之类）。
  <b>纯 C 请改用 <code>LinkList *L</code> + <code>*L</code>，调用时写 <code>InitList(&amp;L)</code>。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：二级指针少写一个星号。</b>
  <code>void InitList(LinkList *L) { L = malloc(...); }</code> —— 少写的这个 <code>*</code> 让整段失效。
  口诀：<b>二级指针，赋值要带星</b>（<code>*L = …</code>，成员访问写 <code>(*L)-&gt;next</code>）。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 教材写 <code>void ListInsert(LinkList &amp;L, int i, ElemType e)</code>，这里的 <code>&amp;</code> 是必需的吗？</summary>
    <div class="ex-body">
      <p><b>不是必需的</b>，但也没错。因为 <code>ListInsert</code> 只改 <code>L-&gt;next</code> 这类成员，不改 <code>L</code> 本身，
      所以写成 <code>LinkList L</code> 完全一样能工作。</p>
      <p>而 <code>InitList(LinkList &amp;L)</code> 里的 <code>&amp;</code> <b>是必需的</b>——因为它要执行 <code>L = malloc(...)</code>，把实参本身指出去。</p>
      <p class="small muted">考试答题建议：按教材统一写 <code>&amp;</code>，既不会错，也和评分标准一致；但你要<b>心里清楚</b>哪些是必需的。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 下面函数调用后，主函数里的 L 是什么？<br><code>void f(LinkList L){ L = (LNode*)malloc(sizeof(LNode)); L-&gt;data = 1; }</code></summary>
    <div class="ex-body">
      <p><b>L 仍然是原来的值（可能是 NULL）</b>，并且<b>内存泄漏</b>了——新申请的结点没有任何人记得它的地址。</p>
      <p>这是最典型的「值传递 + 改指针本身」错误。改法：<code>void f(LinkList &amp;L)</code>。</p>
    </div>
  </details>
  <div class="quiz" data-q="s0-3-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>已知 <code>void Del(LinkList L, int x)</code> 内部执行 <code>L-&gt;next = L-&gt;next-&gt;next;</code>（删除首元结点），调用后主函数中的链表（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>首元结点确实被删除，因为改的是 L 指向的结点</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>不变，因为 L 是值传递</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>编译错误，必须写成 LinkList &amp;L</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>整个链表丢失</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>形参 L 是副本，但副本和实参<b>指向同一个头结点</b>。改 <code>L-&gt;next</code> 改的是那个头结点的成员，所以实参看到的链确实变了。这正是「改别人家的东西，传值就够」。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">填空 2：把 s 插入 p 之后的语句（考的就是「改 next 指针」）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">填空 2：删除 p 的后继 s 的语句</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">算法题第 2 问：写出结点类型定义（2 分）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 0.4 malloc / free / 野指针 ==================== */
  "s0-4": {
    codes: {
      c1: {
        name: "malloc_node.c", hl: [3, 4], src: String.raw`#include <stdlib.h>   /* malloc、free 都在这里 */

LNode *s = (LNode *)malloc(sizeof(LNode));
/*  ↑            ↑        ↑
    强转类型      申请      要几个字节：一个结点的大小
    malloc 返回 void*，必须强转成你要的指针类型 */

if (s == NULL) {          /* ★申请可能失败（内存不足），必须判空 */
    printf("内存申请失败\n");
    return;
}
s->data = 12;             /* 现在这块内存归你了，可以放心用 */
s->next = NULL;           /* ★新结点的 next 一定要手动置空 */
/* ……使用…… */
free(s);                  /* ★不用了要还给系统 */
s = NULL;                 /* ★释放后置空，防止变成野指针 */`
      },
      c2: {
        name: "broken_chain.c", hl: [4, 5, 6], src: String.raw`/* 场景：在 p 之后插入 s，但顺序写反了 */
s->next = p->next;   /* ✔ 正确顺序：先让 s 接住后半段 */
p->next = s;         /* ✔ 再让 p 指向 s */

/* ❌ 错误顺序演示 */
p->next = s;         /* ★第 1 句：p 原来的后继地址被覆盖，后半段从此失联 */
s->next = p->next;   /* ★第 2 句：p->next 现在就是 s，于是 s->next = s —— 自环！ */
/* 结果：链表在 p 处断成两截，后半段内存再也无法访问 = 内存泄漏 + 断链 */`
      },
      c3: {
        name: "leak.c", hl: [2, 3, 4], src: String.raw`/* 销毁整条链表：头结点也要 free，且不能先 free 再取 next */
void DestroyList(LinkList L)
{
    LNode *p = L;
    while (p != NULL) {
        LNode *q = p->next;   /* ★先记住下一个 */
        free(p);              /* 再释放当前 */
        p = q;                /* 最后前进 */
    }
}
/* 反例：free(p); p = p->next;  —— p 已释放，再读 p->next 是"使用已释放内存" */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：官方答案里的两个 bug 就出在这里</h3>
  <div class="prose">
    <p>2019-20 与 2020-21 算法题的官方参考答案，有两处典型的堆内存错误（<b>本书会在对应处用红字标出</b>）：</p>
    <ul>
      <li><code>t = new int[n+1];</code> 之后写 <code>for(i=0;i&lt;n;i++) *(t+i)=0;</code>——申请了 n+1 个，只清了 n 个。</li>
      <li>删除分支里先 <code>delete p;</code> 紧接着又访问 <code>p</code>——典型的「使用已释放内存」。</li>
    </ul>
    <p class="small muted">你要做的是：<b>按官方答案的踩分点拿分，但按正确写法写代码。</b>本节教你分清这两者的边界。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：栈是「自动储物柜」，堆是「自己租的仓库」</h3>
  <div class="analogy">
    <span class="em">🏬</span>
    <div class="tx"><b>栈区（stack）</b>像游泳馆的<b>临时储物柜</b>：进场自动分配，散场自动收回。局部变量、函数参数都住这。
    特点是<b>快、小、自动</b>，但一出函数就没了。<br><br>
    <b>堆区（heap）</b>像你在外面<b>租的仓库</b>：要用 <code>malloc</code> 去租，用 <code>free</code> 去退。
    <b>你不退租，它就一直占着</b>（内存泄漏）；退了租还留着钥匙去开门，就是<b>野指针</b>。</div>
  </div>
  <div class="prose">
    <p>为什么链表必须用堆？因为链表要在<b>运行时</b>动态增加结点，而栈上的变量作用域一结束就销毁了。
    <b>用 <code>malloc</code> 申请的结点，只要你不再 <code>free</code>，它就一直在——这才让「链」能跨函数存活。</b></p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：五个必须分清的名词</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>名词</th><th>是什么</th><th>后果</th></tr></thead>
    <tbody>
      <tr><td><b>空指针 NULL</b></td><td>明确「不指向任何地方」的指针，值为 0</td><td>安全，可以判断 <code>if (p == NULL)</code></td></tr>
      <tr><td><b>野指针</b></td><td>未初始化、或 free 后未置空的指针，值是垃圾</td><td><b>崩溃 / 悄悄改坏别的变量</b>，最难查的 bug</td></tr>
      <tr><td><b>悬空指针</b></td><td>指向已 <code>free</code> 掉的内存的指针</td><td>读写它属于「使用已释放内存」，行为未定义</td></tr>
      <tr><td><b>内存泄漏</b></td><td>申请了但永远没人 <code>free</code></td><td>程序越跑越占内存，长跑必崩</td></tr>
      <tr><td><b>断链</b></td><td>改 <code>next</code> 的顺序错了，后半段无人指向</td><td>链表逻辑上"丢了"结点，且泄漏</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">malloc 与 new 的对照（教材混用两种，别慌）</div>
    <p style="margin:6px 0;font-size:13.8px">
    <code>LNode *s = (LNode*)malloc(sizeof(LNode));</code>　　← 纯 C<br>
    <code>LNode *s = new LNode;</code>　　　　　　　　　　← C++（教材也这么写）<br>
    <code>free(s);</code>　← 配 malloc　　｜　　<code>delete s;</code>　← 配 new
    </p>
    <div class="note">两者<b>不能混用</b>：<code>malloc</code> 配 <code>delete</code>、<code>new</code> 配 <code>free</code> 都是未定义行为。考试里写哪种都行，<b>只要前后配对</b>。</div>
  </div>
  <div class="mnemonic"><b>五步口诀：</b>申请 → 判空 → 使用 → 释放 → 置空</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：这段代码会不会出事？</h3>
  <div class="sop">
    <div class="st"><b>找 malloc：</b>每一处 <code>malloc</code> 有没有判 <code>NULL</code>？</div>
    <div class="st"><b>找 free：</b>每一个 <code>free</code> 之后，指针有没有置 <code>NULL</code>？之后还有没有再用它？</div>
    <div class="st"><b>找配对：</b>申请了几块内存，释放了几块？链表的每个结点都释放了吗（包括头结点）？</div>
    <div class="st"><b>找断链：</b>凡是出现 <code>p-&gt;next = ?</code> 的地方，问一句「原来的 <code>p-&gt;next</code> 还有别人记着吗」？</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：正确地造一个结点、正确地弄断一条链</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">这 10 行是「造结点」的标准动作，五步一个都不能少。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">这就是<b>断链</b>的全过程。第 2 句 <code>s-&gt;next = p-&gt;next</code> 里的 <code>p-&gt;next</code> 已经变成 s 自己了。
  去「可视化实验室 → 单链表 → ❌ 错误顺序演示」亲眼看一遍，比读十遍文字管用。</p></div>
  <div class="code-slot" data-code="c3"></div>
  <div class="prose"><p class="small">销毁链表也有顺序：<b>先记下一个，再释放当前</b>。顺序反了就是标准的使用已释放内存。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：<code>malloc(sizeof(LNode*))</code>。</b>
  这是「一个指针的大小」（8 字节），不是「一个结点的大小」（通常 16 字节）。<b>少了那个星号才是对的。</b>
  记法：<code>sizeof(类型)</code>，你要的是一整个结点的空间，所以写 <code>sizeof(LNode)</code>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：free 之后继续用。</b>
  <code>free(p); printf("%d", p-&gt;data);</code> —— 释放的是那块内存，p 这个变量还在，但它指向的东西已经不属于你了。
  <b>free 之后只做一件事：置 NULL。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：只 free 了首元结点，忘了头结点。</b>
  带头结点的链表有 n+1 个结点，要 free n+1 次。考试不考这个细节，但写代码时漏了就是泄漏。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：把 <code>p = NULL</code> 当成「删除了结点」。</b>
  那只是把这个<b>指针变量</b>清空，结点还老老实实躺在堆里，谁也找不到它了——纯泄漏。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 下面这段代码有几处问题？<br><code>LNode *p = malloc(sizeof(LNode*)); p-&gt;data = 1; free(p); p-&gt;next = NULL;</code></summary>
    <div class="ex-body">
      <p><b>三处</b>：</p>
      <ul>
        <li><code>sizeof(LNode*)</code> 只申请了 8 字节（应为 <code>sizeof(LNode)</code>），写 <code>p-&gt;data</code> 就越界了。</li>
        <li>没有判 <code>p == NULL</code>。</li>
        <li><code>free(p)</code> 之后又写 <code>p-&gt;next</code>，使用已释放内存。</li>
      </ul>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 为什么销毁链表时不能写 <code>free(p); p = p-&gt;next;</code>？</summary>
    <div class="ex-body">
      <p>因为 <code>free(p)</code> 之后，<code>p-&gt;next</code> 所读的那块内存<b>已经归还给系统</b>，内容可能已被改写（甚至被别的程序占用）。
      你读到的可能是垃圾地址，下一轮循环就会崩。</p>
      <p><b>正确</b>：<code>q = p-&gt;next; free(p); p = q;</code>——先把"下一步"抄在手上，再退租。</p>
    </div>
  </details>
  <div class="quiz" data-q="s0-4-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>在 p 所指结点之后插入 s 所指结点，正确的语句顺序是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span><code>p-&gt;next = s; s-&gt;next = p-&gt;next;</code></span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span><code>s-&gt;next = p-&gt;next; p-&gt;next = s;</code></span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span><code>s-&gt;next = p; p-&gt;next = s;</code></span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span><code>p-&gt;next = s-&gt;next; s-&gt;next = p;</code></span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>A 先改 p-&gt;next，导致后半段丢失且 s-&gt;next 指向自己；C 把 s 插到了 p 前面；D 逻辑完全反了。
    <b>这是 2018-19 填空 2 的原题，答案就是 B。</b></div>
  </div>
</section>
`
  },

  /* ==================== 0.5 数组与指针、递归调用栈 ==================== */
  "s0-5": {
    codes: {
      c1: {
        name: "array_ptr.c", hl: [3, 6], src: String.raw`int a[5] = {10, 20, 30, 40, 50};
int *p = a;            /* 数组名 = 首元素地址 = &a[0] */

printf("%d\n", a[2]);      /* 30 */
printf("%d\n", *(a + 2));  /* 30 —— 完全等价！a[i] 本质就是 *(a+i) */
printf("%d\n", *(p + 2));  /* 30 */
printf("%d\n", p[2]);      /* 30 —— 指针也能用下标写法 */

/* 注意：p 是变量可以 p++；a 是"常量指针"，a++ 编译不过 */
p++;                       /* ✔ p 现在指向 a[1] */
/* a++; */                 /* ✘ 数组名不能被赋值 */`
      },
      c2: {
        name: "sizeof_trap.c", hl: [4, 9], src: String.raw`void f(int arr[])      /* 形参写成数组，实际退化成 int * */
{
    printf("%d\n", (int)sizeof(arr));   /* ★输出 8（指针大小），不是 20！ */
}

int main(void) {
    int a[5] = {1,2,3,4,5};
    printf("%d\n", (int)sizeof(a));         /* 20 = 5 × 4，这才对 */
    f(a);
    int n = sizeof(a) / sizeof(a[0]);       /* ★求长度必须在"数组还在"的地方算 */
    printf("%d\n", n);                      /* 5 */
}`
      },
      c3: {
        name: "recursion.c", hl: [3, 4, 5], src: String.raw`/* 递归三要素：① 出口 ② 规模缩小 ③ 用子问题的解组装答案 */
int fact(int n)
{
    if (n <= 1) return 1;        /* ★① 出口：必须有，否则无限递归→栈溢出 */
    return n * fact(n - 1);      /* ★② 规模从 n 缩到 n-1  ③ 用 n × 子结果 */
}

/* 每一层调用都在"系统栈"上压一帧：保存参数 n、返回地址、局部变量 */
/* fact(5) 的栈：fact(5) → fact(4) → fact(3) → fact(2) → fact(1) 共 5 帧 */
/* 到出口后逐层"弹栈"返回：1 → 2 → 6 → 24 → 120 */`
      },
      c4: {
        name: "recursion_array.c", hl: [4, 5], src: String.raw`/* 递归求数组最大值：把"整个数组"变成"首元素 vs 剩余部分" */
int maxOf(int a[], int n)      /* n 表示考察前 n 个元素 */
{
    if (n == 1) return a[0];                 /* ★出口：只剩一个元素 */
    int m = maxOf(a, n - 1);                 /* ★子问题：前 n-1 个的最大值 */
    return a[n - 1] > m ? a[n - 1] : m;      /* ★组装：和最后一个比 */
}
/* 这个"把区间缩小一个"的思路，就是第 5 章二叉树递归遍历的雏形 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>为什么这一节要放在第 0 章最后？</h3>
  <div class="prose">
    <p>因为它是后面三大块的<b>公共地基</b>：</p>
    <ul>
      <li><b>第 4 章数组地址换算</b>：<code>A[i][j]</code> 的公式本质就是 <code>*(*(A+i)+j)</code> 的字节化。</li>
      <li><b>第 5 章二叉树遍历</b>：三种遍历都是递归，看不懂「函数调用 = 压栈」就永远背不下来。</li>
      <li><b>第 8 章快速排序</b>：<code>QuickSort(a, low, p-1)</code> 自己调自己两次，全靠递归直觉。</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：数组是「连号储物柜」</h3>
  <div class="analogy">
    <span class="em">🔢</span>
    <div class="tx"><b>数组 = 一整排连号的柜子。</b>知道第一个的门牌号（首地址），又知道每个柜子多宽（类型大小），
    就能算出任何一个的门牌号：<b>第 i 个 = 首地址 + i × 柜宽</b>。<br><br>
    所以 <code>a[i]</code> 和 <code>*(a+i)</code> 是<b>同一件事的两种写法</b>——不是"差不多"，是完全等价。
    这也解释了为什么数组下标从 0 开始：从 0 开始，<code>a[0]</code> 就是首地址本身，公式最干净。</div>
  </div>
  <div class="prose">
    <h4>递归：函数自己调用自己，靠「栈」记住回家路</h4>
    <p>每次调用都往系统栈上压一帧（参数、局部变量、返回地址）。递归到出口后，逐层弹栈返回。
    <b>「递归 = 用栈实现的循环」</b>——这句话在第 3 章会被正式证明。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念</h3>
  <div class="formula">
    <div class="lab">数组与指针的三条铁律</div>
    <p style="margin:6px 0;font-size:14px">
    ① <code>a[i]</code> ≡ <code>*(a + i)</code> ≡ <code>*(p + i)</code> ≡ <code>p[i]</code><br>
    ② <code>a</code> 是「指向首元素的常量指针」，<code>a++</code> 非法；<code>p</code> 是变量，<code>p++</code> 合法<br>
    ③ 二维：<code>a[i][j]</code> ≡ <code>*(*(a + i) + j)</code>，地址 = 基址 + (i × 列数 + j) × 元素大小
    </p>
  </div>
  <div class="formula">
    <div class="lab">递归三要素（缺一不可）</div>
    <p style="margin:6px 0;font-size:14px">
    <b>① 出口</b>（边界条件）：什么时候不再递归，直接返回<br>
    <b>② 缩小</b>：每次调用，问题规模必须变小（n → n-1 或 n/2）<br>
    <b>③ 组装</b>：用子问题的结果拼出当前问题的答案
    </p>
    <div class="note">考试里写递归，<b>先写出口再写递归体</b>。忘记出口 = 栈溢出 = 0 分。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>递归式</th><th>典型算法</th><th>复杂度</th></tr></thead>
    <tbody>
      <tr><td class="mono">T(n)=T(n-1)+O(1)</td><td>阶乘、求链表长度、单支树遍历</td><td>$O(n)$，栈深 $O(n)$</td></tr>
      <tr><td class="mono">T(n)=T(n/2)+O(1)</td><td>二分查找</td><td>$O(\log n)$</td></tr>
      <tr><td class="mono">T(n)=2T(n/2)+O(n)</td><td>归并排序、快排（平均）</td><td>$O(n\log n)$</td></tr>
      <tr><td class="mono">T(n)=2T(n/2)+O(1)</td><td>二叉树遍历</td><td>$O(n)$</td></tr>
    </tbody>
  </table></div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：写一个递归函数</h3>
  <div class="sop">
    <div class="st"><b>说人话描述一遍：</b>「求 n 的阶乘 = n × 求 n-1 的阶乘」。说不出来就别写代码。</div>
    <div class="st"><b>写出口：</b>规模最小的时候（n=1、树为空、区间只剩 1 个）答案是什么？直接 return。</div>
    <div class="st"><b>写递归调用：</b>把「规模更小的同类问题」交给函数自己。</div>
    <div class="st"><b>写组装：</b>用上一步的结果算出本层答案（乘、加、取大、拼接……）。</div>
    <div class="st"><b>验算：</b>代入 n=1、n=2 手跑一遍，能对上就基本没错。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：数组的四种等价写法 + 两段递归</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">四种写法打印出同一个 30。记住这条，第 4 章的地址公式你就不会觉得是"背公式"了。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">这个坑非常常见：<b>数组作为参数传进函数后就退化成指针</b>，<code>sizeof</code> 立刻失效。
  所以求长度必须在数组还在的地方算，然后把长度当参数传进去。</p></div>
  <div class="code-slot" data-code="c3"></div>
  <div class="prose"><p class="small">递归的标准骨架。<b>把调用栈画出来</b>（一列往下压、再一列往上弹），比盯着代码看有效得多。</p></div>
  <div class="code-slot" data-code="c4"></div>
  <div class="prose"><p class="small">「首元素 + 剩余部分」这个拆分方式，就是二叉树「根 + 左子树 + 右子树」的前身。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：在函数里用 <code>sizeof(arr)/sizeof(arr[0])</code> 求长度。</b>
  形参 <code>int arr[]</code> 已退化为指针，结果是 <b>8/4 = 2</b>，不是真实长度。<b>长度必须由调用方传进来。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：递归忘记写出口，或出口条件写错。</b>
  <code>if (n == 1)</code> 遇上 <code>n = 0</code> 就永远到不了出口。写 <code>if (n &lt;= 1)</code> 更稳。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为递归一定比循环慢。</b>
  递归的额外代价是<b>栈空间</b>（每层一帧）和函数调用开销。<b>时间复杂度往往相同，空间复杂度多出 $O(\text{递归深度})$</b>——
  这正是算法大题「空间复杂度」那一问的得分点。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 已知 <code>int a[3][4]</code>，求 <code>a[2][3]</code> 相对首地址的字节偏移（每个 int 占 4 字节）</summary>
    <div class="ex-body">
      <p>行优先存储：先放完第 0 行的 4 个，再放第 1 行的 4 个……</p>
      <p>偏移 = <code>(2 × 4 + 3) × 4 = 11 × 4 = 44</code> 字节。</p>
      <p class="small muted">若按列优先，公式变成 <code>(j × 行数 + i) × 大小</code>。2016-17 单选 4 考的就是列优先，那题的数组是 <code>A[0..5,0..6]</code>、每元素 5 字节，答案 1205。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ <code>int f(int n){ return n &lt;= 1 ? 1 : n * f(n-1); }</code>，调用 <code>f(4)</code> 时，栈上最多同时存在几层调用？</summary>
    <div class="ex-body">
      <p><b>4 层</b>（f(4) → f(3) → f(2) → f(1)）。到 f(1) 触发出口，然后逐层返回。</p>
      <p>所以这个递归的<b>空间复杂度是 $O(n)$</b>——不是 $O(1)$。这一点在算法题的复杂度分析里经常被扣分。</p>
    </div>
  </details>
  <div class="quiz" data-q="s0-5-q1" data-ans="D">
    <div class="q-head"><span class="qn">1</span><span>若有 <code>int a[10]; int *p = a;</code>，则下列<b>非法</b>的是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span><code>p = p + 1;</code></span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span><code>p[3] = 5;</code></span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span><code>*(a + 2) = 7;</code></span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span><code>a = p + 1;</code></span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>数组名 <code>a</code> 是常量指针（地址常量），不能被赋值。其余三种都是合法操作。</div>
  </div>
</section>
`
  }

});
