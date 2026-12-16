/* ============================================================
   data/ch3.js — 第 3 章 栈和队列
   由 scripts/ds-build/build-chapters.py 自动生成，请勿手改
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {
  /* ==================== s3-1 栈的定义、顺序栈与链栈 ==================== */
  "s3-1": {
    codes: {
      c1: { name: "initstack.c", src: String.raw`#include <stdio.h>

#define OK 1             // 操作成功
#define ERROR 0          // 操作失败
#define MAXSIZE 5        // 栈的最大容量（设小一点方便测试栈满）

typedef int Status;      // 状态类型
typedef int SElemType;   // 栈元素类型

typedef struct {
    SElemType data[MAXSIZE]; // 用数组存放栈中元素
    int top;                 // 栈顶指针（数组下标），指向当前栈顶元素
} SqStack;

// ① 初始化空栈：top = -1 表示没有元素
Status InitStack(SqStack &S) {
    S.top = -1;          // 空栈标志
    return OK;
}

// ② 判空：top == -1 为空
int StackEmpty(SqStack S) {
    return S.top == -1;
}

// ③ 判满：top 达到数组最后一个下标 MAXSIZE-1 为满
int StackFull(SqStack S) {
    return S.top == MAXSIZE - 1;
}

// ④ 进栈（压栈）：元素 e 放到栈顶
Status Push(SqStack &S, SElemType e) {
    if (StackFull(S)) return ERROR; // 栈满，上溢
    S.data[++S.top] = e;            // 先让 top 加 1，再存入
    return OK;
}

// ⑤ 出栈（弹栈）：删除栈顶元素并通过 e 带回
Status Pop(SqStack &S, SElemType &e) {
    if (StackEmpty(S)) return ERROR; // 栈空，下溢
    e = S.data[S.top--];             // 先取出栈顶元素，再让 top 减 1
    return OK;
}

// ⑥ 取栈顶元素：只看不删
Status GetTop(SqStack S, SElemType &e) {
    if (StackEmpty(S)) return ERROR; // 栈空
    e = S.data[S.top];               // 栈顶元素就是 data[top]
    return OK;
}

// ⑦ 求栈长：元素个数 = top + 1
int StackLength(SqStack S) {
    return S.top + 1;
}

int main() {
    SqStack S;
    SElemType e;
    InitStack(S);
    printf("初始化后是否为空: %d\n", StackEmpty(S)); // 1
    printf("栈长: %d\n", StackLength(S));            // 0

    // 依次入栈 10,20,30,40,50
    for (int x = 10; x <= 50; x += 10) {
        if (Push(S, x) == OK) printf("入栈 %d，当前栈长 %d\n", x, StackLength(S));
    }
    // 此时栈满，再入栈 60 应失败
    printf("栈满时入栈60的结果: %d\n", Push(S, 60)); // 0 (ERROR)
    printf("当前栈满: %d\n", StackFull(S));          // 1

    // 取栈顶（不删除）
    if (GetTop(S, e) == OK) printf("栈顶元素: %d\n", e); // 50

    // 依次全部出栈：50 40 30 20 10（后进先出）
    printf("出栈序列: ");
    while (Pop(S, e) == OK) {
        printf("%d ", e);
    }
    printf("\n");                                    // 50 40 30 20 10

    // 栈空后再出栈应失败
    printf("空栈出栈的结果: %d\n", Pop(S, e));       // 0 (ERROR)
    return 0;
}` },
      c2: { name: "initstack_b.c", src: String.raw`// 写法 B：top 指向栈顶元素的下一个空位置，初始化 top=0
typedef struct {
    SElemType data[MAXSIZE];
    int top;                 // 下一个入栈位置的下标
} SqStack_B;

Status InitStack_B(SqStack_B &S) { S.top = 0; return OK; }            // 空：top==0
int StackEmpty_B(SqStack_B S) { return S.top == 0; }                  // 判空
int StackFull_B(SqStack_B S) { return S.top == MAXSIZE; }             // 满：top==MAXSIZE
Status Push_B(SqStack_B &S, SElemType e) {
    if (StackFull_B(S)) return ERROR;
    S.data[S.top++] = e;     // 先存 data[top]，再 top+1
    return OK;
}
Status Pop_B(SqStack_B &S, SElemType &e) {
    if (StackEmpty_B(S)) return ERROR;
    e = S.data[--S.top];     // 先 top-1 指向真实栈顶，再取出
    return OK;
}
Status GetTop_B(SqStack_B S, SElemType &e) {
    if (StackEmpty_B(S)) return ERROR;
    e = S.data[S.top - 1];   // 栈顶元素在 top 的前一格
    return OK;
}
int StackLength_B(SqStack_B S) { return S.top; }                       // 长度就是 top` },
      c3: { name: "initstack.c", src: String.raw`#include <stdio.h>

#define OK 1
#define ERROR 0

typedef int Status;
typedef int SElemType;

typedef struct StackNode {
    SElemType data;              // 数据域
    struct StackNode *next;      // 指向下一个（更靠栈底）的结点
} StackNode, *LinkStack;         // LinkStack 是指向栈顶结点的指针类型

// ① 初始化链栈：栈顶指针置空（不带头结点）
Status InitStack(LinkStack &S) {
    S = NULL;
    return OK;
}

// ② 判空：S == NULL 为空栈
int StackEmpty(LinkStack S) {
    return S == NULL;
}

// ③ 进栈：新结点插到链表头部，成为新栈顶
Status Push(LinkStack &S, SElemType e) {
    StackNode *p = new StackNode; // 申请新结点
    if (p == NULL) return ERROR;  // 内存不足（理论上很少发生）
    p->data = e;                  // 存入数据
    p->next = S;                  // 新结点指向原栈顶
    S = p;                        // 栈顶指针移到新结点
    return OK;
}

// ④ 出栈：删除栈顶结点，元素值通过 e 带回
Status Pop(LinkStack &S, SElemType &e) {
    if (S == NULL) return ERROR;  // 空栈不能出栈
    StackNode *p = S;             // p 记住原栈顶结点
    e = S->data;                  // 取出栈顶数据
    S = S->next;                  // 栈顶指针下移到下一个结点
    delete p;                     // 释放原栈顶结点（malloc 版用 free(p)）
    return OK;
}

// ⑤ 取栈顶元素：只读不删
Status GetTop(LinkStack S, SElemType &e) {
    if (S == NULL) return ERROR;
    e = S->data;                  // 栈顶就是 S 所指结点
    return OK;
}

int main() {
    LinkStack S;
    SElemType e;
    InitStack(S);
    printf("空栈: %d\n", StackEmpty(S));       // 1

    Push(S, 10);
    Push(S, 20);
    Push(S, 30);
    if (GetTop(S, e) == OK) printf("栈顶: %d\n", e); // 30
    printf("出栈: ");
    while (Pop(S, e) == OK) printf("%d ", e); // 30 20 10
    printf("\n");
    printf("弹空后再出栈: %d\n", Pop(S, e));   // 0 (ERROR)
    return 0;
}` }
    },
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>第 3 章 考频雷达与本章导读</h3>
  <div class="prose">
<div class="formula"><p><b>本章地位</b>：栈和队列都是<b>操作受限的线性表</b>，逻辑结构都是线性结构，区别只在运算规则（栈 LIFO、队列 FIFO）。期末必考：<b>顺序栈/循环队列的判空判满条件、进出栈序列合法性、卡特兰数、循环队列长度公式、中缀转后缀/前缀、后缀表达式求值、括号匹配、递归与栈</b>。代码题常考顺序栈入出栈、循环队列入出队、链队列出队后尾指针处理。记住：<b>“先进后出 → 栈；先进先出 → 队列；括号/递归/表达式/撤销 → 栈；缓冲区/排队/BFS/层序遍历 → 队列。”</b></p></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>3.1.1 栈的定义、术语与基本操作</h3>
  <div class="prose">
<p><b>直觉</b>：栈就像<b>洗盘子叠起来的一摞碗</b>：只能从最上面拿/放（栈顶），不能从底下抽；最后放上去的最先拿走——<b>后进先出（LIFO，Last In First Out）</b>。或者像一条只有一端开口的窄胡同，后面进去的车必须先倒出来。</p>
<p><b>定义</b>：栈（Stack）是限定<b>仅在表尾</b>进行插入和删除操作的线性表。</p>
<ul>
<li><b>栈顶（top）</b>：允许插入和删除的一端（表尾）；</li>
<li><b>栈底（bottom）</b>：固定不动的一端（表头）；</li>
<li><b>空栈</b>：不含任何元素的栈；</li>
<li><b>入栈/压栈（push）</b>：在栈顶插入元素；</li>
<li><b>出栈/弹栈（pop）</b>：删除栈顶元素；</li>
<li>栈是<b>操作受限的线性表</b>，逻辑结构为线性结构（元素一对一）。</li>
</ul>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">            栈顶 top → [ an ]  ← 只能在这里 push / pop
                       [a3 ]
                       [a2 ]
            栈底 base→ [a1 ]</pre>
<div class="tb-wrap"><table class="tb"><thead><tr><th>基本运算</th><th>说明</th><th>顺序栈（top 指向栈顶元素，初值 -1）</th><th>链栈（不带头结点，S 为栈顶指针）</th></tr></thead><tbody>
<tr><td>初始化 <code>InitStack</code></td><td>构造空栈</td><td><code>top = -1</code></td><td><code>S = NULL</code></td></tr>
<tr><td>判空 <code>StackEmpty</code></td><td>空返回真</td><td><code>top == -1</code></td><td><code>S == NULL</code></td></tr>
<tr><td>判满 <code>StackFull</code></td><td>满返回真</td><td><code>top == MAXSIZE - 1</code></td><td>一般无满（内存耗尽才失败）</td></tr>
<tr><td>进栈 <code>Push</code></td><td>栈顶插入</td><td><code>data[++top] = e</code></td><td>新结点插到表头，<code>S = p</code></td></tr>
<tr><td>出栈 <code>Pop</code></td><td>删除栈顶并带回</td><td><code>e = data[top--]</code></td><td><code>e = S-&gt;data; p = S; S = S-&gt;next; delete p</code></td></tr>
<tr><td>取栈顶 <code>GetTop</code></td><td>只看不删</td><td><code>e = data[top]</code></td><td><code>e = S-&gt;data</code></td></tr>
<tr><td>求长度 <code>StackLength</code></td><td>元素个数</td><td><code>top + 1</code></td><td>遍历 $O(n)$</td></tr>
<tr><td>时间复杂度</td><td>各操作</td><td>进/出/取顶/判空均 $O(1)$</td><td>进/出/取顶/判空均 $O(1)$</td></tr>
</tbody></table></div>
<p><b>栈的题眼对照表（先混个脸熟，3.3 节还会汇总全章）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>看到题眼</th><th>秒选</th></tr></thead><tbody>
<tr><td>先进后出 / 后进先出 / 只允许在一端插入删除</td><td><b>栈</b>（操作受限的线性表）</td></tr>
<tr><td>括号嵌套匹配、函数递归调用、表达式求值、中缀转后缀、进制转换、撤销操作、迷宫 DFS</td><td><b>栈</b></td></tr>
<tr><td>栈空条件</td><td>顺序栈 <code>top == -1</code>（写法 A）或 <code>top == 0</code>（写法 B）；链栈 <code>S == NULL</code></td></tr>
<tr><td>栈满条件</td><td>顺序栈 <code>top == MAXSIZE-1</code>（写法 A）或 <code>top == MAXSIZE</code>（写法 B）；链栈一般不满</td></tr>
<tr><td>出栈序列个数（入栈顺序固定）</td><td>卡特兰数 $C_n=\frac{1}{n+1}\binom{2n}{n}$</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：真题判断“栈只允许在栈底进行插入和删除元素”是<b>错</b>的，栈只允许在<b>栈顶</b>插删；栈底固定不动。栈和队列都是<b>操作受限的线性表</b>（2016 春填空）。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>3.1.2 顺序栈：<code>top = -1</code> 与 <code>top = 0</code> 两种写法</h3>
  <div class="prose">
<p><b>直觉</b>：顺序栈就是拿一个固定大小数组 <code>data[MAXSIZE]</code> 存元素，再用一个整数 <code>top</code> 记住“栈顶在哪”。<code>top</code> 有两种常见约定，<b>考试最怕两种写法混用</b>，共用前先看清题目给的是哪种：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>对比项</th><th>写法 A：<code>top</code> 指向<b>栈顶元素</b></th><th>写法 B：<code>top</code> 指向<b>栈顶元素的下一个空位</b>（下一个入栈位置）</th><th>课件指针版（<code>base/top</code> 指针）</th></tr></thead><tbody>
<tr><td>初始化</td><td><code>S.top = -1;</code></td><td><code>S.top = 0;</code></td><td><code>S.base = S.top = malloc(...)</code>; <code>S.top = S.base</code></td></tr>
<tr><td>空栈条件</td><td><code>S.top == -1</code></td><td><code>S.top == 0</code></td><td><code>S.base == S.top</code></td></tr>
<tr><td>栈满条件</td><td><code>S.top == MAXSIZE - 1</code></td><td><code>S.top == MAXSIZE</code></td><td><code>S.top - S.base == MAXSIZE</code></td></tr>
<tr><td>入栈（先判满）</td><td><code>S.data[++S.top] = e;</code></td><td><code>S.data[S.top++] = e;</code></td><td><code>*S.top++ = e;</code></td></tr>
<tr><td>出栈（先判空）</td><td><code>e = S.data[S.top--];</code></td><td><code>e = S.data[--S.top];</code></td><td><code>e = *--S.top;</code></td></tr>
<tr><td>取栈顶（先判空）</td><td><code>e = S.data[S.top];</code></td><td><code>e = S.data[S.top - 1];</code></td><td><code>e = *(S.top - 1);</code></td></tr>
<tr><td>栈中元素个数</td><td><code>S.top + 1</code></td><td><code>S.top</code></td><td><code>S.top - S.base</code></td></tr>
<tr><td>第一个入栈元素存哪</td><td><code>data[0]</code></td><td><code>data[0]</code></td><td><code>base[0]</code></td></tr>
</tbody></table></div>
<div class="mnemonic"><p><b>记忆口诀</b>：写法 A 是“<b>先动 top 再存/取</b>”（<code>++top</code> 先加后用，<code>top--</code> 先用后减，top 永远指向真实栈顶元素）；写法 B 是“<b>先用/存再动 top</b>”（<code>top++</code> 先存旧位置再加，<code>--top</code> 先减再用，top 永远指向下一个空位）。<b>判满/判空条件与写法必须配套</b>：写成 <code>top=-1</code> 却判 <code>top==0</code> 为空、写 <code>data[top++]=e</code> 都是错的。</p></div>
<h4>写法 A（<code>top = -1</code>）完整可编译程序——本讲义默认采用</h4>
<div class="formula"><p>保存为 <code>sqstack.cpp</code>，<code>g++ -o sqstack sqstack.cpp</code> 编译运行。</p></div>
<div class="code-slot" data-code="c1"></div>
<p><b>预期输出</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">初始化后是否为空: 1
栈长: 0
入栈 10，当前栈长 1
入栈 20，当前栈长 2
入栈 30，当前栈长 3
入栈 40，当前栈长 4
入栈 50，当前栈长 5
栈满时入栈60的结果: 0
当前栈满: 1
栈顶元素: 50
出栈序列: 50 40 30 20 10
空栈出栈的结果: 0</pre>
<h4>写法 B（<code>top = 0</code>）函数对照（可替换写法 A 的对应函数）</h4>
<div class="code-slot" data-code="c2"></div>
<p><b>逐步拆解写法 A 连续入栈 10、20、30</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>操作</th><th>执行前 <code>top</code></th><th>执行语句</th><th>执行后 <code>data</code> 有效部分</th><th>执行后 <code>top</code></th></tr></thead><tbody>
<tr><td>初始化</td><td>—</td><td><code>top = -1</code></td><td>空</td><td>-1</td></tr>
<tr><td><code>Push(10)</code></td><td>-1</td><td><code>data[++top]=10</code>（先 <code>top=0</code> 再存）</td><td><code>data[0]=10</code></td><td>0</td></tr>
<tr><td><code>Push(20)</code></td><td>0</td><td><code>data[++top]=20</code>（先 <code>top=1</code> 再存）</td><td><code>data[0..1]=10,20</code></td><td>1</td></tr>
<tr><td><code>Push(30)</code></td><td>1</td><td><code>data[++top]=30</code>（先 <code>top=2</code> 再存）</td><td><code>data[0..2]=10,20,30</code></td><td>2</td></tr>
<tr><td><code>Pop(e)</code></td><td>2</td><td><code>e=data[top--]</code>（先取 <code>data[2]=30</code> 再 <code>top=1</code>）</td><td><code>data[0..1]=10,20</code></td><td>1</td></tr>
<tr><td><code>GetTop(e)</code></td><td>1</td><td><code>e=data[1]=20</code>（不改 top）</td><td>仍 <code>10,20</code></td><td>1</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li><b>两种写法不能混</b>：最常见错误是 <code>top=-1</code> 初始化却写 <code>data[top++] = e</code>（第一次写 <code>data[-1]</code> 越界），或 <code>top=0</code> 初始化却写 <code>data[++top]=e</code>（漏掉 <code>data[0]</code> 且多占一格）。</li>
<li><code>Push</code> 必须先判满、<code>Pop/GetTop</code> 必须先判空，否则上溢写越界/下溢读垃圾值。</li>
<li>栈长公式别错：写法 A 是 <code>top+1</code>（空栈 top=-1 时长度为 0），写法 B 是 <code>top</code>。</li>
<li>课件指针版 <code>Push</code> 的 <code>*S.top++ = e</code> 等价于写法 B（先存再移指针）；<code>Pop</code> 的 <code>e = *--S.top</code> 等价于先移指针再取。看到 <code>S.base==S.top</code> 判空、<code>S.top-S.base==MAXSIZE</code> 判满，不要和数组下标版混淆。</li>
</ol></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>3.1.3 链栈：不带头结点的单链表在表头操作</h3>
  <div class="prose">
<p><b>直觉</b>：链栈就是把单链表限制为“只在表头插入/删除”。<b>栈顶指针 <code>S</code> 就是链表头指针，且不需要头结点</b>（因为所有操作只在表头进行，不存在中间位置需要找前驱的问题）。每次入栈在表头 <code>new</code> 一个结点，出栈删表头结点。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">栈顶 S → [30] → [20] → [10] → ∧    （30 是栈顶，最后入栈最先出）</pre>
<p><b>完整可编译程序</b>（保存为 <code>linkstack.cpp</code>）：</p>
<div class="code-slot" data-code="c3"></div>
<p><b>链栈入栈/出栈指针变化</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">入栈 e=20（原 S→[10]→NULL）：
  p = new StackNode; p-&gt;data=20;
  p-&gt;next = S;    // p → [20] → [10] → NULL
  S = p;          // S → [20] → [10] → NULL

出栈（S→[20]→[10]→NULL）：
  p = S;          // p 指向 [20]
  e = S-&gt;data;    // e=20
  S = S-&gt;next;    // S → [10] → NULL
  delete p;       // 释放 [20]</pre>
<div class="tb-wrap"><table class="tb"><thead><tr><th>对比项</th><th>顺序栈</th><th>链栈</th></tr></thead><tbody>
<tr><td>存储空间</td><td>预先固定数组 <code>MAXSIZE</code>，可能溢出/浪费</td><td>动态申请，按需分配，一般不会满（除非内存耗尽）</td></tr>
<tr><td>判空</td><td><code>top == -1</code>（写法 A）</td><td><code>S == NULL</code></td></tr>
<tr><td>判满</td><td><code>top == MAXSIZE - 1</code></td><td>一般不判满</td></tr>
<tr><td>栈顶位置</td><td>数组下标 <code>top</code></td><td>链表头指针 <code>S</code></td></tr>
<tr><td>进/出栈</td><td>移动下标，$O(1)$</td><td>表头插删改指针，$O(1)$</td></tr>
<tr><td>是否带头结点</td><td>—</td><td><b>不带头结点</b>（若带头结点，判空为 <code>S-&gt;next==NULL</code>，Push/Pop 也在头结点之后操作，也可以）</td></tr>
<tr><td>多栈共享</td><td>可用共享栈两个栈共用一数组</td><td>多个链栈可共享内存，灵活</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：链栈不带头结点时<b>空栈是 <code>S == NULL</code></b>；入栈两行顺序是 <code>p-&gt;next = S; S = p;</code>（先让新结点接上原栈顶，再改栈顶指针）；出栈要先 <code>S = S-&gt;next</code> 再 <code>delete p</code>，释放后不能再访问 <code>p-&gt;next</code>。链栈操作都是 $O(1)$，但<b>求栈长需要遍历 $O(n)$</b>（与顺序栈 $O(1)$ 不同）。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s3-2 出栈序列、括号匹配、递归与共享栈 ==================== */
  "s3-2": {
    codes: {
      c1: { name: "bracketcheck.c", src: String.raw`// 判断仅由 ()[]{} 组成的字符串 str 中括号是否匹配
// 匹配返回 1（真），不匹配返回 0（假）
int BracketCheck(const char *str) {
    SqStack S;
    InitStack(S);                    // 初始化空栈
    for (int i = 0; str[i] != '\0'; i++) {
        char c = str[i];
        if (c == '(' || c == '[' || c == '{') {
            Push(S, c);              // 左括号一律入栈
        } else if (c == ')' || c == ']' || c == '}') {
            if (StackEmpty(S)) return 0; // 右括号来了但栈空：无左括号可配
            SElemType top;
            Pop(S, top);             // 弹出栈顶左括号
            if (c == ')' && top != '(') return 0; // 类型不匹配
            if (c == ']' && top != '[') return 0;
            if (c == '}' && top != '{') return 0;
        }
        // 其他字符忽略（或按题目要求处理）
    }
    return StackEmpty(S);            // 扫描完栈空才成功
}

/* 在 main 中测试：
   printf("%d\n", BracketCheck("{[()]}"));   // 1（匹配成功）
   printf("%d\n", BracketCheck("[(])"));     // 0（类型交叉，不匹配）
   printf("%d\n", BracketCheck("(()"));      // 0（左括号多出，结束时栈非空）
*/` },
      c2: { name: "s3_2_code2.c", src: String.raw`long Fact(int n) {           // 计算 n!
    if (n == 0) return 1;    // 递归出口：0! = 1
    return n * Fact(n - 1);  // 递归调用：n! = n * (n-1)!
}` },
      c3: { name: "move.c", src: String.raw`#include <stdio.h>

int moveCount = 0;                 // 全局计数器：记录移动总次数

// 移动一个圆盘：把编号为 n 的圆盘从 from 柱移到 to 柱
void move(char from, int n, char to) {
    moveCount++;
    printf("第%2d步: 将圆盘%d 从 %c 移到 %c\n", moveCount, n, from, to);
}

// 把 n 个圆盘从 A 柱借助 B 柱移到 C 柱
void hanoi(int n, char A, char B, char C) {
    if (n == 1) {                  // 递归出口：只剩 1 个圆盘直接移动
        move(A, 1, C);
        return;
    }
    hanoi(n - 1, A, C, B);         // ① n-1 个从 A 经 C 移到 B
    move(A, n, C);                 // ② 最大圆盘 n 从 A 移到 C
    hanoi(n - 1, B, A, C);         // ③ n-1 个从 B 经 A 移到 C
}

int main() {
    int n = 3;
    hanoi(n, 'A', 'B', 'C');
    printf("n=%d 时共移动 %d 次（公式 2^%d-1=%d）\n", n, moveCount, n, (1 << n) - 1);
    return 0;
}` },
      c4: { name: "initdblstack.c", src: String.raw`#include <stdio.h>

#define OK 1
#define ERROR 0
#define MAXSIZE 10
typedef int Status;
typedef int SElemType;

typedef struct {
    SElemType data[MAXSIZE]; // 两个栈共用的数组空间
    int top[2];              // top[0] 栈0栈顶下标；top[1] 栈1栈顶下标
} DblStack;

// ① 初始化双栈：栈0 空 top[0]=-1，栈1 空 top[1]=MAXSIZE
Status InitDblStack(DblStack &S) {
    S.top[0] = -1;
    S.top[1] = MAXSIZE;
    return OK;
}

// ② 判断第 i 号栈（i=0 或 1）是否为空
int DblStackEmpty(DblStack S, int i) {
    if (i == 0) return S.top[0] == -1;
    else return S.top[1] == MAXSIZE;
}

// ③ 两栈共享空间是否已满：栈0 栈顶的下一格就是栈1 栈顶
int DblStackFull(DblStack S) {
    return S.top[0] + 1 == S.top[1];
}

// ④ 第 i 号栈入栈
Status DblPush(DblStack &S, int i, SElemType x) {
    if (DblStackFull(S)) return ERROR; // 两个栈都满则不能入栈
    if (i == 0) {
        S.data[++S.top[0]] = x;        // 栈0 向右增长
    } else if (i == 1) {
        S.data[--S.top[1]] = x;        // 栈1 向左增长
    } else {
        return ERROR;                  // i 非法
    }
    return OK;
}

// ⑤ 第 i 号栈出栈，元素通过 x 带回
Status DblPop(DblStack &S, int i, SElemType &x) {
    if (DblStackEmpty(S, i)) return ERROR; // 该栈为空
    if (i == 0) {
        x = S.data[S.top[0]--];        // 取栈0 栈顶后左移
    } else if (i == 1) {
        x = S.data[S.top[1]++];        // 取栈1 栈顶后右移
    } else {
        return ERROR;
    }
    return OK;
}

int main() {
    DblStack S;
    SElemType x;
    InitDblStack(S);
    DblPush(S, 0, 1); DblPush(S, 0, 2);       // 栈0: 1,2（2在顶）
    DblPush(S, 1, 9); DblPush(S, 1, 8);       // 栈1: 9,8（8在顶）
    printf("栈0出栈: "); while (DblPop(S, 0, x) == OK) printf("%d ", x); // 2 1
    printf("\n栈1出栈: "); while (DblPop(S, 1, x) == OK) printf("%d ", x); // 8 9
    printf("\n");
    return 0;
}` }
    },
    html: "<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>3.1.4 出栈序列合法性判断与卡特兰数</h3>\n  <div class=\"prose\">\n<h4>① 判断某个输出序列是否合法：模拟栈法</h4>\n<p><b>规则</b>：入栈顺序固定为 $1,2,\\dots,n$，每个元素入栈后可立即出栈、也可停留，但出栈顺序必须满足“后进先出”。判断给定输出序列是否合法，只需<b>用栈模拟</b>：</p>\n<p><b>模拟算法（考场手算模板）</b>：</p>\n<ol>\n<li>设下一个待入栈元素 <code>next = 1</code>，栈为空；</li>\n<li>依次查看目标输出序列的每个期望元素 <code>x</code>：<br>• 若栈顶元素 == <code>x</code>：直接弹出栈顶，继续看下一个期望；<br>• 若栈顶 != <code>x</code>：从 <code>next</code> 开始不断把元素入栈，直到栈顶 == <code>x</code> 或所有元素都已入栈；<br>• 若所有元素入栈后栈顶仍 != <code>x</code>（或栈已空且已无元素可入）：<b>序列非法</b>；</li>\n<li>全部期望元素都成功匹配：<b>序列合法</b>。</li>\n</ol>\n<p><b>例 1（真题）：入栈顺序 1,2,3,4，能否得到出栈序列 1,3,4,2？写出进/出栈操作串（S=入栈，X=出栈）</b>。</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>步骤</th><th>目标输出</th><th>操作</th><th>栈（底→顶）</th><th>输出序列</th></tr></thead><tbody>\n<tr><td>初始</td><td>—</td><td>—</td><td><code>[]</code></td><td>空</td></tr>\n<tr><td>1</td><td>1</td><td>入栈 1（S）</td><td><code>[1]</code></td><td></td></tr>\n<tr><td>2</td><td>1</td><td>出栈 1（X）</td><td><code>[]</code></td><td>1</td></tr>\n<tr><td>3</td><td>3</td><td>入栈 2（S），入栈 3（S）</td><td><code>[2,3]</code></td><td>1</td></tr>\n<tr><td>4</td><td>3</td><td>出栈 3（X）</td><td><code>[2]</code></td><td>1,3</td></tr>\n<tr><td>5</td><td>4</td><td>入栈 4（S）</td><td><code>[2,4]</code></td><td>1,3</td></tr>\n<tr><td>6</td><td>4</td><td>出栈 4（X）</td><td><code>[2]</code></td><td>1,3,4</td></tr>\n<tr><td>7</td><td>2</td><td>出栈 2（X）</td><td><code>[]</code></td><td>1,3,4,2 ✓</td></tr>\n</tbody></table></div>\n<p>操作串（S 入栈、X 出栈）：<b><code>SXSSXSXX</code></b>（2016-2017、2019-2020、2020-2021 真题填空答案）。检验：S入1，X出1，S入2，S入3，X出3，S入4，X出4，X出2 → 输出 1,3,4,2 ✓，共 4 个 S、4 个 X。</p>\n<p><b>例 2（课件原题）：入栈顺序 1,2,3,4,5,6，判断 435612 和 135426 是否合法</b>。</p>\n<p><b>(a) 检查 435612</b>：</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>目标输出</th><th>操作与栈状态</th><th>结论</th></tr></thead><tbody>\n<tr><td>4</td><td>依次入栈 1,2,3,4：栈 <code>[1,2,3,4]</code>；出栈 4 → 栈 <code>[1,2,3]</code>，输出 4</td><td>成功输出 4</td></tr>\n<tr><td>3</td><td>栈顶 3 == 期望 3，出栈 3 → 栈 <code>[1,2]</code>，输出 4,3</td><td>成功</td></tr>\n<tr><td>5</td><td>栈顶 2 != 5，入栈 5：栈 <code>[1,2,5]</code>；出栈 5 → 栈 <code>[1,2]</code>，输出 4,3,5</td><td>成功</td></tr>\n<tr><td>6</td><td>栈顶 2 != 6，入栈 6：栈 <code>[1,2,6]</code>；出栈 6 → 栈 <code>[1,2]</code>，输出 4,3,5,6</td><td>成功</td></tr>\n<tr><td>1</td><td>栈顶是 2 != 1，但 1~6 已全部入栈，无元素可入</td><td><b>非法！</b> 2 压在 1 上面，1 不可能先于 2 出栈</td></tr>\n</tbody></table></div>\n<p>结论：<b>435612 不能实现</b>。</p>\n<p><b>(b) 检查 135426</b>：</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>目标输出</th><th>操作与栈状态</th><th>输出序列</th></tr></thead><tbody>\n<tr><td>1</td><td>入栈 1，出栈 1 → 栈 <code>[]</code></td><td>1</td></tr>\n<tr><td>3</td><td>入栈 2、3 → 栈 <code>[2,3]</code>；出栈 3 → 栈 <code>[2]</code></td><td>1,3</td></tr>\n<tr><td>5</td><td>入栈 4、5 → 栈 <code>[2,4,5]</code>；出栈 5 → 栈 <code>[2,4]</code></td><td>1,3,5</td></tr>\n<tr><td>4</td><td>栈顶 4 == 4，出栈 → 栈 <code>[2]</code></td><td>1,3,5,4</td></tr>\n<tr><td>2</td><td>栈顶 2 == 2，出栈 → 栈 <code>[]</code></td><td>1,3,5,4,2</td></tr>\n<tr><td>6</td><td>入栈 6，出栈 6 → 栈 <code>[]</code></td><td>1,3,5,4,2,6 ✓</td></tr>\n</tbody></table></div>\n<p>结论：<b>135426 可以实现</b>，操作串 <code>SXSSXSSXXXSX</code>。</p>\n<h4>② 禁止形态速判（312 型）</h4>\n<p>对入栈顺序递增 $1,2,\\dots,n$ 的出栈序列，有一个快速判别规律：<b>合法序列中不能出现“大、小、中”（312 型）相对次序的三个元素</b>——即存在 $i&lt;j&lt;k$ 在输出序列中呈现“先出一个较大数，再出一个较小数，最后出一个中间数”的形态（数值上第三个介于前两个之间）。例如 435612 中出现子序列 <code>3 ... 1 ... 2</code>（输出序列第 2 位 3、第 5 位 1、第 6 位 2：3 大、1 小、2 中），所以非法。 但考试最稳妥的方法还是<b>栈模拟法</b>（上面表格），不会漏判。</p>\n<h4>③ 卡特兰数：$n$ 个元素有多少种合法出栈序列</h4>\n<p><b>结论</b>：$n$ 个元素按固定顺序依次入栈（中途可出栈），所有可能的合法出栈序列个数等于第 $n$ 个<b>卡特兰数（Catalan number）</b>：</p>\n<div class=\"formula\">$$C_n=\\frac{1}{n+1}\\binom{2n}{n}=\\frac{(2n)!}{(n+1)!\\,n!}$$</div>\n<p>其中 $\\binom{2n}{n}$ 是组合数“从 $2n$ 个里选 $n$ 个”。也满足递推 $C_0=1,\\ C_n=\\sum_{i=0}^{n-1}C_i\\,C_{n-1-i}$（$n\\ge1$）。</p>\n<p><b>必背卡特兰数值表</b>：</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>$n$</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead><tbody>\n<tr><td>$C_n$</td><td>1</td><td>1</td><td>2</td><td>5</td><td>14</td><td>42</td><td>132</td><td>429</td><td>1430</td></tr>\n</tbody></table></div>\n<p><b>验证 $n=3$</b>：入栈顺序 1,2,3，合法出栈序列共 $C_3=5$ 种： <code>123, 132, 213, 231, 321</code>；唯一非法的是 <code>312</code>（要 3 先出栈需把 1、2、3 全入栈，出 3 后栈顶是 2，无法先出 1）。正好 $C_3=\\frac{1}{4}\\binom{6}{3}=\\frac{20}{4}=5$ ✓。</p>\n<p><b>验证 $n=4$</b>：合法出栈序列共 $C_4=\\frac{1}{5}\\binom{8}{4}=\\frac{70}{5}=14$ 种。</p>\n<p><b>真题变式（2018-2019 填空）</b>：元素 <code>a,b,c,d,e</code> 依次进入初始为空的栈，元素进栈后可停留可出栈，直到全部出栈。问：<b>以元素 d 开头的出栈序列个数是多少？</b></p>\n<p><b>步步拆解</b>：</p>\n<ol>\n<li>要让 <b>d 第一个出栈</b>，在 d 出栈前必须先依次入栈 <code>a,b,c,d</code>（共 4 次入栈），且 <b>e 不能入栈</b>（否则 e 在 d 上面挡住 d）；</li>\n<li>d 出栈后，栈中从栈顶到栈底为 <code>c,b,a</code>，e 尚未入栈；</li>\n<li>剩下的出栈序列中，<code>a,b,c</code> 的出栈相对顺序已被栈唯一确定：必须 <code>c</code> 先于 <code>b</code> 先于 <code>a</code>；而 <code>e</code> 可以在剩余 4 个输出位置中的<b>任意一个位置</b>出栈（在 c 前、c 与 b 间、b 与 a 间、a 后）；</li>\n<li>因此共有 <b>4</b> 种，分别是：<code>d e c b a</code>、<code>d c e b a</code>、<code>d c b e a</code>、<code>d c b a e</code>。</li>\n</ol>\n<p>答案：<b>4</b>。验证枚举：确实只有这 4 种（不是 $C_4=14$，因为限制了首元素为 d）。</p>\n<p><b>再练一题</b>：<code>a,b,c,d,e</code> 依次入栈，以 <code>e</code> 开头的出栈序列有多少个？——要让 e 先出，必须先把 a,b,c,d,e 全部入栈，之后栈中顺序唯一确定只能 <code>e,d,c,b,a</code>，故只有 <b>1</b> 个。</p>\n<div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><b>⚠️ 易错坑</b>：</div></div>\n<ol>\n<li>卡特兰数公式别记错：$\\frac{1}{n+1}\\binom{2n}{n}$，分母是 $n+1$ 不是 $n$；$C_4=14$ 不是 16。</li>\n<li>题目若限制“第一个出栈的是 d”或“某个前缀固定”，不能直接套 $C_n$，要按模拟法数剩余可能（如上面 2018-2019 题答案是 4 而不是 14）。</li>\n<li>判断合法性时注意：<b>可以边入边出</b>，不要求全部入完再出；遇到期望元素不在栈顶时，若后面还有未入栈元素可以继续入栈直到它出现，但若它已经入过栈压在栈里且不在栈顶，就永远出不来了。</li>\n</ol></div></div>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>3.1.5 括号匹配：栈的经典应用</h3>\n  <div class=\"prose\">\n<p><b>直觉</b>：括号像穿衣服——后穿的外套要先脱（后进先出）。遇到左括号 <code>( [ {</code> 就“放进栈里等着”；遇到右括号 <code>) ] }</code> 就检查栈顶是不是它的“另一半”：是就弹出抵消，不是就匹配失败；扫描结束后栈必须为空（没有剩下的左括号）。</p>\n<p><b>匹配规则</b>：同类括号配对：<code>(</code> 配 <code>)</code>、<code>[</code> 配 <code>]</code>、<code>{</code> 配 <code>}</code>；不允许交叉嵌套（如 <code>([)]</code> 错）或数量不等。</p>\n<p><b>手算逐步表（模板）</b>：以 <code>{[()]}</code>（成功）为例：</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>扫描位置</th><th>读入字符</th><th>类型</th><th>栈（底→顶）</th><th>动作/判断</th></tr></thead><tbody>\n<tr><td>1</td><td><code>{</code></td><td>左括号</td><td><code>{</code></td><td>入栈</td></tr>\n<tr><td>2</td><td><code>[</code></td><td>左括号</td><td><code>{ [</code></td><td>入栈</td></tr>\n<tr><td>3</td><td><code>(</code></td><td>左括号</td><td><code>{ [ (</code></td><td>入栈</td></tr>\n<tr><td>4</td><td><code>)</code></td><td>右括号</td><td><code>{ [</code></td><td>与栈顶 <code>(</code> 匹配，弹出 <code>(</code></td></tr>\n<tr><td>5</td><td><code>]</code></td><td>右括号</td><td><code>{</code></td><td>与栈顶 <code>[</code> 匹配，弹出 <code>[</code></td></tr>\n<tr><td>6</td><td><code>}</code></td><td>右括号</td><td><code>[]</code> 空</td><td>与栈顶 <code>{</code> 匹配，弹出 <code>{</code></td></tr>\n<tr><td>结束</td><td>—</td><td>—</td><td>空</td><td><b>匹配成功</b></td></tr>\n</tbody></table></div>\n<p><b>失败例 <code>[(])</code></b>：</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>扫描位置</th><th>读入</th><th>栈（底→顶）</th><th>判断</th></tr></thead><tbody>\n<tr><td>1</td><td><code>[</code></td><td><code>[</code></td><td>入栈</td></tr>\n<tr><td>2</td><td><code>(</code></td><td><code>[ (</code></td><td>入栈</td></tr>\n<tr><td>3</td><td><code>]</code></td><td><code>[ (</code></td><td>右括号 <code>]</code>，栈顶是 <code>(</code>，类型不匹配 → <b>失败</b></td></tr>\n</tbody></table></div>\n<p><b>失败例 <code>(()</code></b>：扫描完栈里还剩 <code>(</code>，结束时栈非空 → <b>失败</b>。 <b>失败例 <code>())</code></b>：第三个字符 <code>)</code> 来时栈已空 → <b>失败</b>。</p>\n<p><b>代码模板</b>（接在 3.1.2 顺序栈完整程序 <code>main</code> 之前即可，假设使用 <code>SqStack</code> 与 <code>Push/Pop/StackEmpty/InitStack</code>）：</p>\n<div class=\"code-slot\" data-code=\"c1\"></div>\n<div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><b>⚠️ 易错坑</b>：</div></div>\n<ol>\n<li>遇到右括号时<b>先判栈空</b>，再取栈顶比较，否则空栈 <code>Pop</code> 出错或访问越界；</li>\n<li>遇到右括号弹出栈顶后若不匹配，注意此时已破坏栈状态，直接返回失败即可（不需要恢复）；</li>\n<li>扫描结束后必须检查<b>栈空</b>（防止左括号多出来，如 <code>(()</code>）；</li>\n<li>只判断数量不判断类型（如 <code>([)]</code>）是常见错误答案；必须同类配对。</li>\n<li>若字符串含多种字符（如算术表达式），跳过非括号字符即可；时间复杂度 $O(n)$，空间复杂度 $O(n)$（最坏全是左括号）。</li>\n</ol></div></div>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>3.1.6 递归与栈：阶乘调用栈、Hanoi 塔</h3>\n  <div class=\"prose\">\n<h4>① 函数调用栈与阶乘 <code>Fact(n)</code></h4>\n<p><b>直觉</b>：递归函数调用就像<b>叠盘子</b>：每调用一层就把当前参数、局部变量、返回地址压入系统栈（“递归工作栈”），直到遇到递归出口（base case），再一层层从栈顶弹出恢复现场返回结果——<b>后调用先返回</b>。所以递归的<b>空间复杂度等于递归调用栈的最大深度</b>。</p>\n<div class=\"code-slot\" data-code=\"c2\"></div>\n<p><b>逐步拆解 <code>Fact(4)</code> 的调用栈变化（栈顶在上）</b>：</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>阶段</th><th>调用/返回动作</th><th>栈中工作记录（栈顶→栈底）</th><th>返回结果</th></tr></thead><tbody>\n<tr><td>1</td><td>调用 <code>Fact(4)</code></td><td><code>Fact(4)</code></td><td>—</td></tr>\n<tr><td>2</td><td>调用 <code>Fact(3)</code></td><td><code>Fact(3)</code> → <code>Fact(4)</code></td><td>—</td></tr>\n<tr><td>3</td><td>调用 <code>Fact(2)</code></td><td><code>Fact(2)</code> → <code>Fact(3)</code> → <code>Fact(4)</code></td><td>—</td></tr>\n<tr><td>4</td><td>调用 <code>Fact(1)</code></td><td><code>Fact(1)</code> → <code>Fact(2)</code> → <code>Fact(3)</code> → <code>Fact(4)</code></td><td>—</td></tr>\n<tr><td>5</td><td>调用 <code>Fact(0)</code></td><td><code>Fact(0)</code> → <code>Fact(1)</code> → <code>Fact(2)</code> → <code>Fact(3)</code> → <code>Fact(4)</code></td><td>—</td></tr>\n<tr><td>6</td><td><code>Fact(0)</code> 到达出口，直接返回 1</td><td><code>Fact(1)</code> → <code>Fact(2)</code> → <code>Fact(3)</code> → <code>Fact(4)</code></td><td><code>Fact(0)=1</code></td></tr>\n<tr><td>7</td><td><code>Fact(1)</code> 计算 <code>1*1</code> 返回 1</td><td><code>Fact(2)</code> → <code>Fact(3)</code> → <code>Fact(4)</code></td><td><code>Fact(1)=1</code></td></tr>\n<tr><td>8</td><td><code>Fact(2)</code> 计算 <code>2*1</code> 返回 2</td><td><code>Fact(3)</code> → <code>Fact(4)</code></td><td><code>Fact(2)=2</code></td></tr>\n<tr><td>9</td><td><code>Fact(3)</code> 计算 <code>3*2</code> 返回 6</td><td><code>Fact(4)</code></td><td><code>Fact(3)=6</code></td></tr>\n<tr><td>10</td><td><code>Fact(4)</code> 计算 <code>4*6</code> 返回 24</td><td>空</td><td><code>Fact(4)=24</code> ✓</td></tr>\n</tbody></table></div>\n<ul>\n<li>时间复杂度：每次调用做常数次乘法，共 $n+1$ 层，$O(n)$；</li>\n<li>空间复杂度：递归栈深度 $n+1$，$O(n)$；</li>\n<li>递归改成非递归：可以用循环直接算（尾递归优化）：<br>```c<br>long Fact_Loop(int n) {<br>long r = 1;<br>for (int i = 2; i &lt;= n; i++) r *= i; // 循环累乘<br>return r;<br>}<br>```</li>\n</ul>\n<h4>② Hanoi 塔（汉诺塔）问题</h4>\n<p><b>问题</b>：有三根柱子 A、B、C，A 柱上从上到下按从小到大叠着 $n$ 个圆盘。每次只能移动一个圆盘，且大盘不能压在小盘上。要求把全部圆盘从 A 柱移到 C 柱，求移动步骤和总次数。</p>\n<p><b>递归思路（分治）</b>：</p>\n<ol>\n<li>若 $n=1$：直接把圆盘 1 从 A 移到 C；</li>\n<li>若 $n&gt;1$：<br>• ① 以 C 为辅助柱，把 A 上面的 $n-1$ 个圆盘从 A 移到 B（递归 <code>Hanoi(n-1, A, C, B)</code>）；<br>• ② 把最大的第 $n$ 个圆盘从 A 直接移到 C（<code>move(A, n, C)</code>）；<br>• ③ 以 A 为辅助柱，把 B 上的 $n-1$ 个圆盘从 B 移到 C（递归 <code>Hanoi(n-1, B, A, C)</code>）。</li>\n</ol>\n<p><b>递推式与总次数</b>：</p>\n<div class=\"formula\">$$T(n)=2T(n-1)+1,\\quad T(1)=1 \\implies T(n)=2^n-1$$</div>\n<p>展开：$T(n)=2^n-1$；如 $n=3$ 移动 7 次，$n=4$ 移动 15 次，$n=64$ 为 $2^{64}-1=18446744073709551615$ 次（课件说明每秒一次需 5800 多亿年）。</p>\n<p><b>Hanoi 完整可编译代码</b>（保存为 <code>hanoi.cpp</code>）：</p>\n<div class=\"code-slot\" data-code=\"c3\"></div>\n<p><b><code>n = 3</code> 逐步移动表（共 7 步）</b>：</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>步数</th><th>移动</th><th>对应递归子问题</th><th>A 柱（底→顶）</th><th>B 柱（底→顶）</th><th>C 柱（底→顶）</th></tr></thead><tbody>\n<tr><td>初始</td><td>—</td><td>—</td><td><code>3,2,1</code></td><td>空</td><td>空</td></tr>\n<tr><td>1</td><td>圆盘1 A→C</td><td><code>hanoi(1,A,B,C)</code></td><td><code>3,2</code></td><td>空</td><td><code>1</code></td></tr>\n<tr><td>2</td><td>圆盘2 A→B</td><td><code>hanoi(2,A,C,B)</code> 的中间步</td><td><code>3</code></td><td><code>2</code></td><td><code>1</code></td></tr>\n<tr><td>3</td><td>圆盘1 C→B</td><td><code>hanoi(1,C,A,B)</code></td><td><code>3</code></td><td><code>2,1</code></td><td>空</td></tr>\n<tr><td>4</td><td>圆盘3 A→C</td><td>最大盘直达目标</td><td>空</td><td><code>2,1</code></td><td><code>3</code></td></tr>\n<tr><td>5</td><td>圆盘1 B→A</td><td><code>hanoi(1,B,C,A)</code></td><td><code>1</code></td><td><code>2</code></td><td><code>3</code></td></tr>\n<tr><td>6</td><td>圆盘2 B→C</td><td><code>hanoi(2,B,A,C)</code> 的中间步</td><td><code>1</code></td><td>空</td><td><code>3,2</code></td></tr>\n<tr><td>7</td><td>圆盘1 A→C</td><td><code>hanoi(1,A,B,C)</code></td><td>空</td><td>空</td><td><code>3,2,1</code> ✓</td></tr>\n</tbody></table></div>\n<p><b>递归调用树（n=3，课件图简化）</b>：</p>\n<pre class=\"diagram\" style=\"overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0\">hanoi(3,A,B,C)\n├─ hanoi(2,A,C,B)\n│  ├─ hanoi(1,A,B,C) → move(1,A→C)      [第1步]\n│  ├─ move(2,A→B)                      [第2步]\n│  └─ hanoi(1,C,A,B) → move(1,C→B)      [第3步]\n├─ move(3,A→C)                          [第4步]\n└─ hanoi(2,B,A,C)\n   ├─ hanoi(1,B,C,A) → move(1,B→A)      [第5步]\n   ├─ move(2,B→C)                      [第6步]\n   └─ hanoi(1,A,B,C) → move(1,A→C)      [第7步]</pre>\n<ul>\n<li><b>时间复杂度</b>：$T(n)=2T(n-1)+1\\Rightarrow O(2^n)$；</li>\n<li><b>空间复杂度</b>：递归调用栈深度为 $n$，$O(n)$；</li>\n<li><b>易错点</b>：递归调用参数顺序是 <code>hanoi(n-1, A, C, B)</code>（借 C 移到 B）、<code>move(A,n,C)</code>、<code>hanoi(n-1, B, A, C)</code>（借 A 移到 C），辅助柱与目标柱位置别写反；<code>n==1</code> 是出口，<code>n==0</code> 也可以作出口（多一次空调用，但 <code>n&gt;=1</code> 时用 <code>n==1</code> 标准）。</li>\n</ul>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>3.1.7 共享栈（双栈共享一个数组空间）</h3>\n  <div class=\"prose\">\n<p><b>直觉</b>：两个栈共用一个数组 <code>V[MAXSIZE]</code>，一个从<b>左端</b>往右长，一个从<b>右端</b>往左长，像两个人从走廊两头往中间走，中间相遇时才算满。这样比给每个栈各分一半空间更灵活，不容易出现“一个栈满了另一个还空着”的浪费。</p>\n<pre class=\"diagram\" style=\"overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0\">  栈0 从下标 0 向右增长 →                   ← 栈1 从下标 MAXSIZE-1 向左增长\n  ┌────┬────┬────┬────┬────┬────┬────┬────┐\n  │ a1 │ a2 │ a3 │    │    │    │ b2 │ b1 │\n  └────┴────┴────┴────┴────┴────┴────┴────┘\n   0    1    2    ...              MAXSIZE-2 MAXSIZE-1\n   top[0]=2（栈顶元素下标）           top[1]=MAXSIZE-2（栈顶元素下标）</pre>\n<p><b>约定（两种下标写法，本讲义用“top 指向真实栈顶元素”）</b>：</p>\n<ul>\n<li>栈 0 栈底在 <code>data[0]</code>，<code>top[0]</code> 初值 <code>-1</code>，入栈向右 <code>++top[0]</code>；</li>\n<li>栈 1 栈底在 <code>data[MAXSIZE-1]</code>，<code>top[1]</code> 初值 <code>MAXSIZE</code>，入栈向左 <code>--top[1]</code>；</li>\n<li><b>栈 0 空</b>：<code>top[0] == -1</code>；<b>栈 1 空</b>：<code>top[1] == MAXSIZE</code>；</li>\n<li><b>栈满</b>：两个栈顶相邻，即 <code>top[0] + 1 == top[1]</code>（此时数组所有格子都被占满）；</li>\n<li>若用“top 指向下一个空位”写法，则栈 0 空 <code>top[0]==0</code>，栈 1 空 <code>top[1]==MAXSIZE-1</code>，满条件同样是 <code>top[0] == top[1]+1</code>（或 <code>top[0]+1==top[1]</code> 取决于约定，画图确认相邻）。</li>\n</ul>\n<p><b>完整代码模板</b>（接在顺序栈定义之后，可单独编译时补上头文件/typedef）：</p>\n<div class=\"code-slot\" data-code=\"c4\"></div>\n<ul>\n<li>时间复杂度：入栈/出栈/判空/判满均 $O(1)$；</li>\n<li>空间复杂度：$O(MAXSIZE)$（两个栈合计占用数组）；</li>\n<li>课件/考研题中的 <code>DblStack</code> 用 <code>bot[2]</code> 和 <code>top[2]</code> 两个数组（指针/下标），第 0 号栈底 <code>bot[0]=0</code>、第 1 号栈底 <code>bot[1]=MAXSIZE-1</code>，判空条件 <code>top[i]==bot[i]</code>（按各题约定），思想相同：<b>两头向中间增长，满条件为两栈顶相邻</b>。</li>\n</ul>\n<div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><b>⚠️ 易错坑</b>：</div></div>\n<ol>\n<li>满条件是最容易写错的：用上面的约定（top0 指向栈 0 真实栈顶，top1 指向栈 1 真实栈顶），满条件 <code>top[0] + 1 == top[1]</code>，此时栈 0 占了 <code>0..top[0]</code>，栈 1 占了 <code>top[1]..MAXSIZE-1</code>，中间 <code>top[0]+1 == top[1]</code> 意味着没有空格；例如 MAXSIZE=4，栈0 放 2 个 top[0]=1，栈1 放 2 个 top[1]=2，<code>1+1==2</code> 满，共 4 个元素正好满 ✓。</li>\n<li>栈 1 的入栈是 <code>--top[1]</code>、出栈是 <code>top[1]++</code>，方向和栈 0 相反，别写成同一个方向。</li>\n<li>共享栈不能像单栈那样直接用 <code>top</code> 算长度，需分别算：栈 0 长度 <code>top[0]+1</code>，栈 1 长度 <code>MAXSIZE - top[1]</code>。</li>\n</ol></div></div>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"pit\">\n  <h3 class=\"mt\"><i>⚠️</i>3.1.8 栈易错坑汇总</h3>\n  <div class=\"prose\">\n<div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><b>⚠️ 易错坑 1</b>：顺序栈 <code>top=-1</code> 和 <code>top=0</code> 两种约定的判空、判满、入出栈语句必须成套使用，不能混搭。 <b>⚠️ 易错坑 2</b>：入栈前判满、出栈/取栈顶前判空；链栈空栈 <code>S==NULL</code>；链栈求长度 $O(n)$ 不是 $O(1)$。 <b>⚠️ 易错坑 3</b>：出栈序列合法性用模拟法；卡特兰数 $C_n=\\frac{1}{n+1}\\binom{2n}{n}$；有限制首元素时要单独计数。 <b>⚠️ 易错坑 4</b>：括号匹配遇右括号先判空，结束时还要判栈空；注意括号类型交叉错误 <code>([)]</code>。 <b>⚠️ 易错坑 5</b>：递归调用栈深度即空间复杂度；Hanoi 时间 $O(2^n)$、空间 $O(n)$，总移动次数 $2^n-1$。 <b>⚠️ 易错坑 6</b>：共享栈满条件为两栈顶相邻（<code>top[0]+1==top[1]</code>），栈 1 入栈是 <code>--top[1]</code>。</div></div></div></div>\n  </div>\n</section>"
  },
  /* ==================== s3-3 队列基础与循环队列三种判空判满 ==================== */
  "s3-3": {
    codes: {
      c1: { name: "initqueue_size.c", src: String.raw`// 方案2：增设 size 计数器（队列最多存 MaxSize 个元素）
typedef struct {
    QElemType *base;
    int front, rear;
    int size;        // 当前元素个数
} SqQueue_Size;

void InitQueue_Size(SqQueue_Size &Q) {
    Q.base = (QElemType *)malloc(MAXQSIZE * sizeof(QElemType));
    Q.front = Q.rear = 0;
    Q.size = 0;      // 空队列
}
int QueueEmpty_Size(SqQueue_Size Q) { return Q.size == 0; }
int QueueFull_Size(SqQueue_Size Q) { return Q.size == MAXQSIZE; }
int QueueLength_Size(SqQueue_Size Q) { return Q.size; }
// 入队：先判满 Q.size==MAXQSIZE；写 Q.base[Q.rear]=e; Q.rear=(Q.rear+1)%MAXQSIZE; Q.size++;
// 出队：先判空 Q.size==0；e=Q.base[Q.front]; Q.front=(Q.front+1)%MAXQSIZE; Q.size--;` },
      c2: { name: "queueempty_tag.c", src: String.raw`// 方案3：增设 tag 标志（tag=0 最近一次是出队/空，tag=1 最近一次是入队/满）
int QueueEmpty_Tag(SqQueue_Tag Q) { return Q.front == Q.rear && Q.tag == 0; }
int QueueFull_Tag(SqQueue_Tag Q)  { return Q.front == Q.rear && Q.tag == 1; }
int QueueLength_Tag(SqQueue_Tag Q) {
    if (Q.front == Q.rear) return Q.tag == 1 ? MAXQSIZE : 0; // 满时长度为 MAXQSIZE
    return (Q.rear - Q.front + MAXQSIZE) % MAXQSIZE;
}
// 入队成功：Q.base[Q.rear]=e; Q.rear=(Q.rear+1)%MAXQSIZE; Q.tag=1;
// 出队成功：e=Q.base[Q.front]; Q.front=(Q.front+1)%MAXQSIZE; Q.tag=0;` },
      c3: { name: "initqueue.c", src: String.raw`#include <stdio.h>
#include <stdlib.h>

#define OK 1
#define ERROR 0
#define MAXQSIZE 6        // 数组容量为 6，牺牲 1 格，实际最多存 5 个元素

typedef int Status;
typedef int QElemType;

typedef struct {
    QElemType *base;      // 指向动态分配的数组
    int front;            // 队头指针（下标），指向队头元素
    int rear;             // 队尾指针（下标），指向队尾元素的下一个空位
} SqQueue;

// ① 初始化空循环队列
Status InitQueue(SqQueue &Q) {
    Q.base = (QElemType *)malloc(MAXQSIZE * sizeof(QElemType)); // 申请数组空间
    if (Q.base == NULL) return ERROR; // 申请失败
    Q.front = Q.rear = 0;             // 队头队尾都指向 0，空队列
    return OK;
}

// ② 销毁队列：释放数组
void DestroyQueue(SqQueue &Q) {
    if (Q.base != NULL) free(Q.base);
    Q.base = NULL;
    Q.front = Q.rear = 0;
}

// ③ 判空：front == rear
int QueueEmpty(SqQueue Q) {
    return Q.front == Q.rear;
}

// ④ 判满：rear 再走一格就追上 front
int QueueFull(SqQueue Q) {
    return (Q.rear + 1) % MAXQSIZE == Q.front;
}

// ⑤ 队列长度：(rear - front + MAXQSIZE) % MAXQSIZE
int QueueLength(SqQueue Q) {
    return (Q.rear - Q.front + MAXQSIZE) % MAXQSIZE;
}

// ⑥ 入队：元素 e 放到队尾（先判满）
Status EnQueue(SqQueue &Q, QElemType e) {
    if (QueueFull(Q)) return ERROR;   // 队列满，上溢
    Q.base[Q.rear] = e;               // 写入队尾空位
    Q.rear = (Q.rear + 1) % MAXQSIZE; // 队尾指针循环后移
    return OK;
}

// ⑦ 出队：删除队头元素并通过 e 带回（先判空）
Status DeQueue(SqQueue &Q, QElemType &e) {
    if (QueueEmpty(Q)) return ERROR;  // 队列空，下溢
    e = Q.base[Q.front];              // 取出队头元素
    Q.front = (Q.front + 1) % MAXQSIZE; // 队头指针循环后移
    return OK;
}

// ⑧ 取队头元素（不删除）
Status GetHead(SqQueue Q, QElemType &e) {
    if (QueueEmpty(Q)) return ERROR;
    e = Q.base[Q.front];
    return OK;
}

int main() {
    SqQueue Q;
    QElemType e;
    InitQueue(Q);
    printf("初始化后空: %d, 长度: %d\n", QueueEmpty(Q), QueueLength(Q)); // 1, 0

    // 入队 10 20 30 40 50（共 5 个，刚好存满）
    for (int x = 10; x <= 50; x += 10) {
        EnQueue(Q, x);
        printf("入队%d -> front=%d, rear=%d, len=%d\n", x, Q.front, Q.rear, QueueLength(Q));
    }
    // 第 6 个入队失败（MaxQSIZE=6，最多存 5 个）
    printf("满队入队60结果: %d, 当前满: %d\n", EnQueue(Q, 60), QueueFull(Q)); // 0, 1

    // 出队 2 个：10, 20
    DeQueue(Q, e); printf("出队: %d\n", e); // 10
    DeQueue(Q, e); printf("出队: %d\n", e); // 20
    printf("出队2个后 front=%d, rear=%d, len=%d\n", Q.front, Q.rear, QueueLength(Q)); // 2, 5, 3

    // 再入队 60，rear 从 5 绕回到 0
    printf("入队60结果: %d\n", EnQueue(Q, 60)); // 1
    printf("入队60后 front=%d, rear=%d, len=%d\n", Q.front, Q.rear, QueueLength(Q)); // 2, 0, 4

    // 依次出队剩余元素：30 40 50 60
    printf("剩余出队序列: ");
    while (DeQueue(Q, e) == OK) printf("%d ", e);
    printf("\n");
    printf("队空后出队结果: %d\n", DeQueue(Q, e)); // 0

    DestroyQueue(Q);
    return 0;
}` }
    },
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>3.2.1 队列的定义、基本操作与题眼</h3>
  <div class="prose">
<p><b>直觉</b>：队列就是<b>食堂排队打饭</b>：先来的排在队头先打饭走人，后来的排在队尾等着——<b>先进先出（FIFO，First In First Out）</b>。只允许在<b>队尾</b>插入（入队），在<b>队头</b>删除（出队），就像一条两头通的单行道。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">出队（删除）← [ a1 ] [ a2 ] [ a3 ] [ a4 ] ← 入队（插入）
             ↑队头 front             ↑队尾 rear</pre>
<p><b>定义</b>：队列（Queue）是一种<b>先进先出</b>的线性表，只允许在表的一端（<b>队尾 rear</b>）进行插入，在另一端（<b>队头 front</b>）进行删除。逻辑结构为线性结构，是<b>操作受限的线性表</b>。</p>
<p><b>基本操作</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>操作</th><th>说明</th><th>循环队列</th><th>链队列</th></tr></thead><tbody>
<tr><td><code>InitQueue</code></td><td>初始化空队列</td><td><code>front = rear = 0</code>（或指向 0 号单元）</td><td>建头结点，<code>front = rear = 头结点</code></td></tr>
<tr><td><code>QueueEmpty</code></td><td>判空</td><td><code>front == rear</code>（牺牲单元法）</td><td><code>front == rear</code>（或 <code>front-&gt;next==NULL</code>）</td></tr>
<tr><td><code>QueueFull</code></td><td>判满</td><td><code>(rear+1)%MAXQSIZE == front</code>（牺牲单元法）</td><td>一般不判满</td></tr>
<tr><td><code>EnQueue</code></td><td>队尾入队</td><td>写 <code>base[rear]</code>，<code>rear=(rear+1)%MAXQSIZE</code></td><td>新结点接在 <code>rear</code> 后，<code>rear=p</code></td></tr>
<tr><td><code>DeQueue</code></td><td>队头出队</td><td>取 <code>base[front]</code>，<code>front=(front+1)%MAXQSIZE</code></td><td>删 <code>front-&gt;next</code>，注意删除最后一个结点时 <code>rear=front</code></td></tr>
<tr><td><code>GetHead</code></td><td>取队头元素</td><td><code>base[front]</code></td><td><code>front-&gt;next-&gt;data</code></td></tr>
<tr><td><code>QueueLength</code></td><td>队列长度</td><td><code>(rear - front + MAXQSIZE) % MAXQSIZE</code></td><td>需遍历 $O(n)$</td></tr>
</tbody></table></div>
<p><b>队列的题眼对照表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>看到题眼关键词</th><th>秒选/结论</th></tr></thead><tbody>
<tr><td>先进先出 / 后进后出 / 两端各管一头的排队</td><td><b>队列</b>（操作受限的线性表）</td></tr>
<tr><td>操作系统缓冲区、打印机缓冲区、消息队列、医院排队、舞伴配对、汽车加油站</td><td><b>队列</b></td></tr>
<tr><td>图的广度优先搜索 BFS、树的层序遍历、杨辉三角形逐行生成</td><td><b>队列</b></td></tr>
<tr><td>循环队列判空（牺牲一个单元法）</td><td><code>front == rear</code></td></tr>
<tr><td>循环队列判满（牺牲一个单元法）</td><td><code>(rear + 1) % MaxSize == front</code></td></tr>
<tr><td>循环队列长度</td><td><code>(rear - front + MaxSize) % MaxSize</code></td></tr>
<tr><td>循环队列最多能存多少元素（牺牲一单元法）</td><td><code>MaxSize - 1</code> 个（数组长度 <code>MaxSize</code> 要牺牲一格区分空/满）</td></tr>
<tr><td>用单链表表示链式队列，队头在链表哪里、队尾在哪里</td><td>队头在<b>链头</b>、队尾在<b>链尾</b>（2016-2017 选择真题：队头在链头，答案 A）</td></tr>
<tr><td>链队列出队删的是最后一个结点时</td><td>必须令 <code>rear = front</code>，否则 <code>rear</code> 悬空</td></tr>
<tr><td>循环队列为什么能解决“假溢出”</td><td>把数组逻辑上看成环，<code>rear/front</code> 走到末尾后取模回到开头复用前面空出的单元</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：队列和栈一样，<b>逻辑结构都是线性结构</b>，只是操作受限；真题判断“栈只允许在栈底插删”是错，对应队列是“只允许在队头删除、队尾插入”，不要写成“队头插入队尾删除”。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>3.2.2 循环队列：三种判空判满方案与完整代码</h3>
  <div class="prose">
<h4>① 普通顺序队列的“假溢出”问题</h4>
<p><b>直觉</b>：用普通数组 <code>base[0..M-1]</code> 存队列，<code>front</code> 指向队头、<code>rear</code> 指向队尾下一个位置。每次入队 <code>rear++</code>，出队 <code>front++</code>。当 <code>rear</code> 走到数组末尾 <code>M</code> 时，即使前面因为出队空出了一大片格子，<code>rear</code> 也无法再前进——明明数组没满却“溢出”了，这叫<b>假溢出</b>。解决办法：把数组首尾相接看成一个<b>环</b>（循环队列），<code>rear = (rear + 1) % M</code>，走到末尾自动回到 0 号下标。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">假溢出示意（MaxSize=6）：
下标:   0    1    2    3    4    5
      [  ][  ][c ][d ][e ][f ]   front=2, rear=6（已到数组末尾）
出队过 a,b 空出 0,1 两格，但普通队列 rear 已到 6 无法再插，实际只存 4 个元素却“满”了
循环队列：rear=6 时取模 (6+1)%6=1 → 下一元素可放到下标 0/1 复用空间</pre>
<h4>② 循环队列的指针约定与公式推导</h4>
<p><b>本讲义/教材约定</b>：</p>
<ul>
<li><code>front</code> 指向<b>队头元素</b>（当前最前面待出队的元素）；</li>
<li><code>rear</code> 指向<b>队尾元素的下一个空位置</b>（下一次入队要写的位置）；</li>
<li>初始空队列：<code>front = rear = 0</code>；</li>
<li>入队：先写 <code>Q.base[Q.rear] = e;</code>，再 <code>Q.rear = (Q.rear + 1) % MAXQSIZE;</code>；</li>
<li>出队：先取 <code>e = Q.base[Q.front];</code>，再 <code>Q.front = (Q.front + 1) % MAXQSIZE;</code>。</li>
</ul>
<p><b>公式推导</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>问题</th><th>推导</th><th>公式</th></tr></thead><tbody>
<tr><td>判空</td><td>空队列时 <code>front</code> 追上 <code>rear</code>（两者相等），且不是满</td><td><code>Q.front == Q.rear</code></td></tr>
<tr><td>判满</td><td><code>front</code> 和 <code>rear</code> 相等既可能空也可能满，为区分空/满，<b>牺牲一个存储单元</b>：当 <code>rear</code> 再走一步就追上 <code>front</code> 时认为满，即 <code>(rear+1) % MaxSize == front</code></td><td><code>(Q.rear + 1) % MaxSize == Q.front</code></td></tr>
<tr><td>队列长度</td><td>从 <code>front</code> 顺时针数到 <code>rear</code> 的元素个数；若 <code>rear &gt;= front</code> 则 <code>rear-front</code>，若 <code>rear &lt; front</code> 则跨过数组末尾，加 <code>MaxSize</code> 后取模统一成一个式子</td><td><code>(Q.rear - Q.front + MaxSize) % MaxSize</code></td></tr>
<tr><td>可存最大元素数</td><td>数组 <code>MaxSize</code> 个格子，牺牲 1 格区分满/空</td><td><code>MaxSize - 1</code></td></tr>
<tr><td>入队后 <code>rear</code></td><td>循环后移</td><td><code>Q.rear = (Q.rear + 1) % MaxSize</code></td></tr>
<tr><td>出队后 <code>front</code></td><td>循环后移</td><td><code>Q.front = (Q.front + 1) % MaxSize</code></td></tr>
</tbody></table></div>
<p><b>长度公式验证</b>：<code>MaxSize=6</code>，<code>front=2, rear=5</code>：队列元素在 <code>base[2],base[3],base[4]</code> 共 3 个，公式 <code>(5-2+6)%6 = 9%6 = 3</code> ✓。若 <code>front=4, rear=1</code>（绕回）：元素在 <code>base[4],base[5],base[0]</code> 共 3 个，公式 <code>(1-4+6)%6 = 3%6 = 3</code> ✓。</p>
<h4>③ 三种判空判满方案对比（简答/选择必背）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>方案</th><th>额外成员</th><th>判空条件</th><th>判满条件</th><th>队列长度</th><th>最大容量</th><th>优缺点</th></tr></thead><tbody>
<tr><td><b>方案 1：牺牲一个单元</b>（教材默认）</td><td>无</td><td><code>front == rear</code></td><td><code>(rear + 1) % MaxSize == front</code></td><td><code>(rear - front + MaxSize) % MaxSize</code></td><td><code>MaxSize - 1</code></td><td>最常考，公式简洁；浪费一个存储单元</td></tr>
<tr><td><b>方案 2：增设计数器 <code>size</code>（或 <code>count</code>）</b></td><td><code>int size;</code></td><td><code>size == 0</code></td><td><code>size == MaxSize</code></td><td><code>size</code></td><td><code>MaxSize</code></td><td>不需要牺牲单元，长度 $O(1)$ 直接读；每次出入队维护 size</td></tr>
<tr><td><b>方案 3：增设标志位 <code>tag</code></b></td><td><code>int tag;</code></td><td><code>front == rear &amp;&amp; tag == 0</code></td><td><code>front == rear &amp;&amp; tag == 1</code></td><td>若 <code>front != rear</code> 用公式；若 <code>front == rear</code>：<code>tag==0</code> 则 0，<code>tag==1</code> 则 <code>MaxSize</code></td><td><code>MaxSize</code></td><td>不浪费空间；每次入队 <code>tag=1</code>，出队 <code>tag=0</code>；<b>长度不能直接套统一公式</b>（满时 <code>front==rear</code> 会使公式算成 0，需特判）</td></tr>
</tbody></table></div>
<p><b>方案 2 代码要点</b>：</p>
<div class="code-slot" data-code="c1"></div>
<p><b>方案 3 代码要点</b>：</p>
<div class="code-slot" data-code="c2"></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：方案 1 中数组容量 <code>MaxSize</code> 与实际最多存元素数 <code>MaxSize-1</code> 相差 1，填空题问“循环队列最大容量为 M，最多能存放多少个元素”要答 <b>M-1</b>（若题目用方案 2/3 则可存 M 个，看清题干采用哪种方案）。另外 <code>rear/front</code> 走到末尾必须 <code>% MaxSize</code>，不能直接 <code>++</code>。</div></div></div></div>
<h4>④ 循环队列完整可编译程序（方案 1：牺牲一个单元，推荐考试写法）</h4>
<div class="formula"><p>保存为 <code>sqqueue.cpp</code>，<code>g++ -o sqqueue sqqueue.cpp</code> 编译运行。</p></div>
<div class="code-slot" data-code="c3"></div>
<p><b>预期输出</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">初始化后空: 1, 长度: 0
入队10 -&gt; front=0, rear=1, len=1
入队20 -&gt; front=0, rear=2, len=2
入队30 -&gt; front=0, rear=3, len=3
入队40 -&gt; front=0, rear=4, len=4
入队50 -&gt; front=0, rear=5, len=5
满队入队60结果: 0, 当前满: 1
出队: 10
出队: 20
出队2个后 front=2, rear=5, len=3
入队60结果: 1
入队60后 front=2, rear=0, len=4
剩余出队序列: 30 40 50 60 
队空后出队结果: 0</pre>
<p><b>手算逐步表：MAXQSIZE=6 下入队 10..50、出队两次、再入队 60</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>操作</th><th>执行前 front</th><th>执行前 rear</th><th>数组变化/取值</th><th>执行后 front</th><th>执行后 rear</th><th>长度公式计算</th><th>有效队列（front→rear 顺序）</th></tr></thead><tbody>
<tr><td>初始</td><td>0</td><td>0</td><td>全空</td><td>0</td><td>0</td><td><code>(0-0+6)%6=0</code></td><td>空</td></tr>
<tr><td>入队10</td><td>0</td><td>0</td><td><code>base[0]=10</code></td><td>0</td><td>1</td><td>1</td><td>10</td></tr>
<tr><td>入队20</td><td>0</td><td>1</td><td><code>base[1]=20</code></td><td>0</td><td>2</td><td>2</td><td>10,20</td></tr>
<tr><td>入队30</td><td>0</td><td>2</td><td><code>base[2]=30</code></td><td>0</td><td>3</td><td>3</td><td>10,20,30</td></tr>
<tr><td>入队40</td><td>0</td><td>3</td><td><code>base[3]=40</code></td><td>0</td><td>4</td><td>4</td><td>10,20,30,40</td></tr>
<tr><td>入队50</td><td>0</td><td>4</td><td><code>base[4]=50</code></td><td>0</td><td>5</td><td>5</td><td>10,20,30,40,50</td></tr>
<tr><td>判满/入队60</td><td>0</td><td>5</td><td><code>(5+1)%6=0 == front</code> → 满，拒绝</td><td>0</td><td>5</td><td>5</td><td>同上（失败）</td></tr>
<tr><td>出队</td><td>0</td><td>5</td><td><code>e=base[0]=10</code></td><td>1</td><td>5</td><td><code>(5-1+6)%6=4</code></td><td>20,30,40,50</td></tr>
<tr><td>出队</td><td>1</td><td>5</td><td><code>e=base[1]=20</code></td><td>2</td><td>5</td><td><code>(5-2+6)%6=3</code></td><td>30,40,50</td></tr>
<tr><td>入队60</td><td>2</td><td>5</td><td><code>base[5]=60</code>，<code>rear=(5+1)%6=0</code></td><td>2</td><td>0</td><td><code>(0-2+6)%6=4</code></td><td>30,40,50,60</td></tr>
<tr><td>出队 ×4</td><td>—</td><td>—</td><td>依次取 <code>base[2]=30, base[3]=40, base[4]=50, base[5]=60</code>，front 2→3→4→5→0</td><td>0</td><td>0</td><td>0</td><td>空</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li>循环队列入队顺序是<b>先写元素再 <code>rear=(rear+1)%MaxSize</code></b>；出队是<b>先取元素再 <code>front=(front+1)%MaxSize</code></b>。</li>
<li>长度公式里 <code>+MaxSize</code> 是为了处理 <code>rear &lt; front</code> 的负数取模问题，不能漏；<code>%</code> 两侧都要加括号：<code>(rear - front + MaxSize) % MaxSize</code>。</li>
<li>方案 1 判满 <code>(rear+1)%MaxSize == front</code>，不是 <code>rear == front</code>（<code>rear==front</code> 是空）；也不是 <code>rear+1 == front</code>（没考虑绕回）。</li>
<li>不同教材对 <code>rear</code> 指向“队尾元素”还是“队尾下一个空位”约定不同。本讲义采用<b>rear 指向下一个空位</b>（严蔚敏教材），若题目画图显示 <code>rear</code> 指向队尾元素本身，则入队是 <code>rear=(rear+1)%M; base[rear]=e;</code>，满条件与长度公式均相应改变，<b>答题先写约定</b>。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s3-4 链队列与队列易错坑汇总 ==================== */
  "s3-4": {
    codes: {
      c1: { name: "initqueue.c", src: String.raw`#include <stdio.h>

#define OK 1
#define ERROR 0

typedef int Status;
typedef int QElemType;

typedef struct QNode {
    QElemType data;          // 数据域
    struct QNode *next;      // 指向下一个结点的指针
} QNode, *QueuePtr;

typedef struct {
    QueuePtr front;          // 队头指针，指向头结点
    QueuePtr rear;           // 队尾指针，指向队尾结点（最后一个元素结点）
} LinkQueue;

// ① 初始化链队列：创建头结点，front 和 rear 都指向它
Status InitQueue(LinkQueue &Q) {
    Q.front = Q.rear = new QNode; // 申请头结点
    if (Q.front == NULL) return ERROR;
    Q.front->next = NULL;         // 头结点后继为空 → 空队列
    return OK;
}

// ② 判空：front == rear（都指向头结点）
int QueueEmpty(LinkQueue Q) {
    return Q.front == Q.rear;
}

// ③ 入队：在队尾 rear 后面插入新结点
Status EnQueue(LinkQueue &Q, QElemType e) {
    QNode *p = new QNode;         // 申请新结点
    if (p == NULL) return ERROR;
    p->data = e;                  // 存入数据
    p->next = NULL;               // 新结点作为队尾，next 置空
    Q.rear->next = p;             // 原队尾结点的 next 指向新结点
    Q.rear = p;                   // rear 移到新队尾
    return OK;
}

// ④ 出队：删除队头元素（头结点之后的第一个数据结点）
Status DeQueue(LinkQueue &Q, QElemType &e) {
    if (Q.front == Q.rear) return ERROR; // 空队列
    QNode *p = Q.front->next;     // p 指向真正的队头元素结点
    e = p->data;                  // 取出队头元素
    Q.front->next = p->next;      // 头结点绕过 p，指向下一个结点
    if (Q.rear == p) {            // 若队列中原来只有这一个结点
        Q.rear = Q.front;         // 删除后队列变空，rear 必须回退到头结点！
    }
    delete p;                     // 释放 p（malloc 版用 free(p)）
    return OK;
}

// ⑤ 取队头元素：不删除
Status GetHead(LinkQueue Q, QElemType &e) {
    if (Q.front == Q.rear) return ERROR; // 空队列
    e = Q.front->next->data;             // 队头元素在头结点之后
    return OK;
}

// ⑥ 销毁队列：释放包括头结点在内的所有结点
Status DestroyQueue(LinkQueue &Q) {
    while (Q.front != NULL) {
        Q.rear = Q.front->next;  // 先记住下一个结点
        delete Q.front;          // 释放当前结点
        Q.front = Q.rear;        // 移动到下一个
    }
    return OK;
}

int main() {
    LinkQueue Q;
    QElemType e;
    InitQueue(Q);
    printf("初始化后空: %d\n", QueueEmpty(Q)); // 1

    EnQueue(Q, 10);
    EnQueue(Q, 20);
    EnQueue(Q, 30);
    if (GetHead(Q, e) == OK) printf("队头: %d\n", e); // 10
    printf("出队: ");
    DeQueue(Q, e); printf("%d ", e); // 10
    DeQueue(Q, e); printf("%d ", e); // 20
    DeQueue(Q, e); printf("%d\n", e); // 30

    // 出队删掉最后一个结点后，front 和 rear 应重新相等（都指向头结点）
    printf("全部出队后空: %d, front==rear: %d\n", QueueEmpty(Q), Q.front == Q.rear); // 1, 1
    printf("空队出队结果: %d\n", DeQueue(Q, e)); // 0

    DestroyQueue(Q);
    return 0;
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>3.2.3 链队列：带头结点的单链表实现</h3>
  <div class="prose">
<p><b>直觉</b>：链队列就是<b>排队的单链表</b>：队头在链表头、队尾在链表尾。为了出队/入队统一，设一个<b>头结点</b>：<code>front</code> 指针指向头结点（真正的队头元素是 <code>front-&gt;next</code>），<code>rear</code> 指针指向队尾结点（实际最后一个元素）。入队在 <code>rear</code> 后接新结点并更新 <code>rear</code>；出队删 <code>front-&gt;next</code> 结点。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">链队列示意（非空）：
Q.front → [头结点] → [a1] → [a2] → ... → [an] → ∧
                                        ↑
                                      Q.rear
空队列：
Q.front → [头结点] → ∧
Q.rear ────────┘   （front == rear == 头结点，且 front-&gt;next == NULL）</pre>
<p><b>完整可编译程序</b>（保存为 <code>linkqueue.cpp</code>）：</p>
<div class="code-slot" data-code="c1"></div>
<p><b>逐步拆解链队列入队/出队指针变化</b>：</p>
<p><b>入队 10、20、30</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">初始：Q.front → [头] → ∧ ← Q.rear（front=rear=头结点）

EnQueue(10)：
  p1 = new QNode; p1-&gt;data=10; p1-&gt;next=NULL;
  Q.rear-&gt;next = p1;   // 头结点-&gt;next = p1
  Q.rear = p1;
  Q.front → [头] → [10] → ∧
                    ↑
                    Q.rear

EnQueue(20)：
  p2: [20]→∧；20 号结点接在 10 后，rear 移到 20
  Q.front → [头] → [10] → [20] → ∧
                           ↑
                           Q.rear

EnQueue(30)：
  Q.front → [头] → [10] → [20] → [30] → ∧
                                  ↑
                                  Q.rear</pre>
<p><b>出队</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">出队（非最后一个）：
初始：Q.front → [头] → [10] → [20] → [30] → ∧，Q.rear → [30]
  p = Q.front-&gt;next;   // p → [10]
  e = p-&gt;data;         // e=10
  Q.front-&gt;next = p-&gt;next; // 头结点-&gt;next = [20]
  Q.rear != p（rear=30 不是 p=10），不改 rear
  delete p;
结果：Q.front → [头] → [20] → [30] → ∧，Q.rear → [30]

出队最后一个结点：
初始：Q.front → [头] → [30] → ∧，Q.rear → [30]（front-&gt;next = rear）
  p = Q.front-&gt;next;   // p → [30]
  e = 30
  Q.front-&gt;next = p-&gt;next; // 头结点-&gt;next = NULL
  Q.rear == p 成立！   // 必须执行 Q.rear = Q.front; 否则 rear 指向被删结点成悬空指针
  delete p;
结果：Q.front → [头] → ∧ ← Q.rear（front==rear 空队列）</pre>
<div class="tb-wrap"><table class="tb"><thead><tr><th>操作</th><th>初始队列（头结点后）</th><th><code>front</code> 指向</th><th><code>rear</code> 指向</th><th>关键动作</th></tr></thead><tbody>
<tr><td>初始化</td><td>空</td><td>头结点</td><td>头结点</td><td><code>front=rear=头结点</code></td></tr>
<tr><td>入队10</td><td>10</td><td>头结点</td><td>结点10</td><td><code>rear-&gt;next=p; rear=p</code></td></tr>
<tr><td>入队20</td><td>10→20</td><td>头结点</td><td>结点20</td><td>同上</td></tr>
<tr><td>入队30</td><td>10→20→30</td><td>头结点</td><td>结点30</td><td>同上</td></tr>
<tr><td>出队（10）</td><td>20→30</td><td>头结点</td><td>结点30</td><td><code>p=front-&gt;next=10</code>；<code>front-&gt;next=20</code>；<code>rear!=p</code> 不改；删10</td></tr>
<tr><td>出队（20）</td><td>30</td><td>头结点</td><td>结点30</td><td>删20，<code>rear!=p</code> 仍指30</td></tr>
<tr><td>出队（30）</td><td>空</td><td>头结点</td><td>头结点</td><td><code>rear==p</code> 触发 <code>rear=front</code>；删30；空</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li><b>删除最后一个结点必须 <code>if (Q.rear == p) Q.rear = Q.front;</code></b>，否则 <code>rear</code> 指向被 <code>delete</code> 的内存成为悬空指针，之后入队 <code>rear-&gt;next=p</code> 会崩溃/写坏内存——这是链队列代码题最常扣分点。</li>
<li>出队删的是 <code>Q.front-&gt;next</code>，不是 <code>Q.front</code>（<code>front</code> 指头结点不能被删）；<code>e = Q.front-&gt;next-&gt;data</code>。</li>
<li>链队列入队在 <code>rear</code> 后接结点，顺序：<code>p-&gt;next=NULL; Q.rear-&gt;next=p; Q.rear=p;</code>；<code>p-&gt;next=NULL</code> 不能漏。</li>
<li>链队列判空是 <code>Q.front == Q.rear</code>（也等价于 <code>Q.front-&gt;next == NULL</code>）；求队列长度需从头结点遍历到 <code>rear</code>，$O(n)$，不如循环队列 $O(1)$。</li>
</ol></div></div>
  </div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>3.2.4 队列易错坑汇总</h3>
  <div class="prose">
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑 1</b>：循环队列判空 <code>front==rear</code>，判满（牺牲单元法）<code>(rear+1)%MaxSize==front</code>，长度 <code>(rear-front+MaxSize)%MaxSize</code>；千万别写成 <code>rear==MaxSize</code> 或漏 <code>%MaxSize</code>。 <b>⚠️ 易错坑 2</b>：方案 1 数组容量 <code>MaxSize</code> 只能存 <code>MaxSize-1</code> 个元素；方案 2（<code>size</code>）和方案 3（<code>tag</code>）可存 <code>MaxSize</code> 个；方案 3 满时 <code>front==rear</code>，长度需特判 <code>tag==1 → MaxSize</code>。 <b>⚠️ 易错坑 3</b>：循环队列入队/出队指针更新都要取模 <code>%MaxSize</code>，且入队先写后移、出队先取后移。 <b>⚠️ 易错坑 4</b>：链队列带头结点，<code>front</code> 指向头结点不是第一个元素；出队最后一个结点后 <code>rear=front</code>；<code>DestroyQueue</code> 用临时指针保存下一个再删。 <b>⚠️ 易错坑 5</b>：队列应用于 BFS、层序遍历、缓冲区、排队模拟；看到“先进先出/排队/缓冲/广度优先”立刻选队列。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s3-5 栈的应用：中缀、后缀、前缀表达式 ==================== */
  "s3-5": {
    codes: {
      c1: { name: "priority.c", src: String.raw`#include <stdio.h>

// 返回运算符优先级：乘除 2，加减 1，其他（含左括号）0
int priority(char op) {
    if (op == '*' || op == '/' || op == '%') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

// 将中缀表达式 infix 转为后缀表达式 postfix（操作数为单字符字母/数字）
void InfixToPostfix(const char *infix, char *postfix) {
    char stk[100];           // 运算符栈（字符数组）
    int top = -1;            // 栈顶下标，-1 为空
    int k = 0;               // postfix 输出下标
    for (int i = 0; infix[i] != '\0'; i++) {
        char c = infix[i];
        if (c == ' ') continue;              // 跳过空格
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')) {
            postfix[k++] = c;                // 操作数直接输出
        } else if (c == '(') {
            stk[++top] = c;                  // 左括号入栈
        } else if (c == ')') {
            while (top >= 0 && stk[top] != '(') postfix[k++] = stk[top--]; // 弹到左括号
            if (top >= 0) top--;             // 丢弃左括号
        } else {                             // 运算符 + - * / %
            while (top >= 0 && stk[top] != '(' && priority(stk[top]) >= priority(c)) {
                postfix[k++] = stk[top--];   // 栈顶优先级 >= 当前，弹出
            }
            stk[++top] = c;                  // 当前运算符入栈
        }
    }
    while (top >= 0) postfix[k++] = stk[top--]; // 弹出剩余运算符
    postfix[k] = '\0';                       // 字符串结束符
}

int main() {
    char out[100];
    InfixToPostfix("a+b*c+(d*e+f)*g", out);
    printf("%s\n", out);                     // abc*+de*f+g*+
    InfixToPostfix("a*(b+c*d)-e/f", out);
    printf("%s\n", out);                     // abcd*+*ef/-
    return 0;
}` },
      c2: { name: "evalpostfix.c", src: String.raw`// 计算后缀表达式 postfix 的值（操作数为单个数字字符 '0'~'9'，运算符 + - * /）
int EvalPostfix(const char *postfix) {
    int stk[100];            // 数值栈
    int top = -1;            // 栈顶下标

    for (int i = 0; postfix[i] != '\0'; i++) {
        char c = postfix[i];
        if (c == ' ') continue;
        if (c >= '0' && c <= '9') {
            stk[++top] = c - '0'; // 数字字符转数值入栈
        } else {                  // 运算符
            int y = stk[top--];   // 先弹出右操作数 y
            int x = stk[top--];   // 再弹出左操作数 x
            int r = 0;
            switch (c) {
                case '+': r = x + y; break;
                case '-': r = x - y; break;
                case '*': r = x * y; break;
                case '/': r = x / y; break;
            }
            stk[++top] = r;       // 计算结果压回栈
        }
    }
    return stk[top];             // 最后栈顶即表达式的值
}

// 在 main 中测试：
// printf("%d\n", EvalPostfix("234*+"));       // 14
// printf("%d\n", EvalPostfix("53+82-*"));     // 48
// printf("%d\n", EvalPostfix("623*-4+"));     // 4` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>3.3.1 三种表达式与运算符优先级</h3>
  <div class="prose">
<p><b>直觉</b>：我们平时写的 <code>a+b*c</code> 是<b>中缀表达式</b>——运算符夹在两个操作数<b>中间</b>，需要靠优先级和括号决定先算谁；计算机更喜欢<b>后缀表达式（逆波兰式）</b>——运算符写在两个操作数<b>后面</b>，扫描一遍、用一个栈就能算出结果，完全不用括号和优先级；<b>前缀表达式（波兰式）</b>——运算符写在两个操作数<b>前面</b>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>表达式类型</th><th>形式</th><th>示例（$a+b*c$）</th><th>运算符位置</th><th>求值方法</th></tr></thead><tbody>
<tr><td>中缀表达式</td><td>操作数 运算符 操作数</td><td><code>a + b * c</code></td><td>两个操作数之间</td><td>需优先级/括号，可转后缀或双栈直接求值</td></tr>
<tr><td>后缀表达式（逆波兰）</td><td>操作数 操作数 运算符</td><td><code>a b c * +</code></td><td>两个操作数之后</td><td>从左到右扫描，一个栈，遇运算符弹两个算完压回</td></tr>
<tr><td>前缀表达式（波兰）</td><td>运算符 操作数 操作数</td><td><code>+ a * b c</code></td><td>两个操作数之前</td><td>从右到左扫描，一个栈（或从右往左类似后缀）</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><p><b>注意</b>：后缀/前缀表达式中<b>操作数之间的相对顺序不变</b>（去掉运算符后，操作数从左到右仍是 <code>a b c d ...</code>），变的只是运算符的位置。</p></div></div>
<p><b>运算符优先级与结合性表</b>（本课程默认：<code>+ - * /</code> 左结合，即同优先级<b>从左到右</b>算；括号优先级最高但有特殊入栈规则）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>运算符</th><th>优先级（数值越大越高）</th><th>结合性</th><th>说明</th></tr></thead><tbody>
<tr><td><code>(</code> <code>)</code></td><td>括号（特殊处理）</td><td>—</td><td>括号内的表达式先算；转后缀时 <code>(</code> 入栈作为“隔断”，<code>)</code> 触发弹栈直至 <code>(</code></td></tr>
<tr><td><code>*</code>、<code>/</code>、<code>%</code></td><td>2（高）</td><td>左结合</td><td>乘除取模先算</td></tr>
<tr><td><code>+</code>、<code>-</code></td><td>1（低）</td><td>左结合</td><td>加减后算</td></tr>
<tr><td>栈底/结束符 <code>#</code></td><td>0（最低，可设）</td><td>—</td><td>仅作哨兵时用</td></tr>
</tbody></table></div>
<p><b>关键规则（中缀转后缀，左→右扫描）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>读入符号</th><th>动作</th></tr></thead><tbody>
<tr><td><b>操作数</b>（字母/数字）</td><td>直接输出到后缀表达式</td></tr>
<tr><td><b>左括号 <code>(</code></b></td><td>直接<b>入栈</b>（括号在栈内视为最低优先级，阻止弹出）</td></tr>
<tr><td><b>右括号 <code>)</code></b></td><td>反复弹出栈顶运算符并输出，<b>直到遇到 <code>(</code></b>；弹出 <code>(</code> <b>丢弃</b>（括号不进后缀）</td></tr>
<tr><td><b>运算符 <code>op</code></b></td><td>当栈非空、栈顶是运算符且<b>栈顶优先级 $\ge$ <code>op</code> 优先级</b>（左结合，同级也要先弹）时，弹栈顶并输出；重复直到不满足；然后把 <code>op</code> 入栈</td></tr>
<tr><td><b>扫描结束</b></td><td>将栈中剩余运算符依次弹出并输出</td></tr>
</tbody></table></div>
<div class="formula"><p><b>记忆</b>：“操作数直接出，左括号进栈，右括号弹到左括号，运算符：<b>栈顶优先级高或相等就先弹，再入栈</b>”。如果是右结合运算符（如幂 <code>^</code>），则改为“栈顶优先级<b>严格大于</b>当前才弹”。</p></div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>3.3.2 中缀转后缀手算步骤表模板 + 3 道逐步示例</h3>
  <div class="prose">
<p><b>手算步骤表模板</b>（考场直接画这张表，一行一步，禁止跳步）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>读入符号</th><th>判断与动作</th><th>栈（底→顶）</th><th>输出（后缀串，从左到右）</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>初始化</td><td>空</td><td>空</td></tr>
<tr><td>1</td><td>...</td><td>...</td><td>...</td><td>...</td></tr>
</tbody></table></div>
<h4>示例 1：<code>a + b * c - d / e</code> → <code>abc*+de/-</code></h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>读入</th><th>判断与动作</th><th>栈（底→顶）</th><th>输出</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>初始化</td><td>空</td><td>空</td></tr>
<tr><td>1</td><td><code>a</code></td><td>操作数直接输出</td><td>空</td><td><code>a</code></td></tr>
<tr><td>2</td><td><code>+</code></td><td>栈空，<code>+</code> 入栈</td><td><code>+</code></td><td><code>a</code></td></tr>
<tr><td>3</td><td><code>b</code></td><td>操作数直接输出</td><td><code>+</code></td><td><code>ab</code></td></tr>
<tr><td>4</td><td><code>*</code></td><td>栈顶 <code>+</code> 优先级 1 &lt; <code>*</code> 优先级 2，不弹出，<code>*</code> 入栈</td><td><code>+ *</code></td><td><code>ab</code></td></tr>
<tr><td>5</td><td><code>c</code></td><td>操作数直接输出</td><td><code>+ *</code></td><td><code>abc</code></td></tr>
<tr><td>6</td><td><code>-</code></td><td><code>-</code> 优先级 1：栈顶 <code>*</code>(2) ≥ 1 → 弹出 <code>*</code> 输出 <code>abc*</code>；栈顶 <code>+</code>(1) ≥ 1 → 弹出 <code>+</code> 输出 <code>abc*+</code>；栈空，<code>-</code> 入栈</td><td><code>-</code></td><td><code>abc*+</code></td></tr>
<tr><td>7</td><td><code>d</code></td><td>操作数直接输出</td><td><code>-</code></td><td><code>abc*+d</code></td></tr>
<tr><td>8</td><td><code>/</code></td><td>栈顶 <code>-</code>(1) &lt; <code>/</code>(2)，不弹出，<code>/</code> 入栈</td><td><code>- /</code></td><td><code>abc*+d</code></td></tr>
<tr><td>9</td><td><code>e</code></td><td>操作数直接输出</td><td><code>- /</code></td><td><code>abc*+de</code></td></tr>
<tr><td>10</td><td>结束</td><td>依次弹出栈顶 <code>/</code>、<code>-</code> 输出</td><td>空</td><td><b><code>abc*+de/-</code></b></td></tr>
</tbody></table></div>
<p><b>检验</b>：后缀 <code>abc*+de/-</code> 对应中缀 $(a+(b*c))-(d/e)$，与原式 <code>a+b*c-d/e</code> 按优先级等价 ✓。</p>
<h4>示例 2（课件原例）：<code>a + b * c + (d * e + f) * g</code> → <code>abc*+de*f+g*+</code></h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>读入</th><th>判断与动作</th><th>栈（底→顶）</th><th>输出</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>初始化</td><td>空</td><td>空</td></tr>
<tr><td>1</td><td><code>a</code></td><td>操作数输出</td><td>空</td><td><code>a</code></td></tr>
<tr><td>2</td><td><code>+</code></td><td>栈空，入栈</td><td><code>+</code></td><td><code>a</code></td></tr>
<tr><td>3</td><td><code>b</code></td><td>操作数输出</td><td><code>+</code></td><td><code>ab</code></td></tr>
<tr><td>4</td><td><code>*</code></td><td>栈顶 <code>+</code>(1) &lt; <code>*</code>(2)，不弹，<code>*</code> 入栈</td><td><code>+ *</code></td><td><code>ab</code></td></tr>
<tr><td>5</td><td><code>c</code></td><td>操作数输出</td><td><code>+ *</code></td><td><code>abc</code></td></tr>
<tr><td>6</td><td><code>+</code></td><td>栈顶 <code>*</code>(2) ≥ <code>+</code>(1) → 弹 <code>*</code> 输出；栈顶 <code>+</code>(1) ≥ <code>+</code>(1) → 弹 <code>+</code> 输出；栈空，<code>+</code> 入栈</td><td><code>+</code></td><td><code>abc*+</code></td></tr>
<tr><td>7</td><td><code>(</code></td><td>左括号直接入栈</td><td><code>+ (</code></td><td><code>abc*+</code></td></tr>
<tr><td>8</td><td><code>d</code></td><td>操作数输出</td><td><code>+ (</code></td><td><code>abc*+d</code></td></tr>
<tr><td>9</td><td><code>*</code></td><td>栈顶 <code>(</code> 不是运算符（不参与比较），<code>*</code> 入栈</td><td><code>+ ( *</code></td><td><code>abc*+d</code></td></tr>
<tr><td>10</td><td><code>e</code></td><td>操作数输出</td><td><code>+ ( *</code></td><td><code>abc*+de</code></td></tr>
<tr><td>11</td><td><code>+</code></td><td>栈顶 <code>*</code>(2) ≥ <code>+</code>(1) → 弹 <code>*</code> 输出；栈顶 <code>(</code> 停止；<code>+</code> 入栈</td><td><code>+ ( +</code></td><td><code>abc*+de*</code></td></tr>
<tr><td>12</td><td><code>f</code></td><td>操作数输出</td><td><code>+ ( +</code></td><td><code>abc*+de*f</code></td></tr>
<tr><td>13</td><td><code>)</code></td><td>弹栈直到 <code>(</code>：弹出 <code>+</code> 输出；弹出 <code>(</code> 丢弃</td><td><code>+</code></td><td><code>abc*+de*f+</code></td></tr>
<tr><td>14</td><td><code>*</code></td><td>栈顶 <code>+</code>(1) &lt; <code>*</code>(2)，不弹，<code>*</code> 入栈</td><td><code>+ *</code></td><td><code>abc*+de*f+</code></td></tr>
<tr><td>15</td><td><code>g</code></td><td>操作数输出</td><td><code>+ *</code></td><td><code>abc*+de*f+g</code></td></tr>
<tr><td>16</td><td>结束</td><td>依次弹出 <code>*</code>、<code>+</code> 输出</td><td>空</td><td><b><code>abc*+de*f+g*+</code></b></td></tr>
</tbody></table></div>
<h4>示例 3：<code>(a + b) * c / (d - e)</code> → <code>ab+c*de-/</code></h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>读入</th><th>判断与动作</th><th>栈（底→顶）</th><th>输出</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>初始化</td><td>空</td><td>空</td></tr>
<tr><td>1</td><td><code>(</code></td><td>左括号入栈</td><td><code>(</code></td><td>空</td></tr>
<tr><td>2</td><td><code>a</code></td><td>操作数输出</td><td><code>(</code></td><td><code>a</code></td></tr>
<tr><td>3</td><td><code>+</code></td><td>栈顶 <code>(</code> 不是运算符，<code>+</code> 入栈</td><td><code>( +</code></td><td><code>a</code></td></tr>
<tr><td>4</td><td><code>b</code></td><td>操作数输出</td><td><code>( +</code></td><td><code>ab</code></td></tr>
<tr><td>5</td><td><code>)</code></td><td>弹到 <code>(</code>：弹出 <code>+</code> 输出 <code>ab+</code>；弹出 <code>(</code> 丢弃</td><td>空</td><td><code>ab+</code></td></tr>
<tr><td>6</td><td><code>*</code></td><td>栈空，<code>*</code> 入栈</td><td><code>*</code></td><td><code>ab+</code></td></tr>
<tr><td>7</td><td><code>c</code></td><td>操作数输出</td><td><code>*</code></td><td><code>ab+c</code></td></tr>
<tr><td>8</td><td><code>/</code></td><td>栈顶 <code>*</code>(2) ≥ <code>/</code>(2)（同级左结合先弹）→ 弹 <code>*</code> 输出 <code>ab+c*</code>；栈空，<code>/</code> 入栈</td><td><code>/</code></td><td><code>ab+c*</code></td></tr>
<tr><td>9</td><td><code>(</code></td><td>左括号入栈</td><td><code>/ (</code></td><td><code>ab+c*</code></td></tr>
<tr><td>10</td><td><code>d</code></td><td>操作数输出</td><td><code>/ (</code></td><td><code>ab+c*d</code></td></tr>
<tr><td>11</td><td><code>-</code></td><td>栈顶 <code>(</code> 不是运算符，<code>-</code> 入栈</td><td><code>/ ( -</code></td><td><code>ab+c*d</code></td></tr>
<tr><td>12</td><td><code>e</code></td><td>操作数输出</td><td><code>/ ( -</code></td><td><code>ab+c*de</code></td></tr>
<tr><td>13</td><td><code>)</code></td><td>弹出 <code>-</code> 输出 <code>ab+c*de-</code>；弹出 <code>(</code> 丢弃</td><td><code>/</code></td><td><code>ab+c*de-</code></td></tr>
<tr><td>14</td><td>结束</td><td>弹出 <code>/</code> 输出</td><td>空</td><td><b><code>ab+c*de-/</code></b></td></tr>
</tbody></table></div>
<p><b>随堂验证（可当自测）</b>：<code>a*(b+c*d)-e/f</code> 按同样规则得到后缀 <b><code>abcd*+*ef/-</code></b>（提示：<code>b+c*d</code> 部分先得 <code>bcd*+</code>，外层 <code>a*(...)</code> 得 <code>abcd*+*</code>）。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li>遇到 <code>)</code> 时只弹出到 <code>(</code> 为止，<code>(</code> 要丢弃不入输出；<code>(</code> 在栈内时<b>不能</b>把它当低优先级运算符弹出来比较，必须遇到 <code>)</code> 才配对弹出。</li>
<li>同级运算符按左结合要弹出（如示例 3 中 <code>*</code> 遇到 <code>/</code> 要弹），漏掉同级弹出会导致 <code>a-b-c</code> 变成 <code>abc--</code>（正确应为 <code>ab-c-</code>，虽然这里两个减号结果碰巧相同，但 <code>a/b*c</code> 会算错顺序）。</li>
<li>扫描结束后栈里还有运算符必须全部弹出。</li>
<li>输出中的操作数顺序始终与原中缀相同，不要抄反。</li>
</ol></div></div>
<p><b>中缀转后缀代码模板（单个字符操作数，接在顺序栈模板上使用；也可用字符数组栈独立编译）</b>：</p>
<div class="code-slot" data-code="c1"></div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>3.3.3 后缀表达式求值：逐步栈变化</h3>
  <div class="prose">
<p><b>直觉</b>：后缀表达式像“先存原料再加工”：从左到右扫，遇到数字就放进栈；遇到运算符就从栈里弹出<b>两个</b>数（先弹出的是<b>右操作数 <code>y</code></b>，后弹出的是<b>左操作数 <code>x</code></b>），计算 <code>x op y</code>，再把结果压回栈。最后栈里剩的一个数就是答案。</p>
<p><b>规则必背</b>：</p>
<ul>
<li>扫描方向：<b>从左到右</b>；</li>
<li>操作数：入栈；</li>
<li>运算符 <code>op</code>：弹出一次得 <code>y</code>（右操作数），再弹出一次得 <code>x</code>（左操作数），计算 $x\ \mathrm{op}\ y$，结果入栈；</li>
<li>减法、除法顺序<b>不能反</b>：<code>8 2 -</code> 是 $8-2=6$，不是 $2-8=-6$；<code>8 2 /</code> 是 $8/2=4$，不是 $2/8=0.25$；</li>
<li>扫描完栈中只剩 1 个数，即表达式的值；若栈空时还要弹数或最终栈不唯一，说明后缀表达式非法。</li>
</ul>
<h4>示例 A：<code>2 3 4 * +</code>（即 $2+3\times4$）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>读入</th><th>动作</th><th>计算</th><th>栈（底→顶）</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>初始化</td><td>—</td><td>空</td></tr>
<tr><td>1</td><td><code>2</code></td><td>操作数入栈</td><td>—</td><td><code>[2]</code></td></tr>
<tr><td>2</td><td><code>3</code></td><td>操作数入栈</td><td>—</td><td><code>[2, 3]</code></td></tr>
<tr><td>3</td><td><code>4</code></td><td>操作数入栈</td><td>—</td><td><code>[2, 3, 4]</code></td></tr>
<tr><td>4</td><td><code>*</code></td><td>弹出 <code>y=4</code>，再弹出 <code>x=3</code>，算 $3\times4=12$，压回</td><td>$3\times4=12$</td><td><code>[2, 12]</code></td></tr>
<tr><td>5</td><td><code>+</code></td><td>弹出 <code>y=12</code>，再弹出 <code>x=2</code>，算 $2+12=14$，压回</td><td>$2+12=14$</td><td><code>[14]</code></td></tr>
<tr><td>结束</td><td>—</td><td>栈顶即答案</td><td>—</td><td>结果 <b>14</b></td></tr>
</tbody></table></div>
<h4>示例 B：<code>5 3 + 8 2 - *</code>（即 $(5+3)\times(8-2)$）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>读入</th><th>动作</th><th>计算</th><th>栈（底→顶）</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>初始化</td><td>—</td><td>空</td></tr>
<tr><td>1</td><td><code>5</code></td><td>操作数入栈</td><td>—</td><td><code>[5]</code></td></tr>
<tr><td>2</td><td><code>3</code></td><td>操作数入栈</td><td>—</td><td><code>[5, 3]</code></td></tr>
<tr><td>3</td><td><code>+</code></td><td>弹出 <code>y=3</code>，<code>x=5</code>，算 $5+3=8$，压回</td><td>$5+3=8$</td><td><code>[8]</code></td></tr>
<tr><td>4</td><td><code>8</code></td><td>操作数入栈</td><td>—</td><td><code>[8, 8]</code></td></tr>
<tr><td>5</td><td><code>2</code></td><td>操作数入栈</td><td>—</td><td><code>[8, 8, 2]</code></td></tr>
<tr><td>6</td><td><code>-</code></td><td>弹出 <code>y=2</code>，<code>x=8</code>，算 $8-2=6$，压回</td><td>$8-2=6$</td><td><code>[8, 6]</code></td></tr>
<tr><td>7</td><td><code>*</code></td><td>弹出 <code>y=6</code>，<code>x=8</code>，算 $8\times6=48$，压回</td><td>$8\times6=48$</td><td><code>[48]</code></td></tr>
<tr><td>结束</td><td>—</td><td>栈顶即答案</td><td>—</td><td>结果 <b>48</b></td></tr>
</tbody></table></div>
<h4>示例 C：<code>6 2 3 * - 4 +</code>（即 $6-2\times3+4$）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>读入</th><th>动作</th><th>计算</th><th>栈（底→顶）</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>初始化</td><td>—</td><td>空</td></tr>
<tr><td>1</td><td><code>6</code></td><td>入栈</td><td>—</td><td><code>[6]</code></td></tr>
<tr><td>2</td><td><code>2</code></td><td>入栈</td><td>—</td><td><code>[6, 2]</code></td></tr>
<tr><td>3</td><td><code>3</code></td><td>入栈</td><td>—</td><td><code>[6, 2, 3]</code></td></tr>
<tr><td>4</td><td><code>*</code></td><td>弹出 <code>y=3</code>，<code>x=2</code>，算 $2\times3=6$，压回</td><td>$2\times3=6$</td><td><code>[6, 6]</code></td></tr>
<tr><td>5</td><td><code>-</code></td><td>弹出 <code>y=6</code>，<code>x=6</code>，算 $6-6=0$，压回</td><td>$6-6=0$</td><td><code>[0]</code></td></tr>
<tr><td>6</td><td><code>4</code></td><td>入栈</td><td>—</td><td><code>[0, 4]</code></td></tr>
<tr><td>7</td><td><code>+</code></td><td>弹出 <code>y=4</code>，<code>x=0</code>，算 $0+4=4$，压回</td><td>$0+4=4$</td><td><code>[4]</code></td></tr>
<tr><td>结束</td><td>—</td><td>栈顶即答案</td><td>—</td><td>结果 <b>4</b></td></tr>
</tbody></table></div>
<p><b>后缀求值代码模板</b>（操作数为一位数字，接在顺序栈 <code>SqStack</code> 模板上使用；也可把 <code>SElemType</code> 改为 <code>int</code> 的独立数组栈）：</p>
<div class="code-slot" data-code="c2"></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li>减法/除法弹出顺序：<b>先弹出的是右操作数 <code>y</code>，后弹出的是左操作数 <code>x</code></b>，计算 <code>x op y</code>；写反会得到相反数/倒数。</li>
<li>操作数多于一位（如 <code>12 3 +</code>）时需按空格或连续数字拼成整数再入栈；上面代码模板为简化只处理单个数字字符，考试手算题一般给单个数字或字母，若给多位数按空格切分。</li>
<li>除法注意 C 语言整数除法截断；表达式非法（栈空仍弹、结束栈内多于 1 个元素）需判错。</li>
</ol></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>3.3.4 中缀转前缀（波兰式）：从右往左扫描</h3>
  <div class="prose">
<p><b>直觉</b>：中缀转前缀是把中缀转后缀“左右镜像”过来：<b>从右向左</b>扫描中缀表达式，使用一个栈；遇到操作数就输出（记入输出序列），遇到运算符按规则弹栈入栈，最后把输出的序列<b>整体倒序</b>得到前缀表达式。</p>
<p><b>与转后缀的对比（务必区分）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>对比项</th><th>中缀转后缀</th><th>中缀转前缀</th></tr></thead><tbody>
<tr><td>扫描方向</td><td><b>从左到右</b></td><td><b>从右到左</b></td></tr>
<tr><td>括号角色互换</td><td><code>(</code> 入栈，<code>)</code> 弹到 <code>(</code></td><td><code>)</code> 入栈，<code>(</code> 弹到 <code>)</code></td></tr>
<tr><td>运算符弹栈条件</td><td>栈顶优先级 <b>$\ge$</b> 当前优先级就弹（左结合）</td><td>栈顶优先级 <b>严格 $&gt;$</b> 当前优先级才弹（这样同优先级保持原左结合顺序，不能写 $\ge$）</td></tr>
<tr><td>输出处理</td><td>直接输出即后缀</td><td>扫描时依次记下的输出序列最后要<b>逆序</b>才是前缀</td></tr>
</tbody></table></div>
<p><b>详细示例</b>：<code>a + b * c + (d * e + f) * g</code> → 前缀 <code>++a*bc*+*defg</code>【考频：★★★★☆】</p>
<p>从右往左扫描的顺序为：<code>g, *, ), f, +, e, *, d, (, +, c, *, b, +, a</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>读入（从右往左）</th><th>判断与动作</th><th>栈（底→顶）</th><th>输出序列（按扫描记录，最后需倒序）</th></tr></thead><tbody>
<tr><td>0</td><td>—</td><td>初始化</td><td>空</td><td>空</td></tr>
<tr><td>1</td><td><code>g</code></td><td>操作数输出</td><td>空</td><td><code>g</code></td></tr>
<tr><td>2</td><td><code>*</code></td><td>栈空，<code>*</code> 入栈</td><td><code>*</code></td><td><code>g</code></td></tr>
<tr><td>3</td><td><code>)</code></td><td>右括号入栈</td><td><code>* )</code></td><td><code>g</code></td></tr>
<tr><td>4</td><td><code>f</code></td><td>操作数输出</td><td><code>* )</code></td><td><code>gf</code></td></tr>
<tr><td>5</td><td><code>+</code></td><td>栈顶 <code>)</code> 阻挡，不弹；<code>+</code> 入栈</td><td><code>* ) +</code></td><td><code>gf</code></td></tr>
<tr><td>6</td><td><code>e</code></td><td>操作数输出</td><td><code>* ) +</code></td><td><code>gfe</code></td></tr>
<tr><td>7</td><td><code>*</code></td><td>栈顶 <code>+</code>(1) 不 $&gt;$ <code>*</code>(2)，不弹；<code>*</code> 入栈</td><td><code>* ) + *</code></td><td><code>gfe</code></td></tr>
<tr><td>8</td><td><code>d</code></td><td>操作数输出</td><td><code>* ) + *</code></td><td><code>gfed</code></td></tr>
<tr><td>9</td><td><code>(</code></td><td>弹出直到 <code>)</code>：弹 <code>*</code> 输出、弹 <code>+</code> 输出；弹出 <code>)</code> 丢弃</td><td><code>*</code></td><td><code>gfed*+</code></td></tr>
<tr><td>10</td><td><code>+</code></td><td>栈顶 <code>*</code>(2) $&gt;$ <code>+</code>(1) → 弹 <code>*</code> 输出；栈空，<code>+</code> 入栈</td><td><code>+</code></td><td><code>gfed*+*</code></td></tr>
<tr><td>11</td><td><code>c</code></td><td>操作数输出</td><td><code>+</code></td><td><code>gfed*+*c</code></td></tr>
<tr><td>12</td><td><code>*</code></td><td>栈顶 <code>+</code>(1) 不 $&gt;$ <code>*</code>(2)，不弹；<code>*</code> 入栈</td><td><code>+ *</code></td><td><code>gfed*+*c</code></td></tr>
<tr><td>13</td><td><code>b</code></td><td>操作数输出</td><td><code>+ *</code></td><td><code>gfed*+*cb</code></td></tr>
<tr><td>14</td><td><code>+</code></td><td>栈顶 <code>*</code>(2) $&gt;$ <code>+</code>(1) → 弹 <code>*</code> 输出；栈顶 <code>+</code>(1) 不严格大于 <code>+</code>(1)，停止；<code>+</code> 入栈</td><td><code>+ +</code></td><td><code>gfed*+*cb*</code></td></tr>
<tr><td>15</td><td><code>a</code></td><td>操作数输出</td><td><code>+ +</code></td><td><code>gfed*+*cb*a</code></td></tr>
<tr><td>16</td><td>结束</td><td>依次弹出栈顶 <code>+</code>、<code>+</code></td><td>空</td><td><code>gfed*+*cb*a++</code></td></tr>
<tr><td>17</td><td>倒序</td><td>将步骤 16 输出串整体反转</td><td>—</td><td><b><code>++a*bc*+*defg</code></b></td></tr>
</tbody></table></div>
<p><b>快速验证其他例子</b>：</p>
<ul>
<li><code>a + b * c - d / e</code> → 前缀 <b><code>-+a*bc/de</code></b>（按前缀求值：<code>- ( + a (* b c) ) ( / d e )</code> 与原式等价）；</li>
<li><code>(a + b) * c / (d - e)</code> → 前缀 <b><code>/*+abc-de</code></b>；</li>
<li><code>a - b - c</code> → 前缀 <b><code>--abc</code></b>（注意同级运算符在从右往左扫描时<b>不能弹等优先级</b>，否则会错成 <code>-a-bc</code> 即 $a-(b-c)$，经典易错题！）。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li><b>转前缀时运算符弹栈条件是严格大于 <code>&gt;</code>，不是 <code>&gt;=</code></b>！因为扫描方向反了，中缀左结合的同级运算符在从右往左时不能被弹出，否则结合顺序反掉（<code>a-b-c</code> 正确前缀 <code>--abc</code>，误用 <code>&gt;=</code> 会得到 <code>-a-bc</code> 错）。</li>
<li>从右往左扫描时括号角色互换：先遇到 <code>)</code> 入栈，遇到 <code>(</code> 弹出直到 <code>)</code> 并丢弃 <code>)</code>。</li>
<li>最后一定要把输出序列<b>倒序</b>才是前缀；不倒序得到的是类似后缀的中间结果，不是前缀表达式。</li>
<li>有些教材写“原式逆序、交换左右括号、按后缀规则转、再逆序”，注意其中“按后缀规则”在逆序串上同样要处理同级结合性（等价于上面严格 <code>&gt;</code>），用本讲义“从右往左直接扫描”更不容易错。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s3-6 本章题眼对照与易错坑总汇总 ==================== */
  "s3-6": {
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>3.4 第 3 章题眼对照表（全章汇总）</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>看到题眼关键词</th><th>秒选/秒答</th></tr></thead><tbody>
<tr><td>先进后出 / 后进先出 / 只在一端插入删除</td><td><b>栈</b>（操作受限的线性表）</td></tr>
<tr><td>先进先出 / 队尾插入队头删除 / 排队</td><td><b>队列</b>（操作受限的线性表）</td></tr>
<tr><td>表示括号嵌套匹配 / 多种括号配对</td><td><b>栈</b>（左括入栈，右括配栈顶）</td></tr>
<tr><td>函数递归调用 / 阶乘 / 汉诺塔 / 回溯 / DFS 迷宫</td><td><b>栈</b>（系统递归工作栈 / 显式栈）</td></tr>
<tr><td>表达式求值 / 中缀转后缀或前缀 / 后缀求值</td><td><b>栈</b>（运算符栈或操作数栈）</td></tr>
<tr><td>数制转换（十进制转二进制/八进制，倒序取余）</td><td><b>栈</b>（余数依次入栈再弹出）</td></tr>
<tr><td>缓冲区 / 打印机缓冲 / 消息队列 / 医院排队 / 舞伴配对 / 汽车加油站</td><td><b>队列</b></td></tr>
<tr><td>图的 BFS、树的层序遍历、杨辉三角形逐行输出</td><td><b>队列</b></td></tr>
<tr><td>顺序栈 <code>top=-1</code> 写法</td><td>空 <code>top==-1</code>，满 <code>top==MAXSIZE-1</code>，入 <code>data[++top]=e</code>，出 <code>e=data[top--]</code></td></tr>
<tr><td>顺序栈 <code>top=0</code> 写法</td><td>空 <code>top==0</code>，满 <code>top==MAXSIZE</code>，入 <code>data[top++]=e</code>，出 <code>e=data[--top]</code></td></tr>
<tr><td>链栈</td><td>不带头结点，栈顶指针就是头指针，空 <code>S==NULL</code>，入栈 <code>p-&gt;next=S; S=p;</code></td></tr>
<tr><td>出栈序列合法性</td><td>模拟栈法：栈顶等于期望则弹出，否则继续入栈直到出现；全入完仍不满足则非法</td></tr>
<tr><td>$n$ 个元素合法出栈序列总数</td><td>卡特兰数 $C_n=\frac{1}{n+1}\binom{2n}{n}$：$C_3=5,C_4=14,C_5=42$</td></tr>
<tr><td>循环队列（牺牲单元法）判空</td><td><code>front == rear</code></td></tr>
<tr><td>循环队列（牺牲单元法）判满</td><td><code>(rear + 1) % MaxSize == front</code></td></tr>
<tr><td>循环队列长度</td><td><code>(rear - front + MaxSize) % MaxSize</code></td></tr>
<tr><td>循环队列方案 2 / 方案 3</td><td><code>size==0</code> / <code>size==MaxSize</code>；<code>front==rear&amp;&amp;tag==0</code> / <code>&amp;&amp;tag==1</code></td></tr>
<tr><td>链队列判空</td><td><code>front == rear</code>（都指向头结点）</td></tr>
<tr><td>链队列出队删最后一个结点</td><td>必须 <code>Q.rear = Q.front;</code> 否则 rear 悬空</td></tr>
<tr><td>中缀转后缀</td><td>左→右扫；操作数输出；<code>(</code>入栈<code>)</code>弹到<code>(</code>；运算符栈顶优先级 <b>$\ge$</b> 当前弹出再入栈</td></tr>
<tr><td>中缀转前缀</td><td>右→左扫；<code>)</code>入栈<code>(</code>弹到<code>)</code>；运算符栈顶优先级 <b>$&gt;$</b> 当前才弹出，输出最后倒序</td></tr>
<tr><td>后缀求值</td><td>左→右扫；操作数入栈；运算符先弹 <code>y</code> 再弹 <code>x</code>，算 <code>x op y</code> 压回</td></tr>
<tr><td>共享栈满条件（top 指向真实栈顶版）</td><td><code>top[0] + 1 == top[1]</code>；栈0 向右长，栈1 向左长</td></tr>
<tr><td>栈/队列逻辑结构</td><td>都是<b>线性结构</b>，都是操作受限的线性表</td></tr>
<tr><td>递归算法空间复杂度</td><td>等于递归调用栈深度（阶乘 $O(n)$、Hanoi $O(n)$）</td></tr>
<tr><td>Hanoi 移动次数与复杂度</td><td>$T(n)=2T(n-1)+1=2^n-1$，时间 $O(2^n)$，空间 $O(n)$</td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>3.5 第 3 章易错坑总汇总</h3>
  <div class="prose">
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑 1（top 两套写法混用）</b>：<code>top=-1</code> 配 <code>++top</code> 入栈、<code>top--</code> 出栈、空 <code>-1</code>、满 <code>MAXSIZE-1</code>；<code>top=0</code> 配 <code>top++</code> 入栈、<code>--top</code> 出栈、空 <code>0</code>、满 <code>MAXSIZE</code>。两套绝不能交叉。 <b>⚠️ 易错坑 2（链栈/链队列空条件与尾指针）</b>：链栈不带头结点空为 <code>S==NULL</code>；链队列带头结点空为 <code>front==rear</code>；链队列删除最后一个结点必须 <code>rear=front</code>。 <b>⚠️ 易错坑 3（循环队列公式）</b>：判空 <code>front==rear</code>；判满 <code>(rear+1)%M==front</code>；长度 <code>(rear-front+M)%M</code>；牺牲单元法实际容量 <code>M-1</code>；方案 3 用 <code>tag</code> 时满队列长度为 <code>M</code> 不能套长度公式得 0。 <b>⚠️ 易错坑 4（卡特兰数）</b>：$C_n=\frac{1}{n+1}\binom{2n}{n}$，$C_4=14$；有限制首元素（如 d 开头有 4 种）要按模拟法数，不能直接套 $C_n$。 <b>⚠️ 易错坑 5（表达式转换与求值）</b>：转后缀同级弹出用 <code>&gt;=</code>；转前缀从右到左且同级只弹 <code>&gt;</code>，最后输出要倒序；后缀求值先弹 <code>y</code> 后弹 <code>x</code>，算 <code>x op y</code>。 <b>⚠️ 易错坑 6（递归）</b>：递归空间看调用栈深度；Hanoi 时间 $O(2^n)$、空间 $O(n)$，总步数 $2^n-1$；阶乘递归 $O(n)$ 时间、$O(n)$ 空间（非 $O(1)$）。 <b>⚠️ 易错坑 7（共享栈）</b>：共享栈两个栈从数组两端向中间长，满条件为两栈顶相邻，栈 1 入栈是 <code>--top[1]</code>、出栈是 <code>top[1]++</code>，方向别写反。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s3-7 考前 3 分钟速记与自测 ==================== */
  "s3-7": {
    codes: {
      c1: { name: "dequeue.c", src: String.raw`Status DeQueue(LinkQueue &Q, QElemType &e) {
    if (Q.front == Q.rear) return ERROR;
    QNode *p = Q.front->next;
    e = p->data;
    Q.front->next = p->next;
    if (______________) {          // 填空①
        Q.rear = Q.front;
    }
    delete p;
    return OK;
}` }
    },
    html: String.raw`<section class="mod" data-k="ref">
  <h3 class="mt"><i>🎯</i>3.6 🎯 考前 3 分钟速记</h3>
  <div class="prose">
<ol>
<li>栈：<b>后进先出 LIFO</b>，只在<b>栈顶</b>插删；队列：<b>先进先出 FIFO</b>，<b>队尾入、队头出</b>；两者都是<b>操作受限的线性表</b>，逻辑结构线性。</li>
<li>顺序栈写法 A（<code>top=-1</code>）：空 <code>top==-1</code>，满 <code>top==MAXSIZE-1</code>，入 <code>data[++top]=e</code>，出 <code>e=data[top--]</code>，栈顶 <code>data[top]</code>，长 <code>top+1</code>。</li>
<li>顺序栈写法 B（<code>top=0</code>）：空 <code>top==0</code>，满 <code>top==MAXSIZE</code>，入 <code>data[top++]=e</code>，出 <code>e=data[--top]</code>，栈顶 <code>data[top-1]</code>，长 <code>top</code>。</li>
<li>链栈不带头结点：空 <code>S==NULL</code>，入栈 <code>p-&gt;next=S; S=p;</code>，出栈 <code>e=S-&gt;data; p=S; S=S-&gt;next; delete p;</code>，各操作 $O(1)$（求长 $O(n)$）。</li>
<li>出栈序列合法性用模拟栈；$n$ 个元素合法出栈序列数 = 卡特兰数 $C_n=\frac{1}{n+1}\binom{2n}{n}$（$C_3=5,C_4=14,C_5=42$）；真题 1,2,3,4→1,3,4,2 操作串 <b><code>SXSSXSXX</code></b>；a,b,c,d,e 以 d 开头有 <b>4</b> 种。</li>
<li>括号匹配：左括入栈，右括看栈顶是否同类，不匹配立即失败，结束栈必须为空。</li>
<li>递归与栈：后调用先返回；空间 = 递归深度；<code>Fact(n)</code> 时间/空间 $O(n)$；<code>Hanoi(n)</code> 时间 $O(2^n)$、空间 $O(n)$、步数 $2^n-1$。</li>
<li>共享栈：两栈从数组两端向中间长，满条件 <code>top[0]+1==top[1]</code>（top 指真实栈顶）。</li>
<li>循环队列（牺牲一单元法，<code>rear</code> 指队尾下一个空位）：空 <code>front==rear</code>，满 <code>(rear+1)%M==front</code>，长 <code>(rear-front+M)%M</code>，容量 <code>M-1</code>；入队先写后移 <code>rear=(rear+1)%M</code>，出队先取后移 <code>front=(front+1)%M</code>。</li>
<li>循环队列另两方案：增设 <code>size</code>（空 <code>size==0</code>，满 <code>size==M</code>，长度 <code>size</code>）；增设 <code>tag</code>（空 <code>front==rear&amp;&amp;tag==0</code>，满 <code>&amp;&amp;tag==1</code>，入队 tag=1、出队 tag=0）。</li>
<li>链队列：带头结点，<code>front</code> 指头结点、<code>rear</code> 指队尾结点；空 <code>front==rear</code>；出队删 <code>front-&gt;next</code>，<b>若删的是最后一个结点要 <code>rear=front</code></b>。</li>
<li>中缀转后缀：左→右；操作数直接输出；<code>(</code>入栈、<code>)</code>弹到<code>(</code>；运算符栈顶优先级 $\ge$ 当前就弹，再入栈；结束弹空。示例 <code>a+b*c+(d*e+f)*g</code> → <code>abc*+de*f+g*+</code>。</li>
<li>中缀转前缀：右→左；<code>)</code>入栈、<code>(</code>弹到<code>)</code>；栈顶优先级 <b>$&gt;$</b> 当前才弹，最后输出<b>倒序</b>；示例 <code>a+b*c+(d*e+f)*g</code> → <code>++a*bc*+*defg</code>。</li>
<li>后缀求值：左→右；数字入栈；运算符先弹 <code>y</code> 后弹 <code>x</code>，算 <code>x op y</code> 压回，最终栈顶为值。</li>
</ol>
  </div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🧪</i>3.7 🧪 自测题（8 题，附答案与简解）</h3>
  <details class="ex"><summary>第 1 题（判断/填空） ｜ 判断对错并说明理由：</summary>
  <div class="ex-body">
<p>（1）栈是操作受限的线性表，只允许在栈顶进行插入和删除。（ ） （2）链栈一般不带头结点，空栈条件是 <code>S-&gt;next == NULL</code>。（ ） （3）循环队列（牺牲一个存储单元法）中，数组容量为 <code>MaxSize</code>，队列最多能存放 <code>MaxSize</code> 个元素。（ ） （4）共享栈（<code>top[0]</code> 初值 -1、<code>top[1]</code> 初值 MAXSIZE，均指向真实栈顶）的满条件是 <code>top[0] + 1 == top[1]</code>。（ ）</p>
<p><b>参考答案与解析：</b></p><p>（1）<b>对</b>。栈只允许在栈顶插入和删除，栈底固定。 （2）<b>错</b>。链栈不带头结点时指针 <code>S</code> 直接指向栈顶结点，空栈是 <code>S == NULL</code>，不是 <code>S-&gt;next == NULL</code>。 （3）<b>错</b>。牺牲一个单元区分空/满，最多存 <code>MaxSize - 1</code> 个元素。 （4）<b>对</b>。栈 0 占 <code>0..top[0]</code>、栈 1 占 <code>top[1]..MAXSIZE-1</code>，当 <code>top[0]+1 == top[1]</code> 时中间没有空位，全部占满。</p>
  </div>
</details>
<details class="ex"><summary>第 2 题（填空/简答） ｜ 元素 <code>1,2,3,4</code> 依次入栈（中间可出栈），要得到出栈序列 <code>1,3,4,2</code>，写出用 <code>S</code> 表示入栈、<code>X</code> 表示出栈的操作串；并判断 <code>4,3,5,6,1,2</code> 能否由 <code>1..6</code> 依次入栈得到，说明理由。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>操作串 <b><code>SXSSXSXX</code></b>：S 入 1，X 出 1；S 入 2，S 入 3，X 出 3；S 入 4，X 出 4；X 出 2 → 1,3,4,2 ✓。 <code>435612</code> <b>不能</b>实现：入栈 1,2,3,4 后出 4、出 3；再入 5 出 5、入 6 出 6，此时栈中从顶到底是 <code>2,1</code>，只能先出 2 再出 1，不可能先出 1 再出 2。</p>
  </div>
</details>
<details class="ex"><summary>第 3 题（计算） ｜ （1）4 个元素依次入栈，共有多少种不同的合法出栈序列？</summary>
  <div class="ex-body">
<p>（2）元素 <code>a,b,c,d,e</code> 依次入栈，出栈序列以 <code>d</code> 开头的有多少种？请列举或说明计数过程。</p>
<p><b>参考答案与解析：</b></p><p>（1）$C_4=\frac{1}{4+1}\binom{2\times4}{4}=\frac{1}{5}\times70=14$ 种。 （2）<b>4 种</b>。d 要第一个出，必须先入栈 a,b,c,d（e 不能入，否则挡住 d），d 出栈后栈中自顶向下为 c,b,a，e 可在剩余 4 个输出位置中的任意一个出栈：<code>d e c b a</code>、<code>d c e b a</code>、<code>d c b e a</code>、<code>d c b a e</code>，共 4 种。</p>
  </div>
</details>
<details class="ex"><summary>第 4 题（计算） ｜ 循环队列采用“牺牲一个存储单元”方案，数组容量 <code>MaxSize = 50</code>（下标 0..49），约定 <code>front</code> 指向队头元素、<code>rear</code> 指向队尾元素的下一个空位。当前 <code>front = 30</code>，<code>rear = 10</code>：</summary>
  <div class="ex-body">
<p>（1）队列长度是多少？ （2）还能再入队多少个元素而不溢出？ （3）此时判满条件 <code>(rear+1)%50 == front</code> 是否成立？请计算验证。</p>
<p><b>参考答案与解析：</b></p><p>（1）长度 $=(rear-front+MaxSize)\%MaxSize=(10-30+50)\%50=30\%50=30$。 （2）最大容量 $MaxSize-1=49$，已有 30 个，还能入队 $49-30=19$ 个。 （3）$(rear+1)\%50=(10+1)\%50=11$，$front=30$，$11\ne30$，不满；当再入队 19 个后 rear 变为 <code>(10+19)%50=29</code>，$(29+1)%50=30==front$ 满。</p>
  </div>
</details>
<details class="ex"><summary>第 5 题（手算） ｜ 将中缀表达式 <code>a*(b+c*d)-e/f</code> 转换为后缀表达式和前缀表达式（写出关键栈变化即可），并求后缀表达式在 <code>a=2,b=3,c=4,d=5,e=8,f=2</code> 时的值。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>后缀：<b><code>abcd*+*ef/-</code></b>（栈变化关键：<code>a</code> 输出；<code>*</code>入栈；<code>(</code>入栈；<code>b</code>输出；<code>+</code>入栈；<code>c</code>输出；<code>*</code>入栈；<code>d</code>输出；<code>)</code>弹 <code>*</code>、<code>+</code> 输出得 <code>bcd*+</code>；弹 <code>(</code>；外层 <code>a*(...)</code> 中 <code>*</code> 遇到结束弹出等得 <code>abcd*+*</code>；<code>-</code>入栈；<code>e</code>输出；<code>/</code>入栈；<code>f</code>输出；结束弹 <code>/</code>、<code>-</code> 得 <code>abcd*+*ef/-</code>）。 前缀：<b><code>-*a+b*cd/ef</code></b>（右→左扫描：<code>f</code>、<code>/</code>、<code>e</code>、<code>-</code>、<code>)</code>不存在；按规则得结果倒序验证：<code>- ( * a ( + b (* c d) ) ) ( / e f )</code>，与原式 <code>a*(b+c*d)-e/f</code> 等价）。 代入求值：$b+c*d=3+4\times5=23$；$a\times(...)=2\times23=46$；$e/f=8/2=4$；$46-4=42$。用后缀逐步验证：<code>a b c d * + * e f / -</code> = <code>2 3 4 5 * + * 8 2 / -</code> = <code>2 (3+20) * - 4</code> = 46-4=42 ✓。</p>
  </div>
</details>
<details class="ex"><summary>第 6 题（手算） ｜ 用后缀表达式求值法计算 <code>6 2 3 * - 4 +</code>，填写每一步栈状态并给出结果；若把表达式改成 <code>6 2 3 * - 4 /</code>，结果是多少？</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>逐步栈状态：<code>6</code>→<code>[6]</code>；<code>2</code>→<code>[6,2]</code>；<code>3</code>→<code>[6,2,3]</code>；<code>*</code> 弹出 3、2 算 $2\times3=6$→<code>[6,6]</code>；<code>-</code> 弹出 6、6 算 $6-6=0$→<code>[0]</code>；<code>4</code>→<code>[0,4]</code>；<code>+</code> 弹出 4、0 算 $0+4=4$→<code>[4]</code>，结果 <b>4</b>。 改为最后一个运算符 <code>/</code>：<code>6-2*3=0</code>，然后 <code>0 4 /</code> 计算 $0/4=0$，结果 <b>0</b>。</p>
  </div>
</details>
<details class="ex"><summary>第 7 题（代码填空/简答） ｜ 链队列（带头结点）出队操作：</summary>
  <div class="ex-body">
<div class="code-slot" data-code="c1"></div>
<p>（1）补全填空①；（2）为什么这里必须加这个判断？如果不写会怎样？</p>
<p><b>参考答案与解析：</b></p><p>（1）<code>Q.rear == p</code>。 （2）因为出队删除的是队尾结点（队列原来只剩这一个数据结点）时，<code>rear</code> 正指向 <code>p</code>；如果不把 <code>rear</code> 改回 <code>Q.front</code>（头结点），<code>p</code> 被 <code>delete</code> 后 <code>rear</code> 就成为悬空指针，队列虽空但 <code>rear</code> 指向已释放内存，下次入队执行 <code>Q.rear-&gt;next = p</code> 会访问已释放内存/崩溃，且 <code>front == rear</code> 也不再成立（判空错误）。</p>
  </div>
</details>
<details class="ex"><summary>第 8 题（综合） ｜ （1）判断括号串 <code>{[()]}</code>、<code>[(])</code>、<code>(()</code> 是否匹配，并用栈状态说明；（2）Hanoi 塔 <code>n=3</code> 时共需移动多少次？写出递推式与时间复杂度、空间复杂度；（3）将十进制数 13 转换为二进制，说明栈在其中的作用。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>（1）<code>{[()]}</code> 匹配：<code>{</code>入栈→<code>{</code>；<code>[</code>入栈→<code>{[</code>；<code>(</code>入栈→<code>{[( </code>；<code>)</code>与栈顶 <code>(</code> 匹配弹出→<code>{[</code>；<code>]</code>与 <code>[</code> 匹配弹出→<code>{</code>；<code>}</code>与 <code>{</code> 匹配弹出→空，结束栈空成功。 <code>[(])</code> 不匹配：<code>[</code>入栈、<code>(</code>入栈，读 <code>]</code> 时栈顶是 <code>(</code> 类型不符失败。 <code>(()</code> 不匹配：<code>(</code> <code>(</code> 入栈，<code>)</code> 弹出栈顶后还剩一个 <code>(</code>，扫描结束栈非空失败。 （2）$T(n)=2T(n-1)+1,T(1)=1\Rightarrow T(n)=2^n-1$；$n=3$ 时 $2^3-1=7$ 次；时间复杂度 $O(2^n)$，空间复杂度 $O(n)$（递归栈深度 $n$）。 （3）$13\div2=6$ 余 $1$；$6\div2=3$ 余 $0$；$3\div2=1$ 余 $1$；$1\div2=0$ 余 $1$。余数依次入栈为 $1,0,1,1$（栈顶是最后一个余数 1），再依次出栈得到 <b><code>1101</code></b>，即 $(13)_{10}=(1101)_2$。栈的作用是<b>把先算出的低位余数压底、后算出的高位余数放顶，出栈时正好高位先出</b>，实现“倒序取余”。</p>
  </div>
</details>
</section>`
  }
});
