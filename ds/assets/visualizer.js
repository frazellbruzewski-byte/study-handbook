/* ============================================================
   assets/visualizer.js — 核心算法可视化实验室（7 大实验）
   1) list   : 单链表指针步进（头插/尾插/插入/错误断链/删除/逆置）
   2) linear : 顺序栈 / 循环队列 / 中缀转后缀
   3) kmp    : KMP next / nextval 数组与匹配步进
   4) tree   : 二叉树四种遍历 / 哈夫曼树与 WPL / 先序+中序还原 / AVL 旋转
   5) graph  : 图 BFS & DFS 遍历 / Dijkstra 单源最短路径
   6) search : 折半查找（二分查找）区间缩减与比较序列
   7) sort   : 直接插入 / 冒泡 / 简单选择 / 快速排序 / 堆排序步进
   纯手写 SVG + 原生 JS，零依赖
   ============================================================ */
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function S(tag, attrs) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function svg(w, h) {
    const s = S("svg", { viewBox: "0 0 " + w + " " + h, width: w, height: h, class: "stage", preserveAspectRatio: "xMidYMid meet" });
    s.style.maxHeight = Math.min(h, 520) + "px";
    return s;
  }
  function marker(defs, id, color) {
    const m = S("marker", { id: id, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" });
    m.appendChild(S("path", { d: "M0,0 L10,5 L0,10 z", fill: color || "#94a3b8", opacity: .8 }));
    defs.appendChild(m);
  }

  /* ============================================================
     实验室 1：单链表
     ============================================================ */
  const L1 = {
    W: 66, H: 44, GX: 30, GY: 84, COLS: 4,
    init() {
      const n = [];
      let seq = 0;
      const mk = (val) => { const nd = { id: ++seq, val: val, next: null, dead: false }; n.push(nd); return nd; };
      const head = mk("head"); head.isHead = true;
      const a = mk(12), b = mk(34), c = mk(56);
      head.next = a.id; a.next = b.id; b.next = c.id;
      this.seq = seq;
      this.nodes = n; this.headId = head.id;
      return this;
    },
    byId(id) { return this.nodes.find(x => x.id === id); },
    alloc(val) { const nd = { id: ++this.seq, val: val, next: null, dead: false }; this.nodes.push(nd); return nd; },
    clone() { return { nodes: this.nodes.map(x => Object.assign({}, x)), headId: this.headId, seq: this.seq }; },
    snap(steps, desc, ptrs, hl) {
      steps.push({ d: desc, st: this.clone(), ptrs: ptrs || {}, hl: hl || [] });
    },
    opHeadInsert(v) {
      const steps = [];
      this.snap(steps, "准备头插 <b>" + v + "</b>：先申请一个新结点 s。", { head: this.headId }, []);
      const s = this.alloc(v);
      this.snap(steps, "① <code>s = malloc(...)</code>：堆里出现新结点，data=" + v + "，next 暂为空。", { head: this.headId, s: s.id }, [s.id]);
      const h = this.byId(this.headId);
      s.next = h.next;
      this.snap(steps, "② <code>s-&gt;next = head-&gt;next</code>：让 s 先接住原来的首元结点（<b>顺序不能反</b>）。", { head: this.headId, s: s.id }, [s.id, h.next].filter(Boolean));
      h.next = s.id;
      this.snap(steps, "③ <code>head-&gt;next = s</code>：头结点改指 s，插入完成。新结点成了首元结点。", { head: this.headId, s: s.id }, [s.id]);
      return steps;
    },
    opTailInsert(v) {
      const steps = [];
      this.snap(steps, "准备尾插 <b>" + v + "</b>：必须先用一个指针走到表尾。", { head: this.headId, p: this.headId }, []);
      const s = this.alloc(v);
      let cur = this.byId(this.headId), g = 0;
      while (cur.next) { cur = this.byId(cur.next); if (++g > 30) break; }
      s.next = null; cur.next = s.id;
      this.snap(steps, "找到尾结点（data=" + cur.val + "）后：<code>r-&gt;next = s; r = s;</code> —— 注意新尾巴的 next 必须置 NULL。", { head: this.headId, r: cur.id, s: s.id }, [cur.id, s.id]);
      return steps;
    },
    opInsert(pos, v, wrong) {
      const steps = [];
      if (pos < 1) pos = 1;
      this.snap(steps, "按位插入：在第 " + pos + " 个位置插入 <b>" + v + "</b>。先找到第 " + (pos - 1) + " 个结点 p。", { head: this.headId, p: this.headId }, []);
      let p = this.byId(this.headId), k = 0;
      while (k < pos - 1 && p.next) { p = this.byId(p.next); k++; }
      const s = this.alloc(v);
      this.snap(steps, "p 就位（data=" + p.val + "）。申请新结点 s，data=" + v + "。", { p: p.id, s: s.id }, [p.id, s.id]);
      if (!wrong) {
        s.next = p.next;
        this.snap(steps, "① <code>s-&gt;next = p-&gt;next</code>：s 先接住 p 后面的那一串。<b>这一步是整个插入的命门。</b>", { p: p.id, s: s.id }, [s.id]);
        p.next = s.id;
        this.snap(steps, "② <code>p-&gt;next = s</code>：p 再指向 s。两句顺序 = 先接后挂，链不断。", { p: p.id, s: s.id }, [p.id, s.id]);
      } else {
        p.next = s.id;
        this.snap(steps, "❌ 错误顺序：<b>先写 <code>p-&gt;next = s</code></b> —— 此刻 p 原来的后继已经没人记得了。", { p: p.id, s: s.id }, [p.id]);
        s.next = p.next;
        this.snap(steps, "❌ 接着写 <code>s-&gt;next = p-&gt;next</code>：但 p-&gt;next 现在就是 s 自己！于是 <code>s-&gt;next = s</code>，成了<b>自环</b>。", { p: p.id, s: s.id }, [s.id]);
        this.snap(steps, "❌ 结果：p 后面的结点<b>全部失联</b>（红色虚线），再也找不到，内存泄漏。这就是「断链」。", { p: p.id, s: s.id }, []);
      }
      return steps;
    },
    opDelete(pos) {
      const steps = [];
      if (pos < 1) pos = 1;
      let p = this.byId(this.headId), k = 0;
      while (k < pos - 1 && p.next) { p = this.byId(p.next); k++; }
      this.snap(steps, "删除第 " + pos + " 个结点：p 走到它的<b>前驱</b>（data=" + p.val + "）。", { p: p.id, q: p.next }, [p.id]);
      const q = p.next ? this.byId(p.next) : null;
      if (!q) { this.snap(steps, "第 " + pos + " 个结点不存在，删除失败。", { p: p.id }, [p.id]); return steps; }
      this.snap(steps, "q = p-&gt;next，即要删的结点（data=" + q.val + "）。", { p: p.id, q: q.id }, [q.id]);
      p.next = q.next;
      this.snap(steps, "① <code>p-&gt;next = q-&gt;next</code>：让 p 跨过 q。此刻 q 已从链上摘下来。", { p: p.id, q: q.id }, [p.id]);
      q.dead = true;
      this.snap(steps, "② <code>free(q)</code>：释放 q 的内存。<b>先摘链、后释放</b>，顺序反了就是野指针。", { p: p.id }, []);
      return steps;
    },
    opReverse() {
      const steps = [];
      this.snap(steps, "原地逆置：思路是<b>把每个结点依次头插回表头</b>。先断开 head 与后面的联系。", { head: this.headId }, []);
      const h = this.byId(this.headId);
      let p = h.next ? this.byId(h.next) : null;
      h.next = null;
      this.snap(steps, "<code>p = head-&gt;next; head-&gt;next = NULL;</code> —— 结果表初始为空，p 独自领着原来的整串。", { head: this.headId, p: p && p.id }, p ? [p.id] : []);
      let guard = 0;
      while (p && guard++ < 24) {
        const q = p.next ? this.byId(p.next) : null;
        this.snap(steps, "① <code>q = p-&gt;next</code>：先记住 p 的后继（否则下一句一改就丢了）。", { head: this.headId, p: p.id, q: q && q.id }, [p.id]);
        p.next = h.next;
        this.snap(steps, "② <code>p-&gt;next = head-&gt;next</code>：p 指向结果表的当前首元。", { head: this.headId, p: p.id, q: q && q.id }, [p.id]);
        h.next = p.id;
        this.snap(steps, "③ <code>head-&gt;next = p</code>：p 成为新的首元结点。", { head: this.headId, p: p.id, q: q && q.id }, [p.id]);
        p = q;
        this.snap(steps, "④ <code>p = q</code>：前进到原来的下一个。循环直到 p 为空。", { head: this.headId, p: p && p.id }, p ? [p.id] : []);
      }
      this.snap(steps, "逆置完成。时间 O(n)，空间 O(1)。", { head: this.headId }, []);
      return steps;
    }
  };

  function drawList(host, step) {
    const nodes = step.st.nodes;
    const reach = new Set(); {
      let cur = nodes.find(x => x.id === step.st.headId);
      while (cur) { if (reach.has(cur.id)) break; reach.add(cur.id); cur = cur.next ? nodes.find(x => x.id === cur.next) : null; }
    }
    const rows = Math.ceil(nodes.length / L1.COLS);
    const W = L1.COLS * (L1.W + L1.GX) + 40, H = rows * L1.GY + 60;
    const s = svg(W, H);
    const defs = S("defs", {}); s.appendChild(defs);
    marker(defs, "ar1", "#94a3b8");
    const pos = {};
    nodes.forEach((n, i) => {
      const col = i % L1.COLS, row = Math.floor(i / L1.COLS);
      pos[n.id] = { x: 30 + col * (L1.W + L1.GX), y: 34 + row * L1.GY };
    });

    nodes.forEach(n => {
      if (!n.next) return;
      const a = pos[n.id], b = pos[n.next]; if (!a || !b) return;
      const isDead = !reach.has(n.id);
      const sx = a.x + L1.W, sy = a.y + L1.H / 2;
      const tx = b.x - 3, ty = b.y + L1.H / 2;
      let d;
      if (n.id === n.next) {
        d = "M" + sx + "," + sy + " C" + (sx + 28) + "," + (sy - 32) + " " + (a.x - 24) + "," + (sy - 32) + " " + tx + "," + ty;
      } else if (Math.abs(a.y - b.y) < 1) {
        d = "M" + sx + "," + sy + " C" + (sx + 20) + "," + sy + " " + (tx - 20) + "," + ty + " " + tx + "," + ty;
      } else {
        d = "M" + sx + "," + sy + " C" + (sx + 34) + "," + sy + " " + (sx + 34) + "," + ty + " " + tx + "," + ty;
      }
      const p = S("path", { d: d, class: "arr" + (isDead ? " dead" : "") + (step.hl.indexOf(n.id) >= 0 ? " hot" : ""), "marker-end": "url(#ar1)" });
      s.appendChild(p);
    });

    nodes.forEach(n => {
      const { x, y } = pos[n.id];
      const dead = !reach.has(n.id);
      const hot = step.hl.indexOf(n.id) >= 0;
      const g = S("g", {});
      g.appendChild(S("rect", { x: x, y: y, width: L1.W, height: L1.H, rx: 9, class: "box" + (dead ? " dead" : "") + (hot ? " hot" : "") }));
      const t = S("text", { x: x + L1.W / 2, y: y + L1.H / 2 + 4, "text-anchor": "middle" });
      t.textContent = n.isHead ? "head" : n.val;
      if (n.isHead) t.setAttribute("font-size", "10");
      g.appendChild(t);
      if (dead) {
        const d = S("text", { x: x + L1.W / 2, y: y + L1.H + 13, "text-anchor": "middle", class: "lbl" });
        d.textContent = "失联"; d.setAttribute("fill", "#F43F5E"); g.appendChild(d);
      }
      s.appendChild(g);
    });

    nodes.forEach(n => {
      if (n.next || !reach.has(n.id)) return;
      const a = pos[n.id]; if (!a) return;
      const g = S("g", {});
      g.appendChild(S("path", { d: "M" + (a.x + L1.W + 6) + "," + (a.y + L1.H / 2 - 6) + " L" + (a.x + L1.W + 16) + "," + (a.y + L1.H / 2 + 6) + " L" + (a.x + L1.W + 26) + "," + (a.y + L1.H / 2 - 6), stroke: "var(--ink3)", "stroke-width": 1.4, fill: "none" }));
      s.appendChild(g);
    });

    let pi = 0;
    Object.keys(step.ptrs || {}).forEach(name => {
      const id = step.ptrs[name]; const p = pos[id]; if (!p) return;
      const cx = p.x + 14 + (pi % 3) * 18, top = p.y - 16;
      const g = S("g", {});
      const txt = S("text", { x: cx + 4, y: top - 4, "text-anchor": "middle", class: "lbl", fill: "#635BFF", "font-weight": "700" });
      txt.textContent = name; g.appendChild(txt);
      g.appendChild(S("path", { d: "M" + cx + " " + (top - 1) + " L" + (p.x + 14) + " " + p.y, stroke: "#635BFF", "stroke-width": 1.2, fill: "none", opacity: .8 }));
      s.appendChild(g); pi++;
    });

    host.innerHTML = "";
    const box = document.createElement("div");
    box.className = "step-desc"; box.innerHTML = step.d;
    host.appendChild(box);
    host.appendChild(s);
    const lg = document.createElement("div");
    lg.className = "lab-legend";
    lg.innerHTML = '<span><i style="background:#F59E0B"></i>本次操作结点</span><span><i style="background:#F43F5E"></i>已失联（断链）</span><span><i style="background:#635BFF"></i>指针变量</span><span>灰色箭头 = next 指针</span>';
    host.appendChild(lg);
  }

  function renderList(host) {
    let steps = [], idx = 0, live = L1.init(), timer = null;
    host.innerHTML =
      '<div class="lab-grid"><div class="lab-stage" id="l1stage"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>操作</h5>'
      + '<div class="field"><select id="l1op">'
      + '<option value="head">头插（插入表头）</option>'
      + '<option value="tail">尾插（追加到末尾）</option>'
      + '<option value="ins" selected>按位插入（正确顺序）</option>'
      + '<option value="insbad">按位插入（❌ 错误顺序演示）</option>'
      + '<option value="del">按位删除</option>'
      + '<option value="rev">原地逆置</option>'
      + '</select></div>'
      + '<div class="field"><input type="number" id="l1val" value="88" min="0" max="999" placeholder="值"><input type="number" id="l1pos" value="2" min="1" max="5" placeholder="位置"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="l1run">生成演示</button>'
      + '<button class="btn sm" id="l1reset">重置链表</button></div></div>'
      + '<div class="lab-panel"><h5>播放</h5>'
      + '<div class="lab-btns"><button class="btn sm" id="l1prev">‹ 上一步</button>'
      + '<button class="btn pri sm" id="l1next">下一步 ›</button>'
      + '<button class="btn sm" id="l1play">▶ 自动</button></div>'
      + '<div class="small muted" style="margin-top:9px" id="l1cnt">0 / 0</div></div>'
      + '<div class="lab-panel"><h5>为什么顺序不能反？</h5>'
      + '<div class="small" style="color:var(--ink3);line-height:1.7">选「❌ 错误顺序演示」，你会亲眼看到 <code>s-&gt;next = s</code> 自环，以及 p 后面那串结点变红失联。<br><br>口诀：<b>先接后挂，永不翻车</b>。</div></div>'
      + '</div></div>';

    const stage = $("#l1stage", host);
    function paint() {
      if (!steps.length) return;
      drawList(stage, steps[idx]);
      $("#l1cnt", host).textContent = (idx + 1) + " / " + steps.length;
    }
    function run() {
      clearInterval(timer);
      live = L1.init();
      const sel = $("#l1op", host).value;
      const v = +$("#l1val", host).value || 88, p = +$("#l1pos", host).value || 1;
      if (sel === "head") steps = live.opHeadInsert(v);
      else if (sel === "tail") steps = live.opTailInsert(v);
      else if (sel === "ins") steps = live.opInsert(p, v, false);
      else if (sel === "insbad") steps = live.opInsert(p, v, true);
      else if (sel === "del") steps = live.opDelete(p);
      else steps = live.opReverse();
      idx = 0; paint();
    }
    $("#l1run", host).onclick = run;
    $("#l1reset", host).onclick = () => {
      clearInterval(timer); live = L1.init(); steps = [];
      $("#l1cnt", host).textContent = "0 / 0";
      drawList(stage, { d: "已重置为 head → 12 → 34 → 56 → ∧。选一个操作，点「生成演示」。", st: live.clone(), ptrs: { head: live.headId }, hl: [] });
    };
    $("#l1next", host).onclick = () => { if (idx < steps.length - 1) { idx++; paint(); } };
    $("#l1prev", host).onclick = () => { if (idx > 0) { idx--; paint(); } };
    $("#l1play", host).onclick = () => {
      clearInterval(timer);
      if (!steps.length) run();
      if (idx >= steps.length - 1) idx = 0;
      timer = setInterval(() => {
        if (!document.body.contains(stage) || idx >= steps.length - 1) { clearInterval(timer); return; }
        idx++; paint();
      }, 1250);
    };
    drawList(stage, { d: "初始链表：<b>head → 12 → 34 → 56 → ∧</b>。选一个操作，点「生成演示」。", st: live.clone(), ptrs: { head: live.headId }, hl: [] });
  }

  /* ============================================================
     实验室 2：栈 / 循环队列 / 中缀转后缀
     ============================================================ */
  function renderLinear(host) {
    host.innerHTML = '<div class="lab-tabs" style="margin-bottom:12px">'
      + '<button data-sub="stack" class="on">顺序栈</button>'
      + '<button data-sub="queue">循环队列</button>'
      + '<button data-sub="expr">中缀转后缀</button></div><div id="l2body"></div>';
    $$("[data-sub]", host).forEach(b => b.onclick = () => {
      $$("[data-sub]", host).forEach(x => x.classList.toggle("on", x === b));
      ({ stack: subStack, queue: subQueue, expr: subExpr })[b.dataset.sub]($("#l2body", host));
    });
    subStack($("#l2body", host));
  }

  function cellsSVG(vals, opts) {
    opts = opts || {};
    const W = opts.W || 54, H = opts.H || 46, gap = 4;
    const w = Math.max(vals.length, 1) * (W + gap) + 28;
    const s = svg(w, opts.svgH || 130);
    vals.forEach((v, i) => {
      const x = 14 + i * (W + gap);
      let cls = "";
      if (opts.done && opts.done.indexOf(i) >= 0) cls = " done";
      else if (opts.hl && opts.hl.indexOf(i) >= 0) cls = " hot";
      else if (opts.dim && opts.dim.indexOf(i) >= 0) cls = " dim";
      s.appendChild(S("rect", { x: x, y: 34, width: W, height: H, rx: 8, class: "box" + cls }));
      const t = S("text", { x: x + W / 2, y: 34 + H / 2 + 5, "text-anchor": "middle" });
      t.textContent = v == null ? "" : v; s.appendChild(t);
      const ix = S("text", { x: x + W / 2, y: 26, "text-anchor": "middle", class: "lbl" });
      ix.textContent = opts.base1 ? (i + 1) : i; s.appendChild(ix);
    });
    (opts.ptrs || []).forEach(p => {
      const x = 14 + p.i * (W + gap) + W / 2;
      const y = 34 + H + 18 + (p.row || 0) * 16;
      const col = p.color || "#635BFF";
      const t = S("text", { x: x, y: y, "text-anchor": "middle", class: "lbl", fill: col, "font-weight": "700" });
      t.textContent = p.n; s.appendChild(t);
      s.appendChild(S("path", { d: "M" + x + " " + (y - 12) + " L" + x + " " + (34 + H + 1), stroke: col, "stroke-width": 1.3, fill: "none" }));
    });
    return s;
  }

  function subStack(box) {
    let arr = [], MAX = 6;
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage"><div id="l2s"></div></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>操作（容量 6）</h5><div class="field"><input type="number" id="l2v" value="7" placeholder="入栈值"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="l2push">入栈 push</button><button class="btn sm" id="l2pop">出栈 pop</button></div>'
      + '<div class="small muted" style="margin-top:9px" id="l2msg">栈空：top = -1</div></div>'
      + '<div class="lab-panel"><h5>考试要点</h5><div class="small" style="color:var(--ink3);line-height:1.7">'
      + '判空 <code>top == -1</code>；判满 <code>top == MAX-1</code>；<br>入栈 <code>s[++top]=x</code>；出栈 <code>x=s[top--]</code>。<br><br>'
      + '后进先出（LIFO），只在<b>栈顶</b>操作。</div></div></div></div><div id="l2th"></div>';
    function paint(hl, msg) {
      const holder = $("#l2s", box); holder.innerHTML = "";
      holder.appendChild(cellsSVG(arr, { hl: hl || [], ptrs: arr.length ? [{ n: "top=" + (arr.length - 1), i: arr.length - 1 }] : [{ n: "top=-1（栈空）", i: 0 }] }));
      $("#l2th", box).innerHTML = '<div class="tb-wrap" style="margin-top:10px"><table class="tb"><tbody>'
        + '<tr><td>栈顶指针 top</td><td class="mono">' + (arr.length - 1) + "</td></tr>"
        + '<tr><td>元素个数</td><td class="mono">' + arr.length + "</td></tr>"
        + '<tr><td>状态</td><td>' + (arr.length === 0 ? "栈空" : arr.length === MAX ? "<b style='color:#be123c'>栈满（再入栈即上溢）</b>" : "正常") + "</td></tr>"
        + "</tbody></table></div>";
      if (msg) $("#l2msg", box).innerHTML = msg;
    }
    $("#l2push", box).onclick = () => {
      const v = $("#l2v", box).value;
      if (arr.length >= MAX) { paint([], "<b style='color:#be123c'>上溢 overflow：</b>top 已到 MAX-1，不能再入栈。"); return; }
      arr.push(v); paint([arr.length - 1], "入栈：<code>s[++top] = " + esc(v) + "</code>，top 上移一位。");
    };
    $("#l2pop", box).onclick = () => {
      if (!arr.length) { paint([], "<b style='color:#be123c'>下溢 underflow：</b>栈空不能出栈。"); return; }
      const v = arr.pop();
      paint([], "出栈：<code>x = s[top--]</code>，弹出 <b>" + esc(v) + "</b>。");
    };
    paint();
  }

  function subQueue(box) {
    let M = 6, q = [], front = 0, rear = 0;
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage"><div id="l2q"></div></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>操作（M = 6，牺牲一个单元）</h5><div class="field"><input type="number" id="l2qv" value="5"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="l2in">入队 enqueue</button><button class="btn sm" id="l2out">出队 dequeue</button>'
      + '<button class="btn sm" id="l2clr">清空</button></div><div class="small muted" style="margin-top:9px" id="l2qm"></div></div>'
      + '<div class="lab-panel"><h5>三个必背公式</h5><div class="small" style="color:var(--ink3);line-height:1.8">'
      + '判空 <code>front == rear</code><br>判满 <code>(rear+1) % M == front</code><br>队长 <code>(rear - front + M) % M</code>'
      + '<br><br>牺牲一个单元是为了区分队空与队满。</div></div></div></div><div id="l2qt"></div>';
    function paint(msg, hl) {
      const holder = $("#l2q", box); holder.innerHTML = "";
      const arr = []; for (let i = 0; i < M; i++) arr.push(null);
      for (let i = 0; i < (rear - front + M) % M; i++) arr[(front + i) % M] = q[i];
      holder.appendChild(cellsSVG(arr, { hl: hl || [], ptrs: [{ n: "front", i: front }, { n: "rear", i: rear, row: 1, color: "#10B981" }] }));
      const len = (rear - front + M) % M;
      $("#l2qt", box).innerHTML = '<div class="tb-wrap" style="margin-top:10px"><table class="tb"><tbody>'
        + '<tr><td>front / rear</td><td class="mono">' + front + " / " + rear + "</td></tr>"
        + '<tr><td>队长度 (rear-front+M)%M</td><td class="mono">' + len + "</td></tr>"
        + '<tr><td>状态</td><td>' + (len === 0 ? "队空" : len === M - 1 ? "<b style='color:#be123c'>队满（(rear+1)%M==front）</b>" : "正常") + "</td></tr>"
        + "</tbody></table></div>";
      if (msg) $("#l2qm", box).innerHTML = msg;
    }
    $("#l2in", box).onclick = () => {
      if ((rear + 1) % M === front) { paint("<b style='color:#be123c'>队满：</b>(rear+1)%M == front，不能再入队。", []); return; }
      const v = $("#l2qv", box).value; q.push(v); const at = rear; rear = (rear + 1) % M;
      paint("入队放在 <b>A[rear]</b>，然后 <code>rear = (rear+1) % M</code>。本次写入下标 " + at + "。", [at]);
    };
    $("#l2out", box).onclick = () => {
      if (front === rear) { paint("<b style='color:#be123c'>队空：</b>front == rear。", []); return; }
      const at = front; const v = q.shift(); front = (front + 1) % M;
      paint("出队取 <b>A[front]</b>（" + esc(v) + "），然后 <code>front = (front+1) % M</code>。", [at]);
    };
    $("#l2clr", box).onclick = () => { q = []; front = rear = 0; paint("已清空。", []); };
    paint("", []);
  }

  function subExpr(box) {
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage"><div id="l2e"></div></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>输入中缀表达式</h5><div class="field"><input type="text" id="l2expr" value="3+4*2/(1-5)"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="l2run">生成步骤</button></div>'
      + '<div class="small muted" style="margin-top:8px">支持 + - * / ( ) 与单字母/数字操作数</div></div>'
      + '<div class="lab-panel"><h5>口诀</h5><div class="small" style="color:var(--ink3);line-height:1.8">'
      + '<b>操作数直接出，左括号进栈，右括号弹到左括号，运算符把栈顶优先级 ≥ 自身的弹出再入栈</b>。</div></div></div></div><div id="l2et"></div>';
    let steps = [], idx = 0;
    function build(expr) {
      const out = [], st = [], ss = [];
      const prec = { "+": 1, "-": 1, "*": 2, "/": 2 };
      const inprec = { "+": 1, "-": 1, "*": 2, "/": 2, "(": 0 };
      ss.push({ d: "初始化：输出队列空，运算符栈空。从左到右扫描表达式。", out: [], st: [] });
      for (const c of expr) {
        if (/\s/.test(c)) continue;
        if (/[0-9a-zA-Z]/.test(c)) {
          out.push(c);
          ss.push({ d: "读到操作数 <b>" + c + "</b> → <b>直接输出</b>。", out: out.slice(), st: st.slice() });
        } else if (c === "(") {
          st.push(c);
          ss.push({ d: "读到左括号 <b>(</b> → 直接入栈。", out: out.slice(), st: st.slice() });
        } else if (c === ")") {
          while (st.length && st[st.length - 1] !== "(") out.push(st.pop());
          st.pop();
          ss.push({ d: "读到右括号 <b>)</b> → 弹出运算符直到 <b>(</b> 并丢弃括号。", out: out.slice(), st: st.slice() });
        } else {
          while (st.length && inprec[st[st.length - 1]] >= prec[c]) out.push(st.pop());
          st.push(c);
          ss.push({ d: "读到运算符 <b>" + c + "</b>（优先级 " + prec[c] + "）→ 弹出栈顶所有优先级 ≥ 它的运算符，再入栈。", out: out.slice(), st: st.slice() });
        }
      }
      while (st.length) out.push(st.pop());
      ss.push({ d: "扫描结束 → 栈内剩余运算符全部弹出。后缀表达式 = <b>" + out.join(" ") + "</b>", out: out.slice(), st: [] });
      return ss;
    }
    function paint() {
      if (!steps.length) return;
      const s0 = steps[idx];
      const holder = $("#l2e", box); holder.innerHTML = "";
      const d = document.createElement("div"); d.className = "step-desc"; d.innerHTML = s0.d; holder.appendChild(d);
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:10px";
      const l1 = document.createElement("div");
      l1.innerHTML = '<div style="font-size:11px;color:var(--ink3);margin-bottom:4px">运算符栈（栈顶在右）</div>';
      l1.appendChild(cellsSVG(s0.st, {}));
      const l2 = document.createElement("div");
      l2.innerHTML = '<div style="font-size:11px;color:var(--ink3);margin-bottom:4px">输出（后缀表达式）</div>';
      l2.appendChild(cellsSVG(s0.out, {}));
      wrap.appendChild(l1); wrap.appendChild(l2);
      holder.appendChild(wrap);
      $("#l2et", box).innerHTML = '<div class="lab-btns" style="margin-top:8px"><button class="btn sm" id="l2ep">‹ 上一步</button>'
        + '<button class="btn pri sm" id="l2en">下一步 ›</button><span class="small muted" style="align-self:center">'
        + (idx + 1) + " / " + steps.length + "</span></div>";
      $("#l2en", box).onclick = () => { if (idx < steps.length - 1) { idx++; paint(); } };
      $("#l2ep", box).onclick = () => { if (idx > 0) { idx--; paint(); } };
    }
    $("#l2run", box).onclick = () => {
      const e = $("#l2expr", box).value.replace(/[^0-9a-zA-Z+\-*/()]/g, "");
      if (!e) return;
      steps = build(e); idx = 0; paint();
    };
    $("#l2run", box).click();
  }

  /* ============================================================
     实验室 3：KMP next / nextval 与匹配步进
     ============================================================ */
  function renderKMP(host) {
    let steps = [], idx = 0, timer = null;
    host.innerHTML = '<div class="lab-grid"><div class="lab-stage" id="kmpStage"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>输入主串 S 与模式串 T</h5>'
      + '<div class="field"><input type="text" id="kmpS" value="ababcabcacbab" placeholder="主串 S"></div>'
      + '<div class="field"><input type="text" id="kmpT" value="abcac" placeholder="模式串 T"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="kmpRun">计算 next 并演示</button></div>'
      + '<div class="small muted" style="margin-top:8px">采用教材 1 起始下标：<code>next[1] = 0</code></div></div>'
      + '<div class="lab-panel"><h5>播放匹配过程</h5>'
      + '<div class="lab-btns"><button class="btn sm" id="kmpPrev">‹ 上一步</button>'
      + '<button class="btn pri sm" id="kmpNext">下一步 ›</button>'
      + '<button class="btn sm" id="kmpPlay">▶ 自动</button></div>'
      + '<div class="small muted" style="margin-top:8px" id="kmpCnt">0 / 0</div></div>'
      + '<div class="lab-panel"><h5>核心规则</h5><div class="small" style="color:var(--ink3);line-height:1.75">'
      + '① <code>next[j]</code> = <code>T[1..j-1]</code> 最长相等真前后缀长 + 1。<br>'
      + '② 匹配时主串指针 <b>i 绝不回退</b>，失配只做 <code>j = next[j]</code>；若 <code>j == 0</code> 则 <code>i++, j++</code>。</div></div>'
      + '</div></div><div id="kmpTbl"></div>';

    const stage = $("#kmpStage", host);

    function calcNext(T) {
      const m = T.length;
      const next = new Array(m + 1).fill(0);
      const nextval = new Array(m + 1).fill(0);
      let i = 1, j = 0;
      next[1] = 0;
      while (i < m) {
        if (j === 0 || T[i - 1] === T[j - 1]) { i++; j++; next[i] = j; }
        else j = next[j];
      }
      nextval[1] = 0;
      for (let k = 2; k <= m; k++) {
        if (T[k - 1] === T[next[k] - 1]) nextval[k] = nextval[next[k]];
        else nextval[k] = next[k];
      }
      return { next, nextval };
    }

    function buildSteps(Sstr, Tstr, next) {
      const ss = [], n = Sstr.length, m = Tstr.length;
      let i = 1, j = 1, cmp = 0;
      ss.push({ i, j, cmp, status: "init", d: "初始化：<code>i = 1, j = 1</code>。主串长 " + n + "，模式串长 " + m + "。" });
      while (i <= n && j <= m) {
        if (j === 0) {
          i++; j++;
          ss.push({ i, j, cmp, status: "shift", d: "<code>j == 0</code> → 模式串整体右移一位，<code>i = " + i + ", j = " + j + "</code>。" });
        } else {
          cmp++;
          if (Sstr[i - 1] === Tstr[j - 1]) {
            ss.push({ i, j, cmp, status: "ok", d: "第 " + cmp + " 次比较：<code>S[" + i + "]='" + esc(Sstr[i - 1]) + "' == T[" + j + "]='" + esc(Tstr[j - 1]) + "'</code> → 匹配成功！双双右移。" });
            i++; j++;
          } else {
            const nj = next[j];
            ss.push({ i, j, cmp, status: "fail", d: "第 " + cmp + " 次比较：<code>S[" + i + "]='" + esc(Sstr[i - 1]) + "' != T[" + j + "]='" + esc(Tstr[j - 1]) + "'</code> → 失配！<b>i 不动</b>，<code>j</code> 回退到 <code>next[" + j + "] = " + nj + "</code>。" });
            j = nj;
          }
        }
      }
      if (j > m) ss.push({ i, j, cmp, status: "done", pos: i - m, d: "🎉 匹配成功！起始位置 = <code>i - m = " + (i - m) + "</code>（1 起始），共比较 <b>" + cmp + "</b> 次。" });
      else ss.push({ i, j, cmp, status: "miss", d: "主串扫描完毕，匹配失败（返回 0），共比较 <b>" + cmp + "</b> 次。" });
      return ss;
    }

    let curS = "", curT = "", curNext = [];
    function paint() {
      if (!steps.length) return;
      const st = steps[idx];
      const cw = 36, ch = 36, gap = 4;
      const offset = st.status === "done" ? (st.pos - 1) : Math.max(0, st.i - Math.max(st.j, 1));
      const totalCols = Math.max(curS.length, offset + curT.length) + 1;
      const W = Math.max(540, totalCols * (cw + gap) + 40), H = 192;
      const s = svg(W, H);

      // 主串 S
      const lS = S("text", { x: 16, y: 16, class: "lbl" }); lS.textContent = "主串 S（1 起始）"; s.appendChild(lS);
      for (let k = 0; k < curS.length; k++) {
        const x = 16 + k * (cw + gap), y = 40;
        let cls = "";
        if (st.status === "done" && k >= st.pos - 1 && k < st.pos - 1 + curT.length) cls = " done";
        else if (k === st.i - 1) cls = st.status === "fail" ? " dead" : st.status === "ok" ? " done" : " hot";
        s.appendChild(S("rect", { x, y, width: cw, height: ch, rx: 7, class: "box" + cls }));
        const t = S("text", { x: x + cw / 2, y: y + ch / 2 + 4, "text-anchor": "middle" }); t.textContent = curS[k]; s.appendChild(t);
        const ix = S("text", { x: x + cw / 2, y: y - 6, "text-anchor": "middle", class: "lbl" }); ix.textContent = k + 1; s.appendChild(ix);
      }

      // 模式串 T（对齐位置 offset）
      const lT = S("text", { x: 16, y: 114, class: "lbl" }); lT.textContent = "模式串 T（失配时按 next[j] 右滑对齐）"; s.appendChild(lT);
      for (let k = 0; k < curT.length; k++) {
        const x = 16 + (offset + k) * (cw + gap), y = 124;
        let cls = "";
        if (st.status === "done") cls = " done";
        else if (k === st.j - 1) cls = st.status === "fail" ? " dead" : st.status === "ok" ? " done" : " ptr";
        else if (k < st.j - 1) cls = " done";
        s.appendChild(S("rect", { x, y, width: cw, height: ch, rx: 7, class: "box" + cls }));
        const t = S("text", { x: x + cw / 2, y: y + ch / 2 + 4, "text-anchor": "middle" }); t.textContent = curT[k]; s.appendChild(t);
        const ix = S("text", { x: x + cw / 2, y: y + ch + 14, "text-anchor": "middle", class: "lbl" }); ix.textContent = k + 1; s.appendChild(ix);
      }

      stage.innerHTML = "";
      const d = document.createElement("div"); d.className = "step-desc"; d.innerHTML = st.d; stage.appendChild(d);
      stage.appendChild(s);
      $("#kmpCnt", host).textContent = (idx + 1) + " / " + steps.length;
    }

    function run() {
      clearInterval(timer);
      curS = ($("#kmpS", host).value || "ababcabcacbab").replace(/\s/g, "").slice(0, 22);
      curT = ($("#kmpT", host).value || "abcac").replace(/\s/g, "").slice(0, 12);
      if (!curS || !curT) return;
      const { next, nextval } = calcNext(curT);
      curNext = next;
      steps = buildSteps(curS, curT, next);
      idx = 0; paint();

      let h = '<div class="tb-wrap" style="margin-top:12px"><table class="tb"><thead><tr><th>下标 j</th>';
      for (let k = 1; k <= curT.length; k++) h += '<th class="c">' + k + "</th>";
      h += "</tr></thead><tbody><tr><td><b>模式串 T[j]</b></td>";
      for (let k = 0; k < curT.length; k++) h += '<td class="c mono">' + esc(curT[k]) + "</td>";
      h += "</tr><tr><td><b>next[j]</b></td>";
      for (let k = 1; k <= curT.length; k++) h += '<td class="c mono" style="color:var(--purple);font-weight:700">' + next[k] + "</td>";
      h += "</tr><tr><td><b>nextval[j]</b></td>";
      for (let k = 1; k <= curT.length; k++) h += '<td class="c mono" style="color:var(--green);font-weight:700">' + nextval[k] + "</td>";
      h += "</tr></tbody></table></div>";
      $("#kmpTbl", host).innerHTML = h;
    }

    $("#kmpRun", host).onclick = run;
    $("#kmpNext", host).onclick = () => { if (idx < steps.length - 1) { idx++; paint(); } };
    $("#kmpPrev", host).onclick = () => { if (idx > 0) { idx--; paint(); } };
    $("#kmpPlay", host).onclick = () => {
      clearInterval(timer);
      if (idx >= steps.length - 1) idx = 0;
      timer = setInterval(() => {
        if (!document.body.contains(stage) || idx >= steps.length - 1) { clearInterval(timer); return; }
        idx++; paint();
      }, 950);
    };
    run();
  }

  /* ============================================================
     实验室 4：二叉树遍历 / 哈夫曼 / 先序+中序还原 / AVL 旋转
     ============================================================ */
  function renderTree(host) {
    host.innerHTML = '<div class="lab-tabs" style="margin-bottom:12px">'
      + '<button data-sub="trav" class="on">四种遍历</button>'
      + '<button data-sub="huff">哈夫曼树与 WPL</button>'
      + '<button data-sub="restore">先序+中序还原</button>'
      + '<button data-sub="avl">AVL 插入与旋转</button></div><div id="l3body"></div>';
    $$("[data-sub]", host).forEach(b => b.onclick = () => {
      $$("[data-sub]", host).forEach(x => x.classList.toggle("on", x === b));
      ({ trav: subTrav, huff: subHuff, restore: subRestore, avl: subAVL })[b.dataset.sub]($("#l3body", host));
    });
    subTrav($("#l3body", host));
  }

  function layout(root, conf) {
    const nodes = [], edges = [];
    let leafX = 0;
    (function walk(nd, depth, parent) {
      if (!nd) return null;
      const o = { v: nd.v, bf: nd.bf, depth: depth, id: nodes.length };
      nodes.push(o);
      if (parent != null) edges.push([parent, o.id]);
      const l = walk(nd.l, depth + 1, o.id);
      const r = walk(nd.r, depth + 1, o.id);
      if (!l && !r) { o.x = leafX * (conf.gap || 46); leafX++; }
      else { o.x = ((l ? l.x : 0) + (r ? r.x : 0)) / ((l ? 1 : 0) + (r ? 1 : 0)); }
      o.y = depth * (conf.vgap || 62);
      o.l = l && l.id; o.r = r && r.id;
      return o;
    })(root, 0, null);
    return { nodes: nodes, edges: edges };
  }

  function drawTree(container, root, opts) {
    opts = opts || {};
    if (!root) return { nodes: [], edges: [] };
    const L = layout(root, { gap: opts.gap || 48, vgap: 64 });
    const spanX = Math.max.apply(null, L.nodes.map(n => n.x)) + 34;
    const maxY = Math.max.apply(null, L.nodes.map(n => n.y)) + 64;
    const W = Math.max(520, spanX + 70);
    const s = svg(W, maxY + 30);
    const ox = Math.round((W - spanX) / 2) + 18, oy = 28;
    L.edges.forEach(e => {
      const a = L.nodes[e[0]], b = L.nodes[e[1]];
      s.appendChild(S("line", { x1: a.x + ox, y1: a.y + oy + 17, x2: b.x + ox, y2: b.y + oy - 17, stroke: "var(--line2)", "stroke-width": 1.4 }));
      if (opts.edgeLabel) {
        const mx = (a.x + b.x) / 2 + ox, my = (a.y + b.y) / 2 + oy;
        const t = S("text", { x: a.l === b.id ? mx - 9 : mx + 9, y: my - 2, "text-anchor": "middle", class: "lbl", fill: "#635BFF", "font-weight": "700" });
        t.textContent = a.l === b.id ? "0" : "1"; s.appendChild(t);
      }
    });
    L.nodes.forEach(n => {
      const hot = (opts.hl && opts.hl.indexOf(n.id) >= 0) || (opts.hlVals && opts.hlVals.indexOf(String(n.v)) >= 0);
      const done = opts.done && opts.done.indexOf(n.id) >= 0;
      const bad = opts.badVals && opts.badVals.indexOf(String(n.v)) >= 0;
      s.appendChild(S("circle", {
        cx: n.x + ox, cy: n.y + oy, r: 17,
        fill: bad ? "rgba(244,63,94,.20)" : hot ? "rgba(245,158,11,.22)" : done ? "rgba(16,185,129,.16)" : "var(--solid)",
        stroke: bad ? "#F43F5E" : hot ? "#F59E0B" : done ? "#10B981" : "var(--line2)",
        "stroke-width": bad || hot || done ? 2.2 : 1.3
      }));
      const t = S("text", { x: n.x + ox, y: n.y + oy + 4, "text-anchor": "middle" });
      t.textContent = n.v; s.appendChild(t);
      if (opts.showBF && n.bf != null) {
        const bf = S("text", { x: n.x + ox + 21, y: n.y + oy - 11, "text-anchor": "start", class: "lbl", fill: Math.abs(n.bf) > 1 ? "#F43F5E" : "#635BFF", "font-weight": "700" });
        bf.textContent = (n.bf > 0 ? "+" : "") + n.bf; s.appendChild(bf);
      }
    });
    container.appendChild(s);
    return L;
  }

  const SAMPLE = { v: "A", l: { v: "B", l: { v: "D" }, r: { v: "E", l: null, r: { v: "G" } } }, r: { v: "C", l: null, r: { v: "F" } } };

  function subTrav(box) {
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage" id="l3t"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>选择遍历方式</h5><div class="lab-btns" style="flex-direction:column">'
      + '<button class="btn sm" data-o="pre">先序 PreOrder（根左右）</button>'
      + '<button class="btn sm" data-o="in">中序 InOrder（左根右）</button>'
      + '<button class="btn sm" data-o="post">后序 PostOrder（左右根）</button>'
      + '<button class="btn sm" data-o="level">层序 LevelOrder（队列）</button></div>'
      + '<div class="lab-btns" style="margin-top:8px"><button class="btn pri sm" id="l3play">▶ 播放</button><button class="btn sm" id="l3step">单步</button></div></div>'
      + '<div class="lab-panel"><h5>输出序列</h5><div id="l3seq" class="mono small" style="word-break:break-all;color:var(--purple);font-weight:700"></div>'
      + '<div class="small muted" style="margin-top:8px" id="l3tip">点一种遍历，看访问顺序。</div></div></div></div>';

    const stage = $("#l3t", box);
    let order = [], cur = 0, timer = null;
    function buildOrder(kind) {
      const out = [];
      (function w(nd) {
        if (!nd) return;
        if (kind === "pre") { out.push(nd.v); w(nd.l); w(nd.r); }
        else if (kind === "in") { w(nd.l); out.push(nd.v); w(nd.r); }
        else if (kind === "post") { w(nd.l); w(nd.r); out.push(nd.v); }
      })(SAMPLE);
      if (kind === "level") {
        const q = [SAMPLE];
        while (q.length) { const n = q.shift(); out.push(n.v); if (n.l) q.push(n.l); if (n.r) q.push(n.r); }
      }
      return out;
    }
    function paint() {
      stage.innerHTML = "";
      const L = layout(SAMPLE, { gap: 48, vgap: 64 });
      const doneIds = [], curIds = [];
      L.nodes.forEach(n => {
        const k = order.indexOf(n.v);
        if (k < cur) doneIds.push(n.id);
        if (k === cur - 1) curIds.push(n.id);
      });
      drawTree(stage, SAMPLE, { done: doneIds, hl: curIds });
      $("#l3seq", box).textContent = order.slice(0, cur).join(" → ") || "（还没开始）";
      $("#l3tip", box).innerHTML = cur >= order.length ? "遍历完成，共 " + order.length + " 个结点。" : "下一个访问：<b>" + order[cur] + "</b>";
    }
    $$("[data-o]", box).forEach(b => b.onclick = () => { clearInterval(timer); order = buildOrder(b.dataset.o); cur = 0; paint(); });
    $("#l3step", box).onclick = () => { if (cur < order.length) { cur++; paint(); } };
    $("#l3play", box).onclick = () => {
      clearInterval(timer);
      if (cur >= order.length) cur = 0;
      timer = setInterval(() => { if (!document.body.contains(stage) || cur >= order.length) { clearInterval(timer); return; } cur++; paint(); }, 850);
    };
    order = buildOrder("pre"); paint();
  }

  function subHuff(box) {
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage" id="l3h"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>输入权值（默认真题原题数据）</h5><div class="field"><input type="text" id="l3w" value="7,19,2,6,32,3,21,10"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="l3build">构造哈夫曼树</button></div>'
      + '<div class="small muted" style="margin-top:8px">逗号分隔的正整数（权值或频度放大）</div></div>'
      + '<div class="lab-panel"><h5>编码表与 WPL</h5><div id="l3res" class="small"></div></div></div></div>';

    function build(arr) {
      const list = arr.map((w, i) => ({ v: String(w), w: w, id: i, l: null, r: null }));
      const steps = [];
      while (list.length > 1) {
        list.sort((a, b) => a.w - b.w || a.id - b.id);
        const a = list.shift(), b = list.shift();
        steps.push("合并最小：" + a.w + " + " + b.w + " = <b>" + (a.w + b.w) + "</b>");
        list.push({ v: String(a.w + b.w), w: a.w + b.w, id: 1000 + steps.length, l: a, r: b });
      }
      return { root: list[0], steps: steps };
    }
    function toNested(nd) { return { v: nd.v, l: nd.l ? toNested(nd.l) : null, r: nd.r ? toNested(nd.r) : null }; }

    $("#l3build", box).onclick = () => {
      const arr = $("#l3w", box).value.split(/[,，\s]+/).map(Number).filter(n => n > 0);
      const stage = $("#l3h", box); stage.innerHTML = "";
      if (arr.length < 2) { stage.innerHTML = '<div class="step-desc">请输入至少两个正整数权值。</div>'; return; }
      const { root, steps } = build(arr.slice());
      const items = []; let wpl = 0;
      (function w(nd, code, d) {
        if (!nd.l && !nd.r) { items.push({ w: nd.w, code: code || "0", len: d }); wpl += nd.w * d; return; }
        if (nd.l) w(nd.l, code + "0", d + 1);
        if (nd.r) w(nd.r, code + "1", d + 1);
      })(root, "", 0);
      drawTree(stage, toNested(root), { edgeLabel: true, gap: 40 });
      const rows = items.map(it => '<tr><td class="mono">' + it.w + '</td><td class="mono">' + it.code + '</td><td class="c">' + it.len + "</td></tr>").join("");
      $("#l3res", box).innerHTML = '<div style="max-height:190px;overflow:auto"><table class="tb" style="font-size:11.5px"><thead><tr><th>权值</th><th>编码</th><th class="c">码长</th></tr></thead><tbody>' + rows + "</tbody></table></div>"
        + '<div style="margin-top:8px;font-size:12.5px">WPL = <b style="color:var(--rose);font-size:15px">' + wpl + "</b></div>"
        + '<div class="small muted" style="margin-top:5px">验算：WPL = 所有非叶结点权值之和。</div>'
        + '<div style="margin-top:9px;font-size:11.5px;line-height:1.85;color:var(--ink3)"><b>合并过程</b><br>' + steps.join("<br>") + "</div>";
    };
    $("#l3build", box).click();
  }

  function subRestore(box) {
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage" id="l3r"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>输入两个序列</h5>'
      + '<div class="field"><input type="text" id="l3pre" value="ABDFCEGH" placeholder="先序"></div>'
      + '<div class="field"><input type="text" id="l3in" value="BFDAGEHC" placeholder="中序"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="l3go">还原</button></div>'
      + '<div class="small muted" style="margin-top:8px">默认是 1819 真题原题序列。</div></div>'
      + '<div class="lab-panel"><h5>SOP</h5><div class="small" style="color:var(--ink3);line-height:1.8">'
      + '① 先序第一个 = 根<br>② 在中序里找到根，左边是左子树、右边是右子树<br>③ 递归切分并回写三序自检</div></div></div></div>';

    $("#l3go", box).onclick = () => {
      const pre = $("#l3pre", box).value.replace(/\s/g, "").split("");
      const ino = $("#l3in", box).value.replace(/\s/g, "").split("");
      const stage = $("#l3r", box); stage.innerHTML = "";
      if (!pre.length || pre.length !== ino.length) {
        stage.innerHTML = '<div class="step-desc" style="color:#be123c">先序与中序长度必须相同且非空。</div>'; return;
      }
      let failed = false;
      function rb(ps, pe, is, ie) {
        if (ps > pe) return null;
        const root = pre[ps];
        const k = ino.indexOf(root, is);
        if (k < 0 || k > ie) { failed = true; return { v: root }; }
        const leftLen = k - is;
        return { v: root, l: rb(ps + 1, ps + leftLen, is, k - 1), r: rb(ps + leftLen + 1, pe, k + 1, ie) };
      }
      const tree = rb(0, pre.length - 1, 0, ino.length - 1);
      if (failed) { stage.innerHTML = '<div class="step-desc" style="color:#be123c">两个序列不匹配，无法还原。</div>'; return; }
      drawTree(stage, tree, { gap: 44 });
      const post = [];
      (function w(n) { if (!n) return; w(n.l); w(n.r); post.push(n.v); })(tree);
      const d = document.createElement("div");
      d.className = "step-desc"; d.style.marginTop = "10px";
      d.innerHTML = "还原完成。后序序列 = <b>" + post.join("") + "</b>（末尾应等于先序首位 " + pre[0] + "）";
      stage.appendChild(d);
    };
    $("#l3go", box).click();
  }

  /* ---- 子实验 4D：AVL 树插入与四种旋转 ---- */
  function subAVL(box) {
    let steps = [], idx = 0, timer = null;
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage" id="avlStage"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>输入插入序列</h5>'
      + '<div class="field"><input type="text" id="avlSeq" value="30,20,10,25,28,40,50,45"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="avlRun">生成旋转步骤</button></div>'
      + '<div class="lab-btns" style="margin-top:6px">'
      + '<button class="btn tiny" data-pre="30,20,10">LL 右旋</button>'
      + '<button class="btn tiny" data-pre="10,20,30">RR 左旋</button>'
      + '<button class="btn tiny" data-pre="30,10,20">LR 双旋</button>'
      + '<button class="btn tiny" data-pre="10,30,20">RL 双旋</button></div></div>'
      + '<div class="lab-panel"><h5>播放</h5>'
      + '<div class="lab-btns"><button class="btn sm" id="avlPrev">‹ 上一步</button>'
      + '<button class="btn pri sm" id="avlNext">下一步 ›</button>'
      + '<button class="btn sm" id="avlPlay">▶ 自动</button></div>'
      + '<div class="small muted" style="margin-top:8px" id="avlCnt">0 / 0</div></div>'
      + '<div class="lab-panel"><h5>四种旋转口诀</h5><div class="small" style="color:var(--ink3);line-height:1.75">'
      + '结点右上角标注 <b>平衡因子 BF = 左高 − 右高</b>。<br>'
      + '• <b>LL</b>：右单旋<br>• <b>RR</b>：左单旋<br>• <b>LR</b>：先左子左旋，再根右旋<br>• <b>RL</b>：先右子右旋，再根左旋</div></div>'
      + '</div></div>';

    const stage = $("#avlStage", box);
    const H = (n) => n ? n.h : 0;
    const upd = (n) => { if (n) n.h = Math.max(H(n.l), H(n.r)) + 1; return n; };
    const bf = (n) => n ? H(n.l) - H(n.r) : 0;
    const cloneTree = (n) => n ? { v: n.v, bf: bf(n), l: cloneTree(n.l), r: cloneTree(n.r) } : null;
    const rotR = (y) => { const x = y.l; y.l = x.r; x.r = y; upd(y); upd(x); return x; };
    const rotL = (x) => { const y = x.r; x.r = y.l; y.l = x; upd(x); upd(y); return y; };

    function insertRaw(n, key) {
      if (!n) return { v: key, h: 1, l: null, r: null };
      if (key < n.v) n.l = insertRaw(n.l, key);
      else if (key > n.v) n.r = insertRaw(n.r, key);
      return upd(n);
    }

    function findUnbalanced(n, path) {
      if (!n) return null;
      const fromL = findUnbalanced(n.l, path);
      if (fromL) return fromL;
      const fromR = findUnbalanced(n.r, path);
      if (fromR) return fromR;
      if (Math.abs(bf(n)) > 1) return n;
      return null;
    }

    function rebalanceOnce(n, info) {
      if (!n) return null;
      n.l = rebalanceOnce(n.l, info);
      n.r = rebalanceOnce(n.r, info);
      upd(n);
      if (info.done) return n;
      const b = bf(n);
      if (b > 1) {
        info.done = true; info.node = n.v;
        if (bf(n.l) >= 0) { info.type = "LL（右单旋）"; return rotR(n); }
        else { info.type = "LR（先左子左旋，再根右旋）"; n.l = rotL(n.l); return rotR(n); }
      }
      if (b < -1) {
        info.done = true; info.node = n.v;
        if (bf(n.r) <= 0) { info.type = "RR（左单旋）"; return rotL(n); }
        else { info.type = "RL（先右子右旋，再根左旋）"; n.r = rotR(n.r); return rotL(n); }
      }
      return n;
    }

    function build(arr) {
      let root = null;
      const ss = [];
      for (const key of arr) {
        root = insertRaw(root, key);
        const bad = findUnbalanced(root);
        if (!bad) {
          ss.push({ tree: cloneTree(root), hl: [String(key)], bad: [], d: "插入 <b>" + key + "</b>：所有结点 |BF| ≤ 1，保持平衡。" });
        } else {
          ss.push({ tree: cloneTree(root), hl: [String(key)], bad: [String(bad.v)], d: "插入 <b>" + key + "</b> 后，结点 <b style='color:#be123c'>" + bad.v + "</b> 失衡（BF = " + bf(bad) + "）！准备旋转调整。" });
          const info = { done: false, type: "", node: null };
          root = rebalanceOnce(root, info);
          ss.push({ tree: cloneTree(root), hl: [String(info.node)], bad: [], d: "对失衡结点 <b>" + info.node + "</b> 执行 <b>" + info.type + "</b> → 恢复平衡！" });
        }
      }
      return ss;
    }

    function paint() {
      if (!steps.length) return;
      const st = steps[idx];
      stage.innerHTML = "";
      const d = document.createElement("div"); d.className = "step-desc"; d.innerHTML = st.d; stage.appendChild(d);
      drawTree(stage, st.tree, { gap: 46, hlVals: st.hl, badVals: st.bad, showBF: true });
      $("#avlCnt", box).textContent = (idx + 1) + " / " + steps.length;
    }

    function run() {
      clearInterval(timer);
      const arr = $("#avlSeq", box).value.split(/[,，\s]+/).map(Number).filter(n => !isNaN(n)).slice(0, 14);
      if (!arr.length) return;
      steps = build(arr); idx = 0; paint();
    }

    $$("[data-pre]", box).forEach(b => b.onclick = () => { $("#avlSeq", box).value = b.dataset.pre; run(); });
    $("#avlRun", box).onclick = run;
    $("#avlNext", box).onclick = () => { if (idx < steps.length - 1) { idx++; paint(); } };
    $("#avlPrev", box).onclick = () => { if (idx > 0) { idx--; paint(); } };
    $("#avlPlay", box).onclick = () => {
      clearInterval(timer);
      if (idx >= steps.length - 1) idx = 0;
      timer = setInterval(() => {
        if (!document.body.contains(stage) || idx >= steps.length - 1) { clearInterval(timer); return; }
        idx++; paint();
      }, 1200);
    };
    run();
  }

  /* ============================================================
     实验室 5：图 · BFS/DFS 遍历 & Dijkstra 最短路径
     ============================================================ */
  function renderGraph(host) {
    host.innerHTML = '<div class="lab-tabs" style="margin-bottom:12px">'
      + '<button data-sub="dijk" class="on">Dijkstra 最短路径</button>'
      + '<button data-sub="trav">BFS / DFS 遍历</button></div><div id="gBody"></div>';
    $$("[data-sub]", host).forEach(b => b.onclick = () => {
      $$("[data-sub]", host).forEach(x => x.classList.toggle("on", x === b));
      ({ dijk: subDijkstra, trav: subGraphTrav })[b.dataset.sub]($("#gBody", host));
    });
    subDijkstra($("#gBody", host));
  }

  function subDijkstra(box) {
    const N = 6, INF = 9999;
    const V = [
      { id: 0, lbl: "v0", x: 75, y: 150 },
      { id: 1, lbl: "v1", x: 205, y: 65 },
      { id: 2, lbl: "v2", x: 205, y: 235 },
      { id: 3, lbl: "v3", x: 355, y: 65 },
      { id: 4, lbl: "v4", x: 355, y: 235 },
      { id: 5, lbl: "v5", x: 485, y: 150 }
    ];
    const E = [
      [0, 1, 10], [0, 2, 3], [1, 2, 1], [1, 3, 2], [2, 1, 4], [2, 3, 8], [2, 4, 2],
      [3, 5, 7], [4, 3, 9], [4, 5, 5]
    ];
    const adj = Array.from({ length: N }, () => new Array(N).fill(INF));
    for (let i = 0; i < N; i++) adj[i][i] = 0;
    E.forEach(([u, v, w]) => { adj[u][v] = w; });

    let steps = [], idx = 0, timer = null;
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage" id="dkStage"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>选择源点</h5>'
      + '<div class="field"><select id="dkSrc">'
      + V.map(v => '<option value="' + v.id + '">' + v.lbl + "</option>").join("")
      + '</select></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="dkRun">重新演示</button></div></div>'
      + '<div class="lab-panel"><h5>播放</h5>'
      + '<div class="lab-btns"><button class="btn sm" id="dkPrev">‹ 上一步</button>'
      + '<button class="btn pri sm" id="dkNext">下一步 ›</button>'
      + '<button class="btn sm" id="dkPlay">▶ 自动</button></div>'
      + '<div class="small muted" style="margin-top:8px" id="dkCnt">0 / 0</div></div>'
      + '<div class="lab-panel"><h5>Dijkstra 核心</h5><div class="small" style="color:var(--ink3);line-height:1.75">'
      + '每轮从未确定集合选 <b>dist 最小</b>的点 u 加入 S，再用 u 的出边尝试松弛 <code>dist[u]+w &lt; dist[v]</code>。<br>时间 $O(n^2)$，要求边权非负。</div></div>'
      + '</div></div><div id="dkTbl"></div>';

    const stage = $("#dkStage", box);

    function build(src) {
      const dist = adj[src].slice();
      const path = dist.map((d, i) => (d < INF && i !== src) ? src : -1);
      const Sset = new Array(N).fill(false);
      Sset[src] = true; dist[src] = 0;
      const ss = [];
      ss.push({ S: Sset.slice(), dist: dist.slice(), path: path.slice(), u: src, relax: [], d: "初始化：源点 <b>v" + src + "</b> 加入已确定集合 S，记录源点直接出边距离。" });
      for (let k = 1; k < N; k++) {
        let u = -1, best = INF;
        for (let i = 0; i < N; i++) if (!Sset[i] && dist[i] < best) { best = dist[i]; u = i; }
        if (u === -1) break;
        Sset[u] = true;
        const relaxed = [];
        for (let w = 0; w < N; w++) {
          if (!Sset[w] && adj[u][w] < INF && dist[u] + adj[u][w] < dist[w]) {
            dist[w] = dist[u] + adj[u][w];
            path[w] = u;
            relaxed.push([u, w]);
          }
        }
        ss.push({
          S: Sset.slice(), dist: dist.slice(), path: path.slice(), u: u, relax: relaxed,
          d: "第 " + k + " 轮：选未确定中 dist 最小的 <b>v" + u + "</b>（dist=" + best + "）入 S。"
            + (relaxed.length ? "松弛更新了 " + relaxed.map(e => "v" + e[1]).join("、") + "。" : "无更短路径可更新。")
        });
      }
      ss.push({ S: Sset.slice(), dist: dist.slice(), path: path.slice(), u: -1, relax: [], d: "✅ Dijkstra 完成！下表即为源点 v" + src + " 到各顶点的最短距离与前驱。" });
      return ss;
    }

    function paint() {
      if (!steps.length) return;
      const st = steps[idx];
      const s = svg(560, 300);
      const defs = S("defs", {}); s.appendChild(defs);
      marker(defs, "dkAr", "#94a3b8");
      marker(defs, "dkHot", "#F59E0B");

      E.forEach(([u, v, w]) => {
        const a = V[u], b = V[v];
        const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
        const r = 21;
        // 若双向边，稍微错开
        const hasRev = E.some(e => e[0] === v && e[1] === u);
        const off = hasRev ? 7 : 0;
        const nx = -dy / len * off, ny = dx / len * off;
        const x1 = a.x + dx / len * r + nx, y1 = a.y + dy / len * r + ny;
        const x2 = b.x - dx / len * (r + 3) + nx, y2 = b.y - dy / len * (r + 3) + ny;
        const isRelax = st.relax.some(e => e[0] === u && e[1] === v);
        const isTree = st.path[v] === u;
        s.appendChild(S("line", {
          x1, y1, x2, y2,
          stroke: isRelax ? "#F59E0B" : isTree ? "#10B981" : "var(--line2)",
          "stroke-width": isRelax ? 2.6 : isTree ? 2.2 : 1.3,
          "marker-end": isRelax ? "url(#dkHot)" : "url(#dkAr)"
        }));
        const mx = (x1 + x2) / 2 + nx * 1.4, my = (y1 + y2) / 2 + ny * 1.4 - 4;
        const tw = S("text", { x: mx, y: my, "text-anchor": "middle", class: "lbl", fill: isRelax ? "#d97706" : "var(--ink3)", "font-weight": "700" });
        tw.textContent = w; s.appendChild(tw);
      });

      V.forEach(v => {
        const inS = st.S[v.id], isU = st.u === v.id;
        s.appendChild(S("circle", {
          cx: v.x, cy: v.y, r: 20,
          fill: isU ? "rgba(245,158,11,.24)" : inS ? "rgba(16,185,129,.18)" : "var(--solid)",
          stroke: isU ? "#F59E0B" : inS ? "#10B981" : "var(--line2)",
          "stroke-width": isU || inS ? 2.3 : 1.4
        }));
        const t = S("text", { x: v.x, y: v.y + 4, "text-anchor": "middle", "font-weight": "700" });
        t.textContent = v.lbl; s.appendChild(t);
        const dt = S("text", { x: v.x, y: v.y + 34, "text-anchor": "middle", class: "lbl", fill: "#635BFF", "font-weight": "700" });
        dt.textContent = st.dist[v.id] >= INF ? "∞" : "d=" + st.dist[v.id]; s.appendChild(dt);
      });

      stage.innerHTML = "";
      const d = document.createElement("div"); d.className = "step-desc"; d.innerHTML = st.d; stage.appendChild(d);
      stage.appendChild(s);
      $("#dkCnt", box).textContent = (idx + 1) + " / " + steps.length;

      let h = '<div class="tb-wrap" style="margin-top:12px"><table class="tb"><thead><tr><th>顶点</th>';
      V.forEach(v => { h += '<th class="c">' + v.lbl + "</th>"; });
      h += "</tr></thead><tbody><tr><td><b>已入 S</b></td>";
      V.forEach(v => { h += '<td class="c">' + (st.S[v.id] ? '<span class="badge-ok">✓</span>' : "—") + "</td>"; });
      h += "</tr><tr><td><b>dist[]</b></td>";
      V.forEach(v => { h += '<td class="c mono">' + (st.dist[v.id] >= INF ? "∞" : st.dist[v.id]) + "</td>"; });
      h += "</tr><tr><td><b>前驱 path[]</b></td>";
      V.forEach(v => { h += '<td class="c mono">' + (st.path[v.id] >= 0 ? "v" + st.path[v.id] : "—") + "</td>"; });
      h += "</tr></tbody></table></div>";
      $("#dkTbl", box).innerHTML = h;
    }

    function run() {
      clearInterval(timer);
      const src = +$("#dkSrc", box).value || 0;
      steps = build(src); idx = 0; paint();
    }
    $("#dkRun", box).onclick = run;
    $("#dkSrc", box).onchange = run;
    $("#dkNext", box).onclick = () => { if (idx < steps.length - 1) { idx++; paint(); } };
    $("#dkPrev", box).onclick = () => { if (idx > 0) { idx--; paint(); } };
    $("#dkPlay", box).onclick = () => {
      clearInterval(timer);
      if (idx >= steps.length - 1) idx = 0;
      timer = setInterval(() => {
        if (!document.body.contains(stage) || idx >= steps.length - 1) { clearInterval(timer); return; }
        idx++; paint();
      }, 1150);
    };
    run();
  }

  function subGraphTrav(box) {
    const V = [
      { id: 0, lbl: "A", x: 90, y: 140 },
      { id: 1, lbl: "B", x: 215, y: 60 },
      { id: 2, lbl: "C", x: 215, y: 220 },
      { id: 3, lbl: "D", x: 355, y: 60 },
      { id: 4, lbl: "E", x: 355, y: 220 },
      { id: 5, lbl: "F", x: 475, y: 140 }
    ];
    const E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [3, 5], [4, 5]];
    const adj = Array.from({ length: 6 }, () => []);
    E.forEach(([u, v]) => { adj[u].push(v); adj[v].push(u); });
    adj.forEach(l => l.sort((a, b) => a - b));

    let steps = [], idx = 0, timer = null;
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage" id="gtStage"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>遍历方式</h5>'
      + '<div class="lab-btns"><button class="btn pri sm" id="gtBFS">BFS 广度优先（队列）</button><button class="btn sm" id="gtDFS">DFS 深度优先（栈）</button></div></div>'
      + '<div class="lab-panel"><h5>播放</h5>'
      + '<div class="lab-btns"><button class="btn sm" id="gtPrev">‹ 上一步</button><button class="btn pri sm" id="gtNext">下一步 ›</button><button class="btn sm" id="gtPlay">▶ 自动</button></div>'
      + '<div class="small muted" style="margin-top:8px" id="gtCnt">0 / 0</div></div>'
      + '<div class="lab-panel"><h5>遍历序列</h5><div id="gtOut" class="mono small" style="color:var(--purple);font-weight:700"></div></div>'
      + '</div></div>';

    const stage = $("#gtStage", box);

    function buildBFS() {
      const vis = new Array(6).fill(false), q = [0], order = [], ss = [];
      vis[0] = true;
      ss.push({ cur: 0, vis: vis.slice(), q: q.slice(), order: [], d: "BFS 初始化：起点 <b>A</b> 入队并立即标记 visited。" });
      while (q.length) {
        const u = q.shift();
        order.push(V[u].lbl);
        const added = [];
        adj[u].forEach(w => { if (!vis[w]) { vis[w] = true; q.push(w); added.push(V[w].lbl); } });
        ss.push({
          cur: u, vis: vis.slice(), q: q.slice(), order: order.slice(),
          d: "队头 <b>" + V[u].lbl + "</b> 出队访问；" + (added.length ? "未访问邻居 " + added.join("、") + " 入队。" : "无未访问邻居。")
            + "当前队列：[" + q.map(x => V[x].lbl).join(", ") + "]"
        });
      }
      ss.push({ cur: -1, vis: vis.slice(), q: [], order: order.slice(), d: "✅ BFS 完成！序列 = <b>" + order.join(" → ") + "</b>" });
      return ss;
    }

    function buildDFS() {
      const vis = new Array(6).fill(false), order = [], ss = [];
      ss.push({ cur: 0, vis: vis.slice(), order: [], d: "DFS 初始化：从顶点 <b>A</b> 出发，一条路走到底再回溯。" });
      (function dfs(u) {
        vis[u] = true; order.push(V[u].lbl);
        ss.push({ cur: u, vis: vis.slice(), order: order.slice(), d: "访问 <b>" + V[u].lbl + "</b>，继续探索它的第一个未访问邻居。" });
        adj[u].forEach(w => { if (!vis[w]) dfs(w); });
      })(0);
      ss.push({ cur: -1, vis: vis.slice(), order: order.slice(), d: "✅ DFS 完成！序列 = <b>" + order.join(" → ") + "</b>" });
      return ss;
    }

    function paint() {
      if (!steps.length) return;
      const st = steps[idx];
      const s = svg(550, 280);
      E.forEach(([u, v]) => {
        s.appendChild(S("line", { x1: V[u].x, y1: V[u].y, x2: V[v].x, y2: V[v].y, stroke: "var(--line2)", "stroke-width": 1.6 }));
      });
      V.forEach(v => {
        const isCur = st.cur === v.id, isVis = st.vis[v.id];
        s.appendChild(S("circle", {
          cx: v.x, cy: v.y, r: 20,
          fill: isCur ? "rgba(245,158,11,.24)" : isVis ? "rgba(16,185,129,.18)" : "var(--solid)",
          stroke: isCur ? "#F59E0B" : isVis ? "#10B981" : "var(--line2)", "stroke-width": isCur || isVis ? 2.3 : 1.4
        }));
        const t = S("text", { x: v.x, y: v.y + 4, "text-anchor": "middle", "font-weight": "700" });
        t.textContent = v.lbl; s.appendChild(t);
      });
      stage.innerHTML = "";
      const d = document.createElement("div"); d.className = "step-desc"; d.innerHTML = st.d; stage.appendChild(d);
      stage.appendChild(s);
      $("#gtOut", box).textContent = st.order.join(" → ") || "（未开始）";
      $("#gtCnt", box).textContent = (idx + 1) + " / " + steps.length;
    }

    $("#gtBFS", box).onclick = () => { clearInterval(timer); steps = buildBFS(); idx = 0; paint(); };
    $("#gtDFS", box).onclick = () => { clearInterval(timer); steps = buildDFS(); idx = 0; paint(); };
    $("#gtNext", box).onclick = () => { if (idx < steps.length - 1) { idx++; paint(); } };
    $("#gtPrev", box).onclick = () => { if (idx > 0) { idx--; paint(); } };
    $("#gtPlay", box).onclick = () => {
      clearInterval(timer);
      if (idx >= steps.length - 1) idx = 0;
      timer = setInterval(() => {
        if (!document.body.contains(stage) || idx >= steps.length - 1) { clearInterval(timer); return; }
        idx++; paint();
      }, 950);
    };
    steps = buildBFS(); idx = 0; paint();
  }

  /* ============================================================
     实验室 6：折半查找（二分查找）步进
     ============================================================ */
  function renderSearch(host) {
    let steps = [], idx = 0, timer = null, arr = [];
    host.innerHTML = '<div class="lab-grid"><div class="lab-stage" id="bsStage"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>有序表 &amp; 目标关键字</h5>'
      + '<div class="field"><input type="text" id="bsArr" value="4,6,10,12,20,30,50,70,88,100" placeholder="升序数组"></div>'
      + '<div class="field"><input type="number" id="bsKey" value="58" placeholder="查找目标 key"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="bsRun">生成查找步骤</button></div>'
      + '<div class="small muted" style="margin-top:8px">默认数据 = 1920/2021 真题原题（查 58 失败）</div></div>'
      + '<div class="lab-panel"><h5>播放</h5>'
      + '<div class="lab-btns"><button class="btn sm" id="bsPrev">‹ 上一步</button><button class="btn pri sm" id="bsNext">下一步 ›</button><button class="btn sm" id="bsPlay">▶ 自动</button></div>'
      + '<div class="small muted" style="margin-top:8px" id="bsCnt">0 / 0</div></div>'
      + '<div class="lab-panel"><h5>必背公式</h5><div class="small" style="color:var(--ink3);line-height:1.75" id="bsInfo"></div></div>'
      + '</div></div>';

    const stage = $("#bsStage", host);

    function build(a, key) {
      const ss = [], seq = [];
      let low = 0, high = a.length - 1, cnt = 0;
      ss.push({ low, high, mid: -1, seq: [], found: false, d: "初始化（1 起始）：<code>low = 1, high = " + a.length + "</code>，目标 <b>key = " + key + "</b>。" });
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        cnt++; seq.push(a[mid]);
        if (a[mid] === key) {
          ss.push({ low, high, mid, seq: seq.slice(), found: true, d: "第 " + cnt + " 次比较：<code>mid = " + (mid + 1) + "</code>，<code>a[mid] = " + a[mid] + " == " + key + "</code> → 🎉 <b>查找成功</b>！" });
          return ss;
        } else if (key < a[mid]) {
          ss.push({ low, high, mid, seq: seq.slice(), found: false, d: "第 " + cnt + " 次比较：<code>mid = " + (mid + 1) + "</code>，<code>" + key + " &lt; a[mid]=" + a[mid] + "</code> → 淘汰右半边，<code>high = mid - 1 = " + mid + "</code>。" });
          high = mid - 1;
        } else {
          ss.push({ low, high, mid, seq: seq.slice(), found: false, d: "第 " + cnt + " 次比较：<code>mid = " + (mid + 1) + "</code>，<code>" + key + " &gt; a[mid]=" + a[mid] + "</code> → 淘汰左半边，<code>low = mid + 1 = " + (mid + 2) + "</code>。" });
          low = mid + 1;
        }
      }
      ss.push({ low, high, mid: -1, seq: seq.slice(), found: false, d: "❌ <code>low &gt; high</code>，查找失败！比较序列 = <b>" + seq.join(" → ") + "</b>，共比较 <b>" + cnt + "</b> 次。" });
      return ss;
    }

    function paint() {
      if (!steps.length) return;
      const st = steps[idx];
      const dim = [];
      for (let i = 0; i < arr.length; i++) if (i < st.low || i > st.high) dim.push(i);
      const ptrs = [];
      if (st.low >= 0 && st.low < arr.length) ptrs.push({ n: "low", i: st.low, color: "#3B82F6" });
      if (st.mid >= 0) ptrs.push({ n: "mid", i: st.mid, row: 1, color: "#F59E0B" });
      if (st.high >= 0 && st.high < arr.length) ptrs.push({ n: "high", i: st.high, row: st.high === st.low ? 2 : 0, color: "#F43F5E" });

      stage.innerHTML = "";
      const d = document.createElement("div"); d.className = "step-desc"; d.innerHTML = st.d; stage.appendChild(d);
      stage.appendChild(cellsSVG(arr, {
        W: 48, H: 44, svgH: 152, base1: true,
        hl: !st.found && st.mid >= 0 ? [st.mid] : [],
        done: st.found && st.mid >= 0 ? [st.mid] : [],
        dim: dim, ptrs: ptrs
      }));
      const seqBox = document.createElement("div");
      seqBox.className = "small muted"; seqBox.style.marginTop = "10px";
      seqBox.innerHTML = "已比较序列：<b class='mono' style='color:var(--purple)'>" + (st.seq.join(" → ") || "—") + "</b>（共 " + st.seq.length + " 次）";
      stage.appendChild(seqBox);
      $("#bsCnt", host).textContent = (idx + 1) + " / " + steps.length;
    }

    function run() {
      clearInterval(timer);
      arr = $("#bsArr", host).value.split(/[,，\s]+/).map(Number).filter(n => !isNaN(n)).sort((a, b) => a - b).slice(0, 16);
      if (arr.length < 2) return;
      const key = +$("#bsKey", host).value;
      const maxCmp = Math.floor(Math.log2(arr.length)) + 1;
      $("#bsInfo", host).innerHTML = "当前表长 n = <b>" + arr.length + "</b><br>判定树高 = 最多比较次数 = <code>⌊log₂n⌋ + 1</code> = <b>" + maxCmp + " 次</b>。<br>要求：<b>顺序存储 + 关键字有序</b>。";
      steps = build(arr, key); idx = 0; paint();
    }
    $("#bsRun", host).onclick = run;
    $("#bsNext", host).onclick = () => { if (idx < steps.length - 1) { idx++; paint(); } };
    $("#bsPrev", host).onclick = () => { if (idx > 0) { idx--; paint(); } };
    $("#bsPlay", host).onclick = () => {
      clearInterval(timer);
      if (idx >= steps.length - 1) idx = 0;
      timer = setInterval(() => {
        if (!document.body.contains(stage) || idx >= steps.length - 1) { clearInterval(timer); return; }
        idx++; paint();
      }, 1050);
    };
    run();
  }

  /* ============================================================
     实验室 7：排序步进
     ============================================================ */
  function bars(host, arr, hl, doneIdx, desc) {
    const max = Math.max.apply(null, arr.concat([1]));
    const W = Math.max(560, arr.length * 54), H = 210;
    const s = svg(W, H);
    const bw = Math.min(46, (W - 48) / arr.length - 10);
    arr.forEach((v, i) => {
      const h = Math.max(12, Math.abs(v) / max * 130);
      const x = 24 + i * (bw + 10);
      const y = 160 - h;
      const isHl = hl && hl.indexOf(i) >= 0;
      const isSorted = doneIdx && doneIdx.indexOf(i) >= 0;
      s.appendChild(S("rect", {
        x: x, y: y, width: bw, height: h, rx: 6,
        fill: isHl ? "rgba(245,158,11,.78)" : isSorted ? "rgba(16,185,129,.58)" : "rgba(99,91,255,.46)",
        stroke: isHl ? "#F59E0B" : isSorted ? "#10B981" : "transparent", "stroke-width": 1.5
      }));
      const t = S("text", { x: x + bw / 2, y: 176, "text-anchor": "middle", class: "lbl" });
      t.textContent = v; s.appendChild(t);
      const ix = S("text", { x: x + bw / 2, y: 192, "text-anchor": "middle", class: "lbl", opacity: .6 });
      ix.textContent = i; s.appendChild(ix);
    });
    host.innerHTML = "";
    const d = document.createElement("div"); d.className = "step-desc"; d.innerHTML = desc; host.appendChild(d);
    host.appendChild(s);
  }

  function renderSort(host) {
    host.innerHTML = '<div class="lab-grid"><div class="lab-stage" id="l4s"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>输入数组</h5><div class="field"><input type="text" id="l4arr" value="29,18,25,47,58,10,51,12"></div>'
      + '<div class="field"><select id="l4alg">'
      + '<option value="ins">直接插入排序</option><option value="bub" selected>冒泡排序</option>'
      + '<option value="sel">简单选择排序</option><option value="quick">快速排序（看 pivot）</option>'
      + '<option value="heap">堆排序（大根堆）</option></select></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="l4run">生成步骤</button></div></div>'
      + '<div class="lab-panel"><h5>播放</h5><div class="lab-btns">'
      + '<button class="btn sm" id="l4prev">‹ 上一步</button><button class="btn pri sm" id="l4next">下一步 ›</button>'
      + '<button class="btn sm" id="l4play">▶ 自动</button></div>'
      + '<div class="small muted" style="margin-top:8px" id="l4cnt">0 / 0</div></div></div></div><div id="l4t"></div>';

    const stage = $("#l4s", host);
    let steps = [], idx = 0, timer = null;
    const range = (a, b) => { const r = []; for (let i = a; i < b; i++) r.push(i); return r; };
    function rec(list, arr, desc, hl, doneIdx) { list.push({ arr: arr.slice(), desc: desc, hl: hl || [], done: doneIdx || [] }); }

    function insertion(a) {
      const L = [], n = a.length;
      rec(L, a, "初始序列。直接插入：把 a[1] 起每个元素插入前面已排好的部分。", [], [0]);
      for (let i = 1; i < n; i++) {
        const key = a[i]; let j = i - 1;
        rec(L, a, "第 " + i + " 趟：取出 <b>" + key + "</b>，与前面的有序区比较。", [i], range(0, i));
        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; rec(L, a, "　" + a[j + 2] + " &gt; " + key + "，后移一位。", [j + 1], range(0, i)); }
        a[j + 1] = key;
        rec(L, a, "第 " + i + " 趟结束：<b>" + key + "</b> 放到位置 " + (j + 1) + "，前 " + (i + 1) + " 个元素有序。", [j + 1], range(0, i + 1));
      }
      rec(L, a, "排序完成。", [], range(0, n));
      return L;
    }
    function bubble(a) {
      const L = [], n = a.length;
      rec(L, a, "初始序列。冒泡：每趟把最大的“沉”到末尾。", [], []);
      for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        const done = range(n - i, n);
        for (let j = 0; j < n - 1 - i; j++) {
          if (a[j] > a[j + 1]) {
            const t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; swapped = true;
            rec(L, a, "第 " + (i + 1) + " 趟：a[" + j + "]=" + a[j + 1] + " &gt; a[" + (j + 1) + "]=" + a[j] + " → 交换。", [j, j + 1], done);
          }
        }
        rec(L, a, "第 " + (i + 1) + " 趟结束：<b>" + a[n - 1 - i] + "</b> 已到位。", [n - 1 - i], range(n - 1 - i, n));
        if (!swapped) { rec(L, a, "本趟无交换 → 已有序，提前结束。", [], range(0, n)); break; }
      }
      rec(L, a, "排序完成。", [], range(0, n));
      return L;
    }
    function selection(a) {
      const L = [], n = a.length;
      rec(L, a, "初始序列。简单选择：每趟选出最小值放到前面。", [], []);
      for (let i = 0; i < n - 1; i++) {
        let min = i;
        for (let j = i + 1; j < n; j++) { if (a[j] < a[min]) min = j; }
        rec(L, a, "第 " + (i + 1) + " 趟：在 [" + i + ".." + (n - 1) + "] 中最小的是 <b>" + a[min] + "</b>（下标 " + min + "）。", [i, min], range(0, i));
        if (min !== i) { const t = a[i]; a[i] = a[min]; a[min] = t; }
        rec(L, a, "第 " + (i + 1) + " 趟结束：<b>" + a[i] + "</b> 到位，有序区长度 " + (i + 1) + "。", [i], range(0, i + 1));
      }
      rec(L, a, "排序完成。", [], range(0, n));
      return L;
    }
    function quick(a) {
      const L = [], done = [];
      rec(L, a, "初始序列。快速排序：取区间首位为枢轴 pivot，一次划分后 pivot 归位。", [], []);
      (function qs(low, high) {
        if (low >= high) { if (low === high && done.indexOf(low) < 0) done.push(low); return; }
        const pivot = a[low]; let i = low, j = high;
        rec(L, a, "划分区间 [" + low + ".." + high + "]：pivot = <b>" + pivot + "</b>。", [low], done.slice());
        while (i < j) {
          while (i < j && a[j] >= pivot) j--;
          if (i < j) { a[i] = a[j]; rec(L, a, "右指针找小元素 " + a[i] + " 填左坑 a[" + i + "]。", [i], done.slice()); }
          while (i < j && a[i] <= pivot) i++;
          if (i < j) { a[j] = a[i]; rec(L, a, "左指针找大元素 " + a[j] + " 填右坑 a[" + j + "]。", [j], done.slice()); }
        }
        a[i] = pivot; done.push(i);
        rec(L, a, "pivot <b>" + pivot + "</b> 归位到下标 " + i + "：左小右大。", [i], done.slice());
        qs(low, i - 1); qs(i + 1, high);
      })(0, a.length - 1);
      rec(L, a, "排序完成。", [], range(0, a.length));
      return L;
    }
    function heapSort(a) {
      const L = [], n = a.length;
      const arr1 = [null].concat(a.slice());
      rec(L, a, "初始序列。堆排序：① 从 ⌊n/2⌋ 向前建大根堆 ② 反复「堆顶↔末尾」并向下筛选。", [], []);
      function sift(k, m, done) {
        let i = k, j = 2 * i, t = arr1[i];
        while (j <= m) {
          if (j < m && arr1[j] < arr1[j + 1]) j++;
          if (t >= arr1[j]) break;
          arr1[i] = arr1[j]; i = j; j = 2 * i;
          for (let x = 1; x <= n; x++) a[x - 1] = arr1[x];
          rec(L, a, "　筛选：较大孩子 " + arr1[i] + " 上移。", [i - 1], done);
        }
        arr1[i] = t;
        for (let x = 1; x <= n; x++) a[x - 1] = arr1[x];
      }
      for (let k = Math.floor(n / 2); k >= 1; k--) sift(k, n, []);
      rec(L, a, "初建堆完成（从 ⌊n/2⌋=" + Math.floor(n / 2) + " 向前筛选）：大根堆堆顶 <b>" + a[0] + "</b> 最大。", [0], []);
      for (let i = n; i > 1; i--) {
        const t = arr1[1]; arr1[1] = arr1[i]; arr1[i] = t;
        for (let x = 1; x <= n; x++) a[x - 1] = arr1[x];
        const done = range(i - 1, n);
        rec(L, a, "第 " + (n - i + 1) + " 趟：堆顶 <b>" + t + "</b> 换到末尾到位，剩余规模 " + (i - 1) + "。", [0, i - 1], done);
        sift(1, i - 1, done);
      }
      rec(L, a, "排序完成。", [], range(0, n));
      return L;
    }

    function paint() {
      if (!steps.length) return;
      const st = steps[idx];
      bars(stage, st.arr, st.hl, st.done, st.desc);
      $("#l4cnt", host).textContent = (idx + 1) + " / " + steps.length;
      const passes = steps.filter(s => /趟结束|到位|归位|初建堆|排序完成/.test(s.desc));
      let h = '<div class="tb-wrap" style="margin-top:12px"><table class="tb"><thead><tr><th style="width:84px">关键节点</th><th>数组状态</th></tr></thead><tbody>';
      h += "<tr><td>初始</td><td class='mono'>" + steps[0].arr.join("  ") + "</td></tr>";
      let c = 0;
      passes.forEach(s => { if (c++ < 7) h += "<tr><td>第 " + c + " 趟</td><td class='mono'>" + s.arr.join("  ") + "</td></tr>"; });
      h += "</tbody></table></div>";
      $("#l4t", host).innerHTML = h;
    }
    function run() {
      clearInterval(timer);
      const arr = $("#l4arr", host).value.split(/[,，\s]+/).map(Number).filter(n => !isNaN(n)).slice(0, 14);
      if (arr.length < 2) return;
      const alg = $("#l4alg", host).value;
      steps = ({ ins: insertion, bub: bubble, sel: selection, quick: quick, heap: heapSort })[alg](arr.slice());
      idx = 0; paint();
    }
    $("#l4run", host).onclick = run;
    $("#l4alg", host).onchange = run;
    $("#l4next", host).onclick = () => { if (idx < steps.length - 1) { idx++; paint(); } };
    $("#l4prev", host).onclick = () => { if (idx > 0) { idx--; paint(); } };
    $("#l4play", host).onclick = () => {
      clearInterval(timer);
      if (idx >= steps.length - 1) idx = 0;
      timer = setInterval(() => {
        if (!document.body.contains(stage) || idx >= steps.length - 1) { clearInterval(timer); return; }
        idx++; paint();
      }, 720);
    };
    run();
  }

  /* ============================================================
     入口
     ============================================================ */
  window.Lab = {
    render(kind, host) {
      try {
        const fn = ({
          list: renderList,
          linear: renderLinear,
          kmp: renderKMP,
          tree: renderTree,
          graph: renderGraph,
          search: renderSearch,
          sort: renderSort
        })[kind] || renderList;
        fn(host);
      } catch (e) {
        host.innerHTML = '<div class="placeholder">实验室加载出错：' + esc(e.message) + "</div>";
        console.error(e);
      }
    }
  };
})();
