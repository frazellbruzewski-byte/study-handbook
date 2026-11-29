/* ============================================================
   data/syllabus.js  —  课程目录与考频元数据
   频次来源：docs/00-考情分析.md（7 套真题统计）
   ============================================================ */
window.LINALG_DATA = window.LINALG_DATA || {};

window.LINALG_DATA.syllabus = {
  meta: {
    title: '线性代数 · 零基础通关手册',
    totalSections: 59,
    sourceCount: 7,
    sourceDesc: '7 套期末真题 + 1 套 23 页综合题库'
  },
  chapters: [
    {
      id: 'ch0', num: '序', title: '开卷有益', short: '序章',
      intro: '先建立几何与工程直觉。不背公式，只看"线性代数到底在解决什么问题"。',
      sections: [
        { id: '0.1', title: '初识线性代数', freq: 'basic',
          freqNote: '不直接考，但它决定了你后面 59 节是"背公式"还是"真听懂"。' }
      ]
    },
    {
      id: 'ch1', num: '01', title: '行列式', short: '第1章 行列式',
      intro: '一个数，量的是"变换把面积/体积拉伸了多少倍"。5 道大题的第 1 道就出在这里。',
      sections: [
        { id: '1.1', title: '二、三阶行列式', freq: 'basic', freqNote: '2/7 套卷直接考，但它是全部行列式计算的地基。' },
        { id: '1.2', title: '排列的逆序与奇偶性', freq: 'optional', freqNote: '0/7 套卷单独考，但 1.3 判符号 100% 要用它，不能跳过。' },
        { id: '1.3', title: 'n 阶行列式的定义', freq: 'fire', freqNote: '6/7 套卷出现，题型固定：给一项判"是不是行列式的项 + 符号正负"，只换下标。' },
        { id: '1.4', title: '行列式的性质（上）', freq: 'star', freqNote: '5/7 套卷出现，多在判断与选择：换行变号、成比例为零、提公因子。' },
        { id: '1.5', title: '行列式的性质（下）', freq: 'fire', freqNote: '7/7 套卷必考——计算题第 1 题（10 分）固定考四阶数字行列式。' },
        { id: '1.6', title: '行列式按行（列）展开', freq: 'star', freqNote: '2/7 套卷直接考：求某个代数余子式，或求 A₁₁+A₁₃ 这类组合。' },
        { id: '1.7', title: '按行（列）展开法则的推广', freq: 'star', freqNote: '1/7 套卷出现过，属拉分点：4A₁₂−8A₂₂−6A₃₂−4A₄₂ 的求法。' },
        { id: '1.8', title: '克拉默（Cramer）法则', freq: 'optional', freqNote: '7 套卷均未直接命题。只需知道结论与适用条件，不必刷题。' }
      ]
    },
    {
      id: 'ch2', num: '02', title: '矩阵及其运算', short: '第2章 矩阵',
      intro: '把"一堆数"当成一个整体来运算。这里藏着最多"想当然就错"的陷阱。',
      sections: [
        { id: '2.1', title: '矩阵的基本概念', freq: 'basic', freqNote: '不单独考，但"同型才能加""方阵才有行列式"这类前提全从这里来。' },
        { id: '2.2', title: '矩阵的线性运算和转置', freq: 'basic', freqNote: '2/7 套卷出现：对称矩阵相关命题、转置性质。' },
        { id: '2.3', title: '矩阵乘法的概念', freq: 'basic', freqNote: '1/7 套卷直接考乘法计算，但它是后面所有运算的母体。' },
        { id: '2.4', title: '矩阵乘法的运算规律', freq: 'fire', freqNote: '5/7 套卷出现，是最高频的判断题：AB=AC 能否推 B=C、AB=O 是否必有零因子。' },
        { id: '2.5', title: '方阵的行列式', freq: 'fire', freqNote: '7/7 套卷必考填空：|kA|=kⁿ|A|、|AB|=|BA|、给阶数不同求 |BA|。' },
        { id: '2.6', title: '伴随矩阵', freq: 'star', freqNote: '4/7 套卷出现：r(A*) 的三分法、AA*=|A|E 的特征值。' },
        { id: '2.7', title: '逆矩阵的定义和性质', freq: 'star', freqNote: '4/7 套卷出现：判断"A≠O 是否可逆"、判定给定矩阵是否可逆。' },
        { id: '2.8', title: '逆矩阵定义的简化', freq: 'basic', freqNote: '不单独考，但它把"验算逆矩阵"的工作量砍掉一半。' },
        { id: '2.9', title: '逆矩阵的运算法则', freq: 'fire', freqNote: '5/7 套卷出现：(kA)⁻¹、(A⁻¹+B⁻¹)⁻¹、由 A²+bA+cE=O 反解 A⁻¹。' },
        { id: '2.10', title: '用逆矩阵求解矩阵方程', freq: 'star', freqNote: '2/7 套卷出现，多为 9–10 分计算题：AX=B ⇒ X=A⁻¹B，注意左右乘顺序。' },
        { id: '2.11', title: '分块矩阵的定义和运算', freq: 'basic', freqNote: '1/7 套卷出现，主要是分块矩阵的乘法与求逆。' },
        { id: '2.12', title: '矩阵的行、列分块法', freq: 'basic', freqNote: '不直接考，但它是第 4 章"向量组"视角的来源。' },
        { id: '2.13', title: '分块对角矩阵和分块三角矩阵', freq: 'basic', freqNote: '1/7 套卷填空考过：[[0,2B],[A,0]] 的逆。' }
      ]
    },
    {
      id: 'ch3', num: '03', title: '矩阵的初等变换', short: '第3章 初等变换',
      intro: '线性代数里唯一的"万能工具"。求逆、求秩、解方程组，全靠它。',
      sections: [
        { id: '3.1', title: '初等变换的定义', freq: 'basic', freqNote: '不单独考，但 5 道大题里有 4 道的第一步就是它。' },
        { id: '3.2', title: '初等矩阵', freq: 'basic', freqNote: '1/7 套卷出现：初等矩阵的转置/乘积是否仍是初等矩阵。' },
        { id: '3.3', title: '初等变换与初等矩阵的关系', freq: 'basic', freqNote: '1/7 套卷出现：A 经初等变换得 B，|A|=0 是否必有 |B|=0。' },
        { id: '3.4', title: '可逆矩阵的初等变换', freq: 'basic', freqNote: '不直接考，是 3.5 的理论依据。' },
        { id: '3.5', title: '用初等变换求逆矩阵', freq: 'fire', freqNote: '6/7 套卷必考——计算题第 2 题（10 分）固定考求逆。' },
        { id: '3.6', title: '矩阵的秩', freq: 'star', freqNote: '3/7 套卷出现：秩的定义、"添一列秩不减"。' },
        { id: '3.7', title: '用初等变换求矩阵的秩', freq: 'basic', freqNote: '1/7 套卷填空直接给数字矩阵求秩。' },
        { id: '3.8', title: '矩阵秩的一些重要结论', freq: 'star', freqNote: '4/7 套卷出现，高频填空：r(A*) 与 r(A) 的三分法。' },
        { id: '3.9', title: '等价矩阵', freq: 'star', freqNote: '3/7 套卷出现：相似⇒等价、等价⇏相似、合同与相似互不蕴含。' }
      ]
    },
    {
      id: 'ch4', num: '04', title: '线性方程组', short: '第4章 线性方程组',
      intro: '整本书的"主战场"。五道大题里有两道半在这一章。',
      sections: [
        { id: '4.1', title: '线性方程组解的判定定理', freq: 'fire', freqNote: '3/7 套卷直接考，且是大题第 4 题的判据：r(A) 与 r(A|b) 比、与 n 比。' },
        { id: '4.2', title: '用高斯消元法求解线性方程组', freq: 'fire', freqNote: '7/7 套卷必用，一切方程组题的总入口。' },
        { id: '4.3', title: 'n 维向量组的定义', freq: 'basic', freqNote: '不单独考，是"把方程组看成向量关系"的语言基础。' },
        { id: '4.4', title: '向量组线性相关性的定义', freq: 'basic', freqNote: '1/7 套卷判断直接考定义表述。' },
        { id: '4.5', title: '向量组线性相关性的判定方法', freq: 'star', freqNote: '2/7 套卷出现：给 3 个具体向量判相关/无关。' },
        { id: '4.6', title: '向量组线性相关性的系列性质', freq: 'fire', freqNote: '5/7 套卷出现，且是证明题三大母题之首：无关+加一个相关 ⇒ 可唯一表示。' },
        { id: '4.7', title: '等价向量组', freq: 'optional', freqNote: '0/7 套卷直接考，理解"秩相同即等价"即可。' },
        { id: '4.8', title: '极大线性无关组的概念', freq: 'basic', freqNote: '不单独考，是 4.10 的定义前提。' },
        { id: '4.9', title: '向量组的秩', freq: 'fire', freqNote: '6/7 套卷出现，选择题固定项："秩为 r ⇒ 任意 r+1 个向量必相关"。' },
        { id: '4.10', title: '极大线性无关组的求法', freq: 'fire', freqNote: '6/7 套卷必考——计算题第 3 题（10 分）：列摆、行变换、读主元列。' },
        { id: '4.11', title: '向量空间的基和维数', freq: 'optional', freqNote: '0/7 套卷出现。教材有，真题无，点亮技能树即可。' },
        { id: '4.12', title: '向量空间的基变换与坐标变换', freq: 'optional', freqNote: '0/7 套卷出现，选学。' },
        { id: '4.13', title: '齐次线性方程组解的结构', freq: 'star', freqNote: '2/7 套卷出现：基础解系向量个数 = n − r(A)。' },
        { id: '4.14', title: '非齐次线性方程组解的结构', freq: 'fire', freqNote: '7/7 套卷必考——计算题第 4 题：特解 + 基础解系；填空常给两个解求通解。' }
      ]
    },
    {
      id: 'ch5', num: '05', title: '矩阵的相似变换', short: '第5章 相似变换',
      intro: '找一组"好坐标"，把矩阵变成对角形。特征值就是这组坐标的钥匙。',
      sections: [
        { id: '5.1', title: '特征值与特征向量的定义', freq: 'star', freqNote: '1/7 套卷单独考定义，但每年计算题都会用到求解流程。' },
        { id: '5.2', title: '特征值与特征向量的性质', freq: 'fire', freqNote: '7/7 套卷必考：f(λ) 是 f(A) 的特征值（6 套卷都考）、不同特征值的特征向量不成比例。' },
        { id: '5.3', title: '相似矩阵的概念', freq: 'fire', freqNote: '5/7 套卷出现：A~B ⇒ |A|=|B|（唯一正确项）。' },
        { id: '5.4', title: '矩阵的相似对角化', freq: 'star', freqNote: '4/7 套卷出现：特征值互异 ⇒ 可对角化；给特征值+可对角化反求 r(λE−A)。' }
      ]
    },
    {
      id: 'ch6', num: '06', title: '二次型', short: '第6章 二次型',
      intro: '把二次多项式写成 xᵀAx，再用正交变换把它"转正"。压轴大题在这里。',
      sections: [
        { id: '6.1', title: '向量的内积', freq: 'basic', freqNote: '1/7 套卷出现：实对称矩阵不同特征值的特征向量内积为 0。' },
        { id: '6.2', title: '正交向量组', freq: 'basic', freqNote: '不单独考，但 6.8 遇到重根必须用施密特正交化。' },
        { id: '6.3', title: '正交矩阵', freq: 'basic', freqNote: '1/7 套卷证明题考过 H=E−2xxᵀ：证对称 + HᵀH=E。' },
        { id: '6.4', title: '正交变换', freq: 'basic', freqNote: '不单独考，是 6.8 的框架。' },
        { id: '6.5', title: '二次型及其标准形', freq: 'star', freqNote: '2/7 套卷出现：写出二次型的矩阵（交叉项系数要除以 2）。' },
        { id: '6.6', title: '矩阵的合同', freq: 'star', freqNote: '3/7 套卷出现：相似、合同、等价三者的蕴含关系辨析。' },
        { id: '6.7', title: '用拉格朗日配方法化二次型为标准形', freq: 'optional', freqNote: '0/7 套卷直接考——7 套全用正交变换法。只学"与正交变换法的区别"。' },
        { id: '6.8', title: '用正交变换化二次型为标准形', freq: 'fire', freqNote: '7/7 套卷必考——计算压轴题（10–12 分），五步流程一步不能少。' },
        { id: '6.9', title: '惯性定律', freq: 'optional', freqNote: '0/7 套卷直接考，只记结论（正/负惯性指数不变）。' },
        { id: '6.10', title: '二次型的正定性', freq: 'fire', freqNote: '7/7 套卷必考：正定 ⟺ n 个特征值全正（年年出现在判断/填空）。' }
      ]
    }
  ]
};

