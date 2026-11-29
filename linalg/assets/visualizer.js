/* ============================================================
   assets/visualizer.js  —  三个交互式可视化工具
   1) 矩阵乘法 / 行列式 分步演示
   2) 高斯消元 分步演练（行最简形 / 求秩 / 求逆）
   3) 2D 线性变换 & 特征向量画板
   ============================================================ */
(function (global) {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ── 分数运算 ─────────────────────────────────────────── */
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = b; b = a % b; a = t; }
    return a || 1;
  }
  function Fr(n, d) {
    if (d === undefined) d = 1;
    if (d === 0) return { n: NaN, d: 1 };
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d);
    return { n: n / g, d: d / g };
  }
  var ZERO = Fr(0), ONE = Fr(1);
  function fadd(a, b) { return Fr(a.n * b.d + b.n * a.d, a.d * b.d); }
  function fsub(a, b) { return Fr(a.n * b.d - b.n * a.d, a.d * b.d); }
  function fmul(a, b) { return Fr(a.n * b.n, a.d * b.d); }
  function fdiv(a, b) { return b.n === 0 ? { n: NaN, d: 1 } : Fr(a.n * b.d, a.d * b.n); }
  function fneg(a) { return Fr(-a.n, a.d); }
  function fisZero(a) { return a.n === 0; }
  function fstr(a) {
    if (isNaN(a.n)) return '—';
    if (a.d === 1) return String(a.n);
    return a.n + '/' + a.d;
  }
  function fnum(a) { return a.n / a.d; }
  function parseFr(s) {
    s = String(s == null ? '' : s).trim().replace(/\s+/g, '');
    if (!s) return ZERO;
    if (s.indexOf('/') > -1) {
      var p = s.split('/');
      var n = parseFloat(p[0]), d = parseFloat(p[1]);
      if (isNaN(n) || isNaN(d) || d === 0) return ZERO;
      return Fr(Math.round(n * 1000), Math.round(d * 1000));
    }
    if (s.indexOf('.') > -1) {
      var v = parseFloat(s);
      if (isNaN(v)) return ZERO;
      return Fr(Math.round(v * 1000), 1000);
    }
    var k = parseFloat(s);
    return isNaN(k) ? ZERO : Fr(k);
  }

  /* ── 主题取色 ─────────────────────────────────────────── */
  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }
  function ink(alpha) {
    return isDark() ? 'rgba(242,240,250,' + alpha + ')' : 'rgba(27,24,48,' + alpha + ')';
  }

  /* ══════════════════════════════════════════════════════════
     工具 1：矩阵乘法 / 行列式
     ══════════════════════════════════════════════════════════ */
  function matrixLab(host) {
    var n = 2;
    var mode = 'mul';
    var step = 0;
    var A = [[1, 2], [3, 4]];
    var B = [[5, 6], [7, 8]];
    var playing = null;

    host.innerHTML =
      '<div class="tool">' +
      '<div class="tool-head"><h3>◇ 矩阵乘法 · 行列式分步演示</h3>' +
      '<div class="seg" data-mode><button class="on" data-m="mul">矩阵乘法</button><button data-m="det">行列式展开</button></div>' +
      '</div><div class="tool-body">' +
      '<div class="tool-row">' +
      '<span class="tool-label">阶数</span>' +
      '<div class="seg" data-size><button class="on" data-n="2">2 × 2</button><button data-n="3">3 × 3</button></div>' +
      '<span class="tool-label" data-lbl-a>矩阵 A</span><div class="mtx-input" data-mtx="A"></div>' +
      '<span style="font-size:14px;color:var(--ink-3)" data-op>×</span>' +
      '<span class="tool-label" data-lbl-b>矩阵 B</span><div class="mtx-input" data-mtx="B"></div>' +
      '</div>' +
      '<div data-out style="margin:6px 0 14px"></div>' +
      '<div class="tool-row" style="margin-bottom:0">' +
      '<button class="btn primary" data-prev>← 上一步</button>' +
      '<button class="btn" data-next>下一步 →</button>' +
      '<button class="btn" data-play>▶ 自动播放</button>' +
      '<button class="btn ghost" data-reset>重置</button>' +
      '<span style="font-size:11.5px;color:var(--ink-3)" data-prog></span>' +
      '</div></div></div>';

    var boxA = $('[data-mtx="A"]', host);
    var boxB = $('[data-mtx="B"]', host);
    var out = $('[data-out]', host);
    var prog = $('[data-prog]', host);

    function buildGrids() {
      var mk = function (box, M) {
        box.style.gridTemplateColumns = 'repeat(' + n + ',auto)';
        box.innerHTML = '';
        for (var i = 0; i < n; i++) {
          for (var j = 0; j < n; j++) {
            var inp = document.createElement('input');
            inp.type = 'text';
            inp.value = M[i][j];
            inp.dataset.i = i; inp.dataset.j = j;
            inp.addEventListener('input', function () {
              var el = this;
              var v = parseFloat(el.value);
              M[+el.dataset.i][+el.dataset.j] = isNaN(v) ? 0 : v;
              step = 0;
              render();
            });
            box.appendChild(inp);
          }
        }
      };
      mk(boxA, A); mk(boxB, B);
    }

    function resetMats() {
      if (n === 2) { A = [[1, 2], [3, 4]]; B = [[5, 6], [7, 8]]; }
      else { A = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]; B = [[2, 0, 1], [1, 3, 0], [0, 1, 2]]; }
      buildGrids(); step = 0; render();
    }

    function clearHL(box) {
      $$('input', box).forEach(function (x) { x.classList.remove('hl-a', 'hl-b'); });
    }
    function hl(box, cls, i, j) {
      var el = box.querySelector('input[data-i="' + i + '"][data-j="' + j + '"]');
      if (el) el.classList.add(cls);
    }

    function matrixHTML(M, cls, hlRows, hlCols) {
      var s = '<div class="mtx-input" style="grid-template-columns:repeat(' + n + ',auto);pointer-events:none;padding:9px 12px">';
      for (var i = 0; i < n; i++) {
        for (var j = 0; j < n; j++) {
          var on = (hlRows && hlRows.indexOf(i) > -1) || (hlCols && hlCols.indexOf(j) > -1);
          var zero = M[i][j] === 0;
          s += '<div style="width:46px;height:32px;display:grid;place-content:center;border-radius:6px;font-family:var(--font-mono);font-size:13px;' +
            (on ? 'background:var(--primary-soft);border:1px solid var(--primary);color:var(--primary-600);font-weight:700' :
              (zero ? 'color:var(--ink-4)' : 'border:1px solid var(--line);color:var(--ink)')) + '">' + M[i][j] + '</div>';
        }
      }
      return s + '</div>';
    }

    function computeC() {
      var C = [];
      for (var i = 0; i < n; i++) {
        C[i] = [];
        for (var j = 0; j < n; j++) {
          var s = 0;
          for (var k = 0; k < n; k++) s += A[i][k] * B[k][j];
          C[i][j] = Math.round(s * 1000) / 1000;
        }
      }
      return C;
    }

    function renderMul() {
      clearHL(boxA); clearHL(boxB);
      var total = n * n;
      var k = Math.min(step, total - 1);
      var i = Math.floor(k / n), j = k % n;
      for (var c = 0; c < n; c++) hl(boxA, 'hl-a', i, c);
      for (var r = 0; r < n; r++) hl(boxB, 'hl-b', r, j);

      var C = computeC();
      var terms = [], sum = 0;
      for (var t = 0; t < n; t++) {
        terms.push(A[i][t] + '×' + B[t][j]);
        sum += A[i][t] * B[t][j];
      }
      sum = Math.round(sum * 1000) / 1000;

      var partial = C.map(function (row) { return row.slice(); });
      for (var q = k + 1; q < total; q++) partial[Math.floor(q / n)][q % n] = null;

      var html = '<div style="display:flex;gap:22px;flex-wrap:wrap;align-items:center">' +
        '<div><div style="font-size:10.5px;color:var(--ink-3);margin-bottom:5px;letter-spacing:.06em">A 的第 ' + (i + 1) + ' 行</div>' +
        matrixHTML(A, 'a', [i], null) + '</div>' +
        '<div style="font-size:17px;color:var(--ink-3)">×</div>' +
        '<div><div style="font-size:10.5px;color:var(--ink-3);margin-bottom:5px;letter-spacing:.06em">B 的第 ' + (j + 1) + ' 列</div>' +
        matrixHTML(B, 'b', null, [j]) + '</div>' +
        '<div style="font-size:17px;color:var(--ink-3)">=</div>' +
        '<div><div style="font-size:10.5px;color:var(--ink-3);margin-bottom:5px;letter-spacing:.06em">C（第 ' + (i + 1) + ' 行第 ' + (j + 1) + ' 列）</div>' +
        matrixHTML(partial.map(function (row) {
          return row.map(function (v) { return v === null ? '·' : v; });
        }), 'c', null, null) + '</div></div>';

      html += '<div style="margin-top:14px;padding:12px 14px;border-radius:11px;background:var(--primary-soft);border:1px solid var(--primary-line);font-family:var(--font-mono);font-size:13px;line-height:1.9">' +
        '<span style="color:var(--ink-3)">c<sub>' + (i + 1) + (j + 1) + '</sub> = </span>' +
        terms.map(function (t) { return '<span style="color:var(--primary-600);font-weight:700">' + t + '</span>'; }).join(' <span style="color:var(--ink-3)">+</span> ') +
        ' = <b style="color:var(--ink)">' + sum + '</b>' +
        '<div style="font-size:11.5px;color:var(--ink-3);margin-top:5px;font-family:var(--font-sans)">口诀：<b style="color:var(--ink-2)">左行右列，逐个相乘再相加</b>。A 的第 ' + (i + 1) + ' 行 · B 的第 ' + (j + 1) + ' 列，共 ' + n + ' 项。</div></div>';

      out.innerHTML = html;
      if (global.LA && global.LA.renderMath) global.LA.renderMath(out);
      prog.textContent = '第 ' + (k + 1) + ' / ' + total + ' 项（C 的第 ' + (i + 1) + ' 行第 ' + (j + 1) + ' 列）';
    }

    /* ——— 行列式展开 ——— */
    function detTerms() {
      if (n === 2) {
        return [
          { cells: [[0, 0], [1, 1]], expr: 'a₁₁a₂₂ = ' + A[0][0] + '×' + A[1][1], val: A[0][0] * A[1][1], sign: '+' },
          { cells: [[0, 1], [1, 0]], expr: 'a₁₂a₂₁ = ' + A[0][1] + '×' + A[1][0], val: A[0][1] * A[1][0], sign: '−' }
        ];
      }
      var perms = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]];
      var signs = [1, 1, 1, -1, -1, -1];
      var names = ['主对角线', '轮换', '轮换', '副向', '副向', '副向'];
      return perms.map(function (p, idx) {
        var cells = p.map(function (col, row) { return [row, col]; });
        var val = 1;
        p.forEach(function (col, row) { val *= A[row][col]; });
        return {
          cells: cells,
          expr: p.map(function (col, row) { return A[row][col]; }).join('×'),
          val: val, sign: signs[idx] > 0 ? '+' : '−', name: names[idx]
        };
      });
    }

    function det() {
      var t = detTerms(), s = 0;
      t.forEach(function (x) { s += (x.sign === '+' ? 1 : -1) * x.val; });
      return s;
    }

    function renderDet() {
      clearHL(boxA); clearHL(boxB);
      var terms = detTerms();
      var k = Math.min(step, terms.length - 1);
      var cur = terms[k];

      cur.cells.forEach(function (c) { hl(boxA, 'hl-a', c[0], c[1]); });

      var html = '<div style="display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start">' +
        '<div><div style="font-size:10.5px;color:var(--ink-3);margin-bottom:5px;letter-spacing:.06em">被展开的矩阵 A</div>' +
        matrixHTML(A, 'a', null, null) + '</div>' +
        '<div style="flex:1;min-width:230px">' +
        '<div style="font-size:10.5px;color:var(--ink-3);margin-bottom:5px;letter-spacing:.06em">逐项累加</div>' +
        '<div style="font-family:var(--font-mono);font-size:13px;line-height:2">' +
        terms.map(function (t, idx) {
          var on = idx === k, done = idx < k;
          return '<div style="padding:3px 8px;border-radius:6px;' +
            (on ? 'background:var(--primary-soft);color:var(--primary-600);font-weight:700' :
              (done ? 'color:var(--ink-3)' : 'opacity:.45')) + '">' +
            '<span style="display:inline-block;width:16px">' + (idx ? t.sign : t.sign === '+' ? '' : '−') + '</span>' +
            (idx ? ' ' : '') + t.expr + ' = ' + (Math.round(t.val * 1000) / 1000) + '</div>';
        }).join('') +
        '</div></div></div>';

      html += '<div style="margin-top:14px;padding:12px 14px;border-radius:11px;background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.28);font-size:12.5px;line-height:1.85">' +
        '<b style="color:var(--ink)">|A| = ' + (Math.round(det() * 1000) / 1000) + '</b>' +
        '<div style="color:var(--ink-3);margin-top:4px">' +
        (n === 2
          ? '二阶：<b>主对角线之积 − 副对角线之积</b>（口诀：沙路法则只对 2、3 阶成立）'
          : '三阶：6 项，<b>3 正 3 负</b> —— 主对角线方向 3 项取 +，副对角线方向 3 项取 −（沙路法则）') +
        '。当前高亮：<b>' + (cur.name || '') + '</b>' + (cur.sign === '+' ? ' 取 +' : ' 取 −') + '</div></div>';

      out.innerHTML = html;
      prog.textContent = '第 ' + (k + 1) + ' / ' + terms.length + ' 项';
    }

    function render() {
      var isMul = mode === 'mul';
      $('[data-lbl-b]', host).style.display = isMul ? '' : 'none';
      boxB.style.display = isMul ? '' : 'none';
      $('[data-op]', host).style.display = isMul ? '' : 'none';
      $('[data-lbl-a]', host).textContent = isMul ? '矩阵 A' : '矩阵 A（求 |A|）';
      if (isMul) renderMul(); else renderDet();
    }

    host.addEventListener('click', function (e) {
      var b;
      if ((b = e.target.closest('[data-m]'))) {
        mode = b.getAttribute('data-m'); step = 0;
        $$('[data-mode] button', host).forEach(function (x) { x.classList.toggle('on', x === b); });
        render(); return;
      }
      if ((b = e.target.closest('[data-n]'))) {
        n = +b.getAttribute('data-n');
        $$('[data-size] button', host).forEach(function (x) { x.classList.toggle('on', x === b); });
        resetMats(); return;
      }
      if (e.target.closest('[data-next]')) {
        var mx = mode === 'mul' ? n * n : detTerms().length;
        step = Math.min(step + 1, mx - 1); render(); return;
      }
      if (e.target.closest('[data-prev]')) { step = Math.max(0, step - 1); render(); return; }
      if (e.target.closest('[data-reset]')) { step = 0; resetMats(); return; }
      if (e.target.closest('[data-play]')) {
        var btn = e.target.closest('[data-play]');
        if (playing) { clearInterval(playing); playing = null; btn.textContent = '▶ 自动播放'; return; }
        btn.textContent = '⏸ 暂停';
        playing = setInterval(function () {
          var mx = mode === 'mul' ? n * n : detTerms().length;
          if (step >= mx - 1) {
            clearInterval(playing); playing = null;
            $('[data-play]', host).textContent = '▶ 自动播放';
            return;
          }
          step++; render();
        }, 1300);
        return;
      }
    });

    buildGrids();
    render();
  }

  /* ══════════════════════════════════════════════════════════
     工具 2：高斯消元
     ══════════════════════════════════════════════════════════ */
  function gaussLab(host) {
    var mode = 'rref';
    var M = [[2, 1, -1, 8], [-3, -1, 2, -11], [-2, 1, 2, -3]];
    var steps = [];
    var idx = 0;
    var timer = null;

    host.innerHTML =
      '<div class="tool">' +
      '<div class="tool-head"><h3>▤ 高斯消元分步演练</h3>' +
      '<div class="seg" data-mode><button class="on" data-m="rref">行最简形</button>' +
      '<button data-m="inv">求逆 [A|E]</button></div></div>' +
      '<div class="tool-body">' +
      '<div class="tool-row">' +
      '<span class="tool-label">增广矩阵 (A|b)</span>' +
      '<div class="mtx-input" data-mtx style="grid-template-columns:repeat(4,auto)"></div>' +
      '<button class="btn sm ghost" data-demo>换个例子</button>' +
      '</div>' +
      '<div data-stage style="margin:12px 0"></div>' +
      '<div class="tool-row" style="margin-bottom:10px">' +
      '<button class="btn primary" data-prev>← 上一步</button>' +
      '<button class="btn" data-next>下一步 →</button>' +
      '<button class="btn" data-play>▶ 自动播放</button>' +
      '<span style="font-size:11.5px;color:var(--ink-3)" data-prog></span>' +
      '</div>' +
      '<div class="step-log" data-log></div>' +
      '</div></div>';

    var box = $('[data-mtx]', host);
    var stage = $('[data-stage]', host);
    var log = $('[data-log]', host);
    var prog = $('[data-prog]', host);

    function buildGrid() {
      box.style.gridTemplateColumns = 'repeat(' + (mode === 'inv' ? 6 : 4) + ',auto)';
      box.innerHTML = '';
      if (mode === 'inv') {
        for (var i = 0; i < 3; i++) {
          for (var j = 0; j < 3; j++) box.appendChild(cell(i, j, M[i][j]));
          for (var k = 0; k < 3; k++) {
            var inp = document.createElement('input');
            inp.value = k === i ? 1 : 0;
            inp.disabled = true;
            inp.style.opacity = '.5';
            box.appendChild(inp);
          }
        }
      } else {
        for (var r = 0; r < 3; r++) {
          for (var c = 0; c < 4; c++) box.appendChild(cell(r, c, M[r][c]));
        }
      }
    }
    function cell(i, j, v) {
      var inp = document.createElement('input');
      inp.type = 'text'; inp.value = v;
      inp.dataset.i = i; inp.dataset.j = j;
      inp.addEventListener('input', function () {
        var nv = parseFloat(inp.value);
        M[i][j] = isNaN(nv) ? 0 : nv;
        compute();
      });
      return inp;
    }

    /* ——— 消元求解，记录每一步 ——— */
    function compute() {
      steps = [];
      var rows = mode === 'inv' ? 6 : 4;
      var cols = mode === 'inv' ? 6 : 4;
      var m = [[], [], []];
      for (var i = 0; i < 3; i++) {
        for (var j = 0; j < cols; j++) {
          m[i][j] = (mode === 'inv')
            ? (j < 3 ? parseFr(M[i][j]) : Fr(j - 3 === i ? 1 : 0))
            : parseFr(M[i][j]);
        }
      }
      var name = mode === 'inv' ? '[A | E]' : '(A | b)';
      steps.push({ desc: '初始矩阵 ' + name, m: cloneM(m, cols), kind: 'init' });

      var pivotRow = 0;
      var pivots = [];
      for (var col = 0; col < (mode === 'inv' ? 3 : 4) && pivotRow < 3; col++) {
        /* 选主元（部分主元：取绝对值最大，避免分数爆炸） */
        var best = -1, bestAbs = 0;
        for (var r = pivotRow; r < 3; r++) {
          var v = Math.abs(fnum(m[r][col]));
          if (v > bestAbs) { bestAbs = v; best = r; }
        }
        if (best === -1 || bestAbs < 1e-12) continue;

        if (best !== pivotRow) {
          var tmp = m[best]; m[best] = m[pivotRow]; m[pivotRow] = tmp;
          steps.push({
            desc: '交换 r' + (pivotRow + 1) + ' ↔ r' + (best + 1) + '：把主元换到 (' + (pivotRow + 1) + ',' + (col + 1) + ')',
            m: cloneM(m, cols), kind: 'swap'
          });
        }
        var pv = m[pivotRow][col];
        if (pv.n !== 1 || pv.d !== 1) {
          for (var j2 = 0; j2 < cols; j2++) m[pivotRow][j2] = fdiv(m[pivotRow][j2], pv);
          steps.push({
            desc: 'r' + (pivotRow + 1) + ' ÷ ' + fstr(pv) + '：把主元化为 1',
            m: cloneM(m, cols), kind: 'scale'
          });
        }
        for (var r2 = 0; r2 < 3; r2++) {
          if (r2 === pivotRow) continue;
          var f = m[r2][col];
          if (fisZero(f)) continue;
          for (var j3 = 0; j3 < cols; j3++) m[r2][j3] = fsub(m[r2][j3], fmul(f, m[pivotRow][j3]));
          steps.push({
            desc: 'r' + (r2 + 1) + ' − (' + fstr(f) + ')·r' + (pivotRow + 1) + '：消掉 (' + (r2 + 1) + ',' + (col + 1) + ') 处元素',
            m: cloneM(m, cols), kind: 'elim'
          });
        }
        pivots.push({ row: pivotRow, col: col });
        pivotRow++;
      }

      /* 结论 */
      var rankA, rankAug, concl;
      if (mode === 'inv') {
        var ok = pivots.filter(function (p) { return p.col < 3; }).length === 3;
        steps.push({
          desc: ok ? '左侧已化为 E → 右侧即为 A⁻¹' : '左侧出现零行 → A 不可逆（r(A) < 3）',
          m: cloneM(m, cols), kind: 'done'
        });
      } else {
        rankA = pivots.filter(function (p) { return p.col < 3; }).length;
        rankAug = rankA + (pivots.some(function (p) { return p.col === 3; }) ? 1 : 0);
        if (rankA < rankAug) concl = 'r(A) = ' + rankA + ' < r(A|b) = ' + rankAug + ' → <b>无解</b>';
        else if (rankA === 3) concl = 'r(A) = r(A|b) = 3 = n → <b>唯一解</b>';
        else concl = 'r(A) = r(A|b) = ' + rankA + ' < n = 3 → <b>无穷多解</b>，自由未知量 ' + (3 - rankA) + ' 个';
        steps.push({ desc: '结论：' + concl.replace(/<\/?b>/g, ''), m: cloneM(m, cols), kind: 'done', concl: concl });
      }

      idx = Math.min(idx, steps.length - 1);
      if (idx < 0) idx = 0;
      paint();
    }

    function cloneM(m, cols) {
      return m.map(function (row) {
        var o = [];
        for (var j = 0; j < cols; j++) o.push(row[j]);
        return o;
      });
    }

    function paint() {
      if (!steps.length) return;
      var s = steps[idx];
      var cols = s.m[0].length;

      var html = '<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start">' +
        '<div class="mtx-input" style="grid-template-columns:repeat(' + cols + ',auto);pointer-events:none">' +
        (function () {
          var o = '';
          for (var i = 0; i < s.m.length; i++) {
            for (var j = 0; j < cols; j++) {
              var v = s.m[i][j];
              var isPivotCol = j < 3;
              o += '<div style="min-width:44px;height:31px;display:grid;place-content:center;padding:0 6px;border-radius:6px;font-family:var(--font-mono);font-size:12.5px;' +
                (fisZero(v) ? 'color:var(--ink-4);border:1px solid var(--line)' :
                  'border:1px solid var(--line-2);color:var(--ink);background:rgba(255,255,255,.55)') + '">' +
                fstr(v) + '</div>';
            }
          }
          return o;
        })() + '</div>' +
        '<div style="flex:1;min-width:200px">' +
        '<div style="font-size:13px;line-height:1.7;color:var(--ink-2)"><b>第 ' + (idx + 1) + ' 步</b>　' + s.desc + '</div>' +
        (s.concl ? '<div style="margin-top:8px;padding:9px 12px;border-radius:9px;background:var(--primary-soft);border:1px solid var(--primary-line);font-size:12.5px">' + s.concl + '</div>' : '') +
        '</div></div>';
      stage.innerHTML = html;
      prog.textContent = idx + 1 + ' / ' + steps.length;

      log.innerHTML = steps.map(function (st, i) {
        return '<div class="sl ' + (i === idx ? 'cur' : (i > idx ? 'dim' : '')) + '">' +
          '<b>' + (i + 1) + '</b><span>' + st.desc + '</span></div>';
      }).join('');
      var cur = log.querySelector('.sl.cur');
      if (cur) cur.scrollIntoView({ block: 'nearest' });
    }

    host.addEventListener('click', function (e) {
      var b;
      if ((b = e.target.closest('[data-m]'))) {
        mode = b.getAttribute('data-m');
        $$('[data-mode] button', host).forEach(function (x) { x.classList.toggle('on', x === b); });
        idx = 0; buildGrid(); compute(); return;
      }
      if (e.target.closest('[data-next]')) { idx = Math.min(idx + 1, steps.length - 1); paint(); return; }
      if (e.target.closest('[data-prev]')) { idx = Math.max(0, idx - 1); paint(); return; }
      if (e.target.closest('[data-demo]')) {
        var demos = [
          [[2, 1, -1, 8], [-3, -1, 2, -11], [-2, 1, 2, -3]],
          [[1, 1, 1, 6], [2, -1, 1, 3], [3, 2, -1, 4]],
          [[1, 2, 3, 1], [2, 4, 6, 2], [1, 1, 1, 1]],
          [[1, 2, -1, 2], [2, 5, 2, 5], [3, 7, 1, 7]]
        ];
        M = JSON.parse(JSON.stringify(demos[Math.floor(Math.random() * demos.length)]));
        idx = 0; buildGrid(); compute(); return;
      }
      if (e.target.closest('[data-play]')) {
        var btn = e.target.closest('[data-play]');
        if (timer) { clearInterval(timer); timer = null; btn.textContent = '▶ 自动播放'; return; }
        btn.textContent = '⏸ 暂停';
        timer = setInterval(function () {
          if (idx >= steps.length - 1) {
            clearInterval(timer); timer = null;
            var p = $('[data-play]', host); if (p) p.textContent = '▶ 自动播放';
            return;
          }
          idx++; paint();
        }, 1200);
        return;
      }
    });

    buildGrid();
    compute();
  }

  /* ══════════════════════════════════════════════════════════
     工具 3：2D 线性变换 & 特征向量
     ══════════════════════════════════════════════════════════ */
  function geoLab(host) {
    var M = { a: 1.5, b: 0.5, c: 0.5, d: 1.5 };
    var canvas, ctx, W = 520, H = 520, drag = null;

    host.innerHTML =
      '<div class="tool"><div class="tool-head"><h3>◈ 2D 线性变换 & 特征向量画板</h3>' +
      '<div class="seg" data-preset>' +
      '<button data-p="1.5,0.5,0.5,1.5">对称拉伸</button>' +
      '<button data-p="1,1,0,1">剪切</button>' +
      '<button data-p="0,-1,1,0">旋转90°</button>' +
      '<button data-p="2,0,0,0.5">缩放</button>' +
      '<button data-p="1,2,2,4">投影(降维)</button>' +
      '</div></div>' +
      '<div class="tool-body"><div class="geo-wrap">' +
      '<div class="geo-canvas-box"><canvas id="geoCanvas"></canvas></div>' +
      '<div class="geo-side">' +
      '<div style="font-size:11px;color:var(--ink-3);letter-spacing:.06em;margin-bottom:6px">矩阵 A（拖动箭头端点也能改）</div>' +
      '<div class="mtx-input" style="grid-template-columns:repeat(2,auto);margin-bottom:12px">' +
      '<input data-k="a" type="text" value="1.5"><input data-k="b" type="text" value="0.5">' +
      '<input data-k="c" type="text" value="0.5"><input data-k="d" type="text" value="1.5"></div>' +
      '<div class="geo-readout" data-readout></div>' +
      '<div class="geo-legend">' +
      '<span><i style="background:#F43F5E"></i>e₁ 的像（A 的第 1 列）</span>' +
      '<span><i style="background:#0E9BA5"></i>e₂ 的像（A 的第 2 列）</span>' +
      '<span><i style="background:#F59E08"></i>特征向量方向（λ 为实）</span>' +
      '<span><i style="background:rgba(108,92,231,.6)"></i>变形后的网格 / 单位正方形像</span>' +
      '</div></div></div></div></div>';

    canvas = $('#geoCanvas', host);
    ctx = canvas.getContext('2d');

    function resize() {
      var rect = canvas.parentNode.getBoundingClientRect();
      var size = Math.max(260, Math.min(rect.width, 520));
      var dpr = window.devicePixelRatio || 1;
      W = size; H = size;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.height = size + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    var RANGE = 3.2;
    function scale() { return Math.min(W, H) / (2 * RANGE); }
    function toPx(x, y) {
      var s = scale();
      return [W / 2 + x * s, H / 2 - y * s];
    }

    function drawGrid() {
      var s = scale();
      ctx.lineWidth = 1;
      for (var i = -8; i <= 8; i++) {
        if (i === 0) continue;
        ctx.strokeStyle = ink(0.055);
        ctx.beginPath();
        ctx.moveTo(toPx(i, -8)[0], toPx(i, -8)[1]);
        ctx.lineTo(toPx(i, 8)[0], toPx(i, 8)[1]);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(toPx(-8, i)[0], toPx(-8, i)[1]);
        ctx.lineTo(toPx(8, i)[0], toPx(8, i)[1]);
        ctx.stroke();
      }
    }

    function drawAxes() {
      ctx.strokeStyle = ink(0.22);
      ctx.lineWidth = 1.4;
      var o = toPx(0, 0);
      ctx.beginPath(); ctx.moveTo(0, o[1]); ctx.lineTo(W, o[1]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(o[0], 0); ctx.lineTo(o[0], H); ctx.stroke();
    }

    function arrow(x1, y1, x2, y2, color, width) {
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width || 2.2;
      ctx.beginPath();
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      var ang = Math.atan2(y2 - y1, x2 - x1);
      var hl = 9;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - hl * Math.cos(ang - 0.4), y2 - hl * Math.sin(ang - 0.4));
      ctx.lineTo(x2 - hl * Math.cos(ang + 0.4), y2 - hl * Math.sin(ang + 0.4));
      ctx.closePath();
      ctx.fill();
    }

    function drawTransformedGrid() {
      var s = scale();
      ctx.save();
      ctx.strokeStyle = 'rgba(108,92,231,.30)';
      ctx.lineWidth = 1;
      for (var i = -6; i <= 6; i++) {
        for (var axis = 0; axis < 2; axis++) {
          var p1 = axis === 0 ? [i, -6] : [-6, i];
          var p2 = axis === 0 ? [i, 6] : [6, i];
          var q1 = apply(p1[0], p1[1]);
          var q2 = apply(p2[0], p2[1]);
          ctx.beginPath();
          ctx.moveTo(toPx(q1[0], q1[1])[0], toPx(q1[0], q1[1])[1]);
          ctx.lineTo(toPx(q2[0], q2[1])[0], toPx(q2[0], q2[1])[1]);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    function apply(x, y) {
      return [M.a * x + M.b * y, M.c * x + M.d * y];
    }

    function drawUnitSquare() {
      var pts = [[0, 0], [1, 0], [1, 1], [0, 1]].map(function (p) { return apply(p[0], p[1]); });
      ctx.beginPath();
      pts.forEach(function (p, i) {
        var q = toPx(p[0], p[1]);
        if (i === 0) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]);
      });
      ctx.closePath();
      ctx.fillStyle = 'rgba(108,92,231,.16)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(108,92,231,.65)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      /* 原单位正方形（虚线） */
      ctx.beginPath();
      [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(function (p, i) {
        var q = toPx(p[0], p[1]);
        if (i === 0) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]);
      });
      ctx.closePath();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = ink(0.25);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function eig() {
      var tr = M.a + M.d, dt = M.a * M.d - M.b * M.c;
      var disc = tr * tr - 4 * dt;
      if (disc < 0) return { real: false, tr: tr, dt: dt };
      var s = Math.sqrt(disc);
      var l1 = (tr + s) / 2, l2 = (tr - s) / 2;
      var vecs = [];
      [l1, l2].forEach(function (l) {
        var vx, vy;
        if (Math.abs(M.b) > 1e-9) { vx = M.b; vy = l - M.a; }
        else if (Math.abs(M.c) > 1e-9) { vx = l - M.d; vy = M.c; }
        else { vx = (Math.abs(l - M.a) < 1e-9) ? 1 : 0; vy = (Math.abs(l - M.d) < 1e-9) ? 1 : 0; }
        var n = Math.hypot(vx, vy);
        if (n < 1e-9) { vx = 1; vy = 0; n = 1; }
        vecs.push({ l: l, x: vx / n, y: vy / n });
      });
      return { real: true, tr: tr, dt: dt, vecs: vecs, l1: l1, l2: l2, disc: disc };
    }

    function drawEigen(E) {
      if (!E.real) return;
      var o = toPx(0, 0);
      E.vecs.forEach(function (v, i) {
        var L = 6;
        var p1 = toPx(-v.x * L, -v.y * L), p2 = toPx(v.x * L, v.y * L);
        ctx.save();
        ctx.setLineDash([7, 5]);
        ctx.strokeStyle = 'rgba(245,158,8,.75)';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
        ctx.restore();
        /* 单位特征向量箭头 */
        arrow(o[0], o[1], toPx(v.x, v.y)[0], toPx(v.x, v.y)[1], 'rgba(245,158,8,.95)', 2);
      });
    }

    function drawVectors() {
      var o = toPx(0, 0);
      var p1 = toPx(M.a, M.c), p2 = toPx(M.b, M.d);
      arrow(o[0], o[1], p1[0], p1[1], '#F43F5E', 2.6);
      arrow(o[0], o[1], p2[0], p2[1], '#0E9BA5', 2.6);
      /* 端点把手 */
      [[p1, '#F43F5E'], [p2, '#0E9BA5']].forEach(function (x) {
        ctx.beginPath();
        ctx.arc(x[0][0], x[0][1], 5.5, 0, Math.PI * 2);
        ctx.fillStyle = x[1];
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1.8;
        ctx.stroke();
      });
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      drawGrid();
      drawTransformedGrid();
      drawUnitSquare();
      var E = eig();
      drawEigen(E);
      drawAxes();
      drawVectors();
      paintReadout(E);
    }

    function paintReadout(E) {
      var ro = $('[data-readout]', host);
      if (!ro) return;
      var dt = M.a * M.d - M.b * M.c;
      var tr = M.a + M.d;
      var fmt = function (x) { return (Math.round(x * 1000) / 1000).toFixed(3).replace(/\.?0+$/, '') || '0'; };
      var eigTxt;
      if (!E.real) {
        eigTxt = '<div class="gr"><span>特征值</span><b style="font-size:11px">无实特征值（旋转型）</b></div>';
      } else {
        eigTxt = '<div class="gr"><span>λ₁ / λ₂</span><b>' + fmt(E.l1) + ' / ' + fmt(E.l2) + '</b></div>';
      }
      ro.innerHTML =
        '<div class="gr"><span>det A</span><b>' + fmt(dt) + '</b></div>' +
        '<div class="gr"><span>|det A| = 面积倍数</span><b>' + fmt(Math.abs(dt)) + '</b></div>' +
        '<div class="gr"><span>tr A</span><b>' + fmt(tr) + '</b></div>' +
        eigTxt +
        '<div class="gr" style="border-bottom:0"><span>是否可逆</span><b style="color:' + (Math.abs(dt) < 1e-9 ? '#D42848' : '#068A5C') + '">' +
        (Math.abs(dt) < 1e-9 ? '不可逆（压扁了）' : '可逆') + '</b></div>' +
        (E.real && Math.abs(dt) < 1e-9 ? '<div style="font-size:11px;color:var(--ink-3);margin-top:6px;line-height:1.6">det = 0 ⟺ 平面被压成一条线 ⟺ 存在非零向量被映到 0 ⟺ 有特征值 0 ⟺ A 不可逆。这五个说法是同一件事。</div>' : '');
    }

    /* ——— 交互 ——— */
    function setFromInputs() {
      $$('input[data-k]', host).forEach(function (i) {
        var v = parseFloat(i.value);
        M[i.getAttribute('data-k')] = isNaN(v) ? 0 : v;
      });
      draw();
    }
    host.addEventListener('input', function (e) {
      if (e.target.matches('input[data-k]')) setFromInputs();
    });
    host.addEventListener('click', function (e) {
      var p = e.target.closest('[data-p]');
      if (!p) return;
      var v = p.getAttribute('data-p').split(',').map(Number);
      M = { a: v[0], b: v[1], c: v[2], d: v[3] };
      $$('input[data-k]', host).forEach(function (i) { i.value = M[i.getAttribute('data-k')]; });
      draw();
    });

    function pos(ev) {
      var r = canvas.getBoundingClientRect();
      var cx = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left;
      var cy = (ev.touches ? ev.touches[0].clientY : ev.clientY) - r.top;
      var s = scale();
      return { x: (cx - W / 2) / s, y: -(cy - H / 2) / s, px: cx, py: cy };
    }
    function near(p, x, y) {
      var q = toPx(x, y);
      return Math.hypot(p.px - q[0], p.py - q[1]) < 16;
    }
    function down(ev) {
      var p = pos(ev);
      if (near(p, M.a, M.c)) drag = 'e1';
      else if (near(p, M.b, M.d)) drag = 'e2';
      if (drag) ev.preventDefault();
    }
    function move(ev) {
      if (!drag) return;
      ev.preventDefault();
      var p = pos(ev);
      var rx = Math.round(p.x * 10) / 10, ry = Math.round(p.y * 10) / 10;
      if (drag === 'e1') { M.a = rx; M.c = ry; } else { M.b = rx; M.d = ry; }
      $$('input[data-k]', host).forEach(function (i) { i.value = M[i.getAttribute('data-k')]; });
      draw();
    }
    function up() { drag = null; }

    canvas.addEventListener('mousedown', down);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    canvas.addEventListener('touchstart', down, { passive: false });
    canvas.addEventListener('touchmove', move, { passive: false });
    canvas.addEventListener('touchend', up);

    /* 主题切换后重绘 */
    window.addEventListener('la-theme', function () { draw(); });

    setTimeout(resize, 30);
    window.addEventListener('resize', function () { if (document.body.contains(canvas)) resize(); });
  }

  global.LA_LAB = { matrix: matrixLab, gauss: gaussLab, geo: geoLab };

})(window);
