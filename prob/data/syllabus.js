/* ============================================================
   data/syllabus.js — 教材前七章目录树 + 考频标签（Phase 0 统计定稿）
   挂载到 window.PROB_DATA，不依赖 fetch()
   ============================================================ */
window.PROB_DATA = window.PROB_DATA || {};

window.PROB_DATA.meta = {
  title: '概率论与数理统计',
  subtitle: '零基础通关手册（前七章版）',
  school: '河南农业大学',
  scope: '前七章（第一章 ~ 第七章）。第八章「假设检验」不考，真题中仅以整题形式出现，已在真题区标记 8(超纲)。',
  heatLegend: {
    '🔥': '必考大题',
    '⭐': '高频选择填空',
    '📌': '基础概念'
  },
  papers: [
    { id: 'A1718', name: '2017-2018 学年第二学期《概率论与数理统计》期末 A 卷', year: '2017-2018', semester: '第二学期', kind: '期末试卷', questions: 26 },
    { id: 'B1718', name: '2017-2018 学年第二学期《概率论与数理统计》期末 B 卷', year: '2017-2018', semester: '第二学期', kind: '期末试卷', questions: 25 },
    { id: 'P1819', name: '2018-2019 学年第一学期《概率论与数理统计》（工科）期末 A 卷', year: '2018-2019', semester: '第一学期', kind: '期末试卷', questions: 21 },
    { id: 'Q1819', name: '2018-2019 学年第二学期《概率论》期末 A 卷', year: '2018-2019', semester: '第二学期', kind: '期末试卷', questions: 27 },
    { id: 'P2223A', name: '2022-2023 学年第一学期《概率论与数理统计》期末 A 卷', year: '2022-2023', semester: '第一学期', kind: '期末试卷', questions: 17 },
    { id: 'P2223B', name: '《概率论》2022-2023 学年期末试卷', year: '2022-2023', semester: '第一学期', kind: '期末试卷', questions: 16 },
    { id: 'D2223', name: '2022-2023 学年第一学期《概率论与数理统计》期末考试', year: '2022-2023', semester: '第一学期', kind: '期末试卷', questions: 25 },
    { id: 'D2324', name: '2023-2024 学年第一学期《概率论与数理统计》期末考试', year: '2023-2024', semester: '第一学期', kind: '期末试卷', questions: 21 },
    { id: 'P2526', name: '2025-2026 学年第一学期《概率论与数理统计》期末 A 卷（仅第 1-2 页）', year: '2025-2026', semester: '第一学期', kind: '期末试卷', questions: 15 },
    { id: 'BANK', name: '《概率论与数理统计练习题》综合题库', year: '题库', semester: '—', kind: '题库', questions: 102 }
  ]
};

window.PROB_DATA.chapters = [
  { id: 'ch1', num: 1, title: '随机事件及其概率', short: '随机事件与概率', sections: [
    { id: '1.1', title: '随机事件及其运算', heat: '📌', freq: 14 },
    { id: '1.2', title: '随机事件的概率', heat: '🔥', freq: 16 },
    { id: '1.3', title: '古典概型与几何概型', heat: '⭐', freq: 4 },
    { id: '1.4', title: '条件概率与乘法公式', heat: '🔥', freq: 13 },
    { id: '1.5', title: '全概率公式与贝叶斯公式', heat: '🔥', freq: 7 },
    { id: '1.6', title: '事件的独立性', heat: '🔥', freq: 19 }
  ]},
  { id: 'ch2', num: 2, title: '随机变量及其分布', short: '一维随机变量', sections: [
    { id: '2.1', title: '随机变量', heat: '📌', freq: 0 },
    { id: '2.2', title: '离散型随机变量', heat: '🔥', freq: 22 },
    { id: '2.3', title: '随机变量的分布函数', heat: '🔥', freq: 14 },
    { id: '2.4', title: '连续型随机变量', heat: '🔥', freq: 34 },
    { id: '2.5', title: '随机变量函数的分布', heat: '⭐', freq: 7 }
  ]},
  { id: 'ch3', num: 3, title: '多维随机变量及其分布', short: '多维随机变量', sections: [
    { id: '3.1', title: '二维随机变量及其联合分布函数', heat: '⭐', freq: 8 },
    { id: '3.2', title: '边缘分布', heat: '🔥', freq: 16 },
    { id: '3.3', title: '条件分布', heat: '⭐', freq: 0 },
    { id: '3.4', title: '随机变量的独立性', heat: '🔥', freq: 2 },
    { id: '3.5', title: '二维随机变量函数的分布', heat: '⭐', freq: 1 }
  ]},
  { id: 'ch4', num: 4, title: '随机变量的数字特征', short: '数字特征', sections: [
    { id: '4.1', title: '数学期望', heat: '🔥', freq: 15 },
    { id: '4.2', title: '方差', heat: '🔥', freq: 15 },
    { id: '4.3', title: '协方差及相关系数', heat: '🔥', freq: 21 },
    { id: '4.4', title: '矩、协方差矩阵', heat: '📌', freq: 0 }
  ]},
  { id: 'ch5', num: 5, title: '大数定律及中心极限定理', short: '大数定律与CLT', sections: [
    { id: '5.1', title: '大数定律', heat: '⭐', freq: 7 },
    { id: '5.2', title: '中心极限定理', heat: '⭐', freq: 4 }
  ]},
  { id: 'ch6', num: 6, title: '统计量与抽样分布', short: '抽样分布', sections: [
    { id: '6.1', title: '数理统计的基本概念', heat: '⭐', freq: 6 },
    { id: '6.2', title: '常用统计分布', heat: '⭐', freq: 4 },
    { id: '6.3', title: '抽样分布', heat: '⭐', freq: 8 }
  ]},
  { id: 'ch7', num: 7, title: '参数估计', short: '参数估计', sections: [
    { id: '7.1', title: '点估计', heat: '🔥', freq: 13 },
    { id: '7.2', title: '估计量的优良性准则', heat: '⭐', freq: 9 },
    { id: '7.3', title: '区间估计', heat: '🔥', freq: 5 },
    { id: '7.4', title: '两个正态总体参数的区间估计', heat: '🔥', freq: 0 }
  ]}
];

window.PROB_DATA.sectionList = window.PROB_DATA.chapters.reduce(function (acc, ch) {
  ch.sections.forEach(function (s) { acc.push({ id: s.id, title: s.title, heat: s.heat, freq: s.freq, ch: ch.id, chTitle: ch.title, num: ch.num }); });
  return acc;
}, []);
