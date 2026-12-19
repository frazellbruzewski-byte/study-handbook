/* ============================================================
   assets/sync.js — 学习记录本地持久化
   ------------------------------------------------------------
   1) localStorage 持久化（progress / notes / quiz / wrong / fav / meta）
   2) 合并策略：按每条记录的 updatedAt 时间戳逐条取新，旧设备不覆盖新进度

   云同步已统一交给根目录 shared-sync.js（全站 6 科共用一个 Gist），
   本文件不再自带 Gist / 口令 / 导入导出通道，避免同一份数据写两个云端。
   ============================================================ */
window.App = window.App || {};

(function (App) {
  'use strict';

  var LS_KEY = 'prob-handbook-v1';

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
      settings: { theme: 'light', sprint: false, planMode: '3day' },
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
      if (!this.state.meta) this.state.meta = {};
      var days = this.state.meta.streakDays || [];
      if (days.indexOf(key) === -1) {
        days.push(key);
        days.sort();
        if (days.length > 400) days = days.slice(days.length - 400);
        this.state.meta.streakDays = days;
      }
      if (!this.state.meta.studyDays || typeof this.state.meta.studyDays !== 'object') {
        this.state.meta.studyDays = {};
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

    // settings：非空优先（同步凭据已统一由 shared-sync 管理，此处只保留界面偏好）
    if (incoming.settings) {
      out.settings = out.settings || {};
      for (var st in incoming.settings) {
        if (!Object.prototype.hasOwnProperty.call(incoming.settings, st)) continue;
        out.settings[st] = incoming.settings[st];
      }
    }

    // meta：学习天取并集
    if (incoming.meta) {
      out.meta = out.meta || { streakDays: [], studyDays: {} };
      if (!Array.isArray(out.meta.streakDays)) out.meta.streakDays = [];
      if (!out.meta.studyDays || typeof out.meta.studyDays !== 'object') out.meta.studyDays = {};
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

  App.Store = Store;
  App.mergeState = mergeState;
  App.ebbinghoff = ebbinghoff;
  App.LS_KEY = LS_KEY;
})(window.App);
