/* ============================================================
   data/ch0.js — 第 0 章 C 语言速通（指针、结构体与动态内存）
   由 scripts/ds-build/build-chapters.py 自动生成，请勿手改
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {
  /* ==================== s0-1 变量、数组与函数基础 ==================== */
  "s0-1": {
    codes: {
      c1: { name: "s0_1_code1.c", src: String.raw`#include <stdio.h>      // 引入标准输入输出库：printf/scanf 需要它

int main(void) {        // 主函数：程序从 main 开始执行，返回 int
    int a = 10;         // 定义一个整型变量 a，里面放 10
    int b = 3;          // 定义一个整型变量 b，里面放 3
    printf("%d + %d = %d\n", a, b, a + b); // %d 是整数占位符
    return 0;           // 返回 0 表示程序正常结束
}` },
      c2: { name: "s0_1_code2.c", src: String.raw`int n = 5, sum = 0;

for (int i = 1; i <= n; i++) {   // i 从 1 数到 n，共循环 n 次
    sum = sum + i;               // 累加
}

int i = 1;
while (i <= n) {                 // 条件成立就继续，共循环 n 次
    sum += i;
    i++;                         // 千万别忘更新循环变量，否则死循环
}` },
      c3: { name: "s0_1_code3.c", src: String.raw`#include <stdio.h>

int main(void) {
    int a[5] = {10, 20, 30, 40, 50}; // 定义 5 个 int 的数组并初始化
    for (int i = 0; i < 5; i++) {    // 合法下标：0 ~ 4
        printf("a[%d] = %d\n", i, a[i]);
    }
    // a[5] = 100;                   // 错误！越界访问，结果不可预料
    return 0;
}` },
      c4: { name: "add.c", src: String.raw`#include <stdio.h>

int add(int x, int y) {   // 形参 x、y：函数内部的局部变量
    return x + y;         // 返回和
}

int main(void) {
    int s = add(3, 5);    // 实参 3、5：调用时把值复制给 x、y
    printf("%d\n", s);    // 输出 8
    return 0;
}` }
    },
    html: "<section class=\"mod\" data-k=\"freq\">\n  <h3 class=\"mt\"><i>🔥</i>第 0 章 考频雷达与本章导读</h3>\n  <div class=\"prose\">\n<div class=\"formula\"><p><b>本章定位</b>：给完全没学过 C 的同学补上数据结构课的“最小 C 语言工具箱”。课后代码题、链表题、栈/队列题，90% 用到的语法都在这一章：<b>变量与数组、函数传参、指针、结构体、动态内存、<code>typedef</code> 约定</b>。 <b>编译说明</b>：教材和课件里的顺序表、链表、栈、队列代码大量使用 <code>LinkList &amp;L</code> 这种 <b>C++ 引用</b> 写法（严蔚敏版“类 C 语言”风格），因此请把代码保存为 <code>.cpp</code> 文件，用 <code>g++ -o test test.cpp</code> 编译；如果只用纯 C 编译器（<code>.c</code> + <code>gcc</code>），把 <code>&amp;L</code> 改成 <code>*L</code> 即可，见 0.6 节。为遵守文档规范，本文代码块统一标注为 ```c。</p></div>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>0.1.1 一个能跑的最小程序</h3>\n  <div class=\"prose\">\n<p><b>直觉</b>：写程序就像给计算机写“菜谱”——先告诉它要准备哪些“食材”（变量），再按顺序写“步骤”（语句），最后把结果端出去（输出）。</p>\n<div class=\"code-slot\" data-code=\"c1\"></div>\n<p>编译运行：</p>\n<pre class=\"diagram\" style=\"overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0\">g++ -o demo demo.cpp     // Windows 下生成 demo.exe\ndemo                     // 运行，输出：10 + 3 = 13</pre>\n<p><b>常用数据类型</b>（数据结构里最常见的是前三个）：</p>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>类型</th><th>含义</th><th>例子</th><th>常见用途</th></tr></thead><tbody>\n<tr><td><code>int</code></td><td>整数</td><td><code>int n = 5;</code></td><td>下标、计数器、元素值</td></tr>\n<tr><td><code>float</code> / <code>double</code></td><td>实数</td><td><code>double x = 3.14;</code></td><td>多项式系数</td></tr>\n<tr><td><code>char</code></td><td>单个字符</td><td><code>char c = &#x27;A&#x27;;</code></td><td>括号、运算符、字符串字符</td></tr>\n<tr><td><code>void</code></td><td>无类型</td><td><code>void swap(...)</code></td><td>无返回值 / 通用指针</td></tr>\n</tbody></table></div>\n<div class=\"formula\"><p><b>提示</b>：C 语言里 <code>5 / 2</code> 的结果是 <code>2</code>（整数除法，小数部分直接丢掉）；要得到 <code>2.5</code>，至少有一个操作数写成 <code>5.0 / 2</code>。这是后面算“平均移动次数”时写公式容易忽略的小坑。</p></div>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>0.1.2 分支与循环</h3>\n  <div class=\"prose\">\n<p><b>直觉</b>：<code>if</code> 是“岔路口”，<code>for/while</code> 是“绕圈跑”。数据结构里几乎所有操作都靠循环遍历。</p>\n<div class=\"code-slot\" data-code=\"c2\"></div>\n<p><b>必记</b>：</p>\n<ul>\n<li><code>for (int i = 0; i &lt; n; i++)</code> 循环次数是 <b>n 次</b>（i 取值 0,1,...,n-1）；</li>\n<li><code>for (int i = 1; i &lt;= n; i++)</code> 循环次数也是 <b>n 次</b>（i 取值 1,2,...,n）；</li>\n<li>循环条件写成 <code>i &lt; n</code> 还是 <code>i &lt;= n</code>，差一次，数组下标越界往往就出在这里。</li>\n</ul>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>0.1.3 数组：一排连续编号的格子</h3>\n  <div class=\"prose\">\n<p><b>直觉</b>：数组就像教学楼里<b>连在一起的一排信箱</b>：信箱大小完全相同、排在一起，用编号 <code>a[0]</code>、<code>a[1]</code> 就能直接找到。</p>\n<div class=\"code-slot\" data-code=\"c3\"></div>\n<div class=\"tb-wrap\"><table class=\"tb\"><thead><tr><th>关键点</th><th>说明</th></tr></thead><tbody>\n<tr><td>下标从 0 开始</td><td>长度为 <code>n</code> 的数组，合法下标是 <code>0</code> 到 <code>n-1</code></td></tr>\n<tr><td>连续存储</td><td><code>a[0]</code> 与 <code>a[1]</code> 在内存里紧挨着，所以能用 <code>a[0]</code> 的地址 + 偏移量算出 <code>a[i]</code> 的地址</td></tr>\n<tr><td>数组名不是变量</td><td>数组名 <code>a</code> 在大多数表达式里会变成“首元素地址 <code>&amp;a[0]</code>”，不能写 <code>a = ...</code></td></tr>\n<tr><td>教材里的第 i 个元素</td><td>数据结构教材习惯把线性表元素编号为 <code>a_1...a_n</code>（从 1 开始），但存进 C 数组时是 <code>a[0]...a[n-1]</code>，<b>第 i 个元素对应 <code>a[i-1]</code></b></td></tr>\n</tbody></table></div>\n<div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><b>⚠️ 易错坑</b>：顺序表插入/删除代码里，教材说“第 i 个元素”时 i 从 1 开始；但 C 数组下标从 0 开始。插入位置 <code>i</code> 合法范围 <code>1 ≤ i ≤ length+1</code>，对应数组下标 <code>i-1</code>；删除位置 <code>i</code> 合法范围 <code>1 ≤ i ≤ length</code>，对应下标 <code>i-1</code>。这一对“错位”是代码题最常见的扣分点。</div></div></div></div>\n  </div>\n</section>\n\n<section class=\"mod\" data-k=\"concept\">\n  <h3 class=\"mt\"><i>📐</i>0.1.4 函数：把一段操作打包</h3>\n  <div class=\"prose\">\n<p><b>直觉</b>：函数就是一个“加工机器”：放进去原料（实参），经过内部加工，吐出结果（返回值）或把原料改掉（通过指针/引用）。</p>\n<div class=\"code-slot\" data-code=\"c4\"></div>\n<ul>\n<li><b>形参</b>：函数定义括号里的变量，只在函数内部有效；</li>\n<li><b>实参</b>：调用函数时真正传进去的值/变量；</li>\n<li><b>返回值</b>：<code>return</code> 后面的结果；<code>void</code> 表示不返回。</li>\n</ul>\n<div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><div class=\"pit\"><span class=\"em\">⚠️</span><div class=\"tx\"><b>⚠️ 易错坑</b>：函数里定义的局部变量（包括形参）在函数返回后就被销毁。<b>想通过函数修改外面的变量，必须传地址（指针）或引用，不能只传值</b>，见下一节。</div></div></div></div>\n  </div>\n</section>"
  },
  /* ==================== s0-2 函数传参：传值 vs 传指针 vs C++ 引用 ==================== */
  "s0-2": {
    codes: {
      c1: { name: "swap_val.c", src: String.raw`#include <stdio.h>

// ① 传值：a、b 是实参的副本，交换副本不影响 main 里的 x、y
void swap_val(int a, int b) {
    int t = a;
    a = b;
    b = t;
}

// ② 传指针：a、b 保存 x、y 的地址，通过 *a、*b 修改原变量
void swap_ptr(int *a, int *b) {
    int t = *a;    // *a 表示“a 所指地址里的值”
    *a = *b;
    *b = t;
}

// ③ 传引用（C++ 特有）：&a 表示 a 是实参的别名，函数内改 a 就是改实参
void swap_ref(int &a, int &b) {
    int t = a;
    a = b;
    b = t;
}

int main(void) {
    int x = 1, y = 2;

    swap_val(x, y);            // 传值：x=1, y=2（没变）
    printf("传值后:   x=%d, y=%d\n", x, y);

    swap_ptr(&x, &y);          // 传指针：取地址符 & 把 x、y 的地址传进去
    printf("传指针后: x=%d, y=%d\n", x, y);

    swap_ref(x, y);            // 传引用：直接写变量名
    printf("传引用后: x=%d, y=%d\n", x, y);
    return 0;
}` },
      c2: { name: "setfirst.c", src: String.raw`#include <stdio.h>

void setFirst(int a[], int n) { // 这里的 a[] 实际等价于 int *a
    if (n > 0) a[0] = 99;       // 通过地址修改了原数组的第 0 个元素
}

int main(void) {
    int arr[3] = {1, 2, 3};
    setFirst(arr, 3);           // 数组名 arr 等价于 &arr[0]
    printf("%d\n", arr[0]);     // 输出 99
    return 0;
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.2.1 用“交换两个数”一次讲透三种传参</h3>
  <div class="prose">
<p><b>直觉</b>：</p>
<ul>
<li><b>传值</b>：把变量复印一份送进去，函数改的是复印件，原件不动；</li>
<li><b>传指针</b>：把变量的“门牌号”送进去，函数顺着门牌号找到原件并修改；</li>
<li><b>传引用</b>：给变量起个“小名/别名”，操作小名就是操作本人（C++ 特有）。</li>
</ul>
<div class="code-slot" data-code="c1"></div>
<p>输出：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">传值后:   x=1, y=2
传指针后: x=2, y=1
传引用后: x=1, y=2</pre>
<p><b>逐步拆解 <code>swap_ptr(&amp;x, &amp;y)</code></b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th><code>a</code> 里存的是</th><th><code>b</code> 里存的是</th><th><code>x</code></th><th><code>y</code></th><th>说明</th></tr></thead><tbody>
<tr><td>调用前</td><td>—</td><td>—</td><td>1</td><td>2</td><td>原变量</td></tr>
<tr><td>进入函数</td><td><code>&amp;x</code></td><td><code>&amp;y</code></td><td>1</td><td>2</td><td>指针变量 a、b 分别存 x、y 的地址</td></tr>
<tr><td><code>t = *a;</code></td><td><code>&amp;x</code></td><td><code>&amp;y</code></td><td>1</td><td>2</td><td><code>t=1</code></td></tr>
<tr><td><code>*a = *b;</code></td><td><code>&amp;x</code></td><td><code>&amp;y</code></td><td>2</td><td>2</td><td>顺地址改 x</td></tr>
<tr><td><code>*b = t;</code></td><td><code>&amp;x</code></td><td><code>&amp;y</code></td><td>2</td><td>1</td><td>顺地址改 y</td></tr>
</tbody></table></div>
<p><b>三种方式对比总表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>写法</th><th>函数原型示例</th><th>调用写法</th><th>能否修改实参本身</th><th>本质</th><th>数据结构中的例子</th></tr></thead><tbody>
<tr><td>传值</td><td><code>void f(int x)</code></td><td><code>f(a);</code></td><td>不能</td><td>复制一份副本</td><td><code>int ListLength(LinkList L)</code> 只读表长</td></tr>
<tr><td>传指针</td><td><code>void f(int *p)</code></td><td><code>f(&amp;a);</code></td><td>能（通过 <code>*p</code>）</td><td>传地址</td><td>纯 C 写法：<code>void InitList(SqList *L)</code>，调用 <code>InitList(&amp;L)</code></td></tr>
<tr><td>传引用</td><td><code>void f(int &amp;x)</code></td><td><code>f(a);</code></td><td>能（直接改 <code>x</code>）</td><td>给实参起别名</td><td>教材写法：<code>void InitList(SqList &amp;L)</code>，调用 <code>InitList(L)</code></td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.2.2 数组名作参数</h3>
  <div class="prose">
<p><b>直觉</b>：数组太大，传参时不会整份复制，而是只传“首地址”。所以函数里改数组元素，外面的数组也会变。</p>
<div class="code-slot" data-code="c2"></div>
<div class="formula"><p><b>提示</b>：<code>void f(int a[])</code>、<code>void f(int a[10])</code>、<code>void f(int *a)</code> 在形参表里本质相同，都是指针；所以函数内部<b>不能再靠 <code>sizeof(a)</code> 求数组长度</b>，必须额外传一个长度参数 <code>n</code>。</p></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.2.3 常见传参题型速判</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>题眼：函数想做什么</th><th>参数该怎么传</th><th>例子</th></tr></thead><tbody>
<tr><td>只想读值、不改实参</td><td>传值</td><td><code>int GetLength(SqList L)</code></td></tr>
<tr><td>要修改实参变量的值（如交换、求值带回）</td><td>传指针或引用</td><td><code>Status ListDelete(SqList &amp;L, int i, ElemType &amp;e)</code></td></tr>
<tr><td>要修改结构体里的成员，但不换掉结构体本身</td><td>传结构体指针/引用均可</td><td><code>L.length++</code></td></tr>
<tr><td>要<b>给头指针本身重新赋值</b>（初始化、销毁、建表）</td><td>传 <code>LinkList &amp;L</code> 或 <code>LinkList *L</code></td><td><code>void InitList(LinkList &amp;L)</code></td></tr>
<tr><td>只遍历、不修改头指针</td><td>直接传 <code>LinkList L</code></td><td><code>int ListLength(LinkList L)</code></td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：<code>Status ListDelete(SqList &amp;L, int i, ElemType &amp;e)</code> 中，<code>&amp;L</code> 是因为函数要改 <code>L.length</code> 等成员（虽然只传 <code>SqList *L</code> 也能改成员），<code>&amp;e</code> 是因为要把删除的元素“带回”调用者。如果写成 <code>ElemType e</code>（传值），函数里 <code>e = ...</code> 改的是副本，主函数拿不到被删元素。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s0-3 指针：内存的“门牌号” ==================== */
  "s0-3": {
    codes: {
      c1: { name: "s0_3_code1.c", src: String.raw`#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;            // p 保存 x 的地址

    printf("x 的值   = %d\n", x);      // 42
    printf("x 的地址 = %p\n", &x);     // 例如 000000...（每次运行可能不同）
    printf("p 里存的 = %p\n", p);      // 和 &x 相同
    printf("*p 的值  = %d\n", *p);     // 42，顺着地址找到 x

    *p = 100;                           // 通过指针修改 x
    printf("修改后 x = %d\n", x);      // 100
    return 0;
}` },
      c2: { name: "s0_3_code2.c", src: String.raw`int *p = NULL;          // 好习惯：指针暂时不用就置空
if (p != NULL) {        // 使用前先判空
    printf("%d\n", *p); // 只有非空才解引用
}` },
      c3: { name: "s0_3_code3.c", src: String.raw`#include <stdio.h>

int main(void) {
    int a[5] = {10, 20, 30, 40, 50};
    int *p = a;             // 数组名 a 等价于 &a[0]

    printf("%d\n", *p);     // 10：a[0]
    printf("%d\n", *(p+1)); // 20：a[1]
    printf("%d\n", *(p+2)); // 30：a[2]

    p++;                    // p 现在指向 a[1]
    printf("%d\n", *p);     // 20
    printf("%d\n", p - a);  // 1：当前 p 相对 a 的偏移（相隔 1 个 int 元素）

    for (int *q = a; q < a + 5; q++) { // 用指针遍历数组
        printf("%d ", *q);             // 10 20 30 40 50
    }
    printf("\n");
    return 0;
}` },
      c4: { name: "initlist_c.c", src: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef int ElemType;

typedef struct LNode {
    ElemType data;
    struct LNode *next;
} LNode, *LinkList;

// 纯 C 写法：通过二级指针给调用者的头指针 L 赋值
int InitList_C(LinkList *L) {          // L 是“指向 LinkList 的指针”
    *L = (LinkList)malloc(sizeof(LNode)); // 新头结点地址写回调用者的 L
    if (*L == NULL) return 0;
    (*L)->next = NULL;                 // 注意 *L 要先加括号，-> 优先级高于 *
    return 1;
}

int main(void) {
    LinkList L = NULL;
    InitList_C(&L);                   // 传头指针变量的地址
    printf("L 是否非空: %d\n", L != NULL); // 1
    free(L);
    L = NULL;
    return 0;
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.3.1 指针是什么</h3>
  <div class="prose">
<p><b>直觉</b>：内存就像一条长街，每个字节都有一个门牌号（地址）。<b>指针变量</b>就是一张纸条，上面写着某个变量的门牌号。拿到纸条，就能找到那户人家。</p>
<ul>
<li><code>&amp;x</code>：取变量 <code>x</code> 的地址（“x 家住哪”）；</li>
<li><code>*p</code>：取指针 <code>p</code> 所指向地址里存放的值（“按纸条找到那家，看里面是谁”）；</li>
<li><code>int *p</code>：声明 <code>p</code> 是一个“指向 int 的指针变量”。</li>
</ul>
<div class="code-slot" data-code="c1"></div>
<p><b>两个符号不要混</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>写法</th><th>出现位置</th><th>含义</th></tr></thead><tbody>
<tr><td><code>int *p;</code></td><td>声明语句</td><td><code>*</code> 是类型的一部分：<code>p</code> 是指针变量</td></tr>
<tr><td><code>*p</code></td><td>执行语句/表达式</td><td><code>*</code> 是解引用运算符：取 <code>p</code> 指向的值</td></tr>
<tr><td><code>&amp;x</code></td><td>表达式</td><td>取地址运算符：得到 <code>x</code> 的地址</td></tr>
<tr><td><code>int &amp;r = x;</code></td><td>C++ 声明</td><td><code>&amp;</code> 是引用声明符：<code>r</code> 是 <code>x</code> 的别名，不是指针</td></tr>
</tbody></table></div>
<p><b>空指针 <code>NULL</code></b>：指针暂时不指向任何变量时，让它等于 <code>NULL</code>（本质是 0 地址）。<b>绝对不能对 <code>NULL</code> 做 <code>*p</code> 或 <code>p-&gt;data</code></b>，否则程序崩溃（段错误/空指针访问）。</p>
<div class="code-slot" data-code="c2"></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.3.2 指针运算与指针与数组</h3>
  <div class="prose">
<p><b>直觉</b>：指针加 1，不是地址数字加 1，而是“跳到下一个同类型元素”。<code>int</code> 占 4 个字节，所以 <code>int *p</code> 的 <code>p+1</code> 地址值通常加 4。</p>
<div class="code-slot" data-code="c3"></div>
<p><b>指针与数组的等价关系</b>（必须背熟）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>写法</th><th>等价写法</th><th>含义</th></tr></thead><tbody>
<tr><td><code>a[i]</code></td><td><code>*(a + i)</code></td><td>数组第 i 个元素</td></tr>
<tr><td><code>&amp;a[i]</code></td><td><code>a + i</code></td><td>第 i 个元素的地址</td></tr>
<tr><td><code>*(p + i)</code></td><td><code>p[i]</code></td><td>指针 p 后第 i 个元素（p 可当数组用）</td></tr>
<tr><td><code>p++</code></td><td><code>p = p + 1</code></td><td>指针后移一个元素（不是加 1 字节）</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：<code>int *p; int a[5]; p = &amp;a[0];</code> 可以，<code>p = &amp;a;</code> 类型是 <code>int (*)[5]</code>（指向整个数组的指针），赋值会报警告/错误。另外 <code>*(p+1)</code> 不是“取 p 的下一个字节”，而是下一个 <code>int</code> 元素。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.3.3 指针的指针（二级指针）</h3>
  <div class="prose">
<p><b>直觉</b>：指针变量自己也有地址。如果函数要<b>修改一个指针变量本身</b>（比如让外面的 <code>L</code> 指向新分配的头结点），就需要把“指针变量的地址”传进去，这就是二级指针 <code>int **pp</code>。</p>
<div class="code-slot" data-code="c4"></div>
<p><b>拆解 <code>LinkList *L</code> 的两层<code>*</code></b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>表达式</th><th>类型</th><th>含义</th></tr></thead><tbody>
<tr><td><code>L</code></td><td><code>LinkList *</code>（即 <code>LNode **</code>）</td><td>指向“头指针变量”的指针</td></tr>
<tr><td><code>*L</code></td><td><code>LinkList</code>（即 <code>LNode *</code>）</td><td>调用者真正的头指针</td></tr>
<tr><td><code>(*L)-&gt;data</code></td><td><code>ElemType</code></td><td>头结点（或首元结点）的数据</td></tr>
<tr><td><code>*(*L)</code></td><td><code>LNode</code></td><td>头结点本身</td></tr>
</tbody></table></div>
<div class="formula"><p><b>提示</b>：优先记 <code>(*L)-&gt;next</code> 必须加括号；如果写成 <code>*L-&gt;next</code>，因为 <code>-&gt;</code> 优先级更高，实际含义是 <code>*(L-&gt;next)</code>，直接编译报错或逻辑错。</p></div>
  </div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>0.3.4 指针常见错误速查</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>错误写法/现象</th><th>后果</th><th>正确做法</th></tr></thead><tbody>
<tr><td>指针未初始化就使用 <code>int *p; *p = 5;</code></td><td>野指针，写坏未知内存/崩溃</td><td>定义时初始化 <code>int *p = NULL;</code> 或指向合法变量</td></tr>
<tr><td>对 <code>NULL</code> 解引用 <code>p-&gt;next</code></td><td>空指针访问崩溃</td><td>先判 <code>if (p != NULL)</code> 或 <code>while (p)</code></td></tr>
<tr><td><code>free(p);</code> 后继续访问 <code>p-&gt;data</code></td><td>悬空指针/释放后使用</td><td><code>free(p); p = NULL;</code></td></tr>
<tr><td>同一个地址 <code>free</code> 两次</td><td>程序崩溃</td><td>释放后置 <code>NULL</code>，只释放 <code>malloc/new</code> 出来的内存</td></tr>
<tr><td>返回局部变量地址 <code>int *f(){ int x; return &amp;x; }</code></td><td>悬空指针</td><td>返回 <code>malloc/new</code> 分配的地址或传进来的指针</td></tr>
<tr><td><code>p</code> 和 <code>q</code> 两个指针指向同一块内存，只 <code>free</code> 一个</td><td>另一个变悬空</td><td>理清所有权，置空所有别名</td></tr>
</tbody></table></div>
  </div>
</section>`
  },
  /* ==================== s0-4 结构体与 typedef ==================== */
  "s0-4": {
    codes: {
      c1: { name: "s0_4_code1.c", src: String.raw`#include <stdio.h>
#include <string.h>

struct Student {
    int id;             // 学号
    char name[20];      // 姓名
    float score;        // 成绩
};

int main(void) {
    struct Student s;            // 定义一个结构体变量
    s.id = 1001;
    strcpy(s.name, "小明");      // 字符数组不能直接 = "小明"，要用 strcpy
    s.score = 92.5f;
    printf("%d %s %.1f\n", s.id, s.name, s.score);

    struct Student *p = &s;      // 指向结构体变量的指针
    printf("%d %s %.1f\n", p->id, p->name, p->score); // 指针用 ->
    return 0;
}` },
      c2: { name: "lnode.c", src: String.raw`typedef int ElemType;   // 给 int 起个别名 ElemType：以后元素类型想改就改这一处

typedef struct LNode {  // 单链表结点类型
    ElemType data;      // 数据域
    struct LNode *next; // 指针域：指向同类型的下一个结点
} LNode, *LinkList;     // 两个别名：LNode = 结点变量类型；LinkList = 结点指针类型` },
      c3: { name: "s0_4_code3.c", src: String.raw`LNode node;            // 一个结点变量
LNode *p = &node;      // 指向结点的指针
LinkList L = NULL;     // 头指针（本身就是一个 LNode* 指针变量）` },
      c4: { name: "lnode.c", src: String.raw`typedef struct LNode {
    ElemType data;
    struct LNode *next;
} LNode, *LinkList;` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.4.1 <code>struct</code> 定义与访问</h3>
  <div class="prose">
<p><b>直觉</b>：数组只能装“同一种类型”的一排数据；而链表结点要同时装“数据 <code>data</code>”和“指向下一个结点的指针 <code>next</code>”，类型不同，于是用<b>结构体</b>——一个档案袋，袋子上分格，每格装不同东西。</p>
<div class="code-slot" data-code="c1"></div>
<p><b><code>.</code> 和 <code>-&gt;</code> 的区别（死记）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>表达式</th><th>左边是什么</th><th>什么时候用</th><th>例子</th></tr></thead><tbody>
<tr><td><code>s.id</code></td><td>结构体<b>变量本身</b></td><td>普通结构体变量</td><td><code>LNode s; s.data = 10;</code></td></tr>
<tr><td><code>p-&gt;id</code></td><td>结构体<b>指针</b></td><td>指针指向结构体</td><td><code>LNode *p; p-&gt;data = 10;</code></td></tr>
<tr><td><code>(*p).id</code></td><td>先解引用再取成员</td><td>等价于 <code>p-&gt;id</code></td><td><code>(*p).data = 10;</code></td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：<code>p.id</code>（p 是指针时）或 <code>s-&gt;id</code>（s 是变量时）都是错的；<code>*p.id</code> 也是错的，因为 <code>.</code> 优先级高于 <code>*</code>，必须写 <code>(*p).id</code>。记住口诀：<b>变量用点，指针用箭头</b>。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.4.2 <code>typedef</code> 给类型起外号</h3>
  <div class="prose">
<p><b>直觉</b>：<code>typedef</code> 就像给类型发“简称”，以后写代码更短、更清楚。数据结构教材几乎每个结构体都配 <code>typedef</code>，请务必看懂下面这组最经典的写法：</p>
<div class="code-slot" data-code="c2"></div>
<p><b>逐词拆解</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>名字</th><th>本质</th><th>通常怎么用</th></tr></thead><tbody>
<tr><td><code>struct LNode</code></td><td>结构体类型本名（未用 typedef 时）</td><td>定义结构体内部自引用指针时只能写 <code>struct LNode *next</code></td></tr>
<tr><td><code>LNode</code></td><td><code>struct LNode</code> 的别名（<b>结构体变量类型</b>）</td><td><code>LNode s;</code> 定义一个结点变量；<code>sizeof(LNode)</code></td></tr>
<tr><td><code>LinkList</code></td><td><code>LNode *</code> 的别名（<b>指针类型</b>）</td><td><code>LinkList L;</code> 等价于 <code>LNode *L;</code>，定义头指针</td></tr>
<tr><td><code>ElemType</code></td><td><code>int</code> 的别名</td><td><code>ElemType e;</code> 元素类型，换类型只改一行</td></tr>
</tbody></table></div>
<p><b>为什么结构体里面必须写 <code>struct LNode *next</code> 而不能写 <code>LNode *next</code>？</b> 因为此时 <code>typedef</code> 的别名 <code>LNode</code> 还没生效（要到分号/右花括号之后才生效），结构体内部只能使用本名 <code>struct LNode</code>。另外，结构体不能直接包含自己类型的变量（大小无穷递归），只能包含<b>指向自己类型的指针</b>。</p>
<p><b>声明结构体变量与指针的三种常见写法</b>：</p>
<div class="code-slot" data-code="c3"></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：<code>LinkList L;</code> 定义的是<b>指针变量</b>，不是结点；写 <code>L.data</code> 编译错误，必须写 <code>L-&gt;data</code>。<code>LNode *p = new LNode;</code> 才真正分配出一个结点。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.4.3 自引用结构与“链表”长什么样</h3>
  <div class="prose">
<div class="code-slot" data-code="c4"></div>
<p>在内存里，<code>next</code> 保存下一个结点的地址，最后一个结点的 <code>next</code> 为 <code>NULL</code>（教材常画成 <code>∧</code> 表示“接地”）。带<b>头结点</b>的单链表逻辑图：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">L（头指针） → [头结点：data 不用] → [a1] → [a2] → [a3] → ∧
                    ↑ 头结点            ↑ 首元结点</pre>
<ul>
<li><b>头指针</b> <code>L</code>：指向链表第一个结点（通常是头结点）的指针，只要链表存在它就一直存在；</li>
<li><b>头结点</b>：头指针指向的那个“不存有效元素（或存附加信息）”的结点，方便统一首元结点的插入/删除；</li>
<li><b>首元结点</b>：真正存第一个数据元素 <code>a1</code> 的结点，即 <code>L-&gt;next</code>。</li>
</ul>
  </div>
</section>`
  },
  /* ==================== s0-5 动态内存管理：malloc / calloc / realloc / free ==================== */
  "s0-5": {
    codes: {
      c1: { name: "s0_5_code1.c", src: String.raw`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // 1. malloc：申请 3 个 int，内容不保证是 0
    int n = 3;
    int *a = (int *)malloc(n * sizeof(int));
    if (a == NULL) {                 // 必须判空
        printf("内存分配失败\n");
        return 1;
    }
    for (int i = 0; i < n; i++) a[i] = i + 1; // 赋值为 1 2 3

    // 2. calloc：申请 4 个 int，并自动全部初始化为 0
    int *b = (int *)calloc(4, sizeof(int));
    if (b == NULL) { free(a); return 1; }
    for (int i = 0; i < 4; i++) printf("%d ", b[i]); // 0 0 0 0
    printf("\n");
    free(b);
    b = NULL;

    // 3. realloc：把 a 从 3 个 int 扩到 6 个 int
    int newN = 6;
    int *tmp = (int *)realloc(a, newN * sizeof(int)); // 先接临时指针！
    if (tmp == NULL) {               // 扩容失败：旧内存 a 仍可用
        free(a);
        return 1;
    }
    a = tmp;                         // 成功后再更新 a
    for (int i = n; i < newN; i++) a[i] = i + 1; // 新增的 4 5 6
    for (int i = 0; i < newN; i++) printf("%d ", a[i]); // 1 2 3 4 5 6
    printf("\n");

    // 4. free：用完后归还，指针置空防悬空
    free(a);
    a = NULL;
    return 0;
}` },
      c2: { name: "s0_5_code2.c", src: String.raw`// ❌ 错误：只改了指针，没有释放被删结点
p->next = p->next->next;

// ✅ 正确：先保存要删的结点 q，摘链后再释放
LinkList q = p->next;  // ① q 记住待删结点
p->next = q->next;     // ② 前驱绕过 q
delete q;              // ③ 释放 q 占用的内存（或 free(q)）` },
      c3: { name: "destroylist_wrong.c", src: String.raw`// ❌ 错误：销毁链表只释放了头结点
void DestroyList_Wrong(LinkList &L) { delete L; L = NULL; }

// ✅ 正确：顺着 next 逐个释放所有结点
void DestroyList(LinkList &L) {
    while (L != NULL) {
        LinkList p = L;     // 记住当前结点
        L = L->next;        // 先走到下一个
        delete p;           // 再释放当前结点
    }
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.5.1 为什么需要动态内存</h3>
  <div class="prose">
<p><b>直觉</b>：</p>
<ul>
<li>普通局部变量和定长数组 <code>int a[100];</code> 在<b>栈</b>上分配，编译时就确定了大小，函数结束自动回收；</li>
<li>但我们事先不知道链表有多少个结点、顺序表要扩到多大，就需要在程序运行时向系统“按需申请”一块<b>堆</b>内存，用完再“归还”。</li>
</ul>
<div class="tb-wrap"><table class="tb"><thead><tr><th>对比项</th><th>栈内存（局部变量/数组）</th><th>堆内存（<code>malloc/new</code>）</th></tr></thead><tbody>
<tr><td>分配时机</td><td>编译时确定大小，函数进入自动分配</td><td>运行时由程序主动申请</td></tr>
<tr><td>大小</td><td>固定（如 <code>int a[100]</code>）</td><td>任意，可按需增长</td></tr>
<tr><td>生命周期</td><td>离开作用域自动销毁</td><td>直到 <code>free/delete</code> 才释放（或程序结束）</td></tr>
<tr><td>数据结构用途</td><td>小规模临时数组</td><td>链表结点、动态顺序表 <code>elem</code></td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.5.2 四个函数一次讲清</h3>
  <div class="prose">
<p>需要 <code>#include &lt;stdlib.h&gt;</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>函数</th><th>原型（简写）</th><th>作用</th><th>是否初始化</th><th>配套释放</th></tr></thead><tbody>
<tr><td><code>malloc</code></td><td><code>void *malloc(size_t size)</code></td><td>申请 <code>size</code> <b>字节</b>的连续内存，返回首地址；失败返回 <code>NULL</code></td><td>不初始化，内容随机</td><td><code>free</code></td></tr>
<tr><td><code>calloc</code></td><td><code>void *calloc(size_t n, size_t size)</code></td><td>申请 <code>n</code> 个、每个 <code>size</code> 字节的连续内存</td><td><b>全部清 0</b></td><td><code>free</code></td></tr>
<tr><td><code>realloc</code></td><td><code>void *realloc(void *ptr, size_t newSize)</code></td><td>把 <code>ptr</code> 指向的内存块调整为 <code>newSize</code> 字节，可能搬迁并复制旧数据</td><td>新增部分不保证初始化</td><td><code>free</code>（最终只用最终指针）</td></tr>
<tr><td><code>free</code></td><td><code>void free(void *ptr)</code></td><td>归还 <code>ptr</code> 指向的堆内存</td><td>—</td><td>只能 <code>free</code> 动态分配的指针，不能 <code>free</code> 栈上变量地址</td></tr>
</tbody></table></div>
<p><b>关键细节</b>：</p>
<ol>
<li><code>malloc</code> 的参数是<b>字节数</b>，通常写 <code>n * sizeof(类型)</code>，别漏 <code>sizeof</code>；</li>
<li>返回值是 <code>void *</code>，C++ 中必须强制类型转换，如 <code>(int *)malloc(n * sizeof(int))</code>；</li>
<li><b>每次分配后必须判空</b>：<code>if (p == NULL) return OVERFLOW;</code>；</li>
<li><code>realloc</code> 若失败返回 <code>NULL</code>，但<b>原来的旧内存块仍然有效</b>，所以不能直接写 <code>p = realloc(p, ...)</code> 把原指针弄丢，要用临时指针 <code>q = realloc(p, ...)</code>；成功后再 <code>p = q</code>；</li>
<li><code>free(p)</code> 后 <code>p</code> 变成悬空指针，建议立即 <code>p = NULL;</code>；不要重复 <code>free</code>；不要 <code>free</code> 栈上变量地址。</li>
</ol>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>0.5.3 代码模板：<code>malloc</code> / <code>calloc</code> / <code>realloc</code> / <code>free</code></h3>
  <div class="prose">
<div class="code-slot" data-code="c1"></div>
<p><b><code>realloc</code> 扩容时内存里发生了什么</b>（顺序表动态扩容会用到）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">扩容前：
a ──→ [1][2][3]                  （原块，容量 3）

realloc(a, 6 * sizeof(int)) 时系统可能：
① 原块后面正好有空位 → 原地扩展：[1][2][3][4][5][6]
② 原块后面不够 → 另找一块更大的新内存，把旧的 [1][2][3] 复制过去，再释放旧块：
   a（更新后）──→ [1][2][3][ ][ ][ ]   （新块，容量 6）
   旧块被系统回收；若失败则 a 仍指向旧块</pre>
<p><b>C++ 的 <code>new/delete</code>（课件也常用）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>C 风格</th><th>C++ 风格</th><th>说明</th></tr></thead><tbody>
<tr><td><code>LNode *p = (LNode *)malloc(sizeof(LNode));</code></td><td><code>LNode *p = new LNode;</code></td><td>申请一个结点</td></tr>
<tr><td><code>int *a = (int *)malloc(n * sizeof(int));</code></td><td><code>int *a = new int[n];</code></td><td>申请数组</td></tr>
<tr><td><code>free(p);</code></td><td><code>delete p;</code></td><td>释放单个对象</td></tr>
<tr><td><code>free(a);</code></td><td><code>delete[] a;</code></td><td>释放数组（<code>new[]</code> 必须配 <code>delete[]</code>）</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：<code>malloc/free</code> 和 <code>new/delete</code> <b>不要混用</b>（<code>new</code> 出来的用 <code>free</code> 释放、<code>malloc</code> 出来的用 <code>delete</code> 释放都是未定义行为）；<code>new int[5]</code> 要用 <code>delete[]</code> 而不是 <code>delete</code>。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.5.4 内存泄漏、野指针、悬空指针</h3>
  <div class="prose">
<p><b>直觉比喻</b>：</p>
<ul>
<li><b>内存泄漏</b>：借了储物柜（<code>malloc/new</code>）却忘了退（<code>free/delete</code>），柜子一直被占着，程序运行久了内存耗尽；</li>
<li><b>野指针</b>：纸条上写着乱码地址（未初始化指针），顺着找过去可能踩到别人家；</li>
<li><b>悬空指针</b>：柜子已经退了，纸条上还写着那个柜号（<code>free/delete</code> 后没置空），再用就出事。</li>
</ul>
<p><b>链表里最常见的泄漏场景</b>：</p>
<div class="code-slot" data-code="c2"></div>
<div class="code-slot" data-code="c3"></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.5.5 链表里 <code>L-&gt;next</code> 的空指针判断</h3>
  <div class="prose">
<p><b>直觉</b>：只要可能走到表尾（<code>NULL</code>），访问 <code>p-&gt;data</code> 或 <code>p-&gt;next</code> 前就必须问一句“<code>p</code> 是不是空”。这是链表代码题的第一大崩溃来源，也是阅卷最爱看的边界处理。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>场景</th><th>写法</th><th>为什么</th></tr></thead><tbody>
<tr><td>遍历所有结点</td><td><code>while (p != NULL) { ... p = p-&gt;next; }</code></td><td>到 <code>NULL</code> 停，不能写 <code>while(p-&gt;next)</code> 否则最后一个结点处理不到/空表崩溃</td></tr>
<tr><td>删除 <code>p</code> 的后继</td><td><code>while (p-&gt;next != NULL &amp;&amp; p-&gt;next-&gt;data != e)</code></td><td>既要 <code>p-&gt;next</code> 存在才比较 <code>p-&gt;next-&gt;data</code>，否则空指针</td></tr>
<tr><td>取第 i 个结点</td><td><code>while (p &amp;&amp; j &lt; i) { p = p-&gt;next; ++j; } if (!p || j &gt; i) return ERROR;</code></td><td>表长不足时 <code>p</code> 会变成 <code>NULL</code>，必须判 <code>!p</code></td></tr>
<tr><td>找中间结点快慢指针</td><td><code>while (fast != NULL &amp;&amp; fast-&gt;next != NULL)</code></td><td><code>fast-&gt;next-&gt;next</code> 前必须保证 <code>fast-&gt;next</code> 非空，顺序不能反</td></tr>
<tr><td>删除第 i 个结点</td><td><code>while (p-&gt;next &amp;&amp; j &lt; i - 1) ...; if (!p-&gt;next) return ERROR;</code></td><td>第 i 个结点不存在时，<code>p</code> 停在最后一个结点，<code>p-&gt;next == NULL</code></td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：<code>while (p-&gt;next != NULL)</code> 在<b>空表</b>时若 <code>p == NULL</code> 会直接崩溃；必须先保证 <code>p</code> 非空，或写成 <code>while (p != NULL &amp;&amp; p-&gt;next != NULL)</code>。另外 C 语言 <code>&amp;&amp;</code> 是短路求值，<b>把可能为空的判断写在前面</b>，例如 <code>p &amp;&amp; p-&gt;data == e</code>，顺序反过来就可能先解引用空指针。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s0-6 为什么链表题总要写 LinkList &L 或 LinkList *L ==================== */
  "s0-6": {
    codes: {
      c1: { name: "initlist_wrong.c", src: String.raw`// ❌ 错误：传值，L 是副本
void InitList_Wrong(LinkList L) {
    L = new LNode;      // 只让局部副本指向新结点
    L->next = NULL;
}

int main() {
    LinkList L = NULL;
    InitList_Wrong(L);  // 调用后 main 的 L 仍然是 NULL！
    // L->next = NULL;  // 崩溃：空指针访问
    return 0;
}` },
      c2: { name: "initlist_ref.c", src: String.raw`// ✅ 写法 A：C++ 引用（教材/课件最常用）—— 形参 L 就是实参 L 的别名
void InitList_Ref(LinkList &L) {
    L = new LNode;      // 直接修改调用者的头指针
    L->next = NULL;
}

// ✅ 写法 B：指针的指针（纯 C 可用）—— 传头指针变量的地址
void InitList_Ptr(LinkList *L) {
    *L = (LinkList)malloc(sizeof(LNode)); // 写回调用者的头指针
    if (*L == NULL) return;
    (*L)->next = NULL;
}

int main() {
    LinkList L1 = NULL, L2 = NULL;
    InitList_Ref(L1);   // 直接传变量
    InitList_Ptr(&L2);  // 传变量地址
    return 0;
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.6.1 问题的根源：改“头指针本身”还是改“头结点里的 next”</h3>
  <div class="prose">
<p><b>直觉</b>：</p>
<ul>
<li>如果函数只是沿着链表走、修改已有结点的 <code>next</code> 或 <code>data</code>，那么传 <code>LinkList L</code>（指针值）就够了，因为结点本身在堆上，大家通过地址都能改到它；</li>
<li>但如果函数要<b>让调用者的头指针 <code>L</code> 指向一个新结点</b>（初始化空表、头插法建表、销毁后置空、逆置时可能换头），就必须让函数能修改“调用者那个指针变量 L 本身”。传值 <code>LinkList L</code> 只是复制了指针，函数里 <code>L = 新头结点</code> 只改了副本，调用者的 <code>L</code> 还是 <code>NULL</code> —— 这就是 Bug。</li>
</ul>
<p><b>错误示范与逐步追踪</b>：</p>
<div class="code-slot" data-code="c1"></div>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>main 的 <code>L</code></th><th>函数形参 <code>L</code>（副本）</th><th>堆上新结点</th></tr></thead><tbody>
<tr><td>调用前</td><td><code>NULL</code></td><td>—</td><td>—</td></tr>
<tr><td>进入函数</td><td><code>NULL</code></td><td><code>NULL</code></td><td>—</td></tr>
<tr><td><code>L = new LNode;</code></td><td><code>NULL</code>（没变）</td><td>指向新结点</td><td>已分配，但只有副本知道地址</td></tr>
<tr><td>返回后</td><td><code>NULL</code></td><td>销毁</td><td>地址丢失 → <b>内存泄漏</b></td></tr>
</tbody></table></div>
<p><b>两种正确改法</b>：</p>
<div class="code-slot" data-code="c2"></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.6.2 什么时候用 <code>LinkList &amp;L</code>，什么时候用 <code>LinkList L</code></h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>函数作用</th><th>是否改变调用者头指针 <code>L</code></th><th>推荐参数</th><th>例子</th></tr></thead><tbody>
<tr><td>初始化空表</td><td>是（<code>L</code> 指向新头结点）</td><td><code>LinkList &amp;L</code></td><td><code>Status InitList(LinkList &amp;L)</code></td></tr>
<tr><td>销毁链表</td><td>是（<code>L</code> 最终变 <code>NULL</code>）</td><td><code>LinkList &amp;L</code></td><td><code>void DestroyList(LinkList &amp;L)</code></td></tr>
<tr><td>清空链表（保留头结点）</td><td>否（只改 <code>L-&gt;next</code>）</td><td><code>LinkList &amp;L</code> 或 <code>LinkList L</code> 都可</td><td><code>void ClearList(LinkList &amp;L)</code></td></tr>
<tr><td>头插法/尾插法建表</td><td>是（初始化头结点）</td><td><code>LinkList &amp;L</code></td><td><code>void CreateList_F(LinkList &amp;L, int n)</code></td></tr>
<tr><td>按位置插入/删除（带头结点）</td><td>否（改前驱的 <code>next</code>）</td><td><code>LinkList L</code> 即可（教材常写 <code>&amp;L</code>）</td><td><code>Status ListInsert(LinkList L, int i, ElemType e)</code> 或 <code>&amp;L</code></td></tr>
<tr><td>求表长/取值/查找/遍历</td><td>否</td><td><code>LinkList L</code></td><td><code>int ListLength(LinkList L)</code></td></tr>
<tr><td>不带头结点、在表头插入/删除</td><td>是（头指针可能变）</td><td><code>LinkList &amp;L</code> 或 <code>LinkList *L</code></td><td>链栈 <code>Push(LinkStack &amp;S, ...)</code></td></tr>
</tbody></table></div>
<div class="formula"><p><b>提示</b>：教材里哪怕不修改头指针也常写 <code>LinkList &amp;L</code>，这是因为习惯统一且无副作用；但<b>初始化、建表、销毁</b>这几个函数如果漏写 <code>&amp;</code>（或 <code>*</code>）一定是错的。 <b>纯 C 改法对照</b>：把代码里所有 <code>SqList &amp;L</code>、<code>LinkList &amp;L</code>、<code>ElemType &amp;e</code> 分别改成 <code>SqList *L</code>、<code>LinkList *L</code>、<code>ElemType *e</code>，函数体里 <code>L.xxx</code> 改 <code>L-&gt;xxx</code>、<code>L-&gt;next</code> 改 <code>(*L)-&gt;next</code>、<code>e = ...</code> 改 <code>*e = ...</code>，调用处加 <code>&amp;</code>。</p></div>
  </div>
</section>`
  },
  /* ==================== s0-7 Status / ElemType / OK / ERROR 约定 ==================== */
  "s0-7": {
    codes: {
      c1: { name: "s0_7_code1.c", src: String.raw`#include <stdio.h>
#include <stdlib.h>

// 1. 函数结果状态代码
#define OK 1            // 操作成功
#define ERROR 0         // 操作失败（如位置不合法、表空）
#define OVERFLOW -2     // 内存分配失败（溢出）

// 2. Status 是函数返回类型，值取上面的状态码
typedef int Status;

// 3. 数据元素类型约定为 ElemType，具体是什么由使用者自己定义
typedef int ElemType;   // 本课程默认用 int 当元素类型；也可改成 char/float/结构体` },
      c2: { name: "getelem.c", src: String.raw`// 取顺序表第 i 个元素：返回值表示成功与否，元素值通过引用参数 e 带回
// （SqList 结构体定义见第 2 章 2.2.2 节：含 elem、length、listsize 三个成员）
Status GetElem(SqList L, int i, ElemType &e) {
    if (i < 1 || i > L.length) return ERROR; // 位置不合法
    e = L.elem[i - 1];                        // 第 i 个元素在数组下标 i-1
    return OK;
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>0.7.1 教材“类 C 语言”固定开头</h3>
  <div class="prose">
<p>严蔚敏版教材用一组统一约定描述算法，读代码/写代码前先把下面这段“模板”看懂：</p>
<div class="code-slot" data-code="c1"></div>
<p><b>用法约定</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>约定</th><th>含义</th><th>例子</th></tr></thead><tbody>
<tr><td><code>Status</code></td><td>函数返回值表示“成功/失败”，不直接返回数据</td><td><code>Status ListInsert(SqList &amp;L, int i, ElemType e)</code></td></tr>
<tr><td><code>ElemType &amp;e</code>（或 <code>ElemType *e</code>）</td><td>需要“带回”的数据通过引用/指针参数传出</td><td><code>Status GetElem(SqList L, int i, ElemType &amp;e)</code></td></tr>
<tr><td><code>OK</code></td><td>操作成功，返回 1</td><td><code>return OK;</code></td></tr>
<tr><td><code>ERROR</code></td><td>操作失败，返回 0</td><td><code>if (i &lt; 1 || i &gt; L.length) return ERROR;</code></td></tr>
<tr><td><code>OVERFLOW</code></td><td>申请内存失败</td><td><code>if (!L.elem) return OVERFLOW;</code></td></tr>
<tr><td><code>bool</code>/<code>int</code></td><td>布尔类操作直接返回真/假</td><td><code>bool StackEmpty(SqStack S)</code></td></tr>
</tbody></table></div>
<p><b>典型函数长什么样</b>：</p>
<div class="code-slot" data-code="c2"></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li><code>Status</code> 函数的返回值不要拿来当元素值用；元素值通过 <code>ElemType &amp;e</code> 带回；</li>
<li><code>OVERFLOW</code> 是负数 <code>-2</code>，在 <code>if (InitList(L) != OK)</code> 这种判断里要写清楚，别用 <code>if (!InitList(L))</code> 混着判断（<code>ERROR==0</code>、<code>OVERFLOW==-2</code> 都不是 <code>OK</code>）；</li>
<li>数组下标从 0 开始，教材位置从 1 开始：<code>elem[i-1]</code> 千万别写成 <code>elem[i]</code>；</li>
<li>考试写算法题时，开头可以把 <code>#define</code>、<code>typedef struct</code> 一起写上，结构分更稳。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s0-8 本章题眼、考前 3 分钟速记与自测 ==================== */
  "s0-8": {
    codes: {
      c1: { name: "f.c", src: String.raw`void f(int a, int b) { int t = a; a = b; b = t; }
int main() { int x = 1, y = 2; f(x, y); return 0; }` },
      c2: { name: "s0_8_code2.c", src: String.raw`int a[4] = {5, 6, 7, 8};
int *p = a + 1;
printf("%d %d", *p, *(p + 2));` },
      c3: { name: "initlist.c", src: String.raw`void InitList(LinkList L) {
    L = new LNode;
    L->next = NULL;
}` },
      c4: { name: "s0_8_code4.c", src: String.raw`int *a = (int *)calloc(3, sizeof(int)); // 假设分配成功
a[1] = 5;
printf("%d %d %d\n", a[0], a[1], a[2]);
free(a);
a = NULL;` },
      c5: { name: "s0_8_code5.c", src: String.raw`s->next = ____①____;
____②____ = s;` },
      c6: { name: "s0_8_code6.c", src: String.raw`LinkList q = ____③____;
p->next = ____④____;
delete q;` }
    },
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>0.8 本章题眼对照表</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>看到题眼/代码写法</th><th>立刻想到</th><th>关键结论</th></tr></thead><tbody>
<tr><td>函数要交换两个变量 / 带回结果</td><td>传指针 <code>int *</code> 或引用 <code>int &amp;</code></td><td>传值改不了实参</td></tr>
<tr><td>函数里写 <code>L = new LNode</code> 且要影响主函数</td><td>参数必须 <code>LinkList &amp;L</code> 或 <code>LinkList *L</code></td><td>否则只改副本，还内存泄漏</td></tr>
<tr><td><code>p-&gt;data</code> 和 <code>p.data</code> 怎么选</td><td>指针用 <code>-&gt;</code>，变量用 <code>.</code></td><td><code>(*p).data</code> 等价 <code>p-&gt;data</code></td></tr>
<tr><td><code>typedef struct LNode {...} LNode, *LinkList;</code></td><td><code>LNode</code> 是结点类型，<code>LinkList</code> 是结点指针类型</td><td>结构体内部自引用写 <code>struct LNode *next</code></td></tr>
<tr><td>运行时才知道要多大空间</td><td><code>malloc/calloc/realloc</code> + <code>free</code></td><td>判空、<code>realloc</code> 用临时指针、<code>free</code> 后置空</td></tr>
<tr><td>删除结点/销毁链表</td><td>先保存再摘链再释放</td><td>只改指针不 <code>free</code> 会内存泄漏</td></tr>
<tr><td>遍历链表</td><td><code>while (p != NULL)</code></td><td>访问 <code>p-&gt;next-&gt;data</code> 前先保证 <code>p-&gt;next != NULL</code></td></tr>
<tr><td>返回值 <code>OK/ERROR</code>，元素通过 <code>ElemType &amp;e</code> 带回</td><td>教材 <code>Status</code> 约定</td><td><code>elem[i-1]</code> 对应第 i 个元素</td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🎯</i>0.9 🎯 考前 3 分钟速记</h3>
  <div class="prose">
<ol>
<li><b>数组下标从 0 开始</b>，教材“第 i 个元素”对应 <code>a[i-1]</code>。</li>
<li><b>传值改不了实参；传指针 <code>int *p</code> 用 <code>*p</code> 改；C++ 引用 <code>int &amp;r</code> 直接改</b>。</li>
<li><code>&amp;x</code> 取地址，<code>*p</code> 取 p 所指的值；<code>p+1</code> 跳一个<b>元素类型</b>的大小。</li>
<li>结构体：<b>变量用 <code>.</code>，指针用 <code>-&gt;</code></b>；<code>(*p).data</code> 等价 <code>p-&gt;data</code>。</li>
<li><code>typedef struct LNode { ElemType data; struct LNode *next; } LNode, *LinkList;</code>：<code>LinkList</code> 是指针类型。</li>
<li><code>malloc(n*sizeof(T))</code> 不初始化；<code>calloc(n,sizeof(T))</code> 全清 0；<code>realloc(p,newSize)</code> 扩容可能搬家并有复制；用完 <code>free</code> 并置 <code>NULL</code>。</li>
<li>每次动态分配后<b>判空</b>；<code>realloc</code> 用临时指针接返回值，防止失败丢原指针。</li>
<li>删除结点三步：<code>q = p-&gt;next; p-&gt;next = q-&gt;next; free/delete q;</code>。</li>
<li>遍历链表/访问 <code>p-&gt;next</code> 前先判空：<code>while (p)</code>、<code>while (p &amp;&amp; p-&gt;next)</code>、<code>if (p &amp;&amp; p-&gt;data == e)</code>。</li>
<li>要修改调用者的头指针 <code>L</code> 本身：参数写 <code>LinkList &amp;L</code>（C++）或 <code>LinkList *L</code>（纯 C，调用传 <code>&amp;L</code>，内部用 <code>(*L)-&gt;next</code>）。</li>
<li>教材约定：<code>#define OK 1 / ERROR 0 / OVERFLOW -2</code>，<code>typedef int Status;</code>，<code>typedef int ElemType;</code>；元素通过 <code>ElemType &amp;e</code> 带回，成功返回 <code>OK</code>。</li>
</ol>
  </div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🧪</i>0.10 🧪 自测题（8 题，附答案与简解）</h3>
  <div class="quiz" data-q="s0-8-q1" data-ans="B">
  <div class="q-head"><span class="qn">1</span><span>【选择】下列函数调用后，<code>main</code> 中 <code>x</code>、<code>y</code> 的值能否被交换？</span></div>
<div style="padding:0 15px 6px"><div class="code-slot" data-code="c1"></div></div>
  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>能，<code>x=2, y=1</code></span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>不能，<code>x=1, y=2</code></span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>编译错误</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>不确定</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b><b>B</b>。<code>swap_val</code> 传值，形参 <code>a、b</code> 是副本，交换副本不影响 <code>x、y</code>。</div>
</div>
<details class="ex"><summary>第 2 题（填空） ｜ 阅读代码，输出结果是 <code>______</code>。</summary>
  <div class="ex-body">
<div class="code-slot" data-code="c2"></div>
<p><b>参考答案与解析：</b></p><p><b><code>6 8</code></b>。<code>p = a + 1</code> 指向 <code>a[1]=6</code>；<code>p+2 = a+3</code> 指向 <code>a[3]=8</code>。</p>
  </div>
</details>
<div class="quiz" data-q="s0-8-q2" data-ans="D">
  <div class="q-head"><span class="qn">3</span><span>【选择】已知 <code>LinkList L;</code>（<code>typedef struct LNode {...} LNode, *LinkList;</code>），下列写法正确的是（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span><code>L.data = 1;</code></span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span><code>L-&gt;data = 1;</code></span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span><code>L.next = NULL;</code></span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span><code>L = new LNode; L-&gt;next = NULL;</code></span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b><b>D</b>。<code>LinkList</code> 是 <code>LNode *</code> 指针类型：不能用 <code>.</code> 访问成员，必须用 <code>-&gt;</code>；A/B/C 均错（B 中 <code>L</code> 未指向合法结点就解引用）。</div>
</div>
<details class="ex"><summary>第 4 题（改错） ｜ 下面 <code>InitList</code> 想建立一个带头结点的空链表，但调用后 <code>main</code> 的 <code>L</code> 仍是 <code>NULL</code>，请指出原因并给出两种改法。</summary>
  <div class="ex-body">
<div class="code-slot" data-code="c3"></div>
<p><b>参考答案与解析：</b></p><p>原因：<code>InitList(LinkList L)</code> 是<b>传值</b>，形参 <code>L</code> 只是实参的副本；函数内 <code>L = new LNode;</code> 只改了副本，调用者的 <code>L</code> 仍为 <code>NULL</code>，并且新结点地址丢失造成内存泄漏。 改法 ①（C++ 引用）：<code>void InitList(LinkList &amp;L) { L = new LNode; L-&gt;next = NULL; }</code> 改法 ②（纯 C 二级指针）：<code>void InitList(LinkList *L) { *L = (LinkList)malloc(sizeof(LNode)); if (*L) (*L)-&gt;next = NULL; }</code>，调用 <code>InitList(&amp;L);</code>。</p>
  </div>
</details>
<details class="ex"><summary>第 5 题（填空） ｜ 执行下列代码后输出 <code>______</code>。</summary>
  <div class="ex-body">
<div class="code-slot" data-code="c4"></div>
<p><b>参考答案与解析：</b></p><p><b><code>0 5 0</code></b>。<code>calloc</code> 会把申请到的 3 个 <code>int</code> 全部初始化为 0，再给 <code>a[1]</code> 赋 5。</p>
  </div>
</details>
<details class="ex"><summary>第 6 题（简答） ｜ <code>malloc</code> 和 <code>calloc</code> 的区别是什么？为什么 <code>realloc</code> 不能写成 <code>a = realloc(a, newSize);</code>？</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><code>malloc</code> 只申请内存、不初始化，内容是随机的；<code>calloc</code> 申请 <code>n*size</code> 字节并<b>全部初始化为 0</b>。<code>realloc</code> 失败时返回 <code>NULL</code>，但原来的内存块不会被释放、旧指针仍有效；若直接写 <code>a = realloc(a, ...)</code>，一旦失败就把原来唯一指向旧内存的指针弄丢了（旧块无法再访问，造成内存泄漏），因此应先用临时指针 <code>int *tmp = realloc(a, ...); if (tmp) a = tmp;</code>。</p>
  </div>
</details>
<details class="ex"><summary>第 7 题（判断） ｜ （1）<code>free(p);</code> 之后继续访问 <code>p-&gt;data</code> 是安全的。（2）<code>int *p;</code> 定义后未初始化，<code>*p = 3;</code> 会写坏未知内存。（3）链表删除结点时直接写 <code>p-&gt;next = p-&gt;next-&gt;next;</code> 一定没有内存泄漏。（4）<code>while (p &amp;&amp; p-&gt;next != NULL)</code> 中的 <code>p &amp;&amp;</code> 不能省略，因为空表时 <code>p</code> 可能是 <code>NULL</code>。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>（1）<b>错</b>，<code>free</code> 后 <code>p</code> 是悬空指针，继续访问是未定义行为；（2）<b>对</b>，未初始化指针是野指针；（3）<b>错</b>，只改指针不保存/释放被跳过的结点，会内存泄漏；（4）<b>对</b>，空表时 <code>L-&gt;next</code> 为 <code>NULL</code>，若没有 <code>p &amp;&amp;</code>（这里 <code>p = L</code> 时 <code>p</code> 非空也要注意遍历中 <code>p</code> 可能为空），<code>p-&gt;next</code> 前必须保证 <code>p</code> 非空。</p>
  </div>
</details>
<details class="ex"><summary>第 8 题（代码填空） ｜ 补全代码，在带头结点单链表 <code>L</code> 的结点 <code>p</code> 之后插入新结点 <code>s</code>（<code>s</code> 已分配并赋值）：</summary>
  <div class="ex-body">
<div class="code-slot" data-code="c5"></div>
<p>以及删除 <code>p</code> 的直接后继结点（保存到 <code>q</code> 并释放）：</p>
<div class="code-slot" data-code="c6"></div>
<p><b>参考答案与解析：</b></p><p>① <code>p-&gt;next</code>；② <code>p-&gt;next</code>；③ <code>p-&gt;next</code>；④ <code>q-&gt;next</code>。注意先让新结点接上后继，再让 <code>p</code> 指向新结点，两条语句顺序不可颠倒。</p>
  </div>
</details>
</section>`
  }
});
