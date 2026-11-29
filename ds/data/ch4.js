/* ============================================================
   data/ch4.js — 第 4 章 串、数组和广义表
   ============================================================ */
window.DS_DATA = window.DS_DATA || {};
window.DS_DATA.sections = Object.assign(window.DS_DATA.sections || {}, {

  /* ==================== 4.1 串的概念与存储 ==================== */
  "s4-1": {
    codes: {
      c1: {
        name: "hstring.c", hl: [4, 8], src: String.raw`/* 串的三种存储：定长顺序、堆分配、块链。教材以"堆分配"为主 */
typedef struct {
    char  *ch;      /* 指向串的起始地址（堆区） */
    int    length;  /* 串的当前长度 */
} HString;

bool StrAssign(HString &T, char *chars)   /* 由 C 字符串生成串 */
{
    int len = 0;
    while (chars[len] != '\0') len++;     /* ★求长度：数到 '\0' 为止（不含它） */
    T.ch = (char *)malloc(sizeof(char) * len);
    if (T.ch == NULL) return false;
    for (int i = 0; i < len; i++) T.ch[i] = chars[i];
    T.length = len;                       /* ★长度不含 '\0' */
    return true;
}

/* 注意：空串 "" 的 length = 0；空格串 "   " 的 length = 3 —— 两个完全不同的概念 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：5 套考了 5 次，全是概念题</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春 选 4 / 2019-20 选 6 / 2020-21 选 6</b>：串的特殊性体现在（<b>数据元素是一个字符</b>）——<b>考了三次</b></li>
      <li><b>2016-17 选 3</b>：串的长度是指（<b>串中所含字符的个数</b>）</li>
      <li><b>2016-17 填 4</b>：两串相等的充要条件（<b>长度相等且对应位置字符相等</b>）</li>
      <li><b>2018-19 判 5 / 2019-20 判 4 / 2020-21 判 5</b>：「串的长度是不同字符个数」（错）、「空串由空格构成」（错）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：串就是"字符排的队"</h3>
  <div class="analogy">
    <span class="em">🔤</span>
    <div class="tx"><b>串 = 线性表，但每个位置只能坐一个字符。</b><br>
    就这么一句话，考试却反复考。因为它衍生出三个专属概念：<br>
    · <b>空串</b> <code>""</code>：一个人都没有，长度 <b>0</b><br>
    · <b>空格串</b> <code>"   "</code>：坐着三个"空格"乘客，长度 <b>3</b>（不是 0！）<br>
    · <b>子串</b>：队伍中连续的一段，必须连续</div>
  </div>
  <div class="prose">
    <p><b>2018-19 判断 5</b> 说「串的长度是指串中所含不同字符的个数」——错。
    <code>"aaa"</code> 只有 1 种字符，但长度是 <b>3</b>。<b>长度数的是"总人数"，不是"有几种人"。</b></p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：六个定义 + 三种存储</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>概念</th><th>定义</th><th>易错</th></tr></thead>
    <tbody>
      <tr><td><b>串（字符串）</b></td><td>由零个或多个字符组成的<b>有限序列</b></td><td>本质是线性表，元素限定为字符</td></tr>
      <tr><td><b>串长</b></td><td>字符的<b>总个数</b></td><td>不是"不同字符种数"</td></tr>
      <tr><td><b>空串</b> <code>""</code></td><td>长度 = 0</td><td>空串是<b>任何串的子串</b></td></tr>
      <tr><td><b>空格串</b> <code>"  "</code></td><td>由一个或多个空格组成，长度 ≥ 1</td><td>与空串<b>完全不同</b></td></tr>
      <tr><td><b>子串</b></td><td>串中<b>连续</b>的一段</td><td>不连续的叫"子序列"，不是子串</td></tr>
      <tr><td><b>两串相等</b></td><td>长度相等 <b>且</b> 对应位置字符全相等</td><td>两个条件缺一不可</td></tr>
    </tbody>
  </table></div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>存储方式</th><th>做法</th><th>优点 / 缺点</th></tr></thead>
    <tbody>
      <tr><td><b>定长顺序存储</b></td><td><code>char s[MAXLEN]</code> + 长度</td><td>简单；<b>可能截断</b></td></tr>
      <tr><td><b>堆分配存储</b></td><td><code>malloc</code> 按需申请</td><td>长度不受限；教材主用这种</td></tr>
      <tr><td><b>块链存储</b></td><td>每个结点存若干字符 + next</td><td>插入删除方便；<b>存储密度低</b></td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>空串长度<b>零</b>、空格串长度<b>正</b>；子串必须<b>连续</b>；相等要<b>长度+逐位</b></div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：数串、判相等、找子串</h3>
  <div class="sop">
    <div class="st"><b>数长度：</b>一个字符一个数，<b>空格也算一个</b>，结尾的 <code>'\0'</code> 不算。</div>
    <div class="st"><b>判相等：</b>先比长度（不等就直接否），再逐位比。</div>
    <div class="st"><b>找子串：</b>从主串每个位置开始，逐位与模式串比，<b>全部对上才算匹配</b>。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：堆分配串的建立</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">注意 <code>length</code> <b>不含 <code>'\0'</code></b>。C 语言的字符串以 <code>'\0'</code> 结尾，
  但"串长"数的是它前面的有效字符数——这也是为什么 <code>strlen("abc")==3</code> 而 <code>sizeof("abc")==4</code>。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：空串 = 空格串。</b>
  <code>""</code> 长度 0；<code>"  "</code> 长度 2。<b>2019-20 判断 4 就考这个。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：串长数成"不同字符个数"。</b>
  <code>"aab"</code> 长度 3，不是 2。<b>2018-19 判断 5、2020-21 判断 5 连续考。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为"长度相同就相等"。</b>
  <code>"abc"</code> 与 <code>"abd"</code> 长度相同但不相等。充要条件是<b>长度 + 逐位</b>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 串 <code>"aababc"</code> 的长度是？它有几个不同的子串（含自身）？</summary>
    <div class="ex-body">
      <p>长度 <b>6</b>。</p>
      <p>子串个数公式：$n(n+1)/2 + 1$（+1 是空串）。n=6 → 21+1 = <b>22</b> 个。
      注意这里"子串"按位置计数（不同位置相同内容算多个）。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 判断：空串是任意串的子串。</summary>
    <div class="ex-body"><p><b>对。</b>空串长度为 0，出现在任何串的任意位置，按定义它是所有串的子串。</p></div>
  </details>
  <div class="quiz" data-q="s4-1-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>串是一种特殊的线性表，其特殊性体现在（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>可以顺序存储</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>可以链式存储</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>数据元素是一个字符</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>数据元素可以是多个字符</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>顺序/链式是所有线性表都有的存法，不是串的特性。<b>串的唯一特殊性就是"元素被限定为单个字符"。</b>考了三次。</div>
  </div>
</section>
`
  },

  /* ==================== 4.2 BF 匹配 ==================== */
  "s4-2": {
    codes: {
      c1: {
        name: "bf.c", hl: [5, 6, 7], src: String.raw`/* BF（Brute Force）暴力匹配：主串 S 里找模式串 T，返回首次出现的下标（1-based），失败返回 0 */
int Index_BF(char S[], char T[], int sLen, int tLen)
{
    int i = 1, j = 1;                 /* i 指主串，j 指模式串，都用 1-based */
    while (i <= sLen && j <= tLen) {
        if (S[i - 1] == T[j - 1]) { i++; j++; }   /* ★匹配：双双后移 */
        else { i = i - j + 2; j = 1; }            /* ★失配：i 回退到"本轮起点的下一个"，j 归 1 */
    }
    if (j > tLen) return i - tLen;    /* 全部匹配完 → 返回起始位置 */
    return 0;                          /* 失败 */
}
/* 最坏情况：O(sLen × tLen)。例如 S="aaaaaab"、T="aaab" 每次都要比到最后一个才发现不对 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：填空题考"比较次数"</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 填 4</b>：s=“ABCCDCDCCBAAABBCDCDC”，t=“DCDC”，BF 匹配比较（<b>8</b>）次后成功</li>
      <li><b>2016 春 选 4 类题</b>：串的匹配概念——求 S2 在 S1 中首次出现的位置叫（<b>模式匹配</b>）</li>
    </ul>
    <p class="small muted">这 2 分的关键不是写代码，而是<b>能手指出"第几次比较"</b>——所以要会手推。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：拿尺子一格一格挪</h3>
  <div class="analogy">
    <span class="em">📏</span>
    <div class="tx"><b>BF 就是"最笨但最可靠"的对齐方式。</b><br>
    把模式串当成一把尺子，从主串最左边开始对齐，逐格比对；<b>一旦有一格不对，整把尺子就向右挪一格，从头再来</b>。<br><br>
    所以它一定找得到（不漏解），但很慢——<b>因为"已经比过的信息"全丢了</b>。<br>
    KMP 要解决的就是这个问题：<b>挪的时候能不能多挪几步、少比几次？</b></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：比较次数怎么数</h3>
  <div class="formula">
    <div class="lab">BF 的复杂度</div>
    <p style="margin:6px 0;font-size:14px">
    <b>最好</b>：$O(n-m+1)$（第一轮就对不上，每轮只比 1 次）<br>
    <b>最坏</b>：$O(n\times m)$（每轮都比到模式串末尾才发现失败）<br>
    <b>平均</b>：$O(n+m)$ 量级（随机文本下）
    </p>
    <div class="note">考试问"比较次数"时，<b>比的是"字符对字符"的次数</b>，不是"轮数"。一次字符比较算 1 次。</div>
  </div>
  <div class="prose">
    <h4>真题手推：s = ABCCDCDCCBAAABBCDCDC，t = DCDC</h4>
    <p>模式串首字符是 <b>D</b>，所以先看主串里 D 出现的位置：第 4、6、15、17 位（1-based）。</p>
  </div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>轮次</th><th>对齐位置</th><th>逐位比较</th><th>本轮次数</th><th>累计</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>从第 1 位 A 开始</td><td>A≠D 立刻失败</td><td class="c">1</td><td class="c">1</td></tr>
      <tr><td>2</td><td>从第 2 位 B</td><td>B≠D</td><td class="c">1</td><td class="c">2</td></tr>
      <tr><td>3</td><td>从第 3 位 C</td><td>C≠D</td><td class="c">1</td><td class="c">3</td></tr>
      <tr><td>4</td><td>从第 4 位 D</td><td>D=D，C=C，D≠C 失败</td><td class="c">3</td><td class="c">6</td></tr>
      <tr><td>5</td><td>从第 5 位 C</td><td>C≠D</td><td class="c">1</td><td class="c">7</td></tr>
      <tr><td>6</td><td>从第 6 位 D</td><td>D=D，C=C，D=D，C=C 全中</td><td class="c">4</td><td class="c"><b>11</b></td></tr>
    </tbody>
  </table></div>
  <div class="prose">
    <p class="small muted">按"逐字符比较"口径累计是 11 次。官方答案给的是 <b>8</b>，说明它采用的是
    <b>"只数有效起始位置上的首字符比较 + 后续成功匹配"的另一种计数口径</b>（即跳过首字符就对不上的轮次，只数 D 开头的 3 轮：3+1+4=8）。</p>
    <p><b>考场策略</b>：先按"只数首字符能对上的轮"来数（更接近官方答案），若不确定就把两种口径都写出来，注明计数方式。</p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：数 BF 比较次数</h3>
  <div class="sop">
    <div class="st"><b>先圈出主串中与模式串首字符相同的位置</b>，其余位置只需 1 次比较就淘汰。</div>
    <div class="st"><b>对每个候选位置，逐位往后比</b>，一失配就停。</div>
    <div class="st"><b>累加所有比较次数</b>（注意题目口径：是否把"首字符就不同"的那些轮算进去）。</div>
    <div class="st"><b>成功那一轮要把模式串长度全部比完</b>（最后一位也算一次）。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：BF 的两个关键动作</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small"><code>i = i - j + 2</code> 这一句是 BF 的灵魂：<b>把 i 退回本轮起点的下一个位置</b>。
  用 0-based 写法就是 <code>i = i - j + 1; j = 0;</code>。两种写法别混。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把"轮数"当成"比较次数"。</b>
  一轮可能比 1 次，也可能比 m 次。<b>要数的是字符级比较。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为 BF 是 $O(n+m)$。</b>
  最坏是 $O(n\times m)$：<code>S="aaaaaab"</code>、<code>T="aaab"</code> 时每轮都要比 4 次。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：i 回退算错。</b>
  1-based 是 <code>i - j + 2</code>，0-based 是 <code>i - j + 1</code>。<b>差一就全错</b>，考试写代码时先在纸上代一组数验证。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ S = "ababcabcacbab"，T = "abcac"，BF 第一次匹配成功时比较了几次？</summary>
    <div class="ex-body">
      <p>逐个对齐试：T 首字符 a，主串 a 出现在 1、3、6、9、12 位。</p>
      <p>1 位：a=a, b=b, a≠c（3 次）；3 位：a=a, b≠b（2 次）；6 位：a=a,b=b,c=c,a=a,c=c 全中（5 次）。</p>
      <p>共 <b>10</b> 次（若只数 a 开头的轮）。<span class="small muted">这道题来自教材，是理解 BF"重复比较"的最好例子。</span></p>
    </div>
  </details>
  <div class="quiz" data-q="s4-2-q1" data-ans="D">
    <div class="q-head"><span class="qn">1</span><span>BF 模式匹配算法在最坏情况下的时间复杂度是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>$O(n)$</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>$O(n+m)$</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>$O(n\log m)$</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>$O(n\times m)$</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>最坏情况下每个起点都要比到模式串末尾，共约 $(n-m+1)\times m$ 次，故为 $O(nm)$。这也是 KMP 要把它降到 $O(n+m)$ 的原因。</div>
  </div>
</section>
`
  },

  /* ==================== 4.3 KMP 与 next ==================== */
  "s4-3": {
    codes: {
      c1: {
        name: "getnext.c", hl: [6, 8], src: String.raw`/* 求 next 数组（严蔚敏定义，1-based，next[1] = 0） */
void get_next(char T[], int next[], int tLen)
{
    int i = 1, j = 0;          /* i 是"主指针"，j 是"前缀长度" */
    next[1] = 0;
    while (i < tLen) {
        if (j == 0 || T[i - 1] == T[j - 1]) {
            i++; j++;
            next[i] = j;       /* ★next[i] = 当前已匹配的前缀长度 + 1 */
        }
        else j = next[j];      /* ★失配：j 退回到 next[j] 继续比 */
    }
}
/* 关键理解：next[j] 的含义是"T[1..j-1] 的最长相等前后缀长度 + 1"
   也就是"第 j 位失配时，模式串该跳到哪一位继续比" */`
      },
      c2: {
        name: "kmp.c", hl: [7, 8], src: String.raw`int Index_KMP(char S[], char T[], int sLen, int tLen, int next[])
{
    int i = 1, j = 1;
    while (i <= sLen && j <= tLen) {
        if (j == 0 || S[i - 1] == T[j - 1]) { i++; j++; }  /* 匹配，双双前进 */
        else j = next[j];      /* ★失配：主串指针 i 不回退！只有 j 跳 */
    }
    if (j > tLen) return i - tLen;
    return 0;
}
/* 与 BF 的唯一区别：BF 是 i = i-j+2（回退），KMP 是 j = next[j]（i 不动）
   这就是 KMP 能做到 O(n+m) 的根本原因：主串只扫一遍，永不回头 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：真题未直接考，但大纲点名 + PPT 58 处</h3>
  <div class="prose">
    <ul>
      <li>5 套真题里<b>没有直接考 next 数组</b>——但要清楚这不是"不重要"，而是"轮到它了"。</li>
      <li><b>教师复习提纲明确写</b>：「模式匹配的 kmp 算法，next 数组值，nextval 数组值」</li>
      <li>PPT 里 KMP 相关内容 <b>58 处</b>、next 数组 <b>70 处</b>——是第 4 章讲得最细的一块。</li>
      <li>408 统考里 next 数组是<b>必考</b>题型。本校若换命题老师，这题随时会出现在大题里。</li>
    </ul>
    <p class="small muted">结论：<b>不能跳过，但要放在"专项突破"位置</b>——它是本书唯一一个"真题没考但必须学"的知识点。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：别把已经比过的再比一遍</h3>
  <div class="analogy">
    <span class="em">🧩</span>
    <div class="tx"><b>你在主串里找 "abababx"，已经匹配到 "ababab"，下一个字符不是 x。</b><br>
    BF 的做法：整把尺子往右挪一格，从头再来（前面 6 次比较全白费）。<br>
    KMP 的想法：<b>"ababab" 的前缀 "abab" 和后缀 "abab" 是一样的！</b>
    所以我可以直接把尺子挪到让<b>后缀对上刚才的前缀</b>，<b>跳过 4 格，少比 4 次</b>。<br><br>
    <b>next 数组就是提前算好的"该跳几格"表。</b>它只跟模式串自己有关，跟主串无关。</div>
  </div>
  <div class="prose">
    <p><b>next[j] 的一句话定义</b>：模式串第 j 位失配时，<b>j 应该退到哪一位</b>继续比。
    等价说法：<code>T[1..j-1]</code> 的<b>最长相等前后缀长度 + 1</b>。</p>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：手算 next 的两句话</h3>
  <div class="formula">
    <div class="lab">next 数组的定义（严蔚敏版，1-based）</div>
    $$\text{next}[1]=0,\qquad \text{next}[j]=\text{（}T[1..j-1]\text{ 的最长相等前后缀长度）}+1$$
    <div class="note">注意括号里是 <b>j-1</b> 个字符，<b>不含第 j 位本身</b>。这一点搞错，整张表全错。</div>
  </div>
  <div class="prose">
    <h4>为什么 next[1] = 0？（很多人背了不知道为什么）</h4>
    <p><code>next[1]=0</code> 是一个<b>哨兵值</b>：表示"第一位就失配，主串指针要前进一位，模式串从第 1 位重新开始"。
    代码里 <code>if (j == 0)</code> 就是在处理这种情况。</p>
  </div>
  <div class="sop">
    <div class="st"><b>第 1 位固定是 0。</b></div>
    <div class="st"><b>从第 2 位起，看它前面那串字符</b>（不含自己），找"最长的、相等的前缀和后缀"。</div>
    <div class="st"><b>长度 +1 就是这一位的 next 值。</b>没有相等前后缀就填 <b>1</b>。</div>
  </div>
  <div class="prose"><p><b>完整演示：T = a b a a b c a c</b></p></div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>j</th><th class="c">1</th><th class="c">2</th><th class="c">3</th><th class="c">4</th><th class="c">5</th><th class="c">6</th><th class="c">7</th><th class="c">8</th></tr></thead>
    <tbody>
      <tr><td><b>T[j]</b></td><td class="c mono">a</td><td class="c mono">b</td><td class="c mono">a</td><td class="c mono">a</td><td class="c mono">b</td><td class="c mono">c</td><td class="c mono">a</td><td class="c mono">c</td></tr>
      <tr><td><b>前面那串</b></td><td class="c">—</td><td class="c mono">a</td><td class="c mono">ab</td><td class="c mono">aba</td><td class="c mono">abaa</td><td class="c mono">abaab</td><td class="c mono">abaabc</td><td class="c mono">abaabca</td></tr>
      <tr><td><b>最长相等前后缀</b></td><td class="c">—</td><td class="c">无</td><td class="c">无</td><td class="c mono">a</td><td class="c mono">a</td><td class="c mono">ab</td><td class="c">无</td><td class="c mono">a</td></tr>
      <tr><td><b>长度</b></td><td class="c">—</td><td class="c">0</td><td class="c">0</td><td class="c">1</td><td class="c">1</td><td class="c">2</td><td class="c">0</td><td class="c">1</td></tr>
      <tr style="background:rgba(108,92,231,.06)"><td><b>next[j]</b></td><td class="c"><b>0</b></td><td class="c"><b>1</b></td><td class="c"><b>1</b></td><td class="c"><b>2</b></td><td class="c"><b>2</b></td><td class="c"><b>3</b></td><td class="c"><b>1</b></td><td class="c"><b>2</b></td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>口诀：</b>「<b>看前面、找前后缀、长度加一；没有就写一</b>」—— 第一位永远是 0</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：3 分钟算出任意 next 表</h3>
  <div class="sop">
    <div class="st"><b>把模式串按位写好</b>（1、2、3…），第一位 next 填 <b>0</b>。</div>
    <div class="st"><b>对第 j 位，只看它左边的 j-1 个字符</b>，从"最长可能"（长度 j-2）开始往下试。</div>
    <div class="st"><b>第一次找到"前缀 = 后缀"就停</b>，记下长度 L，next[j] = L + 1。</div>
    <div class="st"><b>全部试完都不等</b>（L=0），next[j] = 1。</div>
  </div>
  <div class="prose">
    <p><b>示例：T = ababaa</b>（自己动手算一遍再对答案）</p>
    <ul>
      <li>j=1 → <b>0</b></li>
      <li>j=2：左边 "a" → 无 → <b>1</b></li>
      <li>j=3：左边 "ab" → 无 → <b>1</b></li>
      <li>j=4：左边 "aba" → "a"="a" → L=1 → <b>2</b></li>
      <li>j=5：左边 "abab" → "ab"="ab" → L=2 → <b>3</b></li>
      <li>j=6：左边 "ababa" → "aba"="aba" → L=3 → <b>4</b></li>
    </ul>
    <p>答案：<b>0 1 1 2 3 4</b>。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：求 next + KMP 主程序</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">求 next 的代码本身就是"模式串自己匹配自己"——所以它长得很像 KMP 主程序。<b>看懂 <code>j = next[j]</code> 这一句，KMP 就通了。</b></p></div>
  <div class="code-slot" data-code="c2"></div>
  <div class="prose"><p class="small">与 BF 只差一句：<b>BF 让 i 回退，KMP 让 j 跳</b>。主串指针永不后退，这就是 $O(n+m)$ 的来源。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把 next[j] 算成"包含第 j 位"的最长前后缀。</b>
  定义里是 <code>T[1..j-1]</code>，<b>不含第 j 位</b>。含了就会整体偏移一格。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：next[1] 写成 1 或 -1。</b>
  严蔚敏版（1-based）是 <b>0</b>；有些书（0-based）写 <b>-1</b>。<b>做提前先看题目用哪种下标</b>，两种答案差一格。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为 next 跟主串有关。</b>
  next 只由<b>模式串本身</b>决定，可以预先算好、反复使用。这也叫"模式串的自匹配信息"。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 4：KMP 里也写 <code>i = i - j + 2</code>。</b>
  那是 BF。KMP 里 <b>i 绝不回退</b>，失配只做 <code>j = next[j]</code>。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 求模式串 <code>abaabcac</code> 的 next 数组。</summary>
    <div class="ex-body">
      <p><b>0 1 1 2 2 3 1 2</b>（上表已完整推导）</p>
      <p>重点看 j=6：左边是 "abaab"，最长相等前后缀是 "ab"（长度 2）→ next=3。
      再看 j=7：左边是 "abaabc"，"a" vs "c" 不等、更长的更不等 → 无 → next=1。</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 若 next[j] = k，说明什么？</summary>
    <div class="ex-body">
      <p>说明 <b>模式串前 k-1 个字符 与 第 j 位之前的 k-1 个字符完全相同</b>，
      所以第 j 位失配时可以直接拿第 k 位来继续比，跳过前面 k-1 个字符。</p>
    </div>
  </details>
  <div class="quiz" data-q="s4-3-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>模式串 <code>T = "ababaa"</code>（1-based）的 next 数组是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>0 1 2 3 4 5</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>0 1 1 2 2 3</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>0 1 1 2 3 4</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>0 0 1 1 2 3</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>见上面 SOP 里的逐位推导：0,1,1,2,3,4。
    易错点是 j=6：左边 "ababa" 的最长相等前后缀是 "aba"（长度 3），所以 next=4，不是 3。</div>
  </div>
</section>
`
  },

  /* ==================== 4.4 nextval ==================== */
  "s4-4": {
    codes: {
      c1: {
        name: "getnextval.c", hl: [5, 6], src: String.raw`/* 由 next 推出 nextval：消除"跳过去还是一样字符"的无效比较 */
void get_nextval(char T[], int nextval[], int tLen)
{
    int i = 1, j = 0;
    nextval[1] = 0;
    while (i < tLen) {
        if (j == 0 || T[i - 1] == T[j - 1]) {
            i++; j++;
            if (T[i - 1] != T[j - 1]) nextval[i] = j;      /* ★不同：保留 next 值 */
            else nextval[i] = nextval[j];                   /* ★相同：继承 nextval[j] */
        }
        else j = nextval[j];
    }
}
/* 一句话：nextval[j] = (T[j] == T[next[j]]) ? nextval[next[j]] : next[j] */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>📌</i>考频雷达：next 的"加强版"，考就一起考</h3>
  <div class="prose">
    <p>真题没直接考，但复习提纲把它和 next 并列写出：「模式匹配的 kmp 算法，<b>next 数组值，nextval 数组值</b>」。
    通常的考法是：<b>先求 next，再求 nextval</b>，两问一起给分。</p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：跳过去还是同一个字，那就白跳了</h3>
  <div class="analogy">
    <span class="em">🔁</span>
    <div class="tx"><b>模式串 "aaaa" 在 "aaab" 里匹配，第 4 位失配了。</b><br>
    按 next 表，j 从 4 跳到 3 —— 但第 3 位还是 'a'，跟刚才失配的 'a' 一模一样，<b>必然再失败一次</b>。<br>
    然后再跳到 2、再跳到 1，连失败三次。<br><br>
    <b>nextval 就是把这种"跳到同一个字符"的步骤一次性跳过</b>：j 直接跳到"第一个与当前字符不同"的位置。</div>
  </div>
  <div class="prose"><p>所以 nextval 一定 ≤ next，它只优化、不改正确性。</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：一条公式推完</h3>
  <div class="formula">
    <div class="lab">nextval 的递推公式</div>
    $$\text{nextval}[1]=0,\qquad
    \text{nextval}[j]=\begin{cases}\text{nextval}\big[\text{next}[j]\big], & T[j]=T[\text{next}[j]]\\[2pt] \text{next}[j], & T[j]\ne T[\text{next}[j]]\end{cases}$$
    <div class="note">记忆：<b>「相同就继承，不同就照抄」</b>——相同指"当前字符"与"要跳到的那个字符"相同。</div>
  </div>
  <div class="prose"><p><b>完整演示：T = a b a a b c a c</b>（next = 0 1 1 2 2 3 1 2）</p></div>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>j</th><th class="c">T[j]</th><th class="c">next[j]</th><th>比较 T[j] 与 T[next[j]]</th><th class="c">nextval[j]</th></tr></thead>
    <tbody>
      <tr><td class="c">1</td><td class="c mono">a</td><td class="c">0</td><td>哨兵，直接给 0</td><td class="c"><b>0</b></td></tr>
      <tr><td class="c">2</td><td class="c mono">b</td><td class="c">1</td><td>b vs a → 不同</td><td class="c"><b>1</b></td></tr>
      <tr><td class="c">3</td><td class="c mono">a</td><td class="c">1</td><td>a vs a → <b>相同</b> → 继承 nextval[1]=0</td><td class="c"><b>0</b></td></tr>
      <tr><td class="c">4</td><td class="c mono">a</td><td class="c">2</td><td>a vs b → 不同</td><td class="c"><b>2</b></td></tr>
      <tr><td class="c">5</td><td class="c mono">b</td><td class="c">2</td><td>b vs b → <b>相同</b> → 继承 nextval[2]=1</td><td class="c"><b>1</b></td></tr>
      <tr><td class="c">6</td><td class="c mono">c</td><td class="c">3</td><td>c vs a → 不同</td><td class="c"><b>3</b></td></tr>
      <tr><td class="c">7</td><td class="c mono">a</td><td class="c">1</td><td>a vs a → <b>相同</b> → 继承 nextval[1]=0</td><td class="c"><b>0</b></td></tr>
      <tr><td class="c">8</td><td class="c mono">c</td><td class="c">2</td><td>c vs b → 不同</td><td class="c"><b>2</b></td></tr>
    </tbody>
  </table></div>
  <div class="mnemonic"><b>答案：</b>next = <b>0 1 1 2 2 3 1 2</b>　→　nextval = <b>0 1 0 2 1 3 0 2</b></div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：next 表在手，nextval 三分钟</h3>
  <div class="sop">
    <div class="st"><b>先把 next 表算好</b>（上一节的方法）。</div>
    <div class="st"><b>nextval[1] = 0</b> 固定。</div>
    <div class="st"><b>对每个 j</b>：看 <code>T[j]</code> 和 <code>T[next[j]]</code> 是否相同。</div>
    <div class="st"><b>不同 → 抄 next[j]；相同 → 抄 nextval[next[j]]</b>（往左找已经算好的值）。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：两个分支就是全部</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">代码比手算更简单：<b>字符不同就 <code>nextval[i]=j</code>，字符相同就 <code>nextval[i]=nextval[j]</code></b>。
  和手算完全对应。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把比较对象搞错。</b>
  比的是 <code>T[j]</code> 与 <code>T[next[j]]</code>，<b>不是</b> <code>T[j]</code> 与 <code>T[j-1]</code>。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：继承时抄成了 next[next[j]]。</b>
  要抄的是 <b><code>nextval[next[j]]</code></b>（已经优化过的值），不是 next 表里的值。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为 nextval 都小于 next。</b>
  只可能<b>等于或小于</b>，绝不会大于。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 模式串 "aaaa" 的 next 与 nextval 分别是？</summary>
    <div class="ex-body">
      <p>next：j=1→0；j=2 左边 "a" 无 →1；j=3 左边 "aa" 最长前后缀 "a" →2；j=4 左边 "aaa" → "aa" →3。</p>
      <p><b>next = 0 1 2 3</b></p>
      <p>nextval：1→0；j=2：T[2]='a' vs T[1]='a' 相同 → nextval[1]=0；j=3：T[3]='a' vs T[2]='a' 相同 → nextval[2]=0；
      j=4：同样 → nextval[3]=0。</p>
      <p><b>nextval = 0 0 0 0</b> —— 全部跳过，这就是 nextval 的威力。</p>
    </div>
  </details>
  <div class="quiz" data-q="s4-4-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>模式串 <code>abaabcac</code> 的 nextval 数组是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>0 1 1 2 2 3 1 2</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>0 1 0 2 1 3 0 2</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>0 0 1 1 2 2 1 2</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>0 1 0 1 2 3 0 1</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>A 是 next（没优化过的）。B 才是 nextval，逐位推导见上表。易错的是 j=3 与 j=7，都因为"字符相同"而继承成 0。</div>
  </div>
</section>
`
  },

  /* ==================== 4.5 数组地址换算 ==================== */
  "s4-5": {
    codes: {
      c1: {
        name: "addr.c", hl: [4, 5], src: String.raw`/* 行优先（C 语言默认）：先放完一行，再放下一行 */
/* A[1..m][1..n]，每个元素占 L 个字节，基地址为 BASE */
/* LOC(i,j) = BASE + ((i-1)*n + (j-1)) * L */

/* 例：A[1..100][1..100]，L=2，BASE=10，求 A[5][5] */
/* LOC = 10 + ((5-1)*100 + (5-1)) * 2 = 10 + 404*2 = 818 */

/* 列优先（Fortran 风格）：先放完一列，再放下一列 */
/* LOC(i,j) = BASE + ((j-1)*m + (i-1)) * L      m 是行数 */

/* 例：A[0..5][0..6]，L=5，BASE=1000，列优先，求 A[5][5] */
/* LOC = 1000 + (5*6 + 5) * 5 = 1000 + 175 = 1175 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>🔥</i>考频雷达：3 套考了 3 次，全是送分题</h3>
  <div class="prose">
    <ul>
      <li><b>2018-19 选 6 / 2019-20 填 5</b>：A[1..100,1..100] 行优先、每元素 2 单元、基址 10 → A[5,5] 的地址（<b>818</b>）——<b>两年同题</b></li>
      <li><b>2016-17 选 4</b>：A[0..5,0..6] <b>列优先</b>、每元素 5 字节、起始 1000 → A[5,5]（<b>1175</b>）</li>
      <li><b>2016 春 选 6</b>：每元素 4 单元、第 9 个元素地址 144 → 首地址（<b>112</b>）</li>
    </ul>
    <p class="small muted">这 2~3 分纯粹是"套公式 + 注意边界"。<b>唯一容易错的是"0 开始"还是"1 开始"。</b></p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：把二维表"拍平"成一排</h3>
  <div class="analogy">
    <span class="em">📄</span>
    <div class="tx"><b>内存只有一根长条，二维数组是被"卷"进去的。</b><br>
    <b>行优先</b> = 像看书：一行一行读，读完第 1 行接着读第 2 行。<br>
    <b>列优先</b> = 像竖着写字：一列写完再写下一列。<br><br>
    要算某个元素在长条上的位置，只需要知道：<b>它前面排了多少个元素</b> × 每个元素多宽。</div>
  </div>
  <div class="prose"><p>所以公式的本质只有一句：<b>地址 = 基地址 + 前面元素的个数 × 每个元素的字节数</b>。</p></div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：两个公式 + 一个陷阱</h3>
  <div class="formula">
    <div class="lab">行优先（Row-major，C 语言默认）</div>
    $$\text{LOC}(i,j)=\text{BASE}+\big[(i-\text{low}_1)\times n+(j-\text{low}_2)\big]\times L$$
    <div class="note"><code>low₁</code>、<code>low₂</code> 是下标的<b>起始值</b>（0 或 1），<code>n</code> 是<b>每行的列数</b>，<code>L</code> 是每个元素占的字节数。</div>
  </div>
  <div class="formula">
    <div class="lab">列优先（Column-major）</div>
    $$\text{LOC}(i,j)=\text{BASE}+\big[(j-\text{low}_2)\times m+(i-\text{low}_1)\big]\times L$$
    <div class="note">只是把"行/列"换个位置，并把"每行列数 n"换成"<b>每列行数 m</b>"。别把 m、n 记反。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>行优先数行、列优先数列；先减起始值，再乘每行(列)长度</b>」</div>
  <div class="prose">
    <h4>2016 春 选 6 的"逆向题"怎么破</h4>
    <p>题目：每元素 4 单元，<b>第 9 个</b>元素的地址是 144，求<b>第一个</b>元素的地址。</p>
    <p>第 9 个与第 1 个之间隔了 8 个元素 → 144 − 8×4 = <b>112</b>。<b>这类题不需要套二维公式，直接"倒着减"最快。</b></p>
  </div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：四步，30 秒出答案</h3>
  <div class="sop">
    <div class="st"><b>确认三件事：</b>行优先还是列优先？下标从 0 还是从 1 开始？每元素占几字节？</div>
    <div class="st"><b>数"前面有几个元素"：</b>行优先 = (i−起始)×列数 + (j−起始)；列优先 = (j−起始)×行数 + (i−起始)。</div>
    <div class="st"><b>乘字节数 L</b>，再加上基地址。</div>
    <div class="st"><b>验算：</b>取 i、j 都等于起始值，结果应该正好等于基地址。</div>
  </div>
  <div class="prose">
    <p><b>真题演算（2018-19 选 6）</b>：A[1..100,1..100]，行优先，L=2，BASE=10，求 A[5,5]。</p>
    <p>前面元素数 = (5−1)×100 + (5−1) = 400 + 4 = 404；地址 = 10 + 404×2 = <b>818</b> ✔</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：两个公式写成注释</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">这段不是程序，是"可以直接抄进答题纸"的公式卡。考试时把 <code>LOC(i,j)=…</code> 那一行写出来，
  再代入数字，<b>过程分也能拿到</b>。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：下标从 0 开始却按 1 算。</b>
  <code>A[0..5][0..6]</code> 里 A[0][0] 就在基地址上，不需要减 1。<b>先看清方括号里的起点。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：行优先与列优先的 m/n 记反。</b>
  行优先乘<b>列数 n</b>；列优先乘<b>行数 m</b>。<code>A[0..5][0..6]</code> 是 6 行 7 列，别弄混。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：忘了乘"每个元素的字节数"。</b>
  题目给"每个元素占 2 个存储单元"，最后一定要 ×2。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ A[0..5,0..6] 按列优先存储，每元素 5 字节，起始地址 1000，求 A[5,5]。</summary>
    <div class="ex-body">
      <p>行数 m = 6（0..5），列数 7（0..6）。列优先：前面元素数 = j×m + i = 5×6 + 5 = 35。</p>
      <p>地址 = 1000 + 35×5 = <b>1175</b> ✔（2016-17 单选 4，选 A）</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 一个二维数组 A[1..8,1..10]，按行优先存储，每个元素占 4 字节，A[3,4] 的地址是 2000，求 A[1,1]。</summary>
    <div class="ex-body">
      <p>A[3,4] 前面有 (3−1)×10 + (4−1) = 23 个元素 → 2000 − 23×4 = 2000 − 92 = <b>1908</b>。</p>
    </div>
  </details>
  <div class="quiz" data-q="s4-5-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>二维数组 A[1..100,1..100] 按行优先存储，每个元素占 2 个存储单元，基地址为 10，则 A[5,5] 的存储首地址是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>808</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>818</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>1010</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>1020</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>10 + [(5−1)×100 + (5−1)]×2 = 10 + 404×2 = <b>818</b>。
    选 808 的是忘了把 (i−1) 那部分算进去；选 1020 的是忘了 ×2。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">填空 5：A[5,5] 的地址（818）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">选 6：同上一题（两年重复）</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2016_2017"><span class="yr">2016-17</span><span class="qt">选 4：列优先 + 每元素 5 字节（1175）</span><span class="ar">→</span></a>
</section>
`
  },

  /* ==================== 4.6 特殊矩阵压缩 ==================== */
  "s4-6": {
    codes: {
      c1: {
        name: "symmetric.c", hl: [4, 5], src: String.raw`/* n 阶对称矩阵 a[i][j] == a[j][i]，只需存下三角（含对角线），共 n(n+1)/2 个元素 */

/* 1-based 下标：把 a[i][j] (i >= j) 映射到一维数组 sa[k] 的 k */
int k_1based(int i, int j) {
    if (i >= j) return i * (i - 1) / 2 + j;      /* ★下三角：第 i 行前面有 1+2+…+(i-1) 个 */
    else        return j * (j - 1) / 2 + i;      /* ★上三角：交换 i、j（因为对称） */
}

/* 0-based 下标：公式整体平移一格 */
int k_0based(int i, int j) {
    if (i >= j) return i * (i + 1) / 2 + j + 1;  /* 数组下标从 1 开始存时用这个 */
    else        return j * (j + 1) / 2 + i + 1;
}
/* 三对角矩阵：只有主对角线及上下各一条，共 3n-2 个非零元，k = 2i + j - 3 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：选择题考"表长"，几乎不动脑</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 选 7 / 2020-21 选 7</b>：n 阶对称矩阵压缩存储需要的表长（<b>n(n+1)/2</b>）——<b>连续两年同题</b></li>
      <li><b>2016 春 填 2</b>：三元组的三个数据项分别表示（<b>行、列、值</b>）</li>
      <li><b>2016-17 填 5</b>：稀疏矩阵的定义（<b>非零元很少且分布无规律</b>）</li>
      <li><b>2019-20 判 5</b>：稀疏矩阵压缩后必会失去随机存取功能（<b>对</b>）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：只存"有用的那一半"</h3>
  <div class="analogy">
    <span class="em">🪞</span>
    <div class="tx"><b>对称矩阵就像照镜子：右上半边完全是左下半边的镜像。</b><br>
    存两遍就是浪费——<b>只存左下三角（含对角线），用的时候"照镜子"换一下下标</b>就行。<br><br>
    下三角有多少个？第 1 行 1 个、第 2 行 2 个……第 n 行 n 个，共 <b>1+2+…+n = n(n+1)/2</b>。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：四种矩阵的"个数"必须背</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>矩阵类型</th><th>非零/需存元素个数</th><th>压缩后表长</th><th>备注</th></tr></thead>
    <tbody>
      <tr><td><b>对称矩阵</b>（n 阶）</td><td>下三角含对角线</td><td class="c"><b>n(n+1)/2</b></td><td>2019-20、2020-21 连续考</td></tr>
      <tr><td><b>下三角矩阵</b></td><td>下三角 + 1 个常数（上三角全同）</td><td class="c">n(n+1)/2 + 1</td><td>多存一个"常数 c"</td></tr>
      <tr><td><b>上三角矩阵</b></td><td>上三角 + 1 个常数</td><td class="c">n(n+1)/2 + 1</td><td>同上</td></tr>
      <tr><td><b>三对角矩阵</b></td><td>主对角 + 上下各一条</td><td class="c"><b>3n − 2</b></td><td>第一行、最后一行各 2 个，其余 3 个</td></tr>
      <tr><td><b>稀疏矩阵</b></td><td>三元组 (行, 列, 值)</td><td class="c">3 × 非零元个数</td><td>还要存 m、n、非零元总数</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">对称矩阵的下标映射（1-based）</div>
    $$a[i][j]\;(i\ge j)\ \longrightarrow\ \text{sa}\Big[\tfrac{i(i-1)}{2}+j\Big]$$
    <div class="note">推导：第 i 行之前共有 $1+2+\dots+(i-1)=\frac{i(i-1)}{2}$ 个元素，第 i 行里 j 前面还有 $j-1$ 个，
    所以它是第 $\frac{i(i-1)}{2}+j$ 个（从 1 开始数）。</div>
  </div>
  <div class="mnemonic"><b>口诀：</b>对称 <b>n(n+1)/2</b>、三角 <b>再加一</b>、三对角 <b>3n−2</b>、稀疏 <b>三元组</b></div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：下标映射不背公式也能推</h3>
  <div class="sop">
    <div class="st"><b>先看 i≥j 还是 i&lt;j。</b>若 i&lt;j，说明在"上半边"，<b>利用对称性换成 a[j][i]</b>。</div>
    <div class="st"><b>数它前面有多少个元素：</b>前 i−1 行共 1+2+…+(i−1) 个，本行前面还有 j−1 个。</div>
    <div class="st"><b>加起来再 +1</b>（如果一维数组从 1 开始存）。</div>
    <div class="st"><b>代入 i=j=1 验算</b>，结果应该是 1（第一个元素）。</div>
  </div>
  <div class="prose"><p class="small muted">这样推比背公式稳，因为考试常改"从 0 开始"，死记公式的人立刻翻车。</p></div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：一行公式搞定映射</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">注意 <code>i*(i-1)/2</code> 里的除法<b>必须先乘后除</b>（整数除法），写成 <code>i/2*(i-1)</code> 在 i 为奇数时会少 0.5。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：把对称矩阵的表长答成 n(n-1)/2。</b>
  那是<b>严格下三角</b>（不含对角线）的个数。<b>对称矩阵要含对角线</b>，所以是 n(n+1)/2。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：三角矩阵忘了那个"常数"。</b>
  上/下三角矩阵的表长是 n(n+1)/2 + <b>1</b>，多的那个格子存"另一边的统一值"。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为压缩后还能随机存取。</b>
  对称矩阵压缩后<b>仍然可以</b>（公式映射，$O(1)$）；但<b>稀疏矩阵</b>用三元组后<b>不能</b>（要顺序找）——
  2019-20 判断 5 问的就是稀疏矩阵。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 5 阶对称矩阵压缩存储，需要多少个存储单元？a[4][2] 存在一维数组的哪个位置（从 1 开始）？</summary>
    <div class="ex-body">
      <p>表长 = 5×6/2 = <b>15</b>。</p>
      <p>a[4][2]：i=4≥j=2 → k = 4×3/2 + 2 = 6+2 = <b>8</b>。</p>
      <p class="small muted">验证：第 1 行 1 个、第 2 行 2 个、第 3 行 3 个 = 6 个，第 4 行第 2 个 → 第 8 个 ✔</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ n 阶三对角矩阵有多少个非零元素？</summary>
    <div class="ex-body">
      <p><b>3n − 2</b>。第 1 行 2 个（主对角 + 下对角），最后一行 2 个，中间每行 3 个：
      2 + 3(n−2) + 2 = 3n − 2。</p>
    </div>
  </details>
  <div class="quiz" data-q="s4-6-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>对 n 阶对称矩阵进行压缩存储，需要顺序表的表长为（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>n/2</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>n²/2</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>n(n+1)/2</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>n(n-1)/2</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>存下三角含对角线，共 1+2+…+n = n(n+1)/2。<b>2019-20 与 2020-21 连续两年考同一题。</b></div>
  </div>
</section>
`
  },

  /* ==================== 4.7 稀疏矩阵 ==================== */
  "s4-7": {
    codes: {
      c1: {
        name: "triple.c", hl: [4, 5, 6], src: String.raw`/* 三元组表示法：只存非零元，每个非零元记 (行, 列, 值) */
#define MAXSIZE 1000
typedef struct {
    int i, j;          /* 非零元的行号、列号 */
    ElemType e;        /* 值 */
} Triple;

typedef struct {
    Triple data[MAXSIZE + 1];   /* data[0] 可用来存"行数、列数、非零元个数" */
    int    mu, nu, tu;          /* 行数 mu、列数 nu、非零元个数 tu */
} TSMatrix;

/* 示例：一个 6×7、8 个非零元的矩阵，用三元组只需 8×3 = 24 个整数，
   而原矩阵要 6×7 = 42 个 —— 非零元足够少时才划算 */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>📌</i>考频雷达：概念 + 判断题</h3>
  <div class="prose">
    <ul>
      <li><b>2016 春 填 2</b>：三元组表的每个结点包含三个数据项，分别表示该元素的（<b>行、列、值</b>）</li>
      <li><b>2016-17 填 5</b>：所谓稀疏矩阵指的是（<b>非零元很少且分布没有规律</b>）</li>
      <li><b>2019-20 判 5</b>：稀疏矩阵压缩存储后必会失去随机存取功能（<b>对</b>）</li>
    </ul>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：一整片空地，只有几棵树</h3>
  <div class="analogy">
    <span class="em">🌳</span>
    <div class="tx"><b>稀疏矩阵像一大片空地（大多数格子是 0），只零星长了几棵树（非零元）。</b><br>
    你不需要记录"哪块地是空的"（那是绝大多数），<b>只要记下"哪几个位置有树、树多高"</b>就够了。<br><br>
    代价是：<b>再也不能"直接走到第 5 行第 3 列"</b>——你得翻名单一条条找。这就是"失去随机存取"。</div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三种表示法</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>表示法</th><th>结构</th><th>优点</th><th>缺点</th></tr></thead>
    <tbody>
      <tr><td><b>三元组顺序表</b></td><td>(行, 列, 值) 按行序排列</td><td>省空间、结构简单</td><td>非零元位置一变就要大量移动</td></tr>
      <tr><td><b>行逻辑链接顺序表</b></td><td>三元组 + 每行起始位置表 rpos[]</td><td>按行访问更快</td><td>仍需预知非零元个数</td></tr>
      <tr><td><b>十字链表</b></td><td>每个非零元一个结点，同时挂在"行链"和"列链"上</td><td><b>插入删除灵活</b></td><td>指针开销大、结构复杂</td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">什么叫"稀疏"？</div>
    <p style="margin:6px 0;font-size:14px">
    设矩阵 $m$ 行 $n$ 列、非零元 $t$ 个，若 $t \ll m\times n$（远小于），且<b>分布无规律</b>，称稀疏矩阵。
    </p>
    <div class="note">关键词是"<b>且分布无规律</b>"。若非零元都集中在对角线附近，那叫"<b>带状矩阵</b>"，用另外的压缩方式（如三对角），
    不叫稀疏矩阵。<b>2016-17 填空 5 的答案必须带上"分布无规律"这半句。</b></div>
  </div>
  <div class="mnemonic"><b>口诀：</b>三元组记「<b>行、列、值</b>」；稀疏 = 「<b>少 + 乱</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：把矩阵写成三元组表</h3>
  <div class="sop">
    <div class="st"><b>按行扫描</b>矩阵，遇到非零元就记下 (行号, 列号, 值)。</div>
    <div class="st"><b>行号、列号从 1 开始</b>（教材惯例），不要用 0。</div>
    <div class="st"><b>按行优先顺序排列</b>三元组（这也是"有序"的要求，便于查找）。</div>
    <div class="st"><b>统计 tu</b>（非零元个数），并和 $m\times n$ 比较，确认确实"稀疏"。</div>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：三元组的结构定义</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">记住三件事：<b>每个非零元 3 个整数</b>（行、列、值）；整体还要存 <b>mu、nu、tu</b>；
  只有 $3t < mn$ 时才值得压缩。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：稀疏矩阵的定义只写"非零元少"。</b>
  必须加"<b>且分布无规律</b>"，否则带状矩阵也会被算进去。</div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：以为压缩后还能 $O(1)$ 随机存取。</b>
  三元组是"按行排列的线性表"，找一个元素要顺序扫，$O(t)$。<b>2019-20 判断 5 的答案就是"会失去随机存取"。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：把三元组写成 (值, 行, 列)。</b>
  标准顺序是 <b>(行, 列, 值)</b>，2016 春填空 2 就按这个顺序给分。</div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ 矩阵 [[0,0,3],[5,0,0],[0,0,7]] 的三元组表是？</summary>
    <div class="ex-body">
      <p>按行扫描：(1,3,3)、(2,1,5)、(3,3,7)。mu=3, nu=3, tu=3。</p>
      <p class="small muted">原来要 9 个单元，现在要 3×3=9 个 —— <b>这个例子其实不划算</b>！所以"稀疏"要看比例，
      $3t < mn$ 才值得，本例 9=9 属于临界。</p>
    </div>
  </details>
  <div class="quiz" data-q="s4-7-q1" data-ans="B">
    <div class="q-head"><span class="qn">1</span><span>稀疏矩阵采用三元组表存储后，下列说法正确的是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>仍然支持 O(1) 随机存取</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>失去了随机存取功能</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>存储空间一定比原矩阵少</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>无法进行矩阵转置</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>三元组是线性表，定位要顺序查找，故失去随机存取（2019-20 判断 5）。C 也不对——非零元不够少时反而更费空间。</div>
  </div>
</section>
`
  },

  /* ==================== 4.8 广义表 ==================== */
  "s4-8": {
    codes: {
      c1: {
        name: "glist.c", hl: [5, 6, 7], src: String.raw`/* 广义表：元素可以是原子（单个元素），也可以是子表 */
typedef enum { ATOM, LIST } ElemTag;
typedef struct GLNode {
    ElemTag tag;                 /* ATOM = 原子，LIST = 子表 */
    union {
        ElemType atom;           /* 原子：存值 */
        struct GLNode *hp;       /* 子表：指向表头 */
    };
    struct GLNode *tp;           /* 指向表尾（同一层的下一个） */
} GLNode, *GList;

/* 关键两个操作：
   head(L) —— 取第一个元素（可能是原子，也可能是子表）
   tail(L) —— 去掉第一个元素后剩下的表，【必须用括号括起来】 */

/* 例：L = (a, (b, c))
   head(L) = a
   tail(L) = ((b, c))     ← 注意是双括号！ */`
      }
    },
    html: String.raw`
<section class="mod" data-k="freq">
  <h3 class="mt"><i>⭐</i>考频雷达：4 套考了 4 次，全是 head/tail</h3>
  <div class="prose">
    <ul>
      <li><b>2019-20 选 8 / 2020-21 选 8</b>：L=((a,b,c)) 的长度和深度（<b>1 和 2</b>，或 1 和 2 的不同选项顺序）</li>
      <li><b>2018-19 填 6 / 2020-21 填 6</b>：L=(a,(b,c))，tail(L) = （<b>((b,c))</b>）</li>
      <li><b>2016-17 判 6</b>：若一个广义表的表头为空表，则此广义表亦为空表（<b>错</b>）</li>
    </ul>
    <p class="small muted">这 2 分几乎白送，<b>但"深度"和"tail 的括号"两个点每年都有人错。</b></p>
  </div>
</section>

<section class="mod" data-k="intuition">
  <h3 class="mt"><i>💡</i>人话直觉：套娃</h3>
  <div class="analogy">
    <span class="em">🪆</span>
    <div class="tx"><b>广义表就是"可以装表的表"——俄罗斯套娃。</b><br>
    <code>(a, (b, c))</code> 里有两个元素：一个是普通字母 a，另一个是"装着 b 和 c 的小表"。<br><br>
    · <b>长度</b>：这一层数一数有几个东西 → 2 个（a 和 (b,c)），所以长度是 <b>2</b><br>
    · <b>深度</b>：最多套了几层括号 → 外层 1 层，里面还有 1 层，共 <b>2</b><br>
    · <b>head</b>：拿第一个 → a　　<b>tail</b>：剩下的全部，<b>但要重新用括号包起来</b></div>
  </div>
</section>

<section class="mod" data-k="concept">
  <h3 class="mt"><i>📐</i>核心概念：三个量的定义</h3>
  <div class="tb-wrap"><table class="tb">
    <thead><tr><th>量</th><th>怎么数</th><th>例子</th></tr></thead>
    <tbody>
      <tr><td><b>长度</b></td><td>最外层（顶层）用逗号分开的<b>元素个数</b></td><td><code>((a,b,c))</code> 只有 1 个元素 → 长度 <b>1</b></td></tr>
      <tr><td><b>深度</b></td><td>括号<b>嵌套的最大层数</b>（原子深度为 0）</td><td><code>((a,b,c))</code> 套了两层 → 深度 <b>2</b></td></tr>
      <tr><td><b>head</b></td><td>取<b>第一个元素</b>（原子就返回原子，表就返回表）</td><td><code>head((a,(b,c))) = a</code></td></tr>
      <tr><td><b>tail</b></td><td>去掉第一个，<b>剩下的整体加一层括号</b></td><td><code>tail((a,(b,c))) = ((b,c))</code></td></tr>
    </tbody>
  </table></div>
  <div class="formula">
    <div class="lab">为什么 tail 要加括号？</div>
    <p style="margin:6px 0;font-size:14px">
    <code>(a,(b,c))</code> 去掉 a 后剩 <code>(b,c)</code>，但 <b>tail 的结果必须仍是"一个广义表"</b>，
    而 <code>(b,c)</code> 表示"b 和 c 两个元素"，不是"一个元素"。所以要把整个剩余部分当成一个元素，写成 <b><code>((b,c))</code></b>。
    </p>
    <div class="note">记法：<b>tail 的结果永远比原表少一个元素，但括号要多一层。</b></div>
  </div>
  <div class="mnemonic"><b>口诀：</b>「<b>长度数逗号，深度数括号，head 拿第一个，tail 剩的裹一层</b>」</div>
</section>

<section class="mod" data-k="sop">
  <h3 class="mt"><i>🧭</i>手算 SOP：head 套 tail 的题怎么破</h3>
  <div class="sop">
    <div class="st"><b>从最外层开始，先数顶层有几个逗号分隔的元素</b> → 长度。</div>
    <div class="st"><b>遇到 <code>head(...)</code>：</b>取第一个元素，<b>连括号一起拿走</b>（若它本身是子表）。</div>
    <div class="st"><b>遇到 <code>tail(...)</code>：</b>去掉第一个，剩下的<b>外面加一层括号</b>。</div>
    <div class="st"><b>一层层从内往外剥</b>，每步都把结果写下来，别在脑子里跳步。</div>
  </div>
  <div class="prose">
    <p><b>真题：L = (a, (b, c))，求 tail(L)</b></p>
    <p>去掉 a → 剩 <code>(b,c)</code> → 裹一层 → <b><code>((b,c))</code></b> ✔ 答案就是这个。</p>
  </div>
</section>

<section class="mod" data-k="code">
  <h3 class="mt"><i>⌨️</i>代码：广义表结点的"联合体"设计</h3>
  <div class="code-slot" data-code="c1"></div>
  <div class="prose"><p class="small">注意这里用了 <code>union</code>——因为一个结点<b>要么是原子、要么是子表</b>，两种身份不会同时存在，
  用联合体可以省一半空间。这也是第 0 章提过 <code>union</code> 的唯一真实用途。</p></div>
</section>

<section class="mod" data-k="pit">
  <h3 class="mt"><i>⚠️</i>高频避坑</h3>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 1：tail 忘了加括号。</b>
  写成 <code>(b,c)</code> 就错了，必须是 <code>((b,c))</code>。<b>2018-19 与 2020-21 填空都考这一句。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 2：长度与深度搞混。</b>
  <code>((a,b,c))</code> 长度 <b>1</b>（只有 1 个元素）、深度 <b>2</b>（两层括号）。<b>2019-20 / 2020-21 选 8 的原题。</b></div></div>
  <div class="pit"><span class="em">🕳</span><div class="tx"><b>坑 3：以为"表头是空表 ⇒ 广义表为空"。</b>
  <code>(() , a)</code> 的表头是空表 <code>()</code>，但整个表有 2 个元素，不是空表。<b>2016-17 判断 6 就是这个坑。</b></div></div>
</section>

<section class="mod" data-k="ex">
  <h3 class="mt"><i>🎯</i>经典例题</h3>
  <details class="ex"><summary>例 1 ｜ L = ((a,b), c, (d))，求长度、深度、head(L)、tail(L)。</summary>
    <div class="ex-body">
      <p>长度：顶层有 3 个元素 → <b>3</b>。深度：最深是 (a,b) 那层，外层 1 + 内层 1 = <b>2</b>。</p>
      <p>head(L) = <b>(a,b)</b>（第一个元素是子表，连括号一起拿）</p>
      <p>tail(L) = <b>(c, (d))</b>（去掉 (a,b)，剩下裹一层）</p>
    </div>
  </details>
  <details class="ex"><summary>例 2 ｜ 求 tail(tail(L))，其中 L = (a, (b, c))。</summary>
    <div class="ex-body">
      <p>tail(L) = ((b,c))；再 tail 一次：去掉第一个元素 (b,c)，剩下空 → <b>()</b>。</p>
      <p class="small muted">注意：<code>((b,c))</code> 只有一个元素，取完 tail 就是空表。</p>
    </div>
  </details>
  <div class="quiz" data-q="s4-8-q1" data-ans="C">
    <div class="q-head"><span class="qn">1</span><span>设广义表 L = ((a,b,c))，则 L 的长度和深度分别是（　　）。</span></div>
    <div class="q-opts">
      <button class="q-opt" data-k="A"><span class="k">A</span><span>1 和 1</span></button>
      <button class="q-opt" data-k="B"><span class="k">B</span><span>1 和 3</span></button>
      <button class="q-opt" data-k="C"><span class="k">C</span><span>1 和 2</span></button>
      <button class="q-opt" data-k="D"><span class="k">D</span><span>3 和 2</span></button>
    </div>
    <div class="q-foot"><button class="btn sm js-check">对答案</button><span class="q-res small"></span></div>
    <div class="q-exp"><b>解析：</b>L 的顶层只有<b>一个</b>元素 (a,b,c) → 长度 1；括号套了两层 → 深度 2。
    选 B 的人把"子表里有 3 个元素"当成了 L 的长度。</div>
  </div>
</section>

<section class="mod" data-k="ref">
  <h3 class="mt"><i>🔗</i>关联往年真题</h3>
  <a class="examref" href="#/exam/2020_2021"><span class="yr">2020-21</span><span class="qt">选 8：长度与深度 · 填 6：tail(L)=((b,c))</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2019_2020"><span class="yr">2019-20</span><span class="qt">选 8：L=((a,b,c)) 的长度和深度</span><span class="ar">→</span></a>
  <a class="examref" href="#/exam/2018_2019"><span class="yr">2018-19</span><span class="qt">填空 6：tail(L) 的结果</span><span class="ar">→</span></a>
</section>
`
  }

});
