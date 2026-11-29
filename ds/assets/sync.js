/* ============================================================
   assets/sync.js — GitHub Gist 同步（可选）
   · Token / Gist ID 只存在本机 localStorage，不写入导出文件
   · 支持「同步口令」：AES-GCM + PBKDF2 加密后再上传
   ============================================================ */
(function () {
  "use strict";
  const API = "https://api.github.com/gists";
  const TK = "ds-handbook-token", GK = "ds-handbook-gist", PK = "ds-handbook-pass";
  const FILE = "ds-handbook-v1.json";
  const enc = new TextEncoder(), dec = new TextDecoder();

  const b64 = (buf) => btoa(String.fromCharCode.apply(null, new Uint8Array(buf)));
  const unb64 = (s) => { const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; };

  function token() { const el = document.getElementById("setToken"); const v = (el && el.value.trim()) || localStorage.getItem(TK) || ""; if (v) localStorage.setItem(TK, v); return v; }
  function gistId() { const el = document.getElementById("setGist"); const v = (el && el.value.trim()) || localStorage.getItem(GK) || ""; if (v) localStorage.setItem(GK, v); return v; }
  function pass() { const el = document.getElementById("setPass"); const v = (el && el.value) || localStorage.getItem(PK) || ""; if (v) localStorage.setItem(PK, v); return v; }

  async function encrypt(text, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const keyMat = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: salt, iterations: 150000, hash: "SHA-256" },
      keyMat, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, enc.encode(text));
    return JSON.stringify({ enc: true, salt: b64(salt), iv: b64(iv), ct: b64(ct), ts: Date.now() });
  }
  async function decrypt(payload, password) {
    const o = JSON.parse(payload);
    if (!o.enc) return payload;
    const keyMat = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: unb64(o.salt), iterations: 150000, hash: "SHA-256" },
      keyMat, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(o.iv) }, key, unb64(o.ct));
    return dec.decode(pt);
  }

  async function req(url, opt) {
    const r = await fetch(url, Object.assign({
      headers: {
        "Accept": "application/vnd.github+json",
        "Authorization": "Bearer " + token(),
        "Content-Type": "application/json"
      }
    }, opt));
    if (!r.ok) {
      let msg = "HTTP " + r.status;
      if (r.status === 401) msg = "Token 无效或无 gist 权限";
      else if (r.status === 404) msg = "Gist 不存在（检查 ID，或令牌无权访问）";
      else if (r.status === 403) msg = "被 GitHub 限流，请稍后再试";
      try { const j = await r.json(); if (j.message) msg += "：" + j.message; } catch (e) { }
      throw new Error(msg);
    }
    return r.json();
  }

  async function push(state, tip) {
    const say = tip || function () { };
    try {
      if (!token()) { say("请先填写 Token"); return; }
      say("正在加密…");
      const p = pass();
      let content = JSON.stringify(state);
      if (p) content = await encrypt(content, p);
      say("正在上传…");
      const id = gistId();
      const body = { files: {}, description: "ds-handbook 学习记录 " + new Date().toISOString().slice(0, 16) };
      body.files[FILE] = { content: content };
      let res;
      if (id) res = await req(API + "/" + id, { method: "PATCH", body: JSON.stringify(body) });
      else { body.public = false; res = await req(API, { method: "POST", body: JSON.stringify(body) }); }
      localStorage.setItem(GK, res.id);
      const el = document.getElementById("setGist"); if (el) el.value = res.id;
      say("✓ 已同步 " + new Date().toLocaleTimeString());
      return { gistId: res.id };
    } catch (e) {
      say("✗ " + e.message);
      throw e;
    }
  }

  async function pull(apply) {
    if (!token()) throw new Error("请先填写 Token");
    const id = gistId();
    if (!id) throw new Error("请先填写 Gist ID（或先上传一次自动创建）");
    const g = await req(API + "/" + id);
    const f = g.files && g.files[FILE];
    if (!f) throw new Error("该 Gist 里没有 " + FILE);
    let raw = f.content;
    if (f.truncated && f.raw_url) raw = await (await fetch(f.raw_url)).text();
    const p = pass();
    let text = raw;
    if (/^\s*\{/.test(raw)) {
      try { const o = JSON.parse(raw); if (o && o.enc) { if (!p) throw new Error("这份数据已加密，请填写同步口令"); text = await decrypt(raw, p); } } catch (e) { if (e.message.indexOf("口令") >= 0) throw e; }
    }
    const data = JSON.parse(text);
    apply(data);
    return data;
  }

  window.Sync = {
    push: push, pull: pull,
    hasToken: () => !!localStorage.getItem(TK),
    forget: () => { localStorage.removeItem(TK); localStorage.removeItem(GK); localStorage.removeItem(PK); }
  };
})();
