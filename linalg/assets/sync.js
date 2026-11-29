/* ============================================================
   assets/sync.js  —  本地持久化 + 三通道跨设备同步
   ─────────────────────────────────────────────────────────
   通道 1：localStorage（永远开启，离线可用）
   通道 2：GitHub Gist（需个人 PAT，仅 gist 权限；Token 只存本地，绝不上传）
   通道 3：免登录快传（.json 备份 / 压缩口令 Base64+Deflate）
   冲突策略：按每条记录的 updatedAt 逐条合并，不粗暴覆盖。
   ============================================================ */
(function (global) {
  'use strict';

  var KEY = 'linalg.handbook.v1';
  var GIST_FILE = 'linalg-progress.json';
  var SCHEMA = 1;

  /* ══════════ 1. 状态骨架 ══════════ */
  function nowISO() { return Date.now(); }
  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function defaultState() {
    var t = Date.now();
    return {
      v: SCHEMA,
      deviceId: uid(),
      createdAt: t,
      updatedAt: t,
      settings: {
        theme: 'light',
        examDate: isoDate(new Date(t + 35 * 864e5)), // 默认「今天 + 35 天」，可改
        sprint: false,
        sync: { auto: false, token: '', gistId: '', lastSync: 0, intervalMin: 5 }
      },
      sections: {},   // id -> { status, updatedAt }
      notes: {},      // id -> { md, updatedAt }
      quizLog: {},    // "sec#idx" -> { res:'right'|'wrong'|'good'|'mid'|'bad', at, updatedAt }
      wrong: {},      // key -> { id, secId, chId, stem, answer, explain, reason, addedAt, stage, dueAt, lastAt, updatedAt }
      fav: {},        // key -> { at, updatedAt }
      exam: {},       // paperId -> { best, last, at, detail, updatedAt }
      days: []        // ['2026-11-29', ...] 有学习行为的日期
    };
  }

  function isoDate(d) {
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  /* ══════════ 2. 读取 / 写入 ══════════ */
  var state = null;
  var listeners = [];
  var persistTimer = null;

  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { raw = null; }
    if (!raw) { state = defaultState(); return state; }
    try {
      var o = JSON.parse(raw);
      state = normalize(o);
    } catch (e) {
      console.warn('[LAStore] 本地数据损坏，已重置', e);
      state = defaultState();
    }
    return state;
  }

  function normalize(o) {
    var d = defaultState();
    o = o || {};
    var s = {
      v: SCHEMA,
      deviceId: o.deviceId || d.deviceId,
      createdAt: o.createdAt || d.createdAt,
      updatedAt: o.updatedAt || d.updatedAt,
      settings: Object.assign({}, d.settings, o.settings || {}),
      sections: o.sections || {},
      notes: o.notes || {},
      quizLog: o.quizLog || {},
      wrong: o.wrong || {},
      fav: o.fav || {},
      exam: o.exam || {},
      days: Array.isArray(o.days) ? o.days : []
    };
    s.settings.sync = Object.assign({}, d.settings.sync, (o.settings && o.settings.sync) || {});
    return s;
  }

  function persist(silent) {
    if (!state) return;
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      console.error('[LAStore] 写入失败（可能超出配额）', e);
      if (global.LA && global.LA.toast) global.LA.toast('本地存储写入失败，请导出备份', 'err');
    }
    if (!silent) emit();
    scheduleAuto();
  }

  function emit() {
    listeners.forEach(function (fn) { try { fn(state); } catch (e) { console.error(e); } });
  }

  function on(fn) { listeners.push(fn); }

  /* ══════════ 3. 领域操作 ══════════ */
  function todayKey(d) { return isoDate(d || new Date()); }

  function markActive() {
    var k = todayKey();
    if (state.days.indexOf(k) === -1) {
      state.days.push(k);
      state.days.sort();
      persist();
    }
  }

  function getSection(id) {
    return state.sections[id] || { status: 'none', updatedAt: 0 };
  }

  function setSectionStatus(id, status) {
    state.sections[id] = { status: status, updatedAt: Date.now() };
    markActive();
    persist();
  }

  function getNote(id) {
    return (state.notes[id] && state.notes[id].md) || '';
  }
  function setNote(id, md) {
    state.notes[id] = { md: md, updatedAt: Date.now() };
    markActive();
    persist();
  }

  function logQuiz(key, res) {
    var prev = state.quizLog[key] || {};
    state.quizLog[key] = { res: res, at: Date.now(), updatedAt: Date.now(), tries: (prev.tries || 0) + 1 };
    markActive();
    persist();
  }
  function getQuiz(key) { return state.quizLog[key] || null; }

  /* ——— 艾宾浩斯间隔：1 / 2 / 4 / 7 / 15 天 ——— */
  var EBB = [1, 2, 4, 7, 15];

  function addWrong(item) {
    var key = item.key;
    var old = state.wrong[key];
    var t = Date.now();
    if (old) {
      old.updatedAt = t;
      if (item.reason) old.reason = item.reason;
    } else {
      state.wrong[key] = {
        id: key,
        secId: item.secId,
        chId: item.chId,
        stem: item.stem || '',
        answer: item.answer || '',
        explain: item.explain || '',
        reason: item.reason || '做错',
        addedAt: t,
        stage: 0,
        dueAt: t + EBB[0] * 864e5,
        lastAt: 0,
        updatedAt: t
      };
    }
    markActive();
    persist();
  }

  function removeWrong(key) {
    delete state.wrong[key];
    persist();
  }

  function reviewWrong(key, remembered) {
    var w = state.wrong[key];
    if (!w) return;
    var t = Date.now();
    if (remembered) {
      w.stage = Math.min((w.stage || 0) + 1, EBB.length - 1);
      w.dueAt = t + EBB[w.stage] * 864e5;
      if (w.stage >= EBB.length - 1) w.dueAt = t + 30 * 864e5; // 走完曲线 → 30 天后再看
    } else {
      w.stage = 0;
      w.dueAt = t + EBB[0] * 864e5;
    }
    w.lastAt = t;
    w.updatedAt = t;
    markActive();
    persist();
  }

  function dueWrong() {
    var end = new Date(); end.setHours(23, 59, 59, 999);
    var lim = end.getTime();
    return Object.keys(state.wrong).map(function (k) { return state.wrong[k]; })
      .filter(function (w) { return (w.dueAt || 0) <= lim; })
      .sort(function (a, b) { return (a.dueAt || 0) - (b.dueAt || 0); });
  }

  function wrongList() {
    return Object.keys(state.wrong).map(function (k) { return state.wrong[k]; })
      .sort(function (a, b) { return (b.addedAt || 0) - (a.addedAt || 0); });
  }

  function toggleFav(key, payload) {
    if (state.fav[key]) delete state.fav[key];
    else state.fav[key] = Object.assign({ at: Date.now(), updatedAt: Date.now() }, payload || {});
    persist();
    return !!state.fav[key];
  }
  function isFav(key) { return !!state.fav[key]; }

  function saveExamResult(paperId, score, total, detail) {
    var prev = state.exam[paperId] || { best: 0 };
    state.exam[paperId] = {
      best: Math.max(prev.best || 0, score),
      last: score, total: total, at: Date.now(),
      detail: detail || {}, updatedAt: Date.now()
    };
    markActive();
    persist();
  }

  function streak() {
    if (!state.days.length) return 0;
    var set = {};
    state.days.forEach(function (d) { set[d] = 1; });
    var n = 0, cur = new Date();
    /* 今天没学但昨天学了，仍显示连续天数（宽容 1 天） */
    if (!set[todayKey(cur)]) {
      cur.setDate(cur.getDate() - 1);
      if (!set[todayKey(cur)]) return 0;
    }
    while (set[todayKey(cur)]) {
      n++;
      cur.setDate(cur.getDate() - 1);
      if (n > 4000) break;
    }
    return n;
  }

  /* ══════════ 4. 合并（按 updatedAt 逐条） ══════════ */
  function newer(a, b) {
    if (!a) return b;
    if (!b) return a;
    return (a.updatedAt || 0) >= (b.updatedAt || 0) ? a : b;
  }

  function mergeMap(local, remote) {
    var out = {};
    Object.keys(local || {}).forEach(function (k) { out[k] = local[k]; });
    Object.keys(remote || {}).forEach(function (k) {
      out[k] = out[k] ? newer(out[k], remote[k]) : remote[k];
    });
    return out;
  }

  function mergeStates(localS, remoteS) {
    var base = normalize(localS);
    var r = normalize(remoteS);

    base.sections = mergeMap(base.sections, r.sections);
    base.notes = mergeMap(base.notes, r.notes);
    base.quizLog = mergeMap(base.quizLog, r.quizLog);
    base.wrong = mergeMap(base.wrong, r.wrong);
    base.fav = mergeMap(base.fav, r.fav);
    base.exam = mergeMap(base.exam, r.exam);

    var daysSet = {};
    (base.days || []).concat(r.days || []).forEach(function (d) { daysSet[d] = 1; });
    base.days = Object.keys(daysSet).sort();

    /* 设置：主题/倒计时以本地为准（设备偏好）；同步配置永远用本地（含 token） */
    base.settings.theme = localS.settings.theme || r.settings.theme;
    base.settings.examDate = localS.settings.examDate || r.settings.examDate;
    base.settings.sync = localS.settings.sync;

    base.deviceId = localS.deviceId;
    base.updatedAt = Date.now();
    return base;
  }

  function adopt(merged) {
    state = merged;
    persist();
  }

  /* ══════════ 5. 编码：JSON / 压缩口令 ══════════ */
  function payload(includeToken) {
    var copy = JSON.parse(JSON.stringify(state));
    if (!includeToken) {
      copy.settings.sync.token = '';
      copy.settings.sync.auto = false;
    }
    return copy;
  }

  function toJSON(pretty) {
    return JSON.stringify(payload(false), null, pretty ? 2 : 0);
  }

  function bytesToB64(bytes) {
    var bin = '', chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }
  function b64ToBytes(b64) {
    var bin = atob(b64), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function utf8(s) { return new TextEncoder().encode(s); }
  function fromUtf8(b) { return new TextDecoder().decode(b); }

  function hasCS() {
    return typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';
  }

  /* 返回同步口令：LZ1.<base64url> 或 B64.<base64url> */
  function encodeCode() {
    var json = toJSON(false);
    if (!hasCS()) {
      return Promise.resolve('B64.' + bytesToB64(utf8(json)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''));
    }
    var cs = new CompressionStream('deflate-raw');
    var stream = new Blob([utf8(json)]).stream().pipeThrough(cs);
    return new Response(stream).arrayBuffer().then(function (buf) {
      var b64 = bytesToB64(new Uint8Array(buf)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      return 'LZ1.' + b64;
    }).catch(function () {
      return 'B64.' + bytesToB64(utf8(json)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    });
  }

  function decodeCode(code) {
    code = String(code || '').trim().replace(/\s+/g, '');
    var m = /^(LZ1|B64)\.([A-Za-z0-9\-_]+)$/.exec(code);
    if (!m) return Promise.reject(new Error('口令格式不正确（应以 LZ1. 或 B64. 开头）'));
    var kind = m[1];
    var b64 = m[2].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    var bytes = b64ToBytes(b64);
    if (kind === 'B64') {
      try { return Promise.resolve(JSON.parse(fromUtf8(bytes))); }
      catch (e) { return Promise.reject(new Error('口令内容已损坏')); }
    }
    if (!hasCS()) return Promise.reject(new Error('当前浏览器不支持解压，请改用 .json 备份导入'));
    var ds = new DecompressionStream('deflate-raw');
    var stream = new Blob([bytes]).stream().pipeThrough(ds);
    return new Response(stream).text().then(function (txt) {
      return JSON.parse(txt);
    }).catch(function () {
      throw new Error('口令解析失败，可能复制不完整');
    });
  }

  /* ══════════ 6. GitHub Gist 通道 ══════════ */
  var API = 'https://api.github.com';

  function ghHeaders(token) {
    return {
      'Authorization': 'token ' + token,
      'Accept': 'application/vnd.github+json',
      'Content-Type': 'application/json'
    };
  }

  function ghCheck(res) {
    if (res.ok) return res;
    return res.text().then(function (t) {
      var msg = '';
      try { msg = JSON.parse(t).message || ''; } catch (e) {}
      var hint = '';
      if (res.status === 401) hint = 'Token 无效或已过期';
      else if (res.status === 403) hint = '权限不足或触发限流（每分钟 60 次）';
      else if (res.status === 404) hint = 'Gist 不存在（检查 Gist ID，或该 Gist 非本账号）';
      else if (res.status === 422) hint = '请求被拒绝（Gist 内容可能过大）';
      throw new Error('GitHub ' + res.status + (hint ? '：' + hint : (msg ? '：' + msg : '')));
    });
  }

  function testToken(token) {
    return fetch(API + '/user', { headers: ghHeaders(token) })
      .then(ghCheck)
      .then(function (r) { return r.json(); })
      .then(function (u) { return { login: u.login, name: u.name }; });
  }

  function createGist(token) {
    var body = {
      description: '线性代数通关手册 · 学习进度备份',
      public: false,
      files: {}
    };
    body.files[GIST_FILE] = { content: JSON.stringify(payload(false), null, 2) };
    return fetch(API + '/gists', {
      method: 'POST', headers: ghHeaders(token), body: JSON.stringify(body)
    }).then(ghCheck).then(function (r) { return r.json(); })
      .then(function (g) { return { id: g.id, url: g.html_url }; });
  }

  function pushGist(token, gistId) {
    var body = { files: {} };
    body.files[GIST_FILE] = { content: JSON.stringify(payload(false), null, 2) };
    return fetch(API + '/gists/' + gistId, {
      method: 'PATCH', headers: ghHeaders(token), body: JSON.stringify(body)
    }).then(ghCheck).then(function () { return true; });
  }

  function pullGist(token, gistId) {
    return fetch(API + '/gists/' + gistId + '?t=' + Date.now(), { headers: ghHeaders(token) })
      .then(ghCheck).then(function (r) { return r.json(); })
      .then(function (g) {
        var f = g.files && g.files[GIST_FILE];
        if (!f) throw new Error('该 Gist 中没有 ' + GIST_FILE + ' 文件');
        var content = f.content;
        if (!content && f.truncated && f.raw_url) {
          return fetch(f.raw_url, { headers: { 'Authorization': 'token ' + token } })
            .then(function (r) { return r.text(); });
        }
        return content;
      })
      .then(function (txt) { return JSON.parse(txt); });
  }

  /* ── 双向自动同步：先拉、合并、再推 ── */
  var syncing = false;
  function syncNow(opts) {
    opts = opts || {};
    var cfg = state.settings.sync;
    if (!cfg.token || !cfg.gistId) {
      return Promise.reject(new Error('请先填写 Token 与 Gist ID'));
    }
    if (syncing) return Promise.reject(new Error('同步进行中'));
    syncing = true;
    if (global.LA && global.LA.syncUI) global.LA.syncUI('busy', '正在同步…');

    return pullGist(cfg.token, cfg.gistId).then(function (remote) {
      var merged = mergeStates(state, remote);
      adopt(merged);
      return pushGist(cfg.token, cfg.gistId).then(function () {
        cfg.lastSync = Date.now();
        persist();
        syncing = false;
        if (global.LA && global.LA.syncUI) global.LA.syncUI('ok', '同步完成 · ' + timeStr(Date.now()));
        return { merged: true, at: Date.now() };
      });
    }).catch(function (err) {
      syncing = false;
      if (global.LA && global.LA.syncUI) global.LA.syncUI('err', err.message);
      throw err;
    });
  }

  function timeStr(t) {
    var d = new Date(t), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }

  /* ── 自动同步节流 ── */
  var autoTimer = null, autoDebounce = null;
  function scheduleAuto() {
    var cfg = state && state.settings && state.settings.sync;
    if (!cfg || !cfg.auto || !cfg.token || !cfg.gistId) return;
    clearTimeout(autoDebounce);
    autoDebounce = setTimeout(function () {
      syncNow().catch(function () { /* 静默失败，UI 已提示 */ });
    }, 12000);
    if (!autoTimer) {
      autoTimer = setInterval(function () {
        var c = state.settings.sync;
        if (c.auto && c.token && c.gistId) syncNow().catch(function () {});
      }, Math.max(1, cfg.intervalMin || 5) * 60000);
    }
  }

  /* ══════════ 7. 导出 / 导入文件 ══════════ */
  function download(filename, text, mime) {
    var blob = new Blob([text], { type: mime || 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
  }

  function exportFile() {
    var stamp = isoDate(new Date()).replace(/-/g, '');
    download('线代通关备份-' + stamp + '.json', toJSON(true));
  }

  function importObject(obj, mode) {
    /* mode: 'merge' | 'replace' */
    if (!obj || typeof obj !== 'object') throw new Error('文件内容不是有效的备份');
    if (mode === 'replace') {
      var keep = state.settings.sync;
      var s = normalize(obj);
      s.deviceId = state.deviceId;
      s.settings.sync = keep;
      s.settings.theme = state.settings.theme;
      adopt(s);
    } else {
      adopt(mergeStates(state, obj));
    }
    return true;
  }

  function readFile(file) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () {
        try { resolve(JSON.parse(String(r.result))); }
        catch (e) { reject(new Error('JSON 解析失败')); }
      };
      r.onerror = function () { reject(new Error('文件读取失败')); };
      r.readAsText(file);
    });
  }

  /* ══════════ 8. 统计口径 ══════════ */
  function stats() {
    var secs = (global.LINALG_DATA && global.LINALG_DATA.flatSections) || [];
    var c = { total: secs.length, mastered: 0, doing: 0, review: 0, none: 0 };
    secs.forEach(function (s) {
      var st = (state.sections[s.id] && state.sections[s.id].status) || 'none';
      if (st === 'mastered') c.mastered++;
      else if (st === 'doing') c.doing++;
      else if (st === 'review') c.review++;
      else c.none++;
    });
    c.pct = c.total ? Math.round(c.mastered / c.total * 100) : 0;
    c.due = dueWrong().length;
    c.wrong = Object.keys(state.wrong).length;
    c.streak = streak();
    return c;
  }

  function chapterStats(ch) {
    var m = 0, t = ch.sections.length;
    ch.sections.forEach(function (s) {
      if (((state.sections[s.id] || {}).status) === 'mastered') m++;
    });
    return { mastered: m, total: t, pct: t ? Math.round(m / t * 100) : 0 };
  }

  function resetAll() {
    var dev = state.deviceId;
    state = defaultState();
    state.deviceId = dev;
    persist();
  }

  /* ══════════ 9. 导出 API ══════════ */
  global.LAStore = {
    KEY: KEY,
    load: load, persist: persist, on: on,
    get state() { return state; },
    stats: stats, chapterStats: chapterStats,
    todayKey: todayKey, markActive: markActive, isoDate: isoDate,
    getSection: getSection, setSectionStatus: setSectionStatus,
    getNote: getNote, setNote: setNote,
    logQuiz: logQuiz, getQuiz: getQuiz,
    EBB: EBB, addWrong: addWrong, removeWrong: removeWrong,
    reviewWrong: reviewWrong, dueWrong: dueWrong, wrongList: wrongList,
    toggleFav: toggleFav, isFav: isFav,
    saveExamResult: saveExamResult,
    mergeStates: mergeStates,
    toJSON: toJSON, payload: payload,
    encodeCode: encodeCode, decodeCode: decodeCode,
    download: download, exportFile: exportFile,
    importObject: importObject, readFile: readFile,
    gist: {
      test: testToken, create: createGist, push: pushGist, pull: pullGist,
      sync: syncNow
    },
    scheduleAuto: scheduleAuto,
    resetAll: resetAll,
    uid: uid
  };

})(window);
