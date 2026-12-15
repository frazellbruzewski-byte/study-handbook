/* ============================================================
   data/syllabus.js — 全 10 章 36 节教材目录树 + 精确考频分级（河南农业大学）
   基于《概率论与数理统计》教材 10 章目录、58 份本校课件与去重后 8 套历年期末卷整理
   挂载到 window.PROB_DATA，不依赖 fetch()
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};

window.PROB_DATA.meta = {
  title: '概率论与数理统计',
  subtitle: '零基础通关手册 · 全 10 章完整版',
  school: '河南农业大学',
  scope: '完整覆盖教材第 1~10 章（38 节）：1~7.1 节依据 58 份本校 PDF 课件提炼；7.2~10 章无本校课件，严格按历年期末真题考频分级补全（7.2 一/二、7.3 二、8.1、8.2 一为历年真题详写；未见真题小节标注精简框架）。',
  heatLegend: {
    '🔥': '必考',
    '⭐': '高频',
    '📌': '中频',
    '📎': '低频',
    '🧭': '未见真题'
  },
  tierMeta: {
    must: { label: '必考', icon: '🔥', cls: 'tier-must', desc: '几乎每套期末卷必考大题或核心小题（出现率 ≥ 75%）' },
    high: { label: '高频', icon: '⭐', cls: 'tier-high', desc: '多套期末卷反复考查（出现率 50%~74%）' },
    mid:  { label: '中频', icon: '📌', cls: 'tier-mid',  desc: '期末卷出现 1~2 次或以客观题/压轴基础形式考查' },
    low:  { label: '低频', icon: '📎', cls: 'tier-low',  desc: '期末卷偶见或主要在随堂测验/练习题中考查' },
    none: { label: '未见真题', icon: '🧭', cls: 'tier-none', desc: '无本校课件且历年期末卷未见真题，按教材目录精简框架补全' }
  },
  errata: [
    {
      section: '4.2',
      source: '本校课件 4-2-2 第 12 页《典型分布的方差》总表',
      detail: '0-1 分布与二项分布的方差列误印为 $p$ 与 $np$（与期望列重复），正确值应为 $pq$ 与 $npq$（以正文推导为准）。'
    },
    {
      section: '6.1',
      source: '本校课件 6-1-2 第 6 页《统计量》',
      detail: '样本标准差 $S=\\sqrt{S^2}$ 根号内误印为 $\\frac{1}{n}$，与无偏样本方差 $S^2=\\frac{1}{n-1}\\sum(X_i-\\bar{X})^2$ 不一致，正确分母应为 $n-1$。'
    }
  ],
  papers: [
    { id: 'A1718', name: '2017-2018 学年第二学期《概率论与数理统计》期末 A 卷', year: '2017-2018', semester: '第二学期', kind: '期末试卷', scope: '第 1~4 章', questions: 26 },
    { id: 'B1718', name: '2017-2018 学年第二学期《概率论与数理统计》期末 B 卷', year: '2017-2018', semester: '第二学期', kind: '期末试卷', scope: '第 1~4 章', questions: 25 },
    { id: 'P1819', name: '2018-2019 学年第一学期《概率论与数理统计》（工科）期末 A 卷', year: '2018-2019', semester: '第一学期', kind: '期末试卷', scope: '第 1~8 章', questions: 21 },
    { id: 'Q1819', name: '2018-2019 学年第二学期《概率论》期末 A 卷', year: '2018-2019', semester: '第二学期', kind: '期末试卷', scope: '第 1~5 章', questions: 27 },
    { id: 'P2223A', name: '2022-2023 学年第一学期《概率论与数理统计》期末 A 卷', year: '2022-2023', semester: '第一学期', kind: '期末试卷', scope: '第 1~8 章', questions: 17 },
    { id: 'P2223B', name: '《概率论》2022-2023 学年期末试卷', year: '2022-2023', semester: '第一学期', kind: '期末试卷', scope: '第 1~7.3 章', questions: 16 },
    { id: 'D2223', name: '2022-2023 学年第一学期《概率论与数理统计》期末考试', year: '2022-2023', semester: '第一学期', kind: '期末试卷', scope: '第 1~8 章', questions: 25 },
    { id: 'D2324', name: '2023-2024 学年第一学期《概率论与数理统计》期末考试', year: '2023-2024', semester: '第一学期', kind: '期末试卷', scope: '第 1~8 章（同 P1819）', questions: 21 },
    { id: 'P2526', name: '2025-2026 学年第一学期《概率论与数理统计》期末 A 卷（残卷 1-2 页）', year: '2025-2026', semester: '第一学期', kind: '期末试卷', scope: '第 1~8 章', questions: 15 },
    { id: 'BANK', name: '《概率论与数理统计练习题》综合题库', year: '题库', semester: '—', kind: '题库', scope: '第 1~8 章（含 t 检验）', questions: 102 }
  ]
};

window.PROB_DATA.chapters = [
  { id: 'ch1', num: 1, title: '随机事件及其概率', short: '随机事件与概率', share: '12%~18%', hasCourseware: true, sections: [
    { id: '1.1', title: '随机事件及其运算', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 14, hasCourseware: true },
    { id: '1.2', title: '随机事件的概率', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 16, hasCourseware: true },
    { id: '1.3', title: '古典概型与几何概型', heat: '📌', tier: 'mid',  badgeLabel: '中频', freq: 4,  hasCourseware: true },
    { id: '1.4', title: '条件概率与乘法公式', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 13, hasCourseware: true },
    { id: '1.5', title: '全概率公式与贝叶斯公式', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 7,  hasCourseware: true },
    { id: '1.6', title: '事件的独立性', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 19, hasCourseware: true }
  ]},
  { id: 'ch2', num: 2, title: '随机变量及其分布', short: '一维随机变量', share: '16%~22%', hasCourseware: true, sections: [
    { id: '2.1', title: '随机变量', heat: '📎', tier: 'low',  badgeLabel: '低频', freq: 0,  hasCourseware: true },
    { id: '2.2', title: '离散型随机变量', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 22, hasCourseware: true },
    { id: '2.3', title: '随机变量的分布函数', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 14, hasCourseware: true },
    { id: '2.4', title: '连续型随机变量', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 34, hasCourseware: true },
    { id: '2.5', title: '随机变量函数的分布', heat: '📌', tier: 'mid',  badgeLabel: '中频', freq: 7,  hasCourseware: true }
  ]},
  { id: 'ch3', num: 3, title: '多维随机变量及其分布', short: '多维随机变量', share: '18%~24%', hasCourseware: true, sections: [
    { id: '3.1', title: '二维随机变量及其联合分布函数', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 8,  hasCourseware: true },
    { id: '3.2', title: '边缘分布', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 16, hasCourseware: true },
    { id: '3.3', title: '条件分布', heat: '📎', tier: 'low',  badgeLabel: '低频', freq: 0,  hasCourseware: true },
    { id: '3.4', title: '随机变量的独立性', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 10, hasCourseware: true },
    { id: '3.5', title: '二维随机变量函数的分布', heat: '📌', tier: 'mid',  badgeLabel: '中频', freq: 3,  hasCourseware: true }
  ]},
  { id: 'ch4', num: 4, title: '随机变量的数字特征', short: '数字特征', share: '12%~16%', hasCourseware: true, sections: [
    { id: '4.1', title: '数学期望', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 15, hasCourseware: true },
    { id: '4.2', title: '方差', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 15, hasCourseware: true },
    { id: '4.3', title: '协方差及相关系数', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 21, hasCourseware: true },
    { id: '4.4', title: '矩、协方差矩阵', heat: '📎', tier: 'low',  badgeLabel: '低频', freq: 0,  hasCourseware: true }
  ]},
  { id: 'ch5', num: 5, title: '大数定律及中心极限定理', short: '大数定律与CLT', share: '4%~10%', hasCourseware: true, sections: [
    { id: '5.1', title: '大数定律（含切比雪夫不等式）', heat: '⭐', tier: 'high', badgeLabel: '高频', freq: 7,  hasCourseware: true },
    { id: '5.2', title: '中心极限定理', heat: '📌', tier: 'mid',  badgeLabel: '中频', freq: 4,  hasCourseware: true }
  ]},
  { id: 'ch6', num: 6, title: '统计量与抽样分布', short: '抽样分布', share: '6%~10%', hasCourseware: true, sections: [
    { id: '6.1', title: '数理统计的基本概念', heat: '⭐', tier: 'high', badgeLabel: '高频', freq: 6,  hasCourseware: true },
    { id: '6.2', title: '常用统计分布（χ² / t / F）', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 4,  hasCourseware: true },
    { id: '6.3', title: '正态总体的抽样分布', heat: '⭐', tier: 'high', badgeLabel: '高频', freq: 8,  hasCourseware: true }
  ]},
  { id: 'ch7', num: 7, title: '参数估计', short: '参数估计', share: '12%~18%', hasCourseware: 'partial', sections: [
    { id: '7.1', title: '点估计（矩估计与极大似然）', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 13, hasCourseware: true },
    { id: '7.2', title: '估计量的优良性准则', heat: '⭐', tier: 'high', badgeLabel: '高频', freq: 9,  hasCourseware: false },
    { id: '7.3', title: '区间估计', heat: '⭐', tier: 'high', badgeLabel: '高频', freq: 5,  hasCourseware: false },
    { id: '7.4', title: '两个正态总体参数的区间估计', heat: '🧭', tier: 'none', badgeLabel: '未见真题', freq: 0, hasCourseware: false }
  ]},
  { id: 'ch8', num: 8, title: '假设检验', short: '假设检验', share: '10%~12%', hasCourseware: false, sections: [
    { id: '8.1', title: '假设检验的基本概念', heat: '📌', tier: 'mid',  badgeLabel: '中频', freq: 4,  hasCourseware: false },
    { id: '8.2', title: '单正态总体参数的假设检验', heat: '🔥', tier: 'must', badgeLabel: '必考', freq: 7,  hasCourseware: false },
    { id: '8.3', title: '两个正态总体参数的假设检验', heat: '🧭', tier: 'none', badgeLabel: '未见真题', freq: 0, hasCourseware: false },
    { id: '8.4', title: '分布拟合检验', heat: '🧭', tier: 'none', badgeLabel: '未见真题', freq: 0, hasCourseware: false }
  ]},
  { id: 'ch9', num: 9, title: '方差分析', short: '方差分析', share: '0%（未见真题）', hasCourseware: false, sections: [
    { id: '9.1', title: '单因素试验的方差分析', heat: '🧭', tier: 'none', badgeLabel: '未见真题', freq: 0, hasCourseware: false },
    { id: '9.2', title: '双因素试验的方差分析', heat: '🧭', tier: 'none', badgeLabel: '未见真题', freq: 0, hasCourseware: false }
  ]},
  { id: 'ch10', num: 10, title: '线性回归分析', short: '线性回归', share: '0%（未见真题）', hasCourseware: false, sections: [
    { id: '10.1', title: '一元线性回归分析', heat: '🧭', tier: 'none', badgeLabel: '未见真题', freq: 0, hasCourseware: false },
    { id: '10.2', title: '可线性化的一元非线性回归', heat: '🧭', tier: 'none', badgeLabel: '未见真题', freq: 0, hasCourseware: false },
    { id: '10.3', title: '多元线性回归分析', heat: '🧭', tier: 'none', badgeLabel: '未见真题', freq: 0, hasCourseware: false }
  ]}
];

window.PROB_DATA.sectionList = window.PROB_DATA.chapters.reduce(function (acc, ch) {
  ch.sections.forEach(function (s) {
    acc.push({
      id: s.id,
      title: s.title,
      heat: s.heat,
      tier: s.tier,
      badgeLabel: s.badgeLabel,
      freq: s.freq,
      hasCourseware: s.hasCourseware,
      ch: ch.id,
      chTitle: ch.title,
      num: ch.num
    });
  });
  return acc;
}, []);
