/* ============================================================
   shared-sync.js — 全站 6 科统一跨设备同步引擎（只填一次 Token）
   覆盖：线性代数 / 概率论 / 数据结构 / 操作系统 / 数据采集 / 黑马题库
   支持：GitHub Gist 自动云同步（按时间戳/并集智能合并）+ 同步口令 + JSON 备份
   安全：所有 Token 仅存本机，上传前自动剥离，绝不写入 Gist
   ============================================================ */
(function (global) {
  'use strict';

  var CFG_KEY = 'study_handbook_sync_cfg_v1';
  var GIST_FILENAME = 'study-handbook-progress.json';
  var MANAGED_KEYS = [
    'linalg.handbook.v1',
    'prob-handbook-v1',
    'ds-handbook-v1',
    'ds_manual_mastery_v2',
    'os_learn_mastered_v1',
    'dc_py_mastered_v1',
    'heima_py_exam_filter_v1'
  ];

  var isSilent = false;
  try {
    var curScript = document.currentScript;
    if (curScript && curScript.getAttribute('data-silent') === '1') isSilent = true;
  } catch (e) {}

  function loadCfg() {
    try {
      var raw = localStorage.getItem(CFG_KEY);
      var c = raw ? JSON.parse(raw) : {};
      return {
        token: c.token || '',
        gistId: c.gistId || '',
        autoSync: !!c.autoSync,
        lastSync: c.lastSync || ''
      };
    } catch (e) {
      return { token: '', gistId: '', autoSync: false, lastSync: '' };
    }
  }
  function saveCfg(c) {
    try { __nativeSetItem.call(localStorage, CFG_KEY, JSON.stringify(c)); } catch (e) {}
  }

  function safeParse(raw) {
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /* ── 剥离敏感字段，确保任何 Token 绝不上传到 Gist ── */
  function sanitizeForUpload(key, val) {
    if (!val || typeof val !== 'object') return val;
    var copy = deepClone(val);
    if (key === 'linalg.handbook.v1' && copy.settings && copy.settings.sync) {
      copy.settings.sync.token = '';
    }
    if (key === 'prob-handbook-v1' && copy.settings) {
      copy.settings.token = '';
    }
    return copy;
  }

  function collectSnapshot() {
    var data = {};
    MANAGED_KEYS.forEach(function (k) {
      var v = safeParse(localStorage.getItem(k));
      if (v !== null) data[k] = sanitizeForUpload(k, v);
    });
    return {
      schema: 'study-handbook-sync-v2',
      updatedAt: new Date().toISOString(),
      data: data
    };
  }

  function unionArr(a, b) {
    var set = {};
    var out = [];
    (Array.isArray(a) ? a : []).concat(Array.isArray(b) ? b : []).forEach(function (x) {
      var key = typeof x === 'object' ? JSON.stringify(x) : String(x);
      if (!set[key]) { set[key] = true; out.push(x); }
    });
    return out;
  }

  /* 按每条记录 updatedAt 合并对象字典（新的胜出） */
  function mergeRecordMap(localMap, remoteMap) {
    var out = Object.assign({}, localMap || {});
    Object.keys(remoteMap || {}).forEach(function (k) {
      var lv = out[k];
      var rv = remoteMap[k];
      if (!lv) { out[k] = rv; return; }
      var lt = (lv && typeof lv === 'object' && lv.updatedAt) ? Number(lv.updatedAt) : 0;
      var rt = (rv && typeof rv === 'object' && rv.updatedAt) ? Number(rv.updatedAt) : 0;
      if (rt >= lt) out[k] = rv;
    });
    return out;
  }

  function mergeKeyValue(key, localVal, remoteVal) {
    if (localVal == null) return remoteVal;
    if (remoteVal == null) return localVal;

    if (key === 'linalg.handbook.v1' && typeof localVal === 'object' && typeof remoteVal === 'object') {
      var la = deepClone(localVal);
      ['sections', 'notes', 'quizLog', 'wrong', 'fav', 'exam'].forEach(function (f) {
        la[f] = mergeRecordMap(localVal[f], remoteVal[f]);
      });
      la.days = unionArr(localVal.days, remoteVal.days).sort();
      la.updatedAt = Math.max(Number(localVal.updatedAt) || 0, Number(remoteVal.updatedAt) || 0);
      return la;
    }

    if (key === 'prob-handbook-v1' && typeof localVal === 'object' && typeof remoteVal === 'object') {
      var pr = deepClone(localVal);
      ['progress', 'notes', 'quiz', 'wrong', 'fav'].forEach(function (f) {
        pr[f] = mergeRecordMap(localVal[f], remoteVal[f]);
      });
      if (localVal.meta || remoteVal.meta) {
        pr.meta = Object.assign({}, remoteVal.meta || {}, localVal.meta || {});
        pr.meta.streakDays = unionArr(localVal.meta && localVal.meta.streakDays, remoteVal.meta && remoteVal.meta.streakDays).sort();
        pr.meta.studyDays = Object.assign({}, (remoteVal.meta && remoteVal.meta.studyDays) || {}, (localVal.meta && localVal.meta.studyDays) || {});
      }
      return pr;
    }

    if (key === 'ds-handbook-v1' && typeof localVal === 'object' && typeof remoteVal === 'object') {
      var ds = deepClone(localVal);
      ds.sec = mergeRecordMap(localVal.sec, remoteVal.sec);
      ds.exams = mergeRecordMap(localVal.exams, remoteVal.exams);
      ds.wrong = unionArr(localVal.wrong, remoteVal.wrong);
      ds.days = unionArr(localVal.days, remoteVal.days).sort();
      return ds;
    }

    if (Array.isArray(localVal) && Array.isArray(remoteVal)) {
      return unionArr(localVal, remoteVal);
    }
    if (key === 'ds_manual_mastery_v2' && typeof localVal === 'object' && typeof remoteVal === 'object') {
      var res = Object.assign({}, localVal);
      Object.keys(remoteVal).forEach(function (k) {
        if (remoteVal[k]) res[k] = true;
      });
      return res;
    }
    if (key === 'heima_py_exam_filter_v1' && typeof localVal === 'object' && typeof remoteVal === 'object') {
      var merged = Object.assign({}, remoteVal, localVal);
      Object.keys(remoteVal).forEach(function (k) {
        if (Array.isArray(localVal[k]) && Array.isArray(remoteVal[k])) {
          merged[k] = unionArr(localVal[k], remoteVal[k]);
        } else if (typeof localVal[k] === 'object' && localVal[k] && typeof remoteVal[k] === 'object' && remoteVal[k] && !Array.isArray(localVal[k])) {
          merged[k] = Object.assign({}, remoteVal[k], localVal[k]);
        }
      });
      return merged;
    }
    return remoteVal;
  }

  function applySnapshot(remoteSnap) {
    if (!remoteSnap || typeof remoteSnap !== 'object') return false;
    var rdata = remoteSnap.data || remoteSnap;
    var changed = false;
    MANAGED_KEYS.forEach(function (k) {
      if (!(k in rdata)) return;
      var localRaw = localStorage.getItem(k);
      var localVal = safeParse(localRaw);
      var merged = mergeKeyValue(k, localVal, rdata[k]);
      var nextRaw = JSON.stringify(merged);
      if (nextRaw !== localRaw) {
        __nativeSetItem.call(localStorage, k, nextRaw);
        changed = true;
      }
    });
    return changed;
  }

  /* ── UTF-8 Base64 同步口令 ── */
  function encodeCode(obj) {
    var json = JSON.stringify(obj);
    var bytes = new TextEncoder().encode(json);
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return 'SH2.' + btoa(bin);
  }
  function decodeCode(str) {
    var s = String(str || '').trim();
    if (s.indexOf('SH2.') === 0 || s.indexOf('SH1.') === 0) s = s.slice(4);
    var bin = atob(s);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  }

  /* ── GitHub Gist API ── */
  function ghHeaders(token) {
    return {
      'Authorization': 'token ' + token.trim(),
      'Accept': 'application/vnd.github+json',
      'Content-Type': 'application/json'
    };
  }
  function createGist(token) {
    var snap = collectSnapshot();
    var files = {};
    files[GIST_FILENAME] = { content: JSON.stringify(snap, null, 2) };
    return fetch('https://api.github.com/gists', {
      method: 'POST',
      headers: ghHeaders(token),
      body: JSON.stringify({
        description: 'Study Handbook All 6 Subjects Sync',
        public: false,
        files: files
      })
    }).then(function (r) {
      if (!r.ok) return r.json().then(function (e) { throw new Error(e.message || ('HTTP ' + r.status)); });
      return r.json();
    });
  }
  function pullAndPushGist(cfg) {
    if (!cfg.token || !cfg.gistId) return Promise.reject(new Error('请先填写 GitHub Token 和 Gist ID'));
    return fetch('https://api.github.com/gists/' + encodeURIComponent(cfg.gistId.trim()), {
      method: 'GET',
      headers: ghHeaders(cfg.token)
    }).then(function (r) {
      if (!r.ok) return r.json().then(function (e) { throw new Error(e.message || ('HTTP ' + r.status)); });
      return r.json();
    }).then(function (gist) {
      var changed = false;
      var fileObj = gist.files && gist.files[GIST_FILENAME];
      if (fileObj && fileObj.content) {
        var remoteSnap = safeParse(fileObj.content);
        if (remoteSnap) changed = applySnapshot(remoteSnap);
      }
      var mergedSnap = collectSnapshot();
      var files = {};
      files[GIST_FILENAME] = { content: JSON.stringify(mergedSnap, null, 2) };
      return fetch('https://api.github.com/gists/' + encodeURIComponent(cfg.gistId.trim()), {
        method: 'PATCH',
        headers: ghHeaders(cfg.token),
        body: JSON.stringify({ files: files })
      }).then(function (r2) {
        if (!r2.ok) return r2.json().then(function (e) { throw new Error(e.message || ('HTTP ' + r2.status)); });
        cfg.lastSync = new Date().toLocaleString('zh-CN', { hour12: false });
        saveCfg(cfg);
        return { changed: changed, lastSync: cfg.lastSync };
      });
    });
  }

  /* ── 自动防抖推送（监听全部 6 门课进度变更） ── */
  var __nativeSetItem = Storage.prototype.setItem;
  var pushTimer = null;
  Storage.prototype.setItem = function (k, v) {
    __nativeSetItem.apply(this, arguments);
    if (this === localStorage && MANAGED_KEYS.indexOf(k) !== -1) {
      var cfg = loadCfg();
      if (cfg.autoSync && cfg.token && cfg.gistId) {
        clearTimeout(pushTimer);
        pushTimer = setTimeout(function () {
          pullAndPushGist(loadCfg()).then(function () {
            showToast('☁️ 全站进度已自动同步到云端');
          }).catch(function () {});
        }, 2500);
      }
    }
  };

  /* ── Toast & 极光毛玻璃弹窗 UI ── */
  function injectStyles() {
    if (document.getElementById('sh-sync-style')) return;
    var st = document.createElement('style');
    st.id = 'sh-sync-style';
    st.textContent = [
      '.sh-sync-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:10px;font-size:12.5px;font-weight:600;cursor:pointer;color:#6C5CE7;background:rgba(108,92,231,.10);border:1px solid rgba(108,92,231,.24);transition:all .18s ease;white-space:nowrap}',
      '.sh-sync-btn:hover{background:rgba(108,92,231,.18);transform:translateY(-1px)}',
      'html[data-theme="dark"] .sh-sync-btn,body.dark .sh-sync-btn{color:#A79BFF;background:rgba(139,125,255,.16);border-color:rgba(139,125,255,.34)}',
      '.sh-sync-bg{position:fixed;inset:0;z-index:9999;background:rgba(15,13,26,.48);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:16px}',
      '.sh-sync-bg.open{display:flex}',
      '.sh-sync-dlg{width:100%;max-width:540px;max-height:90vh;overflow:auto;border-radius:22px;padding:22px 24px;color:#1B1830;background:rgba(255,255,255,.92);backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,.85);box-shadow:0 24px 64px -20px rgba(76,58,140,.42);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}',
      'html[data-theme="dark"] .sh-sync-dlg,body.dark .sh-sync-dlg{background:rgba(24,20,44,.95);color:#F2F0FA;border-color:rgba(255,255,255,.12)}',
      '.sh-sync-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}',
      '.sh-sync-hd h3{margin:0;font-size:18px;font-weight:700}',
      '.sh-sync-x{border:0;background:rgba(108,92,231,.1);color:inherit;width:30px;height:30px;border-radius:9px;cursor:pointer;font-size:15px}',
      '.sh-sync-sub{margin:0 0 14px;font-size:13px;color:#807A97;line-height:1.55}',
      '.sh-sync-box{background:rgba(108,92,231,.06);border:1px solid rgba(108,92,231,.15);border-radius:14px;padding:13px 15px;margin-bottom:12px}',
      '.sh-sync-box h4{margin:0 0 8px;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:space-between}',
      '.sh-sync-inp,.sh-sync-ta{width:100%;padding:8px 11px;border-radius:10px;border:1px solid rgba(27,24,48,.14);background:rgba(255,255,255,.85);color:#1B1830;font-size:13px;outline:none;margin-bottom:8px;box-sizing:border-box;font-family:ui-monospace,Consolas,monospace}',
      'html[data-theme="dark"] .sh-sync-inp,html[data-theme="dark"] .sh-sync-ta,body.dark .sh-sync-inp,body.dark .sh-sync-ta{background:rgba(36,31,64,.9);color:#F2F0FA;border-color:rgba(255,255,255,.16)}',
      '.sh-sync-ta{height:68px;resize:vertical;font-size:12px}',
      '.sh-sync-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}',
      '.sh-btn{border:1px solid rgba(27,24,48,.14);background:rgba(255,255,255,.85);color:#1B1830;border-radius:10px;padding:6px 13px;font-size:13px;font-weight:600;cursor:pointer;transition:all .16s}',
      'html[data-theme="dark"] .sh-btn,body.dark .sh-btn{background:rgba(38,33,66,.9);color:#F2F0FA;border-color:rgba(255,255,255,.16)}',
      '.sh-btn.pri{background:linear-gradient(135deg,#6C5CE7,#887CF6);color:#fff;border-color:transparent;box-shadow:0 4px 12px -4px rgba(108,92,231,.5)}',
      '.sh-btn:hover{transform:translateY(-1px)}',
      '.sh-sync-msg{font-size:12.5px;margin-top:8px;min-height:18px;color:#6C5CE7;font-weight:600}',
      '.sh-sync-chk{display:inline-flex;align-items:center;gap:6px;font-size:13px;cursor:pointer;margin-left:auto}',
      '.sh-toast{position:fixed;right:18px;bottom:18px;z-index:10000;padding:10px 15px;border-radius:12px;color:#fff;font-size:13px;font-weight:600;background:linear-gradient(135deg,#6C5CE7,#887CF6);box-shadow:0 12px 28px -10px rgba(108,92,231,.6);transition:opacity .25s}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function showToast(msg) {
    var t = document.createElement('div');
    t.className = 'sh-toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; setTimeout(function () { t.remove(); }, 280); }, 2400);
  }

  function buildModal() {
    if (document.getElementById('shSyncModal')) return;
    var bg = document.createElement('div');
    bg.id = 'shSyncModal';
    bg.className = 'sh-sync-bg';
    bg.innerHTML = [
      '<div class="sh-sync-dlg" role="dialog" aria-label="全站6科统一云同步">',
      '  <div class="sh-sync-hd"><h3>☁️ 全站 6 科统一云同步</h3><button class="sh-sync-x" id="shClose">✕</button></div>',
      '  <p class="sh-sync-sub"><b>只需配置这一次！</b>自动同步全部 6 门课（线性代数 / 概率论 / 数据结构 / 操作系统 / 数据采集 / 黑马题库）的进度、错题与笔记。Token 仅存本机，绝不上传。</p>',
      '  <div class="sh-sync-box">',
      '    <h4><span>① GitHub Gist 自动云同步（推荐）</span><span id="shLastSync" style="font-size:11.5px;font-weight:400;color:#807A97"></span></h4>',
      '    <input class="sh-sync-inp" id="shToken" type="password" placeholder="粘贴 GitHub Token（ghp_...，只需勾选 gist 权限）">',
      '    <input class="sh-sync-inp" id="shGistId" type="text" placeholder="Gist ID（首次留空，点下方「新建私有 Gist」自动生成）">',
      '    <div class="sh-sync-row">',
      '      <button class="sh-btn" id="shNewGist">新建私有 Gist</button>',
      '      <button class="sh-btn pri" id="shSyncNow">立即同步（合并全部6科）</button>',
      '      <label class="sh-sync-chk"><input type="checkbox" id="shAutoSync"> 自动同步</label>',
      '    </div>',
      '    <div class="sh-sync-msg" id="shGistMsg"></div>',
      '  </div>',
      '  <div class="sh-sync-box">',
      '    <h4><span>② 同步口令快传（免 Token）</span></h4>',
      '    <textarea class="sh-sync-ta" id="shCodeTa" placeholder="点「生成口令」复制到微信发给手机，或在此粘贴另一台设备的 SH2. 口令"></textarea>',
      '    <div class="sh-sync-row">',
      '      <button class="sh-btn" id="shGenCode">生成并复制口令</button>',
      '      <button class="sh-btn pri" id="shApplyCode">应用口令（合并）</button>',
      '    </div>',
      '    <div class="sh-sync-msg" id="shCodeMsg"></div>',
      '  </div>',
      '  <div class="sh-sync-box" style="margin-bottom:0">',
      '    <h4><span>③ JSON 文件备份</span></h4>',
      '    <div class="sh-sync-row">',
      '      <button class="sh-btn" id="shExportJson">导出全站6科 .json</button>',
      '      <button class="sh-btn" id="shImportBtn">导入 .json（合并）</button>',
      '      <input type="file" id="shImportFile" accept=".json" style="display:none">',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');
    document.body.appendChild(bg);

    var $ = function (id) { return document.getElementById(id); };
    function refreshFields() {
      var c = loadCfg();
      $('shToken').value = c.token;
      $('shGistId').value = c.gistId;
      $('shAutoSync').checked = c.autoSync;
      $('shLastSync').textContent = c.lastSync ? ('上次同步：' + c.lastSync) : '';
    }
    function persistFields() {
      var c = loadCfg();
      c.token = $('shToken').value.trim();
      c.gistId = $('shGistId').value.trim();
      c.autoSync = $('shAutoSync').checked;
      saveCfg(c);
      return c;
    }

    $('shClose').onclick = function () { bg.classList.remove('open'); };
    bg.onclick = function (e) { if (e.target === bg) bg.classList.remove('open'); };
    $('shToken').onchange = persistFields;
    $('shGistId').onchange = persistFields;
    $('shAutoSync').onchange = function () {
      persistFields();
      $('shGistMsg').textContent = $('shAutoSync').checked ? '✅ 已开启全站自动同步（任意科目刷题后自动推送云端）' : '已关闭自动同步';
    };

    $('shNewGist').onclick = function () {
      var c = persistFields();
      if (!c.token) { $('shGistMsg').textContent = '⚠️ 请先粘贴 GitHub Token'; return; }
      $('shGistMsg').textContent = '⏳ 正在创建私有 Gist…';
      createGist(c.token).then(function (g) {
        c.gistId = g.id;
        c.lastSync = new Date().toLocaleString('zh-CN', { hour12: false });
        saveCfg(c);
        refreshFields();
        $('shGistMsg').textContent = '✅ 创建成功！Gist ID：' + g.id + '（手机端只需填一次 Token + 此 ID 即可同步全站 6 科）';
      }).catch(function (e) {
        $('shGistMsg').textContent = '❌ 失败：' + e.message;
      });
    };

    $('shSyncNow').onclick = function () {
      var c = persistFields();
      $('shGistMsg').textContent = '⏳ 正在云端拉取并智能合并全部 6 科…';
      pullAndPushGist(c).then(function (res) {
        refreshFields();
        $('shGistMsg').textContent = res.changed ? '✅ 同步成功，已合并新进度，即将刷新页面…' : '✅ 同步成功，两端 6 科进度均已是最新！';
        if (res.changed) setTimeout(function () { location.reload(); }, 900);
      }).catch(function (e) {
        $('shGistMsg').textContent = '❌ 同步失败：' + e.message;
      });
    };

    $('shGenCode').onclick = function () {
      var code = encodeCode(collectSnapshot());
      $('shCodeTa').value = code;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () {
          $('shCodeMsg').textContent = '✅ 全站 6 科口令已复制，发给另一台设备粘贴即可';
        }).catch(function () {
          $('shCodeMsg').textContent = '✅ 口令已生成，请全选复制';
        });
      } else {
        $('shCodeMsg').textContent = '✅ 口令已生成，请全选复制';
      }
    };

    $('shApplyCode').onclick = function () {
      try {
        var snap = decodeCode($('shCodeTa').value);
        var changed = applySnapshot(snap);
        $('shCodeMsg').textContent = changed ? '✅ 已合并新进度，即将刷新页面…' : '✅ 解析成功，当前已是最新进度';
        if (changed) setTimeout(function () { location.reload(); }, 800);
      } catch (e) {
        $('shCodeMsg').textContent = '❌ 口令格式无效，请检查是否复制完整';
      }
    };

    $('shExportJson').onclick = function () {
      var blob = new Blob([JSON.stringify(collectSnapshot(), null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'study-handbook-all6-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      showToast('已导出全站 6 科进度备份');
    };

    $('shImportBtn').onclick = function () { $('shImportFile').click(); };
    $('shImportFile').onchange = function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var snap = JSON.parse(reader.result);
          applySnapshot(snap);
          showToast('✅ 导入合并成功，正在刷新…');
          setTimeout(function () { location.reload(); }, 800);
        } catch (err) {
          alert('导入失败：JSON 格式无效');
        }
      };
      reader.readAsText(f);
    };

    global.__openStudySync = function () {
      refreshFields();
      $('shGistMsg').textContent = '';
      $('shCodeMsg').textContent = '';
      bg.classList.add('open');
    };
  }

  function mountTrigger() {
    if (isSilent) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sh-sync-btn';
    btn.textContent = '☁️ 云同步';
    btn.title = '全站 6 科统一跨设备同步（只配一次）';
    btn.onclick = function () { global.__openStudySync(); };

    var homeTopbar = document.querySelector('.topbar');
    var commonTop = document.querySelector('.top');
    var dsHeader = document.querySelector('.toc-header > div');
    if (dsHeader) {
      dsHeader.style.display = 'flex';
      dsHeader.style.gap = '6px';
      dsHeader.style.flexWrap = 'wrap';
      dsHeader.appendChild(btn);
    } else if (commonTop) {
      commonTop.appendChild(btn);
    } else if (homeTopbar) {
      var themeBtn = document.getElementById('themeBtn');
      if (themeBtn && themeBtn.parentNode) {
        var box = document.createElement('div');
        box.style.cssText = 'display:flex;gap:8px;align-items:center';
        themeBtn.parentNode.insertBefore(box, themeBtn);
        box.appendChild(btn);
        box.appendChild(themeBtn);
      } else {
        homeTopbar.appendChild(btn);
      }
    }
  }

  function boot() {
    injectStyles();
    if (!isSilent) {
      buildModal();
      mountTrigger();
    }
    var cfg = loadCfg();
    if (cfg.autoSync && cfg.token && cfg.gistId) {
      pullAndPushGist(cfg).then(function (res) {
        if (res.changed) {
          showToast('☁️ 已拉取云端最新进度，正在刷新…');
          setTimeout(function () { location.reload(); }, 900);
        }
      }).catch(function () {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
