/* ============================================================
   assets/app.js — 应用主引擎
   路由 / 仪表盘 / 章节渲染 / 自测判分 / 笔记 / 搜索 / 冲刺 / 模拟考 / 同步面板
   ============================================================ */
(function (App) {
  'use strict';

  var D = window.PROB_DATA;
  var Store = App.Store, Sync = App.Sync;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function h(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.firstElementChild;
  }
  App.esc = esc;

  /* ---------- KaTeX 渲染 ---------- */
  var mathPending = [];
  var ENT_DEC = document.createElement('textarea');
  /* 正文以 innerHTML 注入，数学区里的 "<" ">" 必须先转义成实体，
     否则浏览器会把 "<" 当标签开始、吞掉后面的内容。
     取到文本节点后，只把 &lt; / &gt; 解码回 "<" / ">"，
     而 "&" 保持裸字符——KaTeX 的 cases/array 正需要裸 "&" 作列分隔符。 */
  function decodeEntities(s) {
    return String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  }
  /* 注入 HTML 之前：把数学区里的 "<" ">" "&" 转成实体，
     避免浏览器把它们当成标签或实体解析而吞掉正文。
     取出文本节点后再用 decodeEntities 还原成原始字符交给 KaTeX。 */
  function escMathInHtml(html) {
    return String(html === null || html === undefined ? '' : html)
      .replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, function (seg) {
        return seg.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      });
  }
  function renderMath(root) {
    if (!root) return;
    if (!window.katex) { mathPending.push(root); return; }
    var nodes = [];
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var p = node.parentNode;
      if (!p) return;
      var tag = p.nodeName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'CODE') return;
      if (p.closest && p.closest('.katex,.no-math')) return;
      var s = node.nodeValue;
      if (s.indexOf('$') === -1) return;
      var re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
      var frag = document.createDocumentFragment();
      var last = 0, m, changed = false;
      while ((m = re.exec(s))) {
        changed = true;
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        var tex = decodeEntities((m[1] !== undefined) ? m[1] : m[2]);
        var disp = (m[1] !== undefined);
        try {
          var span = document.createElement('span');
          window.katex.render(tex, span, { displayMode: disp, throwOnError: false, strict: false });
          frag.appendChild(span);
        } catch (e) {
          frag.appendChild(document.createTextNode((disp ? '$$' : '$') + tex + (disp ? '$$' : '$')));
        }
        last = re.lastIndex;
      }
      if (!changed) return;
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      try { p.replaceChild(frag, node); } catch (e) { /* ignore */ }
    });
  }
  function flushMath() {
    var q = mathPending.splice(0);
    q.forEach(function (r) { renderMath(r); });
  }
  App.renderMath = renderMath;

  /* ---------- 轻量 Markdown（笔记 / 解析文本） ---------- */
  function md(text) {
    var s = esc(text || '');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/^### (.*)$/gm, '<h4>$1</h4>');
    s = s.replace(/^## (.*)$/gm, '<h3>$1</h3>');
    s = s.replace(/^# (.*)$/gm, '<h2>$1</h2>');
    s = s.replace(/^- (.*)$/gm, '<li>$1</li>');
    s = s.replace(/\n/g, '<br>');
    return '<div class="no-math-keep">' + s + '</div>';
  }
  App.md = md;

  /* 生成折叠标题用的纯文本摘要：去掉 HTML 标签、** 标记与 LaTeX 记号 */
  function stripTex(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/<[^>]+>/g, '')
      .replace(/\*\*/g, '')
      .replace(/\$\$?[\s\S]*?\$\$?/g, '公式')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* 轻量富文本：**粗体** → <strong>。
     同时承担 HTML 安全：正文以 innerHTML 注入时，数学区里的 "<" ">" "&"
     必须先转义成实体，否则浏览器会把 "<" 当成标签开始、吞掉后面的正文。
     renderMath 取到文本节点后会再解码回原始字符交给 KaTeX（KaTeX 不认实体）。 */
  function rich(text) {
    return escMathInHtml(String(text === null || text === undefined ? '' : text)
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>'));
  }
  App.rich = rich;

  /* ---------- Toast / Modal ---------- */
  var toastTimer = null;
  function toast(msg, kind) {
    var t = $('#toast');
    t.textContent = msg;
    t.className = 'toast' + (kind ? ' ' + kind : '');
    t.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2800);
  }
  App.toast = toast;

  function openModal(title, bodyHtml, footHtml) {
    var wrap = $('#modalWrap'), card = $('#modalCard');
    card.innerHTML = '<h3>' + title + '</h3>' + bodyHtml + (footHtml ? '<div class="m-foot">' + footHtml + '</div>' : '');
    wrap.hidden = false;
    return card;
  }
  function closeModal() { $('#modalWrap').hidden = true; }
  App.openModal = openModal;
  App.closeModal = closeModal;

  /* ---------- 进度统计 ---------- */
  var STATUS = {
    none: { label: '未开始', cls: 'st-none' },
    learning: { label: '学习中', cls: 'st-learn' },
    mastered: { label: '已掌握', cls: 'st-mastered' },
    review: { label: '需复习', cls: 'st-review' }
  };
  App.STATUS = STATUS;

  function allSections() { return D.sectionList || []; }

  function progressOverview() {
    var list = allSections();
    var st = Store.get();
    var cnt = { none: 0, learning: 0, mastered: 0, review: 0 };
    list.forEach(function (s) {
      var p = st.progress[s.id];
      var k = (p && p.status) ? p.status : 'none';
      if (!cnt[k]) cnt[k] = 0;
      cnt[k]++;
    });
    var done = cnt.mastered;
    return {
      total: list.length, cnt: cnt,
      pct: list.length ? Math.round(done / list.length * 100) : 0,
      learnPct: list.length ? Math.round((done + cnt.learning * 0.5) / list.length * 100) : 0
    };
  }
  App.progressOverview = progressOverview;

  function chapterProgress(ch) {
    var st = Store.get();
    var mastered = 0, learning = 0;
    ch.sections.forEach(function (s) {
      var p = st.progress[s.id];
      var k = (p && p.status) ? p.status : 'none';
      if (k === 'mastered') mastered++;
      else if (k === 'learning' || k === 'review') learning++;
    });
    return { mastered: mastered, learning: learning, total: ch.sections.length };
  }

  /* ---------- 考频徽章 ---------- */
  function tierInfo(item) {
    var tm = (D.meta && D.meta.tierMeta) || {};
    var t = item && item.tier;
    if (!t) {
      var ht = item && item.heat;
      t = ht === '🔥' ? 'must' : ht === '⭐' ? 'high' : ht === '📌' ? 'mid' : ht === '📎' ? 'low' : 'none';
    }
    return tm[t] || { label: (item && item.badgeLabel) || '基础', icon: (item && item.heat) || '📌', cls: 'tier-mid' };
  }
  function tierBadge(item, compact) {
    var info = tierInfo(item);
    return '<span class="badge ' + info.cls + (compact ? ' compact' : '') + '">'
      + (compact ? esc(info.label) : (info.icon + ' ' + esc(info.label))) + '</span>';
  }

  /* ---------- 侧边目录树 ---------- */
  function renderTree() {
    var st = Store.get();
    var r = parseHash();
    var activeCh = '';
    if (r.view === 'sec' && r.arg) {
      var hit = allSections().filter(function (x) { return x.id === r.arg; })[0];
      if (hit) activeCh = hit.ch;
    }
    var openState = {};
    $$('.tree-ch').forEach(function (d) { if (d.open) openState[d.getAttribute('data-ch')] = true; });
    if (!Object.keys(openState).length) openState['ch1'] = true;
    if (activeCh) openState[activeCh] = true;

    var html = '';
    (D.chapters || []).forEach(function (ch) {
      var cp = chapterProgress(ch);
      var isOpen = !!openState[ch.id];
      html += '<details class="tree-ch" data-ch="' + ch.id + '"' + (isOpen ? ' open' : '') + '>';
      html += '<summary><span class="chev"></span><span class="ch-n">' + ch.num + '</span><span class="ch-t">' + esc(ch.title) + '</span>';
      html += '<span class="ch-meta">' + cp.mastered + '/' + cp.total + '</span></summary>';
      ch.sections.forEach(function (s) {
        var p = st.progress[s.id];
        var k = (p && p.status) ? p.status : 'none';
        var isActive = (r.view === 'sec' && r.arg === s.id);
        html += '<a class="tree-sec' + (isActive ? ' active' : '') + '" href="#/sec/' + s.id + '" data-sec="' + s.id + '">'
          + '<span class="dot s-' + k + '"></span>'
          + '<span class="s-id">' + s.id + '</span>'
          + '<span class="s-title">' + esc(s.title) + '</span>'
          + tierBadge(s, true)
          + '</a>';
      });
      html += '</details>';
    });
    $('#tree').innerHTML = html;

    var ov = progressOverview();
    $('#sideProgress').innerHTML =
      '<div class="row" style="justify-content:space-between;margin-bottom:6px">'
      + '<span class="tiny" style="font-weight:700">全 10 章总进度</span>'
      + '<span class="tiny muted">' + ov.pct + '% · ' + ov.cnt.mastered + '/' + ov.total + ' 节</span></div>'
      + '<div class="bar"><div class="bar-fill" style="width:' + ov.pct + '%"></div></div>'
      + '<div class="row tiny muted" style="margin-top:7px;gap:10px">'
      + '<span>🔥 学习中 ' + ov.cnt.learning + '</span><span>📌 需复习 ' + ov.cnt.review + '</span></div>';

    var due = Store.dueWrong().length;
    var side = $('#sideCount');
    side.innerHTML = '错题待复习 <b>' + due + '</b><br>连续学习 ' + Store.streak() + ' 天';
  }

  /* ---------- 路由 ---------- */
  function parseHash() {
    var h = (location.hash || '#/dash').replace(/^#\/?/, '');
    var parts = h.split('/');
    return { view: parts[0] || 'dash', arg: parts.slice(1).join('/') };
  }

  function route() {
    var r = parseHash();
    var main = $('#main');
    main.scrollTop = 0;
    $$('.tree-sec').forEach(function (a) { a.classList.toggle('active', r.view === 'sec' && a.getAttribute('data-sec') === r.arg); });
    $$('#topnav button').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-nav') === r.view); });

    if (r.view === 'dash') renderDash(main);
    else if (r.view === 'sec') renderSection(main, r.arg);
    else if (r.view === 'cheat') renderCheat(main, r.arg);
    else if (r.view === 'lab') renderLab(main, r.arg);
    else if (r.view === 'wrong') renderWrong(main);
    else if (r.view === 'exam') renderExam(main, r.arg);
    else renderDash(main);

    renderMath(main);
    renderTree();
    document.body.classList.toggle('nav-open', false);
  }
  App.route = route;

  /* ---------- 仪表盘 ---------- */
  function renderDash(main) {
    var ov = progressOverview();
    var st = Store.get();
    var days = st.meta.streakDays || [];
    var today = new Date();
    var todayKey = today.getFullYear() + '-' + (today.getMonth() + 1 < 10 ? '0' : '') + (today.getMonth() + 1) + '-' + (today.getDate() < 10 ? '0' : '') + today.getDate();
    var studiedToday = days.indexOf(todayKey) !== -1;
    var due = Store.dueWrong();
    var examDate = st.profile.examDate;
    var daysLeft = null;
    if (examDate) {
      var d = new Date(examDate + 'T00:00:00');
      daysLeft = Math.ceil((d - new Date(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
    }
    var quizTotal = 0, quizRight = 0;
    Object.keys(st.quiz).forEach(function (k) {
      var g = st.quiz[k];
      Object.keys(g.right || {}).forEach(function (q) { quizTotal++; if (g.right[q]) quizRight++; });
    });
    var exams = D.exams || [];

    var h = '<div class="page-head"><div class="page-title">学习仪表盘</div>'
      + '<div class="page-sub">' + esc(D.meta.title) + ' · ' + esc(D.meta.subtitle) + '　|　' + esc(D.meta.scope) + '</div></div>';

    h += '<div class="grid g4" style="margin-bottom:16px">'
      + '<div class="stat"><div class="stat-k">总体掌握度</div><div class="stat-v">' + ov.pct + '<small>%</small></div>'
      +   '<div class="bar" style="margin-top:8px"><div class="bar-fill ok" style="width:' + ov.pct + '%"></div></div>'
      +   '<div class="stat-hint">' + ov.cnt.mastered + ' 已掌握 / ' + ov.total + ' 节</div></div>'
      + '<div class="stat"><div class="stat-k">连续学习</div><div class="stat-v">' + Store.streak() + '<small>天</small></div>'
      +   '<div class="stat-hint">' + (studiedToday ? '今天已打卡 ✓' : '今天还没学习') + ' · 累计 ' + days.length + ' 天</div></div>'
      + '<div class="stat"><div class="stat-k">今日待复习</div><div class="stat-v">' + due.length + '<small>题</small></div>'
      +   '<div class="stat-hint">艾宾浩斯 1/2/4/7/15 天曲线</div></div>'
      + '<div class="stat"><div class="stat-k">' + (daysLeft === null ? '考试倒计时' : (daysLeft >= 0 ? '距考试还有' : '考试已过')) + '</div>'
      +   '<div class="stat-v">' + (daysLeft === null ? '—' : Math.abs(daysLeft)) + (daysLeft === null ? '' : '<small>天</small>') + '</div>'
      +   '<div class="stat-hint">' + (examDate ? esc(examDate) : '未设置考试日期') + '</div></div>'
      + '</div>';

    h += '<div class="grid g2" style="margin-bottom:16px">';
    h += '<div class="panel"><div class="panel-h">全 10 章掌握度与考频地图<span class="ph-sub">点章节名直达</span></div><div class="panel-b">';
    (D.chapters || []).forEach(function (ch) {
      var cp = chapterProgress(ch);
      var pct = Math.round(cp.mastered / cp.total * 100);
      var mustCnt = ch.sections.filter(function (s) { return s.tier === 'must'; }).length;
      var highCnt = ch.sections.filter(function (s) { return s.tier === 'high'; }).length;
      var srcTag = ch.hasCourseware === true
        ? '<span class="badge ghost">有本校课件</span>'
        : (ch.hasCourseware === 'partial'
          ? '<span class="badge tier-mid">7.1 有课件 / 7.2~7.4 补全</span>'
          : '<span class="badge tier-none">无课件 · 目录补全</span>');
      h += '<div class="chcard" style="margin-bottom:9px;cursor:pointer" data-goch="' + ch.id + '">'
        + '<div class="chcard-h"><b>第 ' + ch.num + ' 章 · ' + esc(ch.title) + '</b><span class="n">' + cp.mastered + '/' + cp.total + ' 节</span></div>'
        + '<div class="bar"><div class="bar-fill ' + (pct >= 60 ? 'ok' : pct >= 25 ? 'mid' : 'hot') + '" style="width:' + pct + '%"></div></div>'
        + '<div class="chcard-p">'
        +   (mustCnt ? '<span class="badge tier-must">🔥 必考 ' + mustCnt + '</span>' : '')
        +   (highCnt ? '<span class="badge tier-high">⭐ 高频 ' + highCnt + '</span>' : '')
        +   (!mustCnt && !highCnt ? '<span class="badge tier-none">🧭 未见真题</span>' : '')
        +   srcTag
        +   (ch.share ? '<span class="tiny muted" style="margin-left:auto">分值 ' + esc(ch.share) + '</span>' : '')
        + '</div>'
        + '</div>';
    });
    h += '</div></div>';

    var errList = (D.meta && D.meta.errata) || [];
    var errHtml = '';
    if (errList.length) {
      errHtml = '<div class="errata-box" style="margin-top:14px">'
        + '<div class="errata-title">⚠️ 本校原课件 2 处印刷勘误预警（已逐页核对原图）</div>'
        + errList.map(function (er) {
            return '<div class="errata-item"><span class="badge tier-must" style="cursor:pointer" data-gosec="' + er.section + '">第 ' + er.section + ' 节</span> '
              + '<b>' + esc(er.source) + '</b>：' + rich(er.detail) + '</div>';
          }).join('')
        + '</div>';
    }

    h += '<div class="panel"><div class="panel-h">学习概览与考频说明</div><div class="panel-b">'
      + '<div class="grid g3">'
      + '<div class="ss"><div class="k">已做自测题</div><div class="v">' + quizRight + ' / ' + quizTotal + '</div></div>'
      + '<div class="ss"><div class="k">正确率</div><div class="v">' + (quizTotal ? Math.round(quizRight / quizTotal * 100) : 0) + '%</div></div>'
      + '<div class="ss"><div class="k">错题本总数</div><div class="v">' + Object.keys(st.wrong).length + '</div></div>'
      + '<div class="ss"><div class="k">收藏条目</div><div class="v">' + Object.keys(st.fav).length + '</div></div>'
      + '<div class="ss"><div class="k">全库真题</div><div class="v">' + exams.length + '</div></div>'
      + '<div class="ss"><div class="k">笔记小节</div><div class="v">' + Object.keys(st.notes).length + '</div></div>'
      + '</div>'
      + '<div class="tier-legend" style="margin-top:14px">'
      +   '<span class="badge tier-must">🔥 必考</span>'
      +   '<span class="badge tier-high">⭐ 高频</span>'
      +   '<span class="badge tier-mid">📌 中频</span>'
      +   '<span class="badge tier-low">📎 低频</span>'
      +   '<span class="badge tier-none">🧭 未见真题</span>'
      + '</div>'
      + '<div class="hint" style="margin-top:10px">💡 <b>期末提分路线</b>：先吃透全部 <b style="color:var(--hot)">🔥 必考</b> 节（尤其是第 2/3 章分布与密度、7.1 点估计、8.2 单正态均值假设检验压轴 10 分大题），再刷 ⭐ 高频客观题；🧭 未见真题（7.4、8.3~8.4、第 9~10 章）按需速览框架即可。</div>'
      + errHtml
      + '</div></div></div>';

    h += '<div class="panel"><div class="panel-h">今日高优推荐<span class="ph-sub">优先未掌握的必考 / 高频小节</span></div><div class="panel-b">';
    var tierWeight = { must: 50, high: 35, mid: 20, low: 10, none: 0 };
    var rec = allSections().slice().sort(function (a, b) {
      var pa = Store.getProgress(a.id), pb = Store.getProgress(b.id);
      var sa = (pa.status === 'mastered' ? -200 : 0) + (tierWeight[a.tier] || 0) + a.freq;
      var sb = (pb.status === 'mastered' ? -200 : 0) + (tierWeight[b.tier] || 0) + b.freq;
      return sb - sa;
    }).slice(0, 6);
    h += '<div class="grid g3">';
    rec.forEach(function (s) {
      var p = Store.getProgress(s.id);
      var k = (p && p.status) ? p.status : 'none';
      h += '<div class="chcard" style="cursor:pointer" data-gosec="' + s.id + '">'
        + '<div class="chcard-h">' + tierBadge(s, false)
        + '<b>' + s.id + '</b><span class="n" style="margin-left:auto">' + STATUS[k].label + '</span></div>'
        + '<div class="tiny" style="margin-top:4px;font-weight:600">' + esc(s.title) + '</div>'
        + '<div class="tiny muted" style="margin-top:5px">真题命中 ' + s.freq + ' 次 · ' + (s.hasCourseware ? '有本校课件' : '无课件补全') + '</div></div>';
    });
    h += '</div></div></div>';

    main.innerHTML = h;
    $$('[data-gosec]', main).forEach(function (el) {
      el.addEventListener('click', function () { location.hash = '#/sec/' + el.getAttribute('data-gosec'); });
    });
    $$('[data-goch]', main).forEach(function (el) {
      el.addEventListener('click', function () {
        var ch = D.chapters.filter(function (c) { return c.id === el.getAttribute('data-goch'); })[0];
        if (!ch) return;
        var tree = $('#tree'), d = tree.querySelector('[data-ch="' + ch.id + '"]');
        if (d) d.open = true;
        var first = ch.sections[0];
        if (first) location.hash = '#/sec/' + first.id;
      });
    });
  }

  /* ---------- 真题卡片 ---------- */
  function examHTML(e) {
    var st = Store.get();
    var faved = Store.isFav(e.id);
    var opts = '';
    if (e.options && e.options.length) {
      opts = '<div class="q-opts" style="margin-top:9px">';
      e.options.forEach(function (o, i) {
        opts += '<div class="q-opt locked"><span class="ok">' + 'ABCD'.charAt(i) + '</span><span>' + rich(o) + '</span></div>';
      });
      opts += '</div>';
    }
    var reuse = '';
    if (e.reuseOf && e.reuseOf.length) {
      reuse = '<div class="tiny muted" style="margin-top:8px">🔁 同一题目还出现在：' + e.reuseOf.join('、') + '</div>';
    }
    return '<div class="exam-card" id="ex_' + esc(e.id) + '">'
      + '<div class="exam-h">'
      +   '<span class="badge ' + (e.heat === '🔥' ? 'hot' : e.heat === '⭐' ? 'mid' : 'low') + '">' + (e.heat || '📌') + '</span>'
      +   '<span class="badge ghost">' + esc(e.type) + '</span>'
      +   (e.no ? '<span class="badge ghost">原卷第 ' + e.no + ' 题</span>' : '')
      +   '<span class="src">来源：<b>' + esc(e.paper || '') + '</b>' + (e.year ? '（' + esc(e.year) + '）' : '') + '</span>'
      +   '<button class="mini-btn" style="margin-left:auto" data-fav="' + esc(e.id) + '">' + (faved ? '★ 已收藏' : '☆ 收藏') + '</button>'
      + '</div>'
      + '<div class="exam-b">'
      +   '<div class="stem">' + rich(e.stem) + '</div>'
      +   opts
      +   '<details class="fold" style="margin-top:11px"><summary>查看答案与解析</summary><div class="fold-body">'
      +     '<div class="ans-box"><b>答案：</b>' + rich(e.answer) + '</div>'
      +     (e.solution ? '<div class="pre" style="margin-top:9px">' + rich(e.solution) + '</div>' : '')
      +     reuse
      +   '</div></details>'
      + '</div></div>';
  }

  function bindExamCards(root) {
    $$('[data-fav]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-fav');
        var ex = (D.exams || []).filter(function (x) { return x.id === id; })[0];
        if (!ex) return;
        var on = Store.toggleFav({ id: id, section: ex.section });
        b.textContent = on ? '★ 已收藏' : '☆ 收藏';
        toast(on ? '已加入收藏' : '已取消收藏', 'ok');
      });
    });
  }

  /* ---------- 自测题引擎 ---------- */
  function normFill(s) {
    return String(s === null || s === undefined ? '' : s)
      .toLowerCase()
      .replace(/[\u3000\s]/g, '')
      .replace(/\$/g, '')
      .replace(/[−–—]/g, '-')
      .replace(/[（]/g, '(').replace(/[）]/g, ')')
      .replace(/[，]/g, ',').replace(/[。]/g, '.')
      .replace(/\\left|\\right/g, '')
      .replace(/\\d?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '$1/$2')
      .replace(/\\d?frac\s*\{([^{}]*)\}\s*([0-9]+)/g, '$1/$2');
  }
  function fillMatch(user, ans) {
    var u = normFill(user);
    var list = Array.isArray(ans) ? ans : [ans];
    for (var i = 0; i < list.length; i++) {
      var a = normFill(list[i]);
      if (!a) continue;
      if (u === a) return true;
      if (a.length > 3 && u.indexOf(a) !== -1) return true;
    }
    return false;
  }

  function quizHTML(sec) {
    if (!sec.quiz || !sec.quiz.length) return '';
    var st = Store.get();
    var rec = Store.getQuiz(sec.id);
    var h = '<div class="mod" id="modQuiz"><div class="mod-h"><span class="mi" style="background:var(--accent-soft);color:var(--accent)">✎</span>随堂自测'
      + '<span class="mh-sub">' + sec.quiz.length + ' 题 · 自动判分</span></div><div class="mod-b" id="quizBody"></div></div>';
    var body = '';
    sec.quiz.forEach(function (q, i) {
      var qid = 'Q:' + sec.id + ':' + i;
      var answered = rec.answers && rec.answers[qid] !== undefined;
      body += '<div class="quiz" data-qid="' + qid + '" data-idx="' + i + '">'
        + '<div class="quiz-h"><span class="qno">' + (i + 1) + '</span><span>' + esc(q.kind || '') + '</span>'
        + '<span class="qtype">' + (q.type === 'judge' ? '判断' : q.type === 'fill' ? '填空' : q.type === 'subject' ? '主观' : '单选') + '</span></div>'
        + '<div class="quiz-b"><div class="q-stem">' + rich(q.q) + '</div>';
      if (q.type === 'fill') {
        body += '<input class="q-fill" type="text" placeholder="输入答案（支持 LaTeX，如 \\frac{1}{2}）" value="' + esc(answered ? (rec.answers[qid] || '') : '') + '">';
      } else if (q.type === 'subject') {
        body += '<textarea class="subj-input" placeholder="写下你的思路与答案，然后自评："></textarea>';
      } else {
        body += '<div class="q-opts">';
        (q.options || []).forEach(function (o, j) {
          var letter = 'ABCDEF'.charAt(j);
          body += '<button class="q-opt" data-pick="' + j + '"><span class="ok">' + letter + '</span><span>' + rich(o) + '</span></button>';
        });
        body += '</div>';
      }
      body += '<div class="quiz-foot">'
        + '<button class="btn sm primary" data-act="check">提交</button>'
        + '<button class="btn sm" data-act="reveal">看答案</button>'
        + '<span class="quiz-res"></span>'
        + '</div></div></div>';
    });
    body += '<div class="row" style="margin-top:4px"><button class="btn" id="quizAllCheck">全部提交并判分</button>'
      + '<span class="tiny muted" id="quizScore"></span></div>';
    return { html: h, body: body };
  }

  function bindQuiz(root, sec) {
    var rec = Store.getQuiz(sec.id);
    function meta(i) {
      var q = sec.quiz[i];
      return {
        id: 'Q:' + sec.id + ':' + i,
        section: sec.id,
        chapter: sec.chapter,
        kind: q.kind || '随堂自测',
        stem: q.q.replace(/<[^>]+>/g, '').replace(/\*\*/g, ''),
        right: q.answer
      };
    }
    $$('.quiz', root).forEach(function (box) {
      var idx = parseInt(box.getAttribute('data-idx'), 10);
      var q = sec.quiz[idx];
      var qid = box.getAttribute('data-qid');
      var res = $('.quiz-res', box);
      var locked = false;

      function mark(ok) {
        res.className = 'quiz-res ' + (ok ? 'ok' : 'bad');
        res.textContent = ok ? '✓ 答对了' : '✗ 答错了，已加入错题本';
      }
      function reveal() {
        locked = true;
        var ex = h('<div class="quiz-exp"><b>参考答案：</b>' + rich(q.answer || '') + (q.explain ? '<br>' + rich(q.explain) : '') + '</div>');
        var foot = $('.quiz-foot', box);
        if (!$('.quiz-exp', box)) {
          foot.after(ex);
          renderMath(ex);
        }
        $$('.q-opt', box).forEach(function (b, j) {
          b.classList.add('locked');
          var correct = String(q.answer).trim().toUpperCase() === 'ABCDEF'.charAt(j);
          if (correct) b.classList.add('right');
          else if (b.classList.contains('sel')) b.classList.add('bad');
        });
      }

      $$('.q-opt', box).forEach(function (b) {
        b.addEventListener('click', function () {
          if (locked) return;
          $$('.q-opt', box).forEach(function (x) { x.classList.remove('sel'); });
          b.classList.add('sel');
        });
      });

      var chk = $('[data-act="check"]', box);
      if (chk) chk.addEventListener('click', function () {
        if (locked) return;
        var my = null, ok = false;
        if (q.type === 'fill') {
          var inp = $('.q-fill', box);
          my = inp.value.trim();
          if (!my) { res.className = 'quiz-res bad'; res.textContent = '请先填写答案'; return; }
          ok = fillMatch(my, q.answer);
        } else if (q.type === 'subject') {
          var ta = $('.subj-input', box);
          if (!ta.value.trim()) { res.className = 'quiz-res bad'; res.textContent = '请先写下你的解答'; return; }
          locked = true;
          var ex2 = h('<div class="quiz-exp"><b>参考答案：</b>' + (q.answer || '') + (q.explain ? '<br>' + rich(q.explain) : '') + '<br><br><b>自评：</b>'
            + '<button class="btn sm" data-self="ok">我写对了</button> <button class="btn sm danger" data-self="no">还不会，加入错题本</button></div>');
          $('.quiz-foot', box).after(ex2);
          $('[data-self="ok"]', ex2).addEventListener('click', function () {
            Store.recordQuiz(sec.id, qid, true, { my: ta.value.trim(), meta: meta(idx) });
            mark(true); ex2.remove(); renderTree();
          });
          $('[data-self="no"]', ex2).addEventListener('click', function () {
            Store.recordQuiz(sec.id, qid, false, { my: ta.value.trim(), meta: meta(idx) });
            mark(false); ex2.remove(); renderTree();
          });
          return;
        } else {
          var sel = $('.q-opt.sel', box);
          if (!sel) { res.className = 'quiz-res bad'; res.textContent = '请先选择'; return; }
          my = sel.querySelector('span:last-child').textContent;
          var letter = 'ABCDEF'.charAt(parseInt(sel.getAttribute('data-pick'), 10));
          ok = (String(q.answer).trim().toUpperCase() === letter)
            || (String(q.answer).trim() === my.trim());
        }
        locked = true;
        Store.recordQuiz(sec.id, qid, ok, { my: my, meta: meta(idx) });
        mark(ok);
        reveal();
        renderTree();
      });
      var rev = $('[data-act="reveal"]', box);
      if (rev) rev.addEventListener('click', function () { reveal(); });
    });

    var all = $('#quizAllCheck', root);
    if (all) all.addEventListener('click', function () {
      var right = 0, total = 0;
      $$('.quiz', root).forEach(function (box) {
        var idx = parseInt(box.getAttribute('data-idx'), 10);
        var q = sec.quiz[idx], qid = box.getAttribute('data-qid');
        var res = $('.quiz-res', box);
        var my = null, ok = false;
        if (q.type === 'fill') {
          var inp = $('.q-fill', box);
          my = inp.value.trim();
          if (!my) return;
          ok = fillMatch(my, q.answer);
        } else if (q.type === 'subject') {
          return;
        } else {
          var sel = $('.q-opt.sel', box);
          if (!sel) return;
          my = sel.querySelector('span:last-child').textContent;
          var letter = 'ABCDEF'.charAt(parseInt(sel.getAttribute('data-pick'), 10));
          ok = (String(q.answer).trim().toUpperCase() === letter) || (String(q.answer).trim() === my.trim());
        }
        total++; if (ok) right++;
        Store.recordQuiz(sec.id, qid, ok, { my: my, meta: meta(idx) });
        res.className = 'quiz-res ' + (ok ? 'ok' : 'bad');
        res.textContent = ok ? '✓ 答对了' : '✗ 答错了，已加入错题本';
        $$('.q-opt', box).forEach(function (b, j) {
          b.classList.add('locked');
          if (String(q.answer).trim().toUpperCase() === 'ABCDEF'.charAt(j)) b.classList.add('right');
          else if (b.classList.contains('sel')) b.classList.add('bad');
        });
      });
      var sc = $('#quizScore', root);
      if (sc) sc.textContent = '本节自测：' + right + ' / ' + total + ' 正确（主观题不计入自动判分）';
      renderTree();
    });
  }

  /* ---------- 章节页 ---------- */
  function renderSection(main, sid) {
    var sec = (D.sections || {})[sid];
    if (!sec) {
      main.innerHTML = '<div class="empty"><div class="e-ico">🧭</div><h3>未找到小节 ' + esc(sid) + '</h3><p><a href="#/dash">返回仪表盘</a></p></div>';
      return;
    }
    Store.bumpVisit(sid);
    var p = Store.getProgress(sid);
    var status = p.status || 'none';
    var exams = (D.exams || []).filter(function (e) {
      return e.section === sid || (e.tags || []).indexOf(sid) !== -1;
    });
    var filled = !!sec.filled;

    var syl = allSections().filter(function (x) { return x.id === sid; })[0] || {};
    var secMerged = Object.assign({}, syl, sec);

    var h = '<div class="sec-head">'
      + '<div class="sec-title"><span class="sid">' + sid + '</span>' + esc(sec.title)
      + tierBadge(secMerged, false)
      + (secMerged.hasCourseware === false ? '<span class="badge ghost">无本校课件 · 教材补全</span>' : '<span class="badge ghost">本校课件覆盖</span>')
      + '<span class="st-badge ' + STATUS[status].cls + '">' + STATUS[status].label + '</span></div>'
      + '<div class="sec-meta">'
      +   '<span class="tiny muted">真题命中 <b>' + (sec.freq || 0) + '</b> 次 · 本节真题 <b>' + exams.length + '</b> 道 · 自测 <b>' + ((sec.quiz && sec.quiz.length) || 0) + '</b> 题 · 访问 ' + (p.visits || 0) + ' 次</span>'
      + '</div>'
      + '<div class="sec-actions">'
      +   '<button class="btn sm" data-st="none">未开始</button>'
      +   '<button class="btn sm" data-st="learning">学习中</button>'
      +   '<button class="btn sm" data-st="mastered">已掌握</button>'
      +   '<button class="btn sm" data-st="review">需复习</button>'
      +   '<button class="btn sm" id="btnNote">📝 我的笔记</button>'
      +   (exams.length ? '<button class="btn sm" id="btnExamJump">🎯 本节真题（' + exams.length + '）</button>' : '')
      + '</div></div>';

    // 低频/未见真题标注横幅
    if (sec.lowFreqNote) {
      h += '<div class="lowfreq-banner"><b>🧭 无本校课件，按教材目录补全（低频/未见真题）</b>'
        + '<span>历年期末试卷均未考查本节内容。除非任课教师考前明确划入范围，建议仅速览下方核心公式框架，将主力时间留给 🔥 必考 / ⭐ 高频 章节。</span></div>';
    } else if (sec.partialLowFreq) {
      h += '<div class="lowfreq-banner partial"><b>📌 考频分层提示</b><span>' + rich(sec.partialLowFreq) + '</span></div>';
    }

    // 本校课件印刷勘误提醒
    if (sec.errata && sec.errata.length) {
      h += '<div class="errata-box" data-sprint="1" style="margin-bottom:16px"><div class="errata-title">⚠️ 本校原课件印刷勘误提醒（考场避坑）</div>'
        + sec.errata.map(function (er) { return '<div class="errata-item">' + rich(er) + '</div>'; }).join('')
        + '</div>';
    }

    // 人话直觉
    if (sec.intuition && sec.intuition.length) {
      h += '<div class="mod"><div class="mod-h"><span class="mi" style="background:var(--accent-soft);color:var(--accent)">💡</span>大白话直觉（零基础秒懂）</div>'
        + '<div class="mod-b"><div class="intuition">' + sec.intuition.map(function (t) { return '<p>' + rich(t) + '</p>'; }).join('') + '</div></div></div>';
    }
    // 看到题干关键词 -> 秒选公式
    if (sec.triggers && sec.triggers.length) {
      h += '<div class="mod" data-sprint="1"><div class="mod-h"><span class="mi" style="background:var(--hot-soft);color:var(--hot)">🎯</span>看到题干关键词 → 秒选公式'
        + '<span class="mh-sub">考场条件反射 · 冲刺模式保留</span></div><div class="mod-b"><div class="trigger-grid">';
      sec.triggers.forEach(function (tr) {
        h += '<div class="trigger-card">'
          + '<div class="tr-kw">🔍 ' + rich(tr.kw) + '</div>'
          + '<div class="tr-act">➜ ' + rich(tr.action) + '</div>'
          + (tr.formula ? '<div class="tr-fx">' + rich(tr.formula) + '</div>' : '')
          + '</div>';
      });
      h += '</div></div></div>';
    }
    // 严谨定义
    if (sec.definition) {
      h += '<div class="mod"><div class="mod-h"><span class="mi" style="background:var(--brand-soft);color:var(--brand-ink)">📖</span>严谨定义</div>'
        + '<div class="mod-b"><div class="defbox"><div class="dl">DEFINITION</div>' + rich(sec.definition) + '</div></div></div>';
    }
    // 核心公式
    if (sec.formulas && sec.formulas.length) {
      h += '<div class="mod" data-sprint="1"><div class="mod-h"><span class="mi" style="background:var(--brand-soft);color:var(--brand-ink)">🧮</span>核心公式与使用前提'
        + '<span class="mh-sub">冲刺模式保留</span></div><div class="mod-b">';
      sec.formulas.forEach(function (f) {
        h += '<div class="formula"><div class="fx-tex">' + rich(f.tex) + '</div>'
          + (f.pre ? '<div class="fx-pre">' + rich(f.pre) + '</div>' : '')
          + (f.note ? '<div class="fx-note"><b>用法：</b>' + rich(f.note) + '</div>' : '') + '</div>';
      });
      h += '</div></div>';
    }
    // 口诀
    if (sec.mnemonics && sec.mnemonics.length) {
      h += '<div class="mod"><div class="mod-h"><span class="mi" style="background:var(--warn-soft);color:var(--warn)">🗝</span>记忆口诀</div><div class="mod-b">';
      sec.mnemonics.forEach(function (m) { h += '<div class="mnemonic">' + rich(m) + '</div>'; });
      h += '</div></div>';
    }
    // SOP
    if (sec.sop && sec.sop.length) {
      h += '<div class="mod" data-sprint="1"><div class="mod-h"><span class="mi" style="background:var(--brand-soft);color:var(--brand-ink)">🪜</span>标准解题 SOP'
        + '<span class="mh-sub">手把手得分步骤 · 冲刺模式保留</span></div><div class="mod-b"><ol class="sop">';
      sec.sop.forEach(function (s) { h += '<li>' + rich(s) + '</li>'; });
      h += '</ol></div></div>';
    }
    // 例题
    if (sec.examples && sec.examples.length) {
      h += '<div class="mod"><div class="mod-h"><span class="mi" style="background:var(--ok-soft);color:var(--ok)">✏</span>经典例题（渐进式折叠解析）</div><div class="mod-b">';
      sec.examples.forEach(function (ex, i) {
        h += '<details class="fold"><summary>例 ' + (i + 1) + '　' + stripTex(ex.stem).slice(0, 46) + (stripTex(ex.stem).length > 46 ? '…' : '') + '</summary>'
          + '<div class="fold-body">'
          + '<div class="stem">' + rich(ex.stem) + '</div>'
          + (ex.hint ? '<details class="fold"><summary>💡 思路提示</summary><div class="fold-body">' + rich(ex.hint) + '</div></details>' : '')
          + (ex.steps && ex.steps.length ? '<details class="fold"><summary>🪜 分步展开</summary><div class="fold-body"><ol class="sop">' + ex.steps.map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ol></div></details>' : '')
          + (ex.solution ? '<details class="fold"><summary>✅ 完整解答</summary><div class="fold-body">' + rich(ex.solution) + '</div></details>' : '')
          + (ex.answer ? '<div class="ans-box"><b>答案：</b>' + rich(ex.answer) + '</div>' : '')
          + '</div></details>';
      });
      h += '</div></div>';
    }
    // 避坑
    if (sec.pitfalls && sec.pitfalls.length) {
      h += '<div class="mod" data-sprint="1"><div class="mod-h"><span class="mi" style="background:var(--err-soft);color:var(--err)">⚠</span>高频避坑指南'
        + '<span class="mh-sub">冲刺模式保留</span></div><div class="mod-b">';
      sec.pitfalls.forEach(function (p2) { h += '<div class="pitfall">' + rich(p2) + '</div>'; });
      h += '</div></div>';
    }
    // 自测
    if (sec.quiz && sec.quiz.length) {
      var q = quizHTML(sec);
      h += q.html.replace('<div class="mod-b" id="quizBody"></div>', '<div class="mod-b" id="quizBody">' + q.body + '</div>');
    }
    // 真题
    if (exams.length) {
      h += '<div class="mod" data-sprint="1"><div class="mod-h"><span class="mi" style="background:var(--hot-soft);color:var(--hot)">📚</span>历年真题'
        + '<span class="mh-sub">' + exams.length + ' 道 · 冲刺模式保留</span></div><div class="mod-b" id="secExams">';
      exams.forEach(function (e) { h += examHTML(e); });
      h += '</div></div>';
    }
    // 我的笔记（只读回显，编辑走右上角「📝 我的笔记」）
    var noteTxt = Store.getNote(sid);
    if (noteTxt && String(noteTxt).trim()) {
      var nt = (Store.get().notes || {})[sid] || {};
      h += '<div class="mod"><div class="mod-h"><span class="mi" style="background:var(--accent-soft);color:var(--accent)">📝</span>我的笔记'
        + '<span class="mh-sub">本机保存 · 随同步一起上传</span></div><div class="mod-b">'
        + '<div class="defbox pre">' + md(noteTxt) + '</div>'
        + '<div class="tiny muted" style="margin-top:8px">最后更新：' + esc(new Date(nt.updatedAt || Date.now()).toLocaleString()) + '</div>'
        + '</div></div>';
    }

    // 上一节 / 下一节快捷导航
    var list = allSections();
    var idxSec = -1;
    for (var ii = 0; ii < list.length; ii++) { if (list[ii].id === sid) { idxSec = ii; break; } }
    if (idxSec !== -1) {
      var prev = idxSec > 0 ? list[idxSec - 1] : null;
      var next = idxSec < list.length - 1 ? list[idxSec + 1] : null;
      h += '<div class="sec-pager">'
        + (prev ? '<a class="pager-btn" href="#/sec/' + prev.id + '"><span class="tiny muted">← 上一节</span><b>' + prev.id + ' ' + esc(prev.title) + '</b></a>' : '<span></span>')
        + (next ? '<a class="pager-btn next" href="#/sec/' + next.id + '"><span class="tiny muted">下一节 →</span><b>' + next.id + ' ' + esc(next.title) + '</b></a>' : '<span></span>')
        + '</div>';
    }

    main.innerHTML = h;

    $$('[data-st]', main).forEach(function (b) {
      b.addEventListener('click', function () {
        var s = b.getAttribute('data-st');
        Store.setProgress(sid, s);
        toast('状态已更新：' + STATUS[s].label, 'ok');
        renderTree();
        var badge = $('.sec-title .st-badge');
        if (badge) { badge.textContent = STATUS[s].label; badge.className = 'st-badge ' + STATUS[s].cls; }
      });
    });
    var noteBtn = $('#btnNote', main);
    if (noteBtn) noteBtn.addEventListener('click', function () { openNoteModal(sid); });
    var exBtn = $('#btnExamJump', main);
    if (exBtn) exBtn.addEventListener('click', function () {
      var mod = $('#secExams', main);
      if (mod) mod.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    if (sec.quiz && sec.quiz.length) bindQuiz(main, sec);
    bindExamCards(main);
  }

  /* ---------- 笔记 ---------- */
  function openNoteModal(sid) {
    var sec = (D.sections || {})[sid];
    var text = Store.getNote(sid);
    var card = openModal('📝 笔记 · ' + sid + ' ' + (sec ? sec.title : ''),
      '<div class="form-row"><label>Markdown + LaTeX（支持 $公式$）</label>'
      + '<textarea id="noteArea" style="min-height:220px">' + esc(text) + '</textarea></div>'
      + '<div class="hint">笔记保存在本机，并随同步一起上传。建议只记：① 自己卡住的点 ② 老师的口诀 ③ 易错数字。</div>'
      + '<div class="form-row" style="margin-top:10px"><label>预览</label><div id="notePreview" class="defbox" style="min-height:60px"></div></div>');
    var area = $('#noteArea', card);
    var prev = $('#notePreview', card);
    function upd() { prev.innerHTML = md(area.value) || '<span class="muted tiny">（空）</span>'; renderMath(prev); }
    area.addEventListener('input', upd);
    upd();
    var foot = h('<div class="m-foot"><button class="btn" data-x="cancel">取消</button><button class="btn primary" data-x="save">保存笔记</button></div>');
    card.appendChild(foot);
    $('[data-x="cancel"]', foot).addEventListener('click', closeModal);
    $('[data-x="save"]', foot).addEventListener('click', function () {
      Store.setNote(sid, area.value);
      closeModal();
      toast('笔记已保存', 'ok');
    });
  }
  App.openNoteModal = openNoteModal;

  /* ---------- 速查总表（4 大核心标签页） ---------- */
  function renderCheat(main, arg) {
    var C = D.cheat || {};
    var tabs = [
      { id: 'dist',  label: '📊 分布全景表' },
      { id: 'ci',    label: '🎯 第 7 章区间估计树' },
      { id: 'ht',    label: '⚖ 第 8 章假设检验树' },
      { id: 'cards', label: '⚡ 考前 10 分钟速背卡' }
    ];
    var cur = arg || 'dist';
    var h = '<div class="page-head"><div class="page-title">期末救命速查总表</div>'
      + '<div class="page-sub">全 10 章核心公式、决策选型树、本校勘误与 10 分钟速背卡片</div></div>'
      + '<div class="seg" style="max-width:760px;margin-bottom:16px">';
    tabs.forEach(function (t) {
      h += '<button data-cheat="' + t.id + '" class="' + (t.id === cur ? 'on' : '') + '">' + t.label + '</button>';
    });
    h += '</div>';

    if (cur === 'dist') {
      var dist = C.distributions || { groups: [] };
      var errList = (D.meta && D.meta.errata) || [];
      if (errList.length) {
        h += '<div class="errata-box" style="margin-bottom:14px"><div class="errata-title">⚠️ 本校原课件 2 处印刷勘误（下表已更正为正确公式）</div>'
          + errList.map(function (er) { return '<div class="errata-item"><b>' + esc(er.source) + '</b>：' + rich(er.detail) + '</div>'; }).join('')
          + '</div>';
      }
      h += '<div class="panel"><div class="panel-h">' + esc(dist.title || '常用分布速查表')
        + '<span class="ph-sub">' + (dist.groups || []).reduce(function (a, g) { return a + g.items.length; }, 0) + ' 个分布</span></div>'
        + '<div class="panel-b"><div class="table-wrap"><table class="cheat"><thead><tr>'
        + '<th>分布 / 记号</th><th>分布律 / 概率密度</th><th>E(X)</th><th>D(X)</th><th>可加性 / 性质</th><th>考场适用场景</th>'
        + '</tr></thead><tbody>';
      (dist.groups || []).forEach(function (g) {
        h += '<tr><td colspan="6" style="background:var(--brand-soft);font-weight:700;color:var(--brand-ink)">' + esc(g.name) + '</td></tr>';
        g.items.forEach(function (it) {
          h += '<tr>'
            + '<td class="c-name">' + rich(it.name) + '<div class="tagrow">' + (it.tags || []).map(function (t) { return '<span class="badge ghost">' + t + '</span>'; }).join('') + '</div></td>'
            + '<td>' + rich(it.tex) + '</td>'
            + '<td>' + rich(it.mean) + '</td>'
            + '<td>' + rich(it.var) + '</td>'
            + '<td class="c-use">' + rich(it.add || '—') + '</td>'
            + '<td class="c-use">' + rich(it.use || '') + '</td>'
            + '</tr>';
        });
      });
      h += '</tbody></table></div></div></div>';
    } else if (cur === 'ci') {
      h += renderDecisionTree(C.ciTree || {}, 'ci');
    } else if (cur === 'ht') {
      h += renderDecisionTree(C.htTree || {}, 'ht');
    } else {
      var qc = C.quickCards || {};
      h += '<div class="panel"><div class="panel-h">🔑 全书统一符号与极高危防踩坑对照<span class="ph-sub">与本校第 1~7.1 章课件严格对齐</span></div><div class="panel-b">'
        + '<div class="table-wrap"><table class="cheat"><thead><tr><th>数学对象</th><th>统一记号</th><th>考场避坑提示</th></tr></thead><tbody>'
        + (qc.symbols || []).map(function (s) {
            return '<tr><td class="c-name">' + rich(s.name) + '</td><td>' + rich(s.std) + '</td><td class="c-use">' + rich(s.tip) + '</td></tr>';
          }).join('')
        + '</tbody></table></div></div></div>';

      h += '<div class="panel"><div class="panel-h">📐 高频标准正态上分位点必背值<span class="ph-sub">满足 Φ(u_α) = 1 - α</span></div><div class="panel-b">'
        + '<div class="table-wrap"><table class="cheat"><thead><tr><th>显著性水平 α</th><th>双侧 u_{α/2}（查 Φ = 1 - α/2）</th><th>单侧 u_α（查 Φ = 1 - α）</th></tr></thead><tbody>'
        + (qc.quantiles || []).map(function (q) {
            return '<tr><td class="c-name">' + rich(q.alpha) + '</td><td>' + rich(q.two) + '</td><td>' + rich(q.one) + '</td></tr>';
          }).join('')
        + '</tbody></table></div></div></div>';

      h += '<div class="panel"><div class="panel-h">🎯 考场题干关键词 → 秒选公式总表<span class="ph-sub">11 条高分条件反射</span></div><div class="panel-b"><div class="trigger-grid">'
        + (qc.keywords || []).map(function (k) {
            return '<div class="trigger-card"><div class="tr-kw">🔍 ' + rich(k.kw) + ' <span class="badge ghost" style="margin-left:auto">' + esc(k.target) + '</span></div>'
              + '<div class="tr-act">➜ ' + rich(k.action) + '</div></div>';
          }).join('')
        + '</div></div></div>';
    }
    main.innerHTML = h;
    $$('[data-cheat]', main).forEach(function (b) {
      b.addEventListener('click', function () { location.hash = '#/cheat/' + b.getAttribute('data-cheat'); });
    });
    if (cur === 'ci') bindDecisionTree(main, C.ciTree, 'ci');
    if (cur === 'ht') bindDecisionTree(main, C.htTree, 'ht');
  }

  function renderDecisionTree(tree, key) {
    if (!tree.steps) return '<div class="empty"><div class="e-ico">🧭</div><p>决策树数据未加载</p></div>';
    var h = '<div class="panel"><div class="panel-h">' + esc(tree.title || '选型决策树')
      + '<span class="ph-sub">逐步点选条件 → 直接高亮公式与拒绝域</span></div>'
      + '<div class="panel-b"><div class="tree-dec" id="decTreeBox_' + key + '">';
    h += '<div class="tq"><div class="tq-q" id="decQ_' + key + '">' + esc(tree.steps[0].q) + '</div><div class="tq-opts" id="decOpts_' + key + '"></div></div>';
    h += '<div id="decResult_' + key + '"></div>';
    h += '<button class="btn sm" id="decReset_' + key + '" style="margin-top:10px">↺ 重新选择</button>';
    h += '</div></div></div>';
    return h;
  }

  function bindDecisionTree(main, tree, key) {
    if (!tree || !tree.steps) return;
    var qBox = $('#decQ_' + key, main);
    var optsBox = $('#decOpts_' + key, main);
    var resBox = $('#decResult_' + key, main);
    if (!optsBox) return;
    var byId = {};
    tree.steps.forEach(function (s) { byId[s.id] = s; });

    function showStep(stepId) {
      var step = byId[stepId];
      if (!step) return;
      if (qBox) qBox.textContent = step.q;
      optsBox.innerHTML = step.opts.map(function (o) {
        return '<button class="tq-opt" data-id="' + o.id + '" data-next="' + (o.next || '') + '" data-res="' + (o.res || '') + '">' + o.label + '</button>';
      }).join('');
      $$('.tq-opt', optsBox).forEach(function (b) {
        b.addEventListener('click', function () {
          $$('.tq-opt', optsBox).forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on');
          var res = b.getAttribute('data-res');
          if (res) { showResult(res); }
          else { resBox.innerHTML = ''; showStep(b.getAttribute('data-next')); }
        });
      });
    }
    function showResult(resId) {
      var r = tree.results[resId];
      if (!r) { resBox.innerHTML = ''; return; }
      var h = '<div class="ci-result"><h4>' + esc(r.title) + '</h4>';
      (r.blocks || []).forEach(function (b) {
        h += '<div class="ci-block"><div class="lbl">' + rich(b.lbl) + '</div>' + rich(b.tex) + '</div>';
      });
      if (r.note) h += '<div class="hint" style="margin-top:8px">' + rich(r.note) + '</div>';
      h += '</div>';
      resBox.innerHTML = h;
      renderMath(resBox);
    }
    showStep(tree.steps[0].id);
    var rst = $('#decReset_' + key, main);
    if (rst) rst.addEventListener('click', function () { showStep(tree.steps[0].id); resBox.innerHTML = ''; });
  }

  /* ---------- 可视化实验室 ---------- */
  var currentLab = 'dist';
  function renderLab(main, arg) {
    currentLab = arg || 'dist';
    var labs = App.labs || {};
    var names = {
      dist:  '📊 分布曲线计算器',
      bayes: '🌳 贝叶斯面积演示',
      mc:    '🎲 CLT & 置信区间',
      ht:    '⚖ 假设检验拒绝域'
    };
    var h = '<div class="page-head"><div class="page-title">交互式概率统计实验室（4 大模块）</div>'
      + '<div class="page-sub">拖动参数 → 实时观察 PDF / PMF / CDF、后验概率、置信覆盖与第 8 章拒绝域</div></div>'
      + '<div class="seg" style="max-width:780px;margin-bottom:16px">';
    Object.keys(labs).forEach(function (k) {
      h += '<button data-lab="' + k + '" class="' + (k === currentLab ? 'on' : '') + '">' + (names[k] || k) + '</button>';
    });
    h += '</div><div id="labBody"></div>';
    main.innerHTML = h;
    $$('[data-lab]', main).forEach(function (b) {
      b.addEventListener('click', function () { location.hash = '#/lab/' + b.getAttribute('data-lab'); });
    });
    renderLabBody();
  }
  function renderLabBody() {
    var box = $('#labBody');
    if (!box || !App.labs || !App.labs[currentLab]) return;
    box.innerHTML = App.labs[currentLab].html();
    renderMath(box);
    App.labs[currentLab].bind(box);
  }
  App.renderLabBody = renderLabBody;

  /* ---------- 错题本 ---------- */
  function renderWrong(main) {
    var list = Store.wrongList();
    var st = Store.get();
    var filters = { ch: '', kind: '', only: 'all' };
    var secMap = {};
    (D.sectionList || []).forEach(function (s) { secMap[s.id] = s; });

    function body() {
      var arr = list.filter(function (w) {
        if (filters.ch) {
          var chObj = (D.chapters || []).filter(function (c) { return c.id === filters.ch; })[0];
          if (chObj && String(w.section || '').split('.')[0] !== String(chObj.num)) return false;
        }
        if (filters.kind && w.kind !== filters.kind) return false;
        if (filters.only === 'due' && (w.next || 0) > Date.now()) return false;
        if (filters.only === 'fav' && !Store.isFav(w.id)) return false;
        return true;
      });
      if (!arr.length) {
        return '<div class="empty"><div class="e-ico">🎉</div><h3>这里空空如也</h3><p class="tiny">在随堂自测或真题中答错会自动进入错题本，按艾宾浩斯 1/2/4/7/15 天提醒复习。</p></div>';
      }
      var h = '';
      arr.forEach(function (w) {
        var s = secMap[w.section];
        var due = (w.next || 0) <= Date.now();
        var stage = w.stage || 0;
        h += '<div class="wrong-card">'
          + '<div class="wrong-h">'
          +   '<span class="badge ' + (due ? 'err' : 'ghost') + '">' + (due ? '待复习' : '下次 ' + new Date(w.next).toLocaleDateString()) + '</span>'
          +   '<span class="badge ghost">' + esc(w.kind || '错题') + '</span>'
          +   (s ? '<span class="badge brand">' + w.section + ' ' + esc(s.title) + '</span>' : '')
          +   '<span class="badge ' + (stage >= 4 ? 'ok' : 'low') + '">复习阶段 ' + (stage + 1) + '/5</span>'
          +   '<button class="mini-btn" style="margin-left:auto" data-rm="' + esc(w.id) + '">移出错题本</button>'
          + '</div>'
          + '<div class="stem">' + (w.stem || '') + '</div>'
          + '<div class="tiny muted">我的答案：' + esc(String(w.my === undefined ? '—' : w.my)) + '</div>'
          + '<details class="fold" style="margin-top:9px"><summary>查看正确答案</summary><div class="fold-body">'
          +   '<div class="ans-box"><b>正确答案：</b>' + (w.right || '—') + '</div>'
          +   '<div class="hint">连续答对会推进复习阶段（1→2→4→7→15 天）；答错则回到第 1 天。</div>'
          + '</div></details></div>';
      });
      return h;
    }

    var chOpts = '<option value="">全部章节</option>' + (D.chapters || []).map(function (c) {
      return '<option value="' + c.id + '">' + c.num + '. ' + esc(c.title) + '</option>';
    }).join('');
    var kinds = {};
    list.forEach(function (w) { kinds[w.kind] = 1; });
    var kindOpts = '<option value="">全部类型</option>' + Object.keys(kinds).map(function (k) {
      return '<option value="' + esc(k) + '">' + esc(k) + '</option>';
    }).join('');

    var h = '<div class="page-head"><div class="page-title">错题本 · 艾宾浩斯复习</div>'
      + '<div class="page-sub">间隔 1 / 2 / 4 / 7 / 15 天自动提醒　|　共 ' + list.length + ' 题，今日待复习 ' + Store.dueWrong().length + ' 题</div></div>'
      + '<div class="panel"><div class="panel-b"><div class="row">'
      +   '<select class="btn sm" id="wfCh">' + chOpts + '</select>'
      +   '<select class="btn sm" id="wfKind">' + kindOpts + '</select>'
      +   '<select class="btn sm" id="wfOnly">'
      +     '<option value="all">全部</option><option value="due">仅待复习</option><option value="fav">仅收藏</option>'
      +   '</select>'
      + '</div></div></div>'
      + '<div id="wrongBody">' + body() + '</div>';
    main.innerHTML = h;

    function rebind() {
      $('#wrongBody').innerHTML = body();
      bindWrong();
    }
    function bindWrong() {
      $$('[data-rm]', main).forEach(function (b) {
        b.addEventListener('click', function () {
          Store.removeWrong(b.getAttribute('data-rm'));
          toast('已移出错题本', 'ok');
          renderWrong(main);
          renderTree();
        });
      });
    }
    bindWrong();
    $('#wfCh').addEventListener('change', function (e) { filters.ch = e.target.value; rebind(); });
    $('#wfKind').addEventListener('change', function (e) { filters.kind = e.target.value; rebind(); });
    $('#wfOnly').addEventListener('change', function (e) { filters.only = e.target.value; rebind(); });
  }

  /* ---------- 真题计时模拟考 ---------- */
  var examState = { paper: 'ALL', count: 20, minutes: 100, started: 0, timer: null, qs: [], answered: {} };

  function renderExam(main, arg) {
    if (arg && arg !== 'ALL') examState.paper = arg;
    var all = D.exams || [];
    var papers = (D.meta.papers || []).filter(function (p) {
      if (p.kind !== '期末试卷') return false;
      for (var i = 0; i < all.length; i++) { if (all[i].paper === p.name) return true; }
      return false;
    });
    var pool = all.filter(function (e) { return examState.paper === 'ALL' || e.paper === examState.paper; });

    if (!examState.qs.length) {
      var h = '<div class="page-head"><div class="page-title">真题计时模拟考区</div>'
        + '<div class="page-sub">按真实试卷限时训练，结束后自动判分</div></div>'
        + '<div class="panel"><div class="panel-h">组卷设置</div><div class="panel-b">'
        + '<div class="form-row"><label>选择试卷</label><select id="exPaper">'
        +   '<option value="ALL">全部试卷混合（' + all.length + ' 题）</option>'
        +   papers.map(function (p) {
          var n = all.filter(function (e) { return e.paper === p.name; }).length;
          return '<option value="' + esc(p.name) + '"' + (examState.paper === p.name ? ' selected' : '') + '>' + esc(p.name) + '（' + n + ' 题）</option>';
        }).join('')
        + '</select></div>'
        + '<div class="row">'
        +   '<div class="form-row" style="flex:1;min-width:150px"><label>题量</label><input id="exCount" type="number" min="5" max="60" value="' + examState.count + '"></div>'
        +   '<div class="form-row" style="flex:1;min-width:150px"><label>限时（分钟）</label><input id="exMin" type="number" min="10" max="180" value="' + examState.minutes + '"></div>'
        + '</div>'
        + '<button class="btn primary" id="exStart">开始模拟考</button>'
        + '</div></div>';
      var outs = D.examsOut || [];
      if (outs.length) {
        h += '<div class="panel" style="margin-top:14px"><div class="panel-h">超出本手册范围 · 第八章「假设检验」'
          + '<span class="ph-sub">' + outs.length + ' 道 · 原卷整题出现；本手册只覆盖前七章，故不计入模拟考</span></div><div class="panel-b">';
        outs.forEach(function (e) { h += examHTML(e); });
        h += '</div></div>';
      }
      main.innerHTML = h;
      renderMath(main);
      bindExamCards(main);
      $('#exStart').addEventListener('click', function () {
        examState.paper = $('#exPaper').value;
        examState.count = Math.max(5, Math.min(60, parseInt($('#exCount').value, 10) || 20));
        examState.minutes = Math.max(10, parseInt($('#exMin').value, 10) || 100);
        var pool2 = (D.exams || []).filter(function (e) { return examState.paper === 'ALL' || e.paper === examState.paper; });
        var shuffled = pool2.slice().sort(function () { return Math.random() - 0.5; });
        examState.qs = shuffled.slice(0, examState.count);
        examState.answered = {};
        examState.started = Date.now();
        renderExam(main, examState.paper);
        startTimer(main);
      });
      return;
    }

    var left = Math.max(0, examState.minutes * 60 - (Date.now() - examState.started) / 1000);
    var mm = Math.floor(left / 60), ss = Math.floor(left % 60);
    var h = '<div class="exam-bar">'
      + '<span class="timer">⏱ ' + mm + ':' + (ss < 10 ? '0' : '') + ss + '</span>'
      + '<span class="prog bar"><div class="bar-fill" style="width:' + Math.round(Object.keys(examState.answered).length / examState.qs.length * 100) + '%"></div></span>'
      + '<span class="tiny muted">已答 ' + Object.keys(examState.answered).length + ' / ' + examState.qs.length + ' 题 · ' + esc(examState.paper === 'ALL' ? '混合卷' : examState.paper) + '</span>'
      + '<button class="btn sm primary" id="exSubmit" style="margin-left:auto">交卷判分</button>'
      + '<button class="btn sm" id="exQuit">结束</button>'
      + '</div>';

    examState.qs.forEach(function (e, i) {
      var ans = examState.answered[e.id];
      h += '<div class="qcard"><div class="qn"><b>第 ' + (i + 1) + ' 题</b>'
        + '<span class="badge ghost">' + esc(e.type) + '</span>'
        + '<span class="tiny muted" style="margin-left:auto">' + esc(e.paper || '') + '</span></div>'
        + '<div class="stem">' + rich(e.stem) + '</div>';
      if (e.options && e.options.length) {
        h += '<div class="q-opts">';
        e.options.forEach(function (o, j) {
          var letter = 'ABCDEF'.charAt(j);
          var sel = ans !== undefined && String(ans) === letter;
          h += '<button class="q-opt' + (sel ? ' sel' : '') + '" data-q="' + esc(e.id) + '" data-pick="' + letter + '"><span class="ok">' + letter + '</span><span>' + rich(o) + '</span></button>';
        });
        h += '</div>';
      } else {
        h += '<input class="q-fill" type="text" data-q="' + esc(e.id) + '" placeholder="输入答案" value="' + esc(ans === undefined ? '' : ans) + '">';
      }
      h += '</div>';
    });
    main.innerHTML = h;
    renderMath(main);

    $$('.q-opt', main).forEach(function (b) {
      b.addEventListener('click', function () {
        var qid = b.getAttribute('data-q');
        examState.answered[qid] = b.getAttribute('data-pick');
        renderExam(main, examState.paper);
      });
    });
    $$('.q-fill', main).forEach(function (inp) {
      inp.addEventListener('change', function () {
        examState.answered[inp.getAttribute('data-q')] = inp.value;
      });
    });
    $('#exSubmit').addEventListener('click', function () { gradeExam(main); });
    $('#exQuit').addEventListener('click', function () {
      if (examState.timer) clearInterval(examState.timer);
      examState.qs = []; renderExam(main, examState.paper);
    });
  }

  function startTimer(main) {
    if (examState.timer) clearInterval(examState.timer);
    examState.timer = setInterval(function () {
      var left = examState.minutes * 60 - (Date.now() - examState.started) / 1000;
      if (left <= 0) { gradeExam(main); return; }
      var t = document.querySelector('.exam-bar .timer');
      if (t) {
        var mm = Math.floor(left / 60), ss = Math.floor(left % 60);
        t.textContent = '⏱ ' + mm + ':' + (ss < 10 ? '0' : '') + ss;
      }
    }, 1000);
  }

  function gradeExam(main) {
    if (examState.timer) { clearInterval(examState.timer); examState.timer = null; }
    var right = 0, total = 0, blanks = 0;
    var detail = '';
    examState.qs.forEach(function (e, i) {
      var my = examState.answered[e.id];
      total++;
      var ok = false;
      if (my === undefined || String(my).trim() === '') { blanks++; }
      else if (e.options && e.options.length) {
        ok = String(e.answer).trim().toUpperCase() === String(my).trim().toUpperCase();
      } else {
        ok = fillMatch(my, e.answer);
      }
      if (ok) right++;
      var meta = { id: e.id, section: e.section, chapter: (e.tags || [])[0] || '', kind: e.type, stem: String(e.stem).replace(/<[^>]+>/g, ''), right: e.answer };
      if (!ok && my !== undefined && String(my).trim() !== '') Store.addWrong(meta, my);
      detail += '<div class="exam-card"><div class="exam-h"><span class="badge ' + (ok ? 'ok' : 'err') + '">' + (ok ? '✓ 正确' : '✗ 错误') + '</span>'
        + '<span class="src">来源：<b>' + esc(e.paper || '') + '</b></span></div>'
        + '<div class="exam-b"><div class="stem">' + rich(e.stem) + '</div>'
        + '<div class="tiny muted">你的答案：' + esc(my === undefined ? '（未作答）' : my) + '</div>'
        + '<div class="exam-solution"><b>正确答案：</b>' + rich(e.answer) + (e.solution ? '<div class="pre" style="margin-top:7px">' + rich(e.solution) + '</div>' : '') + '</div>'
        + '</div></div>';
    });
    var pct = total ? Math.round(right / total * 100) : 0;
    main.innerHTML = '<div class="page-head"><div class="page-title">模拟考结果</div>'
      + '<div class="page-sub">用时 ' + Math.round((Date.now() - examState.started) / 60000) + ' 分钟　·　未作答 ' + blanks + ' 题</div></div>'
      + '<div class="grid g4" style="margin-bottom:16px">'
      + '<div class="stat"><div class="stat-k">得分率</div><div class="stat-v">' + pct + '<small>%</small></div></div>'
      + '<div class="stat"><div class="stat-k">答对</div><div class="stat-v">' + right + '<small>/' + total + '</small></div></div>'
      + '<div class="stat"><div class="stat-k">答错</div><div class="stat-v">' + (total - right - blanks) + '</div></div>'
      + '<div class="stat"><div class="stat-k">未答</div><div class="stat-v">' + blanks + '</div></div>'
      + '</div>'
      + '<div class="panel"><div class="panel-h">逐题解析<span class="ph-sub">错题已自动进入错题本</span></div><div class="panel-b">'
      + detail
      + '<button class="btn primary" id="exAgain" style="margin-top:12px">再来一套</button>'
      + '</div></div>';
    renderMath(main);
    $('#exAgain').addEventListener('click', function () { examState.qs = []; renderExam(main, examState.paper); });
    renderTree();
  }

  /* ---------- 全局搜索 ---------- */
  var searchIndex = null;
  function buildIndex() {
    if (searchIndex) return searchIndex;
    var idx = [];
    (D.sectionList || []).forEach(function (s) {
      var sec = (D.sections || {})[s.id] || {};
      var body = [];
      (sec.formulas || []).forEach(function (f) { body.push(f.tex + ' ' + (f.note || '')); });
      (sec.mnemonics || []).forEach(function (m) { body.push(m); });
      (sec.sop || []).forEach(function (m) { body.push(m); });
      (sec.pitfalls || []).forEach(function (m) { body.push(m); });
      (sec.intuition || []).forEach(function (m) { body.push(m); });
      (sec.triggers || []).forEach(function (t) { body.push((t.kw || '') + ' ' + (t.action || '') + ' ' + (t.formula || '')); });
      (sec.examples || []).forEach(function (ex) { body.push(ex.stem || ''); });
      var cleanBody = body.join(' ').replace(/<[^>]+>/g, '').replace(/\*\*/g, '');
      idx.push({ kind: '章节', key: s.id, title: s.id + ' ' + s.title, sub: s.chTitle + ' · ' + (s.badgeLabel || '') + ' · ' + cleanBody.slice(0, 120), search: (s.id + ' ' + s.title + ' ' + s.chTitle + ' ' + (s.badgeLabel || '') + ' ' + cleanBody).toLowerCase(), route: '#/sec/' + s.id, badge: s.heat });
    });
    (D.exams || []).forEach(function (e) {
      var cleanStem = String(e.stem || '').replace(/<[^>]+>/g, '').replace(/\*\*/g, '');
      idx.push({ kind: '真题', key: e.id, title: cleanStem.slice(0, 60), sub: (e.paper || '') + ' · ' + (e.type || ''), search: (e.id + ' ' + cleanStem + ' ' + (e.paper || '') + ' ' + (e.type || '')).toLowerCase(), route: '#/sec/' + e.section, badge: e.heat });
    });
    searchIndex = idx;
    return idx;
  }

  var paletteSel = 0;
  function openPalette() {
    var p = $('#palette');
    p.hidden = false;
    var inp = $('#paletteInput');
    inp.value = '';
    paletteSel = 0;
    renderPaletteResults('');
    setTimeout(function () { inp.focus(); }, 20);
  }
  function closePalette() { $('#palette').hidden = true; }

  function renderPaletteResults(q) {
    var idx = buildIndex();
    var qq = q.trim().toLowerCase();
    var hits = [];
    if (!qq) {
      hits = idx.filter(function (x) { return x.kind === '章节'; }).slice(0, 10);
    } else {
      hits = idx.map(function (x) {
        var titleL = (x.title + ' ' + x.key).toLowerCase();
        var ti = titleL.indexOf(qq);
        if (ti >= 0) return { x: x, score: ti };
        var si = (x.search || '').indexOf(qq);
        return { x: x, score: si < 0 ? -1 : 10000 + si };
      }).filter(function (r) { return r.score >= 0; })
        .sort(function (a, b) { return a.score - b.score; })
        .slice(0, 14).map(function (r) { return r.x; });
    }
    var box = $('#paletteResults');
    if (!hits.length) { box.innerHTML = '<div style="padding:22px;text-align:center;color:var(--ink3)" class="tiny">没有匹配结果</div>'; return; }
    box.innerHTML = hits.map(function (x, i) {
      return '<div class="pr' + (i === paletteSel ? ' sel' : '') + '" data-route="' + x.route + '" data-i="' + i + '">'
        + '<span class="pk"><code>' + esc(x.key) + '</code></span>'
        + '<span class="pt">' + esc(x.title) + '</span>'
        + '<span class="ps">' + esc(x.sub || '') + '</span>'
        + '<span class="badge ghost">' + esc(x.kind) + '</span>'
        + '</div>';
    }).join('');
    $$('.pr', box).forEach(function (el) {
      el.addEventListener('click', function () { location.hash = el.getAttribute('data-route'); closePalette(); });
    });
  }

  /* ---------- 同步面板 ---------- */
  function openSyncModal() {
    var st = Store.get();
    var card = openModal('☁ 跨设备同步',
      '<div class="hint" style="margin-bottom:12px">同步内容：学习进度 / 自测记录 / 错题本 / 收藏 / 笔记 / 连续天数。'
      + '合并策略：按每条记录的 <code>updatedAt</code> 时间戳逐条取新，<b>旧设备不会覆盖新进度</b>。</div>'
      + '<div class="form-row"><label>GitHub Token（需 gist 权限）</label>'
      + '<input id="syToken" type="password" placeholder="ghp_..." value="' + esc(st.settings.token || '') + '">'
      + '<div class="hint">Token 仅保存在本机浏览器，不会上传到任何第三方服务器。</div></div>'
      + '<div class="form-row"><label>Gist ID</label><input id="syGist" type="text" placeholder="gist 链接中的 hash" value="' + esc(st.settings.gistId || '') + '">'
      + '<div class="hint">留空则点击「新建私有 Gist」自动创建并回填。</div></div>'
      + '<div class="row" style="margin:4px 0 14px">'
      +   '<button class="btn" id="syCreate">🆕 新建私有 Gist</button>'
      +   '<button class="btn" id="syPush">⬆ 上传</button>'
      +   '<button class="btn" id="syPull">⬇ 下载并合并</button>'
      +   '<button class="btn" id="syBoth">🔁 双向同步</button>'
      + '</div>'
      + '<div class="row" style="margin-bottom:14px">'
      +   '<label class="tiny" style="display:flex;gap:6px;align-items:center;cursor:pointer"><input type="checkbox" id="syAuto" ' + (st.settings.autoSync ? 'checked' : '') + '> 每次打开自动同步</label>'
      +   '<span class="tiny muted">上次同步：' + (st.settings.lastSync ? new Date(st.settings.lastSync).toLocaleString() : '从未') + '</span>'
      + '</div>'
      + '<div style="border-top:1px solid var(--line);padding-top:13px">'
      + '<div class="row" style="margin-bottom:9px"><b style="font-size:13.5px">免登录快传</b></div>'
      + '<div class="row" style="margin-bottom:9px">'
      +   '<button class="btn sm" id="syExport">导出 .json 文件</button>'
      +   '<button class="btn sm" id="syImport">导入 .json 文件</button>'
      +   '<input type="file" id="syFile" accept=".json,application/json" hidden>'
      + '</div>'
      + '<div class="form-row"><label>压缩同步口令（复制到另一台设备粘贴导入）</label>'
      + '<textarea id="syCode" style="min-height:78px" placeholder="点击「生成口令」后复制这段字符串"></textarea></div>'
      + '<div class="row"><button class="btn sm" id="syMake">生成口令</button>'
      + '<button class="btn sm primary" id="syRead">导入口令</button></div>'
      + '<div class="hint" style="margin-top:8px">口令 = Base64URL(LZW 压缩的 JSON)，体积约为原始 JSON 的 25%~40%，可直接微信发送。</div>'
      + '</div>');

    $('#syToken').addEventListener('change', function (e) { st.settings.token = e.target.value.trim(); Store.save(); });
    $('#syGist').addEventListener('change', function (e) { st.settings.gistId = e.target.value.trim(); Store.save(); });
    $('#syAuto').addEventListener('change', function (e) { st.settings.autoSync = e.target.checked; Store.save(); });

    $('#syCreate').addEventListener('click', function () {
      if (!st.settings.token) { toast('请先填写 GitHub Token', 'err'); return; }
      Sync.createGist(st.settings.token, JSON.stringify(st, null, 2))
        .then(function (g) {
          st.settings.gistId = g.id; Store.save(true);
          $('#syGist').value = g.id;
          toast('已创建私有 Gist：' + g.id, 'ok');
        }).catch(function (e) { toast('创建失败：' + e.message, 'err'); });
    });
    $('#syPush').addEventListener('click', function () {
      Sync.push(st).then(function (r) { toast(r.created ? '已新建并上传 Gist' : '已上传到 Gist', 'ok'); })
        .catch(function (e) { toast('上传失败：' + e.message, 'err'); });
    });
    $('#syPull').addEventListener('click', function () {
      Sync.pull().then(function (r) { toast(r.changed ? '已合并远端进度' : '远端无更新', 'ok'); renderTree(); route(); })
        .catch(function (e) { toast('下载失败：' + e.message, 'err'); });
    });
    $('#syBoth').addEventListener('click', function () {
      Sync.syncBoth().then(function () { toast('双向同步完成', 'ok'); renderTree(); route(); })
        .catch(function (e) { toast('同步失败：' + e.message, 'err'); });
    });
    $('#syExport').addEventListener('click', function () {
      Sync.exportJSON(st); toast('已导出 JSON 文件', 'ok');
    });
    $('#syImport').addEventListener('click', function () { $('#syFile').click(); });
    $('#syFile').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      Sync.importJSON(f).then(function (data) {
        Store.mergeRemote(data);
        toast('已导入并合并', 'ok');
        closeModal(); renderTree(); route();
      }).catch(function (err) { toast(err.message, 'err'); });
    });
    $('#syMake').addEventListener('click', function () {
      try {
        var code = Sync.makeCode(st);
        var ta = $('#syCode');
        ta.value = code;
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        toast('口令已生成（' + code.length + ' 字符），已尝试复制', 'ok');
      } catch (e) { toast('生成失败：' + e.message, 'err'); }
    });
    $('#syRead').addEventListener('click', function () {
      var txt = $('#syCode').value;
      try {
        var data = Sync.readCode(txt);
        Store.mergeRemote(data);
        toast('口令导入成功，已合并', 'ok');
        closeModal(); renderTree(); route();
      } catch (e) { toast('口令无效：' + e.message, 'err'); }
    });
  }

  /* ---------- 主题 / 冲刺 ---------- */
  var THEMES = ['light', 'dark', 'eye'];
  var THEME_ICON = { light: '🌙', dark: '☀️', eye: '🌿' };
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var b = $('#btnTheme');
    if (b) b.textContent = THEME_ICON[t] || '🌙';
  }
  function cycleTheme() {
    var st = Store.get();
    var i = THEMES.indexOf(st.settings.theme || 'light');
    var t = THEMES[(i + 1) % THEMES.length];
    st.settings.theme = t;
    Store.save();
    applyTheme(t);
    toast('主题：' + ({ light: '浅色', dark: '深色', eye: '护眼' })[t], 'ok');
  }
  function toggleSprint() {
    var st = Store.get();
    st.settings.sprint = !st.settings.sprint;
    Store.save();
    document.body.classList.toggle('sprint', st.settings.sprint);
    $('#btnSprint').classList.toggle('on', st.settings.sprint);
    toast(st.settings.sprint ? '冲刺模式开启：只看公式 / SOP / 避坑 / 真题' : '冲刺模式关闭', 'ok');
  }

  /* ---------- 考试日期 ---------- */
  function openDateModal() {
    var st = Store.get();
    var card = openModal('📅 设置考试日期',
      '<div class="form-row"><label>考试日期</label><input id="dtInput" type="date" value="' + esc(st.profile.examDate || '') + '"></div>'
      + '<div class="hint">用于首页倒计时。仅保存在本机。</div>');
    var foot = h('<div class="m-foot"><button class="btn" data-x="cancel">取消</button><button class="btn primary" data-x="ok">保存</button></div>');
    card.appendChild(foot);
    $('[data-x="cancel"]', foot).addEventListener('click', closeModal);
    $('[data-x="ok"]', foot).addEventListener('click', function () {
      st.profile.examDate = $('#dtInput').value;
      Store.save(true);
      closeModal();
      route();
      toast('考试日期已更新', 'ok');
    });
  }

  /* ---------- 启动 ---------- */
  function bindGlobal() {
    window.addEventListener('hashchange', route);
    $('#btnTheme').addEventListener('click', cycleTheme);
    $('#btnSprint').addEventListener('click', toggleSprint);
    $('#btnSync').addEventListener('click', openSyncModal);
    $('#btnSearch').addEventListener('click', openPalette);
    $('#paletteClose').addEventListener('click', closePalette);
    $('#btnSetDate').addEventListener('click', openDateModal);
    $('#btnMenu').addEventListener('click', function () { document.body.classList.toggle('nav-open'); });
    $('#topnav').addEventListener('click', function (e) {
      var b = e.target.closest('[data-nav]');
      if (!b) return;
      location.hash = '#/' + b.getAttribute('data-nav');
    });
    $('#palette').addEventListener('click', function (e) { if (e.target === $('#palette')) closePalette(); });
    $('#modalWrap').addEventListener('click', function (e) { if (e.target === $('#modalWrap')) closeModal(); });

    document.addEventListener('keydown', function (e) {
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || '')) || e.target.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault(); openPalette(); return;
      }
      if (e.key === 'Escape') {
        if (!$('#palette').hidden) { closePalette(); return; }
        if (!$('#modalWrap').hidden) { closeModal(); return; }
      }
      if (!$('#palette').hidden) {
        var prs = $$('.pr', $('#paletteResults'));
        if (e.key === 'ArrowDown') { e.preventDefault(); paletteSel = Math.min(paletteSel + 1, prs.length - 1); highlight(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); paletteSel = Math.max(paletteSel - 1, 0); highlight(); }
        else if (e.key === 'Enter') {
          e.preventDefault();
          var sel = prs[paletteSel];
          if (sel) { location.hash = sel.getAttribute('data-route'); closePalette(); }
        }
        return;
      }
      if (typing) return;
      if (e.key === '/') { e.preventDefault(); openPalette(); }
    });
    function highlight() {
      $$('.pr', $('#paletteResults')).forEach(function (el, i) { el.classList.toggle('sel', i === paletteSel); });
    }
    $('#paletteInput').addEventListener('input', function (e) { paletteSel = 0; renderPaletteResults(e.target.value); });

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        var r = parseHash();
        if (r.view === 'lab') renderLabBody();
      }, 220);
    });

    Store.onChange(function () { renderTree(); });
  }

  function boot() {
    Store.init();
    var st = Store.get();
    applyTheme(st.settings.theme || 'light');
    document.body.classList.toggle('sprint', !!st.settings.sprint);
    $('#btnSprint').classList.toggle('on', !!st.settings.sprint);
    bindGlobal();
    route();
    if (st.settings.autoSync && st.settings.gistId && st.settings.token) {
      setTimeout(function () {
        Sync.syncBoth().then(function () { toast('自动同步完成', 'ok'); renderTree(); })
          .catch(function (e) { toast('自动同步失败：' + e.message, 'err'); });
      }, 1200);
    }
    setTimeout(flushMath, 60);
    setTimeout(function () {
      if (!window.katex) {
        toast('KaTeX 未能加载（需联网），公式将以源码显示', 'err');
      }
    }, 4000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window.App);
