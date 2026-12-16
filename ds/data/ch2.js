/* ============================================================
   data/ch2.js — 第 2 章 线性表
   由 scripts/ds-build/build-chapters.py 自动生成，请勿手改
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {
  /* ==================== s2-1 线性表的定义、逻辑特征与基本操作 ==================== */
  "s2-1": {
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>第 2 章 考频雷达与本章导读</h3>
  <div class="prose">
<div class="formula"><p><b>本章地位</b>：线性表是全课程的大题发动机——<b>顺序表手算（插入/删除移动次数）+ 单链表代码题（/逆置/合并/删重/双指针）</b>几乎年年考，2020-2021、2019-2020 算法设计题都出在单链表；双向循环链表插入删除顺序、顺序表 vs 链表比较表是选择/填空常客。复习顺序：先把顺序表 $O(1)$ 随机存取与移动次数公式吃透，再把单链表 8 个经典算法写成“闭着眼睛能默写指针顺序”的程度。</p></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>2.1.1 线性表的定义与逻辑特征</h3>
  <div class="prose">
<p><b>直觉</b>：线性表就像<b>排成一队的同学</b>：有且只有一个排头、一个排尾；除排头外每人前面恰好一个人，除排尾外每人后面恰好一个人。元素个数有限，可以一个人也没有（空表）。</p>
<p><b>形式定义</b>：由 $n$（$n\ge0$）个<b>相同类型</b>的数据元素组成的<b>有限序列</b>，记作</p>
<div class="formula">$$L=(a_1,a_2,\dots,a_i,\dots,a_n)$$</div>
<ul>
<li>$n=0$ 时称为<b>空表</b>；$n$ 为表长；</li>
<li>$a_1$ 是唯一的“第一个”元素（无直接前驱），$a_n$ 是唯一的“最后一个”元素（无直接后继）；</li>
<li>对 $1&lt;i&lt;n$，$a_i$ 有且仅有一个直接前驱 $a_{i-1}$ 和一个直接后继 $a_{i+1}$；</li>
<li>所有元素类型相同，且元素间是<b>一对一</b>的线性关系。</li>
</ul>
<p><b>逻辑结构</b>：线性结构。<b>存储结构</b>：顺序存储（顺序表）或链式存储（链表）两大类。<b>常见运算</b>：初始化、求表长、判空、取值、查找、插入、删除、遍历、清空、销毁、有序合并等。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>判断题/选择题题眼</th><th>正确结论</th></tr></thead><tbody>
<tr><td>线性表是有限序列，可以为空</td><td><b>对</b>（2016 春选择）</td></tr>
<tr><td>线性表可以是无限序列</td><td>错</td></tr>
<tr><td>线性表中元素类型必须相同</td><td>对</td></tr>
<tr><td>线性表元素之间是一对一关系</td><td>对（逻辑结构线性）</td></tr>
<tr><td>栈、队列是不是线性表</td><td>是，都是<b>操作受限的线性表</b></td></tr>
<tr><td>顺序表是线性表的一种什么</td><td>顺序存储实现；链表是链式存储实现</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：线性表是<b>逻辑结构</b>概念；顺序表和链表是它的两种<b>存储结构</b>实现，不要把它们并列成三种线性表。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>2.1.2 线性表的抽象数据类型与基本操作</h3>
  <div class="prose">
<p><b>ADT 定义所需基本操作</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>操作</th><th>形式（教材类 C）</th><th>功能</th><th>顺序表复杂度</th><th>链表复杂度</th></tr></thead><tbody>
<tr><td>初始化</td><td><code>InitList(&amp;L)</code></td><td>构造空表</td><td>$O(1)$</td><td>$O(1)$</td></tr>
<tr><td>销毁</td><td><code>DestroyList(&amp;L)</code></td><td>释放全部空间</td><td>$O(1)$</td><td>$O(n)$</td></tr>
<tr><td>判空</td><td><code>ListEmpty(L)</code></td><td>空返回真</td><td>$O(1)$</td><td>$O(1)$</td></tr>
<tr><td>求表长</td><td><code>ListLength(L)</code></td><td>返回元素个数</td><td>$O(1)$</td><td>$O(n)$</td></tr>
<tr><td>取值</td><td><code>GetElem(L, i, &amp;e)</code></td><td>取第 $i$ 个元素</td><td>$O(1)$</td><td>$O(n)$</td></tr>
<tr><td>按值查找</td><td><code>LocateElem(L, e)</code></td><td>返回第一个值为 $e$ 的位置</td><td>$O(n)$（有序可二分 $O(\log n)$）</td><td>$O(n)$</td></tr>
<tr><td>插入</td><td><code>ListInsert(&amp;L, i, e)</code></td><td>在第 $i$ 个位置前插入</td><td>$O(n)$（移动元素）</td><td>找前驱 $O(n)$ + 改指针 $O(1)$</td></tr>
<tr><td>删除</td><td><code>ListDelete(&amp;L, i, &amp;e)</code></td><td>删除第 $i$ 个元素</td><td>$O(n)$</td><td>找前驱 $O(n)$ + 改指针 $O(1)$</td></tr>
<tr><td>遍历/输出</td><td><code>PrintList(L)</code></td><td>依次访问所有元素</td><td>$O(n)$</td><td>$O(n)$</td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>2.1.3 线性表题眼对照表</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>看到题眼</th><th>秒选/结论</th></tr></thead><tbody>
<tr><td>“有限序列，可以为空”</td><td>线性表（对）</td></tr>
<tr><td>需要 $O(1)$ 按位置取第 $i$ 个元素</td><td><b>顺序表</b>（随机存取）</td></tr>
<tr><td>需要 $O(1)$ 在表尾追加元素</td><td>顺序表（<code>length</code> 处直接放，注意扩容）；<b>单链表需尾指针/循环链表</b>才能在 $O(1)$ 找到表尾</td></tr>
<tr><td>频繁在表中间插入/删除，表长变化大</td><td><b>链表</b>（顺序表每次要移动 $O(n)$ 个元素）</td></tr>
<tr><td>最常用的操作是最后一个结点之后插入/删除</td><td><b>带头结点的双循环链表</b>（$O(1)$ 找到尾和尾的前驱；单链表找尾前驱要 $O(n)$）——2016-2017 选择真题答案 D</td></tr>
<tr><td>存储密度高、不浪费指针空间</td><td>顺序表（链表每个结点有指针域，存储密度 $&lt;1$）</td></tr>
<tr><td>元素个数难以预估、怕空间溢出</td><td>链表（动态申请）或动态顺序表（<code>realloc</code> 扩容）</td></tr>
<tr><td>有序表查找（折半查找）</td><td>必须<b>顺序存储</b>且有序（链表不能随机取中点）</td></tr>
<tr><td>一元多项式 $P(x)=p_0+p_1x+\cdots+p_nx^n$ 稠密多项式</td><td>顺序表（系数数组）做加法 $O(m+n)$</td></tr>
<tr><td>稀疏多项式（项少、指数高、分布无规律）</td><td>链表，每个结点存 <code>coef、exp、next</code>，按指数升序</td></tr>
<tr><td>图书管理系统、通讯录、集合求并</td><td>线性表（顺序表或单链表都可以），比较按值查找/插入删除代价</td></tr>
</tbody></table></div>
  </div>
</section>`
  },
  /* ==================== s2-2 顺序表：顺序存储、动态分配与移动次数 ==================== */
  "s2-2": {
    codes: {
      c1: { name: "s2_2_code1.c", src: String.raw`#define MAXSIZE 100
typedef int ElemType;
typedef struct {
    ElemType data[MAXSIZE]; // 静态数组：编译时容量固定
    int length;             // 当前元素个数
} SqList_Static;` },
      c2: { name: "initlist.c", src: String.raw`#include <stdlib.h>          // 参考图红框强调：malloc/free/realloc 必须包含此头文件

#define InitSize 10          // 默认初始容量为 10 个元素
typedef struct {
    int *data;               // 指向动态分配数组的指针（对应本讲义 ElemType *elem）
    int MaxSize;             // 顺序表最大容量（对应 listsize）
    int length;              // 顺序表当前长度
} SeqList;

void InitList(SeqList &L) {  // 初始化：申请一片连续存储空间
    L.data = (int *)malloc(InitSize * sizeof(int)); // 申请可存 InitSize 个 int 的空间
    L.length = 0;            // 当前还没有元素
    L.MaxSize = InitSize;    // 初始容量 = InitSize
}

// 参考图扩容函数：再 malloc 一块更大的、把旧数据逐个复制过去、free 旧空间
void IncreaseSize(SeqList &L, int len) {       // 容量增加 len 个元素
    int *p = L.data;                           // ① 先保存旧数组地址，别丢
    L.data = (int *)malloc((L.MaxSize + len) * sizeof(int)); // ② 申请新的大数组
    for (int i = 0; i < L.length; i++) {       // ③ 把旧数组里的 length 个元素复制过去
        L.data[i] = p[i];
    }
    L.MaxSize = L.MaxSize + len;               // ④ 更新容量
    free(p);                                   // ⑤ 释放旧内存，否则内存泄漏
}

int main() {
    SeqList L;                 // 声明顺序表变量（此时成员未初始化）
    InitList(L);               // 初始化：容量 10，长度 0
    // ... 往顺序表中随便插入几个元素 ...
    IncreaseSize(L, 5);        // 扩容：容量从 10 变 15，旧数据保留
    return 0;
}` },
      c3: { name: "increasesize.c", src: String.raw`// 将顺序表 L 的容量增加 len 个元素
Status IncreaseSize(SqList &L, int len) {
    ElemType *p = (ElemType *)realloc(L.elem, (L.listsize + len) * sizeof(ElemType));
    if (p == NULL) return OVERFLOW; // 失败：L.elem 仍指向原内存，未破坏原表
    L.elem = p;                     // 成功：更新基址（可能已搬到新地址）
    L.listsize = L.listsize + len;  // 更新容量，length 不变
    return OK;
}` },
      c4: { name: "initlist.c", src: String.raw`#include <stdio.h>       // printf
#include <stdlib.h>      // malloc/realloc/free

#define OK 1             // 操作成功
#define ERROR 0          // 操作失败
#define OVERFLOW -2      // 内存分配失败
#define INITSIZE 5       // 初始容量（元素个数），设小一点方便演示扩容
#define INCREMENT 3      // 每次扩容增加的容量

typedef int Status;      // 函数返回状态类型
typedef int ElemType;    // 元素类型，本模板以 int 为例

typedef struct {
    ElemType *elem;      // 动态数组基址（堆上连续空间首地址）
    int length;          // 当前元素个数（表长）
    int listsize;        // 当前分配容量（最多能存多少个元素）
} SqList;

// ① 初始化顺序表：申请 INITSIZE 个元素的连续空间，长度置 0
Status InitList(SqList &L) {
    L.elem = (ElemType *)malloc(INITSIZE * sizeof(ElemType)); // 申请堆空间
    if (L.elem == NULL) return OVERFLOW;                     // 判空，失败返回溢出
    L.length = 0;                                            // 空表，长度为 0
    L.listsize = INITSIZE;                                   // 初始容量
    return OK;
}

// ② 扩容：容量增加 len 个元素（realloc 可能搬家并自动复制旧数据）
Status IncreaseSize(SqList &L, int len) {
    ElemType *p = (ElemType *)realloc(L.elem, (L.listsize + len) * sizeof(ElemType));
    if (p == NULL) return OVERFLOW;   // 扩容失败：旧内存仍有效
    L.elem = p;                       // 更新基址
    L.listsize += len;                // 更新容量，length 不变
    return OK;
}

// ③ 销毁顺序表：释放堆空间并清零成员，防止悬空指针
void DestroyList(SqList &L) {
    if (L.elem != NULL) free(L.elem);
    L.elem = NULL;
    L.length = 0;
    L.listsize = 0;
}

// ④ 取值：取第 i 个元素（教材位置从 1 开始），成功通过 e 带回
Status GetElem(SqList L, int i, ElemType &e) {
    if (i < 1 || i > L.length) return ERROR; // 合法范围 1..length
    e = L.elem[i - 1];                       // 第 i 个元素对应数组下标 i-1
    return OK;
}

// ⑤ 按值查找：找到返回位置序号（1..length），找不到返回 0
int LocateElem(SqList L, ElemType e) {
    for (int i = 0; i < L.length; i++) {     // 顺序扫描整个表
        if (L.elem[i] == e) return i + 1;    // 下标 i → 位置 i+1
    }
    return 0;                                // 查找失败
}

// ⑥ 插入：在第 i 个位置之前插入元素 e（合法 i 为 1..length+1）
Status ListInsert(SqList &L, int i, ElemType e) {
    if (i < 1 || i > L.length + 1) return ERROR; // 位置不合法
    if (L.length >= L.listsize) {               // 表满了，先扩容
        if (IncreaseSize(L, INCREMENT) != OK) return OVERFLOW;
    }
    for (int j = L.length - 1; j >= i - 1; j--) { // 从最后一个元素开始依次后移
        L.elem[j + 1] = L.elem[j];                // 后移一格，腾出下标 i-1
    }
    L.elem[i - 1] = e;                          // 放入新元素
    L.length++;                                 // 表长加 1
    return OK;
}

// ⑦ 删除：删除第 i 个元素（合法 1..length），被删元素通过 e 带回
Status ListDelete(SqList &L, int i, ElemType &e) {
    if (i < 1 || i > L.length) return ERROR; // 位置不合法
    e = L.elem[i - 1];                       // 先保存被删元素
    for (int j = i; j < L.length; j++) {     // 从第 i+1 个元素开始依次前移
        L.elem[j - 1] = L.elem[j];           // 前移一格覆盖被删位置
    }
    L.length--;                              // 表长减 1
    return OK;
}

// ⑧ 输出顺序表所有元素
void PrintList(SqList L) {
    for (int i = 0; i < L.length; i++) {
        printf("%d ", L.elem[i]);
    }
    printf("\n");
}

int main() {
    SqList L;
    if (InitList(L) != OK) return 1;         // 初始化：容量 5，长度 0

    // 依次在表尾插入 10,20,30,40,50（i = length+1）
    for (int x = 10; x <= 50; x += 10) {
        ListInsert(L, L.length + 1, x);
    }
    printf("插入 5 个元素后: ");
    PrintList(L);                            // 10 20 30 40 50
    printf("length=%d, listsize=%d\n", L.length, L.listsize); // 5, 5

    // 在第 3 个位置插入 99，此时 length=5>=listsize=5，触发扩容到 8
    ListInsert(L, 3, 99);
    printf("第3位插入99后: ");
    PrintList(L);                            // 10 20 99 30 40 50
    printf("length=%d, listsize=%d\n", L.length, L.listsize); // 6, 8

    // 删除第 2 个元素（20），被删元素带回 e
    ElemType e;
    if (ListDelete(L, 2, e) == OK) {
        printf("删除的元素是: %d\n", e);      // 20
    }
    printf("删除第2位后: ");
    PrintList(L);                            // 10 99 30 40 50

    // 取值与查找测试
    ElemType v;
    if (GetElem(L, 4, v) == OK) printf("第4个元素: %d\n", v); // 40
    printf("40 的位置: %d\n", LocateElem(L, 40));             // 4
    printf("77 的位置: %d\n", LocateElem(L, 77));             // 0（未找到）

    DestroyList(L);                          // 释放动态内存
    return 0;
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>2.2.1 顺序表的定义与随机存取</h3>
  <div class="prose">
<p><b>直觉</b>：顺序表就是把线性表的元素<b>挨个放进一排连续的格子</b>里。因为每个格子一样大且连续，知道第一个格子的地址，就能用公式直接算出第 $i$ 个格子的地址——这叫<b>随机存取</b>，取任意位置元素都是 $O(1)$。</p>
<p><b>地址公式</b>：设首元素 $a_1$ 的地址为 $\mathrm{Loc}(a_1)=\mathrm{base}$，每个元素占 $L$ 个存储单元，则</p>
<div class="formula">$$\mathrm{Loc}(a_i)=\mathrm{Loc}(a_1)+(i-1)\times L$$</div>
<p>所以<b>逻辑上相邻的元素在物理上也相邻</b>：顺序表用“物理位置相邻”表示逻辑关系。</p>
<p><b>静态顺序表（定长数组，了解即可）</b>：</p>
<div class="code-slot" data-code="c1"></div>
<p>缺点：容量写死，估计大了浪费内存，估计小了溢出（插入时 <code>length == MAXSIZE</code> 就放不下）。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>2.2.2 顺序表的动态分配（SnowShot 参考图核心）</h3>
  <div class="prose">
<p><b>直觉</b>：动态顺序表不在结构体里放死数组，而是只放<b>一个指针 <code>elem</code> + 当前长度 <code>length</code> + 当前容量 <code>listsize</code></b> 三个成员。初始化时用 <code>malloc</code> 申请一小块连续内存；元素装满了，用 <code>realloc</code>（或参考图里的“再 <code>malloc</code> 一块更大的 + 复制旧数据 + <code>free</code> 旧块”）扩容。就像书架不够用了，换一个更大的书架，把旧书全部搬过去。</p>
<h4>① 三个成员分别是什么</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>成员</th><th>含义</th><th>类比</th></tr></thead><tbody>
<tr><td><code>ElemType *elem</code></td><td>指向动态数组首元素的<b>基址指针</b>（堆内存）</td><td>书架的起始位置</td></tr>
<tr><td><code>int length</code></td><td>当前实际存放的元素个数（表长）</td><td>书架上当前有几本书</td></tr>
<tr><td><code>int listsize</code></td><td>当前申请的容量（最多能放几个元素，单位是<b>元素个数</b>，不是字节数）</td><td>书架一共几层格子</td></tr>
</tbody></table></div>
<div class="formula"><p><b>命名对照</b>：本讲义及严蔚敏第 2 版用 <code>elem / length / listsize</code>；<b>SnowShot 参考图（王道考研）用的是 <code>data / length / MaxSize</code></b>，三个成员含义一一对应：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">本讲义（教材第2版）        SnowShot / 王道版
ElemType *elem       ≡     int *data;          // 动态数组指针
int length           ≡     int length;         // 当前长度
int listsize         ≡     int MaxSize;        // 最大容量（元素个数）</pre>
<p>考试题目若给的是 <code>SqList</code> 且成员叫 <code>data/MaxSize/length</code>，照题目成员名写即可；算法思想完全一样。</p></div>
<h4>② 参考图逐行解读：<code>InitList</code>、<code>IncreaseSize</code>、<code>main</code></h4>
<p>SnowShot 图（王道动态分配）的核心代码与注释：</p>
<div class="code-slot" data-code="c2"></div>
<p><b>逐步拆解 <code>IncreaseSize(L, 5)</code>（假设扩容前 <code>MaxSize=10, length=6</code>，元素为 <code>10 20 30 40 50 60</code>）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>代码</th><th>内存变化（示意）</th><th>关键说明</th></tr></thead><tbody>
<tr><td>扩容前</td><td>—</td><td><code>L.data → [10,20,30,40,50,60,\_,\_,\_,\_]</code>，<code>length=6, MaxSize=10</code></td><td>旧数组在堆上</td></tr>
<tr><td>①</td><td><code>int *p = L.data;</code></td><td><code>p</code> 和 <code>L.data</code> 都指向旧数组</td><td>保存旧地址，否则下面覆盖 <code>L.data</code> 后旧数组找不回来</td></tr>
<tr><td>②</td><td><code>L.data = malloc((10+5)*sizeof(int));</code></td><td><code>L.data → [\_×15]</code>（新数组），<code>p</code> 仍指旧数组</td><td>新容量 15，旧数据暂未过来</td></tr>
<tr><td>③</td><td><code>for(i=0;i&lt;6;i++) L.data[i]=p[i];</code></td><td>新数组前 6 格变为 <code>10,20,30,40,50,60</code>，后 9 格未初始化</td><td>只复制 <code>length</code> 个有效元素，不是 <code>MaxSize</code> 个</td></tr>
<tr><td>④</td><td><code>L.MaxSize = 10 + 5;</code></td><td><code>MaxSize=15</code></td><td>容量更新；<code>length</code> 仍为 6，不变</td></tr>
<tr><td>⑤</td><td><code>free(p);</code></td><td>旧 10 格数组被系统回收</td><td>不释放就内存泄漏；此后不能再访问 <code>p</code></td></tr>
</tbody></table></div>
<p>扩容后逻辑状态：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">扩容前（容量 10，长度 6）：
L.data ──→ [10][20][30][40][50][60][ ][ ][ ][ ]

调用 IncreaseSize(L, 5) 后（容量 15，长度 6）：
L.data ──→ [10][20][30][40][50][60][ ][ ][ ][ ][ ][ ][ ][ ][ ]
（旧数组已被 free，原地址失效）</pre>
<h4>③ 用 <code>realloc</code> 实现扩容（更简洁，本讲义代码模板采用）</h4>
<p><b>直觉</b>：<code>realloc(L.elem, newCapacity * sizeof(ElemType))</code> 一句话完成“申请新空间 + 复制旧数据 + 自动释放旧空间”（原地能扩就原地扩，不行就搬家）。但必须用<b>临时指针</b>接返回值，防止失败丢失原指针。</p>
<div class="code-slot" data-code="c3"></div>
<p><b>两种扩容写法对照</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>写法</th><th>核心代码</th><th>优点/注意</th></tr></thead><tbody>
<tr><td>参考图：<code>malloc</code> + 循环复制 + <code>free</code></td><td>见上面 SnowShot 代码</td><td>过程清晰，考试爱考“复制后要 <code>free(p)</code>”；需要手动复制</td></tr>
<tr><td>标准库 <code>realloc</code></td><td><code>ElemType *p = realloc(L.elem, newSize); if(p) L.elem = p;</code></td><td>代码短，自动复制并释放旧块；<b>必须判 <code>p==NULL</code></b>，失败时旧内存仍有效</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑 1</b>：扩容前把 <code>L.elem</code> 直接 <code>realloc</code> 赋值（<code>L.elem = realloc(L.elem, ...)</code>），一旦返回 <code>NULL</code>，原来的 <code>L.elem</code> 就丢了（内存泄漏，表也无法使用）。必须先用临时指针 <code>p</code> 接。 <b>⚠️ 易错坑 2</b>：<code>sizeof(int)</code> / <code>sizeof(ElemType)</code> 不能漏，<code>malloc</code>/<code>realloc</code> 参数单位是<b>字节</b>；而 <code>listsize</code> 是<b>元素个数</b>。 <b>⚠️ 易错坑 3</b>：扩容后只更新 <code>listsize</code>（容量），<b>不要改 <code>length</code></b>；<code>length</code> 仍是有效元素个数。 <b>⚠️ 易错坑 4</b>：参考图 <code>IncreaseSize</code> 里复制循环用 <code>i &lt; L.length</code>，不是 <code>i &lt; L.MaxSize</code>——旧数组里只有 <code>length</code> 个有效元素，复制多了会读到未初始化垃圾值（如果旧容量大于 length）。 <b>⚠️ 易错坑 5</b>：释放旧空间是 <code>free(p)</code> 不是 <code>free(L.data)</code>！顺序别写反。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>2.2.3 顺序表完整可编译代码模板（动态分配版）</h3>
  <div class="prose">
<div class="formula"><p>以下代码保存为 <code>sqlist.cpp</code>，用 <code>g++ -o sqlist sqlist.cpp &amp;&amp; sqlist</code> 编译运行。包含 <code>InitList</code>、<code>IncreaseSize</code>、<code>GetElem</code>、<code>LocateElem</code>、<code>ListInsert</code>、<code>ListDelete</code>、<code>PrintList</code>、<code>DestroyList</code> 与 <code>main</code> 小测试。</p></div>
<div class="code-slot" data-code="c4"></div>
<p><b>预期输出</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">插入 5 个元素后: 10 20 30 40 50
length=5, listsize=5
第3位插入99后: 10 20 99 30 40 50
length=6, listsize=8
删除的元素是: 20
删除第2位后: 10 99 30 40 50
第4个元素: 40
40 的位置: 4
77 的位置: 0</pre>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>2.2.4 顺序表插入/删除手算逐步模板与移动次数公式</h3>
  <div class="prose">
<h4>① 插入：<code>ListInsert(L, i, e)</code> 逐步拆解</h4>
<p>设 <code>L = (10, 20, 30, 40)</code>，<code>length=4</code>，在第 3 个位置插入 <code>25</code>（即变成 <code>10, 20, 25, 30, 40</code>）。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>操作</th><th>数组状态（下标 0..4）</th><th>说明</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td><code>[10, 20, 30, 40, _]</code>，<code>length=4</code></td><td>第 3 个位置对应下标 <code>i-1=2</code></td></tr>
<tr><td>1</td><td>合法性检查</td><td><code>1 ≤ 3 ≤ 4+1</code> 合法</td><td><code>i</code> 合法范围 <code>1..length+1</code>（可插在表尾之后）</td></tr>
<tr><td>2</td><td>容量检查</td><td><code>length=4 &lt; listsize</code> 不扩容</td><td>满则先 <code>IncreaseSize</code></td></tr>
<tr><td>3</td><td><code>j=length-1=3</code>：<code>elem[4]=elem[3]</code></td><td><code>[10, 20, 30, 40, 40]</code></td><td>40 后移一格</td></tr>
<tr><td>4</td><td><code>j=2</code>：<code>elem[3]=elem[2]</code></td><td><code>[10, 20, 30, 30, 40]</code></td><td>30 后移一格</td></tr>
<tr><td>5</td><td>循环结束（<code>j=1 &lt; i-1=2</code>）</td><td><code>[10, 20, _, 30, 40]</code></td><td>下标 2 空出</td></tr>
<tr><td>6</td><td><code>elem[i-1]=elem[2]=25</code>，<code>length=5</code></td><td><code>[10, 20, 25, 30, 40]</code></td><td>插入完成</td></tr>
</tbody></table></div>
<p><b>插入移动元素次数公式</b>：</p>
<ul>
<li>在第 $i$ 个位置之前插入（$1\le i\le n+1$），需要把原来第 $i$ 到第 $n$ 个元素后移，共移动 $n-i+1$ 个元素；<br>• 插在表头 $i=1$：移动 $n$ 个（最慢）；<br>• 插在表尾之后 $i=n+1$：移动 $0$ 个（最快）。</li>
<li>假设在 $n+1$ 个合法位置等概率插入，平均移动次数：<br>$$\frac{1}{n+1}\sum_{i=1}^{n+1}(n-i+1)=\frac{1}{n+1}\cdot\frac{n(n+1)}{2}=\frac{n}{2}$$<br>所以插入平均时间复杂度 $O(n)$。</li>
</ul>
<div class="formula"><p><b>真题填空</b>：在长度为 $n$ 的顺序表中第 $i$ 个元素（$1\le i\le n$）之前插入一个元素，需向后移动 <b>$n-i+1$</b> 个元素（2016-2017、2019-2020、2020-2021 均考）。</p></div>
<h4>② 删除：<code>ListDelete(L, i, e)</code> 逐步拆解</h4>
<p>设 <code>L = (10, 20, 25, 30, 40)</code>，<code>length=5</code>，删除第 3 个元素（25）。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>操作</th><th>数组状态（下标 0..4）</th><th>说明</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td><code>[10, 20, 25, 30, 40]</code>，<code>length=5</code></td><td>第 3 个元素下标 <code>i-1=2</code></td></tr>
<tr><td>1</td><td>合法性检查</td><td><code>1 ≤ 3 ≤ 5</code> 合法</td><td>删除合法范围 <code>1..length</code></td></tr>
<tr><td>2</td><td><code>e = elem[2]</code></td><td><code>e=25</code>，数组暂不变</td><td>先保存被删元素</td></tr>
<tr><td>3</td><td><code>j=i=3</code>：<code>elem[2]=elem[3]</code></td><td><code>[10, 20, 30, 30, 40]</code></td><td>30 前移</td></tr>
<tr><td>4</td><td><code>j=4</code>：<code>elem[3]=elem[4]</code></td><td><code>[10, 20, 30, 40, 40]</code></td><td>40 前移</td></tr>
<tr><td>5</td><td>循环结束（<code>j=5</code> 不 <code>&lt; length=5</code>）；<code>length--</code></td><td><code>[10, 20, 30, 40]</code>（有效长度 4）</td><td>尾格 40 视为无效</td></tr>
</tbody></table></div>
<p><b>删除移动元素次数公式</b>：</p>
<ul>
<li>删除第 $i$ 个元素（$1\le i\le n$），需要把它后面的第 $i+1$ 到第 $n$ 个元素整体前移，移动 $n-i$ 个；<br>• 删除表头 $i=1$：移动 $n-1$ 个（最慢）；<br>• 删除表尾 $i=n$：移动 $0$ 个（最快）。</li>
<li>等概率在 $n$ 个位置删除，平均移动次数：<br>$$\frac{1}{n}\sum_{i=1}^{n}(n-i)=\frac{1}{n}\cdot\frac{n(n-1)}{2}=\frac{n-1}{2}$$<br>所以删除平均时间复杂度 $O(n)$。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：插入平均是 $\frac{n}{2}$，删除平均是 $\frac{n-1}{2}$，不要记混；移动次数都不含“插入/删除元素本身”的那一次。时间复杂度均为 $O(n)$，但具体次数公式是填空/计算题常考。</div></div></div></div>
<h4>③ 按值查找 <code>LocateElem</code> 逐步拆解与平均次数</h4>
<p>对 <code>L = (25, 34, 57, 16, 48)</code> 查找 <code>57</code>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>比较轮次</th><th>下标 i</th><th><code>elem[i]</code></th><th>是否等于 57</th><th>说明</th></tr></thead><tbody>
<tr><td>第 1 次</td><td>0</td><td>25</td><td>否</td><td>继续</td></tr>
<tr><td>第 2 次</td><td>1</td><td>34</td><td>否</td><td>继续</td></tr>
<tr><td>第 3 次</td><td>2</td><td>57</td><td>是</td><td>返回位置 <code>i+1=3</code></td></tr>
</tbody></table></div>
<ul>
<li>最好情况：第 1 个元素就相等，比较 $1$ 次，$O(1)$；</li>
<li>最坏情况：最后一个才相等或找不到，比较 $n$ 次，$O(n)$；</li>
<li>平均情况（等概率成功）：比较 $\frac{1+2+\cdots+n}{n}=\frac{n+1}{2}$ 次，$O(n)$；</li>
<li>空间复杂度 $O(1)$（只借用 <code>i</code>）。</li>
</ul>
<h4>④ 顺序表操作的复杂度汇总</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>操作</th><th>最好</th><th>最坏</th><th>平均</th><th>空间复杂度</th></tr></thead><tbody>
<tr><td><code>GetElem</code> 按位置取值</td><td>$O(1)$</td><td>$O(1)$</td><td>$O(1)$</td><td>$O(1)$</td></tr>
<tr><td><code>LocateElem</code> 按值查找</td><td>$O(1)$</td><td>$O(n)$</td><td>$\frac{n+1}{2}=O(n)$</td><td>$O(1)$</td></tr>
<tr><td><code>ListInsert</code> 插入</td><td>$O(1)$（表尾插）</td><td>$O(n)$（表头插，移动 $n$ 个）</td><td>移动 $n/2$ 个，$O(n)$</td><td>$O(1)$</td></tr>
<tr><td><code>ListDelete</code> 删除</td><td>$O(1)$（删表尾）</td><td>$O(n)$（删表头，移动 $n-1$ 个）</td><td>移动 $(n-1)/2$ 个，$O(n)$</td><td>$O(1)$</td></tr>
<tr><td>扩容 <code>IncreaseSize</code></td><td>—</td><td>—</td><td>$O(n)$（复制元素）</td><td>$O(n)$（临时/新数组）</td></tr>
</tbody></table></div>
<div class="formula"><p><b>提示</b>：顺序表插入/删除的空间复杂度是 $O(1)$（都在原数组上挪动，没有开辅助数组）；扩容那一下需要新空间，但表本身的存储空间不算“辅助空间”。考试若问“顺序表插入算法空间复杂度”答 $O(1)$。</p></div>
  </div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>2.2.5 顺序表易错坑总结</h3>
  <div class="prose">
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑 1（下标错位）</b>：<code>GetElem</code>、<code>ListDelete</code> 的 <code>i</code> 从 1 开始，数组下标为 <code>i-1</code>；插入循环中 <code>j</code> 从 <code>length-1</code> 到 <code>i-1</code>，写回 <code>elem[j+1]=elem[j]</code>。 <b>⚠️ 易错坑 2（插入循环方向）</b>：插入必须<b>从后往前</b>移（<code>j</code> 递减）；如果从前往后移，前面的元素会反复覆盖后面的元素。删除必须<b>从前往后</b>移（<code>j</code> 递增），如果从后往前移会把已前移的元素又覆盖掉。 <b>⚠️ 易错坑 3（插入范围）</b>：<code>i</code> 合法范围是 <code>1 &lt;= i &lt;= length+1</code>（共有 <code>length+1</code> 个空位可插）；<code>GetElem</code>/<code>ListDelete</code> 的 <code>i</code> 合法范围是 <code>1 &lt;= i &lt;= length</code>。 <b>⚠️ 易错坑 4（判满时机）</b>：<code>ListInsert</code> 先判断 <code>length &gt;= listsize</code> 再扩容；若先写 <code>elem[length]=e</code> 再扩容会越界。 <b>⚠️ 易错坑 5（动态成员命名）</b>：用 <code>malloc</code> 是 <code>(ElemType *)malloc(n * sizeof(ElemType))</code>，别忘强转和 <code>sizeof</code>；用 <code>realloc</code> 先接临时指针；释放用 <code>free</code> 后置 <code>NULL</code>。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s2-3 单链表基础：结点、基本操作与头插/尾插建表 ==================== */
  "s2-3": {
    codes: {
      c1: { name: "initlist.c", src: String.raw`#include <stdio.h>       // printf
#include <stdlib.h>      // 若改用 malloc/free 需要

#define OK 1             // 成功
#define ERROR 0          // 失败

typedef int Status;      // 状态返回类型
typedef int ElemType;    // 数据元素类型

typedef struct LNode {   // 单链表结点定义
    ElemType data;       // 数据域：存元素值
    struct LNode *next;  // 指针域：指向直接后继结点
} LNode, *LinkList;      // LNode 是结点类型，LinkList 是结点指针类型

// ① 初始化：创建头结点，得到带头结点的空表
Status InitList(LinkList &L) {
    L = new LNode;       // 申请头结点（C 风格：L=(LNode*)malloc(sizeof(LNode));）
    if (L == NULL) return ERROR;
    L->next = NULL;      // 空表：头结点 next 为 NULL
    return OK;
}

// ② 销毁链表：从头到尾释放每个结点（包括头结点）
void DestroyList(LinkList &L) {
    LinkList p;
    while (L != NULL) {
        p = L;           // p 记住当前结点
        L = L->next;     // L 先走向下一个结点
        delete p;        // 再释放当前结点
    }
}

// ③ 头插法建表：读入数组 a，每个新结点插到头结点之后
//    结果顺序与输入顺序相反
void CreateList_Head(LinkList &L, const ElemType a[], int n) {
    InitList(L);                     // 先建头结点
    for (int i = 0; i < n; i++) {
        LinkList s = new LNode;      // 申请新结点
        s->data = a[i];              // 存数据
        s->next = L->next;           // 新结点先接上原首元结点
        L->next = s;                 // 头结点再指向新结点
    }
}

// ④ 尾插法建表：尾指针 r 始终指向当前最后一个结点
//    结果顺序与输入顺序相同
void CreateList_Tail(LinkList &L, const ElemType a[], int n) {
    InitList(L);                     // 先建头结点
    LinkList r = L;                  // r 是尾指针，初始指向头结点
    for (int i = 0; i < n; i++) {
        LinkList s = new LNode;      // 申请新结点
        s->data = a[i];              // 存数据
        s->next = NULL;              // 新尾结点的 next 置空
        r->next = s;                 // 旧尾结点的 next 指向新结点
        r = s;                       // r 更新为新尾
    }
}

// ⑤ 取值：取第 i 个结点（i 从 1 开始）的元素值，通过 e 带回
Status GetElem(LinkList L, int i, ElemType &e) {
    LinkList p = L->next;    // p 指向首元结点（第 1 个元素结点）
    int j = 1;               // j 记录 p 当前指向第几个结点
    while (p != NULL && j < i) { // 顺链向后找，直到第 i 个或走到表尾
        p = p->next;
        ++j;
    }
    if (p == NULL || j > i) return ERROR; // 第 i 个结点不存在
    e = p->data;             // 取出元素值
    return OK;
}

// ⑥ 按值查找：返回第一个值为 e 的结点指针，找不到返回 NULL
LNode *LocateElem(LinkList L, ElemType e) {
    LinkList p = L->next;            // 从首元结点开始
    while (p != NULL && p->data != e) // 没找到且没到表尾就继续
        p = p->next;
    return p;                        // 找到返回结点地址，否则返回 NULL
}

// ⑦ 插入：在第 i 个位置（1..length+1）插入元素 e
Status ListInsert(LinkList &L, int i, ElemType e) {
    if (i < 1) return ERROR;         // 位置不合法
    LinkList p = L;                  // p 从头结点开始，目标是找第 i-1 个结点
    int j = 0;                       // j 为 p 当前指向的结点序号（头结点算第 0 个）
    while (p != NULL && j < i - 1) { // 向后走 i-1 步找 ai-1
        p = p->next;
        ++j;
    }
    if (p == NULL) return ERROR;     // 第 i-1 个结点不存在（i 超过 length+1）
    LinkList s = new LNode;          // 生成新结点
    s->data = e;                     // 存入数据
    s->next = p->next;               // ① 新结点先接上原 ai
    p->next = s;                     // ② 前驱 ai-1 再指向新结点
    return OK;
}

// ⑧ 删除：删除第 i 个结点（1..length），被删元素通过 e 带回
Status ListDelete(LinkList &L, int i, ElemType &e) {
    if (i < 1) return ERROR;
    LinkList p = L;                  // 从头结点出发找第 i-1 个结点
    int j = 0;
    while (p->next != NULL && j < i - 1) { // 停止时 p 指向 ai-1（若存在）
        p = p->next;
        ++j;
    }
    if (p->next == NULL) return ERROR;     // 第 i 个结点不存在
    LinkList q = p->next;            // q 指向要删除的 ai
    e = q->data;                     // 保存被删元素值
    p->next = q->next;               // 前驱绕过 q，指向 q 的后继
    delete q;                        // 释放 q 结点（malloc 版用 free(q)）
    return OK;
}

// ⑨ 输出单链表所有元素
void PrintList(LinkList L) {
    LinkList p = L->next;            // 从首元结点开始
    while (p != NULL) {
        printf("%d ", p->data);
        p = p->next;
    }
    printf("\n");
}

int main() {
    LinkList L = NULL;
    ElemType a[] = {10, 20, 30};

    // 尾插法：顺序保持 10 20 30
    CreateList_Tail(L, a, 3);
    printf("尾插法建表: ");
    PrintList(L);                         // 10 20 30

    // 头插法：顺序倒置为 30 20 10
    LinkList H = NULL;
    CreateList_Head(H, a, 3);
    printf("头插法建表: ");
    PrintList(H);                         // 30 20 10
    DestroyList(H);

    // 插入：在第 2 个位置插 15 → 10 15 20 30
    ListInsert(L, 2, 15);
    printf("第2位插入15: ");
    PrintList(L);                         // 10 15 20 30

    // 删除：删除第 3 个元素（20）
    ElemType e;
    if (ListDelete(L, 3, e) == OK) printf("删除的元素: %d\n", e); // 20
    printf("删除第3位后: ");
    PrintList(L);                         // 10 15 30

    // 取值与按值查找
    ElemType v;
    if (GetElem(L, 2, v) == OK) printf("第2个元素: %d\n", v); // 15
    LNode *p = LocateElem(L, 30);
    printf("30 的结点地址是否非空: %d\n", p != NULL);          // 1
    printf("77 查找结果是否为空: %d\n", LocateElem(L, 77) == NULL); // 1

    DestroyList(L);                       // 释放全部结点
    return 0;
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>2.3.1 结点、头指针、头结点、首元结点</h3>
  <div class="prose">
<p><b>直觉</b>：单链表像一列<b>寻宝火车</b>：每节车厢（结点）里放两样东西——货物（数据域 <code>data</code>）和一张写着“下一节车厢在哪”的纸条（指针域 <code>next</code>）。车厢在内存里可以随便停，不用连续；只要知道车头在哪（头指针），顺着纸条一节节找下去就能找到所有车厢。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">结点结构：
┌──────────────┬──────────────┐
│   data 数据域 │  next 指针域 │──→ 下一个结点的地址
└──────────────┴──────────────┘</pre>
<p><b>带头结点单链表的逻辑图</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">L（头指针） → [ 头结点 ] → [a1 首元结点] → [a2] → [a3] → ∧(NULL)
                  ↑              ↑
              头结点         首元结点</pre>
<div class="tb-wrap"><table class="tb"><thead><tr><th>术语</th><th>定义</th><th>易错点</th></tr></thead><tbody>
<tr><td><b>结点</b></td><td>数据元素的存储映像，由数据域 <code>data</code> 和指针域 <code>next</code> 组成</td><td>链表长度<b>不计头结点</b></td></tr>
<tr><td><b>头指针</b></td><td>指向链表<b>第一个结点</b>的指针（通常指向头结点）</td><td>头指针是“指针变量”，不是结点；有头指针链表才存在</td></tr>
<tr><td><b>头结点</b></td><td>头指针所指的第一个结点，位于首元结点之前；数据域可存附加信息（如表长）也可空，<b>不计入表长</b></td><td>头结点不是首元结点！</td></tr>
<tr><td><b>首元结点</b></td><td>链表中存储<b>第一个数据元素 $a_1$</b> 的结点，即 <code>L-&gt;next</code></td><td>空表时首元结点不存在，<code>L-&gt;next == NULL</code></td></tr>
</tbody></table></div>
<p><b>为什么设置头结点？</b>（选择题/简答题常考）</p>
<ol>
<li><b>统一首元结点和其他结点的操作</b>：在第 1 个位置插入/删除时，不需要专门改头指针 <code>L</code>，和中间位置一样改前驱结点的 <code>next</code> 即可；</li>
<li><b>空表和非空表统一</b>：空表 <code>L-&gt;next == NULL</code>，不需要把“头指针为空”和“头结点 next 为空”分开处理；</li>
<li>头结点的数据域可以存放表长等附加信息（但不算作线性表元素）。</li>
</ol>
<p><b>重要性质</b>：</p>
<ul>
<li>单链表是<b>顺序存取</b>结构：找第 $i$ 个结点必须从头指针出发顺着 <code>next</code> 走 $i-1$ 步，$O(n)$，<b>不能随机存取</b>；</li>
<li>已知某结点指针 <code>p</code> 时，在它<b>后面</b>插入/删除其后继是 $O(1)$；但在它<b>前面</b>插入/删除它自己需要找前驱，$O(n)$；</li>
<li>存储密度 $=\dfrac{\text{结点数据本身占的空间}}{\text{结点总空间}}&lt;1$（因为每个结点都要额外存指针）；2018-2019 判断“单链表的存储密度小于 1”是<b>对</b>的；</li>
<li>逻辑相邻的结点物理位置不一定相邻；插入/删除不需要移动元素，只改指针。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：<code>LinkList L</code> 定义的是<b>头指针</b>，空表（带头结点）判断是 <code>L-&gt;next == NULL</code>，不是 <code>L == NULL</code>；不带头结点空表才是 <code>L == NULL</code>。遍历时 <code>p = L-&gt;next</code> 从首元结点开始，循环条件 <code>while (p != NULL)</code>，不要写成 <code>while (p-&gt;next != NULL)</code>（会漏掉最后一个结点且在空表崩溃）。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>2.3.2 单链表基本操作完整可编译代码</h3>
  <div class="prose">
<div class="formula"><p>保存为 <code>linklist_basic.cpp</code>，<code>g++ -o linklist_basic linklist_basic.cpp</code> 编译运行。包含头文件、<code>#define</code>、<code>typedef</code>、<code>InitList</code>、<code>CreateList_Tail</code>、<code>CreateList_Head</code>、<code>GetElem</code>、<code>LocateElem</code>、<code>ListInsert</code>、<code>ListDelete</code>、<code>PrintList</code>、<code>DestroyList</code> 和 <code>main</code> 小测试。</p></div>
<div class="code-slot" data-code="c1"></div>
<p><b>预期输出</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">尾插法建表: 10 20 30
头插法建表: 30 20 10
第2位插入15: 10 15 20 30
删除的元素: 20
删除第3位后: 10 15 30
第2个元素: 15
30 的结点地址是否非空: 1
77 查找结果是否为空: 1</pre>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>2.3.3 头插法与尾插法建表：指针移动逐步图</h3>
  <div class="prose">
<h4>① 头插法（前插法，<code>CreateList_Head</code>）</h4>
<p><b>输入</b> <code>a = {1, 2, 3}</code>。<b>核心</b>：每个新结点都插到<b>头结点之后、当前首元结点之前</b>，所以先读入的反而排到最后（<b>逆序</b>）。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">初始： L → [头] → ∧

读入 1：
  s1 → [1] → ∧
  s1-&gt;next = L-&gt;next;  // s1-&gt;next = NULL
  L-&gt;next = s1;
  L → [头] → [1] → ∧

读入 2：
  s2 → [2] → [1] → ∧
  s2-&gt;next = L-&gt;next;  // s2-&gt;next = s1
  L-&gt;next = s2;
  L → [头] → [2] → [1] → ∧

读入 3：
  s3 → [3] → [2] → [1] → ∧
  s3-&gt;next = L-&gt;next;  // s3-&gt;next = s2
  L-&gt;next = s3;
  L → [头] → [3] → [2] → [1] → ∧   （完成，逆序）</pre>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>读入元素</th><th><code>s-&gt;next</code> 指向</th><th><code>L-&gt;next</code> 指向</th><th>头结点后的链表（逻辑内容）</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td>—</td><td>NULL</td><td>空</td></tr>
<tr><td>第 1 轮</td><td>1</td><td>NULL</td><td>s1</td><td>1</td></tr>
<tr><td>第 2 轮</td><td>2</td><td>s1</td><td>s2</td><td>2 → 1</td></tr>
<tr><td>第 3 轮</td><td>3</td><td>s2</td><td>s3</td><td>3 → 2 → 1</td></tr>
</tbody></table></div>
<p><b>两句指针操作顺序不能反</b>：必须先 <code>s-&gt;next = L-&gt;next;</code> 再 <code>L-&gt;next = s;</code>。若先 <code>L-&gt;next = s;</code>，原来的首元结点地址就丢了，新结点 <code>s-&gt;next</code> 变成未初始化/自环。</p>
<h4>② 尾插法（后插法，<code>CreateList_Tail</code>）</h4>
<p><b>输入</b> <code>a = {1, 2, 3}</code>。<b>核心</b>：保持一个尾指针 <code>r</code> 始终指向当前最后一个结点，初始 <code>r = L</code>（头结点）。新结点接在 <code>r</code> 后面，然后 <code>r</code> 后移。结果<b>保持原序</b>。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">初始： L → [头] → ∧
        ↑
        r（尾指针）

读入 1：
  s1 → [1] → ∧
  s1-&gt;next = NULL;
  r-&gt;next = s1;   // 头结点的 next 指向 s1
  r = s1;         // 尾指针移到 s1
  L → [头] → [1] → ∧
                  ↑
                  r

读入 2：
  s2 → [2] → ∧
  s2-&gt;next = NULL;
  r-&gt;next = s2;   // s1-&gt;next = s2
  r = s2;
  L → [头] → [1] → [2] → ∧
                        ↑
                        r

读入 3：
  s3 → [3] → ∧
  s3-&gt;next = NULL;
  r-&gt;next = s3;   // s2-&gt;next = s3
  r = s3;
  L → [头] → [1] → [2] → [3] → ∧   （完成，正序）</pre>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>读入元素</th><th><code>r-&gt;next</code> 接到</th><th><code>r</code> 更新为</th><th>头结点后的链表</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td>—</td><td>头结点</td><td>空</td></tr>
<tr><td>第 1 轮</td><td>1</td><td>s1</td><td>s1</td><td>1</td></tr>
<tr><td>第 2 轮</td><td>2</td><td>s2</td><td>s2</td><td>1 → 2</td></tr>
<tr><td>第 3 轮</td><td>3</td><td>s3</td><td>s3</td><td>1 → 2 → 3</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：尾插法必须维护尾指针 <code>r</code>；如果每次都从头遍历找尾再插，建表时间会变成 $O(n^2)$。头插法是 $O(n)$ 且自然逆序；题目若要求“建表后逆序”可直接用头插法，或者先尾插再逆置。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s2-4 单链表进阶：查找、插入、删除与 5 大高频算法 ==================== */
  "s2-4": {
    codes: {
      c1: { name: "reverselist.c", src: String.raw`// 就地逆置带头结点的单链表 L（不分配新结点）
void ReverseList(LinkList &L) {
    LinkList p = L->next;   // p 扫描原链表首元结点
    LinkList q;             // q 临时保存 p 的后继，防止断链
    L->next = NULL;         // 先把头结点与后面的链表断开，作为新链表
    while (p != NULL) {
        q = p->next;        // ① 先记住 p 的下一个结点
        p->next = L->next;  // ② p 头插到新链表：p 接上当前新链表首元
        L->next = p;        // ③ 头结点指向 p，p 成为新首元
        p = q;              // ④ p 移到原来下一个结点
    }
}` },
      c2: { name: "mergelist.c", src: String.raw`// 合并两个递增有序单链表 La、Lb，结果放在 Lc 中（递增，允许重复）
void MergeList(LinkList &La, LinkList &Lb, LinkList &Lc) {
    LinkList pa = La->next;      // pa 指向 La 当前待比较结点
    LinkList pb = Lb->next;      // pb 指向 Lb 当前待比较结点
    LinkList pc;                 // pc 指向合并后新链表的尾结点
    Lc = La;                     // 复用 La 的头结点作为 Lc 的头结点
    pc = Lc;                     // pc 初始指向头结点

    while (pa != NULL && pb != NULL) { // 两个表都还有结点
        if (pa->data <= pb->data) {    // pa 较小（相等时取 pa，保证稳定）
            pc->next = pa;             // 把 pa 结点接到 pc 后面
            pc = pa;                   // pc 后移到 pa
            pa = pa->next;             // pa 后移
        } else {
            pc->next = pb;             // pb 较小，接 pb
            pc = pb;
            pb = pb->next;
        }
    }
    pc->next = (pa != NULL ? pa : pb); // 剩余整串直接接上
    delete Lb;                         // 释放 Lb 的头结点（结点已复用）
    Lb = NULL;
}` },
      c3: { name: "s2_4_code3.c", src: String.raw`// 在 MergeList 的 while 循环中把 if 分支改为三等分：
if (pa->data < pb->data) {
    pc->next = pa; pc = pa; pa = pa->next;
} else if (pa->data > pb->data) {
    pc->next = pb; pc = pb; pb = pb->next;
} else {                          // 相等：保留 pa，删除 pb 的重复结点
    pc->next = pa; pc = pa; pa = pa->next;
    LinkList q = pb;
    pb = pb->next;
    delete q;
}` },
      c4: { name: "deleteduplicates.c", src: String.raw`// 删除递增有序单链表 L 中值重复的结点，使每个值只保留一个
void DeleteDuplicates(LinkList &L) {
    LinkList p = L->next;        // p 从首元结点开始扫描
    LinkList q;                  // q 指向待删除的重复结点
    while (p != NULL && p->next != NULL) { // 至少要有后继才比较
        if (p->data == p->next->data) {    // 后继与 p 值相同 → 删除后继
            q = p->next;                   // q 记住重复结点
            p->next = q->next;             // p 绕过 q 指向 q 的后继
            delete q;                      // 释放重复结点；p 不动！
        } else {
            p = p->next;                   // 不重复，p 向后走
        }
    }
}` },
      c5: { name: "deleteequalabs.c", src: String.raw`// 删除带头结点单链表中绝对值相等的结点（只保留第一次出现的）
// 时间复杂度 O(m)，辅助空间 O(n)
void DeleteEqualAbs(LinkList L, int n) {
    int *t = new int[n + 1]();       // 辅助数组 t[0..n]，全部初始化为 0（需 n+1 空间）
    LinkList p = L->next;            // p 扫描当前结点
    LinkList pre = L;                // pre 指向 p 的前驱，删除时需要
    LinkList q;
    while (p != NULL) {
        int idx = (p->data < 0 ? -p->data : p->data); // 取绝对值
        if (t[idx] == 1) {           // 该绝对值已经出现过 → 删除 p
            q = p;                   // q 记住待删结点
            pre->next = p->next;     // 前驱绕过 p
            p = pre->next;           // p 指向下一个待检查结点
            delete q;                // 释放 p
        } else {                     // 第一次出现 → 保留
            t[idx] = 1;              // 标记已出现
            pre = p;                 // 前驱后移
            p = p->next;             // p 后移
        }
    }
    delete[] t;                      // 释放辅助数组
}` },
      c6: { name: "findmiddle.c", src: String.raw`// 返回中间结点指针（偶数个结点时返回前半段的最后一个，即下中位）
LinkList FindMiddle(LinkList L) {
    LinkList slow = L->next;   // 慢指针：每次走 1 步
    LinkList fast = L->next;   // 快指针：每次走 2 步
    while (fast != NULL && fast->next != NULL) { // 快指针还能走两步
        slow = slow->next;           // 慢走一步
        fast = fast->next->next;     // 快走两步
    }
    return slow;               // slow 指向中间结点
}` },
      c7: { name: "findkthfromend.c", src: String.raw`// 查找带头结点单链表 L 的倒数第 k 个结点（k>=1），成功通过 e 返回
Status FindKthFromEnd(LinkList L, int k, ElemType &e) {
    if (k <= 0) return ERROR;        // k 非法
    LinkList fast = L->next;         // 快指针从首元结点出发
    LinkList slow = L->next;         // 慢指针从首元结点出发
    for (int i = 0; i < k; i++) {    // fast 先向前走 k 步
        if (fast == NULL) return ERROR; // 表长不足 k，查找失败
        fast = fast->next;
    }
    while (fast != NULL) {           // fast、slow 同步后移，直到 fast 到表尾
        slow = slow->next;
        fast = fast->next;
    }
    e = slow->data;                  // slow 所指即倒数第 k 个结点
    return OK;
}` },
      c8: { name: "s2_4_code8.c", src: String.raw`int main() {
    // ① 逆置测试：1 2 3 4 5 → 5 4 3 2 1
    LinkList L = NULL;
    ElemType a[] = {1, 2, 3, 4, 5};
    CreateList_Tail(L, a, 5);
    printf("原链表: "); PrintList(L);
    ReverseList(L);
    printf("逆置后: "); PrintList(L);

    // ② 中间结点与倒数第 k 个测试（在 5 4 3 2 1 上）
    LinkList mid = FindMiddle(L);
    printf("中间结点: %d\n", mid->data);              // 3
    ElemType e;
    if (FindKthFromEnd(L, 2, e) == OK) printf("倒数第2个: %d\n", e); // 2
    printf("倒数第9个查找结果: %d\n", FindKthFromEnd(L, 9, e));       // 0 (ERROR)
    DestroyList(L);

    // ③ 合并两个递增有序链表测试：La=(1,3,5), Lb=(2,4,6)
    ElemType x[] = {1, 3, 5}, y[] = {2, 4, 6};
    LinkList La = NULL, Lb = NULL, Lc = NULL;
    CreateList_Tail(La, x, 3);
    CreateList_Tail(Lb, y, 3);
    MergeList(La, Lb, Lc);
    printf("合并后: "); PrintList(Lc);                // 1 2 3 4 5 6
    DestroyList(Lc);

    // ④ 删除有序表重复结点测试：1 1 2 3 3 3 4 → 1 2 3 4
    ElemType d[] = {1, 1, 2, 3, 3, 3, 4};
    LinkList D = NULL;
    CreateList_Tail(D, d, 7);
    DeleteDuplicates(D);
    printf("删重后: "); PrintList(D);                 // 1 2 3 4
    DestroyList(D);

    // ⑤ 无序表删除绝对值相等结点测试：1 -1 2 -3 3 2 → 1 2 -3
    ElemType f[] = {1, -1, 2, -3, 3, 2};
    LinkList F = NULL;
    CreateList_Tail(F, f, 6);
    DeleteEqualAbs(F, 3);                            // |data| <= 3
    printf("删绝对值重复后: "); PrintList(F);          // 1 2 -3
    DestroyList(F);
    return 0;
}` }
    },
    html: String.raw`<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>2.3.4 单链表查找、插入、删除：指针移动逐步拆解</h3>
  <div class="prose">
<h4>① 按位置取值 <code>GetElem</code>：指针 p 与计数器 j 的移动</h4>
<p>链表 <code>L → [头] → [21] → [18] → [30] → [75] → [42] → ∧</code>。</p>
<p><b>情况 A：取 <code>i = 3</code>（目标 30）</b></p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>阶段</th><th>p 指向的结点</th><th>j</th><th>检查 <code>p &amp;&amp; j&lt;i</code></th><th>动作</th></tr></thead><tbody>
<tr><td>初始化</td><td>首元结点 21</td><td>1</td><td><code>p≠NULL &amp;&amp; 1&lt;3</code> 真</td><td>进入循环</td></tr>
<tr><td>第 1 次后移</td><td>18</td><td>2</td><td><code>p≠NULL &amp;&amp; 2&lt;3</code> 真</td><td>进入循环</td></tr>
<tr><td>第 2 次后移</td><td>30</td><td>3</td><td><code>3&lt;3</code> 假</td><td>退出循环</td></tr>
<tr><td>判断</td><td>p 非空且 <code>j=3</code> 不 <code>&gt;i</code></td><td>3</td><td>—</td><td>返回 <code>e=30</code>，<code>OK</code></td></tr>
</tbody></table></div>
<p><b>情况 B：取 <code>i = 15</code>（越界）</b></p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>阶段</th><th>p 指向</th><th>j</th><th>说明</th></tr></thead><tbody>
<tr><td>初始化</td><td>21</td><td>1</td><td></td></tr>
<tr><td>后移 1</td><td>18</td><td>2</td><td></td></tr>
<tr><td>后移 2</td><td>30</td><td>3</td><td></td></tr>
<tr><td>后移 3</td><td>75</td><td>4</td><td></td></tr>
<tr><td>后移 4</td><td>42</td><td>5</td><td></td></tr>
<tr><td>后移 5</td><td>NULL</td><td>6</td><td><code>p == NULL</code> 退出循环</td></tr>
<tr><td>判断</td><td>NULL</td><td>6</td><td><code>!p</code> 成立，返回 <code>ERROR</code></td></tr>
</tbody></table></div>
<h4>② 按值查找 <code>LocateElem</code>：p 顺链扫描</h4>
<p>对同一链表 <code>21 → 18 → 30 → 75 → 42</code> 查找 <code>x = 30</code>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>比较轮次</th><th>p 所指</th><th><code>p-&gt;data</code></th><th><code>p-&gt;data != 30</code>?</th><th>下一步</th></tr></thead><tbody>
<tr><td>初始化</td><td>21</td><td>21</td><td>真</td><td><code>p=p-&gt;next</code></td></tr>
<tr><td>第 1 次移动后</td><td>18</td><td>18</td><td>真</td><td><code>p=p-&gt;next</code></td></tr>
<tr><td>第 2 次移动后</td><td>30</td><td>30</td><td>假</td><td>停止，返回结点 30 的地址（位置 3）</td></tr>
</tbody></table></div>
<p>查找 <code>x = 51</code>：p 依次走过 21→18→30→75→42，每次都不等，最后 <code>p = NULL</code>，返回 <code>NULL</code>（若返回位置序号则返回 0）。遍历全部 $n$ 个结点，最坏时间 $O(n)$。</p>
<h4>③ 按位置插入 <code>ListInsert(L, i, e)</code>：先找前驱，再“接后、断前”</h4>
<p>设 <code>L = (10, 20, 30, 40)</code>，在第 <code>i = 3</code> 个位置插入 <code>25</code>（即插在 20 和 30 之间）。</p>
<p><b>第一阶段：找第 <code>i-1 = 2</code> 个结点</b></p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>阶段</th><th>p 指向</th><th>j</th><th>检查 <code>p &amp;&amp; j &lt; i-1</code>（<code>j&lt;2</code>）</th><th>动作</th></tr></thead><tbody>
<tr><td>初始化</td><td>头结点</td><td>0</td><td>真</td><td><code>p = p-&gt;next; j++</code></td></tr>
<tr><td>第 1 步</td><td>10</td><td>1</td><td>真</td><td><code>p = p-&gt;next; j++</code></td></tr>
<tr><td>第 2 步</td><td>20</td><td>2</td><td>假</td><td>退出循环，p 指向 20（ai-1）</td></tr>
</tbody></table></div>
<p><b>第二阶段：新建结点 s 并修改指针</b></p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">插入前：
L → [头] → [10] → [20] → [30] → [40] → ∧
                   p

新建 s：[25] → (未定)

第 1 条： s-&gt;next = p-&gt;next;   // s 先接上 30
L → [头] → [10] → [20] → [30] → [40] → ∧
                   p        ↑
                            s → [25] ─┘

第 2 条： p-&gt;next = s;         // 20 再指向 25
L → [头] → [10] → [20] → [25] → [30] → [40] → ∧
                   p        s</pre>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>操作</th><th>当前链表（不含头结点）</th><th>说明</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td>10 → 20 → 30 → 40</td><td></td></tr>
<tr><td>1</td><td>找前驱 p=20</td><td>10 → 20 → 30 → 40</td><td>p 指向 ai-1</td></tr>
<tr><td>2</td><td><code>s-&gt;next = p-&gt;next</code></td><td>10 → 20 → 30 → 40（s 指向 30）</td><td>先把新结点后路接好</td></tr>
<tr><td>3</td><td><code>p-&gt;next = s</code></td><td>10 → 20 → 25 → 30 → 40</td><td>再让前驱指向新结点</td></tr>
<tr><td>4</td><td>若 i=1</td><td>p 是头结点，同样两步即可插在首元之前</td><td>头结点的好处：无需特判改头指针</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：<b>两句顺序绝不能颠倒</b>！如果先写 <code>p-&gt;next = s;</code>，20 原来的后继 30 的地址就丢了，再写 <code>s-&gt;next = p-&gt;next;</code> 会让 <code>s-&gt;next = s</code>（自环），后续链表全断。记忆口诀：<b>“先连后，再断前”</b>（新结点先接后继，前驱再指新结点）。</div></div></div></div>
<h4>④ 按位置删除 <code>ListDelete(L, i, e)</code>：先找前驱，记 q，摘链，释放</h4>
<p>设 <code>L = (10, 20, 25, 30, 40)</code>，删除第 <code>i = 3</code> 个结点（25）。</p>
<p><b>第一阶段：找第 <code>i-1 = 2</code> 个结点</b></p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>阶段</th><th>p 指向</th><th>j</th><th>检查 <code>p-&gt;next &amp;&amp; j &lt; i-1</code></th><th>动作</th></tr></thead><tbody>
<tr><td>初始化</td><td>头结点</td><td>0</td><td>真</td><td>p 后移</td></tr>
<tr><td>第 1 步</td><td>10</td><td>1</td><td>真</td><td>p 后移</td></tr>
<tr><td>第 2 步</td><td>20</td><td>2</td><td>假</td><td>退出，p 指向 20</td></tr>
</tbody></table></div>
<p><b>第二阶段：保存待删结点 q 并摘链</b></p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">删除前：
L → [头] → [10] → [20] → [25] → [30] → [40] → ∧
                   p        q

第 1 条： LinkList q = p-&gt;next;   // q 指向待删结点 25
第 2 条： e = q-&gt;data;            // 保存被删值 e=25
第 3 条： p-&gt;next = q-&gt;next;      // 20 直接指向 30（绕过 25）
L → [头] → [10] → [20] → [30] → [40] → ∧
                   p        q（孤立，待释放）

第 4 条： delete q;               // 释放 q 的内存</pre>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>操作</th><th>当前有效链表（不含头结点）</th><th>说明</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td>10 → 20 → 25 → 30 → 40</td><td></td></tr>
<tr><td>1</td><td>找前驱 p=20</td><td>10 → 20 → 25 → 30 → 40</td><td>p 指向 ai-1</td></tr>
<tr><td>2</td><td><code>q = p-&gt;next</code></td><td>同上，q 指向 25</td><td>保存待删结点地址</td></tr>
<tr><td>3</td><td><code>e = q-&gt;data</code></td><td>同上，e=25</td><td>带回被删元素</td></tr>
<tr><td>4</td><td><code>p-&gt;next = q-&gt;next</code></td><td>10 → 20 → 30 → 40</td><td>前驱绕过 q</td></tr>
<tr><td>5</td><td><code>delete q</code></td><td>10 → 20 → 30 → 40</td><td>释放内存，q 置空（可选）</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li>不能只写 <code>p-&gt;next = p-&gt;next-&gt;next;</code> 而不保存/释放 q，否则被删结点内存泄漏（简答题会扣分）；正确写法必须 <code>q=p-&gt;next; p-&gt;next=q-&gt;next; delete/free q;</code>。</li>
<li>不能写成 <code>delete p;</code>——p 是前驱，删错结点且断链。</li>
<li>删除表尾结点或空表时 <code>p-&gt;next == NULL</code>，必须先判断 <code>if (p-&gt;next == NULL) return ERROR;</code>。</li>
</ol></div></div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>2.3.5 单链表 5 大高频算法：指针移动逐步图 + 代码</h3>
  <div class="prose">
<div class="formula"><p>以下 5 个函数都建立在 2.3.2 的 <code>LNode/LinkList/InitList/CreateList_Tail/PrintList</code> 定义之上。把函数复制到 2.3.2 程序 <code>main</code> 之前，再用本节末尾的 <code>main</code> 替换即可编译运行。</p></div>
<h4>算法 1：就地逆置单链表（利用原空间，$O(n)$ 时间、$O(1)$ 空间）</h4>
<p><b>思路（头插法重建）</b>：把原链表从 <code>L-&gt;next</code> 处断开，令 <code>L-&gt;next = NULL</code> 作为新空表；然后依次摘下原链表的每个结点 <code>p</code>，把它<b>头插</b>到新链表头结点之后。这样越先摘下的结点越靠后，最终顺序恰好反过来。</p>
<div class="code-slot" data-code="c1"></div>
<p><b>逐步拆解</b>：原链表 <code>L → [头] → [1] → [2] → [3] → [4] → ∧</code></p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">初始：
p → [1] → [2] → [3] → [4] → ∧
L → [头] → ∧     （L-&gt;next 已置 NULL，新链表为空）</pre>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>进入时 p</th><th>① q=p-&gt;next</th><th>② p-&gt;next = L-&gt;next</th><th>③ L-&gt;next = p</th><th>④ p=q</th><th>新链表（头结点后）</th><th>原链表剩余</th></tr></thead><tbody>
<tr><td>第 1 轮</td><td>1</td><td>q=2</td><td>1-&gt;next=NULL</td><td>头→1</td><td>p=2</td><td>1</td><td>2→3→4</td></tr>
<tr><td>第 2 轮</td><td>2</td><td>q=3</td><td>2-&gt;next=1</td><td>头→2</td><td>p=3</td><td>2→1</td><td>3→4</td></tr>
<tr><td>第 3 轮</td><td>3</td><td>q=4</td><td>3-&gt;next=2</td><td>头→3</td><td>p=4</td><td>3→2→1</td><td>4</td></tr>
<tr><td>第 4 轮</td><td>4</td><td>q=NULL</td><td>4-&gt;next=3</td><td>头→4</td><td>p=NULL</td><td>4→3→2→1</td><td>NULL</td></tr>
<tr><td>结束</td><td>p=NULL</td><td>—</td><td>—</td><td>—</td><td>—</td><td><b>4→3→2→1</b></td><td>—</td></tr>
</tbody></table></div>
<p>最终：<code>L → [头] → [4] → [3] → [2] → [1] → ∧</code>。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：<code>q = p-&gt;next</code> 必须在改 <code>p-&gt;next</code> 之前保存，否则进入下一轮时找不到原链表后继；循环结束后不要再写 <code>p = p-&gt;next</code>（此时 p 已经是下一结点）；头结点不参与逆置，<code>L-&gt;next</code> 最后指向原尾结点 4。</div></div></div></div>
<h4>算法 2：合并两个递增有序单链表（利用原结点空间，$O(m+n)$）</h4>
<p><b>问题</b>：<code>La = (1, 3, 5)</code>，<code>Lb = (2, 4, 6)</code>，合并成递增 <code>Lc = (1, 2, 3, 4, 5, 6)</code>，要求<b>不另开结点</b>，复用原链表结点，结果用 <code>La</code> 的头结点作为 <code>Lc</code> 的头结点。</p>
<p><b>直觉</b>：就像两列已经排好队的队伍合并成一列：两个指针 <code>pa、pb</code> 分别指向两队的排头，谁小谁出列接到新队尾（<code>pc</code> 后面），直到一队为空，再把另一队剩余整串接上。</p>
<div class="code-slot" data-code="c2"></div>
<p><b>逐步拆解</b>：<code>La</code> 头→1→3→5；<code>Lb</code> 头→2→4→6。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">初始：
pa → 1 → 3 → 5 → ∧        pb → 2 → 4 → 6 → ∧
pc = Lc = La 的头结点，当前 Lc 链（头结点后）：空</pre>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>比较 <code>pa-&gt;data</code> vs <code>pb-&gt;data</code></th><th>选入结点</th><th>执行后 pa</th><th>执行后 pb</th><th>执行后 pc</th><th>Lc（头结点后）</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td>—</td><td>1</td><td>2</td><td>头结点</td><td>空</td></tr>
<tr><td>1</td><td>1 ≤ 2</td><td>1（La）</td><td>3</td><td>2</td><td>1</td><td>1</td></tr>
<tr><td>2</td><td>3 &gt; 2</td><td>2（Lb）</td><td>3</td><td>4</td><td>2</td><td>1 → 2</td></tr>
<tr><td>3</td><td>3 ≤ 4</td><td>3（La）</td><td>5</td><td>4</td><td>3</td><td>1 → 2 → 3</td></tr>
<tr><td>4</td><td>5 &gt; 4</td><td>4（Lb）</td><td>5</td><td>6</td><td>4</td><td>1 → 2 → 3 → 4</td></tr>
<tr><td>5</td><td>5 ≤ 6</td><td>5（La）</td><td>NULL</td><td>6</td><td>5</td><td>1 → 2 → 3 → 4 → 5</td></tr>
<tr><td>循环结束</td><td><code>pa==NULL</code></td><td>接剩余 <code>pb</code></td><td>NULL</td><td>6</td><td>5</td><td><code>pc-&gt;next = pb(6)</code></td></tr>
<tr><td>最终</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td><b>1 → 2 → 3 → 4 → 5 → 6</b></td></tr>
</tbody></table></div>
<p><b>变式 1：要求结果无重复</b>（课件算法设计题 1/思考 1）——遇到 <code>pa-&gt;data == pb-&gt;data</code> 只保留一个、释放另一个：</p>
<div class="code-slot" data-code="c3"></div>
<p><b>变式 2：要求结果非递增（递减）</b>（课件算法设计题 2）——把“接到尾部”改成“头插到 <code>Lc</code> 头结点之后”：每次取较小者 <code>q</code> 执行 <code>q-&gt;next = Lc-&gt;next; Lc-&gt;next = q;</code>，其余逻辑相同，最终得到递减序列（如有相同值允许保留）。注意头插法会改变相对顺序，若要求稳定递减需调整取较大者尾插，考试按题目要求选择。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li>循环条件必须 <code>pa != NULL &amp;&amp; pb != NULL</code>，取完一个判断另一个是否为空；不要写 <code>||</code>。</li>
<li>循环结束后剩余整串 <code>pc-&gt;next = pa ? pa : pb;</code> 不能漏，否则丢掉尾巴。</li>
<li><code>Lc = La; delete Lb;</code> 只删 <code>Lb</code> 的<b>头结点</b>，不能 <code>DestroyList(Lb)</code>（会把已经并入 Lc 的数据结点全删了！）。</li>
<li>归并时间复杂度 $O(m+n)$，空间复杂度 $O(1)$（只改指针）。</li>
</ol></div></div>
<h4>算法 3：删除递增有序单链表中的重复结点（$O(n)$ 时间、$O(1)$ 空间）</h4>
<p><b>思路</b>：有序表中重复元素一定相邻。用一个指针 <code>p</code> 从头扫描，比较 <code>p-&gt;data</code> 和 <code>p-&gt;next-&gt;data</code>：若相等，说明 <code>p-&gt;next</code> 是重复结点，删掉它（<code>p</code> 不动，继续比较新的 <code>p-&gt;next</code>）；若不等，<code>p</code> 后移。</p>
<div class="code-slot" data-code="c4"></div>
<p><b>逐步拆解</b>：<code>L → [头] → [1a] → [1b] → [2] → [3a] → [3b] → [3c] → [4] → ∧</code></p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>p 指向</th><th>p-&gt;next 指向</th><th>是否相等</th><th>动作</th><th>删除后有效链表</th><th>下一轮 p</th></tr></thead><tbody>
<tr><td>初始</td><td>1a</td><td>1b</td><td>—</td><td>—</td><td>1a→1b→2→3a→3b→3c→4</td><td>—</td></tr>
<tr><td>1</td><td>1a</td><td>1b</td><td>相等</td><td>q=1b；1a-&gt;next=2；delete 1b</td><td>1a→2→3a→3b→3c→4</td><td>p 仍为 1a</td></tr>
<tr><td>2</td><td>1a</td><td>2</td><td>不等</td><td>p = p-&gt;next</td><td>1a→2→3a→3b→3c→4</td><td>p=2</td></tr>
<tr><td>3</td><td>2</td><td>3a</td><td>不等</td><td>p = p-&gt;next</td><td>1a→2→3a→3b→3c→4</td><td>p=3a</td></tr>
<tr><td>4</td><td>3a</td><td>3b</td><td>相等</td><td>q=3b；3a-&gt;next=3c；delete 3b</td><td>1a→2→3a→3c→4</td><td>p 仍为 3a</td></tr>
<tr><td>5</td><td>3a</td><td>3c</td><td>相等</td><td>q=3c；3a-&gt;next=4；delete 3c</td><td>1a→2→3a→4</td><td>p 仍为 3a</td></tr>
<tr><td>6</td><td>3a</td><td>4</td><td>不等</td><td>p = p-&gt;next</td><td>1a→2→3a→4</td><td>p=4</td></tr>
<tr><td>7</td><td>4</td><td>NULL</td><td>循环条件 <code>p-&gt;next!=NULL</code> 假</td><td>结束</td><td><b>1 → 2 → 3 → 4</b></td><td>—</td></tr>
</tbody></table></div>
<p><b>变式：无序单链表删除绝对值相等的结点</b>（2019-2020、2020-2021 算法设计题原题：<code>|data| ≤ n</code>，用辅助数组换时间）：</p>
<div class="code-slot" data-code="c5"></div>
<div class="formula"><p>注：2019-2020 参考答案文字写“空间复杂度为 $O(1)$”，但代码申请了大小为 $n+1$ 的辅助数组，按定义应为 $O(n)$；此处以定义为准并如实注明与参考答案的出入。</p></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：删除重复结点时<b>删掉 <code>p-&gt;next</code> 后 <code>p</code> 不能后移</b>（因为新的 <code>p-&gt;next</code> 可能仍与 <code>p</code> 相等，如连续 3 个 3）；若题目是无序表且不允许开辅助数组，则用双重循环 $O(n^2)$ 时间、$O(1)$ 空间：对每个 p，用 q 扫描其后继删除所有与 p 相等的结点。</div></div></div></div>
<h4>算法 4：找单链表的中间结点（快慢指针，一趟遍历 $O(n)$）</h4>
<p><b>思路</b>：设两个指针都从头出发：慢指针 <code>slow</code> 每次走 1 步，快指针 <code>fast</code> 每次走 2 步。当 <code>fast</code> 走到表尾（或 <code>fast-&gt;next</code> 为空）时，<code>slow</code> 恰好走到一半位置。</p>
<div class="code-slot" data-code="c6"></div>
<p><b>逐步拆解（奇数个结点：1→2→3→4→5）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>阶段</th><th>slow</th><th>fast</th><th>条件 <code>fast &amp;&amp; fast-&gt;next</code></th><th>动作</th></tr></thead><tbody>
<tr><td>初始</td><td>1</td><td>1</td><td>真（fast=1，next=2）</td><td>slow=2，fast=3</td></tr>
<tr><td>第 1 轮后</td><td>2</td><td>3</td><td>真（fast=3，next=4）</td><td>slow=3，fast=5</td></tr>
<tr><td>第 2 轮后</td><td>3</td><td>5</td><td>假（fast=5，next=NULL）</td><td>退出，返回 <b>3</b></td></tr>
</tbody></table></div>
<p><b>逐步拆解（偶数个结点：1→2→3→4）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>阶段</th><th>slow</th><th>fast</th><th>条件</th><th>动作</th></tr></thead><tbody>
<tr><td>初始</td><td>1</td><td>1</td><td>真</td><td>slow=2，fast=3</td></tr>
<tr><td>第 1 轮后</td><td>2</td><td>3</td><td>真（fast=3，next=4）</td><td>slow=3，fast=NULL（4-&gt;next=NULL）</td></tr>
<tr><td>第 2 轮后</td><td>3</td><td>NULL</td><td>假</td><td>退出，返回 <b>3</b>（下中位）</td></tr>
</tbody></table></div>
<div class="formula"><p><b>提示</b>：若题目要求偶数个时返回上中位（如 1,2,3,4 返回 2），可让 <code>fast</code> 初值 <code>L-&gt;next</code>，循环条件改为 <code>while (fast-&gt;next != NULL &amp;&amp; fast-&gt;next-&gt;next != NULL)</code>，或先让 <code>fast</code> 先走一步再同步；考试若无特别说明，通常写“返回中间结点”按上述下中位即可（也可说明奇偶处理）。 <b>⚠️ 易错坑</b>：循环条件必须是 <code>fast != NULL &amp;&amp; fast-&gt;next != NULL</code>，顺序不能反；若只写 <code>fast-&gt;next != NULL</code>，偶数表最后一轮 <code>fast</code> 为 NULL 时会解引用空指针。</p></div>
<h4>算法 5：找单链表倒数第 k 个结点（双指针，$O(n)$ 时间、$O(1)$ 空间）</h4>
<p><b>思路（快慢双指针 / 2018-2019 真题算法设计题）</b>：让快指针 <code>fast</code> 先走 $k$ 步，然后 <code>slow</code> 和 <code>fast</code> 同时每次走 1 步；当 <code>fast</code> 走到 <code>NULL</code>（走完整个表）时，<code>slow</code> 恰好停在倒数第 $k$ 个结点。因为 <code>fast</code> 与 <code>slow</code> 始终相隔 $k$ 个结点。也可以先让 <code>fast</code> 先走 $k-1$ 步再同时走直到 <code>fast-&gt;next == NULL</code>，结果一样。</p>
<div class="code-slot" data-code="c7"></div>
<p><b>逐步拆解</b>：链表 <code>1 → 2 → 3 → 4 → 5 → 6 → ∧</code>，求 <code>k = 2</code>（倒数第 2 个应为 <b>5</b>）。</p>
<p><b>第一阶段：<code>fast</code> 先走 <code>k = 2</code> 步</b></p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步数 i</th><th>检查 fast 是否为 NULL</th><th>移动后 fast</th><th>slow</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td>1</td><td>1</td></tr>
<tr><td>i=0</td><td>非空</td><td>2</td><td>1</td></tr>
<tr><td>i=1</td><td>非空</td><td>3</td><td>1</td></tr>
</tbody></table></div>
<p><b>第二阶段：<code>fast</code>、<code>slow</code> 同步后移直到 <code>fast == NULL</code></b></p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>slow</th><th>fast</th><th>说明</th></tr></thead><tbody>
<tr><td>初始</td><td>1</td><td>3</td><td>两者相隔 2 个结点</td></tr>
<tr><td>第 1 轮</td><td>2</td><td>4</td><td></td></tr>
<tr><td>第 2 轮</td><td>3</td><td>5</td><td></td></tr>
<tr><td>第 3 轮</td><td>4</td><td>6</td><td></td></tr>
<tr><td>第 4 轮</td><td>5</td><td>NULL</td><td>fast 到表尾之后，循环结束</td></tr>
<tr><td>结果</td><td><b>5</b></td><td>NULL</td><td>5 确实是倒数第 2 个（6 是倒数第 1 个）</td></tr>
</tbody></table></div>
<p><b>边界测试</b>：</p>
<ul>
<li><code>k = 1</code>：fast 先走 1 步到 2，同步到 fast=NULL 时 slow=6，返回最后一个 ✓；</li>
<li><code>k = 6</code>（表长）：fast 先走 6 步后为 NULL，while 不执行，slow=1，返回第一个 ✓；</li>
<li><code>k = 7</code>：fast 先走 6 步已到 NULL，第 7 步 <code>if (fast==NULL) return ERROR;</code> 正确失败 ✓；</li>
<li>空表：k=1 时第一次循环就发现 fast==NULL，返回 ERROR ✓。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li>第一段循环中<b>先判空再移动</b>：<code>if (fast == NULL) return ERROR; fast = fast-&gt;next;</code> 不能先写 <code>fast = fast-&gt;next;</code> 再判空（会空指针解引用）。</li>
<li>若 <code>k &lt;= 0</code> 直接返回 ERROR，避免非法参数。</li>
<li>2018-2019 真题参考答案用另一种等价写法：<code>p=q=首元; i=0; while(p){ if(i&lt;k) i++; else q=q-&gt;next; p=p-&gt;next; } if(i==k) 输出 q-&gt;data;</code> 本质也是让 <code>p</code> 先走 k 步后 <code>q</code> 再启动，最终 <code>q</code> 与 <code>p</code> 相隔 k 步；考试写任一双指针版本均可。</li>
</ol></div></div>
<h4>综合测试程序：把 5 个算法串起来编译</h4>
<div class="formula"><p>将上面 5 个函数复制到 2.3.2 完整程序 <code>main</code> 之前，并用下面的 <code>main</code> 替换 2.3.2 的 <code>main</code>，保存为 <code>linklist_alg.cpp</code> 即可用 <code>g++ -o linklist_alg linklist_alg.cpp</code> 编译运行。</p></div>
<div class="code-slot" data-code="c8"></div>
<p><b>预期输出</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">原链表: 1 2 3 4 5
逆置后: 5 4 3 2 1
中间结点: 3
倒数第2个: 2
倒数第9个查找结果: 0
合并后: 1 2 3 4 5 6
删重后: 1 2 3 4
删绝对值重复后: 1 2 -3</pre>
  </div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>2.3.6 单链表易错坑汇总</h3>
  <div class="prose">
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑 1</b>：带头结点单链表空表是 <code>L-&gt;next == NULL</code>（不是 <code>L == NULL</code>）；表长从 <code>L-&gt;next</code> 开始数，不数头结点。 <b>⚠️ 易错坑 2</b>：插入、删除都要先找<b>第 $i-1$ 个结点</b>，循环里 <code>j</code> 从 0 开始、<code>p</code> 从头结点 <code>L</code> 开始；<code>GetElem</code> 是找第 $i$ 个结点，<code>p</code> 从 <code>L-&gt;next</code> 开始、<code>j</code> 从 1 开始。两套初值不要混。 <b>⚠️ 易错坑 3</b>：插入先接后继再改前驱（<code>s-&gt;next = p-&gt;next; p-&gt;next = s;</code>）；删除先保存 q 再摘链再 <code>free/delete</code>；逆置、合并中所有 <code>p-&gt;next</code> 被改写前先用 <code>q</code> 保存后继。 <b>⚠️ 易错坑 4</b>：释放结点：<code>new</code> 配 <code>delete</code>，<code>malloc</code> 配 <code>free</code>，不要混用；合并时只删 <code>Lb</code> 头结点，别把数据结点删掉。 <b>⚠️ 易错坑 5</b>：凡是循环条件里有 <code>p-&gt;next-&gt;data</code>、<code>fast-&gt;next-&gt;next</code> 等“二次解引用”，前面必须用 <code>&amp;&amp;</code> 短路保证非空，如 <code>while (p &amp;&amp; p-&gt;next &amp;&amp; p-&gt;next-&gt;next)</code>。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s2-5 循环链表与双向链表 ==================== */
  "s2-5": {
    codes: {
      c1: { name: "initlist_circular.c", src: String.raw`// 带头结点的循环单链表：空表条件为 L->next == L
// 初始化
Status InitList_Circular(LinkList &L) {
    L = new LNode;
    if (L == NULL) return ERROR;
    L->next = L;            // 自己指向自己，形成空环
    return OK;
}

// 遍历循环单链表（带头结点）：走到头结点 L 就停
void PrintCircular(LinkList L) {
    LinkList p = L->next;   // 首元结点
    while (p != L) {        // 回到头结点表示一圈走完
        printf("%d ", p->data);
        p = p->next;
    }
    printf("\n");
}` },
      c2: { name: "mergecircular.c", src: String.raw`// 合并两个带头结点且带尾指针的循环单链表 Ta、Tb，返回新表尾指针
// 前提：两表均非空（若可能为空需要单独处理）
LinkList MergeCircular(LinkList Ta, LinkList Tb) {
    LinkList p = Ta->next;    // p 保存 A 的头结点
    LinkList q = Tb->next;    // q 是 B 的头结点
    Ta->next = q->next;       // ① A 的尾结点接到 B 的首元结点
    delete q;                 // ② 释放 B 的头结点（malloc 版用 free(q)）
    Tb->next = p;             // ③ B 的尾结点接回 A 的头结点，形成大环
    return Tb;                // 新表尾是原来 B 的尾结点
}` },
      c3: { name: "dulnode.c", src: String.raw`typedef int ElemType;

typedef struct DuLNode {
    ElemType data;             // 数据域
    struct DuLNode *prior;     // 前驱指针：指向前一个结点
    struct DuLNode *next;      // 后继指针：指向后一个结点
} DuLNode, *DuLinkList;` },
      c4: { name: "s2_5_code4.c", src: String.raw`s->prior = p->prior;     // ① s 的前驱指向 a（p 的原前驱）
s->next = p;             // ② s 的后继指向 p
p->prior->next = s;      // ③ a 的后继改为指向 s（p->prior->next 即 a->next）
p->prior = s;            // ④ p 的前驱改为 s` },
      c5: { name: "s2_5_code5.c", src: String.raw`s->prior = p;            // ① s 前驱 = p
s->next = p->next;       // ② s 后继 = p 的原后继 b
p->next->prior = s;      // ③ b 的前驱 = s
p->next = s;             // ④ p 后继 = s` },
      c6: { name: "s2_5_code6.c", src: String.raw`// ❌ 错误顺序：先改 p->prior = s，再想用 p->prior 找原前驱 a
p->prior = s;            // 此时 p->prior 已经变成 s，a 的地址丢失！
p->prior->next = s;      // 实际执行 s->next = s → 自环，a 与 s/p 断开` },
      c7: { name: "listinsert_dul.c", src: String.raw`// 在带头结点的双向循环链表中取第 i 个结点（i 从 1 开始），失败返回 NULL
DuLNode *GetElemP_DuL(DuLinkList L, int i) {
    if (i < 1) return NULL;
    DuLNode *p = L->next;
    int j = 1;
    while (p != L && j < i) { // 顺着 next 走，回到头结点说明到头了
        p = p->next;
        ++j;
    }
    if (p == L || j != i) return NULL; // 空表或 i 越界
    return p;
}

// 双向循环链表插入：在第 i 个结点之前插入元素 e（i=1..length）
// 若要插在表尾之后（i=length+1），可令 p=L（头结点）后执行下面同样四步
Status ListInsert_DuL(DuLinkList &L, int i, ElemType e) {
    DuLNode *p;
    if (i < 1) return ERROR;
    if (i == 1) {
        p = L->next;          // 插在首元结点之前，即头结点 L 之后
        if (p == L) {         // 空表特例：插在头结点之后（仍是 L 之前）
            DuLNode *s = new DuLNode;
            s->data = e;
            s->next = L;
            s->prior = L;
            L->next = s;
            L->prior = s;
            return OK;
        }
    } else {
        p = GetElemP_DuL(L, i); // 找第 i 个结点
        if (p == NULL) return ERROR;
    }
    DuLNode *s = new DuLNode;  // 新结点
    s->data = e;
    s->prior = p->prior;       // ① s 的前驱 = p 原前驱
    s->next = p;               // ② s 的后继 = p
    p->prior->next = s;        // ③ 原前驱的后继 = s
    p->prior = s;              // ④ p 的前驱 = s
    return OK;
}` },
      c8: { name: "s2_5_code8.c", src: String.raw`p->prior->next = p->next;   // ① 前驱 a 的后继直接指向 b（绕过 p）
p->next->prior = p->prior;  // ② 后继 b 的前驱直接指向 a（绕过 p）
delete p;                   // ③ 最后释放 p 的内存` },
      c9: { name: "listdelete_dul.c", src: String.raw`// 删除双向循环链表第 i 个结点，被删元素通过 e 带回
Status ListDelete_DuL(DuLinkList &L, int i, ElemType &e) {
    DuLNode *p = GetElemP_DuL(L, i); // 找第 i 个结点
    if (p == NULL) return ERROR;      // i 非法
    e = p->data;                      // 保存被删元素
    p->prior->next = p->next;         // ① 前驱绕过 p
    p->next->prior = p->prior;        // ② 后继绕过 p
    delete p;                         // ③ 释放 p
    return OK;
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>2.4.1 循环单链表</h3>
  <div class="prose">
<p><b>直觉</b>：把单链表最后一结点的 <code>next</code> 从 <code>NULL</code> 改成指向头结点 <code>L</code>，链表就首尾相接成一个<b>环</b>。从环上任意一个结点出发都能走遍全表，但遍历时不能再用 <code>p != NULL</code> 判断结束，否则死循环，要用 <code>p != L</code>（带头结点）或 <code>p != 头指针</code>。</p>
<div class="code-slot" data-code="c1"></div>
<p><b>循环条件对比</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>链表类型</th><th>空表条件</th><th>遍历/结束条件</th><th>最后一个结点 next 指向</th></tr></thead><tbody>
<tr><td>带头结点单链表</td><td><code>L-&gt;next == NULL</code></td><td><code>p != NULL</code></td><td><code>NULL</code></td></tr>
<tr><td>不带头结点单链表</td><td><code>L头 == NULL</code></td><td><code>p != NULL</code></td><td><code>NULL</code></td></tr>
<tr><td>带头结点循环单链表</td><td><code>L-&gt;next == L</code></td><td><code>p != L</code></td><td>头结点 <code>L</code></td></tr>
<tr><td>不带头结点循环单链表</td><td><code>头 == NULL</code></td><td><code>p != 头</code></td><td>头结点（首元结点）</td></tr>
</tbody></table></div>
<p><b>尾指针的妙用（必考选择/填空）</b>：</p>
<ul>
<li>对循环单链表<b>只给尾指针 <code>rear</code></b>（不带头结点时 <code>rear</code> 指向尾结点），则：<br>• 找表尾（最后一个结点）：<code>rear</code>，$O(1)$；<br>• 找表头（第一个结点）：<code>rear-&gt;next</code>，$O(1)$；</li>
<li>若带头结点且只给尾指针 <code>rear</code>（尾结点），则：<br>• 头结点：<code>rear-&gt;next</code>；首元结点：<code>rear-&gt;next-&gt;next</code>，都是 $O(1)$；</li>
<li>因此在表头/表尾执行插入、删除、合并等操作，循环单链表只用一个尾指针就能 $O(1)$ 完成，而普通单链表找尾要 $O(n)$。</li>
</ul>
<p><b>两个带尾指针循环单链表（均带头结点）的合并</b>：</p>
<div class="code-slot" data-code="c2"></div>
<p><b>逐步图示</b>（A 环：<code>Ta</code> 尾 → 头 A → a1 → a2 → Ta；B 环：<code>Tb</code> 尾 → 头 B → b1 → b2 → Tb）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">合并前：
Ta → [a2] → (Ta-&gt;next = [头A]) → [a1] → ...循环
Tb → [b2] → (Tb-&gt;next = [头B]) → [b1] → ...循环

步骤 ①：Ta-&gt;next = q-&gt;next (= b1)   → A 尾不再指头 A，而是接上 B 的首元 b1
步骤 ②：delete q (头B)
步骤 ③：Tb-&gt;next = p (= 头A)
合并后：头A → a1 → ... → Ta(a2) → b1 → ... → Tb(b2) → 头A（一个大环）
        ↑ 新表尾指针返回 Tb</pre>
<ul>
<li><b>时间复杂度 $O(1)$</b>（只改两根指针、删一个头结点），比普通单链表合并还要遍历找尾 $O(m+n)$ 更快。</li>
<li>注意：<code>delete q</code> 前先使用了 <code>q-&gt;next</code> 存在 <code>Ta-&gt;next</code> 里，顺序不能反；若先 <code>delete q</code> 再访问 <code>q-&gt;next</code> 是释放后使用。</li>
</ul>
<p><b>应用题——约瑟夫环（Josephus）</b>：$n$ 个人围成一圈，从第 1 个人开始报数，数到 $m$ 的人出列，下一个人重新从 1 报数，直到所有人出列。用<b>不带头结点的循环单链表</b>模拟：报数时 <code>pre</code>、<code>p</code> 同步后移 $m-1$ 步，删掉 <code>p</code> 并让 <code>pre-&gt;next = p-&gt;next</code>，再 <code>delete p</code>；循环到只剩最后一个结点。例如 $n=8,m=3$ 时出列顺序为 <code>3, 6, 1, 5, 2, 8, 4</code>，最后剩下 <code>7</code>。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li>循环链表遍历条件写 <code>p != L</code>（带头结点）不是 <code>p != NULL</code>，否则死循环；空表判断 <code>L-&gt;next == L</code> 不是 <code>L-&gt;next == NULL</code>。</li>
<li>合并时 <code>delete q</code> 只能删 B 的头结点，不能删数据结点；<code>Ta-&gt;next = q-&gt;next</code> 必须在释放 q 之前完成。</li>
<li>不带头结点循环链表空表是头指针为 <code>NULL</code>，非空时尾结点 <code>next</code> 指向首元结点而非头结点。</li>
</ol></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>2.4.2 双向链表：插入删除“四步指针”错一步就断链</h3>
  <div class="prose">
<p><b>直觉</b>：单链表只能“往前找下一个”，想找前驱必须从头再来。双向链表每个结点多了一个 <code>prior</code> 指针指向前驱，就像每条街既有“下一站”又有“上一站”路牌，可以双向游走。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">单向：   [prior 不用]  [data | next] ──→ ...
双向：   ←── [ prior | data | next ] ──→
           前驱指针   数据   后继指针</pre>
<p><b>结点定义</b>：</p>
<div class="code-slot" data-code="c3"></div>
<p><b>双向循环链表</b>（带<b>头结点 <code>L</code></b>，空表时 <code>L-&gt;next == L</code> 且 <code>L-&gt;prior == L</code>）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">空双向循环链表：
        ┌──────────────┐
        ↓              │
   [头结点 L] ────────┘
        ↑      │
        └──────┘  （L-&gt;next = L-&gt;prior = L）

非空双向循环链表：
   [头结点 L] ⇄ [a1] ⇄ [a2] ⇄ [a3] ⇄ 回到头结点 L</pre>
<h4>① 双向链表插入：在结点 <code>p</code> 之前插入新结点 <code>s</code></h4>
<p><b>目标</b>：把 <code>s</code> 插到 <code>p</code> 的前面（即 <code>a</code> 与 <code>p</code> 之间，其中 <code>a</code> 是 <code>p</code> 的原前驱 <code>p-&gt;prior</code>）。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">插入前：  a（p-&gt;prior）  ⇄  p
                 ↑
                 p-&gt;prior 指向 a

新建 s（data=e）。</pre>
<p><b>四步指针操作（教材/王道标准顺序）</b>：</p>
<div class="code-slot" data-code="c4"></div>
<p><b>逐步状态表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>操作</th><th><code>a-&gt;next</code></th><th><code>s-&gt;prior</code></th><th><code>s-&gt;next</code></th><th><code>p-&gt;prior</code></th><th>当前局部链（从左到右）</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td>p</td><td>未定义</td><td>未定义</td><td>a</td><td>a ⇄ p</td></tr>
<tr><td>①</td><td><code>s-&gt;prior = p-&gt;prior</code></td><td>p</td><td>a</td><td>未定义</td><td>a</td><td>a ⇄ p（s 的前驱已定）</td></tr>
<tr><td>②</td><td><code>s-&gt;next = p</code></td><td>p</td><td>a</td><td>p</td><td>a</td><td>s 已能双向连上 a、p</td></tr>
<tr><td>③</td><td><code>p-&gt;prior-&gt;next = s</code></td><td><b>s</b></td><td>a</td><td>p</td><td>a</td><td>a → s → p（正向链通）</td></tr>
<tr><td>④</td><td><code>p-&gt;prior = s</code></td><td>s</td><td>a</td><td>p</td><td><b>s</b></td><td><b>a ⇄ s ⇄ p</b>（反向链通）</td></tr>
</tbody></table></div>
<p><b>最终图</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">a（=p原prior） ⇄ s ⇄ p
a-&gt;next = s, s-&gt;prior = a, s-&gt;next = p, p-&gt;prior = s</pre>
<p><b>如果插入到 <code>p</code> 之后</b>（等价于在 <code>p-&gt;next</code> 之前插入）：</p>
<div class="code-slot" data-code="c5"></div>
<p>同样四步，核心都是 <b>“先给新结点 s 接好两头，再断开原链改指向 s”</b>。</p>
<p><b>为什么“错一步就断链”——反面演示</b>：</p>
<div class="code-slot" data-code="c6"></div>
<ul>
<li>若先执行 <code>p-&gt;prior = s</code>，原来的前驱 <code>a</code> 地址就再也找不到了，后续 <code>p-&gt;prior-&gt;next = s</code> 会写成 <code>s-&gt;next = s</code> 自环；</li>
<li>若先执行 <code>p-&gt;prior-&gt;next = s</code> 再执行 <code>s-&gt;prior = p-&gt;prior</code>：此时 <code>p-&gt;prior</code> 没改还等于 a，看似可以，但若中途改过 <code>p-&gt;prior</code> 就断；并且如果先 <code>p-&gt;prior-&gt;next = s</code> 之前没设置 <code>s-&gt;next/s-&gt;prior</code>，<code>s</code> 的两个指针是垃圾值，遍历会乱跳；</li>
<li>若先执行 <code>p-&gt;prior-&gt;next = s</code> 后再改 <code>p-&gt;prior = s</code>，而 <code>s-&gt;next = p</code> 没做，则正向从 a 到 s 后就找不到 p。</li>
<li><b>安全口诀</b>：<b>先连新结点两头（s-&gt;prior、s-&gt;next），再让前驱的后继指向 s，最后让 p 的前驱指向 s。</b></li>
</ul>
<p><b>完整可编译函数（带查找第 i 个结点的辅助函数）</b>：</p>
<div class="code-slot" data-code="c7"></div>
<div class="formula"><p>提示：上面代码为了演示空表插入多了一个特例；平时算法题通常直接给“已知结点 <code>p</code>，在 <code>p</code> 之前插入 <code>s</code>”，只需写中间四行核心指针操作，考试答题写四步 + 图示即可拿满分。</p></div>
<h4>② 双向链表删除：删除结点 <code>p</code></h4>
<p><b>目标</b>：把 <code>p</code> 从双向链表中摘除（设 <code>p</code> 的前驱为 <code>a</code>、后继为 <code>b</code>）。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">删除前： a ⇄ p ⇄ b</pre>
<p><b>两步指针操作</b>（课件/教材顺序）：</p>
<div class="code-slot" data-code="c8"></div>
<p><b>逐步状态表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>操作</th><th><code>a-&gt;next</code></th><th><code>b-&gt;prior</code></th><th>当前局部链</th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td>p</td><td>p</td><td>a ⇄ p ⇄ b</td></tr>
<tr><td>①</td><td><code>p-&gt;prior-&gt;next = p-&gt;next</code></td><td><b>b</b></td><td>p</td><td>a → b，b-&gt;prior 仍指 p（先单向通）</td></tr>
<tr><td>②</td><td><code>p-&gt;next-&gt;prior = p-&gt;prior</code></td><td>b</td><td><b>a</b></td><td><b>a ⇄ b</b>（双向都绕过 p）</td></tr>
<tr><td>③</td><td><code>delete p</code></td><td>b</td><td>a</td><td>a ⇄ b，p 内存释放</td></tr>
</tbody></table></div>
<p><b>完整函数</b>：</p>
<div class="code-slot" data-code="c9"></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li><b>必须先改完两条指针再 <code>delete p</code></b>！若先 <code>delete p</code>，再访问 <code>p-&gt;prior</code>、<code>p-&gt;next</code> 就是释放后使用（悬空指针/崩溃）。</li>
<li>删除的两条指针语句在 p 释放前执行，顺序可互换（都还持有 p 的地址），但考试一般按教材顺序写 ① 再 ②；注意 <b>每条都要同时改 <code>next</code> 和 <code>prior</code> 两个方向</b>，漏掉一个方向遍历时会断链。</li>
<li>插入的四步中，<b><code>p-&gt;prior-&gt;next = s</code> 必须在 <code>p-&gt;prior = s</code> 之前</b>（否则找不到原前驱），且 <code>s</code> 的两个指针要先赋好；记忆：<b>“先接新结点两头，再改旧链”</b>。</li>
<li>双向链表按位置查找仍要 $O(n)$ 从头/尾走；一旦给定结点指针 <code>p</code>，其前插/删除都是 $O(1)$（这正是单链表做不到的——单链表删除给定结点仍要找前驱 $O(n)$，除非“偷懒删除”改 data 后删后继）。</li>
<li>题目若说“在最后一个结点之后插入或删除最后一个结点最省时间”，选<b>带头结点的双循环链表</b>（<code>L-&gt;prior</code> 直接是尾结点，$O(1)$ 找到），不要误选单循环链表（找尾和尾前驱要 $O(n)$）。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s2-6 顺序表 vs 链表：期末对比总表 ==================== */
  "s2-6": {
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>2.5 顺序表 vs 链表：期末对比总表</h3>
  <div class="prose">
<p><b>直觉</b>：顺序表像<b>军训方阵</b>——站得整齐连续，报数（按下标取）极快，但中间插人/有人出列要后面所有人挪位置；链表像<b>手拉手的一串人</b>——站位随意，插人/出列只需松手重拉，但找第 100 个人必须从第一个一路数过去。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>比较维度</th><th>顺序表（顺序存储）</th><th>链表（链式存储）</th></tr></thead><tbody>
<tr><td>存储空间分配</td><td>需<b>预先分配</b>（静态固定数组或动态 <code>malloc/realloc</code>），可能空间闲置或溢出；动态版可扩容但扩容需复制</td><td><b>动态申请</b>，按需分配，不会因预估不足溢出，但每个结点额外存指针</td></tr>
<tr><td>存储空间连续性</td><td>连续</td><td>不连续（结点可分散在堆中）</td></tr>
<tr><td>存储密度</td><td>高（存储密度 $=1$，只存数据）</td><td>低（存储密度 $&lt;1$，每个结点多一个/两个指针域，2018-2019 判断：单链表存储密度小于 1 ✓）</td></tr>
<tr><td>存取方式</td><td><b>随机存取</b>：按位置取第 $i$ 个 $O(1)$（地址公式直接算）</td><td><b>顺序存取</b>：必须从头指针顺 <code>next</code> 找，按位置取 $O(n)$</td></tr>
<tr><td>按值查找</td><td>无序 $O(n)$；有序可二分查找 $O(\log n)$</td><td>无论是否有序都只能遍历 $O(n)$</td></tr>
<tr><td>插入/删除（按位置）</td><td>需移动元素 $O(n)$：插入平均移动 $n/2$，删除平均 $(n-1)/2$；定位后仍需移动</td><td>找前驱 $O(n)$ + 改指针 $O(1)$；若已给前驱/结点指针则纯改指针 $O(1)$，不移动元素</td></tr>
<tr><td>表长变化</td><td>静态表长固定，动态表扩容有复制开销（均摊仍可观）</td><td>表长可自由增减，方便</td></tr>
<tr><td>空间利用率</td><td>连续空间无指针开销，但有预留闲置/扩容暂时双倍空间</td><td>有指针开销，但无预留浪费；易产生内存碎片</td></tr>
<tr><td>典型应用</td><td>按序号访问多、表长稳定、有序表折半查找、稠密多项式系数数组</td><td>频繁插入删除、表长动态变化、稀疏多项式、LRU 队列、链表排序合并</td></tr>
</tbody></table></div>
<p><b>怎么选（简答/选择速答）</b>：</p>
<ul>
<li>若<b>经常按位置访问/随机存取、很少插删、表长可预估</b> → 顺序表；</li>
<li>若<b>经常在任意位置插入删除、表长变化大、难以预估容量</b> → 链表；</li>
<li>若<b>在表尾频繁插入</b> → 顺序表（直接写末尾，注意扩容）或<b>带尾指针的单链表/循环链表</b>（$O(1)$ 找尾）；若<b>还要频繁删尾</b> → 带头结点的双向循环链表（$O(1)$ 找尾及前驱）；</li>
<li>若<b>有序表上要做折半查找</b> → 必须顺序表（链表不能随机访问中点）；</li>
<li>若题目强调<b>不另外占用存储空间/利用原表空间</b> → 链表改指针（空间 $O(1)$）。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：说“链表插入删除时间复杂度总是 $O(1)$”是<b>错</b>的——链表的 $O(1)$ 指“已找到位置/已有结点指针后只需改指针”；按位置 <code>ListInsert(L, i, e)</code> 仍需从头找第 $i-1$ 个结点，$O(n)$。顺序表则定位 $O(1)$ 但移动 $O(n)$。所以按位置插删两者都是 $O(n)$（<code>GetElem</code> 定位收益被移动抵消），而<b>给定结点地址后的操作</b>链表 $O(1)$ 更快。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s2-7 一元多项式的表示与相加 ==================== */
  "s2-7": {
    codes: {
      c1: { name: "addpolyn_sq.c", src: String.raw`// 稠密一元多项式加法：R(x)=P(x)+Q(x)，用顺序表（系数数组）存储
// P 有 m+1 项（0..m），Q 有 n+1 项（0..n），R 长度 k+1=max(m,n)+1
void AddPolyn_Sq(ElemType P[], int m, ElemType Q[], int n, ElemType R[], int &k) {
    int i = 0, j = 0, t = 0;          // i,j 扫描 P,Q，t 写 R
    while (i <= m && j <= n) {        // 两边都还有项
        R[t++] = P[i] + Q[j];         // 同次项系数相加
        i++; j++;
    }
    while (i <= m) R[t++] = P[i++];   // P 剩余项复制
    while (j <= n) R[t++] = Q[j++];   // Q 剩余项复制
    k = t - 1;                        // R 的最高次
}` },
      c2: { name: "addpolyn.c", src: String.raw`#include <stdio.h>
#include <stdlib.h>

typedef struct PNode {
    float coef;              // 系数
    int exp;                 // 指数
    struct PNode *next;      // 指向下一项的指针
} PNode, *Polynomial;        // Polynomial 是指向多项式头结点的指针类型

// 多项式加法：Pa = Pa + Pb（结果复用 Pa 的头结点，销毁 Pb 的头结点）
// 要求 Pa、Pb 均按指数递增有序，且各自为带头结点的单链表
void AddPolyn(Polynomial &Pa, Polynomial &Pb) {
    PNode *p1 = Pa->next;    // p1 扫描 Pa 的当前项
    PNode *p2 = Pb->next;    // p2 扫描 Pb 的当前项
    PNode *p3 = Pa;          // p3 指向结果链表（复用 Pa）的当前尾结点，初始为头结点
    PNode *q;                // 临时指针，用于释放结点

    while (p1 != NULL && p2 != NULL) {   // 两表都还有项
        if (p1->exp < p2->exp) {         // Pa 当前项指数更小
            p3->next = p1;               // 把 p1 接到结果链尾
            p3 = p1;                     // 尾指针后移
            p1 = p1->next;               // p1 后移
        } else if (p1->exp > p2->exp) {  // Pb 当前项指数更小
            p3->next = p2;               // 把 p2 接到结果链尾
            p3 = p2;                     // 尾指针后移
            p2 = p2->next;               // p2 后移
        } else {                         // 指数相等：系数相加
            float sum = p1->coef + p2->coef;
            if (sum != 0) {              // 系数和不为 0：保留一项
                p1->coef = sum;          // 用 p1 存新系数
                p3->next = p1;           // p1 接到结果链尾
                p3 = p1;
                p1 = p1->next;           // p1 后移
                q = p2;                  // 保存 p2 待释放
                p2 = p2->next;           // p2 先后移
                delete q;                // 释放 p2 原结点（malloc 版用 free(q)）
            } else {                     // 系数和为 0：两项抵消，都释放
                q = p1;
                p1 = p1->next;           // 先后移再释放
                delete q;
                q = p2;
                p2 = p2->next;
                delete q;
            }
        }
    }
    p3->next = (p1 != NULL ? p1 : p2);   // 接上剩余的一整串
    delete Pb;                           // 只释放 Pb 的头结点
    Pb = NULL;
}

// 辅助函数：生成一个多项式项结点
PNode *NewTerm(float coef, int exp) {
    PNode *p = new PNode;
    p->coef = coef;
    p->exp = exp;
    p->next = NULL;
    return p;
}

// 辅助函数：打印多项式（形如 7x^0+11x^1+22x^7+5x^17）
void PrintPolyn(Polynomial P) {
    PNode *p = P->next;
    if (p == NULL) { printf("0\n"); return; }
    while (p != NULL) {
        if (p != P->next && p->coef >= 0) printf("+");
        printf("%.0fx^%d", p->coef, p->exp);
        p = p->next;
    }
    printf("\n");
}

int main() {
    Polynomial Pa = new PNode; Pa->next = NULL; // Pa 头结点
    Polynomial Pb = new PNode; Pb->next = NULL; // Pb 头结点
    float aCoef[] = {7, 3, 9, 5};  int aExp[] = {0, 1, 8, 17}; // A(x)=7+3x+9x^8+5x^17
    float bCoef[] = {8, 22, -9};   int bExp[] = {1, 7, 8};     // B(x)=8x+22x^7-9x^8
    PNode *tail = Pa;
    for (int i = 0; i < 4; i++) { tail->next = NewTerm(aCoef[i], aExp[i]); tail = tail->next; }
    tail = Pb;
    for (int i = 0; i < 3; i++) { tail->next = NewTerm(bCoef[i], bExp[i]); tail = tail->next; }

    AddPolyn(Pa, Pb);      // Pa = Pa + Pb
    PrintPolyn(Pa);        // 输出 7x^0+11x^1+22x^7+5x^17

    PNode *p = Pa;         // 释放结果链表全部结点
    while (p != NULL) { PNode *q = p; p = p->next; delete q; }
    return 0;
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>2.6.1 用顺序表存稠密多项式：系数数组合并</h3>
  <div class="prose">
<p><b>直觉</b>：多项式</p>
<div class="formula">$$P(x)=p_0+p_1x+p_2x^2+\cdots+p_nx^n$$</div>
<p>如果从 $0$ 次到 $n$ 次项基本都有（稠密），直接用一个数组 <code>p[i]</code> 存 $x^i$ 的系数即可。两个多项式相加就是<b>对应下标系数相加</b>，与上一章“合并两个有序顺序表”几乎一样，$O(m+n)$ 时间。</p>
<div class="code-slot" data-code="c1"></div>
<p>例：$P(x)=10+5x-4x^2+3x^3+2x^4$，$Q(x)$ 类似，逐项系数相加即可。<b>缺点</b>：若 $S(x)=1+3x^{10000}$ 这种稀疏多项式，要开 10001 个元素的数组，绝大多数系数是 0，浪费空间且加法要遍历所有 0 项，此时改用链表。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>2.6.2 用单链表存稀疏多项式：结点结构与思路</h3>
  <div class="prose">
<p><b>结点设计</b>：每个非零项一个结点，存 <b>系数 <code>coef</code>、指数 <code>exp</code>、下一个指针 <code>next</code></b>；链表按<b>指数递增</b>有序。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">Polynomial Pa：头结点 → [7, 0] → [3, 1] → [9, 8] → [5, 17] → ∧
表示 A17(x) = 7 + 3x + 9x^8 + 5x^17

Polynomial Pb：头结点 → [8, 1] → [22, 7] → [-9, 8] → ∧
表示 B8(x) = 8x + 22x^7 - 9x^8</pre>
<p><b>相加规则</b>（类似归并两个有序链表）：</p>
<ul>
<li>设 <code>p1、p2</code> 分别扫描 <code>Pa、Pb</code> 的当前项，<code>p3</code> 指向结果链表当前尾结点（复用 <code>Pa</code> 的头结点）；</li>
<li>比较 <code>p1-&gt;exp</code> 与 <code>p2-&gt;exp</code>：<br>• <code>p1-&gt;exp &lt; p2-&gt;exp</code>：把 <code>p1</code> 结点摘到结果链尾，<code>p1</code> 后移；<br>• <code>p1-&gt;exp &gt; p2-&gt;exp</code>：把 <code>p2</code> 结点摘到结果链尾，<code>p2</code> 后移；<br>• 指数相等：系数相加 <code>sum = p1-&gt;coef + p2-&gt;coef</code>：<br>• <code>sum != 0</code>：把 <code>p1-&gt;coef</code> 改为 <code>sum</code>，接到结果链尾，释放 <code>p2</code> 对应结点，两者后移；<br>• <code>sum == 0</code>：两项抵消（系数为 0 不保留），<b>同时释放</b> <code>p1</code>、<code>p2</code> 两个结点，两者后移；</li>
<li>一个表扫完后，把另一个表剩余部分整串接到结果链尾；最后释放 <code>Pb</code> 的头结点。</li>
</ul>
<h4>手算逐步表：$A_{17}(x)=7+3x+9x^8+5x^{17}$ 与 $B_8(x)=8x+22x^7-9x^8$ 相加</h4>
<p><b>逐项比较</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>p1 当前项（Pa）</th><th>p2 当前项（Pb）</th><th>比较指数</th><th>操作</th><th>结果链表（Pa 头结点后）</th><th>下一步</th></tr></thead><tbody>
<tr><td>初始</td><td>(7, 0)</td><td>(8, 1)</td><td>—</td><td>—</td><td>空</td><td>—</td></tr>
<tr><td>1</td><td>(7, 0)</td><td>(8, 1)</td><td>$0 &lt; 1$</td><td>摘 <code>p1=(7,0)</code> 接尾，p1 后移</td><td><code>7</code></td><td>p1=(3,1), p2=(8,1)</td></tr>
<tr><td>2</td><td>(3, 1)</td><td>(8, 1)</td><td>$1 = 1$</td><td>系数和 $3+8=11\ne0$：p1 系数改 11 接尾，删除 p2=(8,1)，两者后移</td><td><code>7 + 11x</code></td><td>p1=(9,8), p2=(22,7)</td></tr>
<tr><td>3</td><td>(9, 8)</td><td>(22, 7)</td><td>$8 &gt; 7$</td><td>摘 <code>p2=(22,7)</code> 接尾，p2 后移</td><td><code>7 + 11x + 22x^7</code></td><td>p1=(9,8), p2=(-9,8)</td></tr>
<tr><td>4</td><td>(9, 8)</td><td>(-9, 8)</td><td>$8 = 8$</td><td>系数和 $9+(-9)=0$：<b>两项抵消</b>，同时删除 p1、p2 两结点，两者后移</td><td><code>7 + 11x + 22x^7</code></td><td>p1=(5,17), p2=NULL</td></tr>
<tr><td>5</td><td>(5, 17)</td><td>NULL</td><td>—</td><td>循环结束（p2 空），<code>p3-&gt;next = p1</code> 接剩余整串</td><td><code>7 + 11x + 22x^7 + 5x^{17}</code></td><td>完成</td></tr>
<tr><td>6</td><td>—</td><td>—</td><td>—</td><td>释放 Pb 头结点，返回结果</td><td><b>$7+11x+22x^7+5x^{17}$</b></td><td>—</td></tr>
</tbody></table></div>
<h4>完整相加函数（带中文注释）</h4>
<div class="code-slot" data-code="c2"></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li>指数相等且系数和 <code>sum == 0</code> 时，<b>两个结点都要释放</b>（不能只删一个，否则另一个残留成系数 0 的项）；若用浮点系数判断是否为 0，工程上可用 <code>fabs(sum) &lt; 1e-6</code>。</li>
<li>每次摘结点前先用 <code>q</code> 保存被释放结点、先把 <code>p1/p2</code> 后移再 <code>delete</code>，避免释放后访问。</li>
<li>循环结束后接剩余串 <code>p3-&gt;next = p1 ? p1 : p2;</code> 不能漏；最后只 <code>delete Pb</code>（头结点），不要销毁已经被接入 <code>Pa</code> 的数据结点。</li>
<li>题目若要求用顺序表存储系数，则直接数组下标相加 $O(m+n)$；若题目出现“稀疏多项式、指数很大、非零项少”，立刻想到用<b>链表（coef, exp, next）</b>存储。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s2-8 本章题眼、考前 3 分钟速记与自测 ==================== */
  "s2-8": {
    codes: {
      c1: { name: "s2_8_code1.c", src: String.raw`s->next = ______①______;
______②______ = s;` },
      c2: { name: "s2_8_code2.c", src: String.raw`s->prior = p->prior;  s->next = p;  ______③______;  ______④______;` }
    },
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>2.7 本章题眼对照表</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>看到题眼关键词</th><th>秒选/结论</th></tr></thead><tbody>
<tr><td>线性表是有限序列、可以为空</td><td>对（2016 春选择）</td></tr>
<tr><td>需要 $O(1)$ 按位置取第 $i$ 个元素</td><td>顺序表（随机存取，地址公式 $\mathrm{Loc}(a_1)+(i-1)c$）</td></tr>
<tr><td>要求 $O(1)$ 在表尾追加</td><td>顺序表（末尾写 <code>elem[length++]</code>）；<b>单链表需尾指针/循环链表</b></td></tr>
<tr><td>频繁在表中间插入/删除、表长不定</td><td>链表（不移动元素，改指针）</td></tr>
<tr><td>最常用操作是最后一个结点之后插入/删除</td><td><b>带头结点的双循环链表</b>（$L-&gt;prior$ 即尾，$O(1)$）</td></tr>
<tr><td>存储密度高/无指针额外开销</td><td>顺序表；单链表存储密度 $&lt;1$（判断：对）</td></tr>
<tr><td>有序表折半查找</td><td>必须顺序表（链表不能随机访问中点）</td></tr>
<tr><td>顺序表插入第 $i$ 位前移动元素数</td><td>$n-i+1$；平均 $\frac{n}{2}$</td></tr>
<tr><td>顺序表删除第 $i$ 位移动元素数</td><td>$n-i$；平均 $\frac{n-1}{2}$</td></tr>
<tr><td>顺序表插入合法范围</td><td>$1\le i\le length+1$</td></tr>
<tr><td>顺序表删除/取值合法范围</td><td>$1\le i\le length$</td></tr>
<tr><td>链表插入 <code>s</code> 到 <code>p</code> 之后</td><td><code>s-&gt;next=p-&gt;next; p-&gt;next=s;</code>（顺序不能反）</td></tr>
<tr><td>链表删除 <code>p</code> 的后继</td><td><code>q=p-&gt;next; p-&gt;next=q-&gt;next; free/delete q;</code></td></tr>
<tr><td>双链表在 <code>p</code> 前插入 <code>s</code></td><td>①<code>s-&gt;prior=p-&gt;prior</code> ②<code>s-&gt;next=p</code> ③<code>p-&gt;prior-&gt;next=s</code> ④<code>p-&gt;prior=s</code>（先接新结点两头）</td></tr>
<tr><td>双链表删除 <code>p</code></td><td>①<code>p-&gt;prior-&gt;next=p-&gt;next</code> ②<code>p-&gt;next-&gt;prior=p-&gt;prior</code> ③<code>free/delete p</code></td></tr>
<tr><td>循环链表空表（带头结点）</td><td><code>L-&gt;next == L</code>；遍历条件 <code>p != L</code></td></tr>
<tr><td>循环链表只给尾指针 <code>rear</code></td><td>找头/尾都 $O(1)$；合并两循环链表 $O(1)$</td></tr>
<tr><td>链表逆置原地、不分配新空间</td><td>头插法重连：<code>q=p-&gt;next; p-&gt;next=L-&gt;next; L-&gt;next=p; p=q;</code></td></tr>
<tr><td>合并两个递增有序链表且不另开空间</td><td>双指针归并，结果复用 <code>La</code> 头结点，<code>pc-&gt;next = pa?pa:pb;</code>，$O(m+n)$</td></tr>
<tr><td>删除有序链表重复结点</td><td>相邻比较，相等删 <code>p-&gt;next</code>，<code>p</code> 不动；不等 <code>p</code> 后移</td></tr>
<tr><td>找中间结点</td><td>快慢指针，慢 1 步快 2 步，循环条件 <code>fast &amp;&amp; fast-&gt;next</code></td></tr>
<tr><td>找倒数第 $k$ 个结点</td><td>快指针先走 $k$ 步，再同步走，快指针到 NULL 时慢指针即答案，$O(n),O(1)$</td></tr>
<tr><td>删除无序链表（绝对值）相等结点</td><td>辅助数组 <code>t[n+1]</code> 标记，时间 $O(m)$、空间 $O(n)$（换时间）；或双重循环 $O(n^2),O(1)$</td></tr>
<tr><td>一元多项式 $p_0+p_1x+\dots+p_nx^n$ 稠密</td><td>顺序表/系数数组，加法对应项相加 $O(m+n)$</td></tr>
<tr><td>稀疏多项式（项少、指数高）</td><td>链表结点 <code>coef, exp, next</code> 按指数递增，合并同类项，系数和 0 删除两结点</td></tr>
<tr><td>头插法建表</td><td>结果与输入<b>逆序</b>；尾插法建表保持<b>正序</b></td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🎯</i>2.8 🎯 考前 3 分钟速记</h3>
  <div class="prose">
<ol>
<li>线性表是<b>有限序列</b>（可为空），逻辑结构线性；顺序表和链表是两种存储实现。</li>
<li>顺序表：地址公式 $\mathrm{Loc}(a_i)=\mathrm{Loc}(a_1)+(i-1)\times c$，<b>随机存取 $O(1)$</b>；第 $i$ 个元素存 <code>elem[i-1]</code>。</li>
<li>动态顺序表三成员：<code>elem</code>（基址指针）、<code>length</code>（当前个数）、<code>listsize</code>（容量）；<code>malloc/realloc</code> 按<b>字节</b>申请并判空，<code>realloc</code> 用临时指针接，扩容只改 <code>listsize</code> 不改 <code>length</code>。</li>
<li>顺序表插入合法 <code>1..length+1</code>，移动 $n-i+1$ 个，平均移动 $n/2$；删除合法 <code>1..length</code>，移动 $n-i$ 个，平均移动 $(n-1)/2$；均 $O(n)$。</li>
<li>单链表术语：头指针 <code>L</code> 指向头结点，<code>L-&gt;next</code> 是首元结点（存 $a_1$）；空表 <code>L-&gt;next==NULL</code>；头结点不计入表长。</li>
<li>建表：头插法逆序、尾插法正序（需尾指针 <code>r</code>，初始 <code>r=L</code>）。</li>
<li>插入“先连后，再断前”：<code>s-&gt;next=p-&gt;next; p-&gt;next=s;</code>；删除三步：<code>q=p-&gt;next; p-&gt;next=q-&gt;next; free/delete q;</code>。</li>
<li>双链表插入四步：<code>s-&gt;prior=p-&gt;prior; s-&gt;next=p; p-&gt;prior-&gt;next=s; p-&gt;prior=s;</code>；删除两步：<code>p-&gt;prior-&gt;next=p-&gt;next; p-&gt;next-&gt;prior=p-&gt;prior;</code> 再释放。<b>错一步断链</b>，先接新结点两头。</li>
<li>循环链表：带头结点空表 <code>L-&gt;next==L</code>，遍历 <code>p != L</code>；只给尾指针找头尾 $O(1)$，合并两循环链表 $O(1)$。</li>
<li>五大高频算法：逆置（头插重连 $O(n),O(1)$）；合并有序链表（双指针尾接，剩余整串接上，删 <code>Lb</code> 头结点）；删重（相等删后继 <code>p</code> 不动）；中间（快慢指针 <code>fast &amp;&amp; fast-&gt;next</code>）；倒数第 $k$（快先走 $k$ 步再同步）。</li>
<li>顺序表 vs 链表：随机存取 vs 顺序存取；存储密度 1 vs $&lt;1$；中间插删移动 $O(n)$ vs 改指针（定位仍 $O(n)$）；折半查找必须顺序表。</li>
<li>稀疏多项式：结点 <code>(coef, exp, next)</code> 按指数递增；指数相同系数相加，和为 0 删两个结点。</li>
</ol>
  </div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🧪</i>2.9 🧪 自测题（8 题，附答案与简解）</h3>
  <details class="ex"><summary>第 1 题（填空） ｜ 在长度为 $n$ 的顺序表中，第 $i$ 个元素（$1\le i\le n$）之前插入一个元素，需向后移动 ______ 个元素；若等概率在 $n+1$ 个位置插入，平均移动 ______ 个元素；删除第 $i$ 个元素需向前移动 ______ 个元素。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>$n-i+1$；$\frac{n}{2}$；$n-i$。（插入平均：$\frac{1}{n+1}\sum_{i=1}^{n+1}(n-i+1)=\frac{1}{n+1}\cdot\frac{n(n+1)}{2}=\frac n2$；删除平均：$\frac{1}{n}\sum_{i=1}^{n}(n-i)=\frac{n-1}{2}$。）</p>
  </div>
</details>
<div class="quiz" data-q="s2-8-q1" data-ans="C">
  <div class="q-head"><span class="qn">2</span><span>【选择】下列关于单链表头结点的说法，错误的是（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>头结点是头指针指向的第一个结点</span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>头结点的数据域可以为空，也可以存放表长等信息</span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>头结点存储线性表的第一个数据元素 $a_1$</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>设置头结点可以统一首元结点和其他结点的插入删除操作</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b><b>C</b>。头结点不存有效数据元素，首元结点 <code>L-&gt;next</code> 才存 $a_1$。</div>
</div>
<details class="ex"><summary>第 3 题（代码填空） ｜ 已知带头结点单链表中 <code>p</code> 指向某结点，<code>s</code> 指向待插入的新结点（已赋值），要把 <code>s</code> 插入到 <code>p</code> 之后，请补全：</summary>
  <div class="ex-body">
<div class="code-slot" data-code="c1"></div>
<p>若改为在双链表（<code>prior/next</code>）中把 <code>s</code> 插入到 <code>p</code> 之前，四步依次为：</p>
<div class="code-slot" data-code="c2"></div>
<p><b>参考答案与解析：</b></p><p>① <code>p-&gt;next</code>；② <code>p-&gt;next</code>；③ <code>p-&gt;prior-&gt;next = s</code>；④ <code>p-&gt;prior = s</code>。注意双链表四步里先给 <code>s</code> 接好前驱和后继，再改原前驱和后继的指针。</p>
  </div>
</details>
<details class="ex"><summary>第 4 题（手算） ｜ 单链表 <code>L → [头] → [1] → [2] → [3] → [4] → [5] → ∧</code>，执行 <code>ReverseList(L)</code> 后，头结点之后的序列是什么？写出第 2 轮循环（p 指向 2）时 <code>q</code>、<code>p-&gt;next</code>、<code>L-&gt;next</code> 的值。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>逆置后：<code>L → [头] → [5] → [4] → [3] → [2] → [1] → ∧</code>。 第 1 轮后新链为 <code>1</code>，p=2；第 2 轮：<code>q = p-&gt;next = 3</code>；<code>p-&gt;next = L-&gt;next = 1</code>（2 指向 1）；<code>L-&gt;next = p = 2</code>；新链 <code>2 → 1</code>；<code>p = q = 3</code>。</p>
  </div>
</details>
<details class="ex"><summary>第 5 题（手算） ｜ 已知递增有序单链表 <code>La=(1,2,5)</code>，<code>Lb=(2,3,4)</code>，用 <code>MergeList</code> 合并为递增 <code>Lc</code>（允许重复），写出最终链表内容，并说明合并后 <code>Lb</code> 的哪个结点需要释放、哪些结点被复用。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><code>Lc = (1,2,2,3,4,5)</code>（相等时按 <code>pa-&gt;data &lt;= pb-&gt;data</code> 先取 <code>La</code> 的 2，再取 <code>Lb</code> 的 2）。合并后 <code>La</code>、<code>Lb</code> 的所有<b>数据结点都被复用</b>接入 <code>Lc</code>；只需释放 <code>Lb</code> 的<b>头结点</b>（<code>delete Lb</code>），不能销毁 <code>Lb</code> 的整个链表。</p>
  </div>
</details>
<div class="quiz" data-q="s2-8-q2" data-ans="B">
  <div class="q-head"><span class="qn">6</span><span>【选择】在双向链表中删除 <code>p</code> 所指结点，正确的指针操作顺序是（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span><code>delete p; p-&gt;prior-&gt;next=p-&gt;next; p-&gt;next-&gt;prior=p-&gt;prior;</code></span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span><code>p-&gt;next-&gt;prior=p-&gt;prior; p-&gt;prior-&gt;next=p-&gt;next; delete p;</code></span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span><code>p-&gt;prior=p-&gt;next; p-&gt;next=p-&gt;prior; delete p;</code></span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span><code>p-&gt;prior-&gt;next=p; p-&gt;next-&gt;prior=p; delete p;</code></span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b><b>B</b>。删除必须先把前驱、后继互相接好（两条指针都改完），最后才能 <code>delete p</code>；A 先释放后使用；C 改错方向且丢失后继；D 是把指针指向 p 而不是绕过 p。</div>
</div>
<details class="ex"><summary>第 7 题（简答） ｜ 带头结点的循环单链表只给尾指针 <code>rear</code>，如何 $O(1)$ 找到首元结点？合并两个带尾指针的循环单链表（均带头结点、非空）需要修改哪几根指针？时间复杂度多少？</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>带头结点且 <code>rear</code> 指向尾结点时：头结点为 <code>rear-&gt;next</code>，首元结点为 <code>rear-&gt;next-&gt;next</code>（若 <code>rear-&gt;next == rear</code> 空表需另行判断）。 合并：设两表尾指针 <code>Ta、Tb</code>，保存 <code>p = Ta-&gt;next</code>（A 头结点）、<code>q = Tb-&gt;next</code>（B 头结点）；① <code>Ta-&gt;next = q-&gt;next;</code> ② <code>delete q;</code> ③ <code>Tb-&gt;next = p;</code> 返回新尾 <code>Tb</code>。只改两根指针并释放一个头结点，时间 $O(1)$、空间 $O(1)$。</p>
  </div>
</details>
<details class="ex"><summary>第 8 题（代码/手算） ｜ 已知有序单链表 <code>L = (1,1,2,3,3,3,4)</code>，写出 <code>DeleteDuplicates(L)</code> 执行完后的链表，并简述为什么删除重复结点后指针 <code>p</code> 不能立即后移。若多项式 $A(x)=7+3x+9x^8+5x^{17}$ 与 $B(x)=8x+22x^7-9x^8$ 相加，结果是什么？</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>删除后链表：<code>1 → 2 → 3 → 4</code>。 原因：若 <code>p-&gt;next</code> 与 <code>p-&gt;data</code> 相等被删除后，新的 <code>p-&gt;next</code>（后面的结点）可能仍然与 <code>p</code> 相等（如 3,3,3 连删两次），所以 <code>p</code> 保持不动继续检查新的后继；只有不相等时才 <code>p = p-&gt;next</code>。 多项式相加结果：$7 + 11x + 22x^7 + 5x^{17}$（$x^8$ 项 $9x^8+(-9x^8)=0$ 抵消，删去两个结点）。</p>
  </div>
</details>
</section>`
  }
});
