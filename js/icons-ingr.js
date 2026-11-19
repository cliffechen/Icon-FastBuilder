// 成分原料类 icon：维生素、矿物质、草本与菌菇、果蔬与食材、营养素与原料。
(function () {
  const ICN = window.ICN;
  const { c, dot, p, l, el, rc, rot, leaf, drop, hex, star, spark, rays, arc, txt } = ICN.g;
  const n = (v) => +(+v).toFixed(2);
  const ELF = (x, y, rx, ry, deg) => el(x, y, rx, ry, deg).replace('<ellipse', '<ellipse data-f');
  const around = (cnt, fn) => Array.from({ length: cnt }, (_, i) => fn((360 / cnt) * i, (Math.PI * 2 * i) / cnt)).join('');
  const OMEGA = p('M14 37H20V33.5C14.5 31 12 26 12 21C12 13.5 17 9 24 9S36 13.5 36 21C36 26 33.5 31 28 33.5V37H34');
  const FISH = (x, y, k) => {
    const X = (v) => n(x + v * k), Y = (v) => n(y + v * k);
    return p('M' + X(-13) + ' ' + Y(0) + 'C' + X(-7) + ' ' + Y(-10) + ' ' + X(7) + ' ' + Y(-10) + ' ' + X(12) + ' ' + Y(0) +
      'C' + X(7) + ' ' + Y(10) + ' ' + X(-7) + ' ' + Y(10) + ' ' + X(-13) + ' ' + Y(0) + 'Z') +
      p('M' + X(12) + ' ' + Y(0) + 'L' + X(19) + ' ' + Y(-6.5) + 'V' + Y(6.5) + 'Z') + dot(X(-7), Y(-1.5), 1.4 * k);
  };
  ICN.shapes.FISH = FISH;
  ICN.shapes.around = around;

  ICN.GROUPS.ingr = [
    { id: 'vit', name: '维生素' },
    { id: 'min', name: '矿物质' },
    { id: 'herb', name: '草本与菌菇' },
    { id: 'food', name: '果蔬与食材' },
    { id: 'nutr', name: '营养素与原料' },
  ];

  // 维生素：胶囊形里写字母（具象）/ 圆角方块里写字母（抽象）
  const VIT = [
    ['vitamin-a', 'A', 'Vitamin A', '维生素 A', 'retinol 视黄醇 beta carotene'],
    ['vitamin-b1', 'B1', 'Vitamin B1', '维生素 B1', 'thiamine 硫胺素'],
    ['vitamin-b2', 'B2', 'Vitamin B2', '维生素 B2', 'riboflavin 核黄素'],
    ['vitamin-b3', 'B3', 'Vitamin B3', '维生素 B3', 'niacin 烟酸'],
    ['vitamin-b5', 'B5', 'Vitamin B5', '维生素 B5', 'pantothenic acid 泛酸'],
    ['vitamin-b6', 'B6', 'Vitamin B6', '维生素 B6', 'pyridoxine p5p 吡哆醇'],
    ['biotin', 'B7', 'Biotin', '生物素', 'vitamin b7 hair 头发'],
    ['folate', 'B9', 'Folate', '叶酸', 'vitamin b9 folic acid methylfolate'],
    ['vitamin-b12', 'B12', 'Vitamin B12', '维生素 B12', 'cobalamin methylcobalamin 钴胺素'],
    ['b-complex', 'B+', 'B Complex', '复合维生素 B', 'b vitamins 维 B 族'],
    ['vitamin-c', 'C', 'Vitamin C', '维生素 C', 'ascorbic acid 抗坏血酸'],
    ['vitamin-d3', 'D3', 'Vitamin D3', '维生素 D3', 'cholecalciferol sunshine 阳光'],
    ['vitamin-e', 'E', 'Vitamin E', '维生素 E', 'tocopherol 生育酚'],
    ['vitamin-k2', 'K2', 'Vitamin K2', '维生素 K2', 'mk-7 menaquinone'],
    ['multivitamin', 'A-Z', 'Multivitamin', '复合维生素', 'multi a to z 多维'],
  ];
  // 矿物质：元素周期表方块（具象）/ 圆里写元素符号（抽象）
  const MIN = [
    ['calcium', 'Ca', '20', 'Calcium', '钙'], ['magnesium', 'Mg', '12', 'Magnesium', '镁'], ['zinc', 'Zn', '30', 'Zinc', '锌'],
    ['iron', 'Fe', '26', 'Iron', '铁'], ['selenium', 'Se', '34', 'Selenium', '硒'], ['potassium', 'K', '19', 'Potassium', '钾'],
    ['iodine', 'I', '53', 'Iodine', '碘'], ['copper', 'Cu', '29', 'Copper', '铜'], ['manganese', 'Mn', '25', 'Manganese', '锰'],
    ['chromium', 'Cr', '24', 'Chromium', '铬'],
  ];
  const vsz = (s) => (s.length === 1 ? 19 : s.length === 2 ? 16 : 13);

  ICN.addIcons('ingr', VIT.map((v) => ({ id: v[0], g: 'vit', en: v[2], zh: v[3], k: v[4] + ' vitamin 维生素',
    fig: rc(5, 13, 38, 22, 11) + txt(v[1], 24, 24, Math.min(15, vsz(v[1]))),
    abs: rc(7, 7, 34, 34, 10) + txt(v[1], 24, 24, vsz(v[1])) })));
  ICN.addIcons('ingr', MIN.map((m) => ({ id: m[0], g: 'min', en: m[3], zh: m[4], k: 'mineral 矿物质 element ' + m[1],
    fig: rc(7, 7, 34, 34, 3) + txt(m[1], 24, 27, 16) + txt(m[2], 13.5, 13, 5.5, 'inter-700'),
    abs: c(24, 24, 17) + txt(m[1], 24, 24, 16) })));

  ICN.addIcons('ingr', [
    { id: 'trace-minerals', g: 'min', en: 'Trace Minerals', zh: '微量元素', k: 'trace mineral complex 矿物质',
      fig: rc(7, 7, 15, 15, 2) + rc(26, 7, 15, 15, 2) + rc(7, 26, 15, 15, 2) + rc(26, 26, 15, 15, 2) + dot(14.5, 14.5, 2) + dot(33.5, 14.5, 2) + dot(14.5, 33.5, 2) + dot(33.5, 33.5, 2),
      abs: dot(24, 24, 3.5) + dot(13, 15, 2.6) + dot(35, 15, 2.6) + dot(13, 33, 2.6) + dot(35, 33, 2.6) + dot(24, 9, 2.2) + dot(24, 39, 2.2) },
    { id: 'electrolytes', g: 'min', en: 'Electrolytes', zh: '电解质', k: 'sodium potassium 钠 钾 hydration 补水',
      fig: drop(24, 5, 13) + txt('Na+', 24, 30, 8.5),
      abs: drop(24, 6, 12.5) + l(24, 24, 24, 34) + l(19, 29, 29, 29) },

    // ---------- 草本与菌菇 ----------
    { id: 'ashwagandha', g: 'herb', en: 'Ashwagandha', zh: '南非醉茄', k: 'root 根 adaptogen 适应原',
      fig: l(8, 25, 40, 25) + l(24, 25, 24, 13) + c(24, 9.5, 3.5) + leaf(24, 25, 12, 15, 0.42) + leaf(24, 25, 36, 15, 0.42) +
        p('M24 25V42M24 31L17 39M24 34L31 41'),
      abs: l(9, 24, 39, 24) + dot(24, 13, 4.5) + p('M24 24V42M24 31L16 39M24 31L32 39') },
    { id: 'turmeric', g: 'herb', en: 'Turmeric', zh: '姜黄', k: 'curcumin 姜黄素 root',
      fig: p('M7 33C6 27 12 25 17 27C18 21 25 19 27 24C31 20 39 22 38 28C42 31 39 37 33 36C29 40 22 39 20 36C14 40 8 38 7 33Z') +
        l(15, 28, 14, 34) + l(26, 25, 25, 31) + c(35, 12, 6) + c(35, 12, 2.5),
      abs: p('M8 38Q24 10 40 38Z') + dot(24, 31, 3) },
    { id: 'ginger', g: 'herb', en: 'Ginger', zh: '生姜', k: 'ginger root 姜',
      fig: p('M9 35C7 29 13 27 17 29L19 19C20 14 26 14 26 19V24C28 20 33 20 33 24V28C37 26 41 30 39 34C37 39 30 39 24 38C18 39 11 39 9 35Z') +
        l(20, 27, 23, 28) + l(28, 30, 31, 31),
      abs: c(16, 31, 7) + c(26, 20, 7) + c(34, 32, 6) },
    { id: 'ginseng', g: 'herb', en: 'Ginseng', zh: '人参', k: 'panax korean 高丽参 root',
      fig: l(24, 13, 24, 7) + leaf(24, 9, 15, 4, 0.42) + leaf(24, 9, 33, 4, 0.42) +
        p('M24 13C30 13 31 19 29 25L34 39M29 25L26 42M24 13C18 13 17 19 19 25L14 39M19 25L22 42'),
      abs: dot(24, 9, 4) + p('M24 14V42M24 21L14 40M24 21L34 40') },
    { id: 'elderberry', g: 'herb', en: 'Elderberry', zh: '接骨木莓', k: 'sambucus berries 浆果',
      fig: p('M24 6V16M24 16L13 24M24 16L35 24M24 16V25') + c(12, 28, 3.6) + c(20, 30, 3.6) + c(28, 30, 3.6) + c(36, 28, 3.6) +
        c(16, 36.5, 3.6) + c(24, 38, 3.6) + c(32, 36.5, 3.6),
      abs: p('M24 6V18M24 18L13 28M24 18L35 28M24 18V30') + dot(13, 31, 3.6) + dot(35, 31, 3.6) + dot(24, 34, 3.6) },
    { id: 'echinacea', g: 'herb', en: 'Echinacea', zh: '紫锥菊', k: 'coneflower 松果菊 flower',
      fig: c(24, 17, 5.5) + leaf(19.5, 20, 8, 30, 0.3) + leaf(28.5, 20, 40, 30, 0.3) + leaf(21.5, 22, 15, 33, 0.3) + leaf(26.5, 22, 33, 33, 0.3) + l(24, 22.5, 24, 43),
      abs: dot(24, 18, 5) + p('M8 30Q24 6 40 30') + l(24, 24, 24, 42) },
    { id: 'green-tea', g: 'herb', en: 'Green Tea', zh: '绿茶', k: 'egcg tea leaf 茶叶',
      fig: p('M8 22H32V30A10 10 0 0 1 22 40H18A10 10 0 0 1 8 30Z') + p('M32 25H35A4 4 0 0 1 35 33H31') + leaf(19, 18, 26, 5, 0.45) + l(19, 18, 23.5, 10),
      abs: leaf(10, 38, 38, 10, 0.45) + l(10, 38, 29, 19) },
    { id: 'moringa', g: 'herb', en: 'Moringa', zh: '辣木', k: 'moringa leaf 辣木叶 superfood',
      fig: l(24, 42, 24, 6) + leaf(24, 12, 16, 8, 0.5) + leaf(24, 12, 32, 8, 0.5) + leaf(24, 21, 15, 17, 0.5) + leaf(24, 21, 33, 17, 0.5) +
        leaf(24, 30, 15, 26, 0.5) + leaf(24, 30, 33, 26, 0.5),
      abs: l(24, 6, 24, 42) + dot(17, 12, 2.6) + dot(31, 12, 2.6) + dot(17, 21, 2.6) + dot(31, 21, 2.6) + dot(17, 30, 2.6) + dot(31, 30, 2.6) },
    { id: 'mushroom', g: 'herb', en: 'Functional Mushroom', zh: '功能性菌菇', k: 'mushroom 蘑菇 菌菇 complex',
      fig: p('M7 25A17 15 0 0 1 41 25Z') + p('M19 25V38A3 3 0 0 0 22 41H26A3 3 0 0 0 29 38V25') + c(17, 18, 2) + c(28, 15, 2) + c(33, 21, 1.8),
      abs: p('M8 26A16 16 0 0 1 40 26Z') + l(24, 26, 24, 41) },
    { id: 'lions-mane', g: 'herb', en: "Lion's Mane", zh: '猴头菇', k: 'lions mane hericium 猴头菇 brain',
      fig: p('M9 21A15 13 0 0 1 39 21Z') + l(12, 21, 12, 33) + l(17, 21, 17, 38) + l(22, 21, 22, 41) + l(27, 21, 27, 41) + l(32, 21, 32, 38) + l(37, 21, 37, 32),
      abs: arc(24, 22, 15, 180, 360) + l(9, 22, 39, 22) + l(15, 22, 15, 34) + l(24, 22, 24, 40) + l(33, 22, 33, 34) },
    { id: 'reishi', g: 'herb', en: 'Reishi', zh: '灵芝', k: 'ganoderma 灵芝 mushroom',
      fig: p('M6 25C6 13 15 8 24 8S42 13 42 25C42 29 36 29 31 27.5Q24 25.5 17 27.5C12 29 6 29 6 25Z') + p('M12 23C12 16.5 18 13 24 13S36 16.5 36 23') +
        p('M21 27V40H27V27'),
      abs: arc(24, 30, 18, 195, 345) + arc(24, 30, 12, 200, 340) + arc(24, 30, 6, 210, 330) + l(24, 30, 24, 42) },
    { id: 'milk-thistle', g: 'herb', en: 'Milk Thistle', zh: '水飞蓟', k: 'silymarin 水飞蓟素 liver 肝',
      fig: l(24, 22, 24, 7) + l(24, 22, 16, 8.5) + l(24, 22, 32, 8.5) + l(24, 22, 10.5, 13) + l(24, 22, 37.5, 13) +
        p('M15 23H33C33 31 29 36 24 36S15 31 15 23Z') + l(18, 27, 30, 27) + l(24, 36, 24, 43),
      abs: l(24, 26, 24, 8) + l(24, 26, 14, 11) + l(24, 26, 34, 11) + p('M14 28H34A10 10 0 0 1 14 28Z') },
    { id: 'saw-palmetto', g: 'herb', en: 'Saw Palmetto', zh: '锯棕榈', k: 'palm 棕榈 prostate 前列腺',
      fig: [200, 220, 240, 260, 280, 300, 320, 340].map((a) => l(24, 36, 24 + 19 * Math.cos((a * Math.PI) / 180), 36 + 19 * Math.sin((a * Math.PI) / 180))).join('') +
        arc(24, 36, 19, 200, 340) + l(24, 36, 24, 43),
      abs: arc(24, 36, 18, 205, 335) + l(24, 36, 24, 18) + l(24, 36, 11, 23) + l(24, 36, 37, 23) },
    { id: 'garlic', g: 'herb', en: 'Garlic', zh: '大蒜', k: 'allicin 大蒜素 aged garlic',
      fig: p('M24 6C25 12 38 17 38 29C38 37 32 41 24 41S10 37 10 29C10 17 23 12 24 6Z') + p('M24 16C19 22 18 33 22 41') + p('M24 16C29 22 30 33 26 41'),
      abs: c(24, 29, 12) + l(24, 17, 24, 7) },
    { id: 'cinnamon', g: 'herb', en: 'Cinnamon', zh: '肉桂', k: 'ceylon cinnamon 肉桂 blood sugar',
      fig: rot(-30, rc(7, 13, 34, 8, 4) + p('M37 15A2 2 0 0 1 37 19') + rc(7, 27, 34, 8, 4) + p('M37 29A2 2 0 0 1 37 33')),
      abs: rot(-30, rc(6, 15, 36, 6, 3) + rc(6, 27, 36, 6, 3)) },
    { id: 'black-pepper', g: 'herb', en: 'Black Pepper', zh: '黑胡椒', k: 'piperine 胡椒碱 absorption 吸收',
      fig: c(16, 31, 7) + c(32, 31, 7) + c(24, 16, 7) + p('M13 29Q16 27 19 29') + p('M29 29Q32 27 35 29') + p('M21 14Q24 12 27 14'),
      abs: dot(15, 31, 5.5) + dot(33, 31, 5.5) + dot(24, 15, 5.5) },
    { id: 'chamomile', g: 'herb', en: 'Chamomile', zh: '洋甘菊', k: 'chamomile flower 甘菊 calm sleep',
      fig: c(24, 24, 5) + around(8, (a) => rot(a, el(24, 11.5, 3.3, 6.5))),
      abs: dot(24, 24, 4.5) + around(8, (a, r) => c(n(24 + 13.5 * Math.cos(r)), n(24 + 13.5 * Math.sin(r)), 3.6)) },
    { id: 'lavender', g: 'herb', en: 'Lavender', zh: '薰衣草', k: 'lavender flower 薰衣草 calm',
      fig: l(24, 42, 24, 11) + el(24, 7.5, 2, 3) + el(21, 12.5, 2.2, 3.4, -25) + el(27, 12.5, 2.2, 3.4, 25) + el(21, 19, 2.2, 3.4, -25) + el(27, 19, 2.2, 3.4, 25) +
        el(21, 25.5, 2.2, 3.4, -25) + el(27, 25.5, 2.2, 3.4, 25) + leaf(24, 38, 14, 32, 0.35) + leaf(24, 38, 34, 32, 0.35),
      abs: l(24, 42, 24, 10) + dot(24, 7, 2.6) + dot(19.5, 13, 2.6) + dot(28.5, 13, 2.6) + dot(19.5, 20, 2.6) + dot(28.5, 20, 2.6) + dot(19.5, 27, 2.6) + dot(28.5, 27, 2.6) },
    { id: 'peppermint', g: 'herb', en: 'Peppermint', zh: '薄荷', k: 'mint 薄荷 menthol',
      fig: leaf(24, 37, 10, 15, 0.55) + leaf(24, 37, 38, 15, 0.55) + l(24, 37, 24, 43) + l(24, 37, 15, 21) + l(24, 37, 33, 21) + leaf(24, 37, 24, 9, 0.4),
      abs: leaf(24, 41, 24, 7, 0.5) + l(24, 41, 24, 15) + l(24, 29, 18, 23) + l(24, 29, 30, 23) },
    { id: 'aloe-vera', g: 'herb', en: 'Aloe Vera', zh: '芦荟', k: 'aloe 芦荟 gel',
      fig: p('M24 42C22 30 22 18 24 6C26 18 26 30 24 42Z') + p('M21 42C15 35 10 27 7 16C14 24 19 31 23 39') + p('M27 42C33 35 38 27 41 16C34 24 29 31 25 39') +
        l(9, 42, 39, 42),
      abs: p('M24 42V8M22 42Q14 30 9 18M26 42Q34 30 39 18') },
    { id: 'dandelion', g: 'herb', en: 'Dandelion', zh: '蒲公英', k: 'dandelion root 蒲公英 detox',
      fig: l(24, 26, 24, 43) + rays(24, 16, 3, 10, 12) + around(12, (a, r) => dot(n(24 + 11 * Math.cos(r)), n(16 + 11 * Math.sin(r)), 1.2)),
      abs: rays(24, 21, 6, 16, 12) + dot(24, 21, 3) },
    { id: 'ginkgo', g: 'herb', en: 'Ginkgo Biloba', zh: '银杏', k: 'ginkgo leaf 银杏叶 memory',
      fig: p('M24 42V28') + p('M24 28L8 15C12 8 18 6 22 8L24 13L26 8C30 6 36 8 40 15Z') + l(24, 28, 16, 11) + l(24, 28, 32, 11),
      abs: p('M24 30L8 15A22 22 0 0 1 40 15Z') + l(24, 30, 24, 42) },
    { id: 'maca', g: 'herb', en: 'Maca Root', zh: '玛卡', k: 'maca 玛卡 root energy',
      fig: p('M24 41C16 35 10 31 10 24C10 17 16 14 24 14S38 17 38 24C38 31 32 35 24 41Z') + l(24, 14, 24, 8) + leaf(24, 12, 16, 5, 0.42) + leaf(24, 12, 32, 5, 0.42),
      abs: p('M24 42L12 26A12 12 0 0 1 36 26Z') + l(24, 14, 24, 6) },

    // ---------- 果蔬与食材 ----------
    { id: 'beetroot', g: 'food', en: 'Beetroot', zh: '甜菜根', k: 'beet 甜菜 nitrate',
      fig: c(24, 29, 11.5) + p('M24 40.5Q25 43 28 43') + l(24, 17.5, 24, 10) + leaf(24, 17, 14, 5, 0.42) + leaf(24, 17, 34, 5, 0.42),
      abs: c(24, 29, 12) + l(24, 17, 17, 7) + l(24, 17, 31, 7) },
    { id: 'cranberry', g: 'food', en: 'Cranberry', zh: '蔓越莓', k: 'cranberry 蔓越莓 urinary',
      fig: c(16, 30, 9) + c(32, 24, 9) + p('M14 28L18 32M18 28L14 32') + p('M30 22L34 26M34 22L30 26') + p('M32 15Q33 9 38 7'),
      abs: c(16, 30, 9) + c(32, 22, 9) + dot(16, 30, 2) + dot(32, 22, 2) },
    { id: 'blueberry', g: 'food', en: 'Blueberry', zh: '蓝莓', k: 'blueberry 蓝莓 anthocyanin 花青素',
      fig: c(20, 28, 13) + star(20, 28, 4.5, 2, 5) + c(35, 13, 6.5) + dot(35, 13, 1.6),
      abs: c(18, 28, 11) + c(33, 17, 7) + dot(18, 28, 2.5) + dot(33, 17, 2) },
    { id: 'pomegranate', g: 'food', en: 'Pomegranate', zh: '石榴', k: 'pomegranate 石榴 antioxidant',
      fig: c(24, 27, 14) + p('M19 14L20 8L22.5 11L24 7L25.5 11L28 8L29 14') + dot(19, 26, 1.6) + dot(27, 24, 1.6) + dot(23, 32, 1.6) + dot(30, 31, 1.6),
      abs: c(24, 28, 13) + p('M19 15L21 9L24 12L27 9L29 15') + dot(24, 28, 3) },
    { id: 'grape-seed', g: 'food', en: 'Grape Seed', zh: '葡萄籽', k: 'grape 葡萄 opc resveratrol 白藜芦醇',
      fig: c(14, 19, 5) + c(24, 19, 5) + c(34, 19, 5) + c(19, 28, 5) + c(29, 28, 5) + c(24, 37, 5) + p('M24 14L26 6') + leaf(25, 9, 36, 6, 0.42),
      abs: c(14, 18, 5) + c(24, 18, 5) + c(34, 18, 5) + c(19, 28, 5) + c(29, 28, 5) + c(24, 38, 5) },
    { id: 'lemon', g: 'food', en: 'Lemon', zh: '柠檬', k: 'lemon citrus 柠檬 vitamin c',
      fig: p('M6 26L11 23.5A14 10.5 0 0 1 37 23.5L42 26L37 28.5A14 10.5 0 0 1 11 28.5Z') + leaf(28, 14, 37, 7, 0.42) + arc(24, 26, 7, 200, 260),
      abs: p('M7 31A17 17 0 0 1 41 31Z') + p('M12 31A12 12 0 0 1 36 31') + l(24, 31, 24, 19) + l(24, 31, 15.5, 22.5) + l(24, 31, 32.5, 22.5) },
    { id: 'apple-cider-vinegar', g: 'food', en: 'Apple Cider Vinegar', zh: '苹果醋', k: 'acv apple 苹果 vinegar 醋',
      fig: p('M11 6H17V12L20 16V40A2 2 0 0 1 18 42H10A2 2 0 0 1 8 40V16L11 12Z') + l(8, 24, 20, 24) +
        p('M33 24C30 20 24 21 24 29C24 36 28 41 31 41C32 41 32.5 40.5 33 40.5S34 41 35 41C38 41 42 36 42 29C42 21 36 20 33 24Z') + l(33, 24, 34, 18),
      abs: c(22, 28, 12) + l(22, 16, 25, 9) + drop(37, 6, 4) },
    { id: 'cacao', g: 'food', en: 'Cacao', zh: '可可', k: 'cocoa cacao 可可 flavanol',
      fig: p('M24 5C33 10 37 18 37 26S32 39 24 43C16 39 11 34 11 26S15 10 24 5Z') + p('M24 5C21 15 21 33 24 43') + p('M24 5C27 15 27 33 24 43'),
      abs: el(24, 24, 11, 18) + l(24, 6, 24, 42) },
    { id: 'coffee-bean', g: 'food', en: 'Coffee Bean', zh: '咖啡豆', k: 'coffee 咖啡 green coffee 绿咖啡 caffeine',
      fig: rot(30, el(24, 24, 11.5, 17) + p('M24 7C19 16 29 32 24 41')),
      abs: rot(30, el(24, 24, 10, 16) + l(24, 9, 24, 39)) },
    { id: 'matcha', g: 'food', en: 'Matcha', zh: '抹茶', k: 'matcha 抹茶 green tea whisk',
      fig: p('M7 25H41C41 34 34 41 24 41S7 34 7 25Z') + p('M24 5V12M24 12C18 14 18 20 20 23M24 12C30 14 30 20 28 23M24 12V23'),
      abs: p('M8 27H40A16 15 0 0 1 8 27Z') + l(24, 7, 24, 20) + l(19, 10, 21, 20) + l(29, 10, 27, 20) },
    { id: 'honey', g: 'food', en: 'Raw Honey', zh: '蜂蜜', k: 'honey 蜂蜜 honeycomb 蜂巢',
      fig: hex(16, 15, 8) + hex(30, 15, 8) + hex(23, 27, 8) + drop(36, 28, 3.6),
      abs: hex(24, 22, 14) + dot(24, 22, 4) },
    { id: 'bee-propolis', g: 'food', en: 'Bee Propolis', zh: '蜂胶', k: 'bee 蜜蜂 propolis royal jelly 蜂王浆',
      fig: el(24, 27, 8, 11) + l(16.5, 24, 31.5, 24) + l(16.5, 30, 31.5, 30) + el(14.5, 14.5, 6.5, 4.5, -30) + el(33.5, 14.5, 6.5, 4.5, 30) + l(24, 38, 24, 42),
      abs: el(24, 27, 8, 11) + el(14, 14, 6, 4, -30) + el(34, 14, 6, 4, 30) },
    { id: 'tart-cherry', g: 'food', en: 'Tart Cherry', zh: '酸樱桃', k: 'cherry 樱桃 sleep uric acid',
      fig: c(15, 33, 7) + c(32, 31, 7) + p('M15 26Q18 14 27 7') + p('M32 24Q30 14 27 7') + leaf(27, 7, 37, 9, 0.45),
      abs: c(16, 32, 7) + c(32, 32, 7) + p('M16 25L24 8L32 25') },
    { id: 'coconut', g: 'food', en: 'Coconut', zh: '椰子', k: 'coconut 椰子 mct',
      fig: p('M6 21H42A18 18 0 0 1 6 21Z') + p('M11 21A13 13 0 0 0 37 21') + c(17, 11, 1.4) + c(24, 9, 1.4) + c(31, 11, 1.4),
      abs: p('M7 24H41A17 17 0 0 1 7 24Z') + p('M13 24A11 11 0 0 0 35 24') },
    { id: 'carrot', g: 'food', en: 'Carrot', zh: '胡萝卜', k: 'carrot 胡萝卜 beta carotene',
      fig: p('M35 13C38 16 37 20 34 23L13 41C11 42 9 40 10 38L28 16C30 13 32 12 35 13Z') + l(21, 26, 24, 28) + l(16, 33, 19, 35) +
        leaf(35, 13, 42, 6, 0.35) + leaf(35, 13, 42, 15, 0.35) + leaf(35, 13, 33, 5, 0.35),
      abs: p('M29 11L37 19L11 40Z') + l(33, 15, 40, 8) },
    { id: 'tomato', g: 'food', en: 'Tomato', zh: '番茄', k: 'tomato 番茄 lycopene 番茄红素',
      fig: c(24, 27, 14) + p('M24 14L19 10M24 14L29 10M24 14L17 15M24 14L31 15M24 14V7'),
      abs: c(24, 26, 15) + star(24, 26, 7, 3, 5) },
    { id: 'broccoli', g: 'food', en: 'Broccoli', zh: '西兰花', k: 'broccoli 西兰花 sulforaphane 萝卜硫素',
      fig: p('M14 26C8 26 7 18 12 16C12 10 19 8 22 11C24 7 31 7 33 11C38 10 42 15 39 20C42 24 38 28 34 26Z') + p('M19 26L21 42H27L29 26') + l(24, 26, 24, 33),
      abs: c(16, 19, 7) + c(24, 14, 7) + c(32, 19, 7) + p('M20 27L22 42H26L28 27') },

    // ---------- 营养素与原料 ----------
    { id: 'whey-protein', g: 'nutr', en: 'Whey Protein', zh: '乳清蛋白', k: 'whey 乳清 protein 蛋白粉 milk',
      fig: p('M6 21H30C30 29 25 34 18 34S6 29 6 21Z') + p('M10 21Q18 13 26 21') + l(30, 23, 41, 16) + drop(36, 27, 3.6),
      abs: p('M7 23H31A12 11 0 0 1 7 23Z') + l(31, 23, 41, 17) + drop(19, 6, 4) },
    { id: 'pea-protein', g: 'nutr', en: 'Pea Protein', zh: '豌豆蛋白', k: 'pea 豌豆 plant protein 植物蛋白',
      fig: rot(-25, p('M6 24C10 16 38 16 42 24C38 32 10 32 6 24Z') + c(15, 24, 3.6) + c(24, 24, 3.6) + c(33, 24, 3.6)),
      abs: rot(-25, el(24, 24, 18, 8) + dot(15, 24, 3) + dot(24, 24, 3) + dot(33, 24, 3)) },
    { id: 'marine-collagen', g: 'nutr', en: 'Marine Collagen', zh: '海洋胶原蛋白', k: 'fish collagen 鱼胶原 marine 海洋',
      fig: FISH(21, 17, 0.9) + p('M6 33Q11 29 16 33T26 33T36 33T42 32') + p('M6 40Q11 36 16 40T26 40T36 40T42 39'),
      abs: el(21, 18, 12, 7) + p('M33 18L40 12V24Z') + p('M8 36Q16 30 24 36T40 36') },
    { id: 'fish-oil', g: 'nutr', en: 'Fish Oil', zh: '鱼油', k: 'fish oil 鱼油 epa dha omega',
      fig: drop(24, 6, 13) + FISH(23, 31, 0.5),
      abs: drop(24, 6, 13) + p('M16 31Q24 24 30 31Q24 38 16 31Z') + p('M30 31L34 28V34Z') },
    { id: 'krill-oil', g: 'nutr', en: 'Krill Oil', zh: '磷虾油', k: 'krill 磷虾 astaxanthin 虾青素',
      fig: p('M38 16C33 9 22 8 15 14C9 20 9 30 15 35L21 31C17 27 17 21 21 18C25 15 30 16 33 20Z') + l(17.5, 14, 22, 19) + l(11, 23, 17.5, 23.5) + l(12, 30, 18, 28) +
        p('M15 35L10 41M15 35L19 42') + p('M38 16L42 9M38 17L42 21') + dot(34, 14, 1.3),
      abs: arc(24, 24, 14, -30, 200) + dot(36, 17, 3) },
    { id: 'omega-3', g: 'nutr', en: 'Omega-3', zh: 'Omega-3', k: 'omega 3 epa dha 不饱和脂肪酸',
      fig: drop(24, 5, 13) + txt('3', 24, 30, 15),
      abs: OMEGA },
    { id: 'flaxseed', g: 'nutr', en: 'Flaxseed', zh: '亚麻籽', k: 'flax 亚麻 lignan omega',
      fig: rot(-30, el(16, 18, 4, 7.5), 16, 18) + rot(25, el(32, 16, 4, 7.5), 32, 16) + rot(-10, el(22, 34, 4, 7.5), 22, 34) + l(31, 26, 39, 40) + leaf(35, 33, 42, 28, 0.4),
      abs: ELF(16, 18, 4, 7, -30) + ELF(32, 16, 4, 7, 25) + ELF(24, 33, 4, 7, -5) },
    { id: 'chia-seed', g: 'nutr', en: 'Chia Seed', zh: '奇亚籽', k: 'chia 奇亚籽 fiber omega',
      fig: el(17, 17, 10, 7.5, 45) + l(24, 24, 40, 40) + dot(14, 15, 1.3) + dot(18, 14, 1.3) + dot(16, 19, 1.3) + dot(20, 18, 1.3),
      abs: dot(14, 14, 2.4) + dot(24, 14, 2.4) + dot(34, 14, 2.4) + dot(14, 24, 2.4) + dot(24, 24, 2.4) + dot(34, 24, 2.4) + dot(14, 34, 2.4) + dot(24, 34, 2.4) + dot(34, 34, 2.4) },
    { id: 'olive-oil', g: 'nutr', en: 'Olive Oil', zh: '橄榄油', k: 'olive 橄榄 extra virgin polyphenol',
      fig: p('M7 39C15 33 25 23 33 9') + leaf(13, 34, 7, 25, 0.38) + leaf(19, 28, 27, 31, 0.38) + leaf(26, 20, 21, 12, 0.38) + el(29, 22, 3.5, 4.5, 30) + drop(36, 26, 4),
      abs: el(19, 29, 8, 11, -25) + leaf(24, 18, 36, 8, 0.4) },
    { id: 'psyllium', g: 'nutr', en: 'Psyllium Husk', zh: '洋车前子壳', k: 'psyllium 车前子 fiber 膳食纤维',
      fig: l(24, 40, 24, 16) + el(24, 11, 3, 7) + leaf(24, 40, 9, 31, 0.4) + leaf(24, 40, 39, 31, 0.4) + leaf(24, 40, 15, 24, 0.35) + leaf(24, 40, 33, 24, 0.35),
      abs: el(24, 13, 4, 8) + l(24, 21, 24, 42) + p('M10 32L24 42L38 32') },
    { id: 'probiotic-strains', g: 'nutr', en: 'Probiotic Strains', zh: '益生菌菌株', k: 'probiotic 益生菌 cfu lactobacillus',
      fig: rot(-20, rc(7, 11, 21, 9, 4.5)) + rot(15, rc(19, 27, 21, 9, 4.5)) + c(36, 13, 4) + c(12, 35, 4),
      abs: rot(-20, rc(8, 13, 20, 8, 4)) + rot(15, rc(20, 27, 20, 8, 4)) + dot(36, 13, 3.5) + dot(12, 35, 3.5) },
    { id: 'prebiotic', g: 'nutr', en: 'Prebiotic Fiber', zh: '益生元', k: 'prebiotic 益生元 inulin 菊粉 fos',
      fig: l(16, 41, 16, 22) + leaf(16, 29, 7, 21, 0.42) + leaf(16, 24, 26, 14, 0.42) + rc(26, 30, 15, 8, 4) + l(8, 41, 24, 41),
      abs: leaf(10, 38, 28, 14, 0.45) + c(34, 32, 6) },
    { id: 'amino-acids', g: 'nutr', en: 'Amino Acids', zh: '氨基酸', k: 'amino acid 氨基酸 eaa peptide 肽',
      fig: c(9, 33, 4) + c(19, 22, 4) + c(29, 28, 4) + c(39, 16, 4) + l(12, 30, 16, 25) + l(23, 23.5, 25, 26) + l(32, 25.5, 36, 19),
      abs: p('M9 33L19 22L29 28L39 16') + dot(9, 33, 3.4) + dot(19, 22, 3.4) + dot(29, 28, 3.4) + dot(39, 16, 3.4) },
    { id: 'bcaa', g: 'nutr', en: 'BCAA', zh: '支链氨基酸', k: 'bcaa 支链 leucine 亮氨酸',
      fig: c(24, 37, 4.5) + c(24, 23, 4.5) + c(12, 11, 4.5) + c(36, 11, 4.5) + l(24, 27.5, 24, 32.5) + l(20.8, 19.8, 15.2, 14.2) + l(27.2, 19.8, 32.8, 14.2),
      abs: p('M24 40V24M24 24L12 11M24 24L36 11') + dot(24, 40, 3.6) + dot(12, 11, 3.6) + dot(36, 11, 3.6) + dot(24, 24, 3.6) },
    { id: 'creatine', g: 'nutr', en: 'Creatine', zh: '肌酸', k: 'creatine monohydrate 一水肌酸 strength',
      fig: p('M11 40V22L15 15L19 22V40') + p('M21 40V15L26 6L31 15V40') + p('M33 40V26L36.5 20L40 26V40') + l(7, 40, 41, 40),
      abs: p('M10 40L15 20L20 40') + p('M19 40L26 8L33 40') + p('M32 40L36 26L40 40') },
    { id: 'hyaluronic-acid', g: 'nutr', en: 'Hyaluronic Acid', zh: '透明质酸', k: 'hyaluronic acid 玻尿酸 透明质酸 hydration',
      fig: drop(19, 6, 11) + hex(33, 32, 7) + l(26, 30, 27, 31),
      abs: c(24, 24, 16) + drop(24, 12, 6) },
    { id: 'coq10', g: 'nutr', en: 'CoQ10', zh: '辅酶 Q10', k: 'coq10 coenzyme ubiquinol 辅酶 heart',
      fig: c(24, 26, 15) + txt('Q10', 24, 26, 12) + spark(38, 9, 4.5),
      abs: rc(7, 7, 34, 34, 10) + txt('Q10', 24, 24, 13) },
    { id: 'spirulina', g: 'nutr', en: 'Spirulina', zh: '螺旋藻', k: 'spirulina chlorella 螺旋藻 小球藻 algae 藻',
      fig: el(11, 24, 4, 11) + el(18.5, 24, 4, 11) + el(26, 24, 4, 11) + el(33.5, 24, 4, 11) + dot(41, 24, 1.6),
      abs: p('M24 24A3 3 0 0 1 30 24A6 6 0 0 1 18 24A9 9 0 0 1 36 24A12 12 0 0 1 12 24A15 15 0 0 1 42 24') },
    { id: 'seaweed', g: 'nutr', en: 'Sea Moss & Kelp', zh: '海藻', k: 'sea moss 海苔 kelp 海带 iodine',
      fig: p('M14 42C8 32 18 26 13 16C11 12 12 8 14 6') + p('M24 42C20 30 30 24 24 12') + p('M34 42C30 34 38 28 34 18') +
        leaf(16, 25, 21, 19, 0.4) + leaf(26, 30, 31, 25, 0.4),
      abs: p('M14 42Q8 33 14 24T14 6M24 42Q18 33 24 24T24 6M34 42Q28 33 34 24T34 6') },
  ]);
})();
