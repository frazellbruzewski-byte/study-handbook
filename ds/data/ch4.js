/* ============================================================
   data/ch4.js — 第 4 章 串、数组和广义表
   由 scripts/ds-build/build-chapters.py 自动生成，请勿手改
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {
  /* ==================== s4-1 串的基本概念与存储结构 ==================== */
  "s4-1": {
    codes: {
      c1: { name: "s4_1_code1.c", src: String.raw`#define MAXLEN 255              // 串的最大可能长度
typedef struct {
    char ch[MAXLEN + 1];       // 教材常把 ch[1..length] 存字符，ch[0] 不用
    int length;                // 当前串长
} SString;` },
      c2: { name: "s4_1_code2.c", src: String.raw`typedef struct {
    char *ch;                  // 非空时指向按串长分配的连续字符区；空串为 NULL
    int length;                // 串长
} HString;` },
      c3: { name: "chunk.c", src: String.raw`#define CHUNKSIZE 80           // 每块可存 80 个字符
typedef struct Chunk {
    char ch[CHUNKSIZE];        // 字符块
    struct Chunk *next;        // 下一块
} Chunk;
typedef struct {
    Chunk *head, *tail;        // 串的头尾指针
    int curlen;                // 当前串长
} LString;` }
    },
    html: String.raw`<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>第 4 章 考频雷达与本章导读</h3>
  <div class="prose">
<p>本章在试卷中通常以 <b>填空/选择 + 综合应用题中的一步</b> 出现：串重点考 BF 比较次数、KMP 的 <code>next/nextval</code>；数组重点考地址公式；矩阵重点考压缩下标；广义表重点考表头/表尾、长度和深度。先把下面这张“题眼表”放在手边：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>看到题眼</th><th>立刻调用</th></tr></thead><tbody>
<tr><td>求子串第一次出现的位置（定位）</td><td>模式匹配：BF（朴素）或 KMP</td></tr>
<tr><td>求比较了多少次、主串指针回溯</td><td>BF：<code>i=i-j+2</code>；最坏 $O(nm)$</td></tr>
<tr><td>给模式串求 <code>next</code> / <code>nextval</code></td><td>1 起始模板：<code>next[1]=0</code>，<code>next[j]</code> 看 <code>T[1..j-1]</code> 的最长相等真前后缀 $L$，<code>next[j]=L+1</code></td></tr>
<tr><td>主串指针不回退</td><td>KMP；总时间 $O(n+m)$</td></tr>
<tr><td>求二维/三维数组某元素地址</td><td>行优先：<code>(i*n+j)*L</code>；列优先：<code>(j*m+i)*L</code>，先确认下标从 0 还是从 1</td></tr>
<tr><td>对称/三角/三对角矩阵压缩存到一维数组</td><td>先画“存了哪些元素”，再数“本行之前有多少个元素”</td></tr>
<tr><td>稀疏矩阵转置、要求 $O(mu+nu)$ 或给 <code>num/cpot</code></td><td>快速转置：<code>num[列]</code>、<code>cpot[列]</code>、按原三元组顺序填入</td></tr>
<tr><td>广义表求长度/深度/取表头/取表尾</td><td>长度数“最外层元素个数”；深度数“最大括号层数”；表尾一定还是表</td></tr>
</tbody></table></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.1.1 用大白话理解串</h3>
  <div class="prose">
<p>串（String）就是<b>内容受限的线性表</b>：线性表里的元素可以是任意类型，而串里的元素只能是字符，并且元素之间按顺序排成一列。例如 <code>s = &quot;BEIJING&quot;</code> 是一个长度为 7 的字符序列。</p>
<p>考试最爱在这里玩文字游戏，务必分清：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>术语</th><th>定义</th><th>例子</th><th>长度</th></tr></thead><tbody>
<tr><td>空串</td><td>不含任何字符的串，记作 <code>&quot;&quot;</code> 或 $\emptyset$</td><td><code>&quot;&quot;</code></td><td>0</td></tr>
<tr><td>空格串</td><td>由一个或多个空格字符组成的串</td><td><code>&quot;   &quot;</code>（3 个空格）</td><td>3</td></tr>
<tr><td>子串</td><td>串中<b>任意连续</b>的字符组成的子序列</td><td><code>&quot;BEI&quot;</code>、<code>&quot;JING&quot;</code> 是 <code>&quot;BEIJING&quot;</code> 的子串；<code>&quot;BIJ&quot;</code> 不是</td><td>—</td></tr>
<tr><td>主串</td><td>包含子串的那个串</td><td>在 <code>&quot;BEIJING&quot;</code> 中找 <code>&quot;JING&quot;</code>，前者是主串</td><td>—</td></tr>
<tr><td>串相等</td><td><b>长度相等且对应位置字符都相等</b></td><td><code>&quot;abc&quot;</code> 与 <code>&quot;abc&quot;</code> 相等；<code>&quot;abc&quot;</code> 与 <code>&quot;ab c&quot;</code> 不相等</td><td>—</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>空串长度是 0，空格串长度等于空格个数，<b>空格串不是空串</b>。</li>
<li>子串必须连续；<code>&quot;a_c&quot;</code> 中取 <code>&quot;ac&quot;</code> 不是子串。</li>
<li>串的比较按字符编码逐位比较；两个串相等的充要条件是“长度相等且对应位置的字符都相等”。</li>
<li>一个长度为 $n$ 的串，按位置计数的非空子串有 $\frac{n(n+1)}{2}$ 个，再算上空串共有 $\frac{n(n+1)}{2}+1$ 个。例如 <code>&quot;software&quot;</code> 长度 8，子串总数为 $\frac{8\times9}{2}+1=37$（题库按含空串计；若题目只问非空子串则为 36，务必看清“含空串/不含空串”）。</li>
</ol></div></div>
<p>串的基本操作可以对照 C 语言标准库记忆：<code>strcmp</code>（比较）、<code>strcpy</code>（复制）、<code>strcat</code>（连接）、<code>strlen</code>（求长度）。教材 ADT 中常出现 <code>StrAssign</code>、<code>StrCompare</code>、<code>StrLength</code>、<code>Concat</code>、<code>SubString</code>、<code>Index(S,T,pos)</code>、<code>Replace</code>、<code>StrInsert</code>、<code>StrDelete</code> 等，考试只需认识名字和含义。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.1.2 串的存储结构</h3>
  <div class="prose">
<p>串的逻辑结构是线性的，所以仍然有顺序存储和链式存储两类。</p>
<p><b>（1）定长顺序存储</b>：用一个字符数组和一个长度域表示串。</p>
<div class="code-slot" data-code="c1"></div>
<ul>
<li>优点：随机访问快，按位置取字符 $O(1)$。</li>
<li>缺点：长度有上限；插入、删除可能要移动大量字符；串长超过 <code>MAXLEN</code> 要截断。</li>
</ul>
<p><b>（2）堆分配存储</b>：串值放在动态申请的连续空间中，结构里只存首地址和长度。</p>
<div class="code-slot" data-code="c2"></div>
<p>优点是长度不受编译时上限限制，仍是顺序存储，所以随机访问仍为 $O(1)$。 <b>（3）块链存储</b>：每个结点存若干字符（块），块之间用指针连接。</p>
<div class="code-slot" data-code="c3"></div>
<p>若每块只存 1 个字符，指针占的空间比字符还多，<b>存储密度低</b>；块开大一些可提高存储密度。考试判断“串只能顺序存储”或“串只能链式存储”都是错的：两种都能存。</p>
  </div>
</section>`
  },
  /* ==================== s4-2 朴素模式匹配 BF 算法 ==================== */
  "s4-2": {
    codes: {
      c1: { name: "index_bf.c", src: String.raw`int Index_BF(SString S, SString T, int pos) {
    int i = pos;                         // i 指示主串当前比较位置
    int j = 1;                           // j 指示模式串当前比较位置
    while (i <= S.length && j <= T.length) { // 两串都未越界
        if (S.ch[i] == T.ch[j]) {        // 当前字符相等
            ++i;                         // 主串指针右移
            ++j;                         // 模式串指针右移
        } else {                         // 失配
            i = i - j + 2;               // 主串回退到本趟起点的下一个位置
            j = 1;                       // 模式串从头开始
        }
    }
    if (j > T.length)                    // 模式串全部匹配完
        return i - T.length;             // 返回本趟起始位置（1 起始）
    else
        return 0;                        // 匹配失败
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.2.1 直觉与算法步骤</h3>
  <div class="prose">
<p>模式匹配要解决的问题是：在主串 $S$ 中找模式串 $T$ 第一次出现的位置（从 1 开始计数，找不到返回 0）。</p>
<p>BF（Brute Force，朴素/穷举算法）的思路非常直白：<b>把模式串依次对齐到主串的第 $1,2,\ldots,n-m+1$ 个位置，逐一比较；哪一趟失配，就把模式串整体右移一格重来</b>。用教材 1 起始的下标：</p>
<ul>
<li><code>i</code> 扫描主串，<code>j</code> 扫描模式串，初始 <code>i=pos</code>、<code>j=1</code>。</li>
<li>若 <code>S.ch[i] == T.ch[j]</code>，则 <code>++i; ++j;</code> 继续比较下一对字符。</li>
<li>若失配，则主串指针回到“本趟起点的下一个位置”：<code>i = i - j + 2</code>，模式串指针回到 <code>j = 1</code>。</li>
<li>若 <code>j &gt; T.length</code>，说明整趟匹配成功，返回起始位置 <code>i - T.length</code>；若主串扫完还没成功，返回 0。</li>
</ul>
<p>为什么是 <code>i=i-j+2</code>？因为本趟起点是 <code>i-j+1</code>（当前已比较了 <code>j-1</code> 个字符），本趟失败后下一趟要从起点后一位 <code>i-j+2</code> 开始。</p>
<div class="code-slot" data-code="c1"></div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>4.2.2 BF 手算示例：比较次数怎么数</h3>
  <div class="prose">
<p><b>例 1（PPT 例题）</b>：$S=\text{"aaaaaab"}$（$n=7$），$T=\text{"aab"}$（$m=3$），从位置 1 开始匹配。逐趟列出：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>趟次</th><th>对齐起点</th><th>本趟对齐的主串片段</th><th>与 <code>aab</code> 比较过程</th><th>比较次数</th><th>结果</th></tr></thead><tbody>
<tr><td>1</td><td>1</td><td><code>aaa</code></td><td><code>a=a</code>，<code>a=a</code>，<code>a≠b</code></td><td>3</td><td>失配</td></tr>
<tr><td>2</td><td>2</td><td><code>aaa</code></td><td><code>a=a</code>，<code>a=a</code>，<code>a≠b</code></td><td>3</td><td>失配</td></tr>
<tr><td>3</td><td>3</td><td><code>aaa</code></td><td><code>a=a</code>，<code>a=a</code>，<code>a≠b</code></td><td>3</td><td>失配</td></tr>
<tr><td>4</td><td>4</td><td><code>aaa</code></td><td><code>a=a</code>，<code>a=a</code>，<code>a≠b</code></td><td>3</td><td>失配</td></tr>
<tr><td>5</td><td>5</td><td><code>aab</code></td><td><code>a=a</code>，<code>a=a</code>，<code>b=b</code></td><td>3</td><td>成功，返回 5</td></tr>
</tbody></table></div>
<p>总比较次数 $=3+3+3+3+3=15$。这正对应公式 $(n-m+1)\times m=(7-3+1)\times3=5\times3=15$。</p>
<p><b>例 2（2019 年真题填空改编）</b>：$S=\text{"ABCCDCDCCBAAABBCDCDC"}$，$T=\text{"DCDC"}$，BF 从开头匹配，多少次比较后成功？</p>
<p>只有对齐起点 5 才首次完全匹配，前 4 趟都在第 1 个字符就失配：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>趟次</th><th>对齐起点</th><th>第一个比较</th><th>比较次数</th><th>结果</th></tr></thead><tbody>
<tr><td>1</td><td>1</td><td><code>A≠D</code></td><td>1</td><td>失配</td></tr>
<tr><td>2</td><td>2</td><td><code>B≠D</code></td><td>1</td><td>失配</td></tr>
<tr><td>3</td><td>3</td><td><code>C≠D</code></td><td>1</td><td>失配</td></tr>
<tr><td>4</td><td>4</td><td><code>C≠D</code></td><td>1</td><td>失配</td></tr>
<tr><td>5</td><td>5</td><td><code>D-C-D-C</code> 与 <code>D-C-D-C</code> 全部相等</td><td>4</td><td>成功，返回 5</td></tr>
</tbody></table></div>
<p>总比较次数 $=1+1+1+1+4=8$。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.2.3 BF 复杂度</h3>
  <div class="prose">
<ul>
<li>最好情况：第一趟就比较成功（或很快失配），平均接近 $O(n+m)$。</li>
<li><b>最坏情况</b>：每一趟都在模式串的最后一个字符处失败，前面 $n-m$ 趟每趟比较 $m$ 次，最后第 $n-m+1$ 趟再比较 $m$ 次，共</li>
</ul>
<div class="formula">$$(n-m+1)m = O(nm).$$</div>
<ul>
<li>空间复杂度 $O(1)$（只用了 <code>i、j</code> 两个指针）。BF 的致命问题是：每次失配主串指针 <code>i</code> 都要回退，已经比较过的信息被浪费，因此引出 KMP。</li>
</ul>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：BF 失配时 <code>i</code> 不是跳到 <code>i+1</code>，而是 <code>i-j+2</code>；模式串第 1 个字符就失配时，<code>i</code> 实际上只前进 1 位。比较次数题一定把“当前这一次失配的比较”也算进去。</div></div></div></div>
  </div>
</section>`
  },
  /* ==================== s4-3 KMP 算法、next 与 nextval ==================== */
  "s4-3": {
    codes: {
      c1: { name: "get_next.c", src: String.raw`// 求 1 起始 next 数组（时间复杂度 O(m)，m = T.length）
void get_next(SString T, int next[]) {
    int i = 1, j = 0;                 // i 扫描 T（把 T 看作主串）；j 是当前相等前后缀长度/模式指针
    next[1] = 0;                      // 第 1 位失配只能从主串下一位重新开始
    while (i < T.length) {            // 还没求完整个 next[1..m]
        if (j == 0 || T.ch[i] == T.ch[j]) { // j=0 表示没有相等前后缀可延续；或当前字符相等
            ++i;                      // 右移 i
            ++j;                      // 相等前后缀长度加 1
            next[i] = j;              // 填 next[i]：前缀 T[1..i-1] 的最长相等真前后缀长度+1
        } else {
            j = next[j];              // 当前字符不相等，j 沿 next 回退，i 不动
        }
    }
}` },
      c2: { name: "get_nextval.c", src: String.raw`// 求修正数组 nextval（1 起始），时间复杂度 O(m)
void get_nextval(SString T, int nextval[]) {
    int i = 1, j = 0;                 // 与 get_next 相同的双指针含义
    nextval[1] = 0;                   // 首项规定为 0
    while (i < T.length) {            // 逐位求 nextval[2..m]
        if (j == 0 || T.ch[i] == T.ch[j]) { // 可延续匹配，或 j 已回到 0
            ++i;                      // 前进 i
            ++j;                      // 前进 j
            if (T.ch[i] != T.ch[j])   // 新位置字符与回退位置字符不同
                nextval[i] = j;       // 直接保留回退位置 j
            else                      // 若相同，回退到 j 仍会重复失配
                nextval[i] = nextval[j]; // 继续继承 j 的 nextval，压缩无用比较
        } else {
            j = nextval[j];           // 不相等，j 沿 nextval 回退
        }
    }
}` },
      c3: { name: "index_kmp.c", src: String.raw`// KMP 匹配：返回 T 在 S 中从 pos 起第一次出现的 1 起始位置；失败返回 0
int Index_KMP(SString S, SString T, int pos, int next[]) {
    int i = pos;                      // 主串扫描指针，只增不减（不回溯）
    int j = 1;                        // 模式串扫描指针
    while (i <= S.length && j <= T.length) { // 两串都未越界
        if (j == 0 || S.ch[i] == T.ch[j]) {  // j=0 表示从模式首字符重新对位；或字符相等
            ++i;                      // 主串右移
            ++j;                      // 模式串右移
        } else {
            j = next[j];              // 失配：i 不动，只让 j 回退到 next[j]
        }
    }
    if (j > T.length)                 // 模式串全部匹配成功
        return i - T.length;          // 返回匹配起始位置（1 起始）
    else
        return 0;                     // 主串扫完仍未匹配
}` }
    },
    html: String.raw`<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>4.3.1 KMP 的直觉</h3>
  <div class="prose">
<p>KMP（Knuth-Morris-Pratt）的核心观察是：<b>失配时，模式串前面已经和主串匹配上的那一段是已知的，不需要把主串指针 <code>i</code> 退回去重新比较</b>。利用模式串自身的“前缀和后缀相等”的信息，只把模式串指针 <code>j</code> 回退到一个合适位置 <code>next[j]</code>，主串指针 <code>i</code> 保持不动（当 <code>next[j]=0</code> 时，连同主串一起前进一位）。</p>
<p>一句话：<b>BF 是“主串也回退”，KMP 是“主串不回退，只让模式串滑动”</b>。KMP 主串指针 <code>i</code> 只增不减，这是选择题必考点。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.3.2 1 起始 <code>next[j]</code> 的定义（最重要）</h3>
  <div class="prose">
<p>先约定两个词：</p>
<ul>
<li><b>真前缀</b>：不等于整个串的前缀（长度小于原串长度）。</li>
<li><b>最长相等真前后缀长度</b>：一个串的最长的那段“既是真前缀、又是真后缀”的字符串长度，记作 $L$。</li>
</ul>
<p>对模式串 $T[1..m]$，教材的 1 起始 <code>next</code> 定义为：</p>
<div class="formula">$$
\text{next}[1]=0,\qquad
\text{next}[j]=1+L_j\quad(j\ge 2),
$$</div>
<p>其中</p>
<div class="formula">$$
L_j=\max\Big(\{L\mid 1\le L\le j-2,\ T[1..L]=T[j-L..j-1]\}\cup\{0\}\Big)
$$</div>
<p>是 $T[j]$ 前面的子串 $T[1..j-1]$ 的最长相等真前后缀长度（找不到非空相等前后缀时 $L_j=0$）。</p>
<p>更口语地说：</p>
<div class="formula"><p><b>求 <code>next[j]</code> 时，眼睛只看 <code>T[j]</code> 前面的前缀 $T[1..j-1]$</b>；求这个前缀“最长相等真前后缀”的长度 $L$，然后 <code>next[j] = L + 1</code>。若找不到非空相等前后缀，则 $L=0$，<code>next[j]=1</code>。 特别地址：<code>next[1]=0</code> 是人为规定的哨兵；<code>next[2]</code> 永远是 1。</p></div>
<p>只要记住这句话，所有 <code>next</code> 手算题都能套同一个模板：<b>当前位 $j$ → 写出它前面的子串 $T[1..j-1]$ → 找最长相等真前缀和真后缀 → 长度 $L$ → $+1$ 填入 <code>next[j]</code></b>。</p>
<h4>0 起始怎么换算？（考试中两种写法都常见）</h4>
<p>设模式串字符在 C 代码中存于 <code>T[0..m-1]</code>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>约定</th><th>形式</th><th><code>abaabcac</code> 例子</th><th>使用说明</th></tr></thead><tbody>
<tr><td>教材 1 起始 <code>next1[1..m]</code></td><td><code>next1[1]=0</code>；<code>next1[j]=L(T[1..j-1])+1</code></td><td><code>0 1 1 2 2 3 1 2</code></td><td>本文手算主用</td></tr>
<tr><td>0 起始回退数组 <code>next0[0..m-1]</code></td><td>仅把下标左移：<code>next0[i]=next1[i+1]-1</code></td><td><code>-1 0 0 1 1 2 0 1</code></td><td>代码里 <code>j=next0[j]</code>，<code>j=-1</code> 时 <code>i++,j++</code></td></tr>
<tr><td>有些题库直接写在 0 号槽里的“next 表”</td><td>把 <code>next1[1..m]</code> 原值依次填入槽 <code>0..m-1</code>，首项是 0</td><td><code>0 1 1 2 2 3 1 2</code></td><td>本质还是教材 <code>next1</code>，不要直接拿去做 0 起始回退，否则全体差 1</td></tr>
</tbody></table></div>
<p><b>换算公式</b>：$\text{next0}[i]=\text{next1}[i+1]-1$。代码风格不同时，必须检查“数组首项是 0 还是 -1、下标是从 0 还是 1 开始”。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>4.3.3 <code>next</code> 手算模板与 4 个逐位示例</h3>
  <div class="prose">
<p>手算表格统一列：<code>j</code>、<code>T[j]</code>、<b>j 前面的前缀</b> <code>T[1..j-1]</code>、最长相等真前缀=真后缀、长度 $L$、<code>next[j]</code>、<code>nextval[j]</code>。<code>nextval</code> 的求法在后面单独说明，表中一并给出最终值方便核对。</p>
<h4>示例 A：<code>T = &quot;abaabcac&quot;</code>（8 个字符）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>j</th><th class="c">T[j]</th><th>前缀 \(T[1..j-1]\)</th><th>最长相等真前缀=真后缀</th><th>L</th><th>next[j]</th><th>nextval[j]</th></tr></thead><tbody>
<tr><td>1</td><td class="c">a</td><td>空串（特殊规定）</td><td>—</td><td>—</td><td><b>0</b></td><td>0</td></tr>
<tr><td>2</td><td class="c">b</td><td><code>a</code></td><td>无（长度 0）</td><td>0</td><td><b>1</b></td><td>1</td></tr>
<tr><td>3</td><td class="c">a</td><td><code>ab</code></td><td>无（<code>a</code>≠<code>b</code>）</td><td>0</td><td><b>1</b></td><td>0</td></tr>
<tr><td>4</td><td class="c">a</td><td><code>aba</code></td><td><code>a</code></td><td>1</td><td><b>2</b></td><td>2</td></tr>
<tr><td>5</td><td class="c">b</td><td><code>abaa</code></td><td><code>a</code></td><td>1</td><td><b>2</b></td><td>1</td></tr>
<tr><td>6</td><td class="c">c</td><td><code>abaab</code></td><td><code>ab</code></td><td>2</td><td><b>3</b></td><td>3</td></tr>
<tr><td>7</td><td class="c">a</td><td><code>abaabc</code></td><td>无（首 <code>a</code> 尾 <code>c</code>）</td><td>0</td><td><b>1</b></td><td>0</td></tr>
<tr><td>8</td><td class="c">c</td><td><code>abaabca</code></td><td><code>a</code></td><td>1</td><td><b>2</b></td><td>2</td></tr>
</tbody></table></div>
<p>所以：</p>
<div class="formula">$$
\text{next}[1..8]=(0,1,1,2,2,3,1,2)
$$</div>
<p>对应的 0 起始回退数组为：</p>
<div class="formula">$$
\text{next0}[0..7]=(-1,0,0,1,1,2,0,1).
$$</div>
<p>逐位核对第 6 位：$j=6$ 时看前 5 个字符 <code>abaab</code>，前缀 <code>ab</code> = 后缀 <code>ab</code>，长度 2，故 <code>next[6]=2+1=3</code>。这正是 KMP 失配后能“利用已匹配信息”的地方。</p>
<h4>示例 B：<code>T = &quot;ababaaababaa&quot;</code>（12 个字符，题库高频）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>j</th><th class="c">T[j]</th><th>前缀 \(T[1..j-1]\)</th><th>最长相等真前缀=真后缀</th><th>L</th><th>next[j]</th><th>nextval[j]</th></tr></thead><tbody>
<tr><td>1</td><td class="c">a</td><td>空串（特殊规定）</td><td>—</td><td>—</td><td><b>0</b></td><td>0</td></tr>
<tr><td>2</td><td class="c">b</td><td><code>a</code></td><td>无</td><td>0</td><td><b>1</b></td><td>1</td></tr>
<tr><td>3</td><td class="c">a</td><td><code>ab</code></td><td>无</td><td>0</td><td><b>1</b></td><td>0</td></tr>
<tr><td>4</td><td class="c">b</td><td><code>aba</code></td><td><code>a</code></td><td>1</td><td><b>2</b></td><td>1</td></tr>
<tr><td>5</td><td class="c">a</td><td><code>abab</code></td><td><code>ab</code></td><td>2</td><td><b>3</b></td><td>0</td></tr>
<tr><td>6</td><td class="c">a</td><td><code>ababa</code></td><td><code>aba</code></td><td>3</td><td><b>4</b></td><td>4</td></tr>
<tr><td>7</td><td class="c">a</td><td><code>ababaa</code></td><td><code>a</code></td><td>1</td><td><b>2</b></td><td>2</td></tr>
<tr><td>8</td><td class="c">b</td><td><code>ababaaa</code></td><td><code>a</code></td><td>1</td><td><b>2</b></td><td>1</td></tr>
<tr><td>9</td><td class="c">a</td><td><code>ababaaab</code></td><td><code>ab</code></td><td>2</td><td><b>3</b></td><td>0</td></tr>
<tr><td>10</td><td class="c">b</td><td><code>ababaaaba</code></td><td><code>aba</code></td><td>3</td><td><b>4</b></td><td>1</td></tr>
<tr><td>11</td><td class="c">a</td><td><code>ababaaabab</code></td><td><code>abab</code></td><td>4</td><td><b>5</b></td><td>0</td></tr>
<tr><td>12</td><td class="c">a</td><td><code>ababaaababa</code></td><td><code>ababa</code></td><td>5</td><td><b>6</b></td><td>4</td></tr>
</tbody></table></div>
<p>所以：</p>
<div class="formula">$$
\text{next}[1..12]=(0,1,1,2,3,4,2,2,3,4,5,6),
$$</div>
<div class="formula">$$\text{next0}[0..11]=(-1,0,0,1,2,3,1,1,2,3,4,5).$$</div>
<p>注意第 7、8 位：虽然 <code>ababaaa</code> 前 6 位有很长的重复结构，但<b>看的是 <code>T[j]</code> 前面的整个前缀</b>，第 7 位前缀 <code>ababaa</code> 的最长相等真前后缀只有 <code>a</code>，所以 <code>next[7]=2</code>，不要误写成 5。</p>
<h4>示例 C：<code>T = &quot;aaaab&quot;</code>（5 个字符，连续重复型）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>j</th><th class="c">T[j]</th><th>前缀 \(T[1..j-1]\)</th><th>最长相等真前缀=真后缀</th><th>L</th><th>next[j]</th><th>nextval[j]</th></tr></thead><tbody>
<tr><td>1</td><td class="c">a</td><td>空串（特殊规定）</td><td>—</td><td>—</td><td><b>0</b></td><td>0</td></tr>
<tr><td>2</td><td class="c">a</td><td><code>a</code></td><td>无（真前缀不能取整个串）</td><td>0</td><td><b>1</b></td><td>0</td></tr>
<tr><td>3</td><td class="c">a</td><td><code>aa</code></td><td><code>a</code></td><td>1</td><td><b>2</b></td><td>0</td></tr>
<tr><td>4</td><td class="c">a</td><td><code>aaa</code></td><td><code>aa</code></td><td>2</td><td><b>3</b></td><td>0</td></tr>
<tr><td>5</td><td class="c">b</td><td><code>aaaa</code></td><td><code>aaa</code></td><td>3</td><td><b>4</b></td><td>4</td></tr>
</tbody></table></div>
<p>所以：</p>
<div class="formula">$$
\text{next}[1..5]=(0,1,2,3,4),\qquad
\text{next0}[0..4]=(-1,0,1,2,3),
$$</div>
<div class="formula">$$\text{nextval}[1..5]=(0,0,0,0,4).$$</div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b>：第 2 位 <code>j=2</code> 时前缀只有 <code>a</code>，严格真前缀不能等于自身，所以 $L=0$，<code>next[2]=1</code> 永远成立；不要写成 <code>next[2]=2</code>。</div></div></div></div>
<h4>示例 D：<code>T = &quot;abcabca&quot;</code>（7 个字符，非连续重复）</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>j</th><th class="c">T[j]</th><th>前缀 \(T[1..j-1]\)</th><th>最长相等真前缀=真后缀</th><th>L</th><th>next[j]</th><th>nextval[j]</th></tr></thead><tbody>
<tr><td>1</td><td class="c">a</td><td>空串（特殊规定）</td><td>—</td><td>—</td><td><b>0</b></td><td>0</td></tr>
<tr><td>2</td><td class="c">b</td><td><code>a</code></td><td>无</td><td>0</td><td><b>1</b></td><td>1</td></tr>
<tr><td>3</td><td class="c">c</td><td><code>ab</code></td><td>无</td><td>0</td><td><b>1</b></td><td>1</td></tr>
<tr><td>4</td><td class="c">a</td><td><code>abc</code></td><td>无</td><td>0</td><td><b>1</b></td><td>0</td></tr>
<tr><td>5</td><td class="c">b</td><td><code>abca</code></td><td><code>a</code></td><td>1</td><td><b>2</b></td><td>1</td></tr>
<tr><td>6</td><td class="c">c</td><td><code>abcab</code></td><td><code>ab</code></td><td>2</td><td><b>3</b></td><td>1</td></tr>
<tr><td>7</td><td class="c">a</td><td><code>abcabc</code></td><td><code>abc</code></td><td>3</td><td><b>4</b></td><td>0</td></tr>
</tbody></table></div>
<p>所以：</p>
<div class="formula">$$
\text{next}[1..7]=(0,1,1,1,2,3,4),\qquad
\text{nextval}[1..7]=(0,1,1,0,1,1,0).
$$</div>
<p>这个例子用来练“前缀和后缀不相邻也能相等”：第 6 位前缀 <code>abcab</code> 的后缀 <code>ab</code> 与前缀 <code>ab</code> 相等，所以 <code>next[6]=3</code>。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>4.3.4 <code>nextval</code> 修正数组手算：为什么、怎么改</h3>
  <div class="prose">
<p><code>next</code> 有时会让程序做“明知会失败的比较”。例如 <code>T=&quot;aaaab&quot;</code>，若在 $j=2$ 处失配，按 <code>next[2]=1</code> 退到第 1 位，但 $T[2]$ 和 $T[1]$ 都是 <code>a</code>，刚才已经知道当前主串字符不等于 <code>a</code>，再比一次必然仍失配，白比一遍。<code>nextval</code> 的作用就是：<b>如果退回去的那个字符和自己相同，就继续沿着 <code>next</code> 往前跳，直到落到一个不同字符或 0</b>。</p>
<p>手算规则（1 起始）：</p>
<div class="formula">$$
\text{nextval}[1]=0;\qquad
\text{nextval}[j]=
\begin{cases}
\text{nextval}[\text{next}[j]], &amp; T[j]=T[\text{next}[j]]\\[2pt]
\text{next}[j], &amp; T[j]\ne T[\text{next}[j]]
\end{cases}\quad(j\ge2)
$$</div>
<div class="formula"><p>记法：先算好 <code>next</code>；对每个 $j\ge2$，比较 <b>$T[j]$</b> 与 <b>$T[\text{next}[j]]$</b>。相等就“继承”那个位置的 <code>nextval</code>；不等就原样抄 <code>next[j]</code>。如果换成 0 起始代码，同样有 $\text{nextval0}[i]=\text{nextval1}[i+1]-1$。</p></div>
<h4><code>abaabcac</code> 的 <code>nextval</code> 逐位表</h4>
<p><code>next = (0,1,1,2,2,3,1,2)</code>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>j</th><th class="c">T[j]</th><th>next[j]</th><th class="c">T[next[j]]</th><th class="c">二者相等？</th><th>nextval[j] 的来历</th></tr></thead><tbody>
<tr><td>1</td><td class="c">a</td><td>0</td><td class="c">—</td><td class="c">—</td><td>规定 <b>0</b></td></tr>
<tr><td>2</td><td class="c">b</td><td>1</td><td class="c">T[1]=a</td><td class="c">否</td><td>抄 next[2] = <b>1</b></td></tr>
<tr><td>3</td><td class="c">a</td><td>1</td><td class="c">T[1]=a</td><td class="c">是</td><td>继承 nextval[1] = <b>0</b></td></tr>
<tr><td>4</td><td class="c">a</td><td>2</td><td class="c">T[2]=b</td><td class="c">否</td><td>抄 next[4] = <b>2</b></td></tr>
<tr><td>5</td><td class="c">b</td><td>2</td><td class="c">T[2]=b</td><td class="c">是</td><td>继承 nextval[2] = <b>1</b></td></tr>
<tr><td>6</td><td class="c">c</td><td>3</td><td class="c">T[3]=a</td><td class="c">否</td><td>抄 next[6] = <b>3</b></td></tr>
<tr><td>7</td><td class="c">a</td><td>1</td><td class="c">T[1]=a</td><td class="c">是</td><td>继承 nextval[1] = <b>0</b></td></tr>
<tr><td>8</td><td class="c">c</td><td>2</td><td class="c">T[2]=b</td><td class="c">否</td><td>抄 next[8] = <b>2</b></td></tr>
</tbody></table></div>
<p>所以 <code>nextval = (0,1,0,2,1,3,0,2)</code>。</p>
<h4><code>ababaaababaa</code> 的 <code>nextval</code> 逐位表</h4>
<p><code>next = (0,1,1,2,3,4,2,2,3,4,5,6)</code>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>j</th><th class="c">T[j]</th><th>next[j]</th><th class="c">T[next[j]]</th><th class="c">相等？</th><th>nextval[j]</th></tr></thead><tbody>
<tr><td>1</td><td class="c">a</td><td>0</td><td class="c">—</td><td class="c">—</td><td><b>0</b></td></tr>
<tr><td>2</td><td class="c">b</td><td>1</td><td class="c">a</td><td class="c">否</td><td><b>1</b></td></tr>
<tr><td>3</td><td class="c">a</td><td>1</td><td class="c">a</td><td class="c">是</td><td>nextval[1]=<b>0</b></td></tr>
<tr><td>4</td><td class="c">b</td><td>2</td><td class="c">b</td><td class="c">是</td><td>nextval[2]=<b>1</b></td></tr>
<tr><td>5</td><td class="c">a</td><td>3</td><td class="c">a</td><td class="c">是</td><td>nextval[3]=<b>0</b></td></tr>
<tr><td>6</td><td class="c">a</td><td>4</td><td class="c">b</td><td class="c">否</td><td><b>4</b></td></tr>
<tr><td>7</td><td class="c">a</td><td>2</td><td class="c">b</td><td class="c">否</td><td><b>2</b></td></tr>
<tr><td>8</td><td class="c">b</td><td>2</td><td class="c">b</td><td class="c">是</td><td>nextval[2]=<b>1</b></td></tr>
<tr><td>9</td><td class="c">a</td><td>3</td><td class="c">a</td><td class="c">是</td><td>nextval[3]=<b>0</b></td></tr>
<tr><td>10</td><td class="c">b</td><td>4</td><td class="c">b</td><td class="c">是</td><td>nextval[4]=<b>1</b></td></tr>
<tr><td>11</td><td class="c">a</td><td>5</td><td class="c">a</td><td class="c">是</td><td>nextval[5]=<b>0</b></td></tr>
<tr><td>12</td><td class="c">a</td><td>6</td><td class="c">a</td><td class="c">是</td><td>nextval[6]=<b>4</b></td></tr>
</tbody></table></div>
<p>所以 <code>nextval = (0,1,0,1,0,4,2,1,0,1,0,4)</code>。</p>
<h4><code>aaaab</code> 的 <code>nextval</code></h4>
<p><code>next = (0,1,2,3,4)</code>。逐位：$j=2$ 时 <code>T[2]=a=T[1]</code> → <code>nextval[2]=nextval[1]=0</code>；$j=3$ 时 <code>a=T[2]</code> → <code>nextval[3]=nextval[2]=0</code>；$j=4$ 时 <code>a=T[3]</code> → 0；$j=5$ 时 <code>T[5]=b ≠ T[4]=a</code> → <code>nextval[5]=next[5]=4</code>。即</p>
<div class="formula">$$
\text{nextval}[1..5]=(0,0,0,0,4).
$$</div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>求 <code>nextval[j]</code> 时比较的是 $T[j]$ 与 $T[\text{next}[j]]$，<b>不是</b> $T[j-1]$ 与 $T[j]$。</li>
<li>相等时继承的是 <code>nextval[next[j]]</code>，不是 <code>next[next[j]]</code>，更不是把 <code>next[j]</code> 减 1。</li>
<li><code>nextval[1]</code> 永远是 0；<code>nextval</code> 首项之后可能出现多个 0，因此 <code>nextval[2]</code> 不一定是 1（如 <code>aaaab</code> 中 <code>nextval[2]=0</code>）。</li>
<li>教材 PPT 与不少讲义里 <code>get_nextval</code> 有把 <code>=</code> 印成 <code>==</code> 的笔误，下面代码已修正为赋值。</li>
</ol></div></div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>4.3.5 <code>get_next</code>、<code>get_nextval</code>、<code>Index_KMP</code> 代码模板</h3>
  <div class="prose">
<p>以下保持教材风格，串字符存放在 <code>ch[1..length]</code>，<code>next</code> 也 1 起始；注释逐行说明。</p>
<div class="code-slot" data-code="c1"></div>
<p><code>get_next</code> 的本质是“模式串自己和自己做 KMP”：<code>i</code> 是主串指针，<code>j</code> 是模式串指针；当 <code>j==0</code> 时说明连首字符都匹配不上，两个指针一起前进。</p>
<div class="code-slot" data-code="c2"></div>
<div class="code-slot" data-code="c3"></div>
<div class="formula"><p><b>技巧</b>：实际笔试偶尔给 0 起始代码 <code>while(i&lt;n &amp;&amp; j&lt;m){ if(j==-1||s[i]==t[j]){i++;j++;} else j=next0[j]; }</code>。把本文 <code>next1</code> 每个值减 1、首项改为 <code>-1</code> 就是 <code>next0</code>；两种代码不能混用同一数组。</p></div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>4.3.6 KMP 匹配过程逐趟手算（<code>i</code> 绝不放小）</h3>
  <div class="prose">
<p><b>例</b>：$S=\text{"acabaabaabcacaabc"}$（长度 17），$T=\text{"abaabcac"}$（长度 8，<code>next=(0,1,1,2,2,3,1,2)</code>），从 <code>pos=1</code> 开始。为方便画对齐，下面主串下标从 1 开始写：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">位置:  1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17
S   :  a c a b a a b a a  b  c  a  c  a  a  b  c
T   :  a b a a b c a c  （模式串，长度 8）</pre>
<div class="tb-wrap"><table class="tb"><thead><tr><th>阶段</th><th>当前对齐起点</th><th>起点状态 $(i,j)$</th><th>本阶段逐次比较（字符相等/不等）</th><th>失配后的动作</th><th>阶段结束状态</th></tr></thead><tbody>
<tr><td>第 1 段</td><td>1</td><td>$(1,1)$</td><td><code>S1=a</code> 与 <code>T1=a</code> 相等 → $(2,2)$；<code>S2=c</code> 与 <code>T2=b</code> <b>失配</b> → 回退 <code>j=next[2]=1</code>；再比 <code>S2=c</code> 与 <code>T1=a</code> <b>又失配</b> → <code>j=next[1]=0</code></td><td><code>j==0</code>：执行 <code>++i; ++j</code>，即 i 到 3、j 到 1（主串指针 i <b>只前进，没回退</b>）</td><td>$i=3,j=1$</td></tr>
<tr><td>第 2 段</td><td>3（=i-j+1）</td><td>$(3,1)$</td><td><code>S3/T1=a=a</code>、<code>S4/T2=b=b</code>、<code>S5/T3=a=a</code>、<code>S6/T4=a=a</code>、<code>S7/T5=b=b</code> 连续 5 次相等，到达 $(8,6)$；<code>S8=a</code> 与 <code>T6=c</code> <b>失配</b></td><td>回退 <code>j=next[6]=3</code>，i 仍为 8；此时逻辑对齐起点变为 $i-j+1=8-3+1=6$</td><td>$i=8,j=3$</td></tr>
<tr><td>第 3 段</td><td>6</td><td>$(8,3)$</td><td><code>S8/T3=a=a</code>、<code>S9/T4=a=a</code>、<code>S10/T5=b=b</code>、<code>S11/T6=c=c</code>、<code>S12/T7=a=a</code>、<code>S13/T8=c=c</code> 连续 6 次相等 → $(14,9)$</td><td><code>j=9&gt;8</code>，匹配成功，返回 <code>i-T.length=14-8=6</code></td><td>返回 6</td></tr>
</tbody></table></div>
<p>核对：主串第 6~13 个字符正是 <code>a b a a b c a c = T</code>。整个过程中 <code>i</code> 的变化为 $1\to2\to3\to8\to14$，<b>从未减小</b>；只有在失配时调整 <code>j</code>。这正是 KMP 与 BF 的本质区别。</p>
<p>若 $T$ 在 $S$ 中完全不出现，循环最终因 <code>i&gt;S.length</code> 结束并返回 0。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.3.7 复杂度与 BF/KMP 对照</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>算法</th><th>主串指针 <code>i</code></th><th>失配时动作</th><th>求 next 开销</th><th>匹配开销</th><th>总时间</th><th>空间</th></tr></thead><tbody>
<tr><td>BF</td><td>会回退到 <code>i-j+2</code></td><td>主串退回起点后一位，<code>j=1</code></td><td>无</td><td>最坏 $(n-m+1)m$</td><td>最坏 $O(nm)$，平均接近 $O(n+m)$</td><td>$O(1)$</td></tr>
<tr><td>KMP（用 next）</td><td><b>不回退</b></td><td><code>j=next[j]</code>；<code>j=0</code> 时 i、j 共同前进</td><td>$O(m)$</td><td>$O(n)$</td><td>$O(n+m)$</td><td>$O(m)$ 存 next</td></tr>
<tr><td>KMP（用 nextval）</td><td><b>不回退</b></td><td><code>j=nextval[j]</code>，跳过必然重复失配的位置</td><td>$O(m)$</td><td>$\le O(n)$，常数更小</td><td>$O(n+m)$</td><td>$O(m)$</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li><code>next</code> 的时间复杂度是 $O(m)$ 不是 $O(m^2)$：while 循环里 i 只增不减，j 回退总次数不超过 i 增加次数。</li>
<li>KMP 总复杂度 $O(n+m)$，不要答成 $O(nm)$；空间 $O(m)$，不要漏掉 next 数组。</li>
<li>手算 KMP 时，失配后要让 <code>i</code> 保持不变、只换 <code>j</code>；只有当 <code>j=0</code> 时（教材写法）才执行 <code>i++、j++</code>，等价于“主串当前位已经确认和模式首字符不同，改从下一位和模式首位比”。</li>
<li>不同教材可能把 <code>next[1]</code> 定义为 -1（0 起始），做真题填空题时先看题目示例的首项是 0 还是 -1，再套用相应模板；本讲义主模板首项恒为 0。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s4-4 数组及其地址计算 ==================== */
  "s4-4": {
    html: String.raw`<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>4.4.1 直觉：多维数组怎么摊成一维内存</h3>
  <div class="prose">
<p>高级语言里的数组可以顺序存储，也可以链式存储；数据结构课重点研究<b>多维数组的顺序映像</b>。计算机内存是一维线性排布，要把二维数组 $A[m][n]$ 放进去，必须规定一个“展开顺序”：</p>
<ul>
<li><b>行优先（行序为主序，Row-major）</b>：先放完第 1 行，再放第 2 行……C、PASCAL 使用。  </li>
<li><b>列优先（列序为主序，Column-major）</b>：先放完第 1 列，再放第 2 列……FORTRAN 使用。</li>
</ul>
<p>公式推导只抓一句话：<b>先数“目标元素之前完整地放了多少个元素”，再乘每个元素的字节数 $L$，最后加基地址</b>。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.4.2 一维、二维、三维公式推导（先 0 起始）</h3>
  <div class="prose">
<p><b>一维数组</b> $a[0..n-1]$：首元素地址是 <code>base</code>（即 <code>LOC(a[0])</code>），每个元素占 $L$ 字节，则</p>
<div class="formula">$$
\text{LOC}(a[i])=\text{base}+iL.
$$</div>
<p>若下标从 1 开始且 <code>base</code> 是 $a[1]$ 的地址，则 $\text{LOC}(a[i])=\text{base}+(i-1)L$。<b>基地址对应哪个元素，必须从题意确定。</b></p>
<p><b>二维数组</b> $A[m][n]$（$m$ 行 $n$ 列，行下标 $0..m-1$，列下标 $0..n-1$），<code>LOC(A[0][0])=base</code>：</p>
<ul>
<li><b>行优先</b>：元素 $A[i][j]$ 之前有 $i$ 整行，每行 $n$ 个，共 $i\cdot n$ 个；第 $i$ 行内 $A[i][j]$ 前面还有 $j$ 个。总偏移元素数 $=i n+j$，因此</li>
</ul>
<div class="formula">$$
\boxed{\text{LOC}(A[i][j])=\text{base}+(i\cdot n+j)\,L}\qquad(0\text{ 起始行优先})
$$</div>
<ul>
<li><b>列优先</b>：元素 $A[i][j]$ 之前有 $j$ 整列，每列 $m$ 个，共 $j\cdot m$ 个；第 $j$ 列内该元素前面还有 $i$ 个。总偏移 $=jm+i$，因此</li>
</ul>
<div class="formula">$$
\boxed{\text{LOC}(A[i][j])=\text{base}+(j\cdot m+i)\,L}\qquad(0\text{ 起始列优先})
$$</div>
<p><b>若题目下标从 1 开始</b>：$A[1..m][1..n]$，并说“首元素地址（即 $A[1][1]$ 的地址）为 base”，只需把上面公式中的 $i,j$ 换成 $i-1,j-1$（行数 $m$、列数 $n$ 不变）：</p>
<div class="formula">$$
\boxed{\text{行优先：LOC}(A[i][j])=\text{base}+\big((i-1)n+(j-1)\big)L}
$$</div>
<div class="formula">$$
\boxed{\text{列优先：LOC}(A[i][j])=\text{base}+\big((j-1)m+(i-1)\big)L}
$$</div>
<p><b>三维数组</b> $A[m_1][m_2][m_3]$，0 起始、行/页优先（先第 1 维、再第 2 维、最后第 3 维，即页→行→列）：</p>
<div class="formula">$$
\text{LOC}(A[i][j][k])=\text{base}+\big(i\cdot m_2 m_3+j\cdot m_3+k\big)L.
$$</div>
<p>推导：前面有 $i$ 页，每页 $m_2m_3$ 个；本页前面有 $j$ 行，每行 $m_3$ 个；本行前面有 $k$ 个。若 1 起始，把每个下标各减 1 即可。</p>
<p><b>$n$ 维数组</b> $A[m_1][m_2]\cdots[m_n]$，0 起始、按第 1 维到第 $n$ 维顺序存储：</p>
<div class="formula">$$
\text{LOC}(A[i_1,i_2,\ldots,i_n])=\text{base}+\left(\sum_{k=1}^{n} i_k\prod_{r=k+1}^{n}m_r\right)L
$$</div>
<p>（约定空乘积 $\prod_{r=n+1}^n m_r=1$）。核心仍是“<b>高维前面每一维的块大小 = 后面所有维长度之积</b>”。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.4.3 三个典型算例（注意 0/1 起始）</h3>
  <div class="prose">
<p><b>例 1（PPT 原题，0 起始）</b>：二维数组 $A[10][20]$ 每元素占 2 字节，<code>LOC(A[0][0])=100</code>。求行优先和列优先存时 $A[6][6]$ 的地址。</p>
<ul>
<li>$m=10$ 行，$n=20$ 列，$L=2$。</li>
<li>行优先：前面 $6$ 整行（$6\times20=120$ 个）加本行前 6 个，共 $126$ 个；  <br>$\text{LOC}=100+126\times2=100+252=\mathbf{352}$。</li>
<li>列优先：前面 $6$ 整列（$6\times m=6\times10=60$ 个）加本列前 6 个，共 $66$ 个；  <br>$\text{LOC}=100+66\times2=100+132=\mathbf{232}$。</li>
</ul>
<p><b>例 2（PPT 反推列数）</b>：$A[m][n]$ 行优先存储，每元素占 1 个单元，<code>LOC(A[0][0])=644</code>，已知 <code>LOC(A[2][2])=676</code>，求 $n$ 及 <code>LOC(A[3][3])</code>。</p>
<ul>
<li>行优先偏移：$\text{LOC}(A[2][2])=644+(2n+2)\times1=676$，所以 $2n+2=32$，$n=15$。</li>
<li>于是 $\text{LOC}(A[3][3])=644+(3\times15+3)\times1=644+48=\mathbf{692}$。</li>
</ul>
<p><b>例 3（2019 年真题填空，1 起始）</b>：$A[1..100,1..100]$ 每个元素占 2 个存储单元，基地址为 10，行优先，求 $A[5][5]$ 存储首地址。</p>
<ul>
<li>行列都是 100，$i=5,j=5$。$A[1][1]$ 在地址 10。</li>
<li>前面完整 4 行：$4\times100=400$ 个；本行前面 4 个：共 $404$ 个元素。</li>
<li>$\text{LOC}=10+404\times2=10+808=\mathbf{818}$。</li>
</ul>
<div class="formula"><p>如果题目说的是“基地址为 10”但数组是 $A[1..100,1..100]$，默认基地址是 $A[1][1]$ 的地址；若题目明确写“把 $A[0][0]$ 放在 10”却仍用 $1..100$ 下标，则属于不严谨题，按 $A[1][1]$ 理解即可。</p></div>
<p><b>反向题型</b>：给两个元素的地址求列数/元素大小。仍套同一个方程，两个未知量一般用两式相减消去 base。例如行优先 $A[0..m-1][0..n-1]$，已知 $A[0][0]$ 与 $A[2][2]$ 地址差为每元素 1 字节的 32，则 $2n+2=32$。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.4.4 0 起始与 1 起始对照表</h3>
  <div class="prose">
<div class="tb-wrap"><table class="tb"><thead><tr><th>项目</th><th>下标 0 起始，<code>base</code> 是 <code>A[0][0]</code> 地址</th><th>下标 1 起始，<code>base</code> 是 <code>A[1][1]</code> 地址</th></tr></thead><tbody>
<tr><td>行优先偏移（单位：元素）</td><td>$i\,n+j$</td><td>$(i-1)n+(j-1)$</td></tr>
<tr><td>行优先地址</td><td>$\text{base}+(i n+j)L$</td><td>$\text{base}+((i-1)n+(j-1))L$</td></tr>
<tr><td>列优先偏移（单位：元素）</td><td>$j\,m+i$</td><td>$(j-1)m+(i-1)$</td></tr>
<tr><td>列优先地址</td><td>$\text{base}+(j m+i)L$</td><td>$\text{base}+((j-1)m+(i-1))L$</td></tr>
<tr><td>常见写法</td><td><code>A[10][20]</code> 且指 0~9、0~19 行</td><td><code>A[1..100][1..100]</code></td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>行列数别混：$A[m][n]$ 行优先每行有 $n$ 个，所以乘的是列数 $n$；列优先每列有 $m$ 个，乘的是行数 $m$。</li>
<li>题目写 <code>A[10][20]</code> 往往表示“10 行 20 列”，不一定说下标从 10 开始；看“0起始/1起始”的文字或区间写法 <code>A[1..100,1..100]</code>。</li>
<li>乘完偏移元素数后不要忘记再乘“每个元素占的字节数 $L$”。</li>
<li>题库里曾出现 <code>A[0..5,0..6]</code> 每元素 5 字节、基址 1000 求 <code>A[5][5]</code> 行优先地址的题，按公式应为 $1000+(5\times7+5)\times5=1200$（该题选项给到 1205 等，属于题库答案/题干有误）；考试时按公式与题面行列范围老实推导，若选项无 1200 可检查是否把列数误看成 6。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s4-5 特殊矩阵的压缩存储 ==================== */
  "s4-5": {
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.5.1 压缩存储到底在压什么</h3>
  <div class="prose">
<p>矩阵是一个二维数组。若 $n\times n$ 矩阵中大量元素值相同（如对称矩阵上下三角相等、三角矩阵的一半全为常数 $c$），就没必要每个位置都存。<b>压缩存储 = 相同的多个元素只存一份；若是稀疏矩阵，则零元素不存，只存非零元。</b> 常考三类：对称矩阵、三角矩阵、带状矩阵（尤其是三对角矩阵）。</p>
<p>做所有压缩题都按同一个套路：<b>① 只把需要单独存储的那部分按某顺序排成一列；② 数目标元素前面有多少个元素；③ 得到 1 起始下标 $k$，若一维数组 0 起始存储则再减 1。</b></p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.5.2 对称矩阵</h3>
  <div class="prose">
<p>设 $A$ 是 $n\times n$ 对称矩阵，即 $a_{ij}=a_{ji}$。只需存下三角（含主对角线）共</p>
<div class="formula">$$
1+2+\cdots+n=\frac{n(n+1)}{2}
$$</div>
<p>个元素。把这些元素<b>按行优先</b>存入一维数组 <code>sa[1..n(n+1)/2]</code>：</p>
<div class="formula">$$
\begin{array}{cccc}
a_{11} &amp; &amp; &amp;\\
a_{21} &amp; a_{22} &amp; &amp;\\
a_{31} &amp; a_{32} &amp; a_{33} &amp;\\
\vdots &amp; \vdots &amp; \vdots &amp; \ddots
\end{array}
$$</div>
<p><b>推导</b>：若 $i\ge j$（元素在下三角或对角线上），在它前面有第 $1\sim i-1$ 行，共 $1+2+\cdots+(i-1)=\frac{i(i-1)}{2}$ 个元素；第 $i$ 行内从 $a_{i1}$ 到 $a_{ij}$ 有 $j$ 个，所以</p>
<div class="formula">$$
k=\frac{i(i-1)}{2}+j,\qquad i\ge j.
$$</div>
<p>若 $i&lt;j$（元素在上三角），利用对称性 $a_{ij}=a_{ji}$，交换行列得</p>
<div class="formula">$$
k=\frac{j(j-1)}{2}+i,\qquad i&lt;j.
$$</div>
<p>合并写法（1 起始 $k$）：</p>
<div class="formula">$$
\boxed{k=
\begin{cases}
\dfrac{i(i-1)}{2}+j, &amp; i\ge j,\\[6pt]
\dfrac{j(j-1)}{2}+i, &amp; i&lt;j.
\end{cases}}
$$</div>
<p><b>算例</b>：$n=4$，按行存下三角，1 起始下标排列为</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>元素</th><th>$a_{11}$</th><th>$a_{21}$</th><th>$a_{22}$</th><th>$a_{31}$</th><th>$a_{32}$</th><th>$a_{33}$</th><th>$a_{41}$</th><th>$a_{42}$</th><th>$a_{43}$</th><th>$a_{44}$</th></tr></thead><tbody>
<tr><td>下标 $k$</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
</tbody></table></div>
<ul>
<li>求 $a_{34}$：因 $3&lt;4$，用对称元素 $a_{43}$：$k=\frac{4\times3}{2}+3=9$。</li>
<li>求 $a_{24}$：$k=\frac{4\times3}{2}+2=8$。</li>
<li>若一维数组 <code>B[0..n(n+1)/2-1]</code> 从 0 开始存，则 $a_{34}$ 在 <code>B[8]</code>，即 0 起始下标 = 上式 $k-1$。</li>
</ul>
<p><b>常考填空</b>：10 阶对称矩阵按行存下三角（含对角线）至少需要 $\frac{10\times11}{2}=\mathbf{55}$ 个存储单元；若题目存的是上三角，公式改为 $i\le j$ 时 $k=\frac{i(i-1)}{2}+j$（行优先上三角）或按题目顺序；对称矩阵存上三角和存下三角元素个数一样。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.5.3 三角矩阵</h3>
  <div class="prose">
<p><b>（1）下三角矩阵</b>：主对角线以上（不含对角线）全部为同一个常数 $c$。存法：下三角（含对角线）照上面行优先存，共 $\frac{n(n+1)}{2}$ 个；常数 $c$ 只占最后 <b>1</b> 个位置，所以总长度</p>
<div class="formula">$$
\frac{n(n+1)}{2}+1.
$$</div>
<p>1 起始下标：</p>
<div class="formula">$$
\boxed{
k=
\begin{cases}
\dfrac{i(i-1)}{2}+j, &amp; i\ge j\quad(\text{下三角及对角线}),\\[6pt]
\dfrac{n(n+1)}{2}+1, &amp; i&lt;j\quad(\text{同一个常数 }c).
\end{cases}}
$$</div>
<p><b>（2）上三角矩阵</b>：主对角线以下（不含对角线）全为同一个常数 $c$。按行优先存上三角（含对角线），第 $1$ 行有 $n$ 个，第 $2$ 行有 $n-1$ 个，……，第 $i-1$ 行有 $n-i+2$ 个。前面完整行共有</p>
<div class="formula">$$
n+(n-1)+\cdots+(n-i+2)=\frac{(i-1)(2n-i+2)}{2}
$$</div>
<p>个元素；第 $i$ 行从 $a_{ii}$ 开始，到 $a_{ij}$ 前面有 $j-i$ 个，再加自己占第 $j-i+1$ 个：</p>
<div class="formula">$$
\boxed{
k=
\begin{cases}
\dfrac{(i-1)(2n-i+2)}{2}+j-i+1, &amp; i\le j\quad(\text{上三角及对角线}),\\[6pt]
\dfrac{n(n+1)}{2}+1, &amp; i&gt;j\quad(\text{同一个常数 }c).
\end{cases}}
$$</div>
<p><b>算例</b>：$n=4$ 上三角按行优先：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>元素</th><th>$a_{11}$</th><th>$a_{12}$</th><th>$a_{13}$</th><th>$a_{14}$</th><th>$a_{22}$</th><th>$a_{23}$</th><th>$a_{24}$</th><th>$a_{33}$</th><th>$a_{34}$</th><th>$a_{44}$</th><th>常数 $c$</th></tr></thead><tbody>
<tr><td>$k$</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td></tr>
</tbody></table></div>
<p>验证 $a_{23}$：$\frac{(2-1)(8-2+2)}{2}+3-2+1=\frac{8}{2}+2=6$，与表一致。 若题中下三角矩阵只问“压缩后需要多少元素”，注意是 $\frac{n(n+1)}{2}+1$（多了放常数 $c$ 的 1 个位置）；如果题目说“常数 $c$ 不存/已知”，则另当别论，按题目。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.5.4 带状矩阵（重点：三对角矩阵）</h3>
  <div class="prose">
<p><b>定义</b>：所有非零元素集中在主对角线两侧的若干条对角线上。若 $|i-j|\le b$，称为半带宽为 $b$ 的带状矩阵，共 $L=2b+1$ 条对角线；三对角矩阵对应 $b=1$（$L=3$）。</p>
<p><b>（1）三对角矩阵（最常考）</b>：只有 $|i-j|\le1$ 的元素可能非零，其余全 0。按行优先、只存带状区元素，第 $1$ 行有 2 个（$a_{11},a_{12}$），第 $2\sim n-1$ 行每行 3 个，第 $n$ 行有 2 个（$a_{n,n-1},a_{nn}$），总数</p>
<div class="formula">$$
2+3(n-2)+2=3n-2\qquad(n\ge2).
$$</div>
<p>排布示意（$n=5$）：</p>
<pre class="diagram" style="overflow-x:auto;padding:12px 14px;border-radius:10px;background:var(--hole);border:1px solid var(--line);font-family:var(--mono);font-size:12.4px;line-height:1.6;color:var(--ink);white-space:pre;margin:10px 0">行1: a11 a12
行2: a21 a22 a23
行3:     a32 a33 a34
行4:         a43 a44 a45
行5:             a54 a55
一维下标 k: 1  2  3  4  5  6  7  8  9 10 11 12 13</pre>
<p><b>映射公式推导（1 起始存储下标 $k$）</b>：对于带状区内元素 $1\le i,j\le n$ 且 $|i-j|\le1$。</p>
<ul>
<li>第 $i$ 行之前已放好的元素个数（$1\le i\le n-1$）：<br>$$<br>\text{before}(i)=<br>\begin{cases}<br>0, &amp; i=1,\\<br>2+3(i-2)=3i-4, &amp; 2\le i\le n-1.<br>\end{cases}<br>$$</li>
<li>第 $i$ 行（$1\le i\le n-1$）存放的列号从 $s_i=\max(1,i-1)$ 开始，所以 $a_{ij}$ 在本行内是第 $j-s_i+1$ 个。</li>
<li>$i=1$ 时：$k=0+(j-1+1)=j$，而 $2i+j-2=2+j-2=j$，公式成立。</li>
<li>$2\le i\le n-1$ 时：<br>$$<br>k=(3i-4)+\big(j-(i-1)+1\big)=3i-4+j-i+2=2i+j-2.<br>$$</li>
<li>$i=n$ 时：它前面有 $2+3(n-2)=3n-4$ 个，本行列号从 $s_n=n-1$ 开始，$k=(3n-4)+\big(j-(n-1)+1\big)=2n+j-2$，与 $2i+j-2$ 在 $i=n$ 时一致。因此所有带状区元素统一满足上面的公式。</li>
</ul>
<p>因此统一为</p>
<div class="formula">$$
\boxed{k=2i+j-2\quad(1\le i,j\le n,\ |i-j|\le1,\ 1\text{ 起始}).}
$$</div>
<p>若题目的一维数组 <code>B[0..3n-3]</code> 从 <b>0</b> 起始存储，则</p>
<div class="formula">$$
\boxed{\text{index}_0=k-1=2i+j-3.}
$$</div>
<p><b>真题算例</b>：100 阶三对角矩阵 $M$（$1\le i,j\le100$）按行优先压缩存入下标从 <b>0</b> 开始的一维数组 $N$，求 $m_{30,30}$ 在 $N$ 中的下标。</p>
<ul>
<li>$i=30,j=30$，满足 $|i-j|=0\le1$。</li>
<li>$k_{1\text{起始}}=2\times30+30-2=88$。</li>
<li>0 起始下标 $=88-1=\mathbf{87}$（或直接 $2\times30+30-3=87$）。真题选项选 87。</li>
</ul>
<p><b>（2）一般带状矩阵 $|i-j|\le b$</b>：每行不一定都是 $2b+1$ 个，边界行会少。稳妥做法是“数行”：</p>
<p>第 $r$ 行实际存放的元素列号范围是</p>
<div class="formula">$$
\max(1,r-b)\le j\le \min(n,r+b),
$$</div>
<p>所以第 $r$ 行元素个数</p>
<div class="formula">$$
\ell(r)=\min(n,r+b)-\max(1,r-b)+1.
$$</div>
<p>对于目标 $a_{ij}$（$|i-j|\le b$），它前面的元素总数为</p>
<div class="formula">$$
\text{before}(i)=\sum_{r=1}^{i-1}\ell(r),
$$</div>
<p>行内偏移为 $j-\max(1,i-b)+1$（从 1 计），于是 1 起始下标</p>
<div class="formula">$$
k=\sum_{r=1}^{i-1}\Big[\min(n,r+b)-\max(1,r-b)+1\Big]+\big(j-\max(1,i-b)+1\big).
$$</div>
<p>中间完整行也可用闭式加速：前 $b$ 行长度依次为 $b+1,b+2,\ldots,2b$，和为 $\frac{b(3b+1)}{2}$；从第 $b+1$ 行起（未接近底部时）每行 $2b+1$ 个。三对角 $b=1$ 代入即可得到上面的 $k=2i+j-2$。</p>
<p><b>（3）PPT 的另一种“按对角线存”方案</b>：若题目明确说“按对角线顺序存”，以 $L=2b+1$ 条对角线编号 $d=i-j\in[-b,b]$，每条对角线分配 $n$ 个槽位（不足补空），一维下标为</p>
<div class="formula">$$
k=(i-j+b)\,n+j\qquad(1\text{ 起始}),
$$</div>
<p>数组大小为 $(2b+1)n$。例如 $n=6,b=2$（五对角），$a_{33}$ 的 $d=0$：$k=(0+2)\times6+3=15$。这种方案不省掉每条对角线两端的空槽，和“紧凑按行存 $3n-2$ 个”是不同题设；<b>先看题目要求按行存还是按对角线存，再选公式</b>。</p>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li>所有公式默认 $i,j$ 是 <b>1 起始的逻辑下标</b>；若一维数组 0 起始还要减 1，若矩阵行列也 0 起始则先把 $i,j$ 各加 1 再套公式。</li>
<li>对称矩阵 $i&lt;j$ 时一定要交换 $i,j$；不要直接拿上三角位置代入下三角公式。</li>
<li>三角矩阵别忘常数 $c$ 的 1 个位置；公式算出的“最后一个位置”是 $\frac{n(n+1)}{2}+1$。</li>
<li>三对角矩阵的“0 起始下标”公式是 $2i+j-3$，不要与对称矩阵公式混淆。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s4-6 稀疏矩阵：三元组与十字链表 ==================== */
  "s4-6": {
    codes: {
      c1: { name: "s4_6_code1.c", src: String.raw`#define MAXSIZE 1000                 // 最多非零元个数
typedef int ElemType;                // 值类型
typedef struct {
    int i, j;                        // 非零元的行号、列号（约定从 1 开始）
    ElemType e;                      // 非零元的值
} Triple;
typedef struct {
    Triple data[MAXSIZE + 1];        // data[0] 可空出不用，data[1..tu] 存三元组
    int mu, nu, tu;                  // 行数、列数、非零元个数
} TSMatrix;` },
      c2: { name: "fasttransposesmatrix.c", src: String.raw`// 快速转置：A 为按行优先的三元组顺序表，T 为转置结果；下标约定 data[1..tu]
Status FastTransposeSMatrix(TSMatrix A, TSMatrix &T) {
    int col, p, q, t;
    int num[MAXSIZE], cpot[MAXSIZE];       // num[col] 列非零元个数；cpot[col] 本行起始写入位置
    T.mu = A.nu;                           // 转置后行数 = 原列数
    T.nu = A.mu;                           // 转置后列数 = 原行数
    T.tu = A.tu;                           // 非零元个数不变
    if (A.tu == 0) return OK;              // 空矩阵直接结束
    for (col = 1; col <= A.nu; ++col)      // 初始化 num
        num[col] = 0;
    for (t = 1; t <= A.tu; ++t)            // 扫 A 的三元组，统计每一列的非零元个数
        ++num[A.data[t].j];
    cpot[1] = 1;                           // 转置后第 1 行从 T.data[1] 开始放
    for (col = 2; col <= A.nu; ++col)      // 递推得到各行起始位置
        cpot[col] = cpot[col - 1] + num[col - 1];
    for (p = 1; p <= A.tu; ++p) {          // 顺序扫描 A（行优先），所以同一目标行内列号自然递增
        col = A.data[p].j;                 // 当前三元组的列号 = 转置后的行号
        q = cpot[col];                     // q 是它在 T 中的最终位置
        T.data[q].i = A.data[p].j;         // 转置：原列变新行
        T.data[q].j = A.data[p].i;         // 转置：原行变新列
        T.data[q].e = A.data[p].e;         // 值不变
        ++cpot[col];                       // 该目标行下一个可写位置后移 1
    }
    return OK;
}` }
    },
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.6.1 稀疏矩阵与三元组顺序表</h3>
  <div class="prose">
<p>若一个矩阵中非零元素个数 $t$ 远小于矩阵元素总数 $m\times n$（常说不超过约 5%），且非零元分布没有规律，称为稀疏矩阵。压缩思路：<b>只存每个非零元素的（行号，列号，值），零元素一个都不存</b>。</p>
<p><b>三元组顺序表</b>：用一维数组顺序存三元组 <code>(row, col, value)</code>，通常按<b>行优先（行号小在前，同行列号小在前）</b>排列，并记录矩阵行数 <code>mu</code>、列数 <code>nu</code>、非零元个数 <code>tu</code>。</p>
<div class="code-slot" data-code="c1"></div>
<p>优点：非零元少时很省空间，空间量级 $O(t)$；缺点：<b>丧失随机存取</b>，给 $a_{ij}$ 不能 $O(1)$ 直接定位（顺序表要查找/折半，链式要遍历），矩阵加法、乘法也不如普通矩阵直接。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.6.2 实例矩阵与它的三元组</h3>
  <div class="prose">
<p>设 $5\times6$ 矩阵</p>
<div class="formula">$$
A=\begin{pmatrix}
0&amp;0&amp;3&amp;0&amp;5&amp;0\\
0&amp;1&amp;0&amp;0&amp;0&amp;2\\
4&amp;0&amp;0&amp;7&amp;0&amp;0\\
0&amp;0&amp;0&amp;0&amp;8&amp;0\\
0&amp;6&amp;0&amp;0&amp;0&amp;9
\end{pmatrix}.
$$</div>
<p>按行优先扫描，非零元三元组表 <code>A.data[1..9]</code>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>位置 $p$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr></thead><tbody>
<tr><td><code>(row,col,val)</code></td><td>(1,3,3)</td><td>(1,5,5)</td><td>(2,2,1)</td><td>(2,6,2)</td><td>(3,1,4)</td><td>(3,4,7)</td><td>(4,5,8)</td><td>(5,2,6)</td><td>(5,6,9)</td></tr>
</tbody></table></div>
<p>$mu=5,\ nu=6,\ tu=9$。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.6.3 稀疏矩阵转置：朴素做法</h3>
  <div class="prose">
<p>转置 $B=A^T$ 后 $B$ 是 $6\times5$ 矩阵，$b_{ji}=a_{ij}$。<b>朴素转置</b>分两步：</p>
<ol>
<li>把每个三元组 <code>(i,j,e)</code> 改成 <code>(j,i,e)</code>；</li>
<li><b>按新行号 $j$ 升序重排</b>（同行按新列号 $i$ 升序），得到按行优先排列的 $B$ 三元组表。</li>
</ol>
<p>直接对 <code>tu</code> 个三元组排序，时间 $O(tu\log tu)$。教材另一种经典朴素实现 <code>TransposeSMatrix</code>：外层按 $A$ 的列号 <code>col=1..nu</code> 循环，内层把 <code>A.data[1..tu]</code> 从头扫一遍，遇到列号等于 <code>col</code> 的按顺序填入 $B$，时间 $O(mu\cdot nu)$（更准确地 $O(nu\cdot tu)$，若对每列都全扫）。效率低在重复扫描 <code>A</code>。</p>
<p>本题朴素转置后按 $B$ 行优先排列：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>$B$ 位置</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr></thead><tbody>
<tr><td><code>(row,col,val)</code></td><td>(1,3,4)</td><td>(2,2,1)</td><td>(2,5,6)</td><td>(3,1,3)</td><td>(4,3,7)</td><td>(5,1,5)</td><td>(5,4,8)</td><td>(6,2,2)</td><td>(6,5,9)</td></tr>
</tbody></table></div>
<p>并可还原出转置矩阵</p>
<div class="formula">$$
B=A^T=\begin{pmatrix}
0&amp;0&amp;4&amp;0&amp;0\\
0&amp;1&amp;0&amp;0&amp;6\\
3&amp;0&amp;0&amp;0&amp;0\\
0&amp;0&amp;7&amp;0&amp;0\\
5&amp;0&amp;0&amp;8&amp;0\\
0&amp;2&amp;0&amp;0&amp;9
\end{pmatrix}.
$$</div>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>4.6.4 快速转置：<code>num[]</code> 与 <code>cpot[]</code> 手算全表</h3>
  <div class="prose">
<p><b>快速转置</b>（$O(mu+nu+tu)$ 或写 $O(nu+tu)$）的目标：不排序，直接一次扫描就把每个三元组放到 $B$ 中最终位置。为此先开两个辅助数组（<code>num[1..nu]</code>、<code>cpot[1..nu]</code>，列数与 $B$ 的行数相同）：</p>
<ul>
<li><code>num[j]</code>：$A$ 中第 $j$ 列的非零元个数（也就是 $B$ 第 $j$ 行的非零元个数）。</li>
<li><code>cpot[j]</code>：$B$ 中第 $j$ 行第一个非零元在 <code>B.data</code> 中的<b>起始位置</b>。规定<br>$$<br>\text{cpot}[1]=1,\qquad \text{cpot}[j]=\text{cpot}[j-1]+\text{num}[j-1]\quad(j\ge2).<br>$$</li>
<li>将两个数组看作“每列一个写指针”：扫描 <code>A.data[k]</code>（$k=1..tu$，原表已按行优先），对三元组 <code>(i,j,v)</code>，令 <code>p=cpot[j]</code>，把 <code>(j,i,v)</code> 写入 <code>B.data[p]</code>，然后 <code>cpot[j]++</code>。因为 $A$ 按行扫描，同一个 $j$ 的若干三元组会按 $i$ 从小到大依次填入 $B$ 第 $j$ 行，<b>天然有序</b>，不用排序。</li>
</ul>
<p><b>第一步：统计 <code>num</code></b>（逐列数 <code>A</code> 的三元组）</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>列号 $j$（$A$ 的列 = $B$ 的行）</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>合计</th></tr></thead><tbody>
<tr><td><code>num[j]</code></td><td>1</td><td>2</td><td>1</td><td>1</td><td>2</td><td>2</td><td>9</td></tr>
</tbody></table></div>
<p>逐个核对：$A$ 第 1 列只有 (3,1,4)；第 2 列有 (2,2,1),(5,2,6)；第 3 列只有 (1,3,3)；第 4 列只有 (3,4,7)；第 5 列有 (1,5,5),(4,5,8)；第 6 列有 (2,6,2),(5,6,9)。</p>
<p><b>第二步：求每行起始 <code>cpot</code></b></p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>$j$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody>
<tr><td><code>num[j]</code></td><td>1</td><td>2</td><td>1</td><td>1</td><td>2</td><td>2</td></tr>
<tr><td><code>cpot[j]</code>（初始）</td><td><b>1</b></td><td>$1+1=\mathbf{2}$</td><td>$2+2=\mathbf{4}$</td><td>$4+1=\mathbf{5}$</td><td>$5+1=\mathbf{6}$</td><td>$6+2=\mathbf{8}$</td></tr>
</tbody></table></div>
<p><b>第三步：扫描 $A$ 的 9 个三元组，逐个填入 $B$</b></p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>扫描顺序 $k$</th><th>当前 <code>A</code> 三元组 $(i,j,v)$</th><th>列 $j$</th><th>用 <code>p=cpot[j]</code></th><th>写入 <code>B[p]</code></th><th>随后 <code>cpot[j]++</code></th><th>处理后 <code>cpot[1..6]</code></th></tr></thead><tbody>
<tr><td>初始</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td><code>[1,2,4,5,6,8]</code></td></tr>
<tr><td>1</td><td>(1,3,3)</td><td>3</td><td>4</td><td><code>B[4]=(3,1,3)</code></td><td><code>cpot[3]:4→5</code></td><td><code>[1,2,5,5,6,8]</code></td></tr>
<tr><td>2</td><td>(1,5,5)</td><td>5</td><td>6</td><td><code>B[6]=(5,1,5)</code></td><td><code>cpot[5]:6→7</code></td><td><code>[1,2,5,5,7,8]</code></td></tr>
<tr><td>3</td><td>(2,2,1)</td><td>2</td><td>2</td><td><code>B[2]=(2,2,1)</code></td><td><code>cpot[2]:2→3</code></td><td><code>[1,3,5,5,7,8]</code></td></tr>
<tr><td>4</td><td>(2,6,2)</td><td>6</td><td>8</td><td><code>B[8]=(6,2,2)</code></td><td><code>cpot[6]:8→9</code></td><td><code>[1,3,5,5,7,9]</code></td></tr>
<tr><td>5</td><td>(3,1,4)</td><td>1</td><td>1</td><td><code>B[1]=(1,3,4)</code></td><td><code>cpot[1]:1→2</code></td><td><code>[2,3,5,5,7,9]</code></td></tr>
<tr><td>6</td><td>(3,4,7)</td><td>4</td><td>5</td><td><code>B[5]=(4,3,7)</code></td><td><code>cpot[4]:5→6</code></td><td><code>[2,3,5,6,7,9]</code></td></tr>
<tr><td>7</td><td>(4,5,8)</td><td>5</td><td>7</td><td><code>B[7]=(5,4,8)</code></td><td><code>cpot[5]:7→8</code></td><td><code>[2,3,5,6,8,9]</code></td></tr>
<tr><td>8</td><td>(5,2,6)</td><td>2</td><td>3</td><td><code>B[3]=(2,5,6)</code></td><td><code>cpot[2]:3→4</code></td><td><code>[2,4,5,6,8,9]</code></td></tr>
<tr><td>9</td><td>(5,6,9)</td><td>6</td><td>9</td><td><code>B[9]=(6,5,9)</code></td><td><code>cpot[6]:9→10</code></td><td><code>[2,4,5,6,8,10]</code></td></tr>
</tbody></table></div>
<p>扫描结束，<code>B.data[1..9]</code> 正是上面按行排好的转置三元组表（位置 1~9 分别为 <code>(1,3,4),(2,2,1),(2,5,6),(3,1,3),(4,3,7),(5,1,5),(5,4,8),(6,2,2),(6,5,9)</code>）。<b>注意 <code>cpot</code> 在填表过程中被当作“下一个可写位置”不断加 1，最后已不是起始位置；如果还要用初始 <code>cpot</code>，需要另存或重算。</b></p>
<p>复杂度：统计 <code>num</code> 扫列/三元组 $O(nu+tu)$，求 <code>cpot</code> 扫一遍列 $O(nu)$，填表扫 <code>A</code> 一遍 $O(tu)$，总时间 $O(nu+tu+mu)$（常简写 $O(mu+nu+tu)$）；辅助空间 $O(nu)$。与朴素排序 $O(tu\log tu)$ 或按列扫描 $O(nu\cdot tu)$ 相比，适合非零元多但仍稀疏的情况。</p>
<div class="code-slot" data-code="c2"></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li><code>num</code> 按“<b>列</b>”统计，不是按行；<code>cpot[1]=1</code>（1 起始三元组表）还是 0，要看题目/代码约定，1 起始时 <code>cpot[1]=1</code>，0 起始时 <code>cpot[0]=0</code>。</li>
<li>填表时必须按 <code>A.data[1..tu]</code> 原顺序扫描；若乱序扫，同一行的相对顺序会乱。</li>
<li><code>cpot[col]</code> 使用后要自增；算完 <code>cpot</code> 后不要拿被修改后的数组当初始起始位置。</li>
<li>快速转置是“按列计数、按行扫描、一次定位”，不要和“朴素逐列扫描原表”混为一谈；前者 $O(mu+nu+tu)$，后者 $O(nu\cdot tu)$。</li>
</ol></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.6.5 稀疏矩阵的十字链表</h3>
  <div class="prose">
<p>三元组顺序表不适合频繁插入/删除非零元或矩阵加法。<b>十字链表（正交链表）</b> 用链式结构存稀疏矩阵：</p>
<ul>
<li>每个非零元对应一个结点，含 5 个域：<code>row</code>（行号）、<code>col</code>（列号）、<code>val</code>（值）、<code>right</code>（同行的下一个非零元）、<code>down</code>（同列的下一个非零元）。</li>
<li>行头指针数组 <code>rhead[1..mu]</code>：指向该行第一个非零元；列头指针数组 <code>chead[1..nu]</code>：指向该列第一个非零元。</li>
<li>同一行的结点用 <code>right</code> 串成单链表（按列号递增），同一列的结点用 <code>down</code> 串成单链表（按行号递增）。每个非零元结点同时挂在一条行链和一条列链上，所以像“十字”。</li>
</ul>
<p><b>小例子</b>：$3\times4$ 矩阵</p>
<div class="formula">$$
M=\begin{pmatrix}
0&amp;5&amp;0&amp;7\\
0&amp;0&amp;3&amp;0\\
4&amp;0&amp;0&amp;9
\end{pmatrix}
$$</div>
<p>非零元按行优先：$n_1=(1,2,5)$、$n_2=(1,4,7)$、$n_3=(2,3,3)$、$n_4=(3,1,4)$、$n_5=(3,4,9)$。指针关系：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>结点</th><th>(row,col,val)</th><th><code>right</code>（同行下一个）</th><th><code>down</code>（同列下一个）</th></tr></thead><tbody>
<tr><td>$n_1$</td><td>(1,2,5)</td><td>$n_2$</td><td>空</td></tr>
<tr><td>$n_2$</td><td>(1,4,7)</td><td>空</td><td>$n_5$</td></tr>
<tr><td>$n_3$</td><td>(2,3,3)</td><td>空</td><td>空</td></tr>
<tr><td>$n_4$</td><td>(3,1,4)</td><td>$n_5$</td><td>空</td></tr>
<tr><td>$n_5$</td><td>(3,4,9)</td><td>空</td><td>空</td></tr>
</tbody></table></div>
<p>行链：<code>rhead[1]→n1→n2</code>，<code>rhead[2]→n3</code>，<code>rhead[3]→n4→n5</code>。 列链：<code>chead[1]→n4</code>，<code>chead[2]→n1</code>，<code>chead[3]→n3</code>，<code>chead[4]→n2→n5</code>。</p>
<p>画图时行头和列头可以画成十字交叉的两排顶点结点，弧结点挂在交叉处；找某行所有非零元沿 <code>right</code>，找某列所有非零元沿 <code>down</code>。插入/删除只需改同行前后和同列前后的指针。空间：行头 $mu$ + 列头 $nu$ + 非零元 $tu$ 个结点，$O(mu+nu+tu)$。</p>
<div class="formula"><p><b>提示</b>：本章的“十字链表”是为稀疏矩阵设计的；第 6 章还会讲图的<b>十字链表</b>（顶点结点 <code>firstin/firstout</code>、弧结点 <code>tailvex/headvex/hlink/tlink</code>）和<b>邻接多重表</b>（无向图每条边只存一个结点），名称相似但结点域不同，别背串。</p></div>
  </div>
</section>`
  },
  /* ==================== s4-7 广义表 ==================== */
  "s4-7": {
    html: String.raw`<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.7.1 定义与两个基本量</h3>
  <div class="prose">
<p>广义表（列表）是 $n\ge0$ 个表元素组成的有限序列，记作</p>
<div class="formula">$$
LS=(a_0,a_1,\ldots,a_{n-1}).
$$</div>
<p>每个 $a_i$ 可以是<b>原子</b>（单个不可分的数据元素），也可以是<b>子表</b>（本身又是一个广义表）。所以广义表是线性表的推广：线性表是“元素全为原子”的特殊广义表；广义表可以是多层次、递归、共享的结构（可画成广义表结点，表结点 <code>tag=1</code> 含表头/表尾指针，原子结点 <code>tag=0</code> 存值）。</p>
<ul>
<li><b>长度（Length）</b>：最外层元素的个数（等于表中“逗号分隔”的项数，子表整体只算 1 个元素）。</li>
<li><b>深度（Depth）</b>：表中括号的最大嵌套层数。用递归定义更不容易错：原子深度为 0；空表 <code>()</code> 深度为 1；非空表深度 = $1+\max\{\text{各元素的深度}\}$。</li>
</ul>
<p><b>例子</b>：</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>广义表</th><th>最外层元素</th><th>长度</th><th>深度</th></tr></thead><tbody>
<tr><td>$A=()$</td><td>无</td><td>0</td><td>1（空表一层括号）</td></tr>
<tr><td>$B=(e)$</td><td>原子 <code>e</code></td><td>1</td><td>1</td></tr>
<tr><td>$C=(a,(b,c,d))$</td><td>原子 <code>a</code>，子表 <code>(b,c,d)</code></td><td>2</td><td>2</td></tr>
<tr><td>$D=(A,B,C)=((),(e),(a,(b,c,d)))$</td><td>子表 $A$、$B$、$C$</td><td>3</td><td>3（经 $C$ 再套一层）</td></tr>
<tr><td>$L=((a,b,c))$</td><td>一个子表 <code>(a,b,c)</code></td><td>1</td><td>2</td></tr>
<tr><td>$E=(a,E)$</td><td>原子 <code>a</code>，自身为子表</td><td>2（每个非递归层次看都是 2）</td><td>递归表，深度无限</td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><p>注意：$((a,b,c))$ 的长度是 <b>1</b> 不是 3，因为最外层只有一个元素 <code>(a,b,c)</code>；它的深度是 <b>2</b>，因为外层括号 + 内层括号。</p></div></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>4.7.2 表头 <code>GetHead</code> 与表尾 <code>GetTail</code></h3>
  <div class="prose">
<p>对非空广义表 $LS=(a_0,a_1,\ldots,a_{n-1})$：</p>
<ul>
<li><b>表头 <code>GetHead(LS)</code> = $a_0$</b>：第一个元素本身。它可能是原子，也可能是子表；结果不一定是表。若第一个元素是子表，表头就是那个子表（保留括号）。</li>
<li><b>表尾 <code>GetTail(LS)</code> = $(a_1,a_2,\ldots,a_{n-1})$</b>：去掉表头后，其余所有元素<b>仍按原顺序组成的广义表</b>。因此：<b>只要 <code>GetTail</code> 有定义，结果一定是一个表（一定带外层括号）</b>，哪怕只剩一个元素，或者只剩空表 <code>()</code>。</li>
<li>空表 <code>()</code> 没有表头也没有表尾（运算是未定义的/出错）；长度为 1 的表 <code>(a)</code> 表头是 <code>a</code>，表尾是空表 <code>()</code>。</li>
</ul>
<p><b>核心口诀</b>：<code>Head</code> 剥掉最外层左括号，取第一个逗号前的部分，保留它自己的括号；<code>Tail</code> 去掉第一个元素和其后的逗号，把剩余部分重新放进一对括号里。<b>表尾永远是表</b>——这是最高频易错点。</p>
<h4>逐步求值例 1：$A=(a,b,(c,d),(e,(f,g)))$</h4>
<p>先标出最外层的 4 个元素：① <code>a</code>，② <code>b</code>，③ <code>(c,d)</code>，④ <code>(e,(f,g))</code>，所以长度 $|A|=4$；最大嵌套在 <code>(e,(f,g))</code> 里的 <code>(f,g)</code>，深度 $1+2=3$。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>步骤</th><th>表达式</th><th>求值过程</th><th>结果</th><th>结果类型</th></tr></thead><tbody>
<tr><td>1</td><td><code>Head(A)</code></td><td>取第 1 个元素 <code>a</code></td><td><code>a</code></td><td>原子</td></tr>
<tr><td>2</td><td><code>Tail(A)</code></td><td>去掉第 1 个元素 <code>a</code>，余下 3 个元素重新组成表</td><td><code>(b,(c,d),(e,(f,g)))</code></td><td>表（长度 3）</td></tr>
<tr><td>3</td><td><code>Head(Tail(A))</code></td><td>在 <code>(b,(c,d),(e,(f,g)))</code> 中取第 1 个元素</td><td><code>b</code></td><td>原子</td></tr>
<tr><td>4</td><td><code>Tail(Tail(A))</code></td><td>对上一步的表再去掉第 1 个元素 <code>b</code></td><td><code>((c,d),(e,(f,g)))</code></td><td>表（长度 2）</td></tr>
<tr><td>5</td><td><code>Head(Tail(Tail(A)))</code></td><td>取 <code>((c,d),(e,(f,g)))</code> 的第 1 个元素，即子表 <code>(c,d)</code></td><td><code>(c,d)</code></td><td>表（子表）</td></tr>
<tr><td>6</td><td><code>Tail(Head(Tail(Tail(A))))</code></td><td>对子表 <code>(c,d)</code> 取表尾：去掉 <code>c</code>，剩 <code>d</code> 仍要放回括号</td><td><code>(d)</code></td><td>表（长度 1）</td></tr>
<tr><td>7</td><td><code>Tail(Tail(Head(Tail(Tail(A)))))</code></td><td>对 <code>(d)</code> 取表尾：去掉 <code>d</code>，没有剩余元素，但表尾仍是表</td><td><code>()</code></td><td>空表</td></tr>
<tr><td>8</td><td><code>Head(Tail(Tail(Tail(A))))</code></td><td>先 <code>Tail(Tail(Tail(A)))=((e,(f,g)))</code>，取表头得到子表</td><td><code>(e,(f,g))</code></td><td>表</td></tr>
</tbody></table></div>
<p><b>核对题库存疑/高频题</b>：</p>
<ul>
<li><code>Head(Tail(Tail(A))) = (c,d)</code> ✔</li>
<li><code>Tail(Tail(Head(Tail(Tail(A))))) = ()</code> ✔（很多同学误写成 <code>d</code>，错在忘了表尾还要带括号/空表）</li>
<li><code>Head(Tail(Tail(Tail(A)))) = (e,(f,g))</code>，不是 <code>e</code>。</li>
</ul>
<h4>逐步求值例 2：$L=((a,b,c))$</h4>
<p>最外层只有一个元素：子表 <code>(a,b,c)</code>，所以长度为 1，深度为 2。</p>
<div class="tb-wrap"><table class="tb"><thead><tr><th>表达式</th><th>过程</th><th>结果</th></tr></thead><tbody>
<tr><td><code>Head(L)</code></td><td>取最外层第 1 个元素（整个子表）</td><td><code>(a,b,c)</code></td></tr>
<tr><td><code>Tail(L)</code></td><td>去掉最外层唯一元素，剩空表</td><td><code>()</code></td></tr>
<tr><td><code>Head(Head(L))</code></td><td><code>Head((a,b,c))</code> 取首元素</td><td><code>a</code></td></tr>
<tr><td><code>Tail(Head(L))</code></td><td><code>Tail((a,b,c))</code> 去掉 <code>a</code>，余 <code>b,c</code> 成表</td><td><code>(b,c)</code></td></tr>
<tr><td><code>Head(Tail(Head(L)))</code></td><td>取 <code>(b,c)</code> 首元素</td><td><code>b</code></td></tr>
</tbody></table></div>
<h4>逐步求值例 3：$C=(a,(b,c,d))$</h4>
<div class="tb-wrap"><table class="tb"><thead><tr><th>表达式</th><th>过程</th><th>结果</th></tr></thead><tbody>
<tr><td><code>Head(C)</code></td><td>第 1 个元素是原子 <code>a</code></td><td><code>a</code></td></tr>
<tr><td><code>Tail(C)</code></td><td>去掉 <code>a</code>，剩下子表 <code>(b,c,d)</code> 单独构成表</td><td><code>((b,c,d))</code></td></tr>
<tr><td><code>Head(Tail(C))</code></td><td>取 <code>((b,c,d))</code> 的第一个元素，即子表 <code>(b,c,d)</code></td><td><code>(b,c,d)</code></td></tr>
<tr><td><code>Tail(Tail(C))</code></td><td>对 <code>((b,c,d))</code> 取表尾，去掉唯一子表</td><td><code>()</code></td></tr>
</tbody></table></div>
<div class="pit"><span class="em">⚠️</span><div class="tx"><div class="pit"><span class="em">⚠️</span><div class="tx"><b>⚠️ 易错坑</b></div></div>
<ol>
<li><b>表尾一定是表</b>：<code>Tail((a))</code> 是 <code>()</code>，不是空无；<code>Tail((a,b))</code> 是 <code>(b)</code>，不是 <code>b</code>；<code>Tail(((a,b)))</code> 是 <code>()</code>。</li>
<li><b>表头不一定是表</b>：<code>Head((a,b))</code> 是 <code>a</code>；但 <code>Head(((a,b)))</code> 是 <code>(a,b)</code>（子表）。所以“表头是广义表/总是原子”都以偏概全，正确说法是“表头是原子或子表；表尾一定是表”。</li>
<li><code>GetHead</code>/<code>GetTail</code> 只作用于最外层一次；嵌套运算从内向外一层层写，不要一次剥两层括号。</li>
<li>长度数最外层元素，深度数括号层数；<code>()</code> 长度 0 但深度按教材定义为 1（若题目采用“空表深度 1”的约定；个别教材定义空表深度 0，考试按本校 PPT“深度 = 括号重数”即 1 处理）。</li>
<li>共享子表：如 $D=(A,B,C)$，画出的是有向图/共享结点，不是把子表复制多份；求长度、深度只按结构，共享不重复算长度（长度仍是 3，因为最外层有 A、B、C 三项）。</li>
</ol></div></div>
  </div>
</section>`
  },
  /* ==================== s4-8 考前 3 分钟速记与自测 ==================== */
  "s4-8": {
    codes: {
      c1: { name: "s4_8_code1.c", src: String.raw`while (i < T.length) {
    if (j == 0 || T.ch[i] == T.ch[j]) { ++i; ++j; next[i] = j; }
    else ________________;
}` }
    },
    html: String.raw`<section class="mod" data-k="ref">
  <h3 class="mt"><i>🎯</i>🎯 第 4 章 考前 3 分钟速记</h3>
  <div class="prose">
<ol>
<li>空串长度 0；空格串长度=空格个数；子串必须连续；串相等=长度相等且各位字符相等。</li>
<li>定长顺序存储用 <code>ch[]+length</code>；堆分配 <code>ch*+length</code>；块链存储密度低，可调大块。</li>
<li>BF：失配 <code>i=i-j+2, j=1</code>；最坏 $(n-m+1)m=O(nm)$，空间 $O(1)$。</li>
<li>教材 1 起始 <code>next[1]=0</code>；$j\ge2$ 时看 $T[1..j-1]$ 最长相等真前后缀长度 $L$，<code>next[j]=L+1</code>；无则 <code>next[j]=1</code>。</li>
<li>0 起始回退数组 <code>next0[i]=next1[i+1]-1</code>（首项 -1）；不要把 0 号槽的“0 起始列表”直接当回退数组用。</li>
<li><code>nextval[1]=0</code>；若 $T[j]=T[\text{next}[j]]$，<code>nextval[j]=nextval[next[j]]</code>，否则 <code>nextval[j]=next[j]</code>。</li>
<li>KMP 主串指针 <code>i</code> 不回退；失配只做 <code>j=next[j]</code>，<code>j=0</code> 时 <code>i++、j++</code>；总时间 $O(n+m)$，空间 $O(m)$。</li>
<li>数组行优先：0 起始 <code>base+(i*n+j)*L</code>；列优先 <code>base+(j*m+i)*L</code>；1 起始把 $i,j$ 各减 1；别忘乘 $L$。</li>
<li>对称矩阵行优先存下三角 $k=\frac{i(i-1)}{2}+j\ (i\ge j)$；三角矩阵多 1 个常数格；三对角 1 起始 $k=2i+j-2$，0 起始 $2i+j-3$。</li>
<li>稀疏矩阵快速转置：<code>num[j]</code> 数列非零元，<code>cpot[1]=1</code>，<code>cpot[j]=cpot[j-1]+num[j-1]</code>，按原三元组顺序填入并 <code>cpot[j]++</code>；广义表表尾永远是表。</li>
</ol>
  </div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🧪</i>🧪 第 4 章 自测题（8 题，先遮答案做）</h3>
  <div class="quiz" data-q="s4-8-q1" data-ans="B">
  <div class="q-head"><span class="qn">1</span><span>【选择】串是一种特殊的线性表，其特殊性体现在（ ）。</span></div>

  <div class="q-opts">
    <button class="q-opt" data-k="A"><span class="k">A</span><span>可以顺序存储</span></button>
    <button class="q-opt" data-k="B"><span class="k">B</span><span>数据元素是一个字符</span></button>
    <button class="q-opt" data-k="C"><span class="k">C</span><span>可以链式存储</span></button>
    <button class="q-opt" data-k="D"><span class="k">D</span><span>数据元素可以是多个字符</span></button>
  </div>
  <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
  <div class="q-exp"><b>解析：</b><b>B</b>。串的数据元素只能是字符；可顺序也可链式存储，所以 A、C 不是特殊性，D 错。</div>
</div>
<details class="ex"><summary>第 2 题（填空） ｜ 模式串 <code>P = &quot;abcabca&quot;</code>（字符位置 1~7），求 1 起始 <code>next[1..7] = ______</code>，<code>nextval[1..7] = ______</code>；若改用 0 起始回退数组 <code>next0[0..6] = ______</code>。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><code>next = (0,1,1,1,2,3,4)</code>；<code>nextval = (0,1,1,0,1,1,0)</code>；<code>next0 = (-1,0,0,0,1,2,3)</code>。简解：第 5 位时前缀 <code>abca</code> 的相等前后缀为 <code>a</code>，故 <code>next[5]=2</code>；第 6 位前缀 <code>abcab</code> 有 <code>ab</code>，故 3；第 7 位有 <code>abc</code>，故 4。<code>nextval</code> 中 $T[4]=a$ 与 $T[\text{next}[4]=1]=a$ 相等，继承 <code>nextval[1]=0</code>；$T[5]=b$ 与 $T[2]=b$ 相等，继承 <code>nextval[2]=1</code>；$T[6]=c$ 与 $T[3]=c$ 相等，继承 1；$T[7]=a$ 与 $T[4]=a$ 相等，继承 <code>nextval[4]=0</code>。</p>
  </div>
</details>
<details class="ex"><summary>第 3 题（真题填空改编） ｜ 目标串 $S=\text{"ABCCDCDCCBAAABBCDCDC"}$，模式串 $T=\text{"DCDC"}$。用 BF 算法从头匹配，比较 <code>____</code> 次后匹配成功，返回起始位置 <code>____</code>（1 起始）。若改用 KMP，主串指针 <code>i</code> 是否回退？<code>____</code>。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><b>8 次；起始位置 5；不回退</b>。前 4 趟都在第 1 个字符失配（各 1 次），第 5 趟 4 个字符全等（4 次），共 $1+1+1+1+4=8$。位置 5~8 恰为 <code>D C D C</code>。KMP 的特点就是 <code>i</code> 不回退。</p>
  </div>
</details>
<details class="ex"><summary>第 4 题（2019 真题填空） ｜ 二维数组 $A[1..100,1..100]$ 按行序为主序存储，每个元素占 2 个存储单元，基地址为 10，则 <code>LOC(A[5][5]) = ______</code>（十进制）。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><b>818</b>。按 1 起始公式：地址 $=10+\big((5-1)\times100+(5-1)\big)\times2=10+404\times2=818$。</p>
  </div>
</details>
<details class="ex"><summary>第 5 题（真题填空） ｜ 100 阶三对角矩阵 $M$ 的元素 $m_{i,j}$（$1\le i,j\le100$）按行优先压缩存入下标从 0 开始的一维数组 $N$，则 $m_{30,30}$ 在 $N$ 中的下标为 <code>____</code>。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><b>87</b>。1 起始下标 $k=2\times30+30-2=88$，0 起始减 1 得 87。</p>
  </div>
</details>
<details class="ex"><summary>第 6 题（计算） ｜ 4 阶对称矩阵按行优先只存下三角（含主对角线）到一维数组 <code>sa[1..10]</code>，求 $a_{34}$ 在 <code>sa</code> 中的下标；若改成 0 起始数组 <code>B[0..9]</code> 存储，下标是多少？</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p><b>sa 下标 9；B 下标 8</b>。$a_{34}$ 在上三角，用对称性 $a_{34}=a_{43}$；$k=\frac{4\times3}{2}+3=9$；0 起始减 1 得 8。</p>
  </div>
</details>
<details class="ex"><summary>第 7 题（广义表） ｜ 设 $A=(a,b,(c,d),(e,(f,g)))$。求：(1) <code>A</code> 的长度、深度；(2) <code>Head(Tail(Tail(A)))</code>；(3) <code>Tail(Tail(Head(Tail(Tail(A)))))</code>；(4) <code>Head(Tail(Tail(Tail(A))))</code>。</summary>
  <div class="ex-body">
<p><b>参考答案与解析：</b></p><p>(1) 长度 <b>4</b>，深度 <b>3</b>；(2) <code>(c,d)</code>；(3) <code>()</code>；(4) <code>(e,(f,g))</code>。简解见 4.7.2 逐步表；特别注意 (3) 表尾仍是表，<code>Tail((d))=()</code>。</p>
  </div>
</details>
<details class="ex"><summary>第 8 题（代码填空/简答） ｜ 补全 <code>get_next</code> 的失配分支，并说明 <code>next[1]</code>、<code>next[2]</code> 的值：</summary>
  <div class="ex-body">
<div class="code-slot" data-code="c1"></div>
<p><b>参考答案与解析：</b></p><p>填 <code>j = next[j];</code>；<code>next[1]=0</code>、<code>next[2]=1</code>。失配时 <code>j</code> 沿 next 回退，<code>i</code> 不动；<code>next[1]</code> 是人为哨兵 0，<code>next[2]</code> 恒为 1（第 2 位前只有一个字符，不存在非空真前后缀，$L=0$，故 $L+1=1$）。</p>
  </div>
</details>
</section>`
  }
});
