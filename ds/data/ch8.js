/* ============================================================
   data/ch8.js — 第 8 章 排序
   由 scripts/ds-build/build-chapters.py 自动生成，请勿手改
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {
  /* ==================== s8-1 排序的基本概念与题眼对照 ==================== */
  "s8-1": {
    codes: {
      c1: { name: "s8_1_code1.c", src: String.raw`#define MAXSIZE 20
typedef int KeyType;                     // 以整型关键字为例
typedef struct {                         // 每个记录的结构
    KeyType key;                         // 关键字（排序比较的依据）
    InfoType otherinfo;                  // 其他数据项
} RedType;
typedef struct {
    RedType r[MAXSIZE + 1];              // r[0] 通常作哨兵或暂存单元，r[1..length] 存记录
    int length;                          // 当前记录个数 n
} SqList;` }
    },
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>第 8 章 考频雷达与本章导读</h3>
  <div class="prose">
<div class="formula"><p><b>本章怎么考</b>：选择/填空/判断必考“稳定性、时间复杂度、空间复杂度、适用场景、哪种排序每趟确定一个元素最终位置、给定初始序列的一趟结果”；综合应用题几乎必考“给一组 8~10 个关键字，写出直接插入/冒泡/简单选择/归并/基数排序的一趟或逐趟结果”，以及快速排序划分、堆排序建堆与调整。<b>排序过程必须亲手按趟写数组状态，不能只背结论。</b></p></div>
  </div>
</section>

<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>8.1 排序的基本概念与题眼对照表</h3>
  <div class="prose">
<ul>
<li><b>排序</b>：把一组杂乱无章的数据按关键字递增/递减排列。</li>
<li><b>内部排序</b>：待排序记录全部在内存中；<b>外部排序</b>：记录一部分在内存、一部分在外存（数据量大，需要分批调入内存并写回外存）。</li>
<li><b>衡量指标</b>：时间复杂度（比较次数 + 移动次数）、空间复杂度（辅助空间）、<b>稳定性</b>。</li>
<li><b>稳定性定义</b>：若待排序列中有两个关键字相等的记录 A、B，排序前 A 在 B 前，排序后 A 仍排在 B 前，则该排序方法<b>稳定</b>；若可能颠倒则<b>不稳定</b>。稳定性与算法快慢无关（“稳定排序效率一定高”是错的）。<br>• <b>稳定</b>：直接插入、折半插入、冒泡、归并、基数。<br>• <b>不稳定</b>：<b>快排、希尔、简单选择、堆排序</b>（口诀：<b>「快希选堆不稳」</b>）。<br>• 记忆例：<code>[2, 2*, 1]</code> 做简单选择排序，第一趟把 1 与第一个 2 交换 → <code>[1, 2*, 2]</code>，两个 2 顺序反了，所以不稳定。</li>
<li><b>顺序表存储定义</b>：教材用 <code>r[0]</code> 作哨兵/暂存单元，有效记录存在 <code>r[1..n]</code>。</li>
</ul>
<div class="code-slot" data-code="c1"></div>
<ul>
<li><b>“每趟能确定一个元素最终位置”的排序</b>：<b>冒泡排序</b>（每趟最大值沉到末尾）、<b>简单选择排序</b>（每趟最小值放到开头）、<b>堆排序</b>（每趟堆顶最大/最小放到末尾）、<b>快速排序</b>（每趟基准 pivot 落到最终位置）。<b>直接插入/折半插入/希尔/归并/基数不一定</b>每趟都能确定最终位置。</li>
<li><b>初始序列有序（正序）</b>：直接插入最好 $O(n)$；冒泡带提前终止最好 $O(n)$（1 趟 $n-1$ 次比较、0 移动）；快排反而<b>最坏</b> $O(n^2)$（划分极不平衡，递归树单支）；堆排序、归并、简单选择与初始序列无关仍 $O(n\log n)$ / $O(n^2)$。</li>
<li><b>初始序列逆序</b>：直接插入最坏 $O(n^2)$；冒泡最坏（必须 $n-1$ 趟）；快排也最坏/接近最坏；堆/归并不受影响。</li>
<li><b>比较次数与初始排列无关</b>的排序：简单选择（固定 $n(n-1)/2$ 次比较）、折半插入（比较次数只与 $n$ 有关，但移动次数有关）、堆/归并（大 O 意义下比较次数稳定）；直接插入、冒泡、快排比较次数与初始排列关系很大。</li>
<li><b>存储结构</b>：顺序存储适合所有排序；链表适合<b>直接插入、归并、基数</b>（不需大量随机访问）；<b>折半插入、希尔、快排、堆排不宜链表</b>（需要随机访问/下标跳跃）。</li>
</ul>
  </div>
</section>

<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>8.1.1 题眼对照表</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>题眼/要求</th><th>秒选</th></tr></thead><tbody>
<tr><td>要求稳定</td><td>归并排序、基数排序；小规模可用直接插入/冒泡</td></tr>
<tr><td>内存紧张、空间 $O(1)$，且最坏也要 $O(n\log n)$</td><td><b>堆排序</b>（空间 $O(1)$）</td></tr>
<tr><td>平均速度最快/分布随机不稳定</td><td><b>快速排序</b>（基于比较的内部排序平均性能最好）</td></tr>
<tr><td>基本有序（接近有序）</td><td><b>直接插入排序</b>（$O(n)$）；带提前终止的冒泡也可</td></tr>
<tr><td>$n$ 很小（如 $n&lt;10$）</td><td>直接插入排序（简单且常数小）</td></tr>
<tr><td>关键字多、位数固定、不比较关键字</td><td><b>基数排序</b>（LSD，时间 $O(d(n+r))$）</td></tr>
<tr><td>只需找前 $k$ 个最大/最小</td><td>堆排序最节省时间（建堆取 $k$ 次）</td></tr>
<tr><td>要求最坏 $O(n\log n)$ 且稳定</td><td>归并排序（空间 $O(n)$）</td></tr>
<tr><td>不能保证每趟至少将一个元素放到最终位置</td><td>希尔排序、直接插入、归并、基数（不选冒泡/选择/堆/快排）</td></tr>
<tr><td>时间与初始序列无关</td><td>简单选择、折半插入（比较次数）、堆、归并</td></tr>
<tr><td>平均时间分类</td><td>$O(n^2)$：插入/冒泡/选择；$O(n\log n)$：快排/堆/归并；$O(n^{1+\varepsilon})$：希尔；$O(n)$：基数</td></tr>
</tbody></table></div>
  </div>
</section>`
  },
  /* ==================== s8-2 插入类排序：直接插入、折半插入、希尔排序 ==================== */
  "s8-2": {
    codes: {
      c1: { name: "insertsort.c", src: String.raw`void InsertSort(SqList &L) {             // 对顺序表 L 做直接插入排序（1-based）
    int i, j;
    for (i = 2; i <= L.length; ++i) {     // ① 第 i 趟：把 r[i] 插入有序区 r[1..i-1]
        if (L.r[i].key < L.r[i-1].key) {  // ② 若 r[i] 比前一个还小，才需要移动
            L.r[0] = L.r[i];             // ③ 待插入记录暂存到 r[0]（哨兵/暂存）
            L.r[i] = L.r[i-1];           // ④ r[i-1] 后移到 i
            for (j = i-2; L.r[0].key < L.r[j].key; --j) // ⑤ 从 i-2 起向前找，比 key 大的后移
                L.r[j+1] = L.r[j];       //    记录后移一位（不用判 j>=1，因为哨兵 r[0] 一定相等停下）
            L.r[j+1] = L.r[0];           // ⑥ 把暂存的 key 插入到 j+1 位置
        }
    }
}` },
      c2: { name: "binsertsort.c", src: String.raw`void BInsertSort(SqList &L) {            // 折半插入排序（1-based）
    int i, j, low, high, mid;
    for (i = 2; i <= L.length; ++i) {     // ① 依次插入 r[2..n]
        L.r[0] = L.r[i];                 // ② 暂存待插记录到 r[0]
        low = 1; high = i - 1;           // ③ 在有序区 r[1..i-1] 中折半找位置
        while (low <= high) {            // ④ 闭区间非空
            mid = (low + high) / 2;      //    取中点（向下取整）
            if (L.r[0].key < L.r[mid].key) // ⑤ 待插记录较小：去左半区
                high = mid - 1;
            else                          // ⑥ 待插记录 >= 中点：去右半区（相等时放后面，保稳定）
                low = mid + 1;
        }
        for (j = i - 1; j >= high + 1; --j) // ⑦ 插入位置为 high+1，其后元素统一后移
            L.r[j+1] = L.r[j];
        L.r[high+1] = L.r[0];            // ⑧ 放入正确位置
    }
}` },
      c3: { name: "shellinsert.c", src: String.raw`void ShellInsert(SqList &L, int dk) {     // 对顺序表 L 做一趟增量为 dk 的希尔排序
    int i, j;
    for (i = dk + 1; i <= L.length; ++i) { // ① 从第 dk+1 个记录开始，依次插入各自子表
        if (L.r[i].key < L.r[i-dk].key) {  // ② 同子表前一个记录比，若逆序才需调整
            L.r[0] = L.r[i];               // ③ 暂存到 r[0]
            for (j = i - dk; j > 0 && L.r[0].key < L.r[j].key; j -= dk)
                L.r[j+dk] = L.r[j];        // ④ 子表中比它大的记录向后（隔 dk）移动
            L.r[j+dk] = L.r[0];            // ⑤ 插入到该子表正确位置
        }
    }
}

void ShellSort(SqList &L, int dlta[], int t) { // dlta[0..t-1] 为增量序列，t 为趟数
    for (int k = 0; k < t; ++k)            // ① 依次取每个增量
        ShellInsert(L, dlta[k]);           // ② 做一趟增量为 dlta[k] 的希尔排序
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.2.1 直接插入排序</h3>
  <div class="prose">
<p><b>直觉</b>：像打扑克摸牌，左手已有的牌是有序的，右手摸一张新牌，从右往左比，比它大的牌都往右挪一格，再把新牌插到空位。第 $i$ 趟把 <code>r[i]</code> 插入有序区 <code>r[1..i-1]</code>。</p>
<p><b>代码模板</b>（下标约定：<code>L.r[1..n]</code> 存记录，<code>L.r[0]</code> 作暂存哨兵；共 $n-1$ 趟，从 $i=2$ 开始）：</p>
<div class="code-slot" data-code="c1"></div>
<p><b>8 元素逐趟结果表</b>（初始 <code>49, 38, 65, 97, 76, 13, 27, 49*</code>，<code>49*</code> 表示后一个同值 49）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>趟</th><th>插入元素</th><th>有序区变化（完整数组）</th><th>说明</th></tr></thead><tbody>
<tr><td>初态</td><td>—</td><td>49 38 65 97 76 13 27 49*</td><td>第 1 个 49 视作有序</td></tr>
<tr><td>1</td><td>38</td><td><b>38 49</b> 65 97 76 13 27 49*</td><td>38&lt;49，49 后移，38 插到前面</td></tr>
<tr><td>2</td><td>65</td><td>38 49 <b>65</b> 97 76 13 27 49*</td><td>65&gt;49，不移动</td></tr>
<tr><td>3</td><td>97</td><td>38 49 65 <b>97</b> 76 13 27 49*</td><td>97&gt;65，不移动</td></tr>
<tr><td>4</td><td>76</td><td>38 49 65 <b>76 97</b> 13 27 49*</td><td>97 后移，76 插在 97 前</td></tr>
<tr><td>5</td><td>13</td><td><b>13</b> 38 49 65 76 97 27 49*</td><td>13 最小，前面全部后移</td></tr>
<tr><td>6</td><td>27</td><td>13 <b>27</b> 38 49 65 76 97 49*</td><td>从右往左，27 插在 13 与 38 之间</td></tr>
<tr><td>7</td><td>49*</td><td>13 27 38 49 <b>49</b>* 65 76 97</td><td>49* 插在所有 ≤49 的元素之后；<b>相等时用 <code>&lt;</code> 比较，稳定的体现</b></td></tr>
</tbody></table></div>
<p><b>性能</b>：</p>
<ul>
<li>最好（初始已正序）：每趟只比较 1 次、不移动，总比较 $n-1$ 次，时间 $O(n)$；</li>
<li>最坏（初始逆序）：第 $i$ 趟比较 $i$ 次、移动 $i+1$ 次（含存入 <code>r[0]</code> 和最终插入），总比较/移动约 $\frac{n(n+1)}{2}$，时间 $O(n^2)$；平均约 $n^2/4$，$O(n^2)$；</li>
<li>空间 $O(1)$（只用 <code>r[0]</code> 暂存）；<b>稳定</b>。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：写逐趟结果时只写“有序区+无序区”的完整数组，别漏掉未处理的后半段；<code>r[0]</code> 不参与输出结果；相等时不能移动，否则不稳定。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.2.2 折半插入排序</h3>
  <div class="prose">
<p><b>直觉</b>：有序区已经排好，找插入位置时不用从右往左逐个比，而是用<b>折半查找</b>确定位置，然后统一把后面的元素后移。<b>只减少比较次数，不减少移动次数</b>（判断题：折半插入减少了元素移动次数 → 错）。</p>
<p><b>代码模板</b>（下标约定：<code>L.r[1..n]</code>，<code>L.r[0]</code> 暂存待插记录）：</p>
<div class="code-slot" data-code="c2"></div>
<p><b>8 元素逐趟结果</b>：最终每趟数组状态与直接插入<b>完全相同</b>（见 8.2.1 表），只是查找位置的比较次数不同：对同一序列，各趟折半比较次数依次为 <code>1, 2, 2, 3, 2, 3, 3</code>（共 16 次）；而直接插入在最坏逆序时比较次数更多，但在<b>初始基本有序</b>时直接插入比较更少（甚至每趟 1 次），所以“有序时直接插入比折半插入比较次数少”。</p>
<p><b>性能</b>：比较次数与初始排列无关，插入第 $i$ 个记录约 $\lfloor\log_2 i\rfloor+1$ 次，总比较 $O(n\log n)$ 次量级但移动次数仍与初始排列有关，最坏移动 $O(n^2)$，因此<b>时间复杂度仍为 $O(n^2)$</b>；空间 $O(1)$；<b>稳定</b>。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：折半插入只优化“找位置”的比较次数，整体复杂度还是 $O(n^2)$；稳定（比较用 <code>&lt;</code> 时相等元素落到右半区，插在后面）。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.2.3 希尔排序（缩小增量排序）</h3>
  <div class="prose">
<p><b>直觉</b>：直接插入排序在“基本有序、$n$ 小”时很快。希尔排序先按大增量 $d_k$ 把相隔 $d_k$ 的记录分在一组做直接插入排序，让小元素大步往前跳、大元素大步往后跳；再缩小增量，最后 $d_k=1$ 时整体已基本有序，再做一次直接插入排序即可。</p>
<p><b>规则</b>：</p>
<ul>
<li>增量序列 $d_1&gt;d_2&gt;\cdots&gt;d_t=1$，<b>最后一个增量必须为 1</b>，且各增量最好互质（无公因子）；</li>
<li>每趟对每个“间隔 $d_k$”的子序列分别做直接插入排序；子序列不是连续分段，而是下标间隔 $d_k$ 的“跳跃分组”。</li>
</ul>
<p><b>8 元素逐趟结果</b>（初始 <code>49, 38, 65, 97, 76, 13, 27, 49*</code>，取增量 <code>4, 2, 1</code>）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>趟</th><th>$d_k$</th><th>分组（下标从 1 开始）</th><th>组内排序后完整数组</th></tr></thead><tbody>
<tr><td>初态</td><td>—</td><td>—</td><td>49 38 65 97 76 13 27 49*</td></tr>
<tr><td>1</td><td>4</td><td>(1,5):49,76；(2,6):38,13；(3,7):65,27；(4,8):97,49*</td><td><b>49 13 27 49</b>* 76 38 65 97</td></tr>
<tr><td>2</td><td>2</td><td>奇数组 (1,3,5,7)：<code>[49,27,76,65]→[27,49,65,76]</code>；偶数组 (2,4,6,8)：<code>[13,49*,38,97]→[13,38,49*,97]</code></td><td><b>27 13 49 38 65 49</b>* 76 97</td></tr>
<tr><td>3</td><td>1</td><td>全体一个组 (1..8) 做直接插入排序</td><td><b>13 27 38 49 49</b>* 65 76 97</td></tr>
</tbody></table></div>
<div class="formula"><p>逐趟核对：</p>
<ul>
<li>第 1 趟 $d=4$：子序列 <code>[49,76]</code>、<code>[38,13]→[13,38]</code>、<code>[65,27]→[27,65]</code>、<code>[97,49*]→[49*,97]</code>，放回原位置得到 <code>49 13 27 49* 76 38 65 97</code>。</li>
<li>第 2 趟 $d=2$：奇数下标子序列 <code>[49,27,76,65]→[27,49,65,76]</code>；偶数下标子序列取第 2 位=13、第 4 位=49*、第 6 位=38、第 8 位=97，排序得 <code>[13,38,49*,97]</code>；按原下标放回得 <code>27 13 49 38 65 49* 76 97</code>。</li>
<li>第 3 趟 $d=1$：整体直接插入得 <code>13 27 38 49 49* 65 76 97</code>。</li>
</ul>
<p><b>注意</b>：希尔排序<b>不稳定</b>——上面第 2 趟后 49* 跑到了 49 前面（若用增量 5,3,1 也会在提前的趟中打乱相等元素顺序）。</p></div>
<p><b>代码模板</b>（下标约定：<code>L.r[1..n]</code>，<code>r[0]</code> 暂存；每趟 <code>dk</code> 为增量）：</p>
<div class="code-slot" data-code="c3"></div>
<p><b>性能</b>：时间复杂度与增量序列有关，经验约 $O(n^{1.25})\sim O(n^{1.6})$，最坏 $O(n^2)$（依增量而定），优于直接插入的平均但达不到 $O(n\log n)$；空间 $O(1)$；<b>不稳定</b>；<b>不宜在链式存储结构上实现</b>（要按增量跳跃访问下标）。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：分组是“下标相差 $d_k$”不是“连续 $d_k$ 个一组”；每趟得到的数组要按原下标放回；最后一个增量必须 1；希尔排序不稳定（相等元素可能被分到不同子序列而交换先后）。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s8-3 交换类排序：冒泡排序与快速排序 ==================== */
  "s8-3": {
    codes: {
      c1: { name: "bubblesort.c", src: String.raw`void BubbleSort(SqList &L) {              // 冒泡排序（1-based，带提前终止）
    int m = L.length - 1;                 // ① 最多需要 n-1 趟；m 为本趟比较的右边界
    int flag = 1;                         // ② 交换标志：1 表示上一趟有交换
    RedType x;
    while (m > 0 && flag == 1) {          // ③ 还有待排元素且上趟发生过交换
        flag = 0;                         // ④ 本趟开始前先假定没有交换
        for (int j = 1; j <= m; ++j) {    // ⑤ 从头到尾两两比较 r[j] 与 r[j+1]
            if (L.r[j].key > L.r[j+1].key) { // ⑥ 逆序则交换（严格大于，保稳定）
                flag = 1;                 //    标记本趟发生过交换
                x = L.r[j]; L.r[j] = L.r[j+1]; L.r[j+1] = x; // 三者交换
            }
        }
        --m;                              // ⑦ 末尾最大值已就位，右边界左移
    }
}` },
      c2: { name: "partition.c", src: String.raw`int Partition(SqList &L, int low, int high) { // 一趟划分：把 <=pivot 放左，>=pivot 放右
    L.r[0] = L.r[low];                    // ① 取区间第一个记录作基准，暂存到 r[0]
    KeyType pivotkey = L.r[low].key;      // ② 记录基准关键字
    while (low < high) {                  // ③ 双指针从两端交替逼近
        while (low < high && L.r[high].key >= pivotkey)
            --high;                       // ④ 右指针向左找第一个 < pivotkey 的记录
        L.r[low] = L.r[high];             // ⑤ 把它填到左边 low 位置（空位转移到 high）
        while (low < high && L.r[low].key <= pivotkey)
            ++low;                        // ⑥ 左指针向右找第一个 > pivotkey 的记录
        L.r[high] = L.r[low];             // ⑦ 把它填到右边 high 位置（空位转移到 low）
    }
    L.r[low] = L.r[0];                    // ⑧ low==high：基准放到最终位置
    return low;                           // ⑨ 返回基准位置，用于递归左右子表
}

void QSort(SqList &L, int low, int high) { // 递归快速排序（闭区间 [low, high]）
    if (low < high) {                     // ① 区间长度 >1 才划分
        int pivotloc = Partition(L, low, high); // ② 划分并取基准位置
        QSort(L, low, pivotloc - 1);      // ③ 递归排左子表
        QSort(L, pivotloc + 1, high);     // ④ 递归排右子表
    }
}
// 调用：QSort(L, 1, L.length);` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.3.1 冒泡排序（起泡排序）</h3>
  <div class="prose">
<p><b>直觉</b>：从前往后两两比较相邻元素，逆序就交换，每趟把当前最大的元素“冒”到末尾。若某一趟没有任何交换，说明已经有序，可以<b>提前终止</b>。</p>
<p><b>代码模板</b>（下标约定：<code>L.r[1..n]</code>，<code>r[0]</code> 可不用；<code>m</code> 控制待排区末尾）：</p>
<div class="code-slot" data-code="c1"></div>
<p><b>8 元素逐趟结果表</b>（初始 <code>49, 38, 65, 97, 76, 13, 27, 49*</code>）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>趟</th><th>交换次数</th><th>本趟结束数组</th><th>已确定最终位置的元素</th></tr></thead><tbody>
<tr><td>初态</td><td>—</td><td>49 38 65 97 76 13 27 49*</td><td>—</td></tr>
<tr><td>1</td><td>5</td><td>38 49 65 76 13 27 49* <b>97</b></td><td>97 到第 8 位</td></tr>
<tr><td>2</td><td>3</td><td>38 49 65 13 27 49* <b>76 97</b></td><td>76 到第 7 位</td></tr>
<tr><td>3</td><td>3</td><td>38 49 13 27 49* <b>65 76 97</b></td><td>65 到第 6 位</td></tr>
<tr><td>4</td><td>2</td><td>38 13 27 <b>49 49</b>* 65 76 97</td><td>49* 到第 5 位</td></tr>
<tr><td>5</td><td>2</td><td><b>13 27 38 49 49</b>* 65 76 97</td><td>13 到第 1 位，实际已整体有序</td></tr>
<tr><td>6</td><td>0</td><td>13 27 38 49 49* 65 76 97</td><td>无交换 → 提前终止，不再做第 7 趟</td></tr>
</tbody></table></div>
<div class="formula"><p>第 1 趟过程示范：<code>49</code>与<code>38</code>换→<code>38 49 ...</code>；<code>49</code>与<code>65</code>不换；<code>65</code>与<code>97</code>不换；<code>97</code>与<code>76</code>换；<code>97</code>与<code>13</code>换；<code>97</code>与<code>27</code>换；<code>97</code>与<code>49*</code>换→末尾 97。<b>每趟最多把一个最大值送到最终位置</b>（每趟至少确定一个最终位置）。 若要强制走满 $n-1$ 趟（不提前终止），第 6、7 趟都无交换；对初始逆序 <code>8 7 6 5 4 3 2 1</code> 必须走满 7 趟，第 $i$ 趟比较 $n-i$ 次、交换 $n-i$ 次。</p></div>
<p><b>性能</b>：最好（正序，带提前终止）：1 趟，比较 $n-1$ 次，移动 0，$O(n)$；最坏（逆序）：$n-1$ 趟，第 $i$ 趟比较 $n-i$ 次、每次交换 3 次移动，总比较 $\frac{n(n-1)}{2}$、移动 $\frac{3n(n-1)}{2}$，$O(n^2)$；平均 $O(n^2)$；空间 $O(1)$；<b>稳定</b>（相邻交换且严格 <code>&gt;</code> 才换）。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：不带 <code>flag</code> 的冒泡最好情况也是 $O(n^2)$；冒泡每一趟确定的是<b>最大值</b>到后部最终位置；顺序表从后往前冒（把最小值放到前面）也可，但每趟确定位置的方向不同，写结果按题目要求方向。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.3.2 快速排序</h3>
  <div class="prose">
<p><b>直觉</b>：选一个基准 pivot（通常取第一个元素），用双指针把小于 pivot 的元素甩到左边、大于等于的甩到右边，一趟划分后 <b>pivot 就落在最终有序位置上</b>，且左边都 ≤ pivot、右边都 ≥ pivot；再对左右两个子表递归做同样的划分，直到子表长度 ≤1。</p>
<p><b>下标约定</b>：<code>L.r[1..n]</code>，<code>L.r[0]</code> 暂存 pivot；<code>Partition(L, low, high)</code> 对闭区间 <code>[low, high]</code> 划分，返回 pivot 最终下标。</p>
<div class="code-slot" data-code="c2"></div>
<h4>手算模板：8 元素第一趟划分 i/j 双指针逐步表</h4>
<p>初始 <code>r[1..8] = 49, 38, 65, 97, 76, 13, 27, 49*</code>，<code>pivot = 49</code> 存入 <code>r[0]</code>。<code>low=1, high=8</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>动作（指针移动 / 填位）</th><th>当前数组 r[1..8]</th><th>low, high</th></tr></thead><tbody>
<tr><td>初态</td><td>取 r[1]=49 作基准存 r[0]</td><td>49 38 65 97 76 13 27 49*</td><td>1, 8</td></tr>
<tr><td>1</td><td>high 从 8 左移：49*≥49 移过；到 7(27)&lt;49 停，<code>r[1]=27</code></td><td>27 38 65 97 76 13 27 49*</td><td>1, 7</td></tr>
<tr><td>2</td><td>low 从 1 右移：27≤49 过、38≤49 过；到 3(65)&gt;49 停，<code>r[7]=65</code></td><td>27 38 65 97 76 13 65 49*</td><td>3, 7</td></tr>
<tr><td>3</td><td>high 从 7 左移：65≥49 过；到 6(13)&lt;49 停，<code>r[3]=13</code></td><td>27 38 13 97 76 13 65 49*</td><td>3, 6</td></tr>
<tr><td>4</td><td>low 从 3 右移：13≤49 过；到 4(97)&gt;49 停，<code>r[6]=97</code></td><td>27 38 13 97 76 97 65 49*</td><td>4, 6</td></tr>
<tr><td>5</td><td>high 从 6 左移：97≥49 过、76≥49 过，high=4 与 low 相遇</td><td>27 38 13 97 76 97 65 49*</td><td>4, 4</td></tr>
<tr><td>6</td><td>循环结束，<code>r[4]=r[0]=49</code></td><td><b>27 38 13 49 76 97 65 49</b>*</td><td>—</td></tr>
</tbody></table></div>
<p><b>第一趟划分结果</b>：<code>27 38 13 | 49 | 76 97 65 49*</code>，基准 <b>49 落在第 4 个位置（已到最终位置）</b>。左子表 <code>[1..3]</code>，右子表 <code>[5..8]</code>。</p>
<h4>后续逐趟（按递归划分顺序，每个子表一次划分）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>趟/子表</th><th>区间与序列</th><th>基准</th><th>划分结果</th><th>基准最终位置</th></tr></thead><tbody>
<tr><td>第 2 趟左子表</td><td><code>[1..3]</code>：27 38 13</td><td>27</td><td><code>13, 27, 38</code></td><td>第 2 位</td></tr>
<tr><td>第 2 趟右子表</td><td><code>[5..8]</code>：76 97 65 49*</td><td>76</td><td><code>49*, 65, 76, 97</code>（位置 5~8 变为 49* 65 76 97）</td><td>第 7 位</td></tr>
<tr><td>第 3 趟右子表的左子表</td><td><code>[5..6]</code>：49* 65</td><td>49*</td><td><code>49*, 65</code></td><td>第 5 位（65 已在位）</td></tr>
</tbody></table></div>
<p>整趟后的数组变化（按递归先左后右写）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>阶段</th><th>数组状态</th></tr></thead><tbody>
<tr><td>初态</td><td>49 38 65 97 76 13 27 49*</td></tr>
<tr><td>第 1 趟（划分全体）</td><td>27 38 13 <b>49</b> 76 97 65 49*</td></tr>
<tr><td>第 2 趟（左右子表都划分）</td><td>13 <b>27</b> 38 49 49* 65 <b>76</b> 97</td></tr>
<tr><td>第 3 趟（<code>[5..6]</code> 划分）</td><td><b>13 27 38 49 49* 65 76 97</b>（完成）</td></tr>
</tbody></table></div>
<p><b>递归树</b>（每个结点标“区间/基准/基准落位下标”）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">                  [1..8] pivot=49 (落位4)
                /                          \
        [1..3] pivot=27 (落位2)        [5..8] pivot=76 (落位7)
         /          \                   /            \
   [1..1] 13      [3..3] 38       [5..6] pivot=49*   [8..8] 97
                                    /       \
                             [5..5] 49*   [6..6] 65</pre>
<div class="pit"><span class="em">⚠️</span><div class="tx"><p>注意：<code>[5..6]</code> 划分时 <code>49*</code> 正好是区间第一个，第一次划分后已有序；快速排序对<b>相等元素</b>的处理取决于 <code>&gt;=</code>/<code>&lt;=</code> 的条件，可能打乱相等元素相对次序，所以<b>不稳定</b>。</p></div></div>
<p><b>性能分析</b>：</p>
<ul>
<li><b>最好/平均</b>：每次划分把区间较均匀分开，递归树深度 $O(\log n)$，每层总共约 $n$ 次比较，时间 $O(n\log n)$；平均是所有基于比较的内部排序中最好的。</li>
<li><b>最坏</b>：初始<b>已排好序（正序或逆序）</b>且取第一个元素为基准时，每次划分只分出 0 个元素和 $n-1$ 个元素，递归树退化成单支树，需要 $n-1$ 趟划分，第 $i$ 趟比较约 $n-i$ 次，总比较 $O(n^2)$；时间 $O(n^2)$。</li>
<li><b>空间</b>：递归需要栈保存 <code>low/high</code>，平均/最好栈深 $O(\log n)$，最坏 $O(n)$（教材常写平均 $O(\log n)$）。</li>
<li><b>不稳定</b>。每趟划分都能把<b>一个基准元素放到最终位置</b>。</li>
<li>改进：三数取中选 pivot、小区间改用直接插入、尾递归优化等。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：划分时 <code>high</code> 先动还是 <code>low</code> 先动要跟代码一致（教材：先 <code>high</code> 后 <code>low</code>，因为基准在左端，先从右端找小值填左坑）；<code>while</code> 内层条件必须带 <code>low &lt; high</code>，否则指针越界/死循环；<code>&gt;=</code>/<code>&lt;=</code> 保证等于 pivot 的元素不反复交换；写“第 k 趟结果”时注意是所有同层子表划分后的数组，不是只排一个子表。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s8-4 选择类排序：简单选择排序与堆排序 ==================== */
  "s8-4": {
    codes: {
      c1: { name: "selectsort.c", src: String.raw`void SelectSort(SqList &L) {              // 简单选择排序（1-based）
    int i, j, k;
    RedType tmp;
    for (i = 1; i < L.length; ++i) {      // ① 共 n-1 趟，确定第 i 个位置
        k = i;                           // ② 先假设第 i 个记录最小
        for (j = i + 1; j <= L.length; ++j) // ③ 在 r[i+1..n] 中找更小的
            if (L.r[j].key < L.r[k].key) // ④ 严格小于才更新（相等不换，但跨趟仍可能不稳定）
                k = j;                   //    记录最小关键字的下标
        if (k != i) {                    // ⑤ 最小值不在第 i 位才交换
            tmp = L.r[i]; L.r[i] = L.r[k]; L.r[k] = tmp;
        }
    }
}` },
      c2: { name: "heapadjust.c", src: String.raw`void HeapAdjust(SqList &H, int s, int m) {
    // 已知 H.r[s..m] 除 r[s] 外均满足大根堆定义，调整 r[s] 使 H.r[s..m] 成为大根堆
    RedType rc = H.r[s];                  // ① 暂存待调整的根记录
    for (int j = 2*s; j <= m; j *= 2) {   // ② j 指向 s 的左孩子，逐层向下
        if (j < m && H.r[j].key < H.r[j+1].key) // ③ 若有右孩子且右孩子更大，j 指向较大孩子
            ++j;
        if (rc.key >= H.r[j].key)         // ④ 根 rc 已不小于最大孩子：满足堆，停止
            break;
        H.r[s] = H.r[j];                  // ⑤ 较大孩子上移到 s
        s = j;                            // ⑥ 待调整位置下移到 j，继续向下比较
    }
    H.r[s] = rc;                          // ⑦ 把 rc 放到最终合适位置
}

void HeapSort(SqList &H) {                // 对 H.r[1..n] 进行堆排序（升序）
    for (int i = H.length/2; i > 0; --i)  // ① 从最后一个非终端结点 n/2 起向前建初始大根堆
        HeapAdjust(H, i, H.length);
    for (int i = H.length; i > 1; --i) {  // ② 共 n-1 趟：每次把堆顶最大值换到末尾
        RedType tmp = H.r[1]; H.r[1] = H.r[i]; H.r[i] = tmp;
        HeapAdjust(H, 1, i - 1);          // ③ 对剩余 1..i-1 重新筛选成堆
    }
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.4.1 简单选择排序</h3>
  <div class="prose">
<p><b>直觉</b>：第 $i$ 趟从 <code>r[i..n]</code> 里选出关键字最小的记录，与 <code>r[i]</code> 交换；$n-1$ 趟后全部有序。比较次数固定，移动次数很少。</p>
<p><b>代码模板</b>（下标约定：<code>L.r[1..n]</code>）：</p>
<div class="code-slot" data-code="c1"></div>
<p><b>8 元素逐趟结果表</b>（初始 <code>49, 38, 65, 97, 76, 13, 27, 49*</code>）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>趟</th><th>在 <code>r[i..8]</code> 选出的最小值</th><th>交换</th><th>完整数组</th></tr></thead><tbody>
<tr><td>初态</td><td>—</td><td>—</td><td>49 38 65 97 76 13 27 49*</td></tr>
<tr><td>1</td><td>13（位置6）</td><td>r[1]↔r[6]</td><td><b>13</b> 38 65 97 76 49 27 49*</td></tr>
<tr><td>2</td><td>27（位置7）</td><td>r[2]↔r[7]</td><td>13 <b>27</b> 65 97 76 49 38 49*</td></tr>
<tr><td>3</td><td>38（位置7）</td><td>r[3]↔r[7]</td><td>13 27 <b>38</b> 97 76 49 65 49*</td></tr>
<tr><td>4</td><td>49（位置6）</td><td>r[4]↔r[6]</td><td>13 27 38 <b>49</b> 76 97 65 49*</td></tr>
<tr><td>5</td><td>49*（位置8）</td><td>r[5]↔r[8]</td><td>13 27 38 49 <b>49</b>* 97 65 76</td></tr>
<tr><td>6</td><td>65（位置7）</td><td>r[6]↔r[7]</td><td>13 27 38 49 49* <b>65</b> 97 76</td></tr>
<tr><td>7</td><td>76（位置8）</td><td>r[7]↔r[8]</td><td>13 27 38 49 49* 65 <b>76 97</b></td></tr>
</tbody></table></div>
<p><b>性能</b>：比较次数固定为 $\frac{n(n-1)}{2}$，与初始排列无关；移动次数最好 0 次、最坏 $3(n-1)$ 次；时间 $O(n^2)$（最好/平均/最坏都是）；空间 $O(1)$；<b>不稳定</b>（课件第 8 章幻灯片一处误写“稳定”，以真题和客观题为准：<b>简单选择排序不稳定</b>）。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：每趟选最小值时下标从 $i$ 开始而不是 $i+1$；不稳定反例 <code>[2, 2*, 1]</code>；简单选择每趟确定一个最小值到前面最终位置，但不保证其他元素已就位。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.4.2 堆排序</h3>
  <div class="prose">
<p><b>直觉</b>：把数组看成一棵<b>完全二叉树</b>（下标从 1 开始时，结点 $i$ 的左孩子 $2i$、右孩子 $2i+1$、双亲 $\lfloor i/2\rfloor$）。<b>大根堆</b>：每个结点值 ≥ 左右孩子（堆顶最大）；<b>小根堆</b>：每个结点值 ≤ 左右孩子（堆顶最小）。堆排序步骤：① 把无序数组<b>建初始堆</b>；② 每次取堆顶（最值）与堆末尾交换，堆大小减 1，再对堆顶<b>向下调整（筛选）</b>恢复堆；重复直到剩 1 个元素。</p>
<p><b>判定</b>：完全二叉树中所有非终端结点都大于等于（或小于等于）其孩子即为堆；叶子结点不用判。数组 <code>(87,78,53,45,65,09,31,17,23)</code> 是大根堆？逐结点看：87≥78,53；78≥45,65；53≥9,31；45≥17,23 是。最后一个非终端结点下标 $\lfloor n/2\rfloor$。</p>
<h4>建初始堆 + 输出堆顶逐趟（8 元素，大根堆，升序排序）</h4>
<p>初始 <code>r[1..8] = 49, 38, 65, 97, 76, 13, 27, 49*</code>，<code>n=8</code>，从 $i=\lfloor n/2\rfloor=4$ 到 1 依次对结点 $i$ 向下筛选。</p>
<p><b>建堆逐步</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>调整结点 i</th><th>筛选过程</th><th>调整后数组 r[1..8]</th></tr></thead><tbody>
<tr><td>初态</td><td>—</td><td>49 38 65 97 76 13 27 49*</td></tr>
<tr><td>i=4</td><td>r[4]=97，孩子 r[8]=49<em>，97≥49</em> 不换</td><td>49 38 65 97 76 13 27 49*</td></tr>
<tr><td>i=3</td><td>r[3]=65，孩子 r[6]=13,r[7]=27，65 最大不换</td><td>49 38 65 97 76 13 27 49*</td></tr>
<tr><td>i=2</td><td>r[2]=38，孩子 r[4]=97,r[5]=76，与 97 换 → r[4]=38；再比 r[8]=49<em>，与 49</em> 换</td><td>49 <b>97 65 49</b>* 76 13 27 <b>38</b></td></tr>
<tr><td>i=1</td><td>r[1]=49，孩子 97,65，与 97 换 → r[1]=97,r[2]=49；r[2]=49 与孩子 r[4]=49*、r[5]=76 比，与 76 换</td><td><b>97 76 65 49</b>* 49 13 27 38</td></tr>
</tbody></table></div>
<p><b>初始大根堆</b>：<code>97 76 65 49* 49 13 27 38</code>。</p>
<p><b>输出堆顶并调整（每一趟）</b>：把 <code>r[1]</code> 与当前堆末尾 <code>r[size]</code> 交换（最大值放入最终位置），<code>size--</code>，再对 <code>r[1]</code> 向下筛选。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>趟</th><th>交换（堆顶↔末尾）</th><th>筛选后当前堆（未排序区）</th><th>完整数组（含已就位尾部）</th></tr></thead><tbody>
<tr><td>初态</td><td>—</td><td>97 76 65 49* 49 13 27 38</td><td>97 76 65 49* 49 13 27 38</td></tr>
<tr><td>1</td><td>97↔38，size=7；38 下沉与 76 换再与 49* 换</td><td>76 49* 65 38 49 13 27</td><td><b>76 49* 65 38 49 13 27</b> 97</td></tr>
<tr><td>2</td><td>76↔27，size=6；27 下沉与 65 换（再与13比不用换）</td><td>65 49* 27 38 49 13</td><td><b>65 49* 27 38 49 13</b> 76 97</td></tr>
<tr><td>3</td><td>65↔13，size=5；13 下沉与 49* 换、再与 49 换</td><td>49* 49 27 38 13</td><td><b>49* 49 27 38 13</b> 65 76 97</td></tr>
<tr><td>4</td><td>49*↔13，size=4；13 下沉与 49 换、再与 38 换</td><td>49 38 27 13</td><td><b>49 38 27 13</b> 49* 65 76 97</td></tr>
<tr><td>5</td><td>49↔13，size=3；13 下沉与 38 换</td><td>38 13 27</td><td><b>38 13 27</b> 49 49* 65 76 97</td></tr>
<tr><td>6</td><td>38↔27，size=2；27 下沉与 13 换</td><td>27 13</td><td><b>27 13</b> 38 49 49* 65 76 97</td></tr>
<tr><td>7</td><td>27↔13，size=1，结束</td><td>13</td><td><b>13 27 38 49 49* 65 76 97</b></td></tr>
</tbody></table></div>
<div class="formula"><p>结果升序（每次把当前最大值放到末尾）；若想得到降序，则建<b>小根堆</b>、每次把最小值放末尾，最后数组是降序。堆排序<b>不稳定</b>：此例最终 49 在 49* 前只是巧合；建堆/交换过程中相等元素可能跨过彼此（如建堆时 49* 被换到 49 前面过）。</p></div>
<h4>堆的插入与删除</h4>
<ul>
<li><b>插入</b>：把新元素放到堆数组末尾（完全二叉树最后一个位置），然后<b>向上调整</b>：与双亲比较，不满足堆序就交换，直到根或满足为止。<br>例：小根堆 <code>{5,12,8,19,20,28,35,22}</code> 插入 3：放末尾 <code>[5,12,8,19,20,28,35,22,3]</code> → 3&lt;19 与 19 换 → 3&lt;12 与 12 换 → 3&lt;5 与 5 换 → 得 <code>{3,5,8,12,20,28,35,22,19}</code>。</li>
<li><b>删除堆顶</b>：用堆末尾元素替换堆顶，堆大小减 1，然后对堆顶<b>向下调整（筛选）</b>（与堆排序输出堆顶的调整完全相同）。删除任意元素：用末尾元素顶上后，根据与双亲/孩子大小关系决定向上或向下调整。</li>
<li>时间复杂度：建堆 $O(n)$（不是 $O(n\log n)$！自底向上筛选），每次调整 $O(\log n)$，共 $n-1$ 次，整体 $O(n\log n)$（最好/平均/最坏都是）；空间 $O(1)$；<b>不稳定</b>；适合 $n$ 较大，特别是内存紧张又要求最坏 $O(n\log n)$ 的场合。</li>
</ul>
<p><b>代码模板</b>（下标约定：<code>H.r[1..n]</code> 堆，1-based；<code>HeapAdjust</code> 向下筛选，<code>HeapSort</code> 建堆并排序）：</p>
<div class="code-slot" data-code="c2"></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：建堆从 $\lfloor n/2\rfloor$ 开始向下调整（不是从 1 开始，也不是向上）；每次输出堆顶后是先交换再对剩余长度调整；堆排序数组下标从 1 开始时左右孩子为 $2i,2i+1$，从 0 开始时为 $2i+1,2i+2$；堆是一种<b>完全二叉树</b>的顺序存储，不是排序算法中的“堆内存”；判断题“堆排序空间 $O(n)$”错，是 $O(1)$。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s8-5 归并排序与基数排序 ==================== */
  "s8-5": {
    codes: {
      c1: { name: "merge.c", src: String.raw`void Merge(RedType R[], RedType T[], int low, int mid, int high) {
    // 将有序表 R[low..mid] 与 R[mid+1..high] 归并到有序表 T[low..high]
    int i = low, j = mid + 1, k = low;    // ① i 指左段、j 指右段、k 指结果表
    while (i <= mid && j <= high) {       // ② 两段都有元素时，取较小者放入 T
        if (R[i].key <= R[j].key)         // ③ 相等取左段（保证稳定）
            T[k++] = R[i++];
        else
            T[k++] = R[j++];
    }
    while (i <= mid) T[k++] = R[i++];     // ④ 左段剩余全部copy
    while (j <= high) T[k++] = R[j++];    // ⑤ 右段剩余全部copy
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.5 归并排序</h3>
  <div class="prose">
<p><b>直觉</b>：把两个已经有序的子表合并成一个有序表（二路归并）。初始把每个元素看成长度 1 的有序段，然后两两合并成长度 2、4、8…直到整个表有序。需要辅助数组，空间 $O(n)$。</p>
<p><b>代码模板</b>（下标约定：<code>r[1..n]</code>，<code>Merge</code> 将 <code>r[low..mid]</code> 和 <code>r[mid+1..high]</code> 合入 <code>T[low..high]</code>）：</p>
<div class="code-slot" data-code="c1"></div>
<p><b>8 元素逐趟结果表</b>（初始 <code>49, 38, 65, 97, 76, 13, 27, 49*</code>，自底向上二路归并）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>趟</th><th>段长</th><th>归并前各段</th><th>归并后完整数组</th></tr></thead><tbody>
<tr><td>初态</td><td>1</td><td>[49][38][65][97][76][13][27][49*]</td><td>49 38 65 97 76 13 27 49*</td></tr>
<tr><td>1</td><td>1→2</td><td>[49]与[38]→[38 49]；[65]与[97]→[65 97]；[76]与[13]→[13 76]；[27]与[49<em>]→[27 49</em>]</td><td><b>38 49，65 97，13 76，27 49</b>*</td></tr>
<tr><td>2</td><td>2→4</td><td>[38 49]与[65 97]→[38 49 65 97]；[13 76]与[27 49<em>]→[13 27 49</em> 76]</td><td><b>38 49 65 97，13 27 49* 76</b></td></tr>
<tr><td>3</td><td>4→8</td><td>[38 49 65 97]与[13 27 49* 76] 合并</td><td><b>13 27 38 49 49* 65 76 97</b></td></tr>
</tbody></table></div>
<div class="formula"><p>趟数：$\lceil\log_2 n\rceil$（$n=8$ 为 3 趟）；若 $n$ 不是 2 的幂，最后一段可能落单，直接保留到下一趟。 性能：最好/平均/最坏时间都是 $O(n\log n)$（每次归并 $O(n)$，共 $\lceil\log_2 n\rceil$ 趟）；空间复杂度 $O(n)$（辅助数组）；<b>稳定</b>（相等时取左段）；适合<b>要求稳定且内存允许</b>、链表排序（链表归并可做到 $O(1)$ 额外空间，但数组归并需 $O(n)$）。</p></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：归并趟数是 $\lceil\log_2 n\rceil$ 不是 $n$；每趟是相邻等长段两两归并；写结果时保持各段边界清晰；归并比较次数与初始序列有关但界都是 $O(n\log n)$。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.6 基数排序（LSD 最低位优先）</h3>
  <div class="prose">
<p><b>直觉</b>：不比较关键字大小，而是把关键字看成 $d$ 位（如 3 位十进制数），准备 $r$ 个队列（十进制 $r=10$ 个桶 0~9）。<b>LSD（最低位优先）</b>：先按个位“分配”进 10 个桶，再按桶号 0→9 依次“收集”成新序列；再按十位分配收集；最后按百位分配收集。做完最高位后整个序列有序。<b>MSD（最高位优先）</b>：先按高位分堆，再对每堆按次高位递归分组。基数排序需要知道各级关键字的主次关系和取值范围。</p>
<p><b>8 元素逐趟结果表</b>（<code>278, 109, 063, 930, 589, 184, 505, 269</code>，统一按 3 位看，063 的前导 0 写作 063）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>趟</th><th>按哪一位</th><th>分配（桶号: 桶内元素，按原顺序入桶）</th><th>收集（桶 0→9 串接）</th></tr></thead><tbody>
<tr><td>初态</td><td>—</td><td>—</td><td>278 109 063 930 589 184 505 269</td></tr>
<tr><td>1</td><td>个位</td><td>0:930；3:063；4:184；5:505；8:278；9:109,589,269</td><td><b>930 063 184 505 278 109 589 269</b></td></tr>
<tr><td>2</td><td>十位</td><td>0:505,109；3:930；6:063,269；7:278；8:184,589</td><td><b>505 109 930 063 269 278 184 589</b></td></tr>
<tr><td>3</td><td>百位</td><td>0:063；1:109,184；2:269,278；5:505,589；9:930</td><td><b>063 109 184 269 278 505 589 930</b></td></tr>
</tbody></table></div>
<p>最终有序：<code>63, 109, 184, 269, 278, 505, 589, 930</code>。</p>
<p><b>分配收集规则</b>：</p>
<ol>
<li>每趟分配：按当前位数字把记录依次放到对应桶的队尾（保持桶内原相对次序）；</li>
<li>每趟收集：从 0 号桶到 9 号桶，把各桶按先进先出依次串接成新序列；</li>
<li>共执行 $d$ 趟（$d$ 为关键字位数），每趟 $n$ 个记录分配、$r$ 个队列收集。</li>
</ol>
<p><b>性能</b>：时间 $O(d(n+r))$（$d$：位数；$r$：基数/桶数，十进制 10；$n$：记录数）；空间 $O(n+r)$（链式基数排序需 $n+2r$ 个附加指针：记录指针 + 头尾指针）；<b>稳定</b>（分配入队和收集保持原顺序）；<b>不基于比较</b>，时间可低于 $O(n\log n)$，但对关键字结构有要求（必须能拆成固定位、每位取值有限）。适合位数少、记录多的情况。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：LSD 是“从个位到高位”，别和 MSD 搞反；写每一趟收集时桶内顺序是先进先出，不要排乱；有相同关键字时它们始终保持原顺序（稳定）；字符串/数字位数不同要补前导零（如 063）。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s8-6 八大排序总表与高频结论 ==================== */
  "s8-6": {
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.7.1 八大排序总表（必背）</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>排序方法</th><th>平均时间</th><th>最好时间</th><th>最坏时间</th><th>空间复杂度</th><th>稳定性</th><th>适用特征/备注</th></tr></thead><tbody>
<tr><td><b>直接插入</b></td><td>$O(n^2)$</td><td>$O(n)$（正序）</td><td>$O(n^2)$（逆序）</td><td>$O(1)$</td><td><b>稳定</b></td><td>$n$ 小或基本有序时最优；$n-1$ 趟；可链表</td></tr>
<tr><td><b>折半插入</b></td><td>$O(n^2)$</td><td>$O(n^2)$（移动） / 比较 $O(n\log n)$</td><td>$O(n^2)$</td><td>$O(1)$</td><td><b>稳定</b></td><td>只减少比较次数，移动次数同直接插入；比较次数与初始排列无关；不宜链表</td></tr>
<tr><td><b>希尔排序</b></td><td>$O(n^{1.25})\sim O(n^{1.6})$</td><td>与增量有关</td><td>$O(n^2)$</td><td>$O(1)$</td><td><b>不稳定</b></td><td>分组跳跃插入；最后增量必须 1；不宜链表</td></tr>
<tr><td><b>冒泡排序</b></td><td>$O(n^2)$</td><td>$O(n)$（正序+提前终止）</td><td>$O(n^2)$（逆序）</td><td>$O(1)$</td><td><b>稳定</b></td><td>每趟把最大值送到末尾最终位置；可提前终止；$n-1$ 趟</td></tr>
<tr><td><b>快速排序</b></td><td>$O(n\log n)$（平均最快）</td><td>$O(n\log n)$</td><td>$O(n^2)$（已有序/单支递归树）</td><td>$O(\log n)$（栈，最坏 $O(n)$）</td><td><b>不稳定</b></td><td>每趟基准元素到最终位置；分布随机时最快；不宜链表</td></tr>
<tr><td><b>简单选择</b></td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>$O(1)$</td><td><b>不稳定</b></td><td>每趟选最小值放前面最终位置；比较次数固定 $\frac{n(n-1)}{2}$ 与初始无关；移动少</td></tr>
<tr><td><b>堆排序</b></td><td>$O(n\log n)$</td><td>$O(n\log n)$</td><td>$O(n\log n)$</td><td>$O(1)$</td><td><b>不稳定</b></td><td>每趟堆顶到末尾最终位置；建堆 $O(n)$；空间 $O(1)$ 且最坏也 $O(n\log n)$；适合 $n$ 大、内存紧；不宜链表</td></tr>
<tr><td><b>归并排序</b></td><td>$O(n\log n)$</td><td>$O(n\log n)$</td><td>$O(n\log n)$</td><td>$O(n)$</td><td><b>稳定</b></td><td>二路归并 $\lceil\log_2 n\rceil$ 趟；需要辅助数组；可链表</td></tr>
<tr><td><b>基数排序</b></td><td>$O(d(n+r))$</td><td>$O(d(n+r))$</td><td>$O(d(n+r))$</td><td>$O(n+r)$</td><td><b>稳定</b></td><td>不比较关键字；LSD 逐位分配收集；需关键字结构已知；可链表</td></tr>
</tbody></table></div>
<div class="formula"><p><b>说明</b>：希尔排序时间复杂度依赖增量序列，课件给经验范围 $O(n^{1.25})\sim O(1.6n^{1.25})$，平均优于直接插入但最坏仍可达 $O(n^2)$；折半插入通常整体时间记为 $O(n^2)$。</p></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.7.2 趟数特征与“每趟确定最终位置”</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>排序</th><th>趟数</th><th>每趟是否能确定一个元素的最终位置？</th></tr></thead><tbody>
<tr><td>直接插入</td><td>$n-1$ 趟（插入 $r[2..n]$）</td><td>不一定（只保证前 $i$ 个有序，后续元素可能还要动）</td></tr>
<tr><td>折半插入</td><td>$n-1$ 趟</td><td>不一定</td></tr>
<tr><td>希尔</td><td>增量序列长度 $t$ 趟</td><td>不一定</td></tr>
<tr><td>冒泡</td><td>最多 $n-1$ 趟，带提前终止可更少</td><td><b>是</b>：每趟把当前最大值放到末尾最终位置</td></tr>
<tr><td>快速排序</td><td>取决于划分；最坏 $n-1$ 趟，平均 $O(\log n)$ 层</td><td><b>是</b>：每趟基准 pivot 落到最终位置</td></tr>
<tr><td>简单选择</td><td>$n-1$ 趟</td><td><b>是</b>：每趟最小值放到开头最终位置</td></tr>
<tr><td>堆排序</td><td>$n-1$ 趟输出堆顶</td><td><b>是</b>：每趟堆顶最值放到末尾最终位置</td></tr>
<tr><td>归并排序</td><td>$\lceil\log_2 n\rceil$ 趟</td><td>不一定（每趟只是局部有序段变长）</td></tr>
<tr><td>基数排序</td><td>$d$ 趟（关键字位数）</td><td>不一定（中间趟只按某一位有序）</td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.7.3 初始序列状态对性能的影响</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>初始状态</th><th>直接插入</th><th>冒泡</th><th>快速排序</th><th>简单选择</th><th>堆排序</th><th>归并</th></tr></thead><tbody>
<tr><td>正序（已有序）</td><td><b>最优 $O(n)$</b>（比较 $n-1$ 次、不移动）</td><td><b>最优 $O(n)$</b>（1 趟、$n-1$ 次比较、不移动）</td><td><b>最坏 $O(n^2)$</b>（取首元素为基准时划分极不平衡）</td><td>$O(n^2)$ 比较次数不变、移动 0</td><td>$O(n\log n)$</td><td>$O(n\log n)$</td></tr>
<tr><td>逆序</td><td><b>最坏 $O(n^2)$</b>（每趟全移动）</td><td><b>最坏 $O(n^2)$</b>（$n-1$ 趟）</td><td>最坏/接近最坏 $O(n^2)$</td><td>$O(n^2)$ 移动最多 $3(n-1)$</td><td>$O(n\log n)$</td><td>$O(n\log n)$</td></tr>
<tr><td>基本有序</td><td>很快（直接插入最优场景）</td><td>较快（提前终止）</td><td>慢（应换直接插入/三数取中）</td><td>与初始无关</td><td>与初始无关</td><td>与初始无关</td></tr>
</tbody></table></div>
<div class="mnemonic"><p><b>记忆口诀</b>：<b>「快希选堆不稳」</b>（快排、希尔、简单选择、堆排序不稳定；其余直接插入、折半插入、冒泡、归并、基数稳定）。<b>「快排平均最快，堆排最坏最稳（$O(n\log n)$ 且 $O(1)$ 空间），归并稳定但要 $O(n)$ 空间」</b>。</p></div>
  </div>
</section>

<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>8.7.4 排序算法选择题眼对照表（考场秒选）</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>题目要求/题眼</th><th>选它</th><th>理由</th></tr></thead><tbody>
<tr><td>要稳定</td><td><b>归并 / 基数</b>（小规模可用直接插入/冒泡）</td><td>归并 $O(n\log n)$ 稳定；基数不比较稳定</td></tr>
<tr><td>内存紧（$O(1)$）、且最坏也要 $O(n\log n)$</td><td><b>堆排序</b></td><td>唯一空间 $O(1)$ 的最坏 $O(n\log n)$ 比较排序</td></tr>
<tr><td>平均速度最快、分布随机、不要求稳定</td><td><b>快速排序</b></td><td>基于比较的内部排序中平均性能最好</td></tr>
<tr><td>基本有序/接近有序</td><td><b>直接插入排序</b>（或冒泡）</td><td>比较和移动都少，可达 $O(n)$</td></tr>
<tr><td>$n$ 很小</td><td><b>直接插入排序</b></td><td>简单、常数小；$n&lt;10$ 常用</td></tr>
<tr><td>只求最大/最小的前 $k$ 个</td><td><b>堆排序</b></td><td>建堆 $O(n)$ + $k$ 次调整，无需全排</td></tr>
<tr><td>每趟至少把一个元素放最终位置</td><td>冒泡、简单选择、堆、快排</td><td>插入/希尔/归并/基数不保证</td></tr>
<tr><td>比较次数与初始排列无关</td><td>简单选择、折半插入（比较）、堆/归并</td><td>选择固定 $\frac{n(n-1)}{2}$ 次</td></tr>
<tr><td>不能用于链表</td><td>折半插入、希尔、快排、堆排</td><td>需要随机访问/下标跳转</td></tr>
<tr><td>适用于链表</td><td>直接插入、归并、基数</td><td>顺序访问即可</td></tr>
<tr><td>不比较关键字</td><td>基数排序</td><td>按位分配收集</td></tr>
</tbody></table></div>
  </div>
</section>`
  },
  /* ==================== s8-7 外部排序简述与本章易错坑汇总 ==================== */
  "s8-7": {
    html: String.raw`<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>8.8.1 基本过程与归并趟数</h3>
  <div class="prose">
<p>数据量大到内存放不下时用外部排序：</p>
<ol>
<li><b>生成初始归并段</b>：按可用内存大小把外存文件分批读入内存，用内部排序排好后写回外存，每批有序子序列称为一个<b>初始归并段（顺串）</b>；</li>
<li><b>多路归并</b>：把若干归并段两两/多路合并，逐步扩大归并段长度，直到整个文件有序。</li>
<li>设初始归并段数 $m$，采用 $k$ 路归并，归并趟数</li>
</ol>
<div class="formula">$$s=\lceil\log_k m\rceil$$</div>
<p>$k$ 越大或 $m$ 越小，趟数越少，读写外存次数越少。</p>
<ul>
<li>例：10000 个记录，内存一次可排 1000 个 → 生成 $m=10$ 个初始归并段；每趟读写各 50 块共 100 次访问外存；二路归并 $\lceil\log_2 10\rceil=4$ 趟，总访问外存 $100+4\times100=500$ 次；五路归并 $\lceil\log_5 10\rceil=2$ 趟，总访问 $100+2\times100=300$ 次。</li>
<li>外部排序总时间 = 产生初始归并段时间 + 外存读写时间 + 内部归并时间；外存 I/O 远慢于内存计算，减少读写外存次数是关键。</li>
</ul>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>8.8.2 败者树 / 胜者树（减少多路归并内部比较）</h3>
  <div class="prose">
<ul>
<li>$k$ 路归并每次从 $k$ 个队首选最小，简单比较需 $k-1$ 次；采用<b>败者树</b>（或胜者树），只需 $\lceil\log_2 k\rceil$ 次比较，使内部归并时间与 $k$ 基本无关，从而可以放心增大 $k$ 减少外存读写。</li>
<li><b>败者树</b>：完全二叉树，非叶结点记录“比赛的败者”（较大/较小按规则），根上方另设冠军结点 <code>ls[0]</code> 存当前最小者；输出冠军后从对应叶子向上沿路径重新比赛，只需 $\log_2 k$ 次比较即可选出下一个最小者。</li>
<li><b>置换-选择排序（replace selection）</b>：堆排序的变体，用来减少初始归并段数 $m$。内存工作区可放 $w$ 个记录：每次从工作区选不小于上一次输出 <code>MINIMAX</code> 的最小关键字输出到当前归并段，同时从输入文件补入新记录；若新记录小于当前 <code>MINIMAX</code> 则冻结到下一段；当工作区选不出新的 MINIMAX 时当前归并段结束，开始下一段。平均情况下初始归并段长度可达 $2w$（比简单分批的 $w$ 长一倍），段数 $m$ 约减半。</li>
<li><b>最佳归并树</b>：初始归并段长度不等时，按 Huffman 树思想让短段先归并，使带权路径长度（读写记录总数）最小；$K$ 路归并时若 $(m-1)\bmod(K-1)\ne0$，需要补充<b>虚段</b>（长度为 0 的归并段），虚段个数为 $(K-1)-((m-1)\bmod(K-1))$；课件例 9 个归并段 $3$ 路归并补 $1$ 个虚段，读写总记录数从 484/446 降到最优 326。</li>
</ul>
<div class="formula"><p>外部排序只需记：两步流程、$s=\lceil\log_k m\rceil$、败者树选最小 $\lceil\log_2 k\rceil$ 次比较、置换选择平均段长 $2w$、虚段公式。</p></div>
  </div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>8.9 第 8 章易错坑汇总</h3>
  <div class="prose">
<ol>
<li><b>稳定性</b>：直接插入、折半插入、冒泡、归并、基数稳定；快、希、选、堆不稳定。简单选择不稳定（课件有一页误写“稳定”，以客观题/真题为准）。</li>
<li><b>空间</b>：只有归并是 $O(n)$（基数 $O(n+r)$），快排栈 $O(\log n)$（最坏 $O(n)$），其余 $O(1)$。</li>
<li><b>最优/最坏</b>：直接插入、冒泡在正序最优 $O(n)$（冒泡必须带提前终止）；快排在正序/逆序且取首元素为基准时最坏 $O(n^2)$。</li>
<li><b>比较次数与初始无关</b>：简单选择固定 $\frac{n(n-1)}{2}$ 次；折半插入比较次数只与 $n$ 有关；堆/归并时间稳定 $O(n\log n)$。</li>
<li><b>每趟确定最终位置</b>：冒泡（最大值→末尾）、简单选择（最小值→开头）、堆排序（堆顶→末尾）、快排（基准→最终位）；其他不保证。</li>
<li><b>趟数</b>：插入类/选择类/冒泡 $n-1$ 趟；二路归并 $\lceil\log_2 n\rceil$ 趟；基数 $d$ 趟；快排趟数不固定（最坏 $n-1$）。</li>
<li><b>代码下标</b>：直接插入/折半插入/希尔/快排/堆排通常 <code>r[1..n]</code> 且 <code>r[0]</code> 作暂存；<code>HeapAdjust</code> 中孩子是 $2s$ 和 $2s+1$（不是 $2s+2$）。</li>
<li><b>堆</b>：建堆从 $\lfloor n/2\rfloor$ 向下筛；建堆 $O(n)$、整体 $O(n\log n)$；空间 $O(1)$；不稳定；大根堆输出升序（每次最大放末尾）。</li>
<li><b>快排划分</b>：先右指针后左指针（基准取左端时），填坑法；基准放最终 <code>low</code>；写逐趟结果按同层所有子表划分后的整体数组。</li>
<li><b>希尔</b>：跳跃分组不是连续分段；最后增量必须 1；不稳定；不宜链表。</li>
<li><b>基数</b>：LSD 个位→最高位；每趟先分配后收集；稳定；不带比较；位数要补齐（063）。</li>
<li><b>外部排序</b>：归并趟数 $\lceil\log_k m\rceil$；置换选择平均段长 $2w$；败者树每次比较 $\lceil\log_2 k\rceil$ 次。</li>
</ol>
  </div>
</section>`
  },
  /* ==================== s8-8 考前 3 分钟速记与自测 ==================== */
  "s8-8": {
    html: String.raw`<section class="mod" data-k="ref">
  <h3 class="mt"><i>🎯</i>8.10 第 8 章 🎯 考前 3 分钟速记</h3>
  <div class="prose">
<ol>
<li><b>一句口诀</b>：快希选堆不稳；归并、基数稳定性最好；归并要 $O(n)$ 空间，堆排最坏也 $O(n\log n)$ 且空间 $O(1)$。</li>
<li>平均 $O(n\log n)$：快排、堆排、归并；平均 $O(n^2)$：插入、折半插入、冒泡、选择；希尔 $O(n^{1+\varepsilon})$；基数 $O(d(n+r))$。</li>
<li><b>正序最优</b>：直接插入、带提前终止的冒泡 $O(n)$；<b>正序最坏</b>：快排取首元素为基准 $O(n^2)$。</li>
<li><b>每趟定最终位置</b>：冒泡→最大值末尾；选择→最小值开头；堆→堆顶放末尾；快排→基准落位。</li>
<li>直接插入：$n-1$ 趟，<code>r[0]</code> 哨兵，相等不移动 → 稳定；最坏比较/移动 $O(n^2)$，最好 $O(n)$。</li>
<li>折半插入：只少比较，不少移动；比较次数与初始排列无关，时间复杂度仍 $O(n^2)$，稳定。</li>
<li>希尔：按增量 $d_k$ 分跳跃子序列；最后 $d_k=1$；不稳定；时间依赖增量序列。</li>
<li>冒泡：相邻逆序交换，<code>flag</code> 提前终止；最坏 $n-1$ 趟；稳定。</li>
<li>快排：取第一个为 pivot，<code>high</code> 向左找小填左坑、<code>low</code> 向右找大填右坑，pivot 放最终 <code>low</code>；平均 $O(n\log n)$，最坏 $O(n^2)$，栈 $O(\log n)$，不稳定。</li>
<li>堆排序：从 $\lfloor n/2\rfloor$ 到 1 向下筛选建大根堆（$O(n)$）；每次堆顶与末尾交换再筛选；$O(n\log n)$、$O(1)$、不稳定；大根堆得升序。</li>
<li>归并：二路两两合并，$\lceil\log_2 n\rceil$ 趟，每趟 $O(n)$；$O(n\log n)$、$O(n)$、稳定；相等取左段保证稳定。</li>
<li>基数：LSD 按个位→十位→百位分配（入 10 桶）再收集（0→9 串接）；$d$ 趟；$O(d(n+r))$、$O(n+r)$、稳定。</li>
</ol>
  </div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🧪</i>8.11 第 8 章 🧪 自测题（附答案与简解）</h3>
  <div class="quiz" data-q="s8-8-q1" data-ans="C">
  <div class="q-head"><span class="qn">1</span><span>【选择】下列排序算法中，稳定的是（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>堆排序、冒泡排序</span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>快速排序、堆排序</span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>冒泡排序、归并排序</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>归并排序、简单选择排序</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b>堆、快排、简单选择都不稳定；冒泡、归并稳定。（2016-2017 真题原题）</div>
</div>
<div class="quiz" data-q="s8-8-q2" data-ans="B">
  <div class="q-head"><span class="qn">2</span><span>【选择】若待排序序列元素很多、内存空间紧张，且要求最坏情况下时间复杂度仍为 $O(n\log n)$，应选（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>快速排序</span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>堆排序</span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>归并排序</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>直接插入排序</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b>快排最坏 $O(n^2)$；归并最坏 $O(n\log n)$ 但空间 $O(n)$；堆排最坏 $O(n\log n)$ 且空间 $O(1)$；直接插入 $O(n^2)$。</div>
</div>
<details class="ex"><summary>第 3 题（填空/手算） ｜ 对关键字序列 <code>{29, 18, 25, 47, 58, 10, 51, 12}</code> 分别写出下列排序<b>一趟</b>后的结果：</summary>
  <div class="ex-body">
<p>① 直接插入排序；② 冒泡排序（从前往后，大数下沉）；③ 简单选择排序；④ 二路归并排序；⑤ 基数排序（LSD 个位）。</p>
<p><b>参考答案与解析：</b></p><p>（2019-2020 真题）： ① 插入 18：<code>{18, 29, 25, 47, 58, 10, 51, 12}</code>； ② 冒泡：<code>{18, 25, 29, 47, 10, 51, 12, 58}</code>； ③ 选择：最小值 10 与首位 29 换 → <code>{10, 18, 25, 47, 58, 29, 51, 12}</code>； ④ 归并（两两合并）：<code>{18, 29, 25, 47, 10, 58, 12, 51}</code>； ⑤ 基数（按个位入桶 0:10；1:51；2:12；5:25；7:47；8:18,58；9:29，收集）：<code>{10, 51, 12, 25, 47, 18, 58, 29}</code>。 备注：真题参考答案对一/二给等价写法，基数参考答案还给按十位（MSD）角度的一趟结果 <code>{18,10,12,29,25,47,58,51}</code>；按教材 LSD 规范写上面个位结果即可。</p>
  </div>
</details>
<details class="ex"><summary>第 4 题（手算） ｜ 对 <code>{49, 38, 65, 97, 76, 13, 27, 49*}</code> 写出快速排序（取第一个元素为基准）第一趟划分后的序列，并指出基准 49 的最终位置与左、右子表。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><code>27 38 13 49 76 97 65 49*</code>；基准 49 在第 4 个位置；左子表 <code>{27,38,13}</code>（下标 1..3），右子表 <code>{76,97,65,49*}</code>（下标 5..8）。</p>
  </div>
</details>
<details class="ex"><summary>第 5 题（手算） ｜ 对 <code>{49, 38, 65, 97, 76, 13, 27, 49*}</code> 建大根堆（写出建堆后数组），并写出第一次输出堆顶并调整后的数组。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>初始大根堆 <code>97 76 65 49* 49 13 27 38</code>；第 1 趟把 97 与末尾 38 换，筛选后数组 <code>76 49* 65 38 49 13 27 97</code>。</p>
  </div>
</details>
<div class="quiz" data-q="s8-8-q3" data-ans="B">
  <div class="q-head"><span class="qn">6</span><span>【选择/填空】对 27 个元素只进行 3 趟多路归并排序，则选取的归并路数为（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>2</span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>3</span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>4</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>6</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b>归并趟数 $s=\lceil\log_k m\rceil=\lceil\log_k 27\rceil=3$，需 $k^3\ge27$ 且 $k^2&lt;27$，故 $k=3$（$3^3=27$）。</div>
</div>
<details class="ex"><summary>第 7 题（判断） ｜ （1）简单选择排序是稳定的。（ ）</summary>
  <div class="ex-body">
<p>（2）快速排序是稳定的。（ ） （3）折半插入排序减少了元素移动次数。（ ） （4）对任意序列直接插入排序的趟数都是 $n$ 趟。（ ） （5）快速排序在所有元素基本有序时效率很低，可将小区间改用直接插入。（ ）</p>
<p><b>参考答案与解析：</b></p><p>（1）×（不稳定）；（2）×（不稳定）；（3）×（只减少比较次数，移动次数同直接插入）；（4）×（$n-1$ 趟）；（5）√。</p>
  </div>
</details>
<details class="ex"><summary>第 8 题（代码/综合） ｜ 写出 <code>HeapAdjust</code> 向下筛选算法并说明下标约定。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>见 8.4.2 <code>HeapAdjust</code>：<code>H.r[1..m]</code> 为堆数组，<code>s</code> 为待调整根，<code>rc=H.r[s]</code> 暂存；<code>j=2*s</code> 指向左孩子，选较大孩子 <code>j</code>；若 <code>rc</code> 不小于孩子则 break；否则孩子上移、<code>s=j</code> 继续向下，最后 <code>H.r[s]=rc</code>。时间复杂度 $O(\log n)$，空间 $O(1)$。</p>
  </div>
</details>
<div class="mnemonic"><p><b>考前最后提醒</b>：第 7 章大题先画表/树、数次数、写公式再算数，哈希失败 ASL 分母看清是模数还是表长，删除用墓碑；第 8 章大题每趟一定按完整数组写，手算排序一趟时先明确方向（从前往后冒泡/从后往前冒泡、快排基准取哪个、大根堆还是小根堆）再动笔，最后用最终结果是否升序和趟数是否合理自检。</p></div>
</section>`
  }
});
