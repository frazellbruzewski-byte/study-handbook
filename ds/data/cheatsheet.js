/* ============================================================
   data/cheatsheet.js — 两张期末救命速查页
   A. 8 大排序 & 查找算法全景总表
   B. 期末必背 C 语言手写算法模板库（支持挖空模式）
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};

window.DS_DATA.cheatsheet = {
  pages: [

    /* ======================= 页 A：总表 ======================= */
    {
      id: "algo", title: "排序 & 查找全景总表", icon: "📊",
      html: String.raw`
<div class="prose">
  <p class="small muted">这一页是考前 10 分钟看的东西。<b>打印带进考场外候考区</b>，比翻教材快 20 倍。</p>
</div>

<h3 class="sec-h"><span class="ico">🔀</span>一、八大内部排序：复杂度 / 稳定性 / 第 1 趟长什么样</h3>
<div class="tb-wrap"><table class="tb">
  <thead><tr>
    <th>排序方法</th><th class="c">平均</th><th class="c">最好</th><th class="c">最坏</th><th class="c">空间</th>
    <th class="c">稳定性</th><th>第 1 趟之后的结果特征（考点）</th>
  </tr></thead>
  <tbody>
    <tr><td><b>直接插入</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-ok">稳定</span></td>
      <td>前 2 个元素有序，其余不动</td></tr>
    <tr><td><b>折半插入</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n\log n)$ 比较</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-ok">稳定</span></td>
      <td>同直接插入；只减少<b>比较</b>次数，<b>移动</b>次数不变</td></tr>
    <tr><td><b>希尔排序</b></td><td class="c">$O(n^{1.3})$</td><td class="c">$O(n)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-no">不稳定</span></td>
      <td>按增量 $d$ 分组，组内直接插入；整体<b>局部有序</b></td></tr>
    <tr><td><b>冒泡排序</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-ok">稳定</span></td>
      <td><b>最大（或最小）元素到位</b>；序列尾部/头部已排好</td></tr>
    <tr><td><b>快速排序</b></td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n^2)$</td>
      <td class="c">$O(\log n)$~$O(n)$</td><td class="c"><span class="badge-no">不稳定</span></td>
      <td><b>枢轴 pivot 到位</b>，且它左边全小、右边全大；其余元素位置可能大变</td></tr>
    <tr><td><b>简单选择</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n^2)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-no">不稳定</span></td>
      <td><b>最小元素到位</b>（放到最前面），<b>交换次数最少</b>（≤ n−1）</td></tr>
    <tr><td><b>堆排序</b></td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-no">不稳定</span></td>
      <td>先建堆（$O(n)$），再<b>堆顶与末尾交换</b> → 最大值到位，堆规模减 1</td></tr>
    <tr><td><b>二路归并</b></td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n)$</td>
      <td class="c"><span class="badge-ok">稳定</span></td>
      <td><b>每 2 个一组有序</b>（第 k 趟每 $2^k$ 个一组有序）</td></tr>
    <tr><td><b>基数排序</b></td><td class="c">$O(d(n+r))$</td><td class="c">同左</td><td class="c">同左</td><td class="c">$O(n+r)$</td>
      <td class="c"><span class="badge-ok">稳定</span></td>
      <td>按<b>最低位</b>分配收集 → 只看个位数的大小关系</td></tr>
  </tbody>
</table></div>

<div class="mnemonic"><b>稳定性口诀：</b>「<b>快</b>（快排）<b>些</b>（希尔）<b>选</b>（选择）<b>堆</b>」不稳定 —— 其余全稳定</div>
<div class="prose"><p class="small muted">注意「折半插入」是稳定的（它只是把"找位置"的方式从顺序比较换成折半，插入动作一样是整体后移）。</p></div>

<h3 class="sec-h"><span class="ico">🔍</span>二、查找算法总表</h3>
<div class="tb-wrap"><table class="tb">
  <thead><tr><th>查找方法</th><th>存储要求</th><th>ASL（成功）</th><th>ASL（失败）</th><th>时间复杂度</th><th>关键结论</th></tr></thead>
  <tbody>
    <tr><td><b>顺序查找</b></td><td>顺序表 / 链表，<b>无序也行</b></td>
      <td class="c">$\dfrac{n+1}{2}$</td><td class="c">$n+1$（带哨兵）</td><td class="c">$O(n)$</td>
      <td>等概率、每个元素查找概率相同</td></tr>
    <tr><td><b>折半查找</b></td><td><b>顺序存储 + 有序</b></td>
      <td class="c">$\approx \log_2(n+1)-1$</td><td class="c">同上（失败取到外结点）</td><td class="c">$O(\log n)$</td>
      <td>最大比较次数 $=\lfloor\log_2 n\rfloor+1$；判定树高 $=\lceil\log_2(n+1)\rceil$</td></tr>
    <tr><td><b>分块查找</b></td><td>块间有序、块内无序 + 索引表</td>
      <td class="c">$\dfrac{b+1}{2}+\dfrac{s+1}{2}$</td><td class="c">—</td><td class="c">$O(\sqrt{n})$</td>
      <td>$n$ 个元素分 $b$ 块、每块 $s$ 个，最佳 $s=\sqrt{n}$</td></tr>
    <tr><td><b>BST</b></td><td>二叉链表</td><td class="c">$\approx 2\ln n$（随机）</td><td class="c">—</td>
      <td class="c">平均 $O(\log n)$<br>最坏 $O(n)$</td>
      <td>形态取决于<b>插入顺序</b>；中序遍历必升序；退化成单支树时最差</td></tr>
    <tr><td><b>AVL</b></td><td>平衡二叉排序树</td><td class="c">$O(\log n)$</td><td class="c">—</td>
      <td class="c">$O(\log n)$</td>
      <td>高度 $h$ 的最少结点：$N(h)=N(h-1)+N(h-2)+1$</td></tr>
    <tr><td><b>B 树</b></td><td>多路平衡查找树</td><td class="c">$O(\log n)$</td><td class="c">—</td>
      <td class="c">$O(\log n)$</td>
      <td>为<b>磁盘</b>设计：降低树高、减少 I/O 次数</td></tr>
    <tr><td><b>哈希（线性探测）</b></td><td>哈希表</td>
      <td class="c">逐元素累加</td><td class="c">逐地址累加</td><td class="c">$O(1)$ 理想</td>
      <td><b>失败 ASL 的分母 = 模数 $p$，不是表长！</b></td></tr>
    <tr><td><b>哈希（拉链法）</b></td><td>哈希表 + 单链表</td>
      <td class="c">$1+\dfrac{\alpha}{2}$</td><td class="c">$\alpha+e^{-\alpha}$</td><td class="c">$O(1)$</td>
      <td>$\alpha=\dfrac{n}{m}$ 为装填因子；$\alpha$ 越大冲突越多</td></tr>
  </tbody>
</table></div>

<div class="pit"><span class="em">🔥</span><div class="tx"><b>本书第一送命题：哈希失败 ASL 的分母到底填什么？</b><br>
<b>答案：填「散列函数的值域大小」，也就是模数 $p$（$H(key)=key\bmod 13$ 就填 13），不是表长。</b><br>
铁证：2016 春真题 <code>H(key)=key%13</code>，哈希表 <code>ht[0..13]</code> <b>表长是 14</b>，但官方答案的失败 ASL 写成
$\frac{1+13+12+\dots+2}{13}=\frac{91}{13}=7$ —— <b>分母 13，共 13 项</b>。<br>
因为地址只能落在 $0\sim 12$ 这 13 个位置，13 号单元永远不会被散列到，算失败时不该平摊。</div></div>

<h3 class="sec-h"><span class="ico">⏱</span>三、「第 1 趟 / 第 2 趟」速判表（专治排序大题）</h3>
<div class="tb-wrap"><table class="tb">
  <thead><tr><th>题目问法</th><th>怎么秒判</th><th>例子（{29,18,25,47,58,10,51,12}）</th></tr></thead>
  <tbody>
    <tr><td>直接插入 第 1 趟</td><td>只看前 2 个数，小的在前</td><td class="mono">{18,29,25,47,58,10,51,12}</td></tr>
    <tr><td>冒泡 第 1 趟</td><td>从头两两比较，最大值沉到<b>最后</b></td><td class="mono">{18,25,29,47,10,51,12,58}</td></tr>
    <tr><td>简单选择 第 1 趟</td><td>最小值换到<b>第 1 位</b></td><td class="mono">{10,18,25,47,58,29,51,12}</td></tr>
    <tr><td>归并 第 1 趟</td><td>每 2 个一组各自有序</td><td class="mono">{18,29,25,47,10,58,12,51}</td></tr>
    <tr><td>快速排序 第 1 趟</td><td>枢轴归位，左小右大（其余顺序不定）</td><td class="mono">{12,18,25,10,29,58,51,47}（枢轴 29）</td></tr>
    <tr><td>希尔 第 1 趟（d=4）</td><td>下标差 4 的元素分组插入</td><td class="mono">{29,10,25,12,58,18,51,47}</td></tr>
    <tr><td>堆排序 第 1 趟</td><td>建大根堆 → 堆顶与末尾交换</td><td class="mono">建堆 {58,47,51,29,18,10,25,12} → 交换并调整后 {51,47,25,29,18,10,12,58}</td></tr>
    <tr><td>基数排序 第 1 趟</td><td>按<b>个位</b>分配再收集</td><td class="mono">{10,51,12,22…}（按个位 0~9 排）</td></tr>
  </tbody>
</table></div>
<div class="note" style="font-size:12.5px;color:var(--ink3);margin-top:8px">
注：快排第 1 趟的具体结果<b>取决于枢轴取法</b>（取首元素 / 取中间 / 挖坑法），考试只要「枢轴到位 + 左小右大」即可得分；上表按"取首元素 29"演示。
</div>
`
    },

    /* ======================= 页 B：模板库 ======================= */
    {
      id: "tpl", title: "必背 C 语言算法模板库", icon: "⌨️",
      codes: {
        t1: {
          name: "delete_equal.c", blank: [6, 7, 8, 9],
          src: String.raw`void DeleteEqualNode(LinkList head, int n)
{   /* 删除单链表中绝对值相等的结点，仅保留第一次出现的；约定 |data| ≤ n */
    int *t = (int *)malloc(sizeof(int) * (n + 1));  /* 辅助数组，下标 0..n */
    for (int i = 0; i <= n; i++) t[i] = 0;          /* 全部清 0（官方答案只清了 n 个，是瑕疵） */
    LNode *p = head->next, *r = head;               /* p 扫描指针，r 是 p 的前驱 */
    while (p != NULL)
    {
        int v = p->data < 0 ? -p->data : p->data;   /* 取绝对值 */
        if (t[v] == 1) {                            /* 这个绝对值出现过了 → 删掉 p */
            r->next = p->next;                      /* ★① 前驱跨过 p，链不断 */
            LNode *q = p;                           /* ★② 先存住要删的结点 */
            p = r->next;                            /* ★③ p 往后走 */
            free(q);                                /* ★④ 最后才释放 */
        }
        else { t[v] = 1; r = p; p = p->next; }      /* 首次出现 → 保留，r 跟上 */
    }
    free(t);
}
/* 时间 O(m)（m 为表长）；空间 O(n)。这就是「空间换时间」 */`
        },
        t2: {
          name: "search_k.c", blank: [5, 6, 7],
          src: String.raw`int Search_k(LinkList list, int k)
{   /* 查找带头结点单链表中倒数第 k 个结点，找到输出其值并返回 1 */
    LNode *p = list->next, *q = list->next;   /* 两个指针同起点 */
    int i = 0;                                /* 已走过的"有效"步数 */
    while (p != NULL) {
        if (i < k) i++;                       /* ★阶段一：p 先独自走 k 步 */
        else q = q->next;                     /* ★阶段二：p、q 同步走 */
        p = p->next;                          /* p 永远在前进 */
    }
    if (i == k) { printf("%d", q->data); return 1; }  /* 表长 ≥ k，q 即答案 */
    return 0;                                 /* 表长 < k，失败 */
}
/* 时间 O(n)，空间 O(1)。本质上 p 与 q 相距 k 个结点，p 到头时 q 正好是倒数第 k 个 */`
        },
        t3: {
          name: "reverse.c", blank: [4, 5, 6],
          src: String.raw`void Reverse(LinkList L)
{   /* 原地逆置带头结点的单链表：把每个结点依次"头插"回去 */
    LNode *p = L->next, *q;
    L->next = NULL;                    /* ★① 头结点先断开，结果表初始为空 */
    while (p != NULL) {
        q = p->next;                   /* ★② 先记住 p 的后继，否则断链后找不回来 */
        p->next = L->next;             /* ★③ 把 p 插到结果表最前面 */
        L->next = p;                   /* ★④ 头结点指向新的首元结点 */
        p = q;                         /* ★⑤ 前进到原来的下一个 */
    }
}
/* 时间 O(n)，空间 O(1)。②③④ 的顺序一旦写错就是"断链丢失后半段" */`
        },
        t4: {
          name: "create_head.c", blank: [6, 7],
          src: String.raw`void CreateList_H(LinkList &L, int a[], int n)
{   /* 头插法建表：得到的链表顺序与数组【相反】 */
    L = (LNode *)malloc(sizeof(LNode));   /* 建头结点 */
    L->next = NULL;
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i];
        s->next = L->next;                /* ★① 新结点先接上原来的首元 */
        L->next = s;                      /* ★② 再让头结点指向它 */
    }
}
/* 纯 C（没有引用）时函数头要写成 CreateList_H(LinkList *L, ...)，内部用 (*L)->next */`
        },
        t5: {
          name: "create_tail.c", blank: [4, 8, 9],
          src: String.raw`void CreateList_R(LinkList &L, int a[], int n)
{   /* 尾插法建表：顺序与数组【一致】，必须用尾指针 r */
    L = (LNode *)malloc(sizeof(LNode));
    L->next = NULL;
    LNode *r = L;                          /* ★r 始终指向当前尾结点 */
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i];
        s->next = NULL;                    /* 新尾巴的 next 必须置空 */
        r->next = s;                       /* ★挂到尾部 */
        r = s;                             /* ★尾指针后移，这两行不能反 */
    }
}`
        },
        t6: {
          name: "merge.c", blank: [5, 6, 9],
          src: String.raw`void MergeList(LinkList &A, LinkList &B)
{   /* 两个【递增有序】链表归并成一个递增有序链表，复用 A 的头结点 */
    LNode *pa = A->next, *pb = B->next, *r = A;   /* r 是结果表的尾指针 */
    while (pa != NULL && pb != NULL) {
        if (pa->data <= pb->data) { r->next = pa; r = pa; pa = pa->next; }  /* ★取 A 的 */
        else                      { r->next = pb; r = pb; pb = pb->next; }  /* ★取 B 的 */
    }
    r->next = (pa != NULL) ? pa : pb;   /* ★剩下那一整段直接接上，不用再循环 */
    free(B);                            /* B 的头结点不要了 */
}
/* 时间 O(m+n)，空间 O(1)（原地重排，不新建结点） */`
        },
        t7: {
          name: "seqlist.c", blank: [4, 5, 13],
          src: String.raw`#define MAXSIZE 100
typedef struct { ElemType data[MAXSIZE]; int length; } SqList;

bool ListInsert(SqList &L, int i, ElemType e)
{   /* 在第 i 个位置(1 ≤ i ≤ length+1)插入 e */
    if (i < 1 || i > L.length + 1) return false;      /* 位置非法 */
    if (L.length >= MAXSIZE) return false;            /* 表满 */
    for (int j = L.length; j >= i; j--)               /* ★从后往前挪，避免覆盖 */
        L.data[j] = L.data[j - 1];
    L.data[i - 1] = e;  L.length++;                   /* 注意下标差 1 */
    return true;
}
bool ListDelete(SqList &L, int i, ElemType &e)
{
    if (i < 1 || i > L.length) return false;
    e = L.data[i - 1];
    for (int j = i; j < L.length; j++)                /* ★从前往后挪 */
        L.data[j - 1] = L.data[j];
    L.length--;
    return true;
}
/* 插入平均移动 n/2 次；删除平均移动 (n-1)/2 次；第 i 个位置插入移动 n-i+1 个 */`
        },
        t8: {
          name: "bitree.c", blank: [4, 5, 9],
          src: String.raw`/* ---------- 三种递归遍历：只有 visit 的位置不同 ---------- */
void PreOrder(BiTree T)  { if (T) { visit(T); PreOrder(T->lchild);  PreOrder(T->rchild);  } }
void InOrder(BiTree T)   { if (T) { InOrder(T->lchild);  visit(T);  InOrder(T->rchild);  } }
void PostOrder(BiTree T) { if (T) { PostOrder(T->lchild); PostOrder(T->rchild); visit(T); } }

/* ---------- 求深度：递归取左右子树较大者 + 1 ---------- */
int TreeDepth(BiTree T) {
    if (T == NULL) return 0;
    int l = TreeDepth(T->lchild), r = TreeDepth(T->rchild);
    return (l > r ? l : r) + 1;              /* ★别忘了 +1（根自己那一层） */
}

/* ---------- 数叶子：左右都空才是叶子 ---------- */
int CountLeaf(BiTree T) {
    if (T == NULL) return 0;
    if (T->lchild == NULL && T->rchild == NULL) return 1;
    return CountLeaf(T->lchild) + CountLeaf(T->rchild);
}

/* ---------- 层序遍历：必须用队列 ---------- */
void LevelOrder(BiTree T) {
    Queue Q; InitQueue(Q);
    if (T != NULL) EnQueue(Q, T);            /* ★根入队前要判空树 */
    while (!QueueEmpty(Q)) {
        BiTree p; DeQueue(Q, p);  visit(p);
        if (p->lchild) EnQueue(Q, p->lchild);
        if (p->rchild) EnQueue(Q, p->rchild);
    }
}`
        },
        t9: {
          name: "quicksort_heap.c", blank: [6, 7, 15, 21],
          src: String.raw`/* ================= 快速排序：挖坑法 ================= */
int Partition(int a[], int low, int high) {
    int pivot = a[low];                       /* 取第一个元素为枢轴，a[low] 成为"坑" */
    while (low < high) {
        while (low < high && a[high] >= pivot) high--;
        a[low] = a[high];                     /* ★右边比枢轴小的填到左坑 */
        while (low < high && a[low] <= pivot) low++;
        a[high] = a[low];                     /* ★左边比枢轴大的填到右坑 */
    }
    a[low] = pivot;                           /* ★枢轴归位，low 就是最终位置 */
    return low;
}
void QuickSort(int a[], int low, int high) {
    if (low < high) {
        int p = Partition(a, low, high);
        QuickSort(a, low, p - 1);
        QuickSort(a, p + 1, high);
    }
}

/* ================= 堆排序：大根堆（下标从 1 开始） ================= */
void Sift(int a[], int k, int n) {            /* 把 k 号结点向下"筛"到合适位置 */
    int i = k, j = 2 * i, t = a[i];
    while (j <= n) {
        if (j < n && a[j] < a[j + 1]) j++;    /* ★取较大的那个孩子 */
        if (t >= a[j]) break;                 /* 父已不小于孩子，停止 */
        a[i] = a[j];  i = j;  j = 2 * i;      /* 孩子上移，继续往下 */
    }
    a[i] = t;
}
void HeapSort(int a[], int n) {
    for (int k = n / 2; k >= 1; k--) Sift(a, k, n);   /* ★初建堆从 ⌊n/2⌋ 开始 */
    for (int i = n; i > 1; i--) {
        int t = a[1]; a[1] = a[i]; a[i] = t;          /* 堆顶（最大）换到末尾 */
        Sift(a, 1, i - 1);                            /* 剩下的重新调整 */
    }
}`
        },
        t10: {
          name: "full_program.c", blank: [8, 9, 10],
          src: String.raw`/* 2016-17 真题原题：对 {50,52,85,22,96,17,36,55,42,13} 升序排序，
   要求"写一个完整的程序，有输入输出"。下面给冒泡版本（官方参考答案给的是选择排序风格，
   两种都给分——编程题答案不唯一）。 */
#include <stdio.h>

int main(void) {
    int a[10] = {50, 52, 85, 22, 96, 17, 36, 55, 42, 13};
    int i, j, t, n = 10;

    for (i = 0; i < n; i++) printf("%d ", a[i]);   /* 输出：原始序列 */
    printf("\n");

    for (i = 0; i < n - 1; i++)                    /* ★外层 n-1 趟 */
        for (j = 0; j < n - 1 - i; j++)            /* ★内层每趟少比一个 */
            if (a[j] > a[j + 1]) {                 /* ★升序：前大则交换 */
                t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }

    for (i = 0; i < n; i++) printf("%d ", a[i]);   /* 输出：排序结果 */
    printf("\n");
    return 0;
}`
        }
      },
      html: String.raw`
<div class="prose">
  <p class="small muted">按 <b>考频从高到低</b>排列。点右上角「挖空」可以把关键指针语句藏起来，
  自己默写一遍再点开对照 —— <b>这是把"看懂"变成"写得出"的唯一办法</b>。</p>
</div>

<div class="tpl"><div class="tpl-head"><b>① 删除绝对值相等的结点</b><span class="lv">15 分 · 考 2 次</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t1">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t1"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>踩分点</b>：思想 3 分（空间换时间、辅助数组标记）· 结构体定义 2 分 · 代码 8 分（★ 四行是核心）· 复杂度 2 分。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>② 查找倒数第 k 个结点</b><span class="lv">20 分 · 考 1 次</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t2">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t2"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>踩分点</b>：思想 5 分（双指针、相距 k）· 代码 12 分 · 复杂度 3 分。思想写清楚就能先拿 5 分。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>③ 单链表原地逆置</b><span class="lv">高频变形</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t3">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t3"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>核心</b>：头插法。②③④ 的顺序就是「不断链」的全部秘密，也是唯一会考改错的地方。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>④ 头插法建表</b><span class="lv">基础必背</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t4">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t4"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>注意</b>：头插得到的是<b>逆序</b>链表，考题常问「若要顺序一致该用哪种」→ 尾插法。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑤ 尾插法建表</b><span class="lv">基础必背</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t5">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t5"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>易错</b>：忘记 <code>r = s</code> → 每次都插在同一个位置，最后只剩一个结点。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑥ 两个有序链表归并</b><span class="lv">常见变形</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t6">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t6"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>技巧</b>：结果直接复用 A 的头结点，做到 <b>空间 O(1)</b>，比新建结点版本更得分。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑦ 顺序表插入 / 删除（填空级）</b><span class="lv">考 3 次</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t7">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t7"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>必背结论</b>：插入移动 $n-i+1$ 个（第 1 位插要移 n 个）· 平均 $n/2$ · 删除平均 $(n-1)/2$。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑧ 二叉树四件套：遍历 / 深度 / 叶子 / 层序</b><span class="lv">大纲点名</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t8">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t8"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>记忆</b>：三种遍历代码<b>完全一样</b>，只有 <code>visit</code> 的位置不同（前/中/后）。复习提纲写「编程题可能考树（递归）」，就靠这四段。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑨ 快排 Partition + 堆排序 Sift</b><span class="lv">排序大题核心</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t9">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t9"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>两个致命细节</b>：快排枢轴归位是 <code>a[low]=pivot</code>（不是 a[high]）；堆排序初建堆从 <code>n/2</code> 开始（不是 n）。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑩ 完整可运行程序（2016-17 真题）</b><span class="lv">10 分原题</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t10">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t10"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>注意</b>：题目要求「有输入输出」，所以必须写 <code>#include</code>、<code>main</code>、两个 <code>printf</code> 循环 —— 只写排序函数会被扣分。</p></div>
</div></div>
`
    }
  ]
};
