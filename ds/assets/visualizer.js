/* ============================================================
   assets/visualizer.js — 可视化实验室（4 个）
   1) 单链表指针步进   2) 栈 / 循环队列 / 中缀转后缀
   3) 二叉树遍历 & 哈夫曼   4) 排序步进
   纯手写 SVG + 原生 JS，无任何依赖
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
    m.appendChild(S("path", { d: "M0,0 L10,5 L0,10 z", fill: color || "currentColor", opacity: .55 }));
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
      // 初始 12 → 34 → 56
      const a = mk(12), b = mk(34), c = mk(56);
      head.next = a.id; a.next = b.id; b.next = c.id;
      this.seq = seq;
      this.nodes = n; this.headId = head.id;
      return this;
    },
    byId(id) { return this.nodes.find(x => x.id === id); },
    alloc(val) { const nd = { id: ++this.seq, val: val, next: null, dead: false }; this.nodes.push(nd); return nd; },
    reach() {
      const set = new Set(); let cur = this.byId(this.headId);
      while (cur) { if (set.has(cur.id)) break; set.add(cur.id); cur = cur.next ? this.byId(cur.next) : null; }
      return set;
    },
    clone() { return { nodes: this.nodes.map(x => Object.assign({}, x)), headId: this.headId, seq: this.seq }; },
    restore(st) { this.nodes = st.nodes.map(x => Object.assign({}, x)); this.headId = st.headId; this.seq = st.seq; return this; },
    snap(steps, desc, ptrs, hl) {
      steps.push({ d: desc, st: st.clone(), ptrs: ptrs || {}, hl: hl || [] });
    },

    /* ---- 各操作生成步骤 ---- */
    opHeadInsert(v) {
      const base = this.clone(), steps = [];
      this.snap(steps, "准备头插 <b>" + v + "</b>：先申请一个新结点 s。", { head: this.headId }, []);
      const s = this.alloc(v);
      this.snap(steps, "① <code>s = malloc(...)</code>：堆里出现新结点，data=" + v + "，next 暂为空。", { head: this.headId, s: s.id }, [s.id]);
      const h = this.byId(this.headId);
      s.next = h.next;
      this.snap(steps, "② <code>s->next = head->next</code>：让 s 先接住原来的首元结点（<b>顺序不能反</b>）。", { head: this.headId, s: s.id }, [s.id, h.next].filter(Boolean));
      h.next = s.id;
      this.snap(steps, "③ <code>head->next = s</code>：头结点改指 s，插入完成。新结点成了首元结点。", { head: this.headId, s: s.id }, [s.id]);
      return steps;
    },
    opTailInsert(v) {
      const steps = [];
      this.snap(steps, "准备尾插 <b>" + v + "</b>：必须先用一个指针走到表尾。", { head: this.headId, p: this.headId }, []);
      const s = this.alloc(v);
      let cur = this.byId(this.headId), g = 0;
      while (cur.next) { cur = this.byId(cur.next); if (++g > 30) break; }
      s.next = null; cur.next = s.id;
      this.snap(steps, "找到尾结点（data=" + cur.val + "）后：<code>r->next = s; r = s;</code> —— 注意新尾巴的 next 必须置 NULL。", { head: this.headId, r: cur.id, s: s.id }, [cur.id, s.id]);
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
        this.snap(steps, "① <code>s->next = p->next</code>：s 先接住 p 后面的那一串。<b>这一步是整个插入的命门。</b>", { p: p.id, s: s.id }, [s.id]);
        p.next = s.id;
        this.snap(steps, "② <code>p->next = s</code>：p 再指向 s。两句顺序 = 先接后挂，链不断。", { p: p.id, s: s.id }, [p.id, s.id]);
      } else {
        p.next = s.id;
        this.snap(steps, "❌ 错误顺序：<b>先写 <code>p->next = s</code></b> —— 此刻 p 原来的后继已经没人记得了。", { p: p.id, s: s.id }, [p.id]);
        s.next = p.next;
        this.snap(steps, "❌ 接着写 <code>s->next = p->next</code>：但 p->next 现在就是 s 自己！于是 <code>s->next = s</code>，成了<b>自环</b>。", { p: p.id, s: s.id }, [s.id]);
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
      this.snap(steps, "q = p->next，即要删的结点（data=" + q.val + "）。", { p: p.id, q: q.id }, [q.id]);
      p.next = q.next;
      this.snap(steps, "① <code>p->next = q->next</code>：让 p 跨过 q。此刻 q 已从链上摘下来。", { p: p.id, q: q.id }, [p.id]);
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
      this.snap(steps, "<code>p = head->next; head->next = NULL;</code> —— 结果表初始为空，p 独自领着原来的整串。", { head: this.headId, p: p && p.id }, p ? [p.id] : []);
      let guard = 0;
      while (p && guard++ < 24) {
        const q = p.next ? this.byId(p.next) : null;
        this.snap(steps, "① <code>q = p->next</code>：先记住 p 的后继（否则下一句一改就丢了）。", { head: this.headId, p: p.id, q: q && q.id }, [p.id]);
        p.next = h.next;
        this.snap(steps, "② <code>p->next = head->next</code>：p 指向结果表的当前首元。", { head: this.headId, p: p.id, q: q && q.id }, [p.id]);
        h.next = p.id;
        this.snap(steps, "③ <code>head->next = p</code>：p 成为新的首元结点。", { head: this.headId, p: p.id, q: q && q.id }, [p.id]);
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

    // 连线
    nodes.forEach(n => {
      if (!n.next) return;
      const a = pos[n.id], b = pos[n.next]; if (!a || !b) return;
      const isDead = !reach.has(n.id);
      const sx = a.x + L1.W, sy = a.y + L1.H / 2;
      const tx = b.x - 3, ty = b.y + L1.H / 2;
      let d;
      if (Math.abs(a.y - b.y) < 1) d = "M" + sx + "," + sy + " C" + (sx + 20) + "," + sy + " " + (tx - 20) + "," + ty + " " + tx + "," + ty;
      else d = "M" + sx + "," + sy + " C" + (sx + 34) + "," + sy + " " + (sx + 34) + "," + ty + " " + tx + "," + ty;
      const p = S("path", { d: d, class: "arr" + (isDead ? " dead" : "") + (step.hl.indexOf(n.id) >= 0 ? " hot" : ""), "marker-end": "url(#ar1)" });
      s.appendChild(p);
    });

    // 结点
    nodes.forEach(n => {
      const { x, y } = pos[n.id];
      const dead = !reach.has(n.id);
      const hot = step.hl.indexOf(n.id) >= 0;
      const g = S("g", {});
      const rect = S("rect", { x: x, y: y, width: L1.W, height: L1.H, rx: 9, class: "box" + (dead ? " dead" : "") + (hot ? " hot" : "") });
      g.appendChild(rect);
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

    // 表尾的 ∧ 终结符
    nodes.forEach(n => {
      if (n.next || !reach.has(n.id)) return;
      const a = pos[n.id]; if (!a) return;
      const g = S("g", {});
      g.appendChild(S("path", { d: "M" + (a.x + L1.W + 6) + "," + (a.y + L1.H / 2 - 6) + " L" + (a.x + L1.W + 16) + "," + (a.y + L1.H / 2 + 6) + " L" + (a.x + L1.W + 26) + "," + (a.y + L1.H / 2 - 6), stroke: "var(--ink3)", "stroke-width": 1.4, fill: "none" }));
      s.appendChild(g);
    });

    // 指针变量
    let pi = 0;
    Object.keys(step.ptrs || {}).forEach(name => {
      const id = step.ptrs[name]; const p = pos[id]; if (!p) return;
      const cx = p.x + 14 + pi * 16, top = p.y - 16 - (pi % 2) * 0;
      const g = S("g", {});
      const txt = S("text", { x: cx + 5, y: top - 4, "text-anchor": "middle", class: "lbl", fill: "#6C5CE7", "font-weight": "700" });
      txt.textContent = name; g.appendChild(txt);
      g.appendChild(S("path", { d: "M" + cx + " " + (top - 1) + " L" + (p.x + 14) + " " + p.y, stroke: "#6C5CE7", "stroke-width": 1.2, fill: "none", opacity: .8 }));
      s.appendChild(g); pi++;
    });

    host.innerHTML = "";
    const box = document.createElement("div");
    box.className = "step-desc"; box.innerHTML = step.d;
    host.appendChild(box);
    host.appendChild(s);
    const lg = document.createElement("div");
    lg.className = "lab-legend";
    lg.innerHTML = '<span><i style="background:#F59E0B"></i>本次操作结点</span><span><i style="background:#F43F5E"></i>已失联（断链）</span><span><i style="background:#6C5CE7"></i>指针变量</span><span>灰色箭头 = next 指针</span>';
    host.appendChild(lg);
  }

  function renderList(host) {
    let steps = [], idx = 0, live = L1.init();
    const op = { v: "按位插入（正确顺序）" };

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
      + '<div class="small" style="color:var(--ink3);line-height:1.7">选「❌ 错误顺序演示」，你会亲眼看到 <code>s->next = s</code> 自环，以及 p 后面那串结点变红失联。<br><br>口诀：<b>先接后挂，永不翻车</b>。</div></div>'
      + '</div></div>';

    const stage = $("#l1stage");
    function run() {
      live = L1.init();
      const sel = $("#l1op").value;
      const v = +$("#l1val").value || 88, p = +$("#l1pos").value || 1;
      if (sel === "head") steps = live.opHeadInsert(v);
      else if (sel === "tail") steps = live.opTailInsert(v);
      else if (sel === "ins") steps = live.opInsert(p, v, false);
      else if (sel === "insbad") steps = live.opInsert(p, v, true);
      else if (sel === "del") steps = live.opDelete(p);
      else steps = live.opReverse();
      idx = 0; paint();
    }
    function paint() {
      if (!steps.length) return;
      drawList(stage, steps[idx]);
      $("#l1cnt").textContent = (idx + 1) + " / " + steps.length;
    }
    $("#l1run").onclick = run;
    $("#l1reset").onclick = () => { live = L1.init(); steps = []; stage.innerHTML = '<div class="step-desc">已重置为 12 → 34 → 56。选一个操作，点「生成演示」。</div>'; $("#l1cnt").textContent = "0 / 0"; drawStatic(stage, live); };
    $("#l1next").onclick = () => { if (idx < steps.length - 1) { idx++; paint(); } };
    $("#l1prev").onclick = () => { if (idx > 0) { idx--; paint(); } };
    $("#l1play").onclick = function () {
      let t = setInterval(() => { if (idx >= steps.length - 1) { clearInterval(t); return; } idx++; paint(); }, 1300);
    };
    function drawStatic(st, lv) {
      const fake = { d: "初始链表（带头结点）。点右侧「生成演示」看指针怎么动。", st: lv.clone(), ptrs: { head: lv.headId }, hl: [] };
      drawList(st, fake);
    }
    // 初始渲染
    stage.innerHTML = '<div class="step-desc">初始链表：<b>head → 12 → 34 → 56 → ∧</b>。选一个操作，点「生成演示」。</div>';
    const fake = { d: "初始链表：head → 12 → 34 → 56 → ∧", st: live.clone(), ptrs: { head: live.headId }, hl: [] };
    drawList(stage, fake);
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
      ({ stack: subStack, queue: subQueue, expr: subExpr })[b.dataset.sub]($("#l2body"));
    });
    subStack($("#l2body"));
  }

  function cellsSVG(vals, opts) {
    const W = 54, H = 46, gap = 4;
    const w = Math.max(vals.length, 1) * (W + gap) + 20;
    const s = svg(w, 130);
    vals.forEach((v, i) => {
      const x = 14 + i * (W + gap);
      const cls = opts.hl && opts.hl.indexOf(i) >= 0 ? " hot" : "";
      s.appendChild(S("rect", { x: x, y: 34, width: W, height: H, rx: 8, class: "box" + cls }));
      const t = S("text", { x: x + W / 2, y: 34 + H / 2 + 5, "text-anchor": "middle" });
      t.textContent = v == null ? "" : v; s.appendChild(t);
      const ix = S("text", { x: x + W / 2, y: 28, "text-anchor": "middle", class: "lbl" });
      ix.textContent = i; s.appendChild(ix);
    });
    (opts.ptrs || []).forEach(p => {
      const x = 14 + p.i * (W + gap) + W / 2;
      const y = 34 + H + 16 + (p.row || 0) * 15;
      const t = S("text", { x: x, y: y, "text-anchor": "middle", class: "lbl", fill: "#6C5CE7", "font-weight": "700" });
      t.textContent = p.n; s.appendChild(t);
      s.appendChild(S("path", { d: "M" + x + " " + (y - 12) + " L" + x + " " + (34 + H), stroke: "#6C5CE7", "stroke-width": 1.2, fill: "none" }));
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
      const holder = $("#l2s"); holder.innerHTML = "";
      holder.appendChild(cellsSVG(arr, { hl: hl || [], ptrs: arr.length ? [{ n: "top=" + (arr.length - 1), i: arr.length - 1 }] : [{ n: "top=-1（栈空）", i: 0 }] }));
      $("#l2th").innerHTML = '<div class="tb-wrap" style="margin-top:10px"><table class="tb"><tbody>'
        + '<tr><td>栈顶指针 top</td><td class="mono">' + (arr.length - 1) + "</td></tr>"
        + "<tr><td>元素个数</td><td class=\"mono\">" + arr.length + "</td></tr>"
        + "<tr><td>状态</td><td>" + (arr.length === 0 ? "栈空" : arr.length === MAX ? "<b style='color:#be123c'>栈满（再入栈即上溢）</b>" : "正常") + "</td></tr>"
        + "</tbody></table></div>";
      if (msg) $("#l2msg").innerHTML = msg;
    }
    $("#l2push").onclick = () => {
      const v = $("#l2v").value;
      if (arr.length >= MAX) { paint([], "<b style='color:#be123c'>上溢 overflow：</b>top 已到 MAX-1，不能再入栈。"); return; }
      arr.push(v); paint([arr.length - 1], "入栈：<code>s[++top] = " + esc(v) + "</code>，top 上移一位。");
    };
    $("#l2pop").onclick = () => {
      if (!arr.length) { paint([], "<b style='color:#be123c'>下溢 underflow：</b>栈空不能出栈。"); return; }
      const v = arr[arr.length - 1]; arr.pop();
      paint([], "出栈：<code>x = s[top--]</code>，弹出 <b>" + esc(v) + "</b>。注意是先取值再移动。");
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
      + '<br><br>为什么判满要牺牲一个单元？因为不牺牲的话，队空和队满都是 front==rear，无法区分。</div></div></div></div><div id="l2qt"></div>';
    function paint(msg, hl) {
      const holder = $("#l2q"); holder.innerHTML = "";
      const arr = []; for (let i = 0; i < M; i++) arr.push(null);
      for (let i = 0; i < (rear - front + M) % M; i++) arr[(front + i) % M] = q[i];
      const ptrs = [{ n: "front", i: front }, { n: "rear", i: rear, row: 1 }];
      holder.appendChild(cellsSVG(arr, { hl: hl || [], ptrs: ptrs }));
      const len = (rear - front + M) % M;
      $("#l2qt").innerHTML = '<div class="tb-wrap" style="margin-top:10px"><table class="tb"><tbody>'
        + '<tr><td>front / rear</td><td class="mono">' + front + " / " + rear + "</td></tr>"
        + '<tr><td>队长度 (rear-front+M)%M</td><td class="mono">' + len + "</td></tr>"
        + '<tr><td>状态</td><td>' + (len === 0 ? "队空" : len === M - 1 ? "<b style='color:#be123c'>队满（(rear+1)%M==front）</b>" : "正常") + "</td></tr>"
        + "</tbody></table></div>";
      if (msg) $("#l2qm").innerHTML = msg;
    }
    $("#l2in").onclick = () => {
      if ((rear + 1) % M === front) { paint("<b style='color:#be123c'>队满：</b>(rear+1)%M == front，不能再入队。", []); return; }
      const v = $("#l2qv").value; q.push(v); const at = rear; rear = (rear + 1) % M;
      paint("入队放在 <b>A[rear]</b>，然后 <code>rear = (rear+1) % M</code>。本次写入下标 " + at + "。", [at]);
    };
    $("#l2out").onclick = () => {
      if (front === rear) { paint("<b style='color:#be123c'>队空：</b>front == rear。", []); return; }
      const at = front; const v = q.shift(); front = (front + 1) % M;
      paint("出队取 <b>A[front]</b>（" + esc(v) + "），然后 <code>front = (front+1) % M</code>。", [at]);
    };
    $("#l2clr").onclick = () => { q = []; front = rear = 0; paint("已清空。", []); };
    paint("", []);
  }

  function subExpr(box) {
    const PRESETS = ["a+b*c-d/e", "3+4*2/(1-5)", "(a+b)*(c-d)"];
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage"><div id="l2e"></div></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>输入中缀表达式</h5><div class="field"><input type="text" id="l2expr" value="3+4*2/(1-5)"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="l2run">生成步骤</button></div>'
      + '<div class="small muted" style="margin-top:8px">支持 + - * / ( ) 与单字母/数字操作数</div></div>'
      + '<div class="lab-panel"><h5>优先级</h5><div class="small" style="color:var(--ink3);line-height:1.8">'
      + '栈外（读入时）：<code>(</code> 最高，<code>*/</code> 次之，<code>+-</code> 最低<br>'
      + '栈内（比较时）：<code>(</code> 最低（保证括号内先算）<br><br>'
      + '口诀：<b>操作数直接出，运算符看优先级，左括号进栈，右括号弹到左括号</b>。</div></div></div></div><div id="l2et"></div>';
    let steps = [], idx = 0;
    function build(expr) {
      const out = [], st = [], ss = [];
      const prec = { "+": 1, "-": 1, "*": 2, "/": 2 };
      const inprec = { "+": 1, "-": 1, "*": 2, "/": 2, "(": 0 };
      ss.push({ d: "初始化：操作数栈(输出)空，运算符栈空。从左到右扫描表达式。", out: [], st: [], hl: "" });
      for (const c of expr) {
        if (/\s/.test(c)) continue;
        if (/[0-9a-zA-Z]/.test(c)) {
          out.push(c);
          ss.push({ d: "读到操作数 <b>" + c + "</b> → <b>直接输出</b>。", out: out.slice(), st: st.slice(), hl: c });
        } else if (c === "(") {
          st.push(c);
          ss.push({ d: "读到左括号 <b>(</b> → 直接入栈（它的栈内优先级最低，保证括号里的先算完）。", out: out.slice(), st: st.slice(), hl: c });
        } else if (c === ")") {
          while (st.length && st[st.length - 1] !== "(") out.push(st.pop());
          st.pop();
          ss.push({ d: "读到右括号 <b>)</b> → 弹出栈内运算符直到 <b>(</b>，并把 <b>(</b> 丢掉（括号不输出）。", out: out.slice(), st: st.slice(), hl: c });
        } else {
          while (st.length && inprec[st[st.length - 1]] >= prec[c]) out.push(st.pop());
          st.push(c);
          ss.push({ d: "读到运算符 <b>" + c + "</b>（优先级 " + prec[c] + "）→ 先把栈顶所有优先级 ≥ 它的运算符弹出输出，再把自己入栈。", out: out.slice(), st: st.slice(), hl: c });
        }
      }
      while (st.length) out.push(st.pop());
      ss.push({ d: "扫描结束 → 把栈里剩下的运算符依次弹出。后缀表达式 = <b>" + out.join(" ") + "</b>", out: out.slice(), st: [], hl: "" });
      return ss;
    }
    function paint() {
      if (!steps.length) return;
      const s0 = steps[idx];
      const holder = $("#l2e"); holder.innerHTML = "";
      const d = document.createElement("div"); d.className = "step-desc"; d.innerHTML = s0.d; holder.appendChild(d);
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:10px";
      const l1 = document.createElement("div");
      l1.innerHTML = '<div class="lbl" style="font-size:11px;color:var(--ink3);margin-bottom:4px">运算符栈（栈顶在右）</div>';
      l1.appendChild(cellsSVG(s0.st, {}));
      const l2 = document.createElement("div");
      l2.innerHTML = '<div style="font-size:11px;color:var(--ink3);margin-bottom:4px">输出（后缀表达式）</div>';
      l2.appendChild(cellsSVG(s0.out, {}));
      wrap.appendChild(l1); wrap.appendChild(l2);
      holder.appendChild(wrap);
      $("#l2et").innerHTML = '<div class="lab-btns" style="margin-top:8px"><button class="btn sm" id="l2ep">‹ 上一步</button>'
        + '<button class="btn pri sm" id="l2en">下一步 ›</button><span class="small muted" style="align-self:center">'
        + (idx + 1) + " / " + steps.length + "</span></div>";
      $("#l2en").onclick = () => { if (idx < steps.length - 1) { idx++; paint(); } };
      $("#l2ep").onclick = () => { if (idx > 0) { idx--; paint(); } };
    }
    $("#l2run").onclick = () => {
      const e = $("#l2expr").value.replace(/[^0-9a-zA-Z+\-*/()]/g, "");
      if (!e) return;
      steps = build(e); idx = 0; paint();
    };
    $("#l2run").click();
  }

  /* ============================================================
     实验室 3：二叉树遍历 & 哈夫曼
     ============================================================ */
  function renderTree(host) {
    host.innerHTML = '<div class="lab-tabs" style="margin-bottom:12px">'
      + '<button data-sub="trav" class="on">四种遍历</button>'
      + '<button data-sub="huff">哈夫曼树与 WPL</button>'
      + '<button data-sub="restore">先序+中序还原</button></div><div id="l3body"></div>';
    $$("[data-sub]", host).forEach(b => b.onclick = () => {
      $$("[data-sub]", host).forEach(x => x.classList.toggle("on", x === b));
      ({ trav: subTrav, huff: subHuff, restore: subRestore })[b.dataset.sub]($("#l3body"));
    });
    subTrav($("#l3body"));
  }

  /* ---- 通用：由嵌套对象建树 {v,l,r} ---- */
  function layout(root, conf) {
    const nodes = [], edges = [];
    let leafX = 0;
    (function walk(nd, depth, parent) {
      if (!nd) return null;
      const o = { v: nd.v, depth: depth, id: nodes.length };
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
    const L = layout(root, { gap: opts.gap || 48, vgap: 64 });
    const spanX = Math.max.apply(null, L.nodes.map(n => n.x)) + 34;
    const maxY = Math.max.apply(null, L.nodes.map(n => n.y)) + 60;
    const W = Math.max(520, spanX + 60);
    const s = svg(W, maxY + 30);
    const ox = Math.round((W - spanX) / 2) + 17, oy = 26;
    L.edges.forEach(e => {
      const a = L.nodes[e[0]], b = L.nodes[e[1]];
      s.appendChild(S("line", { x1: a.x + ox, y1: a.y + oy + 17, x2: b.x + ox, y2: b.y + oy - 17, stroke: "var(--line2)", "stroke-width": 1.4 }));
      if (opts.edgeLabel) {
        const mx = (a.x + b.x) / 2 + ox, my = (a.y + b.y) / 2 + oy;
        const t = S("text", { x: a.l === b.id ? mx - 9 : mx + 9, y: my - 2, "text-anchor": "middle", class: "lbl", fill: "#6C5CE7", "font-weight": "700" });
        t.textContent = a.l === b.id ? "0" : "1"; s.appendChild(t);
      }
    });
    L.nodes.forEach(n => {
      const hot = opts.hl && opts.hl.indexOf(n.id) >= 0;
      const done = opts.done && opts.done.indexOf(n.id) >= 0;
      s.appendChild(S("circle", { cx: n.x + ox, cy: n.y + oy, r: 17, fill: hot ? "rgba(245,158,11,.22)" : done ? "rgba(16,185,129,.16)" : "var(--solid)", stroke: hot ? "#F59E0B" : done ? "#10B981" : "var(--line2)", "stroke-width": hot || done ? 2.2 : 1.2 }));
      const t = S("text", { x: n.x + ox, y: n.y + oy + 4, "text-anchor": "middle" });
      t.textContent = n.v; s.appendChild(t);
      if (opts.codeOf) {
        const c = S("text", { x: n.x + ox, y: n.y + oy + 32, "text-anchor": "middle", class: "lbl", fill: "#6C5CE7" });
        c.textContent = opts.codeOf[n.id] || ""; s.appendChild(c);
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

    const stage = $("#l3t");
    let seq = [], order = [], cur = 0, timer = null;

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
      const L = drawTree(stage, SAMPLE, { hl: [] });
      // 高亮已访问节点
      const doneIds = [], curIds = [];
      L.nodes.forEach(n => {
        const k = order.indexOf(n.v);
        if (k < cur) doneIds.push(n.id);
        if (k === cur - 1) curIds.push(n.id);
      });
      stage.innerHTML = "";
      drawTree(stage, SAMPLE, { done: doneIds, hl: curIds });
      $("#l3seq").textContent = order.slice(0, cur).join(" → ") || "（还没开始）";
      $("#l3tip").innerHTML = cur >= order.length ? "遍历完成，共 " + order.length + " 个结点。" : "下一个访问：<b>" + order[cur] + "</b>";
    }
    $$("[data-o]", box).forEach(b => b.onclick = () => {
      clearInterval(timer);
      order = buildOrder(b.dataset.o); cur = 0; paint();
    });
    $("#l3step").onclick = () => { if (cur < order.length) { cur++; paint(); } };
    $("#l3play").onclick = () => {
      clearInterval(timer);
      if (cur >= order.length) cur = 0;
      timer = setInterval(() => { if (cur >= order.length) { clearInterval(timer); return; } cur++; paint(); }, 900);
    };
    order = buildOrder("pre"); paint();
  }

  function subHuff(box) {
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage" id="l3h"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>输入权值</h5><div class="field"><input type="text" id="l3w" value="5,6,8,9,12,15"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="l3build">构造哈夫曼树</button></div>'
      + '<div class="small muted" style="margin-top:8px">逗号分隔的整数（权值或频度）</div></div>'
      + '<div class="lab-panel"><h5>结果</h5><div id="l3res" class="small"></div></div></div></div>';

    function build(arr) {
      const list = arr.map((w, i) => ({ v: String(w), w: w, id: i, l: null, r: null }));
      const steps = [];
      while (list.length > 1) {
        list.sort((a, b) => a.w - b.w || a.id - b.id);
        const a = list.shift(), b = list.shift();
        steps.push("取两个最小：" + a.w + " + " + b.w + " = <b>" + (a.w + b.w) + "</b>");
        list.push({ v: String(a.w + b.w), w: a.w + b.w, id: 1000 + steps.length, l: a, r: b });
      }
      return { root: list[0], steps: steps };
    }
    function toNested(nd) { return { v: nd.v, l: nd.l ? toNested(nd.l) : null, r: nd.r ? toNested(nd.r) : null }; }

    $("#l3build").onclick = () => {
      const arr = $("#l3w").value.split(/[,，\s]+/).map(Number).filter(n => n > 0);
      if (arr.length < 2) { alert("至少两个权值"); return; }
      const { root, steps } = build(arr.slice());
      const stage = $("#l3h"); stage.innerHTML = "";
      // 计算 WPL 与编码
      const codes = {}; let wpl = 0;
      (function w(nd, code, d) {
        if (!nd.l && !nd.r) { codes[nd.v] = code || "0"; wpl += nd.w * d; return; }
        if (nd.l) w(nd.l, code + "0", d + 1);
        if (nd.r) w(nd.r, code + "1", d + 1);
      })(root, "", 0);
      drawTree(stage, toNested(root), { edgeLabel: true, gap: 40 });
      const rows = Object.keys(codes).map(k => "<tr><td class=\"mono\">" + k + "</td><td class=\"mono\">" + codes[k] + "</td><td class=\"c\">" + codes[k].length + "</td></tr>").join("");
      $("#l3res").innerHTML = '<div style="max-height:190px;overflow:auto"><table class="tb" style="font-size:11.5px"><thead><tr><th>权值</th><th>编码</th><th class="c">码长</th></tr></thead><tbody>' + rows + "</tbody></table></div>"
        + '<div style="margin-top:8px;font-size:12px">WPL = <b style="color:var(--rose);font-size:14px">' + wpl + "</b></div>"
        + '<div class="small muted" style="margin-top:6px">验算：WPL 应等于所有<b>非叶结点</b>权值之和。</div>'
        + '<div style="margin-top:10px;font-size:11.5px;line-height:1.9;color:var(--ink3)"><b>合并过程</b><br>' + steps.join("<br>") + "</div>";
    };
    $("#l3build").click();
  }

  function subRestore(box) {
    box.innerHTML = '<div class="lab-grid"><div class="lab-stage" id="l3r"></div><div class="lab-side">'
      + '<div class="lab-panel"><h5>输入两个序列</h5>'
      + '<div class="field"><input type="text" id="l3pre" value="ABDFCEGH" placeholder="先序"></div>'
      + '<div class="field"><input type="text" id="l3in" value="BFDAGEHC" placeholder="中序"></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="l3go">还原</button></div>'
      + '<div class="small muted" style="margin-top:8px">这是 2018-19 真题原题的两个序列。</div></div>'
      + '<div class="lab-panel"><h5>SOP</h5><div class="small" style="color:var(--ink3);line-height:1.8">'
      + '① 先序第一个 = 根<br>② 在中序里找到根，左边是左子树、右边是右子树<br>③ 对左右子树重复①②</div></div></div></div>';

    $("#l3go").onclick = () => {
      const pre = $("#l3pre").value.replace(/\s/g, "").split("");
      const ino = $("#l3in").value.replace(/\s/g, "").split("");
      if (pre.length !== ino.length) { alert("两个序列长度必须相同"); return; }
      let failed = false;
      function rb(ps, pe, is, ie) {
        if (ps > pe) return null;
        const root = pre[ps];
        const k = ino.indexOf(root, is);
        if (k < 0 || k > ie) { failed = true; return { v: root }; }
        const leftLen = k - is;
        return {
          v: root,
          l: rb(ps + 1, ps + leftLen, is, k - 1),
          r: rb(ps + leftLen + 1, pe, k + 1, ie)
        };
      }
      const tree = rb(0, pre.length - 1, 0, ino.length - 1);
      const stage = $("#l3r"); stage.innerHTML = "";
      if (failed) { stage.innerHTML = '<div class="step-desc" style="color:#be123c">两个序列不匹配（同一字符位置矛盾），无法还原。</div>'; return; }
      drawTree(stage, tree, { gap: 44 });
      const post = [];
      (function w(n) { if (!n) return; w(n.l); w(n.r); post.push(n.v); })(tree);
      const d = document.createElement("div");
      d.className = "step-desc"; d.style.marginTop = "10px";
      d.innerHTML = "还原完成。后序序列 = <b>" + post.join("") + "</b>（可用它反查：后序末尾应等于先序第一个 = " + pre[0] + "）";
      stage.appendChild(d);
    };
    $("#l3go").click();
  }

  /* ============================================================
     实验室 4：排序步进
     ============================================================ */
  function bars(host, arr, hl, sortedFrom, desc) {
    const max = Math.max.apply(null, arr.concat([1]));
    const W = Math.max(560, arr.length * 54), H = 210;
    const s = svg(W, H);
    const bw = Math.min(46, (W - 48) / arr.length - 10);
    arr.forEach((v, i) => {
      const h = Math.max(10, v / max * 130);
      const x = 24 + i * (bw + 10);
      const y = 160 - h;
      const isHl = hl && hl.indexOf(i) >= 0;
      const isSorted = sortedFrom != null && (sortedFrom === "end" ? i >= arr.length - (sortedFrom.n || 0) : i < sortedFrom);
      s.appendChild(S("rect", { x: x, y: y, width: bw, height: h, rx: 5, fill: isHl ? "rgba(245,158,11,.75)" : isSorted ? "rgba(16,185,129,.55)" : "rgba(108,92,231,.45)", stroke: isHl ? "#F59E0B" : "transparent", "stroke-width": 1.5 }));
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
      + '<option value="heap">堆排序</option></select></div>'
      + '<div class="lab-btns"><button class="btn pri sm" id="l4run">生成步骤</button></div></div>'
      + '<div class="lab-panel"><h5>播放</h5><div class="lab-btns">'
      + '<button class="btn sm" id="l4prev">‹ 上一步</button><button class="btn pri sm" id="l4next">下一步 ›</button>'
      + '<button class="btn sm" id="l4play">▶ 自动</button></div>'
      + '<div class="small muted" style="margin-top:8px" id="l4cnt">0 / 0</div></div></div></div><div id="l4t"></div>';

    let steps = [], idx = 0;

    function rec(list, arr, desc, hl, sortedFrom) { list.push({ arr: arr.slice(), desc: desc, hl: hl || [], sortedFrom: sortedFrom }); }

    function insertion(a) {
      const L = [], n = a.length;
      rec(L, a, "初始序列。直接插入：把 a[1] 起每个元素插入前面已排好的部分。", [], 1);
      for (let i = 1; i < n; i++) {
        const key = a[i]; let j = i - 1;
        rec(L, a, "第 " + i + " 趟：取出 <b>" + key + "</b>，与前面的有序区比较。", [i], i);
        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; rec(L, a, "　" + a[j + 2] + " &gt; " + key + "，后移一位。", [j + 1], i); }
        a[j + 1] = key;
        rec(L, a, "把 <b>" + key + "</b> 放到位置 " + (j + 1) + "，前 " + (i + 1) + " 个元素有序。", [j + 1], i + 1);
      }
      rec(L, a, "排序完成。", [], a.length);
      return L;
    }
    function bubble(a) {
      const L = [], n = a.length;
      rec(L, a, "初始序列。冒泡：每趟把最大的“沉”到末尾。", [], 0);
      for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
          if (a[j] > a[j + 1]) {
            const t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; swapped = true;
            rec(L, a, "第 " + (i + 1) + " 趟：a[" + j + "]=" + a[j + 1] + " &gt; a[" + (j + 1) + "]=" + a[j] + " → 交换。", [j, j + 1], "end");
          } else rec(L, a, "第 " + (i + 1) + " 趟：a[" + j + "]=" + a[j] + " ≤ a[" + (j + 1) + "]=" + a[j + 1] + "，不动。", [j, j + 1], "end");
        }
        rec(L, a, "第 " + (i + 1) + " 趟结束：<b>" + a[n - 1 - i] + "</b> 已到位。", [], "end");
        if (!swapped) { rec(L, a, "本趟无交换 → 已有序，提前结束。", [], a.length); break; }
      }
      rec(L, a, "排序完成。", [], a.length);
      return L;
    }
    function selection(a) {
      const L = [], n = a.length;
      rec(L, a, "初始序列。简单选择：每趟选出最小值放到前面。", [], 0);
      for (let i = 0; i < n - 1; i++) {
        let min = i;
        for (let j = i + 1; j < n; j++) { if (a[j] < a[min]) min = j; }
        rec(L, a, "第 " + (i + 1) + " 趟：在 [" + i + ".." + (n - 1) + "] 中最小的是 <b>" + a[min] + "</b>（下标 " + min + "）。", [i, min], i);
        if (min !== i) { const t = a[i]; a[i] = a[min]; a[min] = t; }
        rec(L, a, "交换后：<b>" + a[i] + "</b> 到位，有序区长度 " + (i + 1) + "。", [i], i + 1);
      }
      rec(L, a, "排序完成。", [], a.length);
      return L;
    }
    function quick(a) {
      const L = [];
      rec(L, a, "初始序列。快速排序：每次以区间第一个元素为枢轴 pivot，一次划分后 pivot 归位。", [], 0);
      (function qs(low, high) {
        if (low >= high) return;
        const pivot = a[low]; let i = low, j = high;
        rec(L, a, "划分区间 [" + low + ".." + high + "]：pivot = <b>" + pivot + "</b>（取 a[" + low + "]）。", [low], 0);
        while (i < j) {
          while (i < j && a[j] >= pivot) j--;
          if (i < j) { a[i] = a[j]; rec(L, a, "右指针 j 找到比 pivot 小的 " + a[i] + "，填到左坑 a[" + i + "]。", [i], 0); }
          while (i < j && a[i] <= pivot) i++;
          if (i < j) { a[j] = a[i]; rec(L, a, "左指针 i 找到比 pivot 大的 " + a[j] + "，填到右坑 a[" + j + "]。", [j], 0); }
        }
        a[i] = pivot;
        rec(L, a, "pivot <b>" + pivot + "</b> 归位到下标 " + i + "：左边全 ≤ 它，右边全 ≥ 它。", [i], 0);
        qs(low, i - 1); qs(i + 1, high);
      })(0, a.length - 1);
      rec(L, a, "排序完成。", [], a.length);
      return L;
    }
    function heapSort(a) {
      const L = []; const n = a.length;
      const arr1 = [null].concat(a.slice());  // 1-based
      rec(L, a, "初始序列。堆排序分两步：① 建大根堆 ② 反复「堆顶↔末尾」并调整。", [], 0);
      function sift(k, m) {
        let i = k, j = 2 * i, t = arr1[i];
        while (j <= m) {
          if (j < m && arr1[j] < arr1[j + 1]) j++;
          if (t >= arr1[j]) break;
          arr1[i] = arr1[j]; i = j; j = 2 * i;
          for (let x = 1; x <= n; x++) a[x - 1] = arr1[x];
          rec(L, a, "　筛选：孩子 " + arr1[i] + " 比父大 → 孩子上移。", [i - 1], 0);
        }
        arr1[i] = t;
        for (let x = 1; x <= n; x++) a[x - 1] = arr1[x];
      }
      for (let k = Math.floor(n / 2); k >= 1; k--) { sift(k, n); }
      for (let x = 1; x <= n; x++) a[x - 1] = arr1[x];
      rec(L, a, "初建堆完成（从 ⌊n/2⌋=" + Math.floor(n / 2) + " 号结点开始向前筛选）：这是<b>大根堆</b>，堆顶 " + a[0] + " 最大。", [], 0);
      for (let i = n; i > 1; i--) {
        const t = arr1[1]; arr1[1] = arr1[i]; arr1[i] = t;
        for (let x = 1; x <= n; x++) a[x - 1] = arr1[x];
        rec(L, a, "第 " + (n - i + 1) + " 趟：堆顶 <b>" + t + "</b> 与末尾交换 → 到位；堆规模减为 " + (i - 1) + "。", [0, i - 1], "end");
        sift(1, i - 1);
        for (let x = 1; x <= n; x++) a[x - 1] = arr1[x];
      }
      rec(L, a, "排序完成。", [], a.length);
      return L;
    }

    function run() {
      const arr = $("#l4arr").value.split(/[,，\s]+/).map(Number).filter(n => !isNaN(n));
      if (arr.length < 2) { alert("至少两个数字"); return; }
      const alg = $("#l4alg").value;
      steps = ({ ins: insertion, bub: bubble, sel: selection, quick: quick, heap: heapSort })[alg](arr.slice());
      idx = 0; paint();
    }
    function paint() {
      if (!steps.length) return;
      const st = steps[idx];
      bars($("#l4s"), st.arr, st.hl, st.sortedFrom, st.desc);
      $("#l4cnt").textContent = (idx + 1) + " / " + steps.length;
      // 趟次表
      const passes = steps.filter(s => /趟结束|到位|归位|初建堆|排序完成/.test(s.desc));
      let h = '<div class="tb-wrap" style="margin-top:12px"><table class="tb"><thead><tr><th style="width:70px">趟次</th><th>数组状态</th></tr></thead><tbody>';
      h += "<tr><td>初始</td><td class='mono'>" + steps[0].arr.join("  ") + "</td></tr>";
      let c = 0;
      passes.forEach(s => { if (c++ < 6) h += "<tr><td>第 " + c + " 趟</td><td class='mono'>" + s.arr.join("  ") + "</td></tr>"; });
      h += "</tbody></table></div>";
      h += '<div class="small muted" style="margin-top:8px">提示：期末大题常问「第 1 趟后的结果」，看上面表格第 1 行即可对答案。</div>';
      $("#l4t").innerHTML = h;
    }
    $("#l4run").onclick = run;
    $("#l4next").onclick = () => { if (idx < steps.length - 1) { idx++; paint(); } };
    $("#l4prev").onclick = () => { if (idx > 0) { idx--; paint(); } };
    $("#l4play").onclick = () => { if (idx >= steps.length - 1) idx = 0; const t = setInterval(() => { if (idx >= steps.length - 1) { clearInterval(t); return; } idx++; paint(); }, 700); };
    run();
  }

  /* ============================================================
     入口
     ============================================================ */
  window.Lab = {
    render(kind, host) {
      try {
        ({ list: renderList, linear: renderLinear, tree: renderTree, sort: renderSort })[kind](host);
      } catch (e) {
        host.innerHTML = '<div class="placeholder">实验室加载出错：' + esc(e.message) + "</div>";
        console.error(e);
      }
    }
  };
})();
