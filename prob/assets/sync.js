/* ============================================================
   assets/sync.js — 学习记录持久化 + 跨设备同步引擎
   1) localStorage 本地持久化
   2) GitHub Gist 云端同步（Token + Gist ID，支持一键新建私有 Gist）
   3) 免登录快传：JSON 文件导入导出 + 压缩同步口令（LZW + Base64URL）
   合并策略：按每条记录 updatedAt 时间戳逐条智能合并，旧设备不覆盖新进度
   ============================================================ */
window.App = window.App || {};

(function (App) {
  'use strict';

  var LS_KEY = 'prob-handbook-v1';
  var CODE_PREFIX = 'PC1.';

  /* ---------------- 默认状态 ---------------- */
  function defaults() {
    return {
      v: 1,
      profile: { name: '', examDate: '', createdAt: Date.now() },
      progress: {},   // sectionId -> { status, updatedAt, visits, timeMs }
      notes: {},      // sectionId -> { text, updatedAt }
      quiz: {},       // sectionId -> { answers:{qid:val}, right:{qid:bool}, updatedAt }
      wrong: {},      // qid -> { id, section, chapter, kind, stem, my, right, ts, stage, next, updatedAt }
      fav: {},        // qid -> { id, section, updatedAt }
      settings: { theme: 'light', sprint: false, lastSync: 0, autoSync: false, gistId: '', token: '', syncMode: 'gist' },
      meta: { streakDays: [], studyDays: {}, createdAt: Date.now() }
    };
  }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  /* ---------------- 本地存储 ---------------- */
  var Store = {
    state: null,
    _timer: null,
    _listeners: [],

    init: function () {
      var raw = null;
      try { raw = localStorage.getItem(LS_KEY); } catch (e) { raw = null; }
      var st = defaults();
      if (raw) {
        try {
          var parsed = JSON.parse(raw);
          st = mergeState(st, parsed);
        } catch (e) { /* 损坏则回退默认 */ }
      }
      this.state = st;
      return st;
    },

    get: function () { return this.state; },

    onChange: function (fn) { this._listeners.push(fn); },

    emit: function () {
      for (var i = 0; i < this._listeners.length; i++) {
        try { this._listeners[i](this.state); } catch (e) { console.warn(e); }
      }
    },

    save: function (immediate) {
      var self = this;
      var write = function () {
        try {
          localStorage.setItem(LS_KEY, JSON.stringify(self.state));
        } catch (e) {
          console.warn('localStorage 写入失败', e);
        }
        self.emit();
      };
      if (immediate) { if (this._timer) { clearTimeout(this._timer); this._timer = null; } write(); return; }
      if (this._timer) clearTimeout(this._timer);
      this._timer = setTimeout(function () { self._timer = null; write(); }, 220);
    },

    /* ------- 学习进度 ------- */
    setProgress: function (sectionId, status, extra) {
      var p = this.state.progress[sectionId] || { visits: 0, timeMs: 0, updatedAt: 0 };
      p.status = status || p.status || 'none';
      p.updatedAt = Date.now();
      if (extra) { for (var k in extra) { if (Object.prototype.hasOwnProperty.call(extra, k)) p[k] = extra[k]; } }
      this.state.progress[sectionId] = p;
      this.bumpDay();
      this.save();
      return p;
    },
    getProgress: function (sectionId) {
      return this.state.progress[sectionId] || { status: 'none', updatedAt: 0, visits: 0, timeMs: 0 };
    },
    bumpVisit: function (sectionId) {
      var p = this.getProgress(sectionId);
      p.visits = (p.visits || 0) + 1;
      p.updatedAt = Date.now();
      this.state.progress[sectionId] = p;
      this.save();
    },

    /* ------- 笔记 ------- */
    setNote: function (sectionId, text) {
      this.state.notes[sectionId] = { text: text || '', updatedAt: Date.now() };
      this.save();
    },
    getNote: function (sectionId) {
      var n = this.state.notes[sectionId];
      return n ? (n.text || '') : '';
    },

    /* ------- 自测记录 ------- */
    recordQuiz: function (sectionId, qid, ok, info) {
      var g = this.state.quiz[sectionId] || { answers: {}, right: {}, updatedAt: 0 };
      g.answers[qid] = info.my;
      g.right[qid] = !!ok;
      g.updatedAt = Date.now();
      this.state.quiz[sectionId] = g;
      if (!ok && info.meta) { this.addWrong(info.meta, info.my); }
      else { this.removeWrong(qid); }
      this.save();
    },
    getQuiz: function (sectionId) {
      return this.state.quiz[sectionId] || { answers: {}, right: {}, updatedAt: 0 };
    },

    /* ------- 错题本 ------- */
    addWrong: function (meta, my) {
      var id = meta.id;
      var cur = this.state.wrong[id];
      var stage = 0, next = 0;
      if (cur) { stage = cur.stage || 0; next = cur.next || 0; }
      var now = Date.now();
      // 已存在但本次答对 => 升级复习阶段而不是删除
      if (cur && cur.streakOk) { stage = Math.min(stage + 1, 4); next = now + ebbinghoff[stage] * 86400000; }
      else { stage = 0; next = now + ebbinghoff[0] * 86400000; }
      this.state.wrong[id] = {
        id: id, section: meta.section, chapter: meta.chapter, kind: meta.kind,
        stem: meta.stem || (cur && cur.stem) || '', my: my !== undefined ? my : (cur && cur.my),
        right: meta.right || (cur && cur.right), ts: now, stage: stage, next: next,
        updatedAt: now, streakOk: false
      };
      this.save();
    },
    markWrongOk: function (id) {
      var w = this.state.wrong[id];
      if (!w) return;
      w.streakOk = true;
      w.updatedAt = Date.now();
      this.save();
    },
    removeWrong: function (id) {
      if (this.state.wrong[id]) { delete this.state.wrong[id]; this.save(); }
    },
    wrongList: function () {
      var self = this, out = [];
      for (var id in self.state.wrong) {
        if (Object.prototype.hasOwnProperty.call(self.state.wrong, id)) out.push(self.state.wrong[id]);
      }
      out.sort(function (a, b) { return (a.next || 0) - (b.next || 0); });
      return out;
    },
    dueWrong: function () {
      var now = Date.now();
      return this.wrongList().filter(function (w) { return (w.next || 0) <= now; });
    },

    /* ------- 收藏 ------- */
    toggleFav: function (item) {
      if (this.state.fav[item.id]) { delete this.state.fav[item.id]; }
      else { this.state.fav[item.id] = { id: item.id, section: item.section, updatedAt: Date.now() }; }
      this.save();
      return !!this.state.fav[item.id];
    },
    isFav: function (id) { return !!this.state.fav[id]; },

    /* ------- 连续学习天数 ------- */
    bumpDay: function () {
      var d = new Date();
      var key = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      var days = this.state.meta.streakDays || [];
      if (days.indexOf(key) === -1) {
        days.push(key);
        days.sort();
        if (days.length > 400) days = days.slice(days.length - 400);
        this.state.meta.streakDays = days;
      }
      this.state.meta.studyDays[key] = (this.state.meta.studyDays[key] || 0) + 1;
    },
    streak: function () {
      var days = this.state.meta.streakDays || [];
      if (!days.length) return 0;
      var set = {}; days.forEach(function (d) { set[d] = 1; });
      var n = 0, d = new Date();
      // 今天没学不算断，从昨天开始算
      if (!set[keyOf(d)]) d.setDate(d.getDate() - 1);
      while (set[keyOf(d)]) { n++; d.setDate(d.getDate() - 1); }
      return n;
    },

    /* ------- 合并 ------- */
    mergeRemote: function (remote) {
      this.state = mergeState(this.state, remote);
      this.save(true);
      return this.state;
    },
    replaceAll: function (remote) {
      this.state = mergeState(defaults(), remote);
      this.save(true);
      return this.state;
    }
  };

  var ebbinghoff = [1, 2, 4, 7, 15]; // 天

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function keyOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function nowTs() { return Date.now(); }

  /* ---------------- 智能合并 ----------------
     命名空间内逐条比较 updatedAt，新的胜出；
     只有一边存在的一律保留（并集，不丢数据）。
     settings 取较新的一方；meta 取并集。
  ----------------------------------------------- */
  function mergeState(base, incoming) {
    if (!incoming || typeof incoming !== 'object') return base;
    var out = base || defaults();

    // 单值对象（记录带 updatedAt）
    var recordMaps = ['progress', 'notes', 'quiz', 'wrong', 'fav'];
    for (var i = 0; i < recordMaps.length; i++) {
      var ns = recordMaps[i];
      var a = out[ns] || {}, b = incoming[ns] || {};
      var merged = {};
      for (var k in a) { if (Object.prototype.hasOwnProperty.call(a, k)) merged[k] = a[k]; }
      for (var k2 in b) {
        if (!Object.prototype.hasOwnProperty.call(b, k2)) continue;
        var cur = merged[k2], inc = b[k2];
        if (!cur) { merged[k2] = inc; continue; }
        var ct = (cur.updatedAt || 0), it = (inc.updatedAt || 0);
        if (it > ct) merged[k2] = inc;
      }
      out[ns] = merged;
    }

    // 嵌套记录（quiz.answers / quiz.right）也按 updatedAt 粗粒度取新的
    for (var sid in out.quiz) {
      var incQ = (incoming.quiz || {})[sid];
      if (!incQ) continue;
      if ((incQ.updatedAt || 0) > (out.quiz[sid].updatedAt || 0)) out.quiz[sid] = incQ;
    }

    // profile：逐字段取新
    if (incoming.profile) {
      out.profile = out.profile || {};
      for (var pf in incoming.profile) {
        if (!Object.prototype.hasOwnProperty.call(incoming.profile, pf)) continue;
        if (pf === 'createdAt') { out.profile.createdAt = Math.min(out.profile.createdAt || nowTs(), incoming.profile.createdAt); continue; }
        out.profile[pf] = incoming.profile[pf];
      }
    }

    // settings：非空优先 + lastSync 取大
    if (incoming.settings) {
      out.settings = out.settings || {};
      for (var st in incoming.settings) {
        if (!Object.prototype.hasOwnProperty.call(incoming.settings, st)) continue;
        if (st === 'lastSync') { out.settings.lastSync = Math.max(out.settings.lastSync || 0, incoming.settings.lastSync || 0); continue; }
        if (st === 'token' || st === 'gistId') {
          // 只在本地为空时采用远端，避免清掉用户刚填的凭据
          if (!out.settings[st]) out.settings[st] = incoming.settings[st];
          continue;
        }
        out.settings[st] = incoming.settings[st];
      }
    }

    // meta：学习天取并集
    if (incoming.meta) {
      out.meta = out.meta || { streakDays: [], studyDays: {} };
      var days = (incoming.meta.streakDays || []);
      var all = (out.meta.streakDays || []).slice();
      days.forEach(function (d) { if (all.indexOf(d) === -1) all.push(d); });
      all.sort();
      out.meta.streakDays = all;
      var sd = incoming.meta.studyDays || {};
      for (var dk in sd) { if (Object.prototype.hasOwnProperty.call(sd, dk)) out.meta.studyDays[dk] = (out.meta.studyDays[dk] || 0) + sd[dk]; }
    }
    return out;
  }

  /* ---------------- Base64URL ---------------- */
  function bytesToB64(bytes) {
    var bin = '', CH = 0x8000;
    for (var i = 0; i < bytes.length; i += CH) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(i + CH, bytes.length)));
    }
    return btoa(bin);
  }
  function b64ToBytes(b64) {
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function toUrlB64(s) { return s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function fromUrlB64(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    return s;
  }

  /* ---------------- LZW 压缩（16 位定长码 + CLEAR） ---------------- */
  var CLEAR_CODE = 65535;

  function lzwEncode(bytes) {
    var dict = new Map(), next = 256, out = [CLEAR_CODE], w = '';
    function reset() {
      dict = new Map();
      for (var i = 0; i < 256; i++) dict.set(String.fromCharCode(i), i);
      next = 256;
    }
    reset();
    for (var i2 = 0; i2 < bytes.length; i2++) {
      var c = String.fromCharCode(bytes[i2]);
      var wc = w + c;
      if (dict.has(wc)) { w = wc; }
      else {
        out.push(dict.get(w));
        if (next < CLEAR_CODE) { dict.set(wc, next++); }
        else { out.push(CLEAR_CODE); reset(); }
        w = c;
      }
    }
    if (w !== '') out.push(dict.get(w));
    var buf = new Uint8Array(out.length * 2);
    for (var k = 0; k < out.length; k++) { buf[k * 2] = out[k] & 255; buf[k * 2 + 1] = (out[k] >> 8) & 255; }
    return buf;
  }

  function lzwDecode(bytes) {
    var out = [], dict = new Map(), next = 256, prev = null;
    function reset() {
      dict = new Map();
      for (var i = 0; i < 256; i++) dict.set(String.fromCharCode(i), i);
      next = 256;
    }
    reset();
    var codes = [];
    for (var k = 0; k + 1 < bytes.length; k += 2) codes.push(bytes[k] | (bytes[k + 1] << 8));
    for (var c = 0; c < codes.length; c++) {
      var code = codes[c];
      if (code === CLEAR_CODE) { reset(); prev = null; continue; }
      var entry;
      if (dict.has(code)) entry = dict.get(code);
      else if (prev !== null) entry = prev + prev.charAt(0);
      else break;
      out.push(entry);
      if (prev !== null && next < CLEAR_CODE) {
        dict.set(next++, prev + entry.charAt(0));
      }
      prev = entry;
    }
    var res = new Uint8Array(out.length);
    for (var i2 = 0; i2 < out.length; i2++) res[i2] = out[i2].charCodeAt(0) & 255;
    return res;
  }

  /* ---------------- 同步引擎 ---------------- */
  var GIST_API = 'https://api.github.com/gists';
  var GIST_FILE = 'prob-handbook-state.json';

  function ghHeaders(token) {
    return {
      'Accept': 'application/vnd.github+json',
      'Authorization': 'Bearer ' + token,
      'Content-Type': 'application/json'
    };
  }

  var Sync = {
    /* ---- 压缩同步口令 ---- */
    makeCode: function (state) {
      var json = JSON.stringify(state);
      var bytes = new TextEncoder().encode(json);
      var packed = lzwEncode(bytes);
      return CODE_PREFIX + toUrlB64(bytesToB64(packed));
    },
    readCode: function (text) {
      var t = String(text || '').trim();
      if (t.indexOf(CODE_PREFIX) === 0) t = t.slice(CODE_PREFIX.length);
      t = t.replace(/\s+/g, '');
      if (!t) throw new Error('同步口令为空');
      var bytes = lzwDecode(b64ToBytes(fromUrlB64(t)));
      var json = new TextDecoder().decode(bytes);
      return JSON.parse(json);
    },

    /* ---- JSON 文件 ---- */
    exportJSON: function (state) {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'prob-handbook-' + keyOf(new Date()) + '.json';
      document.body.appendChild(a); a.click();
      setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 200);
    },
    importJSON: function (file) {
      return new Promise(function (resolve, reject) {
        var fr = new FileReader();
        fr.onload = function () {
          try { resolve(JSON.parse(String(fr.result))); }
          catch (e) { reject(new Error('JSON 解析失败：' + e.message)); }
        };
        fr.onerror = function () { reject(new Error('文件读取失败')); };
        fr.readAsText(file, 'utf-8');
      });
    },

    /* ---- GitHub Gist ---- */
    _req: function (method, url, token, body) {
      return fetch(url, {
        method: method,
        headers: ghHeaders(token),
        credentials: 'omit',
        body: body ? JSON.stringify(body) : undefined
      }).then(function (res) {
        return res.text().then(function (t) {
          var data = null;
          try { data = t ? JSON.parse(t) : null; } catch (e) { data = null; }
          if (!res.ok) {
            var msg = (data && data.message) ? data.message : ('HTTP ' + res.status);
            if (res.status === 401) msg = 'Token 无效或权限不足（需要 gist 权限）';
            if (res.status === 404) msg = 'Gist 不存在或无权访问';
            throw new Error(msg);
          }
          return data;
        });
      });
    },
    listGists: function (token) { return Sync._req('GET', GIST_API, token); },
    getGist: function (token, id) { return Sync._req('GET', GIST_API + '/' + id, token); },
    createGist: function (token, content, description) {
      var body = {
        description: description || '概率论零基础通关手册 · 学习记录',
        public: false,
        files: (function () { var f = {}; f[GIST_FILE] = { content: content }; return f; })()
      };
      return Sync._req('POST', GIST_API, token, body);
    },
    updateGist: function (token, id, content) {
      var body = { files: (function () { var f = {}; f[GIST_FILE] = { content: content }; return f; })() };
      return Sync._req('PATCH', GIST_API + '/' + id, token, body);
    },
    /* 上传：Gist 不存在则新建 */
    push: function (state) {
      var s = state || Store.get();
      var token = s.settings.token, id = s.settings.gistId;
      var content = JSON.stringify(s, null, 2);
      if (!token) return Promise.reject(new Error('请先填写 GitHub Token'));
      if (!id) {
        return Sync.createGist(token, content).then(function (g) {
          s.settings.gistId = g.id; s.settings.lastSync = Date.now(); Store.save(true);
          return { created: true, id: g.id };
        });
      }
      return Sync.getGist(token, id).then(function (g) {
        if (!g.files || !g.files[GIST_FILE]) {
          return Sync.updateGist(token, id, content).then(function () {
            s.settings.lastSync = Date.now(); Store.save(true);
            return { created: false, id: id };
          });
        }
        return Sync.updateGist(token, id, content).then(function () {
          s.settings.lastSync = Date.now(); Store.save(true);
          return { created: false, id: id };
        });
      });
    },
    /* 拉取并智能合并 */
    pull: function () {
      var s = Store.get();
      var token = s.settings.token, id = s.settings.gistId;
      if (!token || !id) return Promise.reject(new Error('请先填写 Token 与 Gist ID'));
      return Sync.getGist(token, id).then(function (g) {
        var f = g.files && g.files[GIST_FILE];
        if (!f) throw new Error('该 Gist 中没有 ' + GIST_FILE);
        var content = f.content;
        if (f.truncated && f.raw_url) {
          return fetch(f.raw_url, { credentials: 'omit' }).then(function (r) { return r.text(); }).then(function (t) { return t; });
        }
        return content;
      }).then(function (content) {
        var remote = JSON.parse(content);
        var before = JSON.stringify(Store.get().progress);
        Store.mergeRemote(remote);
        var after = JSON.stringify(Store.get().progress);
        return { changed: before !== after, remote: remote };
      });
    },
    /* 双向：先拉取合并，再推送合并后的结果 */
    syncBoth: function () {
      var s = Store.get();
      if (!s.settings.gistId) return Sync.push().then(function () { return { pulled: false, pushed: true }; });
      return Sync.pull().then(function (r) {
        return Sync.push().then(function () { return { pulled: r.changed, pushed: true }; });
      });
    }
  };

  App.Store = Store;
  App.Sync = Sync;
  App.mergeState = mergeState;
  App.ebbinghoff = ebbinghoff;
  App.LS_KEY = LS_KEY;
})(window.App);
