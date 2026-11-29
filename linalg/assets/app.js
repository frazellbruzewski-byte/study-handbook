/* ============================================================
   assets/app.js  —  应用核心：路由 / 渲染 / 交互 / 搜索 / 设置
   事件策略：所有视图事件统一委托到 #view，只挂一次。
   ============================================================ */
(function (global) {
  'use strict';

  var D = global.LINALG_DATA || {};
  var Store = global.LAStore;
  var SYL = D.syllabus;
  var SECTIONS = D.flatSections || [];
  var BYID = {};
  SECTIONS.forEach(function (s) { BYID[s.id] = s; });
  var CHBYID = {};
  (SYL.chapters || []).forEach(function (c) { CHBYID[c.id] = c; });

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function stripHTML(s) {
    return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\$+/g, ' ').replace(/\\[a-zA-Z]+/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  /* 把 LaTeX 残片转成可读纯文本，用于真题引用等「不做公式渲染」的位置 */
  var SUBD = '₀₁₂₃₄₅₆₇₈₉';
  function texPlain(s) {
    return stripHTML(s)
      .replace(/\^\{?[Tt]\}?/g, 'ᵀ').replace(/\^\{?2\}?/g, '²').replace(/\^\{?3\}?/g, '³')
      .replace(/_\{\s*(\d)\s*\}/g, function (_, d) { return SUBD[+d]; })
      .replace(/_(\d)/g, function (_, d) { return SUBD[+d]; })
      .replace(/[{}_^]/g, '').replace(/\\+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function debounce(fn, ms) {
    var t; return function () {
      var a = arguments, c = this; clearTimeout(t);
      t = setTimeout(function () { fn.apply(c, a); }, ms);
    };
  }

  var FREQ = {
    fire: { cls: 'fire', label: '🔥 必考' },
    star: { cls: 'star', label: '⭐ 高频' },
    basic: { cls: 'basic', label: '📌 基础' },
    optional: { cls: 'optional', label: '🔎 选学' }
  };
  var STATUS = { none: '未开始', doing: '学习中', mastered: '已掌握', review: '需复习' };

  /* ══════════════════════════════════════════════════════════
     1. 数学公式渲染
     ══════════════════════════════════════════════════════════ */
  function renderMath(root) {
    if (!root) return;
    if (!global.__KATEX_OK) { markMathFallback(root); return; }
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);

    nodes.forEach(function (node) {
      var txt = node.nodeValue;
      if (!txt || txt.indexOf('$') === -1) return;
      var parent = node.parentNode;
      if (!parent) return;
      var tag = parent.nodeName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'CODE' || tag === 'PRE') return;
      if (parent.closest && parent.closest('.katex, .tex-raw, .no-math, .code-box')) return;

      var re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
      var frag = document.createDocumentFragment();
      var last = 0, m, hit = false;

      while ((m = re.exec(txt))) {
        hit = true;
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        var isBlock = !!m[1];
        var tex = (isBlock ? m[1] : m[2]).trim();
        var box = document.createElement(isBlock ? 'div' : 'span');
        box.className = isBlock ? 'katex-block' : 'katex-inline';
        try {
          box.innerHTML = global.katex.renderToString(tex, {
            displayMode: isBlock, throwOnError: false, strict: false, trust: false, output: 'html'
          });
        } catch (e) {
          box.className = 'tex-raw';
          box.textContent = (isBlock ? '$$' : '$') + tex + (isBlock ? '$$' : '$');
        }
        frag.appendChild(box);
        last = re.lastIndex;
      }
      if (!hit) return;
      if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
      parent.replaceChild(frag, node);
    });
  }
  function markMathFallback(root) {
    if (!root || !root.querySelector || root.querySelector('.math-fallback-tip')) return;
    var t = document.createElement('div');
    t.className = 'math-fallback-tip no-print';
    t.style.cssText = 'margin:12px 0;padding:10px 14px;border-radius:10px;background:rgba(245,158,8,.12);border:1px solid rgba(245,158,8,.3);font-size:12.5px;color:#8a5b00';
    t.textContent = '⚠️ 数学公式库（KaTeX）加载失败，页面上的 $...$ 会显示为原始代码。请联网后刷新。';
    if (root.firstChild) root.insertBefore(t, root.firstChild); else root.appendChild(t);
  }
  function rerenderMath() { if (global.__KATEX_OK) route(); }
  function mathFallbackWarn() { markMathFallback($('#view')); }

  /* ══════════════════════════════════════════════════════════
     2. 迷你 Markdown
     ══════════════════════════════════════════════════════════ */
  function md(src) {
    if (!src) return '';
    var out = esc(src).replace(/\r\n/g, '\n');
    return out.split(/\n{2,}/).map(function (b) {
      var t = b.trim();
      if (!t) return '';
      if (/^```/.test(t)) {
        return '<pre style="background:rgba(27,24,48,.05);padding:10px 12px;border-radius:8px;overflow:auto;font-size:12px"><code>' +
          t.replace(/^```\w*\n?/, '').replace(/```$/, '') + '</code></pre>';
      }
      if (/^###\s/.test(t)) return '<h4>' + inline(t.replace(/^###\s/, '')) + '</h4>';
      if (/^##\s/.test(t)) return '<h3>' + inline(t.replace(/^##\s/, '')) + '</h3>';
      if (/^#\s/.test(t)) return '<h2>' + inline(t.replace(/^#\s/, '')) + '</h2>';
      if (/^>\s/.test(t)) return '<blockquote style="margin:0 0 10px;padding:6px 12px;border-left:3px solid var(--primary);color:var(--ink-3)">' +
        inline(t.replace(/^>\s?/gm, '')) + '</blockquote>';
      if (/^(-{3,}|\*{3,})$/.test(t)) return '<hr>';
      if (/^([-*+])\s/.test(t)) {
        return '<ul style="padding-left:1.2em;margin:0 0 10px">' + t.split('\n').map(function (l) {
          return '<li>' + inline(l.replace(/^([-*+])\s/, '')) + '</li>';
        }).join('') + '</ul>';
      }
      if (/^\d+\.\s/.test(t)) {
        return '<ol style="padding-left:1.2em;margin:0 0 10px">' + t.split('\n').map(function (l) {
          return '<li>' + inline(l.replace(/^\d+\.\s/, '')) + '</li>';
        }).join('') + '</ol>';
      }
      return '<p style="margin:0 0 10px">' + inline(t).replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }
  function inline(s) {
    return s
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }

  /* ══════════════════════════════════════════════════════════
     3. 主题 / 冲刺 / 倒计时
     ══════════════════════════════════════════════════════════ */
  var THEMES = ['light', 'dark', 'sepia'];
  var THEME_LABEL = { light: '浅色', dark: '深色', sepia: '护眼' };

  function applyTheme(t) {
    if (THEMES.indexOf(t) === -1) t = 'light';
    document.documentElement.setAttribute('data-theme', t);
    var btn = $('#themeBtn');
    if (btn) btn.textContent = t === 'dark' ? '◑' : (t === 'sepia' ? '◒' : '◐');
    var mt = document.querySelector('meta[name="theme-color"]');
    if (mt) mt.setAttribute('content', t === 'dark' ? '#0F0D1A' : (t === 'sepia' ? '#F7F1E3' : '#FBFAFD'));
  }
  function cycleTheme() {
    var cur = Store.state.settings.theme || 'light';
    var next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
    Store.state.settings.theme = next;
    Store.persist();
    applyTheme(next);
    $$('[data-theme-set]').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-theme-set') === next); });
    toast('主题：' + THEME_LABEL[next], 'info');
  }

  function applySprint(on) {
    document.body.classList.toggle('sprint', !!on);
    var b = $('#sprintBtn');
    if (b) b.classList.toggle('on', !!on);
  }
  function toggleSprint() {
    var v = !Store.state.settings.sprint;
    Store.state.settings.sprint = v;
    Store.persist();
    applySprint(v);
    var sw = $('#sprintSwitch');
    if (sw) sw.classList.toggle('on', v);
    toast(v ? '⚡ 冲刺模式：只留公式 · SOP · 易错坑 · 真题' : '已退出冲刺模式', v ? 'info' : 'ok');
    if (currentRoute[0] === 's') route();
  }

  function daysLeft() {
    var ed = Store.state.settings.examDate;
    if (!ed) return null;
    var t = new Date(ed + 'T00:00:00');
    var now = new Date(); now.setHours(0, 0, 0, 0);
    return Math.round((t - now) / 864e5);
  }
  function paintCountdown() {
    var n = daysLeft();
    var num = $('#cdNum'), chip = $('#countdownChip');
    if (!num || !chip) return;
    var unit = chip.querySelector('.cd-unit');
    if (n === null) { num.textContent = '--'; unit.textContent = '天'; }
    else if (n > 0) { num.textContent = n; unit.textContent = '天'; }
    else if (n === 0) { num.textContent = '今'; unit.textContent = '天'; }
    else { num.textContent = Math.abs(n); unit.textContent = '天前'; }
    chip.classList.toggle('urgent', n !== null && n <= 14);
    chip.title = n === null ? '点击设置考试日期'
      : (n >= 0 ? '距离考试还有 ' + n + ' 天（点击修改）' : '考试已过 ' + Math.abs(n) + ' 天（点击修改）');
  }

  /* ══════════════════════════════════════════════════════════
     4. Toast / Dialog
     ══════════════════════════════════════════════════════════ */
  function toast(msg, kind) {
    var box = $('#toasts'); if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (kind || '');
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { el.remove(); }, 260);
    }, 2400);
  }

  function dialog(opts) {
    return new Promise(function (resolve) {
      var m = $('#dialog'), title = $('#dlgTitle'), body = $('#dlgBody'), foot = $('#dlgFoot');
      title.textContent = opts.title || '提示';
      body.innerHTML = opts.body || '';
      foot.innerHTML = '';
      var done = function (v) { m.hidden = true; resolve(v); };
      (opts.buttons || [{ label: '知道了', value: true, cls: 'primary' }]).forEach(function (b) {
        var btn = document.createElement('button');
        btn.className = 'btn ' + (b.cls || '');
        btn.textContent = b.label;
        btn.onclick = function () { done(b.value === undefined ? true : b.value); };
        foot.appendChild(btn);
      });
      m.hidden = false;
      var f = m.querySelector('input.field');
      if (f) setTimeout(function () { f.focus(); }, 60);
      $$('[data-close]', m).forEach(function (x) { x.onclick = function () { done(null); }; });
    });
  }

  function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt);
    return new Promise(function (res, rej) {
      try {
        var ta = document.createElement('textarea');
        ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); ta.remove(); res();
      } catch (e) { rej(e); }
    });
  }

  /* ══════════════════════════════════════════════════════════
     5. 路由
     ══════════════════════════════════════════════════════════ */
  var currentRoute = [];
  var examTimerId = null;

  function parseHash() {
    var h = (location.hash || '#/home').replace(/^#/, '');
    var parts = h.split('/').filter(Boolean);
    return parts.length ? parts : ['home'];
  }
  function go(hash) { location.hash = hash; }

  function route() {
    if (examTimerId) { clearInterval(examTimerId); examTimerId = null; }
    var parts = parseHash();
    currentRoute = parts;
    var view = $('#view');
    if (!view) return;
    var t = parts[0];

    if (t === 'home') view.innerHTML = viewHome();
    else if (t === 'ch') view.innerHTML = viewChapter(parts[1]);
    else if (t === 's') view.innerHTML = viewSection(parts[1]);
    else if (t === 'lab') view.innerHTML = viewLab(parts[1]);
    else if (t === 'exam') view.innerHTML = viewExam(parts[1]);
    else if (t === 'wrong') view.innerHTML = viewWrong();
    else if (t === 'review') view.innerHTML = viewReview();
    else if (t === 'settings') view.innerHTML = viewSettings();
    else view.innerHTML = viewHome();

    renderMath(view);
    afterRender(parts);
    paintCrumb(parts);
    paintNavActive(parts);
    refreshChrome();
    window.scrollTo(0, 0);
    try { view.focus({ preventScroll: true }); } catch (e) {}

    if (t === 'lab') mountLab(parts[1]);
  }

  function paintCrumb(parts) {
    var c = $('#crumb'), txt = '学习仪表盘';
    if (parts[0] === 'ch') {
      var ch = CHBYID['ch' + parts[1]];
      txt = ch ? (ch.num === '序' ? '序章' : '第 ' + parseInt(parts[1], 10) + ' 章') + ' · ' + ch.title : txt;
    } else if (parts[0] === 's') {
      var s = BYID[parts[1]]; txt = s ? s.id + ' · ' + s.title : txt;
    } else if (parts[0] === 'lab') txt = '可视化实验室';
    else if (parts[0] === 'exam') txt = '真题模拟区';
    else if (parts[0] === 'wrong') txt = '错题本';
    else if (parts[0] === 'review') txt = '今日复习';
    else if (parts[0] === 'settings') txt = '同步与设置';
    c.innerHTML = '<b>' + esc(txt) + '</b>';
    document.title = txt + ' · 线性代数通关手册';
  }

  function paintNavActive(parts) {
    $$('.nav-item').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-route') === parts[0]);
    });
    $$('.sec-link').forEach(function (a) {
      a.classList.toggle('active', parts[0] === 's' && a.getAttribute('data-sid') === parts[1]);
    });
    if (parts[0] === 's') {
      var s = BYID[parts[1]];
      if (s) {
        var g = $('.ch-group[data-ch="' + s.chapterId + '"]');
        if (g && !g.classList.contains('open')) g.classList.add('open');
      }
    }
  }

  /* ══════════════════════════════════════════════════════════
     6. 侧边栏
     ══════════════════════════════════════════════════════════ */
  function buildNav() {
    var host = $('#navChapters');
    var open = ['ch0'];
    try { open = JSON.parse(localStorage.getItem('linalg.openCh') || '["ch0"]') || ['ch0']; } catch (e) {}

    host.innerHTML = SYL.chapters.map(function (ch) {
      var isOpen = open.indexOf(ch.id) !== -1;
      var secs = ch.sections.map(function (s) {
        return '<a class="sec-link" href="#/s/' + s.id + '" data-sid="' + s.id + '">' +
          '<span class="st-dot" data-dot="' + s.id + '"></span>' +
          '<span class="sl-num">' + s.id + '</span>' +
          '<span class="sl-t">' + esc(s.title) + '</span></a>';
      }).join('');
      return '<div class="ch-group' + (isOpen ? ' open' : '') + '" data-ch="' + ch.id + '">' +
        '<button class="ch-head"><span class="chev">▶</span>' +
        '<span class="ch-num">' + ch.num + '</span>' +
        '<span class="ch-title">' + esc(ch.title) + '</span>' +
        '<span class="ch-pct" data-chpct="' + ch.id + '">0%</span></button>' +
        '<div class="ch-secs">' + secs + '</div></div>';
    }).join('');

    $$('.ch-head', host).forEach(function (b) {
      b.addEventListener('click', function () {
        b.parentNode.classList.toggle('open');
        try {
          localStorage.setItem('linalg.openCh', JSON.stringify(
            $$('.ch-group.open').map(function (x) { return x.getAttribute('data-ch'); })));
        } catch (e) {}
      });
    });
  }

  function refreshChrome() {
    var st = Store.stats();
    var ring = $('#sideRing');
    if (ring) ring.innerHTML = ringSVG(st.pct, 38, 3.2, 'rm-txt', st.pct + '%');
    var pt = $('#sideProgTxt');
    if (pt) pt.textContent = st.mastered + ' / ' + st.total + ' 节';

    SYL.chapters.forEach(function (ch) {
      var cs = Store.chapterStats(ch);
      var e = $('[data-chpct="' + ch.id + '"]');
      if (e) { e.textContent = cs.pct + '%'; e.classList.toggle('done', cs.pct === 100); }
    });

    SECTIONS.forEach(function (s) {
      var d = $('[data-dot="' + s.id + '"]');
      if (d) {
        var status = (Store.state.sections[s.id] || {}).status || 'none';
        d.className = 'st-dot' + (status === 'none' ? '' : ' ' + status);
      }
    });

    var nb = $('#navWrongBadge'); if (nb) nb.textContent = st.wrong ? st.wrong : '';
    var rb = $('#navReviewBadge'); if (rb) rb.textContent = st.due ? st.due : '';
    var eb = $('#navExamBadge');
    if (eb) {
      var n = Object.keys(Store.state.exam).length;
      eb.textContent = n ? n : '';
    }
    paintCountdown();
  }

  function ringSVG(pct, size, sw, innerCls, innerTxt) {
    var r = (size - sw) / 2, c = 2 * Math.PI * r;
    var off = c * (1 - clamp(pct, 0, 100) / 100);
    var id = 'g' + Math.random().toString(36).slice(2, 7);
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#887CF6"/><stop offset=".55" stop-color="#6C5CE7"/>' +
      '<stop offset="1" stop-color="#F43F5E"/></linearGradient></defs>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" ' +
      'stroke="rgba(128,122,151,.18)" stroke-width="' + sw + '"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" ' +
      'stroke="url(#' + id + ')" stroke-width="' + sw + '" stroke-linecap="round" ' +
      'stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '" ' +
      'style="transition:stroke-dashoffset .9s cubic-bezier(.22,.61,.36,1)"/></svg>' +
      (innerCls ? '<div class="' + innerCls + '">' + (innerTxt || '') + '</div>' : '');
  }

  /* ══════════════════════════════════════════════════════════
     7. 内容访问
     ══════════════════════════════════════════════════════════ */
  function content(sid) {
    var s = BYID[sid]; if (!s) return null;
    var bank = D[s.chapterId];
    return (bank && bank.sections && bank.sections[sid]) || null;
  }
  function examIndex() {
    if (D.__examIdx) return D.__examIdx;
    var idx = {};
    ((D.exams && D.exams.papers) || []).forEach(function (p) {
      (p.sections || []).forEach(function (sec) {
        (sec.items || []).forEach(function (it, i) {
          idx[p.id + '#' + (it.id != null ? it.id : i)] = { paper: p, sec: sec, item: it };
        });
      });
    });
    D.__examIdx = idx;
    return idx;
  }

  /* ══════════════════════════════════════════════════════════
     8. 首页
     ══════════════════════════════════════════════════════════ */
  function viewHome() {
    var st = Store.stats();
    var n = daysLeft();
    var due = Store.dueWrong();
    var recent = Object.keys(Store.state.sections).map(function (k) {
      return { id: k, st: Store.state.sections[k] };
    }).filter(function (x) { return BYID[x.id]; })
      .sort(function (a, b) { return b.st.updatedAt - a.st.updatedAt; }).slice(0, 3);

    var greet = n === null ? '按自己的节奏走' :
      (n > 0 ? '距离考试还有 ' + n + ' 天' : (n === 0 ? '就是今天，稳住' : '考试已结束'));

    var big5 = (D.bigFive || []).map(function (b) {
      return '<a class="todo" href="#/s/' + b.sec + '">' +
        '<span class="todo-ico">' + b.n + '</span>' +
        '<span class="todo-body"><b>' + esc(b.title) + '</b><span>' + esc(b.desc) + '</span></span>' +
        '<span class="todo-tag">' + b.score + '</span></a>';
    }).join('');

    var chBars = SYL.chapters.map(function (ch) {
      var cs = Store.chapterStats(ch);
      return '<div class="cb"><span class="cb-n">' + ch.num + '</span>' +
        '<div class="cb-mid"><div class="cb-t">' + esc(ch.title) + '</div>' +
        '<div class="cb-track"><div class="cb-fill' + (cs.pct === 100 ? ' full' : '') + '" style="width:' + cs.pct + '%"></div></div></div>' +
        '<span class="cb-pct">' + cs.mastered + '/' + cs.total + '</span></div>';
    }).join('');

    var dueBlock = due.length ? due.slice(0, 4).map(function (w) {
      var s = BYID[w.secId];
      return '<a class="todo" href="#/review">' +
        '<span class="todo-ico" style="background:rgba(244,63,94,.12);color:#D42848">↻</span>' +
        '<span class="todo-body"><b>' + esc(stripHTML(w.stem).slice(0, 34)) + '…</b>' +
        '<span>' + esc(s ? s.id + ' ' + s.title : (w.secId || '')) + ' · 第 ' + ((w.stage || 0) + 1) + ' 轮</span></span>' +
        '<span class="todo-tag" style="background:rgba(244,63,94,.12);color:#D42848">待复习</span></a>';
    }).join('') : '<div class="empty"><span class="e-ico">✓</span><p>今天没有到期的复习卡。做几道自测，系统会自动排艾宾浩斯复习。</p></div>';

    var recentBlock = recent.length ? recent.map(function (r) {
      var s = BYID[r.id];
      return '<a class="todo" href="#/s/' + r.id + '">' +
        '<span class="todo-ico">' + (r.st.status === 'mastered' ? '✓' : '·') + '</span>' +
        '<span class="todo-body"><b>' + esc(s.id + ' ' + s.title) + '</b>' +
        '<span>' + STATUS[r.st.status] + ' · ' + esc(s.chapterTitle) + '</span></span>' +
        '<span class="todo-tag">继续</span></a>';
    }).join('') : '<div class="empty"><span class="e-ico">◷</span><p>还没有学习记录。<a href="#/s/0.1">从序章第一句开始 →</a></p></div>';

    return '<section class="hero"><div class="hero-grid">' +
      '<div class="hero-copy">' +
      '<span class="eyebrow">' + esc(greet) + '</span>' +
      '<h1>把 <em>5 道必考大题</em> 焊死在手上</h1>' +
      '<p>7 套真题统计：计算题占 44–62 分，五道大题的题型、位置、分值三年没变过。这里按「先会算，再懂为什么」的顺序，一节一节带你过。</p>' +
      '<div class="hero-meta">' +
      '<div class="hm"><b>' + st.mastered + '</b><span>已掌握小节</span></div>' +
      '<div class="hm"><b>' + st.streak + '</b><span>连续学习天数</span></div>' +
      '<div class="hm"><b>' + st.due + '</b><span>今日待复习</span></div>' +
      '<div class="hm"><b>' + st.wrong + '</b><span>错题总数</span></div>' +
      '</div></div>' +
      '<div class="big-ring">' + ringSVG(st.pct, 132, 9, 'br-in', '<b>' + st.pct + '%</b><span>通关进度</span>') + '</div>' +
      '</div></section>' +

      '<div class="stat-grid">' +
      '<div class="stat green"><b>' + st.mastered + '</b><span>已掌握 / ' + st.total + ' 节</span></div>' +
      '<div class="stat amber"><b>' + st.doing + '</b><span>学习中</span></div>' +
      '<div class="stat rose"><b>' + st.review + '</b><span>需复习</span></div>' +
      '<div class="stat violet"><b>' + (n === null ? '--' : Math.max(0, n)) + '</b><span>' + (n === null ? '未设定考试日' : '天到考试') + '</span></div>' +
      '</div>' +

      '<div class="sec-title">五道必考大题<span class="sub">按分值排序，先啃这五个</span></div>' +
      '<div class="todo-list">' + big5 + '</div>' +

      '<div class="sec-title">今日待复习<span class="sub">艾宾浩斯 1 / 2 / 4 / 7 / 15 天</span></div>' +
      '<div class="todo-list">' + dueBlock + '</div>' +

      '<div class="sec-title">各章进度</div>' +
      '<div class="card"><div class="ch-bars">' + chBars + '</div></div>' +

      '<div class="sec-title">上次学到</div>' +
      '<div class="todo-list">' + recentBlock + '</div>' +

      '<div class="sec-title">工具</div>' +
      '<div class="lab-grid">' +
      labCard('matrix', '◇', 'v1', '矩阵乘法 · 行列式分步演示', '填两个矩阵，逐步看每一项怎么乘加出来。') +
      labCard('gauss', '▤', 'v2', '高斯消元分步演练', '自动生成行变换步骤，逐步走到行最简形。') +
      labCard('geo', '◈', 'v3', '2D 线性变换画板', '拖动矩阵看网格变形、面积缩放、特征方向。') +
      '</div>';
  }

  function labCard(kind, ico, cls, title, desc) {
    return '<a class="lab-card" href="#/lab/' + kind + '">' +
      '<div class="lc-ico ' + cls + '">' + ico + '</div>' +
      '<h4>' + title + '</h4><p>' + desc + '</p></a>';
  }

  /* ══════════════════════════════════════════════════════════
     9. 章节页
     ══════════════════════════════════════════════════════════ */
  function viewChapter(num) {
    var ch = CHBYID['ch' + num];
    if (!ch) return notFound('章节目录不存在');
    var cs = Store.chapterStats(ch);
    var list = ch.sections.map(function (s) {
      var status = (Store.state.sections[s.id] || {}).status || 'none';
      var f = FREQ[s.freq] || FREQ.basic;
      var has = !!content(s.id);
      return '<a class="todo" href="#/s/' + s.id + '">' +
        '<span class="todo-ico">' + s.id + '</span>' +
        '<span class="todo-body"><b>' + esc(s.title) + '　<span class="freq ' + f.cls + '" style="font-size:10px;padding:1px 6px;vertical-align:1px">' + f.label + '</span></b>' +
        '<span>' + esc(stripHTML(s.freqNote || '').slice(0, 54)) + (has ? '' : ' · 内容编写中') + '</span></span>' +
        '<span class="todo-tag" style="' + (status === 'mastered' ? 'background:rgba(16,185,129,.14);color:#068A5C' : '') + '">' + STATUS[status] + '</span></a>';
    }).join('');

    return '<div class="page-head"><span class="eyebrow">Chapter ' + esc(ch.num) + '</span>' +
      '<h1 class="page-title">' + esc(ch.title) + '</h1>' +
      '<p class="page-sub">' + esc(ch.intro) + '</p></div>' +
      '<div class="stat-grid">' +
      '<div class="stat violet"><b>' + cs.mastered + '</b><span>已掌握 / ' + cs.total + ' 节</span></div>' +
      '<div class="stat"><b>' + cs.pct + '%</b><span>本章进度</span></div>' +
      '<div class="stat amber"><b>' + ch.sections.filter(function (s) { return s.freq === 'fire'; }).length + '</b><span>必考小节</span></div>' +
      '</div><div class="sec-title">逐节精讲</div>' +
      '<div class="todo-list">' + list + '</div>';
  }

  function notFound(msg) {
    return '<div class="empty" style="padding:60px 20px"><span class="e-ico">∅</span><p>' + esc(msg) +
      '<br><br><a href="#/home">返回仪表盘</a></p></div>';
  }

  /* ══════════════════════════════════════════════════════════
     10. 小节页
     ══════════════════════════════════════════════════════════ */
  function viewSection(sid) {
    var s = BYID[sid];
    if (!s) return notFound('小节 ' + esc(sid) + ' 不存在');
    var c = content(sid);
    var f = FREQ[s.freq] || FREQ.basic;
    var status = (Store.state.sections[sid] || {}).status || 'none';
    var idx = SECTIONS.map(function (x) { return x.id; }).indexOf(sid);
    var prev = idx > 0 ? SECTIONS[idx - 1] : null;
    var next = idx > -1 && idx < SECTIONS.length - 1 ? SECTIONS[idx + 1] : null;

    var head = '<div class="sec-hero">' +
      '<div class="sec-kicker">' +
      '<span class="sec-code">' + esc(s.id) + '</span>' +
      '<span class="freq ' + f.cls + '">' + f.label + '</span>' +
      '<span style="font-size:11.5px;color:var(--ink-4)">' + esc(s.chapterTitle) + '</span></div>' +
      '<h1 class="sec-h1">' + esc(s.title) + '</h1>' +
      '<p class="freq-note">' + esc(s.freqNote || '') + '</p>' +
      '<div class="status-bar">' +
      '<span class="sb-label">学习状态</span>' +
      ['none', 'doing', 'mastered', 'review'].map(function (k) {
        return '<button class="st-btn' + (status === k ? ' on' : '') + '" data-st="' + k + '" data-sid="' + s.id + '">' + STATUS[k] + '</button>';
      }).join('') +
      '<span class="grow"></span>' +
      '<button class="icon-btn no-print" data-print="1" title="打印 / 导出 PDF">⎙</button>' +
      '<a class="icon-btn no-print" href="#/lab" title="去实验室">◈</a>' +
      '</div></div>';

    var sprintBanner = '<div class="sprint-banner">⚡ <b>冲刺模式</b>：只显示高频公式、解题 SOP、易错坑与往年真题。点右上角 ⚡ 可退出。</div>';

    if (!c) {
      return head + sprintBanner +
        '<div class="card" style="text-align:center;padding:38px 24px">' +
        '<div style="font-size:26px;opacity:.35;margin-bottom:10px">✎</div>' +
        '<h3 style="font-size:15px;margin-bottom:7px">本节内容正在编写中</h3>' +
        '<p style="font-size:12.5px;color:var(--ink-3);max-width:46ch;margin:0 auto 14px">' +
        '按 Phase 2–4 的进度，这一节会补齐：人话直觉 · 严谨定义 · 公式速查卡 · 解题 SOP · 例题折叠解析 · 避坑 · 自测。</p>' +
        '<a class="btn primary" href="#/home">先去看已完成的章节</a></div>' + secNav(prev, next);
    }

    var html = head + sprintBanner;

    if (c.intuition) {
      html += '<section class="block sprint-hide"><div class="block-head"><span class="block-ico">☺</span>' +
        '<h2 class="block-title">人话直觉<span>先懂"它想干嘛"</span></h2></div>' +
        '<div class="prose">' + c.intuition + '</div></section>';
    }
    if (c.analogy) {
      html += '<div class="analogy sprint-hide"><span class="an-ico">' + (c.analogy.ico || '💡') + '</span>' +
        '<div class="an-body">' + c.analogy.body + '</div></div>';
    }
    if (c.definition) {
      html += '<section class="block sprint-hide"><div class="block-head"><span class="block-ico blue">§</span>' +
        '<h2 class="block-title">严谨定义<span>考试按这个说</span></h2></div>' +
        '<div class="def-box"><span class="db-tag">Definition</span><div class="prose">' + c.definition + '</div></div></section>';
    }
    if (c.extra) {
      html += '<section class="block sprint-hide"><div class="prose">' + c.extra + '</div></section>';
    }

    if (c.formulas && c.formulas.length) {
      html += '<section class="block"><div class="block-head"><span class="block-ico">∑</span>' +
        '<h2 class="block-title">核心公式速查卡<span>带适用条件 · 记忆口诀</span></h2></div>' +
        '<div class="formula-list">' + c.formulas.map(function (fm) {
          return '<div class="fcard">' +
            (fm.name ? '<div class="fc-name">' + esc(fm.name) + '</div>' : '') +
            '<div class="fc-tex">$$' + fm.tex + '$$</div>' +
            '<div class="fc-meta">' +
            (fm.cond ? '<div><b>适用条件</b><span>' + fm.cond + '</span></div>' : '') +
            (fm.mnemonic ? '<div><b>口诀</b><span class="mnemonic">' + fm.mnemonic + '</span></div>' : '') +
            (fm.use ? '<div><b>怎么用</b><span>' + fm.use + '</span></div>' : '') +
            '</div></div>';
        }).join('') + '</div></section>';
    }

    var sops = c.sops || (c.sop ? [c.sop] : null);
    if (sops && sops.length) {
      html += '<section class="block"><div class="block-head"><span class="block-ico green">▸</span>' +
        '<h2 class="block-title">标准解题 SOP<span>照着做，不用想</span></h2></div>';
      sops.forEach(function (sp, si) {
        if (sops.length > 1) {
          html += '<div style="font-size:12.5px;font-weight:700;margin:' + (si ? 18 : 2) + 'px 0 11px;color:var(--ink-2)">' + esc(sp.title || ('流程 ' + (si + 1))) + '</div>';
        }
        html += '<div class="sop">' + (sp.steps || []).map(function (st) {
          return '<div class="sop-step"><div class="sop-body">' +
            (typeof st === 'string' ? st : (st.t || '') + (st.hint ? '<span class="sop-hint">' + st.hint + '</span>' : '')) +
            '</div></div>';
        }).join('') + '</div>';
      });
      html += '</section>';
    }

    if (c.examples && c.examples.length) {
      html += '<section class="block sprint-hide"><div class="block-head"><span class="block-ico">✎</span>' +
        '<h2 class="block-title">经典例题<span>渐进式展开，别急着看答案</span></h2></div>';
      c.examples.forEach(function (ex, i) {
        html += '<div class="ex" data-ex="' + i + '">' +
          '<button class="ex-head"><span class="ex-tag">' + esc(ex.name || ('例 ' + (i + 1))) + '</span>' +
          '<span class="ex-name">' + esc(ex.title || '') + '</span>' +
          (ex.src ? '<span class="ex-src">' + esc(ex.src) + '</span>' : '') + '</button>' +
          '<div class="ex-body"><div class="ex-problem">' + ex.problem + '</div>' +
          '<div class="reveal-bar">' +
          (ex.hint ? '<button class="rv-btn" data-rv="hint">只看思路提示</button>' : '') +
          (ex.steps ? '<button class="rv-btn" data-rv="step">查看第 1 步</button>' : '') +
          (ex.answer ? '<button class="rv-btn" data-rv="full">查看完整过程</button>' : '') +
          '</div>' +
          (ex.hint ? '<div class="rv-panel hint" data-panel="hint"><span class="rp-tag">思路提示</span>' + ex.hint + '</div>' : '') +
          (ex.steps ? '<div class="rv-panel step" data-panel="step"><span class="rp-tag">第 1 步</span>' + ex.steps + '</div>' : '') +
          (ex.answer ? '<div class="rv-panel full" data-panel="full"><span class="rp-tag">完整过程</span>' + ex.answer + '</div>' : '') +
          '</div></div>';
      });
      html += '</section>';
    }

    if (c.pitfalls && c.pitfalls.length) {
      html += '<section class="block"><div class="block-head"><span class="block-ico rose">!</span>' +
        '<h2 class="block-title">高频避坑指南<span>这些地方每年扣分</span></h2></div>' +
        c.pitfalls.map(function (p) {
          return '<div class="pitfall"><span class="pf-ico">✕</span><div class="pf-body">' + p + '</div></div>';
        }).join('') + '</section>';
    }

    var refs = (c.examRefs || []).filter(function (r) { return examIndex()[r]; });
    if (refs.length) {
      html += '<section class="block"><div class="block-head"><span class="block-ico blue">▤</span>' +
        '<h2 class="block-title">关联往年真题<span>' + refs.length + ' 道 · 点击去刷</span></h2></div>' +
        refs.map(function (r) {
          var e = examIndex()[r];
          return '<a class="exam-ref" href="#/exam/' + e.paper.id + '">' +
            '<span class="er-y">' + esc(e.paper.year) + '</span>' +
            '<span class="er-t">' + esc(texPlain(e.item.stem).slice(0, 58)) +
            (e.item.score ? '　（' + e.item.score + ' 分）' : '') + '</span>' +
            '<span class="er-go">去做 →</span></a>';
        }).join('') + '</section>';
    }

    if (c.quiz && c.quiz.length) {
      html += '<section class="block sprint-hide"><div class="block-head"><span class="block-ico amber">?</span>' +
        '<h2 class="block-title">随堂自测<span>' + c.quiz.length + ' 题 · 做错自动进错题本</span></h2></div>' +
        '<div class="quiz-wrap">' + c.quiz.map(function (q, i) { return quizHTML(sid, q, i); }).join('') + '</div></section>';
    }

    html += '<section class="block no-print"><div class="block-head"><span class="block-ico">✐</span>' +
      '<h2 class="block-title">我的笔记<span>Markdown + LaTeX，随同步一起走</span></h2></div>' +
      '<div class="note-box" data-note-for="' + s.id + '">' +
      '<div class="note-tabs"><button class="note-tab on" data-pane="edit">编辑</button>' +
      '<button class="note-tab" data-pane="preview">预览</button>' +
      '<span class="grow"></span><span class="note-saved" data-saved></span></div>' +
      '<div class="note-pane on" data-pane="edit"><textarea placeholder="# 我的理解&#10;&#10;- 这一节最关键的是…&#10;- 我容易错在…&#10;&#10;支持 $a^{-1}=\frac{1}{|A|}A^*$"></textarea></div>' +
      '<div class="note-pane" data-pane="preview"><div class="note-preview"></div></div>' +
      '</div></section>';

    html += secNav(prev, next);
    return html;
  }

  function secNav(prev, next) {
    return '<nav class="sec-nav">' +
      (prev ? '<a href="#/s/' + prev.id + '"><span class="sn-dir">← 上一节</span><span class="sn-t">' + prev.id + ' ' + esc(prev.title) + '</span></a>' : '<span class="ph"></span>') +
      (next ? '<a href="#/s/' + next.id + '" class="next"><span class="sn-dir">下一节 →</span><span class="sn-t">' + next.id + ' ' + esc(next.title) + '</span></a>'
        : '<a href="#/home" class="next"><span class="sn-dir">已完成 →</span><span class="sn-t">回到仪表盘</span></a>') +
      '</nav>';
  }

  function quizHTML(sid, q, i) {
    var key = sid + '#' + i;
    var log = Store.getQuiz(key);
    var type = q.type || 'choice';
    var cls = '';
    if (log && log.res === 'right') cls = ' done-right';
    if (log && log.res === 'wrong') cls = ' done-wrong';

    var body = '';
    if (type === 'choice' || type === 'judge') {
      var opts = q.opts || ['对', '错'];
      body = '<div class="q-opts">' + opts.map(function (o, oi) {
        return '<button class="q-opt" data-opt="' + oi + '" data-qkey="' + key + '">' +
          '<span class="opt-key">' + (type === 'judge' ? (oi === 0 ? '√' : '×') : String.fromCharCode(65 + oi)) + '</span>' +
          '<span>' + o + '</span></button>';
      }).join('') + '</div>';
    } else if (type === 'input') {
      body = '<div class="q-fill"><input type="text" placeholder="输入答案（数字或简单表达式）" data-in="' + key + '">' +
        '<button class="btn sm primary" data-check="' + key + '">提交</button></div>';
    } else {
      body = '<div class="q-actions"><button class="btn sm" data-calc-ans="' + key + '">查看参考答案</button></div>' +
        '<div class="selfeval" data-se="' + key + '">' +
        '<button class="se-btn good" data-se-v="good">完全会</button>' +
        '<button class="se-btn mid" data-se-v="mid">有点卡</button>' +
        '<button class="se-btn bad" data-se-v="bad">不会</button></div>';
    }

    return '<div class="q' + cls + '" data-qkey="' + key + '">' +
      '<div class="q-top"><span class="q-type">' +
      ({ choice: '单选', judge: '判断', input: '填空', calc: '计算/证明' }[type] || '题') + '</span>' +
      '<span class="q-num">' + (i + 1) + '</span></div>' +
      '<div class="q-stem">' + q.stem + '</div>' + body +
      '<div class="q-actions" style="margin-top:9px">' +
      '<button class="btn sm ghost" data-fav="' + key + '">' + (Store.isFav(key) ? '★ 已收藏' : '☆ 收藏') + '</button></div>' +
      '<div class="q-explain" data-exp="' + key + '"></div></div>';
  }

  function answerText(q) {
    var correct = q.answer;
    if (typeof correct === 'number') {
      var opts = q.opts || ['对', '错'];
      return q.type === 'judge' ? (correct === 0 ? '√ 正确' : '× 错误')
        : String.fromCharCode(65 + correct) + '．' + (opts[correct] || '');
    }
    return String(correct == null ? '' : correct);
  }

  /* ══════════════════════════════════════════════════════════
     11. 自测判定
     ══════════════════════════════════════════════════════════ */
  function quizCtx(key) {
    if (!key || key.indexOf('#') === -1) return null;
    var sid = key.split('#')[0], i = parseInt(key.split('#')[1], 10);
    var c = content(sid), s = BYID[sid];
    if (!c || !c.quiz || !c.quiz[i]) return null;
    return { c: c, s: s, sid: sid, i: i, q: c.quiz[i] };
  }

  function settleQuiz(key, ok, picked) {
    var ctx = quizCtx(key);
    if (!ctx) return;
    var q = ctx.q, box = $('[data-exp="' + key + '"]'), qEl = $('[data-qkey="' + key + '"]');
    if (box) {
      box.innerHTML = '<span class="q-res ' + (ok ? 'ok' : 'no') + '">' + (ok ? '✓ 答对了' : '✕ 答错了') + '</span>' +
        '<div><b>正确答案：</b>' + answerText(q) + '</div>' +
        (q.explain ? '<div style="margin-top:6px">' + q.explain + '</div>' : '') +
        (ok ? '' : '<div style="margin-top:8px;font-size:12px;color:var(--ink-3)">已自动加入错题本，1 天后第一次复习。</div>');
      box.classList.add('show');
      renderMath(box);
    }
    if (qEl) {
      qEl.classList.remove('done-right', 'done-wrong');
      qEl.classList.add(ok ? 'done-right' : 'done-wrong');
      if (typeof q.answer === 'number') {
        $$('.q-opt', qEl).forEach(function (b) {
          b.classList.add('disabled');
          var oi = +b.getAttribute('data-opt');
          if (oi === q.answer) b.classList.add('right');
          else if (picked != null && oi === picked) b.classList.add('wrong');
        });
      }
    }
    Store.logQuiz(key, ok ? 'right' : 'wrong');
    if (!ok) {
      Store.addWrong({
        key: key, secId: ctx.sid, chId: ctx.s && ctx.s.chapterId,
        stem: q.stem, answer: answerText(q), explain: q.explain || '', reason: '自测做错'
      });
    }
    refreshChrome();
  }

  /* ══════════════════════════════════════════════════════════
     12. 每次渲染后的初始化
     ══════════════════════════════════════════════════════════ */
  function afterRender(parts) {
    var view = $('#view');
    view.classList.remove('route-fade');
    void view.offsetWidth;
    view.classList.add('route-fade');

    if (parts[0] === 's') {
      var sid = parts[1], s = BYID[sid];
      if (!s) return;
      /* 笔记 */
      var box = view.querySelector('.note-box');
      if (box) {
        var ta = box.querySelector('textarea');
        ta.value = Store.getNote(sid);
        var saved = box.querySelector('[data-saved]');
        if (ta.value) saved.textContent = '已保存';
      }
      /* 恢复自测状态 */
      var c = content(sid);
      if (c && c.quiz) {
        c.quiz.forEach(function (q, i) {
          var key = sid + '#' + i;
          var log = Store.getQuiz(key);
          if (!log) return;
          var qEl = view.querySelector('[data-qkey="' + key + '"]');
          if (!qEl) return;
          if (typeof q.answer === 'number' && (log.res === 'right')) {
            $$('.q-opt', qEl).forEach(function (b) {
              b.classList.add('disabled');
              if (+b.getAttribute('data-opt') === q.answer) b.classList.add('right');
            });
            var exp = view.querySelector('[data-exp="' + key + '"]');
            if (exp) {
              exp.innerHTML = '<span class="q-res ok">✓ 已答对（历史记录）</span><div><b>正确答案：</b>' + answerText(q) + '</div>' +
                (q.explain ? '<div style="margin-top:6px">' + q.explain + '</div>' : '');
              exp.classList.add('show');
            }
          }
          if (log.res === 'good' || log.res === 'mid' || log.res === 'bad') {
            var se = qEl.querySelector('.se-btn[data-se-v="' + log.res + '"]');
            if (se) se.classList.add('on');
          }
        });
      }
    }

    if (parts[0] === 'exam' && parts[1]) startExam(parts[1]);
    if (parts[0] === 'settings') paintSyncState();
  }

  /* ══════════════════════════════════════════════════════════
     13. 全局委托
     ══════════════════════════════════════════════════════════ */
  function onViewClick(ev) {
    var t = ev.target;

    /* —— 学习状态 —— */
    var st = t.closest('.st-btn');
    if (st) {
      var sid = st.getAttribute('data-sid');
      $$('.st-btn', st.parentNode).forEach(function (x) { x.classList.remove('on'); });
      st.classList.add('on');
      Store.setSectionStatus(sid, st.getAttribute('data-st'));
      refreshChrome();
      toast('已标记为「' + STATUS[st.getAttribute('data-st')] + '」', 'ok');
      return;
    }

    if (t.closest('[data-print]')) { window.print(); return; }

    /* —— 例题折叠 —— */
    var eh = t.closest('.ex-head');
    if (eh) { eh.parentNode.classList.toggle('ex-open'); return; }

    /* —— 渐进展开 —— */
    var rv = t.closest('.rv-btn');
    if (rv) {
      var body = rv.closest('.ex-body');
      var kind = rv.getAttribute('data-rv');
      var panel = body.querySelector('[data-panel="' + kind + '"]');
      if (panel) {
        panel.classList.toggle('show');
        rv.classList.toggle('used', panel.classList.contains('show'));
        if (panel.classList.contains('show')) {
          renderMath(panel);
          try { panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
        }
      }
      return;
    }

    /* —— 笔记 tab —— */
    var nt = t.closest('.note-tab');
    if (nt) {
      var nbox = nt.closest('.note-box');
      var pane = nt.getAttribute('data-pane');
      $$('.note-tab', nbox).forEach(function (x) { x.classList.toggle('on', x === nt); });
      $$('.note-pane', nbox).forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-pane') === pane); });
      if (pane === 'preview') {
        var pv = nbox.querySelector('.note-preview');
        pv.innerHTML = md(nbox.querySelector('textarea').value);
        renderMath(pv);
      }
      return;
    }

    /* —— 自测：选项 —— */
    var opt = t.closest('.q-opt');
    if (opt && opt.hasAttribute('data-qkey') && !opt.classList.contains('disabled')) {
      var key = opt.getAttribute('data-qkey');
      var ctx = quizCtx(key);
      if (!ctx) return;
      var picked = +opt.getAttribute('data-opt');
      var ok = picked === ctx.q.answer;
      settleQuiz(key, ok, picked);
      return;
    }

    /* —— 自测：提交填空 —— */
    var chk = t.closest('[data-check]');
    if (chk) {
      var k2 = chk.getAttribute('data-check');
      var ctx2 = quizCtx(k2);
      if (!ctx2) return;
      var inp = document.querySelector('input[data-in="' + k2 + '"]');
      if (!inp) return;
      var norm = function (x) {
        return String(x == null ? '' : x).replace(/\s+/g, '').replace(/[，,]/g, ',')
          .replace(/[（(]/g, '(').replace(/[）)]/g, ')').toLowerCase();
      };
      var ok2 = norm(inp.value) === norm(ctx2.q.answer) ||
        (ctx2.q.alts || []).some(function (a) { return norm(a) === norm(inp.value); });
      settleQuiz(k2, ok2, null);
      inp.disabled = true;
      return;
    }

    /* —— 自测：主观题看答案 —— */
    var calc = t.closest('[data-calc-ans]');
    if (calc) {
      var k3 = calc.getAttribute('data-calc-ans');
      var ctx3 = quizCtx(k3);
      var box3 = document.querySelector('[data-exp="' + k3 + '"]');
      if (ctx3 && box3) {
        box3.innerHTML = '<span class="q-res ok" style="color:var(--primary-600)">参考答案</span>' +
          (ctx3.q.explain || ctx3.q.answer || '');
        box3.classList.add('show');
        renderMath(box3);
      }
      calc.textContent = '已显示参考答案';
      calc.disabled = true;
      return;
    }

    /* —— 自测：自评 —— */
    var se = t.closest('.se-btn');
    if (se) {
      var wrap = se.closest('[data-se]');
      var k4 = wrap.getAttribute('data-se');
      $$('.se-btn', wrap).forEach(function (b) { b.classList.remove('on'); });
      se.classList.add('on');
      var v = se.getAttribute('data-se-v');
      var ctx4 = quizCtx(k4);
      Store.logQuiz(k4, v);
      var qEl4 = document.querySelector('[data-qkey="' + k4 + '"]');
      if (qEl4) {
        qEl4.classList.remove('done-right', 'done-wrong');
        if (v === 'good') qEl4.classList.add('done-right');
        if (v === 'bad') qEl4.classList.add('done-wrong');
      }
      if (v !== 'good' && ctx4) {
        Store.addWrong({
          key: k4, secId: ctx4.sid, chId: ctx4.s && ctx4.s.chapterId,
          stem: ctx4.q.stem, answer: ctx4.q.answer || '', explain: ctx4.q.explain || '',
          reason: v === 'bad' ? '完全不会' : '有点卡'
        });
        toast('已加入错题本', 'ok');
      }
      refreshChrome();
      return;
    }

    /* —— 收藏 —— */
    var fav = t.closest('[data-fav]');
    if (fav) {
      var fk = fav.getAttribute('data-fav');
      var on = Store.toggleFav(fk);
      fav.textContent = on ? '★ 已收藏' : '☆ 收藏';
      toast(on ? '已收藏' : '已取消收藏', 'info');
      return;
    }

    /* —— 错题本 —— */
    var del = t.closest('[data-wrong-del]');
    if (del) { Store.removeWrong(del.getAttribute('data-wrong-del')); route(); toast('已移出错题本', 'info'); return; }
    var wgo = t.closest('[data-wrong-go]');
    if (wgo) { go('#/s/' + wgo.getAttribute('data-wrong-go')); return; }

    /* —— 复习判定 —— */
    var rev = t.closest('[data-rev-key]');
    if (rev) {
      var rk = rev.getAttribute('data-rev-key');
      var rok = rev.getAttribute('data-rev-ok') === '1';
      Store.reviewWrong(rk, rok);
      var card = rev.closest('.review-card');
      if (card) { card.style.opacity = '.3'; card.style.pointerEvents = 'none'; }
      refreshChrome();
      toast(rok ? '记住了 · 间隔拉长' : '没记住 · 明天再来', rok ? 'ok' : 'info');
      setTimeout(function () {
        var left = $$('.review-card').filter(function (c) { return c.style.pointerEvents !== 'none'; });
        if (!left.length) route();
      }, 400);
      return;
    }

    /* —— 章节筛选 —— */
    var fl = t.closest('[data-filter]');
    if (fl) {
      $$('[data-filter]').forEach(function (x) { x.classList.remove('on'); });
      fl.classList.add('on');
      var f = fl.getAttribute('data-filter');
      $$('[data-ch-of]').forEach(function (x) {
        x.style.display = (f === 'all' || x.getAttribute('data-ch-of') === f) ? '' : 'none';
      });
      return;
    }

    /* —— 设置：主题 —— */
    var th = t.closest('[data-theme-set]');
    if (th) {
      var tv = th.getAttribute('data-theme-set');
      Store.state.settings.theme = tv;
      Store.persist();
      applyTheme(tv);
      $$('[data-theme-set]').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-theme-set') === tv); });
      return;
    }

    /* —— 设置：开关 / 按钮 —— */
    if (t.closest('#sprintSwitch')) { toggleSprint(); return; }
    if (t.closest('#btnExport')) { Store.exportFile(); toast('已下载备份文件', 'ok'); return; }
    if (t.closest('#btnImport')) { var fi = $('#fileImport'); if (fi) { fi.dataset.mode = 'merge'; fi.click(); } return; }
    if (t.closest('#btnImportReplace')) { pickFile('replace'); return; }
    if (t.closest('#btnGenCode')) { genCode(); return; }
    if (t.closest('#btnCopyCode')) {
      var cb = $('#codeBox');
      if (!cb || !cb.dataset.code) { toast('请先生成口令', 'err'); return; }
      copyText(cb.dataset.code).then(function () { toast('已复制，去另一台设备粘贴', 'ok'); })
        .catch(function () { toast('复制失败，请手动全选复制', 'err'); });
      return;
    }
    if (t.closest('#btnPasteCode')) { pasteCode(); return; }
    if (t.closest('#btnGistTest')) { gistTest(); return; }
    if (t.closest('#btnGistCreate')) { gistCreate(); return; }
    if (t.closest('#btnGistSync')) { gistSync(); return; }
    if (t.closest('#gistAuto')) { toggleAutoSync(); return; }
    if (t.closest('#btnReset')) { resetAll(); return; }

    /* —— 真题 —— */
    var ec = t.closest('[data-paper]');
    if (ec) { go('#/exam/' + ec.getAttribute('data-paper')); return; }
    var eo = t.closest('[data-exam-opt]');
    if (eo) {
      var ek = eo.getAttribute('data-exam-opt');
      examAnswers[ek] = +eo.getAttribute('data-oi');
      $$('[data-exam-opt="' + ek + '"]').forEach(function (x) { x.classList.remove('pick'); });
      eo.classList.add('pick');
      return;
    }
    var es = t.closest('[data-exam-self]');
    if (es) {
      var sk = es.getAttribute('data-exam-self');
      examSelf[sk] = parseFloat(es.getAttribute('data-lv'));
      $$('[data-exam-self="' + sk + '"]').forEach(function (x) { x.classList.remove('on'); });
      es.classList.add('on');
      return;
    }
    if (t.closest('#examSubmit')) { submitExam(); return; }
  }

  function onViewInput(ev) {
    var t = ev.target;
    if (t.tagName === 'TEXTAREA' && t.closest('.note-box')) {
      var box = t.closest('.note-box');
      var sid = box.getAttribute('data-note-for');
      var saved = box.querySelector('[data-saved]');
      saved.textContent = '输入中…';
      debounceNote(sid, t.value, saved);
      return;
    }
    var ei = t.closest('[data-exam-in]');
    if (ei) examAnswers[ei.getAttribute('data-exam-in')] = ei.value;
  }

  var debounceNote = debounce(function (sid, val, el) {
    Store.setNote(sid, val);
    if (el) el.textContent = '已保存 ✓';
  }, 600);

  /* ══════════════════════════════════════════════════════════
     14. 实验室
     ══════════════════════════════════════════════════════════ */
  function viewLab(which) {
    var head = '<div class="page-head"><span class="eyebrow">Visual Lab</span>' +
      '<h1 class="page-title">交互式可视化实验室</h1>' +
      '<p class="page-sub">把抽象定义变成看得见的东西。三个工具都支持自定义输入，改一个数字立刻看到结果。</p></div>';

    if (!which) {
      return head + '<div class="lab-grid">' +
        labCard('matrix', '◇', 'v1', '矩阵乘法 · 行列式分步演示', '2×2 / 3×3，高亮每一项怎么乘加出来，也能逐步展开行列式。') +
        labCard('gauss', '▤', 'v2', '高斯消元分步演练', '自动生成行变换，逐步化行最简形，同时给出秩与逆。') +
        labCard('geo', '◈', 'v3', '2D 线性变换画板', '实时看网格变形、面积缩放、特征向量方向不变。') +
        '</div>' +
        '<div class="card" style="margin-top:18px"><div class="prose" style="font-size:13px">' +
        '<b>建议顺序：</b>先玩「2D 画板」建立"矩阵 = 空间变换"的直觉 → 再看「矩阵乘法」理解每一项的来源 → 最后用「高斯消元」把 3.5 / 4.2 / 4.10 的手算过程逐帧核对。</div></div>';
    }

    var titles = {
      matrix: '矩阵乘法 · 行列式分步演示器',
      gauss: '高斯消元分步演练器',
      geo: '2D 线性变换 & 特征向量画板'
    };
    if (!titles[which]) return notFound('实验室不存在');
    return '<div class="page-head" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">' +
      '<a class="btn sm ghost" href="#/lab">← 全部工具</a>' +
      '<h1 class="page-title" style="font-size:21px;margin:0">' + titles[which] + '</h1></div>' +
      '<div id="labHost"></div>';
  }

  function mountLab(which) {
    var host = $('#labHost');
    if (!host || !global.LA_LAB) return;
    if (which === 'matrix') global.LA_LAB.matrix(host);
    else if (which === 'gauss') global.LA_LAB.gauss(host);
    else if (which === 'geo') global.LA_LAB.geo(host);
  }

  /* ══════════════════════════════════════════════════════════
     15. 真题区
     ══════════════════════════════════════════════════════════ */
  function viewExam(pid) {
    var E = D.exams;
    if (!E || !E.papers || !E.papers.length) {
      return '<div class="page-head"><span class="eyebrow">Past Papers</span>' +
        '<h1 class="page-title">真题模拟区</h1></div>' +
        '<div class="empty" style="padding:56px 22px"><span class="e-ico">▤</span>' +
        '<p>题库正在接入（Phase 5）。<br>目录里 7 套真题的结构已解析完毕，会逐步整理成可计时的套卷。</p></div>';
    }
    if (pid) return examRunner(pid);

    var an = E.analysis || {};
    var cards = E.papers.map(function (p) {
      var r = Store.state.exam[p.id];
      return '<div class="exam-card" data-paper="' + p.id + '">' +
        '<div class="ec-top"><span class="ec-y">' + esc(p.year) + '</span>' +
        '<span class="ec-src">' + esc(p.source || '') + '</span></div>' +
        '<h4>' + esc(p.title) + '</h4>' +
        '<div class="ec-meta"><span>满分 <b>' + p.score + '</b></span>' +
        '<span>限时 <b>' + (p.minutes || 120) + '</b> 分钟</span>' +
        '<span>' + (r ? '最好 <b>' + r.best + '</b>' : '未做') + '</span></div></div>';
    }).join('');

    var rows = (an.rows && an.rows.length) ? '<div class="card"><table style="width:100%;border-collapse:collapse;font-size:12.5px">' +
      '<thead><tr style="text-align:left;color:var(--ink-3);font-size:11px">' +
      '<th style="padding:7px 8px;font-weight:600">考点</th>' +
      '<th style="padding:7px 8px;font-weight:600">频次</th>' +
      '<th style="padding:7px 8px;font-weight:600">题型</th></tr></thead><tbody>' +
      an.rows.map(function (r) {
        return '<tr style="border-top:1px solid var(--line)">' +
          '<td style="padding:8px"><b>' + esc(r.ch) + '</b> ' + esc(r.name) + '</td>' +
          '<td style="padding:8px;color:var(--ink-2);white-space:nowrap">' + esc(r.freq) + '</td>' +
          '<td style="padding:8px;color:var(--ink-3)">' + esc(r.type) + '</td></tr>';
      }).join('') + '</tbody></table></div>' : '';

    return '<div class="page-head"><span class="eyebrow">Past Papers</span>' +
      '<h1 class="page-title">真题模拟区</h1>' +
      '<p class="page-sub">按真实考试计时刷题，逐题对答案，自动统计得分与薄弱章节。</p></div>' +
      (an.summary ? '<div class="card" style="margin-bottom:18px"><div class="prose" style="font-size:13.5px">' + an.summary + '</div></div>' : '') +
      (rows ? '<div class="sec-title">考情速览</div>' + rows : '') +
      '<div class="sec-title">套卷</div><div class="exam-list">' + cards + '</div>';
  }

  function examRunner(pid) {
    var E = D.exams;
    var p = (E.papers || []).filter(function (x) { return x.id === pid; })[0];
    if (!p) return notFound('试卷不存在');

    var totalItems = 0, totalScore = 0;
    (p.sections || []).forEach(function (s) {
      (s.items || []).forEach(function (it) { totalItems++; totalScore += (it.score || 0); });
    });

    var body = (p.sections || []).map(function (sec) {
      var items = (sec.items || []).map(function (it, ii) {
        var key = pid + '#' + (it.id != null ? it.id : ii);
        var qHtml;
        if (it.type === 'choice' || it.type === 'judge') {
          var eopts = it.opts || ['对', '错'];
          qHtml = '<div class="q-opts">' + eopts.map(function (o, oi) {
            return '<button class="q-opt" data-exam-opt="' + key + '" data-oi="' + oi + '">' +
              '<span class="opt-key">' + (it.type === 'judge' ? (oi === 0 ? '√' : '×') : String.fromCharCode(65 + oi)) + '</span>' +
              '<span>' + o + '</span></button>';
          }).join('') + '</div>';
        } else if (it.type === 'fill') {
          qHtml = '<div class="q-fill"><input type="text" placeholder="写下你的答案…" data-exam-in="' + key + '"></div>';
        } else {
          qHtml = '<div class="q-fill"><textarea rows="4" placeholder="写下关键步骤或最终答案（不确定就先空着，交卷后看标准答案）" data-exam-in="' + key + '"></textarea></div>' +
            '<div class="self-grade"><span class="sg-label">自评</span>' +
            '<button class="sg" data-exam-self="' + key + '" data-lv="1">完全会</button>' +
            '<button class="sg" data-exam-self="' + key + '" data-lv="0.5">有点卡</button>' +
            '<button class="sg" data-exam-self="' + key + '" data-lv="0">不会</button></div>';
        }
        return '<div class="q" data-exam-q="' + key + '" style="margin-bottom:10px">' +
          '<div class="q-top"><span class="q-type">' +
          ({ choice: '选择', fill: '填空', judge: '判断', calc: '计算', proof: '证明' }[it.type] || '题') + '</span>' +
          '<span class="q-num">' + (it.no || (ii + 1)) + '</span>' +
          (it.score ? '<span style="margin-left:auto;font-size:11px;color:var(--ink-4)">' + it.score + ' 分</span>' : '') +
          '</div><div class="q-stem">' + it.stem + '</div>' + qHtml +
          '<div class="q-explain" data-exam-exp="' + key + '"></div></div>';
      }).join('');
      return '<div class="paper-sec"><h3>' + esc(sec.name) +
        (sec.score ? '（' + sec.score + ' 分）' : '') + '</h3>' + items + '</div>';
    }).join('');

    return '<div class="exam-run">' +
      '<div class="exam-top no-print">' +
      '<a class="btn sm ghost" href="#/exam">← 退出</a>' +
      '<span class="timer" id="examTimer">' + pad2(p.minutes || 120) + ':00</span>' +
      '<span style="font-size:11.5px;color:var(--ink-3)">' + esc(p.year) + ' · ' + totalItems + ' 题 / ' + totalScore + ' 分</span>' +
      '<span class="grow"></span>' +
      '<button class="btn sm primary" id="examSubmit">交卷对答案</button></div>' +
      '<div class="page-head"><h1 class="page-title" style="font-size:21px">' + esc(p.title) + '</h1>' +
      '<p class="page-sub">' + esc(p.source || '') + '　建议先按考试节奏闭卷完成，再点交卷。</p></div>' +
      body + '<div id="examResult"></div></div>';
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  var examAnswers = {}, examSelf = {};
  function startExam(pid) {
    var p = ((D.exams || {}).papers || []).filter(function (x) { return x.id === pid; })[0];
    if (!p) return;
    examAnswers = {};
    examSelf = {};
    var timerEl = $('#examTimer');
    var left = (p.minutes || 120) * 60;
    examTimerId = setInterval(function () {
      if (!document.body.contains(timerEl)) { clearInterval(examTimerId); examTimerId = null; return; }
      left--;
      if (left <= 0) {
        clearInterval(examTimerId); examTimerId = null;
        timerEl.textContent = '00:00';
        submitExam();
        return;
      }
      timerEl.textContent = pad2(Math.floor(left / 60)) + ':' + pad2(left % 60);
      timerEl.classList.toggle('warn', left < 300);
    }, 1000);
  }

  function submitExam() {
    var pid = currentRoute[1];
    var p = ((D.exams || {}).papers || []).filter(function (x) { return x.id === pid; })[0];
    if (!p) return;
    if (examTimerId) { clearInterval(examTimerId); examTimerId = null; }

    var got = 0, total = 0, weak = {};
    (p.sections || []).forEach(function (sec) {
      (sec.items || []).forEach(function (it, ii) {
        var key = pid + '#' + (it.id != null ? it.id : ii);
        var sc = it.score || 0;
        total += sc;
        var correct = it.answer, mine = examAnswers[key], ok = false, gained = 0, lv = examSelf[key];
        if (it.type === 'choice' || it.type === 'judge') {
          ok = (mine === correct) || (it.alsoOk || []).indexOf(mine) >= 0;
          gained = ok ? sc : 0;
        } else if (lv !== undefined) {
          gained = sc * lv;
          ok = (lv >= 1);
        } else {
          var n = function (x) { return String(x == null ? '' : x).replace(/\s+/g, '').toLowerCase(); };
          ok = n(mine) === n(correct) || (it.alts || []).some(function (a) { return n(a) === n(mine); });
          gained = ok ? sc : 0;
        }
        got += gained;
        if (gained < sc && it.sec) weak[it.sec] = (weak[it.sec] || 0) + (sc - gained);

        var qEl = document.querySelector('[data-exam-q="' + key + '"]');
        var exp = document.querySelector('[data-exam-exp="' + key + '"]');
        if (qEl) { qEl.classList.add(ok ? 'done-right' : 'done-wrong'); }
        if (exp) {
          exp.innerHTML = '<span class="q-res ' + (gained >= sc ? 'ok' : 'no') + '">' +
            (gained >= sc ? '✓ 得分' : (gained > 0 ? '△ 部分得分 ' + gained + '/' + sc : '✕ 失分')) +
            '</span><div><b>' + (it.self ? '参考答案：' : '标准答案：') + '</b>' + (typeof correct === 'number'
              ? String.fromCharCode(65 + correct) + '．' + ((it.opts || [])[correct] || '')
              : esc(correct)) + '</div>' +
            (it.explain ? '<div style="margin-top:6px">' + it.explain + '</div>' : '');
          exp.classList.add('show');
          renderMath(exp);
        }
        if (!ok && it.sec) {
          Store.addWrong({
            key: 'exam:' + key, secId: it.sec, chId: (BYID[it.sec] || {}).chapterId,
            stem: it.stem, answer: typeof correct === 'number' ? String.fromCharCode(65 + correct) : String(correct),
            explain: it.explain || '', reason: '真题做错'
          });
        }
      });
    });

    var res = $('#examResult');
    var pct = total ? Math.round(got / total * 100) : 0;
    var weakArr = Object.keys(weak).sort(function (a, b) { return weak[b] - weak[a]; });
    var weakTxt = weakArr.slice(0, 3).map(function (s) {
      var x = BYID[s]; return x ? (x.id + ' ' + x.title) : s;
    }).join('、');
    if (res) {
      res.innerHTML = '<div class="card" style="margin-top:20px"><div class="prose">' +
        '<h3 style="font-size:16px;margin-bottom:8px">得分：' + got + ' / ' + total + '（' + pct + '%）</h3>' +
        (weakTxt ? '<p>薄弱章节：<b>' + esc(weakTxt) + '</b>' + (weakArr[0] ? '　<a href="#/s/' + weakArr[0] + '">去补 →</a>' : '') + '</p>'
          : '<p>全对，稳。</p>') +
        '<p style="font-size:12px;color:var(--ink-3)">做错的题已自动进入错题本，按艾宾浩斯曲线安排复习。</p>' +
        '</div></div>';
      res.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    Store.saveExamResult(pid, got, total, weak);
    refreshChrome();
  }

  /* ══════════════════════════════════════════════════════════
     16. 错题本 / 复习
     ══════════════════════════════════════════════════════════ */
  function viewWrong() {
    var list = Store.wrongList();
    if (!list.length) {
      return '<div class="page-head"><span class="eyebrow">Mistake Book</span>' +
        '<h1 class="page-title">错题本</h1></div>' +
        '<div class="empty" style="padding:56px 22px"><span class="e-ico">✦</span>' +
        '<p>还没有错题。<br>做错的自测题、自评「有点卡 / 不会」的题会自动收进来，并按艾宾浩斯曲线排复习。</p>' +
        '<p style="margin-top:12px"><a class="btn primary" href="#/s/1.5">去做几道题 →</a></p></div>';
    }
    var chs = {};
    list.forEach(function (w) { chs[w.chId || '?'] = 1; });
    var filterBtns = '<button class="filter on" data-filter="all">全部 ' + list.length + '</button>' +
      Object.keys(chs).map(function (c) {
        var ch = CHBYID[c];
        var n = list.filter(function (w) { return (w.chId || '?') === c; }).length;
        return '<button class="filter" data-filter="' + c + '">' +
          (ch ? esc(ch.title) : '未分类') + ' ' + n + '</button>';
      }).join('');

    var items = list.map(function (w) {
      var s = BYID[w.secId];
      var over = (w.dueAt || 0) <= Date.now();
      var d = w.dueAt ? new Date(w.dueAt) : null;
      return '<div class="wrong-item" data-ch-of="' + (w.chId || '?') + '">' +
        '<div class="wi-top"><span class="wi-ch">' + (w.chId && CHBYID[w.chId] ? CHBYID[w.chId].num : '') + '</span>' +
        '<span class="wi-sec">' + esc(s ? s.id + ' ' + s.title : w.secId) + '</span>' +
        '<span class="wi-stage">第 ' + ((w.stage || 0) + 1) + ' / 5 轮 · ' + esc(w.reason || '') + '</span></div>' +
        '<div class="wi-stem">' + w.stem + '</div>' +
        '<div class="wi-foot">' +
        '<span class="wi-due' + (over ? ' over' : '') + '">' +
        (over ? '已到期' : '下次：' + (d ? (d.getMonth() + 1) + '/' + d.getDate() : '—')) + '</span>' +
        '<button class="btn sm" data-wrong-go="' + esc(w.secId) + '">回到原题</button>' +
        '<button class="btn sm ghost" data-wrong-del="' + esc(w.id) + '">移出</button>' +
        '</div></div>';
    }).join('');

    return '<div class="page-head"><span class="eyebrow">Mistake Book</span>' +
      '<h1 class="page-title">错题本</h1>' +
      '<p class="page-sub">共 ' + list.length + ' 道题，其中 ' + Store.dueWrong().length +
      ' 道今天到期。点「回到原题」重做，或去「今日复习」按曲线走。</p></div>' +
      '<div class="filters">' + filterBtns + '</div>' + items;
  }

  function viewReview() {
    var due = Store.dueWrong();
    if (!due.length) {
      var nxt = Store.wrongList().filter(function (w) { return (w.dueAt || 0) > Date.now(); })
        .sort(function (a, b) { return a.dueAt - b.dueAt; })[0];
      return '<div class="page-head"><span class="eyebrow">Review</span>' +
        '<h1 class="page-title">今日复习</h1></div>' +
        '<div class="empty" style="padding:56px 22px"><span class="e-ico">✓</span>' +
        '<p>今天没有到期的复习卡，去学新内容吧。</p>' +
        (nxt ? '<p style="margin-top:8px;font-size:11.5px">下一张：' +
          (new Date(nxt.dueAt).getMonth() + 1) + '/' + new Date(nxt.dueAt).getDate() + '</p>' : '') +
        '<p style="margin-top:14px"><a class="btn primary" href="#/home">回仪表盘</a></p></div>';
    }
    var cards = due.map(function (w, i) {
      var s = BYID[w.secId];
      return '<div class="review-card">' +
        '<div class="rc-progress">' + [0, 1, 2, 3, 4].map(function (k) {
          return '<i class="' + (k <= (w.stage || 0) ? 'on' : '') + '"></i>';
        }).join('') + '</div>' +
        '<div style="font-size:11.5px;color:var(--ink-3);margin-bottom:8px">' +
        (i + 1) + ' / ' + due.length + '　·　' + esc(s ? s.id + ' ' + s.title : w.secId) +
        '　·　第 ' + ((w.stage || 0) + 1) + ' 轮</div>' +
        '<div style="font-size:14.5px;line-height:1.8;margin-bottom:14px">' + w.stem + '</div>' +
        '<div class="q-actions">' +
        '<button class="btn primary" data-rev-key="' + esc(w.id) + '" data-rev-ok="1">记住了</button>' +
        '<button class="btn" data-rev-key="' + esc(w.id) + '" data-rev-ok="0">还是不会</button>' +
        '<a class="btn ghost" href="#/s/' + esc(w.secId) + '">回原题看解析</a>' +
        '</div></div>';
    }).join('');

    return '<div class="page-head"><span class="eyebrow">Review</span>' +
      '<h1 class="page-title">今日复习 · ' + due.length + ' 张卡</h1>' +
      '<p class="page-sub">间隔 1 / 2 / 4 / 7 / 15 天。选「记住了」进入下一轮、间隔拉长；选「还是不会」回到第 1 轮。</p></div>' +
      cards;
  }

  /* ══════════════════════════════════════════════════════════
     17. 设置与同步
     ══════════════════════════════════════════════════════════ */
  function viewSettings() {
    var cfg = Store.state.settings.sync;
    var st = Store.stats();
    var th = Store.state.settings.theme;
    var n = daysLeft();

    return '<div class="page-head"><span class="eyebrow">Settings</span>' +
      '<h1 class="page-title">同步与设置</h1>' +
      '<p class="page-sub">所有数据都存在你自己的浏览器里。想让手机和电脑看到同一份进度，用下面任一通道，不需要注册账号。</p></div>' +

      '<div class="card" style="margin-bottom:16px"><div class="set-group" style="margin:0">' +
      '<div class="set-row"><div class="sr-txt"><b>主题</b><span>浅色渐变 / 深色 / 护眼（暖纸色）</span></div>' +
      '<div class="sr-ctl"><div class="seg">' + THEMES.map(function (t) {
        return '<button data-theme-set="' + t + '" class="' + (th === t ? 'on' : '') + '">' + THEME_LABEL[t] + '</button>';
      }).join('') + '</div></div></div>' +
      '<div class="set-row"><div class="sr-txt"><b>考试日期</b><span>用于首页倒计时，默认「今天 + 35 天」，可随时改</span></div>' +
      '<div class="sr-ctl"><input class="field" type="date" id="examDateInput" value="' + esc(Store.state.settings.examDate || '') + '">' +
      '<span style="font-size:11.5px;color:var(--ink-3)">' + (n === null ? '' : '还有 ' + n + ' 天') + '</span></div></div>' +
      '<div class="set-row"><div class="sr-txt"><b>考前冲刺模式</b><span>只保留高频公式、解题 SOP、易错坑、往年真题</span></div>' +
      '<div class="sr-ctl"><div class="switch' + (Store.state.settings.sprint ? ' on' : '') + '" id="sprintSwitch"></div></div></div>' +
      '</div></div>' +

      '<div class="card" style="margin-bottom:16px">' +
      '<div class="block-head"><span class="block-ico blue">⇄</span><h2 class="block-title">免登录快传<span>文件备份 / 压缩口令</span></h2></div>' +
      '<div class="set-row"><div class="sr-txt"><b>导出备份文件</b><span>生成 .json，可在任何设备导入</span></div>' +
      '<div class="sr-ctl"><button class="btn" id="btnExport">下载 .json</button></div></div>' +
      '<div class="set-row"><div class="sr-txt"><b>导入备份</b><span>与当前记录按 updatedAt 逐条合并，不会覆盖更新的内容</span></div>' +
      '<div class="sr-ctl"><input type="file" id="fileImport" accept=".json,application/json" style="display:none">' +
      '<button class="btn" id="btnImport">选择文件</button>' +
      '<button class="btn ghost" id="btnImportReplace">覆盖导入</button></div></div>' +
      '<div class="set-row" style="display:block">' +
      '<div class="sr-txt" style="margin-bottom:9px"><b>压缩同步口令</b>' +
      '<span>生成一串字符，复制到手机粘贴即可秒同步（Deflate + Base64，体积约为原文 1/5）</span></div>' +
      '<div class="sr-ctl" style="margin-bottom:8px"><button class="btn primary" id="btnGenCode">生成口令</button>' +
      '<button class="btn" id="btnCopyCode">复制</button>' +
      '<button class="btn ghost" id="btnPasteCode">粘贴导入</button></div>' +
      '<div class="code-box" id="codeBox" style="display:none"></div></div>' +
      '</div>' +

      '<div class="card" style="margin-bottom:16px">' +
      '<div class="block-head"><span class="block-ico">☁</span><h2 class="block-title">GitHub Gist 自动同步<span>零后端，走你自己的私有 Gist</span></h2></div>' +
      '<div class="sync-state"><span class="sync-dot" id="syncDot"></span><span id="syncMsg">' +
      (cfg.token && cfg.gistId ? '已配置 · 上次同步 ' + (cfg.lastSync ? new Date(cfg.lastSync).toLocaleString('zh-CN') : '从未') : '未配置') +
      '</span></div>' +
      '<div class="set-row"><div class="sr-txt"><b>Personal Access Token</b>' +
      '<span>只勾选 <code>gist</code> 权限。Token 只存在本机浏览器，<b>不会</b>被上传到 Gist。</span></div>' +
      '<div class="sr-ctl"><input class="field wide" id="gistToken" type="password" placeholder="ghp_… 或 github_pat_…" value="' + esc(cfg.token || '') + '"></div></div>' +
      '<div class="set-row"><div class="sr-txt"><b>Gist ID</b><span>留空则点「新建私有 Gist」自动创建并回填</span></div>' +
      '<div class="sr-ctl"><input class="field wide" id="gistId" placeholder="例如 5f1c9b…" value="' + esc(cfg.gistId || '') + '"></div></div>' +
      '<div class="set-row"><div class="sr-txt"><b>操作</b><span>先验证 Token → 再同步；同步 = 拉取 + 合并 + 推回</span></div>' +
      '<div class="sr-ctl"><button class="btn" id="btnGistTest">验证 Token</button>' +
      '<button class="btn" id="btnGistCreate">新建私有 Gist</button>' +
      '<button class="btn primary" id="btnGistSync">立即同步</button></div></div>' +
      '<div class="set-row"><div class="sr-txt"><b>自动同步</b><span>改动后约 12 秒自动上传，并每 ' + (cfg.intervalMin || 5) + ' 分钟检查一次</span></div>' +
      '<div class="sr-ctl"><div class="switch' + (cfg.auto ? ' on' : '') + '" id="gistAuto"></div></div></div>' +
      '</div>' +

      '<div class="card"><div class="block-head"><span class="block-ico rose">⚠</span><h2 class="block-title">数据</h2></div>' +
      '<div class="set-row"><div class="sr-txt"><b>当前数据量</b><span>' + st.total + ' 节 · ' + st.wrong + ' 道错题 · ' +
      Object.keys(Store.state.notes).filter(function (k) { return Store.state.notes[k].md; }).length + ' 篇笔记 · ' +
      (JSON.stringify(Store.state).length / 1024).toFixed(1) + ' KB</span></div>' +
      '<div class="sr-ctl"><button class="btn danger" id="btnReset">清空全部记录</button></div></div></div>';
  }

  function syncSaveCfg() {
    var gt = $('#gistToken'), gi = $('#gistId');
    Store.state.settings.sync.token = ((gt && gt.value) || '').trim();
    Store.state.settings.sync.gistId = ((gi && gi.value) || '').trim();
    Store.persist();
  }

  function syncUI(status, msg) {
    var dot = $('#syncDot'), m = $('#syncMsg');
    if (dot) dot.className = 'sync-dot ' + (status === 'ok' ? 'ok' : status === 'err' ? 'err' : 'busy');
    if (m) m.textContent = msg;
    if (status === 'ok' || status === 'err') syncMsgCache = msg;
  }
  var syncMsgCache = '';
  function paintSyncState() {
    var cfg = Store.state.settings.sync;
    var m = $('#syncMsg');
    if (!m) return;
    if (syncMsgCache) { m.textContent = syncMsgCache; return; }
    m.textContent = (cfg.token && cfg.gistId)
      ? '已配置 · 上次同步 ' + (cfg.lastSync ? new Date(cfg.lastSync).toLocaleString('zh-CN') : '从未')
      : '未配置';
    var dot = $('#syncDot');
    if (dot) dot.className = 'sync-dot ' + (cfg.token && cfg.gistId ? 'ok' : '');
  }

  function gistTest() {
    syncSaveCfg();
    var tk = Store.state.settings.sync.token;
    if (!tk) { toast('请先填 Token', 'err'); return; }
    var b = $('#btnGistTest'); if (b) { b.disabled = true; b.textContent = '验证中…'; }
    syncUI('busy', '正在验证 Token…');
    Store.gist.test(tk).then(function (u) {
      syncUI('ok', 'Token 有效 · 账号 ' + u.login);
      toast('验证通过：' + u.login, 'ok');
    }).catch(function (e) {
      syncUI('err', e.message); toast(e.message, 'err');
    }).then(function () {
      if (b) { b.disabled = false; b.textContent = '验证 Token'; }
    });
  }

  function gistCreate() {
    syncSaveCfg();
    var tk = Store.state.settings.sync.token;
    if (!tk) { toast('请先填 Token', 'err'); return; }
    var b = $('#btnGistCreate'); if (b) { b.disabled = true; b.textContent = '创建中…'; }
    syncUI('busy', '正在创建私有 Gist…');
    Store.gist.create(tk).then(function (g) {
      Store.state.settings.sync.gistId = g.id;
      Store.persist();
      var gi = $('#gistId'); if (gi) gi.value = g.id;
      syncUI('ok', '已创建私有 Gist · ' + g.id);
      toast('已创建，Gist ID 已回填', 'ok');
    }).catch(function (e) {
      syncUI('err', e.message); toast(e.message, 'err');
    }).then(function () {
      if (b) { b.disabled = false; b.textContent = '新建私有 Gist'; }
    });
  }

  function gistSync() {
    syncSaveCfg();
    var b = $('#btnGistSync'); if (b) { b.disabled = true; b.textContent = '同步中…'; }
    Store.gist.sync().then(function (r) {
      toast('同步完成', 'ok');
      syncUI('ok', '同步完成 · ' + new Date(r.at).toLocaleTimeString('zh-CN'));
      route();
    }).catch(function (e) {
      toast(e.message, 'err');
      syncUI('err', e.message);
    }).then(function () {
      if ($('#btnGistSync')) { $('#btnGistSync').disabled = false; $('#btnGistSync').textContent = '立即同步'; }
    });
  }

  function toggleAutoSync() {
    var c = Store.state.settings.sync;
    var v = !c.auto;
    if (v && (!c.token || !c.gistId)) { toast('请先填 Token 与 Gist ID', 'err'); return; }
    c.auto = v;
    Store.persist();
    var sw = $('#gistAuto'); if (sw) sw.classList.toggle('on', v);
    if (v) { Store.scheduleAuto(); toast('自动同步已开启', 'ok'); }
    else toast('自动同步已关闭', 'info');
  }

  function genCode() {
    var b = $('#btnGenCode');
    if (b) { b.disabled = true; b.textContent = '生成中…'; }
    Store.encodeCode().then(function (code) {
      var box = $('#codeBox');
      if (box) { box.style.display = 'block'; box.textContent = code; box.dataset.code = code; }
      if (b) { b.disabled = false; b.textContent = '重新生成'; }
      toast('口令已生成 · ' + code.length + ' 字符', 'ok');
    }).catch(function (e) {
      if (b) { b.disabled = false; b.textContent = '生成口令'; }
      toast('生成失败：' + e.message, 'err');
    });
  }

  function pasteCode() {
    dialog({
      title: '粘贴同步口令',
      body: '<p style="font-size:12.5px;margin-bottom:6px">把另一台设备生成的口令粘进来：</p>' +
        '<textarea class="field tall" id="codeInput" placeholder="LZ1.…"></textarea>',
      buttons: [{ label: '取消', value: null }, { label: '导入', value: 1, cls: 'primary' }]
    }).then(function (v) {
      if (!v) return;
      var inp = $('#codeInput');
      if (!inp || !inp.value.trim()) { toast('没有检测到口令', 'err'); return; }
      Store.decodeCode(inp.value).then(function (obj) {
        Store.importObject(obj, 'merge');
        toast('口令导入成功', 'ok'); route(); refreshChrome();
      }).catch(function (e) { toast(e.message, 'err'); });
    });
  }

  function pickFile(mode) {
    var fi = $('#fileImport');
    if (!fi) return;
    fi.dataset.mode = mode;
    var go = function () {
      if (!fi.files[0]) return;
      Store.readFile(fi.files[0]).then(function (obj) {
        Store.importObject(obj, mode);
        toast(mode === 'replace' ? '已覆盖导入' : '导入成功（已合并）', 'ok');
        route(); refreshChrome();
      }).catch(function (e) { toast(e.message, 'err'); });
    };
    if (mode === 'replace') {
      dialog({
        title: '覆盖导入会替换现有记录',
        body: '<p style="font-size:12.5px">进度、笔记、错题会被文件内容替换（Token 与主题保留）。确定继续？</p>',
        buttons: [{ label: '取消', value: null }, { label: '选择文件并覆盖', value: 1, cls: 'danger' }]
      }).then(function (v) {
        if (!v) return;
        fi.onchange = go;
        fi.click();
      });
    } else {
      fi.onchange = go;
      fi.click();
    }
  }

  function resetAll() {
    dialog({
      title: '清空全部本地记录',
      body: '<p style="font-size:12.5px">进度、笔记、错题、收藏、成绩都会被删除且<b>无法恢复</b>。建议先导出备份。</p>',
      buttons: [{ label: '取消', value: null }, { label: '确认清空', value: 1, cls: 'danger' }]
    }).then(function (v) {
      if (!v) return;
      Store.resetAll();
      toast('已清空', 'info');
      route(); refreshChrome();
    });
  }

  /* ══════════════════════════════════════════════════════════
     18. 搜索
     ══════════════════════════════════════════════════════════ */
  var searchIdx = null, searchFilter = 'all';

  function buildSearchIndex() {
    var idx = [];
    SECTIONS.forEach(function (s) {
      var c = content(s.id);
      idx.push({
        kind: 'section', route: '#/s/' + s.id,
        title: s.id + ' ' + s.title, where: s.chapterTitle,
        text: [s.title, s.freqNote, s.chapterTitle].join(' ')
      });
      if (!c) return;
      var plain = stripHTML((c.intuition || '') + ' ' + (c.definition || '') + ' ' + (c.extra || ''));
      if (plain) {
        idx.push({ kind: 'section', route: '#/s/' + s.id, title: s.title + ' · 讲解', where: s.id + ' 讲解', text: plain });
      }
      (c.formulas || []).forEach(function (fm, i) {
        idx.push({
          kind: 'formula', route: '#/s/' + s.id, title: fm.name || ('公式 ' + (i + 1)),
          where: s.id + ' ' + s.title,
          text: [fm.name, fm.tex, fm.cond, fm.mnemonic, fm.use].join(' ').replace(/\\[a-zA-Z]+/g, ' ')
        });
      });
      (c.pitfalls || []).forEach(function (p, i) {
        idx.push({
          kind: 'pitfall', route: '#/s/' + s.id,
          title: '避坑 · ' + stripHTML(p).slice(0, 26),
          where: s.id + ' ' + s.title, text: stripHTML(p)
        });
      });
      (c.quiz || []).forEach(function (q, i) {
        idx.push({
          kind: 'section', route: '#/s/' + s.id,
          title: '自测 ' + (i + 1) + ' · ' + stripHTML(q.stem).slice(0, 26),
          where: s.id + ' 自测', text: stripHTML(q.stem) + ' ' + stripHTML(q.explain || '')
        });
      });
    });
    ((D.exams && D.exams.papers) || []).forEach(function (p) {
      (p.sections || []).forEach(function (sec) {
        (sec.items || []).forEach(function (it, i) {
          idx.push({
            kind: 'exam', route: '#/exam/' + p.id,
            title: p.year + ' · ' + stripHTML(it.stem).slice(0, 40),
            where: p.title, text: stripHTML(it.stem) + ' ' + stripHTML(it.explain || '')
          });
        });
      });
    });
    searchIdx = idx;
    return idx;
  }

  function openSearch() {
    var m = $('#searchModal');
    if (!m) return;
    m.hidden = false;
    var inp = $('#searchInput');
    inp.value = '';
    if (!searchIdx) buildSearchIndex();
    renderSearch('');
    setTimeout(function () { inp.focus(); }, 30);
  }
  function closeSearch() { var m = $('#searchModal'); if (m) m.hidden = true; }

  function renderSearch(q) {
    var box = $('#searchResults');
    if (!box) return;
    var idx = searchIdx || buildSearchIndex();
    q = (q || '').trim().toLowerCase();

    if (!q) {
      var hot = ['行列式', '伴随矩阵', '初等变换', '极大无关组', '特征值', '正交变换', '正定', '克拉默'];
      box.innerHTML = '<div style="padding:10px 12px 6px;font-size:11px;color:var(--ink-4);letter-spacing:.08em">试试这些关键词</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 12px">' +
        hot.map(function (h) { return '<button class="filter" data-hot="' + h + '">' + h + '</button>'; }).join('') + '</div>';
      return;
    }

    var hits = idx.filter(function (it) {
      if (searchFilter !== 'all' && it.kind !== searchFilter) return false;
      return (it.title + ' ' + it.text + ' ' + it.where).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 40);

    if (!hits.length) {
      box.innerHTML = '<div class="empty" style="margin:8px;padding:30px"><span class="e-ico">⌕</span><p>没有找到「' + esc(q) + '」</p></div>';
      return;
    }
    box.innerHTML = hits.map(function (it) {
      var at = it.text.toLowerCase().indexOf(q);
      var snip = at >= 0 ? it.text.slice(Math.max(0, at - 26), at + 70) : it.text.slice(0, 84);
      return '<a class="sr" href="' + it.route + '">' +
        '<div class="sr-top"><span class="sr-kind ' + it.kind + '">' +
        ({ section: '小节', formula: '公式', exam: '真题', pitfall: '避坑' }[it.kind] || it.kind) + '</span>' +
        '<span class="sr-where">' + esc(it.where) + '</span></div>' +
        '<div class="sr-title">' + hl(it.title, q) + '</div>' +
        '<div class="sr-snip">' + hl(snip, q) + '</div></a>';
    }).join('');
    $$('.sr', box).forEach(function (a) {
      a.addEventListener('click', function () { closeSearch(); });
    });
  }
  function hl(s, q) {
    var e = esc(s);
    if (!q) return e;
    try {
      return e.replace(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>');
    } catch (err) { return e; }
  }

  /* ══════════════════════════════════════════════════════════
     19. 全局绑定
     ══════════════════════════════════════════════════════════ */
  function bindGlobal() {
    $('#themeBtn').onclick = cycleTheme;
    $('#sprintBtn').onclick = toggleSprint;
    $('#searchBtn').onclick = openSearch;

    $('#countdownChip').onclick = function () {
      dialog({
        title: '设置考试日期',
        body: '<p style="font-size:12.5px;margin-bottom:6px">用来算首页倒计时。不确定具体日期，填个大概就行。</p>' +
          '<input class="field" type="date" id="dlgDate" value="' + esc(Store.state.settings.examDate || '') + '">',
        buttons: [{ label: '取消', value: null }, { label: '保存', value: 1, cls: 'primary' }]
      }).then(function (v) {
        if (!v) return;
        var inp = $('#dlgDate');
        if (inp && inp.value) {
          Store.state.settings.examDate = inp.value;
          Store.persist();
          paintCountdown();
          toast('已设置：还有 ' + daysLeft() + ' 天', 'ok');
          if (currentRoute[0] === 'home' || currentRoute[0] === 'settings') route();
        }
      });
    };

    var si = $('#searchInput');
    si.addEventListener('input', function () { renderSearch(si.value); });
    si.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSearch();
      if (e.key === 'Enter') {
        var first = $('#searchResults .sr');
        if (first) { location.hash = first.getAttribute('href'); closeSearch(); }
      }
    });
    $('#searchFilters').addEventListener('click', function (e) {
      var b = e.target.closest('.sp-filter');
      if (!b) return;
      $$('.sp-filter').forEach(function (x) { x.classList.toggle('active', x === b); });
      searchFilter = b.getAttribute('data-f');
      renderSearch(si.value);
    });
    $('#searchResults').addEventListener('click', function (e) {
      var h = e.target.closest('[data-hot]');
      if (h) { si.value = h.getAttribute('data-hot'); renderSearch(si.value); si.focus(); }
    });
    $('#searchModal').addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) closeSearch();
    });

    var sb = $('#sidebar'), scrim = $('#scrim');
    $('#menuBtn').onclick = function () { sb.classList.add('open'); scrim.classList.add('show'); };
    $('#sidebarClose').onclick = function () { sb.classList.remove('open'); scrim.classList.remove('show'); };
    scrim.onclick = function () { sb.classList.remove('open'); scrim.classList.remove('show'); };
    sb.addEventListener('click', function (e) {
      if (e.target.closest('a')) { sb.classList.remove('open'); scrim.classList.remove('show'); }
    });

    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
      if (e.key === 'Escape') closeSearch();
      if (!typing && e.key === '/') { e.preventDefault(); openSearch(); }
    });

    window.addEventListener('hashchange', route);

    /* 视图事件：只挂一次 */
    var view = $('#view');
    view.addEventListener('click', onViewClick);
    view.addEventListener('input', onViewInput);
    view.addEventListener('change', function (e) {
      if (e.target.id === 'examDateInput') {
        Store.state.settings.examDate = e.target.value;
        Store.persist();
        paintCountdown();
        toast('考试日期已更新', 'ok');
      }
      if (e.target.id === 'gistToken' || e.target.id === 'gistId') syncSaveCfg();
    });

    Store.on(function () { refreshChrome(); });

    window.addEventListener('beforeunload', function () {
      var c = Store.state.settings.sync;
      if (c.auto && c.token && c.gistId) {
        try {
          fetch('https://api.github.com/gists/' + c.gistId, {
            method: 'PATCH', keepalive: true,
            headers: { 'Authorization': 'token ' + c.token, 'Content-Type': 'application/json' },
            body: JSON.stringify({ files: {} })
          });
        } catch (e) {}
      }
    });
  }

  /* ══════════════════════════════════════════════════════════
     20. 启动
     ══════════════════════════════════════════════════════════ */
  function boot() {
    Store.load();
    applyTheme(Store.state.settings.theme || 'light');
    applySprint(Store.state.settings.sprint);
    buildNav();
    bindGlobal();

    var b = $('#boot');
    if (b) b.style.display = 'none';
    $('#app').hidden = false;

    if (!location.hash) location.hash = '#/home';
    route();

    var fs = $('#footStamp');
    if (fs) {
      fs.textContent = 'v1.0 · ' + SECTIONS.length + ' 节 · ' +
        ((D.exams && D.exams.papers) ? D.exams.papers.length : 0) + ' 套真题';
    }
    if (Store.state.settings.sync.auto) Store.scheduleAuto();
  }

  global.LA = {
    route: route, rerenderMath: rerenderMath, mathFallbackWarn: mathFallbackWarn,
    toast: toast, syncUI: syncUI, renderMath: renderMath,
    state: function () { return Store.state; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

})(window);
