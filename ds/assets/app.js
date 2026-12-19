/* ============================================================
   assets/app.js — 核心引擎
   路由 / 进度 / 笔记 / 错题本（艾宾浩斯）/ 搜索 / 判分 / 代码高亮
   ============================================================ */
(function () {
  "use strict";

  const D = window.DS_DATA || {};
  const SYL = D.syllabus;
  const SECS = D.sections || {};
  const CHEAT = D.cheatsheet;
  const EXAMS = D.exams;
  const QBANK_RAW = (D.qbank && D.qbank.items) || [];
  const KEY = "ds-handbook-v1";
  const EB = [1, 2, 4, 7, 15];          // 艾宾浩斯间隔（天）

  /* ================= 基础工具 ================= */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // 富文本：先提取围栏代码块，再转义、放行 <b> 与行内 `code`，最后把换行转成 <br>
  const fmtText = (s) => {
    const blocks = [];
    let t = String(s == null ? "" : s).replace(/```[a-zA-Z0-9_+-]*\n([\s\S]*?)```/g, (_, code) => {
      blocks.push('<pre class="bk-code"><code>' + esc(code.replace(/\n$/, "")) + '</code></pre>');
      return "\u0000BLK" + (blocks.length - 1) + "\u0000";
    });
    t = esc(t)
      .replace(/&lt;b&gt;/g, "<b>").replace(/&lt;\/b&gt;/g, "</b>")
      .replace(/`([^`\n]+)`/g, "<code>$1</code>")
      .replace(/\n/g, "<br>");
    return t.replace(/(?:<br>)?\u0000BLK(\d+)\u0000(?:<br>)?/g, (_, i) => blocks[Number(i)]);
  };
  const DAY = 864e5;
  const todayKey = (d) => { const x = d || new Date(); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
  const fmt = (ts) => { const d = new Date(ts); return (d.getMonth() + 1) + "月" + d.getDate() + "日"; };
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("on");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("on"), 1900);
  }
  const debounce = (fn, ms) => { let t; return function () { clearTimeout(t); t = setTimeout(() => fn.apply(this, arguments), ms); }; };

  /* ================= 状态 ================= */
  const DEFAULT = () => ({
    v: 1,
    ui: { theme: "light", sprint: false, last: "#/dash", openCh: "ch1" },
    meta: { examDate: (SYL && SYL.meta.examDate) || "2027-01-10", dailyGoal: 2, created: Date.now() },
    sec: {}, wrong: [], exams: {}, qbank: {}, days: [],
    totalSections: 0   // 供总目录首页显示「已掌握 N / 总节数」
  });

  let S = DEFAULT();
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw);
        S = Object.assign(DEFAULT(), p);
        S.ui = Object.assign(DEFAULT().ui, p.ui || {});
        S.meta = Object.assign(DEFAULT().meta, p.meta || {});
        if (!Array.isArray(S.days)) S.days = [];
        if (!Array.isArray(S.wrong)) S.wrong = [];
        if (!S.sec) S.sec = {};
        if (!S.exams) S.exams = {};
        if (!S.qbank) S.qbank = {};
      }
    } catch (e) { console.warn("读取本地数据失败，已重置", e); S = DEFAULT(); }
    /* 记录全书小节总数，供总目录首页展示进度分母 */
    S.totalSections = ALLSEC.length;
  }
  const save = debounce(() => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast("存储空间不足，请注意导出备份"); }
  }, 320);
  function saveNow() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

  /* ================= 本地合并（与 shared-sync.js 语义一致） =================
     从 Gist 拉回数据时按「逐条时间戳取新」合并，而不是整份覆盖，
     避免把本机更新的进度、笔记、题库标记冲掉。 */
  function stampOf(rec) {
    if (!rec || typeof rec !== "object") return 0;
    var t = Number(rec.updatedAt);
    if (!t) t = Number(rec.ts);
    return t || 0;
  }
  function mergeRecordMap(localMap, remoteMap) {
    var out = Object.assign({}, localMap || {});
    Object.keys(remoteMap || {}).forEach(function (k) {
      var lv = out[k], rv = remoteMap[k];
      if (!lv) { out[k] = rv; return; }
      if (stampOf(rv) > stampOf(lv)) out[k] = rv;
    });
    return out;
  }
  /* 小节记录 { st, ts, n, note, noteTs }：状态与笔记分别按各自时间戳合并，
     避免「A 设备改了笔记、B 设备改了状态」时互相覆盖。 */
  function mergeSecMap(localMap, remoteMap) {
    var out = Object.assign({}, localMap || {});
    Object.keys(remoteMap || {}).forEach(function (k) {
      var lv = out[k], rv = remoteMap[k];
      if (!lv) { out[k] = rv; return; }
      if (!lv || !rv || typeof lv !== "object" || typeof rv !== "object") { out[k] = rv; return; }
      var merged = Object.assign({}, lv);
      if (stampOf(rv) > stampOf(lv)) { merged.st = rv.st; merged.ts = rv.ts; }
      if (lv.note !== undefined || rv.note !== undefined) {
        var lnt = Number(lv.noteTs) || 0, rnt = Number(rv.noteTs) || 0;
        if (rnt > lnt) { merged.note = rv.note; merged.noteTs = rv.noteTs; }
      }
      merged.n = Math.max(Number(lv.n) || 0, Number(rv.n) || 0);
      out[k] = merged;
    });
    return out;
  }
  function mergeLocalState(localVal, remoteVal) {
    if (!remoteVal || typeof remoteVal !== "object") return localVal;
    if (!localVal || typeof localVal !== "object") return remoteVal;
    var out = Object.assign({}, localVal);
    out.sec = mergeSecMap(localVal.sec, remoteVal.sec);
    out.exams = mergeRecordMap(localVal.exams, remoteVal.exams);
    out.qbank = mergeRecordMap(localVal.qbank, remoteVal.qbank);
    /* 错题本：同一题按 id 取较新的一条 */
    var wrongOut = [], widx = {};
    (Array.isArray(localVal.wrong) ? localVal.wrong : []).forEach(function (w) {
      if (!w) return; var id = w.id || JSON.stringify(w); widx[id] = wrongOut.length; wrongOut.push(w);
    });
    (Array.isArray(remoteVal.wrong) ? remoteVal.wrong : []).forEach(function (w) {
      if (!w) return; var id = w.id || JSON.stringify(w);
      if (!(id in widx)) { widx[id] = wrongOut.length; wrongOut.push(w); return; }
      if (stampOf(w) > stampOf(wrongOut[widx[id]])) wrongOut[widx[id]] = w;
    });
    out.wrong = wrongOut;
    out.days = Array.from(new Set((localVal.days || []).concat(remoteVal.days || []))).sort();
    if (localVal.meta || remoteVal.meta) out.meta = Object.assign({}, remoteVal.meta || {}, localVal.meta || {});
    return out;
  }

  /* ================= 主题 / 冲刺 ================= */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    S.ui.theme = t;
    $$("#themeSeg button").forEach(b => b.classList.toggle("on", b.dataset.themeSet === t));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === "dark" ? "#0c0f17" : t === "eye" ? "#f0eee2" : "#f6f7fc";
    save();
  }
  function applySprint(on) {
    document.body.classList.toggle("sprint", !!on);
    $("#btnSprint").classList.toggle("on", !!on);
    S.ui.sprint = !!on; save();
    if (on) toast("⚡ 冲刺模式：已隐藏类比与拓展，只留考点、SOP 与模板");
    else toast("已退出冲刺模式");
  }

  /* ================= 数学公式 ================= */
  function renderMath(root) {
    if (!window.katex) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!n.nodeValue || n.nodeValue.indexOf("$") < 0) return NodeFilter.FILTER_REJECT;
        const p = n.parentNode;
        if (p && p.closest && p.closest("pre,code,.katex,.no-math")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
    nodes.forEach(node => {
      const txt = node.nodeValue; if (!/\$/.test(txt)) return;
      re.lastIndex = 0;
      if (!re.test(txt)) return; re.lastIndex = 0;
      const frag = document.createDocumentFragment(); let last = 0, m;
      while ((m = re.exec(txt))) {
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        const span = document.createElement("span");
        try { katex.render(m[1] != null ? m[1].trim() : m[2].trim(), span, { displayMode: m[1] != null, throwOnError: false }); }
        catch (e) { span.textContent = m[0]; }
        frag.appendChild(span); last = re.lastIndex;
      }
      if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  }

  /* ================= C 代码高亮 ================= */
  const KW = new Set("if else for while do return break continue switch case default goto sizeof typedef struct union enum static extern const volatile inline void".split(" "));
  const TY = new Set("int char float double long short unsigned signed bool size_t ElemType Status LinkList LNode SqList BiTree Queue Stack FILE".split(" "));

  function tok(code, cls) { return '<span class="' + cls + '">' + esc(code) + "</span>"; }

  function hlLine(s, st) {
    let out = "", i = 0;
    // 预处理器整行
    if (!st.block && /^\s*#/.test(s)) {
      const ci = s.indexOf("//");
      const code = ci < 0 ? s : s.slice(0, ci);
      const cmt = ci < 0 ? "" : s.slice(ci);
      return { html: tok(code, "tok-mac") + (cmt ? tok(cmt, "tok-com") : ""), block: false };
    }
    while (i < s.length) {
      if (st.block) {
        const e = s.indexOf("*/", i);
        if (e < 0) { out += tok(s.slice(i), "tok-com"); i = s.length; }
        else { out += tok(s.slice(i, e + 2), "tok-com"); i = e + 2; st.block = false; }
        continue;
      }
      if (s.startsWith("/*", i)) { st.block = true; continue; }
      if (s.startsWith("//", i)) { out += tok(s.slice(i), "tok-com"); break; }
      const c = s[i];
      if (c === '"' || c === "'") {
        let j = i + 1;
        while (j < s.length && s[j] !== c) { if (s[j] === "\\") j++; j++; }
        out += tok(s.slice(i, Math.min(j + 1, s.length)), "tok-str"); i = j + 1; continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        let j = i; while (j < s.length && /[A-Za-z0-9_]/.test(s[j])) j++;
        const w = s.slice(i, j);
        const rest = s.slice(j);
        if (KW.has(w)) out += tok(w, "tok-kw");
        else if (TY.has(w)) out += tok(w, "tok-ty");
        else if (/^\s*\(/.test(rest)) out += tok(w, "tok-fn");
        else out += esc(w);
        i = j; continue;
      }
      if (/[0-9]/.test(c)) {
        let j = i; while (j < s.length && /[0-9a-fA-FxX.]/.test(s[j])) j++;
        out += tok(s.slice(i, j), "tok-num"); i = j; continue;
      }
      out += esc(c); i++;
    }
    return { html: out, block: st.block };
  }

  function buildCode(obj) {
    const wrap = document.createElement("div");
    wrap.className = "code-wrap";
    const name = obj.name || "code.c";
    wrap.innerHTML = '<div class="code-head"><span class="fname">' + esc(name) + "</span>"
      + '<span class="lang">C</span><button class="cp js-copy">复制</button></div>';

    const pre = document.createElement("pre"); pre.className = "code";
    const codeEl = document.createElement("code");
    const lines = String(obj.src || "").replace(/\r/g, "").replace(/^\n+|\n+$/g, "").split("\n");
    const hl = new Set(obj.hl || []), hlx = new Set(obj.hlx || []), blk = new Set(obj.blank || []);
    const st = { block: false };
    lines.forEach((ln, idx) => {
      const n = idx + 1;
      const span = document.createElement("span");
      span.className = "ln" + (hl.has(n) ? " hl" : "") + (hlx.has(n) ? " hl-x" : "") + (blk.has(n) ? " blk" : "");
      span.setAttribute("data-n", n);
      if (ln.trim() === "") { span.classList.add("blank"); span.innerHTML = "&nbsp;"; }
      else {
        const r = hlLine(ln, st);
        span.innerHTML = '<span class="tx">' + r.html + "</span>";
      }
      codeEl.appendChild(span);
    });
    pre.appendChild(codeEl); wrap.appendChild(pre);
    return wrap;
  }

  function mountCodeSlots(root, codes) {
    $$(".code-slot", root).forEach(slot => {
      const k = slot.dataset.code;
      const obj = codes && codes[k];
      if (!obj) { slot.innerHTML = '<div class="placeholder" style="padding:14px">代码缺失：' + esc(k) + "</div>"; return; }
      const blk = slot.dataset.blank;
      if (blk) obj = Object.assign({}, obj, { blank: blk.split(",").map(Number) });
      slot.replaceWith(buildCode(obj));
    });
  }

  /* ================= 进度计算 ================= */
  function allSections() {
    const out = [];
    (SYL ? SYL.chapters : []).forEach(ch => (ch.sections || []).forEach(s => out.push(Object.assign({ ch: ch.id, chNo: ch.no, chTitle: ch.title, color: ch.color }, s))));
    return out;
  }
  const ALLSEC = allSections();
  const SECMAP = {}; ALLSEC.forEach(s => SECMAP[s.id] = s);
  function secState(id) { return (S.sec[id] && S.sec[id].st) || "new"; }
  function chStats(ch) {
    const list = ch.sections || []; let done = 0, learn = 0, review = 0;
    list.forEach(s => { const st = secState(s.id); if (st === "done") done++; else if (st === "learning") learn++; else if (st === "review") review++; });
    return { total: list.length, done, learn, review, pct: list.length ? Math.round(done / list.length * 100) : 0 };
  }
  function overall() {
    let done = 0; ALLSEC.forEach(s => { if (secState(s.id) === "done") done++; });
    return { done, total: ALLSEC.length, pct: ALLSEC.length ? Math.round(done / ALLSEC.length * 100) : 0 };
  }
  function markDay() {
    const t = todayKey();
    if (S.days.indexOf(t) < 0) { S.days.push(t); S.days.sort(); save(); }
  }
  /* 今天是否有真实学习动作（标记状态 / 做真题） */
  function activeToday() {
    const t = todayKey();
    const hit = (ts) => ts && todayKey(new Date(ts)) === t;
    for (const k in S.sec) { if (hit(S.sec[k] && S.sec[k].ts)) return true; }
    for (const k in S.exams) { if (hit(S.exams[k] && S.exams[k].ts)) return true; }
    return false;
  }
  function streak() {    const set = new Set(S.days || []);
    let n = 0; const d = new Date();
    if (!set.has(todayKey(d))) d.setDate(d.getDate() - 1);
    while (set.has(todayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function daysLeft() {
    const target = new Date(S.meta.examDate + "T08:00:00");
    return Math.ceil((target - new Date()) / DAY);
  }

  /* ================= 错题本（艾宾浩斯） ================= */
  function addWrong(rec) {
    const id = rec.sid + "|" + (rec.q || "").slice(0, 40);
    if (S.wrong.some(w => w.id === id)) return false;
    S.wrong.push(Object.assign({ id: id, ts: Date.now(), box: 0, due: Date.now(), hit: 0 }, rec));
    save(); return true;
  }
  function dueList() {
    const now = Date.now();
    return S.wrong.filter(w => !w.ok && w.due <= now).sort((a, b) => a.due - b.due);
  }
  function reviewWrong(id, remembered) {
    const w = S.wrong.find(x => x.id === id); if (!w) return;
    w.hit = (w.hit || 0) + 1;
    if (remembered) {
      w.box = Math.min((w.box || 0) + 1, EB.length - 1);
      w.due = Date.now() + EB[w.box] * DAY;
      if (w.box >= EB.length - 1 && w.hit >= 3) w.ok = true;
    } else { w.box = 0; w.due = Date.now() + EB[0] * DAY; }
    w.ts = Date.now(); save(); render();
  }

  /* ================= 侧栏 ================= */
  function ring(pct) {
    const r = 19, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    return '<div class="ring"><svg viewBox="0 0 46 46" width="46" height="46">'
      + '<circle cx="23" cy="23" r="' + r + '" fill="none" stroke="rgba(120,120,140,.16)" stroke-width="4"/>'
      + '<circle cx="23" cy="23" r="' + r + '" fill="none" stroke="url(#g1)" stroke-width="4" stroke-linecap="round" '
      + 'stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>'
      + '<defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6C5CE7"/><stop offset="1" stop-color="#887CF6"/></linearGradient></defs>'
      + '</svg><b>' + pct + '%</b></div>';
  }

  function renderSidebar() {
    const ov = overall();
    const due = dueList().length;
    $("#sbProgress").innerHTML = '<div class="prog-top">' + ring(ov.pct)
      + '<div class="prog-meta"><b>总进度 ' + ov.done + "/" + ov.total + ' 节</b><span>已掌握 / 全部小节</span></div></div>'
      + '<div class="prog-sub">'
      + '<span class="pstat"><i style="background:#10B981"></i>已掌握 ' + ov.done + "</span>"
      + '<span class="pstat"><i style="background:#F43F5E"></i>待复习 ' + due + "</span>"
      + '<span class="pstat"><i style="background:#F59E0B"></i>连续 ' + streak() + " 天</span>"
      + "</div>";

    const cur = (location.hash || "").replace("#/", "").split("/");
    const curCh = cur[0] === "ch" ? cur[1] : (S.ui.openCh || "");
    const curSid = cur[0] === "ch" && cur[2] ? cur[2] : "";

    let h = "";
    (SYL ? SYL.chapters : []).forEach(ch => {
      const st = chStats(ch);
      const open = ch.id === curCh;
      h += '<a class="sb-ch' + (open ? " on" : "") + '" href="#/ch/' + ch.id + '" data-ch="' + ch.id + '" style="--c:' + ch.color + '">'
        + '<span class="sb-no">' + ch.no + "</span>"
        + '<span class="sb-t">' + esc(ch.short) + "</span>"
        + '<span class="sb-pct">' + st.done + "/" + st.total + "</span></a>";
      h += '<div class="sb-secs">';
      (ch.sections || []).forEach(s => {
        const stt = secState(s.id);
        const ready = !!(SECS[s.id] && SECS[s.id].html);
        h += '<a class="sb-sec' + (s.id === curSid ? " on" : "") + (ready ? "" : " todo") + '" href="#/ch/' + ch.id + "/" + s.id + '">'
          + '<i class="dot st-' + stt + '"></i><span class="lb">' + esc(s.title) + "</span>"
          + (ready ? "" : '<span class="todo-tag">待</span>') + "</a>";
      });
      h += "</div>";
    });
    const bk = bankStats();
    const onBank = cur[0] === "bank";
    h += '<div class="sb-div"></div>'
      + '<a class="sb-ch sb-bank' + (onBank ? " on" : "") + '" href="#/bank" style="--c:#6C5CE7">'
      + '<span class="sb-no">题</span>'
      + '<span class="sb-t">题库</span>'
      + '<span class="sb-pct">' + bk.mastered + "/" + bk.total + "</span></a>";
    $("#sbNav").innerHTML = h;

    const dl = daysLeft();
    $("#countdown").innerHTML = "<span>" + esc(SYL.meta.examLabel || "期末考试") + "</span><b>"
      + (dl > 0 ? "D-" + dl : dl === 0 ? "就是今天" : "已过 " + (-dl) + " 天") + "</b>";
  }

  /* ================= 通用小片段 ================= */
  const TAGC = { fire: ["fire", "🔥 必考大题"], star: ["star", "⭐ 高频选择填空"], base: ["base", "📌 基础必懂"] };
  function tagPill(tag) { const t = TAGC[tag] || TAGC.base; return '<span class="pill ' + t[0] + '">' + t[1] + "</span>"; }
  function statusDot(id) { return '<i class="dot st-' + secState(id) + '"></i>'; }

  /* ================= 视图：仪表盘 ================= */
  function viewDash() {
    const ov = overall(), dl = daysLeft();
    const due = dueList();
    const nextSec = ALLSEC.find(s => secState(s.id) !== "done");
    const todayDone = activeToday();

    let h = '<section class="card hero">';
    h += '<div class="kicker">' + (SYL.meta.subtitle || "") + "</div>";
    h += "<h1>" + (todayDone ? "今天已经打卡，继续保持 🎯" : "开始今天的学习 🚀") + "</h1>";
    h += "<p>距 <b>" + esc(SYL.meta.examLabel) + "</b> 还有 <b>" + (dl > 0 ? dl : 0) + " 天。"
      + (nextSec ? "按计划，下一节是 <b>第 " + nextSec.chNo + " 章 · " + esc(nextSec.title) + "</b>。" : "所有小节都已标记为已掌握，去做套真题检验一下？")
      + "全书共 " + ov.total + " 个小节，已掌握 " + ov.done + " 节。</p>";
    h += '<div class="hero-row">'
      + (nextSec ? '<a class="btn pri" href="#/ch/' + nextSec.ch + "/" + nextSec.id + '">继续学习 →</a>' : "")
      + '<a class="btn" href="#/bank">📚 全量题库（' + ALL_BANK.length + '题）</a>'
      + '<a class="btn" href="#/lab/sort">可视化实验室</a>'
      + '<a class="btn" href="#/cheat/algo">考前速背卡片</a>'
      + '<a class="btn" href="#/exam">真题模拟</a></div>';
    h += '<div class="hero-meta"><span>📊 基于 5 套历年期末真题（179 题 / 500 分）全量统计整理</span>'
      + '<span>🧪 7 大核心算法交互实验室</span>'
      + '<span>⌨️ 13 套必背 C 模板（支持挖空默写）</span></div>';
    h += "</section>";

    h += '<div class="kpis">'
      + '<div class="kpi p"><span class="ic">📈</span><b>' + ov.pct + '%</b><span>总进度</span></div>'
      + '<div class="kpi g"><span class="ic">✅</span><b>' + ov.done + "</b><span>已掌握小节</span></div>"
      + '<div class="kpi r"><span class="ic">🔁</span><b>' + due.length + "</b><span>今日待复习</span></div>"
      + '<div class="kpi a"><span class="ic">🔥</span><b>' + streak() + "</b><span>连续学习天数</span></div>"
      + "</div>";

    h += '<div class="dash-grid"><div>';
    h += '<section class="card pad"><div class="sec-h"><span class="ico">📚</span>各章进度</div><div class="ch-prog">';
    (SYL.chapters || []).forEach(ch => {
      const st = chStats(ch);
      h += '<a class="cp-row" href="#/ch/' + ch.id + '" style="--c:' + ch.color + '">'
        + '<span class="cp-no">' + ch.no + "</span>"
        + '<span class="cp-t">' + esc(ch.short) + "</span>"
        + '<span class="cp-bar"><i style="width:' + st.pct + '%"></i></span>'
        + '<span class="cp-v">' + st.done + "/" + st.total + "</span></a>";
    });
    h += "</div></section></div><div>";

    // 今日复习
    h += '<section class="card pad" style="margin-bottom:16px"><div class="sec-h"><span class="ico">🧠</span>今日复习（艾宾浩斯）</div>';
    if (!due.length) h += '<div class="empty">暂无到期错题。<br>做错的题会自动按 1 / 2 / 4 / 7 / 15 天排期。</div>';
    else {
      due.slice(0, 5).forEach(w => {
        h += '<a class="todo-item" href="#/wrong"><div class="tt"><b>' + esc((w.q || "").slice(0, 34)) + "</b>"
          + '<span>' + esc(w.chName || "") + " · 第 " + ((w.box || 0) + 1) + " 轮</span></div>"
          + '<span class="due now">今天</span></a>';
      });
      if (due.length > 5) h += '<div class="empty">还有 ' + (due.length - 5) + " 条，去错题本</div>";
    }
    h += "</section>";

    // 最近错题
    h += '<section class="card pad"><div class="sec-h"><span class="ico">✍️</span>错题本概览</div>';
    if (!S.wrong.length) h += '<div class="empty">还没有错题。做随堂自测时答错会自动收录。</div>';
    else {
      S.wrong.slice(-3).reverse().forEach(w => {
        h += '<div class="todo-item"><div class="tt"><b>' + esc((w.q || "").slice(0, 36)) + "</b>"
          + '<span>你的答案 <b style="color:#be123c">' + esc(w.mine || "—") + "</b> · 正确 " + esc(w.ans || "—") + "</span></div></div>";
      });
      h += '<a class="btn sm" href="#/wrong" style="margin-top:6px">全部 ' + S.wrong.length + " 条 →</a>";
    }
    h += "</section></div></div>";
    return h;
  }

  /* ================= 视图：章节 ================= */
  function viewChapter(chId) {
    const ch = (SYL.chapters || []).find(c => c.id === chId);
    if (!ch) return '<div class="placeholder">未找到该章</div>';
    const st = chStats(ch);
    let h = '<section class="card ch-hero" style="--c:' + ch.color + '">';
    h += '<div class="no">' + (ch.no === "0" ? "0" : ch.no) + "</div>";
    h += "<h1>第 " + ch.no + " 章 · " + esc(ch.title) + "</h1>";
    h += '<div class="meta"><span class="pill gray">' + st.total + " 个小节</span>"
      + '<span class="pill gray">已完成 ' + st.done + " / " + st.total + "</span>"
      + '<span class="pill gray">' + st.pct + "%</span></div>";
    h += "<p>" + (ch.intro || "") + "</p>";
    if (ch.note) h += '<div class="note" style="margin-top:12px;border-left:3px solid ' + ch.color + ';background:rgba(120,120,140,.05);padding:10px 14px;border-radius:0 10px 10px 0;font-size:12.8px;color:var(--ink2)">' + ch.note + "</div>";
    h += "</section>";

    h += '<div class="sec-cards">';
    (ch.sections || []).forEach((s) => {
      const ready = !!(SECS[s.id] && SECS[s.id].html);
      h += '<a class="sec-card' + (ready ? "" : " todo") + '" href="#/ch/' + ch.id + "/" + s.id + '">'
        + '<span class="n">' + s.id.replace(/^s/, "") + "</span>"
        + '<span class="body"><b>' + esc(s.title) + "</b>"
        + "<span>" + tagPillInline(s.tag) + (ready ? " · 约 " + (s.mins || 20) + " 分钟" : " · 正文待写入") + "</span></span>"
        + statusDot(s.id) + '<span class="go">›</span></a>';
    });
    h += "</div>";
    return h;
  }
  function tagPillInline(tag) {
    const m = { fire: "🔥 必考", star: "⭐ 高频", base: "📌 基础" };
    return m[tag] || m.base;
  }

  /* ================= 视图：小节 ================= */
  function viewSection(chId, sid) {
    const ch = (SYL.chapters || []).find(c => c.id === chId);
    const s = (ch && (ch.sections || []).find(x => x.id === sid)) || SECMAP[sid];
    if (!ch || !s) return '<div class="placeholder">未找到该小节</div>';
    const data = SECS[sid];
    const idx = ALLSEC.findIndex(x => x.id === sid);
    const prev = idx > 0 ? ALLSEC[idx - 1] : null;
    const next = idx >= 0 && idx < ALLSEC.length - 1 ? ALLSEC[idx + 1] : null;

    let h = '<div class="sec-top"><a href="#/dash">仪表盘</a><span>/</span>'
      + '<a href="#/ch/' + ch.id + '">第 ' + ch.no + " 章 " + esc(ch.short) + "</a><span>/</span><span>" + esc(s.id.replace("-", ".")) + "</span></div>";

    h += '<h1 class="sec-title">' + esc(s.title) + "</h1>";
    h += '<div class="sec-chips">' + tagPill(s.tag)
      + '<span class="pill gray">⏱ 约 ' + (s.mins || 20) + " 分钟</span>"
      + '<span class="pill gray">第 ' + ch.no + " 章 · " + esc(ch.short) + "</span>";
    (s.kp || []).slice(0, 4).forEach(k => { h += '<span class="pill gray">' + esc(k) + "</span>"; });
    h += "</div>";

    if (!data || !data.html) {
      h += '<div class="placeholder"><b>本节正文正在写入</b>第 ' + ch.no + " 章正文将在 Phase " + (ch.no <= "2" ? "2" : ch.no <= "5" ? "3" : "4")
        + " 阶段补齐。当前可先看：<br><br>"
        + '<span style="font-size:12.5px">考频标签：' + tagPillInline(s.tag) + " · 关键词：" + (s.kp || []).join(" / ") + "</span></div>";
      h += sectionFoot(sid, prev, next);
      return h;
    }

    h += '<div class="sec-body prose">' + data.html + "</div>";
    h += sectionFoot(sid, prev, next, true);
    return h;
  }

  function sectionFoot(sid, prev, next, withNote) {
    const cur = secState(sid);
    let h = "";
    if (withNote) {
      const note = (S.sec[sid] && S.sec[sid].note) || "";
      h += '<div class="note-box"><div class="note-head"><span>📝</span>我的笔记'
        + '<span class="save" id="noteTip">自动保存</span></div>'
        + '<textarea id="noteArea" placeholder="写下你的理解、口诀、易错点……（自动保存到本地）">' + esc(note) + "</textarea></div>";
    }
    h += '<div class="sec-foot"><div class="status-seg" data-sid="' + sid + '">'
      + '<button data-s="new" class="' + (cur === "new" ? "on" : "") + '"><i></i>未开始</button>'
      + '<button data-s="learning" class="' + (cur === "learning" ? "on" : "") + '"><i></i>学习中</button>'
      + '<button data-s="done" class="' + (cur === "done" ? "on" : "") + '"><i></i>已掌握</button>'
      + '<button data-s="review" class="' + (cur === "review" ? "on" : "") + '"><i></i>需复习</button>'
      + "</div>";
    h += '<div class="sec-nav">'
      + (prev ? '<a class="btn sm" href="#/ch/' + prev.ch + "/" + prev.id + '">‹ 上一节</a>' : "")
      + (next ? '<a class="btn sm pri" href="#/ch/' + next.ch + "/" + next.id + '">下一节 ›</a>' : "")
      + "</div></div>";
    return h;
  }

  /* ================= 视图：速查表 ================= */
  function viewCheat(pageId) {
    const pages = (CHEAT && CHEAT.pages) || [];
    const pg = pages.find(p => p.id === pageId) || pages[0];
    if (!pg) return '<div class="placeholder">速查表数据缺失</div>';
    let h = '<div class="sec-top"><a href="#/dash">仪表盘</a><span>/</span><span>期末救命速查页</span></div>';
    h += '<h1 class="sec-title">' + pg.icon + " " + esc(pg.title) + "</h1>";
    h += '<div class="tabs">' + pages.map(p => '<button data-cheat="' + p.id + '" class="' + (p.id === pg.id ? "on" : "") + '">' + p.icon + " " + esc(p.title) + "</button>").join("") + "</div>";
    h += '<section class="card pad no-print-pad">' + pg.html + "</section>";
    return h;
  }

  /* ================= 视图：实验室 ================= */
  const LABS = [
    { id: "list", t: "单链表指针", d: "头插 / 尾插 / 插入 / 删除 / 逆置 + 错误断链对照" },
    { id: "linear", t: "栈 · 队列 · 表达式", d: "顺序栈 / 循环队列 / 中缀转后缀" },
    { id: "kmp", t: "串 · KMP 算法", d: "1 起始 next / nextval 推导 + 主串不回退匹配步进" },
    { id: "tree", t: "二叉树 · 哈夫曼 · AVL", d: "四种遍历 + 哈夫曼树与 WPL + 先序中序还原 + AVL 四种旋转" },
    { id: "graph", t: "图 · Dijkstra & 遍历", d: "Dijkstra 单源最短路径松弛表 + BFS / DFS 遍历步进" },
    { id: "search", t: "查找 · 折半查找", d: "low / mid / high 区间缩减 + 真题比较序列验证" },
    { id: "sort", t: "排序步进", d: "插入 / 冒泡 / 选择 / 快排 / 堆排，逐趟对照大题答案" }
  ];
  function viewLab(id) {
    const lab = LABS.find(l => l.id === id) || LABS[0];
    let h = '<div class="sec-top"><a href="#/dash">仪表盘</a><span>/</span><span>可视化实验室</span></div>';
    h += '<h1 class="sec-title">' + esc(lab.t) + "</h1>";
    h += '<p class="small muted" style="margin:-6px 0 14px">' + esc(lab.d) + "</p>";
    h += '<div class="lab-tabs">' + LABS.map(l => '<button data-lab="' + l.id + '" class="' + (l.id === lab.id ? "on" : "") + '">' + esc(l.t) + "</button>").join("") + "</div>";
    h += '<div id="labHost"></div>';
    return h;
  }

  /* ================= 视图：真题 ================= */
  function viewExamList() {
    let h = '<div class="sec-top"><a href="#/dash">仪表盘</a><span>/</span><span>真题模拟</span></div>';
    h += '<h1 class="sec-title">真题模拟考区</h1>';
    h += '<p class="small muted" style="margin:-6px 0 16px">按 <b>120 分钟</b>计时。交卷后客观题自动判分，填空/算法/应用题给出<b>参考答案 + 评分点</b>由你逐题自评，再按章统计得分；答错的客观题自动排进艾宾浩斯复习队列。</p>';
    h += '<div class="exam-list">';
    (EXAMS ? EXAMS.papers : []).forEach(p => {
      const rec = S.exams[p.id];
      h += '<div class="exam-card"><h4>' + esc(p.name) + "</h4>";
      h += '<div class="meta"><span>' + p.total + " 分</span><span>" + p.minutes + " 分钟</span>"
        + "<span>" + (p.ready ? "可模拟" : "速览") + "</span></div>";
      h += '<div class="small muted" style="font-size:11.8px">' + esc(p.note || "") + "</div>";
      if (rec) {
        h += '<div class="bar-line"><i style="width:' + Math.round(rec.score / p.total * 100) + '%"></i></div>';
        h += '<div class="small"><b style="color:var(--purple)">' + rec.score + "</b> / " + p.total + " 分 · " + fmt(rec.ts) + " 完成</div>";
      }
      h += '<div style="display:flex;gap:6px;margin-top:4px">'
        + (p.ready ? '<a class="btn sm pri" href="#/exam/' + p.id + '">' + (rec ? "再考一次" : "开始模拟") + "</a>" : "")
        + '<a class="btn sm" href="#/exam/' + p.id + '">看题目</a></div>';
      h += "</div>";
    });
    h += "</div>";
    return h;
  }

  let EXAM_RUN = null;

  function viewExamRun(id) {
    const p = (EXAMS.papers || []).find(x => x.id === id);
    if (!p) return '<div class="placeholder">未找到该试卷</div>';
    if (!p.ready) return viewExamPreview(p);

    if (!EXAM_RUN || EXAM_RUN.id !== id) {
      EXAM_RUN = { id: id, at: Date.now(), answers: {}, self: {}, submitted: false };
    }
    const left = p.minutes * 60 - Math.floor((Date.now() - EXAM_RUN.at) / 1000);

    let h = '<div class="sec-top"><a href="#/exam">真题模拟</a><span>/</span><span>' + esc(p.short) + "</span></div>";
    h += '<h1 class="sec-title" style="margin-bottom:8px">' + esc(p.name) + "</h1>";
    h += '<div class="exam-run"><div>';
    p.sections.forEach((sec, si) => {
      h += '<h3 class="sec-h" style="margin-top:22px">' + esc(sec.title) + "</h3>";
      sec.items.forEach((it) => {
        const key = si + "-" + it.no;
        const ans = EXAM_RUN.answers[key];
        const cls = it.tag ? "" : "";
        h += '<div class="eq" data-key="' + key + '" id="eq-' + key + '">';
        h += '<div class="eq-h"><span class="no">' + it.no + "</span><span>" + esc(it.q).replace(/\n/g, "<br>") + '</span><span class="eq-src">' + esc(chName(it.tag)) + "</span></div>";
        const done = EXAM_RUN.submitted;
        const mine = EXAM_RUN.answers[key];
        const max = it.score != null ? it.score : (sec.per != null ? sec.per : 1);
        if (sec.type === "choice") {
          h += '<div class="q-opts" style="padding:0">';
          it.opts.forEach((o, oi) => {
            const k = "ABCD"[oi];
            let c = "";
            if (ans === k) c += " on";
            if (done) {
              c += " locked";
              if (k === it.ans) c += " right";
              else if (mine === k) c += " wrong";
            }
            h += '<button class="q-opt' + c + '" data-pick="' + key + '" data-k="' + k + '">'
              + '<span class="k">' + k + "</span><span>" + esc(o) + "</span></button>";
          });
          h += "</div>";
        } else if (sec.type === "judge") {
          h += '<div class="q-opts" style="padding:0;flex-direction:row;gap:8px">';
          ["对", "错"].forEach(k => {
            let c = "";
            if (ans === k) c += " on";
            if (done) {
              c += " locked";
              if (k === it.ans) c += " right";
              else if (mine === k) c += " wrong";
            }
            h += '<button class="q-opt' + c + '" style="flex:0 0 96px" data-pick="' + key + '" data-k="' + k + '"><span class="k">' + (k === "对" ? "√" : "×") + "</span><span>" + k + "</span></button>";
          });
          h += "</div>";
        } else {
          h += '<textarea data-text="' + key + '" placeholder="在这里作答（也可以只在纸上写，交卷后对照参考答案自评）">' + esc(EXAM_RUN.answers[key] || "") + "</textarea>";
        }

        if (done) {
          if (sec.type === "choice" || sec.type === "judge") {
            h += '<div class="eq-res ' + (mine === it.ans ? "ok" : "no") + '">你的作答 <b>' + (mine ? esc(mine) : "未答")
              + '</b>　·　正确答案 <b>' + esc(it.ans) + "</b>　" + (mine === it.ans ? "✔" : "✘") + "</div>";
            if (it.exp) h += '<div class="eq-exp"><b>解析</b>　' + fmtText(it.exp) + "</div>";
          } else {
            const sc = EXAM_RUN.self[key];
            h += '<div class="eq-ref"><div class="rh">参考答案与评分点</div><div class="rb">' + fmtText(it.ans) + "</div>";
            if (it.points && it.points.length) {
              h += '<ul class="pt">' + it.points.map(x => "<li>" + fmtText(x) + "</li>").join("") + "</ul>";
            }
            if (it.warn) h += '<div class="warn-in"><b>注意</b>　' + fmtText(it.warn) + "</div>";
            h += "</div>";
            h += '<div class="eq-self"><span class="lb">自评</span><div class="picks">';
            for (let v = 0; v <= max; v++) {
              h += '<button class="sp' + (sc === v ? " on" : "") + '" data-self="' + key + '" data-v="' + v + '">' + v + "</button>";
            }
            h += '</div><span class="small muted">满分 ' + max + " 分 · 按上面评分点给自己打分</span></div>";
          }
        }
        h += "</div>";
      });
    });
    h += "</div>";

    // 侧栏计时器
    h += '<div class="exam-timer no-print"><div><div class="tm' + (left < 600 ? " warn" : "") + '" id="examClock">'
      + fmtClock(Math.max(0, left)) + '</div><div class="sub">剩余时间</div></div>'
      + '<button class="btn pri" id="btnSubmitExam" style="width:100%;margin-top:12px">交卷判分</button>'
      + '<button class="btn sm" id="btnQuitExam" style="width:100%;margin-top:6px">放弃</button>'
      + '<div class="small muted" style="margin-top:10px;font-size:11px;text-align:left">客观题自动判分；填空/算法/应用题给参考答案，由你自评打分。</div></div>';
    h += "</div>";

    if (EXAM_RUN.submitted) h += renderExamReport(p);
    return h;
  }

  function viewExamPreview(p) {
    let h = '<div class="sec-top"><a href="#/exam">真题模拟</a><span>/</span><span>' + esc(p.short) + "</span></div>";
    h += '<h1 class="sec-title">' + esc(p.name) + "</h1>";
    h += '<div class="warn" style="border-left:3px solid #F59E0B;background:rgba(245,158,11,.07);padding:12px 16px;border-radius:0 12px 12px 0;font-size:13px;color:#7a4a05">'
      + "<b>本卷暂未开放计时模拟。</b>下面先提供「考点结构速览」，方便你按题型复习。</div>";
    h += '<section class="card pad"><div class="tb-wrap"><table class="tb"><thead><tr><th>题型</th><th>考点分布</th></tr></thead><tbody>';
    (p.outline || []).forEach(o => { h += "<tr><td><b>" + esc(o.t) + "</b></td><td>" + esc(o.kp) + "</td></tr>"; });
    h += "</tbody></table></div></section>";
    return h;
  }

  function chName(tag) {
    const map = { ch0: "第0章", ch1: "第1章", ch2: "第2章", ch3: "第3章", ch4: "第4章", ch5: "第5章", ch6: "第6章", ch7: "第7章", ch8: "第8章" };
    return map[tag] || "";
  }
  function fmtClock(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function renderExamReport(p) {
    const r = EXAM_RUN.report;
    if (!r) return "";
    let h = '<section class="card pad" style="margin-top:18px" id="examReport">';
    h += '<div class="sec-h"><span class="ico">📋</span>成绩单</div>';
    h += '<div class="kpis" style="grid-template-columns:repeat(3,1fr)">'
      + '<div class="kpi p"><b>' + r.score + "</b><span>总分 / " + p.total + "</span></div>"
      + '<div class="kpi g"><b>' + r.objRight + "/" + r.objTotal + "</b><span>客观题正确</span></div>"
      + '<div class="kpi a"><b>' + r.used + "</b><span>用时（分钟）</span></div></div>";
    h += '<h4 style="font-size:13.5px;margin:14px 0 8px">按章得分</h4><div class="tb-wrap"><table class="tb"><thead><tr><th>章节</th><th class="c">得分</th><th class="c">满分</th><th class="c">得分率</th></tr></thead><tbody>';
    Object.keys(r.byCh).sort().forEach(ch => {
      const v = r.byCh[ch];
      const pct = v.max ? Math.round(v.got / v.max * 100) : 0;
      h += "<tr><td>" + chName(ch) + "</td><td class='c'>" + v.got + "</td><td class='c'>" + v.max + "</td><td class='c'>"
        + '<b style="color:' + (pct >= 80 ? "#059669" : pct >= 60 ? "#b45309" : "#be123c") + '">' + pct + "%</b></td></tr>";
    });
    h += "</tbody></table></div>";
    h += '<div style="display:flex;gap:8px;margin-top:14px"><a class="btn" href="#/exam">返回列表</a>'
      + '<button class="btn pri" id="btnRetake">再考一次</button>'
      + '<a class="btn" href="#/wrong">去错题本（' + S.wrong.filter(w => !w.ok).length + "）</a></div>";
    h += "</section>";
    return h;
  }

  // 纯计分：客观题自动判、主观题取自评分。不改任何状态，供「自评后重算」复用
  function gradePaper(p) {
    const r = { score: 0, objRight: 0, objTotal: 0, byCh: {}, used: Math.round((Date.now() - EXAM_RUN.at) / 60000) };
    p.sections.forEach((sec, si) => {
      sec.items.forEach(it => {
        const key = si + "-" + it.no;
        const max = it.score != null ? it.score : (sec.per != null ? sec.per : 1);
        if (!r.byCh[it.tag]) r.byCh[it.tag] = { got: 0, max: 0 };
        r.byCh[it.tag].max += max;
        if (sec.type === "choice" || sec.type === "judge") {
          r.objTotal++;
          if (EXAM_RUN.answers[key] === it.ans) { r.objRight++; r.byCh[it.tag].got += max; }
        } else {
          r.byCh[it.tag].got += (EXAM_RUN.self[key] || 0);
        }
      });
    });
    Object.keys(r.byCh).forEach(k => { r.score += r.byCh[k].got; });
    r.score = Math.round(r.score * 10) / 10;
    return r;
  }

  function doSubmit() {
    const p = (EXAMS.papers || []).find(x => x.id === EXAM_RUN.id);
    if (!p || EXAM_RUN.submitted) return;
    const r = gradePaper(p);
    let wrongCount = 0;
    p.sections.forEach((sec, si) => {
      if (sec.type !== "choice" && sec.type !== "judge") return;
      sec.items.forEach(it => {
        const key = si + "-" + it.no;
        const mine = EXAM_RUN.answers[key];
        if (mine && mine !== it.ans) {
          wrongCount++;
          addWrong({ sid: EXAM_RUN.id + "-" + key, ch: it.tag, chName: chName(it.tag), q: it.q, opts: it.opts, ans: it.ans, mine: mine, kp: it.kp });
        }
      });
    });
    EXAM_RUN.report = r; EXAM_RUN.submitted = true;
    S.exams[p.id] = { score: r.score, ts: Date.now() };
    saveNow();
    render();
    const subjective = p.sections.some(s => s.type !== "choice" && s.type !== "judge");
    if (wrongCount) toast("已收录 " + wrongCount + " 道错题" + (subjective ? "，主观题请对照答案自评" : "，按艾宾浩斯排期复习"));
    else toast(subjective ? "已交卷，主观题请对照答案自评打分" : "交卷完成");
  }

  // 自评打分：写入后立即重算总分并刷新成绩单
  function setSelfScore(key, v) {
    const p = (EXAMS.papers || []).find(x => x.id === EXAM_RUN.id);
    if (!p || !EXAM_RUN.submitted) return;
    EXAM_RUN.self[key] = v;
    const r = gradePaper(p);
    EXAM_RUN.report = r;
    S.exams[p.id] = { score: r.score, ts: S.exams[p.id] ? S.exams[p.id].ts : Date.now() };
    saveNow();
    render();
  }

  /* ================= 视图：错题本 ================= */
  function viewWrong() {
    const due = dueList();
    const rest = S.wrong.filter(w => !w.ok && w.due > Date.now());
    const done = S.wrong.filter(w => w.ok);
    let h = '<div class="sec-top"><a href="#/dash">仪表盘</a><span>/</span><span>错题本</span></div>';
    h += "<h1 class=\"sec-title\">错题本 · 艾宾浩斯复习</h1>";
    h += '<p class="small muted" style="margin:-6px 0 14px">答错的题会在 <b>1 / 2 / 4 / 7 / 15 天</b>后自动提醒。点「记得」推进到下一轮，点「忘了」回到第 1 轮。</p>';

    h += '<h3 class="sec-h">⏰ 今天该复习（' + due.length + "）</h3>";
    if (!due.length) h += '<div class="card pad"><div class="empty">今天没有到期的错题，去刷两套真题吧。</div></div>';
    due.forEach(w => { h += wrongCard(w, true); });

    h += '<h3 class="sec-h" style="margin-top:26px">📚 已排期（' + rest.length + "）</h3>";
    if (!rest.length) h += '<div class="card pad"><div class="empty">暂无</div></div>';
    rest.sort((a, b) => a.due - b.due).slice(0, 30).forEach(w => { h += wrongCard(w, false); });

    if (done.length) {
      h += '<h3 class="sec-h" style="margin-top:26px">✅ 已掌握（' + done.length + "）</h3>";
      h += '<div class="card pad" style="font-size:12.5px;color:var(--ink3)">' + done.slice(-8).map(w => esc((w.q || "").slice(0, 22))).join(" · ") + "</div>";
    }
    return h;
  }
  function wrongCard(w, isDue) {
    const left = Math.ceil((w.due - Date.now()) / DAY);
    const cls = isDue ? "now" : left <= 1 ? "soon" : "later";
    const txt = isDue ? "今天" : left <= 0 ? "已到期" : left + " 天后";
    let h = '<div class="wb-item"><div class="q">' + esc(w.q) + "</div>";
    if (w.opts) h += '<div class="small muted" style="margin-bottom:6px">' + w.opts.map((o, i) => "ABCD"[i] + ". " + esc(o)).join("　") + "</div>";
    h += '<div class="why">你的答案 <b style="color:#be123c">' + esc(w.mine) + "</b> · 正确答案 <b style=\"color:#059669\">" + esc(w.ans) + "</b></div>";
    h += '<div class="row"><span class="due ' + cls + '">' + txt + "</span>"
      + '<span>' + esc(w.chName || "") + "</span><span>第 " + ((w.box || 0) + 1) + " / " + EB.length + " 轮</span>"
      + '<span style="margin-left:auto;display:flex;gap:6px">'
      + '<button class="btn tiny js-remember" data-id="' + esc(w.id) + '">记得 ✓</button>'
      + '<button class="btn tiny js-forget" data-id="' + esc(w.id) + '">忘了 ✗</button></span></div>';
    h += "</div>";
    return h;
  }

  /* ================= 视图：设置 ================= */
  function viewSettings() {
    let h = '<div class="sec-top"><a href="#/dash">仪表盘</a><span>/</span><span>设置</span></div>';
    h += '<h1 class="sec-title">设置 · 同步 · 备份</h1>';
    h += '<section class="card pad"><div class="sec-h"><span class="ico">🎯</span>学习计划</div>';
    h += '<div class="set-row"><div class="lb"><b>考试日期</b><span>用于首页倒计时（默认 2027-01-10）</span></div>'
      + '<input type="date" id="setExamDate" value="' + esc(S.meta.examDate) + '"></div>';
    h += '<div class="set-row"><div class="lb"><b>每日目标（小节）</b><span>仅用于激励显示</span></div>'
      + '<input type="number" id="setGoal" min="1" max="10" value="' + (S.meta.dailyGoal || 2) + '" style="min-width:90px;max-width:100px"></div>';
    h += "</section>";

    h += '<section class="card pad" style="margin-top:16px"><div class="sec-h"><span class="ico">🎨</span>外观</div>';
    h += '<div class="set-row"><div class="lb"><b>主题</b><span>浅色 / 深色 / 护眼</span></div>'
      + '<div class="seg" style="height:34px"><button data-theme-set="light" title="浅色" style="width:38px">☀</button>'
      + '<button data-theme-set="dark" title="深色" style="width:38px">☾</button><button data-theme-set="eye" title="护眼" style="width:38px">◐</button></div></div>';
    h += '<div class="set-row"><div class="lb"><b>考前冲刺模式</b><span>隐藏类比与拓展，只留考频标签、SOP、模板</span></div>'
      + '<button class="btn" id="setSprint">' + (S.ui.sprint ? "已开启，点击关闭" : "开启冲刺模式") + "</button></div>";
    h += "</section>";

    h += '<section class="card pad" style="margin-top:16px"><div class="sec-h"><span class="ico">💾</span>数据备份</div>';
    h += '<div class="set-row"><div class="lb"><b>导出 JSON</b><span>把全部进度、笔记、错题导出成一个文件</span></div>'
      + '<button class="btn" id="btnExport">导出</button></div>';
    h += '<div class="set-row"><div class="lb"><b>导入 JSON</b><span>恢复学习记录（会覆盖当前数据）</span></div>'
      + '<button class="btn" id="btnImport">选择文件</button><input type="file" id="importFile" accept="application/json" hidden></div>';
    h += '<div class="set-row"><div class="lb"><b>清空全部数据</b><span>不可恢复，请先导出备份</span></div>'
      + '<button class="btn" id="btnReset" style="color:#be123c;border-color:rgba(244,63,94,.4)">清空</button></div>';
    h += "</section>";

    h += '<section class="card pad" style="margin-top:16px"><div class="sec-h"><span class="ico">☁️</span>跨设备云同步</div>';
    h += '<div class="set-row"><div class="lb"><b>全站统一同步</b><span>与总目录、线代、概率论、操作系统等 <b>6 门课共用同一个 Gist</b>，只需配置一次 Token。'
      + '进度、错题、笔记、题库掌握标记都会一起同步，旧设备不会覆盖新进度。</span></div>'
      + '<button class="btn pri" id="btnOpenSync">打开云同步面板</button></div>';
    h += '<div class="set-row"><div class="lb"><b>免 Token 快传</b><span>不想配 Token？用同步口令或导出 .json 文件，在另一台设备粘贴导入即可。</span></div>'
      + '<button class="btn" id="btnOpenSyncAlt">口令 / 文件快传</button></div>';
    h += "</section>";
    return h;
  }

  /* ================= 视图：全量题库（真题 + 566课堂实验 + 教材习题 + 章节自测） ================= */
  const BANK_TYPE_LABEL = { choice: "单选题", judge: "判断题", blank: "填空题", apply: "简答/应用", algo: "算法/代码" };
  const BANK_SRC_LABEL = { exam: "历年真题", lab: "课堂实验566题", xiti: "教材习题答案", chapter: "章节随堂自测" };

  function buildAllBank() {
    const list = [];
    // 1. 汇入 5 套历年期末真题
    ((EXAMS && EXAMS.papers) || []).forEach(p => {
      (p.sections || []).forEach((sec, si) => {
        (sec.items || []).forEach((it, ii) => {
          list.push({
            id: "exam-" + p.id + "-" + si + "-" + ii,
            src: "exam",
            srcLabel: p.short || p.name,
            paper: p.id,
            paperName: p.short || p.name,
            group: (p.short || p.name) + " · " + sec.title,
            ch: it.tag || "ch1",
            type: sec.type || "apply",
            no: it.no || String(ii + 1),
            kp: it.kp || "",
            q: it.q || "",
            opts: it.opts || null,
            ans: it.ans || "",
            exp: it.exp || "",
            points: it.points || null,
            warn: it.warn || ""
          });
        });
      });
    });
    // 2. 汇入 566 课堂实验 + 教材课后习题 + 章节随堂自测
    QBANK_RAW.forEach(it => {
      list.push(Object.assign({
        paper: "",
        paperName: "",
        kp: "",
        opts: null,
        exp: "",
        points: null,
        warn: ""
      }, it));
    });
    return list;
  }
  const ALL_BANK = buildAllBank();
  const BANK_MAP = {};
  ALL_BANK.forEach(it => { BANK_MAP[it.id] = it; });

  /* 题库掌握标记：存 { st, ts } 以便云同步按时间戳判新旧；
     兼容早期版本的纯字符串格式。 */
  function bankStatus(id) {
    const v = S.qbank && S.qbank[id];
    if (!v) return "none";
    if (typeof v === "object") return v.st || "none";
    return v;
  }
  function bankSet(id, st) { S.qbank[id] = { st: st, ts: Date.now() }; }
  function bankStats(arr) {
    const src = arr || ALL_BANK;
    let mastered = 0, weak = 0;
    src.forEach(it => {
      const st = bankStatus(it.id);
      if (st === "mastered") mastered++;
      else if (st === "weak") weak++;
    });
    return { total: src.length, mastered, weak, none: src.length - mastered - weak, unmastered: src.length - mastered };
  }

  const BANK_UI = {
    src: "all",       // all | exam | exam:<paperId> | lab | xiti | chapter
    ch: "all",        // all | ch0..ch8
    type: "all",      // all | choice | judge | blank | apply | algo
    status: "all",    // all | unmastered | weak | mastered | none
    kw: "",
    page: 1,
    perPage: 20,
    randomIds: null,  // 随机抽题模式下的 id 列表
    showAllAns: false,
    picked: {}        // { [id]: "A"|"对" } 当前会话选中的答案
  };

  function filterBank() {
    let arr = BANK_UI.randomIds
      ? BANK_UI.randomIds.map(id => BANK_MAP[id]).filter(Boolean)
      : ALL_BANK;
    const kw = (BANK_UI.kw || "").trim().toLowerCase();
    return arr.filter(it => {
      if (BANK_UI.src !== "all") {
        if (BANK_UI.src.indexOf("exam:") === 0) {
          if (it.src !== "exam" || it.paper !== BANK_UI.src.slice(5)) return false;
        } else if (it.src !== BANK_UI.src) return false;
      }
      if (BANK_UI.ch !== "all" && it.ch !== BANK_UI.ch) return false;
      if (BANK_UI.type !== "all" && it.type !== BANK_UI.type) return false;
      const st = bankStatus(it.id);
      if (BANK_UI.status === "unmastered" && st === "mastered") return false;
      if (BANK_UI.status === "weak" && st !== "weak") return false;
      if (BANK_UI.status === "mastered" && st !== "mastered") return false;
      if (BANK_UI.status === "none" && st !== "none") return false;
      if (kw) {
        const hay = (it.q + " " + (it.group || "") + " " + (it.kp || "") + " " + (it.ans || "")).toLowerCase();
        if (hay.indexOf(kw) < 0) return false;
      }
      return true;
    });
  }

  function renderBankCard(it, idx) {
    const st = bankStatus(it.id);
    const picked = BANK_UI.picked[it.id] || "";
    const showAns = BANK_UI.showAllAns || !!picked;
    const chLabel = chName(it.ch) || it.ch;
    const srcTag = it.src === "exam" ? "真题 · " + it.paperName : (BANK_SRC_LABEL[it.src] || it.srcLabel);
    const typeTag = BANK_TYPE_LABEL[it.type] || it.type;

    let h = '<article class="card bank-card st-' + st + '" data-bid="' + esc(it.id) + '">';
    h += '<div class="bk-head">'
      + '<span class="bk-idx">#' + (idx + 1) + '</span>'
      + '<span class="bk-tag src-' + esc(it.src) + '">' + esc(srcTag) + '</span>'
      + '<span class="bk-tag ch">' + esc(chLabel) + '</span>'
      + '<span class="bk-tag tp">' + esc(typeTag) + '</span>'
      + (it.kp ? '<span class="bk-tag kp">' + esc(it.kp) + '</span>' : '')
      + (it.src === "lab" && it.group ? '<span class="bk-tag kp">' + esc(it.group.split("·").pop().trim()) + '</span>' : '')
      + '<span class="bk-st-badge st-' + st + '">' + (st === "mastered" ? "✓ 已掌握" : st === "weak" ? "✗ 没掌握" : "未标记") + '</span>'
      + '</div>';

    h += '<div class="bk-q">' + fmtText(it.q) + '</div>';

    if (it.type === "choice" && it.opts && it.opts.length) {
      h += '<div class="bk-opts">';
      it.opts.forEach((o, i) => {
        const k = "ABCD"[i] || String(i + 1);
        let cls = "bk-opt";
        if (picked) {
          if (k === it.ans) cls += " right";
          else if (k === picked) cls += " wrong";
        }
        h += '<button type="button" class="' + cls + '" data-bk-opt="' + k + '"><b>' + k + '</b><span>' + fmtText(o) + '</span></button>';
      });
      h += '</div>';
    } else if (it.type === "judge") {
      h += '<div class="bk-opts judge">';
      ["对", "错"].forEach(k => {
        let cls = "bk-opt";
        if (picked) {
          if (k === it.ans) cls += " right";
          else if (k === picked) cls += " wrong";
        }
        h += '<button type="button" class="' + cls + '" data-bk-opt="' + k + '"><b>' + (k === "对" ? "✓" : "✗") + '</b><span>' + k + '</span></button>';
      });
      h += '</div>';
    }

    h += '<div class="bk-ans-box' + (showAns ? " show" : "") + '">';
    if (picked && (it.type === "choice" || it.type === "judge")) {
      const ok = picked === it.ans;
      h += '<div class="bk-judge-res ' + (ok ? "ok" : "bad") + '">'
        + (ok ? "✓ 回答正确" : "✗ 你选了 " + esc(picked) + "，正确答案：" + esc(it.ans))
        + '</div>';
    }
    h += '<div class="bk-ans-line"><b>参考答案：</b><div class="bk-ans-body">' + fmtText(it.ans) + '</div></div>';
    if (it.exp && it.exp !== it.ans) {
      h += '<div class="bk-exp-line"><b>解析：</b><div class="bk-ans-body">' + fmtText(it.exp) + '</div></div>';
    }
    if (it.points && it.points.length) {
      h += '<div class="bk-pts"><b>评分要点：</b><ul>' + it.points.map(p => '<li>' + fmtText(p) + '</li>').join("") + '</ul></div>';
    }
    if (it.warn) {
      h += '<div class="bk-warn">⚠️ ' + esc(it.warn) + '</div>';
    }
    h += '</div>';

    h += '<div class="bk-foot">'
      + '<button type="button" class="btn sm bk-toggle-ans">' + (showAns ? "🙈 隐藏答案" : "👁 显示答案") + '</button>'
      + '<div class="bk-mark-grp">'
      + '<button type="button" class="btn sm bk-mark' + (st === "mastered" ? " on-ok" : "") + '" data-bk-mark="mastered">✓ 已掌握</button>'
      + '<button type="button" class="btn sm bk-mark' + (st === "weak" ? " on-bad" : "") + '" data-bk-mark="weak">✗ 没掌握</button>'
      + '</div></div>';
    h += '</article>';
    return h;
  }

  function renderBankListHtml() {
    const filtered = filterBank();
    const total = filtered.length;
    const pages = Math.max(1, Math.ceil(total / BANK_UI.perPage));
    if (BANK_UI.page > pages) BANK_UI.page = pages;
    const start = (BANK_UI.page - 1) * BANK_UI.perPage;
    const slice = filtered.slice(start, start + BANK_UI.perPage);
    const fStats = bankStats(filtered);

    let h = '<div class="bk-bar">'
      + '<div class="bk-bar-info">命中 <b>' + total + '</b> 题'
      + (BANK_UI.randomIds ? ' <span class="bk-rand-tag">🎲 随机抽题模式</span>' : '')
      + ' · 已掌握 <b class="c-ok">' + fStats.mastered + '</b> · 没掌握 <b class="c-bad">' + fStats.weak + '</b> · 未标记 <b>' + fStats.none + '</b></div>'
      + '<div class="bk-bar-acts">'
      + '<button type="button" class="btn sm" id="bkRandBtn">' + (BANK_UI.randomIds ? "恢复顺序" : "🎲 随机20题") + '</button>'
      + '<button type="button" class="btn sm" id="bkAllAnsBtn">' + (BANK_UI.showAllAns ? "🙈 全部隐藏答案" : "👁 全部显示答案") + '</button>'
      + '<button type="button" class="btn sm" id="bkResetBtn">重置筛选</button>'
      + '</div></div>';

    if (!slice.length) {
      h += '<div class="card pad empty">当前筛选条件下没有题目，试试放宽筛选条件或点击「重置筛选」。</div>';
    } else {
      h += '<div class="bk-list">' + slice.map((it, i) => renderBankCard(it, start + i)).join("") + '</div>';
      if (pages > 1) {
        h += '<div class="bk-pager">'
          + '<button type="button" class="btn sm" data-bk-page="' + (BANK_UI.page - 1) + '"' + (BANK_UI.page <= 1 ? ' disabled' : '') + '>← 上一页</button>'
          + '<span class="bk-pg-txt">第 <b>' + BANK_UI.page + '</b> / ' + pages + ' 页（共 ' + total + ' 题）</span>'
          + '<button type="button" class="btn sm" data-bk-page="' + (BANK_UI.page + 1) + '"' + (BANK_UI.page >= pages ? ' disabled' : '') + '>下一页 →</button>'
          + '</div>';
      }
    }
    return h;
  }

  function viewBank() {
    const st = bankStats();
    const pct = st.total ? Math.round(st.mastered / st.total * 100) : 0;
    const papers = (EXAMS && EXAMS.papers) || [];
    const examCnt = ALL_BANK.filter(x => x.src === "exam").length;
    const labCnt = ALL_BANK.filter(x => x.src === "lab").length;
    const xitiCnt = ALL_BANK.filter(x => x.src === "xiti").length;
    const chapCnt = ALL_BANK.filter(x => x.src === "chapter").length;

    let h = '<div class="bank-page" id="bankPage">';
    h += '<div class="crumbs"><a href="#/dash">仪表盘</a> / <span>全量题库</span></div>';
    h += '<section class="card bank-hero">';
    h += '<div class="bank-hero-top"><div>'
      + '<h1 class="sec-title" style="margin:0">📚 全量题库</h1>'
      + '<p class="muted small" style="margin-top:6px">汇总 5 套历年真题（' + examCnt + '）+ 课堂实验客观题（' + labCnt + '）+ 教材课后习题答案（' + xitiCnt + '）+ 章节自测（' + chapCnt + '），共 <b>' + st.total + '</b> 题。答案默认隐藏，支持随时标记已掌握 / 没掌握。</p>'
      + '</div><div class="bank-hero-ring">' + ring(pct) + '</div></div>';
    h += '<div class="bank-kpis">'
      + '<div class="bk-kpi"><b id="bkStatTotal">' + st.total + '</b><span>总题数</span></div>'
      + '<div class="bk-kpi ok"><b id="bkStatMastered">' + st.mastered + '</b><span>已掌握</span></div>'
      + '<div class="bk-kpi bad"><b id="bkStatWeak">' + st.weak + '</b><span>没掌握</span></div>'
      + '<div class="bk-kpi"><b id="bkStatUnmastered">' + st.unmastered + '</b><span>未掌握合计</span></div>'
      + '</div></section>';

    // 多维筛选面板
    h += '<section class="card bank-filters">';
    h += '<div class="bk-f-grid">'
      + '<label class="bk-f-item"><span>来源 / 试卷</span><select id="bkSrc">'
      + '<option value="all"' + (BANK_UI.src === "all" ? " selected" : "") + '>全部来源（' + st.total + '题）</option>'
      + '<option value="exam"' + (BANK_UI.src === "exam" ? " selected" : "") + '>全部 5 套历年真题（' + examCnt + '题）</option>'
      + papers.map(p => '<option value="exam:' + esc(p.id) + '"' + (BANK_UI.src === "exam:" + p.id ? " selected" : "") + '>└ 真题 · ' + esc(p.short) + '</option>').join("")
      + '<option value="lab"' + (BANK_UI.src === "lab" ? " selected" : "") + '>课堂实验客观题（' + labCnt + '题）</option>'
      + '<option value="xiti"' + (BANK_UI.src === "xiti" ? " selected" : "") + '>教材课后习题答案（' + xitiCnt + '题）</option>'
      + '<option value="chapter"' + (BANK_UI.src === "chapter" ? " selected" : "") + '>章节随堂自测（' + chapCnt + '题）</option>'
      + '</select></label>';

    h += '<label class="bk-f-item"><span>章节</span><select id="bkCh">'
      + '<option value="all"' + (BANK_UI.ch === "all" ? " selected" : "") + '>全部章节</option>'
      + (SYL.chapters || []).map(c => '<option value="' + esc(c.id) + '"' + (BANK_UI.ch === c.id ? " selected" : "") + '>第' + c.no + '章 · ' + esc(c.short) + '</option>').join("")
      + '</select></label>';

    h += '<label class="bk-f-item"><span>题型</span><select id="bkType">'
      + '<option value="all"' + (BANK_UI.type === "all" ? " selected" : "") + '>全部题型</option>'
      + '<option value="choice"' + (BANK_UI.type === "choice" ? " selected" : "") + '>单选题</option>'
      + '<option value="judge"' + (BANK_UI.type === "judge" ? " selected" : "") + '>判断题</option>'
      + '<option value="blank"' + (BANK_UI.type === "blank" ? " selected" : "") + '>填空题</option>'
      + '<option value="apply"' + (BANK_UI.type === "apply" ? " selected" : "") + '>简答 / 应用题</option>'
      + '<option value="algo"' + (BANK_UI.type === "algo" ? " selected" : "") + '>算法 / 代码题</option>'
      + '</select></label>';

    h += '<label class="bk-f-item"><span>掌握状态</span><select id="bkStatus">'
      + '<option value="all"' + (BANK_UI.status === "all" ? " selected" : "") + '>全部状态</option>'
      + '<option value="unmastered"' + (BANK_UI.status === "unmastered" ? " selected" : "") + '>未掌握（未标记 + 没掌握）</option>'
      + '<option value="weak"' + (BANK_UI.status === "weak" ? " selected" : "") + '>没掌握（需重点复习）</option>'
      + '<option value="mastered"' + (BANK_UI.status === "mastered" ? " selected" : "") + '>已掌握</option>'
      + '<option value="none"' + (BANK_UI.status === "none" ? " selected" : "") + '>未标记</option>'
      + '</select></label>';

    h += '<label class="bk-f-item bk-f-kw"><span>关键词检索</span>'
      + '<input type="search" id="bkKw" value="' + esc(BANK_UI.kw) + '" placeholder="搜题干 / 考点 / 关卡，如 KMP、哈夫曼、ASL…">'
      + '</label></div>';

    // 快捷状态胶囊
    h += '<div class="bk-chips">'
      + [['all', '全部'], ['unmastered', '未掌握'], ['weak', '✗ 没掌握'], ['mastered', '✓ 已掌握']].map(([k, lb]) =>
        '<button type="button" class="bk-chip' + (BANK_UI.status === k ? ' on' : '') + '" data-bk-st="' + k + '">' + lb + '</button>'
      ).join("")
      + '<span class="bk-chip-sep"></span>'
      + [['all', '全部来源'], ['exam', '5套真题'], ['lab', '实验566题'], ['xiti', '教材习题'], ['chapter', '随堂自测']].map(([k, lb]) =>
        '<button type="button" class="bk-chip' + (BANK_UI.src === k ? ' on' : '') + '" data-bk-src="' + k + '">' + lb + '</button>'
      ).join("")
      + '</div></section>';

    h += '<div id="bkListWrap">' + renderBankListHtml() + '</div></div>';
    return h;
  }

  function refreshBankTopStats(root) {
    const st = bankStats();
    const pct = st.total ? Math.round(st.mastered / st.total * 100) : 0;
    const setT = (id, v) => { const el = $(id, root); if (el) el.textContent = v; };
    setT("#bkStatTotal", st.total);
    setT("#bkStatMastered", st.mastered);
    setT("#bkStatWeak", st.weak);
    setT("#bkStatUnmastered", st.unmastered);
    const rg = $(".bank-hero-ring", root);
    if (rg) rg.innerHTML = ring(pct);
    renderSidebar();
  }

  function bindBankView(root) {
    const pageEl = $("#bankPage", root);
    if (!pageEl) return;
    const rerenderList = (scrollTop) => {
      const wrap = $("#bkListWrap", pageEl);
      if (!wrap) return;
      wrap.innerHTML = renderBankListHtml();
      renderMath(wrap);
      if (scrollTop) {
        const topEl = $(".bank-filters", pageEl);
        if (topEl) topEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    const syncSelects = () => {
      const s1 = $("#bkSrc", pageEl), s2 = $("#bkCh", pageEl), s3 = $("#bkType", pageEl), s4 = $("#bkStatus", pageEl), s5 = $("#bkKw", pageEl);
      if (s1) s1.value = BANK_UI.src;
      if (s2) s2.value = BANK_UI.ch;
      if (s3) s3.value = BANK_UI.type;
      if (s4) s4.value = BANK_UI.status;
      if (s5) s5.value = BANK_UI.kw;
      $$(".bk-chip[data-bk-st]", pageEl).forEach(b => b.classList.toggle("on", b.dataset.bkSt === BANK_UI.status));
      $$(".bk-chip[data-bk-src]", pageEl).forEach(b => b.classList.toggle("on", b.dataset.bkSrc === BANK_UI.src));
    };

    ["#bkSrc", "#bkCh", "#bkType", "#bkStatus"].forEach(sel => {
      const el = $(sel, pageEl);
      if (!el) return;
      el.addEventListener("change", () => {
        BANK_UI.src = $("#bkSrc", pageEl).value;
        BANK_UI.ch = $("#bkCh", pageEl).value;
        BANK_UI.type = $("#bkType", pageEl).value;
        BANK_UI.status = $("#bkStatus", pageEl).value;
        BANK_UI.page = 1;
        BANK_UI.randomIds = null;
        syncSelects();
        rerenderList(false);
      });
    });

    const kwEl = $("#bkKw", pageEl);
    if (kwEl) {
      kwEl.addEventListener("input", debounce(() => {
        BANK_UI.kw = kwEl.value;
        BANK_UI.page = 1;
        rerenderList(false);
      }, 180));
    }

    pageEl.addEventListener("click", (e) => {
      const stChip = e.target.closest("[data-bk-st]");
      if (stChip) {
        BANK_UI.status = stChip.dataset.bkSt;
        BANK_UI.page = 1;
        syncSelects();
        rerenderList(false);
        return;
      }
      const srcChip = e.target.closest("[data-bk-src]");
      if (srcChip) {
        BANK_UI.src = srcChip.dataset.bkSrc;
        BANK_UI.page = 1;
        BANK_UI.randomIds = null;
        syncSelects();
        rerenderList(false);
        return;
      }
      if (e.target.closest("#bkRandBtn")) {
        if (BANK_UI.randomIds) {
          BANK_UI.randomIds = null;
          toast("已恢复顺序列表");
        } else {
          const pool = filterBank().slice();
          for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
          }
          BANK_UI.randomIds = pool.slice(0, 20).map(x => x.id);
          toast("已从当前筛选结果中随机抽取 " + BANK_UI.randomIds.length + " 题");
        }
        BANK_UI.page = 1;
        rerenderList(false);
        return;
      }
      if (e.target.closest("#bkAllAnsBtn")) {
        BANK_UI.showAllAns = !BANK_UI.showAllAns;
        rerenderList(false);
        return;
      }
      if (e.target.closest("#bkResetBtn")) {
        BANK_UI.src = "all"; BANK_UI.ch = "all"; BANK_UI.type = "all"; BANK_UI.status = "all";
        BANK_UI.kw = ""; BANK_UI.page = 1; BANK_UI.randomIds = null; BANK_UI.showAllAns = false;
        syncSelects();
        rerenderList(false);
        return;
      }
      const pgBtn = e.target.closest("[data-bk-page]");
      if (pgBtn && !pgBtn.disabled) {
        BANK_UI.page = Number(pgBtn.dataset.bkPage) || 1;
        rerenderList(true);
        return;
      }
      const card = e.target.closest(".bank-card");
      if (!card) return;
      const bid = card.dataset.bid;
      const item = BANK_MAP[bid];
      if (!item) return;

      // 选择题/判断题点选作答
      const optBtn = e.target.closest("[data-bk-opt]");
      if (optBtn) {
        const k = optBtn.dataset.bkOpt;
        BANK_UI.picked[bid] = k;
        const ok = k === item.ans;
        if (!ok) {
          bankSet(bid, "weak");
          addWrong({ sid: bid, ch: item.ch, chName: chName(item.ch), q: item.q, opts: item.opts, ans: item.ans, mine: k, kp: item.kp || item.group, exp: item.exp || item.ans });
          save();
          refreshBankTopStats(root);
          toast("答错了，已标记「没掌握」并加入错题本");
        } else {
          markDay(); save();
        }
        const idx = Array.from(card.parentNode.children).indexOf(card);
        const start = (BANK_UI.page - 1) * BANK_UI.perPage;
        const tmp = document.createElement("div");
        tmp.innerHTML = renderBankCard(item, start + idx);
        const nextCard = tmp.firstElementChild;
        card.replaceWith(nextCard);
        renderMath(nextCard);
        return;
      }

      // 显隐答案
      const tog = e.target.closest(".bk-toggle-ans");
      if (tog) {
        const box = $(".bk-ans-box", card);
        const on = box.classList.toggle("show");
        tog.textContent = on ? "🙈 隐藏答案" : "👁 显示答案";
        if (on) renderMath(box);
        return;
      }

      // 标记已掌握 / 没掌握
      const mk = e.target.closest("[data-bk-mark]");
      if (mk) {
        const target = mk.dataset.bkMark;
        const cur = bankStatus(bid);
        if (cur === target) {
          delete S.qbank[bid];
          toast("已取消标记");
        } else {
          bankSet(bid, target);
          markDay();
          if (target === "weak") {
            addWrong({ sid: bid, ch: item.ch, chName: chName(item.ch), q: item.q, opts: item.opts, ans: item.ans, mine: "", kp: item.kp || item.group, exp: item.exp || item.ans });
            toast("已标记「没掌握」并同步至错题本");
          } else {
            toast("✓ 已标记为「已掌握」");
          }
        }
        save();
        refreshBankTopStats(root);
        // 如果当前正按掌握状态筛选，刷新列表；否则仅就地更新卡片状态
        if (BANK_UI.status !== "all") {
          rerenderList(false);
        } else {
          const idx = Array.from(card.parentNode.children).indexOf(card);
          const start = (BANK_UI.page - 1) * BANK_UI.perPage;
          const tmp = document.createElement("div");
          tmp.innerHTML = renderBankCard(item, start + idx);
          const nextCard = tmp.firstElementChild;
          card.replaceWith(nextCard);
          renderMath(nextCard);
        }
      }
    });
  }

  /* ================= 搜索 ================= */
  let PAL_IDX = null;
  function buildIndex() {
    const idx = [];
    idx.push({ t: "全量题库（" + ALL_BANK.length + "题：真题+566实验+教材习题）", s: "支持按试卷/章节/题型/掌握状态筛选", h: "#/bank", k: "题库", keys: "题库 566 课堂实验 习题答案 刷题 未掌握 已掌握" });
    (SYL.chapters || []).forEach(ch => {
      (ch.sections || []).forEach(s => {
        idx.push({ t: s.title, s: "第 " + ch.no + " 章 · " + ch.short, h: "#/ch/" + ch.id + "/" + s.id, k: "小节", keys: (s.title + " " + (s.kp || []).join(" ") + " " + ch.title).toLowerCase() });
      });
    });
    (CHEAT ? CHEAT.pages : []).forEach(p => {
      idx.push({ t: p.title, s: "速背卡片", h: "#/cheat/" + p.id, k: "速查", keys: (p.title + " 排序 查找 复杂度 稳定性 模板 代码 手算 速记 ASL").toLowerCase() });
    });
    LABS.forEach(l => {
      idx.push({ t: l.t, s: "可视化实验室", h: "#/lab/" + l.id, k: "实验", keys: (l.t + " " + l.d + " 可视化 动画 演示").toLowerCase() });
    });
    (EXAMS ? EXAMS.papers : []).forEach(p => {
      idx.push({ t: p.name, s: p.ready ? "可模拟" : "速览", h: "#/exam/" + p.id, k: "真题", keys: (p.name + " 真题 试卷 " + (p.short)).toLowerCase() });
      if (p.sections) p.sections.forEach(sec => sec.items.forEach(it => {
        idx.push({ t: (it.q || "").slice(0, 60), s: p.short + " · " + sec.title.slice(0, 8), h: "#/exam/" + p.id, k: "真题", keys: ((it.q || "") + " " + (it.kp || "")).toLowerCase() });
      }));
    });
    ["单链表 逆置", "哈夫曼树 WPL", "哈希 ASL", "快速排序 第一趟", "Prim 最小生成树", "Dijkstra 最短路径", "next 数组", "线索二叉树", "拓扑排序", "关键路径"].forEach(k => {
      const t = k.split(" ")[0];
      idx.push({ t: k, s: "考点入口", h: "#/cheat/algo", k: "考点", keys: k.toLowerCase() });
    });
    return idx;
  }
  let palSel = 0, palRows = [];
  function openPalette() {
    if (!PAL_IDX) PAL_IDX = buildIndex();
    $("#palette").hidden = false;
    const inp = $("#palInput"); inp.value = ""; inp.focus();
    searchPalette("");
  }
  function closePalette() { $("#palette").hidden = true; }
  function searchPalette(q) {
    if (!PAL_IDX) PAL_IDX = buildIndex();
    q = (q || "").trim().toLowerCase();
    let rows = PAL_IDX;
    if (q) {
      const words = q.split(/\s+/);
      rows = PAL_IDX.filter(r => words.every(w => r.keys.indexOf(w) >= 0));
      if (!rows.length) rows = PAL_IDX.filter(r => q.split("").every(c => r.keys.indexOf(c) >= 0)).slice(0, 12);
    } else rows = PAL_IDX.filter(r => r.k === "小节").slice(0, 10);

    palRows = rows.slice(0, 24); palSel = 0;
    const list = $("#palList");
    if (!palRows.length) { list.innerHTML = '<div class="empty">没有匹配结果</div>'; return; }
    list.innerHTML = palRows.map((r, i) => {
      let t = esc(r.t);
      if (q) { const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"); t = t.replace(re, "<mark>$1</mark>"); }
      return '<div class="pal-item' + (i === 0 ? " on" : "") + '" data-i="' + i + '"><span class="k">' + esc(r.k) + "</span>"
        + '<span class="t">' + t + '</span><span class="s">' + esc(r.s) + "</span></div>";
    }).join("");
  }
  function palMove(d) {
    if (!palRows.length) return;
    palSel = (palSel + d + palRows.length) % palRows.length;
    $$("#palList .pal-item").forEach((el, i) => el.classList.toggle("on", i === palSel));
    const cur = $$("#palList .pal-item")[palSel]; if (cur) cur.scrollIntoView({ block: "nearest" });
  }
  function palOpen() {
    const r = palRows[palSel]; if (!r) return;
    closePalette(); location.hash = r.h;
  }

  /* ================= 交互绑定（事件委托） ================= */
  function bindGlobal() {
    document.addEventListener("click", function (e) {
      const t = e.target;

      const themeBtn = t.closest("[data-theme-set]");
      if (themeBtn) { applyTheme(themeBtn.dataset.themeSet); return; }

      const sp = t.closest("#btnSprint"); if (sp) { applySprint(!S.ui.sprint); return; }
      const menu = t.closest("#btnMenu");
      if (menu) { $("#sidebar").classList.toggle("open"); $("#scrim").classList.toggle("on"); return; }
      if (t.closest("#scrim")) { $("#sidebar").classList.remove("open"); $("#scrim").classList.remove("on"); return; }
      if (t.closest("#btnSearch")) { openPalette(); return; }
      if (t.id === "palette") { closePalette(); return; }

      // 侧栏章节点
      const chLink = t.closest(".sb-ch");
      if (chLink) { S.ui.openCh = chLink.dataset.ch; save(); }

      // 状态切换
      const stBtn = t.closest(".status-seg button");
      if (stBtn) {
        const sid = stBtn.parentNode.dataset.sid;
        S.sec[sid] = S.sec[sid] || {};
        S.sec[sid].st = stBtn.dataset.s;
        S.sec[sid].ts = Date.now();
        S.sec[sid].n = (S.sec[sid].n || 0) + 1;
        markDay(); saveNow();
        $$(".status-seg button", stBtn.parentNode).forEach(b => b.classList.toggle("on", b === stBtn));
        renderSidebar();
        toast("已标记为「" + stBtn.textContent.trim() + "」");
        return;
      }

      // 自测
      const opt = t.closest(".q-opt");
      if (opt) {
        // 只处理「随堂自测」里的选项；试卷里的选项由下面的 data-pick 分支处理
        const quiz = opt.closest(".quiz");
        if (quiz) {
          if (quiz.dataset.done === "1") return;
          $$(".q-opt", quiz).forEach(b => b.classList.toggle("on", b === opt));
          return;
        }
      }
      const check = t.closest(".js-check");
      if (check) {
        const quiz = check.closest(".quiz");
        const picked = $(".q-opt.on", quiz);
        if (!picked) { toast("先选一个答案"); return; }
        const ans = quiz.dataset.ans;
        const right = picked.dataset.k === ans;
        quiz.dataset.done = "1";
        $$(".q-opt", quiz).forEach(b => {
          if (b.dataset.k === ans) b.classList.add("ok");
          else if (b === picked) b.classList.add("no");
        });
        $(".q-res", quiz).innerHTML = right ? '<b style="color:#059669">✓ 正确</b>' : '<b style="color:#be123c">✗ 错误，正确答 '+ans + "</b>";
        $(".q-exp", quiz).classList.add("show");
        const sid = location.hash.split("/").pop();
        if (!right) {
          const added = addWrong({ sid: sid + "-" + quiz.dataset.q, ch: "", chName: (SECMAP[sid] && ("第" + SECMAP[sid].chNo + "章")) || "", q: $(".q-head", quiz).textContent.trim().slice(0, 120), ans: ans, mine: picked.dataset.k });
          if (added) toast("已加入错题本");
        }
        return;
      }

      // 挖空
      const bk = t.closest(".js-blank");
      if (bk) {
        const tpl = bk.closest(".tpl");
        const body = $(".tpl-body", tpl);
        const on = body.classList.toggle("blank-mode");
        $$(".ln.blk", body).forEach(l => l.classList.remove("show"));
        bk.textContent = on ? "显示全部" : "挖空";
        return;
      }
      const blankLine = t.closest(".ln.blk");
      if (blankLine && blankLine.closest(".blank-mode")) { blankLine.classList.toggle("show"); return; }

      // 复制代码
      const cp = t.closest(".js-copy");
      if (cp) {
        const wrap = cp.closest(".code-wrap");
        const txt = $$(".ln", wrap).map(l => l.textContent).join("\n");
        navigator.clipboard && navigator.clipboard.writeText(txt).then(() => { cp.textContent = "已复制"; setTimeout(() => cp.textContent = "复制", 1400); })
          .catch(() => toast("浏览器未授权剪贴板"));
        return;
      }

      // 速查页 / 实验室切换
      const ctab = t.closest("[data-cheat]");
      if (ctab) { location.hash = "#/cheat/" + ctab.dataset.cheat; return; }
      const ltab = t.closest("[data-lab]");
      if (ltab) { location.hash = "#/lab/" + ltab.dataset.lab; return; }

      // 错题复习
      const rem = t.closest(".js-remember"), forg = t.closest(".js-forget");
      if (rem) { reviewWrong(rem.dataset.id, true); toast("已推进到下一轮"); return; }
      if (forg) { reviewWrong(forg.dataset.id, false); toast("已回到第 1 轮，明天再见"); return; }

      // 试卷内选择
      const pick = t.closest("[data-pick]");
      if (pick && EXAM_RUN) {
        const key = pick.dataset.pick;
        if (EXAM_RUN.submitted) return;
        EXAM_RUN.answers[key] = pick.dataset.k;
        $$('[data-pick="' + key + '"]').forEach(b => b.classList.toggle("on", b === pick));
        return;
      }
      const spBtn = t.closest("[data-self]");
      if (spBtn && EXAM_RUN && EXAM_RUN.submitted) { setSelfScore(spBtn.dataset.self, Number(spBtn.dataset.v)); return; }
      if (t.closest("#btnSubmitExam")) { doSubmit(); return; }
      if (t.closest("#btnQuitExam")) { if (confirm("放弃本次作答？")) { EXAM_RUN = null; location.hash = "#/exam"; } return; }
      if (t.closest("#btnRetake")) { EXAM_RUN = null; render(); return; }

      // 设置
      if (t.closest("#btnExport")) { exportJSON(); return; }
      if (t.closest("#btnImport")) { $("#importFile").click(); return; }
      if (t.closest("#btnReset")) {
        if (confirm("确定清空全部学习数据？此操作不可恢复。")) { localStorage.removeItem(KEY); S = DEFAULT(); saveNow(); location.hash = "#/dash"; render(); toast("已清空"); }
        return;
      }
      if (t.closest("#setSprint")) { applySprint(!S.ui.sprint); render(); return; }
      /* 云同步统一走全站 shared-sync 引擎（与其它 5 门课共用同一个 Gist） */
      if (t.closest("#btnOpenSync") || t.closest("#btnOpenSyncAlt")) {
        if (typeof window.__openStudySync === "function") window.__openStudySync();
        else toast("云同步面板未就绪，请从总目录首页打开");
        return;
      }
    });

    // 输入类
    document.addEventListener("input", function (e) {
      const t = e.target;
      if (t.id === "noteArea") {
        const sid = location.hash.split("/").pop();
        S.sec[sid] = S.sec[sid] || {};
        S.sec[sid].note = t.value;
        S.sec[sid].noteTs = Date.now();   // 笔记独立时间戳，供云同步判新旧
        save();
        const tip = $("#noteTip"); if (tip) { tip.textContent = "已保存"; }
        return;
      }
      if (t.id === "palInput") { searchPalette(t.value); return; }
      if (t.id === "setExamDate") { S.meta.examDate = t.value; saveNow(); renderSidebar(); toast("考试日期已更新"); return; }
      if (t.id === "setGoal") { S.meta.dailyGoal = +t.value || 2; save(); return; }
      if (t.dataset && t.dataset.text && EXAM_RUN) { EXAM_RUN.answers[t.dataset.text] = t.value; return; }
    });

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); return; }
      if (!$("#palette").hidden) {
        if (e.key === "Escape") closePalette();
        else if (e.key === "ArrowDown") { e.preventDefault(); palMove(1); }
        else if (e.key === "ArrowUp") { e.preventDefault(); palMove(-1); }
        else if (e.key === "Enter") { e.preventDefault(); palOpen(); }
      }
      if (e.key === "Escape") { $("#sidebar").classList.remove("open"); $("#scrim").classList.remove("on"); }
    });
    $("#palList").addEventListener("click", function (e) {
      const it = e.target.closest(".pal-item"); if (!it) return;
      palSel = +it.dataset.i; palOpen();
    });
    // 导入文件：用委托，保证在设置页才出现的 #importFile 也能生效
    document.addEventListener("change", function (e) {
      if (e.target.id !== "importFile") return;
      const f = e.target.files[0]; if (!f) return;
      const fr = new FileReader();
      fr.onload = () => {
        try {
          const p = JSON.parse(fr.result);
          if (!p || typeof p !== "object") throw new Error("格式不对");
          /* 与云同步同语义：按时间戳合并，避免导入旧备份时冲掉更新的进度 */
          S = mergeLocalState(S, p); saveNow(); render(); toast("导入并合并成功");
        } catch (err) { toast("导入失败：" + err.message); }
      };
      fr.readAsText(f);
    });
  }
  function exportJSON() {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ds-handbook-backup-" + todayKey() + ".json";
    a.click(); URL.revokeObjectURL(a.href);
    toast("已导出");
  }

  /* ================= 考试计时器 ================= */
  let clockTimer = null;
  function startClock() {
    clearInterval(clockTimer);
    if (!EXAM_RUN || EXAM_RUN.submitted) return;
    const p = (EXAMS.papers || []).find(x => x.id === EXAM_RUN.id);
    clockTimer = setInterval(() => {
      const el = $("#examClock"); if (!el) return clearInterval(clockTimer);
      const left = p.minutes * 60 - Math.floor((Date.now() - EXAM_RUN.at) / 1000);
      el.textContent = fmtClock(Math.max(0, left));
      el.classList.toggle("warn", left < 600);
      if (left <= 0) { clearInterval(clockTimer); doSubmit(); toast("时间到，已自动交卷"); }
    }, 1000);
  }

  /* ================= 渲染主循环 ================= */
  function render() {
    const hash = location.hash || "#/dash";
    const parts = hash.replace(/^#\/?/, "").split("/");
    const view = $("#view");
    let html = "", narrow = false;

    if (parts[0] === "ch" && parts[1]) {
      if (parts[2]) { html = viewSection(parts[1], parts[2]); narrow = true; }
      else html = viewChapter(parts[1]);
    } else if (parts[0] === "cheat") { html = viewCheat(parts[1]); narrow = true; }
    else if (parts[0] === "lab") { html = viewLab(parts[1]); }
    else if (parts[0] === "exam") { html = parts[1] ? viewExamRun(parts[1]) : viewExamList(); }
    else if (parts[0] === "bank") { html = viewBank(); }
    else if (parts[0] === "wrong") { html = viewWrong(); narrow = true; }
    else if (parts[0] === "settings") { html = viewSettings(); narrow = true; }
    else html = viewDash();

    view.className = "view" + (narrow ? " narrow" : "");
    view.innerHTML = html;

    // 后处理
    if (parts[0] === "ch" && parts[1] && parts[2]) {
      const d = SECS[parts[2]];
      if (d && d.codes) mountCodeSlots(view, d.codes);
    }
    if (parts[0] === "cheat") {
      const pg = (CHEAT.pages || []).find(p => p.id === (parts[1] || "algo")) || CHEAT.pages[0];
      if (pg && pg.codes) mountCodeSlots(view, pg.codes);
    }
    renderMath(view);
    bindSectionOnce(view);
    enhanceSelfTests(view);

    if (parts[0] === "lab") {
      const host = $("#labHost");
      if (host && window.Lab) window.Lab.render(parts[1] || "list", host);
    }
    if (parts[0] === "bank") bindBankView(view);
    if (parts[0] === "exam" && parts[1] && EXAM_RUN && !EXAM_RUN.submitted) startClock();
    else clearInterval(clockTimer);

    // 记录最近访问
    S.ui.last = hash; save();
    renderSidebar();
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    if (window.innerWidth <= 980) { $("#sidebar").classList.remove("open"); $("#scrim").classList.remove("on"); }
  }

  // 小节页需要给「关联真题」锚点加平滑滚动（hash 路由会拦截，这里改成直接跳）
  function bindSectionOnce(root) {
    $$('a.examref', root).forEach(a => {
      if (a.dataset.bound) return; a.dataset.bound = "1";
      a.addEventListener("click", function (e) {
        // 保持 hash 路由行为（跳转到试卷页）
      });
    });
  }

  /* ================= 章节自测：折叠看完整题目，展开看答案 =================
     章节正文里的 <details class="ex"> 结构是：
       <summary>题干首句</summary>
       <div class="ex-body"> [题目正文：代码块 / 追问] + [参考答案与解析] </div>
     原本「参考答案与解析」之前的代码块与追问也藏在展开区里，导致
     折叠时看不到完整题目、展开时又连答案一起露出。
     这里在运行时把「参考答案与解析」之前的题目内容上移到 summary，
     使折叠态就能完整看到题目，展开态只剩答案。无需改动数据文件。 */
  function enhanceSelfTests(root) {
    $$("details.ex", root).forEach(function (d) {
      if (d.getAttribute("data-ans-ready") === "1") return;
      var body = d.querySelector(".ex-body");
      var sum = d.querySelector("summary");
      if (!body) return;
      if (!sum) return;
      var kids = Array.prototype.slice.call(body.childNodes);
      var cut = -1;
      for (var i = 0; i < kids.length; i++) {
        var n = kids[i];
        if (n.nodeType === 1 && n.tagName === "P" && (n.textContent || "").indexOf("参考答案与解析") >= 0) { cut = i; break; }
      }
      if (cut < 0) return;
      d.setAttribute("data-ans-ready", "1");

      /* 切分点之前的都是「题目内容」（代码块、追问），上移到 summary；
         切分点及之后的是答案，留在 ex-body 里，展开才可见。 */
      var qWrap = document.createElement("div");
      qWrap.className = "ex-q";
      for (var j = 0; j < cut; j++) {
        var node = kids[j];
        if (node.nodeType === 3 && !String(node.nodeValue || "").trim()) continue; // 丢弃纯空白文本节点
        qWrap.appendChild(node);
      }
      if (qWrap.childNodes.length) {
        sum.appendChild(qWrap);
      }

      /* 题目已完整显示在 summary 里：点击 summary 内的代码块 / 按钮
         不应触发 details 折叠切换（否则想选中代码却被折叠了）。 */
      sum.addEventListener("click", function (e) {
        if (e.target.closest(".code-wrap, button, a")) e.preventDefault();
      });
    });
  }

  /* ================= 启动 ================= */
  function boot() {
    load();
    // 支持 URL 参数：?theme=dark|eye|light &sprint=1（方便分享/打印）
    try {
      const qp = new URLSearchParams(location.search);
      if (qp.get("theme")) S.ui.theme = qp.get("theme");
      if (qp.get("sprint") === "1") S.ui.sprint = true;
    } catch (e) { }
    applyTheme(S.ui.theme || "light");
    if (S.ui.sprint) { document.body.classList.add("sprint"); $("#btnSprint").classList.add("on"); }
    markDay();

    if (!location.hash) location.hash = S.ui.last || "#/dash";
    bindGlobal();
    render();
    window.addEventListener("hashchange", render);

    // 主题按钮初始态
    $$("#themeSeg button").forEach(b => b.classList.toggle("on", b.dataset.themeSet === (S.ui.theme || "light")));

    // 跨标签页同步
    window.addEventListener("storage", function (e) {
      if (e.key === KEY && e.newValue) {
        try { S = Object.assign(DEFAULT(), JSON.parse(e.newValue)); renderSidebar(); } catch (err) { }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", boot);
  window.DSAPP = { get state() { return S; }, save: saveNow, render: render, toast: toast, addWrong: addWrong, key: KEY };
})();
