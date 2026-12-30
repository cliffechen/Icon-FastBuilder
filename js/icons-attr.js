// 属性标识类 icon。每条：id / g 分组 / en / zh / k 搜索词 / no 是否加“不含”斜线 / fig 具象图形 / abs 抽象图形
// 图形全部原创通用图形，不是任何认证机构的注册标志。
(function () {
  const ICN = window.ICN;
  const { c, dot, p, l, el, rc, rot, leaf, drop, heart, shield, poly, hex, star, spark, rays, arrow, arc, txt } = ICN.g;

  ICN.GROUPS = ICN.GROUPS || {};
  ICN.GROUPS.attr = [
    { id: 'free', name: '不含 / Free From' },
    { id: 'diet', name: '饮食适配' },
    { id: 'quality', name: '品质与认证' },
  ];

  // 共用图形
  const S = (ICN.shapes = {});
  S.dna = p('M17 6C17 16 31 15 31 24S17 32 17 42') + p('M31 6C31 16 17 15 17 24S31 32 31 42') +
    l(18.5, 11, 29.5, 11) + l(21.5, 17.5, 26.5, 17.5) + l(21.5, 30.5, 26.5, 30.5) + l(18.5, 37, 29.5, 37);
  S.flame = p('M25 5C25 13 35 18 35 29A11 11 0 0 1 13 29C13 24 15 21 18 18C19 22 20 23 22 23C21 16 22 10 25 5Z');
  S.flask = p('M19 6H29') + p('M21 6V18L10.5 36.5A3.6 3.6 0 0 0 13.6 42H34.4A3.6 3.6 0 0 0 37.5 36.5L27 18V6');
  S.calendar = rc(8, 11, 32, 29, 4) + l(8, 20, 40, 20) + l(16, 7, 16, 14) + l(32, 7, 32, 14);
  S.check = (x, y, k) => p('M' + (x - 7 * k) + ' ' + y + 'L' + (x - 2 * k) + ' ' + (y + 5 * k) + 'L' + (x + 7.5 * k) + ' ' + (y - 6 * k));

  ICN.addIcons('attr', [
    // ---------- 不含 ----------
    { id: 'non-gmo', g: 'free', en: 'Non-GMO', zh: '非转基因', no: 1,
      fig: S.dna,
      abs: p('M13 7Q35 24 13 41') + p('M35 7Q13 24 35 41') },
    { id: 'gluten-free', g: 'free', en: 'Gluten Free', zh: '无麸质', k: '小麦 wheat', no: 1,
      fig: l(24, 43, 24, 14) + leaf(24, 14, 24, 4, 0.42) + leaf(24, 22, 15, 13, 0.36) + leaf(24, 22, 33, 13, 0.36) +
        leaf(24, 31, 15, 22, 0.36) + leaf(24, 31, 33, 22, 0.36),
      abs: l(24, 6, 24, 42) + p('M13 11L24 21L35 11') + p('M13 24L24 34L35 24') },
    { id: 'sugar-free', g: 'free', en: 'Sugar Free', zh: '无糖', no: 1,
      fig: p('M24 7L39 15.5V32.5L24 41L9 32.5V15.5Z') + p('M9 15.5L24 24L39 15.5') + l(24, 24, 24, 41),
      abs: rc(8, 8, 21, 21) + rc(19, 19, 21, 21) },
    { id: 'dairy-free', g: 'free', en: 'Dairy Free', zh: '无乳制品', k: '牛奶 milk lactose 乳糖', no: 1,
      fig: p('M19.5 6H28.5V13L33.5 20V39A3 3 0 0 1 30.5 42H17.5A3 3 0 0 1 14.5 39V20L19.5 13Z') + l(19.5, 10, 28.5, 10) +
        p('M14.5 29Q19.25 25.5 24 29T33.5 29'),
      abs: p('M8 22H40A16 16 0 0 1 8 22Z') + p('M8 12Q16 6 24 12T40 12') },
    { id: 'soy-free', g: 'free', en: 'Soy Free', zh: '无大豆', no: 1,
      fig: leaf(6, 40, 42, 8, 0.36) + c(15.5, 31.5, 3.8) + c(24, 24, 3.8) + c(32.5, 16.5, 3.8),
      abs: c(13, 33, 5.5) + c(24, 24, 5.5) + c(35, 15, 5.5) },
    { id: 'nut-free', g: 'free', en: 'Nut Free', zh: '无坚果', k: 'peanut 花生 tree nut', no: 1,
      fig: p('M24 5C31 5 34.5 11 33 17C32.3 20 32.5 23 34 26C37.5 33.5 32.5 43 24 43C15.5 43 10.5 33.5 14 26C15.5 23 15.7 20 15 17C13.5 11 17 5 24 5Z') +
        l(21, 12, 21, 14.5) + l(27, 13, 27, 15.5) + l(20, 32, 20, 34.5) + l(28, 31, 28, 33.5) + l(24, 35.5, 24, 38),
      abs: c(24, 15, 8.5) + c(24, 32.5, 9.5) },
    { id: 'egg-free', g: 'free', en: 'Egg Free', zh: '无蛋', no: 1,
      fig: p('M24 5C32 5 38 19 38 28A14 14 0 0 1 10 28C10 19 16 5 24 5Z') + p('M16 28A8 8 0 0 0 22 35.5'),
      abs: el(24, 24, 12, 17) + c(24, 29, 4.5) },
    { id: 'shellfish-free', g: 'free', en: 'Shellfish Free', zh: '无贝类海鲜', k: 'fish 鱼 虾 shrimp', no: 1,
      fig: p('M24 40L8 22A17 17 0 0 1 40 22Z') + l(24, 40, 24, 10.5) + l(24, 40, 16, 12.7) + l(24, 40, 32, 12.7),
      abs: p('M6 24A6 6 0 0 1 18 24A6 6 0 0 1 30 24A6 6 0 0 1 42 24') + p('M6 24L24 42L42 24') },
    { id: 'gelatin-free', g: 'free', en: 'Gelatin Free', zh: '无明胶', no: 1,
      fig: p('M10 35C10 21 15 11 24 11S38 21 38 35Z') + l(6, 39.5, 42, 39.5) + p('M17 29C17 23 19 19 22.5 17.5'),
      abs: rc(9, 9, 30, 30, 10) + dot(24, 24, 3.2) },
    { id: 'caffeine-free', g: 'free', en: 'Caffeine Free', zh: '无咖啡因', k: 'coffee 咖啡', no: 1,
      fig: rot(35, el(24, 24, 11.5, 17) + p('M24 7C18 16 30 32 24 41')),
      abs: c(24, 24, 16) + p('M24 8C13 18 35 30 24 40') },
    { id: 'stimulant-free', g: 'free', en: 'Stimulant Free', zh: '无兴奋剂', no: 1,
      fig: p('M27 5L11 27H22.5L20 43L37 20H25.5Z'),
      abs: p('M6 30L16 16L26 32L36 16L42 24') },
    { id: 'allergen-free', g: 'free', en: 'Allergen Free', zh: '无常见过敏原', k: 'allergy', no: 1,
      fig: c(24, 19, 4) + c(24, 10, 4.6) + c(32.6, 16.2, 4.6) + c(29.3, 26.3, 4.6) + c(18.7, 26.3, 4.6) + c(15.4, 16.2, 4.6) +
        p('M24 31V43') + p('M24 38C28 38 31 36 32 33'),
      abs: p('M24 7L41 38H7Z') + l(24, 18, 24, 27) + dot(24, 32.5, 2) },
    { id: 'no-artificial-colors', g: 'free', en: 'No Artificial Colors', zh: '无人工色素', k: 'dye 染料', no: 1,
      fig: p('M24 7C13 7 6 15 6 24C6 33 13 41 23 41C27 41 28 38 26.5 35.5C25 33 26.5 30 30 30H35C39 30 42 27 42 23C42 14 34 7 24 7Z') +
        c(14.5, 21.5, 2.3) + c(20.5, 14.5, 2.3) + c(29.5, 14.5, 2.3) + c(35.5, 21, 2.3),
      abs: c(24, 16, 9) + c(16.5, 29.5, 9) + c(31.5, 29.5, 9) },
    { id: 'no-artificial-flavors', g: 'free', en: 'No Artificial Flavors', zh: '无人工香精', no: 1,
      fig: S.flask + l(15.5, 30, 32.5, 30) + c(21, 36, 1.4) + c(27, 34.5, 1.8),
      abs: hex(24, 24, 17) + c(24, 24, 5.5) },
    { id: 'no-artificial-sweeteners', g: 'free', en: 'No Artificial Sweeteners', zh: '无人工甜味剂', no: 1,
      fig: c(24, 24, 9) + p('M15 24L6 16.5V31.5Z') + p('M33 24L42 16.5V31.5Z') + p('M19.5 23A5 5 0 0 1 28.5 23'),
      abs: p('M24 24A4 4 0 0 1 32 24A10 10 0 0 1 12 24A14 14 0 0 1 40 24') },
    { id: 'no-preservatives', g: 'free', en: 'No Preservatives', zh: '无防腐剂', no: 1,
      fig: rc(10, 17, 28, 25, 5) + rc(13.5, 8, 21, 9, 2.5) + l(17, 27, 31, 27) + l(17, 33, 26, 33),
      abs: p('M11 8H37L11 40H37Z') },
    { id: 'no-fillers', g: 'free', en: 'No Fillers', zh: '无填充剂', no: 1,
      fig: p('M16 19V13A8 8 0 0 1 32 13V19Z') + p('M16 29V35A8 8 0 0 0 32 35V29Z') + dot(19.5, 24, 1.5) + dot(24, 24, 1.5) + dot(28.5, 24, 1.5),
      abs: [12, 24, 36].map((y) => [12, 24, 36].map((x) => dot(x, y, 3)).join('')).join('') },
    { id: 'no-binders', g: 'free', en: 'No Binders', zh: '无粘合剂', no: 1,
      fig: rc(5, 17, 22, 14, 7) + rc(21, 17, 22, 14, 7),
      abs: l(8, 13, 40, 13) + l(8, 35, 40, 35) + l(24, 13, 24, 35) },
    { id: 'zero-calories', g: 'free', en: 'Zero Calories', zh: '零卡路里', k: '0 cal 热量',
      fig: el(24, 18.5, 8.5, 12) + txt('CAL', 24, 39.5, 8),
      abs: el(24, 24, 11, 17) },
    { id: 'bpa-free', g: 'free', en: 'BPA Free', zh: '不含双酚 A', k: '瓶 bottle', no: 1,
      fig: rc(13, 16, 22, 26, 4) + rc(16, 6, 16, 10, 2.5) + l(13, 24, 35, 24) + l(13, 34, 35, 34),
      abs: hex(14.5, 24, 8.5) + hex(33.5, 24, 8.5) + l(23, 24, 25, 24) },

    // ---------- 饮食适配 ----------
    { id: 'vegan', g: 'diet', en: 'Vegan', zh: '纯素', k: '素食',
      fig: leaf(24, 41, 7, 11, 0.36) + leaf(24, 41, 41, 11, 0.36) + l(24, 41, 13, 21) + l(24, 41, 35, 21),
      abs: p('M8 10L24 40L40 10') },
    { id: 'vegetarian', g: 'diet', en: 'Vegetarian', zh: '素食', k: '蔬菜 carrot 胡萝卜',
      fig: p('M8 40L25.5 14.5A5.2 5.2 0 0 1 33.5 22.5Z') + l(18.5, 27.5, 22, 31) + l(23.5, 20.5, 27, 24) +
        l(30.5, 17.5, 33, 7) + l(30.5, 17.5, 38, 10) + l(30.5, 17.5, 41, 15),
      abs: p('M8 24H40A16 16 0 0 1 8 24Z') + p('M24 24V9') + p('M24 16L32 9') },
    { id: 'plant-based', g: 'diet', en: 'Plant-Based', zh: '植物基', k: 'sprout 植物',
      fig: l(24, 42, 24, 22) + leaf(24, 24, 9, 12, 0.42) + leaf(24, 24, 39, 12, 0.42) + l(13, 42, 35, 42),
      abs: p('M24 42V24A14 14 0 0 0 10 10') + p('M24 24A14 14 0 0 1 38 10') },
    { id: 'organic', g: 'diet', en: 'Organic', zh: '有机',
      fig: leaf(24, 42, 24, 5, 0.48) + l(24, 42, 24, 14) + l(24, 32, 17, 25.5) + l(24, 32, 31, 25.5) + l(24, 23, 19, 18.5) + l(24, 23, 29, 18.5),
      abs: p('M24 6C35 16 35 32 24 42C13 32 13 16 24 6Z') + l(24, 6, 24, 42) },
    { id: 'keto', g: 'diet', en: 'Keto Friendly', zh: '生酮友好', k: 'avocado 牛油果 low carb 低碳',
      fig: p('M24 5C29 5 31 11 33 17C35.5 23 38.5 27 38.5 31.5A14.5 11.5 0 0 1 9.5 31.5C9.5 27 12.5 23 15 17C17 11 19 5 24 5Z') + c(24, 30, 5.5),
      abs: c(24, 24, 16) + p('M24 8V24H40') },
    { id: 'paleo', g: 'diet', en: 'Paleo', zh: '原始饮食',
      fig: p('M29 6C36.5 6 42 11.5 42 19C42 27 36 33 28 33C25 33 22.5 32 20.5 30L18 27.5C16 25.5 15 23 15 20C15 12 21 6 29 6Z') +
        p('M18 27.5L12.5 33A3.2 3.2 0 1 0 9 36.5A3.2 3.2 0 1 0 15 38.5L20.5 30') + p('M27 12C31 12 35 15 36 19'),
      abs: p('M24 5L37 27L24 43L11 27Z') + l(24, 5, 24, 43) },
    { id: 'kosher', g: 'diet', en: 'Kosher', zh: '犹太洁食',
      fig: txt('K', 24, 24, 27),
      abs: p('M24 6L39.6 33H8.4Z') + p('M24 42L8.4 15H39.6Z') },
    { id: 'halal', g: 'diet', en: 'Halal', zh: '清真',
      fig: p('M26 8.5A16 16 0 1 0 37.5 31.5A13 13 0 0 1 26 8.5Z') + star(35, 16, 5, 2.1),
      abs: p('M28 6.5A18 18 0 1 0 40 32A14.5 14.5 0 0 1 28 6.5Z') },
    { id: 'natural-flavor', g: 'diet', en: 'Natural Flavors', zh: '天然风味', k: 'fruit 水果 柠檬 citrus',
      fig: c(24, 24, 17) + c(24, 24, 13) + rays(24, 24, 2.5, 13, 6),
      abs: p('M7 30A17 17 0 0 1 41 30Z') + l(24, 30, 24, 13) + l(24, 30, 12, 18) + l(24, 30, 36, 18) },

    // ---------- 品质与认证 ----------
    { id: 'gmp-certified', g: 'quality', en: 'GMP Certified', zh: 'GMP 认证工厂', k: 'cgmp facility',
      fig: shield(24, 24, 1.05) + txt('GMP', 24, 21.5, 10.5) + S.check(24, 31.5, 0.5),
      abs: rc(6, 11, 36, 26, 5) + txt('GMP', 24, 24, 15) },
    { id: 'third-party-tested', g: 'quality', en: '3rd Party Tested', zh: '第三方检测', k: 'third party lab',
      fig: rc(10, 9, 28, 33, 3.5) + rc(17.5, 5.5, 13, 7, 2.5) + S.check(24, 26, 1),
      abs: c(24, 11, 5) + c(10, 35, 5) + c(38, 35, 5) + l(21.5, 15.3, 12.5, 30.7) + l(26.5, 15.3, 35.5, 30.7) + l(15, 35, 33, 35) },
    { id: 'lab-tested', g: 'quality', en: 'Lab Tested', zh: '实验室检测', k: 'test tube 试管',
      fig: l(14.5, 6, 33.5, 6) + p('M17.5 6V35A6.5 6.5 0 0 0 30.5 35V6') + l(17.5, 23, 30.5, 23) + dot(22, 29, 1.3) + dot(26, 34, 1.6),
      abs: c(20.5, 20.5, 12.5) + l(29.5, 29.5, 41, 41) },
    { id: 'heavy-metal-tested', g: 'quality', en: 'Heavy Metal Tested', zh: '重金属检测', k: 'lead 铅 pb',
      fig: rc(8, 8, 32, 32, 4) + txt('Pb', 24, 26.5, 16) + l(13, 14, 19, 14),
      abs: rc(7, 7, 34, 34) + rc(18, 18, 12, 12) },
    { id: 'made-in-usa', g: 'quality', en: 'Made in USA', zh: '美国制造', k: 'flag 国旗',
      fig: l(9, 5, 9, 43) + p('M9 8H40V30H9') + p('M9 19H23V8') + l(23, 13.5, 40, 13.5) + l(23, 19, 40, 19) + l(9, 24.5, 40, 24.5) + dot(16, 13.5, 2),
      abs: star(24, 19, 13, 5.4) + l(9, 40, 39, 40) },
    { id: 'fda-registered-facility', g: 'quality', en: 'FDA Registered Facility', zh: 'FDA 注册工厂', k: 'factory',
      fig: p('M7 40V21L17 27V21L27 27V9H38V40Z') + l(4.5, 40, 43.5, 40) + l(13, 33.5, 16, 33.5) + l(22, 33.5, 25, 33.5) + l(31, 33.5, 34, 33.5),
      abs: p('M7 17L24 7L41 17Z') + l(12.5, 22, 12.5, 34) + l(24, 22, 24, 34) + l(35.5, 22, 35.5, 34) + l(7, 40, 41, 40) },
    { id: 'clinically-studied', g: 'quality', en: 'Clinically Studied', zh: '临床研究', k: 'microscope 显微镜 clinical',
      fig: rot(-28, rc(20, 6, 8, 18, 2), 24, 15) + rot(-28, l(24, 24, 24, 28), 24, 15) + p('M18 22C31 22 36 30 31 39') +
        l(11, 31, 25, 31) + l(12, 41.5, 37, 41.5) + l(22, 31, 22, 41.5),
      abs: p('M18 7H30V18H41V30H30V41H18V30H7V18H18Z') },
    { id: 'doctor-formulated', g: 'quality', en: 'Doctor Formulated', zh: '医生研发配方', k: 'stethoscope 听诊器 physician',
      fig: p('M13 6V17A8.5 8.5 0 0 0 30 17V6') + l(10.5, 6, 15.5, 6) + l(27.5, 6, 32.5, 6) + p('M21.5 25.5V32A8 8 0 0 0 37.5 32V29') + c(37.5, 25, 4),
      abs: c(24, 24, 17) + l(24, 14, 24, 34) + l(14, 24, 34, 24) },
    { id: 'science-backed', g: 'quality', en: 'Science-Backed', zh: '科学依据', k: 'atom 原子 research',
      fig: el(24, 24, 18, 7) + el(24, 24, 18, 7, 60) + el(24, 24, 18, 7, 120) + dot(24, 24, 2.4),
      abs: c(24, 24, 16.5) + c(24, 24, 5) + dot(40.5, 24, 3) },
    { id: 'high-potency', g: 'quality', en: 'High Potency', zh: '高含量', k: 'strength 强效',
      fig: rc(8, 28, 7, 13, 1.5) + rc(20.5, 19, 7, 22, 1.5) + rc(33, 8, 7, 33, 1.5),
      abs: p('M11 21L24 8L37 21') + p('M11 32L24 19L37 32') + p('M11 43L24 30L37 43') },
    { id: 'high-absorption', g: 'quality', en: 'High Absorption', zh: '高吸收', k: 'bioavailable 生物利用度',
      fig: c(24, 24, 7) + arrow(24, 4.5, 24, 13.5, 4) + arrow(24, 43.5, 24, 34.5, 4) + arrow(4.5, 24, 13.5, 24, 4) + arrow(43.5, 24, 34.5, 24, 4),
      abs: p('M12 6L24 17L36 6') + p('M12 42L24 31L36 42') + dot(24, 24, 3.2) },
    { id: 'pure', g: 'quality', en: 'Pure Ingredients', zh: '纯净成分', k: 'purity 纯度 diamond',
      fig: p('M14 9H34L43 20L24 42L5 20Z') + l(5, 20, 43, 20) + p('M14 9L18.5 20L24 42L29.5 20L34 9'),
      abs: spark(24, 24, 19) },
    { id: 'premium-quality', g: 'quality', en: 'Premium Quality', zh: '优质品质', k: 'medal 奖章 award',
      fig: c(24, 18, 12) + star(24, 18, 6.2, 2.7) + p('M16.5 27.5L13 43L24 37L35 43L31.5 27.5'),
      abs: star(24, 24, 18, 13, 10) + dot(24, 24, 3.4) },
    { id: 'cruelty-free', g: 'quality', en: 'Cruelty Free', zh: '零残忍', k: 'rabbit 兔 animal',
      fig: el(18.5, 14.5, 4.2, 10, -10) + el(29.5, 14.5, 4.2, 10, 10) + c(24, 32, 10) + dot(20, 30.5, 1.3) + dot(28, 30.5, 1.3) + p('M22 35.5Q24 37.5 26 35.5'),
      abs: c(12.5, 20, 4) + c(24, 13, 4) + c(35.5, 20, 4) + p('M14 37A10 9.5 0 0 1 34 37Z') },
    { id: 'sustainably-sourced', g: 'quality', en: 'Sustainably Sourced', zh: '可持续来源', k: 'globe 地球 eco',
      fig: c(24, 24, 17) + el(24, 24, 7.5, 17) + l(7, 24, 41, 24) + l(10, 15, 38, 15) + l(10, 33, 38, 33),
      abs: p('M7 20A17 17 0 0 1 41 20') + p('M41 28A17 17 0 0 1 7 28') },
    { id: 'recyclable', g: 'quality', en: 'Recyclable Packaging', zh: '可回收包装', k: 'recycle',
      fig: p('M39 22A15 15 0 0 0 11 16.5') + p('M10.5 8.5V17H19') + p('M9 26A15 15 0 0 0 37 31.5') + p('M37.5 39.5V31H29'),
      abs: l(21, 10, 11, 28) + l(15, 38, 33, 38) + l(37, 28, 27, 10) },
    { id: 'money-back-guarantee', g: 'quality', en: 'Money-Back Guarantee', zh: '退款保证', k: 'satisfaction shield 盾',
      fig: shield(24, 24, 1.1) + S.check(24, 23, 1),
      abs: shield(24, 24, 1.1) },
  ]);
})();
