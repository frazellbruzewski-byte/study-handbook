/* ============================================================
   assets/app.js — 主交互引擎
   · 离线 KaTeX 渲染器 window.renderMathIn(el)
   · Hash 路由 6 大视图：仪表盘 / 章节 / 小节 / 实验室 / 真题错题 / 速查表
   · 学习进度、笔记、随堂自测、艾宾浩斯错题本、3/7 天打卡计划
   · localStorage['linalg.handbook.v1']（兼容 shared-sync.js）
   ============================================================ */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'linalg.handbook.v1';
  var THEME_KEY = 'study_handbook_theme';
  var DAY = 24 * 60 * 60 * 1000;
  var INTERVALS = [1, 2, 4, 7];
  var THEMES = ['light', 'dark', 'eye'];
  var THEME_META = {
    light: { icon: '☀️', label: '浅色', next: 'dark' },
    dark: { icon: '🌙', label: '深色', next: 'eye' },
    eye: { icon: '🌿', label: '护眼', next: 'light' }
  };
  var CH_PALETTE = ['#7C5CF6', '#3B82F6', '#0E9BA5', '#F43F5E', '#F59E08', '#10B981'];

  /* ============================================================
     1. DOM 与基础工具
     ============================================================ */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function fmtDateTime(ts) {
    var d = new Date(Number(ts) || 0);
    return (d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function fmtDay(ts) {
    var d = new Date(Number(ts) || 0);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function fmtScore(n) {
    var v = Number(n) || 0;
    return String(Math.round(v * 100) / 100);
  }
  function reduceMotion() {
    try { return global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  /* ============================================================
     2. 富文本处理（HTML / LaTeX 纯文本）
     ============================================================ */
  var HTML_INLINE_RE = /<\/?(?:strong|em|b|i|u|span|br|sup|sub|mark|small|code)\b[^>]*>/i;
  var HTML_BLOCK_RE = /<\/?(?:p|div|ul|ol|li|table|thead|tbody|tr|td|th|h[1-6]|section|blockquote|details|summary)\b[^>]*>/i;

  /* 把文本切成「普通文本 / 数学片段」两类，供渲染器与富文本换行共用。
     数学片段完整保留 $$...$$ 或 $...$（含其中换行），避免被 <br> 拆断。 */
  function splitMathSegments(text) {
    var segs = [], buf = '', i = 0, len = text.length;
    function flushBuf() { if (buf) { segs.push({ math: false, value: buf }); buf = ''; } }
    while (i < len) {
      var ch = text.charAt(i);
      if (ch === '\\' && text.charAt(i + 1) === '$') { buf += '\\$'; i += 2; continue; }
      if (ch === '$') {
        if (text.charAt(i + 1) === '$') {
          var end = text.indexOf('$$', i + 2);
          if (end > i + 2) {
            var texD = text.slice(i + 2, end);
            if (texD.trim()) {
              flushBuf();
              segs.push({ math: true, value: text.slice(i, end + 2) });
              i = end + 2; continue;
            }
          }
          buf += '$$'; i += 2; continue;
        }
        var j = i + 1, found = -1;
        while (j < len) {
          var c = text.charAt(j);
          if (c === '\\') { j += 2; continue; }
          if (c === '$') {
            if (text.charAt(j + 1) === '$') break;
            found = j; break;
          }
          if (c === '\n' && text.charAt(j + 1) === '\n') break;
          j++;
        }
        if (found > i + 1 && text.slice(i + 1, found).trim()) {
          flushBuf();
          segs.push({ math: true, value: text.slice(i, found + 1) });
          i = found + 1; continue;
        }
        buf += '$'; i++; continue;
      }
      buf += ch; i++;
    }
    flushBuf();
    return segs;
  }
  function plainMathText(txt) { return esc(txt).replace(/\\\$/g, '$'); }

  function richStr(str) {
    if (str == null) return '';
    var s = String(str);
    if (HTML_INLINE_RE.test(s) || HTML_BLOCK_RE.test(s)) return s;
    var segs = splitMathSegments(s);
    var out = '', cur = '';
    function flush() {
      if (cur.trim() !== '') out += '<p>' + cur + '</p>';
      cur = '';
    }
    segs.forEach(function (seg) {
      if (seg.math) { cur += plainMathText(seg.value); return; }
      var parts = seg.value.split(/\n{2,}/);
      parts.forEach(function (part, idx) {
        if (idx > 0) flush();
        part = part.replace(/^\n+|\n+$/g, '');
        cur += plainMathText(part).replace(/\n/g, '<br>');
      });
    });
    flush();
    return out;
  }
  function inlineRich(str) {
    if (str == null) return '';
    var s = String(str);
    if (HTML_BLOCK_RE.test(s)) return richStr(s);
    if (HTML_INLINE_RE.test(s)) return s;
    var segs = splitMathSegments(s);
    var out = '';
    segs.forEach(function (seg) {
      if (seg.math) out += plainMathText(seg.value);
      else out += plainMathText(seg.value).replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');
    });
    return out;
  }
  function formatSolution(str) {
    if (str == null) return '';
    /* richStr 已完成 HTML 转义；此处绝不能再 esc(m)，否则踩分点内的 $> 0$ 等公式会变成 &gt; 导致 KaTeX ParseError */
    return richStr(str).replace(/【[^】]*分[^】]*】/g, function (m) {
      return '<span class="point-badge">' + m + '</span>';
    });
  }
  function texToText(x) {
    return String(x)
      .replace(/\\\\/g, '; ')
      .replace(/&/g, ' ')
      .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)')
      .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
      .replace(/\\lambda/g, 'λ').replace(/\\alpha/g, 'α').replace(/\\beta/g, 'β')
      .replace(/\\xi/g, 'ξ').replace(/\\eta/g, 'η').replace(/\\mu/g, 'μ').replace(/\\pi/g, 'π')
      .replace(/\\le(q)?/g, '≤').replace(/\\ge(q)?/g, '≥').replace(/\\neq/g, '≠')
      .replace(/\\times/g, '×').replace(/\\cdot/g, '·').replace(/\\pm/g, '±').replace(/\\infty/g, '∞')
      .replace(/\\left|\\right|\\big|\\Big|\\bigg|\\Bigg/g, '')
      .replace(/\\begin\{[^}]*\}|\\end\{[^}]*\}/g, ' ')
      .replace(/\\[a-zA-Z]+/g, ' ')
      .replace(/[{}$^_]/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s*;\s*(?:;\s*)+/g, '; ')
      .replace(/\s+/g, ' ').replace(/^[;\s]+|[;\s]+$/g, '').trim();
  }
  function stripText(s) {
    if (s == null) return '';
    var t = String(s);
    t = t.replace(/<[^>]*>/g, ' ');
    t = t.replace(/\$\$([\s\S]*?)\$\$/g, function (m, x) { return ' ' + texToText(x) + ' '; });
    t = t.replace(/\$([^$]+?)\$/g, function (m, x) { return texToText(x); });
    t = t.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    return t.replace(/\s+/g, ' ').trim();
  }

  /* ============================================================
     3. 离线 KaTeX 渲染器：window.renderMathIn(rootEl)
     ============================================================ */
  function renderTex(tex, displayMode) {
    try {
      return global.katex.renderToString(tex, { displayMode: !!displayMode, throwOnError: false, strict: false });
    } catch (e) {
      return esc(tex);
    }
  }
  /* 将单个文本节点拆成 HTML 字符串；没有公式返回 null（保留原节点） */
  function renderTextWithMath(text) {
    if (text.indexOf('$') < 0) return null;
    var segs = splitMathSegments(text);
    var hasMath = false, out = '';
    for (var k = 0; k < segs.length; k++) {
      var seg = segs[k];
      if (seg.math) {
        hasMath = true;
        var v = seg.value;
        if (v.slice(0, 2) === '$$') {
          var texD = v.slice(2, -2).trim();
          out += '<span class="math-block">' + renderTex(texD, true) + '</span>';
        } else {
          var texI = v.slice(1, -1).trim();
          out += '<span class="math-inline">' + renderTex(texI, false) + '</span>';
        }
      } else {
        out += plainMathText(seg.value);
      }
    }
    return hasMath ? out : null;
  }

  function renderMathIn(rootEl) {
    var root = rootEl || document.body;
    if (!root || !global.katex || typeof global.katex.renderToString !== 'function') return;
    if (typeof document.createTreeWalker !== 'function') return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [], n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && n.nodeValue.indexOf('$') >= 0) nodes.push(n);
    }
    for (var idx = 0; idx < nodes.length; idx++) {
      var node = nodes[idx];
      var parent = node.parentNode;
      if (!parent) continue;
      if (parent.closest) {
        var skip = parent.closest('code,pre,script,style,textarea,input,select,option,.katex,.katex-display,.no-math,svg,math,.search-modal');
        if (skip) continue;
      }
      var html = renderTextWithMath(node.nodeValue);
      if (html == null) continue;
      var holder = document.createElement('span');
      holder.innerHTML = html;
      var frag = document.createDocumentFragment();
      while (holder.firstChild) frag.appendChild(holder.firstChild);
      parent.replaceChild(frag, node);
    }
  }
  global.renderMathIn = renderMathIn;

  /* ============================================================
     4. 数据读取（全部优雅防空）
     ============================================================ */
  function getData() {
    var d = global.LINALG_DATA;
    if (!d || typeof d !== 'object') d = {};
    if (!d.meta || typeof d.meta !== 'object') d.meta = {};
    if (!Array.isArray(d.chapters)) d.chapters = [];
    if (!Array.isArray(d.examBank)) d.examBank = [];
    return d;
  }
  function getMeta() { return getData().meta || {}; }
  function getChapters() {
    return getData().chapters.filter(function (c) { return c && typeof c === 'object'; }).slice().sort(function (a, b) {
      return (a.order == null ? 99 : a.order) - (b.order == null ? 99 : b.order);
    });
  }
  function getExamBank() {
    return getData().examBank.filter(function (q) { return q && typeof q === 'object' && q.id; });
  }
  function getCheatSheet() {
    var cs = getData().cheatSheet;
    return (cs && typeof cs === 'object') ? cs : null;
  }
  function chColor(ch) {
    if (!ch) return CH_PALETTE[0];
    var statsCh = (getMeta().examStats && getMeta().examStats.chapters) || [];
    for (var i = 0; i < statsCh.length; i++) if (statsCh[i].id === ch.id && statsCh[i].color) return statsCh[i].color;
    var order = Number(ch.order);
    return CH_PALETTE[(isNaN(order) ? 0 : order) % CH_PALETTE.length];
  }
  function flattenSections() {
    var out = [];
    getChapters().forEach(function (ch) {
      var secs = Array.isArray(ch.sections) ? ch.sections : [];
      secs.forEach(function (sec) {
        if (sec && sec.id) out.push({ sec: sec, ch: ch, index: out.length });
      });
    });
    return out;
  }
  function findChapter(id) {
    var arr = getChapters();
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }
  function findSection(id) {
    var arr = flattenSections();
    for (var i = 0; i < arr.length; i++) if (arr[i].sec.id === id) return arr[i];
    return null;
  }
  function findExamQ(id) {
    var bank = getExamBank();
    for (var i = 0; i < bank.length; i++) if (bank[i].id === id) return bank[i];
    return null;
  }
  function findQuestion(id) {
    var arr = flattenSections();
    for (var i = 0; i < arr.length; i++) {
      var quizzes = Array.isArray(arr[i].sec.quiz) ? arr[i].sec.quiz : [];
      for (var j = 0; j < quizzes.length; j++) {
        if (quizzes[j] && quizzes[j].id === id) {
          return { kind: 'quiz', q: quizzes[j], ch: arr[i].ch, sec: arr[i].sec, source: (arr[i].sec.code || '') + ' ' + (arr[i].sec.title || '') + ' · ' + (arr[i].ch.num || '') + ' ' + (arr[i].ch.title || '') };
        }
      }
    }
    var q = findExamQ(id);
    if (q) {
      var ch = findChapter(q.chapterId);
      return { kind: 'exam', q: q, ch: ch, sec: null, source: (q.source || q.paper || '本校真题') };
    }
    return null;
  }
  function labName(id) {
    var names = { rref: '初等行变换消元器', det: '行列式展开高亮器', eigen: '特征值与 2D 拉伸', quad: '二次型五步正交变换' };
    return names[id] || '交互实验室';
  }
  var TAG_TEXT = { hot: '必考', mid: '常考', base: '基础' };
  function tagBadge(tag) {
    if (!tag) return '';
    return '<span class="tag-badge tag-' + esc(tag) + '">' + (tag === 'hot' ? '🔥 ' : '') + esc(TAG_TEXT[tag] || tag) + '</span>';
  }
  function emptyState(icon, title, sub) {
    return '<div class="empty-state"><div class="empty-ico">' + icon + '</div><strong>' + esc(title || '') + '</strong>' + (sub ? '<div>' + esc(sub) + '</div>' : '') + '</div>';
  }

  /* ============================================================
     5. 持久化状态（兼容 shared-sync.js）
     ============================================================ */
  var state = null;

  function defaultState() {
    return {
      version: 2, totalSections: 0,
      sections: {}, notes: {}, quizLog: {}, wrong: {}, fav: {}, exam: {},
      days: [],
      settings: { theme: 'light', sprint: false, planMode: '3day', planChecks: {} },
      updatedAt: 0
    };
  }
  function normalizeState(raw) {
    var s = (raw && typeof raw === 'object') ? raw : {};
    var out = {};
    var def = defaultState();
    Object.keys(def).forEach(function (k) { out[k] = def[k]; });
    Object.keys(s).forEach(function (k) { if (!(k in out)) out[k] = s[k]; });
    out.version = 2;
    ['sections', 'notes', 'quizLog', 'wrong', 'fav', 'exam'].forEach(function (k) {
      out[k] = (s[k] && typeof s[k] === 'object' && !Array.isArray(s[k])) ? s[k] : {};
    });
    out.days = Array.isArray(s.days) ? s.days.filter(function (d) { return typeof d === 'string'; }) : [];
    out.totalSections = Number(s.totalSections) || 0;
    var st = (s.settings && typeof s.settings === 'object') ? s.settings : {};
    out.settings = {
      theme: (st.theme === 'dark' || st.theme === 'eye' || st.theme === 'light') ? st.theme : null,
      sprint: !!st.sprint,
      planMode: st.planMode === '7day' ? '7day' : '3day',
      planChecks: (st.planChecks && typeof st.planChecks === 'object' && !Array.isArray(st.planChecks)) ? st.planChecks : {}
    };
    if (!out.settings.theme) {
      var savedTheme = null;
      try { savedTheme = localStorage.getItem(THEME_KEY); } catch (e) {}
      out.settings.theme = (savedTheme === 'dark' || savedTheme === 'eye' || savedTheme === 'light') ? savedTheme : 'light';
    }
    out.updatedAt = Number(s.updatedAt) || 0;
    return out;
  }
  function loadState() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch (e) { raw = null; }
    return normalizeState(raw);
  }
  function saveState() {
    state.updatedAt = Date.now();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function addToday() {
    var today = dayKey(new Date());
    if (state.days.indexOf(today) < 0) state.days.push(today);
    if (state.days.length > 400) state.days = state.days.slice(-400);
  }
  function syncTotalSections() {
    var total = flattenSections().length;
    var changed = state.totalSections !== total;
    state.totalSections = total;
    return changed;
  }

  /* ============================================================
     6. 主题 / 冲刺 / Toast / 笔记
     ============================================================ */
  function updateThemeBtn() {
    var cur = state.settings.theme;
    var meta = THEME_META[cur] || THEME_META.light;
    var icon = $('#themeIcon'), label = $('#themeLabel'), btn = $('#themeBtn');
    if (icon) icon.textContent = meta.icon;
    if (label) label.textContent = meta.label;
    if (btn) {
      btn.title = '当前：' + meta.label + ' · 点击切换到「' + THEME_META[meta.next].label + '」';
      btn.setAttribute('aria-label', '切换界面主题，当前' + meta.label);
    }
  }
  function applyTheme(theme, persist) {
    if (THEMES.indexOf(theme) < 0) theme = 'light';
    state.settings.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    updateThemeBtn();
    if (persist) saveState();
  }
  function cycleTheme() {
    var cur = state.settings.theme;
    var next = (THEME_META[cur] || THEME_META.light).next;
    applyTheme(next, true);
    toast('🎨 已切换到「' + THEME_META[next].label + '」主题', 'ok');
  }
  function updateSprintBtn() {
    var on = !!state.settings.sprint;
    var btn = $('#sprintBtn');
    if (btn) {
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.title = on ? '冲刺模式：只看必考内容（点击关闭）' : '冲刺模式：只看必考 / 高分内容（点击开启）';
    }
  }

  function toast(msg, type) {
    var wrap = $('#toastWrap');
    if (!wrap) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 280);
    }, 2500);
  }

  var noteTimer = null, pendingNote = null;
  function flushNote() {
    if (noteTimer) { clearTimeout(noteTimer); noteTimer = null; }
    if (pendingNote) {
      var p = pendingNote; pendingNote = null;
      saveNoteNow(p.secId, p.text);
    }
  }
  function saveNoteNow(secId, text) {
    if (!secId) return;
    var now = Date.now();
    if (text && text.trim()) state.notes[secId] = { text: text, updatedAt: now };
    else delete state.notes[secId];
    saveState();
    var st = $('#noteState');
    if (st) {
      st.textContent = '✓ 已保存 ' + new Date().toLocaleTimeString('zh-CN', { hour12: false });
      st.classList.add('saved');
    }
  }
  function onNoteInput(el) {
    var secId = el.getAttribute('data-sec');
    pendingNote = { secId: secId, text: el.value };
    var st = $('#noteState');
    if (st) { st.textContent = '输入中…'; st.classList.remove('saved'); }
    if (noteTimer) clearTimeout(noteTimer);
    noteTimer = setTimeout(flushNote, 380);
  }

  /* ============================================================
     7. 学习统计与错题工具
     ============================================================ */
  function isMastered(secId) {
    return !!(state.sections[secId] && state.sections[secId].status === 'mastered');
  }
  function computeStreak() {
    var set = {};
    (state.days || []).forEach(function (d) { set[d] = true; });
    var cur = new Date();
    if (!set[dayKey(cur)]) cur.setDate(cur.getDate() - 1);
    var streak = 0;
    while (set[dayKey(cur)]) { streak++; cur.setDate(cur.getDate() - 1); }
    return streak;
  }
  function computeStats() {
    var chapters = getChapters();
    var all = flattenSections();
    var total = all.length || state.totalSections || 0;
    var mastered = 0;
    all.forEach(function (it) { if (isMastered(it.sec.id)) mastered++; });
    var projected = 0;
    chapters.forEach(function (ch) {
      if (ch.id === 'ch00' || Number(ch.order) === 0) return;
      var secs = Array.isArray(ch.sections) ? ch.sections : [];
      if (!secs.length) return;
      var done = 0;
      secs.forEach(function (s) { if (s && isMastered(s.id)) done++; });
      projected += (Number(ch.avgScore) || 0) * done / secs.length;
    });
    var now = Date.now();
    var wrongKeys = Object.keys(state.wrong || {});
    var due = 0;
    wrongKeys.forEach(function (k) { var w = state.wrong[k]; if (w && (Number(w.nextAt) || 0) <= now) due++; });
    return {
      mastered: mastered, total: total,
      pct: total ? Math.round(mastered / total * 100) : 0,
      projected: Math.round(projected),
      streak: computeStreak(),
      daysCount: (state.days || []).length,
      due: due, wrongTotal: wrongKeys.length
    };
  }
  function addWrong(qid) {
    var now = Date.now();
    var w = state.wrong[qid];
    if (w) {
      w.count = (Number(w.count) || 0) + 1;
      w.level = 0; w.intervalDays = 1;
      w.nextAt = now + INTERVALS[0] * DAY; w.updatedAt = now;
    } else {
      state.wrong[qid] = { count: 1, level: 0, intervalDays: INTERVALS[0], nextAt: now + INTERVALS[0] * DAY, updatedAt: now };
    }
  }

  /* 试卷唯一 key（形如 exam-2324），每个会话内保持稳定 */
  function getPapers() {
    var bank = getExamBank(), seen = {}, out = [];
    bank.forEach(function (q) {
      if (q.paper && !seen[q.paper]) { seen[q.paper] = true; out.push(q.paper); }
    });
    return out;
  }
  function buildPaperKeys() {
    var papers = getPapers(), used = {}, map = {};
    papers.forEach(function (p, i) {
      var m = String(p).match(/(\d{2})\s*[-–—~至]\s*(\d{2})/);
      var k = m ? ('exam-' + m[1] + m[2]) : ('exam-p' + (i + 1));
      while (used[k]) k += '_' + (i + 1);
      used[k] = true; map[p] = k;
    });
    return map;
  }
  function paperKeyOf(paper) {
    var map = buildPaperKeys();
    return map[paper] || ('exam-' + String(paper || 'other').replace(/[^0-9a-zA-Z]+/g, '-').slice(0, 24));
  }
  function recomputeExamRecord(paper) {
    var qs = getExamBank().filter(function (q) { return q.paper === paper; });
    var total = 0, score = 0, touched = false;
    qs.forEach(function (q) {
      var pts = Number(q.points) || 0;
      total += pts;
      if (q.kind === 'calc') {
        var log = state.quizLog['self:' + q.id];
        if (log) { score += Number(log.score) || 0; touched = true; }
      } else {
        var log2 = state.quizLog['ex:' + q.id];
        if (log2) { if (log2.ok) score += pts; touched = true; }
      }
    });
    if (!touched) { delete state.exam[paperKeyOf(paper)]; return null; }
    var rec = { score: Math.round(score * 100) / 100, total: total, updatedAt: Date.now() };
    state.exam[paperKeyOf(paper)] = rec;
    return rec;
  }
  function updateExamSummaryDOM() {
    $$('[data-exam-paper]', viewEl).forEach(function (el) {
      var paper = el.getAttribute('data-exam-paper');
      var rec = state.exam[paperKeyOf(paper)];
      var txt = rec ? (fmtScore(rec.score) + ' / ' + fmtScore(rec.total) + ' 分') : '尚未记录';
      var slot = el.querySelector('.rec-text');
      if (slot) slot.textContent = txt; else el.textContent = txt;
    });
  }

  /* ============================================================
     8. 全局状态 / 路由变量
     ============================================================ */
  var viewEl = null;
  var currentRoute = { segs: [], params: {} };
  var lastRaw = null;
  var currentNav = 'dash';
  var lastLab = 'rref';
  var examView = { tab: 'practice', ch: 'all', kind: 'all', paper: 'all' };
  var qbankView = { cat: 'all', ch: 'all', type: 'all', q: '', page: 1, pageSize: 20, showAll: false };
  var qbankRevealed = {};
  var openRubrics = {};
  var searchIndex = null, searchOpen = false, searchActive = -1, searchItems = [];

  /* ============================================================
     9. 侧栏目录 / 移动端抽屉
     ============================================================ */
  function tocHTML(activeSecId, activeChId) {
    var chapters = getChapters();
    var all = flattenSections();
    var mastered = 0;
    all.forEach(function (it) { if (isMastered(it.sec.id)) mastered++; });
    var sprint = !!state.settings.sprint;
    var pct = all.length ? Math.round(mastered / all.length * 100) : 0;
    var html = '<div class="toc-head"><b>章节目录</b><span class="toc-count">' + all.length + ' 节 · 已掌握 ' + mastered + '</span></div>' +
      '<div class="toc-progress"><div class="toc-progress-row"><span>学习进度</span><b>' + pct + '%</b></div>' +
      '<div class="toc-progress-track"><div class="toc-progress-fill" style="width:' + pct + '%"></div></div></div>' +
      (sprint ? '<div class="toc-sprint-note">⚡ 冲刺模式已开启：仅显示必考小节（🔥 hot）</div>' : '') +
      '<div class="toc-chapters">';
    var anyVisible = false;
    chapters.forEach(function (ch) {
      var secs = (Array.isArray(ch.sections) ? ch.sections : []).filter(function (s) { return s && (!sprint || s.tag === 'hot'); });
      if (sprint && !secs.length) return;
      anyVisible = true;
      var isChActive = !activeSecId && activeChId === ch.id;
      html += '<div class="toc-chapter"><a class="toc-ch-title' + (isChActive ? ' active' : '') + '" href="#/ch/' + esc(ch.id) + '">' +
        '<span class="ch-dot" style="background:' + esc(chColor(ch)) + '"></span>' +
        '<span class="ch-name">' + esc((ch.num || '') + ' ' + (ch.title || '')) + '</span>' +
        '<span class="ch-avg">' + (ch.avgScore != null ? esc(String(ch.avgScore)) + ' 分' : '') + '</span></a>';
      if (secs.length) {
        html += '<div class="toc-secs">';
        secs.forEach(function (sec) {
          var m = isMastered(sec.id);
          html += '<a class="toc-sec' + (activeSecId === sec.id ? ' active' : '') + '" href="#/sec/' + esc(sec.id) + '">' +
            '<span class="toc-code">' + esc(sec.code || '') + '</span>' +
            '<span class="toc-title">' + esc(sec.title || '') + '</span>' +
            (m ? '<span class="toc-tick" aria-label="已掌握" title="已掌握">✓</span>' : '') +
            (sec.tag ? '<span class="toc-tag ' + esc(sec.tag) + '">' + (sec.tag === 'hot' ? '必' : sec.tag === 'mid' ? '常' : '基') + '</span>' : '') +
            '</a>';
        });
        html += '</div>';
      }
      html += '</div>';
    });
    if (!chapters.length) html += '<div class="empty-state" style="padding:14px 6px">章节数据尚未加载完成…</div>';
    else if (!anyVisible) html += '<div class="empty-state" style="padding:14px 6px">冲刺模式下暂无必考小节</div>';
    html += '</div>' +
      '<div class="toc-foot"><a href="#/lab/rref">🧮 消元器</a><a href="#/lab/det">🎯 行列式</a><a href="#/lab/eigen">🧭 特征值</a><a href="#/lab/quad">🚀 二次型</a></div>';
    return html;
  }
  function refreshSidebar() {
    var sb = $('#sidebar');
    if (sb) {
      var activeSec = null, activeCh = null;
      if (currentRoute.segs[0] === 'sec') activeSec = currentRoute.segs[1];
      if (currentRoute.segs[0] === 'ch') activeCh = currentRoute.segs[1];
      sb.innerHTML = tocHTML(activeSec, activeCh);
      renderMathIn(sb);
    }
    renderDrawer();
  }
  function renderDrawer() {
    var body = $('#drawerBody');
    if (!body) return;
    var activeSec = null, activeCh = null;
    if (currentRoute.segs[0] === 'sec') activeSec = currentRoute.segs[1];
    if (currentRoute.segs[0] === 'ch') activeCh = currentRoute.segs[1];
    var navs = [['dash', '📊 仪表盘'], ['cheat', '⚡ 速查表'], ['lab', '🧪 实验室'], ['exam', '📝 真题错题']];
    var html = '<div class="drawer-nav">' + navs.map(function (n) {
      return '<a href="#/' + n[0] + '" class="' + (currentNav === n[0] ? 'active' : '') + '">' + n[1] + '</a>';
    }).join('') + '</div>' +
      '<div class="drawer-actions">' +
        '<button type="button" class="btn small" data-drawer-search>🔍 全局搜索</button>' +
        '<button type="button" class="btn small' + (state.settings.sprint ? ' warn' : '') + '" data-drawer-sprint>⚡ 冲刺：' + (state.settings.sprint ? '开' : '关') + '</button>' +
      '</div>' +
      '<div class="drawer-toc">' + tocHTML(activeSec, activeCh) + '</div>';
    body.innerHTML = html;
    renderMathIn(body);
  }
  function openDrawer() {
    var d = $('#drawer'), o = $('#drawerOverlay'), b = $('#menuBtn');
    if (!d) return;
    d.classList.add('open'); d.setAttribute('aria-hidden', 'false');
    if (o) o.hidden = false;
    if (b) b.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    var d = $('#drawer'), o = $('#drawerOverlay'), b = $('#menuBtn');
    if (!d) return;
    d.classList.remove('open'); d.setAttribute('aria-hidden', 'true');
    if (o) o.hidden = true;
    if (b) b.setAttribute('aria-expanded', 'false');
  }
  function drawerIsOpen() {
    var d = $('#drawer');
    return !!(d && d.classList.contains('open'));
  }

  /* ============================================================
     10. 仪表盘视图
     ============================================================ */
  function renderDashView() {
    var data = getData(), meta = getMeta(), chapters = getChapters();
    var statsMeta = meta.examStats || {};
    var stats = computeStats();
    var plans = (meta.plans && typeof meta.plans === 'object') ? meta.plans : {};
    var mode = state.settings.planMode === '7day' ? '7day' : '3day';
    var plan = plans[mode] || plans['3day'] || null;
    var errata = Array.isArray(meta.errata) ? meta.errata : [];
    var all = flattenSections();
    var continueTarget = '#/dash';
    for (var i = 0; i < all.length; i++) { if (!isMastered(all[i].sec.id)) { continueTarget = '#/sec/' + all[i].sec.id; break; } }
    if (continueTarget === '#/dash' && all.length) continueTarget = '#/sec/' + all[0].sec.id;

    var html = '<div class="container">';

    /* Hero */
    html += '<section class="panel hero-card">' +
      '<div class="hero-kicker">🎓 河南农业大学 · 线性代数（农林类）期末冲刺</div>' +
      '<h1 class="hero-title">' + esc(meta.title || '线性代数 · 零基础期末速通手册') + '</h1>' +
      '<p class="hero-sub">' + esc(meta.subtitle || '零基础速通版 · 本校真题母题 + 交互实验室') + '。把 6 套本校真题拆成一条条可执行的 SOP：先背题眼、再看踩分全解、最后去实验室亲手拖一遍。</p>' +
      '<div class="hero-chips">' +
        '<span class="chip">📄 <b>' + esc(statsMeta.papersCount || 6) + '</b> 套本校期末真题</span>' +
        '<span class="chip">📌 <b>' + esc(statsMeta.motherProblemsCount || 30) + '</b> 道本校母题</span>' +
        '<span class="chip">🧮 <b>' + esc(statsMeta.sympyChecks || 303) + '</b> 项 SymPy 验算</span>' +
        '<span class="chip">📶 <b>离线</b> KaTeX · 零外网 CDN</span>' +
      '</div>' +
      '<div class="hero-actions">' +
        '<a class="btn primary lg" href="' + esc(continueTarget) + '">' + (stats.mastered > 0 ? '继续学习 →' : '开始速通 →') + '</a>' +
        '<a class="btn lg" href="#/cheat">⚡ 考前 2 小时速查表</a>' +
        '<a class="btn lg" href="#/lab/rref">🧪 去做交互实验</a>' +
        '<a class="btn lg" href="#/exam">📝 刷本校真题</a>' +
        '<a class="btn lg" href="#/qbank">📚 题库</a>' +
      '</div>' +
    '</section>';

    /* 四张统计卡 */
    html += '<div class="stats-grid">' +
      '<div class="panel stat-card c-ok"><div class="stat-top"><span class="stat-ico">✅</span><span class="stat-label">已掌握节数</span></div>' +
        '<div class="stat-val">' + stats.mastered + '<small>/ ' + stats.total + ' 节</small></div>' +
        '<div class="stat-sub">学习进度 ' + stats.pct + '% · 每节 5~8 分钟</div>' +
        '<div class="stat-bar"><div class="stat-bar-fill ok" style="width:' + stats.pct + '%"></div></div></div>' +
      '<div class="panel stat-card"><div class="stat-top"><span class="stat-ico">🎯</span><span class="stat-label">预计保底卷面分</span></div>' +
        '<div class="stat-val">' + stats.projected + '<small>/ 100 分</small></div>' +
        '<div class="stat-sub">按「已掌握小节比例 × 六章均分」折算</div>' +
        '<div class="stat-bar"><div class="stat-bar-fill" style="width:' + Math.min(100, stats.projected) + '%"></div></div></div>' +
      '<div class="panel stat-card c-hot"><div class="stat-top"><span class="stat-ico">🔥</span><span class="stat-label">连续学习天数</span></div>' +
        '<div class="stat-val">' + stats.streak + '<small>天</small></div>' +
        '<div class="stat-sub">累计学习 ' + stats.daysCount + ' 天 · 每天打开即自动打卡</div>' +
        '<div class="stat-bar"><div class="stat-bar-fill" style="width:' + Math.min(100, stats.streak * 10) + '%"></div></div></div>' +
      '<a class="panel stat-card c-warn" href="#/exam?tab=wrong" style="text-decoration:none;color:inherit" aria-label="查看待复习错题">' +
        '<div class="stat-top"><span class="stat-ico">📕</span><span class="stat-label">待复习错题数</span></div>' +
        '<div class="stat-val">' + stats.due + '<small>题到期</small></div>' +
        '<div class="stat-sub">' + (stats.wrongTotal ? '错题本共 ' + stats.wrongTotal + ' 题 · 连续答对自动升级间隔 1→2→4→7 天' : '错题本为空，去刷题试试 🎉') + '</div>' +
        '<div class="stat-bar"><div class="stat-bar-fill ok" style="width:' + (stats.wrongTotal ? Math.round((stats.wrongTotal - stats.due) / stats.wrongTotal * 100) : 100) + '%"></div></div>' +
      '</a>' +
    '</div>';

    /* 六章均分柱状图（只统计 ch01~ch06 六章考卷分值，不含第 0 章总览） */
    var examChapters = chapters.filter(function (ch) { return ch.id !== 'ch00' && Number(ch.order) !== 0; });
    if (!examChapters.length) examChapters = chapters;
    html += '<section class="panel"><div class="panel-title">📊 六章均分水平柱状图 <span class="sub">点击对应章直达学习</span></div>';
    if (examChapters.length) {
      var maxAvg = 0;
      examChapters.forEach(function (ch) { maxAvg = Math.max(maxAvg, Number(ch.avgScore) || 0); });
      if (maxAvg <= 0) maxAvg = 1;
      html += '<div class="bar-list">';
      examChapters.forEach(function (ch) {
        var avg = Number(ch.avgScore) || 0;
        var w = Math.max(4, Math.round(avg / maxAvg * 100));
        html += '<a class="bar-row" href="#/ch/' + esc(ch.id) + '" aria-label="' + esc((ch.num || '') + ' ' + (ch.title || '') + ' 均分 ' + avg) + '">' +
          '<span class="bar-label"><b>' + esc((ch.num || '') + ' ' + (ch.title || '')) + '</b><span>' + esc(ch.scoreRange || '') + '</span></span>' +
          '<span class="bar-track"><span class="bar-fill" style="width:' + w + '%;--bc:' + esc(chColor(ch)) + '"></span></span>' +
          '<span class="bar-val">' + esc(String(avg)) + '<small>分</small></span></a>';
      });
      html += '</div>';
      html += '<div class="op-hint" style="margin-top:10px;font-size:11.5px">数据来源：本校 6 套期末真题逐题分值统计。第 4 章（方程组与向量组）均分 34.7 分，是头号大分仓。</div>';
    } else {
      html += emptyState('📚', '章节数据尚未加载完成', '请确认 data/ch00_02.js ~ data/ch05_06.js 已随后加载。');
    }
    html += '</section>';

    /* 打卡计划 */
    html += '<section class="panel"><div class="panel-title">🗓️ 交互式打卡计划 <span class="sub">勾选自动保存</span></div>' +
      '<div class="plan-tabs" role="tablist" aria-label="选择打卡计划">' +
        '<button type="button" class="plan-tab' + (mode === '3day' ? ' active' : '') + '" data-act="plan-mode" data-mode="3day" role="tab" aria-selected="' + (mode === '3day') + '">⚡ 3 天极限保及格</button>' +
        '<button type="button" class="plan-tab' + (mode === '7day' ? ' active' : '') + '" data-act="plan-mode" data-mode="7day" role="tab" aria-selected="' + (mode === '7day') + '">🏆 7 天高分通关</button>' +
      '</div>';
    if (plan && Array.isArray(plan.items) && plan.items.length) {
      var doneCount = plan.items.filter(function (it) { return !!state.settings.planChecks[it.id]; }).length;
      var ppct = Math.round(doneCount / plan.items.length * 100);
      html += '<div class="plan-desc"><b>' + esc(plan.name || '') + '</b> · ' + esc(plan.desc || '') + '</div>' +
        '<div class="plan-progress"><div class="plan-progress-track"><div class="plan-progress-fill" id="planProgressFill" style="width:' + ppct + '%"></div></div><span id="planProgressText">' + doneCount + ' / ' + plan.items.length + ' 完成</span></div>' +
        '<div class="plan-list">';
      plan.items.forEach(function (it) {
        var done = !!state.settings.planChecks[it.id];
        html += '<div class="plan-item' + (done ? ' done' : '') + '" data-plan-item="' + esc(it.id) + '">' +
          '<button type="button" class="plan-check" data-act="plan-toggle" data-plan-id="' + esc(it.id) + '" aria-pressed="' + done + '" aria-label="标记打卡：' + esc(it.title || '') + '">✓</button>' +
          '<div class="plan-main">' +
            '<span class="plan-day">' + esc(it.day || '') + '</span>' +
            '<div class="plan-title">' + esc(it.title || '') + '</div>' +
            (it.hint ? '<div class="plan-hint">' + inlineRich(it.hint) + '</div>' : '') +
          '</div>' +
          (it.target ? '<a class="plan-go" href="' + esc(it.target) + '">去学 →</a>' : '') +
        '</div>';
      });
      html += '</div>';
    } else {
      html += emptyState('🗓️', '打卡计划尚未加载', '请确认 data/meta.js 中的 plans 已加载。');
    }
    html += '</section>';

    /* 五大战区 */
    var battlefields = Array.isArray(statsMeta.battlefields) ? statsMeta.battlefields : [];
    html += '<section class="panel"><div class="panel-title">⚔️ 五大战区 · 六道必考大题分布 <span class="sub">来自 6 套本校真题逐题统计</span></div>';
    if (battlefields.length) {
      html += '<div class="bf-grid">' + battlefields.map(function (bf) {
        var target = bf.target || '#/dash';
        return '<a class="bf-card" href="' + esc(target) + '">' +
          '<div class="bf-top"><span class="bf-num">' + esc(String(bf.num || 0)) + '</span><span class="freq-pill">' + esc(bf.freq || '') + '</span></div>' +
          '<div class="bf-title">' + esc(bf.name || '') + '</div>' +
          '<div class="bf-trick">' + esc(bf.trick || '') + '</div>' +
          '<div class="bf-foot"><span>分值 <b>' + esc(bf.score || '') + '</b></span><span class="go">去攻克 →</span></div>' +
        '</a>';
      }).join('') + '</div>';
    } else {
      html += emptyState('⚔️', '考情统计尚未加载', '请确认 data/meta.js 已正确加载。');
    }
    html += '</section>';

    /* 初等行变换流程卡 */
    html += '<section class="panel"><div class="panel-title">🔁 初等行变换：一条引擎贯穿全书 70+ 分 <span class="sub">只做行变换！</span></div>' +
      '<div class="flow-wrap">' +
        '<div class="flow-grid">' +
          '<div class="flow-step"><span class="fs-idx">Step 1 · 拼装</span><span class="fs-title">按题意拼矩阵</span><span class="fs-desc">求逆拼 (A|E)；解方程组拼 (A|b)；求极大无关组按列拼 (α₁,α₂,…)；求特征向量拼 (λE−A)。</span></div>' +
          '<div class="flow-arrow">→</div>' +
          '<div class="flow-step core"><span class="fs-idx">Step 2 · 核心引擎 🔥</span><span class="fs-title">初等行变换 rref</span><span class="fs-desc">换法 rᵢ↔rⱼ（变号）：倍法 k·rᵢ（k≠0）；消法 rᵢ+k·rⱼ。只动行，不动列！</span></div>' +
          '<div class="flow-arrow">→</div>' +
          '<div class="flow-step"><span class="fs-idx">Step 3 · 简化</span><span class="fs-title">行阶梯 / 行最简形</span><span class="fs-desc">主元化 1、上下全消 0，得到唯一的最简形；主元列和秩一眼读出。</span></div>' +
          '<div class="flow-arrow">→</div>' +
          '<div class="flow-step"><span class="fs-idx">Step 4 · 出口</span><span class="fs-title">读结论，写答案</span><span class="fs-desc">R(A) / A⁻¹ / 通解 / 极大无关组与表出 / 特征向量 / 重根正交化的全部计算底座。</span></div>' +
        '</div>' +
        '<div class="flow-chips">' +
          '<a class="flow-chip" href="#/ch/ch03"><span class="fc-ico">1️⃣</span>求矩阵的秩 R(A)</a>' +
          '<a class="flow-chip" href="#/lab/rref"><span class="fc-ico">2️⃣</span>3 阶 (A|E) 求逆 → 去实验室</a>' +
          '<a class="flow-chip" href="#/ch/ch04"><span class="fc-ico">3️⃣</span>非齐次方程组通解 / 含参讨论</a>' +
          '<a class="flow-chip" href="#/ch/ch04"><span class="fc-ico">4️⃣</span>极大无关组 + 线性表出</a>' +
          '<a class="flow-chip" href="#/ch/ch05"><span class="fc-ico">5️⃣</span>特征值 / 特征向量 / 相似对角化</a>' +
          '<a class="flow-chip" href="#/lab/quad"><span class="fc-ico">6️⃣</span>二次型正交变换 → 去实验室</a>' +
        '</div>' +
      '</div></section>';

    /* 原卷勘误 */
    html += '<details class="fold errata-panel"><summary>⚠️ 原卷勘误与物理裁切提醒 <span class="badge count-badge">' + errata.length + ' 条</span></summary><div class="fold-body">';
    if (errata.length) {
      html += '<div class="errata-list">' + errata.map(function (er) {
        return '<div class="errata-item"><div class="errata-head"><span class="errata-type">' + esc(er.type || '提醒') + '</span><span class="errata-src">' + esc(er.source || '') + '</span></div>' +
          '<div class="errata-desc rich">' + richStr(er.desc || '') + '</div></div>';
      }).join('') + '</div>';
    } else {
      html += '<p class="muted">暂无勘误记录。</p>';
    }
    html += '</div></details>';

    html += '</div>';
    setViewHTML(html);
  }

  /* ============================================================
     11. 章节 / 小节共用渲染组件
     ============================================================ */
  function chapterHeroHTML(ch) {
    var secs = Array.isArray(ch.sections) ? ch.sections : [];
    var floor = Array.isArray(ch.floorChecklist) ? ch.floorChecklist : [];
    var firstTarget = secs.length ? '#/sec/' + secs[0].id : '#/ch/' + ch.id;
    var priorityText = ch.priority === 'hot' ? '★★★ 必考' : '★★ 常考';
    var html = '<section class="panel chapter-hero">' +
      '<div class="ch-kicker"><span class="num">' + esc(ch.num || '') + '</span>' +
        '<span class="badge priority-' + esc(ch.priority || 'hot') + '">' + priorityText + '</span>' +
        '<span class="badge count-badge">' + esc(secs.length) + ' 个小节 · 每节 5~8 分钟</span></div>' +
      '<h1 class="ch-title-line">' + esc(ch.title || '') + '</h1>' +
      (ch.tagline ? '<p class="ch-tagline">' + esc(ch.tagline) + '</p>' : '') +
      '<div class="ch-meta-grid">' +
        '<div class="ch-meta-item"><div class="ch-meta-label">六卷平均分值</div><div class="ch-meta-val">' + esc(String(ch.avgScore == null ? '—' : ch.avgScore)) + '<small>分</small></div></div>' +
        '<div class="ch-meta-item"><div class="ch-meta-label">分值区间</div><div class="ch-meta-val">' + esc(ch.scoreRange || '—') + '</div></div>' +
        '<div class="ch-meta-item"><div class="ch-meta-label">考频等级</div><div class="ch-meta-val' + (ch.priority === 'hot' ? ' hot' : '') + '">' + (ch.priority === 'hot' ? '必考大题' : '常考题型') + '</div></div>' +
      '</div>' +
      (ch.examSummary ? '<div class="ch-exam-summary rich">' + richStr(ch.examSummary) + '</div>' : '');
    if (floor.length) {
      html += '<div class="floor-card"><div class="floor-title">🛡️ 零基础保分底线清单（上考场前逐项自查）</div><div class="floor-list">' +
        floor.map(function (f) {
          var txt = typeof f === 'string' ? f : (f && f.text) || '';
          var must = (f && f.must) || typeof f === 'string';
          return '<div class="floor-item' + (must ? ' must' : '') + '"><span class="must-dot"></span><span class="rich" style="display:inline">' + inlineRich(txt) + '</span></div>';
        }).join('') + '</div></div>';
    }
    if (ch.intuitionHtml) {
      html += '<details class="fold" style="margin-bottom:14px;box-shadow:none;background:var(--panel2)"><summary>💡 本章大白话直觉卡（点开 30 秒看懂本章在干嘛）</summary><div class="fold-body rich">' + ch.intuitionHtml + '</div></details>';
    }
    html += '<div class="hero-links">' +
      '<a class="btn primary" href="' + esc(firstTarget) + '">开始学习本章 →</a>' +
      '<a class="btn" href="#/exam?ch=' + esc(ch.id) + '">📝 练本章真题</a>' +
      '<a class="btn" href="#/cheat">⚡ 速查表</a>' +
    '</div></section>';
    return html;
  }

  function sectionListHTML(ch) {
    var secs = Array.isArray(ch.sections) ? ch.sections : [];
    var sprint = !!state.settings.sprint;
    var visible = secs.filter(function (s) { return s && (!sprint || s.tag === 'hot'); });
    if (!visible.length) {
      return '<div class="panel">' + emptyState('📖', sprint ? '本章没有必考（hot）小节' : '本章小节数据尚未加载', sprint ? '可关闭冲刺模式查看全部小节。' : '') + '</div>';
    }
    var html = '<section class="panel"><div class="panel-title">📖 本章学习单元 <span class="sub">' + visible.length + ' 节' + (sprint ? '（冲刺模式仅显示必考）' : '') + ' · 点击进入 SOP + 母题 + 随堂自测</span></div><div class="sec-list">';
    visible.forEach(function (sec) {
      var m = isMastered(sec.id);
      var problems = Array.isArray(sec.problems) ? sec.problems.length : 0;
      var quiz = Array.isArray(sec.quiz) ? sec.quiz.length : 0;
      html += '<a class="sec-row' + (m ? ' done' : '') + '" href="#/sec/' + esc(sec.id) + '">' +
        '<div class="sec-row-main">' +
          '<div class="sec-row-top">' +
            (m ? '<span class="tick-circle" aria-label="已掌握">✓</span>' : '') +
            '<span class="sec-code">' + esc(sec.code || '') + '</span>' + tagBadge(sec.tag) +
            (sec.scoreHint ? '<span class="badge score-badge">' + esc(sec.scoreHint) + '</span>' : '') +
          '</div>' +
          '<div class="sec-row-title">' + esc(sec.title || '') + '</div>' +
          (sec.trigger ? '<div class="sec-row-trigger rich">' + inlineRich(sec.trigger) + '</div>' : '') +
          '<div class="sec-row-meta">' +
            (problems ? '<span>📌 ' + problems + ' 道母题</span>' : '') +
            (quiz ? '<span>📝 ' + quiz + ' 题自测</span>' : '') +
            (sec.labId ? '<span class="badge score-badge">🧪 ' + esc(labName(sec.labId)) + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<span class="sec-row-go" aria-hidden="true">→</span>' +
      '</a>';
    });
    html += '</div></section>';
    return html;
  }

  function pitfallsHTML(ch) {
    var list = Array.isArray(ch.pitfalls) ? ch.pitfalls : [];
    if (!list.length) return '';
    return '<section class="panel pitfalls-card" id="pitfalls-' + esc(ch.id) + '">' +
      '<div class="panel-title">⚠️ 本章高频踩坑对照表 <span class="sub">❌ 错误做法 vs ✅ 正确做法</span></div>' +
      '<div class="pitfall-head"><span>坑点</span><span>❌ 错误做法</span><span>✅ 正确做法</span><span>保命口诀</span></div>' +
      list.map(function (pf) {
        return '<div class="pitfall-row">' +
          '<div class="pf-point">' + inlineRich(pf.point || '') + '</div>' +
          '<div class="pf-wrong rich">' + richStr(pf.wrong || '') + '</div>' +
          '<div class="pf-right rich">' + richStr(pf.right || '') + '</div>' +
          '<div class="pf-tip">' + inlineRich(pf.tip || '') + '</div>' +
        '</div>';
      }).join('') + '</section>';
  }

  function cheatCardHTML(ch) {
    var cheat = ch.cheat;
    if (!cheat || typeof cheat !== 'object') return '';
    var formulas = Array.isArray(cheat.formulas) ? cheat.formulas : [];
    var mantras = Array.isArray(cheat.mantras) ? cheat.mantras : [];
    var shortcuts = Array.isArray(cheat.shortcuts) ? cheat.shortcuts : [];
    var html = '<section class="panel cheat-card" id="cheat-' + esc(ch.id) + '">' +
      '<div class="panel-title">🗂️ 本章一页速查卡 <span class="sub">考前 2 分钟过一遍</span></div>';
    if (formulas.length) {
      html += '<div class="formula-grid">' + formulas.map(function (f) {
        return '<div class="formula-item">' +
          '<div class="formula-name">' + esc(f.name || '') + '</div>' +
          '<div class="formula-expr rich">' + richStr(f.expr || '') + '</div>' +
          (f.note ? '<div class="formula-note">' + inlineRich(f.note) + '</div>' : '') +
        '</div>';
      }).join('') + '</div>';
    }
    if (mantras.length) {
      html += '<div class="cheat-subhead">📌 保命口诀（考场默念）</div><div class="mantra-list">' +
        mantras.map(function (m) { return '<div class="mantra-item"><span class="rich" style="display:inline">' + inlineRich(m) + '</span></div>'; }).join('') + '</div>';
    }
    if (shortcuts.length) {
      html += '<div class="cheat-subhead">⚡ 秒杀捷径 / 命题规律</div><div class="shortcut-list">' +
        shortcuts.map(function (s) { return '<div class="shortcut-item"><span class="rich" style="display:inline">' + inlineRich(s) + '</span></div>'; }).join('') + '</div>';
    }
    html += '</section>';
    return html;
  }

  /* ============================================================
     12. 章节视图 #/ch/:chId
     ============================================================ */
  function renderChapterView(chId) {
    var ch = findChapter(chId);
    if (!ch) {
      setViewHTML('<div class="container"><div class="panel">' + emptyState('🧭', '未找到该章节', '章节 ID：' + chId) +
        '<div style="text-align:center"><a class="btn primary" href="#/dash">返回仪表盘</a></div></div></div>');
      return;
    }
    var chapters = getChapters();
    var idx = chapters.indexOf(ch);
    var nextCh = chapters[idx + 1];
    var toc = '<div class="toc">' + tocHTML(null, ch.id) + '</div>';
    var content = '<div class="breadcrumb"><a href="#/dash">仪表盘</a><span class="sep">/</span><span class="cur">' + esc((ch.num || '') + ' ' + (ch.title || '')) + '</span></div>' +
      chapterHeroHTML(ch) +
      (!ch.intuitionHtml ? '<section class="panel intuition-card"><div class="panel-title">💡 大白话直觉卡</div><p class="muted">本章直觉卡尚未加载。</p></section>' : '') +
      sectionListHTML(ch) +
      pitfallsHTML(ch) +
      cheatCardHTML(ch) +
      '<div class="pager">' +
        '<a class="pager-link" href="#/dash"><span class="pager-label">← 返回</span><span class="pager-title">仪表盘</span></a>' +
        (nextCh ? '<a class="pager-link next" href="#/ch/' + esc(nextCh.id) + '"><span class="pager-label">下一章 →</span><span class="pager-title">' + esc((nextCh.num || '') + ' ' + (nextCh.title || '')) + '</span></a>'
          : '<a class="pager-link next" href="#/cheat"><span class="pager-label">全书学完 →</span><span class="pager-title">⚡ 考前 2 小时终极速查表</span></a>') +
      '</div>';
    setViewHTML('<div class="layout"><aside class="sidebar" id="sidebar" aria-label="章节目录">' + toc + '</aside><div class="content">' + content + '</div></div>');
  }

  /* ============================================================
     13. 小节视图 #/sec/:secId
     ============================================================ */
  function renderQuizItemHTML(q, sec) {
    var saved = state.quizLog[q.id];
    var isJudge = q.type === 'judge';
    var opts = Array.isArray(q.options) ? q.options : [];
    var letters = 'ABCDEFGH';
    var html = '<div class="quiz-item" id="quiz-' + esc(q.id) + '" data-qid="' + esc(q.id) + '" data-answered="' + (saved ? '1' : '0') + '">' +
      '<div class="quiz-head"><span class="quiz-kind">' + (isJudge ? '判断题' : '单选题') + '</span><span class="muted" style="font-size:11.5px">答错自动进入艾宾浩斯错题本</span></div>' +
      '<div class="quiz-stem rich">' + richStr(q.stem || '') + '</div><div class="quiz-options">';
    opts.forEach(function (opt, i) {
      var cls = ['quiz-opt'];
      if (saved) {
        cls.push('disabled');
        if (i === saved.choice) cls.push(saved.ok ? 'correct' : 'wrong');
        else if (i === q.answer) cls.push('correct');
        else cls.push('dim');
      }
      html += '<button type="button" class="' + cls.join(' ') + '" data-act="quiz-option" data-qid="' + esc(q.id) + '" data-idx="' + i + '"' + (saved ? ' disabled' : '') + '>' +
        '<span class="opt-letter">' + letters.charAt(i) + '</span><span class="opt-body rich">' + inlineRich(opt) + '</span></button>';
    });
    html += '</div>' +
      '<div class="quiz-explain' + (saved ? (saved.ok ? ' ok' : ' bad') : ' hidden') + '" data-explain="' + esc(q.id) + '"' + (saved ? '' : ' hidden') + '>' +
        (saved ? '<div class="qe-title">' + (saved.ok ? '✅ 回答正确！' : '❌ 回答错误，已加入错题本') + '</div><div class="rich">' + richStr(q.explain || '') + '</div>' : '') +
      '</div>' +
      '<div class="quiz-actions" data-actions="' + esc(q.id) + '"' + (saved ? '' : ' hidden') + '><button type="button" class="btn small" data-act="quiz-retry" data-qid="' + esc(q.id) + '">↻ 重做本题</button></div>' +
    '</div>';
    return html;
  }

  function renderSectionView(secId) {
    var rec = findSection(secId);
    if (!rec) {
      setViewHTML('<div class="container"><div class="panel">' + emptyState('📖', '未找到该小节', '小节 ID：' + secId) +
        '<div style="text-align:center"><a class="btn primary" href="#/dash">返回仪表盘</a></div></div></div>');
      return;
    }
    var sec = rec.sec, ch = rec.ch;
    var all = flattenSections();
    var prev = rec.index > 0 ? all[rec.index - 1] : null;
    var next = rec.index < all.length - 1 ? all[rec.index + 1] : null;
    var mastered = isMastered(sec.id);
    var note = state.notes[sec.id];
    var noteText = note && typeof note.text === 'string' ? note.text : '';
    var steps = Array.isArray(sec.steps) ? sec.steps : [];
    var problems = Array.isArray(sec.problems) ? sec.problems : [];
    var quizzes = Array.isArray(sec.quiz) ? sec.quiz : [];
    var floor = Array.isArray(ch.floorChecklist) ? ch.floorChecklist : [];

    var toc = '<div class="toc">' + tocHTML(sec.id, ch.id) + '</div>';

    var content = '<div class="breadcrumb"><a href="#/dash">仪表盘</a><span class="sep">/</span>' +
      '<a href="#/ch/' + esc(ch.id) + '">' + esc((ch.num || '') + ' ' + (ch.title || '')) + '</a><span class="sep">/</span>' +
      '<span class="cur">' + esc((sec.code || '') + ' ' + (sec.title || '')) + '</span></div>';

    /* 小节标题 + 操作 */
    content += '<div class="sec-head" id="sec-' + esc(sec.id) + '">' +
      '<h1 class="sec-title"><span class="sec-code-lg">' + esc(sec.code || '') + '</span>' + esc(sec.title || '') + '</h1>' +
      '<div class="sec-meta-row">' + tagBadge(sec.tag) +
        (sec.scoreHint ? '<span class="badge score-badge">' + esc(sec.scoreHint) + '</span>' : '') +
        '<span class="badge count-badge">📍 ' + esc((ch.num || '') + ' ' + (ch.title || '')) + '</span>' +
        '<span id="secMasteredBadge">' + (mastered ? '<span class="badge mastered-badge">✅ 已掌握</span>' : '') + '</span>' +
      '</div>' +
      '<div class="sec-actions">' +
        (sec.labId ? '<a class="btn soft lab-btn" href="#/lab/' + esc(sec.labId) + '">🧪 去实验室亲手操作：' + esc(labName(sec.labId)) + ' →</a>' : '') +
        '<button type="button" class="btn ' + (mastered ? 'success' : 'primary') + '" data-act="toggle-mastery" data-sec="' + esc(sec.id) + '" aria-pressed="' + mastered + '">' +
          (mastered ? '✓ 已掌握本节（点击取消）' : '✓ 标记本节已掌握') + '</button>' +
        '<a class="btn small" href="#/ch/' + esc(ch.id) + '">本章考情总览</a>' +
      '</div>' +
    '</div>';

    if (state.settings.sprint && sec.tag !== 'hot') {
      content += '<div class="sprint-banner">⚡ 当前处于冲刺模式：本节属于「' + (TAG_TEXT[sec.tag] || '常考') + '」内容，时间紧可优先跳过，直接冲必考小节。</div>';
    }

    /* 章节考情底线卡 */
    content += '<section class="panel exam-strip">' +
      '<div class="exam-strip-grid">' +
        '<span class="exam-chip">📊 本章六卷均分 <b>' + esc(String(ch.avgScore == null ? '—' : ch.avgScore)) + ' 分</b></span>' +
        '<span class="exam-chip">📏 分值区间 <b>' + esc(ch.scoreRange || '—') + '</b></span>' +
        '<span class="exam-chip hot">🔥 考频 <b>' + (ch.priority === 'hot' ? '★★★ 必考' : '★★ 常考') + '</b></span>' +
        (floor.length ? '<span class="exam-chip">🛡️ 保分底线 <b>' + floor.length + ' 条</b></span>' : '') +
      '</div>' +
      (ch.examSummary ? '<div class="rich" style="margin-top:7px;font-size:12.8px">' + richStr(ch.examSummary) + '</div>' : '') +
      (floor.length ? '<div class="floor-list">' + floor.map(function (f) {
        var txt = typeof f === 'string' ? f : (f && f.text) || '';
        var must = (f && f.must) || typeof f === 'string';
        return '<div class="floor-item' + (must ? ' must' : '') + '"><span class="must-dot"></span><span class="rich" style="display:inline">' + inlineRich(txt) + '</span></div>';
      }).join('') + '</div>' : '') +
    '</section>';

    /* 直觉卡 */
    content += '<details class="fold intuition-card"><summary>💡 大白话直觉卡：30 秒看懂本章在干嘛</summary><div class="fold-body rich">' +
      (ch.intuitionHtml || '<p class="muted">本章直觉卡尚未加载。</p>') + '</div></details>';

    /* 触发题眼 */
    if (sec.trigger) {
      content += '<div class="trigger-bar"><span class="trigger-label">🎯 触发题眼</span><div class="rich">' + richStr(sec.trigger) + '</div></div>';
    }

    /* SOP 步进卡 */
    if (steps.length) {
      content += '<section class="panel sop-card"><div class="sop-head"><h2>🧭 保姆级 SOP 步进卡</h2>' +
        '<button type="button" class="btn small" data-act="toggle-steps">全部收起</button></div><ol class="sop-track">';
      steps.forEach(function (st, idx) {
        content += '<li class="sop-item"><span class="sop-num">' + (idx + 1) + '</span>' +
          '<details class="sop-step" open><summary>' + inlineRich(st.title || ('第 ' + (idx + 1) + ' 步')) + '</summary>' +
          '<div class="step-body rich">' + richStr(st.body || '') + '</div></details></li>';
      });
      content += '</ol></section>';
    }

    /* 极简手算示范 */
    if (sec.demo && (sec.demo.body || sec.demo.title)) {
      content += '<section class="panel demo-card"><h3>✏️ ' + esc(sec.demo.title || '极简手算示范') + '</h3>' +
        '<div class="rich">' + richStr(sec.demo.body || '') + '</div></section>';
    }

    /* 本校母题精讲 */
    if (problems.length) {
      content += '<div class="panel-title" style="font-size:18px;margin:20px 4px 11px">📌 本校母题精讲 <span class="sub">先自测，再展开踩分全解</span></div>';
      problems.forEach(function (p) {
        content += '<article class="panel prob-card" id="prob-' + esc(p.id) + '" data-pid="' + esc(p.id) + '">' +
          '<div class="prob-head"><div class="prob-title">' + inlineRich(p.title || '母题') + '</div>' +
            (p.source ? '<div class="prob-source">📎 ' + esc(p.source) + '</div>' : '') + '</div>' +
          '<div class="prob-question rich">' + richStr(p.question || '') + '</div>' +
          (p.eye ? '<div class="prob-eye"><span class="eye-label">👁 题眼提示</span><div class="rich">' + richStr(p.eye) + '</div></div>' : '') +
          '<div class="prob-actions">' +
            '<button type="button" class="btn primary" data-act="toggle-solution" data-pid="' + esc(p.id) + '" aria-expanded="false">显示踩分全解 →</button>' +
            '<span class="self-hint">💡 建议：先遮住答案，在草稿纸上独立做完再核对</span>' +
          '</div>' +
          '<div class="prob-solution" hidden>' +
            '<div class="solution-label">✅ 踩分全解（【踩分点】已高亮）</div>' +
            '<div class="rich">' + formatSolution(p.solution || '') + '</div>' +
            (p.checkTip ? '<details class="check-tip"><summary>⏱ 10 秒考场验算小技巧</summary><div class="rich">' + richStr(p.checkTip) + '</div></details>' : '') +
          '</div>' +
        '</article>';
      });
    }

    /* 随堂自测 */
    if (quizzes.length) {
      content += '<section class="panel quiz-card" id="quizSection"><div class="panel-title">📝 随堂交互自测 <span class="sub">即时判分 · 答错自动写入错题队列</span></div>' +
        quizzes.map(function (q) { return renderQuizItemHTML(q, sec); }).join('') + '</section>';
    }

    /* 个人折叠笔记 */
    content += '<details class="fold notes-card"><summary>📝 我的本节笔记 <span class="note-state" id="noteState">' +
      (noteText ? '已有笔记 · 已同步保存' : '仅存本机浏览器 · 自动保存 · 可云同步') + '</span></summary>' +
      '<div class="fold-body"><textarea class="note-textarea" id="noteInput" data-sec="' + esc(sec.id) + '" rows="5" placeholder="记录你的易错点、自己的口诀或还没想明白的地方…（输入后自动保存）" aria-label="本节个人笔记">' + esc(noteText) + '</textarea>' +
      '<div class="op-hint" style="margin-top:6px;font-size:11.5px">笔记保存在 localStorage 的 linalg.handbook.v1.notes 中，配置云同步后可在手机与电脑间同步。</div></div></details>';

    /* 上一节 / 下一节 */
    content += '<div class="pager">' +
      (prev ? '<a class="pager-link" href="#/sec/' + esc(prev.sec.id) + '"><span class="pager-label">← 上一节</span><span class="pager-title">' + esc((prev.sec.code || '') + ' ' + (prev.sec.title || '')) + '</span></a>'
        : '<a class="pager-link" href="#/ch/' + esc(ch.id) + '"><span class="pager-label">← 返回</span><span class="pager-title">' + esc((ch.num || '') + ' ' + (ch.title || '')) + ' 章首</span></a>') +
      (next ? '<a class="pager-link next" href="#/sec/' + esc(next.sec.id) + '"><span class="pager-label">下一节 →</span><span class="pager-title">' + esc((next.sec.code || '') + ' ' + (next.sec.title || '')) + '</span></a>'
        : '<a class="pager-link next" href="#/ch/' + esc(ch.id) + '"><span class="pager-label">本章结束 →</span><span class="pager-title">返回本章考情总览</span></a>') +
    '</div>';

    content += pitfallsHTML(ch) + cheatCardHTML(ch);

    setViewHTML('<div class="layout"><aside class="sidebar" id="sidebar" aria-label="章节目录">' + toc + '</aside><div class="content">' + content + '</div></div>');
  }

  function refreshMasteryUI(secId) {
    var mastered = isMastered(secId);
    var btn = viewEl.querySelector('[data-act="toggle-mastery"][data-sec="' + secId + '"]');
    if (btn) {
      btn.className = 'btn ' + (mastered ? 'success' : 'primary');
      btn.setAttribute('aria-pressed', mastered ? 'true' : 'false');
      btn.textContent = mastered ? '✓ 已掌握本节（点击取消）' : '✓ 标记本节已掌握';
    }
    var badge = $('#secMasteredBadge');
    if (badge) badge.innerHTML = mastered ? '<span class="badge mastered-badge">✅ 已掌握</span>' : '';
    refreshSidebar();
  }
  function handleToggleMastery(secId) {
    if (!secId) return;
    var was = isMastered(secId);
    if (was) delete state.sections[secId];
    else state.sections[secId] = { status: 'mastered', updatedAt: Date.now() };
    saveState();
    refreshMasteryUI(secId);
    toast(was ? '已取消本节掌握状态' : '🎉 已标记本节已掌握！仪表盘保底分已更新', was ? '' : 'ok');
  }

  /* 随堂自测 DOM 交互 */
  function applyQuizChoiceDom(item, q, choice, ok) {
    item.setAttribute('data-answered', '1');
    $$('.quiz-opt', item).forEach(function (b) {
      var i = Number(b.getAttribute('data-idx'));
      b.classList.remove('correct', 'wrong', 'dim');
      b.classList.add('disabled');
      b.disabled = true;
      if (i === choice) b.classList.add(ok ? 'correct' : 'wrong');
      else if (i === q.answer) b.classList.add('correct');
      else b.classList.add('dim');
    });
    var ex = item.querySelector('.quiz-explain');
    if (ex) {
      ex.hidden = false;
      ex.className = 'quiz-explain ' + (ok ? 'ok' : 'bad');
      ex.innerHTML = '<div class="qe-title">' + (ok ? '✅ 回答正确！' : '❌ 回答错误，已加入艾宾浩斯错题本') + '</div><div class="rich">' + richStr(q.explain || '') + '</div>';
      renderMathIn(ex);
    }
    var actions = item.querySelector('.quiz-actions');
    if (actions) actions.hidden = false;
  }
  function resetQuizDom(item) {
    item.setAttribute('data-answered', '0');
    $$('.quiz-opt', item).forEach(function (b) {
      b.classList.remove('correct', 'wrong', 'dim', 'disabled');
      b.disabled = false;
    });
    var ex = item.querySelector('.quiz-explain');
    if (ex) { ex.hidden = true; ex.className = 'quiz-explain hidden'; ex.innerHTML = ''; }
    var actions = item.querySelector('.quiz-actions');
    if (actions) actions.hidden = true;
  }
  function handleQuizOption(btn) {
    var item = btn.closest('.quiz-item');
    if (!item || item.getAttribute('data-answered') === '1') return;
    var qid = btn.getAttribute('data-qid');
    var idx = Number(btn.getAttribute('data-idx'));
    var info = findQuestion(qid);
    if (!info) return;
    var q = info.q;
    var ok = idx === Number(q.answer);
    state.quizLog[qid] = { ok: ok, choice: idx, updatedAt: Date.now() };
    if (!ok) addWrong(qid);
    saveState();
    applyQuizChoiceDom(item, q, idx, ok);
    if (!ok) toast('❌ 已记入艾宾浩斯错题本，记得回来复习 📕', 'warn');
    else toast('✅ 回答正确！', 'ok');
  }
  function handleQuizRetry(btn) {
    var qid = btn.getAttribute('data-qid');
    var item = btn.closest('.quiz-item');
    if (!item) return;
    delete state.quizLog[qid];
    saveState();
    resetQuizDom(item);
  }

  /* ============================================================
     14. 实验室视图 #/lab 与 #/lab/:labId
     ============================================================ */
  function renderLabView(labId) {
    var labs = global.LINALG_LABS;
    if (!labs || !Array.isArray(labs.list) || typeof labs.mount !== 'function') {
      setViewHTML('<div class="container"><div class="panel">' + emptyState('🧪', '实验室脚本尚未加载', '请确认 assets/labs.js 已正确加载。') + '</div></div>');
      return;
    }
    var list = labs.list;
    var id = labId || lastLab || 'rref';
    var valid = list.some(function (l) { return l.id === id; });
    if (!valid) id = 'rref';
    lastLab = id;
    var tabs = list.map(function (l) {
      var active = l.id === id;
      return '<a class="lab-tab' + (active ? ' active' : '') + '" href="#/lab/' + esc(l.id) + '" role="tab" aria-selected="' + active + '">' +
        '<span class="lab-ico" aria-hidden="true">' + (l.icon || '🧪') + '</span>' +
        '<span class="lab-tab-body"><span class="lab-tab-name">' + esc(l.name || l.id) + '</span>' +
        '<span class="lab-tab-desc">' + esc(l.desc || '') + '</span>' +
        (l.tag ? '<span class="lab-tab-tag">' + esc(l.tag) + '</span>' : '') + '</span></a>';
    }).join('');
    setViewHTML('<div class="container">' +
      '<div class="lab-hero"><h1>🧪 交互可视化实验室</h1><p>四个可以动手拖、点、算的数学实验室：把纸上的 SOP 变成肌肉记忆。全部计算在浏览器本地实时完成，精确有理数无浮点误差，离线可用。</p></div>' +
      '<div class="lab-tabs" role="tablist" aria-label="选择实验室">' + tabs + '</div>' +
      '<div id="labMount"></div>' +
    '</div>');
    var mountEl = $('#labMount');
    if (mountEl) {
      try {
        var cleanup = labs.mount(id, mountEl, global.renderMathIn);
        viewEl._labCleanup = (typeof cleanup === 'function') ? cleanup : (mountEl._labCleanup || null);
      } catch (e) {
        mountEl.innerHTML = '<div class="panel">' + emptyState('⚠️', '实验室加载出错', String(e && e.message || e)) + '</div>';
      }
    }
  }

  /* ============================================================
     15. 真题演练 & 艾宾浩斯错题本 #/exam
     ============================================================ */
  function rubricWeights(q) {
    var rubric = Array.isArray(q.rubric) ? q.rubric : [];
    var total = Number(q.points) || rubric.length || 0;
    var weights = [], sumExplicit = 0, unmarked = 0;
    rubric.forEach(function (r) {
      var s = String(r || '').trim();
      var ms = s.match(/[（(]\s*(\d+(?:\.\d+)?)\s*分\s*[）)]\s*$/g);
      if (ms && ms.length) {
        var mm = ms[ms.length - 1].match(/(\d+(?:\.\d+)?)/);
        var w = mm ? Number(mm[1]) : 0;
        weights.push(w); sumExplicit += w;
      } else { weights.push(null); unmarked++; }
    });
    var remain = Math.max(0, total - sumExplicit);
    if (unmarked) {
      var each = Math.round((remain / unmarked) * 100) / 100;
      for (var i = 0; i < weights.length; i++) if (weights[i] == null) weights[i] = each;
    }
    return weights.map(function (w) { return w == null ? 0 : Math.round(w * 100) / 100; });
  }

  function letterAt(i) { return String.fromCharCode(65 + i); }

  function examObjectiveCardHTML(q) {
    var ch = findChapter(q.chapterId);
    var saved = state.quizLog['ex:' + q.id];
    var opts = Array.isArray(q.options) ? q.options : [];
    var ok = saved ? !!saved.ok : false;
    var html = '<article class="panel exam-card' + (saved ? (ok ? ' correct-card' : ' wrong-card') : '') + '" data-qid="' + esc(q.id) + '" data-paper="' + esc(q.paper || '') + '" data-answered="' + (saved ? '1' : '0') + '">' +
      '<div class="exam-top"><span class="exam-paper">' + esc(q.paper || '本校真题') + '</span>' +
        (ch ? '<span class="tag-badge tag-' + esc(ch.priority === 'hot' ? 'hot' : 'mid') + '">' + esc((ch.num || '') + ' ' + (ch.title || '')) + '</span>' : '') +
        tagBadge(q.tag) +
        '<span class="exam-points">' + esc(String(q.points || 0)) + ' 分 · ' + (q.kind === 'judge' ? '判断题' : '单选题') + '</span></div>' +
      (q.source ? '<div class="exam-source" style="margin:-3px 0 7px">📎 ' + esc(q.source) + '</div>' : '') +
      '<div class="exam-stem rich">' + richStr(q.stem || '') + '</div>' +
      '<div class="exam-options">';
    opts.forEach(function (opt, i) {
      var cls = ['exam-opt'];
      if (saved) {
        cls.push('disabled');
        if (i === saved.choice) cls.push(saved.ok ? 'correct' : 'wrong');
        else if (i === Number(q.answer)) cls.push('correct');
        else cls.push('dim');
      }
      html += '<button type="button" class="' + cls.join(' ') + '" data-act="exam-option" data-qid="' + esc(q.id) + '" data-idx="' + i + '"' + (saved ? ' disabled' : '') + '>' +
        '<span class="opt-letter">' + letterAt(i) + '</span><span class="opt-body rich">' + inlineRich(opt) + '</span></button>';
    });
    html += '</div>' +
      '<div class="quiz-explain exam-explain' + (saved ? (ok ? ' ok' : ' bad') : '') + '"' + (saved ? '' : ' hidden') + '>' +
        (saved ? '<div class="qe-title">' + (ok ? '✅ 回答正确！' : '❌ 回答错误，已自动记入错题本') + '</div><div class="rich">' + richStr(q.explain || '') + '</div>' : '') +
      '</div>' +
      '<div class="exam-result-row"' + (saved ? '' : ' hidden') + '>' +
        (saved ? '<span class="result-pill ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✅ 答对 +' + esc(String(q.points || 0)) + ' 分' : '❌ 答错 · 已入错题本') + '</span>' : '') +
        '<button type="button" class="btn small" data-act="exam-retry" data-qid="' + esc(q.id) + '">↻ 重做本题</button>' +
        '<span class="muted" style="font-size:11.5px">客观题即时判分</span>' +
      '</div>' +
    '</article>';
    return html;
  }

  function examCalcCardHTML(q) {
    var ch = findChapter(q.chapterId);
    var rubric = Array.isArray(q.rubric) && q.rubric.length ? q.rubric : null;
    var weights = rubricWeights(q);
    var selfLog = state.quizLog['self:' + q.id];
    var checked = (selfLog && Array.isArray(selfLog.checked)) ? selfLog.checked : [];
    var score = selfLog ? (Number(selfLog.score) || 0) : 0;
    var isOpen = !!openRubrics[q.id];
    var html = '<article class="panel exam-card calc-card" data-qid="' + esc(q.id) + '" data-paper="' + esc(q.paper || '') + '">' +
      '<div class="exam-top"><span class="exam-paper">' + esc(q.paper || '本校真题') + '</span>' +
        (ch ? '<span class="tag-badge tag-' + esc(ch.priority === 'hot' ? 'hot' : 'mid') + '">' + esc((ch.num || '') + ' ' + (ch.title || '')) + '</span>' : '') +
        tagBadge(q.tag) +
        '<span class="exam-points">' + esc(String(q.points || 0)) + ' 分 · 计算 / 证明大题</span></div>' +
      (q.source ? '<div class="exam-source" style="margin:-3px 0 7px">📎 ' + esc(q.source) + '</div>' : '') +
      '<div class="exam-stem rich">' + richStr(q.stem || '') + '</div>';
    if (rubric) {
      html += '<div class="calc-box">' +
        '<div class="lab-row">' +
          '<button type="button" class="btn primary small" data-act="calc-toggle" data-qid="' + esc(q.id) + '" aria-expanded="' + isOpen + '">' + (isOpen ? '收起踩分点自评 ↑' : '✍️ 展开踩分点逐项自评') + '</button>' +
          '<span class="badge score-badge">自评得分：<b class="rubric-score">' + fmtScore(score) + '</b> / ' + esc(String(q.points || 0)) + ' 分</span>' +
          '<span class="muted calc-saved" style="font-size:11.5px">' + (selfLog ? '已保存到成绩记录' : '逐项勾选即自动保存') + '</span>' +
        '</div>' +
        '<div class="rubric-panel"' + (isOpen ? '' : ' hidden') + '>' +
          '<div class="rubric-title">对照官方踩分点自评：做到哪一步就勾哪一项（满分 ' + esc(String(q.points || 0)) + ' 分）</div>' +
          '<div class="rubric-list">' + rubric.map(function (r, i) {
            var isChecked = checked.indexOf(i) >= 0;
            return '<label class="rubric-item' + (isChecked ? ' checked' : '') + '">' +
              '<input type="checkbox" data-act="rubric-check" data-qid="' + esc(q.id) + '" data-idx="' + i + '"' + (isChecked ? ' checked' : '') + '>' +
              '<span class="rb-text rich">' + inlineRich(r) + '</span>' +
              '<span class="rubric-pts">' + fmtScore(weights[i]) + ' 分</span></label>';
          }).join('') + '</div>' +
          '<div class="rubric-foot"><span>自评得分：</span><span class="rubric-score">' + fmtScore(score) + '</span><span>/ ' + esc(String(q.points || 0)) + ' 分</span>' +
            '<span class="muted">（勾选后自动写入 exam 成绩记录，可在本页顶部查看本卷已记录总分）</span></div>' +
        '</div>' +
      '</div>';
    }
    html += '<details class="ref-solution"><summary>📖 展开参考解析 / 踩分步骤（建议先独立做完再核对）</summary>' +
      '<div class="rich">' + formatSolution(q.explain || '暂无参考解析') + '</div></details>';
    html += '</article>';
    return html;
  }

  function renderExamPracticeHTML() {
    var bank = getExamBank();
    var chapters = getChapters();
    var sprint = !!state.settings.sprint;
    var papers = getPapers();
    var filtered = bank.filter(function (q) {
      if (sprint && q.tag !== 'hot') return false;
      if (examView.ch !== 'all' && q.chapterId !== examView.ch) return false;
      if (examView.kind !== 'all' && q.kind !== examView.kind) return false;
      if (examView.paper !== 'all' && q.paper !== examView.paper) return false;
      return true;
    });
    var totalPoints = filtered.reduce(function (a, q) { return a + (Number(q.points) || 0); }, 0);
    var answeredObj = 0;
    filtered.forEach(function (q) { if (q.kind !== 'calc' && state.quizLog['ex:' + q.id]) answeredObj++; });
    var html = '';
    if (sprint) html += '<div class="sprint-banner">⚡ 冲刺模式：仅显示必考（hot）真题；关闭冲刺模式可查看全部题目。</div>';
    if (!bank.length) {
      return html + '<div class="panel">' + emptyState('📝', '真题题库尚未加载', '请确认 data/exam_cheat.js 已正确加载（examBank）。') + '</div>';
    }
    html += '<div class="panel filter-bar">' +
      '<label class="lab-field"><span>按章节筛选</span><select id="examFilterCh" aria-label="按章节筛选">' +
        '<option value="all"' + (examView.ch === 'all' ? ' selected' : '') + '>全部章节</option>' +
        chapters.map(function (ch) {
          var cnt = bank.filter(function (q) { return q.chapterId === ch.id; }).length;
          return '<option value="' + esc(ch.id) + '"' + (examView.ch === ch.id ? ' selected' : '') + '>' + esc((ch.num || '') + ' ' + (ch.title || '')) + '（' + cnt + '）</option>';
        }).join('') +
      '</select></label>' +
      '<label class="lab-field"><span>按题型筛选</span><select id="examFilterKind" aria-label="按题型筛选">' +
        '<option value="all"' + (examView.kind === 'all' ? ' selected' : '') + '>全部题型</option>' +
        '<option value="single"' + (examView.kind === 'single' ? ' selected' : '') + '>单选题</option>' +
        '<option value="judge"' + (examView.kind === 'judge' ? ' selected' : '') + '>判断题</option>' +
        '<option value="calc"' + (examView.kind === 'calc' ? ' selected' : '') + '>计算 / 证明大题</option>' +
      '</select></label>' +
      '<label class="lab-field"><span>按试卷筛选</span><select id="examFilterPaper" aria-label="按试卷筛选">' +
        '<option value="all"' + (examView.paper === 'all' ? ' selected' : '') + '>全部试卷</option>' +
        papers.map(function (p) { return '<option value="' + esc(p) + '"' + (examView.paper === p ? ' selected' : '') + '>' + esc(p) + '</option>'; }).join('') +
      '</select></label>' +
      '<div class="filter-summary">当前显示 <b>' + filtered.length + '</b> / ' + bank.length + ' 题 · 共 <b>' + totalPoints + '</b> 分 · 已答客观题 <b>' + answeredObj + '</b> 题</div>' +
    '</div>';

    /* 已记录的模拟成绩 */
    var recKeys = Object.keys(state.exam || {});
    if (recKeys.length) {
      var keyToPaper = {};
      var pk = buildPaperKeys();
      Object.keys(pk).forEach(function (p) { keyToPaper[pk[p]] = p; });
      html += '<div class="panel" style="padding:12px 15px"><div class="lab-row"><b style="font-size:12.5px;color:var(--ink2)">🏆 已记录的本卷/模拟成绩：</b>' +
        recKeys.map(function (k) {
          var rec = state.exam[k];
          var label = keyToPaper[k] || k;
          return '<span class="badge count-badge" data-exam-paper="' + esc(label) + '">' + esc(label) + '：<span class="rec-text">' + fmtScore(rec.score) + ' / ' + fmtScore(rec.total) + ' 分</span></span>';
        }).join('') + '</div></div>';
    }

    if (!filtered.length) {
      html += '<div class="panel">' + emptyState('🔍', '当前筛选条件下没有题目', '试试把章节 / 题型 / 试卷筛选放宽为「全部」。') + '</div>';
      return html;
    }
    html += '<div class="exam-list">' + filtered.map(function (q) {
      return q.kind === 'calc' ? examCalcCardHTML(q) : examObjectiveCardHTML(q);
    }).join('') + '</div>';
    return html;
  }

  function wrongBookHTML() {
    var now = Date.now();
    var keys = Object.keys(state.wrong || {});
    var entries = [];
    keys.forEach(function (id) {
      var info = findQuestion(id);
      var w = state.wrong[id];
      if (!info || !w) return;
      entries.push({ id: id, w: w, info: info, due: (Number(w.nextAt) || 0) <= now });
    });
    entries.sort(function (a, b) {
      if (a.due !== b.due) return a.due ? -1 : 1;
      return (Number(a.w.nextAt) || 0) - (Number(b.w.nextAt) || 0);
    });
    var dueCount = entries.filter(function (e) { return e.due; }).length;
    var scheduled = entries.length - dueCount;
    var html = '<div class="wrong-stats">' +
      '<div class="wrong-stat"><div class="ws-num due">' + dueCount + '</div><div class="ws-label">已到期 · 立即复习</div></div>' +
      '<div class="wrong-stat"><div class="ws-num">' + scheduled + '</div><div class="ws-label">未到期 · 按计划复习</div></div>' +
      '<div class="wrong-stat"><div class="ws-num ok">' + entries.length + '</div><div class="ws-label">错题本总题数</div></div>' +
      '<div class="wrong-stat"><div class="ws-num" style="font-size:13px;line-height:1.9;color:var(--ink2)">1 → 2 → 4 → 7 天</div><div class="ws-label">答对复习间隔升级；连续答对 4 轮自动移出</div></div>' +
    '</div>';
    if (!entries.length) {
      html += '<div class="panel">' + emptyState('🎉', '错题本空空如也', '去「真题演练」做几道题吧；答错的客观题与随堂自测会自动按艾宾浩斯间隔安排复习。') +
        '<div style="text-align:center"><button type="button" class="btn primary" data-act="exam-tab" data-tab="practice">去刷真题 →</button></div></div>';
      return html;
    }
    html += entries.map(function (e) {
      var w = e.w, q = e.info.q, id = e.id;
      var level = Math.max(0, Math.min(3, Number(w.level) || 0));
      var pips = '';
      for (var i = 0; i < 4; i++) pips += '<i class="' + (i < (Number(w.level) || 0) ? 'on' : '') + '"></i>';
      var opts = Array.isArray(q.options) ? q.options : [];
      var card = '<article class="panel wrong-card ' + (e.due ? 'due' : 'scheduled') + '" data-wrong-id="' + esc(id) + '">' +
        '<div class="wrong-meta">' +
          '<span class="wm-pill ' + (e.due ? 'due' : 'sched') + '">' + (e.due ? '🔔 已到期 · 立即复习' : '🕒 下次复习：' + fmtDay(w.nextAt)) + '</span>' +
          '<span class="wm-pill count">累计答错 ' + esc(String(w.count || 1)) + ' 次</span>' +
          '<span>来源：' + esc(e.info.kind === 'quiz' ? '随堂自测' : '本校真题') + ' · ' + esc(e.info.source || '') + '</span>' +
          '<span>复习等级 <span class="level-pips" aria-label="复习等级 ' + (Number(w.level) || 0) + ' / 4">' + pips + '</span></span>' +
        '</div>' +
        '<div class="exam-stem rich">' + richStr(q.stem || '') + '</div>';
      if (opts.length) {
        card += '<div class="exam-options">' + opts.map(function (opt, i) {
          return '<button type="button" class="exam-opt" data-act="wrong-option" data-qid="' + esc(id) + '" data-idx="' + i + '">' +
            '<span class="opt-letter">' + letterAt(i) + '</span><span class="opt-body rich">' + inlineRich(opt) + '</span></button>';
        }).join('') + '</div>' +
          '<div class="op-hint" style="margin-top:7px;font-size:11.5px">点击正确选项即视为复习通过 → 目标间隔升级为 ' +
            (Number(w.level) >= 3 ? '「毕业移出错题本 🎉」' : INTERVALS[Math.min(INTERVALS.length - 1, (Number(w.level) || 0) + 1)] + ' 天') + '；再答错则重置为 1 天后。</div>';
      }
      card += '<div class="wrong-actions">' +
        '<details class="ref-solution" style="margin-top:0;flex:1 1 260px"><summary>📖 查看答案解析</summary>' +
          '<div class="rich"><p style="margin:0 0 8px"><b>正确答案：' + esc(q.kind === 'judge' || q.kind === 'single' ? ('ABCDEFGH'.charAt(Number(q.answer) || 0)) : '见解析') + '</b></p>' +
          richStr(q.explain || '暂无解析') + '</div></details>' +
        '<button type="button" class="btn small danger" data-act="wrong-remove" data-qid="' + esc(id) + '">移出错题本</button>' +
      '</div>' +
      '</article>';
      return card;
    }).join('');
    return html;
  }

  function renderExamView(params, isRerender) {
    params = params || {};
    if (!isRerender) {
      if (params.tab === 'wrong' || params.tab === 'practice') examView.tab = params.tab;
      if (params.ch) { examView.ch = params.ch; examView.tab = 'practice'; }
      if (params.paper) { examView.paper = params.paper; examView.tab = 'practice'; }
      if (!params.tab && !params.ch && !params.paper) examView = { tab: 'practice', ch: 'all', kind: 'all', paper: 'all' };
    }
    var bank = getExamBank();
    var wrongTotal = Object.keys(state.wrong || {}).length;
    var now = Date.now();
    var dueCount = 0;
    Object.keys(state.wrong || {}).forEach(function (k) { var w = state.wrong[k]; if (w && (Number(w.nextAt) || 0) <= now) dueCount++; });
    var html = '<div class="container">' +
      '<div class="page-head"><div><h1>📝 本校真题演练 &amp; 艾宾浩斯错题本</h1>' +
        '<p>6 套本校期末真题 + 精选作业演练：客观题即时判分并自动收录错题；计算 / 证明大题按官方踩分点逐项自评，自评成绩自动写入本卷模拟成绩记录（exam）。</p></div>' +
        '<div class="page-head-actions"><a class="btn small" href="#/cheat">⚡ 先看速查表</a></div></div>' +
      '<div class="tabs-bar" role="tablist">' +
        '<button type="button" class="tab-btn' + (examView.tab === 'practice' ? ' active' : '') + '" data-act="exam-tab" data-tab="practice" role="tab" aria-selected="' + (examView.tab === 'practice') + '">📋 真题演练' + (bank.length ? ' <span class="cnt">' + bank.length + '</span>' : '') + '</button>' +
        '<button type="button" class="tab-btn' + (examView.tab === 'wrong' ? ' active' : '') + '" data-act="exam-tab" data-tab="wrong" role="tab" aria-selected="' + (examView.tab === 'wrong') + '">📕 艾宾浩斯错题本 <span class="cnt">' + wrongTotal + '</span>' + (dueCount ? ' <span class="badge score-badge" style="font-size:10px;padding:0 5px">' + dueCount + ' 到期</span>' : '') + '</button>' +
      '</div>' +
      (examView.tab === 'wrong' ? wrongBookHTML() : renderExamPracticeHTML()) +
    '</div>';
    setViewHTML(html);
  }

  function applyExamChoiceDom(card, q, choice, ok) {
    card.setAttribute('data-answered', '1');
    card.classList.remove('correct-card', 'wrong-card');
    card.classList.add(ok ? 'correct-card' : 'wrong-card');
    $$('.exam-opt', card).forEach(function (b) {
      var i = Number(b.getAttribute('data-idx'));
      b.classList.remove('correct', 'wrong', 'dim');
      b.classList.add('disabled');
      b.disabled = true;
      if (i === choice) b.classList.add(ok ? 'correct' : 'wrong');
      else if (i === Number(q.answer)) b.classList.add('correct');
      else b.classList.add('dim');
    });
    var ex = card.querySelector('.exam-explain');
    if (ex) {
      ex.hidden = false;
      ex.className = 'quiz-explain exam-explain ' + (ok ? 'ok' : 'bad');
      ex.innerHTML = '<div class="qe-title">' + (ok ? '✅ 回答正确！' : '❌ 回答错误，已自动记入错题本') + '</div><div class="rich">' + richStr(q.explain || '') + '</div>';
      renderMathIn(ex);
    }
    var rr = card.querySelector('.exam-result-row');
    if (rr) {
      rr.hidden = false;
      rr.innerHTML = '<span class="result-pill ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✅ 答对 +' + esc(String(q.points || 0)) + ' 分' : '❌ 答错 · 已入错题本') + '</span>' +
        '<button type="button" class="btn small" data-act="exam-retry" data-qid="' + esc(q.id) + '">↻ 重做本题</button>' +
        '<span class="muted" style="font-size:11.5px">客观题即时判分</span>';
    }
  }
  function handleExamOption(btn) {
    var card = btn.closest('.exam-card');
    if (!card || card.getAttribute('data-answered') === '1') return;
    var qid = btn.getAttribute('data-qid');
    var idx = Number(btn.getAttribute('data-idx'));
    var q = findExamQ(qid);
    if (!q) return;
    var ok = idx === Number(q.answer);
    state.quizLog['ex:' + qid] = { ok: ok, choice: idx, updatedAt: Date.now() };
    if (!ok) addWrong(qid);
    recomputeExamRecord(q.paper);
    saveState();
    applyExamChoiceDom(card, q, idx, ok);
    updateExamSummaryDOM();
    if (!ok) toast('❌ 答错了，已自动加入艾宾浩斯错题本 📕', 'warn');
    else toast('✅ 回答正确！本卷模拟成绩已更新', 'ok');
  }
  function handleWrongOption(btn) {
    var qid = btn.getAttribute('data-qid');
    var idx = Number(btn.getAttribute('data-idx'));
    var info = findQuestion(qid);
    var w = state.wrong[qid];
    if (!info || !w) return;
    var q = info.q;
    var ok = idx === Number(q.answer);
    var now = Date.now();
    if (ok) {
      var newLevel = (Number(w.level) || 0) + 1;
      if (newLevel >= INTERVALS.length) {
        delete state.wrong[qid];
        saveState();
        toast('🎉 连续答对 4 轮，已从错题本毕业移出！', 'ok');
      } else {
        w.level = newLevel;
        w.intervalDays = INTERVALS[newLevel];
        w.nextAt = now + INTERVALS[newLevel] * DAY;
        w.updatedAt = now;
        saveState();
        toast('✅ 复习通过！等级升至 Lv.' + newLevel + '，下次复习安排在 ' + INTERVALS[newLevel] + ' 天后', 'ok');
      }
    } else {
      w.count = (Number(w.count) || 0) + 1;
      w.level = 0;
      w.intervalDays = INTERVALS[0];
      w.nextAt = now + INTERVALS[0] * DAY;
      w.updatedAt = now;
      saveState();
      toast('❌ 又答错了，已重置为 1 天后复习，先点开解析弄懂它！', 'warn');
    }
    handleRoute({ keepScroll: true });
  }
  function handleWrongRemove(btn) {
    var qid = btn.getAttribute('data-qid');
    if (!qid || !state.wrong[qid]) return;
    delete state.wrong[qid];
    saveState();
    toast('已移出错题本', '');
    handleRoute({ keepScroll: true });
  }
  function handleRubricChange(input) {
    var qid = input.getAttribute('data-qid');
    var q = findExamQ(qid);
    if (!q) return;
    var card = input.closest('.calc-card');
    if (!card) return;
    var panel = input.closest('.rubric-panel');
    var weights = rubricWeights(q);
    var checked = [];
    $$('input[data-act="rubric-check"]', panel).forEach(function (cb) {
      var i = Number(cb.getAttribute('data-idx'));
      var lab = cb.closest('.rubric-item');
      if (cb.checked) { checked.push(i); if (lab) lab.classList.add('checked'); }
      else if (lab) lab.classList.remove('checked');
    });
    checked.sort(function (a, b) { return a - b; });
    var score = 0;
    checked.forEach(function (i) { score += Number(weights[i]) || 0; });
    score = Math.round(score * 100) / 100;
    state.quizLog['self:' + qid] = { score: score, checked: checked, updatedAt: Date.now() };
    recomputeExamRecord(q.paper);
    saveState();
    $$('.rubric-score', card).forEach(function (el) { el.textContent = fmtScore(score); });
    var savedTag = card.querySelector('.calc-saved');
    if (savedTag) savedTag.textContent = '已保存到成绩记录';
    updateExamSummaryDOM();
  }
  function handleCalcToggle(btn) {
    var qid = btn.getAttribute('data-qid');
    var card = btn.closest('.calc-card');
    if (!card) return;
    var panel = card.querySelector('.rubric-panel');
    if (!panel) return;
    var open = panel.hidden;
    panel.hidden = !open;
    openRubrics[qid] = open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? '收起踩分点自评 ↑' : '✍️ 展开踩分点逐项自评';
  }

  /* ============================================================
     15.5 全量题库视图 #/qbank
     ============================================================ */
  var QB_CAT_LABEL = { all: '全部', exam: '期末真题', homework: '12 次作业', practice: '练习题' };
  var QB_TYPE_LABEL = { single: '单选', judge: '判断', fill: '填空', calc: '计算', proof: '证明', other: '其他' };
  var QB_CH_LABEL = { ch00: '第 0 章 速通总览', ch01: '第 1 章 行列式', ch02: '第 2 章 矩阵', ch03: '第 3 章 初等变换与秩', ch04: '第 4 章 方程组与向量组', ch05: '第 5 章 特征值与相似', ch06: '第 6 章 内积与二次型', mixed: '综合' };
  function getQbankGroups() {
    var raw = global.LINALG_QBANK_GROUPS;
    if (!Array.isArray(raw)) return [];
    var out = [];
    raw.forEach(function (g, gi) {
      if (!g || typeof g !== 'object' || !Array.isArray(g.items)) return;
      var items = g.items.filter(function (it) { return it && typeof it === 'object' && it.id && it.stem; });
      if (!items.length) return;
      out.push({
        id: g.id || ('group-' + gi),
        category: g.category || 'exam',
        title: g.title || '未命名题组',
        shortTitle: g.shortTitle || g.title || '',
        source: g.source || '',
        note: g.note || '',
        items: items
      });
    });
    return out;
  }
  function qbankTotalCount(groups) {
    return (groups || getQbankGroups()).reduce(function (n, g) { return n + g.items.length; }, 0);
  }
  function qbankFilteredRows(groups, st) {
    st = st || qbankView;
    var tokens = String(st.q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    var rows = [];
    (groups || getQbankGroups()).forEach(function (g) {
      if (st.cat && st.cat !== 'all' && g.category !== st.cat) return;
      g.items.forEach(function (it) {
        var ch = it.chapter || 'mixed';
        if (st.ch && st.ch !== 'all' && ch !== st.ch) return;
        var tp = it.type || 'other';
        if (st.type && st.type !== 'all' && tp !== st.type) return;
        if (tokens.length) {
          var hay = [g.title, g.shortTitle, g.source, it.no, it.stem, it.answer, it.explain, (it.options || []).join(' ')].join(' ').toLowerCase();
          for (var i = 0; i < tokens.length; i++) if (hay.indexOf(tokens[i]) < 0) return;
        }
        rows.push({ group: g, item: it });
      });
    });
    return rows;
  }
  function qbankMarkOf(qid) {
    var rec = state && state.quizLog ? state.quizLog['qb:' + qid] : null;
    return rec && rec.status ? rec.status : '';
  }
  function qbankItemHTML(g, it, st) {
    var type = it.type || 'other';
    var ch = it.chapter || 'mixed';
    var mk = qbankMarkOf(it.id);
    var revealed = !!st.showAll || !!qbankRevealed[it.id];
    var qid = esc(it.id);
    var html = '<article class="panel qb-item' + (mk === 'know' ? ' marked-know' : (mk === 'unknown' ? ' marked-unknown' : '')) + '" id="qb-' + qid + '">' +
      '<div class="qb-item-head">' +
        '<span class="qb-badge type">' + esc(QB_TYPE_LABEL[type] || type) + '</span>' +
        '<span class="qb-badge ch">' + esc(QB_CH_LABEL[ch] || ch) + '</span>' +
        '<span class="qb-no">' + esc(it.no || '') + '</span>' +
        (Number(it.points) > 0 ? '<span class="qb-points">' + esc(String(it.points)) + ' 分</span>' : '') +
        '<div class="qb-mark" role="group" aria-label="标记本题会不会">' +
          '<span class="qb-mark-label">这题我会：</span>' +
          '<button type="button" class="qb-mark-btn know' + (mk === 'know' ? ' active' : '') + '" data-act="qbank-mark" data-qid="' + qid + '" data-mark="know" aria-pressed="' + (mk === 'know' ? 'true' : 'false') + '">✓ 会</button>' +
          '<button type="button" class="qb-mark-btn unknown' + (mk === 'unknown' ? ' active' : '') + '" data-act="qbank-mark" data-qid="' + qid + '" data-mark="unknown" aria-pressed="' + (mk === 'unknown' ? 'true' : 'false') + '">✗ 不会</button>' +
        '</div>' +
      '</div>' +
      '<div class="qb-stem rich">' + richStr(it.stem || '') + '</div>';
    if (Array.isArray(it.options) && it.options.length) {
      html += '<ul class="qb-opts">' + it.options.map(function (op, i) {
        return '<li><span class="qb-opt-key">' + String.fromCharCode(65 + i) + '.</span><span>' + inlineRich(op || '') + '</span></li>';
      }).join('') + '</ul>';
    }
    html += '<div class="qb-reveal-wrap">' +
      '<button type="button" class="btn small qb-reveal-btn" data-act="qbank-reveal" data-qid="' + qid + '" aria-expanded="' + (revealed ? 'true' : 'false') + '">' + (revealed ? '🙈 隐藏答案与解析' : '👀 查看答案与解析') + '</button>' +
      '<div class="qb-reveal"' + (revealed ? '' : ' hidden') + '>';
    if (it.answer != null && String(it.answer).trim() !== '') {
      html += '<div class="qb-answer"><span class="qb-answer-label">答案</span>' + inlineRich(it.answer) + '</div>';
    }
    html += '<details class="qb-explain" open>' +
      '<summary>📖 解析</summary>' +
      '<div class="qb-explain-body rich">' + richStr(it.explain || '暂无解析') + '</div>' +
    '</details></div></div></article>';
    return html;
  }
  function qbankPagerHTML(page, totalPages, total) {
    if (totalPages <= 1) return '';
    var parts = [];
    function btn(p, label, cls, disabled) {
      parts.push('<button type="button" class="qb-page-btn' + (cls ? ' ' + cls : '') + '" data-act="qbank-page" data-page="' + p + '"' + (disabled ? ' disabled' : '') + '>' + label + '</button>');
    }
    btn(page - 1, '‹ 上一页', '', page <= 1);
    var s = Math.max(1, page - 2), e = Math.min(totalPages, s + 4);
    s = Math.max(1, e - 4);
    for (var i = s; i <= e; i++) btn(i, String(i), i === page ? 'active' : '', false);
    btn(page + 1, '下一页 ›', '', page >= totalPages);
    return '<div class="qb-pager">' + parts.join('') + '<span class="qb-page-info">第 ' + page + ' / ' + totalPages + ' 页 · 共 ' + total + ' 题</span></div>';
  }
  function qbankListHTML(rows, st) {
    if (!rows.length) return '<div class="panel qb-empty"><b>没有找到匹配的题目</b>试试清空关键词，或切换来源 / 章节 / 题型。</div>';
    var size = st.pageSize || 20;
    var totalPages = Math.max(1, Math.ceil(rows.length / size));
    if (st.page > totalPages) st.page = totalPages;
    if (st.page < 1) st.page = 1;
    var start = (st.page - 1) * size;
    var slice = rows.slice(start, start + size);
    var html = '', lastGroup = null;
    slice.forEach(function (row) {
      var g = row.group;
      if (g.id !== lastGroup) {
        html += '<section class="qb-group">' +
          '<h2 class="qb-group-title">' + esc(g.title) + '</h2>' +
          '<span class="qb-group-cat ' + esc(g.category) + '">' + esc(QB_CAT_LABEL[g.category] || g.category) + ' · ' + g.items.length + ' 题</span>' +
          (g.note ? '<div class="qb-group-note">' + esc(g.note) + '</div>' : '') +
        '</section>';
        lastGroup = g.id;
      }
      html += qbankItemHTML(g, row.item, st);
    });
    return html + qbankPagerHTML(st.page, totalPages, rows.length);
  }
  function qbankRefreshList(scrollToBar) {
    var groups = getQbankGroups();
    var rows = qbankFilteredRows(groups, qbankView);
    var box = $('#qbResults');
    if (!box) return;
    box.innerHTML = qbankListHTML(rows, qbankView);
    renderMathIn(box);
    var cnt = $('#qbCount');
    if (cnt) cnt.innerHTML = '当前匹配 <b>' + rows.length + '</b> / ' + qbankTotalCount(groups) + ' 题';
    if (scrollToBar) {
      var bar = $('#qbToolbar');
      if (bar && bar.scrollIntoView) { try { bar.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' }); } catch (e) {} }
    }
  }
  function renderQbankView() {
    var groups = getQbankGroups();
    var total = qbankTotalCount(groups);
    if (!groups.length) {
      setViewHTML('<div class="container"><div class="panel">' + emptyState('📚', '题库数据尚未加载', '请确认 data/qbank_*.js 已正确加载（window.LINALG_QBANK_GROUPS）。') + '</div></div>');
      return;
    }
    var catCounts = { all: total, exam: 0, homework: 0, practice: 0 };
    groups.forEach(function (g) { catCounts[g.category] = (catCounts[g.category] || 0) + g.items.length; });
    var rows = qbankFilteredRows(groups, qbankView);
    var catOrder = ['all', 'exam', 'homework', 'practice'];
    var html = '<div class="qbank-page"><div class="container">' +
      '<section class="panel qb-hero">' +
        '<h1 class="qb-title">📚 线性代数全量题库</h1>' +
        '<p class="qb-sub">把本校期末试卷、12 次作业和配套练习题全部收进一个题库：每题都配<strong>答案 + 详细解析</strong>（默认隐藏，点开再看），还能标记「会 / 不会」记录掌握情况，支持按来源、章节、题型筛选与关键词搜索。</p>' +
        '<div class="qb-chips">' +
          '<span class="qb-chip">📄 共 <b>' + total + '</b> 题</span>' +
          '<span class="qb-chip">📝 期末真题 <b>' + catCounts.exam + '</b> 题</span>' +
          '<span class="qb-chip">📚 12 次作业 <b>' + catCounts.homework + '</b> 题</span>' +
          '<span class="qb-chip">🧮 练习题 <b>' + catCounts.practice + '</b> 题</span>' +
          '<span class="qb-chip">📖 全部含答案与解析</span>' +
        '</div>' +
      '</section>' +
      '<div class="panel qb-toolbar" id="qbToolbar">' +
        '<div class="qb-toolbar-row">' +
          '<div class="qb-search-wrap"><input id="qbSearch" class="qb-search" type="search" placeholder="搜索题干、答案、解析（支持空格多词，如：行列式 4 阶）" aria-label="搜索题库" autocomplete="off" spellcheck="false" value="' + esc(qbankView.q) + '"></div>' +
          '<select id="qbFilterCh" class="qb-select" aria-label="按章节筛选">' +
            '<option value="all"' + (qbankView.ch === 'all' ? ' selected' : '') + '>全部章节</option>' +
            ['ch01', 'ch02', 'ch03', 'ch04', 'ch05', 'ch06', 'mixed'].map(function (id) { return '<option value="' + id + '"' + (qbankView.ch === id ? ' selected' : '') + '>' + esc(QB_CH_LABEL[id]) + '</option>'; }).join('') +
          '</select>' +
          '<select id="qbFilterType" class="qb-select" aria-label="按题型筛选">' +
            '<option value="all"' + (qbankView.type === 'all' ? ' selected' : '') + '>全部题型</option>' +
            ['single', 'judge', 'fill', 'calc', 'proof', 'other'].map(function (id) { return '<option value="' + id + '"' + (qbankView.type === id ? ' selected' : '') + '>' + esc(QB_TYPE_LABEL[id]) + '</option>'; }).join('') +
          '</select>' +
          '<button type="button" class="btn small qb-toggle-all" data-act="qbank-toggle-all">' + (qbankView.showAll ? '🙈 全部隐藏答案' : '👀 全部显示答案') + '</button>' +
        '</div>' +
        '<div class="qb-cats" role="tablist" aria-label="按来源筛选">' +
          catOrder.map(function (cat) {
            return '<button type="button" class="qb-cat-btn' + (qbankView.cat === cat ? ' active' : '') + '" data-act="qbank-cat" data-cat="' + cat + '" role="tab" aria-selected="' + (qbankView.cat === cat) + '">' + esc(QB_CAT_LABEL[cat]) + ' <span class="cnt">' + (catCounts[cat] || 0) + '</span></button>';
          }).join('') +
        '</div>' +
        '<div class="qb-meta-row"><span id="qbCount">当前匹配 <b>' + rows.length + '</b> / ' + total + ' 题</span><span>每页 20 题 · 答案默认隐藏 · 可标记「会 / 不会」· 支持离线搜索</span></div>' +
      '</div>' +
      '<div id="qbResults">' + qbankListHTML(rows, qbankView) + '</div>' +
      '<div class="qb-note">📌 题库说明：期末试卷按原卷题号全量整理；12 次作业按对应教材习题号整理；练习题按原卷题型与题号整理。原卷扫描被裁切或官方答案印错的题目已在解析中注明，未猜补缺失数据。</div>' +
    '</div></div>';
    setViewHTML(html);
  }

  /* ============================================================
     16. 速查表视图 #/cheat
     ============================================================ */
  var cheatFilterBound = false;
  function filterTriggers(query) {
    var box = $('#trigList');
    if (!box) return;
    var tokens = String(query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    var items = $$('.trig-item', box);
    var visible = 0;
    items.forEach(function (it) {
      var hay = (it.getAttribute('data-search') || '').toLowerCase();
      var ok = tokens.every(function (tk) { return hay.indexOf(tk) >= 0; });
      it.hidden = !ok;
      if (ok) visible++;
    });
    var cnt = $('#cheatSearchCount');
    if (cnt) cnt.innerHTML = (tokens.length ? '匹配 <b>' + visible + '</b> / ' : '共 <b>' + items.length + '</b> / ') + items.length + ' 条';
    var empty = $('#trigEmpty');
    if (empty) empty.hidden = visible !== 0;
  }

  function renderCheatView(params) {
    var cs = getCheatSheet();
    if (!cs) {
      setViewHTML('<div class="container"><div class="panel">' + emptyState('⚡', '速查表数据尚未加载', '请确认 data/exam_cheat.js 已正确加载（cheatSheet）。') + '</div></div>');
      return;
    }
    var triggers = Array.isArray(cs.triggers) ? cs.triggers : [];
    var fbc = Array.isArray(cs.formulasByChapter) ? cs.formulasByChapter : [];
    var redlines = Array.isArray(cs.redlines) ? cs.redlines : [];
    var pacing = Array.isArray(cs.pacing) ? cs.pacing : [];
    var selfChecks = Array.isArray(cs.selfChecks) ? cs.selfChecks : [];
    var html = '<div class="cheat-page">' +
      '<div class="page-head"><div><h1>⚡ 考前 2 小时终极速查表</h1>' +
        '<p>20 条「题眼 → 招数」条件反射字典 · 6 章公式浓缩网格 · 8 大考场红线 · 120 分钟节奏规划 · 5 条 10 秒验算秘籍。支持即时关键词过滤与一键打印纯净版。</p></div>' +
        '<div class="page-head-actions no-print"><button type="button" class="btn primary" data-act="print-cheat">🖨️ 一键打印纯净版</button></div></div>';

    /* 题眼字典 */
    html += '<section class="panel"><div class="panel-title">🎯 题眼 → 招数 条件反射字典 <span class="sub" id="cheatSearchCount">共 ' + triggers.length + ' 条</span></div>' +
      '<div class="cheat-search-row no-print"><input type="search" class="cheat-search-input" id="cheatSearch" placeholder="即时过滤：输入题眼关键词，如 4 阶、求逆、极大无关组、正交化、正定…" aria-label="过滤题眼字典" autocomplete="off">' +
      '<span class="cheat-search-count">边打字边筛选，命中题眼立即显示</span></div>' +
      '<div class="trig-list" id="trigList">';
    triggers.forEach(function (t, idx) {
      var target = t.secId ? ('#/sec/' + t.secId) : (t.chapterId ? ('#/ch/' + t.chapterId) : '#/cheat');
      var raw = [t.eye, t.action, t.tag ? (TAG_TEXT[t.tag] || '') : '', stripText(t.action || '')].join(' ');
      html += '<div class="trig-item" id="trig-' + idx + '" data-search="' + esc(raw) + '">' +
        '<div class="trig-eye"><span class="trig-dot"></span><span>' + inlineRich(t.eye || '') + '</span>' + (t.tag ? '<span style="margin-left:2px">' + tagBadge(t.tag) + '</span>' : '') + '</div>' +
        '<div class="trig-action rich">' + richStr(t.action || '') + '</div>' +
        '<a class="trig-go" href="' + esc(target) + '">去学 →</a>' +
      '</div>';
    });
    if (!triggers.length) html += '<div class="trig-empty">题眼字典尚未加载。</div>';
    html += '</div><div class="trig-empty" id="trigEmpty" hidden>没有匹配的题眼，换个关键词试试（如：4 阶、求逆、特征值、正交化）。</div></section>';

    /* 6 章公式浓缩网格 */
    if (fbc.length) {
      html += '<section class="panel"><div class="panel-title">∑ 6 章公式浓缩网格 <span class="sub">考前 10 分钟扫一遍</span></div><div class="cheat-formula-grid">';
      fbc.forEach(function (c, ci) {
        html += '<div class="cheat-ch-card"><div class="cheat-ch-head"><span class="cc-num">' + esc(c.chNum || ('第 ' + (ci + 1) + ' 章')) + '</span><span class="cc-title">' + esc(c.title || '') + '</span></div>';
        (Array.isArray(c.items) ? c.items : []).forEach(function (it, ii) {
          html += '<div class="cheat-formula-item" id="cf-' + ci + '-' + ii + '">' +
            '<div class="cf-k">' + inlineRich(it.k || '') + '</div>' +
            '<div class="cf-v rich">' + richStr(it.v || '') + '</div>' +
            (it.tip ? '<div class="cf-tip">' + inlineRich(it.tip) + '</div>' : '') +
          '</div>';
        });
        html += '</div>';
      });
      html += '</div></section>';
    }

    /* 8 大红线 */
    if (redlines.length) {
      html += '<section class="panel"><div class="panel-title">🚨 考场 8 大致命踩坑红线 <span class="sub">中一条就白丢 5~10 分</span></div><div class="redline-grid">' +
        redlines.map(function (r, idx) {
          return '<div class="redline-card"><span class="redline-num">' + esc(String(r.num || (idx + 1))) + '</span>' +
            '<div class="redline-body"><div class="redline-title">' + inlineRich(r.title || '') + '</div>' +
            '<div class="redline-detail rich">' + richStr(r.detail || '') + '</div></div></div>';
        }).join('') + '</div></section>';
    }

    /* 120 分钟节奏 + 5 条 10 秒验算 */
    html += '<div class="cheat-two-col">';
    html += '<section class="panel"><div class="panel-title">⏱️ 120 分钟考场节奏规划</div>';
    if (pacing.length) {
      html += '<div class="pacing-list">' + pacing.map(function (p) {
        return '<div class="pacing-item"><div class="pacing-time">' + esc(p.time || '') + '</div>' +
          '<div><div class="pacing-task">' + inlineRich(p.task || '') + '</div>' +
          (p.tip ? '<div class="pacing-tip">' + inlineRich(p.tip) + '</div>' : '') + '</div></div>';
      }).join('') + '</div>';
    } else html += '<p class="muted">节奏规划尚未加载。</p>';
    html += '</section>';
    html += '<section class="panel"><div class="panel-title">🔍 5 条 10 秒验算秘籍</div>';
    if (selfChecks.length) {
      html += '<div class="selfcheck-list">' + selfChecks.map(function (s) {
        return '<div class="selfcheck-item"><div class="selfcheck-topic">' + inlineRich(s.topic || '') + '</div>' +
          '<div class="selfcheck-method rich">' + richStr(s.method || '') + '</div></div>';
      }).join('') + '</div>';
    } else html += '<p class="muted">验算秘籍尚未加载。</p>';
    html += '</section></div>';

    html += '</div>';
    setViewHTML(html);
  }

  /* ============================================================
     17. 全局搜索（Ctrl+K）
     ============================================================ */
  function addIndex(list, type, icon, title, sub, target, hay) {
    if (!title) return;
    var cleanTitle = stripText(title) || String(title);
    var cleanSub = sub == null ? '' : String(sub);
    var rawHay = String(hay || '') + ' ' + cleanTitle + ' ' + cleanSub;
    list.push({
      type: type, icon: icon, title: cleanTitle, sub: cleanSub, target: target,
      titleLower: cleanTitle.toLowerCase(),
      hayLower: (rawHay + ' ' + stripText(rawHay)).toLowerCase()
    });
  }
  function buildSearchIndex() {
    var idx = [];
    var chapters = getChapters();
    chapters.forEach(function (ch) {
      addIndex(idx, '章节', '📚', (ch.num || '') + ' ' + (ch.title || ''), ch.tagline || stripText(ch.examSummary || ''), '#/ch/' + ch.id,
        [ch.num, ch.title, ch.tagline, ch.examSummary].join(' '));
      (Array.isArray(ch.sections) ? ch.sections : []).forEach(function (sec) {
        if (!sec || !sec.id) return;
        var sopText = (Array.isArray(sec.steps) ? sec.steps : []).map(function (s) { return (s.title || '') + ' ' + (s.body || ''); }).join(' ');
        addIndex(idx, '小节', '📖', (sec.code ? sec.code + ' ' : '') + (sec.title || ''), stripText(sec.trigger || sopText).slice(0, 130), '#/sec/' + sec.id,
          [sec.code, sec.title, sec.trigger, sopText, sec.demo && sec.demo.body, sec.scoreHint].join(' '));
        (Array.isArray(sec.steps) ? sec.steps : []).forEach(function (st) {
          addIndex(idx, 'SOP', '🧭', (sec.code || '') + ' ' + (st.title || 'SOP 步骤'), stripText(st.body || '').slice(0, 130), '#/sec/' + sec.id + '?focus=sec-' + sec.id,
            [sec.title, st.title, st.body].join(' '));
        });
        (Array.isArray(sec.problems) ? sec.problems : []).forEach(function (p) {
          addIndex(idx, '母题', '📌', p.title || '本校母题', stripText(p.source || '') + ' · ' + stripText(p.question || '').slice(0, 70), '#/sec/' + sec.id + '?focus=prob-' + p.id,
            [p.title, p.source, p.question, p.eye, p.solution, p.checkTip, sec.title].join(' '));
        });
        (Array.isArray(sec.quiz) ? sec.quiz : []).forEach(function (q) {
          addIndex(idx, '自测', '📝', stripText(q.stem || '随堂自测').slice(0, 80), '随堂自测 · ' + (sec.code || '') + ' ' + (sec.title || ''), '#/sec/' + sec.id + '?focus=quiz-' + q.id,
            [q.stem, (Array.isArray(q.options) ? q.options : []).join(' '), q.explain, sec.title].join(' '));
        });
      });
      (Array.isArray(ch.pitfalls) ? ch.pitfalls : []).forEach(function (pf) {
        addIndex(idx, '踩坑', '⚠️', '踩坑：' + (pf.point || ''), stripText(pf.tip || pf.right || ''), '#/ch/' + ch.id + '?focus=pitfalls-' + ch.id,
          [pf.point, pf.wrong, pf.right, pf.tip, ch.title].join(' '));
      });
      if (ch.cheat && Array.isArray(ch.cheat.formulas)) {
        ch.cheat.formulas.forEach(function (f) {
          addIndex(idx, '公式', '∑', f.name || '公式', stripText(f.expr || '') + (f.note ? ' · ' + f.note : ''), '#/ch/' + ch.id + '?focus=cheat-' + ch.id,
            [f.name, f.expr, f.note, ch.title].join(' '));
        });
      }
    });
    var cs = getCheatSheet();
    if (cs) {
      (Array.isArray(cs.triggers) ? cs.triggers : []).forEach(function (t, ti) {
        addIndex(idx, '题眼', '🎯', '题眼：' + (t.eye || ''), stripText(t.action || '').slice(0, 130), '#/cheat?focus=trig-' + ti,
          [t.eye, t.action, t.tag && TAG_TEXT[t.tag]].join(' '));
      });
      (Array.isArray(cs.formulasByChapter) ? cs.formulasByChapter : []).forEach(function (c, ci) {
        (Array.isArray(c.items) ? c.items : []).forEach(function (it, ii) {
          addIndex(idx, '公式', '∑', (c.chNum || '') + ' · ' + (it.k || '公式'), stripText(it.v || '') + (it.tip ? ' · ' + it.tip : ''), '#/cheat?focus=cf-' + ci + '-' + ii,
            [c.chNum, c.title, it.k, it.v, it.tip].join(' '));
        });
      });
    }
    return idx;
  }
  function fuzzySubseq(needle, hay) {
    if (needle.length < 2) return false;
    var pos = 0;
    for (var i = 0; i < hay.length && pos < needle.length; i++) {
      if (hay.charAt(i) === needle.charAt(pos)) pos++;
    }
    return pos === needle.length;
  }
  function runSearch(q) {
    if (!searchIndex) searchIndex = buildSearchIndex();
    var tokens = String(q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    var matches = [];
    for (var i = 0; i < searchIndex.length; i++) {
      var it = searchIndex[i];
      var score = 0, all = true;
      for (var t = 0; t < tokens.length; t++) {
        var tk = tokens[t];
        var p = it.titleLower.indexOf(tk);
        if (p >= 0) score += 40 + (p === 0 ? 12 : 0);
        else if (it.hayLower.indexOf(tk) >= 0) score += 12;
        else if (fuzzySubseq(tk, it.titleLower)) score += 4;
        else { all = false; break; }
      }
      if (!all) continue;
      if (it.type === '章节') score += 6;
      else if (it.type === '小节') score += 5;
      else if (it.type === '题眼') score += 3;
      matches.push({ it: it, score: score });
    }
    matches.sort(function (a, b) { return b.score - a.score; });
    return matches.slice(0, 40).map(function (m) { return m.it; });
  }
  function renderSearchDefault() {
    var box = $('#searchResults');
    if (!box) return;
    searchItems = []; searchActive = -1;
    var tips = $('#searchTips');
    if (tips) tips.textContent = '输入关键词，支持空格多词模糊匹配（例如：4 阶 造 0 ｜ 求逆 ｜ 施密特 ｜ 正定）';
    var quick = ['4 阶 行列式', '求逆', '极大无关组', '特征值 特征向量', '施密特 正交化', '正定', '通解', '相似对角化'];
    box.innerHTML = '<div style="padding:10px 12px 4px;font-size:12px;font-weight:700;color:var(--ink3)">快捷搜索</div>' +
      '<div style="padding:0 12px 12px;display:flex;flex-wrap:wrap;gap:8px">' +
      quick.map(function (s) { return '<button type="button" class="chip search-suggest" data-q="' + esc(s) + '" style="cursor:pointer">' + esc(s) + '</button>'; }).join('') + '</div>';
  }
  function renderSearchResults(q) {
    var box = $('#searchResults'), tips = $('#searchTips');
    if (!box) return;
    var items = runSearch(q);
    searchItems = items; searchActive = -1;
    if (!items.length) {
      if (tips) tips.innerHTML = '没有找到匹配「' + esc(q) + '」的内容';
      box.innerHTML = '<div class="search-empty">没有找到匹配「' + esc(q) + '」的内容。<br>换个关键词试试：如「行列式」「求逆」「正交化」「正定」「施密特」「极大无关组」。</div>';
      return;
    }
    if (tips) tips.innerHTML = '找到 <b>' + items.length + '</b> 条相关结果（最多显示 40 条）';
    box.innerHTML = items.map(function (it, i) {
      return '<a class="search-item" role="option" href="' + esc(it.target) + '" data-idx="' + i + '">' +
        '<span class="search-item-icon" aria-hidden="true">' + it.icon + '</span>' +
        '<span class="search-item-body"><span class="search-item-title">' + esc(it.title) + '<span class="search-item-type">' + esc(it.type) + '</span></span>' +
        (it.sub ? '<span class="search-item-sub">' + esc(it.sub) + '</span>' : '') + '</span></a>';
    }).join('');
  }
  function openSearch() {
    if (!searchIndex) searchIndex = buildSearchIndex();
    searchOpen = true; searchActive = -1; searchItems = [];
    var modal = $('#searchModal');
    if (!modal) return;
    closeDrawer();
    modal.hidden = false;
    var inp = $('#searchInput');
    if (inp) { inp.value = ''; }
    renderSearchDefault();
    setTimeout(function () { if (inp) inp.focus(); }, 20);
  }
  function closeSearch() {
    searchOpen = false;
    var modal = $('#searchModal');
    if (modal) modal.hidden = true;
  }
  function navigateTo(target) {
    closeSearch();
    if (location.hash === target) handleRoute();
    else location.hash = target;
  }
  function setSearchActive(idx) {
    var items = $$('.search-item', $('#searchResults'));
    if (!items.length) return;
    if (idx < 0) idx = items.length - 1;
    if (idx >= items.length) idx = 0;
    searchActive = idx;
    items.forEach(function (el, i) { el.classList.toggle('active', i === idx); });
    var active = items[idx];
    if (active && active.scrollIntoView) { try { active.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
  }

  /* ============================================================
     18. 路由主控
     ============================================================ */
  function parseRoute() {
    var raw = location.hash || '';
    var clean = raw.replace(/^#\/?/, '');
    var qIdx = clean.indexOf('?');
    var pathPart = qIdx >= 0 ? clean.slice(0, qIdx) : clean;
    var queryPart = qIdx >= 0 ? clean.slice(qIdx + 1) : '';
    var segs = pathPart.split('/').filter(Boolean).map(function (s) {
      try { return decodeURIComponent(s); } catch (e) { return s; }
    });
    var params = {};
    queryPart.split('&').forEach(function (kv) {
      if (!kv) return;
      var i = kv.indexOf('=');
      var k = i < 0 ? kv : kv.slice(0, i);
      var v = i < 0 ? '' : kv.slice(i + 1);
      try { params[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { params[k] = v; }
    });
    return { segs: segs, params: params, raw: clean };
  }

  function focusElement(id) {
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) {
      var all = viewEl.querySelectorAll('[id]');
      for (var i = 0; i < all.length; i++) if (all[i].id === id) { el = all[i]; break; }
    }
    if (!el) return;
    /* 打开所有折叠的祖先 details */
    var p = el.parentElement;
    while (p) { if (p.tagName === 'DETAILS') p.open = true; p = p.parentElement; }
    try { el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' }); } catch (e) { try { el.scrollIntoView(); } catch (e2) {} }
    el.classList.add('focus-flash');
    setTimeout(function () { el.classList.remove('focus-flash'); }, 2000);
  }

  function setViewHTML(html) {
    if (!viewEl) return;
    if (typeof viewEl._labCleanup === 'function') {
      try { viewEl._labCleanup(); } catch (e) {}
    }
    viewEl._labCleanup = null;
    if (viewEl._mountCleanup && typeof viewEl._mountCleanup === 'function') {
      try { viewEl._mountCleanup(); } catch (e) {}
    }
    viewEl._mountCleanup = null;
    var mount = null;
    viewEl.innerHTML = '<div class="view-wrap">' + html + '</div>';
    renderMathIn(viewEl);
    var scope = viewEl;
    if (typeof scope._afterRender === 'function') {
      var fn = scope._afterRender; scope._afterRender = null;
      try { fn(); } catch (e) {}
    }
  }

  function handleRoute(opts) {
    opts = opts || {};
    if (!opts.keepScroll) flushNote();
    var r = parseRoute();
    var isRerender = opts.keepScroll && r.raw === lastRaw;
    currentRoute = r;
    closeDrawer();
    var segs = r.segs, params = r.params;
    var head = segs[0] || 'dash';
    var nav = '';
    if (head === 'dash' || !segs.length) { nav = 'dash'; renderDashView(); }
    else if (head === 'ch') { renderChapterView(segs[1] || ''); }
    else if (head === 'sec') { renderSectionView(segs[1] || ''); }
    else if (head === 'lab') { nav = 'lab'; renderLabView(segs[1] || ''); }
    else if (head === 'exam') { nav = 'exam'; renderExamView(params, isRerender); }
    else if (head === 'qbank') { nav = ''; renderQbankView(params); }
    else if (head === 'cheat') { nav = 'cheat'; renderCheatView(params); }
    else {
      try { history.replaceState(null, '', '#/dash'); } catch (e) { location.hash = '#/dash'; }
      nav = 'dash'; renderDashView();
    }
    currentNav = nav;
    $$('#topNav a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === nav); });
    renderDrawer();
    lastRaw = r.raw;
    if (params.focus) {
      setTimeout(function () { focusElement(params.focus); }, 70);
    } else if (!opts.keepScroll) {
      try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) { window.scrollTo(0, 0); }
    }
    if (params.focus && !opts.keepScroll) {
      /* 定位时也把页面视角带到元素（由 focusElement 处理） */
    }
    try {
      var meta = getMeta();
      var baseTitle = meta.title || '线性代数（农林类）· 零基础期末速通手册';
      document.title = (head === 'dash' || !segs.length) ? baseTitle : (baseTitle + ' · ' + ({ ch: '章节', sec: '小节', lab: '实验室', exam: '真题与错题本', qbank: '题库', cheat: '速查表' }[head] || ''));
    } catch (e) {}
  }

  /* ============================================================
     19. 事件委托与初始化
     ============================================================ */
  function handleViewClick(ev) {
    var t = ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!t || !viewEl.contains(t)) return;
    var act = t.getAttribute('data-act') || '';
    if (act.indexOf('rref-') === 0 || act.indexOf('det-') === 0 || act.indexOf('quad-') === 0 || act === 'eig-preset') return; /* 实验室内部自己处理 */
    switch (act) {
      case 'toggle-solution': {
        var card = t.closest('.prob-card');
        if (!card) return;
        var sol = card.querySelector('.prob-solution');
        if (!sol) return;
        var show = sol.hidden;
        sol.hidden = !show;
        card.classList.toggle('revealed', show);
        t.textContent = show ? '收起踩分全解 ↑' : '显示踩分全解 →';
        t.setAttribute('aria-expanded', show ? 'true' : 'false');
        if (show) renderMathIn(sol);
        break;
      }
      case 'toggle-steps': {
        var card2 = t.closest('.sop-card');
        if (!card2) return;
        var all = $$('details.sop-step', card2);
        var anyClosed = all.some(function (d) { return !d.open; });
        all.forEach(function (d) { d.open = anyClosed; });
        t.textContent = anyClosed ? '全部收起' : '全部展开';
        break;
      }
      case 'toggle-mastery':
        handleToggleMastery(t.getAttribute('data-sec'));
        break;
      case 'quiz-option':
        handleQuizOption(t);
        break;
      case 'quiz-retry':
        handleQuizRetry(t);
        break;
      case 'plan-mode': {
        var mode = t.getAttribute('data-mode') === '7day' ? '7day' : '3day';
        if (state.settings.planMode === mode) return;
        state.settings.planMode = mode;
        saveState();
        handleRoute({ keepScroll: true });
        break;
      }
      case 'plan-toggle': {
        var pid = t.getAttribute('data-plan-id');
        if (!pid) return;
        var item = t.closest('.plan-item');
        var wasDone = !!state.settings.planChecks[pid];
        if (wasDone) delete state.settings.planChecks[pid];
        else state.settings.planChecks[pid] = true;
        saveState();
        if (item) item.classList.toggle('done', !wasDone);
        t.setAttribute('aria-pressed', !wasDone ? 'true' : 'false');
        /* 更新当前计划进度条 */
        var planBox = t.closest('.plan-list');
        if (planBox) {
          var items = $$('.plan-item', planBox);
          var done = items.filter(function (el) { return el.classList.contains('done'); }).length;
          var fill = $('#planProgressFill'), txt = $('#planProgressText');
          if (fill) fill.style.width = (items.length ? Math.round(done / items.length * 100) : 0) + '%';
          if (txt) txt.textContent = done + ' / ' + items.length + ' 完成';
        }
        toast(!wasDone ? '✅ 打卡成功！' : '已取消打卡', !wasDone ? 'ok' : '');
        break;
      }
      case 'exam-tab': {
        var tab = t.getAttribute('data-tab') === 'wrong' ? 'wrong' : 'practice';
        if (examView.tab === tab) return;
        examView.tab = tab;
        handleRoute({ keepScroll: true });
        break;
      }
      case 'exam-option':
        handleExamOption(t);
        break;
      case 'exam-retry': {
        var qid = t.getAttribute('data-qid');
        var q = findExamQ(qid);
        delete state.quizLog['ex:' + qid];
        if (q) recomputeExamRecord(q.paper);
        saveState();
        handleRoute({ keepScroll: true });
        break;
      }
      case 'calc-toggle':
        handleCalcToggle(t);
        break;
      case 'wrong-option':
        handleWrongOption(t);
        break;
      case 'wrong-remove':
        handleWrongRemove(t);
        break;
      case 'print-cheat':
        try { window.print(); } catch (e) {}
        break;
      case 'qbank-cat': {
        var qc = t.getAttribute('data-cat') || 'all';
        if (qbankView.cat === qc) return;
        qbankView.cat = qc;
        qbankView.page = 1;
        qbankView.showAll = false;
        handleRoute({ keepScroll: true });
        break;
      }
      case 'qbank-page': {
        var qp = Number(t.getAttribute('data-page'));
        if (!qp || qp === qbankView.page) return;
        qbankView.page = qp;
        qbankView.showAll = false;
        qbankRefreshList(true);
        break;
      }
      case 'qbank-reveal': {
        var rqid = t.getAttribute('data-qid') || '';
        var rcard = t.closest('.qb-item');
        var rbox = rcard ? rcard.querySelector('.qb-reveal') : null;
        if (!rbox) return;
        var rshow = rbox.hidden;
        rbox.hidden = !rshow;
        qbankRevealed[rqid] = rshow;
        t.textContent = rshow ? '🙈 隐藏答案与解析' : '👀 查看答案与解析';
        t.setAttribute('aria-expanded', rshow ? 'true' : 'false');
        break;
      }
      case 'qbank-mark': {
        var mqid = t.getAttribute('data-qid') || '';
        var mmark = t.getAttribute('data-mark') === 'know' ? 'know' : 'unknown';
        var mrec = state.quizLog['qb:' + mqid];
        if (mrec && mrec.status === mmark) delete state.quizLog['qb:' + mqid];
        else state.quizLog['qb:' + mqid] = { status: mmark, ok: mmark === 'know', updatedAt: Date.now() };
        saveState();
        var mnow = qbankMarkOf(mqid);
        var mcard = t.closest('.qb-item');
        if (mcard) {
          mcard.classList.toggle('marked-know', mnow === 'know');
          mcard.classList.toggle('marked-unknown', mnow === 'unknown');
          $$('.qb-mark-btn', mcard).forEach(function (b) {
            var on = b.getAttribute('data-mark') === mnow;
            b.classList.toggle('active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
        }
        toast(mnow === 'know' ? '✅ 已标记为「会」' : (mnow === 'unknown' ? '📌 已标记为「不会」，记得点开解析弄懂它' : '已取消本题标记'), mnow === 'know' ? 'ok' : (mnow === 'unknown' ? 'warn' : ''));
        break;
      }
      case 'qbank-toggle-all': {
        qbankView.showAll = !qbankView.showAll;
        qbankRevealed = {};
        qbankRefreshList(false);
        t.textContent = qbankView.showAll ? '🙈 全部隐藏答案' : '👀 全部显示答案';
        break;
      }
      default:
        break;
    }
  }

  function handleViewChange(ev) {
    var t = ev.target;
    if (!t) return;
    if (t.matches && t.matches('input[data-act="rubric-check"]')) {
      handleRubricChange(t);
      return;
    }
    if (t.id === 'examFilterCh') { examView.ch = t.value; examView.tab = 'practice'; handleRoute({ keepScroll: true }); return; }
    if (t.id === 'examFilterKind') { examView.kind = t.value; examView.tab = 'practice'; handleRoute({ keepScroll: true }); return; }
    if (t.id === 'examFilterPaper') { examView.paper = t.value; examView.tab = 'practice'; handleRoute({ keepScroll: true }); return; }
    if (t.id === 'qbFilterCh') { qbankView.ch = t.value; qbankView.page = 1; qbankView.showAll = false; handleRoute({ keepScroll: true }); return; }
    if (t.id === 'qbFilterType') { qbankView.type = t.value; qbankView.page = 1; qbankView.showAll = false; handleRoute({ keepScroll: true }); return; }
  }

  function handleViewInput(ev) {
    var t = ev.target;
    if (!t) return;
    if (t.id === 'noteInput') onNoteInput(t);
    else if (t.id === 'cheatSearch') filterTriggers(t.value);
    else if (t.id === 'qbSearch') { qbankView.q = t.value; qbankView.page = 1; qbankView.showAll = false; qbankRefreshList(false); }
  }
  function handleViewFocusOut(ev) {
    var t = ev.target;
    if (t && t.id === 'noteInput') flushNote();
  }

  function bindGlobalEvents() {
    var menuBtn = $('#menuBtn');
    if (menuBtn) menuBtn.addEventListener('click', function () { if (drawerIsOpen()) closeDrawer(); else openDrawer(); });
    var drawerClose = $('#drawerClose');
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    var overlay = $('#drawerOverlay');
    if (overlay) overlay.addEventListener('click', closeDrawer);
    var drawerBody = $('#drawerBody');
    if (drawerBody) {
      drawerBody.addEventListener('click', function (ev) {
        var t = ev.target.closest ? ev.target.closest('[data-drawer-search],[data-drawer-sprint],a') : null;
        if (!t) return;
        if (t.hasAttribute('data-drawer-search')) { closeDrawer(); openSearch(); return; }
        if (t.hasAttribute('data-drawer-sprint')) { closeDrawer(); toggleSprint(); return; }
        if (t.tagName === 'A') closeDrawer();
      });
    }
    var themeBtn = $('#themeBtn');
    if (themeBtn) themeBtn.addEventListener('click', cycleTheme);
    var sprintBtn = $('#sprintBtn');
    if (sprintBtn) sprintBtn.addEventListener('click', toggleSprint);
    var searchBtn = $('#searchBtn');
    if (searchBtn) searchBtn.addEventListener('click', openSearch);

    viewEl.addEventListener('click', handleViewClick);
    viewEl.addEventListener('change', handleViewChange);
    viewEl.addEventListener('input', handleViewInput);
    viewEl.addEventListener('focusout', handleViewFocusOut);

    /* 搜索弹窗 */
    var modal = $('#searchModal');
    if (modal) {
      var backdrop = modal.querySelector('.search-backdrop');
      if (backdrop) backdrop.addEventListener('click', closeSearch);
      var inp = $('#searchInput');
      if (inp) {
        inp.addEventListener('input', function () {
          var q = inp.value;
          if (!q.trim()) renderSearchDefault(); else renderSearchResults(q);
        });
        inp.addEventListener('keydown', function (ev) {
          if (ev.key === 'ArrowDown') { ev.preventDefault(); setSearchActive(searchActive + 1); }
          else if (ev.key === 'ArrowUp') { ev.preventDefault(); setSearchActive(searchActive - 1); }
          else if (ev.key === 'Enter') {
            ev.preventDefault();
            if (searchItems.length) {
              var idx = searchActive >= 0 ? searchActive : 0;
              var target = searchItems[idx] && searchItems[idx].target;
              if (target) navigateTo(target);
            }
          } else if (ev.key === 'Escape') { ev.preventDefault(); closeSearch(); }
        });
      }
      var results = $('#searchResults');
      if (results) {
        results.addEventListener('click', function (ev) {
          var sug = ev.target.closest ? ev.target.closest('.search-suggest') : null;
          if (sug) {
            var q = sug.getAttribute('data-q') || '';
            if (inp) { inp.value = q; inp.focus(); }
            renderSearchResults(q);
            return;
          }
          var item = ev.target.closest ? ev.target.closest('.search-item') : null;
          if (item) {
            ev.preventDefault();
            navigateTo(item.getAttribute('href'));
          }
        });
      }
    }

    document.addEventListener('keydown', function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && !ev.altKey && (ev.key === 'k' || ev.key === 'K')) {
        ev.preventDefault(); openSearch(); return;
      }
      if (ev.key === 'Escape') {
        if (searchOpen) { closeSearch(); return; }
        if (drawerIsOpen()) closeDrawer();
      }
    });

    if (global.addEventListener) {
      global.addEventListener('hashchange', function () { handleRoute(); });
      global.addEventListener('beforeunload', function () { flushNote(); });
    }
  }

  function toggleSprint() {
    state.settings.sprint = !state.settings.sprint;
    saveState();
    updateSprintBtn();
    toast(state.settings.sprint ? '⚡ 已开启冲刺模式：目录 / 章节 / 真题只看必考内容' : '已关闭冲刺模式：显示全部内容', state.settings.sprint ? 'warn' : 'ok');
    if (currentNav === 'lab') { renderDrawer(); return; }
    handleRoute({ keepScroll: true });
  }

  function boot() {
    viewEl = $('#view');
    state = loadState();
    addToday();
    var changed = syncTotalSections();
    applyTheme(state.settings.theme, false);
    updateSprintBtn();
    /* 品牌文案从数据同步 */
    try {
      var meta = getMeta();
      var bt = $('#brandTitle'), bs = $('#brandSub');
      if (bt && meta.shortTitle) bt.textContent = meta.shortTitle + ' · 零基础速通';
      if (bs && meta.subtitle) bs.textContent = meta.subtitle;
      if (meta.title) document.title = meta.title;
    } catch (e) {}
    saveState();
    if (!location.hash) {
      try { history.replaceState(null, '', '#/dash'); } catch (e) { location.hash = '#/dash'; }
    }
    bindGlobalEvents();
    handleRoute();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

})(window);
