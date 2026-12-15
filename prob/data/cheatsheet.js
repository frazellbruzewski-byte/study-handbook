/* ============================================================
   data/cheatsheet.js — 期末救命速查总表（4 大核心标签页）
   ① 8 大常用分布 + 3 大抽样分布全景速查表（已勘误修复全部数学公式）
   ② 第 7 章区间估计交互式选型决策树（统一本校上分位点 u_α）
   ③ 第 8 章假设检验交互式选型决策树（含干扰临界值甄别）
   ④ 考前 10 分钟终极速背卡片（符号统一 + 关键词秒选公式 + 必背临界值）
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};

window.PROB_DATA.cheat = {

  distributions: {
    title: '8 大常用分布 + 3 大抽样分布全景速查表（本校统一符号版）',
    groups: [
      {
        name: '一、离散型随机变量（5 个，其中几何/超几何为补充防漏行）',
        items: [
          {
            name: '0-1 分布 $B(1,p)$', tags: ['2.2', '4.2'],
            tex: '$P\\{X=k\\}=p^{k}(1-p)^{1-k},\\quad k=0,1$',
            mean: '$p$', var: '$pq=p(1-p)$',
            add: '$n$ 个独立同分布之和 $\\sim B(n,p)$',
            use: '单次成败试验（发芽/命中/合格）；⚠️ 课件 4-2-2 表误印方差为 $p$，正确为 $pq$'
          },
          {
            name: '二项分布 $B(n,p)$', tags: ['2.2', '5.2'],
            tex: '$P\\{X=k\\}=C_n^k p^{k}q^{n-k},\\quad k=0,1,\\dots,n$',
            mean: '$np$', var: '$npq=np(1-p)$',
            add: '同 $p$ 独立可加：$B(n_1,p)+B(n_2,p)\\sim B(n_1+n_2,p)$',
            use: '农林高频母题：最可能成功次数 $\\lfloor(n+1)p\\rfloor$；⚠️ 课件 4-2-2 表误印方差为 $np$'
          },
          {
            name: '泊松分布 $P(\\lambda)$', tags: ['2.2', '5.2', '7.1'],
            tex: '$P\\{X=k\\}=\\dfrac{\\lambda^{k}e^{-\\lambda}}{k!},\\quad k=0,1,2,\\dots$',
            mean: '$\\lambda$', var: '$\\lambda$',
            add: '独立可加：$P(\\lambda_1)+P(\\lambda_2)\\sim P(\\lambda_1+\\lambda_2)$',
            use: '本校记 $P(\\lambda)$ 非 $\\pi(\\lambda)$；$E(X)=D(X)=\\lambda$；卷 5/8 必考独立泊松和的 CLT 渐近 $N(n\\lambda,n\\lambda)$'
          },
          {
            name: '几何分布 $G(p)$（补充）', tags: ['2.2'],
            tex: '$P\\{X=k\\}=pq^{k-1},\\quad k=1,2,\\dots$',
            mean: '$\\dfrac{1}{p}$', var: '$\\dfrac{1-p}{p^{2}}$',
            add: '不可加（具离散无记忆性）',
            use: '独立重复试验直到「首次成功」所需总次数'
          },
          {
            name: '超几何分布 $H(N,M,n)$（补充）', tags: ['2.2'],
            tex: '$P\\{X=k\\}=\\dfrac{C_M^k C_{N-M}^{n-k}}{C_N^n}$',
            mean: '$n\\dfrac{M}{N}$', var: '$n\\dfrac{M}{N}\\dfrac{N-M}{N}\\dfrac{N-n}{N-1}$',
            add: '不可加',
            use: '有限总体不放回摸球/抽检；$N$ 远大于 $n$ 时近似 $B(n,M/N)$'
          }
        ]
      },
      {
        name: '二、连续型随机变量（3 个）',
        items: [
          {
            name: '均匀分布 $U(a,b)$', tags: ['2.4', '7.1'],
            tex: '$f(x)=\\dfrac{1}{b-a},\\quad a<x<b$',
            mean: '$\\dfrac{a+b}{2}$', var: '$\\dfrac{(b-a)^{2}}{12}$',
            add: '不可加',
            use: '$E(X^2)=\\dfrac{(b-a)^2}{12}+\\left(\\dfrac{a+b}{2}\\right)^2=\\dfrac{a^2+ab+b^2}{3}$；$U(0,\\theta)$ 矩估计 $2\\bar{X}$、MLE 为 $X_{(n)}$'
          },
          {
            name: '指数分布 $E(\\lambda)$（率参数）', tags: ['2.4', '7.1'],
            tex: '$f(x)=\\lambda e^{-\\lambda x},\\quad x>0$',
            mean: '$\\dfrac{1}{\\lambda}$', var: '$\\dfrac{1}{\\lambda^{2}}$',
            add: '和不为指数；但独立极小值 $\\min(X_1,\\dots,X_n)\\sim E(n\\lambda)$',
            use: '无记忆性 $P\\{X>s+t\\mid X>s\\}=P\\{X>t\\}$；⚠️ 若卷面给 $\\frac{1}{\\theta}e^{-x/\\theta}$ 则 $E(X)=\\theta$'
          },
          {
            name: '正态分布 $N(\\mu,\\sigma^{2})$', tags: ['2.4', '6.3', '7.3', '8.2'],
            tex: '$f(x)=\\dfrac{1}{\\sqrt{2\\pi}\\sigma}e^{-\\frac{(x-\\mu)^{2}}{2\\sigma^{2}}}$',
            mean: '$\\mu$', var: '$\\sigma^{2}$',
            add: '独立线性组合仍正态：$aX+bY\\sim N(a\\mu_1+b\\mu_2,\\ a^2\\sigma_1^2+b^2\\sigma_2^2)$',
            use: '标准化 $\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)$；$\\Phi(-x)=1-\\Phi(x)$；全部区间估计与假设检验基石'
          }
        ]
      },
      {
        name: '三、3 大抽样分布（统计推断专用，全用上 α 分位点）',
        items: [
          {
            name: '卡方分布 $\\chi^{2}(n)$', tags: ['6.2', '6.3', '7.3'],
            tex: '独立 $X_i\\sim N(0,1)$，则 $\\sum_{i=1}^n X_i^2\\sim\\chi^2(n)$',
            mean: '$n$', var: '$2n$',
            add: '独立可加：$\\chi^{2}(n_1)+\\chi^{2}(n_2)\\sim\\chi^{2}(n_1+n_2)$',
            use: '$\\dfrac{(n-1)S^{2}}{\\sigma^{2}}\\sim\\chi^{2}(n-1)$；$\\mu$ 已知时 $\\dfrac{\\sum(X_i-\\mu)^2}{\\sigma^2}\\sim\\chi^2(n)$'
          },
          {
            name: '$t$ 分布 $t(n)$', tags: ['6.2', '6.3', '7.3', '8.2'],
            tex: '$X\\sim N(0,1),\\ Y\\sim\\chi^2(n)$ 独立 $\\Rightarrow \\dfrac{X}{\\sqrt{Y/n}}\\sim t(n)$',
            mean: '$0\\ (n>1)$', var: '$\\dfrac{n}{n-2}\\ (n>2)$',
            add: '不可加；对称：$t_{1-\\alpha}(n)=-t_\\alpha(n)$',
            use: '$\\sigma^2$ 未知小样本：$\\dfrac{\\bar{X}-\\mu}{S/\\sqrt{n}}\\sim t(n-1)$；$n>45$ 近似 $N(0,1)$'
          },
          {
            name: '$F$ 分布 $F(n_1,n_2)$', tags: ['6.2', '6.3', '7.4', '9.1'],
            tex: '$X\\sim\\chi^2(n_1),\\ Y\\sim\\chi^2(n_2)$ 独立 $\\Rightarrow \\dfrac{X/n_1}{Y/n_2}\\sim F(n_1,n_2)$',
            mean: '$\\dfrac{n_2}{n_2-2}\\ (n_2>2)$', var: '$\\dfrac{2n_2^2(n_1+n_2-2)}{n_1(n_2-2)^2(n_2-4)}\\ (n_2>4)$',
            add: '倒数：$1/F\\sim F(n_2,n_1)$；$T\\sim t(n)\\Rightarrow T^2\\sim F(1,n)$',
            use: '必考转换：$F_{1-\\alpha}(n_1,n_2)=\\dfrac{1}{F_\\alpha(n_2,n_1)}$（自由度必须交换！）'
          }
        ]
      }
    ]
  },

  ciTree: {
    title: '第 7 章区间估计交互式选型决策树（本校统一 u_α 体系）',
    steps: [
      {
        id: 'root',
        q: '① 题目要求估计哪个未知参数？',
        opts: [
          { id: 'mu', label: '🔥 单正态总体均值 μ（真题必考）', next: 's_mu' },
          { id: 'var', label: '📎 单正态总体方差 σ²（低频）', res: 'var_single' },
          { id: 'mudiff', label: '🧭 双正态总体均值差 μ₁-μ₂（未见真题）', next: 's_dmu' },
          { id: 'ratio', label: '🧭 双正态总体方差比 σ₁²/σ₂²（未见真题）', res: 'dvar' }
        ]
      },
      {
        id: 's_mu',
        q: '② 单正态总体均值 μ：总体方差 σ² 是否已知？',
        opts: [
          { id: 'known', label: '✅ 已知 σ²（或已知总体标准差 σ）→ 用 U 分布', res: 'mu_known' },
          { id: 'unknown', label: '❓ 未知 σ²（只给了样本标准差 S）→ 用 t 分布', res: 'mu_unknown' }
        ]
      },
      {
        id: 's_dmu',
        q: '② 双正态总体均值差 μ₁-μ₂：两总体方差情况？',
        opts: [
          { id: 'known', label: '两总体方差 σ₁², σ₂² 均已知 → 用 U 分布', res: 'dmu_known' },
          { id: 'unknown_eq', label: '方差未知但相等（σ₁²=σ₂²）→ 用合并方差 S_w² 与 t 分布', res: 'dmu_unknown' }
        ]
      }
    ],
    results: {
      mu_known: {
        title: '🔥 单正态总体均值 μ 的区间估计（σ² 已知 · 卷 5 & 卷 7 真题直考）',
        blocks: [
          { lbl: '枢轴量', tex: '$U=\\dfrac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}}\\sim N(0,1)$' },
          { lbl: '双侧置信区间（置信度 $1-\\alpha$）', tex: '$\\left(\\bar{X}-\\dfrac{\\sigma}{\\sqrt{n}}u_{\\alpha/2},\\;\\;\\bar{X}+\\dfrac{\\sigma}{\\sqrt{n}}u_{\\alpha/2}\\right)$' },
          { lbl: '单侧置信下限 / 上限', tex: '下限：$\\bar{X}-\\dfrac{\\sigma}{\\sqrt{n}}u_\\alpha$；上限：$\\bar{X}+\\dfrac{\\sigma}{\\sqrt{n}}u_\\alpha$（注意单侧用 $\\alpha$！）' },
          { lbl: '由 $\\Phi(x)$ 反推 $u_{\\alpha/2}$', tex: '双侧查 $\\Phi(u_{\\alpha/2})=1-\\dfrac{\\alpha}{2}$：置信度 $0.95\\Rightarrow \\Phi=0.975\\Rightarrow u_{0.025}=1.96$' }
        ],
        note: '⚠ 高频避坑：① 题干若给「方差 $\\sigma^2=25$」，代入的是标准差 $\\sigma=5$；② 本校卷面常写大写 $U_{\\alpha/2}$，与课件 $u_{\\alpha/2}$、外部教材 $z_{\\alpha/2}$ 完全等价。'
      },
      mu_unknown: {
        title: '⭐ 单正态总体均值 μ 的区间估计（σ² 未知 · 练习题填空 27 & 测验高频）',
        blocks: [
          { lbl: '枢轴量', tex: '$T=\\dfrac{\\bar{X}-\\mu}{S/\\sqrt{n}}\\sim t(n-1)$' },
          { lbl: '双侧置信区间（置信度 $1-\\alpha$）', tex: '$\\left(\\bar{X}-\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1),\\;\\;\\bar{X}+\\dfrac{S}{\\sqrt{n}}t_{\\alpha/2}(n-1)\\right)$' },
          { lbl: '大样本近似（$n\\ge 50$）', tex: '当 $n$ 较大且未给 $t$ 值只给 $u_{\\alpha/2}$ 时，可用 $u_{\\alpha/2}$ 替代 $t_{\\alpha/2}(n-1)$' }
        ],
        note: '⚠ 高频避坑：① 自由度一定是 $n-1$ 不是 $n$；② 用无偏样本标准差 $S=\\sqrt{\\frac{1}{n-1}\\sum(X_i-\\bar{X})^2}$（老卷称样本修正标准差 $s^*$）。'
      },
      var_single: {
        title: '📎 单正态总体方差 σ² 的区间估计（μ 未知 · 无课件低频补全）',
        blocks: [
          { lbl: '枢轴量（$\\mu$ 未知）', tex: '$\\chi^2=\\dfrac{(n-1)S^{2}}{\\sigma^{2}}\\sim\\chi^{2}(n-1)$' },
          { lbl: '双侧置信区间', tex: '$\\left(\\dfrac{(n-1)S^{2}}{\\chi^{2}_{\\alpha/2}(n-1)},\\;\\;\\dfrac{(n-1)S^{2}}{\\chi^{2}_{1-\\alpha/2}(n-1)}\\right)$' },
          { lbl: '$\\mu$ 已知补充', tex: '枢轴量 $\\dfrac{\\sum(X_i-\\mu)^2}{\\sigma^2}\\sim\\chi^2(n)$，自由度变为 $n$' }
        ],
        note: '⚠ 防写反口诀：**「左除大、右除小」**——$\\chi^2_{\\alpha/2}(n-1)$ 较大放在左端点分母，$\\chi^2_{1-\\alpha/2}(n-1)$ 较小放在右端点分母！'
      },
      dmu_known: {
        title: '🧭 双正态总体均值差 μ₁-μ₂（σ₁², σ₂² 已知 · 未见真题）',
        blocks: [
          { lbl: '枢轴量', tex: '$U=\\dfrac{(\\bar{X}-\\bar{Y})-(\\mu_1-\\mu_2)}{\\sqrt{\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}}}\\sim N(0,1)$' },
          { lbl: '双侧置信区间', tex: '$\\left((\\bar{X}-\\bar{Y})\\pm u_{\\alpha/2}\\sqrt{\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}}\\right)$' }
        ],
        note: '无本校课件，按教材 7.4 节目录精简补全（未见期末真题）。'
      },
      dmu_unknown: {
        title: '🧭 双正态总体均值差 μ₁-μ₂（σ₁²=σ₂² 未知 · 未见真题）',
        blocks: [
          { lbl: '合并样本方差 $S_w^2$', tex: '$S_w^{2}=\\dfrac{(n_1-1)S_1^{2}+(n_2-1)S_2^{2}}{n_1+n_2-2}$' },
          { lbl: '枢轴量', tex: '$T=\\dfrac{(\\bar{X}-\\bar{Y})-(\\mu_1-\\mu_2)}{S_w\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}}\\sim t(n_1+n_2-2)$' },
          { lbl: '双侧置信区间', tex: '$\\left((\\bar{X}-\\bar{Y})\\pm t_{\\alpha/2}(n_1+n_2-2)\\,S_w\\sqrt{\\dfrac{1}{n_1}+\\dfrac{1}{n_2}}\\right)$' }
        ],
        note: '无本校课件，按教材 7.4 节目录精简补全（未见期末真题）。'
      },
      dvar: {
        title: '🧭 双正态总体方差比 σ₁²/σ₂²（未见真题）',
        blocks: [
          { lbl: '枢轴量', tex: '$F=\\dfrac{S_1^{2}/\\sigma_1^{2}}{S_2^{2}/\\sigma_2^{2}}\\sim F(n_1-1,\\;n_2-1)$' },
          { lbl: '双侧置信区间', tex: '$\\left(\\dfrac{S_1^{2}}{S_2^{2}}\\cdot\\dfrac{1}{F_{\\alpha/2}(n_1-1,n_2-1)},\\;\\;\\dfrac{S_1^{2}}{S_2^{2}}\\cdot F_{\\alpha/2}(n_2-1,n_1-1)\\right)$' }
        ],
        note: '利用 $F_{1-\\alpha/2}(n_1-1,n_2-1)=1/F_{\\alpha/2}(n_2-1,n_1-1)$ 化简右端点。无本校课件（未见真题）。'
      }
    }
  },

  htTree: {
    title: '第 8 章假设检验交互式选型决策树（10 分压轴大题秒选工具）',
    steps: [
      {
        id: 'ht_root',
        q: '① 题干检验什么参数？',
        opts: [
          { id: 'mean', label: '🔥 单正态总体均值 μ（压轴 10 分必考！）', next: 'ht_sigma' },
          { id: 'var', label: '🧭 单正态总体方差 σ²（未见真题）', res: 'ht_var' },
          { id: 'two', label: '🧭 双总体均值差 / 方差比（未见真题）', res: 'ht_two' }
        ]
      },
      {
        id: 'ht_sigma',
        q: '② 总体方差 σ²（或总体标准差 σ）是否已知？',
        opts: [
          { id: 'known', label: '✅ 已知 σ²（如“标准差不变”“历史标准差 σ=185”）→ U 检验', next: 'ht_u_dir' },
          { id: 'small', label: '❓ 未知 σ²，小样本（n < 50，题干给 t 临界值）→ t 检验', next: 'ht_t_dir' },
          { id: 'large', label: '📊 未知 σ²，大样本（n ≥ 50，如 n=100 乳牛题，给 U 临界值）→ 近似 U 检验', res: 'ht_u_large' }
        ]
      },
      {
        id: 'ht_u_dir',
        q: '③ 看题干问法，确定检验方向（双侧 / 右侧 / 左侧）：',
        opts: [
          { id: 'two', label: '「有无显著影响 / 差异 / 不同 / 能否认为等于 μ₀」→ 双侧', res: 'ht_u_two' },
          { id: 'left', label: '「是否显著降低 / 减少 / 低于 μ₀」（如卷 6 铁水题）→ 左侧', res: 'ht_u_left' },
          { id: 'right', label: '「是否显著提高 / 增加 / 高于 μ₀」→ 右侧', res: 'ht_u_right' }
        ]
      },
      {
        id: 'ht_t_dir',
        q: '③ 看题干问法，确定 t 检验方向（自由度永远是 n-1）：',
        opts: [
          { id: 'two', label: '「有无显著差异 / 能否接受均值等于 μ₀」（练习题脉搏/矿砂题）→ 双侧', res: 'ht_t_two' },
          { id: 'one', label: '「是否显著提高 / 降低」→ 单侧（右 / 左）', res: 'ht_t_one' }
        ]
      }
    ],
    results: {
      ht_u_two: {
        title: '🔥 单正态均值双侧 U 检验（σ² 已知 · 卷 3 锂电池压轴题同款）',
        blocks: [
          { lbl: '① 提出假设', tex: '$H_0:\\mu=\\mu_0,\\qquad H_1:\\mu\\ne\\mu_0$' },
          { lbl: '② 检验统计量', tex: '$U=\\dfrac{\\bar{X}-\\mu_0}{\\sigma/\\sqrt{n}}\\sim N(0,1)$' },
          { lbl: '③ 拒绝域（用 $\\alpha/2$！）', tex: '$W=\\{\\lvert U\\rvert\\ge u_{\\alpha/2}\\}$（$\\alpha=0.05$ 时 $u_{0.025}=1.96$）' }
        ],
        note: '💡 结论模板：若 $\\lvert u\\rvert\\ge u_{\\alpha/2}$ 则「拒绝 $H_0$，认为有显著影响/差异」；否则「不拒绝 $H_0$，无充分理由认为有显著差异」。'
      },
      ht_u_left: {
        title: '🔥 单正态均值左侧 U 检验（σ² 已知 · 卷 6 铁水含碳量压轴题同款）',
        blocks: [
          { lbl: '① 提出假设', tex: '$H_0:\\mu\\ge\\mu_0\\ (\\text{或 }\\mu=\\mu_0),\\qquad H_1:\\mu<\\mu_0$' },
          { lbl: '② 检验统计量', tex: '$U=\\dfrac{\\bar{X}-\\mu_0}{\\sigma/\\sqrt{n}}\\sim N(0,1)$' },
          { lbl: '③ 拒绝域（用 $\\alpha$ 且带负号！）', tex: '$W=\\{U\\le -u_\\alpha\\}$（$\\alpha=0.05$ 时 $-u_{0.05}=-1.645$）' }
        ],
        note: '⚠ 干扰项甄别（卷 6 经典陷阱）：题干同时给 $u_{0.05}, u_{0.025}, t_{0.05}(4), t_{0.05}(5)$ → ① 看到「标准差不变」直接划掉所有 $t$ 值；② 看到「显著降低」为单侧，划掉 $u_{0.025}$，锁定 $u_{0.05}=1.645$！'
      },
      ht_u_right: {
        title: '🔥 单正态均值右侧 U 检验（σ² 已知）',
        blocks: [
          { lbl: '① 提出假设', tex: '$H_0:\\mu\\le\\mu_0\\ (\\text{或 }\\mu=\\mu_0),\\qquad H_1:\\mu>\\mu_0$' },
          { lbl: '② 检验统计量', tex: '$U=\\dfrac{\\bar{X}-\\mu_0}{\\sigma/\\sqrt{n}}\\sim N(0,1)$' },
          { lbl: '③ 拒绝域（用 $\\alpha$！）', tex: '$W=\\{U\\ge u_\\alpha\\}$（$\\alpha=0.05$ 时 $u_{0.05}=1.645$）' }
        ],
        note: '💡 单侧检验看「不等号箭头」：备择假设 $H_1:\\mu>\\mu_0$ 朝右，拒绝域就是 $U\\ge u_\\alpha$ 朝右！'
      },
      ht_u_large: {
        title: '🔥 大样本近似 U 检验（σ² 未知且 n ≥ 50 · 卷 5 乳牛产奶压轴题同款）',
        blocks: [
          { lbl: '① 检验统计量（用样本标准差 $S$ 替代 $\\sigma$）', tex: '$U=\\dfrac{\\bar{X}-\\mu_0}{S/\\sqrt{n}}\\overset{\\text{近似}}{\\sim} N(0,1)$' },
          { lbl: '② 双侧 / 右侧 / 左侧拒绝域', tex: '双侧 $\\lvert U\\rvert\\ge u_{\\alpha/2}$；右侧 $U\\ge u_\\alpha$；左侧 $U\\le -u_\\alpha$' }
        ],
        note: '💡 考场信号：样本量 $n\\ge 50$（如 $n=100$）且题干只给样本标准差 $s$ 和 $U_{0.025}=1.96$，直接套近似 $U$ 检验！'
      },
      ht_t_two: {
        title: '⭐ 单正态均值双侧 t 检验（σ² 未知小样本 · 练习题 2 道大题同款）',
        blocks: [
          { lbl: '① 提出假设', tex: '$H_0:\\mu=\\mu_0,\\qquad H_1:\\mu\\ne\\mu_0$' },
          { lbl: '② 检验统计量', tex: '$t=\\dfrac{\\bar{X}-\\mu_0}{S/\\sqrt{n}}\\sim t(n-1)$' },
          { lbl: '③ 拒绝域（自由度 $n-1$！）', tex: '$W=\\{\\lvert t\\rvert\\ge t_{\\alpha/2}(n-1)\\}$' }
        ],
        note: '⚠ 必避大坑：小样本 $t$ 检验自由度一定是 $n-1$（如 $n=9$ 查 $t_{\\alpha/2}(8)$，$n=4$ 查 $t_{0.005}(3)$），绝对不能选成 $t(n)$！'
      },
      ht_t_one: {
        title: '⭐ 单正态均值单侧 t 检验（σ² 未知小样本）',
        blocks: [
          { lbl: '检验统计量', tex: '$t=\\dfrac{\\bar{X}-\\mu_0}{S/\\sqrt{n}}\\sim t(n-1)$' },
          { lbl: '右侧拒绝域（$H_1:\\mu>\\mu_0$）', tex: '$t\\ge t_\\alpha(n-1)$' },
          { lbl: '左侧拒绝域（$H_1:\\mu<\\mu_0$）', tex: '$t\\le -t_\\alpha(n-1)$' }
        ],
        note: '口诀：单侧用 $\\alpha$（不除以 2），双侧用 $\\alpha/2$；左侧拒绝域加负号。'
      },
      ht_var: {
        title: '🧭 单正态总体方差 σ² 的 χ² 检验（未见真题）',
        blocks: [
          { lbl: '检验统计量（$\\mu$ 未知）', tex: '$\\chi^2=\\dfrac{(n-1)S^2}{\\sigma_0^2}\\sim\\chi^2(n-1)$' },
          { lbl: '双侧拒绝域（$H_1:\\sigma^2\\ne\\sigma_0^2$）', tex: '$\\chi^2\\le\\chi^2_{1-\\alpha/2}(n-1)$ 或 $\\chi^2\\ge\\chi^2_{\\alpha/2}(n-1)$' },
          { lbl: '右侧 / 左侧拒绝域', tex: '右（$\\sigma^2>\\sigma_0^2$）：$\\chi^2\\ge\\chi^2_\\alpha(n-1)$；左（$\\sigma^2<\\sigma_0^2$）：$\\chi^2\\le\\chi^2_{1-\\alpha}(n-1)$' }
        ],
        note: '无本校课件，按教材 8.2 二目录精简补全（未见期末真题）。'
      },
      ht_two: {
        title: '🧭 双正态总体均值差与方差比检验（未见真题）',
        blocks: [
          { lbl: '均值差（$\\sigma_1^2,\\sigma_2^2$ 已知）', tex: '$U=\\dfrac{\\bar{X}-\\bar{Y}}{\\sqrt{\\sigma_1^2/n_1+\\sigma_2^2/n_2}}\\sim N(0,1)$' },
          { lbl: '均值差（$\\sigma_1^2=\\sigma_2^2$ 未知）', tex: '$t=\\dfrac{\\bar{X}-\\bar{Y}}{S_w\\sqrt{1/n_1+1/n_2}}\\sim t(n_1+n_2-2)$' },
          { lbl: '方差比（$H_0:\\sigma_1^2=\\sigma_2^2$）', tex: '$F=\\dfrac{S_1^2}{S_2^2}\\sim F(n_1-1,n_2-1)$' }
        ],
        note: '无本校课件，按教材 8.3 节目录精简补全（未见期末真题）。'
      }
    }
  },

  quickCards: {
    title: '考前 10 分钟终极速背卡片',
    symbols: [
      { name: '指数分布（极高危！）', std: '$X\\sim E(\\lambda),\\ f(x)=\\lambda e^{-\\lambda x}\\ (x>0)$', tip: '本校默认率参数 $E(X)=1/\\lambda, D(X)=1/\\lambda^2$；但卷 7 曾给 $\\frac{1}{\\theta}e^{-x/\\theta}$（此时 $E(X)=\\theta$），考场先看密度再代公式！' },
      { name: '样本方差 vs 二阶中心矩（极高危！）', std: '$S^2=\\frac{1}{n-1}\\sum(X_i-\\bar{X})^2$（无偏）<br>$B_2=S_n^2=\\frac{1}{n}\\sum(X_i-\\bar{X})^2$（有偏）', tip: '矩估计和 MLE 给出的方差估计量是 $B_2$（分母 $n$）；老真题把分母 $n-1$ 叫做「样本修正方差 $s^{*2}$」。' },
      { name: '四大上 $\\alpha$ 分位点', std: '$u_\\alpha,\\ \\chi^2_\\alpha(n),\\ t_\\alpha(n),\\ F_\\alpha(n_1,n_2)$', tip: '一律为**右侧尾部面积 $=\\alpha$**；本校用 $u_\\alpha$（考卷常写 $U_\\alpha$，外书用 $z_\\alpha$），三者等价。' },
      { name: '总体 $k$ 阶原点矩', std: '第 4 章 $\\mu_k$ / 第 6~7 章 $\\alpha_k$', tip: '都表示 $E(X^k)$；注意别把总体原点矩 $\\alpha_k$ 和显著性水平 $\\alpha$ 搞混。' },
      { name: '分位点必背转换', std: '$u_{1-\\alpha}=-u_\\alpha,\\ t_{1-\\alpha}(n)=-t_\\alpha(n)$<br>$F_{1-\\alpha}(n_1,n_2)=\\frac{1}{F_\\alpha(n_2,n_1)}$', tip: '$T\\sim t(n)\\Rightarrow T^2\\sim F(1,n)$；$F$ 转换两侧自由度必须交换！' }
    ],
    quantiles: [
      { alpha: '$0.10$', two: '$u_{0.05}=1.645$（$\\Phi=0.95$）', one: '$u_{0.10}=1.282$（$\\Phi=0.90$）' },
      { alpha: '$0.05$（最常考）', two: '**$u_{0.025}=1.96$**（$\\Phi=0.975$）', one: '**$u_{0.05}=1.645$**（$\\Phi=0.95$）' },
      { alpha: '$0.01$', two: '**$u_{0.005}=2.576$**（常取 $2.58$，$\\Phi=0.995$）', one: '$u_{0.01}=2.326$（常取 $2.33$，$\\Phi=0.99$）' }
    ],
    keywords: [
      { kw: '「至少一个发生」「都不发生」', target: '第 1 章', action: '对立事件 + 德摩根律：$P(A\\cup B)=1-P(\\bar{A}\\bar{B})$' },
      { kw: '「已知结果，反推原因（来自甲厂的概率）」', target: '1.5 贝叶斯', action: '全概率做分母，对应分支放分子（执果索因）' },
      { kw: '「发芽率 $p$，种 $n$ 粒，最可能发芽几粒」', target: '2.2 二项分布', action: '直接算 $(n+1)p$：非整数取下整 $\\lfloor(n+1)p\\rfloor$，整数则取 $k$ 和 $k-1$' },
      { kw: '「给 $f(x)$ 或 $f(x,y)$ 含未知常数 $k$」', target: '2.4 / 3.1', action: '第一步必用归一性 $\\int f=1$ 或 $\\iint f=1$ 解出 $k$' },
      { kw: '「判别二维连续 $X,Y$ 是否独立」', target: '3.4 独立性', action: '先看支集区域：非矩形（如三角形/圆）直接不独立；矩形再验 $f(x,y)=f_X(x)f_Y(y)$' },
      { kw: '「求 $D(aX-bY+c)$」', target: '4.2 / 4.3', action: '常数 $c$ 直接扔，独立时减号变加号：$a^2D(X)+b^2D(Y)$；不独立减 $2ab\\mathrm{Cov}(X,Y)$' },
      { kw: '「给 $E(X),D(X)$ 估算概率，没给具体分布」', target: '5.1 切比雪夫', action: '秒选 $P\\{\\lvert X-\\mu\\rvert<\\varepsilon\\}\\ge 1-D(X)/\\varepsilon^2$' },
      { kw: '「$n$ 个独立同分布之和 / $n$ 次试验概率近似」', target: '5.2 CLT', action: '三步标准化：算总均值 $n\\mu$、总方差 $n\\sigma^2$，除以 $\\sqrt{n}\\sigma$ 查 $\\Phi$' },
      { kw: '「求参数 $\\theta$ 的矩估计 & 极大似然估计」', target: '7.1 点估计', action: '矩估计令 $E(X)=\\bar{X}$；MLE 写 $L\\to\\ln L\\to$ 求导 $=0$（均匀分布直接取 $X_{(n)}$）' },
      { kw: '「判断线性组合 $\\sum c_iX_i$ 无偏且最有效」', target: '7.2 优良性', action: '先筛系数和 $\\sum c_i=1$（无偏），再比系数平方和 $\\sum c_i^2$ 最小者（等权最优）' },
      { kw: '「检验新工艺/品系有无显著影响/降低/提高」', target: '8.2 假设检验', action: '五步模板：$\\sigma$ 已知或 $n\\ge 50$ 用 $U$，$\\sigma$ 未知小样本用 $t(n-1)$；双侧 $\\alpha/2$，单侧 $\\alpha$' }
    ]
  }
};
