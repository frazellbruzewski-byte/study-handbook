/* ============================================================
   assets/visualizer.js — 交互式概率统计可视化实验室
   Lab1 常用分布曲线与概率计算器（8 分布）
   Lab2 贝叶斯公式面积/树状图演示器
   Lab3 中心极限定理 & 置信区间蒙特卡洛模拟器
   所有分布函数均为数值精确实现（非查表近似）
   ============================================================ */
window.App = window.App || {};

(function (App) {
  'use strict';

  /* ================= 数值数学 ================= */
  var G7 = 7;
  var LC = [0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];

  function logGamma(x) {
    if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - logGamma(1 - x);
    x -= 1;
    var a = LC[0], t = x + G7 + 0.5;
    for (var i = 1; i < G7 + 2; i++) a += LC[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  }

  /* 正则化不完全下伽马 P(a,x) */
  function gammaP(a, x) {
    if (x <= 0 || a <= 0) return 0;
    if (x < a + 1) {
      var ap = a, sum = 1 / a, del = sum;
      for (var n = 0; n < 1000; n++) {
        ap++; del *= x / ap; sum += del;
        if (Math.abs(del) < Math.abs(sum) * 1e-15) break;
      }
      return sum * Math.exp(-x + a * Math.log(x) - logGamma(a));
    }
    var FPMIN = 1e-300;
    var b = x + 1 - a, c = 1 / FPMIN, d = 1 / b, h = d;
    for (var i = 1; i <= 1000; i++) {
      var an = -i * (i - a);
      b += 2; d = an * d + b; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = b + an / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d; var del2 = d * c; h *= del2;
      if (Math.abs(del2 - 1) < 1e-15) break;
    }
    return 1 - Math.exp(-x + a * Math.log(x) - logGamma(a)) * h;
  }

  function betacf(a, b, x) {
    var FPMIN = 1e-300, EPS = 3e-14;
    var qab = a + b, qap = a + 1, qam = a - 1;
    var c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    d = 1 / d; var h = d;
    for (var m = 1; m <= 500; m++) {
      var m2 = 2 * m;
      var aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d; var delta = d * c; h *= delta;
      if (Math.abs(delta - 1) < EPS) break;
    }
    return h;
  }

  /* 正则化不完全贝塔 I_x(a,b) */
  function betai(a, b, x) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    var bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) return bt * betacf(a, b, x) / a;
    return 1 - bt * betacf(b, a, 1 - x) / b;
  }

  /* 标准正态 CDF（gammaP(0.5, x²/2) = erf(|x|/√2)） */
  function normCDF(x) {
    var e = gammaP(0.5, x * x / 2);
    return x >= 0 ? 0.5 * (1 + e) : 0.5 * (1 - e);
  }
  function normPDF(x) { return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); }
  function normInv(p) {
    if (p <= 0) return -Infinity;
    if (p >= 1) return Infinity;
    var lo = -40, hi = 40, mid = 0;
    for (var i = 0; i < 200; i++) {
      mid = (lo + hi) / 2;
      if (normCDF(mid) < p) lo = mid; else hi = mid;
    }
    return mid;
  }

  function chi2PDF(x, k) {
    if (x <= 0) return 0;
    return Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.LN2 - logGamma(k / 2));
  }
  function chi2CDF(x, k) { return x <= 0 ? 0 : gammaP(k / 2, x / 2); }

  function tPDF(t, v) {
    return Math.exp(logGamma((v + 1) / 2) - logGamma(v / 2) - 0.5 * Math.log(v * Math.PI))
      * Math.pow(1 + t * t / v, -(v + 1) / 2);
  }
  function tCDF(t, v) {
    if (t === 0) return 0.5;
    var x = v / (v + t * t);
    var ib = betai(v / 2, 0.5, x);
    return t > 0 ? 1 - 0.5 * ib : 0.5 * ib;
  }

  function fPDF(x, d1, d2) {
    if (x <= 0) return 0;
    var lg = logGamma((d1 + d2) / 2) - logGamma(d1 / 2) - logGamma(d2 / 2);
    return Math.exp(lg + (d1 / 2) * Math.log(d1) + (d2 / 2) * Math.log(d2)
      + (d1 / 2 - 1) * Math.log(x) - ((d1 + d2) / 2) * Math.log(d1 * x + d2));
  }
  function tInv(p, v) {
    if (p <= 0) return -Infinity;
    if (p >= 1) return Infinity;
    var lo = -60, hi = 60, mid = 0;
    for (var i = 0; i < 120; i++) {
      mid = (lo + hi) / 2;
      if (tCDF(mid, v) < p) lo = mid; else hi = mid;
    }
    return mid;
  }
  function fCDF(x, d1, d2) {
    if (x <= 0) return 0;
    return betai(d1 / 2, d2 / 2, (d1 * x) / (d1 * x + d2));
  }

  function logChoose(n, k) {
    return logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
  }
  function binomPMF(k, n, p) {
    if (k < 0 || k > n) return 0;
    return Math.exp(logChoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
  }
  function binomCDF(k, n, p) {
    if (k < 0) return 0; if (k >= n) return 1;
    var s = 0;
    for (var i = 0; i <= k; i++) s += binomPMF(i, n, p);
    return Math.min(1, Math.max(0, s));
  }
  function poisPMF(k, lam) {
    if (k < 0) return 0;
    return Math.exp(-lam + k * Math.log(lam) - logGamma(k + 1));
  }
  function poisCDF(k, lam) {
    if (k < 0) return 0;
    var s = 0;
    for (var i = 0; i <= k; i++) s += poisPMF(i, lam);
    return Math.min(1, Math.max(0, s));
  }

  function quantile(cdf, p, lo, hi) {
    for (var i = 0; i < 200; i++) {
      var mid = (lo + hi) / 2;
      if (cdf(mid) < p) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }

  App.math = {
    logGamma: logGamma, gammaP: gammaP, betai: betai,
    normCDF: normCDF, normPDF: normPDF, normInv: normInv,
    chi2PDF: chi2PDF, chi2CDF: chi2CDF,
    tPDF: tPDF, tCDF: tCDF,
    fPDF: fPDF, fCDF: fCDF,
    binomPMF: binomPMF, binomCDF: binomCDF,
    poisPMF: poisPMF, poisCDF: poisCDF,
    quantile: quantile
  };

  /* ================= 分布定义 ================= */
  var DIST = {
    binomial: {
      label: '二项分布 B(n,p)', short: '二项', type: 'discrete',
      params: [{ k: 'n', l: 'n', min: 1, max: 150, step: 1, v: 20 },
               { k: 'p', l: 'p', min: 0.02, max: 0.98, step: 0.01, v: 0.5 }],
      pdf: function (x, p) { return binomPMF(Math.round(x), p.n, p.p); },
      cdf: function (x, p) { return binomCDF(Math.floor(x), p.n, p.p); },
      mean: function (p) { return p.n * p.p; },
      variance: function (p) { return p.n * p.p * (1 - p.p); },
      range: function (p) { return [0, p.n]; },
      mode: function (p) { var t = (p.n + 1) * p.p; var fl = Math.floor(t); return (t % 1 === 0 && fl <= p.n) ? fl : fl; },
      note: 'n 次独立重复试验，每次成功概率 p，成功次数 X~B(n,p)。'
    },
    poisson: {
      label: '泊松分布 P(λ)', short: '泊松', type: 'discrete',
      params: [{ k: 'lam', l: 'λ', min: 0.5, max: 40, step: 0.5, v: 4 }],
      pdf: function (x, p) { return poisPMF(Math.round(x), p.lam); },
      cdf: function (x, p) { return poisCDF(Math.floor(x), p.lam); },
      mean: function (p) { return p.lam; },
      variance: function (p) { return p.lam; },
      range: function (p) { return [0, Math.min(200, Math.ceil(p.lam + 8 * Math.sqrt(p.lam) + 6))]; },
      mode: function (p) { return Math.floor(p.lam); },
      note: '单位时间内稀有事件发生次数。n 大、p 小时的二项分布近似。'
    },
    exponential: {
      label: '指数分布 E(λ)', short: '指数', type: 'continuous',
      params: [{ k: 'lam', l: 'λ', min: 0.1, max: 5, step: 0.05, v: 1 }],
      pdf: function (x, p) { return x < 0 ? 0 : p.lam * Math.exp(-p.lam * x); },
      cdf: function (x, p) { return x < 0 ? 0 : 1 - Math.exp(-p.lam * x); },
      mean: function (p) { return 1 / p.lam; },
      variance: function (p) { return 1 / (p.lam * p.lam); },
      range: function (p) { return [0, 6 / p.lam]; },
      mode: function () { return 0; },
      note: '泊松过程的等待时间。无记忆性：P(X>s+t|X>s)=P(X>t)。'
    },
    uniform: {
      label: '均匀分布 U(a,b)', short: '均匀', type: 'continuous',
      params: [{ k: 'a', l: 'a', min: -5, max: 10, step: 0.5, v: 0 },
               { k: 'b', l: 'b', min: 1, max: 15, step: 0.5, v: 3 }],
      pdf: function (x, p) { return (x >= p.a && x <= p.b) ? 1 / (p.b - p.a) : 0; },
      cdf: function (x, p) { return x < p.a ? 0 : (x > p.b ? 1 : (x - p.a) / (p.b - p.a)); },
      mean: function (p) { return (p.a + p.b) / 2; },
      variance: function (p) { return Math.pow(p.b - p.a, 2) / 12; },
      range: function (p) { return [p.a, p.b]; },
      mode: function () { return '—'; },
      note: '在 [a,b] 上等可能取值的几何模型。'
    },
    normal: {
      label: '正态分布 N(μ,σ²)', short: '正态', type: 'continuous',
      params: [{ k: 'mu', l: 'μ', min: -5, max: 10, step: 0.25, v: 0 },
               { k: 'sd', l: 'σ', min: 0.1, max: 4, step: 0.05, v: 1 }],
      pdf: function (x, p) { var z = (x - p.mu) / p.sd; return normPDF(z) / p.sd; },
      cdf: function (x, p) { return normCDF((x - p.mu) / p.sd); },
      mean: function (p) { return p.mu; },
      variance: function (p) { return p.sd * p.sd; },
      range: function (p) { return [p.mu - 4.2 * p.sd, p.mu + 4.2 * p.sd]; },
      mode: function (p) { return p.mu; },
      note: '最常见的连续分布。线性组合与标准化是核心考点。'
    },
    chi2: {
      label: '卡方分布 χ²(k)', short: '卡方', type: 'continuous',
      params: [{ k: 'k', l: '自由度 k', min: 1, max: 60, step: 1, v: 5 }],
      pdf: function (x, p) { return chi2PDF(x, p.k); },
      cdf: function (x, p) { return chi2CDF(x, p.k); },
      mean: function (p) { return p.k; },
      variance: function (p) { return 2 * p.k; },
      range: function (p) { return [0, quantile(function (x) { return chi2CDF(x, p.k); }, 0.999, 0, p.k * 4 + 40)]; },
      mode: function (p) { return Math.max(0, p.k - 2); },
      note: 'k 个独立标准正态的平方和。方差估计量的分布基石。'
    },
    t: {
      label: 't 分布 t(ν)', short: 't', type: 'continuous',
      params: [{ k: 'v', l: '自由度 ν', min: 1, max: 60, step: 1, v: 9 }],
      pdf: function (x, p) { return tPDF(x, p.v); },
      cdf: function (x, p) { return tCDF(x, p.v); },
      mean: function () { return 0; },
      variance: function (p) { return p.v > 2 ? p.v / (p.v - 2) : NaN; },
      range: function () { return [-5, 5]; },
      mode: function () { return 0; },
      note: 'σ 未知时样本均值的标准化量。ν→∞ 趋于标准正态。'
    },
    f: {
      label: 'F 分布 F(d₁,d₂)', short: 'F', type: 'continuous',
      params: [{ k: 'd1', l: 'd₁', min: 1, max: 40, step: 1, v: 3 },
               { k: 'd2', l: 'd₂', min: 1, max: 40, step: 1, v: 9 }],
      pdf: function (x, p) { return fPDF(x, p.d1, p.d2); },
      cdf: function (x, p) { return fCDF(x, p.d1, p.d2); },
      mean: function (p) { return p.d2 > 2 ? p.d2 / (p.d2 - 2) : NaN; },
      variance: function (p) { return p.d2 > 4 ? 2 * p.d2 * p.d2 / ((p.d1 - 2) * p.d2 * p.d2 * (p.d2 - 4)) : NaN; },
      range: function (p) { return [0, quantile(function (x) { return fCDF(x, p.d1, p.d2); }, 0.999, 0, 60)]; },
      mode: function () { return '—'; },
      note: '两个方差之比。方差比区间估计与双总体方差检验的核心。'
    }
  };
  App.DIST = DIST;

  /* ================= 画布工具 ================= */
  function fitCanvas(cv) {
    var dpr = window.devicePixelRatio || 1;
    var w = cv.clientWidth || 640, h = cv.clientHeight || 320;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx: ctx, w: w, h: h };
  }
  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#3155d9';
  }
  function niceStep(range, target) {
    var raw = range / target;
    var mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
    var norm = raw / mag;
    var step = norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10;
    return step * mag;
  }
  function fmt(x, d) {
    if (x === null || x === undefined || !isFinite(x)) return '—';
    if (d === undefined) d = 4;
    if (x !== 0 && (Math.abs(x) < 1e-4 || Math.abs(x) >= 1e6)) return x.toExponential(3);
    return x.toFixed(d);
  }
  App.fmt = fmt;

  /* ================= Lab 1 ================= */
  // params 必须用 lab1Defaults 初始化：否则首屏滑块 value 会是 undefined
  // （函数声明提升，下面的 lab1Defaults 在此处已可调用）
  var lab1State = { key: 'normal', params: lab1Defaults('normal'), showCDF: false, a: null, b: null };

  function lab1Defaults(key) {
    var p = {};
    DIST[key].params.forEach(function (q) { p[q.k] = q.v; });
    return p;
  }

  function drawDistribution(cv, key, params, a, b, showCDF) {
    var d = DIST[key];
    var F = fitCanvas(cv);
    var ctx = F.ctx, W = F.w, H = F.h;
    var padL = 52, padR = 14, padT = 16, padB = 34;
    var pw = W - padL - padR, ph = H - padT - padB;
    var rg = d.range(params);
    var x0 = rg[0], x1 = rg[1];
    if (a !== null && isFinite(a)) x0 = Math.min(x0, a);
    if (b !== null && isFinite(b)) x1 = Math.max(x1, b);
    if (x1 - x0 < 1e-9) x1 = x0 + 1;
    var ymax = 0, N = 300;
    for (var i = 0; i <= N; i++) {
      var x = x0 + (x1 - x0) * i / N;
      var v = d.pdf(x, params);
      if (v > ymax) ymax = v;
    }
    if (!(ymax > 0)) ymax = 1;
    ymax *= 1.16;

    var X = function (v) { return padL + (v - x0) / (x1 - x0) * pw; };
    var Y = function (v) { return padT + ph - (v / ymax) * ph; };

    ctx.strokeStyle = cssVar('--line'); ctx.lineWidth = 1;
    ctx.fillStyle = cssVar('--ink3'); ctx.font = '11px system-ui,sans-serif';
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    var ystep = niceStep(ymax, 4);
    for (var v2 = 0; v2 <= ymax; v2 += ystep) {
      var y = Y(v2);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillText(v2.toFixed(ystep < 0.1 ? 3 : 2), padL - 6, y);
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    var xstep = niceStep(x1 - x0, 7);
    for (var xv = Math.ceil(x0 / xstep) * xstep; xv <= x1; xv += xstep) {
      var px = X(xv);
      ctx.strokeStyle = cssVar('--line2');
      ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, padT + ph); ctx.stroke();
      ctx.fillStyle = cssVar('--ink3');
      ctx.fillText(Math.abs(xv) < 1e-9 ? '0' : xv.toFixed(Math.abs(xv) < 1 ? 2 : 1), px, padT + ph + 6);
    }
    ctx.strokeStyle = cssVar('--ink4');
    ctx.beginPath(); ctx.moveTo(padL, Y(0)); ctx.lineTo(W - padR, Y(0)); ctx.stroke();
    ctx.strokeStyle = cssVar('--line2');
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph); ctx.stroke();

    if (a !== null && b !== null && isFinite(a) && isFinite(b) && b > a) {
      var ax = X(Math.max(a, x0)), bx = X(Math.min(b, x1));
      ctx.fillStyle = cssVar('--brand-soft');
      ctx.fillRect(ax, padT, Math.max(0, bx - ax), ph);
    }

    if (d.type === 'discrete') {
      var lo = Math.max(0, Math.round(x0)), hi = Math.round(x1);
      var bw = Math.max(1.5, pw / Math.max(1, hi - lo + 1) * 0.72);
      ctx.fillStyle = cssVar('--brand');
      for (var k = lo; k <= hi; k++) {
        var pm = d.pdf(k, params);
        if (pm <= 0) continue;
        var inR = (a === null || b === null || !isFinite(a) || !isFinite(b)) || (k >= a - 0.5 && k <= b + 0.5);
        ctx.globalAlpha = inR ? 0.95 : 0.28;
        ctx.fillRect(X(k) - bw / 2, Y(pm), bw, Y(0) - Y(pm));
      }
      ctx.globalAlpha = 1;
    } else {
      ctx.beginPath();
      for (var j = 0; j <= N; j++) {
        var xx = x0 + (x1 - x0) * j / N;
        var yy = Y(d.pdf(xx, params));
        if (j === 0) ctx.moveTo(X(xx), yy); else ctx.lineTo(X(xx), yy);
      }
      ctx.strokeStyle = cssVar('--brand'); ctx.lineWidth = 2; ctx.stroke();
      ctx.lineTo(X(x1), Y(0)); ctx.lineTo(X(x0), Y(0)); ctx.closePath();
      ctx.globalAlpha = 0.13; ctx.fillStyle = cssVar('--brand'); ctx.fill(); ctx.globalAlpha = 1;
    }

    if (showCDF) {
      ctx.beginPath();
      for (var m = 0; m <= N; m++) {
        var cx = x0 + (x1 - x0) * m / N;
        var cy = Y(d.cdf(cx, params));
        if (m === 0) ctx.moveTo(X(cx), cy); else ctx.lineTo(X(cx), cy);
      }
      ctx.strokeStyle = cssVar('--accent'); ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
    }

    if (a !== null && isFinite(a)) {
      ctx.strokeStyle = cssVar('--err'); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(X(a), padT); ctx.lineTo(X(a), padT + ph); ctx.stroke();
    }
    if (b !== null && isFinite(b)) {
      ctx.strokeStyle = cssVar('--err'); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(X(b), padT); ctx.lineTo(X(b), padT + ph); ctx.stroke();
    }
  }

  function lab1HTML() {
    var d = DIST[lab1State.key];
    var p = lab1State.params;
    var opts = Object.keys(DIST).map(function (k) {
      return '<button data-dk="' + k + '" class="' + (k === lab1State.key ? 'on' : '') + '">' + DIST[k].short + '</button>';
    }).join('');
    var ctrls = d.params.map(function (q) {
      return '<div class="ctl"><label>' + q.l + '<b id="v_' + q.k + '">' + fmt(p[q.k], 2) + '</b></label>'
        + '<input type="range" id="r_' + q.k + '" min="' + q.min + '" max="' + q.max + '" step="' + q.step + '" value="' + p[q.k] + '"></div>';
    }).join('');
    var rg = d.range(p);
    var av = lab1State.a === null ? rg[0] : lab1State.a;
    var bv = lab1State.b === null ? rg[1] : lab1State.b;
    return '<div class="lab-grid">'
      + '<div class="lab-panel">'
      +   '<div class="seg" id="lab1Seg">' + opts + '</div>'
      +   '<canvas id="lab1Canvas" style="height:330px;margin-top:12px"></canvas>'
      +   '<div class="row" style="margin-top:11px">'
      +     '<div class="ctl" style="flex:1;min-width:150px;margin:0"><label>区间下界 a<b id="v_a">' + fmt(av, 2) + '</b></label><input type="range" id="r_a" min="' + (rg[0] - 1) + '" max="' + rg[1] + '" step="0.1" value="' + av + '"></div>'
      +     '<div class="ctl" style="flex:1;min-width:150px;margin:0"><label>区间上界 b<b id="v_b">' + fmt(bv, 2) + '</b></label><input type="range" id="r_b" min="' + rg[0] + '" max="' + (rg[1] + 1) + '" step="0.1" value="' + bv + '"></div>'
      +   '</div>'
      +   '<div class="row" style="margin-top:6px">'
      +     '<label class="tiny" style="display:flex;gap:6px;align-items:center;cursor:pointer"><input type="checkbox" id="chkCDF" ' + (lab1State.showCDF ? 'checked' : '') + '> 叠加 CDF 曲线</label>'
      +   '</div>'
      +   '<div class="stat-strip" id="lab1Stats"></div>'
      + '</div>'
      + '<div class="lab-side">'
      +   '<div class="lab-panel"><div class="row" style="margin-bottom:8px"><b style="font-size:13.5px">' + d.label + '</b></div>'
      +     '<div class="tiny muted" style="margin-bottom:10px">' + d.note + '</div>'
      +     ctrls
      +     '<div class="hint">离散型拖动参数看柱高变化；连续型拖动看曲线形状伸缩。</div>'
      +   '</div>'
      +   '<div class="lab-panel"><div class="row" style="margin-bottom:8px"><b style="font-size:13.5px">标准正态 Φ(x) 查表</b></div>'
      +     '<div class="ctl"><label>x<b id="v_phi">1.96</b></label><input type="range" id="r_phi" min="-4" max="4" step="0.01" value="1.96"></div>'
      +     '<div id="phiOut" class="stat-strip"></div>'
      +     '<div class="tbl-scroll" style="margin-top:10px"><table class="num" id="phiTable"></table></div>'
      +   '</div>'
      + '</div></div>';
  }

  function lab1Bind(root) {
    var d = DIST[lab1State.key];
    var p = lab1State.params;
    function refresh() {
      var cv = root.querySelector('#lab1Canvas');
      if (!cv) return;
      var a = parseFloat(root.querySelector('#r_a').value);
      var b = parseFloat(root.querySelector('#r_b').value);
      if (a > b) { var t = a; a = b; b = t; }
      lab1State.a = a; lab1State.b = b;
      drawDistribution(cv, lab1State.key, p, a, b, lab1State.showCDF);
      root.querySelector('#v_a').textContent = fmt(a, 2);
      root.querySelector('#v_b').textContent = fmt(b, 2);
      var prob = Math.max(0, d.cdf(b, p) - d.cdf(a, p));
      var mean = d.mean(p), varc = d.variance(p);
      root.querySelector('#lab1Stats').innerHTML =
        '<div class="ss"><div class="k">P(a &lt; X &lt; b)</div><div class="v">' + fmt(prob, 6) + '</div></div>'
        + '<div class="ss"><div class="k">E(X)</div><div class="v">' + fmt(mean, 4) + '</div></div>'
        + '<div class="ss"><div class="k">D(X)</div><div class="v">' + fmt(varc, 4) + '</div></div>'
        + '<div class="ss"><div class="k">σ</div><div class="v">' + fmt(Math.sqrt(varc), 4) + '</div></div>'
        + '<div class="ss"><div class="k">众数</div><div class="v">' + d.mode(p) + '</div></div>';
    }
    root.querySelector('#lab1Seg').addEventListener('click', function (e) {
      var b2 = e.target.closest('[data-dk]'); if (!b2) return;
      lab1State.key = b2.getAttribute('data-dk');
      lab1State.params = lab1Defaults(lab1State.key);
      lab1State.a = null; lab1State.b = null;
      App.renderLabBody();
    });
    d.params.forEach(function (q) {
      var el = root.querySelector('#r_' + q.k);
      if (!el) return;
      el.addEventListener('input', function () {
        p[q.k] = parseFloat(el.value);
        root.querySelector('#v_' + q.k).textContent = fmt(p[q.k], 2);
        var rg = DIST[lab1State.key].range(p);
        var ra = root.querySelector('#r_a'), rb = root.querySelector('#r_b');
        ra.min = rg[0] - 1; ra.max = rg[1];
        rb.min = rg[0]; rb.max = rg[1] + 1;
        if (parseFloat(ra.value) > parseFloat(rb.value)) ra.value = rg[0];
        if (parseFloat(rb.value) < parseFloat(ra.value)) rb.value = rg[1];
        refresh();
      });
    });
    ['r_a', 'r_b'].forEach(function (id) {
      var el = root.querySelector('#' + id);
      if (el) el.addEventListener('input', refresh);
    });
    var cdf = root.querySelector('#chkCDF');
    if (cdf) cdf.addEventListener('change', function (e) { lab1State.showCDF = e.target.checked; refresh(); });
    var phi = root.querySelector('#r_phi');
    function phiUpd() {
      var x = parseFloat(phi.value);
      root.querySelector('#v_phi').textContent = x.toFixed(2);
      var v = normCDF(x);
      root.querySelector('#phiOut').innerHTML =
        '<div class="ss"><div class="k">Φ(x)</div><div class="v">' + v.toFixed(6) + '</div></div>'
        + '<div class="ss"><div class="k">Φ(-x)</div><div class="v">' + (1 - v).toFixed(6) + '</div></div>';
    }
    phi.addEventListener('input', phiUpd);
    phiUpd();
    var rows = '';
    for (var z = 0; z <= 3.95; z += 0.05) {
      var zz = Math.round(z * 100) / 100;
      rows += '<tr><td>' + zz.toFixed(2) + '</td><td>' + normCDF(zz).toFixed(4) + '</td></tr>';
    }
    root.querySelector('#phiTable').innerHTML = '<thead><tr><th>x</th><th>Φ(x)</th></tr></thead><tbody>' + rows + '</tbody>';
    refresh();
  }

  App.lab1 = { html: lab1HTML, bind: lab1Bind, state: lab1State, defaults: lab1Defaults };

  /* ================= Lab 2：贝叶斯面积 / 树状图演示器 ================= */
  var lab2State = { prior: 0.02, sens: 0.95, fpr: 0.10, N: 10000 };

  function bayesCalc(s) {
    var pD = s.prior, sens = s.sens, fpr = s.fpr;
    var tp = pD * sens;            // 患病且阳性
    var fn = pD * (1 - sens);      // 患病但阴性
    var fp = (1 - pD) * fpr;       // 未患病但阳性
    var tn = (1 - pD) * (1 - fpr); // 未患病且阴性
    var pPos = tp + fp;
    return {
      tp: tp, fn: fn, fp: fp, tn: tn, pPos: pPos,
      postD: pPos > 0 ? tp / pPos : 0,
      postNotD: pPos > 0 ? fp / pPos : 0,
      negD: (fn + tn) > 0 ? fn / (fn + tn) : 0,
      pD: pD
    };
  }

  function lab2HTML() {
    var s = lab2State;
    return '<div class="lab-grid">'
      + '<div class="lab-panel">'
      +   '<div class="row" style="margin-bottom:10px"><b style="font-size:13.5px">自然频率面积图（' + s.N.toLocaleString() + ' 人）</b>'
      +     '<span class="badge brand" style="margin-left:auto">拖动滑块看后验概率怎么变</span></div>'
      +   '<svg id="bayesArea" class="bayes-tree" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet"></svg>'
      +   '<div class="bayes-areas" id="bayesCells"></div>'
      +   '<div class="bar-note" id="bayesNote"></div>'
      + '</div>'
      + '<div class="lab-side">'
      +   '<div class="lab-panel">'
      +     '<div class="ctl"><label>先验概率 P(患病)<b id="v_prior">' + (s.prior * 100).toFixed(1) + '%</b></label><input type="range" id="r_prior" min="0.001" max="0.5" step="0.001" value="' + s.prior + '"></div>'
      +     '<div class="ctl"><label>灵敏度 P(+ | 患病)<b id="v_sens">' + (s.sens * 100).toFixed(1) + '%</b></label><input type="range" id="r_sens" min="0.5" max="0.999" step="0.001" value="' + s.sens + '"></div>'
      +     '<div class="ctl"><label>假阳性率 P(+ | 未患病)<b id="v_fpr">' + (s.fpr * 100).toFixed(1) + '%</b></label><input type="range" id="r_fpr" min="0.001" max="0.5" step="0.001" value="' + s.fpr + '"></div>'
      +     '<div class="hint">灵敏度越低、假阳性越高，后验概率被"压"得越低 —— 这就是为什么筛查阳性不等于确诊。</div>'
      +   '</div>'
      +   '<div class="lab-panel"><div class="row" style="margin-bottom:8px"><b style="font-size:13.5px">后验概率</b></div>'
      +     '<div class="stat-strip" id="bayesStats"></div>'
      +     '<div class="hint" style="margin-top:10px">贝叶斯公式：P(患病|+) = P(+|患病)·P(患病) / P(+)</div>'
      +   '</div>'
      + '</div></div>';
  }

  function lab2Bind(root) {
    var s = lab2State;
    function refresh() {
      var c = bayesCalc(s);
      var N = s.N;
      var svg = root.querySelector('#bayesArea');
      var W = 600, H = 300, pad = 4;
      var leftW = Math.max(6, s.prior * (W - 2 * pad));
      var rightW = (W - 2 * pad) - leftW;
      var leftTopH = Math.max(4, s.sens * (H - 2 * pad));
      var rightTopH = Math.max(4, s.fpr * (H - 2 * pad));
      function rect(x, y, w, h, fill, label, sub) {
        return '<rect x="' + x + '" y="' + y + '" width="' + Math.max(0, w) + '" height="' + Math.max(0, h) + '" fill="' + fill + '" stroke="var(--panel)" stroke-width="2"/>'
          + '<text x="' + (x + Math.max(0, w) / 2) + '" y="' + (y + Math.max(0, h) / 2 - 4) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">' + label + '</text>'
          + '<text x="' + (x + Math.max(0, w) / 2) + '" y="' + (y + Math.max(0, h) / 2 + 14) + '" text-anchor="middle" font-size="11.5" fill="rgba(255,255,255,.9)">' + sub + '</text>';
      }
      var tpN = Math.round(c.tp * N), fnN = Math.round(c.fn * N), fpN = Math.round(c.fp * N), tnN = Math.round(c.tn * N);
      var html = '';
      html += rect(pad, pad, leftW, leftTopH, 'var(--err)', '患病 · 阳性', tpN.toLocaleString() + ' 人');
      html += rect(pad, pad + leftTopH, leftW, (H - 2 * pad) - leftTopH, 'var(--warn)', '患病 · 阴性', fnN.toLocaleString() + ' 人');
      html += rect(pad + leftW, pad, rightW, rightTopH, 'var(--mid)', '未患病 · 阳性', fpN.toLocaleString() + ' 人');
      html += rect(pad + leftW, pad + rightTopH, rightW, (H - 2 * pad) - rightTopH, 'var(--ok)', '未患病 · 阴性', tnN.toLocaleString() + ' 人');
      // 分隔标注
      html += '<text x="' + (pad + leftW / 2) + '" y="' + (H + 0) + '" text-anchor="middle" font-size="11.5" fill="var(--ink3)">患病 ' + (s.prior * 100).toFixed(1) + '%</text>';
      html += '<text x="' + (pad + leftW + rightW / 2) + '" y="' + (H + 0) + '" text-anchor="middle" font-size="11.5" fill="var(--ink3)">未患病 ' + ((1 - s.prior) * 100).toFixed(1) + '%</text>';
      svg.innerHTML = html;

      root.querySelector('#bayesCells').innerHTML =
        '<div class="ba"><div class="k">真阳性</div><div class="v">' + tpN.toLocaleString() + '</div><div class="tiny muted">' + (c.tp * 100).toFixed(2) + '%</div></div>'
        + '<div class="ba"><div class="k">假阳性</div><div class="v">' + fpN.toLocaleString() + '</div><div class="tiny muted">' + (c.fp * 100).toFixed(2) + '%</div></div>'
        + '<div class="ba"><div class="k">假阴性</div><div class="v">' + fnN.toLocaleString() + '</div><div class="tiny muted">' + (c.fn * 100).toFixed(2) + '%</div></div>'
        + '<div class="ba"><div class="k">真阴性</div><div class="v">' + tnN.toLocaleString() + '</div><div class="tiny muted">' + (c.tn * 100).toFixed(2) + '%</div></div>';

      root.querySelector('#bayesStats').innerHTML =
        '<div class="ss"><div class="k">P(+) 阳性率</div><div class="v">' + (c.pPos * 100).toFixed(3) + '%</div></div>'
        + '<div class="ss"><div class="k">P(患病 | +)</div><div class="v">' + (c.postD * 100).toFixed(2) + '%</div></div>'
        + '<div class="ss"><div class="k">P(未患病 | +)</div><div class="v">' + (c.postNotD * 100).toFixed(2) + '%</div></div>'
        + '<div class="ss"><div class="k">P(患病 | −)</div><div class="v">' + (c.negD * 100).toFixed(3) + '%</div></div>';

      root.querySelector('#bayesNote').innerHTML = '读法：全部 <b>' + N.toLocaleString() + '</b> 人中有 <b>' + Math.round(c.pPos * N).toLocaleString() + '</b> 人检测阳性，'
        + '其中真正患病的只有 <b>' + tpN.toLocaleString() + '</b> 人 —— 所以「阳性者患病比例」= <b>' + (c.postD * 100).toFixed(2) + '%</b>。';
    }
    function bindSlider(id, key, fmtFn) {
      var el = root.querySelector(id);
      el.addEventListener('input', function () {
        s[key] = parseFloat(el.value);
        root.querySelector('#v_' + key).textContent = fmtFn(s[key]);
        refresh();
      });
    }
    bindSlider('#r_prior', 'prior', function (v) { return (v * 100).toFixed(1) + '%'; });
    bindSlider('#r_sens', 'sens', function (v) { return (v * 100).toFixed(1) + '%'; });
    bindSlider('#r_fpr', 'fpr', function (v) { return (v * 100).toFixed(1) + '%'; });
    refresh();
  }

  /* ================= Lab 3：中心极限定理 & 置信区间蒙特卡洛 ================= */
  var lab3State = { pop: 'normal', n: 5, reps: 2000, mu: 10, sd: 3, seed: 20260901 };

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  var POPS = {
    normal: { label: '正态 N(10,3²)', mean: 10, sd: 3, sample: function (rnd) { var u = 1 - rnd(), v = rnd(); return 10 + 3 * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); } },
    uniform: { label: '均匀 U(0,20)', mean: 10, sd: Math.sqrt(400 / 12), sample: function (rnd) { return 20 * rnd(); } },
    exponential: { label: '指数 E(1)（均值10）', mean: 10, sd: 10, sample: function (rnd) { return -10 * Math.log(1 - rnd()); } },
    poisson: { label: '泊松 P(10)', mean: 10, sd: Math.sqrt(10), sample: function (rnd) { var L = Math.exp(-10), k = 0, p = 1; do { k++; p *= rnd(); } while (p > L); return k - 1; } }
  };

  function lab3HTML() {
    var s = lab3State;
    var pops = Object.keys(POPS).map(function (k) {
      return '<button data-pop="' + k + '" class="' + (k === s.pop ? 'on' : '') + '">' + POPS[k].label + '</button>';
    }).join('');
    return '<div class="lab-grid">'
      + '<div class="lab-panel">'
      +   '<div class="row" style="margin-bottom:10px"><b style="font-size:13.5px">A · 中心极限定理：样本均值直方图收敛为正态</b></div>'
      +   '<div class="seg" id="lab3Pop">' + pops + '</div>'
      +   '<div class="row" style="margin-top:11px">'
      +     '<div class="ctl" style="flex:1;min-width:170px;margin:0"><label>样本容量 n<b id="v_n">' + s.n + '</b></label><input type="range" id="r_n" min="1" max="100" step="1" value="' + s.n + '"></div>'
      +     '<div class="ctl" style="flex:1;min-width:170px;margin:0"><label>抽样次数<b id="v_reps">' + s.reps + '</b></label><input type="range" id="r_reps" min="200" max="5000" step="100" value="' + s.reps + '"></div>'
      +   '</div>'
      +   '<canvas id="lab3Canvas" style="height:300px;margin-top:12px"></canvas>'
      +   '<div class="stat-strip" id="lab3Stats"></div>'
      +   '<div class="row" style="margin-top:10px"><button class="btn primary" id="btnSample">重新抽样</button>'
      +     '<span class="tiny muted" id="lab3Hint"></span></div>'
      + '</div>'
      + '<div class="lab-side">'
      +   '<div class="lab-panel">'
      +     '<div class="row" style="margin-bottom:8px"><b style="font-size:13.5px">B · 95% 置信区间覆盖模拟</b></div>'
      +     '<div class="ctl"><label>重复次数<b id="v_trials">100</b></label></div>'
      +     '<div class="stat-strip" id="ciStats"></div>'
      +     '<div class="ci-strip" id="ciStrip"></div>'
      +     '<div class="hint" style="margin-top:8px">红竖线是真值 μ。绿色区间包含了真值 ⇒ 该次区间"成功"。覆盖率应接近 95%。</div>'
      +     '<div class="btn sm" style="margin-top:9px;display:inline-block" id="btnCI">重新模拟</div>'
      +   '</div>'
      + '</div></div>';
  }

  function lab3Bind(root) {
    var s = lab3State;
    var rnd = mulberry32(s.seed);

    function sampleMeans() {
      var pop = POPS[s.pop];
      var means = [];
      for (var r = 0; r < s.reps; r++) {
        var sum = 0;
        for (var i = 0; i < s.n; i++) sum += pop.sample(rnd);
        means.push(sum / s.n);
      }
      return means;
    }

    function drawHist(means) {
      var cv = root.querySelector('#lab3Canvas');
      if (!cv) return;
      var F = fitCanvas(cv), ctx = F.ctx, W = F.w, H = F.h;
      var padL = 52, padR = 14, padT = 16, padB = 34;
      var pw = W - padL - padR, ph = H - padT - padB;
      var pop = POPS[s.pop];
      var mn = Infinity, mx = -Infinity;
      means.forEach(function (v) { if (v < mn) mn = v; if (v > mx) mx = v; });
      var lo = mn - (mx - mn) * 0.06, hi = mx + (mx - mn) * 0.06;
      var BINS = 24;
      var bins = new Array(BINS).fill(0);
      means.forEach(function (v) {
        var idx = Math.floor((v - lo) / (hi - lo) * BINS);
        if (idx < 0) idx = 0; if (idx >= BINS) idx = BINS - 1;
        bins[idx]++;
      });
      var maxc = Math.max.apply(null, bins);
      var X = function (v) { return padL + (v - lo) / (hi - lo) * pw; };
      var Y = function (v) { return padT + ph - (v / maxc) * ph; };

      ctx.strokeStyle = cssVar('--line'); ctx.lineWidth = 1;
      ctx.fillStyle = cssVar('--ink3'); ctx.font = '11px system-ui,sans-serif';
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      var ystep = niceStep(maxc, 4);
      for (var v2 = 0; v2 <= maxc; v2 += ystep) {
        var y = Y(v2);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        ctx.fillText(String(v2), padL - 6, y);
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      var xstep = niceStep(hi - lo, 7);
      for (var xv = Math.ceil(lo / xstep) * xstep; xv <= hi; xv += xstep) {
        var px = X(xv);
        ctx.strokeStyle = cssVar('--line2');
        ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, padT + ph); ctx.stroke();
        ctx.fillStyle = cssVar('--ink3');
        ctx.fillText(xv.toFixed(Math.abs(xv) < 10 ? 1 : 0), px, padT + ph + 6);
      }
      ctx.strokeStyle = cssVar('--ink4');
      ctx.beginPath(); ctx.moveTo(padL, Y(0)); ctx.lineTo(W - padR, Y(0)); ctx.stroke();

      var bw = pw / BINS;
      ctx.fillStyle = cssVar('--brand');
      ctx.globalAlpha = 0.66;
      for (var b = 0; b < BINS; b++) {
        if (!bins[b]) continue;
        ctx.fillRect(padL + b * bw + 1, Y(bins[b]), bw - 2, Y(0) - Y(bins[b]));
      }
      ctx.globalAlpha = 1;

      // 理论正态叠合：N(μ, σ²/n)
      var mu = pop.mean, sd = pop.sd / Math.sqrt(s.n);
      var densPeak = normPDF(0) / sd;
      ctx.beginPath();
      for (var t = 0; t <= 200; t++) {
        var xx = lo + (hi - lo) * t / 200;
        var dens = normPDF((xx - mu) / sd) / sd;
        var yv = Y(0) - (dens / densPeak) * ph * 0.9;
        if (t === 0) ctx.moveTo(X(xx), yv); else ctx.lineTo(X(xx), yv);
      }
      ctx.strokeStyle = cssVar('--err'); ctx.lineWidth = 2; ctx.stroke();

      // 真实均值刻度
      ctx.strokeStyle = cssVar('--ok'); ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(X(pop.mean), padT); ctx.lineTo(X(pop.mean), padT + ph); ctx.stroke();
      ctx.setLineDash([]);
    }

    function refreshStats(means) {
      var pop = POPS[s.pop];
      var m = 0; means.forEach(function (v) { m += v; }); m /= means.length;
      var v2 = 0; means.forEach(function (v) { v2 += (v - m) * (v - m); }); v2 /= means.length;
      var sd = Math.sqrt(v2);
      var skew = 0; means.forEach(function (v) { skew += Math.pow((v - m) / (sd || 1), 3); }); skew /= means.length;
      var se = pop.sd / Math.sqrt(s.n);
      root.querySelector('#lab3Stats').innerHTML =
        '<div class="ss"><div class="k">样本均值 x̄</div><div class="v">' + m.toFixed(4) + '</div></div>'
        + '<div class="ss"><div class="k">理论 μ</div><div class="v">' + pop.mean.toFixed(4) + '</div></div>'
        + '<div class="ss"><div class="k">标准差 s(x̄)</div><div class="v">' + sd.toFixed(4) + '</div></div>'
        + '<div class="ss"><div class="k">理论 σ/√n</div><div class="v">' + se.toFixed(4) + '</div></div>'
        + '<div class="ss"><div class="k">偏度</div><div class="v">' + skew.toFixed(3) + '</div></div>';
      root.querySelector('#lab3Hint').textContent = 'n 越大偏度越接近 0 → 样本均值越来越像正态。';
    }

    function runCI() {
      var pop = POPS[s.pop];
      var trials = 100, n = 20, z = 1.959963985;
      var seedRnd = mulberry32(s.seed + 777);
      var covered = 0, rows = [];
      for (var t = 0; t < trials; t++) {
        var sum = 0, sum2 = 0;
        for (var i = 0; i < n; i++) { var v = pop.sample(seedRnd); sum += v; sum2 += v * v; }
        var mean = sum / n;
        var s2 = (sum2 - n * mean * mean) / (n - 1);
        var se = Math.sqrt(s2 / n);
        var lo = mean - z * se, hi = mean + z * se;
        var hit = (lo <= pop.mean && pop.mean <= hi);
        if (hit) covered++;
        rows.push({ lo: lo, hi: hi, hit: hit });
      }
      var allLo = Math.min.apply(null, rows.map(function (r) { return r.lo; }));
      var allHi = Math.max.apply(null, rows.map(function (r) { return r.hi; }));
      root.querySelector('#ciStats').innerHTML =
        '<div class="ss"><div class="k">覆盖率</div><div class="v">' + (covered / trials * 100).toFixed(1) + '%</div></div>'
        + '<div class="ss"><div class="k">命中 / 总数</div><div class="v">' + covered + ' / ' + trials + '</div></div>'
        + '<div class="ss"><div class="k">名义水平</div><div class="v">95%</div></div>';
      var strip = root.querySelector('#ciStrip');
      var html = '';
      rows.forEach(function (r) {
        var l = (r.lo - allLo) / (allHi - allLo) * 100;
        var w = (r.hi - r.lo) / (allHi - allLo) * 100;
        html += '<div class="ci-row"><i class="' + (r.hit ? '' : 'miss') + '" style="left:' + l.toFixed(2) + '%;width:' + Math.max(0.6, w).toFixed(2) + '%"></i></div>';
      });
      var muPos = (pop.mean - allLo) / (allHi - allLo) * 100;
      html += '<div class="ci-mu" style="left:' + muPos.toFixed(2) + '%"></div>';
      strip.innerHTML = html;
    }

    root.querySelector('#lab3Pop').addEventListener('click', function (e) {
      var b = e.target.closest('[data-pop]'); if (!b) return;
      s.pop = b.getAttribute('data-pop');
      rnd = mulberry32(s.seed);
      App.renderLabBody();
    });
    var nEl = root.querySelector('#r_n');
    nEl.addEventListener('input', function () {
      s.n = parseInt(nEl.value, 10);
      root.querySelector('#v_n').textContent = s.n;
      rnd = mulberry32(s.seed);
      var means = sampleMeans();
      drawHist(means); refreshStats(means);
    });
    var rEl = root.querySelector('#r_reps');
    rEl.addEventListener('input', function () {
      s.reps = parseInt(rEl.value, 10);
      root.querySelector('#v_reps').textContent = s.reps;
      rnd = mulberry32(s.seed);
      var means = sampleMeans();
      drawHist(means); refreshStats(means);
    });
    root.querySelector('#btnSample').addEventListener('click', function () {
      rnd = mulberry32(Math.floor(Math.random() * 1e9));
      var means = sampleMeans();
      drawHist(means); refreshStats(means);
    });
    root.querySelector('#btnCI').addEventListener('click', runCI);

    rnd = mulberry32(s.seed);
    var means = sampleMeans();
    drawHist(means); refreshStats(means);
    runCI();
  }

  /* ================= Lab 4: 假设检验拒绝域与 p 值交互实验室 ================= */
  var lab4State = {
    dist: 'u',      // 'u' | 't'
    side: 'two',    // 'two' | 'left' | 'right'
    alpha: 0.05,
    df: 8,
    stat: 2.30,
    preset: 'lithium'
  };

  var HT_PRESETS = {
    lithium: { label: '卷 3 锂电池（双侧 U）', dist: 'u', side: 'two', alpha: 0.05, df: 24, stat: 2.30, desc: 'μ₀=1500, σ=185, n=25, x̄=1585 → U = 85/37 ≈ 2.2973' },
    iron:    { label: '卷 6 铁水含碳（左侧 U）', dist: 'u', side: 'left', alpha: 0.05, df: 4, stat: -1.70, desc: 'μ₀=4.40, σ=0.05, n=5, x̄=4.362 → U ≈ -1.6994' },
    cow:     { label: '卷 5 乳牛产奶（大样本 U）', dist: 'u', side: 'two', alpha: 0.05, df: 99, stat: 3.28, desc: 'μ₀=18, s=6.4, n=100, x̄=20.1 → U = 3.2813' },
    pulse:   { label: '练习题 脉搏（双侧 t）', dist: 't', side: 'two', alpha: 0.05, df: 8, stat: -2.34, desc: 'μ₀=72, s=5.905, n=9, x̄=67.4 → t(8) ≈ -2.3370' },
    nickel:  { label: '练习题 矿砂镍（双侧 t）', dist: 't', side: 'two', alpha: 0.01, df: 3, stat: 0.31, desc: 'μ₀=3.25, s=0.013, n=4, x̄=3.252 → t(3) ≈ 0.3077' }
  };

  function lab4HTML() {
    var s = lab4State;
    var presetBtns = Object.keys(HT_PRESETS).map(function (k) {
      return '<button class="btn sm' + (s.preset === k ? ' primary' : '') + '" data-htp="' + k + '">' + HT_PRESETS[k].label + '</button>';
    }).join('');
    return '<div class="panel"><div class="panel-h">Lab 4 · 假设检验拒绝域与 p 值交互实验室'
      + '<span class="ph-sub">一键载入本校 8.2 压轴真题，或拖动滑块看落点</span></div><div class="panel-b">'
      + '<div class="row" style="margin-bottom:12px;gap:6px"><span class="tiny muted" style="font-weight:600">真题预设：</span>' + presetBtns + '</div>'
      + '<div id="htPresetDesc" class="hint" style="margin-bottom:12px">' + (HT_PRESETS[s.preset] ? HT_PRESETS[s.preset].desc : '自定义参数模式') + '</div>'
      + '<div class="lab-grid">'
      +   '<div class="lab-vis"><canvas id="htCanvas" style="width:100%;height:340px;display:block"></canvas>'
      +     '<div class="grid g2" id="htStats" style="margin-top:12px"></div>'
      +     '<div id="htVerdict" style="margin-top:10px"></div>'
      +   '</div>'
      +   '<div class="lab-ctrl">'
      +     '<div class="seg" id="htDistSeg" style="margin-bottom:8px">'
      +       '<button data-htd="u" class="' + (s.dist === 'u' ? 'on' : '') + '">U 检验（正态）</button>'
      +       '<button data-htd="t" class="' + (s.dist === 't' ? 'on' : '') + '">t 检验（小样本）</button>'
      +     '</div>'
      +     '<div class="seg" id="htSideSeg" style="margin-bottom:10px">'
      +       '<button data-hts="two" class="' + (s.side === 'two' ? 'on' : '') + '">双侧 (≠)</button>'
      +       '<button data-hts="left" class="' + (s.side === 'left' ? 'on' : '') + '">左侧 (<)</button>'
      +       '<button data-hts="right" class="' + (s.side === 'right' ? 'on' : '') + '">右侧 (>)</button>'
      +     '</div>'
      +     '<div class="slider-row"><label>显著性水平 α <b id="htValAlpha">' + s.alpha + '</b></label>'
      +       '<input type="range" id="htAlpha" min="0.01" max="0.10" step="0.01" value="' + s.alpha + '"></div>'
      +     '<div class="slider-row" id="htDfRow" style="' + (s.dist === 't' ? '' : 'display:none') + '"><label>自由度 n-1 <b id="htValDf">' + s.df + '</b></label>'
      +       '<input type="range" id="htDf" min="2" max="30" step="1" value="' + s.df + '"></div>'
      +     '<div class="slider-row"><label>统计量观测值 <b id="htValStat">' + s.stat.toFixed(2) + '</b></label>'
      +       '<input type="range" id="htStat" min="-4.5" max="4.5" step="0.01" value="' + s.stat + '"></div>'
      +   '</div>'
      + '</div></div></div>';
  }

  function lab4Bind(root) {
    var s = lab4State;
    function pdfFn(x) { return s.dist === 'u' ? normPDF(x) : tPDF(x, s.df); }
    function cdfFn(x) { return s.dist === 'u' ? normCDF(x) : tCDF(x, s.df); }
    function invFn(p) { return s.dist === 'u' ? normInv(p) : tInv(p, s.df); }

    function draw() {
      var canvas = root.querySelector('#htCanvas');
      if (!canvas) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var W = Math.max(300, canvas.clientWidth || 560), H = 340;
      canvas.width = W * dpr; canvas.height = H * dpr;
      var ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, W, H);

      var padL = 36, padR = 20, padT = 26, padB = 34;
      var pw = W - padL - padR, ph = H - padT - padB;
      var lo = -5, hi = 5;
      var peak = pdfFn(0) * 1.12;
      function X(v) { return padL + (v - lo) / (hi - lo) * pw; }
      function Y(v) { return padT + ph - (v / peak) * ph; }

      var crit = s.side === 'two' ? invFn(1 - s.alpha / 2) : invFn(1 - s.alpha);
      var reject = (s.side === 'two' && Math.abs(s.stat) >= crit)
        || (s.side === 'right' && s.stat >= crit)
        || (s.side === 'left' && s.stat <= -crit);
      var pval = s.side === 'two'
        ? 2 * (1 - cdfFn(Math.abs(s.stat)))
        : (s.side === 'right' ? 1 - cdfFn(s.stat) : cdfFn(s.stat));

      // 填充红色拒绝域阴影
      function fillTail(a, b) {
        var x1 = Math.max(lo, a), x2 = Math.min(hi, b);
        if (x2 <= x1) return;
        ctx.beginPath();
        ctx.moveTo(X(x1), Y(0));
        for (var i = 0; i <= 80; i++) {
          var xx = x1 + (x2 - x1) * i / 80;
          ctx.lineTo(X(xx), Y(pdfFn(xx)));
        }
        ctx.lineTo(X(x2), Y(0));
        ctx.closePath();
        ctx.fillStyle = 'rgba(244,63,94,0.28)';
        ctx.fill();
      }
      if (s.side === 'two') { fillTail(lo, -crit); fillTail(crit, hi); }
      else if (s.side === 'left') { fillTail(lo, -crit); }
      else { fillTail(crit, hi); }

      // 坐标轴
      ctx.strokeStyle = cssVar('--line');
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, Y(0)); ctx.lineTo(W - padR, Y(0)); ctx.stroke();
      ctx.fillStyle = cssVar('--ink3');
      ctx.font = '11px ui-monospace,Consolas,monospace';
      ctx.textAlign = 'center';
      for (var tk = -4; tk <= 4; tk++) {
        ctx.fillText(String(tk), X(tk), H - 14);
      }

      // 密度曲线
      ctx.beginPath();
      for (var i = 0; i <= 240; i++) {
        var xx = lo + (hi - lo) * i / 240;
        var yy = Y(pdfFn(xx));
        if (i === 0) ctx.moveTo(X(xx), yy); else ctx.lineTo(X(xx), yy);
      }
      ctx.strokeStyle = cssVar('--brand');
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // 临界值虚线
      ctx.strokeStyle = cssVar('--err');
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      function drawCrit(cv, lbl) {
        if (cv < lo || cv > hi) return;
        ctx.beginPath(); ctx.moveTo(X(cv), padT); ctx.lineTo(X(cv), Y(0)); ctx.stroke();
        ctx.fillStyle = cssVar('--err');
        ctx.font = '600 11px ui-monospace,Consolas,monospace';
        ctx.fillText(lbl, X(cv), padT - 6);
      }
      if (s.side === 'two') { drawCrit(-crit, (-crit).toFixed(2)); drawCrit(crit, '+' + crit.toFixed(2)); }
      else if (s.side === 'left') { drawCrit(-crit, (-crit).toFixed(2)); }
      else { drawCrit(crit, '+' + crit.toFixed(2)); }
      ctx.setLineDash([]);

      // 观测统计量落点竖线与圆点
      var sx = Math.max(lo, Math.min(hi, s.stat));
      ctx.strokeStyle = reject ? '#E11D48' : '#059669';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(X(sx), padT + 14); ctx.lineTo(X(sx), Y(0)); ctx.stroke();
      ctx.beginPath(); ctx.arc(X(sx), Y(pdfFn(sx)), 5.5, 0, Math.PI * 2);
      ctx.fillStyle = reject ? '#E11D48' : '#059669';
      ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();

      var critName = s.dist === 'u'
        ? (s.side === 'two' ? '±u_{α/2}' : (s.side === 'left' ? '-u_α' : 'u_α'))
        : (s.side === 'two' ? '±t_{α/2}(' + s.df + ')' : (s.side === 'left' ? '-t_α(' + s.df + ')' : 't_α(' + s.df + ')'));
      var critDisp = s.side === 'two' ? '±' + crit.toFixed(3) : (s.side === 'left' ? (-crit).toFixed(3) : crit.toFixed(3));
      root.querySelector('#htStats').innerHTML =
        '<div class="ss"><div class="k">临界值 ' + critName + '</div><div class="v">' + critDisp + '</div></div>'
        + '<div class="ss"><div class="k">检验 p 值</div><div class="v">' + (pval < 0.0001 ? '<0.0001' : pval.toFixed(4)) + '</div></div>';
      root.querySelector('#htVerdict').innerHTML = reject
        ? '<div class="pitfall" style="margin:0"><b>🔥 结论：拒绝 H₀！</b>观测值落入红色拒绝域（p = ' + pval.toFixed(4) + ' ≤ α = ' + s.alpha + '），差异在统计上<b>显著</b>。</div>'
        : '<div class="ans-box" style="margin:0"><b>✅ 结论：不能拒绝 H₀（接受 H₀）。</b>观测值落在安全区（p = ' + pval.toFixed(4) + ' > α = ' + s.alpha + '），无充分理由认为有显著差异。</div>';
    }

    root.querySelectorAll('[data-htp]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-htp');
        var pr = HT_PRESETS[k]; if (!pr) return;
        s.preset = k; s.dist = pr.dist; s.side = pr.side; s.alpha = pr.alpha; s.df = pr.df; s.stat = pr.stat;
        App.renderLabBody();
      });
    });
    root.querySelector('#htDistSeg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-htd]'); if (!b) return;
      s.dist = b.getAttribute('data-htd'); s.preset = '';
      App.renderLabBody();
    });
    root.querySelector('#htSideSeg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-hts]'); if (!b) return;
      s.side = b.getAttribute('data-hts'); s.preset = '';
      App.renderLabBody();
    });
    var aEl = root.querySelector('#htAlpha');
    aEl.addEventListener('input', function () { s.alpha = parseFloat(aEl.value); s.preset = ''; root.querySelector('#htValAlpha').textContent = s.alpha.toFixed(2); draw(); });
    var dfEl = root.querySelector('#htDf');
    dfEl.addEventListener('input', function () { s.df = parseInt(dfEl.value, 10); s.preset = ''; root.querySelector('#htValDf').textContent = s.df; draw(); });
    var stEl = root.querySelector('#htStat');
    stEl.addEventListener('input', function () { s.stat = parseFloat(stEl.value); s.preset = ''; root.querySelector('#htValStat').textContent = s.stat.toFixed(2); draw(); });
    draw();
  }

  App.lab2 = { html: lab2HTML, bind: lab2Bind, state: lab2State, calc: bayesCalc };
  App.lab3 = { html: lab3HTML, bind: lab3Bind, state: lab3State };
  App.lab4 = { html: lab4HTML, bind: lab4Bind, state: lab4State };
  App.labs = { dist: App.lab1, bayes: App.lab2, mc: App.lab3, ht: App.lab4 };
})(window.App);
