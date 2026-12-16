/* ============================================================
   assets/labs.js — 4 个交互可视化实验室
   导出 window.LINALG_LABS = { list, mount(labId, containerEl, renderMathFn) }
   1) rref  初等行变换逐步消元器（精确有理数 Frac）
   2) det   行列式展开与“找 1 造 0”高亮器
   3) eigen 特征值与 2D 几何拉伸实验室
   4) quad  三元二次型“五步正交变换”交互流水线
   ============================================================ */
(function (global) {
  'use strict';

  /* ============================================================
     0. 基础工具与精确有理数 Frac
     ============================================================ */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = a % b; a = b; b = t; }
    return a || 1;
  }
  function isNum(x) { return typeof x === 'number' && isFinite(x); }
  function fmt(n, digits) {
    if (!isNum(n)) return String(n);
    if (Math.abs(n) < 1e-10) return '0';
    var d = digits == null ? 2 : digits;
    var s = Number(n.toFixed(d)).toString();
    return s.replace('-', '−');
  }
  var SUB = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  function sub(n) { return String(n).split('').map(function (c) { return SUB[+c] || c; }).join(''); }
  function fracStr(f) { return f.toString().replace('-', '−'); }
  function reduceMotion() {
    try { return global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  /* ---- 精确有理数：自动约分、分母恒正、零误差 ---- */
  function Frac(n, d) {
    if (!(this instanceof Frac)) return new Frac(n, d);
    if (d === undefined || d === null) d = 1;
    n = Number(n); d = Number(d);
    if (!isFinite(n) || !isFinite(d) || d === 0) { this.n = 0; this.d = 1; return; }
    n = Math.round(n); d = Math.round(d);
    if (n === 0) { this.n = 0; this.d = 1; return; }
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d);
    this.n = n / g; this.d = d / g;
  }
  Frac.zero = function () { return new Frac(0, 1); };
  Frac.one = function () { return new Frac(1, 1); };
  Frac.prototype.clone = function () { return new Frac(this.n, this.d); };
  Frac.prototype.isZero = function () { return this.n === 0; };
  Frac.prototype.isOne = function () { return this.n === 1 && this.d === 1; };
  Frac.prototype.isInt = function () { return this.d === 1; };
  Frac.prototype.eq = function (o) { o = toFrac(o); return this.n === o.n && this.d === o.d; };
  Frac.prototype.neg = function () { return new Frac(-this.n, this.d); };
  Frac.prototype.add = function (o) { o = toFrac(o); return new Frac(this.n * o.d + o.n * this.d, this.d * o.d); };
  Frac.prototype.sub = function (o) { o = toFrac(o); return new Frac(this.n * o.d - o.n * this.d, this.d * o.d); };
  Frac.prototype.mul = function (o) { o = toFrac(o); return new Frac(this.n * o.n, this.d * o.d); };
  Frac.prototype.div = function (o) {
    o = toFrac(o);
    if (o.n === 0) return new Frac(0, 1);
    return new Frac(this.n * o.d, this.d * o.n);
  };
  Frac.prototype.inv = function () { return this.n === 0 ? new Frac(0, 1) : new Frac(this.d, this.n); };
  Frac.prototype.value = function () { return this.n / this.d; };
  Frac.prototype.toString = function () { return this.d === 1 ? String(this.n) : (this.n + '/' + this.d); };
  Frac.prototype.toLatex = function () {
    if (this.d === 1) return String(this.n);
    if (this.n < 0) return '-\\frac{' + (-this.n) + '}{' + this.d + '}';
    return '\\frac{' + this.n + '}{' + this.d + '}';
  };
  Frac.prototype.abs = function () { return new Frac(Math.abs(this.n), this.d); };

  function parseFrac(str) {
    if (str instanceof Frac) return str;
    if (typeof str === 'number') {
      if (!isFinite(str)) return null;
      if (Number.isInteger(str)) return new Frac(str, 1);
      return parseFrac(String(str));
    }
    if (str == null) return null;
    var s = String(str).trim().replace(/\s+/g, '').replace(/−/g, '-');
    if (!s) return null;
    var m;
    if ((m = /^([+-]?\d+)\/([+-]?\d+)$/.exec(s))) {
      var den = parseInt(m[2], 10);
      if (den === 0) return null;
      return new Frac(parseInt(m[1], 10), den);
    }
    if ((m = /^([+-]?)(\d*)(?:\.(\d+))?$/.exec(s)) && (m[2] || m[3])) {
      var sign = m[1] === '-' ? -1 : 1;
      var ip = m[2] ? parseInt(m[2], 10) : 0;
      var fp = m[3] || '';
      var den2 = Math.pow(10, fp.length);
      var num = ip * den2 + (fp ? parseInt(fp, 10) : 0);
      return new Frac(sign * num, den2);
    }
    return null;
  }
  function toFrac(x) {
    if (x instanceof Frac) return x;
    var f = parseFrac(x);
    return f || new Frac(0, 1);
  }
  Frac.parse = parseFrac;

  /* ---- 矩阵工具（Frac 矩阵） ---- */
  function toFracMat(A) { return A.map(function (row) { return row.map(function (v) { return toFrac(v); }); }); }
  function matClone(M) { return M.map(function (row) { return row.map(function (f) { return f.clone(); }); }); }
  function matSize(M) { return { m: M.length, n: M.length ? M[0].length : 0 }; }
  function swapRows(M, i, j) { var t = M[i]; M[i] = M[j]; M[j] = t; }
  function scaleRow(M, i, k) { M[i] = M[i].map(function (v) { return v.mul(k); }); }
  function addRow(M, dst, src, k) { M[dst] = M[dst].map(function (v, c) { return v.add(M[src][c].mul(k)); }); }

  function detFrac(M) {
    var n = M.length;
    if (n === 0) return new Frac(1, 1);
    if (n === 1) return M[0][0].clone();
    if (n === 2) return M[0][0].mul(M[1][1]).sub(M[0][1].mul(M[1][0]));
    var sum = new Frac(0, 1);
    for (var j = 0; j < n; j++) {
      if (M[0][j].isZero()) continue;
      var minor = [];
      for (var r = 1; r < n; r++) {
        var row = [];
        for (var c = 0; c < n; c++) if (c !== j) row.push(M[r][c].clone());
        minor.push(row);
      }
      var term = M[0][j].mul(detFrac(minor));
      sum = (j % 2 === 0) ? sum.add(term) : sum.sub(term);
    }
    return sum;
  }
  function minorMat(M, ri, ci) {
    var out = [];
    for (var r = 0; r < M.length; r++) {
      if (r === ri) continue;
      var row = [];
      for (var c = 0; c < M[r].length; c++) if (c !== ci) row.push(M[r][c].clone());
      out.push(row);
    }
    return out;
  }
  function subMatCols(M, c0, c1) {
    return M.map(function (row) { return row.slice(c0, c1).map(function (f) { return f.clone(); }); });
  }
  /* 高斯-若尔当消元（不修改原矩阵），返回 RREF 与主元列表 */
  function rrefOf(M) {
    var R = matClone(M);
    var m = R.length, n = m ? R[0].length : 0;
    var pivots = [];
    var row = 0;
    for (var col = 0; col < n && row < m; col++) {
      var sel = -1;
      for (var r = row; r < m; r++) if (!R[r][col].isZero()) { sel = r; break; }
      if (sel < 0) continue;
      if (sel !== row) swapRows(R, row, sel);
      var piv = R[row][col].clone();
      if (!piv.isOne()) scaleRow(R, row, piv.inv());
      for (var r2 = 0; r2 < m; r2++) {
        if (r2 !== row && !R[r2][col].isZero()) addRow(R, r2, row, R[r2][col].neg());
      }
      pivots.push({ r: row, c: col });
      row++;
    }
    return { R: R, pivots: pivots, rank: pivots.length };
  }
  function rankOf(M) { return rrefOf(M).rank; }

  /* ============================================================
     1. 初等行变换逐步消元器（rref）
     ============================================================ */
  var RREF_PRESETS = [
    {
      id: 'diff', label: '23-24 等差求秩', sub: '4×4 · 母题 3.5', kind: 'rank', augCol: 0,
      M: [[1, 2, 3, 4], [2, 3, 4, 5], [3, 4, 5, 6], [4, 5, 6, 7]],
      note: '23-24 期末一.4：等差型 4 阶方阵（第 i 行第 j 列为 i+j−1）。从下往上逐行相减，再消去相同行——看看秩最后等于几？（预期 R(A)=2）'
    },
    {
      id: 'inv', label: '18-19 3 阶 (A|E) 求逆', sub: '3×6 增广阵 · 四.2', kind: 'inverse', augCol: 3,
      M: [[2, 2, 2, 1, 0, 0], [2, 2, -2, 0, 1, 0], [2, -2, 2, 0, 0, 1]],
      note: '18-19 A 卷四.2：对 (A|E) 只做初等行变换（严禁列变换），左半化为 E 时右半即 A⁻¹。提示：先三行各乘 1/2，再两两相减可秒杀！'
    },
    {
      id: 'param', label: '23-24 含参增广阵', sub: '4×5 · 临界 p=−2, t=1', kind: 'system', augCol: 4,
      M: [[1, 1, 2, 3, 1], [1, 3, 6, 1, 3], [3, -1, -2, 15, 3], [1, -5, -10, 12, 1]],
      note: '取自练习题四.2 含参矩阵，此处取临界值 p=−2、t=1 体验消元：第 4 行会被消成全 0 → R(A)=3。若 p≠−2 或 t≠1，一般 R(A)=4。含参讨论套路见第 4 章。'
    },
    {
      id: 'vec', label: '极大无关组列拼', sub: '3×4 · 母题 4.3', kind: 'vector', augCol: 0,
      M: [[1, 1, 1, 1], [1, 1, 0, 2], [1, 0, 0, -3]],
      note: '试卷 1-A / 18-19 A 卷四.3：α₁=(1,1,1)ᵀ，α₂=(1,1,0)ᵀ，α₃=(1,0,0)ᵀ，α₄=(1,2,−3)ᵀ。按列拼矩阵、只做行变换：主元列对应极大无关组，非主元列直接读表出系数！'
    }
  ];

  /* 计算“自动下一步”的初等行变换；已是行最简形时返回 null
     采用标准 Gauss-Jordan 顺序：按列从左到右找主元，保证主元严格呈阶梯排列 */
  function findPivotCol(M, r) {
    var m = M.length, n = m ? M[0].length : 0;
    for (var c = 0; c < n; c++) {
      for (var k = r; k < m; k++) if (!M[k][c].isZero()) return c;
    }
    return -1;
  }
  function firstLowerWithOne(M, r, c) {
    for (var k = r + 1; k < M.length; k++) if (M[k][c].isOne()) return k;
    return -1;
  }
  function firstLowerNonzero(M, r, c) {
    for (var k = r + 1; k < M.length; k++) if (!M[k][c].isZero()) return k;
    return -1;
  }
  function nextRrefOp(M) {
    var m = M.length;
    for (var r = 0; r < m; r++) {
      var c = findPivotCol(M, r);
      if (c < 0) break; /* 剩余行全为 0，已是最简形 */
      /* 1) 当前主元位置为 0，或不是 1 但下方有现成的 1：换行（优先把 1 换上来） */
      if (M[r][c].isZero()) {
        var k1 = firstLowerWithOne(M, r, c);
        if (k1 < 0) k1 = firstLowerNonzero(M, r, c);
        if (k1 >= 0) {
          return { type: 'swap', i: r, j: k1, desc: 'r' + sub(r + 1) + ' ↔ r' + sub(k1 + 1) + '（把第 ' + (c + 1) + ' 列的非零元换到主元位）' };
        }
      } else if (!M[r][c].isOne()) {
        var kOne = firstLowerWithOne(M, r, c);
        if (kOne >= 0) {
          return { type: 'swap', i: r, j: kOne, desc: 'r' + sub(r + 1) + ' ↔ r' + sub(kOne + 1) + '（换入 1 作主元，避免分数）' };
        }
      }
      /* 2) 主元不是 1：先逐行消去下方同列非零元（暂不改变主元行），最后再化主元为 1 */
      if (!M[r][c].isOne()) {
        var kBelow = firstLowerNonzero(M, r, c);
        if (kBelow >= 0) {
          var factor = M[kBelow][c].div(M[r][c]);
          return { type: 'add', i: kBelow, src: r, k: factor.neg(),
            desc: 'r' + sub(kBelow + 1) + ' ← r' + sub(kBelow + 1) + ' + (' + fracStr(factor.neg()) + ')·r' + sub(r + 1) };
        }
        var kInv = M[r][c].inv();
        return { type: 'scale', i: r, k: kInv, desc: 'r' + sub(r + 1) + ' ← (' + fracStr(kInv) + ')·r' + sub(r + 1) + '（化主元为 1）' };
      }
      /* 3) 主元已是 1：先清下方，再清上方 */
      var below = firstLowerNonzero(M, r, c);
      if (below >= 0) {
        var f2 = M[below][c];
        return { type: 'add', i: below, src: r, k: f2.neg(),
          desc: 'r' + sub(below + 1) + ' ← r' + sub(below + 1) + ' + (' + fracStr(f2.neg()) + ')·r' + sub(r + 1) };
      }
      var above = -1;
      for (var k2 = 0; k2 < r; k2++) { if (!M[k2][c].isZero()) { above = k2; break; } }
      if (above >= 0) {
        var f3 = M[above][c];
        return { type: 'add', i: above, src: r, k: f3.neg(),
          desc: 'r' + sub(above + 1) + ' ← r' + sub(above + 1) + ' + (' + fracStr(f3.neg()) + ')·r' + sub(r + 1) };
      }
    }
    return null;
  }
  function applyFracOp(M, op) {
    var N = matClone(M);
    if (op.type === 'swap') swapRows(N, op.i, op.j);
    else if (op.type === 'scale') scaleRow(N, op.i, op.k);
    else if (op.type === 'add') addRow(N, op.i, op.src, op.k);
    return N;
  }

  function mountRref(container, rmath) {
    var state = {
      presetId: RREF_PRESETS[0].id,
      kind: RREF_PRESETS[0].kind,
      augCol: RREF_PRESETS[0].augCol,
      note: RREF_PRESETS[0].note,
      M: toFracMat(RREF_PRESETS[0].M),
      history: ['初始矩阵：' + RREF_PRESETS[0].label],
      snaps: [],
      op: 'add',
      rowI: 1, rowJ: 2, kVal: '1',
      editRows: 4, editCols: 4,
      editVals: RREF_PRESETS[0].M.map(function (r) { return r.map(String); }),
      msg: '', msgType: '',
      running: false, runId: 0,
      editOpen: false,
      lastPivot: null, lastOpAt: 0
    };

    function setMsg(text, type) { state.msg = text || ''; state.msgType = type || ''; }

    function loadPreset(id) {
      state.runId++;
      state.running = false;
      var p = RREF_PRESETS.filter(function (x) { return x.id === id; })[0] || RREF_PRESETS[0];
      state.presetId = p.id;
      state.kind = p.kind;
      state.augCol = p.augCol;
      state.note = p.note;
      state.M = toFracMat(p.M);
      state.history = ['初始矩阵：' + p.label];
      state.snaps = [];
      state.rowI = 1; state.rowJ = 2; state.rowI = Math.min(state.rowI, p.M.length); state.rowJ = Math.min(state.rowJ, p.M.length);
      if (p.M.length >= 2) { state.rowI = 1; state.rowJ = 2; } else { state.rowI = 1; state.rowJ = 1; }
      state.editRows = p.M.length; state.editCols = p.M[0].length;
      state.editVals = p.M.map(function (r) { return r.map(String); });
      state.lastPivot = null;
      setMsg('', '');
      render();
    }
    function loadCustomMatrix(M, desc) {
      state.runId++;
      state.running = false;
      state.presetId = 'custom';
      state.kind = 'rank';
      state.augCol = 0;
      state.note = '自由编辑矩阵：只做初等行变换化行最简形，观察主元（金色）与秩 R(A)。';
      state.M = matClone(M);
      state.history = ['初始矩阵：' + desc];
      state.snaps = [];
      state.lastPivot = null;
      state.editRows = M.length; state.editCols = M[0].length;
      state.editVals = M.map(function (r) { return r.map(fracStr); });
      setMsg('已载入自定义矩阵（' + M.length + '×' + M[0].length + '）', 'ok');
    }
    function commitOp(op) {
      state.snaps.push({ M: matClone(state.M), history: state.history.slice() });
      if (state.snaps.length > 80) state.snaps.shift();
      state.M = applyFracOp(state.M, op);
      state.history.push(op.desc);
      state.lastOpAt = Date.now();
      var rref = rrefOf(state.M);
      state.lastPivot = rref.pivots.length ? rref.pivots[rref.pivots.length - 1] : null;
    }
    function undo() {
      state.runId++;
      state.running = false;
      if (!state.snaps.length) { setMsg('已经在初始矩阵，无法继续撤销', ''); render(); return; }
      var s = state.snaps.pop();
      state.M = s.M; state.history = s.history; state.lastPivot = null;
      setMsg('已撤销上一步变换', '');
      render();
    }
    function autoNext() {
      if (state.running) return;
      var op = nextRrefOp(state.M);
      if (!op) { setMsg('已经是行最简形（RREF），无需继续消元 🎉', 'ok'); render(); return; }
      commitOp(op);
      setMsg('自动执行：' + op.desc, 'ok');
      render();
    }
    function runAll() {
      if (state.running) return;
      var first = nextRrefOp(state.M);
      if (!first) { setMsg('已经是行最简形（RREF），无需继续消元 🎉', 'ok'); render(); return; }
      state.running = true;
      state.runId++;
      var myId = state.runId;
      setMsg('一键行最简进行中…', 'ok');
      render();
      var delay = reduceMotion() ? 0 : 60;
      function step() {
        if (myId !== state.runId || !container.isConnected) { state.running = false; return; }
        var op = nextRrefOp(state.M);
        if (!op) {
          state.running = false;
          setMsg('已化为行最简形，主元已用金色高亮 ✓', 'ok');
          render();
          return;
        }
        commitOp(op);
        render();
        setTimeout(step, delay);
      }
      setTimeout(step, delay);
    }

    function manualOp() {
      if (state.running) return;
      var m = state.M.length;
      var i = Math.max(0, Math.min(m - 1, Number(state.rowI) - 1));
      var j = Math.max(0, Math.min(m - 1, Number(state.rowJ) - 1));
      var op = null;
      if (state.op === 'swap') {
        if (i === j) { setMsg('换法变换需要选两行不同的行（i ≠ j）', 'err'); render(); return; }
        op = { type: 'swap', i: i, j: j, desc: 'r' + sub(i + 1) + ' ↔ r' + sub(j + 1) + '（手动换法）' };
      } else if (state.op === 'scale') {
        var k = parseFrac(state.kVal);
        if (k === null) { setMsg('倍数 k 格式无效，请输入整数、分数（如 1/2）或小数', 'err'); render(); return; }
        if (k.isZero()) { setMsg('倍法变换要求 k ≠ 0（不能把一整行乘成 0）', 'err'); render(); return; }
        if (k.isOne()) { setMsg('k = 1 是恒等变换，无需操作', ''); render(); return; }
        op = { type: 'scale', i: i, k: k, desc: 'r' + sub(i + 1) + ' ← (' + fracStr(k) + ')·r' + sub(i + 1) + '（手动倍法）' };
      } else {
        var k2 = parseFrac(state.kVal);
        if (k2 === null) { setMsg('倍数 k 格式无效，请输入整数、分数（如 -2 或 1/3）', 'err'); render(); return; }
        if (i === j) { setMsg('消法变换中目标行与来源行不能相同', 'err'); render(); return; }
        if (k2.isZero()) { setMsg('k = 0 时相当于没做变换，请填非零倍数', ''); render(); return; }
        op = { type: 'add', i: i, src: j, k: k2,
          desc: 'r' + sub(i + 1) + ' ← r' + sub(i + 1) + ' + (' + fracStr(k2) + ')·r' + sub(j + 1) + '（手动消法）' };
      }
      commitOp(op);
      setMsg('已执行：' + op.desc, 'ok');
      render();
    }

    function annotationHTML(R0) {
      var rr = rrefOf(state.M);
      if (nextRrefOp(state.M) !== null) return '';
      var html = '';
      var m = state.M.length, n = state.M[0].length;
      if (state.kind === 'inverse' && state.augCol > 0 && n >= state.augCol * 2) {
        var left = subMatCols(rr.R, 0, state.augCol);
        var ok = true;
        for (var r = 0; r < left.length; r++) for (var c = 0; c < left[r].length; c++) {
          var expect = r === c ? 1 : 0;
          if (!left[r][c].eq(expect)) ok = false;
        }
        if (ok) {
          var invRows = [];
          for (var i2 = 0; i2 < state.augCol; i2++) {
            invRows.push(rr.R[i2].slice(state.augCol, state.augCol * 2).map(fracStr).join('&nbsp;&nbsp;'));
          }
          html = '<div class="annotation-box"><b>✓ 求逆完成！</b> 左半已化为 E，右半即 A⁻¹：<br><span class="ann-matrix">' +
            invRows.map(function (row) { return '[' + row + ']'; }).join('<br>') + '</span></div>';
        }
      } else if (state.kind === 'vector' && rr.rank > 0) {
        var pcols = rr.pivots.map(function (p) { return p.c; });
        var group = pcols.map(function (c) { return 'α' + sub(c + 1); }).join('，');
        var exprs = [];
        var pset = {};
        pcols.forEach(function (c) { pset[c] = true; });
        for (var col = 0; col < n; col++) {
          if (pset[col]) continue;
          var parts = [];
          for (var pr = 0; pr < rr.pivots.length; pr++) {
            var coef = rr.R[pr][col];
            if (coef.isZero()) continue;
            var sign = coef.n < 0 ? ' − ' : (parts.length ? ' + ' : '');
            var ab = coef.abs();
            var coefText = ab.isOne() ? '' : fracStr(ab);
            parts.push(sign + coefText + 'α' + sub(pcols[pr] + 1));
          }
          exprs.push('α' + sub(col + 1) + ' = ' + (parts.join('') || '0'));
        }
        html = '<div class="annotation-box"><b>✓ 行最简形已达成！</b> 主元在第 ' + pcols.map(function (c) { return c + 1; }).join('、') +
          ' 列 → 极大线性无关组为 <b>' + group + '</b>。' +
          (exprs.length ? '<br>其余向量表出：<b>' + exprs.join('；') + '</b>' : '') +
          '<br>（系数直接读自行最简形对应列；千万不要做列变换！）</div>';
      } else if (state.kind === 'system' && state.augCol > 0) {
        var rA = rankOf(subMatCols(state.M, 0, state.augCol));
        var rAb = rankOf(state.M);
        var nv = state.augCol;
        var verdict, cls = 'ok';
        if (rA < rAb) { verdict = 'R(A) < R(A|b)：方程组无解'; cls = 'err'; }
        else if (rA === rAb && rA === nv) verdict = 'R(A) = R(A|b) = ' + nv + '：有唯一解';
        else { verdict = 'R(A) = R(A|b) = ' + rA + ' < ' + nv + '：有无穷多解（自由变量 ' + (nv - rA) + ' 个）'; }
        html = '<div class="annotation-box"><b>✓ 行最简形已达成！</b> 判别：<b>' + verdict + '</b>。</div>';
      } else if (state.kind === 'rank') {
        html = '<div class="annotation-box"><b>✓ 行最简形已达成！</b> 非零行共 ' + rr.rank + ' 行 → <b>R(A) = ' + rr.rank + '</b>。</div>';
      } else {
        html = '<div class="annotation-box"><b>✓ 行最简形已达成！</b> R(A) = ' + rr.rank + '。</div>';
      }
      return html;
    }

    function matrixTableHTML() {
      var M = state.M, m = M.length, n = M[0].length;
      var rr = rrefOf(M);
      var pivotCols = {};
      rr.pivots.forEach(function (p) { pivotCols[p.c] = true; });
      var html = '<div class="matrix-scroll"><table class="matrix-table" aria-label="当前矩阵">';
      for (var r = 0; r < m; r++) {
        var leadCol = -1;
        for (var c = 0; c < n; c++) { if (!M[r][c].isZero()) { leadCol = c; break; } }
        html += '<tr>';
        for (var c2 = 0; c2 < n; c2++) {
          var cls = ['mat-cell'];
          if (M[r][c2].isZero()) cls.push('zero');
          if (pivotCols[c2]) cls.push('pivot-col');
          if (leadCol === c2 && pivotCols[c2]) cls.push('pivot');
          var sep = state.augCol > 0 && c2 === state.augCol ? ' aug-sep' : '';
          html += '<td class="' + (sep ? 'aug-sep' : '') + '"><div class="' + cls.join(' ') + '" title="第 ' + (r + 1) + ' 行第 ' + (c2 + 1) + ' 列">' +
            esc(fracStr(M[r][c2])) + '</div></td>';
        }
        html += '</tr>';
      }
      html += '</table></div>';
      return html;
    }

    function editGridHTML() {
      var html = '<div class="edit-grid" aria-label="自定义矩阵输入">';
      for (var r = 0; r < state.editRows; r++) {
        html += '<div class="erow">';
        for (var c = 0; c < state.editCols; c++) {
          var v = (state.editVals[r] && state.editVals[r][c] !== undefined) ? state.editVals[r][c] : '0';
          html += '<input class="mat-in num" type="text" inputmode="decimal" data-edit-r="' + r + '" data-edit-c="' + c + '" value="' + esc(v) + '" aria-label="第 ' + (r + 1) + ' 行第 ' + (c + 1) + ' 列">';
        }
        html += '</div>';
      }
      html += '</div>';
      return html;
    }
    function resizeEdit(newRows, newCols) {
      var old = state.editVals, nr = [], nc = Math.min(6, Math.max(2, newCols));
      for (var r = 0; r < newRows; r++) {
        var row = [];
        for (var c = 0; c < nc; c++) row.push((old[r] && old[r][c] !== undefined) ? old[r][c] : '0');
        nr.push(row);
      }
      state.editRows = newRows; state.editCols = nc; state.editVals = nr;
    }

    function render() {
      var M = state.M, m = M.length, n = M[0].length;
      var rr = rrefOf(M);
      var rankAll = rr.rank;
      var rrefDone = nextRrefOp(M) === null;
      var rankA = state.augCol > 0 ? rankOf(subMatCols(M, 0, state.augCol)) : rankAll;
      var cols = '';
      for (var i = 1; i <= m; i++) cols += '<option value="' + i + '"' + (i === state.rowI ? ' selected' : '') + '>行 ' + i + '</option>';
      var colsJ = '';
      for (var j = 1; j <= m; j++) colsJ += '<option value="' + j + '"' + (j === state.rowJ ? ' selected' : '') + '>行 ' + j + '</option>';
      var op = state.op;
      var fields = '';
      if (op === 'swap') {
        fields = '<label class="lab-field"><span>行 i</span><select id="rrefRowI" aria-label="行 i">' + cols + '</select></label>' +
          '<label class="lab-field"><span>行 j</span><select id="rrefRowJ" aria-label="行 j">' + colsJ + '</select></label>';
      } else if (op === 'scale') {
        fields = '<label class="lab-field"><span>行 i</span><select id="rrefRowI" aria-label="行 i">' + cols + '</select></label>' +
          '<label class="lab-field k-field"><span>倍数 k（≠0）</span><input id="rrefK" type="text" inputmode="decimal" value="' + esc(state.kVal) + '" aria-label="倍数 k"></label>';
      } else {
        fields = '<label class="lab-field"><span>目标行 i</span><select id="rrefRowI" aria-label="目标行 i">' + cols + '</select></label>' +
          '<label class="lab-field"><span>来源行 j</span><select id="rrefRowJ" aria-label="来源行 j">' + colsJ + '</select></label>' +
          '<label class="lab-field k-field"><span>倍数 k</span><input id="rrefK" type="text" inputmode="decimal" value="' + esc(state.kVal) + '" aria-label="倍数 k"></label>';
      }
      var presetsHTML = RREF_PRESETS.map(function (p) {
        var act = state.presetId === p.id ? ' active' : '';
        return '<button type="button" class="preset-btn' + act + '" data-act="rref-preset" data-id="' + p.id + '">' + esc(p.label) + '<small>' + esc(p.sub) + '</small></button>';
      }).join('');

      var html = '' +
        '<div class="lab-note rich" id="rrefNote">' + state.note + '</div>' +
        '<div class="lab-presets" role="group" aria-label="预设矩阵">' + presetsHTML + '</div>' +
        '<div class="rref-layout">' +
          '<div class="rref-main">' +
            '<div class="matrix-panel">' +
              matrixTableHTML() +
              '<div class="rref-status">' +
                '<span class="rank-chip">R(A) = ' + rankA + '</span>' +
                (state.augCol > 0 ? '<span class="rank-chip' + (rankA < rankAll ? ' err' : '') + '">R(A|b) = ' + rankAll + '</span>' : '') +
                '<span class="rank-chip ' + (rrefDone ? 'ok' : 'gold') + '">' + (rrefDone ? '✓ 已是行最简形' : '主元已金色高亮') + '</span>' +
                '<span class="rank-chip">矩阵 ' + m + '×' + n + '</span>' +
              '</div>' +
              '<div class="op-hint">规则：只做初等行变换（换法 rᵢ↔rⱼ、倍法 k·rᵢ、消法 rᵢ+k·rⱼ），主元列整列带淡紫底。</div>' +
              '<div class="rref-ops">' +
                '<div class="lab-row">' +
                  '<label class="lab-field"><span>操作类型</span>' +
                    '<select id="rrefOp" aria-label="操作类型">' +
                      '<option value="swap"' + (op === 'swap' ? ' selected' : '') + '>换法：rᵢ ↔ rⱼ</option>' +
                      '<option value="scale"' + (op === 'scale' ? ' selected' : '') + '>倍法：k·rᵢ</option>' +
                      '<option value="add"' + (op === 'add' ? ' selected' : '') + '>消法：rᵢ + k·rⱼ</option>' +
                    '</select></label>' +
                  fields +
                  '<button type="button" class="btn primary small" data-act="rref-apply"' + (state.running ? ' disabled' : '') + '>执行变换</button>' +
                '</div>' +
                '<div class="op-hint">k 支持整数、分数或小数（如 -2、1/2、-0.5）；手动操作也会进入右侧历史流。</div>' +
                '<div class="lab-btn-row">' +
                  '<button type="button" class="btn soft small" data-act="rref-next"' + (state.running ? ' disabled' : '') + '>▶ 自动下一步</button>' +
                  '<button type="button" class="btn primary small" data-act="rref-all"' + (state.running ? ' disabled' : '') + '>' + (state.running ? '⏳ 消元中…' : '⚡ 一键行最简') + '</button>' +
                  '<button type="button" class="btn small" data-act="rref-undo"' + (state.snaps.length ? '' : ' disabled') + '>↩ 撤销</button>' +
                  '<button type="button" class="btn small" data-act="rref-reset">⟲ 重置本题</button>' +
                '</div>' +
                '<div class="lab-msg ' + esc(state.msgType) + '" id="rrefMsg" role="status">' + esc(state.msg) + '</div>' +
              '</div>' +
              annotationHTML(rr) +
              '<details class="rref-edit-box"' + (state.editOpen ? ' open' : '') + ' id="rrefEditBox">' +
                '<summary>✎ 自由编辑矩阵 / 自定义行列数</summary>' +
                '<div class="lab-row" style="margin-top:9px">' +
                  '<label class="lab-field"><span>行数</span><select id="rrefEditRows" aria-label="行数">' +
                    [2, 3, 4, 5, 6].map(function (k) { return '<option value="' + k + '"' + (k === state.editRows ? ' selected' : '') + '>' + k + '</option>'; }).join('') +
                  '</select></label>' +
                  '<label class="lab-field"><span>列数</span><select id="rrefEditCols" aria-label="列数">' +
                    [2, 3, 4, 5, 6].map(function (k) { return '<option value="' + k + '"' + (k === state.editCols ? ' selected' : '') + '>' + k + '</option>'; }).join('') +
                  '</select></label>' +
                  '<button type="button" class="btn small" data-act="rref-edit-resize">调整格子</button>' +
                  '<button type="button" class="btn small" data-act="rref-edit-sync">填入当前矩阵</button>' +
                  '<button type="button" class="btn primary small" data-act="rref-edit-apply">载入自定义矩阵</button>' +
                '</div>' +
                editGridHTML() +
                '<div class="op-hint">格子支持 整数 / 分数（3/2）/ 小数（-1.5）。</div>' +
              '</details>' +
            '</div>' +
          '</div>' +
          '<aside class="rref-history" aria-label="变换历史">' +
            '<div class="history-head"><span>📜 初等行变换历史流</span><span class="rank-chip">' + (state.history.length - 1) + ' 步</span></div>' +
            (state.history.length > 1
              ? '<ol class="history-list" id="rrefHistory">' + state.history.slice(1).map(function (d, idx) {
                  return '<li class="history-item"><span class="hi-idx">' + (idx + 1) + '</span><span class="hi-op">' + esc(d) + '</span></li>';
                }).join('') + '</ol>'
              : '<div class="history-empty">尚未做初等行变换。<br>试试点击「▶ 自动下一步」或「⚡ 一键行最简」，也可以手动选 rᵢ↔rⱼ、k·rᵢ、rᵢ+k·rⱼ 操作。</div>') +
            '<div class="op-hint" style="margin-top:10px">当前 R(A) 与历史步骤一一对应：每做一步，右侧追加一条；「↩ 撤销」可逐级回退。</div>' +
          '</aside>' +
        '</div>';

      container.innerHTML = '<div class="lab-shell panel">' + html + '</div>';
      rmath(container);

      var hist = container.querySelector('#rrefHistory');
      if (hist) hist.scrollTop = hist.scrollHeight;
      bindRref();
    }

    function readEditInputs() {
      var inputs = container.querySelectorAll('.mat-in[data-edit-r]');
      inputs.forEach(function (inp) {
        var r = Number(inp.getAttribute('data-edit-r')), c = Number(inp.getAttribute('data-edit-c'));
        if (!state.editVals[r]) state.editVals[r] = [];
        state.editVals[r][c] = inp.value;
      });
    }

    function bindRref() {
      var opSel = container.querySelector('#rrefOp');
      if (opSel) opSel.addEventListener('change', function () {
        state.op = opSel.value;
        var k = container.querySelector('#rrefK'); if (k) state.kVal = k.value;
        var ri = container.querySelector('#rrefRowI'); if (ri) state.rowI = Number(ri.value);
        var rj = container.querySelector('#rrefRowJ'); if (rj) state.rowJ = Number(rj.value);
        render();
      });
      var kInp = container.querySelector('#rrefK');
      if (kInp) kInp.addEventListener('input', function () { state.kVal = kInp.value; });
      var ri = container.querySelector('#rrefRowI');
      if (ri) ri.addEventListener('change', function () { state.rowI = Number(ri.value); });
      var rj = container.querySelector('#rrefRowJ');
      if (rj) rj.addEventListener('change', function () { state.rowJ = Number(rj.value); });
      var editBox = container.querySelector('#rrefEditBox');
      if (editBox) editBox.addEventListener('toggle', function () { state.editOpen = editBox.open; });
      container.querySelectorAll('.mat-in[data-edit-r]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var r = Number(inp.getAttribute('data-edit-r')), c = Number(inp.getAttribute('data-edit-c'));
          if (!state.editVals[r]) state.editVals[r] = [];
          state.editVals[r][c] = inp.value;
        });
      });
      container.querySelectorAll('[data-act]').forEach(function (btn) {
        btn.addEventListener('click', function (ev) {
          var act = btn.getAttribute('data-act');
          if (act === 'rref-preset') {
            loadPreset(btn.getAttribute('data-id'));
          } else if (act === 'rref-apply') {
            manualOp();
          } else if (act === 'rref-next') {
            autoNext();
          } else if (act === 'rref-all') {
            runAll();
          } else if (act === 'rref-undo') {
            undo();
          } else if (act === 'rref-reset') {
            if (state.presetId === 'custom') {
              state.snaps = []; state.history = ['初始矩阵：自定义']; setMsg('已重置为当前自定义矩阵的初始状态', 'ok'); render();
            } else loadPreset(state.presetId);
          } else if (act === 'rref-edit-resize') {
            var newR = Math.max(2, Math.min(6, Number(container.querySelector('#rrefEditRows').value) || 4));
            var newC = Math.max(2, Math.min(6, Number(container.querySelector('#rrefEditCols').value) || 4));
            readEditInputs();
            resizeEdit(newR, newC);
            state.editOpen = true;
            render();
          } else if (act === 'rref-edit-sync') {
            state.editRows = state.M.length; state.editCols = state.M[0].length;
            state.editVals = state.M.map(function (row) { return row.map(fracStr); });
            state.editOpen = true;
            render();
          } else if (act === 'rref-edit-apply') {
            readEditInputs();
            var rows = state.editRows, cols = state.editCols, M2 = [], bad = null;
            for (var r = 0; r < rows && !bad; r++) {
              var row = [];
              for (var c = 0; c < cols; c++) {
                var raw = (state.editVals[r] && state.editVals[r][c] !== undefined) ? state.editVals[r][c] : '';
                var f = raw === '' ? Frac.zero() : parseFrac(raw);
                if (!f) { bad = '第 ' + (r + 1) + ' 行第 ' + (c + 1) + ' 列“' + raw + '”不是合法数字/分数'; break; }
                row.push(f);
              }
              M2.push(row);
            }
            if (bad) { setMsg(bad, 'err'); render(); return; }
            loadCustomMatrix(M2, '自定义 ' + rows + '×' + cols);
            render();
          }
        });
      });
    }

    var cleanup = function () { state.runId++; state.running = false; };
    container._labCleanup = cleanup;
    render();
    return cleanup;
  }

  /* ============================================================
     2. 行列式展开与“找 1 造 0”高亮器（det）
     ============================================================ */
  var DET_PRESETS = [
    {
      id: 'd3', label: '3 阶数字型', sub: '3×3 入门', M: [[1, 2, 3], [4, 5, 6], [7, 8, 10]],
      note: '3 阶数字型：点击任意元素 (i,j)，红线划掉第 i 行与第 j 列，高亮余子式 Mᵢⱼ，并实时给出棋盘符号 (−1)^(i+j) 与代数余子式 Aᵢⱼ。'
    },
    {
      id: 'd4', label: '4 阶数字型 · 22-23 母题 1.1', sub: '4×4 · 10 分真题', M: [[2, 1, -5, 1], [1, -3, 0, -6], [0, 2, -1, 2], [1, 4, -7, 6]],
      note: '22-23 A 卷四.1：利用 a₂₁=1 把第 1 列消成只剩一个非零元，按第 1 列展开降为 3 阶。选中 (2,1) 的 1，点「用所选元倍加消 0」看完整降阶！'
    },
    {
      id: 'dsum', label: '4 阶行和相等 · 试卷 2-B 母题 1.3', sub: '4×4 · 10 分真题', M: [[3, 1, 1, 1], [1, 3, 1, 1], [1, 1, 3, 1], [1, 1, 1, 3]],
      note: '试卷 2-B 四.1：每行元素之和都等于 6。把第 2、3、4 行全加到第 1 行，提出公因子 6 后化为上三角！'
    },
    {
      id: 'claw', label: '4 阶爪型', sub: '4×4 · 特殊结构', M: [[4, 1, 1, 1], [1, 2, 0, 0], [1, 0, 3, 0], [1, 0, 0, 2]],
      note: '爪型（第一行与第一列非零，其余为对角阵）：选左上角 4 做主元，或用对角线元把第一列其余元素消 0，立刻变成上三角。'
    }
  ];

  function detMatrixHTML(M, opts) {
    opts = opts || {};
    var n = M.length;
    var html = '<table class="det-matrix" aria-label="行列式矩阵"><tr><th></th>';
    for (var c = 0; c < n; c++) html += '<th>' + (c + 1) + '</th>';
    html += '</tr>';
    for (var r = 0; r < n; r++) {
      html += '<tr><th>' + (r + 1) + '</th>';
      for (var c2 = 0; c2 < n; c2++) {
        var classes = ['det-cell'];
        var isSel = opts.sel && opts.sel.i === r && opts.sel.j === c2;
        var crossed = opts.sel && !isSel && (opts.sel.i === r || opts.sel.j === c2);
        var isMinor = opts.sel && !isSel && opts.sel.i !== r && opts.sel.j !== c2;
        if (opts.clickable) {
          if (isSel) classes.push('sel');
          if (crossed) classes.push('crossed');
          if (isMinor) classes.push('minor');
          if (M[r][c2].isZero()) classes.push('zeroed');
          html += '<td><button type="button" class="' + classes.join(' ') + '" data-act="det-cell" data-i="' + r + '" data-j="' + c2 + '" aria-label="选择第 ' + (r + 1) + ' 行第 ' + (c2 + 1) + ' 列元素 ' + esc(fracStr(M[r][c2])) + '" aria-pressed="' + (isSel ? 'true' : 'false') + '">' + esc(fracStr(M[r][c2])) + '</button></td>';
        } else {
          if (M[r][c2].isZero()) classes.push('zeroed');
          html += '<td><div class="' + classes.join(' ') + '">' + esc(fracStr(M[r][c2])) + '</div></td>';
        }
      }
      html += '</tr>';
    }
    html += '</table>';
    return html;
  }

  function plainMatrixTable(M, highlightZeroCol) {
    var html = '<table class="det-matrix" style="border-spacing:4px" aria-label="变换后的矩阵"><tr><th></th>';
    for (var c = 0; c < M[0].length; c++) html += '<th>' + (c + 1) + '</th>';
    html += '</tr>';
    for (var r = 0; r < M.length; r++) {
      html += '<tr><th>' + (r + 1) + '</th>';
      for (var c2 = 0; c2 < M[0].length; c2++) {
        var cls = 'det-cell';
        if (M[r][c2].isZero()) cls += ' zeroed';
        if (highlightZeroCol != null && c2 === highlightZeroCol && M[r][c2].isZero()) cls += ' minor';
        html += '<td><div class="' + cls + '" style="width:48px;height:40px;font-size:14px">' + esc(fracStr(M[r][c2])) + '</div></td>';
      }
      html += '</tr>';
    }
    html += '</table>';
    return html;
  }

  function mountDet(container, rmath) {
    var state = {
      presetId: DET_PRESETS[0].id,
      A: toFracMat(DET_PRESETS[0].M),
      note: DET_PRESETS[0].note,
      sel: { i: 0, j: 0 },
      expand: null,
      sweep: null,
      expandMsg: ''
    };

    function loadPreset(id) {
      var p = DET_PRESETS.filter(function (x) { return x.id === id; })[0] || DET_PRESETS[0];
      state.presetId = p.id; state.A = toFracMat(p.M); state.note = p.note;
      state.sel = { i: 0, j: 0 }; state.expand = null; state.sweep = null; state.expandMsg = '';
      render();
    }

    function signChar(i, j) { return (i + j) % 2 === 0 ? '+' : '−'; }
    function signNum(i, j) { return (i + j) % 2 === 0 ? 1 : -1; }

    function expandRowOrCol(mode, idx) {
      var A = state.A, n = A.length;
      var terms = [];
      var sum = Frac.zero();
      for (var k = 0; k < n; k++) {
        var i = mode === 'row' ? idx : k;
        var j = mode === 'row' ? k : idx;
        var a = A[i][j];
        var mi = minorMat(A, i, j);
        var md = detFrac(mi);
        var sgn = signNum(i, j);
        var val = a.mul(md).mul(new Frac(sgn, 1));
        sum = sum.add(val);
        terms.push({ i: i, j: j, a: a, md: md, sgn: sgn, val: val });
      }
      state.expand = { mode: mode, idx: idx, terms: terms, sum: sum };
      state.sweep = null;
      state.expandMsg = '';
      render();
      var el = container.querySelector('#detExpand');
      if (el && el.scrollIntoView) { try { el.scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth' }); } catch (e) {} }
    }

    function sweep() {
      var A = state.A, n = A.length;
      var i = state.sel.i, j = state.sel.j;
      var piv = A[i][j];
      if (piv.isZero()) {
        state.sweep = null; state.expand = null;
        state.expandMsg = '所选元素 a' + sub(i + 1) + sub(j + 1) + ' = 0，不能作主元！请先点击一个非零元素（优先找 1 或 −1）。';
        render(); return;
      }
      var B = matClone(A);
      var steps = [];
      for (var k = 0; k < n; k++) {
        if (k === i) continue;
        if (B[k][j].isZero()) continue;
        var factor = B[k][j].div(piv);
        addRow(B, k, i, factor.neg());
        steps.push('r' + sub(k + 1) + ' ← r' + sub(k + 1) + ' + (' + fracStr(factor.neg()) + ')·r' + sub(i + 1) + '（把第 ' + (k + 1) + ' 行第 ' + (j + 1) + ' 列消成 0）');
      }
      var mi = minorMat(B, i, j);
      var md = detFrac(mi);
      var val = piv.mul(md).mul(new Frac(signNum(i, j), 1));
      state.sweep = { i: i, j: j, B: B, steps: steps, mi: mi, md: md, value: val, piv: piv };
      state.expand = null; state.expandMsg = '';
      render();
    }

    function render() {
      var A = state.A, n = A.length;
      var sel = state.sel;
      var D = detFrac(A);
      var aSel = A[sel.i][sel.j];
      var minor = minorMat(A, sel.i, sel.j);
      var Mij = detFrac(minor);
      var sgn = signNum(sel.i, sel.j);
      var Aij = Mij.mul(new Frac(sgn, 1));

      var presetsHTML = DET_PRESETS.map(function (p) {
        return '<button type="button" class="preset-btn' + (state.presetId === p.id ? ' active' : '') + '" data-act="det-preset" data-id="' + p.id + '">' + esc(p.label) + '<small>' + esc(p.sub) + '</small></button>';
      }).join('');

      var minorHTML = '<table class="minor-matrix" aria-label="余子式 M"><tr>' + minor.map(function (row) {
        return row.map(function (f) { return '<td>' + esc(fracStr(f)) + '</td>'; }).join('');
      }).join('</tr><tr>') + '</tr></table>';

      var expandHTML = '';
      if (state.expand) {
        var ex = state.expand;
        var title = (ex.mode === 'row' ? '按第 ' + (ex.idx + 1) + ' 行展开' : '按第 ' + (ex.idx + 1) + ' 列展开');
        var list = ex.terms.map(function (t) {
          return '<div class="term-row"><span class="term-sign">' + (t.sgn > 0 ? '+' : '−') + '</span>' +
            '<span>a' + sub(t.i + 1) + sub(t.j + 1) + ' = ' + esc(fracStr(t.a)) + '，M' + sub(t.i + 1) + sub(t.j + 1) + ' = ' + esc(fracStr(t.md)) + '</span>' +
            '<span class="term-val">' + (t.sgn > 0 ? '+' : '−') + ' ' + esc(fracStr(t.a.abs())) + ' × ' + esc(fracStr(t.md)) + ' = ' + esc(fracStr(t.val)) + '</span></div>';
        }).join('');
        expandHTML = '<div class="det-expand" id="detExpand">' +
          '<h4>📐 ' + title + '：D = Σ (−1)^(i+j) aᵢⱼ Mᵢⱼ</h4>' +
          '<div class="term-list">' + list + '</div>' +
          '<div class="term-sum">求和得 D = ' + esc(fracStr(ex.sum)) + '（与直接精确计算一致 ✓）</div>' +
          '</div>';
      }
      if (state.expandMsg) {
        expandHTML += '<div class="det-expand"><div class="lab-msg err" style="margin-top:0">' + esc(state.expandMsg) + '</div></div>';
      }
      if (state.sweep) {
        var sw = state.sweep;
        var i = sw.i, j = sw.j;
        var stepsHTML = sw.steps.length
          ? sw.steps.map(function (s) { return '<div class="dstep">' + esc(s) + '</div>'; }).join('')
          : '<div class="dstep">第 ' + (j + 1) + ' 列其余元素本来就是 0，无需再消！</div>';
        var subSign = signNum(i, j) > 0 ? '+' : '−';
        expandHTML += '<div class="det-expand" id="detSweepOut">' +
          '<h4>🪄 用所选元 a' + sub(i + 1) + sub(j + 1) + ' = ' + esc(fracStr(sw.piv)) + ' 倍加消 0（倍加变换不改变行列式的值）</h4>' +
          '<div class="det-steps">' + stepsHTML + '</div>' +
          '<div style="overflow-x:auto;margin:10px 0">' + plainMatrixTable(sw.B, j) + '</div>' +
          '<div class="dstep" style="font-size:12.5px;line-height:1.8;padding:8px 10px;border-radius:9px;background:var(--ok-soft)">第 ' + (j + 1) + ' 列只剩 a' + sub(i + 1) + sub(j + 1) + '，按第 ' + (j + 1) + ' 列展开降为 ' + (n - 1) + ' 阶：<br>' +
          'D = (' + subSign + ') × ' + esc(fracStr(sw.piv)) + ' × D' + (n - 1) + '，其中 D' + (n - 1) + ' = ' + esc(fracStr(sw.md)) +
          ' ⇒ <b style="color:var(--ok)">D = ' + esc(fracStr(sw.value)) + '</b>' + (sw.value.eq(D) ? ' ✓ 与原行列式一致' : '') + '</div>' +
          '</div>';
      }

      var html = '' +
        '<div class="lab-note rich">' + state.note + '</div>' +
        '<div class="lab-presets" role="group" aria-label="预设行列式">' + presetsHTML + '</div>' +
        '<div class="det-layout">' +
          '<div class="det-left">' +
            '<div class="det-card">' +
              '<div class="det-matrix-wrap">' + detMatrixHTML(A, { sel: sel, clickable: true }) + '</div>' +
              '<div class="det-total"><span>当前行列式 D =</span> <b>' + esc(fracStr(D)) + '</b><span class="muted" style="font-weight:500;font-size:12px">（精确有理数计算）</span></div>' +
              '<div class="det-actions lab-btn-row" style="margin-top:0">' +
                '<button type="button" class="btn soft small" data-act="det-expand-row">按第 ' + (sel.i + 1) + ' 行展开公式</button>' +
                '<button type="button" class="btn soft small" data-act="det-expand-col">按第 ' + (sel.j + 1) + ' 列展开公式</button>' +
                '<button type="button" class="btn primary small" data-act="det-sweep">🪄 用所选元倍加消 0 降阶</button>' +
              '</div>' +
            '</div>' +
            expandHTML +
          '</div>' +
          '<div class="det-right">' +
            '<div class="det-card det-info">' +
              '<div class="det-info-grid">' +
                '<div class="det-info-item">已选元素<br><b>a' + sub(sel.i + 1) + sub(sel.j + 1) + ' = ' + esc(fracStr(aSel)) + '</b><span>第 ' + (sel.i + 1) + ' 行，第 ' + (sel.j + 1) + ' 列</span></div>' +
                '<div class="det-info-item sign">棋盘符号 (−1)^(i+j)<br><b>' + (sgn > 0 ? '(−1)^(' + (sel.i + 1) + '+' + (sel.j + 1) + ') = +1' : '(−1)^(' + (sel.i + 1) + '+' + (sel.j + 1) + ') = −1') + '</b><span>' + (sgn > 0 ? '该项取正号' : '该项取负号（别漏！）') + '</span></div>' +
                '<div class="det-info-item">余子式 M' + sub(sel.i + 1) + sub(sel.j + 1) + '（划行划列后）<br><b>' + esc(fracStr(Mij)) + '</b></div>' +
                '<div class="det-info-item val">代数余子式 A' + sub(sel.i + 1) + sub(sel.j + 1) + ' = ' + subSignPlain(sgn) + ' M<br><b>' + esc(fracStr(Aij)) + '</b></div>' +
              '</div>' +
              '<div class="minor-box"><span>高亮余子式 M' + sub(sel.i + 1) + sub(sel.j + 1) + '（' + (n - 1) + ' 阶）：</span>' + minorHTML + '<span>精确值 = <b>' + esc(fracStr(Mij)) + '</b></span></div>' +
              '<div class="op-hint">点击左侧矩阵任意格子切换 (i,j)：<b>红色斜线划掉</b>第 i 行与第 j 列，<b>绿色高亮</b>剩余余子式。找 1 或 −1 做主元，先「倍加消 0」再展开最省力！</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      container.innerHTML = '<div class="lab-shell panel">' + html + '</div>';
      rmath(container);
      bindDet();
    }
    function subSignPlain(sgn) { return sgn > 0 ? '+' : '−'; }

    function bindDet() {
      container.querySelectorAll('[data-act]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var act = btn.getAttribute('data-act');
          if (act === 'det-preset') {
            loadPreset(btn.getAttribute('data-id'));
          } else if (act === 'det-cell') {
            state.sel = { i: Number(btn.getAttribute('data-i')), j: Number(btn.getAttribute('data-j')) };
            state.expand = null; state.sweep = null; state.expandMsg = '';
            render();
          } else if (act === 'det-expand-row') {
            expandRowOrCol('row', state.sel.i);
          } else if (act === 'det-expand-col') {
            expandRowOrCol('col', state.sel.j);
          } else if (act === 'det-sweep') {
            sweep();
          }
        });
      });
    }

    var cleanup = function () {};
    container._labCleanup = cleanup;
    render();
    return cleanup;
  }

  /* ============================================================
     3. 特征值与 2D 几何拉伸实验室（eigen）
     ============================================================ */
  var EIGEN_PRESETS = [
    { id: 'e2324', label: '23-24 四.3', sub: '[[3,1],[5,-1]]', A: [[3, 1], [5, -1]] },
    { id: 'esym', label: '对称阵示例', sub: '[[2,1],[1,2]]', A: [[2, 1], [1, 2]] },
    { id: 'edef', label: '不可对角化剪切片', sub: '[[2,1],[0,2]]', A: [[2, 1], [0, 2]] }
  ];

  function eigInfo(a, b, c, d) {
    var tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det;
    var info = { tr: tr, det: det, disc: disc, real: disc >= -1e-9, lams: [], lines: [] };
    if (!info.real) {
      var alpha = tr / 2, beta = Math.sqrt(-disc) / 2;
      info.complex = { alpha: alpha, beta: beta };
      return info;
    }
    var sd = Math.sqrt(Math.max(disc, 0));
    var l1 = (tr + sd) / 2, l2 = (tr - sd) / 2;
    var repeated = Math.abs(l1 - l2) < 1e-9;
    var lamList = repeated ? [l1] : [l1, l2];
    info.lams = lamList.slice();
    info.repeated = repeated;
    var scalar = Math.abs(b) < 1e-12 && Math.abs(c) < 1e-12 && Math.abs(a - d) < 1e-12;
    if (repeated && scalar) {
      info.scalar = true;
      info.defective = false;
      info.lines = [{ lam: l1, v: [1, 0], angle: 0 }, { lam: l1, v: [0, 1], angle: Math.PI / 2 }];
      info.eigvecText = ['任意非零向量'];
      info.dim = 2;
      return info;
    }
    lamList.forEach(function (lam) {
      var vx, vy;
      if (Math.abs(b) > 1e-12) { vx = b; vy = lam - a; }
      else if (Math.abs(c) > 1e-12) { vx = lam - d; vy = c; }
      else { if (Math.abs(a - lam) < 1e-9) { vx = 1; vy = 0; } else { vx = 0; vy = 1; } }
      var len = Math.hypot(vx, vy);
      if (len < 1e-12) { vx = 1; vy = 0; len = 1; }
      vx /= len; vy /= len;
      if (vx < -1e-12 || (Math.abs(vx) < 1e-12 && vy < 0)) { vx = -vx; vy = -vy; }
      info.lines.push({ lam: lam, v: [vx, vy], angle: Math.atan2(vy, vx) });
    });
    info.defective = repeated && !scalar;
    info.dim = info.lines.length;
    return info;
  }
  function matVec(a, b, c, d, x, y) { return [a * x + b * y, c * x + d * y]; }
  function fmtVec(v, digits) { return '(' + fmt(v[0], digits) + ', ' + fmt(v[1], digits) + ')ᵀ'; }
  function cleanNum(n) {
    var r = Math.round(n * 1e9) / 1e9;
    return r === 0 ? 0 : r;
  }
  function fmtAuto(n) {
    if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
    return String(Math.round(n * 100) / 100).replace('-', '−');
  }

  function mountEigen(container, rmath) {
    var state = {
      presetId: 'e2324',
      a: 3, b: 1, c: 5, d: -1,
      theta: 0.62,
      snap: false,
      scanning: false,
      scanId: 0,
      dragging: false,
      scanTimer: null
    };
    var CX = 220, CY = 220, UNIT = 30, RANGE = 7;
    var svgEl = null, defsHTML = '';

    function presetMatch(p) { return p.A[0][0] === state.a && p.A[0][1] === state.b && p.A[1][0] === state.c && p.A[1][1] === state.d; }

    function buildSkeleton() {
      var presetsHTML = EIGEN_PRESETS.map(function (p) {
        return '<button type="button" class="preset-btn" data-act="eig-preset" data-id="' + p.id + '">' + esc(p.label) + '<small>' + esc(p.sub) + '</small></button>';
      }).join('');
      defsHTML = '<defs>' +
        '<marker id="arrV" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#3B82F6"></path></marker>' +
        '<marker id="arrAv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#E11D48"></path></marker>' +
        '<marker id="arrVSnap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#E8A317"></path></marker>' +
        '<marker id="arrAvSnap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#E8A317"></path></marker>' +
        '</defs>';
      var grid = '';
      for (var k = -RANGE; k <= RANGE; k++) {
        var x = CX + k * UNIT, y = CY - k * UNIT;
        grid += '<line class="egrid" x1="' + x + '" y1="8" x2="' + x + '" y2="432"></line>';
        grid += '<line class="egrid" x1="8" y1="' + y + '" x2="432" y2="' + y + '"></line>';
      }
      var axes = '<line class="eaxis" x1="8" y1="' + CY + '" x2="432" y2="' + CY + '" marker-end="url(#arrV)"></line>' +
        '<line class="eaxis" x1="' + CX + '" y1="432" x2="' + CX + '" y2="8" marker-end="url(#arrV)"></line>' +
        '<text class="eaxis-label" x="424" y="' + (CY + 16) + '" text-anchor="end">x</text>' +
        '<text class="eaxis-label" x="' + (CX + 8) + '" y="18">y</text>' +
        '<text class="eaxis-label" x="' + (CX + 6) + '" y="' + (CY + 15) + '">O</text>';

      var html = '' +
        '<div class="eigen-layout">' +
          '<div class="eigen-left">' +
            '<div class="eigen-canvas-card">' +
              '<svg class="eigen-svg" id="eigenSvg" viewBox="0 0 440 440" role="img" aria-label="二维特征值几何拉伸画布：拖动单位向量 v 观察 Av">' +
                defsHTML + grid + axes +
                '<circle class="eunit" cx="' + CX + '" cy="' + CY + '" r="' + UNIT + '"></circle>' +
                '<g id="eigLines"></g>' +
                '<line id="vecV" class="vec-v" x1="' + CX + '" y1="' + CY + '" x2="' + CX + '" y2="' + CY + '" marker-end="url(#arrV)"></line>' +
                '<line id="vecAv" class="vec-av" x1="' + CX + '" y1="' + CY + '" x2="' + CX + '" y2="' + CY + '" marker-end="url(#arrAv)"></line>' +
                '<circle id="eigHandle" class="handle" cx="' + CX + '" cy="' + CY + '" r="7" tabindex="0" aria-label="拖动向量 v"></circle>' +
                '<text id="labelV" class="vec-label" fill="#3B82F6" x="' + CX + '" y="' + CY + '">v</text>' +
                '<text id="labelAv" class="vec-label" fill="#E11D48" x="' + CX + '" y="' + CY + '">Av</text>' +
              '</svg>' +
              '<div class="eigen-legend">' +
                '<span class="lg"><i class="v"></i>输入向量 v（单位圆上）</span>' +
                '<span class="lg"><i class="av"></i>输出向量 Av</span>' +
                '<span class="lg"><i class="eig"></i>实特征方向</span>' +
                '<span class="lg muted">按住拖动 v 或直接点击坐标系</span>' +
              '</div>' +
              '<div class="eigen-alert" id="eigenAlert" role="status"></div>' +
            '</div>' +
          '</div>' +
          '<div class="eigen-right">' +
            '<div class="preset-row" role="group" aria-label="特征值预设矩阵">' + presetsHTML + '</div>' +
            '<div class="lab-note" style="margin-bottom:11px">拖动单位圆上的向量 v，实时看 Av。当 v 转到特征方向（夹角 &lt; 4°）会自动<span style="color:var(--gold);font-weight:700">金色吸附</span>并提示「方向不变，只伸缩 λ 倍！」。</div>' +
            '<div class="sliders-grid">' +
              '<label class="slider-row"><span class="sl-top"><span>a（左上）</span><b id="valA">3</b></span><input id="slA" type="range" min="-5" max="5" step="1" value="3" aria-label="调整 a"></label>' +
              '<label class="slider-row"><span class="sl-top"><span>b（右上）</span><b id="valB">1</b></span><input id="slB" type="range" min="-5" max="5" step="1" value="1" aria-label="调整 b"></label>' +
              '<label class="slider-row"><span class="sl-top"><span>c（左下）</span><b id="valC">5</b></span><input id="slC" type="range" min="-5" max="5" step="1" value="5" aria-label="调整 c"></label>' +
              '<label class="slider-row"><span class="sl-top"><span>d（右下）</span><b id="valD">−1</b></span><input id="slD" type="range" min="-5" max="5" step="1" value="-1" aria-label="调整 d"></label>' +
            '</div>' +
            '<div class="lab-row" style="margin-bottom:11px">' +
              '<button type="button" class="btn primary small" id="eigScanBtn" aria-pressed="false">▶ 旋转扫描</button>' +
              '<span class="eig-matrix-readout" aria-label="当前矩阵"><span>A =</span><span id="eigMatrixText">[3 1; 5 −1]</span></span>' +
            '</div>' +
            '<div class="eig-readout">' +
              '<div class="eig-stat"><span>迹 tr(A) = a+d</span><b id="eigTr">2</b></div>' +
              '<div class="eig-stat"><span>行列式 |A| = ad−bc</span><b id="eigDet">−8</b></div>' +
              '<div class="eig-stat"><span>判别式 Δ = tr²−4|A|</span><b id="eigDisc">36</b></div>' +
              '<div class="eig-stat lam"><span>特征值 λ₁, λ₂</span><b id="eigLams">4, −2</b></div>' +
            '</div>' +
            '<div class="eig-vec-list" id="eigVecList"></div>' +
            '<div class="eigen-hint">当前 v = <span id="eigVInfo">(1, 0)</span>　→　Av = <span id="eigAvInfo">(0, 0)</span></div>' +
          '</div>' +
        '</div>';

      container.innerHTML = '<div class="lab-shell panel">' + html + '</div>';
      svgEl = container.querySelector('#eigenSvg');
      rmath(container);
    }

    function syncSliders() {
      var map = { a: state.a, b: state.b, c: state.c, d: state.d };
      ['a', 'b', 'c', 'd'].forEach(function (k) {
        var sl = container.querySelector('#sl' + k.toUpperCase());
        if (sl && Number(sl.value) !== map[k]) sl.value = map[k];
        var lab = container.querySelector('#val' + k.toUpperCase());
        if (lab) lab.textContent = String(map[k]).replace('-', '−');
      });
      container.querySelectorAll('[data-act="eig-preset"]').forEach(function (btn) {
        var p = EIGEN_PRESETS.filter(function (x) { return x.id === btn.getAttribute('data-id'); })[0];
        btn.classList.toggle('active', !!(p && presetMatch(p)));
      });
      var mt = container.querySelector('#eigMatrixText');
      if (mt) mt.textContent = '[' + fmtAuto(state.a) + ' ' + fmtAuto(state.b) + '; ' + fmtAuto(state.c) + ' ' + fmtAuto(state.d) + ']';
    }

    function update() {
      if (!svgEl || !container.isConnected) return;
      var a = state.a, b = state.b, c = state.c, d = state.d;
      var info = eigInfo(a, b, c, d);
      syncSliders();

      /* 特征方向线 */
      var linesG = container.querySelector('#eigLines');
      var linesHTML = '';
      info.lines.forEach(function (ln) {
        var ux = ln.v[0], uy = ln.v[1];
        var x1 = CX + ux * RANGE * UNIT, y1 = CY - uy * RANGE * UNIT;
        var x2 = CX - ux * RANGE * UNIT, y2 = CY + uy * RANGE * UNIT;
        linesHTML += '<line class="eig-line" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"></line>';
        var lx = CX + ux * 6.2 * UNIT, ly = CY - uy * 6.2 * UNIT;
        var anchor = ux >= 0 ? 'start' : 'end';
        linesHTML += '<text class="eig-line-label" x="' + lx + '" y="' + ly + '" text-anchor="' + anchor + '">λ=' + fmtAuto(ln.lam) + '</text>';
      });
      linesG.innerHTML = linesHTML;

      var vx = Math.cos(state.theta), vy = Math.sin(state.theta);
      var av = matVec(a, b, c, d, vx, vy);
      var avLen = Math.hypot(av[0], av[1]);
      var collinear = avLen > 1e-9 && Math.abs(vx * av[1] - vy * av[0]) / avLen < Math.sin(4 * Math.PI / 180) + 1e-9;

      /* 若当前 v 与某特征方向夹角 < 4°（拖动吸附时已对齐）也视为共线高亮 */
      var nearLine = false;
      if (!collinear && info.lines.length) {
        for (var i = 0; i < info.lines.length; i++) {
          var ang = info.lines[i].angle;
          var diff = Math.abs(Math.atan2(Math.sin(state.theta - ang), Math.cos(state.theta - ang)));
          if (Math.min(diff, Math.PI - diff) < 4 * Math.PI / 180 && avLen > 1e-9) { nearLine = true; break; }
        }
      }
      var gold = collinear;

      var vEndX = CX + vx * UNIT, vEndY = CY - vy * UNIT;
      var vecV = container.querySelector('#vecV');
      var vecAv = container.querySelector('#vecAv');
      var handle = container.querySelector('#eigHandle');
      vecV.setAttribute('x2', vEndX); vecV.setAttribute('y2', vEndY);
      vecV.classList.toggle('snap', gold);
      vecV.setAttribute('marker-end', gold ? 'url(#arrVSnap)' : 'url(#arrV)');

      /* Av 超出视野时沿方向裁剪到可视半径 */
      var maxR = 7.0;
      var ax = av[0], ay = av[1];
      var clipped = false;
      if (avLen > maxR) { var sc = maxR / avLen; ax *= sc; ay *= sc; clipped = true; }
      var avEndX = CX + ax * UNIT, avEndY = CY - ay * UNIT;
      vecAv.setAttribute('x2', avEndX); vecAv.setAttribute('y2', avEndY);
      vecAv.classList.toggle('snap', gold);
      vecAv.setAttribute('marker-end', gold ? 'url(#arrAvSnap)' : 'url(#arrAv)');

      handle.setAttribute('cx', vEndX); handle.setAttribute('cy', vEndY);
      handle.classList.toggle('snap', gold);

      var labelV = container.querySelector('#labelV');
      var labelAv = container.querySelector('#labelAv');
      labelV.setAttribute('x', vEndX + 10 * vx); labelV.setAttribute('y', vEndY - 10 * vy + 4);
      labelV.setAttribute('fill', gold ? '#E8A317' : '#3B82F6');
      var ux2 = avLen > 1e-9 ? av[0] / avLen : 0, uy2 = avLen > 1e-9 ? av[1] / avLen : 0;
      labelAv.setAttribute('x', avEndX + 10 * ux2); labelAv.setAttribute('y', avEndY - 10 * uy2 + 4);
      labelAv.setAttribute('fill', gold ? '#E8A317' : '#E11D48');
      labelAv.textContent = clipped ? 'Av（超出视野，已截断）' : 'Av';

      var alertEl = container.querySelector('#eigenAlert');
      if (gold) {
        var lam = av[0] * vx + av[1] * vy;
        var lamStr = fmtAuto(lam);
        var dirWord = lam >= 0 ? '同向' : '反向';
        alertEl.className = 'eigen-alert gold';
        alertEl.innerHTML = '✨ 金色吸附！v 与 Av 共线：Av = ' + esc(lamStr) + '·v（' + dirWord + '，方向不变，只伸缩 ' + esc(lamStr) + ' 倍！）λ = ' + esc(lamStr);
      } else if (nearLine) {
        alertEl.className = 'eigen-alert gold';
        alertEl.innerHTML = '✨ 已靠近特征方向，继续转到虚线上会自动吸附并高亮！';
      } else {
        alertEl.className = 'eigen-alert';
        alertEl.innerHTML = 'v 与 Av 不共线：Av 既被拉伸又被旋转，所以 v 不是特征向量。试着把 v 转到金色虚线上！';
      }

      /* 读数 */
      container.querySelector('#eigTr').textContent = fmtAuto(info.tr);
      container.querySelector('#eigDet').textContent = fmtAuto(info.det);
      container.querySelector('#eigDisc').textContent = fmtAuto(info.disc);
      var lamsEl = container.querySelector('#eigLams');
      var vecList = container.querySelector('#eigVecList');
      if (!info.real) {
        lamsEl.textContent = fmt(info.complex.alpha, 2) + ' ± ' + fmt(info.complex.beta, 2) + 'i';
        vecList.innerHTML = '<div class="eig-vec-row"><span>Δ &lt; 0：只有一对共轭复特征值，实平面上没有实特征方向（Av 永远转过一个角度）。</span></div>';
      } else if (info.scalar) {
        lamsEl.textContent = 'λ = ' + fmtAuto(info.lams[0]) + '（二重）';
        vecList.innerHTML = '<div class="eig-vec-row"><span class="ev-lam">λ = ' + fmtAuto(info.lams[0]) + '</span><span>任意非零向量都是特征向量（A = ' + fmtAuto(info.lams[0]) + 'E，整个平面均匀缩放）</span></div>';
      } else {
        lamsEl.textContent = info.lams.map(function (l) { return fmtAuto(l); }).join('，') + (info.repeated ? '（二重根）' : '');
        vecList.innerHTML = info.lines.map(function (ln, idx) {
          return '<div class="eig-vec-row"><span class="ev-lam">λ' + (info.lams.length > 1 ? (idx + 1) : '') + ' = ' + fmtAuto(ln.lam) + '</span>' +
            '<span class="ev-vec">方向 ' + fmtVec(ln.v, 2) + '</span>' +
            '<span class="ev-note">' + (info.defective ? '仅 1 个线性无关特征向量 → 不可对角化！' : (info.repeated ? '二重根' : '不同 λ 自动正交')) + '</span></div>';
        }).join('') +
          (info.defective ? '<div class="eig-vec-row"><span style="color:var(--err);font-weight:650">二重特征值却只有 1 个线性无关特征向量：n − R(λE−A) = 2 − 1 = 1 &lt; 2，矩阵不可对角化。</span></div>' : '');
      }
      container.querySelector('#eigVInfo').textContent = '(' + fmt(vx, 2) + ', ' + fmt(vy, 2) + ')';
      container.querySelector('#eigAvInfo').textContent = '(' + fmt(av[0], 2) + ', ' + fmt(av[1], 2) + ')' + (clipped ? '（超出画布）' : '');
      state.snap = gold;
    }

    /* 拖动 / 旋转时：若与某特征方向夹角 < 4°，自动吸附（旋转扫描不强制吸附，只高亮） */
    function setTheta(rawTheta, doSnap) {
      if (!doSnap) { state.theta = rawTheta; state.snap = false; update(); return; }
      var info = eigInfo(state.a, state.b, state.c, state.d);
      var snapped = false, bestDiff = 1, bestTheta = rawTheta;
      info.lines.forEach(function (ln) {
        for (var s = 0; s < 2; s++) {
          var target = ln.angle + s * Math.PI;
          var diff = Math.abs(Math.atan2(Math.sin(rawTheta - target), Math.cos(rawTheta - target)));
          if (diff < 4 * Math.PI / 180 && diff < bestDiff) { bestDiff = diff; bestTheta = target; snapped = true; }
        }
      });
      state.theta = snapped ? bestTheta : rawTheta;
      state.snap = snapped;
      update();
    }

    function pointerAngle(ev) {
      var rect = svgEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return state.theta;
      var sx = ((ev.clientX - rect.left) / rect.width) * 440;
      var sy = ((ev.clientY - rect.top) / rect.height) * 440;
      return Math.atan2(CY - sy, sx - CX);
    }
    function onPointerDown(ev) {
      if (!svgEl) return;
      state.dragging = true;
      stopScan();
      try { svgEl.setPointerCapture(ev.pointerId); } catch (e) {}
      setTheta(pointerAngle(ev), true);
      ev.preventDefault();
    }
    function onPointerMove(ev) {
      if (!state.dragging || !svgEl) return;
      setTheta(pointerAngle(ev), true);
      ev.preventDefault();
    }
    function onPointerUp() { state.dragging = false; }
    function onKeyRotate(ev) {
      if (!svgEl) return;
      if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
        ev.preventDefault();
        stopScan();
        setTheta(state.theta + (ev.key === 'ArrowRight' ? 0.05 : -0.05), true);
      }
    }

    function stopScan() {
      if (state.scanTimer) { clearInterval(state.scanTimer); state.scanTimer = null; }
      state.scanning = false;
      var btn = container.querySelector('#eigScanBtn');
      if (btn) { btn.textContent = '▶ 旋转扫描'; btn.setAttribute('aria-pressed', 'false'); }
    }
    function startScan() {
      if (state.scanning) { stopScan(); return; }
      state.scanning = true;
      var btn = container.querySelector('#eigScanBtn');
      if (btn) { btn.textContent = '⏸ 暂停扫描'; btn.setAttribute('aria-pressed', 'true'); }
      state.scanTimer = setInterval(function () {
        if (!svgEl || !container.isConnected) { stopScan(); return; }
        setTheta(state.theta + (reduceMotion() ? 0.03 : 0.016), false);
      }, 32);
    }

    function bind() {
      container.querySelectorAll('[data-act="eig-preset"]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          stopScan();
          var p = EIGEN_PRESETS.filter(function (x) { return x.id === btn.getAttribute('data-id'); })[0];
          if (!p) return;
          state.presetId = p.id;
          state.a = p.A[0][0]; state.b = p.A[0][1]; state.c = p.A[1][0]; state.d = p.A[1][1];
          update();
        });
      });
      ['A', 'B', 'C', 'D'].forEach(function (key) {
        var sl = container.querySelector('#sl' + key);
        if (!sl) return;
        sl.addEventListener('input', function () {
          stopScan();
          var val = Number(sl.value);
          if (key === 'A') state.a = val; else if (key === 'B') state.b = val; else if (key === 'C') state.c = val; else state.d = val;
          state.presetId = '';
          update();
        });
      });
      var scanBtn = container.querySelector('#eigScanBtn');
      if (scanBtn) scanBtn.addEventListener('click', startScan);
      svgEl.addEventListener('pointerdown', onPointerDown);
      svgEl.addEventListener('pointermove', onPointerMove);
      svgEl.addEventListener('pointerup', onPointerUp);
      svgEl.addEventListener('pointercancel', onPointerUp);
      svgEl.addEventListener('lostpointercapture', onPointerUp);
      var handle = container.querySelector('#eigHandle');
      if (handle) handle.addEventListener('keydown', onKeyRotate);
    }

    buildSkeleton();
    bind();
    update();

    var cleanup = function () { stopScan(); state.dragging = false; };
    container._labCleanup = cleanup;
    return cleanup;
  }

  /* ============================================================
     4. 三元二次型“五步正交变换”交互流水线（quad）
     ============================================================ */
  var SQRT2 = Math.sqrt(2), SQRT5 = Math.sqrt(5), SQRT45 = Math.sqrt(45);

  var QUAD_PRESETS = [
    {
      id: 'q2324', label: '23-24 四.4 · 单根', sub: '2x₁²+x₂²+4x₃²+4x₂x₃', badge: '单根',
      kind: 'single',
      A: [[2, 0, 0], [0, 1, 2], [0, 2, 4]],
      terms: [
        { coef: 2, type: 'sq', vars: 'x_1^2' },
        { coef: 1, type: 'sq', vars: 'x_2^2' },
        { coef: 4, type: 'sq', vars: 'x_3^2' },
        { coef: 4, type: 'cross', vars: 'x_2x_3', cell: [1, 2], half: 2 }
      ],
      charPoly: '|\\lambda E - A| = (\\lambda-2)\\big[(\\lambda-1)(\\lambda-4)-4\\big] = \\lambda(\\lambda-2)(\\lambda-5) = 0',
      eigExplain: '第 1 行只有 a₁₁=2 非零，直接按第 1 行展开提出 (λ−2)，剩下 2 阶行列式 (λ−1)(λ−4)−4 = λ²−5λ = λ(λ−5)，三个单根 λ=0,2,5！',
      step2Note: '3 个互不相同的单根 → 不同特征值对应的特征向量自动两两正交，无需施密特正交化。',
      cols: [
        { lamNum: 0, lamLatex: '0', raw: [0, -2, 1], ortho: [0, -2, 1], normLatex: '\\sqrt{5}', unitLatex: ['0', '-\\frac{2}{\\sqrt{5}}', '\\frac{1}{\\sqrt{5}}'], unitNum: [0, -2 / SQRT5, 1 / SQRT5] },
        { lamNum: 2, lamLatex: '2', raw: [1, 0, 0], ortho: [1, 0, 0], normLatex: '1', unitLatex: ['1', '0', '0'], unitNum: [1, 0, 0] },
        { lamNum: 5, lamLatex: '5', raw: [0, 1, 2], ortho: [0, 1, 2], normLatex: '\\sqrt{5}', unitLatex: ['0', '\\frac{1}{\\sqrt{5}}', '\\frac{2}{\\sqrt{5}}'], unitNum: [0, 1 / SQRT5, 2 / SQRT5] }
      ],
      groups: [
        { lamLatex: '0', idxs: [0] },
        { lamLatex: '2', idxs: [1] },
        { lamLatex: '5', idxs: [2] }
      ],
      vecExplain: '分别解 (λE−A)x=0：λ=0 得 ξ₁=(0,−2,1)ᵀ；λ=2 得 ξ₂=(1,0,0)ᵀ；λ=5 得 ξ₃=(0,1,2)ᵀ。',
      standard: 'f = 2y_2^2 + 5y_3^2', standardNote: 'λ 与 y 的顺序严格对应 Q 的列顺序：0, 2, 5（λ=0 对应 y₁ 项缺失）'
    },
    {
      id: 'q1819', label: '18-19 A 四.5 · 重根', sub: 'x₁²+4x₂²+4x₃²−4x₁x₂+4x₁x₃−8x₂x₃', badge: '重根 · 施密特',
      kind: 'repeated',
      A: [[1, -2, 2], [-2, 4, -4], [2, -4, 4]],
      terms: [
        { coef: 1, type: 'sq', vars: 'x_1^2' },
        { coef: 4, type: 'sq', vars: 'x_2^2' },
        { coef: 4, type: 'sq', vars: 'x_3^2' },
        { coef: -4, type: 'cross', vars: 'x_1x_2', cell: [0, 1], half: -2 },
        { coef: 4, type: 'cross', vars: 'x_1x_3', cell: [0, 2], half: 2 },
        { coef: -8, type: 'cross', vars: 'x_2x_3', cell: [1, 2], half: -4 }
      ],
      charPoly: '|\\lambda E - A| = \\lambda^2(\\lambda-9) = 0 \\quad\\Rightarrow\\quad \\lambda_1=\\lambda_2=0,\\ \\lambda_3=9',
      eigExplain: 'A 的每一行都是 (1,−2,2) 的倍数 → R(A)=1，0 是至少二重特征值；tr(A)=1+4+4=9 → 第三个特征值为 9。',
      step2Note: '二重根 λ=0 的特征子空间只有 2 维：n−R(0E−A)=3−1=2，恰好 2 个线性无关特征向量；但同一特征值的特征向量未必正交，必须施密特正交化！',
      cols: [
        { lamNum: 0, lamLatex: '0', raw: [2, 1, 0], ortho: [2, 1, 0], normLatex: '\\sqrt{5}', unitLatex: ['\\frac{2}{\\sqrt{5}}', '\\frac{1}{\\sqrt{5}}', '0'], unitNum: [2 / SQRT5, 1 / SQRT5, 0] },
        { lamNum: 0, lamLatex: '0', raw: [-2, 0, 1], ortho: [-2, 4, 5], normLatex: '3\\sqrt{5}', unitLatex: ['-\\frac{2}{3\\sqrt{5}}', '\\frac{4}{3\\sqrt{5}}', '\\frac{5}{3\\sqrt{5}}'], unitNum: [-2 / SQRT45, 4 / SQRT45, 5 / SQRT45] },
        { lamNum: 9, lamLatex: '9', raw: [1, -2, 2], ortho: [1, -2, 2], normLatex: '3', unitLatex: ['\\frac{1}{3}', '-\\frac{2}{3}', '\\frac{2}{3}'], unitNum: [1 / 3, -2 / 3, 2 / 3] }
      ],
      groups: [
        { lamLatex: '0', idxs: [0, 1], repeated: true },
        { lamLatex: '9', idxs: [2] }
      ],
      vecExplain: 'λ=0：解 x₁−2x₂+2x₃=0，取 ξ₁=(2,1,0)ᵀ、ξ₂=(−2,0,1)ᵀ（同一特征值，点积 [ξ₁,ξ₂]=−4≠0，不正交！）；λ=9：解 (9E−A)x=0 得 ξ₃=(1,−2,2)ᵀ（不同特征值自动与 λ=0 的向量正交）。',
      standard: 'f = 9y_3^2', standardNote: 'Q 的列顺序对应 0, 0, 9，所以标准形只有 y₃² 这一项'
    },
    {
      id: 'qpd', label: '正定判别示例', sub: '2x₁²+2x₂²+2x₃²+2x₁x₂', badge: '正定 · 全正特征值',
      kind: 'pd',
      A: [[2, 1, 0], [1, 2, 0], [0, 0, 2]],
      terms: [
        { coef: 2, type: 'sq', vars: 'x_1^2' },
        { coef: 2, type: 'sq', vars: 'x_2^2' },
        { coef: 2, type: 'sq', vars: 'x_3^2' },
        { coef: 2, type: 'cross', vars: 'x_1x_2', cell: [0, 1], half: 1 }
      ],
      charPoly: '|\\lambda E - A| = (\\lambda-2)\\big[(\\lambda-2)^2-1\\big] = (\\lambda-3)(\\lambda-1)(\\lambda-2) = 0',
      eigExplain: '分块对角结构：右下角 [2] 直接给出 λ=2；左上 2×2 块 [[2,1],[1,2]] 的特征值为 3 与 1。三个特征值全为正！',
      step2Note: '特征值 λ=3,1,2 全部 > 0 ⇒ 正定二次型（也可以顺带看顺序主子式：Δ₁=2>0，Δ₂=3>0，Δ₃=6>0）。',
      cols: [
        { lamNum: 3, lamLatex: '3', raw: [1, 1, 0], ortho: [1, 1, 0], normLatex: '\\sqrt{2}', unitLatex: ['\\frac{1}{\\sqrt{2}}', '\\frac{1}{\\sqrt{2}}', '0'], unitNum: [1 / SQRT2, 1 / SQRT2, 0] },
        { lamNum: 1, lamLatex: '1', raw: [1, -1, 0], ortho: [1, -1, 0], normLatex: '\\sqrt{2}', unitLatex: ['\\frac{1}{\\sqrt{2}}', '-\\frac{1}{\\sqrt{2}}', '0'], unitNum: [1 / SQRT2, -1 / SQRT2, 0] },
        { lamNum: 2, lamLatex: '2', raw: [0, 0, 1], ortho: [0, 0, 1], normLatex: '1', unitLatex: ['0', '0', '1'], unitNum: [0, 0, 1] }
      ],
      groups: [
        { lamLatex: '3', idxs: [0] },
        { lamLatex: '1', idxs: [1] },
        { lamLatex: '2', idxs: [2] }
      ],
      vecExplain: 'λ=3 得 ξ₁=(1,1,0)ᵀ；λ=1 得 ξ₂=(1,−1,0)ᵀ；λ=2 得 ξ₃=(0,0,1)ᵀ。三者两两正交。',
      standard: 'f = 3y_1^2 + y_2^2 + 2y_3^2', standardNote: '系数全部 > 0，故正定；顺序与 Q 的列（3, 1, 2）严格对应'
    }
  ];

  function dotNum(u, v) { return u[0] * v[0] + u[1] * v[1] + u[2] * v[2]; }
  function matMul(A, B) {
    var out = [];
    for (var i = 0; i < A.length; i++) {
      out.push([]);
      for (var j = 0; j < B[0].length; j++) {
        var s = 0;
        for (var k = 0; k < B.length; k++) s += A[i][k] * B[k][j];
        out[i].push(s);
      }
    }
    return out;
  }
  function transpose(M) { return M[0].map(function (_, j) { return M.map(function (row) { return row[j]; }); }); }
  function fmtCell(x) {
    if (Math.abs(x) < 5e-4) return '0';
    if (Math.abs(x - 1) < 5e-4) return '1';
    if (Math.abs(x + 1) < 5e-4) return '−1';
    if (Math.abs(x - Math.round(x)) < 5e-4) return String(Math.round(x)).replace('-', '−');
    return x.toFixed(3).replace(/0+$/, '').replace(/\.$/, '').replace('-', '−');
  }
  function verifyMatrixTable(M, cellClassFn) {
    var html = '<table class="verify-matrix" aria-label="验算矩阵">';
    for (var i = 0; i < M.length; i++) {
      html += '<tr>';
      for (var j = 0; j < M[i].length; j++) {
        var cls = cellClassFn ? cellClassFn(i, j) : '';
        html += '<td class="' + cls + '">' + esc(fmtCell(M[i][j])) + '</td>';
      }
      html += '</tr>';
    }
    return html + '</table>';
  }

  function mountQuad(container, rmath) {
    var state = {
      presetId: QUAD_PRESETS[0].id,
      step: 1,
      orthoMode: 'raw',
      crossIdx: -1,
      verified: false,
      verifyRunAt: 0
    };
    function preset() { return QUAD_PRESETS.filter(function (p) { return p.id === state.presetId; })[0] || QUAD_PRESETS[0]; }

    function formulaHTML(p) {
      var html = '';
      p.terms.forEach(function (t, idx) {
        var neg = t.coef < 0;
        var absC = Math.abs(t.coef);
        if (idx === 0) { if (neg) html += '<span class="q-op">−</span>'; }
        else html += ' <span class="q-op">' + (neg ? '−' : '+') + '</span> ';
        var tex = (absC === 1 ? '' : String(absC)) + t.vars;
        if (t.type === 'cross') {
          var active = state.crossIdx === idx;
          html += '<button type="button" class="qterm cross' + (active ? ' active' : '') + '" data-act="quad-cross" data-idx="' + idx + '" aria-pressed="' + (active ? 'true' : 'false') + '" title="点击查看交叉项 ÷2 填入对称位置">$' + tex + '$</button>';
        } else {
          html += '<span class="qterm sq">$' + tex + '$</span>';
        }
      });
      return html;
    }

    function matrixAHTML(p) {
      var A = p.A;
      var activeTerm = (state.crossIdx >= 0) ? p.terms[state.crossIdx] : null;
      var html = '<table class="qmatrix" aria-label="二次型矩阵 A"><tr><th></th><th>1</th><th>2</th><th>3</th></tr>';
      for (var i = 0; i < 3; i++) {
        html += '<tr><th>' + (i + 1) + '</th>';
        for (var j = 0; j < 3; j++) {
          var cls = i === j ? 'diag' : (A[i][j] !== 0 ? 'cross-cell' : 'zero');
          if (activeTerm && activeTerm.type === 'cross' && ((i === activeTerm.cell[0] && j === activeTerm.cell[1]) || (i === activeTerm.cell[1] && j === activeTerm.cell[0]))) cls += ' active';
          html += '<td class="' + cls + '">' + esc(fmtCell(A[i][j])) + '</td>';
        }
        html += '</tr>';
      }
      html += '</table>';
      return html;
    }

    function buildStep1(p) {
      var crossTerms = p.terms.filter(function (t) { return t.type === 'cross'; });
      var note = '';
      if (state.crossIdx >= 0) {
        var t = p.terms[state.crossIdx];
        note = '交叉项 ' + (t.coef > 0 ? '' : '−') + Math.abs(t.coef) + t.vars.replace(/_(\d)/g, '$1').replace('^', '') + ' 的系数 ÷ 2 = ' + fmtCell(t.coef / 2) + ' → 填入对称位置 a' + sub(t.cell[0] + 1) + sub(t.cell[1] + 1) + ' = a' + sub(t.cell[1] + 1) + sub(t.cell[0] + 1) + ' = ' + fmtCell(t.coef / 2) + '（不是 ' + fmtCell(t.coef) + '！）';
      } else {
        note = '口诀：平方项系数直接放主对角线；交叉项系数 ÷ 2 后拆成两半，对称填入 aᵢⱼ 与 aⱼᵢ。点击上方橙色交叉项试试！';
      }
      return '<h3>① 写出二次型矩阵 A（交叉项 ÷ 2 对称填）</h3>' +
        '<div class="step-lead">原二次型：把每一项的系数按规则填进 3 阶对称矩阵 A（aᵢⱼ = aⱼᵢ）。</div>' +
        '<div class="quad-stage">' +
          '<div class="qform-box"><div class="qformula" aria-label="二次型表达式">' + formulaHTML(p) + '</div>' +
            '<div class="q-cross-note" role="status">' + esc(note) + '</div></div>' +
          '<div class="qarrow">→<small>系数填入</small></div>' +
          '<div class="qform-box" style="text-align:center"><div style="font-size:12px;color:var(--ink3);margin-bottom:4px">二次型矩阵 A</div>' + matrixAHTML(p) + '</div>' +
        '</div>';
    }

    function buildStep2(p) {
      var groups = p.groups;
      var cards = groups.map(function (g) {
        var mult = g.idxs.length;
        return '<div class="eig-card"><div class="ec-lam">' + (mult > 1 ? '二重特征值' : '特征值') + '</div><div class="ec-val">λ = ' + esc(g.lamLatex) + '</div><div class="ec-sub">' + (mult > 1 ? '重数 ' + mult + ' · 对应 ' + mult + ' 个线性无关特征向量' : (p.kind === 'pd' ? '单根 · λ &gt; 0' : '单根 · 1 个特征向量')) + '</div></div>';
      }).join('');
      return '<h3>② 展开特征多项式 |λE − A| = 0 求特征值</h3>' +
        '<div class="step-lead">把 A 主对角线元素改成 λ−aᵢᵢ，其余元素全部变号，得到 |λE − A| 并因式分解：</div>' +
        '<div class="charpoly">$' + p.charPoly + '$</div>' +
        '<div class="eig-cards">' + cards + '</div>' +
        '<div class="step-note"><b>怎么快速算：</b>' + p.eigExplain + '<br><b>下一步提示：</b>' + p.step2Note + '</div>';
    }

    function vecInline(v) { return '(' + v.map(fmtCell).join(', ') + ')ᵀ'; }

    function buildStep3(p) {
      var html = '<h3>③ 求特征向量' + (p.kind === 'repeated' ? '（重根交互：对比施密特正交化）' : '') + '</h3>' +
        '<div class="step-lead">' + esc(p.vecExplain) + '</div>';
      if (p.kind === 'repeated') {
        html += '<div class="ortho-wrap">' +
          '<div class="ortho-toggle" role="group" aria-label="对比正交化前后">' +
            '<button type="button" class="' + (state.orthoMode === 'raw' ? 'active' : '') + '" data-act="quad-ortho" data-mode="raw" aria-pressed="' + (state.orthoMode === 'raw') + '">① 原始特征向量 ξ（未正交）</button>' +
            '<button type="button" class="' + (state.orthoMode === 'ortho' ? 'active' : '') + '" data-act="quad-ortho" data-mode="ortho" aria-pressed="' + (state.orthoMode === 'ortho') + '">② 施密特正交化 β（正交）</button>' +
          '</div>';
        var g0 = p.groups[0];
        var c1 = p.cols[g0.idxs[0]], c2 = p.cols[g0.idxs[1]];
        if (state.orthoMode === 'raw') {
          var dd1 = dotNum(c1.raw, c2.raw);
          html += '<div class="ortho-vecs">' +
            '<div class="vec-line"><b>λ = ' + g0.lamLatex + ' 的两个特征向量：</b><code>ξ₁ = ' + esc(vecInline(c1.raw)) + '</code><code>ξ₂ = ' + esc(vecInline(c2.raw)) + '</code></div>' +
            '<div class="dot-result bad">✗ 不正交！<span class="dot-formula">[ξ₁, ξ₂] = 2×(−2) + 1×0 + 0×1 = ' + esc(fmtCell(dd1)) + ' ≠ 0</span>　→ 直接拼进 Q 会导致 QᵀQ ≠ E，必须正交化！</div>' +
            '<div class="step-note">同一特征值的特征向量只保证线性无关，<b>不保证正交</b>。点击上方「② 施密特正交化 β」看修正结果。</div>' +
          '</div>';
        } else {
          var dd2 = dotNum(c1.ortho, c2.ortho);
          html += '<div class="ortho-vecs">' +
            '<div class="vec-line"><b>施密特正交化：</b><code>β₁ = ξ₁ = (2, 1, 0)ᵀ</code></div>' +
            '<div class="vec-line"><b>β₂：</b><code>β₂ = ξ₂ − ([ξ₂,β₁]/[β₁,β₁])·β₁ = (−2, 0, 1)ᵀ − (−4/5)(2, 1, 0)ᵀ = (−2/5, 4/5, 1)ᵀ</code>，同向放大 5 倍取整 <code>β₂ = (−2, 4, 5)ᵀ</code></div>' +
            '<div class="dot-result ok">✓ 正交化完成！<span class="dot-formula">[β₁, β₂] = 2×(−2) + 1×4 + 0×5 = ' + esc(fmtCell(dd2)) + ' = 0</span>　→ 现在两个向量正交，可以一起拼 Q 了。</div>' +
            '<div class="vec-line"><b>λ = 9 的特征向量：</b><code>ξ₃ = ' + esc(vecInline(p.cols[2].raw)) + '</code>（不同特征值自动与 β₁、β₂ 正交）</div>' +
            '<div class="step-note">易错点：β₂ 除以 5 化成整数只是同向缩放，不改变方向与正交性；单位化时会自动除掉真实模长 3√5。</div>' +
          '</div>';
        }
        html += '</div>';
      } else {
        html += '<div class="ortho-vecs">';
        p.groups.forEach(function (g, gi) {
          var c = p.cols[g.idxs[0]];
          html += '<div class="vec-line"><b>λ = ' + esc(g.lamLatex) + '：</b><code>ξ' + sub(gi + 1) + ' = ' + esc(vecInline(c.raw)) + '</code></div>';
          if (gi > 0) {
            var checks = [];
            for (var prev = 0; prev < gi; prev++) {
              var pc = p.cols[p.groups[prev].idxs[0]];
              var dd = dotNum(pc.ortho, c.ortho);
              checks.push('[ξ' + sub(prev + 1) + ', ξ' + sub(gi + 1) + '] = ' + fmtCell(dd));
            }
            html += '<div class="dot-result ok">✓ 不同特征值自动正交：<span class="dot-formula">' + esc(checks.join('，')) + ' = 0</span></div>';
          }
        });
        html += '<div class="step-note">' + (p.kind === 'pd' ? '3 个单根特征值互不相同 → 对应特征向量来自不同特征子空间，天然两两正交，不需要再做施密特正交化。' : '3 个特征值互不相同 → 对应特征向量自动两两正交，直接进入单位化。') + '</div></div>';
      }
      return html;
    }

    function buildStep4(p) {
      var html = '<h3>④ 单位化并拼成正交矩阵 Q</h3>' +
        '<div class="step-lead">把每个正交特征向量除以自己的模长得到单位向量；<b>Q 的列顺序必须与 Λ（标准形系数）顺序严格一致</b>：' + esc(p.cols.map(function (c) { return c.lamLatex; }).join(', ')) + '。</div>' +
        '<div class="unit-list">';
      p.cols.forEach(function (c, idx) {
        var vec = c.ortho;
        html += '<div class="unit-row"><span class="u-tag">第 ' + (idx + 1) + ' 列 · λ=' + esc(c.lamLatex) + '</span>' +
          '<span>$\\beta_' + (idx + 1) + '=(' + vec.join(',') + ')^T$</span>' +
          '<span class="u-vec">÷ ‖β‖ = ' + (c.normLatex === '1' ? '1' : '$' + c.normLatex + '$') + '</span>' +
          '<span>→</span><span>$\\xi_' + (idx + 1) + '=\\begin{pmatrix}' + c.unitLatex.join('\\\\') + '\\end{pmatrix}$</span></div>';
      });
      html += '</div>';
      var rows = [];
      for (var r = 0; r < 3; r++) {
        rows.push(p.cols.map(function (c) { return c.unitLatex[r]; }).join(' & '));
      }
      html += '<div class="qmatrix-wrap"><div style="overflow-x:auto">' +
        '<div style="font-size:12px;color:var(--ink3);margin-bottom:4px">正交矩阵 Q（列 = 单位特征向量）</div>' +
        '$Q=\\begin{pmatrix}' + rows.join('\\\\') + '\\end{pmatrix}$</div>' +
        '<div class="qmatrix-caption">令正交变换 <b>x = Qy</b>，则二次型化为标准形：<br><b style="color:var(--brand-ink)">$' + esc(p.standard) + '$</b><br>' + esc(p.standardNote || '') + '<br>其中 Λ = diag(' + p.cols.map(function (c) { return c.lamLatex; }).join(', ') + ')，与 Q 的列一一对应。</div></div>';
      return html;
    }

    function buildStep5(p) {
      var html = '<h3>⑤ 实时矩阵乘法验算（浏览器 JS 独立计算）</h3>' +
        '<div class="step-lead">不背结论，直接算：用上面的数值正交矩阵 Q 与二次型矩阵 A 实时相乘，验证 <b>QᵀQ = E</b> 且 <b>QᵀAQ = Λ</b>。</div>';
      if (!state.verified) {
        html += '<div style="text-align:center;padding:18px 8px">' +
          '<button type="button" class="btn primary lg" data-act="quad-verify" id="quadVerifyBtn">▶ 运行实时矩阵乘法验算</button>' +
          '<div class="op-hint" style="margin-top:8px">将在浏览器内精确计算 QᵀQ、QᵀAQ 并逐项比对单位阵与对角阵，实时打印结果与绿色 PASS 徽章。</div></div>';
        return html;
      }
      var Q = [[], [], []];
      for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) Q[r][c] = p.cols[c].unitNum[r];
      var Qt = transpose(Q);
      var QtQ = matMul(Qt, Q);
      var QtA = matMul(Qt, p.A);
      var QtAQ = matMul(QtA, Q);
      var lamDiag = p.cols.map(function (c) { return c.lamNum; });
      var okQ = true, okL = true;
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) {
        if (Math.abs(QtQ[i][j] - (i === j ? 1 : 0)) > 1e-7) okQ = false;
        var exp = i === j ? lamDiag[i] : 0;
        if (Math.abs(QtAQ[i][j] - exp) > 1e-6) okL = false;
      }
      html += '<div class="verify-grid">' +
        '<div class="verify-card">' +
          '<div class="verify-title">QᵀQ ' + (okQ ? '<span class="pass-badge">✓ PASS · 正交矩阵</span>' : '<span class="fail-badge">FAIL</span>') + '</div>' +
          verifyMatrixTable(QtQ, function (i, j) { return i === j ? 'ident' : 'zero'; }) +
          '<div class="verify-formula">QᵀQ = E ✓（每一列都是单位向量，且两两正交）</div>' +
        '</div>' +
        '<div class="verify-card">' +
          '<div class="verify-title">QᵀAQ ' + (okL ? '<span class="pass-badge">✓ PASS · 对角化</span>' : '<span class="fail-badge">FAIL</span>') + '</div>' +
          verifyMatrixTable(QtAQ, function (i, j) { return i === j ? 'ident' : 'zero'; }) +
          '<div class="verify-formula">$Q^T A Q = \\Lambda = \\mathrm{diag}(' + esc(lamDiag.map(fmtCell).join(', ')) + ')$ ✓ → 标准形 $' + esc(p.standard) + '$</div>' +
        '</div>' +
      '</div>' +
      '<div class="verify-box"><div class="step-note" style="background:transparent;padding:0;margin-bottom:6px">🔎 中间过程实时打印：先算 <b>QᵀA</b>，再右乘 Q 得 <b>QᵀAQ</b>。</div>' +
        '<div class="verify-title" style="margin-top:8px">QᵀA =</div>' + verifyMatrixTable(QtA) +
        '<div class="verify-title" style="margin-top:8px">QᵀAQ =</div>' + verifyMatrixTable(QtAQ, function (i, j) { return i === j ? 'ident' : 'zero'; }) +
        '<div class="verify-formula" style="margin-top:8px">' + (okQ && okL ? '🎉 两项验算全部通过：Q 是正交矩阵，且确实把 A 正交合同对角化为 Λ。标准形 $' + esc(p.standard) + '$ 的系数与 Q 的列顺序严格对应（' + esc(lamDiag.map(fmtCell).join(', ')) + '）。' : '⚠️ 验算未通过，请检查数据。') + '</div>' +
      '</div>' +
      '<div class="lab-row" style="margin-top:10px"><button type="button" class="btn small" data-act="quad-verify">↻ 重新运行验算</button></div>';
      return html;
    }

    function render() {
      var p = preset();
      var step = state.step;
      var presetsHTML = QUAD_PRESETS.map(function (x) {
        return '<button type="button" class="preset-btn' + (x.id === p.id ? ' active' : '') + '" data-act="quad-preset" data-id="' + x.id + '">' + esc(x.label) + '<small>' + esc(x.sub) + '</small></button>';
      }).join('');
      var stepLabels = ['写对称阵 A', '求特征值 λ', '求特征向量 ξ', '单位化拼 Q', '实时验算 PASS'];
      var stepper = '';
      for (var s = 1; s <= 5; s++) {
        var cls = 'qstep' + (s === step ? ' active' : '') + (s < step ? ' done' : '');
        stepper += '<button type="button" class="' + cls + '" data-act="quad-step" data-step="' + s + '" aria-current="' + (s === step ? 'step' : 'false') + '">' +
          '<span class="qstep-num"><span>' + s + '</span></span><span class="qstep-label">' + stepLabels[s - 1] + '</span></button>';
      }
      var body = '';
      if (step === 1) body = buildStep1(p);
      else if (step === 2) body = buildStep2(p);
      else if (step === 3) body = buildStep3(p);
      else if (step === 4) body = buildStep4(p);
      else body = buildStep5(p);

      var html = '<div class="quad-presets" role="group" aria-label="二次型预设题">' + presetsHTML + '</div>' +
        '<div class="quad-stepper" role="tablist" aria-label="五步正交变换流程">' + stepper + '</div>' +
        '<div class="quad-panel" role="tabpanel">' + body +
          '<div class="quad-nav">' +
            '<button type="button" class="btn small" data-act="quad-step-nav" data-dir="-1"' + (step <= 1 ? ' disabled' : '') + '>← 上一步</button>' +
            '<span class="qv-title">第 ' + step + ' / 5 步 · ' + esc(p.badge) + '</span>' +
            '<button type="button" class="btn primary small" data-act="quad-step-nav" data-dir="1"' + (step >= 5 ? ' disabled' : '') + '>下一步 →</button>' +
          '</div>' +
        '</div>';

      container.innerHTML = '<div class="lab-shell panel">' + html + '</div>';
      rmath(container);
      bindQuad();
    }

    function bindQuad() {
      container.querySelectorAll('[data-act]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var act = btn.getAttribute('data-act');
          if (act === 'quad-preset') {
            state.presetId = btn.getAttribute('data-id');
            state.step = 1; state.orthoMode = 'raw'; state.crossIdx = -1; state.verified = false;
            render();
          } else if (act === 'quad-step') {
            state.step = Math.max(1, Math.min(5, Number(btn.getAttribute('data-step')) || 1));
            if (state.step === 5) state.verified = false;
            render();
          } else if (act === 'quad-step-nav') {
            var dir = Number(btn.getAttribute('data-dir'));
            state.step = Math.max(1, Math.min(5, state.step + dir));
            if (state.step === 5) state.verified = false;
            render();
          } else if (act === 'quad-cross') {
            var idx = Number(btn.getAttribute('data-idx'));
            state.crossIdx = state.crossIdx === idx ? -1 : idx;
            if (state.step !== 1) state.step = 1;
            render();
          } else if (act === 'quad-ortho') {
            state.orthoMode = btn.getAttribute('data-mode');
            render();
          } else if (act === 'quad-verify') {
            state.verified = true;
            state.verifyRunAt = Date.now();
            render();
            var out = container.querySelector('.verify-grid');
            if (out && out.scrollIntoView) { try { out.scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth' }); } catch (e) {} }
          }
        });
      });
    }

    var cleanup = function () {};
    container._labCleanup = cleanup;
    render();
    return cleanup;
  }

  /* ============================================================
     5. 导出 window.LINALG_LABS
     ============================================================ */
  var LAB_LIST = [
    { id: 'rref', icon: '🧮', name: '初等行变换逐步消元器', desc: '精确有理数消元：自动下一步 / 一键行最简 / 撤销 / 4 套本校真题预设', tag: '全书核心引擎' },
    { id: 'det', icon: '🎯', name: '行列式展开与找 1 造 0', desc: '点元素划行划列 · 实时显示余子式 Mᵢⱼ、符号与 Aᵢⱼ · 一键消 0 降阶', tag: '第 1 章必考' },
    { id: 'eigen', icon: '🧭', name: '特征值与 2D 几何拉伸', desc: '拖动单位向量 v 看 Av · 共线金色吸附提示 λ · 实时 tr / det / Δ', tag: '第 5 章直觉' },
    { id: 'quad', icon: '🚀', name: '三元二次型五步正交变换', desc: '写 A → 特征值 → 施密特正交化 → 单位化拼 Q → 实时乘法 PASS 验算', tag: '第 6 章压轴' }
  ];

  function mountLab(labId, containerEl, renderMathFn) {
    if (!containerEl) return;
    try { if (typeof containerEl._labCleanup === 'function') containerEl._labCleanup(); } catch (e) {}
    containerEl._labCleanup = null;
    var id = labId || 'rref';
    var rmath = typeof renderMathFn === 'function' ? renderMathFn : function () {};
    if (id === 'rref') return mountRref(containerEl, rmath);
    if (id === 'det') return mountDet(containerEl, rmath);
    if (id === 'eigen') return mountEigen(containerEl, rmath);
    if (id === 'quad') return mountQuad(containerEl, rmath);
    return mountRref(containerEl, rmath);
  }

  global.LINALG_LABS = {
    list: LAB_LIST,
    mount: mountLab
  };
})(window);