/* 本章五道必考大题索引 —— 首页与冲刺模式使用 */
window.LINALG_DATA.bigFive = [
  { n: 1, title: '计算四阶行列式', score: '10 分', sec: '1.5', desc: '找 1 → 倍加消元 → 化上三角 → 对角相乘' },
  { n: 2, title: '求逆矩阵', score: '10 分', sec: '3.5', desc: '(A|E) 行变换 → (E|A⁻¹)' },
  { n: 3, title: '求极大线性无关组并表示其余向量', score: '10 分', sec: '4.10', desc: '列摆 → 行变换 → 定主元列 → 读系数' },
  { n: 4, title: '解非齐次线性方程组', score: '10–12 分', sec: '4.14', desc: '增广矩阵 → 判秩 → 特解 + 基础解系' },
  { n: 5, title: '正交变换化二次型为标准形', score: '10–12 分', sec: '6.8', desc: '写 A → 特征值 → 特征向量 → 施密特 → 单位化 → 拼 Q' }
];

/* 扁平化索引，运行时构建 */
window.LINALG_DATA.flatSections = (function () {
  var out = [];
  window.LINALG_DATA.syllabus.chapters.forEach(function (ch) {
    ch.sections.forEach(function (s, i) {
      out.push({
        id: s.id, title: s.title, freq: s.freq, freqNote: s.freqNote,
        chapterId: ch.id, chapterNum: ch.num, chapterTitle: ch.title,
        indexInChapter: i, chapterSectionCount: ch.sections.length
      });
    });
  });
  return out;
})();
