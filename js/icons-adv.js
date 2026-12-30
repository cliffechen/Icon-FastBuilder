// 产品优势类 icon：配方优势、体验与效果、品质与信赖、价值与便利。
// 和属性标识（Non-GMO、High Potency…）、产品形态（Fast Acting、Liposomal…）里已有的不重复。
(function () {
  const ICN = window.ICN;
  const { c, dot, p, pf, l, el, rc, rot, leaf, drop, heart, shield, poly, hex, star, spark, rays, arrow, arc, txt } = ICN.g;
  const S = ICN.shapes;

  ICN.GROUPS.adv = [
    { id: 'formula', name: '配方优势' },
    { id: 'effect', name: '体验与效果' },
    { id: 'trust', name: '品质与信赖' },
    { id: 'value', name: '价值与便利' },
  ];

  // 顺时针圆弧，终点带箭头
  const arcArrow = (cx, cy, r, a0, a1, h) => {
    const B = (a1 * Math.PI) / 180, x = cx + r * Math.cos(B), y = cy + r * Math.sin(B);
    return arc(cx, cy, r, a0, a1) + arrow(x + Math.sin(B) * 0.01, y - Math.cos(B) * 0.01, x, y, h || 4.5);
  };
  const FISH = (x, y, k) => {
    const X = (v) => +(x + v * k).toFixed(2), Y = (v) => +(y + v * k).toFixed(2);
    return p('M' + X(-13) + ' ' + Y(0) + 'C' + X(-7) + ' ' + Y(-10) + ' ' + X(7) + ' ' + Y(-10) + ' ' + X(12) + ' ' + Y(0) +
      'C' + X(7) + ' ' + Y(10) + ' ' + X(-7) + ' ' + Y(10) + ' ' + X(-13) + ' ' + Y(0) + 'Z') +
      p('M' + X(12) + ' ' + Y(0) + 'L' + X(19) + ' ' + Y(-6.5) + 'V' + Y(6.5) + 'Z') + dot(X(-7), Y(-1.5), 1.4 * k);
  };
  const BADGE = star(24, 24, 18, 15.5, 12, -90);

  ICN.addIcons('adv', [
    // ---------- 配方优势 ----------
    { id: 'clinically-dosed', g: 'formula', en: 'Clinically Dosed', zh: '临床有效剂量', k: 'dose 剂量 effective',
      fig: p('M11 8H37') + p('M14 8V37A5 5 0 0 0 19 42H29A5 5 0 0 0 34 37V8') + l(14, 16, 19, 16) + l(14, 23, 21, 23) + l(14, 30, 19, 30) + S.check(27, 31, 0.7),
      abs: arc(24, 32, 17, 180, 360) + l(24, 32, 34, 19) + dot(24, 32, 3.2) },
    { id: 'full-spectrum', g: 'formula', en: 'Full Spectrum', zh: '全谱', k: 'full spectrum 全谱 prism 棱镜',
      fig: p('M20 9L34 36H6Z') + l(3, 27, 13, 22.5) + l(27, 22.5, 42, 15) + l(27, 22.5, 42, 22.5) + l(27, 22.5, 42, 30),
      abs: arc(24, 36, 18, 180, 360) + arc(24, 36, 11, 180, 360) + dot(24, 36, 3.2) },
    { id: 'all-in-one', g: 'formula', en: 'All-in-One Formula', zh: '一瓶多效', k: 'all in one 全面 complete',
      fig: c(24, 33, 9) + c(9, 9, 3.5) + c(24, 7, 3.5) + c(39, 9, 3.5) + l(11.5, 12, 18, 25) + l(24, 10.5, 24, 24) + l(36.5, 12, 30, 25),
      abs: c(24, 24, 17) + dot(17.5, 19, 2.8) + dot(30.5, 19, 2.8) + dot(24, 31, 2.8) },
    { id: 'synergistic-blend', g: 'formula', en: 'Synergistic Blend', zh: '协同配方', k: 'synergy 协同 combination 复配',
      fig: c(17.5, 28, 11) + c(30.5, 28, 11) + spark(24, 8.5, 4.5),
      abs: c(17, 24, 11) + c(31, 24, 11) },
    { id: 'multi-benefit', g: 'formula', en: 'Multi-Benefit', zh: '多重功效', k: 'multiple benefits 多效',
      fig: c(24, 24, 6) + arrow(24, 17, 24, 6) + arrow(31, 24, 42, 24) + arrow(24, 31, 24, 42) + arrow(17, 24, 6, 24),
      abs: dot(24, 24, 4) + rays(24, 24, 10, 18, 6) },
    { id: 'triple-action', g: 'formula', en: 'Triple Action', zh: '三重作用', k: '3 in 1 三合一 triple',
      fig: c(24, 17, 9.5) + c(16.5, 30, 9.5) + c(31.5, 30, 9.5),
      abs: p('M24 10L11 34H37Z') + dot(24, 10, 4) + dot(11, 34, 4) + dot(37, 34, 4) },
    { id: 'concentrated', g: 'formula', en: 'Concentrated Formula', zh: '高浓缩', k: 'concentrate 浓缩 extract',
      fig: p('M7 8H41L27.5 22V30H20.5V22Z') + drop(24, 34, 2.4),
      abs: drop(24, 6, 11.5) + dot(24, 26.5, 4.5) },
    { id: 'whole-food', g: 'formula', en: 'Whole Food Based', zh: '天然全食物', k: 'whole food 食物 apple 苹果 fruit',
      fig: p('M24 17C20 12.5 9 12.5 9 25C9 35 16 42 20.5 42C22.5 42 23 41 24 41S25.5 42 27.5 42C32 42 39 35 39 25C39 12.5 28 12.5 24 17Z') +
        l(24, 17, 24.5, 10) + leaf(25.5, 10.5, 34, 5, 0.42),
      abs: c(24, 28, 13) + leaf(24, 15, 33, 5, 0.42) },
    { id: 'bioactive-form', g: 'formula', en: 'Bioactive Form', zh: '活性形式', k: 'active form 活性 molecule 分子',
      fig: hex(19, 27, 12) + c(19, 27, 5.5) + spark(36, 11, 5.5),
      abs: hex(24, 24, 17) + dot(24, 24, 4.5) },
    { id: 'methylated', g: 'formula', en: 'Methylated Form', zh: '甲基化', k: 'methyl 甲基 folate 叶酸 b12',
      fig: hex(17, 29, 10) + l(25.7, 24, 30, 19.5) + txt('CH3', 35, 14, 8.5),
      abs: c(24, 31, 10) + l(24, 21, 24, 14) + dot(24, 9.5, 4.5) },
    { id: 'chelated', g: 'formula', en: 'Chelated Minerals', zh: '螯合矿物', k: 'chelate 螯合 glycinate mineral 矿物',
      fig: dot(24, 24, 4) + c(10, 12, 3.5) + c(38, 12, 3.5) + c(10, 36, 3.5) + c(38, 36, 3.5) +
        l(12.5, 14.5, 20.5, 20.5) + l(35.5, 14.5, 27.5, 20.5) + l(12.5, 33.5, 20.5, 27.5) + l(35.5, 33.5, 27.5, 27.5) +
        p('M13.5 11Q24 5 34.5 11') + p('M13.5 37Q24 43 34.5 37'),
      abs: arc(24, 24, 16, 200, 340) + arc(24, 24, 16, 20, 160) + dot(24, 24, 5) },
    { id: 'patented', g: 'formula', en: 'Patented Ingredient', zh: '专利成分', k: 'patent 专利 trademark',
      fig: p('M9 6H29L37 14V42H9Z') + p('M29 6V14H37') + l(14, 14, 24, 14) + l(14, 20, 31, 20) + c(25, 29, 5.5) + p('M21.5 33.5L20 42L25 39.5L30 42L28.5 33.5'),
      abs: rc(11, 6, 26, 36, 2) + l(17, 14, 31, 14) + dot(24, 29, 5) },

    // ---------- 体验与效果 ----------
    { id: 'fast-results', g: 'effect', en: 'Fast Results', zh: '见效快', k: 'quick results 快速 效果',
      fig: p('M6 38L17 26L24 32L39 15') + p('M30 15H39V24') + l(6, 44 - 2, 42, 42),
      abs: p('M8 40L40 8') + p('M27 8H40V21') },
    { id: 'long-lasting', g: 'effect', en: 'Long-Lasting', zh: '持久有效', k: 'lasting 持久 infinity',
      fig: p('M24 24C20 17 16 15 12.5 15A9 9 0 0 0 12.5 33C16 33 20 31 24 24C28 17 32 15 35.5 15A9 9 0 0 1 35.5 33C32 33 28 31 24 24Z'),
      abs: p('M24 24L15 15A9 9 0 1 0 15 33L33 15A9 9 0 1 1 33 33Z') },
    { id: 'all-day-support', g: 'effect', en: '24-Hour Support', zh: '24 小时支持', k: '24h all day 全天',
      fig: arcArrow(24, 24, 17, -60, 250) + txt('24', 24, 24, 12.5),
      abs: arc(24, 24, 16, -60, 240) + dot(32, 10.14, 3.2) },
    { id: 'steady-energy', g: 'effect', en: 'Steady Energy', zh: '平稳能量', k: 'no crash 不崩溃 sustained energy 持续',
      fig: rc(5, 14, 33, 20, 3.5) + l(42, 20, 42, 28) + p('M23 17.5L16.5 25H23.5L19 31'),
      abs: p('M6 34C11 34 13 20 19 20H42') },
    { id: 'no-jitters', g: 'effect', en: 'No Jitters', zh: '不心慌', k: 'jitter 心慌 jittery caffeine', no: 1,
      fig: p('M6 24L10.5 14L15 34L19.5 14L24 34L28.5 14L33 34L37.5 14L42 24'),
      abs: p('M6 32L15 16L24 32L33 16L42 32') },
    { id: 'non-drowsy', g: 'effect', en: 'Non-Drowsy', zh: '不嗜睡', k: 'drowsy 困 sleepy zz', no: 1,
      fig: ICN.ref('sleep', 'fig'),
      abs: ICN.ref('halal', 'abs') },
    { id: 'gentle-stomach', g: 'effect', en: 'Gentle on Stomach', zh: '温和不伤胃', k: 'gentle 温和 feather 羽毛 stomach 胃',
      fig: p('M38 6C24 6 13 17 13 32C27 32 38 21 38 6Z') + l(38, 6, 8, 42) + l(19, 26, 26, 26.5) + l(25, 18.5, 31.5, 18),
      abs: leaf(10, 38, 38, 10, 0.32) + l(6, 42, 24, 24) },
    { id: 'non-habit-forming', g: 'effect', en: 'Non-Habit Forming', zh: '不成瘾', k: 'habit 成瘾 dependence 依赖 chain',
      fig: rot(-35, rc(3, 18.5, 18, 11, 5.5) + rc(27, 18.5, 18, 11, 5.5)) + l(22, 9, 24, 15) + l(26, 39, 24, 33),
      abs: rot(-35, rc(5, 18, 15, 12, 6) + rc(28, 18, 15, 12, 6)) },
    { id: 'great-taste', g: 'effect', en: 'Great Taste', zh: '口感好', k: 'taste 口味 delicious 美味 flavor',
      fig: c(24, 24, 17.5) + dot(18, 19, 1.8) + dot(30, 19, 1.8) + p('M14.5 26Q24 35.5 33.5 26') + p('M25.5 30.6C26 36 31.5 35.5 30.5 29'),
      abs: p('M9 22Q24 44 39 22') + dot(16, 12, 3.2) + dot(32, 12, 3.2) },
    { id: 'no-aftertaste', g: 'effect', en: 'No Fishy Aftertaste', zh: '无鱼腥味', k: 'fishy 鱼腥 burps 返味 omega', no: 1,
      fig: FISH(21, 24, 1.15),
      abs: p('M6 24Q19 9 32 24Q19 39 6 24Z') + p('M32 24L42 15V33Z') },
    { id: 'visible-results', g: 'effect', en: 'Visible Results', zh: '效果看得见', k: 'visible 看得见 see results',
      fig: p('M4 28Q21 11 38 28Q21 45 4 28Z') + c(21, 28, 5.5) + spark(38, 9.5, 5),
      abs: p('M6 24Q24 6 42 24Q24 42 6 24Z') + dot(24, 24, 5) },

    // ---------- 品质与信赖 ----------
    { id: 'transparent-label', g: 'trust', en: 'Transparent Label', zh: '标签透明', k: 'no proprietary blend 无隐藏配方 full disclosure',
      fig: c(20, 20, 13.5) + l(13.5, 15.5, 26.5, 15.5) + l(13.5, 20.5, 26.5, 20.5) + l(13.5, 25.5, 22, 25.5) + l(29.8, 29.8, 41, 41),
      abs: rc(10, 7, 28, 34, 4) + l(17, 17, 31, 17) + l(17, 25, 31, 25) + l(17, 33, 25, 33) },
    { id: 'potency-guaranteed', g: 'trust', en: 'Potency Guaranteed', zh: '含量保证', k: 'potency 效力 guarantee 保证',
      fig: BADGE + S.check(24, 24, 0.85),
      abs: poly(24, 24, 18, 8, -67.5) + S.check(24, 24, 0.9) },
    { id: 'pharmaceutical-grade', g: 'trust', en: 'Pharmaceutical Grade', zh: '医药级', k: 'pharma 医药 mortar pestle 研钵',
      fig: p('M7 22H41') + p('M9.5 22A14.5 14.5 0 0 0 38.5 22') + l(18, 41, 30, 41) + l(24, 36.5, 24, 41) + l(26, 19, 37, 6),
      abs: p('M8 22H40A16 16 0 0 1 8 22Z') + l(27, 18, 38, 6) },
    { id: 'small-batch', g: 'trust', en: 'Small Batch Made', zh: '小批量生产', k: 'small batch 小批量 crafted 匠心',
      fig: p('M8 20H40') + p('M11 20V31A9 9 0 0 0 20 40H28A9 9 0 0 0 37 31V20') + p('M18 14Q16 11 18 7') + p('M24 14Q22 11 24 7') + p('M30 14Q28 11 30 7'),
      abs: p('M10 19H38V29A11 11 0 0 1 27 40H21A11 11 0 0 1 10 29Z') + dot(24, 9, 3.2) },
    { id: 'freshness-sealed', g: 'trust', en: 'Freshness Sealed', zh: '锁鲜密封', k: 'fresh 新鲜 seal 密封 jar',
      fig: rc(10, 16, 28, 26, 4) + rc(13, 7, 22, 9, 2) + leaf(18, 36, 30, 23, 0.45),
      abs: rc(10, 17, 28, 25, 5) + l(14, 9, 34, 9) },
    { id: 'traceable-sourcing', g: 'trust', en: 'Traceable Sourcing', zh: '原料可溯源', k: 'traceable 溯源 origin 产地 navigation 导航 arrow 箭头',
      fig: p('M39 9L8 22.5L23 25L25.5 40Z') + l(39, 9, 23, 25),
      abs: p('M39 9L8 22.5L23 25L25.5 40Z') + pf('M39 9L23 25L25.5 40Z') },
    { id: 'global-sourcing', g: 'trust', en: 'Globally Sourced Ingredients', zh: '成分全球采购', k: 'global 全球 sourcing 采购 world 地球 import 进口 ingredient 成分',
      fig: c(24, 27, 12) + el(24, 27, 5, 12) + l(12, 27, 36, 27) + p('M13.6 21Q24 23.5 34.4 21') + p('M13.6 33Q24 30.5 34.4 33') + arcArrow(24, 27, 17.5, 200, 335, 4),
      abs: c(24, 27, 12) + el(24, 27, 5, 12) + l(12, 27, 36, 27) + arcArrow(24, 27, 17, 200, 335, 4.5) },
    { id: 'wild-caught', g: 'trust', en: 'Wild-Caught', zh: '野生捕捞', k: 'wild 野生 fish 鱼 ocean 海洋',
      fig: FISH(22, 16, 1) + p('M6 32Q10.5 28 15 32T24 32T33 32T42 32') + p('M6 39Q10.5 35 15 39T24 39T33 39T42 39'),
      abs: p('M6 20Q15 11 24 20T42 20') + p('M6 33Q15 24 24 33T42 33') },
    { id: 'grass-fed', g: 'trust', en: 'Grass-Fed', zh: '草饲', k: 'grass fed 草饲 pasture 牧场 collagen whey',
      fig: c(34, 12, 5) + p('M9 40C9 33 8 28 5 24') + p('M16 40C16 31 18 25 22 21') + p('M24 40C24 34 26 30 30 28') + l(5, 41, 43, 41),
      abs: p('M24 41Q22 27 10 17') + l(24, 41, 24, 8) + p('M24 41Q26 27 38 17') },
    { id: 'award-winning', g: 'trust', en: 'Award Winning', zh: '获奖产品', k: 'award 奖 trophy 奖杯',
      fig: p('M15 7H33V18A9 9 0 0 1 15 18Z') + p('M15 10H9V13A6 6 0 0 0 15 19') + p('M33 10H39V13A6 6 0 0 1 33 19') + l(24, 27, 24, 34) + rc(17, 34, 14, 7, 1.5),
      abs: p('M12 7H36V16A12 12 0 0 1 12 16Z') + l(24, 28, 24, 36) + l(14, 41, 34, 41) },
    { id: 'five-star-rated', g: 'trust', en: '5-Star Rated', zh: '五星好评', k: 'rating 评分 review 评价 stars',
      fig: [[7.5, 27], [15.5, 20], [24, 17], [32.5, 20], [40.5, 27]].map(([x, y]) => star(x, y, 4.6, 1.9)).join('') + p('M14 34Q24 40 34 34'),
      abs: star(24, 25.5, 18, 8) },
    { id: 'customer-favorite', g: 'trust', en: 'Customer Favorite', zh: '顾客最爱', k: 'favorite 最爱 loved 喜爱 best seller',
      fig: heart(24, 25, 1) + star(24, 22.5, 6.5, 2.7),
      abs: heart(24, 25, 1) + heart(24, 23.5, 0.42) },
    { id: 'satisfaction-guaranteed', g: 'trust', en: 'Satisfaction Guaranteed', zh: '满意保证', k: 'satisfaction 满意 thumbs up 点赞',
      fig: rc(6, 21, 7, 19, 1.5) + p('M13 22L20 8C23 8 25.5 10.5 24.5 14L23 20H36C38.5 20 40.5 22.5 40 25L37.5 37C37 39 35.5 40 33.5 40H13'),
      abs: l(10, 22, 10, 41) + p('M17 41H34L38.5 21H27L29 8L17 21Z') },
    { id: 'family-owned', g: 'trust', en: 'Family Owned', zh: '家族经营', k: 'family 家庭 home 家 small business',
      fig: p('M6 22L24 7L42 22') + p('M11 18V41H37V18') + heart(24, 30.5, 0.4),
      abs: p('M8 22L24 8L40 22V41H8Z') + dot(24, 30, 4) },
    { id: 'expert-recommended', g: 'trust', en: 'Expert Recommended', zh: '专家推荐', k: 'expert 专家 recommended 推荐 nutritionist 营养师',
      fig: c(19, 14, 6.5) + p('M6 41C6 31 11.5 26 19 26S32 31 32 41') + S.check(36, 22, 0.65),
      abs: c(20, 15, 7.5) + p('M7 41A13 13 0 0 1 33 41') + dot(38, 15, 3.2) },

    // ---------- 价值与便利 ----------
    { id: 'best-value', g: 'value', en: 'Best Value', zh: '超值', k: 'value 性价比 price tag 价签 save',
      fig: p('M26 6H42V22L22 42L6 26Z') + c(35, 13, 2.5) + star(22.5, 26, 6.5, 2.7, 5, -45),
      abs: p('M26 6H42V22L22 42L6 26Z') + dot(34, 14, 3.2) },
    { id: 'value-size', g: 'value', en: 'Value Size', zh: '大容量装', k: 'value size 大瓶 bulk 量贩 big bottle',
      fig: rc(6, 25, 13, 16, 2) + rc(8.5, 20, 8, 5, 1) + rc(22, 13, 20, 28, 3) + rc(25.5, 6, 13, 7, 1.5) + l(22, 22, 42, 22) + l(22, 33, 42, 33),
      abs: rc(7, 24, 12, 17, 2) + rc(24, 9, 17, 32, 3) },
    { id: 'travel-friendly', g: 'value', en: 'Travel Friendly', zh: '便携出行', k: 'travel 旅行 portable 便携 suitcase',
      fig: rc(6, 14, 36, 26, 4) + p('M18 14V8.5H30V14') + l(15, 14, 15, 40) + l(33, 14, 33, 40),
      abs: rc(7, 15, 34, 25, 4) + p('M18 15V8H30V15') },
    { id: 'subscribe-save', g: 'value', en: 'Subscribe & Save', zh: '订阅更省', k: 'subscribe 订阅 auto refill 自动续订 save',
      fig: arcArrow(24, 24, 17, 200, 335) + arcArrow(24, 24, 17, 20, 155) + txt('$', 24, 24, 15),
      abs: arcArrow(24, 24, 16, 200, 335, 6) + arcArrow(24, 24, 16, 20, 155, 6) },
    { id: 'daily-routine', g: 'value', en: 'Easy Daily Routine', zh: '轻松日常', k: 'daily 每日 routine 习惯 easy 简单',
      fig: S.calendar + S.check(24, 30, 0.85),
      abs: rc(8, 10, 32, 30, 5) + S.check(24, 25, 1) },
    { id: 'gift-ready', g: 'value', en: 'Perfect Gift', zh: '送礼佳选', k: 'gift 礼物 present 礼盒',
      fig: rc(9, 21, 30, 20, 2) + rc(6, 14, 36, 7, 1.5) + l(24, 14, 24, 41) + p('M24 14C20 5 11 8 16 14') + p('M24 14C28 5 37 8 32 14'),
      abs: rc(8, 18, 32, 23, 3) + l(24, 18, 24, 41) + p('M24 18C20 8 12 10 17 18') + p('M24 18C28 8 36 10 31 18') },
  ]);
})();
