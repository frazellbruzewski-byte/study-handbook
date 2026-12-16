/* ============================================================
   data/cheatsheet.js — 考前速背卡片（4 页全景速查）
   1. algo  : 排序 & 查找总表（八大排序 + ASL 公式 + 第 1 趟速判）
   2. sop   : 必考手算 TOP 10（5 套真题统计驱动）
   3. quick : 各章考前 3 分钟速记（第 0~8 章）
   4. tpl   : 必背 C 语言算法模板库（13 套，支持挖空背诵模式）
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};

window.DS_DATA.cheatsheet = {
  pages: [

    /* ======================= 页 1：排序 & 查找总表 ======================= */
    {
      id: "algo", title: "排序 & 查找总表", icon: "📊",
      html: String.raw`
<div class="prose">
  <p class="small muted">考前 10 分钟高频救命总表。覆盖<b>八大排序复杂度/稳定性/题眼</b>、<b>查找 ASL 公式全集</b>与<b>第 1 趟速判</b>，可直接 <code>Ctrl+P</code> 打印。</p>
</div>

<h3 class="sec-h"><span class="ico">🔀</span>一、八大内部排序全景总表（必背）</h3>
<div class="tb-wrap"><table class="tb">
  <thead><tr>
    <th>排序方法</th><th class="c">平均</th><th class="c">最好</th><th class="c">最坏</th><th class="c">空间</th>
    <th class="c">稳定性</th><th>每趟特征 & 初始序列影响</th>
  </tr></thead>
  <tbody>
    <tr><td><b>直接插入</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-ok">稳定</span></td>
      <td>前 $i+1$ 个局部有序；<b>正序/基本有序最优 $O(n)$</b>；适用于链表</td></tr>
    <tr><td><b>折半插入</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n\log n)$ 比较</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-ok">稳定</span></td>
      <td>只减少<b>比较</b>次数，<b>移动</b>次数不变；不可用于链表</td></tr>
    <tr><td><b>希尔排序</b></td><td class="c">$O(n^{1.3})$</td><td class="c">$O(n)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-no">不稳定</span></td>
      <td>按增量 $d_k$ 分组直接插入，最后 $d_k=1$；不可用于链表</td></tr>
    <tr><td><b>冒泡排序</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-ok">稳定</span></td>
      <td>每趟<b>最大/最小元素归位</b>；带 <code>flag</code> 正序 1 趟 $O(n)$ 结束</td></tr>
    <tr><td><b>快速排序</b></td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n^2)$</td>
      <td class="c">$O(\log n)$~$O(n)$</td><td class="c"><span class="badge-no">不稳定</span></td>
      <td>每趟<b>枢轴 pivot 归位</b>（左小右大）；<b>正序/逆序最坏 $O(n^2)$</b>；平均最快</td></tr>
    <tr><td><b>简单选择</b></td><td class="c">$O(n^2)$</td><td class="c">$O(n^2)$</td><td class="c">$O(n^2)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-no">不稳定</span></td>
      <td>每趟<b>最小元素归位</b>；比较固定 $\frac{n(n-1)}{2}$ 次（与初始无关），交换最少</td></tr>
    <tr><td><b>堆排序</b></td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(1)$</td>
      <td class="c"><span class="badge-no">不稳定</span></td>
      <td>初建堆 $O(n)$（从 $\lfloor n/2\rfloor$ 开始）；每趟堆顶与末尾交换归位；<b>最坏最稳且 $O(1)$</b></td></tr>
    <tr><td><b>二路归并</b></td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n\log n)$</td><td class="c">$O(n)$</td>
      <td class="c"><span class="badge-ok">稳定</span></td>
      <td>共 $\lceil\log_2 n\rceil$ 趟，第 $k$ 趟每 $2^k$ 个有序；稳定但需 $O(n)$ 空间；适用链表</td></tr>
    <tr><td><b>基数排序</b></td><td class="c">$O(d(n+r))$</td><td class="c">$O(d(n+r))$</td><td class="c">$O(d(n+r))$</td><td class="c">$O(n+r)$</td>
      <td class="c"><span class="badge-ok">稳定</span></td>
      <td>不比较关键字；LSD 按个位→十位→百位分配收集，共 $d$ 趟</td></tr>
  </tbody>
</table></div>

<div class="mnemonic"><b>口诀：</b>「<b>快</b>（快排）<b>希</b>（希尔）<b>选</b>（选择）<b>堆</b>」不稳定，其余全稳定；<b>每趟定最终位置</b>：冒、选、堆、快。</div>

<h3 class="sec-h" style="margin-top:20px"><span class="ico">🎯</span>二、排序考场秒选题眼表</h3>
<div class="tb-wrap"><table class="tb">
  <thead><tr><th>题目要求 / 题眼</th><th>秒选答案</th><th>核心理由</th></tr></thead>
  <tbody>
    <tr><td>内存紧（$O(1)$）且最坏也要 $O(n\log n)$</td><td><b>堆排序</b></td><td>唯一满足 $O(1)$ 空间 + 最坏 $O(n\log n)$ 的比较排序</td></tr>
    <tr><td>要求稳定且 $O(n\log n)$</td><td><b>归并排序</b></td><td>堆排与快排都不稳定</td></tr>
    <tr><td>平均速度最快（数据随机、不要求稳定）</td><td><b>快速排序</b></td><td>内部比较排序平均常数最小</td></tr>
    <tr><td>序列<b>基本有序</b> 或 $n$ 很小</td><td><b>直接插入排序</b></td><td>接近 $O(n)$，常数极小</td></tr>
    <tr><td>只需找出前 $k$ 大 / 前 $k$ 小</td><td><b>堆排序</b></td><td>建堆 $O(n)$ + $k$ 次调整，无需全排</td></tr>
    <tr><td>比较次数与初始排列完全无关</td><td><b>简单选择 / 折半插入 / 归并</b></td><td>简单选择恒为 $\frac{n(n-1)}{2}$ 次</td></tr>
    <tr><td>适用于链式存储（链表）</td><td><b>直接插入 / 归并 / 基数</b></td><td>折半、希尔、快排、堆排需随机访问</td></tr>
  </tbody>
</table></div>

<h3 class="sec-h" style="margin-top:20px"><span class="ico">🔍</span>三、查找算法 &amp; ASL 公式总表</h3>
<div class="tb-wrap"><table class="tb">
  <thead><tr><th>查找方法</th><th>存储要求</th><th class="c">$\mathrm{ASL}_{\mathrm{succ}}$</th><th class="c">$\mathrm{ASL}_{\mathrm{unsucc}}$</th><th class="c">复杂度</th><th>必背结论</th></tr></thead>
  <tbody>
    <tr><td><b>顺序查找</b></td><td>顺序表 / 链表（可无序）</td>
      <td class="c">$\dfrac{n+1}{2}$</td><td class="c">$n+1$（带哨兵）</td><td class="c">$O(n)$</td>
      <td>链表只能顺序查找；不带哨兵失败为 $n$</td></tr>
    <tr><td><b>折半查找</b></td><td><b>顺序存储 + 有序</b></td>
      <td class="c">$\approx \log_2(n+1)-1$</td><td class="c">失败外部结点 $n+1$ 个</td><td class="c">$O(\log n)$</td>
      <td>最大比较次数 $=\lfloor\log_2 n\rfloor+1$；判定树高 $=\lceil\log_2(n+1)\rceil$</td></tr>
    <tr><td><b>分块查找</b></td><td>块间有序、块内无序</td>
      <td class="c">$\dfrac{b+1}{2}+\dfrac{s+1}{2}$</td><td class="c">—</td><td class="c">$O(\sqrt{n})$</td>
      <td>$n$ 个分 $b$ 块每块 $s$ 个，最佳 $s=\sqrt{n}$</td></tr>
    <tr><td><b>BST</b></td><td>二叉链表</td>
      <td class="c">随机 $O(\log n)$</td><td class="c">退化单支 $\frac{n+1}{2}$</td><td class="c">平均 $O(\log n)$<br>最坏 $O(n)$</td>
      <td>中序遍历必升序；形态随插入顺序变化</td></tr>
    <tr><td><b>AVL</b></td><td>平衡二叉排序树</td>
      <td class="c">$O(\log n)$</td><td class="c">$O(\log n)$</td><td class="c">$O(\log n)$</td>
      <td>高 $h$ 最少结点 $N_h=N_{h-1}+N_{h-2}+1$（$N_8=54$）</td></tr>
    <tr><td><b>B / B+ 树</b></td><td>多路平衡查找树</td>
      <td class="c">$O(\log_m n)$</td><td class="c">—</td><td class="c">$O(\log_m n)$</td>
      <td>为磁盘设计降树高；B+ 树叶子成链适合范围查</td></tr>
    <tr><td><b>哈希（开放定址）</b></td><td>数组 + 探测序列</td>
      <td class="c">$\frac{1}{n}\sum c_i$</td><td class="c">$\frac{1}{p}\sum d_j$</td><td class="c">$O(1)$ 理想</td>
      <td>线性探测易堆积；<b>失败分母 = 模数 $p$（或表长 $m$）</b></td></tr>
    <tr><td><b>哈希（拉链法）</b></td><td>数组 + 单链表</td>
      <td class="c">$1+\dfrac{\alpha}{2}$</td><td class="c">$\alpha$（或 $\alpha+e^{-\alpha}$）</td><td class="c">$O(1)$</td>
      <td>装填因子 $\alpha=\frac{n}{m}$；无堆积现象</td></tr>
  </tbody>
</table></div>

<div class="pit"><span class="em">🔥</span><div class="tx"><b>5/5 真题必考送命题：哈希失败 ASL 的分母填什么？</b><br>
<b>答案：填「散列函数初始地址个数」（模数 $p$，即 $H(key)=key\bmod p$ 中的 $p$），绝不是关键字个数 $n$！</b><br>
铁证：2016 春真题 <code>H(key)=key%13</code>，表长 14（<code>0..13</code>），失败 ASL $=\frac{1+13+12+\dots+2}{13}=\frac{91}{13}=7$（分母 13，共 13 项）。而表长 = 模数时（如 1819 模 13 表长 13、1920 模 11 表长 11）两者一致。</div></div>

<h3 class="sec-h" style="margin-top:20px"><span class="ico">⏱</span>四、「第 1 趟」排序速判表（专治 1920 五-3 等大题）</h3>
<div class="tb-wrap"><table class="tb">
  <thead><tr><th>排序方法</th><th>第 1 趟特征</th><th>真题示例 <code>{29,18,25,47,58,10,51,12}</code></th></tr></thead>
  <tbody>
    <tr><td>直接插入</td><td>前 2 个元素有序，其余不动</td><td class="mono">{18, 29, 25, 47, 58, 10, 51, 12}</td></tr>
    <tr><td>冒泡排序</td><td>从前往后最大沉底 / 从后往前最小上浮</td><td class="mono">{18, 25, 29, 47, 10, 51, 12, 58}（沉底）<br>{10, 29, 25, 47, 58, 18, 51, 12}（上浮）</td></tr>
    <tr><td>简单选择</td><td>最小值换到第 1 位</td><td class="mono">{10, 18, 25, 47, 58, 29, 51, 12}</td></tr>
    <tr><td>二路归并</td><td>每 2 个一组各自有序</td><td class="mono">{18, 29, 25, 47, 10, 58, 12, 51}</td></tr>
    <tr><td>快速排序</td><td>枢轴归位，左小右大</td><td class="mono">{12, 18, 25, 10, 29, 58, 51, 47}（枢轴 29）</td></tr>
    <tr><td>希尔排序</td><td>按增量 $d=4$ 分组直接插入</td><td class="mono">{29, 10, 25, 12, 58, 18, 51, 47}</td></tr>
    <tr><td>堆排序</td><td>先建大根堆，再堆顶与末尾交换并调整</td><td class="mono">建堆 {58,47,51,29,18,10,25,12} → 1趟 {51,47,25,29,18,10,12,58}</td></tr>
    <tr><td>基数排序</td><td>LSD 按个位分配再按 0~9 收集</td><td class="mono">{10, 51, 12, 25, 47, 18, 58, 29}</td></tr>
  </tbody>
</table></div>
`
    },

    /* ======================= 页 2：必考手算 TOP 10 ======================= */
    {
      id: "sop", title: "必考手算 TOP 10", icon: "✍️",
      html: String.raw`
<div class="prose">
  <p class="small muted">根据 <b>5 套历年期末真题（500 分）</b>统计：手算大题占 <b>47%（235 分）</b>。下面 10 张 SOP 卡片按考频排序，考前照着步骤默算一遍，大题基本稳拿。</p>
</div>

<div class="cheat-grid">

  <div class="cheat-card">
    <div class="cc-head"><b>1. 哈夫曼树 + 编码 + WPL</b><span class="cc-badge">5/5 必考 · 10~15分</span></div>
    <ol>
      <li>把频度/权值全部放大成整数（如 0.07 → 7）排成一行。</li>
      <li>每次取<b>当前最小的两个</b>权值合并成新父结点，把新权值<b>放回</b>集合重新找最小，直到只剩 1 棵树。</li>
      <li>左分支标 <b>0</b>、右分支标 <b>1</b>，从根到叶路径即哈夫曼编码。</li>
      <li>$\mathrm{WPL}=\sum w_i l_i =$ <b>所有非叶结点权值之和</b>（互相验算！）。</li>
      <li>等长编码位数 $=\lceil\log_2 k\rceil$（8 字符 3 位，10 字符 4 位）。</li>
    </ol>
    <div class="cc-pit">⚠️ 合并后必须把新结点放回重排；哈夫曼树/编码不唯一，但 WPL 唯一。</div>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>2. 哈希表构造 + ASL 成功/失败</b><span class="cc-badge">5/5 必考 · 10~13分</span></div>
    <ol>
      <li>画下标表 <code>0..m-1</code>，逐个算 $H(key)$。</li>
      <li>遇冲突按探测序列找空位：线性 $+1,+2,\dots$；平方 $+1^2,+2^2,\dots$（注意是否含负向），全模 $m$。</li>
      <li>成功比较次数 $c_i =$ 落位前探测过的单元总数；$\mathrm{ASL}_{\mathrm{succ}}=\frac{1}{n}\sum c_i$。</li>
      <li>失败次数 $d_j =$ 从地址 $j$ 沿探测序列直到<b>遇到空单元</b>的比较次数（含空单元那次）；$\mathrm{ASL}_{\mathrm{unsucc}}=\frac{1}{p}\sum d_j$。</li>
    </ol>
    <div class="cc-pit">⚠️ 失败 ASL 分母是模数 $p$（初始地址数），不是关键字数 $n$；注意表长与除数可能不同（如 2016s 表长 14 除数 13）。</div>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>3. 图：邻接矩阵 / 邻接表 / 逆邻接表</b><span class="cc-badge">5/5 必考 · 9~13分</span></div>
    <ol>
      <li>先按顶点编号排好行列顺序。</li>
      <li><b>邻接矩阵</b>：行 = 起点，列 = 终点；有向图行和 = 出度，列和 = 入度；无向图必对称。</li>
      <li><b>邻接表</b>：每个顶点挂「出边」单链表，末尾写 $\wedge$。</li>
      <li><b>逆邻接表</b>：每个顶点挂「入边」单链表（只画有向图）。</li>
    </ol>
    <div class="cc-pit">⚠️ 有向图邻接表与逆邻接表别画反；1617 与 1920 考的是同一张 6 顶点有向图（入度 3,2,1,1,2,2）。</div>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>4. 二叉树遍历与序列还原</b><span class="cc-badge">4/5 必考 · 9~10分</span></div>
    <ol>
      <li>先序首 = 根（或后序尾 = 根）。</li>
      <li>在<b>中序</b>中找到根，左边全是左子树，右边全是右子树。</li>
      <li>按中序左右子树长度切分先序/后序，递归还原。</li>
      <li>画完后<b>回写三序自检</b>（先序根左右、中序左根右、后序左右根）。</li>
    </ol>
    <div class="cc-pit">⚠️ 先序+后序无法唯一确定二叉树，必须有中序；树转二叉树口诀「左孩子、右兄弟」。</div>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>5. 拓扑排序 &amp; AOE 关键路径</b><span class="cc-badge">4/5 · 最高 13分</span></div>
    <ol>
      <li>拓扑序：反复取入度为 0 的顶点输出并删出边；输出数 $&lt;n$ 则有环。</li>
      <li>事件最早 $ve$：从源点 $ve(0)=0$ 沿拓扑序正推，$ve(v)=\max\{ve(u)+w\}$。</li>
      <li>事件最迟 $vl$：从汇点 $vl(\text{终})=ve(\text{终})$ 逆推，$vl(u)=\min\{vl(v)-w\}$。</li>
      <li>活动 $e=ve(\text{尾})$，$l=vl(\text{头})-w$；$e=l$ 即关键活动，连成关键路径。</li>
    </ol>
    <div class="cc-pit">⚠️ $ve$ 取 max、$vl$ 取 min 切勿写反；关键路径可能有多条（2016s 有两条，总工期 18）。</div>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>6. 最小生成树（Prim / Kruskal）</b><span class="cc-badge">3/5 · 10分</span></div>
    <ol>
      <li><b>Prim（加点法）</b>：已选集 $U=\{v_0\}$，每轮选「一端在 $U$、一端不在 $U$」的最小权边，加入新点，共 $n-1$ 轮。</li>
      <li><b>Kruskal（加边法）</b>：全部边按权升序，依次取边，不成环就选，选满 $n-1$ 条停。</li>
      <li>写出选边顺序与总权值和。</li>
    </ol>
    <div class="cc-pit">⚠️ MST 形状可能不唯一，但<b>权值之和唯一</b>（1920 填空原题）。</div>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>7. BST 构造 &amp; AVL 四种旋转</b><span class="cc-badge">3/5 · 9分</span></div>
    <ol>
      <li>BST：首元素为根，后续逐个比较，小走左、大走右，走到空位插入；中序必升序。</li>
      <li>AVL 失衡只调<b>离插入点最近的失衡祖先</b>（$|BF|=2$）：</li>
      <li><b>LL</b> 右单旋；<b>RR</b> 左单旋；<b>LR</b> 先左子左旋再根右旋；<b>RL</b> 先右子右旋再根左旋。</li>
      <li>高度 $h$ 的 AVL 最少结点：$N_1=1,N_2=2,N_3=4,N_4=7,N_5=12,N_6=20,N_7=33,N_8=54$。</li>
    </ol>
    <div class="cc-pit">⚠️ BST 删除双孩子结点用中序前驱或后继顶替；删除再插入同一元素，树形不一定复原。</div>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>8. 折半查找比较序列与次数</b><span class="cc-badge">5/5 · 选择/填空</span></div>
    <ol>
      <li>标出 1 起始或 0 起始下标（结果一致，推荐 1 起始），初始 <code>low=1, high=n</code>。</li>
      <li><code>mid = ⌊(low + high) / 2⌋</code>（向下取整）。</li>
      <li>若 <code>key &lt; a[mid]</code> 则 <code>high = mid - 1</code>；若 <code>key &gt; a[mid]</code> 则 <code>low = mid + 1</code>。</li>
      <li>直到找到或 <code>low &gt; high</code>（失败）。最多比较 $\lfloor\log_2 n\rfloor+1$ 次。</li>
    </ol>
    <div class="cc-pit">⚠️ 长度 16 的有序表失败最多比 5 次（不是 4 次）；每次比较都记下 <code>a[mid]</code> 构成比较序列。</div>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>9. 栈出栈序列 &amp; 循环队列公式</b><span class="cc-badge">4/5 · 选择/填空</span></div>
    <ol>
      <li>判断出栈序列合法性：对每个出栈元素 $x$，在它之后出栈且比 $x$ 小的元素必须<b>严格降序</b>。</li>
      <li>$n$ 个元素合法出栈总数 = 卡特兰数 $C_n=\frac{1}{n+1}\binom{2n}{n}$（$C_3=5,C_4=14,C_5=42$）。</li>
      <li>循环队列（牺牲 1 格）：空 <code>front==rear</code>，满 <code>(rear+1)%M==front</code>，长 <code>(rear-front+M)%M</code>。</li>
    </ol>
    <div class="cc-pit">⚠️ 1,2,3,4 → 1,3,4,2 操作串是 <code>SXSSXSXX</code>；共享栈满条件 <code>top[0]+1==top[1]</code>。</div>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>10. 数组地址 &amp; 广义表 &amp; 完全二叉树</b><span class="cc-badge">4/5 · 选择/填空</span></div>
    <ol>
      <li>二维数组 $A[m][n]$（0 起始）：行优先 $\text{base}+(i\cdot n+j)\cdot L$；列优先 $\text{base}+(j\cdot m+i)\cdot L$。</li>
      <li>对称矩阵压缩存下三角：$k=\frac{i(i-1)}{2}+j\ (i\ge j)$，总表长 $\frac{n(n+1)}{2}$。</li>
      <li>广义表：<code>head</code> 取第一项，<code>tail</code> 删第一项后<b>外层仍加括号</b>（表尾永远是表！）。</li>
      <li>完全二叉树 $n$ 结点：叶子 $n_0=\lfloor(n+1)/2\rfloor$，度 1 结点 $n_1=1-(n\bmod 2)$，$n_0=n_2+1$。</li>
    </ol>
    <div class="cc-pit">⚠️ 1 起始下标记得先把 $i,j$ 各减 1 再套公式；千万别忘乘单个元素字节数 $L$。</div>
  </div>

</div>
`
    },

    /* ======================= 页 3：各章考前 3 分钟速记 ======================= */
    {
      id: "quick", title: "各章 3 分钟速记", icon: "⚡",
      html: String.raw`
<div class="prose">
  <p class="small muted">全书 9 章（第 0~8 章）考前 3 分钟速背清单，卡片右上角为 <b>5 套真题累计分值占比</b>，复习时间优先砸在占比最高的 <b>第 5、6、7、2 章</b>（合计占 <b>76%</b>）。</p>
</div>

<div class="cheat-grid">

  <div class="cheat-card">
    <div class="cc-head"><b>第 0 章 · C 语言速通</b><span class="cc-badge">代码题地基</span></div>
    <ul>
      <li>数组下标从 0 开始，教材第 $i$ 个对应 <code>a[i-1]</code>；结构体变量用 <code>.</code>，指针用 <code>-&gt;</code>。</li>
      <li>传值改不了实参；改主调变量用引用 <code>&amp;L</code>（C++）或二级指针 <code>LinkList *L</code>（纯 C）。</li>
      <li><code>malloc</code> 不清零、<code>calloc</code> 全清 0、<code>realloc</code> 用临时指针接防内存泄漏；用完 <code>free</code> 并置 <code>NULL</code>。</li>
      <li>遍历链表先判空：<code>while(p)</code>、<code>while(p &amp;&amp; p-&gt;next)</code>；删结点先记 <code>q=p-&gt;next</code>，摘链再 <code>free(q)</code>。</li>
    </ul>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>第 1 章 · 绪论</b><span class="cc-badge">占 4.4% · 卷均 4.4 分</span></div>
    <ul>
      <li><b>数据 &gt; 数据元素（基本单位）&gt; 数据项（最小单位）</b>。</li>
      <li>4 类逻辑结构：集合、线性、树形、图形（与计算机存储无关）；存储结构：顺序、链式、索引、散列。</li>
      <li>算法 5 特性：有穷性、确定性、可行性、输入($\ge 0$)、输出(<b>$\ge 1$</b>)；分析两方面：时间复杂度 + 空间复杂度。</li>
      <li>循环速判：<code>i++</code> 为 $O(n)$；<code>i*=2</code> 为 $O(\log n)$；递归 $T(n)=2T(n/2)+O(n)$ 为 $O(n\log n)$。</li>
    </ul>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>第 2 章 · 线性表</b><span class="cc-badge">占 14.0% · 算法题大户</span></div>
    <ul>
      <li>顺序表随机存取 $O(1)$，存储密度 $=1$；第 $i$ 位插入移 $n-i+1$ 个（平均 $n/2$），删除移 $n-i$ 个（平均 $(n-1)/2$）。</li>
      <li>单链表存储密度 $&lt;1$；带头结点空表 <code>L-&gt;next==NULL</code>；头插逆序、尾插正序（需尾指针 <code>r</code>）。</li>
      <li>单链表插入：<b>先接后挂</b> <code>s-&gt;next=p-&gt;next; p-&gt;next=s;</code>；双链表插入先接 <code>s</code> 两头再断原链。</li>
      <li>循环链表空表 <code>L-&gt;next==L</code>；只给尾指针找头尾和合并均 $O(1)$。</li>
      <li>5 大代码必背：去重（辅助数组）、倒数第 $k$（双指针）、原地逆置、有序归并、找中点。</li>
    </ul>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>第 3 章 · 栈和队列</b><span class="cc-badge">占 5.6% · 卷均 5.6 分</span></div>
    <ul>
      <li>栈 LIFO（仅栈顶操作），队列 FIFO（队尾入队头出）；打印缓冲区 = 队列；任何递归都可用栈转非递归。</li>
      <li>顺序栈（<code>top=-1</code>）：空 <code>top==-1</code>，满 <code>top==MAX-1</code>，入 <code>s[++top]=x</code>，出 <code>x=s[top--]</code>。</li>
      <li>循环队列（牺牲 1 格）：空 <code>front==rear</code>，满 <code>(rear+1)%M==front</code>，长 <code>(rear-front+M)%M</code>。</li>
      <li>链队列（带头结点）出队若删最后 1 个结点，必须补 <code>Q.rear = Q.front</code>。</li>
      <li>中缀转后缀：操作数直出，<code>(</code> 入栈，<code>)</code> 弹到 <code>(</code>，运算符弹栈顶 $\ge$ 自身再入栈。</li>
    </ul>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>第 4 章 · 串、数组和广义表</b><span class="cc-badge">占 7.2% · 卷均 7.2 分</span></div>
    <ul>
      <li>串是数据元素为<b>字符</b>的特殊线性表；空串长 0 $\ne$ 空格串；两串相等 = 长度相等且各位字符相等。</li>
      <li>BF 最坏 $O(nm)$；KMP 主串指针 $i$ 不回退，时间 $O(n+m)$；1 起始 <code>next[1]=0</code>，<code>next[j]=最长相等真前后缀长+1</code>。</li>
      <li><code>nextval[1]=0</code>；若 $T[j]=T[\text{next}[j]]$ 则继承 <code>nextval[next[j]]</code>，否则保留 <code>next[j]</code>。</li>
      <li>稀疏矩阵三元组（行、列、值）压缩后<b>失去随机存取</b>；对称矩阵存 $\frac{n(n+1)}{2}$ 个元素。</li>
      <li>广义表：长度 = 第一层元素个数，深度 = 括号最大嵌套层数；<code>tail</code> 永远是表。</li>
    </ul>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>第 5 章 · 树和二叉树</b><span class="cc-badge">占 25.2% · 分值第一</span></div>
    <ul>
      <li>一般树：$n$ 点 $n-1$ 边；$n_0=1+\sum_{i\ge 2}(i-1)n_i$；森林 $n$ 点 $e$ 边有 $n-e$ 棵树。</li>
      <li>二叉树：第 $i$ 层最多 $2^{i-1}$ 个；高 $h$ 最多 $2^h-1$ 个；$n_0=n_2+1$；$n$ 结点有 $n+1$ 个空指针域。</li>
      <li>完全二叉树：高 $\lfloor\log_2 n\rfloor+1$，叶子 $\lfloor(n+1)/2\rfloor$；1 起始左 $2i$ 右 $2i+1$ 父 $\lfloor i/2\rfloor$。</li>
      <li>线索树：<code>ltag=1</code> 指向前驱（无左子树），<code>rtag=1</code> 指向后继；树/森林转二叉树「左孩子右兄弟」。</li>
      <li>哈夫曼树：$n$ 叶共 $2n-1$ 个结点，无度 1 结点，前缀编码无歧义，WPL = 非叶结点权值和。</li>
    </ul>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>第 6 章 · 图</b><span class="cc-badge">占 19.8% · 分值第二</span></div>
    <ul>
      <li>无向图 $\sum\deg=2e$；有向图 $\sum in=\sum out=e$；非连通无向图 $e$ 条边至少 $n$ 点满足 $\frac{(n-1)(n-2)}{2}\ge e$（28 边至少 9 点）。</li>
      <li>邻接矩阵 $O(n^2)$ 适合稠密图；邻接表 $O(n+e)$ 适合稀疏图（不唯一）；DFS 用栈/递归，BFS 用队列。</li>
      <li>Prim $O(n^2)$ 适合稠密图，Kruskal $O(e\log e)$ 适合稀疏图；MST 权值和唯一。</li>
      <li>Dijkstra 单源非负权 $O(n^2)$；Floyd 多源 $O(n^3)$（$k$ 在最外层），支持负权无负环。</li>
      <li>拓扑排序反复选入度 0 顶点；邻接矩阵下三角全 0 必存在拓扑序列；AOE 关键活动 $e=l$。</li>
    </ul>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>第 7 章 · 查找</b><span class="cc-badge">占 17.0% · 分值第三</span></div>
    <ul>
      <li>顺序查找成功 $\frac{n+1}{2}$、带哨兵失败 $n+1$；折半查找必须「顺序存储 + 有序」，最多比 $\lfloor\log_2 n\rfloor+1$ 次。</li>
      <li>BST 中序升序，插入必为叶子；AVL 平衡因子 $BF\in\{-1,0,1\}$，高 $h$ 最少结点 $N_h=N_{h-1}+N_{h-2}+1$。</li>
      <li>哈希表装填因子 $\alpha=n/m$；ASL 与哈希函数、冲突处理方法、$\alpha$ 均有关，与关键字个数无直接线性关系。</li>
      <li>开放定址删元素不能直接置空（会截断探测链），需打删除标记（墓碑）；拉链法无堆积。</li>
    </ul>
  </div>

  <div class="cheat-card">
    <div class="cc-head"><b>第 8 章 · 排序</b><span class="cc-badge">占 6.8% · 卷均 6.8 分</span></div>
    <ul>
      <li>不稳定口诀：<b>快希选堆</b>；其余（直接插入、折半插入、冒泡、归并、基数）稳定。</li>
      <li>正序最优 $O(n)$：直接插入、冒泡；正序最坏 $O(n^2)$：快速排序（取首元素作枢轴）。</li>
      <li>每趟定至少 1 个最终位置：冒泡、简单选择、堆排序、快速排序。</li>
      <li>堆排序：大根堆得升序，从 $\lfloor n/2\rfloor$ 向前向下筛选建堆 $O(n)$，空间 $O(1)$，最坏 $O(n\log n)$。</li>
      <li>归并排序 $\lceil\log_2 n\rceil$ 趟，需 $O(n)$ 辅助空间；基数排序 $d$ 趟，不比较关键字。</li>
    </ul>
  </div>

</div>
`
    },

    /* ======================= 页 4：必背 C 语言算法模板库 ======================= */
    {
      id: "tpl", title: "必背 C 代码模板（挖空）", icon: "⌨️",
      codes: {
        t1: {
          name: "delete_equal.c", blank: [6, 7, 8, 9],
          src: String.raw`void DeleteEqualNode(LinkList head, int n)
{   /* 删除单链表中绝对值相等的结点，仅保留第一次出现的；约定 |data| ≤ n */
    int *t = (int *)malloc(sizeof(int) * (n + 1));  /* 辅助数组，下标 0..n */
    for (int i = 0; i <= n; i++) t[i] = 0;          /* 全部清 0 */
    LNode *p = head->next, *r = head;               /* p 扫描指针，r 是 p 的前驱 */
    while (p != NULL)
    {
        int v = p->data < 0 ? -p->data : p->data;   /* 取绝对值 */
        if (t[v] == 1) {                            /* 出现过 → 删掉 p */
            r->next = p->next;                      /* ★① 前驱跨过 p，链不断 */
            LNode *q = p;                           /* ★② 先存住要删的结点 */
            p = r->next;                            /* ★③ p 往后走 */
            free(q);                                /* ★④ 最后才释放 */
        }
        else { t[v] = 1; r = p; p = p->next; }      /* 首次出现 → 保留，r 跟上 */
    }
    free(t);
}
/* 时间 O(m)（m 为表长）；空间 O(n)。空间换时间 */`
        },
        t2: {
          name: "search_k.c", blank: [5, 6, 7],
          src: String.raw`int Search_k(LinkList list, int k)
{   /* 查找带头结点单链表中倒数第 k 个结点，找到输出其值并返回 1 */
    LNode *p = list->next, *q = list->next;   /* 两个指针同起点 */
    int i = 0;                                /* 已走过的步数 */
    while (p != NULL) {
        if (i < k) i++;                       /* ★阶段一：p 先独自走 k 步 */
        else q = q->next;                     /* ★阶段二：p、q 同步走 */
        p = p->next;                          /* p 永远在前进 */
    }
    if (i == k) { printf("%d", q->data); return 1; }  /* 表长 ≥ k，q 即答案 */
    return 0;                                 /* 表长 < k，失败 */
}
/* 时间 O(n)，空间 O(1)。p 与 q 相距 k 个结点 */`
        },
        t3: {
          name: "reverse.c", blank: [4, 5, 6],
          src: String.raw`void Reverse(LinkList L)
{   /* 原地逆置带头结点的单链表：把每个结点依次"头插"回去 */
    LNode *p = L->next, *q;
    L->next = NULL;                    /* ★① 头结点先断开，结果表初始为空 */
    while (p != NULL) {
        q = p->next;                   /* ★② 先记住 p 的后继，防断链 */
        p->next = L->next;             /* ★③ 把 p 插到结果表最前面 */
        L->next = p;                   /* ★④ 头结点指向新的首元结点 */
        p = q;                         /* ★⑤ 前进到原来的下一个 */
    }
}
/* 时间 O(n)，空间 O(1) */`
        },
        t4: {
          name: "create_head.c", blank: [6, 7],
          src: String.raw`void CreateList_H(LinkList &L, int a[], int n)
{   /* 头插法建表：得到的链表顺序与数组【相反】 */
    L = (LNode *)malloc(sizeof(LNode));
    L->next = NULL;
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i];
        s->next = L->next;                /* ★① 新结点先接上原来的首元 */
        L->next = s;                      /* ★② 再让头结点指向它 */
    }
}`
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
    LNode *pa = A->next, *pb = B->next, *r = A;
    while (pa != NULL && pb != NULL) {
        if (pa->data <= pb->data) { r->next = pa; r = pa; pa = pa->next; }  /* ★取 A */
        else                      { r->next = pb; r = pb; pb = pb->next; }  /* ★取 B */
    }
    r->next = (pa != NULL) ? pa : pb;   /* ★剩余整段直接接上 */
    free(B);
}
/* 时间 O(m+n)，空间 O(1) */`
        },
        t7: {
          name: "seqlist.c", blank: [7, 8, 16, 17],
          src: String.raw`#define MAXSIZE 100
typedef struct { ElemType data[MAXSIZE]; int length; } SqList;

bool ListInsert(SqList &L, int i, ElemType e)
{   /* 在第 i 个位置(1 ≤ i ≤ length+1)插入 e */
    if (i < 1 || i > L.length + 1) return false;
    if (L.length >= MAXSIZE) return false;
    for (int j = L.length; j >= i; j--)               /* ★从后往前挪 */
        L.data[j] = L.data[j - 1];
    L.data[i - 1] = e;  L.length++;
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
}`
        },
        t8: {
          name: "bitree.c", blank: [8, 14, 21, 24],
          src: String.raw`/* ---------- 三种递归遍历：只有 visit 的位置不同 ---------- */
void PreOrder(BiTree T)  { if (T) { visit(T); PreOrder(T->lchild);  PreOrder(T->rchild);  } }
void InOrder(BiTree T)   { if (T) { InOrder(T->lchild);  visit(T);  InOrder(T->rchild);  } }
void PostOrder(BiTree T) { if (T) { PostOrder(T->lchild); PostOrder(T->rchild); visit(T); } }

int TreeDepth(BiTree T) {
    if (T == NULL) return 0;
    int l = TreeDepth(T->lchild), r = TreeDepth(T->rchild);
    return (l > r ? l : r) + 1;              /* ★左右较大 + 1 */
}

int CountLeaf(BiTree T) {
    if (T == NULL) return 0;
    if (T->lchild == NULL && T->rchild == NULL) return 1;
    return CountLeaf(T->lchild) + CountLeaf(T->rchild);
}

void LevelOrder(BiTree T) {
    Queue Q; InitQueue(Q);
    if (T != NULL) EnQueue(Q, T);            /* ★先判空树 */
    while (!QueueEmpty(Q)) {
        BiTree p; DeQueue(Q, p);  visit(p);
        if (p->lchild) EnQueue(Q, p->lchild);
        if (p->rchild) EnQueue(Q, p->rchild);
    }
}`
        },
        t9: {
          name: "quicksort_heap.c", blank: [6, 8, 10, 24, 31],
          src: String.raw`/* ================= 快速排序：挖坑法 ================= */
int Partition(int a[], int low, int high) {
    int pivot = a[low];
    while (low < high) {
        while (low < high && a[high] >= pivot) high--;
        a[low] = a[high];                     /* ★右小填左坑 */
        while (low < high && a[low] <= pivot) low++;
        a[high] = a[low];                     /* ★左大填右坑 */
    }
    a[low] = pivot;                           /* ★枢轴归位 */
    return low;
}
void QuickSort(int a[], int low, int high) {
    if (low < high) {
        int p = Partition(a, low, high);
        QuickSort(a, low, p - 1);
        QuickSort(a, p + 1, high);
    }
}

/* ================= 堆排序：大根堆（1 起始） ================= */
void Sift(int a[], int k, int n) {
    int i = k, j = 2 * i, t = a[i];
    while (j <= n) {
        if (j < n && a[j] < a[j + 1]) j++;    /* ★选较大孩子 */
        if (t >= a[j]) break;
        a[i] = a[j];  i = j;  j = 2 * i;
    }
    a[i] = t;
}
void HeapSort(int a[], int n) {
    for (int k = n / 2; k >= 1; k--) Sift(a, k, n);   /* ★从 ⌊n/2⌋ 初建堆 */
    for (int i = n; i > 1; i--) {
        int t = a[1]; a[1] = a[i]; a[i] = t;
        Sift(a, 1, i - 1);
    }
}`
        },
        t10: {
          name: "full_program.c", blank: [9, 10, 11],
          src: String.raw`/* 2016-17 真题原题：对 10 个数升序排序的完整可运行 C 程序 */
#include <stdio.h>

int main(void) {
    int a[10] = {50, 52, 85, 22, 96, 17, 36, 55, 42, 13};
    int i, j, t, n = 10;

    for (i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");

    for (i = 0; i < n - 1; i++)                    /* ★外层 n-1 趟 */
        for (j = 0; j < n - 1 - i; j++)            /* ★内层每趟少比一个 */
            if (a[j] > a[j + 1]) {                 /* ★前大则交换 */
                t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }

    for (i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}`
        },
        t11: {
          name: "kmp.c", blank: [5, 6, 7, 15, 16],
          src: String.raw`/* KMP 算法（教材 1 起始下标）：get_next + Index_KMP */
void get_next(char T[], int m, int next[]) {
    int i = 1, j = 0;
    next[1] = 0;
    while (i < m) {
        if (j == 0 || T[i] == T[j]) { ++i; ++j; next[i] = j; }  /* ★匹配推进 */
        else j = next[j];                                       /* ★失配回退 */
    }
}
int Index_KMP(char S[], int n, char T[], int m, int next[]) {
    int i = 1, j = 1;
    while (i <= n && j <= m) {
        if (j == 0 || S[i] == T[j]) { ++i; ++j; }   /* ★i 绝不回退 */
        else j = next[j];                           /* ★只回退模式串指针 j */
    }
    if (j > m) return i - m;                        /* 匹配成功返回首位置 */
    return 0;
}`
        },
        t12: {
          name: "bsearch_bst.c", blank: [5, 7, 8, 17, 18],
          src: String.raw`/* ================= 折半查找（有序顺序表，1 起始） ================= */
int BinarySearch(int a[], int n, int key) {
    int low = 1, high = n;
    while (low <= high) {
        int mid = (low + high) / 2;           /* ★向下取整 */
        if (a[mid] == key) return mid;
        else if (key < a[mid]) high = mid - 1;/* ★去左半边 */
        else low = mid + 1;                   /* ★去右半边 */
    }
    return 0;                                 /* 查找失败 */
}

/* ================= 二叉排序树查找 & 插入 ================= */
BSTNode *BST_Search(BSTNode *T, int key) {
    while (T != NULL && T->key != key) {
        if (key < T->key) T = T->lchild;      /* ★小走左 */
        else              T = T->rchild;      /* ★大走右 */
    }
    return T;
}`
        },
        t13: {
          name: "graph_core.c", blank: [6, 10, 11, 21, 22],
          src: String.raw`/* ================= Dijkstra 核心循环（邻接矩阵） ================= */
void Dijkstra(int g[][MAXV], int n, int v0, int dist[], int path[]) {
    int S[MAXV] = {0};
    for (int i = 0; i < n; i++) { dist[i] = g[v0][i]; path[i] = (dist[i] < INF) ? v0 : -1; }
    S[v0] = 1; dist[v0] = 0;
    for (int k = 1; k < n; k++) {
        int u = -1, minD = INF;
        for (int i = 0; i < n; i++)
            if (!S[i] && dist[i] < minD) { minD = dist[i]; u = i; }  /* ★选未确定最小 */
        if (u == -1) break;
        S[u] = 1;
        for (int w = 0; w < n; w++)
            if (!S[w] && dist[u] + g[u][w] < dist[w]) {              /* ★松弛更新 */
                dist[w] = dist[u] + g[u][w];
                path[w] = u;
            }
    }
}
/* ================= 拓扑排序核心骨架（栈） ================= */
/* ① 统计所有顶点入度 indeg[]，入度为 0 者入栈 */
/* ② 栈非空弹出 u，count++，遍历 u 的出边 (u,v)：--indeg[v]，若 ==0 则 v 入栈 */
/* ③ 循环结束若 count < n，说明图中有环，不存在拓扑序列 */`
        }
      },
      html: String.raw`
<div class="prose">
  <p class="small muted">按<b>期末考频从高到低</b>排列（共 13 套）。点右上角「挖空」可隐藏核心语句，默写一遍再逐行点开核对 —— <b>把“看懂”变成“写得出”</b>。</p>
</div>

<div class="tpl"><div class="tpl-head"><b>① 删除绝对值相等的结点</b><span class="lv">15 分 · 考 2 次（1920/2021）</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t1">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t1"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>踩分点</b>：思想 3 分（空间换时间、辅助数组标记）· 结构体 2 分 · 代码 8 分（★ 四行是核心）· 复杂度 2 分。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>② 查找倒数第 k 个结点</b><span class="lv">20 分 · 1819 原题</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t2">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t2"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>踩分点</b>：思想 5 分（双指针相距 k）· 代码 12 分 · 复杂度 3 分。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>③ 单链表原地逆置</b><span class="lv">高频变形</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t3">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t3"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>核心</b>：头插法重连。先记 <code>q=p-&gt;next</code> 再改 <code>p-&gt;next</code>，绝不断链。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>④ 头插法建表</b><span class="lv">基础必背</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t4">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t4"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>注意</b>：头插得到<b>逆序</b>链表；顺序一致用尾插法。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑤ 尾插法建表</b><span class="lv">基础必背</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t5">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t5"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>易错</b>：忘写 <code>r = s</code> 会导致永远覆写同一位置。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑥ 两个有序链表归并</b><span class="lv">常见变形</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t6">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t6"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>技巧</b>：复用 A 的头结点，做到空间 $O(1)$。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑦ 顺序表插入 / 删除（填空级）</b><span class="lv">考 3 次</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t7">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t7"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>必背</b>：插入从后往前移 $n-i+1$ 个（平均 $n/2$）；删除从前往后移 $n-i$ 个（平均 $(n-1)/2$）。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑧ 二叉树四件套：遍历 / 深度 / 叶子 / 层序</b><span class="lv">大纲点名</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t8">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t8"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>记忆</b>：三种遍历只差 <code>visit</code> 位置；求深度别忘 <code>+1</code>；层序遍历用队列且根入队前判空。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑨ 快排 Partition + 堆排序 Sift</b><span class="lv">排序核心</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t9">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t9"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>细节</b>：快排枢轴归位 <code>a[low]=pivot</code>；堆排初建堆从 <code>n/2</code> 向前筛。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑩ 完整可运行排序程序（1617 真题）</b><span class="lv">10 分原题</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t10">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t10"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>注意</b>：题目要求完整程序含输入输出，必须写 <code>#include</code>、<code>main</code> 和输出循环。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑪ KMP：get_next 与 Index_KMP</b><span class="lv">第 4 章核心</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t11">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t11"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>核心</b>：1 起始 <code>next[1]=0</code>；匹配时主串 <code>i</code> 绝不回退，失配只做 <code>j = next[j]</code>。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑫ 折半查找 + BST 查找</b><span class="lv">第 7 章核心</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t12">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t12"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>细节</b>：折半循环条件是 <code>low &lt;= high</code>（带等号），区间更新必须 <code>mid-1</code> / <code>mid+1</code> 防止死循环。</p></div>
</div></div>

<div class="tpl"><div class="tpl-head"><b>⑬ Dijkstra + 拓扑排序骨架</b><span class="lv">第 6 章核心</span>
  <div class="act"><button class="btn tiny js-blank" data-tpl="t13">挖空</button></div></div>
  <div class="tpl-body"><div class="code-slot" data-code="t13"></div>
  <div class="prose" style="padding:0 14px 13px"><p class="small"><b>核心</b>：Dijkstra 每轮选未确定集合中 <code>dist</code> 最小点加入 <code>S</code> 再松弛邻居；时间 $O(n^2)$。</p></div>
</div></div>
`
    }
  ]
};
