/* ============================================================
   data/ch8.js — 第 8 章 排序
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {

  /* ==================== 8.1 概念与稳定性 ==================== */
  "s8-1": {
    codes: {
      c1: {
        name: "stable.c", hl: [4, 5], src: String.raw`/* 稳定性：关键字相同的两个元素，排序后相对次序【不变】 = 稳定 */
/* 例：按成绩排序，A(90) 在 B(90) 前面；排序后 A 仍在 B 前面 → 稳定 */

/* 为什么重要？多关键字排序时：先按"姓名"排，再按"成绩"排。
   若第二轮排序是稳定的，则同分的人仍保持姓名的字典序 —— 这是"基数排序"的基础 */

/* 稳定的排序：直接插入、折半插入、冒泡、归并、基数
   不稳定的排序：希尔、快速、简单选择、堆
   记忆口诀：【快 些（希） 选 堆】不稳定                       */

/* 判断稳定性的通用方法：想一个"会不会把相同的元素跨过去"的场景
   例：冒泡只交换相邻的 a[j] > a[j+1]，相等时不换 → 稳定
       简单选择要把最小值"跨过"中间一堆元素换到前面 → 相等元素次序可能变 → 不稳定 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：2 套考过，1 分但必须记牢</h3>
  <div class="prose">
    <ul>
      <li><b>2016-17 选 8</b>：下列排序算法中（　　）是稳定的 → <b>冒泡排序、归并排序</b></li>
      <li><b>2018-19 判 10</b>：平均情况下冒泡与快排都是 $O(n^2)$（<b>错</b>，快排是 $O(n\log n)$）</li>
      <li><b>2019-20 判 10 / 2020-21 判 10</b>：排序表中可能存在关键字相同的元素（<b>对</b>）</li>
      <li><b>复习提纲点名</b>：「哪些是稳定的排序方法，哪些是不稳定的」</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：同分的人要不要保持原顺序</h3>
  <div class="analogy">
    <span class="em">🏅</span>
    <div class="tx"><b>运动会上，两个人都是 90 分。原本张三排在李四前面。</b><br>
    排完序后：<br>
    · <b>张三还在李四前面</b> → 这个排序<b>稳定</b>。<br>
    · <b>顺序反了（李四跑前面去了）</b> → <b>不稳定</b>。<br><br>
    为什么会反？因为有些排序会把远处的元素<b>一下子甩到前面来</b>（比如选择排序、快排的交换），
    甩的过程中就"跨过"了同分的元素，顺序自然变了。</div>
  </div>
  <div class="prose">
    <p><b>反过来</b>：只交换相邻元素的排序（插入、冒泡）几乎都是稳定的——<b>因为相等时不换就行</b>。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：稳定性 + 内部/外部排序</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>类别</th><th>含义</th><th>典型</th></tr></thead>
    <tbody>
      <tr><td><b>内部排序</b></td><td>数据全在内存里排</td><td>本章九种</td></tr>
      <tr><td><b>外部排序</b></td><td>数据太大，要借助外存</td><td>多路归并（不在本章大纲）</td></tr>
      <tr><td><b>稳定性</b></td><td>相等元素的相对次序不变</td><td>见下表</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">稳定性一览（必背）</div>
    <p style="margin:6px 0;font-size:14px">
    <b>稳定</b>：直接插入、折半插入、冒泡、归并、基数<br>
    <b>不稳定</b>：希尔、快速、简单选择、堆
    </p>
    <div class="note"><b>口诀：「快些选堆」不稳定</b>（快排、希尔、选择、堆）。其余全稳定——只要记住这四个例外。</div>
  </div>
  <div class="mnemonic"><b>一句话：</b>「<b>相邻交换的稳定，跨越交换的不稳定</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：判断某个排序稳不稳定</h3>
  <div class="sop">
    <div class="st"><b>想一个"有两个相等元素"的数组</b>，比如 [2a, 2b, 1]。</div>
    <div class="st"><b>按这个算法的规则手跑一遍</b>，看 2a 和 2b 的先后有没有变。</div>
    <div class="st"><b>变了 → 不稳定；没变 → 稳定。</b></div>
    <div class="st"><b>更快的判断：</b>只交换相邻元素 → 稳定；有"远距离交换/跳跃式移动" → 可能不稳定。</div>
  </div>
  <div class="prose"><p class="small muted">例：[2a, 2b, 1] 用简单选择排序：第 1 趟把 1 与 2a 交换 → [1, 2b, 2a] → <b>2a 跑到 2b 后面了，不稳定</b>。</p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：稳定性的判断思路</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">这段注释比代码重要：<b>"稳定"的关键在于比较时用不用 <code>&gt;</code> 还是 <code>&gt;=</code></b>。
  写成 <code>if (a[j] &gt; key)</code> 才会稳定；写成 <code>&gt;=</code> 就把相等的元素也往后挪了，变不稳定。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为"折半插入不稳定"。</b>
  它是<b>稳定</b>的——折半只是换了个"找位置"的方式，插入动作仍是从后往前挪、相等时不越过。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为"希尔排序是插入排序的改进，所以稳定"。</b>
  <b>不稳定</b>——它按增量跳跃式分组，会跨越元素。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把"平均复杂度"和"最坏复杂度"混了。</b>
  快排平均 $O(n\log n)$、最坏 $O(n^2)$。2018-19 判断 10 就考这个。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 下列排序中，稳定的有哪几个？冒泡、快速、希尔、归并、堆、直接插入。</summary>
    <div class="ex-body">
      <p><b>冒泡、归并、直接插入</b>（三个稳定）；快速、希尔、堆（三个不稳定）。</p>
      <p class="small muted">2016-17 单选 8 的选项就是把这些两两组合，答案选"冒泡排序，归并排序"。</p>
    </div>
  </details>
  <div class="quiz" data-q="s8-1-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>下列排序算法中，属于<b>不稳定</b>的是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>直接插入排序</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>归并排序</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>快速排序</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>冒泡排序</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>不稳定的是「快、希、选、堆」四个。其余都稳定。</div>
  </div>
</section>
`
  },

  /* ==================== 8.2 直接插入 ==================== */
  "s8-2": {
    codes: {
      c1: {
        name: "insert.c", hl: [5, 6], src: String.raw`/* 直接插入排序：把 a[i] 插入前面已排好的部分（像整理扑克牌） */
void InsertSort(int a[], int n)
{
    for (int i = 1; i < n; i++) {          /* 从第 2 个元素开始 */
        int key = a[i];                     /* ★取出当前要插的牌 */
        int j = i - 1;
        while (j >= 0 && a[j] > key) {      /* ★比 key 大的都往后挪（注意是 > 不是 >=） */
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;                     /* ★插到空位上 */
    }
}
/* 最好 O(n)（已有序，每次只比 1 次）；最坏/平均 O(n²)；空间 O(1)；稳定 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：一趟结果 + 完整程序，考了 2 次</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 综合 3（10 分）</b>：{29,18,25,47,58,10,51,12} 写直接插入第 1 趟结果</li>
      <li><b>2019-20 填 10</b>：{11,12,13,8,9,23,4,5} 第一趟插入排序结果（<b>不变</b>）</li>
      <li><b>2016-17 操作 5（10 分）</b>：写一个完整的排序程序（用插入/冒泡/选择都行）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：整理手里的扑克牌</h3>
  <div class="analogy">
    <span class="em">🃏</span>
    <div class="tx"><b>你手里已经有一叠排好的牌，现在摸到一张新的。</b><br>
    你会<b>从右往左看</b>：比它大的都往右挪一格，直到找到它该待的位置，插进去。<br><br>
    <b>第 1 趟</b>只处理前两张牌（第 1 张本来就"有序"）；第 2 趟处理前三张……<br>
    所以<b>第 1 趟之后，只有前 2 个元素是有序的，其余原封不动</b>——这就是期末"写第 1 趟结果"的答案特征。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：复杂度与"最好情况"</h3>
  <div class="formula">
    <div class="lab">直接插入的三档复杂度</div>
    <p style="margin:6px 0;font-size:14px">
    <b>最好</b> $O(n)$：原表已有序，每个元素只比较 1 次、不移动<br>
    <b>最坏</b> $O(n^2)$：原表逆序，每个元素都要比到最前面<br>
    <b>平均</b> $O(n^2)$：约 $\frac{n^2}{4}$ 次比较与移动<br>
    <b>空间</b> $O(1)$：只用一个 <code>key</code> 变量
    </p>
    <div class="note">为什么"已有序时最快"？因为 <code>while</code> 条件 <code>a[j] &gt; key</code> 第一次就不成立，直接插入。
    <b>所以 2019-20 填空 10 那道题答案是"序列不变"。</b></div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>趟数</th><th>处理范围</th><th>结果特征</th></tr></thead>
    <tbody>
      <tr><td>初始</td><td>a[0]</td><td>1 个元素天然有序</td></tr>
      <tr><td><b>第 1 趟</b></td><td>a[0..1]</td><td><b>前 2 个有序</b>，其余不变</td></tr>
      <tr><td>第 k 趟</td><td>a[0..k]</td><td>前 k+1 个有序</td></tr>
      <tr><td>第 n−1 趟</td><td>全部</td><td>排序完成</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>第 1 趟只管前两个数</b>」—— 写"一趟结果"就看前两位</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：写"第 1 趟"结果</h3>
  <div class="sop">
    <div class="st"><b>只看前 2 个数</b>（a[0]、a[1]）。</div>
    <div class="st"><b>如果 a[0] &gt; a[1]，交换它们</b>；否则不动。</div>
    <div class="st"><b>后面的数原样抄下来</b>（一个都不许动）。</div>
  </div>
  <div class="prose">
    <p><b>真题演算</b>：{29,18,25,47,58,10,51,12} 第 1 趟 → 29&gt;18 交换 → <b>{18,29,25,47,58,10,51,12}</b> ✔</p>
    <p>再看 {11,12,13,8,9,23,4,5}：11&lt;12 不换 → <b>序列不变</b> ✔（这就是 2019-20 填空 10 的答案，很多人误以为要大动）</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：插入排序的四行核心</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">两处黄色行是考点：<b><code>a[j] &gt; key</code>（不是 ≥，保证稳定性）</b> 和 <b><code>a[j+1] = key</code></b>（插到空位）。
  注意循环是<b>从后往前</b>挪，否则会覆盖。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为第 1 趟会把前 3 个排好。</b>
  第 1 趟只把<b>第 2 个元素</b>插入前 1 个里，结果只是"前 2 个有序"。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把比较写成 <code>a[j] &gt;= key</code>。</b>
  相等也往后挪 → 相同元素的相对次序变了 → <b>破坏稳定性</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为直接插入"越乱越慢、最好也是 O(n²)"。</b>
  最好情况是 $O(n)$（已有序），<b>这是它在"基本有序"数据上优于快排的原因</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ {5,2,4,6,1,3} 直接插入排序，写出前 3 趟的结果。</summary>
    <div class="ex-body">
      <p>初始：5 | 2,4,6,1,3</p>
      <p>第 1 趟：2 插入 → <b>2,5</b>,4,6,1,3</p>
      <p>第 2 趟：4 插入 → <b>2,4,5</b>,6,1,3</p>
      <p>第 3 趟：6 插入 → <b>2,4,5,6</b>,1,3</p>
    </div>
  </details>
  <div class="quiz" data-q="s8-2-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>对 {11,12,13,8,9,23,4,5} 进行第一趟直接插入排序，结果是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>{8,9,11,12,13,23,4,5}</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>{11,12,13,8,9,23,4,5}（不变）</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>{11,8,12,13,9,23,4,5}</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>{4,5,8,9,11,12,13,23}</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>第 1 趟只把第 2 个元素 12 插入前 1 个元素 11 中，12&gt;11 不移动 ⇒ <b>序列不变</b>。
    <b>2019-20 填空 10 原题。</b></div>
  </div>
</section>
`
  },

  /* ==================== 8.3 折半插入与希尔 ==================== */
  "s8-3": {
    codes: {
      c1: {
        name: "binsert.c", hl: [6, 7], src: String.raw`/* 折半插入：找位置用折半（比较次数降到 O(nlog n)），但移动次数不变 */
void BInsertSort(int a[], int n)
{
    for (int i = 1; i < n; i++) {
        int key = a[i], low = 0, high = i - 1;
        while (low <= high) {                 /* ★折半找插入位置 */
            int mid = (low + high) / 2;
            if (a[mid] > key) high = mid - 1;
            else low = mid + 1;               /* 注意：相等时往右走 → 保证稳定 */
        }
        for (int j = i - 1; j >= low; j--) a[j + 1] = a[j];  /* 移动次数不变 O(n²) */
        a[low] = key;
    }
}`
      },
      c2: {
        name: "shell.c", hl: [5, 6], src: String.raw`/* 希尔排序：按增量 d 分组做插入排序，d 逐趟缩小到 1 */
void ShellSort(int a[], int n)
{
    for (int d = n / 2; d >= 1; d = d / 2) {        /* ★增量序列：n/2, n/4, …, 1 */
        for (int i = d; i < n; i++) {
            int key = a[i], j = i - d;
            while (j >= 0 && a[j] > key) { a[j + d] = a[j]; j -= d; }  /* ★每次跨 d 步 */
            a[j + d] = key;
        }
    }
}
/* 时间约 O(n^1.3)（与增量序列有关），空间 O(1)，【不稳定】
   为什么快？让元素一次能"跨大步"靠近目标位置，减少后面的移动量 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>📌</i>考频雷达：概念 + 一趟结果，偶尔考</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 综合 3</b> 只问了直接插入/冒泡/选择/归并/基数，<b>没问希尔的第 1 趟</b>（因为希尔要指定增量，题目不好出）</li>
      <li>但选择题常考：「希尔排序属于插入类排序吗？」→ <b>属于</b>；「稳定吗？」→ <b>不稳定</b></li>
      <li>折半插入几乎不单独出题，只作为"比较次数能降低"的知识点出现</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：先粗排，再细排</h3>
  <div class="analogy">
    <span class="em">🪜</span>
    <div class="tx"><b>希尔排序的思路：先按"隔几个"分组，组内排序；然后间隔缩小，再排；最后间隔为 1。</b><br>
    例如 8 个数，第一趟取 d=4：把 (a[0],a[4])、(a[1],a[5])、(a[2],a[6])、(a[3],a[7]) 各看成一组，组内插入排序。<br>
    这样<b>大数能一下子跳到后面去</b>，不用像直接插入那样一格一格挪。最后一趟 d=1 时，表已"基本有序"，插入排序飞快。</div>
  </div>
  <div class="prose"><p>代价：<b>跳跃式移动会打乱相等元素的次序</b> → 所以希尔<b>不稳定</b>。</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：两种"插入类"的改进</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>算法</th><th>改进了什么</th><th>没改进什么</th><th>复杂度</th><th>稳定</th></tr></thead>
    <tbody>
      <tr><td><b>直接插入</b></td><td>—</td><td>—</td><td>$O(n^2)$</td><td class="badge-ok">稳定</td></tr>
      <tr><td><b>折半插入</b></td><td><b>比较次数</b>降到 $O(n\log n)$</td><td><b>移动次数</b>仍 $O(n^2)$</td><td>$O(n^2)$</td><td class="badge-ok">稳定</td></tr>
      <tr><td><b>希尔排序</b></td><td><b>移动次数</b>大幅减少（跳跃式）</td><td>牺牲了稳定性</td><td>约 $O(n^{1.3})$</td><td class="badge-no">不稳定</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">一句话总结</div>
    <p style="margin:6px 0;font-size:14px">
    <b>折半插入 = 省比较；希尔 = 省移动。</b>两者的时间复杂度都还是 $O(n^2)$ 量级（希尔更好，约 $O(n^{1.3})$）。
    </p>
    <div class="note">这是很漂亮的对照，选择题常拿来考"哪个只减少了比较次数"。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>折半省比较，希尔省移动</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：希尔第 1 趟（d = n/2）</h3>
  <div class="sop">
    <div class="st"><b>先算增量</b> d = n/2（向下取整）。</div>
    <div class="st"><b>分组：</b>下标相差 d 的分为一组（共 d 组）。</div>
    <div class="st"><b>每组内部做直接插入排序</b>（组内元素少，很快）。</div>
    <div class="st"><b>把所有组的结果按原下标填回去</b>，就是第 1 趟结果。</div>
  </div>
  <div class="prose">
    <p><b>例</b>：{29,18,25,47,58,10,51,12}，n=8，d=4。</p>
    <p>组 1：(29,58) → 不变；组 2：(18,10) → 10,18；组 3：(25,51) → 不变；组 4：(47,12) → 12,47。</p>
    <p>填回：a[0]=29, a[4]=58, a[1]=10, a[5]=18, a[2]=25, a[6]=51, a[3]=12, a[7]=47
    → <b>{29,10,25,12,58,18,51,47}</b></p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：折半插入 + 希尔</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">折半插入里 <code>else low = mid + 1</code> 是关键：<b>相等时往右走</b>，这样插入位置在后面，
  相同元素的相对次序不变 → 保持稳定。</p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">希尔就是把插入排序里的 <code>1</code> 换成 <code>d</code>。看懂这一点，两个算法就串起来了。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为折半插入的时间复杂度是 $O(n\log n)$。</b>
  它只是<b>比较次数</b>降了，<b>移动次数仍是 $O(n^2)$</b>，总复杂度还是 $O(n^2)$。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为希尔稳定。</b>
  跳跃分组会跨越元素 → <b>不稳定</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为希尔排序的复杂度是确定的 $O(n\log n)$。</b>
  它的复杂度和<b>增量序列的选取有关</b>，一般说约 $O(n^{1.3})$，优于 $O(n^2)$ 但达不到 $O(n\log n)$。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 折半插入排序相比直接插入排序，改进在哪里？</summary>
    <div class="ex-body">
      <p><b>只改进了"比较次数"</b>：从 $O(n^2)$ 降到 $O(n\log n)$。</p>
      <p><b>移动次数不变</b>（仍要整体后移插入位置之后的元素，$O(n^2)$），所以总时间复杂度仍是 $O(n^2)$。</p>
    </div>
  </details>
  <div class="quiz" data-q="s8-3-q1" data-ans="A">
    <div class="q-head"><span class="qn">1</span><span>希尔排序属于（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>插入类排序，不稳定</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>插入类排序，稳定</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>交换类排序，不稳定</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>选择类排序，稳定</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>希尔是"分组 + 组内插入"，属于插入类；但因跳跃移动而不稳定。</div>
  </div>
</section>
`
  },

  /* ==================== 8.4 冒泡 ==================== */
  "s8-4": {
    codes: {
      c1: {
        name: "bubble.c", hl: [5, 6], src: String.raw`/* 冒泡排序：每趟把最大的"沉"到末尾（也可以反过来沉最小的到前面） */
void BubbleSort(int a[], int n)
{
    for (int i = 0; i < n - 1; i++) {             /* 共 n-1 趟 */
        bool flag = false;                         /* 本趟有没有交换 */
        for (int j = 0; j < n - 1 - i; j++) {      /* ★每趟少比一个（末尾已排好） */
            if (a[j] > a[j + 1]) {                 /* ★前大则交换（> 保证稳定） */
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                flag = true;
            }
        }
        if (!flag) break;                          /* ★一趟无交换 → 已有序，提前结束 */
    }
}
/* 最好 O(n)（已有序，一趟就结束）；最坏/平均 O(n²)；空间 O(1)；稳定 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：2 套填空，考"第 1 趟"</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 填 9</b>：{2,12,16,88,5,10} 冒泡第一趟结果（<b>2,12,16,5,10,88</b>）</li>
      <li><b>2020-21 填 9</b>：{5,12,6,88,4,10} 冒泡第一趟结果（<b>5,6,12,4,10,88</b>）</li>
      <li><b>2016-17 操作 5（10 分）</b>：写完整程序（用冒泡最简单）</li>
      <li><b>2018-19 选 10</b>：由前三趟结果反推排序算法</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：大鱼沉底</h3>
  <div class="analogy">
    <span class="em">🫧</span>
    <div class="tx"><b>水里的气泡，大的先冒到顶；反过来，重的东西沉到底。</b><br>
    冒泡排序一趟做的事：<b>从头到尾两两比较，谁大谁往后走</b>。<br>
    结果：<b>最大的那个一定会被一路"推"到最后一位</b>——这就是"沉底"。<br><br>
    所以：<b>第 1 趟结束，最后一个位置一定是对的；第 2 趟结束，最后两个位置是对的</b>——每趟少比一个。</div>
  </div>
  <div class="prose"><p><b>2020-21 填空 9 的推理</b>：{5,12,6,88,4,10} → 5&lt;12 不换；12&gt;6 换 → 5,6,12；12&lt;88 不换；
  88&gt;4 换；88&gt;10 换 → <b>{5,6,12,4,10,88}</b> ✔</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：为什么最好能到 $O(n)$</h3>
  <div class="formula">
    <div class="lab">冒泡的三档复杂度</div>
    <p style="margin:6px 0;font-size:14px">
    <b>最好</b> $O(n)$：已有序，第 1 趟无交换 → <code>flag</code> 为假 → 提前结束<br>
    <b>最坏</b> $O(n^2)$：完全逆序，每趟都要交换<br>
    <b>空间</b> $O(1)$，<b>稳定</b>
    </p>
    <div class="note">若没有 <code>flag</code> 优化，最好情况也是 $O(n^2)$。<b>教材/考试默认"带 flag 的冒泡"。</b></div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>趟数</th><th>比较范围</th><th>结果特征</th></tr></thead>
    <tbody>
      <tr><td><b>第 1 趟</b></td><td>a[0..n−1] 全部</td><td><b>最大值到位（末尾）</b></td></tr>
      <tr><td>第 2 趟</td><td>a[0..n−2]</td><td>次大值到位（倒数第二）</td></tr>
      <tr><td>第 k 趟</td><td>a[0..n−k]</td><td>后 k 个已排好</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>一趟沉一个，末尾先排好</b>」—— 与选择排序"前面先排好"正好相反</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：写"第 1 趟"结果</h3>
  <div class="sop">
    <div class="st"><b>从第 1、2 个元素开始，两两比较</b>：前大则交换。</div>
    <div class="st"><b>比较对往后滑动一格</b>（第 2、3 个，第 3、4 个……）。</div>
    <div class="st"><b>走完全程</b>，最后一个位置就是最大值。</div>
    <div class="st"><b>注意：交换后是拿"新的后一个"和下一个比</b>，不是拿原来的。</div>
  </div>
  <div class="prose">
    <p><b>易错演示</b>：{2,12,16,88,5,10}</p>
    <p class="small">2&lt;12 不换；12&lt;16 不换；16&lt;88 不换；88&gt;5 换 → …,5,88；88&gt;10 换 → …,5,10,88
    ⇒ <b>{2,12,16,5,10,88}</b> ✔（2018-19 填空 9）</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：带优化的冒泡</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">三处黄色行：<b>内层少比一个</b>（<code>n-1-i</code>）、<b>用 <code>&gt;</code> 不用 <code>&gt;=</code></b>（稳定性）、
  <b>flag 提前结束</b>（把最好情况降到 $O(n)$）。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为冒泡第 1 趟排好的是"最小值"。</b>
  默认写法（从前往后、大的往后换）排好的是<b>最大值，在末尾</b>。若从后往前扫，才是最小值到位。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：内层循环写成 <code>j &lt; n-1</code>。</b>
  每趟末尾已经排好，应该 <code>j &lt; n-1-i</code>，否则多做无用比较（虽然结果对，但复杂度常数变大）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把冒泡的第 1 趟和简单选择弄混。</b>
  冒泡：<b>末尾</b>先对；选择：<b>开头</b>先对。<b>2018-19 选 10 就是靠这个反推算法的。</b></div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ {5,12,6,88,4,10} 冒泡第 1 趟结果？</summary>
    <div class="ex-body">
      <p>5&lt;12 不换；12&gt;6 换 → 5,6,12；12&lt;88 不换；88&gt;4 换；88&gt;10 换。</p>
      <p><b>{5,6,12,4,10,88}</b> ✔（2020-21 填空 9）</p>
    </div>
  </details>
  <div class="quiz" data-q="s8-4-q1" data-ans="D">
    <div class="q-head"><span class="qn">1</span><span>对 {2,12,16,88,5,10} 进行一趟冒泡排序（升序），结果是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>{2,5,10,12,16,88}</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>{2,12,16,5,88,10}</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>{5,2,12,16,10,88}</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>{2,12,16,5,10,88}</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>只有 88 一路往后换，其他不换。<b>2018-19 填空 9 原题。</b></div>
  </div>
</section>
`
  },

  /* ==================== 8.5 快排 ==================== */
  "s8-5": {
    codes: {
      c1: {
        name: "quick.c", hl: [6, 7, 12], src: String.raw`/* 快速排序：选一个枢轴，把比它小的甩左边、大的甩右边，然后递归两边 */
int Partition(int a[], int low, int high)
{
    int pivot = a[low];                    /* ★取第一个元素为枢轴，a[low] 成为"坑" */
    while (low < high) {
        while (low < high && a[high] >= pivot) high--;
        a[low] = a[high];                  /* ★右边比枢轴小的，填到左坑 */
        while (low < high && a[low] <= pivot) low++;
        a[high] = a[low];                  /* ★左边比枢轴大的，填到右坑 */
    }
    a[low] = pivot;                        /* ★枢轴归位（注意是 low 不是 high） */
    return low;
}
void QuickSort(int a[], int low, int high)
{
    if (low < high) {
        int p = Partition(a, low, high);
        QuickSort(a, low, p - 1);          /* 递归左边 */
        QuickSort(a, p + 1, high);         /* 递归右边 */
    }
}
/* 平均 O(nlogn)，最坏 O(n²)（已有序或逆序时），空间 O(logn)（递归栈），不稳定 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：选择题 + 一趟结果，408 必考</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 判 10</b>：平均情况下冒泡与快排都是 $O(n^2)$（<b>错</b>，快排平均是 $O(n\log n)$）</li>
      <li><b>复习提纲点名</b>：「快速排序」+「哪些是稳定的」</li>
      <li>2019-20 综合 3 的五种排序里<b>没有快排</b>（因为"一趟结果"取决于枢轴取法，题目不好判分）</li>
      <li>但**选择题必考"最坏情况"**：快排什么时候退化成 $O(n^2)$</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：按身高站队，先挑一个"基准"</h3>
  <div class="analogy">
    <span class="em">🧍</span>
    <div class="tx"><b>随便找一个人当基准（比如第一个）。</b><br>
    比他矮的<b>全站到左边</b>，比他高的<b>全站到右边</b>——他自己就"到位"了，因为左边都比他矮、右边都比他高。<br>
    然后对左边那群人、右边那群人<b>各重复一次</b>。<br><br>
    每做一次，<b>至少有一个人（基准）永久到位</b>。做 n 次就全排好了。<br>
    为什么快？因为每次划分能<b>把问题砍成两半</b>——这正是"分治"。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三档复杂度 + 一个"最坏陷阱"</h3>
  <div class="formula">
    <div class="lab">快排的复杂度（最爱考）</div>
    <p style="margin:6px 0;font-size:14px">
    <b>平均</b> $O(n\log n)$　　<b>最好</b> $O(n\log n)$　　<b>最坏</b> $O(n^2)$<br>
    <b>空间</b> $O(\log n)$（递归栈）；最坏 $O(n)$　　<b>不稳定</b>
    </p>
    <div class="note"><b>什么时候最坏？当数组"已经有序"或"完全逆序"时</b>——因为每次划分都只能分出一个元素，
    退化成 $O(n^2)$。<b>这和直觉相反：越乱越快，越有序越慢。</b></div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>问题</th><th>答案</th></tr></thead>
    <tbody>
      <tr><td>快排第 1 趟后，枢轴在哪</td><td>在它<b>最终该在的位置</b>，左边全 ≤ 它、右边全 ≥ 它</td></tr>
      <tr><td>其余元素顺序确定吗</td><td><b>不确定</b>（取决于划分过程），只保证"左右分区正确"</td></tr>
      <tr><td>为什么不稳定</td><td>划分时会把远处的元素<b>甩到另一边</b>，跨越了相等元素</td></tr>
      <tr><td>空间为什么是 $O(\log n)$</td><td>递归深度平均 $\log n$；最坏退化成 $n$</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>越乱越快，越有序越慢；枢轴一趟到位，左右各自递归</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：挖坑法做一次划分（最稳）</h3>
  <div class="sop">
    <div class="st"><b>取第一个元素为枢轴 pivot</b>，它的位置成为"坑"（low）。</div>
    <div class="st"><b>从右往左找比 pivot 小的</b>，填到左坑；它的位置变成新坑（high）。</div>
    <div class="st"><b>从左往右找比 pivot 大的</b>，填到右坑；它的位置变成新坑（low）。</div>
    <div class="st"><b>重复直到 low == high</b>，把 pivot 放进这个位置 —— <b>一次划分完成</b>。</div>
  </div>
  <div class="prose">
    <p><b>真题数据演算</b>：{29,18,25,47,58,10,51,12}，pivot=29（a[0]）。</p>
    <p class="small">右边找 &lt;29：12 → a[0]=12（坑到 7）；左边找 &gt;29：47 → a[7]=47（坑到 3）；<br>
    右边找 &lt;29：10 → a[3]=10（坑到 5）；左边找 &gt;29：58 → a[5]=58（坑到 4）；<br>
    low=high=4 → a[4]=29。</p>
    <p>结果：<b>{12,18,25,10,29,58,51,47}</b> —— 29 左边全 ≤29、右边全 ≥29 ✔</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：Partition 的挖坑法</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">三处黄色行：<b>取枢轴</b>、<b>右填左坑</b>、<b>左填右坑</b>、<b>枢轴归位</b>。
  <code>a[low] = pivot</code> 这一句千万别写成 <code>a[high] = pivot</code>（循环结束时两者相等，但写成 high 会让阅卷看不懂）。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为快排"最坏也是 $O(n\log n)$"。</b>
  最坏是 $O(n^2)$——当数组已有序时，每次只分出一个元素。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为快排第 1 趟后"整个数组有序了"。</b>
  只有<b>枢轴一个元素</b>到位，其余只是"分到左右两边"。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把快排的稳定性记成"稳定"。</b>
  <b>不稳定</b>（划分时远距离交换）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：写第 1 趟结果时把两边元素也排好序了。</b>
  两边元素的内部顺序<b>不需要有序</b>，只需满足"左小右大"。写出完全有序的答案反而是错的。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 对 {49,38,65,97,76,13,27} 以第一个元素为枢轴做一次划分。</summary>
    <div class="ex-body">
      <p>pivot=49；右边找 &lt;49：27 → a[0]=27；左边找 &gt;49：65 → a[6]=65；</p>
      <p>右边找 &lt;49：13 → a[2]=13；左边找 &gt;49：97 → a[5]=97；</p>
      <p>右边找 &lt;49：76 不行，到 27 位置已空…（继续）→ low/high 相遇在 3，a[3]=49。</p>
      <p><b>结果：{27,38,13,49,76,97,65}</b>（这是教材的原例，注意左右两边内部并未排序）</p>
    </div>
  </details>
  <div class="quiz" data-q="s8-5-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>快速排序在下列哪种情况下最坏，时间复杂度为 $O(n^2)$？（　　）</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>待排序数据完全随机</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>待排序数据元素个数很少</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>待排序数据已基本有序或完全逆序</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>待排序数据元素都相同</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>已有序时每次划分只能分出一个元素，递归深度变成 $n$，退化成 $O(n^2)$。<b>这是快排最反直觉的一点。</b></div>
  </div>
</section>
`
  },

  /* ==================== 8.6 简单选择 ==================== */
  "s8-6": {
    codes: {
      c1: {
        name: "select.c", hl: [5, 6, 9], src: String.raw`/* 简单选择排序：每趟在未排序部分找最小的，换到前面 */
void SelectSort(int a[], int n)
{
    for (int i = 0; i < n - 1; i++) {
        int min = i;                          /* ★假设 i 最小 */
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[min]) min = j;       /* ★找真正的最小值下标 */
        if (min != i) {                       /* ★只在这一趟换一次 */
            int t = a[i]; a[i] = a[min]; a[min] = t;
        }
    }
}
/* 时间恒为 O(n²)（最好=最坏）；空间 O(1)；不稳定
   ★特点：交换次数最少（最多 n-1 次）—— 当"移动元素"比"比较"贵时有用 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：一趟结果 + 交换次数</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 综合 3（10 分）</b>：{29,18,25,47,58,10,51,12} 简单选择第 1 趟（<b>{10,18,25,47,58,29,51,12}</b>）</li>
      <li><b>复习提纲点名</b>：「直接选择排序」+ 稳定性</li>
      <li>小考点：<b>交换次数最少</b>的排序是简单选择（≤ n−1 次）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：每次挑最小的放最前面</h3>
  <div class="analogy">
    <span class="em">🥇</span>
    <div class="tx"><b>一排人按身高站好。做法：</b><br>
    ① 从所有人里找出最矮的，和他换到第 1 位；<br>
    ② 从剩下的里找最矮的，换到第 2 位；<br>
    ……<br><br>
    <b>与冒泡的区别：</b>冒泡是"相邻两人不断换"，选择是"<b>每趟只换一次</b>"。
    所以选择排序<b>交换次数最少</b>，但<b>比较次数一样多</b>（都是 $O(n^2)$）。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三个"最"</h3>
  <div class="formula">
    <div class="lab">简单选择的复杂度（注意"三档相同"）</div>
    $$T_{\text{最好}}=T_{\text{最坏}}=T_{\text{平均}}=O(n^2)\qquad \text{交换次数}\le n-1$$
    <div class="note">为什么三档相同？因为<b>不管数据什么样，都要把未排序部分完整扫一遍找最小值</b>，比较次数恒为 $\frac{n(n-1)}{2}$。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>排序</th><th>最好</th><th>最坏</th><th>交换次数</th></tr></thead>
    <tbody>
      <tr><td>冒泡</td><td>$O(n)$</td><td>$O(n^2)$</td><td>最多 $O(n^2)$</td></tr>
      <tr><td><b>简单选择</b></td><td>$O(n^2)$</td><td>$O(n^2)$</td><td class="c"><b>≤ n−1（最少）</b></td></tr>
      <tr><td>直接插入</td><td>$O(n)$</td><td>$O(n^2)$</td><td>最多 $O(n^2)$</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>选择排序：比较不省、交换最省</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：写"第 1 趟"</h3>
  <div class="sop">
    <div class="st"><b>在整个数组里找最小值</b>，记住它的下标。</div>
    <div class="st"><b>把它和第 1 个元素交换</b>（如果它本来就在第 1 位，则不动）。</div>
    <div class="st"><b>其余元素保持原顺序</b>（注意：交换会打乱被换走那个元素的位置）。</div>
  </div>
  <div class="prose">
    <p><b>真题演算</b>：{29,18,25,47,58,10,51,12}，最小值是 10（在下标 5）→ 与 a[0]=29 交换。</p>
    <p>结果 <b>{10,18,25,47,58,29,51,12}</b> ✔ 注意 29 被换到了原来 10 的位置（下标 5）。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：先找最小值下标，再换一次</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">关键在 <code>if (min != i)</code>：<b>只有当最小值不在当前位置时才交换</b>，
  这就是"交换次数最少"的来源（最多 n−1 次）。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为简单选择"数据有序时更快"。</b>
  <b>三档都是 $O(n^2)$</b>，数据状态完全不影响比较次数。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：把简单选择和冒泡的第 1 趟搞混。</b>
  冒泡：<b>末尾</b>先对；选择：<b>开头</b>先对（最小值到第 1 位）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为选择排序稳定。</b>
  交换是"远距离"的，会把相等元素跨过去 → <b>不稳定</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ {5,8,1,3,9} 简单选择排序前两趟结果？</summary>
    <div class="ex-body">
      <p>第 1 趟：最小值 1（下标 2）与 5 交换 → <b>{1,8,5,3,9}</b></p>
      <p>第 2 趟：剩余 {8,5,3,9} 中最小 3（下标 3）与 8 交换 → <b>{1,3,5,8,9}</b></p>
    </div>
  </details>
  <div class="quiz" data-q="s8-6-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>对 {29,18,25,47,58,10,51,12} 进行简单选择排序，第一趟的结果是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>{18,29,25,47,58,10,51,12}</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>{18,25,29,47,10,51,12,58}</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>{10,18,25,47,58,29,51,12}</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>{12,18,25,47,58,10,51,29}</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>最小值 10 与首元素 29 交换，29 落到 10 原来的位置（下标 5）。A 是直接插入，B 是冒泡，D 是快排。<b>2019-20 综合 3 原题。</b></div>
  </div>
</section>
`
  },

  /* ==================== 8.7 堆排序 ==================== */
  "s8-7": {
    codes: {
      c1: {
        name: "heap.c", hl: [4, 5, 10], src: String.raw`/* 大根堆：每个结点的值都 >= 它的孩子；用数组存（下标从 1 开始） */
void Sift(int a[], int k, int n)     /* 把 k 号结点向下"筛"到合适位置 */
{
    int i = k, j = 2 * i, t = a[i];
    while (j <= n) {
        if (j < n && a[j] < a[j + 1]) j++;      /* ★取较大的那个孩子 */
        if (t >= a[j]) break;                    /* 父已不小于孩子，停止 */
        a[i] = a[j];  i = j;  j = 2 * i;         /* 孩子上移，继续往下比 */
    }
    a[i] = t;
}

void HeapSort(int a[], int n)
{
    for (int k = n / 2; k >= 1; k--) Sift(a, k, n);   /* ★初建堆：从 ⌊n/2⌋ 往前 */
    for (int i = n; i > 1; i--) {
        int t = a[1]; a[1] = a[i]; a[i] = t;          /* ★堆顶（最大）换到末尾 */
        Sift(a, 1, i - 1);                            /* ★剩下的重新调整 */
    }
}
/* 建堆 O(n)，总 O(nlogn)，空间 O(1)，不稳定 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：选择题考"建堆"，大题偶尔考一趟</h3>
  <div class="prose">
    <ul>
      <li>2019-20 综合 3 的五种排序里<b>没有堆排序</b>（因为要写"堆的调整过程"，题目太长）</li>
      <li>但选择题常考：<b>初建堆从哪个结点开始</b>（答案 ⌊n/2⌋）、<b>建堆的时间复杂度</b>（答案 $O(n)$）</li>
      <li><b>复习提纲点名</b>：「堆排序建堆与调整过程」</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：完全二叉树 + "爸爸永远比孩子大"</h3>
  <div class="analogy">
    <span class="em">🏔</span>
    <div class="tx"><b>大根堆就是一棵"上大下小"的完全二叉树：任何一个结点都不小于它的孩子。</b><br>
    所以<b>堆顶（根）一定是全场最大的</b>。<br><br>
    堆排序就两步：<br>
    ① <b>建堆</b>：把乱序数组调成大根堆（从最后一个"有孩子的结点"往前逐个调整）。<br>
    ② <b>反复取最大值</b>：把堆顶和末尾交换（最大值就到位了），然后堆的规模减 1，重新调整堆顶。</div>
  </div>
  <div class="prose">
    <p><b>为什么从 ⌊n/2⌋ 开始建堆？</b>因为编号 &gt; ⌊n/2⌋ 的结点<b>都是叶子</b>（没有孩子，天然是合法的堆），
    不需要调整。这和第 5.3 节"判叶子"是同一个知识。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：建堆 + 调整 + 复杂度</h3>
  <div class="formula">
    <div class="lab">两个关键数字</div>
    $$\text{初建堆起点}= \Big\lfloor \frac{n}{2}\Big\rfloor\qquad \text{建堆时间}=O(n)\ (\text{不是}\ O(n\log n))$$
    <div class="note">建堆虽然看起来是"$\frac{n}{2}$ 个结点各往下筛 $\log n$ 层"，但<b>大部分结点在底层、筛的层数很少</b>，
    求和后是 $O(n)$。这个结论常考。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>阶段</th><th>做什么</th><th>复杂度</th></tr></thead>
    <tbody>
      <tr><td><b>初建堆</b></td><td>从 ⌊n/2⌋ 到 1，逐个向下筛选</td><td class="c">$O(n)$</td></tr>
      <tr><td><b>排序</b></td><td>n−1 次"堆顶↔末尾" + 调整</td><td class="c">$O(n\log n)$</td></tr>
      <tr><td><b>总计</b></td><td>—</td><td class="c">$O(n\log n)$，空间 $O(1)$</td></tr>
    </tbody>
  </table></div>
  <div class="prose">
    <p><b>第 1 趟的结果长什么样？</b>先建堆（整个数组变成大根堆），然后<b>堆顶与末尾交换</b>——所以第 1 趟结束后，
    <b>最大值在最后一位</b>，前面 n−1 个是"去掉最大值后重新调整的堆"。</p>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>建堆从 n/2 开始，建堆 O(n)；堆顶换末尾，一趟定一个</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：建堆 + 第一趟</h3>
  <div class="sop">
    <div class="st"><b>把数组画成完全二叉树</b>（按编号 1..n 逐层填）。</div>
    <div class="st"><b>从 ⌊n/2⌋ 号结点开始往前</b>，每个结点与"较大的孩子"比较，小就换下去（继续往下比）。</div>
    <div class="st"><b>做完 1 号结点</b>，堆就建好了（此时 a[1] 是最大值）。</div>
    <div class="st"><b>第一趟：a[1] ↔ a[n]</b>，然后对前 n−1 个重新筛选堆顶。</div>
  </div>
  <div class="prose">
    <p><b>真题数据演算</b>：{29,18,25,47,58,10,51,12}，n=8，从 k=4 开始。</p>
    <p class="small">（按编号 1..8：a1=29, a2=18, a3=25, a4=47, a5=58, a6=10, a7=51, a8=12）<br>
    k=4（47）：只有孩子 a8=12 → 47&gt;12，不动<br>
    k=3（25）：孩子 a6=10、a7=51 → 取大的 51 → 25&lt;51，换 → 29,18,<b>51</b>,47,58,10,<b>25</b>,12<br>
    k=2（18）：孩子 a4=47、a5=58 → 取大的 58 → 18&lt;58，换 → 29,<b>58</b>,51,47,<b>18</b>,10,25,12<br>
    k=1（29）：孩子 58、51 → 取大的 58 → 换 → <b>58</b>,<b>29</b>,51,47,18,10,25,12；29 落到 2 号，孩子 47、18 → 取大的 47 → 再换 → 58,<b>47</b>,51,<b>29</b>,18,10,25,12；29 落到 4 号，只有孩子 12 → 29&gt;12，停</p>
    <p><b>建堆结果</b>：{58, 47, 51, 29, 18, 10, 25, 12}</p>
    <p><b>第一趟</b>：堆顶 58 ↔ 末尾 12 → {12,47,51,29,18,10,25,58}，再对前 7 个调整堆顶：
    12 与孩子 47、51 比 → 51 大 → 换 → {51,47,12,29,18,10,25,58}；12 落到 3 号，孩子 10、25 → 25 大 → 换 → <b>{51, 47, 25, 29, 18, 10, 12, 58}</b>。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：Sift 筛选 + HeapSort</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">三处黄色行：<b>取较大孩子</b>、<b>从 n/2 开始建堆</b>、<b>堆顶换末尾</b>。
  <code>if (j &lt; n &amp;&amp; a[j] &lt; a[j+1]) j++;</code> 这一句是"两个孩子取大的"——写成取小的就变成小根堆了。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：初建堆从 n 开始。</b>
  必须从 <b>⌊n/2⌋</b>（最后一个非叶结点）开始，因为后面的都是叶子，不用调整。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为建堆是 $O(n\log n)$。</b>
  建堆是 <b>$O(n)$</b>；总排序才是 $O(n\log n)$。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为堆排序空间是 $O(\log n)$。</b>
  堆排序是<b>原地</b>的，空间 $O(1)$；$O(\log n)$ 是快排。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：以为堆排序稳定。</b>
  <b>不稳定</b>——堆顶与末尾的远距离交换会打乱相等元素。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ {3,1,4,1,5,9,2,6} 建成大根堆后的结果？</summary>
    <div class="ex-body">
      <p>n=8，按编号：a1=3, a2=1, a3=4, a4=1, a5=5, a6=9, a7=2, a8=6。从 k=4 开始：</p>
      <p>k=4（a4=1）：孩子 a8=6 → 1&lt;6，换 → {3,1,4,<b>6</b>,5,9,2,<b>1</b>}</p>
      <p>k=3（a3=4）：孩子 a6=9、a7=2 → 取 9 → 换 → {3,1,<b>9</b>,6,5,<b>4</b>,2,1}</p>
      <p>k=2（a2=1）：孩子 a4=6、a5=5 → 取 6 → 换 → {3,<b>6</b>,9,<b>1</b>,5,4,2,1}；1 落到 4 号，孩子 a8=1 → 1≥1，停</p>
      <p>k=1（a1=3）：孩子 a2=6、a3=9 → 取 9 → 换 → {<b>9</b>,6,<b>3</b>,1,5,4,2,1}；3 落到 3 号，孩子 a6=4、a7=2 → 取 4 → 换 → {9,6,<b>4</b>,1,5,<b>3</b>,2,1}</p>
      <p><b>结果：{9, 6, 4, 1, 5, 3, 2, 1}</b></p>
    </div>
  </details>
  <div class="quiz" data-q="s8-7-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>对 n 个元素的序列进行堆排序，初始建堆时，应从第（　　）个元素开始向下筛选。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>n</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>⌊n/2⌋</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>1</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>n−1</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>⌊n/2⌋ 之后都是叶子结点，天然满足堆的性质，不需要调整；从 ⌊n/2⌋ 往前才是"有孩子的结点"。</div>
  </div>
</section>
`
  },

  /* ==================== 8.8 归并 ==================== */
  "s8-8": {
    codes: {
      c1: {
        name: "merge_sort.c", hl: [6, 7], src: String.raw`/* 二路归并：把两个有序表合并成一个有序表 */
void Merge(int a[], int low, int mid, int high, int tmp[])
{
    int i = low, j = mid + 1, k = 0;
    while (i <= mid && j <= high) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];   /* ★相等时先取左边 → 保证稳定 */
        else              tmp[k++] = a[j++];
    }
    while (i <= mid)  tmp[k++] = a[i++];       /* 剩下的一股脑接上 */
    while (j <= high) tmp[k++] = a[j++];
    for (i = 0; i < k; i++) a[low + i] = tmp[i];  /* 拷回原数组 */
}

void MergeSort(int a[], int low, int high, int tmp[])
{
    if (low >= high) return;                    /* 出口：只剩 1 个元素 */
    int mid = (low + high) / 2;
    MergeSort(a, low, mid, tmp);                /* 左边归并 */
    MergeSort(a, mid + 1, high, tmp);           /* 右边归并 */
    Merge(a, low, mid, high, tmp);              /* 合并 */
}
/* 时间恒为 O(nlogn)（最好=最坏）；空间 O(n)（辅助数组）；稳定 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：一趟结果 + 复杂度（唯一 $O(n)$ 空间的）</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 综合 3（10 分）</b>：{29,18,25,47,58,10,51,12} 归并第 1 趟（<b>{18,29,25,47,10,58,12,51}</b>）</li>
      <li><b>选择题常考</b>：唯一"最好=最坏=$O(n\log n)$ 且稳定"的排序；空间 $O(n)$</li>
      <li><b>复习提纲点名</b>：「二路归并排序」+ 稳定性</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：两摞已经排好的牌，合成一摞</h3>
  <div class="analogy">
    <span class="em">🂠</span>
    <div class="tx"><b>左手一摞排好的牌、右手一摞排好的牌，怎么合成一摞？</b><br>
    看两张最上面的，<b>谁小就先放</b>，然后继续比下两张……直到一摞拿完，把另一摞剩下的全放上去。<br><br>
    <b>归并排序 = 先"分"再"合"</b>：把数组不断二分到只剩 1 个元素（天然有序），再两两合并回去。<br>
    <b>第 1 趟</b>合并的是"相邻两个元素"→ 所以结果是<b>每 2 个一组有序</b>。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：为什么它是"最稳"的排序</h3>
  <div class="formula">
    <div class="lab">归并排序的复杂度</div>
    $$T(n)=2T(n/2)+O(n)\ \Longrightarrow\ T(n)=O(n\log n)\quad(\text{最好}=\text{最坏}=\text{平均})$$
    <div class="note"><b>它是唯一"三档都是 $O(n\log n)$ 且稳定"的排序</b>。代价是空间 $O(n)$——要用一个和原数组等长的辅助数组。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>趟数</th><th>每组长度</th><th>结果特征</th></tr></thead>
    <tbody>
      <tr><td><b>第 1 趟</b></td><td>2</td><td><b>每 2 个一组有序</b></td></tr>
      <tr><td>第 2 趟</td><td>4</td><td>每 4 个一组有序</td></tr>
      <tr><td>第 k 趟</td><td>$2^k$</td><td>每 $2^k$ 个一组有序</td></tr>
      <tr><td>共需</td><td>—</td><td>$\lceil\log_2 n\rceil$ 趟</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>归并第 1 趟：两两成对有序</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：写"第 1 趟"结果</h3>
  <div class="sop">
    <div class="st"><b>把数组两两分组</b>：(a[0],a[1])、(a[2],a[3])……</div>
    <div class="st"><b>每组内部排序</b>（就两个数，小的在前）。</div>
    <div class="st"><b>按原顺序写回</b>，得到"每 2 个一组有序"的结果。</div>
  </div>
  <div class="prose">
    <p><b>真题演算</b>：{29,18,25,47,58,10,51,12}</p>
    <p class="small">(29,18)→18,29；(25,47)→25,47；(58,10)→10,58；(51,12)→12,51</p>
    <p>结果 <b>{18,29,25,47,10,58,12,51}</b> ✔（2019-20 综合 3 的官方答案之一）</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：合并 + 递归</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">注意 <code>a[i] &lt;= a[j]</code> 里的 <b>等号</b>——相等时优先取左边，这才保证稳定。
  这一行是归并排序稳定性的唯一来源。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为归并排序空间是 $O(1)$。</b>
  需要 $O(n)$ 辅助数组——<b>这是八大排序里唯一空间 $O(n)$ 的</b>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：第 1 趟写成"整个数组分成两半各自有序"。</b>
  第 1 趟是<b>两两一组</b>（每组 2 个），不是分成两大半。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把归并和快排的"分"混了。</b>
  快排是<b>按枢轴分</b>（分完就有序了一部分）；归并是<b>按位置对半分</b>（分的时候完全不管大小）。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 对 8 个元素归并排序，需要几趟？第 2 趟后每组多长？</summary>
    <div class="ex-body">
      <p>$\lceil\log_2 8\rceil=$ <b>3</b> 趟。第 1 趟每组 2 个、第 2 趟每组 4 个、第 3 趟 8 个（完成）。</p>
    </div>
  </details>
  <div class="quiz" data-q="s8-8-q1" data-ans="D">
    <div class="q-head"><span class="qn">1</span><span>对 n 个元素进行二路归并排序，其空间复杂度为（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>$O(1)$</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>$O(\log n)$</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>$O(n\log n)$</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>$O(n)$</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>需要一个与原数组等长的辅助数组暂存合并结果 ⇒ $O(n)$。<b>八大排序里唯一空间为 $O(n)$ 的（基数排序算 $O(n+r)$）。</b></div>
  </div>
</section>
`
  },

  /* ==================== 8.9 基数排序 ==================== */
  "s8-9": {
    codes: {
      c1: {
        name: "radix.c", hl: [5, 6], src: String.raw`/* 基数排序：不比较关键字大小，而是"按位分配 + 收集" */
/* 以十进制为例：先按个位分配到 10 个桶，按顺序收集；
   再按十位分配收集；再百位……直到最高位 */

void RadixSort(int a[], int n, int d)   /* d = 最大数的位数 */
{
    int bucket[10][100], cnt[10];
    int radix = 1;
    for (int k = 0; k < d; k++) {              /* ★共 d 趟（d = 位数） */
        for (int i = 0; i < 10; i++) cnt[i] = 0;
        for (int i = 0; i < n; i++) {
            int digit = (a[i] / radix) % 10;   /* ★取出当前位 */
            bucket[digit][cnt[digit]++] = a[i];/* 放进对应的桶 */
        }
        int idx = 0;
        for (int i = 0; i < 10; i++)           /* ★按桶顺序收集（保证稳定） */
            for (int j = 0; j < cnt[i]; j++) a[idx++] = bucket[i][j];
        radix *= 10;
    }
}
/* 时间 O(d(n+r))（r 是基数，十进制 r=10）；空间 O(n+r)；【稳定】 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>📌</i>考频雷达：2019-20 综合题问过一次</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 综合 3（10 分）</b>：五种排序各写一趟结果，<b>其中就包括基数排序</b></li>
      <li>选择题常考：基数排序<b>不是比较排序</b>、<b>稳定</b>、时间 $O(d(n+r))$</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：先按个位分堆，再按十位分堆</h3>
  <div class="analogy">
    <span class="em">🗂</span>
    <div class="tx"><b>一叠扑克牌要按点数排，但你只看最后一位数字。</b><br>
    第 1 轮：按<b>个位</b>分成 10 堆（0~9），按堆号顺序收起来；<br>
    第 2 轮：按<b>十位</b>再分成 10 堆，再收起来；<br>
    ……直到最高位。<br><br>
    神奇的地方：<b>最后一轮收完，整个数组就有序了</b>。因为"高位优先"最终决定大小，
    而每一轮都是<b>稳定</b>的，所以低位的信息被保留下来了。</div>
  </div>
  <div class="prose"><p><b>为什么必须稳定？</b>若第 2 轮不稳定，第 1 轮按个位排好的次序就被打乱，结果就错了。
  <b>所以"基数排序是稳定的"不是巧合，是必要条件。</b></p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：复杂度里的三个字母</h3>
  <div class="formula">
    <div class="lab">基数排序的复杂度</div>
    $$T=O\big(d(n+r)\big),\qquad S=O(n+r)$$
    <p style="margin:6px 0;font-size:13.6px">
    $d$ = 关键字的<b>位数</b>（如三位数 d=3）<br>
    $r$ = <b>基数</b>（十进制 r=10，二进制 r=2）<br>
    $n$ = 元素个数
    </p>
    <div class="note"><b>它不用比较！</b>所以不受"比较排序下界 $O(n\log n)$"的限制——当 $d$ 很小、$n$ 很大时，可以比快排更快。</div>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>特点</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>是否比较排序</td><td><b>不是</b>（按位分配，不比较大小）</td></tr>
      <tr><td>稳定性</td><td><b>必须稳定</b>，否则结果错</td></tr>
      <tr><td>空间</td><td>$O(n+r)$（桶）</td></tr>
      <tr><td>适用</td><td>关键字位数少、取值范围小（如学号、身份证号）</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>按位分配收集，从低位到高位；稳定是前提</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：写"第 1 趟"结果</h3>
  <div class="sop">
    <div class="st"><b>看每个数的个位</b>（不是最高位！基数排序从低位开始）。</div>
    <div class="st"><b>按个位 0~9 分组</b>，同组内保持原相对次序（稳定）。</div>
    <div class="st"><b>按 0→9 的顺序把各组接起来</b>，就是第 1 趟结果。</div>
  </div>
  <div class="prose">
    <p><b>真题演算</b>：{29,18,25,47,58,10,51,12}</p>
    <p class="small">个位：29→9、18→8、25→5、47→7、58→8、10→0、51→1、12→2</p>
    <p>按 0~9 收集：0:10；1:51；2:12；5:25；7:47；8:<b>18,58</b>（保持原序）；9:29</p>
    <p>结果 <b>{10,51,12,25,47,18,58,29}</b> ✔（2019-20 官方答案之一）</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：分配 + 收集</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">两处黄色行：<b>取当前位</b>（<code>(a[i]/radix)%10</code>）、<b>按桶顺序收集</b>。
  收集时的双重循环顺序（先桶号、再桶内）就是"稳定性"的实现。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：以为基数排序从最高位开始。</b>
  从<b>最低位</b>（个位）开始。从高位开始的是另一种变体（MSD），教材讲的是 LSD。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为基数排序也是比较排序，复杂度受 $O(n\log n)$ 下界约束。</b>
  它<b>不比较</b>，所以可以突破这个下界。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：忘写"稳定"。</b>
  基数排序<b>必须稳定</b>才能正确工作，所以它一定是稳定的排序。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ {53,3,542,748,14,214} 基数排序第 1 趟结果？</summary>
    <div class="ex-body">
      <p>个位：53→3、3→3、542→2、748→8、14→4、214→4</p>
      <p>按 0~9 收集：2:542；3:<b>53,3</b>；4:<b>14,214</b>；8:748</p>
      <p><b>{542, 53, 3, 14, 214, 748}</b>（教材原例）</p>
    </div>
  </details>
  <div class="quiz" data-q="s8-9-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>基数排序的第一趟是按关键字的（　　）进行分配的。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>最高位</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>最低位</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>平均值</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>任意一位</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>从最低位（个位）开始，逐轮向高位推进，每轮都稳定收集，最终得到有序序列。</div>
  </div>
</section>
`
  },

  /* ==================== 8.10 总表 ==================== */
  "s8-10": {
    codes: {
      c1: {
        name: "summary.c", hl: [3, 5], src: String.raw`/* 八大排序速查（背诵版）：时间 / 空间 / 稳定 / 一趟特征 */

/* 算法        平均        最好        最坏        空间      稳定  第 1 趟后 */
/* 直接插入    O(n²)      O(n)       O(n²)      O(1)      ✔    前 2 个有序 */
/* 折半插入    O(n²)      O(nlogn)比  O(n²)      O(1)      ✔    同上 */
/* 希尔        O(n^1.3)   O(n)       O(n²)      O(1)      ✘    按增量 d 分组有序 */
/* 冒泡        O(n²)      O(n)       O(n²)      O(1)      ✔    最大值到末尾 */
/* 快速        O(nlogn)   O(nlogn)   O(n²)      O(logn)   ✘    枢轴到位、左小右大 */
/* 简单选择    O(n²)      O(n²)      O(n²)      O(1)      ✘    最小值到开头 */
/* 堆          O(nlogn)   O(nlogn)   O(nlogn)   O(1)      ✘    最大值到末尾 */
/* 归并        O(nlogn)   O(nlogn)   O(nlogn)   O(n)      ✔    每 2 个一组有序 */
/* 基数        O(d(n+r))  同左        同左        O(n+r)    ✔    按个位有序 */

/* 三句总结：
   ① 唯一"三档都是 nlogn 且稳定"的是【归并】
   ② 唯一"空间 O(n)"的是【归并】（基数另算）
   ③ 交换次数最少的是【简单选择】（≤ n-1 次） */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：所有排序题的"答案库"</h3>
  <div class="prose">
    <p>这一节没有新知识，就是把前九节**压成一张表**。期末凡是"比较各排序算法"的选择/判断题，答案全在这张表里。</p>
    <p class="small muted">建议：考前把这张表<b>默写一遍</b>（9 行 × 4 列），比翻 200 页 PPT 快。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>记法：不要死记，用"三个特征"归类</h3>
  <div class="analogy">
    <span class="em">🧩</span>
    <div class="tx"><b>① 只交换相邻元素的</b>（插入、冒泡）→ 稳定，最好 $O(n)$<br>
    <b>② 会做"远距离交换/跳跃"的</b>（选择、快排、希尔、堆）→ 不稳定<br>
    <b>③ 分治的</b>（归并、快排）→ $O(n\log n)$，但归并要额外空间、快排靠递归栈<br>
    <b>④ 不比较的</b>（基数）→ 复杂度里出现 $d$ 和 $r$<br><br>
    按这四条去归类，表格就能自己"推"出来，不用背。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：总表（必背）</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>算法</th><th class="c">平均</th><th class="c">最好</th><th class="c">最坏</th><th class="c">空间</th><th class="c">稳定</th><th>第 1 趟后</th></tr></thead>
    <tbody>
      <tr><td><b>直接插入</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td><td class="c badge-ok">✔</td><td>前 2 个有序</td></tr>
      <tr><td><b>折半插入</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n\log n)$比较</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td><td class="c badge-ok">✔</td><td>前 2 个有序</td></tr>
      <tr><td><b>希尔</b></td><td class="c">$O(n^{1.3})$</td><td class="c">$O(n)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td><td class="c badge-no">✘</td><td>按 d 分组有序</td></tr>
      <tr><td><b>冒泡</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td><td class="c badge-ok">✔</td><td><b>最大值到末尾</b></td></tr>
      <tr><td><b>快速</b></td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n^2)$</td><td class="c">$O(\log n)$</td><td class="c badge-no">✘</td><td><b>枢轴到位</b></td></tr>
      <tr><td><b>简单选择</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n^2)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td><td class="c badge-no">✘</td><td><b>最小值到开头</b></td></tr>
      <tr><td><b>堆</b></td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(1)$</td><td class="c badge-no">✘</td><td>最大值到末尾</td></tr>
      <tr><td><b>归并</b></td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n)$</td><td class="c badge-ok">✔</td><td>每 2 个一组有序</td></tr>
      <tr><td><b>基数</b></td><td class="c">$O(d(n+r))$</td><td class="c">同左</td><td class="c">同左</td><td class="c">$O(n+r)$</td><td class="c badge-ok">✔</td><td>按个位有序</td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>三句总结：</b>① 唯一"三档 nlogn 且稳定"= <b>归并</b>　② 唯一空间 $O(n)$ = <b>归并</b>　③ 交换最少 = <b>简单选择</b></div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：怎么"选"排序算法（简答题）</h3>
  <div class="sop">
    <div class="st"><b>n 很小</b>（如 n&lt;50）：直接插入或简单选择（代码简单，常数小）。</div>
    <div class="st"><b>基本有序</b>：直接插入或冒泡（能到 $O(n)$）。</div>
    <div class="st"><b>n 很大且要稳定</b>：归并（代价是 $O(n)$ 空间）。</div>
    <div class="st"><b>n 很大且不在乎稳定</b>：快排（平均最快）或堆排（最坏也有保证、空间 $O(1)$）。</div>
    <div class="st"><b>关键字位数少、范围小</b>：基数排序。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：把总表写成注释（方便背）</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">这段注释就是"考前 5 分钟看的东西"。<b>打印出来带进候考区</b>，比翻书快 20 倍。
  速查页里还有一张更完整的版本（含"怎么选"的决策表）。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑（总结版）</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把"折半插入"的时间和"比较次数"混了。</b>
  比较是 $O(n\log n)$，但<b>总时间仍是 $O(n^2)$</b>（移动没省）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为快排最坏是 $O(n\log n)$。</b>
  最坏 $O(n^2)$，且发生在"已有序"时。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为堆排序空间是 $O(\log n)$。</b>
  堆排是 $O(1)$（原地）；$O(\log n)$ 是快排（递归栈）。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：把"稳定性"记成"与时间复杂度挂钩"。</b>
  两者完全无关：冒泡稳定但慢，快排不稳定但快。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题（真题原题）</h3>
  <details class="ex"><summary>例 1 ｜ {29,18,25,47,58,10,51,12} 分别写出五种排序的第一趟结果。</summary>
    <div class="ex-body">
      <p><b>① 直接插入</b>：{18,29,25,47,58,10,51,12}（前 2 个有序）</p>
      <p><b>② 冒泡</b>：{18,25,29,47,10,51,12,58}（58 沉底）</p>
      <p><b>③ 简单选择</b>：{10,18,25,47,58,29,51,12}（10 到开头）</p>
      <p><b>④ 归并</b>：{18,29,25,47,10,58,12,51}（每 2 个一组有序）</p>
      <p><b>⑤ 基数</b>：{10,51,12,25,47,18,58,29}（按个位收集）</p>
      <p class="small muted">这是 2019-20 综合 3 的完整答案（10 分）。<b>注意五种结果各不相同，别写混。</b></p>
    </div>
  </details>
  <div class="quiz" data-q="s8-10-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>下列排序算法中，时间复杂度为 $O(n\log n)$ 且<b>空间复杂度为 $O(n)$</b> 的是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>快速排序</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>归并排序</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>堆排序</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>希尔排序</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>归并需要等长辅助数组 ⇒ $O(n)$；快排是 $O(\log n)$（栈）、堆排是 $O(1)$、希尔是 $O(1)$。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">综合 3（10 分）：五种排序的第一趟结果</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016_2017"><span class="yr">2016-17</span><span class="qt">操作 5（10 分）：写完整排序程序 · 选 8：稳定性</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">选 13：直接插入比较次数最少的序列 · 填 9：冒泡第一趟</span><span class="ar">→</span></a>
</section>
`
  }

});
