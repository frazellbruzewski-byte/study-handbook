/* ============================================================
   data/meta.js — 全局命名空间、考情全景数据、3天/7天突击计划与原卷勘误
   ============================================================ */
(function (global) {
  'use strict';

  global.LINALG_DATA = {
    meta: {
      title: '线性代数（农林类）· 零基础期末速通手册',
      shortTitle: '线性代数',
      subtitle: '零基础速通版 · 303 项 SymPy 100% 验算',
      storageKey: 'linalg.handbook.v1',
      examStats: {
        papersCount: 6,
        motherProblemsCount: 30,
        sympyChecks: 303,
        chapters: [
          { id: 'ch01', num: '第 1 章', name: '行列式', avg: 15.5, range: '11~18 分', role: '稳拿基础分（6/6 必考 4 阶大题）', color: '#6C5CE7' },
          { id: 'ch02', num: '第 2 章', name: '矩阵', avg: 16.8, range: '10~21 分', role: '选填高频 + 必考求逆/矩阵方程', color: '#3B82F6' },
          { id: 'ch03', num: '第 3 章', name: '初等变换与秩', avg: 6.7, range: '2~13 分', role: '全书万能引擎（贯通 70+ 分）', color: '#0E9BA5' },
          { id: 'ch04', num: '第 4 章', name: '方程组与向量组', avg: 34.7, range: '25~41 分', role: '第一大分仓（2 道大题 + 证明）', color: '#F43F5E' },
          { id: 'ch05', num: '第 5 章', name: '特征值与相似', avg: 9.3, range: '6~14 分', role: '选填必考 + 23-24 新增 10 分大题', color: '#F59E08' },
          { id: 'ch06', num: '第 6 章', name: '内积与二次型', avg: 17.0, range: '14~25 分', role: '第二大分仓（10~12 分正交压轴）', color: '#10B981' }
        ],
        battlefields: [
          { num: 1, name: '4 阶行列式计算', freq: '6/6 (100%)', score: '9~10 分', trick: '找 1 造 0 降阶 / 行和相等提公因子', target: '#/ch/ch01' },
          { num: 2, name: '逆矩阵 / 解矩阵方程', freq: '6/6 (100%)', score: '9~10 分', trick: '2 阶口诀秒逆；3 阶拼 (A|E) 只做行变换', target: '#/ch/ch03' },
          { num: 3, name: '向量组秩与极大无关组', freq: '6/6 (100%)', score: '10 分', trick: '按列拼矩阵 → 行最简读主元列与表出系数', target: '#/ch/ch04' },
          { num: 4, name: '非齐次方程组 / 含参讨论', freq: '6/6 (100%)', score: '10~12 分', trick: '增广阵化阶梯 → 盯最后一行 → 非齐特+齐通', target: '#/ch/ch04' },
          { num: 5, name: '正交变换化三元二次型', freq: '6/6 (100%)', score: '10~12 分', trick: '交叉项除 2 → 求 λ,ξ → 重根正交化 → 单位化拼 Q', target: '#/ch/ch06' },
          { num: 6, name: '特征值与相似对角化 + 证明', freq: '最新卷新增 / 5/6 证明', score: '10+6~10 分', trick: '凑因式求 |λE-A|=0 + 四步线性无关证明模板', target: '#/ch/ch05' }
        ]
      },
      plans: {
        '3day': {
          name: '3 天极限保及格（60~75 分）',
          desc: '死磕初等行变换 + 五大战场保姆级 SOP，确保大题步步踩分！',
          items: [
            { id: 'p3-1', day: 'Day 1 上午', title: '第 1 章：4 阶数字型 & 行和相等行列式', target: '#/ch/ch01', hint: '先练 Lab 2 行列式展开，亲手算 2 道 4 阶母题' },
            { id: 'p3-2', day: 'Day 1 下午', title: '第 2~3 章：2 阶秒逆 + (A|E) 初等行变换求逆', target: '#/ch/ch03', hint: '用 Lab 1 练熟只做行变换，严禁混用列变换' },
            { id: 'p3-3', day: 'Day 1 晚上', title: '第 1~3 章高频选填：分块求逆 / 多项式求逆 / |kA|', target: '#/ch/ch02', hint: '背熟穿脱原则与副对角求逆口诀' },
            { id: 'p3-4', day: 'Day 2 上午', title: '第 4 章前半：齐次/非齐次通解 + 含参讨论', target: '#/ch/ch04', hint: '34.7 分第一大分仓！务必写清 k1,k2 为任意常数' },
            { id: 'p3-5', day: 'Day 2 下午', title: '第 4 章后半：极大无关组表出 + 四步证明模板', target: '#/ch/ch04', hint: '牢记“按列拼矩阵、只做行变换、取原向量”' },
            { id: 'p3-6', day: 'Day 3 上午', title: '第 5 章：凑因式求特征值 + 套壳映射选填', target: '#/ch/ch05', hint: '用 Lab 3 理解特征向量方向不变，背熟套壳表' },
            { id: 'p3-7', day: 'Day 3 下午', title: '第 6 章：正交变换五步流水线 + 正定顺序主子式', target: '#/ch/ch06', hint: '用 Lab 4 走通单根与重根两道压轴母题' },
            { id: 'p3-8', day: 'Day 3 晚上', title: '背诵考前 2 小时终极速查表 + 刷 1 套真题', target: '#/cheat', hint: '默念 8 大红线 + 5 条 10 秒验算秘籍' }
          ]
        },
        '7day': {
          name: '7 天高分冲刺通关（85~95+ 分）',
          desc: '全 6 章 SOP + 30 道本校母题 + 真题模拟全扫清，冲击高分！',
          items: [
            { id: 'p7-1', day: 'Day 1', title: '第 1 章全通（含爪型/含参 4 阶 + 代数余子式替换）', target: '#/ch/ch01', hint: '完成第 1 章全部小节、母题与随堂自测' },
            { id: 'p7-2', day: 'Day 2', title: '第 2~3 章全通（矩阵方程、双参求秩、左行右列）', target: '#/ch/ch02', hint: '重点攻克 AB=2B+A 移项防漏 E 与含参求秩' },
            { id: 'p7-3', day: 'Day 3', title: '第 4 章上：齐次/非齐次方程组通解与含参讨论', target: '#/ch/ch04', hint: '练熟 23-24 四.1 含参大题与 18-19 5 元非齐次大题' },
            { id: 'p7-4', day: 'Day 4', title: '第 4 章下：极大无关组表出与线性相关性证明', target: '#/ch/ch04', hint: '手写 23-24 五证明题，熟记相关性 6 大铁律' },
            { id: 'p7-5', day: 'Day 5', title: '第 5 章全通：重根对角化正反对比 + 相似不变量', target: '#/ch/ch05', hint: '掌握 n - R(λE-A) = k 判据与相似 6 不变量' },
            { id: 'p7-6', day: 'Day 6', title: '第 6 章全通：单/重根正交变换 + 配方法 + 正定', target: '#/ch/ch06', hint: '攻克 18-19 重根施密特正交化与 Householder 证明' },
            { id: 'p7-7', day: 'Day 7', title: '真题演练全真模考 + 错题本清零 + 终极速查表', target: '#/exam', hint: '限时完成客观题与大题踩分自评，清空错题队列' }
          ]
        }
      },
      errata: [
        { type: '原件裁切', source: '23-24 期末卷 三.1', desc: '4 阶行列式第 4 列右侧在原扫描件中被物理裁切（第 3 行第 4 列仅剩负号），本手册严守红线未猜补，仅讲解其第 (2) 问代数余子式组合题眼。' },
        { type: '原卷笔误', source: '23-24 期末卷 一.2', desc: String.raw`第 2 列印为 $2\alpha_2-3\alpha_2$（字面算得 $-3$，疑似原意 $2\alpha_2-3\alpha_1$ 得 $6$）。` },
        { type: '官方答案错', source: '试卷 34 B 卷 三.4', desc: '原答案误印为 C，SymPy 与理论核查正确应为 D。' },
        { type: '官方答案错', source: '试卷 34 B 卷 四.5', desc: String.raw`$\lambda=10$ 特征向量单位化漏负号，正确应为 $\left(\frac{1}{3},\frac{2}{3},-\frac{2}{3}\right)^T$。` },
        { type: '官方答案错', source: '试卷 34 A 卷 四.4', desc: String.raw`中间同解方程漏印 $x_5$ 系数 $6$（最终基础解系本身正确）。` },
        { type: '官方答案错', source: '练习题 四.7 方法二', desc: String.raw`$A^{-1}$ 第 1 行第 2 列误印为 $-\frac{1}{5}$，正确为 $-\frac{11}{5}$（方法一正确）。` },
        { type: '作业答案错', source: '第 12 次作业 19.jpg', desc: String.raw`习题 6.10 第 4 题二阶顺序主子式 $\Delta_2$ 误印为 $2>0$，正确为 $1>0$（结论 $t>5$ 正确）。` }
      ]
    },
    chapters: [],
    examBank: [],
    cheatSheet: null
  };
})(window);
