/* ============================================================
   data/cheatsheet.js — 期末救命速查总表（2 张）
   ① 8 大常用分布 + 3 大抽样分布全景速查表
   ② 第 7 章区间估计公式交互式选型决策树
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};

window.PROB_DATA.cheat = {

  distributions: {
    title: '8 大常用分布 + 3 大抽样分布全景速查表',
    groups: [
      {
        name: '一、离散型随机变量（5 个）',
        items: [
          {
            name: '0-1 分布 $B(1,p)$', tags: ['2.2'],
            tex: '$P(X=1)=p,\\quad P(X=0)=1-p$',
            mean: '$p$', var: '$p(1-p)$',
            add: '不可加',
            use: '单次成败试验；一切二项分布的特例'
          },
          {
            name: '二项分布 $B(n,p)$', tags: ['2.2', '7.1'],
            tex: '$P(X=k)=\\binom{n}{k}p^{k}(1-p)^{n-k},\\quad k=0,1,\\dots,n$',
            mean: '$np$', var: '$np(1-p)$',
            add: '可加：若 $X_1\\sim B(n_1,p),\\ X_2\\sim B(n_2,p)$ 独立，则 $X_1+X_2\\sim B(n_1+n_2,p)$',
            use: 'n 次独立重复试验成功次数；最可能次数 $\\lfloor (n+1)p \\rfloor$'
          },
          {
            name: '泊松分布 $P(\\lambda)$', tags: ['2.2'],
            tex: '$P(X=k)=\\dfrac{e^{-\\lambda}\\lambda^{k}}{k!},\\quad k=0,1,2,\\dots$',
            mean: '$\\lambda$', var: '$\\lambda$',
            add: '可加：$X_1\\sim P(\\lambda_1),\\ X_2\\sim P(\\lambda_2)$ 独立 $\\Rightarrow X_1+X_2\\sim P(\\lambda_1+\\lambda_2)$',
            use: '单位时间稀有事件次数；$n$ 大 $p$ 小时的二项分布近似 $B(n,p)\\approx P(np)$'
          },
          {
            name: '几何分布 $G(p)$', tags: ['2.2'],
            tex: '$P(X=k)=(1-p)^{k-1}p,\\quad k=1,2,\\dots$（试验到首次成功为止的次数）',
            mean: '$\\dfrac{1}{p}$', var: '$\\dfrac{1-p}{p^{2}}$',
            add: '不可加（但无记忆性 $P(X>m+n|X>m)=P(X>n)$）',
            use: '首次成功所需试验次数；离散无记忆性'
          },
          {
            name: '超几何分布 $H(N,M,n)$', tags: ['2.2'],
            tex: '$P(X=k)=\\dfrac{\\binom{M}{k}\\binom{N-M}{n-k}}{\\binom{N}{n}}$',
            mean: '$n\\dfrac{M}{N}$', var: '$n\\dfrac{M}{N}\\dfrac{N-M}{N}\\dfrac{N-n}{N-1}$',
            add: '不可加',
            use: '不放回抽样（抽球、抽检合格品）；$N$ 大而 $n$ 小时近似二项'
          }
        ]
      },
      {
        name: '二、连续型随机变量（3 个）',
        items: [
          {
            name: '均匀分布 $U(a,b)$', tags: ['2.4'],
            tex: '$f(x)=\\dfrac{1}{b-a},\\quad a\\le x\\le b$',
            mean: '$\\dfrac{a+b}{2}$', var: '$\\dfrac{(b-a)^{2}}{12}$',
            add: '不可加',
            use: '几何等可能模型；$E(X^2)=\\dfrac{(b-a)^2}{3}+\\mu^2$'
          },
          {
            name: '指数分布 $E(\\lambda)$', tags: ['2.4', '7.1'],
            tex: '$f(x)=\\lambda e^{-\\lambda x},\\quad x>0$',
            mean: '$\\dfrac{1}{\\lambda}$', var: '$\\dfrac{1}{\\lambda^{2}}$',
            add: '自身不可加；但 $\\sum_{i=1}^{n}X_i\\sim E(n\\lambda)$',
            use: '泊松过程的等待时间；无记忆性；MLE $\\hat\\lambda=1/\\bar X$'
          },
          {
            name: '正态分布 $N(\\mu,\\sigma^{2})$', tags: ['2.4', '6.3', '7.3'],
            tex: '$f(x)=\\dfrac{1}{\\sqrt{2\\pi}\\sigma}e^{-\\dfrac{(x-\\mu)^{2}}{2\\sigma^{2}}}$',
            mean: '$\\mu$', var: '$\\sigma^{2}$',
            add: '最强大：独立时 $aX+bY\\sim N(a\\mu_X+b\\mu_Y,\\ a^{2}\\sigma_X^{2}+b^{2}\\sigma_Y^{2})$',
            use: '标准化 $\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)$；一切区间估计的基石'
          }
        ]
      },
      {
        name: '三、3 大抽样分布（统计推断专用）',
        items: [
          {
            name: '卡方分布 $\\chi^{2}(k)$', tags: ['6.2', '6.3'],
            tex: '$f(x)=\\dfrac{x^{k/2-1}e^{-x/2}}{2^{k/2}\\Gamma(k/2)},\\quad x>0$',
            mean: '$k$', var: '$2k$',
            add: '可加：$\\chi^{2}(n_1)+\\chi^{2}(n_2)\\sim\\chi^{2}(n_1+n_2)$',
            use: '$k$ 个独立 $N(0,1)$ 的平方和；$(n-1)S^{2}/\\sigma^{2}\\sim\\chi^{2}(n-1)$；方差区间估计'
          },
          {
            name: 't 分布 $t(\\nu)$', tags: ['6.2', '6.3', '7.3'],
            tex: '$f(t)=\\dfrac{\\Gamma\\left(\\dfrac{\\nu+1}{2}\\right)}{\\sqrt{\\nu\\pi}\\,\\Gamma\\left(\\dfrac{\\nu}{2}\\right)}\\left(1+\\dfrac{t^{2}}{\\nu}\\right)^{-\\dfrac{\\nu+1}{2}}$',
            mean: '$0\\ (\\nu>1)$', var: '$\\dfrac{\\nu}{\\nu-2}\\ (\\nu>2)$',
            add: '不可加',
            use: '$\\sigma$ 未知时 $(\\bar X-\\mu)/(S/\\sqrt{n})\\sim t(n-1)$；$\\nu\\to\\infty$ 趋于 $N(0,1)$'
          },
          {
            name: 'F 分布 $F(d_1,d_2)$', tags: ['6.2', '6.3', '7.4'],
            tex: '$f(x)=\\dfrac{\\left(d_1x/d_2\\right)^{d_1/2}\\left(d_2/(d_1x+d_2)\\right)^{d_2/2}}{x\\,B(d_1/2,d_2/2)},\\ x>0$',
            mean: '$\\dfrac{d_2}{d_2-2}\\ (d_2>2)$', var: '$\\dfrac{2d_2^{2}}{(d_1-2)d_2^{2}(d_2-4)}\\ (d_2>4)$',
            add: '不可加；但 $F\\cdot\\dfrac{1}{F(d_2,d_1)}\\sim F(1,1)$',
            use: '两方差之比 $S_1^{2}/S_2^{2}$（大分子在前）；方差比区间估计'
          }
        ]
      }
    ]
  },

  ciTree: {
    title: '第 7 章区间估计公式交互式选型决策树',
    steps: [
      {
        id: 'root',
        q: '① 你要估计哪个参数？',
        opts: [
          { id: 'mu', label: '单个总体的均值 μ', next: 's_mu' },
          { id: 'var', label: '单个总体的方差 σ²', next: 's_var' },
          { id: 'mudiff', label: '两个总体的均值差 μ₁-μ₂', next: 's_dmu' },
          { id: 'ratio', label: '两个总体的方差比 σ₁²/σ₂²', next: 's_dvar' }
        ]
      },
      {
        id: 's_mu',
        q: '② 单正态总体：总体方差 σ² 是否已知？',
        opts: [
          { id: 'known', label: '已知 σ²', res: 'mu_known' },
          { id: 'unknown', label: '未知 σ²', res: 'mu_unknown' }
        ]
      },
      {
        id: 's_var',
        q: '② 单正态总体方差的区间估计（枢轴量固定）',
        opts: [
          { id: 'any', label: '直接查看结果', res: 'var_single' }
        ]
      },
      {
        id: 's_dmu',
        q: '② 双正态总体：两总体方差情况如何？',
        opts: [
          { id: 'eqknown', label: '方差已知且相等', res: 'dmu_known' },
          { id: 'unknown', label: '方差未知（或不等）', res: 'dmu_unknown' }
        ]
      },
      {
        id: 's_dvar',
        q: '② 双正态总体方差比的区间估计（枢轴量固定）',
        opts: [
          { id: 'any', label: '直接查看结果', res: 'dvar' }
        ]
      }
    ],
    results: {
      mu_known: {
        title: '单正态总体均值 μ 的区间估计（σ² 已知）',
        blocks: [
          { lbl: '前提', tex: '$X\\sim N(\\mu,\\sigma^{2})$，$\\sigma^{2}$ 已知，样本量 $n$' },
          { lbl: '枢轴量', tex: '$\\dfrac{\\bar X-\\mu}{\\sigma/\\sqrt{n}}\\sim N(0,1)$' },
          { lbl: '置信区间', tex: '$\\left(\\bar X-z_{\\alpha/2}\\dfrac{\\sigma}{\\sqrt{n}},\\;\\;\\bar X+z_{\\alpha/2}\\dfrac{\\sigma}{\\sqrt{n}}\\right)$' },
          { lbl: '分位点', tex: '$z_{\\alpha/2}=1.96\\ (\\alpha=0.05)$' }
        ],
        note: '⚠ 易错：已知的是 <b>方差 σ²</b>，公式里除的是 <b>标准差 σ=√σ²</b>。'
      },
      mu_unknown: {
        title: '单正态总体均值 μ 的区间估计（σ² 未知）',
        blocks: [
          { lbl: '前提', tex: '$X\\sim N(\\mu,\\sigma^{2})$，$\\sigma^{2}$ 未知，样本量 $n$，样本标准差 $S$（分母 $n-1$）' },
          { lbl: '枢轴量', tex: '$\\dfrac{\\bar X-\\mu}{S/\\sqrt{n}}\\sim t(n-1)$' },
          { lbl: '置信区间', tex: '$\\left(\\bar X-t_{\\alpha/2}(n-1)\\dfrac{S}{\\sqrt{n}},\\;\\;\\bar X+t_{\\alpha/2}(n-1)\\dfrac{S}{\\sqrt{n}}\\right)$' },
          { lbl: '分位点', tex: '$t_{\\alpha/2}(n-1)$，<b>自由度是 n-1 不是 n</b>；$\\alpha=0.05,n=10$ 时 $t_{0.025}(9)=2.262$、$n=30$ 时 2.045、$n=60$ 时 2.000' }
        ],
        note: '⚠ 易错：自由度写 n 或 n-1 是第 7 章头号失分点；σ 已知时用 Z 不用 t。'
      },
      var_single: {
        title: '单正态总体方差 σ² 的区间估计',
        blocks: [
          { lbl: '前提', tex: '$X\\sim N(\\mu,\\sigma^{2})$，样本量 $n$，样本方差 $S^{2}=\\dfrac{1}{n-1}\\sum(X_i-\\bar X)^{2}$' },
          { lbl: '枢轴量', tex: '$\\dfrac{(n-1)S^{2}}{\\sigma^{2}}\\sim\\chi^{2}(n-1)$' },
          { lbl: '置信区间', tex: '$\\left(\\dfrac{(n-1)S^{2}}{\\chi^{2}_{\\alpha/2}(n-1)},\\;\\;\\dfrac{(n-1)S^{2}}{\\chi^{2}_{1-\\alpha/2}(n-1)}\\right)$' },
          { lbl: '分位点', tex: '$\\chi^{2}_{\\alpha/2}(n-1)$ 与 $\\chi^{2}_{1-\\alpha/2}(n-1)$，<b>分母的 n-1 不能漏</b>；注意 $\\chi^2$ 表右端概率是 $1-\\alpha/2$，左端是 $\\alpha/2$' }
        ],
        note: '⚠ 易错：$\\chi^2$ 分位数表的上侧概率列写的是 $1-\\alpha/2$，查表时上下限要对调。'
      },
      dmu_known: {
        title: '双正态总体均值差 μ₁-μ₂ 的区间估计（方差已知且相等）',
        blocks: [
          { lbl: '前提', tex: '$X\\sim N(\\mu_1,\\sigma^{2}),\\ Y\\sim N(\\mu_2,\\sigma^{2})$，$\\sigma^{2}$ 已知，$\\sigma_1^{2}=\\sigma_2^{2}=\\sigma^{2}$' },
          { lbl: '枢轴量', tex: '$\\dfrac{(\\bar X-\\bar Y)-(\\mu_1-\\mu_2)}{\\sigma\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}}\\sim N(0,1)$' },
          { lbl: '置信区间', tex: '$\\left((\\bar X-\\bar Y)-z_{\\alpha/2}\\sigma\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}},\\;\\;(\\bar X-\\bar Y)+z_{\\alpha/2}\\sigma\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}\\right)$' }
        ],
        note: '⚠ 易错：方差"已知且相等"用 Z；"未知"必须用 t 且不能直接用 Z。'
      },
      dmu_unknown: {
        title: '双正态总体均值差 μ₁-μ₂ 的区间估计（方差未知）',
        blocks: [
          { lbl: '前提', tex: '两总体方差未知（$n_1,n_2$ 都较大时可用合并方差近似）' },
          { lbl: '枢轴量（合并方差）', tex: '$\\dfrac{(\\bar X-\\bar Y)-(\\mu_1-\\mu_2)}{S_p\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}}\\sim t(n_1+n_2-2)$' },
          { lbl: '合并方差', tex: '$S_p^{2}=\\dfrac{(n_1-1)S_1^{2}+(n_2-1)S_2^{2}}{n_1+n_2-2}$' },
          { lbl: '置信区间', tex: '$\\left((\\bar X-\\bar Y)-t_{\\alpha/2}(n_1+n_2-2)\\,S_p\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}},\\;\\;(\\bar X-\\bar Y)+t_{\\alpha/2}(n_1+n_2-2)\\,S_p\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}\\right)$' },
          { lbl: '两方差不等（Welch）', tex: '$t$ 分布自由度用 Satterthwaite 近似 $\\dfrac{\\left(\\dfrac{S_1^{2}}{n_1}+\\dfrac{S_2^{2}}{n_2}\\right)^{2}}{\\dfrac{(S_1^{2}/n_1)^{2}}{n_1-1}+\\dfrac{(S_2^{2}/n_2)^{2}}{n_2-1}}$' }
        ],
        note: '⚠ 易错：自由度 n₁+n₂-2；标准误是 $\\sqrt{1/n_1+1/n_2}$ 而不是 $\\sqrt{1/n}$。'
      },
      dvar: {
        title: '双正态总体方差比 σ₁²/σ₂² 的区间估计',
        blocks: [
          { lbl: '前提', tex: '$X\\sim N(\\mu_1,\\sigma_1^{2}),\\ Y\\sim N(\\mu_2,\\sigma_2^{2})$，$\\mu_1,\\mu_2$ 未知' },
          { lbl: '枢轴量', tex: '$\\dfrac{S_1^{2}/\\sigma_1^{2}}{S_2^{2}/\\sigma_2^{2}}\\sim F(n_1-1,\\;n_2-1)$' },
          { lbl: '置信区间', tex: '$\\left(\\dfrac{S_1^{2}}{S_2^{2}}\\cdot\\dfrac{1}{F_{\\alpha/2}(n_1-1,n_2-1)},\\;\\;\\dfrac{S_1^{2}}{S_2^{2}}\\cdot\\dfrac{1}{F_{1-\\alpha/2}(n_1-1,n_2-1)}\\right)$' },
          { lbl: '分位点', tex: '$F_{\\alpha/2}(n_1-1,n_2-1)$ 与 $F_{1-\\alpha/2}(n_1-1,n_2-1)$，<b>大自由度在前</b>' }
        ],
        note: '⚠ 易错：F 表第一行是分子自由度（n₁-1），第二行是分母自由度（n₂-1）；分位点表右端概率为 α/2 与 1-α/2 两栏要对调。'
      }
    }
  }
};
