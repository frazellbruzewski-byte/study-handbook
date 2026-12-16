/* ============================================================
   data/ch7.js — 第 7 章 查找
   由 scripts/ds-build/build-chapters.py 自动生成，请勿手改
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {
  /* ==================== s7-1 查找的基本概念与题眼对照 ==================== */
  "s7-1": {
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>第 7 章 考频雷达与本章导读</h3>
  <div class="prose">
<div class="formula"><p><b>本章怎么考</b>：选择/填空必考“折半查找过程与判定树、ASL 计算、BST/AVL 性质、B 树定义、哈希冲突与 ASL”；综合应用题几乎每年必出一道<b>哈希表构造 + ASL 成功/失败</b>大题（2016 春、2016-2017、2018-2019、2019-2020、2020-2021 均出现）。本章所有手算题都能用同一套流程解决：<b>先画表/树 → 数每个元素的比较次数 → 求和 ÷ 个数</b>。</p></div>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>7.1.1 概念直觉（大白话）</h3>
  <div class="prose">
<ul>
<li><b>查找表</b>：一堆同类型记录放在一起。查找就是“给定 key，在表里找有没有、在哪”。</li>
<li><b>静态查找表</b>：只查不改（顺序查找、折半查找、分块查找）。<b>动态查找表</b>：边查边改，查不到就插入、或者删除（BST、AVL、B 树、哈希表都可做成动态）。</li>
<li><b>关键字</b>：记录里用来识别记录的数据项。能唯一标识的是<b>主关键字</b>，只能标识若干个的是<b>次关键字</b>（“关键字可以唯一标识”是错的，只有主关键字可以）。</li>
<li><b>ASL（平均查找长度）</b>：平均要比较多少次关键字。</li>
</ul>
<div class="formula">$$ASL=\sum_{i=1}^{n} P_i C_i$$</div>
<p>其中 $n$ 是记录个数，$P_i$ 是查第 $i$ 个记录的概率（等概率时 $P_i=\frac{1}{n}$），$C_i$ 是找到第 $i$ 个记录需要比较的次数。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑：ASL 成功 vs ASL 失败是两个不同的量</b></div></div>
<ul>
<li><b>查找成功</b>：对所有 $n$ 个元素求和，分母是 $n$；$C_i$ 是找到第 $i$ 个元素的关键字比较次数。</li>
<li><b>查找失败</b>：对“所有可能的失败位置”求和。顺序/折半/BST 的失败位置是空指针（或区间缺口），共 $n+1$ 个；哈希表是每个可能的哈希地址（或每个桶），通常是 $m$ 个（若 $H(key)=key\bmod p$ 且 $p&lt;m$，是 $p$ 个）。$C_i$ 是走到失败要比较几次。</li>
<li>题目没写“成功/失败”时默认求成功；写了 <code>ASL_SUCC</code>/<code>ASL_UNSUCC</code> 要分别算。</li>
</ul></div></div>
  </div>
</section>

<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>7.1.2 题眼对照表</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>题眼关键词</th><th>秒选/秒判</th></tr></thead><tbody>
<tr><td>只查不改、无序表、链表也能用</td><td>顺序查找，$O(n)$</td></tr>
<tr><td>有序 + 顺序存储 + 快速定位</td><td>折半查找，$O(\log_2 n)$</td></tr>
<tr><td>有序单链表</td><td>不能折半！只能顺序查找</td></tr>
<tr><td>既快速查找又频繁插入删除、块间有序块内无序</td><td>分块查找</td></tr>
<tr><td>查不到还要插入 / 动态生成表</td><td>BST、AVL、B 树、哈希表</td></tr>
<tr><td>关键字与存储地址直接映射 $H(key)$</td><td>哈希表，理想 $O(1)$</td></tr>
<tr><td>有 $n$ 个结点、互不相等</td><td>成功情形 $n$ 种、失败情形 $n+1$ 种</td></tr>
<tr><td>折半查找判定树</td><td>内部结点 $n$ 个，外部（失败）结点 $n+1$ 个，深度 $\lfloor\log_2 n\rfloor+1$</td></tr>
</tbody></table></div>
  </div>
</section>`
  },
  /* ==================== s7-2 线性表的查找：顺序、折半与分块查找 ==================== */
  "s7-2": {
    codes: {
      c1: { name: "search_seq.c", src: String.raw`typedef struct {
    ElemType *R;      // 表基址，逻辑上使用 R[1..length]，R[0] 留作哨兵
    int length;       // 表长 n
} SSTable;

int Search_Seq(SSTable ST, KeyType key) {
    // 在顺序表 ST 中查找关键字 key；成功返回下标(1..n)，失败返回 0
    ST.R[0].key = key;                        // ① 把 key 放入 0 号单元作哨兵
    int i = ST.length;                        // ② 从最后一个元素开始向前找
    for (; ST.R[i].key != key; --i);          // ③ 不相等就继续前移，不用判断 i>0
    return i;                                 // ④ 返回 i：若 i=0 说明只在哨兵处相等，即查找失败
}` },
      c2: { name: "search_bin.c", src: String.raw`// 非递归折半查找（教材算法 7.3）
// 下标约定：ST.R 使用 1..ST.length；low/high 均为闭区间端点
int Search_Bin(SSTable ST, KeyType key) {
    int low = 1;                              // ① 左端点从 1 开始
    int high = ST.length;                     // ② 右端点从 n 开始
    while (low <= high) {                     // ③ 闭区间非空时继续（区间为空即失败）
        int mid = (low + high) / 2;           // ④ 取中点，向下取整
        if (key == ST.R[mid].key)             // ⑤ 与中间元素比较
            return mid;                       //    相等：查找成功，返回位置
        else if (key < ST.R[mid].key)         // ⑥ key 较小
            high = mid - 1;                   //    去左半区 [low, mid-1]
        else                                  // ⑦ key 较大
            low = mid + 1;                    //    去右半区 [mid+1, high]
    }
    return 0;                                 // ⑧ 区间空了还没找到：失败返回 0
}` },
      c3: { name: "search_bin_rec.c", src: String.raw`// 递归折半查找：下标约定同上，R[1..n]，闭区间 [low, high]
int Search_Bin_Rec(SSTable ST, KeyType key, int low, int high) {
    if (low > high) return 0;                 // ① 递归出口：区间为空，失败
    int mid = (low + high) / 2;               // ② 取中点（向下取整）
    if (key == ST.R[mid].key)                 // ③ 相等：成功
        return mid;
    else if (key < ST.R[mid].key)             // ④ 到左半区递归
        return Search_Bin_Rec(ST, key, low, mid - 1);
    else                                      // ⑤ 到右半区递归
        return Search_Bin_Rec(ST, key, mid + 1, high);
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>7.2.1 顺序查找（线性查找）</h3>
  <div class="prose">
<p><b>直觉</b>：从头到尾挨个比。可以把待查关键字放到表头 $R[0]$ 当“<b>哨兵</b>”，从后往前比，这样循环里不用每一步判断“下标是否越界”，因为 $R[0]$ 一定相等、一定会停。</p>
<p><b>下标约定</b>：<code>SSTable</code> 的记录存在 <code>R[1..length]</code>，<code>R[0]</code> 做哨兵，从后往前查。</p>
<div class="code-slot" data-code="c1"></div>
<p><b>ASL 计算（等概率）</b>：</p>
<ul>
<li>查找成功：第 1 个元素比 1 次，第 2 个比 2 次，……，第 $n$ 个比 $n$ 次。</li>
</ul>
<div class="formula">$$ASL_{succ}=\frac{1}{n}\sum_{i=1}^{n}i=\frac{1+2+\cdots+n}{n}=\frac{n+1}{2}$$</div>
<ul>
<li>查找失败（带哨兵、从后往前）：表中 $n$ 个元素全部比完，最后还要和 $R[0]$ 的哨兵比 1 次，共 $n+1$ 次，所以 $ASL_{fail}=n+1$。<br>&gt; <b>两种口径</b>：若题目明确“不计哨兵的一次比较/从前往后查且不设哨兵”，失败只比较 $n$ 次即 $ASL_{fail}=n$。<b>带哨兵实现</b>按教材通常写 $n+1$；答大题时先看题目有没有设哨兵，写清假设即可。</li>
</ul>
<p><b>有序 vs 无序</b>：若查找概率相等，有序/无序的 $ASL_{succ}$ 都是 $\frac{n+1}{2}$；若概率不等且从前往后查，按概率从大到小排列的有序表 $ASL$ 更小。另外有序表查找失败可以在“第一个大于 key 的位置”提前停（比无哨兵全表扫描少），但带哨兵从后往前扫的实现仍会走到哨兵。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：<code>for (i = n; i &gt; 0; --i)</code> 这种写法<b>不能</b>用哨兵省去边界判断；哨兵法的循环条件只写 <code>R[i].key != key</code>，返回 0 即失败。链表<b>不能</b>用折半查找，只能用顺序查找。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>7.2.2 折半查找（二分/对分查找）</h3>
  <div class="prose">
<p><b>直觉</b>：在<b>有序顺序表</b>里，每次看中间元素：相等就成功；<code>key &lt; R[mid]</code> 就去左半区；<code>key &gt; R[mid]</code> 就去右半区。每次范围缩小一半。</p>
<p><b>前提</b>：① 顺序存储结构（数组，能随机访问）；② 按关键字有序排列。缺一不可。</p>
<p><b>下标约定</b>：记录放在 <code>R[1..n]</code>，初始 <code>low=1, high=n</code>，闭区间 <code>[low, high]</code>，所以循环条件 <code>low &lt;= high</code>；<code>mid = (low + high) / 2</code> 是<b>C 整数除法，即向下取整</b> $\lfloor(low+high)/2\rfloor$。</p>
<div class="code-slot" data-code="c2"></div>
<div class="code-slot" data-code="c3"></div>
<h4>手算模板：low / high / mid 演算表</h4>
<p>每轮写一行：<code>轮次 | low | high | mid | R[mid] | 比较结果 | 新区间</code>。终止条件：<code>low &gt; high</code> 即失败。</p>
<h4>示例 1（奇数个元素，n=11）：查找 21（成功）与 70（失败）</h4>
<p>有序表（下标 1~11）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>下标</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th></tr></thead><tbody>
<tr><td>值</td><td>5</td><td>13</td><td>19</td><td>21</td><td>37</td><td>56</td><td>64</td><td>75</td><td>80</td><td>88</td><td>92</td></tr>
</tbody></table></div>
<p><b>① 查 21（成功）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>low</th><th>high</th><th>mid=⌊(low+high)/2⌋</th><th>R[mid]</th><th>比较</th><th>新区间</th></tr></thead><tbody>
<tr><td>1</td><td>1</td><td>11</td><td>6</td><td>56</td><td>21&lt;56 → high=5</td><td>[1,5]</td></tr>
<tr><td>2</td><td>1</td><td>5</td><td>3</td><td>19</td><td>21&gt;19 → low=4</td><td>[4,5]</td></tr>
<tr><td>3</td><td>4</td><td>5</td><td>4</td><td>21</td><td>相等，成功</td><td>—</td></tr>
</tbody></table></div>
<p>比较序列：<b>56, 19, 21</b>，共 <b>3</b> 次，返回下标 4。</p>
<p><b>② 查 70（失败）</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>low</th><th>high</th><th>mid</th><th>R[mid]</th><th>比较</th><th>新区间</th></tr></thead><tbody>
<tr><td>1</td><td>1</td><td>11</td><td>6</td><td>56</td><td>70&gt;56 → low=7</td><td>[7,11]</td></tr>
<tr><td>2</td><td>7</td><td>11</td><td>9</td><td>80</td><td>70&lt;80 → high=8</td><td>[7,8]</td></tr>
<tr><td>3</td><td>7</td><td>8</td><td>7</td><td>64</td><td>70&gt;64 → low=8</td><td>[8,8]</td></tr>
<tr><td>4</td><td>8</td><td>8</td><td>8</td><td>75</td><td>70&lt;75 → high=7</td><td>[8,7] 空</td></tr>
</tbody></table></div>
<p>此时 <code>low=8 &gt; high=7</code>，查找失败。比较序列：<b>56, 80, 64, 75</b>，共 <b>4</b> 次。</p>
<p><b>③ 画判定树（内部结点=圆，失败外部结点=方）</b>：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">                      (56)
                    /      \
                 (19)      (80)
                /   \      /   \
             (5)   (21) (64)  (88)
               \      \    \     \
               (13)  (37) (75)  (92)
                  / \   / \   / \   / \
                □  □ □  □ □  □ □  □ □  □   ← 12 个方形外部(失败)结点</pre>
<div class="formula"><p>说明：结点左分支画“&lt;”，右分支画“&gt;”，空指针画成方形外部结点；某个内部结点只有右孩子时，左空指针对应一个方形失败结点（图中以斜线省略部分排列，关键是<b>外部结点总数 = n+1 = 12</b>）。</p></div>
<p><b>④ ASL 计算</b>：</p>
<ul>
<li>成功：第 1 层 1 个（56），第 2 层 2 个（19,80），第 3 层 4 个（5,21,64,88），第 4 层 4 个（13,37,75,92）。</li>
</ul>
<div class="formula">$$ASL_{succ}=\frac{1\times1+2\times2+4\times3+4\times4}{11}=\frac{1+4+12+16}{11}=\frac{33}{11}=3$$</div>
<ul>
<li>失败：12 个外部结点，按上述失败演算逐项统计比较次数（从根走到空指针一共比较了几个内部结点）：</li>
</ul>
<div class="formula">$$C_{fail}: 3,4,4,3,4,4,3,4,4,3,4,4\quad\Rightarrow\quad ASL_{fail}=\frac{44}{12}=\frac{11}{3}\approx3.67$$</div>
<div class="formula"><p>也可记规律：失败比较次数 = 该外部结点的<b>双亲内部结点</b>在判定树中的层数；本题失败要么 3 次要么 4 次。</p></div>
<h4>示例 2（偶数个元素，n=10，体现向下取整）：查找 58（失败）</h4>
<p>有序表 <code>{4, 6, 10, 12, 20, 30, 50, 70, 88, 100}</code>（下标 1~10）。<code>mid = ⌊(low+high)/2⌋</code> 永远取<b>左中位</b>，所以第一刀切在下标 5 的 20，不是下标 6 的 30。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>轮次</th><th>low</th><th>high</th><th>mid</th><th>R[mid]</th><th>比较</th><th>新区间</th></tr></thead><tbody>
<tr><td>1</td><td>1</td><td>10</td><td>⌊11/2⌋=5</td><td>20</td><td>58&gt;20 → low=6</td><td>[6,10]</td></tr>
<tr><td>2</td><td>6</td><td>10</td><td>⌊16/2⌋=8</td><td>70</td><td>58&lt;70 → high=7</td><td>[6,7]</td></tr>
<tr><td>3</td><td>6</td><td>7</td><td>⌊13/2⌋=6</td><td>30</td><td>58&gt;30 → low=7</td><td>[7,7]</td></tr>
<tr><td>4</td><td>7</td><td>7</td><td>7</td><td>50</td><td>58&gt;50 → low=8</td><td>[8,7] 空</td></tr>
</tbody></table></div>
<p>比较序列 <b>20, 70, 30, 50</b>，共 4 次，失败。（与 2019-2020、2020-2021 真题选择题答案一致：20，70，30，50。）</p>
<p><b>ASL</b>（判定树层数：第 1 层 20；第 2 层 6,70；第 3 层 4,10,30,88；第 4 层 12,50,100）：</p>
<div class="formula">$$ASL_{succ}=\frac{1+2\times2+3\times4+4\times3}{10}=\frac{1+4+12+12}{10}=\frac{30}{10}=3$$</div>
<div class="formula">$$ASL_{fail}=\frac{3+3+3+4+4+3+4+4+3+4+4}{11}=\frac{39}{11}\approx3.55$$</div>
<div class="formula"><p><b>向下取整对判定树形状的影响</b>：<code>mid=⌊(low+high)/2⌋</code> 使偶数长度区间的中点偏向左边，所以<b>左子树结点数比右子树少 1</b>（示例 2 根结点 20 的左子树 4 个、右子树 5 个）。如果写成 <code>⌈(low+high)/2⌉</code> 或向上取整，根会变成 30，判定树形状和某个元素的比较路径都会改变。<b>题目没特别说明一律按向下取整</b>；画判定树时递归地对左右子区间用同样公式。</p></div>
<h4>示例 3（教材习题，n=12）：画判定树 + 路径 + ASL</h4>
<p>有序表 <code>{3, 4, 5, 7, 24, 30, 42, 54, 63, 72, 87, 95}</code>（下标 1~12），求判定树、查 54/90 的比较序列、成功与失败 ASL。</p>
<p>递归取 mid：<code>mid=⌊(1+12)/2⌋=6 → 30</code>；左 <code>[1,5]</code> mid=3 → 5；左 <code>[1,2]</code> mid=1 → 3（右孩子 4）；右 <code>[4,5]</code> mid=4 → 7；右 <code>[7,12]</code> mid=9 → 63；左 <code>[7,8]</code> mid=7 → 42（右孩子 54）；右 <code>[10,12]</code> mid=11 → 87（左孩子 72，右孩子 95）。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">                   (30)
                 /      \
              (5)        (63)
             /   \      /    \
          (3)    (7)  (42)   (87)
            \      \    \    /   \
            (4)   (24) (54) (72) (95)</pre>
<ul>
<li>查 <b>54</b>：<code>30 → 63 → 42 → 54</code>，比较 4 次，成功。</li>
<li>查 <b>90</b>：<code>30 → 63 → 87 → 95</code>，最后 <code>90&lt;95</code> 走左空指针，比较 4 次，失败。</li>
<li>成功 ASL：第 1 层 1 个（30），第 2 层 2 个（5,63），第 3 层 4 个（3,7,42,87），第 4 层 5 个（4,24,54,72,95），共 12 个结点。</li>
</ul>
<div class="formula">$$ASL_{succ}=\frac{1\times1+2\times2+4\times3+5\times4}{12}=\frac{1+4+12+20}{12}=\frac{37}{12}\approx3.08$$</div>
<ul>
<li>失败 ASL（13 个外部结点，逐项比较次数：<code>3,4,4,3,4,4,3,4,4,4,4,4,4</code>）：</li>
</ul>
<div class="formula">$$ASL_{fail}=\frac{49}{13}\approx3.77$$</div>
<h4>折半查找性能公式与结论</h4>
<ul>
<li>判定树深度 $d=\lfloor\log_2 n\rfloor+1$；成功比较次数 = 该结点所在层数，$\le d$。</li>
<li>等概率成功 ASL 近似为 $ASL\approx\log_2(n+1)-1$；当 $n=2^{k}-1$ 满树时 $ASL=\frac{1}{n}\sum_{i=1}^{k} i2^{i-1}=\frac{(k-1)2^k+1}{2^k-1}\approx k-1$。</li>
<li>失败结点数 $n+1$；失败路径长度（比较次数）为 $d$ 或 $d-1$。</li>
<li>时间复杂度 $O(\log_2 n)$；<b>只适用于顺序存储的有序表</b>，链表不能折半。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：</div></div>
<ol>
<li><code>low &lt;= high</code> 不是 <code>&lt;</code>；更新是 <code>high = mid - 1</code> / <code>low = mid + 1</code>，写反或写成 <code>mid</code> 会死循环。</li>
<li>下标从 1 开始时，若题目下标从 0 开始，<code>mid</code> 和路径会变化，务必先确认下标体系。</li>
<li>失败结点是<b>方形外部结点</b>，数量是 $n+1$ 不是 $n$；失败 ASL 的分母是 $n+1$。</li>
<li>只有有序顺序表能折半；有序链表的 ASL 仍是 $\frac{n+1}{2}$。</li>
</ol></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>7.2.3 分块查找（索引顺序查找）</h3>
  <div class="prose">
<p><b>直觉</b>：把表分成若干块，要求<b>块间有序、块内无序</b>（前一块的最大关键字 &lt; 后一块的最小关键字）。另建一张<b>索引表</b>，每项存“该块最大关键字 + 该块起始地址”。查找时先在索引表里定位块，再在块内顺序查找。</p>
<p><b>课件例</b>：3 块，每块 6 个记录（共 18 个），索引表：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>块号</th><th>最大关键字</th><th>起始地址</th></tr></thead><tbody>
<tr><td>1</td><td>22</td><td>1</td></tr>
<tr><td>2</td><td>48</td><td>7</td></tr>
<tr><td>3</td><td>86</td><td>13</td></tr>
</tbody></table></div>
<p><b>查找过程</b>：</p>
<ol>
<li>在索引表中查 key 落在哪一块：索引表有序，可<b>顺序查找</b>也可<b>折半查找</b>；</li>
<li>确定块后，在该块内<b>顺序查找</b>（块内无序）。</li>
</ol>
<p><b>ASL 公式</b>：$ASL_{bs}=L_b+L_w$（$L_b$：索引表平均查找长度；$L_w$：块内平均查找长度）。</p>
<p>若 $n$ 个记录分成 $b$ 块、每块 $s$ 个（$b=\lceil n/s\rceil$），块内和索引表都用顺序查找：</p>
<div class="formula">$$L_w=\frac{s+1}{2},\qquad L_b=\frac{b+1}{2},\qquad ASL_{bs}=\frac{b+1}{2}+\frac{s+1}{2}=\frac{1}{2}\left(\frac{n}{s}+s\right)+1$$</div>
<p>最优块长 $s=\sqrt{n}$ 时 $ASL\approx\sqrt{n}+1$。</p>
<div class="formula"><p><b>口径说明</b>：课件例子 $n=9, s=3$ 写 $ASL_{bs}=3.5$（其口径为 $\frac{n/s+s+1}{2}$ 或索引查找不把最后一次比较计入），而严蔚敏教材常见公式代入得 $\frac{3+1}{2}+\frac{3+1}{2}=4$。考试时先写 $ASL=L_b+L_w$，再按题目/课件给定公式代入；重点是“索引表比较 + 块内比较”。索引表若用折半查找，$L_b\approx\log_2(b+1)-1$，$ASL\approx\log_2(n/s+1)+\frac{s}{2}$。</p></div>
<ul>
<li>课件例：$n=9,s=3$，分块约 $3.5$，折半 $3.1$，顺序 $5$。</li>
<li>优缺点：插入删除容易（块内无序，不用大量移动）；要额外索引表空间且初始需排序；适合既要快速查找又经常动态变化的表。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：分块查找是“块间有序、块内无序”，不要和整体有序混淆；索引表中存的是<b>每块的最大关键字</b>与起始地址；块内只能用顺序查找。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s7-3 二叉排序树（BST） ==================== */
  "s7-3": {
    codes: {
      c1: { name: "insertbst.c", src: String.raw`// 二叉排序树结点定义
typedef struct BSTNode {
    ElemType data;                       // 关键字域（可带其他信息）
    struct BSTNode *lchild, *rchild;     // 左、右孩子指针
} BSTNode, *BSTree;

// 递归查找：T 为根，key 为待查关键字；成功返回结点指针，失败返回 NULL
BSTree SearchBST(BSTree T, KeyType key) {
    if (T == NULL || T->data.key == key)  // ① 空树失败；或根结点命中
        return T;
    else if (key < T->data.key)           // ② 比根小：去左子树找
        return SearchBST(T->lchild, key);
    else                                  // ③ 比根大：去右子树找
        return SearchBST(T->rchild, key);
}

// 插入：指针的指针 T 指向根指针；若 key 已存在则返回 0(不插)，插入成功返回 1
Status InsertBST(BSTree *T, ElemType e) {
    if (*T == NULL) {                     // ① 找到空的位置：新建结点作为叶子
        *T = (BSTNode *)malloc(sizeof(BSTNode));
        (*T)->data = e; (*T)->lchild = (*T)->rchild = NULL;
        return 1;
    }
    if (e.key == (*T)->data.key)          // ② 树中已有相同 key：不再插入
        return 0;
    else if (e.key < (*T)->data.key)      // ③ 比当前结点小：递归插入左子树
        return InsertBST(&((*T)->lchild), e);
    else                                  // ④ 比当前结点大：递归插入右子树
        return InsertBST(&((*T)->rchild), e);
}

// 在二叉树中删除关键字为 key 的结点（指针的指针，便于修改父结点孩子指针）
Status DeleteBST(BSTree *T, KeyType key) {
    if (*T == NULL) return 0;             // ① 空树：删除失败
    if (key == (*T)->data.key)            // ② 找到待删结点：按三种情况删除
        return Delete(T);
    else if (key < (*T)->data.key)        // ③ 去左子树删
        return DeleteBST(&((*T)->lchild), key);
    else                                  // ④ 去右子树删
        return DeleteBST(&((*T)->rchild), key);
}

// 删除根为 *p 的结点：三种情况
Status Delete(BSTree *p) {
    BSTree q, s;
    if ((*p)->rchild == NULL) {           // 情况 A：缺右子树（含叶子）：用左孩子顶替
        q = *p; *p = (*p)->lchild; free(q);
        return 1;
    }
    else if ((*p)->lchild == NULL) {      // 情况 B：缺左子树：用右孩子顶替
        q = *p; *p = (*p)->rchild; free(q);
        return 1;
    }
    else {                                // 情况 C：左右子树都有
        q = *p; s = (*p)->lchild;         //   也可以去右子树找最小；这里用左子树最大
        while (s->rchild != NULL) {       //   找到左子树中最大的结点 s（中序前驱）
            q = s; s = s->rchild;
        }
        (*p)->data = s->data;             //   用 s 的值覆盖待删结点的值
        if (q != *p) q->rchild = s->lchild; // s 的左孩子接替 s（s 无右孩子）
        else q->lchild = s->lchild;       // 若 s 就是左孩子
        free(s);                          // 释放 s 结点
        return 1;
    }
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>7.3.1 二叉排序树（BST）</h3>
  <div class="prose">
<p><b>直觉</b>：左子树所有结点 &lt; 根 &lt; 右子树所有结点，且左右子树也各是 BST。<b>中序遍历 BST 一定得到递增有序序列</b>（选择题高频）。查找像二分：比根小去左、比根大去右。</p>
<div class="formula"><p>定义细节：课件写“右子树均大于等于根”、“左子树均小于根”（允许右子树有相等关键字）；严蔚敏常见定义左 &lt; 根 &lt; 右（不允许重复）。构造题若给重复关键字，按题目约定；一般默认关键字互不相同，$n$ 个结点有 $n$ 种成功情形、$n+1$ 种失败情形。</p></div>
<p><b>下标/结点约定</b>：二叉链表，结点含 <code>data, lchild, rchild</code>；空指针 <code>NULL</code> 表示失败。</p>
<div class="code-slot" data-code="c1"></div>
<h4>BST 逐步构造（示例：从空树插入序列）</h4>
<p>依次插入 <code>45, 24, 53, 12, 37, 93, 28, 40, 50, 60, 55, 70</code>：每个新关键字从根开始比较，小往左、大往右，走到空指针处挂成<b>叶子</b>；已存在则不插。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">最终形态：
                45
              /      \
            24        53
           /  \      /   \
         12    37   50    93
              / \         /
             28  40     60
                      /  \
                     55   70</pre>
<div class="formula"><p>每次插入的 aha 点：<b>插入的元素一定成为叶结点</b>；同一个关键字集合，<b>插入次序不同，生成的 BST 形态不同</b>（例如 <code>40,24,12,37,55</code> 与 <code>12,24,37,40,55</code> 形态不同但中序都是 <code>12,24,37,40,55</code>）。极端情况按升序插入 <code>1,2,3,...,n</code> 会退化成单支树（右斜链），查找退化为 $O(n)$。</p></div>
<h4>BST 查找、ASL 与失败位置</h4>
<p>在上述 12 个结点的 BST 中查找：</p>
<ul>
<li>查 40：<code>45 → 24 → 37 → 40</code>，比较 4 次成功；</li>
<li>查 55：<code>45 → 53 → 93 → 60 → 55</code>（55&gt;53 去右子树 93；55&lt;93 去左子树 60；55&lt;60 去左孩子 55），比较 5 次成功；</li>
<li>查 38：<code>45 → 24 → 37 → 40 → 28</code> 后下一步到空指针，比较 5 次失败。</li>
</ul>
<p><b>ASL</b>：层数即比较次数。第 1 层 1 个（45），第 2 层 2 个（24,53），第 3 层 4 个（12,37,50,93），第 4 层 3 个（28,40,60），第 5 层 2 个（55,70）。</p>
<div class="formula">$$ASL_{succ}=\frac{1+2\times2+4\times3+3\times4+2\times5}{12}=\frac{1+4+12+12+10}{12}=\frac{39}{12}=3.25$$</div>
<ul>
<li>失败 ASL：空指针共 $n+1=13$ 个，按“比较次数=空指针双亲结点层数”逐个数求和再除以 13 即可（模板同折半）。</li>
<li>性能：最好情况形态匀称，与折半判定树相似，$ASL\approx\log_2 n$；最坏单支树 $ASL=\frac{n+1}{2}$，时间复杂度 $O(n)$。</li>
</ul>
<h4>BST 删除的三种情况（必考画图）</h4>
<p>设待删结点为 <code>p</code>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>情况</th><th>条件</th><th>做法</th></tr></thead><tbody>
<tr><td>① 叶子结点</td><td>左右子树都空</td><td>直接把父结点指向它的指针置空并释放</td></tr>
<tr><td>② 只有一个孩子</td><td>缺左或缺右</td><td>用它的<b>左孩子或右孩子</b>直接顶替它的位置</td></tr>
<tr><td>③ 左右子树都有</td><td>两边非空</td><td>用它的<b>中序前驱</b>（左子树最大）或<b>中序后继</b>（右子树最小）的值替换它，再删除那个前驱/后继结点（它必然是叶子或只有一边孩子，转成情况①②）</td></tr>
</tbody></table></div>
<p><b>逐步示例</b>（基础树由序列 <code>50,30,70,20,40,60,80,35,45,55,65,75,85</code> 构造：根 50，左 30(左20,右40)，右 70；40 的左 35、右 45；70 的左右子树分别为 60(左右55,65)、80(左右75,85)）：</p>
<ol>
<li><b>删叶子 20</b>：把 30 的左指针置空即可。</li>
</ol>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">     30                     30
    /  \                   /  \
   20  40      →          ×   40</pre>
<ol>
<li><b>删单孩子结点</b>（例如在树中再插入 38，它成为 35 的右孩子；删 35 时 35 只有右孩子 38）：让 40 的左指针直接指向 38。</li>
</ol>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">       40                     40
      /  \                   /  \
    35   45      →         38   45
      \
      38</pre>
<ol>
<li><b>删两孩子 30</b>（原树中左 20、右 40，40 的左孩子 35 是叶子）：中序后继 = 右子树最小 = 35。用 35 的值覆盖 30，再删除原来的 35 叶子（因为它没有孩子，直接删）。</li>
</ol>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">        30                       35
       /  \                     /  \
     20    40      →          20    40
          /  \                        \
        35   45                        45</pre>
<p>也可用中序前驱 = 左子树最大 = 20 覆盖 30，再删原 20 叶子，结果同样合法（BST 形态不唯一）。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：删除有两个孩子的结点时，<b>不能直接把左子树根或右子树根拿上来</b>，必须用“中序前驱/后继”替换，才能保持中序有序；替换后要删除的是前驱/后继原来的结点，不是把值留在原地。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s7-4 平衡二叉树（AVL 树） ==================== */
  "s7-4": {
    codes: {
      c1: { name: "height.c", src: String.raw`// AVL 结点定义：增加 height 或 bf（平衡因子）
typedef struct AVLNode {
    ElemType data;
    struct AVLNode *lchild, *rchild;
    int height;                          // 结点高度：叶结点为 1，空为 0
} AVLNode, *AVLTree;

int Height(AVLTree T) { return T ? T->height : 0; }              // 取高度
int BalanceFactor(AVLTree T) { return T ? Height(T->lchild) - Height(T->rchild) : 0; } // BF=左高-右高
void UpdateHeight(AVLTree T) {                                   // 更新结点高度
    if (T) T->height = 1 + (Height(T->lchild) > Height(T->rchild)
                            ? Height(T->lchild) : Height(T->rchild));
}

// 右旋（LL 型用）：以 y 为轴，把 y 的左孩子 x 提上来；返回新的根 x
AVLTree RotateRight(AVLTree y) {
    AVLTree x = y->lchild;               // x 是 y 的左孩子，将成为新根
    AVLTree T2 = x->rchild;              // 暂存 x 的右子树（旋转后要挂到 y 左边）
    x->rchild = y;                       // x 的右孩子改为 y
    y->lchild = T2;                      // y 的左孩子改为 T2
    UpdateHeight(y);                     // 先更新原根 y 的高度
    UpdateHeight(x);                     // 再更新新根 x 的高度
    return x;                            // 返回旋转后的子树根
}

// 左旋（RR 型用）：以 x 为轴，把 x 的右孩子 y 提上来；返回新的根 y
AVLTree RotateLeft(AVLTree x) {
    AVLTree y = x->rchild;               // y 是 x 的右孩子，将成为新根
    AVLTree T2 = y->lchild;              // 暂存 y 的左子树（旋转后要挂到 x 右边）
    y->lchild = x;                       // y 的左孩子改为 x
    x->rchild = T2;                      // x 的右孩子改为 T2
    UpdateHeight(x);                     // 先更新原根 x 的高度
    UpdateHeight(y);                     // 再更新新根 y 的高度
    return y;                            // 返回旋转后的子树根
}
// 记忆：LL 失衡调用 RotateRight(root)；RR 调用 RotateLeft(root)；
// LR：root->lchild = RotateLeft(root->lchild); 再 RotateRight(root)；
// RL：root->rchild = RotateRight(root->rchild); 再 RotateLeft(root)。` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>7.3.2 平衡二叉树（AVL 树）</h3>
  <div class="prose">
<p><b>直觉</b>：BST 怕“斜”，AVL 要求每个结点的左右子树高度差不超过 1，从而把树高压在 $O(\log_2 n)$。<b>平衡因子 BF = 左子树高度 − 右子树高度</b>，合法取值只有 $-1,0,1$。一旦插入后某结点 $|BF|\ge2$ 就失衡，需要旋转。旋转只调指针、<b>保持中序序列不变</b>。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><p>注意：AVL 的平衡条件是<b>左右子树高度差的绝对值 ≤ 1</b>，不是“左右子树的结点数之差 ≤ 1”（判断题常考，后者是错的）。</p></div></div>
<h4>四种旋转逐步画 + 记忆口诀</h4>
<p>失衡结点记为 A，A 的左孩子 B（或右孩子 B），插入发生在 A 的哪一侧：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>类型</th><th>失衡特征（A 的 BF）</th><th>插入位置</th><th>操作</th><th>口诀</th></tr></thead><tbody>
<tr><td><b>LL</b></td><td>A 的 BF 从 +1 变 +2</td><td>A 左孩子的左子树</td><td>以 B 为轴<b>顺时针右旋</b></td><td>“左左右旋”</td></tr>
<tr><td><b>RR</b></td><td>A 的 BF 从 −1 变 −2</td><td>A 右孩子的右子树</td><td>以 B 为轴<b>逆时针左旋</b></td><td>“右右左旋”</td></tr>
<tr><td><b>LR</b></td><td>A 的 BF 从 +1 变 +2</td><td>A 左孩子的右子树（C）</td><td>先以 C 左旋（逆时针）变 LL，再以 C 右旋（顺时针）</td><td>“左右先左后右”</td></tr>
<tr><td><b>RL</b></td><td>A 的 BF 从 −1 变 −2</td><td>A 右孩子的左子树（C）</td><td>先以 C 右旋（顺时针）变 RR，再以 C 左旋（逆时针）</td><td>“右左先右后左”</td></tr>
</tbody></table></div>
<p><b>① LL 型（右旋）</b>——最简单的 <code>{30,20,10}</code>：插入 10 后 30 的 BF = +2。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">      30 (BF+2)          20 (BF0)
     /                   /  \
   20  (BF+1)   右旋   10    30
   /
  10</pre>
<p><b>② RR 型（左旋）</b>——<code>{10,20,30}</code>：插入 30 后 10 的 BF = −2。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">  10 (BF-2)               20
    \                    /  \
    20 (BF-1)   左旋   10    30
      \
      30</pre>
<p><b>③ LR 型（先左旋后右旋）</b>——<code>{16,3,7}</code>：插入 7 后 16 BF=+2，左孩子 3 的 BF=−1。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">      16 (+2)            16                  7
     /                  /                  /   \
    3  (-1)  ①以7左旋  7      ②以7右旋    3     16
     \                /
      7              3</pre>
<p><b>④ RL 型（先右旋后左旋）</b>——<code>{10,30,20}</code>：插入 20 后 10 BF=−2，右孩子 30 的 BF=+1。</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">   10 (-2)              10                   20
     \                    \                 /  \
     30 (+1)   ①以20右旋  20    ②以20左旋  10    30
     /                      \
    20                      30</pre>
<h4>AVL 依次插入的逐步构造（3 个完整示例）</h4>
<p><b>示例 A（课件例）</b>：依次插入 <code>13, 24, 37, 90, 53</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>插入</th><th>插入后树形态（括号内为 BF）</th><th>是否失衡/旋转</th><th>结果</th></tr></thead><tbody>
<tr><td>1</td><td>13</td><td>13(0)</td><td>否</td><td>13</td></tr>
<tr><td>2</td><td>24</td><td>13(−1)→右24(0)</td><td>否</td><td>13—右24</td></tr>
<tr><td>3</td><td>37</td><td>13(−2)→24(−1)→37</td><td><b>RR</b>：对 13 以 24 为轴左旋</td><td>24(0) 左13 右37</td></tr>
<tr><td>4</td><td>90</td><td>90 挂在 37 右，BF：24(−1),37(−1)</td><td>否</td><td>24 左13 右37(右90)</td></tr>
<tr><td>5</td><td>53</td><td>53&lt;90 且 &gt;37，挂 90 左；37 的 BF=−2、右孩子 90 的 BF=+1 → <b>RL</b>：先对 90 以 53 右旋，再对 37 以 53 左旋</td><td>是：RL 旋转</td><td>最终 <b>24</b> 左13，右53，53 左37、右90</td></tr>
</tbody></table></div>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">  最终：        24
              /    \
            13      53
                   /  \
                  37   90</pre>
<p>成功 ASL：(1×1 + 2×2 + 3×2)/5 = (1+4+6)/5 = 11/5 = 2.2。</p>
<p><b>示例 B</b>：依次插入 <code>16, 3, 7, 11, 9</code>。</p>
<ol>
<li>插 16 → 16；插 3 → 16 左3；插 7 → 16 BF=+2、3 BF=−1 → <b>LR</b>（先对 3 以 7 左旋，再对 16 以 7 右旋）→ 根 <b>7</b>，左 3，右 16。</li>
<li>插 11 → 11&lt;16 且 &gt;7，挂在 16 左边：7(0) 左3 右16 左11。</li>
<li>插 9 → 9&lt;11，挂在 11 左边；此时 16 BF=+2、左孩子 11 BF=+1 → <b>LL</b>：对 16 以 11 右旋 → 根 7，左 3、右 11；11 左 9、右 16。</li>
</ol>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">      7                       7
     / \                     / \
    3  16   --LL(16)右旋--&gt;  3  11
       /                       /  \
      11                      9   16
     /
    9</pre>
<p><b>示例 C</b>：依次插入 <code>4, 5, 6, 1, 2, 3, 7</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>插入</th><th>失衡/旋转</th><th>树形态（层序）</th></tr></thead><tbody>
<tr><td>1~2</td><td>4,5</td><td>无</td><td>4 右5</td></tr>
<tr><td>3</td><td>6</td><td><b>RR at 4</b>：左旋 5</td><td>5 左4 右6</td></tr>
<tr><td>4</td><td>1</td><td>无</td><td>5 左(4 左1) 右6</td></tr>
<tr><td>5</td><td>2</td><td><b>LR at 4</b>：先左旋 1，再右旋 4</td><td>5 左2(左1 右4) 右6</td></tr>
<tr><td>6</td><td>3</td><td><b>LR at 5</b>：先左旋 2，再右旋 5</td><td>根4；左2(1,3)，右5(空,6)</td></tr>
<tr><td>7</td><td>7</td><td>7 挂 6 右；<b>RR at 5</b>：左旋 6</td><td>根4；左2(1,3)，右6(5,7)（满二叉树）</td></tr>
</tbody></table></div>
<p>成功 ASL = (1 + 2×2 + 3×4)/7 = 17/7 ≈ 2.43。</p>
<h4>最少结点数递推</h4>
<p>设高度为 $h$ 的 AVL 树最少结点数为 $N_h$（空树高度 0，$N_0=0, N_1=1$）。为了让高度为 $h$、结点尽量少，根的一棵子树高 $h-1$，另一棵高 $h-2$：</p>
<div class="formula">$$N_h = N_{h-1} + N_{h-2} + 1$$</div>
<div class="tb-wrap"><table class="tb"><thead><tr><th>h</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody>
<tr><td>$N_h$</td><td>0</td><td>1</td><td>2</td><td>4</td><td>7</td><td>12</td><td>20</td><td>33</td><td>54</td><td>88</td><td>143</td></tr>
</tbody></table></div>
<div class="formula"><p>真题（2020-2021 填空）：高度为 8 的平衡二叉树结点数至少有 <b>54</b> 个。 <b>⚠️ 易错坑</b>：$N_h$ 是“高度为 $h$ 的最少结点数”，不要与“最多结点数 $2^h-1$”混淆；高度定义有的教材按空树高度 0、单结点高度 1，本题即如此；若按叶层高度 0 计则整体差 1，读题先看高度定义。</p></div>
<h4>AVL 旋转代码模板（右旋/左旋）</h4>
<div class="code-slot" data-code="c1"></div>
<div class="formula"><p>补充：AVL 的变种<b>红黑树</b>只需了解 5 条性质：根黑；外部叶结点黑；红结点的两个孩子都黑（不允许连续红）；每个结点到其所有子孙叶结点的路径上黑结点数相同；查找插入删除均 $O(\log n)$。C++ STL 的 <code>map/set</code>、Linux 内核都在用红黑树。</p></div>
  </div>
</section>`
  },
  /* ==================== s7-5 B 树 / B+ 树与红黑树简述 ==================== */
  "s7-5": {
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>7.3.3 B 树 / B+ 树</h3>
  <div class="prose">
<p><b>直觉</b>：数据在磁盘上，二叉排序树每层只存一个关键字，树高就高，访问外存次数多。B 树让一个结点存多个关键字、有多个孩子，树变“矮胖”；所有叶子在同一层，保证平衡。</p>
<h4>m 阶 B 树定义（必背）</h4>
<p>一棵 $m$ 阶 B 树满足：</p>
<ol>
<li>每个结点最多有 <b>$m$ 棵子树</b>（即最多 $m$ 个孩子），最多 <b>$m-1$ 个关键字</b>；</li>
<li><b>根结点</b>（若非叶子）至少有 <b>2 棵子树</b>，至少 <b>1 个关键字</b>；</li>
<li>除根外的非叶结点至少有 <b>$\lceil m/2\rceil$ 棵子树</b>，至少有 <b>$\lceil m/2\rceil-1$ 个关键字</b>；</li>
<li>关键字在结点内按大小有序排列，且 $n$ 个关键字对应 $n+1$ 棵子树（$k_1&lt;...&lt;k_n$，子树 $pt_0$ 中关键字 $&lt;k_1$，$pt_i$ 中关键字在 $k_i$ 与 $k_{i+1}$ 之间，$pt_n$ 中关键字 $&gt;k_n$）；</li>
<li>所有叶子（失败结点）都在同一层，并且不带信息（可视为空指针）。</li>
</ol>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：判断题“m 阶 B 树中每个非终端结点至少有 $m/2$ 棵子树”是<b>错的</b>：根至少 2 棵；非根至少 <b>$\lceil m/2\rceil$</b> 棵；$m$ 为奇数时 $\lceil m/2\rceil=(m+1)/2\ne m/2$。关键字数每结点范围：根 $[1,m-1]$（子树 $[2,m]$）；非根 $[\lceil m/2\rceil-1,m-1]$（子树 $[\lceil m/2\rceil,m]$）。</div></div></div></div>
<p><b>最少关键字计算（真题）</b>：高度为 2 的 5 阶 B 树最少关键字数？ $m=5,\ \lceil m/2\rceil=3$，非根最少关键字 $3-1=2$，根最少 1 个关键字、2 棵子树；第 2 层有 2 个非根结点，各至少 2 个关键字 → 最少 $1+2\times2=5$ 个（选 A.5）。一般高度为 $h$ 的 $m$ 阶 B 树最少关键字数：$1+2(\lceil m/2\rceil-1)(1+\lceil m/2\rceil+\cdots+\lceil m/2\rceil^{h-2})$。</p>
<h4>B 树查找</h4>
<p>从根出发，在结点内比较 key 与 $k_i$：相等成功；小于 $k_1$ 走 $pt_0$；介于 $k_i,k_{i+1}$ 走 $pt_i$；大于 $k_n$ 走 $pt_n$；走到叶结点（空指针）失败。查找时间取决于树高与结点内比较；$N$ 个关键字的 $m$ 阶 B 树最大高度 $h$ 满足 $N+1\ge 2\lceil m/2\rceil^{h-1}$，即</p>
<div class="formula">$$h\le 1+\log_{\lceil m/2\rceil}\frac{N+1}{2}$$</div>
<p>查找访问结点数不超过 $O(\log_m N)$（一次查找最多访问 $h$ 个结点）。</p>
<h4>B 树插入（有空位直接插；满则分裂，可向上传递）</h4>
<p><b>规则</b>：先像查找一样走到<b>最下层非叶结点</b>；若该结点关键字数 $&lt;m-1$，直接按序插入；若已满（$m-1$ 个），插入后共 $m$ 个，则<b>以中间关键字为界分裂</b>：中间关键字 $k_i$ 上移到双亲结点，左右两半分别成为两个结点；若没有双亲（分裂的是根），新建根、树高加 1。分裂可能沿父链一直传递到根。</p>
<p><b>示例 1（m=3，逐步）</b>：依次插入 <code>10, 20, 30, 40, 50, 60, 70</code>（3 阶：每结点最多 2 个关键字）。</p>
<ol>
<li>插 10 → <code>[10]</code>；插 20 → <code>[10 20]</code>；</li>
<li>插 30 → <code>[10 20 30]</code> 满溢出，中间 20 上移为新根，左右 <code>[10]</code>、<code>[30]</code>：</li>
</ol>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">       [20]
      /    \
    [10]  [30]</pre>
<ol>
<li>插 40 → 走 20 右边，<code>[30 40]</code>；</li>
<li>插 50 → 走右边 <code>[30 40 50]</code> 溢出，中间 40 上移到根 <code>[20 40]</code>，分裂为 <code>[30]</code>、<code>[50]</code>：</li>
</ol>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">        [20 40]
       /   |   \
    [10] [30] [50]</pre>
<ol>
<li>插 60 → 右边 <code>[50 60]</code>；</li>
<li>插 70 → 右边 <code>[50 60 70]</code> 溢出，中间 60 上移到根，根变成 <code>[20 40 60]</code> 也溢出，中间 40 上移为新根，左右 <code>[20]</code>、<code>[60]</code>：</li>
</ol>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">            [40]
          /      \
       [20]      [60]
      /    \     /    \
    [10]  [30] [50]  [70]</pre>
<div class="formula"><p>此例一次插入 70 导致<b>两层连续分裂</b>，树高由 2 变 3；但“插入一个关键字不一定新建结点，也不一定使树高加 1”（思考题常见）。</p></div>
<p><b>示例 2（m=5，课件练习）</b>：5 阶 B 树最多 4 个关键字；插入序列 <code>(1,2,6,7,11,4,8,13,10,5,17,9,16,20,3,12,14,18,19,15)</code>。关键分裂点：</p>
<ul>
<li>插到 11 时 <code>[1 2 6 7 11]</code> 溢出，中间 6 上移为新根：根 <code>[6]</code>，孩子 <code>[1 2]</code>、<code>[7 11]</code>；</li>
<li>插 10 时 <code>[7 8 11 13 10]</code> → 排序 <code>[7 8 10 11 13]</code>，中间 10 上移：根 <code>[6 10]</code>，孩子 <code>[1 2 4]</code>、<code>[7 8]</code>、<code>[11 13]</code>（此前已插 4,8,13）；</li>
<li>插 20 时 <code>[11 13 16 17 20]</code> 溢出，中间 16 上移：根 <code>[6 10 16]</code>；</li>
<li>插 3 时 <code>[1 2 3 4 5]</code> 溢出，中间 3 上移：根 <code>[3 6 10 16]</code>，孩子 <code>[1 2]</code>、<code>[4 5]</code>、<code>[7 8 9]</code>、<code>[11 13]</code>、<code>[17 20]</code>；</li>
<li>插 15 时 <code>[11 12 13 14 15]</code> 溢出，中间 13 上移：根 <code>[3 6 10 13 16]</code> 溢出，中间 10 上移为新根：</li>
</ul>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">最终（5 阶）              [10]
              /              \
         [3 6]                [13 16]
       /    |    \           /    |     \
     [1 2] [4 5] [7 8 9] [11 12][14 15][17 18 19 20]</pre>
<p>（逐元素完全一致，已用脚本验证中序为 1..20。）</p>
<h4>B 树删除（三种情况 + 可向上合并）</h4>
<p><b>先处理非最下层</b>：若待删关键字不在最下层，为保持“中序有序”，用它<b>左子树的最大关键字</b>（直接前驱）或<b>右子树的最小关键字</b>（直接后继）$k$ 取代它，然后转到子树中删除 $k$（$k$ 一定在最下层），问题转化为删最下层关键字。</p>
<p><b>删最下层关键字</b>（设最小关键字数 $min=\lceil m/2\rceil-1$）：</p>
<ol>
<li>所在结点关键字数 $&gt;min$：<b>直接删除</b>；</li>
<li>关键字数 $=min$，但相邻兄弟结点关键字数 $&gt;min$：<b>借调</b>（父子交换）——兄弟的最小（或最大）关键字上移到双亲，双亲夹在它与待删结点之间的关键字下移到该结点；</li>
<li>该结点与相邻兄弟关键字数都 $=min$：<b>合并</b>——删除 key 后，把该结点剩余关键字、双亲中对应的分隔关键字、兄弟结点的关键字合并成一个结点；若导致双亲关键字数不足，继续对双亲按上述规则处理（可能一直合并到根，树高减 1）。</li>
</ol>
<p><b>删除示例（m=3，$min=1$）</b>——初始树：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">         [40]
        /    \
     [20]    [60]
    /   \    /   \
 [10 15][30][50 55][70 80]</pre>
<ul>
<li><b>情况 1 直接删 15</b>：叶 <code>[10 15]</code> 有 2 个关键字 $&gt;1$，删后为 <code>[10]</code>，其余不动。</li>
<li><b>情况 2 借调删 30</b>：叶 <code>[30]</code> 仅 1 个，左兄弟 <code>[10 15]</code> 有 2 个 $&gt;1$。左兄弟最大 15 上移替换父结点中的 20，父结点 20 下移到待删结点 <code>[30]</code> 中变成 <code>[20]</code>：</li>
</ul>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">删除30前：[40]→左[20]→孩子[10 15],[30]      删除30后：父[15]，左孩子[10]，右孩子[20]</pre>
<ul>
<li><b>情况 3 合并删 10</b>（配合变体树：左孩子 <code>[10]</code>、<code>[30]</code> 都只有 1 个关键字）：删 10 后该叶为空，与右兄弟 <code>[30]</code> + 父关键字 20 合并成 <code>[20 30]</code>；父结点 <code>[20]</code> 又变空，不足 $min$，与右兄弟 <code>[60]</code> + 根关键字 40 继续合并成 <code>[40 60]</code>（含孩子 <code>[20 30]</code>、<code>[50 55]</code>、<code>[70 80]</code>），原根空，新根为 <code>[40 60]</code>，<b>树高从 3 降为 2</b>：</li>
</ul>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">删除前：                删除后：
       [40]                [40 60]
      /    \              /   |    \
   [20]    [60]      [20 30][50 55][70 80]
  /   \    /   \
[10] [30][50 55][70 80]</pre>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：借调是“兄弟关键字上移、父关键字下移”，不是直接交换结点；合并时记得把<b>父结点的分隔关键字</b>一起并下来；删除的关键字在非最下层时要先“替换成前驱/后继”再删前驱/后继。</div></div></div></div>
<h4>B 树 vs B+ 树对比表（必背）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>对比项</th><th>B 树</th><th>B+ 树</th></tr></thead><tbody>
<tr><td>$n$ 个关键字对应子树数</td><td>$n+1$ 棵子树（关键字与子树交错）</td><td><b>$n$ 棵子树</b>（每个关键字对应一棵子树）</td></tr>
<tr><td>关键字存放位置</td><td>每个结点都存关键字，各结点关键字<b>不重复</b></td><td><b>叶子结点包含全部关键字</b>；非叶结点中的关键字是索引，会重复出现在叶子中</td></tr>
<tr><td>非叶结点内容</td><td>关键字 + 记录地址 + 子树指针</td><td>只存索引关键字 + 子树指针，<b>不含记录存储地址</b></td></tr>
<tr><td>叶子结点</td><td>失败结点（不带信息）</td><td>包含全部关键字且指针指向记录；所有叶子用指针<b>链成单链表</b></td></tr>
<tr><td>查找方式</td><td>从根走到某层结点命中即可</td><td>两个头指针：从根开始随机查找时必须<b>走到叶子</b>才算结束；或从最小叶子沿链表顺序查找</td></tr>
<tr><td>适用场景</td><td>文件索引/数据库索引，兼顾随机查找</td><td>更适合文件索引和<b>范围查询</b>：内部结点小→磁盘读写代价低；任何查找都走根到叶→查询效率稳定；叶子链表方便范围扫描</td></tr>
</tbody></table></div>
<div class="formula"><p>判断题高频：B+ 树支持顺序查找（对，叶子链表）；B+ 树所有叶子在同一层（对）；B 树和 B+ 树结点都含关键字（对）；“B+ 树非叶结点也存记录地址”（错）。</p></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>7.3.4 红黑树（拓展了解，非重点）</h3>
  <div class="prose">
<p>红黑树是 AVL 的变种：① 每个结点红或黑；② 根黑；③ 所有外部叶结点（NULL）黑；④ 红结点的两个孩子都是黑（不允许连续红）；⑤ 任一结点到其所有子孙叶结点的路径上黑结点数相同。查找、插入、删除最坏均为 $O(\log n)$。应用：C++ STL <code>map/set</code>、Java <code>TreeMap/TreeSet</code>、Linux 内核。</p>
  </div>
</section>`
  },
  /* ==================== s7-6 哈希表构造、冲突处理与 ASL 逐项计算 ==================== */
  "s7-6": {
    codes: {
      c1: { name: "searchhash.c", src: String.raw`// 开放定址（线性探测）哈希表查找：ht 为哈希表数组（0..m-1），空单元标记为 NULLKEY
// 下标约定：table[0..m-1]，H(key)=key % p；返回找到的下标，失败返回 -1
int SearchHash(KeyType *ht, int m, int p, KeyType key, int *count) {
    int h0 = key % p;                        // ① 计算初始哈希地址（注意取模 p，不一定是 m）
    int h = h0;                              // ② 当前探测地址
    int c = 1;                               // ③ 比较次数计数（第一次比较算 1 次）
    while (ht[h] != NULLKEY && ht[h] != key) { // ④ 单元非空且不是目标：继续探测
        h = (h + 1) % m;                     //    线性探测下一个地址（循环绕回）
        c++;                                 //    比较次数 +1
        if (h == h0) break;                  //    绕一圈回到起点：说明表满且无 key
    }
    if (count) *count = c;                   // ⑤ 输出比较次数，供算 ASL 用
    if (ht[h] == key) return h;              // ⑥ 找到，返回地址
    return -1;                               // ⑦ 遇到空单元（或绕回）：查找失败
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>7.4.1 基本概念与哈希函数构造</h3>
  <div class="prose">
<p><b>直觉</b>：哈希表不想“比较”，而是用一个函数 $H(key)$ 直接算出记录该放的地址 $Loc(i)=H(key_i)$。查找时同样算 $H(key)$ 去对应地址取，理想情况下<b>不比较或只比较 1 次，$O(1)$</b>。但不同关键字可能算出同一个地址，这就是<b>冲突</b>；具有相同函数值的两个关键字互称<b>同义词</b>。</p>
<ul>
<li><b>哈希函数</b>：把关键字映射为存储地址的转换函数。</li>
<li><b>哈希表</b>：按哈希思想构造的查找表。</li>
<li><b>冲突</b>：$key_1\ne key_2$ 但 $H(key_1)=H(key_2)$。冲突不可避免，只能选择好的哈希函数 + 冲突处理方法。</li>
<li><b>装填因子（负载因子）</b>：$\alpha = \dfrac{n}{m}$（$n$：表中已存记录数；$m$：哈希表长度/槽数）。$\alpha$ 越大表越满，冲突可能性越大，平均查找长度越长。哈希表 ASL 取决于<b>哈希函数、冲突处理方法、装填因子 $\alpha$</b>，不直接取决于 $n$；既不是严格 $O(1)$ 也不是 $O(n)$，平均性能很好。</li>
</ul>
<h4>常用哈希函数构造方法</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>方法</th><th>公式/做法</th><th>特点</th></tr></thead><tbody>
<tr><td><b>直接定址法</b></td><td>$H(key)=a\cdot key+b$（$a,b$ 为常数）</td><td>不会冲突；要求地址连续，空间效率低。例：关键字 <code>{100,300,...,900}</code> 取 $H(key)=key/100$</td></tr>
<tr><td><b>除留余数法</b>（最常用，必考）</td><td>$H(key)=key\bmod p$，设表长 $m$，取 $p\le m$ 且 $p$ 为<b>质数</b>（或不含小于 20 的质因子）</td><td>计算简单、分布较均匀；$p$ 选得不好冲突多</td></tr>
<tr><td><b>数字分析法</b></td><td>抽取关键字中分布均匀的若干位</td><td>适合已知关键字集合、位数较多</td></tr>
<tr><td><b>平方取中法</b></td><td>先算 $key^2$，取中间几位作地址</td><td>关键字各位分布不均时效果较好</td></tr>
<tr><td><b>折叠法</b></td><td>把关键字分割成位数相同的几段，相加取和作地址</td><td>关键字位数多、无固定分布</td></tr>
<tr><td><b>随机数法</b></td><td>$H(key)=random(key)$</td><td>关键字长度不等时适用</td></tr>
</tbody></table></div>
<p><b>除留余数法选取 $p$ 的原则</b>：$p\le m$ 且为质数，使关键字通过 $H$ 后分布均匀、冲突少。例如 $m=11$ 取 $p=11$；$m=16$ 常取 $p=13$（真题里出现过 $H(key)=key\bmod 13$、表长 14/16 的情况）。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>7.4.2 冲突处理方法与逐步填表</h3>
  <div class="prose">
<h4>① 开放定址法（开地址法）：冲突了就找下一个空地址</h4>
<div class="formula">$$H_i=(H(key)+d_i)\bmod m,\qquad i=1,2,\dots,m-1$$</div>
<p>$m$ 为表长，$d_i$ 为增量序列。只要表未填满，一定能找到空地址。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>探测方式</th><th>增量序列 $d_i$</th><th>特点</th></tr></thead><tbody>
<tr><td><b>线性探测</b></td><td>$1,2,3,\dots,m-1$（依次看后一个地址）</td><td>简单；表不满必能插入。缺点：<b>二次聚集（堆积）</b>——同义词占后面地址，导致后续非同义词也被迫后移，查找效率下降</td></tr>
<tr><td><b>二次探测</b></td><td>$1^2,2^2,3^2,\dots$（有的教材写 $1^2,-1^2,2^2,-2^2,\dots$，<b>以题目给定为准</b>）</td><td>减少聚集；通常要求表长 $m$ 为某个 $4k+3$ 的质数（采用正负对称时）</td></tr>
<tr><td><b>伪随机探测</b></td><td>伪随机数序列</td><td>较随机</td></tr>
<tr><td><b>再哈希法</b></td><td>冲突时用另一个哈希函数再算地址，直到不冲突</td><td>不易产生聚集，但计算量增加</td></tr>
</tbody></table></div>
<p><b>线性探测填表手算步骤</b>（模板）：</p>
<ol>
<li>依次取关键字 $key$，算初始地址 $h=H(key)$，准备计数器 $c=1$；</li>
<li>若 <code>table[h]</code> 空，放入，记该关键字比较次数 $c$；</li>
<li>若被占且不等于 key，$h=(h+1)\bmod m$，$c++$，重复直到找到空位；</li>
<li>全部填完后画表：<code>地址 0..m-1 | 关键字 | 成功比较次数</code>；每个关键字插入时的探测次数 = 查找成功时的比较次数（等于它离初始地址的移动步数+1）。</li>
</ol>
<p><b>线性探测删除问题（必考简答/选择）</b>：开地址法删除关键字时<b>不能直接把该单元清空</b>！否则会截断后面“探测链”，使本应探测经过该单元的查找提前遇到空单元而误判失败。正确做法是：</p>
<ul>
<li><b>懒惰删除/逻辑删除</b>：在被删位置放一个特殊标记（<b>墓碑 tombstone</b>，如 <code>DELETED</code> 状态），查找时遇到墓碑<b>继续往后探测</b>，遇到真正的 <code>EMPTY</code> 才失败；插入时可以复用墓碑位置（或记录首次墓碑位置）；</li>
<li>或者删除后把后面的同簇元素依次重新哈希/搬移（实现较麻烦）。</li>
</ul>
<p>例：线性探测表中原表 <code>... [地址3]=24(初始地址1), [地址2]=27,...</code> 若删除地址1的14后直接置空，查找27（$H(27)=1$）会先在地址1看到空而误判不存在；留墓碑则可继续探到27。</p>
<h4>② 链地址法（拉链法）：</h4>
<ul>
<li>设 $m$ 个桶（数组 <code>head[0..m-1]</code>），所有哈希地址相同的关键字链成一个单链表；新结点可前插或尾插。</li>
<li>优点：非同义词不会冲突（不会争夺别的桶），<b>无聚集现象</b>；链表结点动态申请，适合表长不确定；删除方便（直接删链上结点，不影响其它链）。</li>
<li>缺点：需要额外指针域；查找时需要沿链表比较。</li>
<li>查找过程：算 $H(key)$ 找到桶，沿链表顺序比较，遇到 NULL 失败。</li>
</ul>
<h4>③ 哈希表查找流程与代码</h4>
<div class="code-slot" data-code="c1"></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：<b>初始地址用 $H(key)=key\bmod p$，线性探测移动和取表长用 $\bmod m$</b>，两者可能不同（如 $p=13,m=14/16$）；算 ASL 失败时，起点只能取哈希函数可能产生的初始地址（$0..p-1$），不是所有 $0..m-1$。若题目表长和模数相同则无此问题。</div></div></div></div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>7.4.3 ASL 成功/失败逐项计算模板（3 个以上完整示例）</h3>
  <div class="prose">
<p><b>统一模板</b>：</p>
<ol>
<li><b>画表</b>：列出地址 $0..m-1$（或 $0..p-1$），逐个关键字用指定哈希函数+冲突处理填表，记录每个关键字的<b>成功比较次数</b>；</li>
<li><b>算成功 ASL</b>：</li>
</ol>
<div class="formula">$$ASL_{succ}=\frac{\sum_{key\in 表} C_{succ}(key)}{n}$$</div>
<p>其中 $n$ 是关键字个数（不是表长 $m$）。</p>
<ol>
<li><b>算失败 ASL</b>：<br>• <b>开放定址（线性/二次探测）</b>：对<b>每个可能的初始哈希地址</b> $h_0$，从 $h_0$ 开始按同样探测序列走，直到遇到<b>空单元</b>为止，数一共探测了几个单元（空单元本身也算 1 次比较）；把所有 $h_0$ 的次数加起来 ÷ 初始地址个数（通常为 $p$ 或 $m$）。<br>• <b>链地址</b>：对每个桶，查找失败要比较整条链（以及最后的空指针，按教材口径为 <code>链长+1</code>），求和 ÷ 桶数 $m$。<br>• <b>折半/BST</b>：失败位置是 $n+1$ 个空指针/外部结点，逐个数每个失败位置比较了几次，求和 ÷ $(n+1)$。</li>
</ol>
<div class="formula"><p><b>关键区别表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>结构</th><th>成功 ASL 分母</th><th>失败 ASL 分母</th><th>失败比较次数怎么数</th></tr></thead><tbody>
<tr><td>顺序查找（带哨兵）</td><td>$n$</td><td>失败 $n+1$（不带哨兵口径 $n$）</td><td>$n+1$ 次或 $n$ 次</td></tr>
<tr><td>折半查找</td><td>$n$</td><td>$n+1$</td><td>走到方形外部结点的路径上内部结点数</td></tr>
<tr><td>BST</td><td>$n$</td><td>$n+1$</td><td>走到空指针路径上的结点数</td></tr>
<tr><td>哈希（开放定址）</td><td>$n$</td><td>初始哈希地址个数（$p$ 或 $m$）</td><td>探测到第一个空单元的次数（含空单元）</td></tr>
<tr><td>哈希（链地址）</td><td>$n$</td><td>桶数 $m$</td><td>沿链比较到 NULL 的次数（教材口径链长+1）</td></tr>
</tbody></table></div></div>
<h4>示例 1（线性探测，2019-2020 真题）：$H(key)=(key\times3)\bmod 11$，表长 $m=11$，地址 $0\sim10$</h4>
<p>关键字依次为 <code>{32, 13, 49, 24, 38, 21, 4, 12}</code>，用<b>线性探测</b>解决冲突。</p>
<p><b>逐步填表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>关键字</th><th>初始地址 $H(k)$</th><th>冲突/探测过程</th><th>最终地址</th><th>成功比较次数</th></tr></thead><tbody>
<tr><td>32</td><td>$96\bmod11=8$</td><td>8 空，直接放</td><td>8</td><td>1</td></tr>
<tr><td>13</td><td>$39\bmod11=6$</td><td>6 空，直接放</td><td>6</td><td>1</td></tr>
<tr><td>49</td><td>$147\bmod11=4$</td><td>4 空，直接放</td><td>4</td><td>1</td></tr>
<tr><td>24</td><td>$72\bmod11=6$</td><td>6 被 13 占→7 空</td><td>7</td><td>2</td></tr>
<tr><td>38</td><td>$114\bmod11=4$</td><td>4 被 49 占→5 空</td><td>5</td><td>2</td></tr>
<tr><td>21</td><td>$63\bmod11=8$</td><td>8 被 32 占→9 空</td><td>9</td><td>2</td></tr>
<tr><td>4</td><td>$12\bmod11=1$</td><td>1 空</td><td>1</td><td>1</td></tr>
<tr><td>12</td><td>$36\bmod11=3$</td><td>3 空</td><td>3</td><td>1</td></tr>
</tbody></table></div>
<p><b>哈希表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>地址</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody>
<tr><td>关键字</td><td>空</td><td>4</td><td>空</td><td>12</td><td>49</td><td>38</td><td>13</td><td>24</td><td>32</td><td>21</td><td>空</td></tr>
<tr><td>成功比较次数</td><td>—</td><td>1</td><td>—</td><td>1</td><td>1</td><td>2</td><td>1</td><td>2</td><td>1</td><td>2</td><td>—</td></tr>
</tbody></table></div>
<ul>
<li><b>查找成功 ASL</b>：</li>
</ul>
<div class="formula">$$ASL_{succ}=\frac{1+1+1+2+1+2+1+2}{8}=\frac{11}{8}=1.375$$</div>
<ul>
<li><b>查找失败 ASL</b>：对每个初始地址 $0\sim10$ 从该地址开始往后探测直到空单元：</li>
</ul>
<div class="tb-wrap"><table class="tb"><thead><tr><th>初始地址</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody>
<tr><td>探测经过的单元</td><td>0</td><td>1→2</td><td>2</td><td>3→4→5→6→7→8→9→10</td><td>4→5→6→7→8→9→10</td><td>5→6→7→8→9→10</td><td>6→7→8→9→10</td><td>7→8→9→10</td><td>8→9→10</td><td>9→10</td><td>10</td></tr>
<tr><td>失败比较次数</td><td>1</td><td>2</td><td>1</td><td>8</td><td>7</td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td></tr>
</tbody></table></div>
<div class="formula">$$ASL_{fail}=\frac{1+2+1+8+7+6+5+4+3+2+1}{11}=\frac{40}{11}\approx3.636$$</div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 真题答案勘误说明</b>：2019-2020 真题参考答案表中“不成功比较次数”一行就是 <code>1,2,1,8,7,6,5,4,3,2,1</code>，但后面写成 $39/11=3.545$，逐项相加实际是 <b>40</b>，应为 $40/11$；同题在教材习题答案（第 7 题）中也给出 $40/11$。考试时按表逐项相加，不要照抄错误总分；若答题卡遇到原题可写 $40/11$ 并注明逐项和为 40（若按原卷给分口径可能仍认 39，注意保留计算过程）。</div></div></div></div>
<h4>示例 2（线性探测，表长大于模数）：$H(key)=key\bmod 13$，表长 $m=14$（地址 $0\sim13$）</h4>
<p>关键字（2016 春 / 2016-2017 真题）：<code>{6, 40, 23, 1, 68, 33, 84, 27, 42, 11, 36, 53}</code>，线性探测。</p>
<p><b>逐步填表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>关键字</th><th>$H(k)=k\bmod13$</th><th>探测过程</th><th>最终地址</th><th>成功次数</th></tr></thead><tbody>
<tr><td>6</td><td>6</td><td>6 空</td><td>6</td><td>1</td></tr>
<tr><td>40</td><td>1</td><td>1 空</td><td>1</td><td>1</td></tr>
<tr><td>23</td><td>10</td><td>10 空</td><td>10</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>1 占(40)→2 空</td><td>2</td><td>2</td></tr>
<tr><td>68</td><td>3</td><td>3 空</td><td>3</td><td>1</td></tr>
<tr><td>33</td><td>7</td><td>7 空</td><td>7</td><td>1</td></tr>
<tr><td>84</td><td>6</td><td>6 占(6)→7 占(33)→8 空</td><td>8</td><td>3</td></tr>
<tr><td>27</td><td>1</td><td>1→2→3→4 空（连续冲突 3 次）</td><td>4</td><td>4</td></tr>
<tr><td>42</td><td>3</td><td>3 占(68)→4 占(27)→5 空</td><td>5</td><td>3</td></tr>
<tr><td>11</td><td>11</td><td>11 空</td><td>11</td><td>1</td></tr>
<tr><td>36</td><td>10</td><td>10 占(23)→11 占(11)→12 空</td><td>12</td><td>3</td></tr>
<tr><td>53</td><td>1</td><td>1→2→3→4→5→6→7→8→9 空（8 次冲突，比较 9 次）</td><td>9</td><td>9</td></tr>
</tbody></table></div>
<p><b>表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>地址</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th></tr></thead><tbody>
<tr><td>关键字</td><td>空</td><td>40</td><td>1</td><td>68</td><td>27</td><td>42</td><td>6</td><td>33</td><td>84</td><td>53</td><td>23</td><td>11</td><td>36</td><td>空</td></tr>
<tr><td>成功次数</td><td>—</td><td>1</td><td>2</td><td>1</td><td>4</td><td>3</td><td>1</td><td>1</td><td>3</td><td>9</td><td>1</td><td>1</td><td>3</td><td>—</td></tr>
</tbody></table></div>
<div class="formula">$$ASL_{succ}=\frac{1+2+1+4+3+1+1+3+9+1+1+3}{12}=\frac{30}{12}=2.5$$</div>
<p><b>失败 ASL</b>：注意哈希函数 $H=key\bmod13$ 只能产生初始地址 $0\sim12$（<b>分母是 13 不是表长 14</b>！）。 从 $h_0=0$：地址 0 为空，探测 1 次即失败。从 $h_0=1$ 开始：地址 1~12 都有关键字，需一直探测到地址 13 为空，共比较 13 次。之后起点每后移一位，需要探测的单元少 1 个，依次为 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2 次。</p>
<div class="formula">$$C_{fail}(h_0=0..12)=(1,13,12,11,10,9,8,7,6,5,4,3,2)$$</div>
<div class="formula">$$ASL_{fail}=\frac{1+13+12+11+10+9+8+7+6+5+4+3+2}{13}=\frac{91}{13}=7$$</div>
<p>（与 2016 春真题参考答案一致。）</p>
<h4>示例 3（二次探测）：$H(key)=key\bmod7$，表长 $m=10$，$d_i=1^2,2^2,3^2,\dots$</h4>
<p>关键字（2020-2021 真题 / 教材习题）：<code>{9, 1, 23, 14, 55, 20, 84, 27}</code>，用<b>平方探测再散列</b>（本题增量取正平方 $1^2,2^2,3^2,\dots$）。</p>
<p><b>逐步填表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>关键字</th><th>$H(k)$</th><th>探测过程</th><th>最终地址</th><th>成功次数</th></tr></thead><tbody>
<tr><td>9</td><td>$9\bmod7=2$</td><td>2 空</td><td>2</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>1 空</td><td>1</td><td>1</td></tr>
<tr><td>23</td><td>$23\bmod7=2$</td><td>2 占(9)→$(2+1^2)\bmod10=3$ 空</td><td>3</td><td>2</td></tr>
<tr><td>14</td><td>0</td><td>0 空</td><td>0</td><td>1</td></tr>
<tr><td>55</td><td>$55\bmod7=6$</td><td>6 空</td><td>6</td><td>1</td></tr>
<tr><td>20</td><td>6</td><td>6 占(55)→7 空</td><td>7</td><td>2</td></tr>
<tr><td>84</td><td>$84\bmod7=0$</td><td>0 占(14)→$0+1=1$ 占(1)→$0+4=4$ 空</td><td>4</td><td>3</td></tr>
<tr><td>27</td><td>$27\bmod7=6$</td><td>6 占(55)→$6+1=7$ 占(20)→$6+4=0$ 占(14)→$6+9=15\bmod10=5$ 空</td><td>5</td><td>4</td></tr>
</tbody></table></div>
<p><b>表</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>地址</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr></thead><tbody>
<tr><td>关键字</td><td>14</td><td>1</td><td>9</td><td>23</td><td>84</td><td>27</td><td>55</td><td>20</td><td>空</td><td>空</td></tr>
<tr><td>成功次数</td><td>1</td><td>1</td><td>1</td><td>2</td><td>3</td><td>4</td><td>1</td><td>2</td><td>—</td><td>—</td></tr>
</tbody></table></div>
<div class="formula">$$ASL_{succ}=\frac{1+1+1+2+3+4+1+2}{8}=\frac{15}{8}=1.875$$</div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：二次探测的增量序列有两种写法：① 正平方 $1^2,2^2,3^2,\dots$（本题及习题答案口径）；② 正负交替 $+1^2,-1^2,+2^2,-2^2,\dots$（部分教材/课件例，如 $H(3)=3$ 冲突→4→2）。<b>题目给哪种就用哪种</b>，结果不同。若本题用正负交替，27 会在 5 之前先探到 $6-4=2$ 等不同位置，ASL 也不同。</div></div></div></div>
<h4>示例 4（链地址法）：$H(key)=key\bmod13$，表长 $m=16$</h4>
<p>关键字（课件例）：<code>{19, 14, 23, 1, 68, 20, 84, 27, 55, 11, 10, 79}</code>。</p>
<p><b>逐个入桶</b>（尾插，链表顺序为插入顺序）：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>桶地址</th><th>关键字链</th><th>链长</th></tr></thead><tbody>
<tr><td>0</td><td>空</td><td>0</td></tr>
<tr><td>1</td><td>14 → 1 → 27 → 79</td><td>4</td></tr>
<tr><td>2</td><td>空</td><td>0</td></tr>
<tr><td>3</td><td>68 → 55</td><td>2</td></tr>
<tr><td>4</td><td>空</td><td>0</td></tr>
<tr><td>5</td><td>空</td><td>0</td></tr>
<tr><td>6</td><td>19 → 84</td><td>2</td></tr>
<tr><td>7</td><td>20</td><td>1</td></tr>
<tr><td>8</td><td>空</td><td>0</td></tr>
<tr><td>9</td><td>空</td><td>0</td></tr>
<tr><td>10</td><td>23 → 10</td><td>2</td></tr>
<tr><td>11</td><td>11</td><td>1</td></tr>
<tr><td>12~15</td><td>空</td><td>0</td></tr>
</tbody></table></div>
<p>验证：$19\bmod13=6,14\to1,23\to10,1\to1,68\to3,20\to7,84\to6,27\to1,55\to3,11\to11,10\to10,79\to1$。</p>
<p><b>成功 ASL</b>：链上第 1 个结点比较 1 次，第 2 个比较 2 次……</p>
<ul>
<li>位于链第 1 位的关键字：14, 68, 19, 20, 23, 11 共 6 个 → 6 次；</li>
<li>第 2 位：1, 55, 84, 10 共 4 个 → $2\times4=8$ 次；</li>
<li>第 3 位：27 共 1 个 → 3 次；</li>
<li>第 4 位：79 共 1 个 → 4 次。</li>
</ul>
<div class="formula">$$ASL_{succ}=\frac{1\times6+2\times4+3\times1+4\times1}{12}=\frac{21}{12}=1.75$$</div>
<p>（与课件答案一致。）</p>
<p><b>失败 ASL（教材口径）</b>：对每个桶，失败需把链上结点都比较完并判断空指针，即每个桶耗时 $len_i+1$：</p>
<div class="formula">$$ASL_{fail}=\frac{\sum_{i=0}^{15}(len_i+1)}{16}=\frac{(0+1)\times10+(4+1)+(2+1)+(2+1)+(1+1)+(2+1)+(1+1)}{16}=\frac{10+5+3+3+2+3+2}{16}=\frac{28}{16}=1.75$$</div>
<div class="formula"><p>有的教材对链地址法只统计关键字比较次数（不算最后的 NULL 判定），则失败 ASL $=\frac{\sum len_i}{16}=\frac{12}{16}=0.75$。考试按题目/教材口径：严蔚敏教材通常按“比较到空指针”计；若只问成功 ASL（真题多只问成功），不受影响。</p></div>
<h4>示例 5（线性探测，教材习题/真题简表）：$H(key)=key\bmod13$，表长 $m=13$（2018-2019 真题）</h4>
<p>关键字 <code>{19, 27, 23, 40, 3, 33, 71, 29, 11, 36}</code>。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>地址</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr></thead><tbody>
<tr><td>关键字</td><td>空</td><td>27</td><td>40</td><td>3</td><td>29</td><td>空</td><td>19</td><td>33</td><td>71</td><td>空</td><td>23</td><td>11</td><td>36</td></tr>
<tr><td>成功次数</td><td>—</td><td>1</td><td>2</td><td>1</td><td>2</td><td>—</td><td>1</td><td>1</td><td>3</td><td>—</td><td>1</td><td>1</td><td>3</td></tr>
</tbody></table></div>
<div class="formula">$$ASL_{succ}=\frac{1+2+1+2+1+1+3+1+1+3}{10}=\frac{16}{10}=1.6$$</div>
<p>失败：$C_{fail}(0..12)=(1,5,4,3,2,1,4,3,2,1,4,3,2)$，$\sum=35$，$ASL_{fail}=\frac{35}{13}\approx2.69$。（与 2018-2019 真题参考答案一致。）</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 哈希易错坑汇总</b>：</div></div>
<ol>
<li>成功 ASL 的分母是<b>关键字个数 $n$</b>，不是表长 $m$；失败 ASL 的分母是<b>可能的初始哈希地址数</b>（常为模数 $p$，不一定等于表长 $m$）。</li>
<li>线性探测移动时对 $m$ 取模，起始地址用 $H(key)$（可能是 $\bmod p$）。</li>
<li>同一关键字比较次数 = 1 + 冲突移动的次数；失败计数要包括最后遇到的那个空单元。</li>
<li>链地址法成功 ASL 按“结点在链中的位置”加权求和，不是按链长简单平均。</li>
<li>哈希表删除不能直接置空，要留<b>墓碑/懒惰删除</b>。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s7-7 考前 3 分钟速记与自测 ==================== */
  "s7-7": {
    html: String.raw`<section class="mod" data-k="ref">
  <h3 class="mt"><i>🎯</i>7.5 第 7 章 🎯 考前 3 分钟速记</h3>
  <div class="prose">
<ol>
<li>$ASL=\sum P_iC_i$；成功分母 $n$，失败分母：折半/BST 是 $n+1$，顺序查找带哨兵 $n+1$（不带哨兵 $n$），哈希开放定址是初始地址数 $p$（或 $m$）。</li>
<li>顺序查找成功 $\frac{n+1}{2}$，带哨兵失败 $n+1$；链表只能用顺序查找。</li>
<li>折半前提：<b>有序 + 顺序存储</b>；<code>mid=⌊(low+high)/2⌋</code> 向下取整；$d=\lfloor\log_2 n\rfloor+1$；成功判定树结点在第几层就比较几次；失败外部结点 $n+1$ 个；$ASL_{succ}\approx\log_2(n+1)-1$。</li>
<li>分块：块间有序块内无序，$ASL=L_b+L_w$，先查索引表再查块内。</li>
<li>BST：左&lt;根&lt;右，<b>中序递增</b>；插入一定成叶子；删除三情况（叶/单孩子/两孩子用中序前驱或后继顶替）；形态随插入次序变化，可退化成单支树，最坏 $\frac{n+1}{2}$。</li>
<li>AVL：BF=左高−右高∈{-1,0,1}；LL 右旋、RR 左旋、LR 先左后右、RL 先右后左；最少结点 $N_h=N_{h-1}+N_{h-2}+1$（0,1,2,4,7,12,20,33,54…）。</li>
<li>m 阶 B 树：最多 $m$ 子、$m-1$ 关键字；根至少 2 子/1 关键字；非根至少 $\lceil m/2\rceil$ 子、$\lceil m/2\rceil-1$ 关键字；插入满则中间关键字上移分裂；删除不足则借调（父下兄上）或合并（父关键字一起并下）。</li>
<li>B+ 树：$n$ 关键字对应 $n$ 棵子树；叶子含全部关键字并链成单链表；非叶只做索引不含记录地址；查找必须走到叶；适合范围查询。</li>
<li>哈希：除留余数 $H(key)=key\bmod p$，$p\le m$ 且质数；线性探测会堆积，二次探测减少堆积，链地址无堆积；删除用墓碑；$\alpha=n/m$。</li>
<li>哈希 ASL 只与哈希函数、冲突处理、$\alpha$ 有关；平均 $O(1)$ 但不是严格 $O(1)$。</li>
</ol>
  </div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🧪</i>7.6 第 7 章 🧪 自测题（附答案与简解）</h3>
  <div class="quiz" data-q="s7-7-q1" data-ans="D">
  <div class="q-head"><span class="qn">1</span><span>【选择】适用于折半查找的表的存储方式及元素排列要求为（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>链接存储、元素无序</span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>链接存储、元素有序</span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>顺序存储、元素无序</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>顺序存储、元素有序</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b>折半必须能随机访问且有序。（2019-2020 真题原题）</div>
</div>
<div class="quiz" data-q="s7-7-q2" data-ans="A">
  <div class="q-head"><span class="qn">2</span><span>【选择】在有序表 <code>{4,6,10,12,20,30,50,70,88,100}</code> 中折半查找元素 58，依次比较的元素是（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>20,70,30,50</span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>30,88,70,50</span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>20,50</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>30,88,50</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b>$mid_1=⌊(1+10)/2⌋=5→20$，58&gt;20 查 <code>[6,10]</code>；$mid=8→70$；58&lt;70 查 <code>[6,7]</code>；$mid=6→30$；58&gt;30 查 <code>[7,7]</code>；$mid=7→50$；58&gt;50 → <code>low=8&gt;high=7</code> 失败。（2019-2020、2020-2021 真题）</div>
</div>
<details class="ex"><summary>第 3 题（填空） ｜ 对 22 个记录的有序表作折半查找，查找失败时<b>至少</b>比较（ ）次关键字；对 18 个元素的有序顺序表查第 15 个元素，需比较（ ）次。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><b>答案 4；4</b>。22 个记录判定树深度 $d=\lfloor\log_2 22\rfloor+1=5$，失败在深度 4 或 5 的外部结点，至少 4 次；n=18 查第 15 个元素：比较下标 9(值9)、14、16、15，共 4 次（模拟验证：9,14,16,15）。</p>
  </div>
</details>
<details class="ex"><summary>第 4 题（手算） ｜ 依次插入 <code>50, 30, 70, 20, 40, 60, 80, 35, 45</code> 构造二叉排序树，画出最终树，求等概率查找成功 ASL；并写出查找 45 的比较序列。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>树：根 50；左 30（左20，右40（左35，右45））；右 70（左60，右80）。层数：50 第1层；30,70 第2层；20,40,60,80 第3层；35,45 第4层。$ASL=\frac{1+2\times2+4\times3+2\times4}{9}=\frac{25}{9}\approx2.78$。查 45：<code>50 → 30 → 40 → 45</code>，比较 4 次成功。</p>
  </div>
</details>
<details class="ex"><summary>第 5 题（填空/画图） ｜ 依次插入 <code>13, 24, 37, 90, 53</code> 构造 AVL 树，写出每次旋转类型及最终根；高度为 7 的 AVL 树最少有几个结点？</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>插入 37 后 <b>RR</b>（对 13 左旋，根变 24）；插入 53 后 <b>RL</b>（先对 90 右旋，再对 37 左旋）；最终根 <b>24</b>，左 13，右 53（53 左 37、右 90）。高度 7 最少结点 $N_7=33$（递推 0,1,2,4,7,12,20,33）。</p>
  </div>
</details>
<details class="ex"><summary>第 6 题（手算） ｜ 关键字序列 <code>{6,40,23,1,68,33,84,27,42,11,36,53}</code>，哈希函数 $H(key)=key\bmod13$，哈希表地址 $0\sim13$，线性探测解决冲突。构造哈希表并求 $ASL_{succ}$ 与 $ASL_{failsucc}$。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>表见 7.4.3 示例 2：地址 1:40(1),2:1(2),3:68(1),4:27(4),5:42(3),6:6(1),7:33(1),8:84(3),9:53(9),10:23(1),11:11(1),12:36(3)；$ASL_{succ}=30/12=2.5$；$ASL_{fail}=(1+13+12+\dots+2)/13=91/13=7$。</p>
  </div>
</details>
<div class="quiz" data-q="s7-7-q3" data-ans="D">
  <div class="q-head"><span class="qn">7</span><span>【选择/简答】关于 m 阶 B 树，下列说法错误的是（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>根结点至少有两棵子树（若非叶）</span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>每个非叶结点至少有 $\lceil m/2\rceil$ 棵子树（除根）</span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>每个结点最多有 $m$ 棵子树</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>所有叶子结点可以在不同层</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b>B 树所有叶子在同一层。高度为 2 的 5 阶 B 树最少关键字数 $=1+2\times(3-1)=5$。</div>
</div>
<details class="ex"><summary>第 8 题（代码） ｜ 写出折半查找的递归算法，并说明下标约定与时间复杂度。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>见 7.2.2 的 <code>Search_Bin_Rec</code>（<code>R[1..n]</code>，闭区间 <code>[low,high]</code>，<code>mid=(low+high)/2</code> 向下取整，<code>low&gt;high</code> 返回 0 失败）。每次区间减半，时间复杂度 $O(\log_2 n)$，递归空间 $O(\log_2 n)$（迭代 $O(1)$）。</p>
  </div>
</details>
</section>`
  }
});
