// 产品形态类 icon：软胶囊 / 硬胶囊的各种做法、其他剂型、工艺特性、包装。
(function () {
  const ICN = window.ICN;
  const { c, dot, p, l, el, rc, rot, leaf, drop, heart, shield, poly, hex, star, spark, rays, arrow, arc, txt } = ICN.g;
  const S = ICN.shapes, R = ICN.ref;

  ICN.GROUPS.form = [
    { id: 'softgel', name: '软胶囊' },
    { id: 'capsule', name: '硬胶囊' },
    { id: 'other', name: '其他剂型' },
    { id: 'tech', name: '工艺与特性' },
    { id: 'pack', name: '包装' },
  ];

  // 大号横放软胶囊（里面可以放内容物）、左下角的小软胶囊 / 小硬胶囊（右上角放说明物）
  const SG_BIG = el(24, 24, 19, 12.5);
  const SG_SM = rot(-30, el(20, 28, 15.5, 9) + p('M10 25.5A11 5.5 0 0 1 20 22'), 20, 28);
  const CAP_SM = rot(-45, rc(4, 21.5, 32, 13, 6.5) + l(20, 21.5, 20, 34.5), 20, 28);
  const SG_ABS = el(24, 24, 18, 12);
  const CAP_ABS = rc(5, 15, 38, 18, 9);
  const TABLET = el(24, 19, 17, 8.5) + p('M7 19V28A17 8.5 0 0 0 41 28V19');
  const FISH = p('M28 12C32 7 39 7 43 12C39 17 32 17 28 12Z') + p('M28 12L23.5 8V16Z');

  ICN.addIcons('form', [
    // ---------- 软胶囊 ----------
    { id: 'softgel', g: 'softgel', en: 'Softgels', zh: '软胶囊',
      fig: rot(-30, el(24, 24, 18, 10.5) + p('M12 21A13 6.5 0 0 1 24 17')),
      abs: el(24, 24, 18, 12) + el(24, 24, 8, 3.5) },
    { id: 'softgel-mct', g: 'softgel', en: 'Softgels with MCT Oil', zh: '软胶囊（含 MCT 油）', k: 'coconut 椰子油',
      fig: SG_BIG + txt('MCT', 24, 24, 11),
      abs: SG_ABS + l(15, 24, 33, 24) },
    { id: 'softgel-oil', g: 'softgel', en: 'Oil-Based Softgels', zh: '油基软胶囊', k: 'liquid 液体 油',
      fig: SG_BIG + drop(24, 15, 5.2),
      abs: SG_ABS + dot(24, 24, 4) },
    { id: 'softgel-olive', g: 'softgel', en: 'Softgels with Olive Oil', zh: '软胶囊（含橄榄油）', k: 'evoo',
      fig: SG_SM + el(35, 13, 4.2, 5.8, 30) + p('M32 8L29 4') + leaf(29, 4, 39, 3, 0.35),
      abs: SG_ABS + el(24, 24, 4, 6.5) },
    { id: 'softgel-veggie', g: 'softgel', en: 'Plant-Based Softgels', zh: '植物软胶囊', k: 'vegan tapioca 木薯 素食',
      fig: SG_SM + leaf(31, 18, 42, 5, 0.42) + l(31, 18, 38, 9.5),
      abs: SG_ABS + p('M24 34V20') + p('M24 26L31 19') },
    { id: 'softgel-fish', g: 'softgel', en: 'Fish Gelatin Softgels', zh: '鱼明胶软胶囊', k: 'marine 海洋 fish oil 鱼油',
      fig: SG_SM + FISH,
      abs: SG_ABS + p('M15 24Q22 17 29 24Q22 31 15 24Z') + p('M29 24L34 19V29Z') },
    { id: 'softgel-liquid', g: 'softgel', en: 'Liquid Softgels', zh: '液体软胶囊', k: 'fast absorbing',
      fig: SG_BIG + p('M10 24Q13.5 20.5 17 24T24 24T31 24T38 24') + dot(20, 30, 1.3) + dot(28, 30.5, 1.6),
      abs: SG_ABS + p('M11 24Q17.5 17 24 24T37 24') },
    { id: 'softgel-mini', g: 'softgel', en: 'Mini Softgels', zh: '迷你软胶囊', k: 'small 小颗 easy',
      fig: el(24, 24, 10, 6.5) + p('M19 22.5A6 3 0 0 1 24 20.5') + p('M5 14V7H12') + p('M43 14V7H36') + p('M5 34V41H12') + p('M43 34V41H36'),
      abs: el(24, 24, 9, 6) + p('M6 15V7H14') + p('M42 33V41H34') },
    { id: 'softgel-enteric', g: 'softgel', en: 'Enteric-Coated Softgels', zh: '肠溶软胶囊', k: 'no fishy burps 不反味 coated',
      fig: el(24, 24, 19.5, 13.5) + el(24, 24, 14.5, 8.5) + p('M15 22A9 4 0 0 1 24 19.5'),
      abs: el(24, 24, 19, 13.5) + el(24, 24, 10, 5) },

    // ---------- 硬胶囊 ----------
    { id: 'capsule', g: 'capsule', en: 'Capsules', zh: '硬胶囊',
      fig: rot(-45, rc(6, 16.5, 36, 15, 7.5) + l(24, 16.5, 24, 31.5)),
      abs: CAP_ABS + l(24, 15, 24, 33) },
    { id: 'capsule-veggie', g: 'capsule', en: 'Vegetarian Capsules', zh: '素食胶囊', k: 'veggie vegan hpmc 植物胶囊',
      fig: CAP_SM + leaf(32, 19, 43, 5, 0.42) + l(32, 19, 39, 10),
      abs: CAP_ABS + p('M24 33V20') + p('M24 26L31 19') },
    { id: 'capsule-gelatin', g: 'capsule', en: 'Gelatin Capsules', zh: '明胶胶囊', k: 'bovine 牛明胶',
      fig: rot(-45, rc(6, 16.5, 36, 15, 7.5) + l(24, 16.5, 24, 31.5) + p('M11 21.5H19')),
      abs: CAP_ABS + l(16, 15, 16, 33) },
    { id: 'capsule-delayed', g: 'capsule', en: 'Delayed-Release Capsules', zh: '延迟释放胶囊', k: 'dr caps acid resistant 耐酸',
      fig: CAP_SM + c(35, 13, 8) + p('M35 8.5V13L38.5 15'),
      abs: CAP_ABS + p('M24 19V24H30') },
    { id: 'capsule-liquid', g: 'capsule', en: 'Liquid-Filled Capsules', zh: '液体填充胶囊', k: 'licaps',
      fig: rot(-45, rc(6, 16.5, 36, 15, 7.5) + l(24, 16.5, 24, 31.5) + p('M24 24Q28 21 32 24T41 24') + dot(31, 28, 1.2)),
      abs: CAP_ABS + p('M10 24Q17 17 24 24T38 24') },
    { id: 'capsule-beadlet', g: 'capsule', en: 'Beadlet Capsules', zh: '微丸胶囊', k: 'sustained release beads 缓释微粒',
      fig: rot(-45, rc(6, 16.5, 36, 15, 7.5) + l(24, 16.5, 24, 31.5) + dot(28.5, 21, 1.4) + dot(33, 24, 1.4) + dot(28.5, 27, 1.4) + dot(37, 21, 1.4) + dot(37, 27, 1.4)),
      abs: CAP_ABS + dot(15, 24, 2.6) + dot(24, 24, 2.6) + dot(33, 24, 2.6) },
    { id: 'capsule-open', g: 'capsule', en: 'Pull-Apart Capsules', zh: '可打开胶囊', k: 'sprinkle 可撒 open',
      fig: R('no-fillers', 'fig'),
      abs: p('M22 15H14A9 9 0 0 0 14 33H22') + p('M30 15H34A9 9 0 0 1 34 33H30') },

    // ---------- 其他剂型 ----------
    { id: 'tablet', g: 'other', en: 'Tablets', zh: '片剂',
      fig: TABLET + l(15, 19, 33, 19),
      abs: c(24, 24, 16.5) + l(7.5, 24, 40.5, 24) },
    { id: 'tablet-chewable', g: 'other', en: 'Chewable Tablets', zh: '咀嚼片', k: 'chew',
      fig: p('M31 8.5A17 17 0 1 0 40 19A7 7 0 0 1 31 8.5Z') + dot(17, 20, 1.6) + dot(22, 30, 1.6) + dot(30, 26, 1.6),
      abs: R('appetite', 'abs') },
    { id: 'tablet-coated', g: 'other', en: 'Coated Tablets', zh: '包衣片', k: 'film coated',
      fig: el(24, 24, 19, 12) + el(24, 24, 14, 7.5) + l(17, 24, 31, 24),
      abs: c(24, 24, 17) + c(24, 24, 8.5) },
    { id: 'tablet-effervescent', g: 'other', en: 'Effervescent Tablets', zh: '泡腾片', k: 'fizzy 气泡',
      fig: p('M12 10H36L33.5 43H14.5Z') + l(13.2, 19, 34.8, 19) + el(24, 36.5, 6, 2.6) + c(20, 29, 1.6) + c(27, 25.5, 2.1) + c(23.5, 6, 1.6),
      abs: c(24, 33, 8) + c(15, 15, 3.5) + c(31, 11, 5) },
    { id: 'lozenge', g: 'other', en: 'Lozenges', zh: '含片', k: 'melt 口含',
      fig: p('M24 6L40 15V33L24 42L8 33V15Z') + p('M24 14L33 19V29L24 34L15 29V19Z'),
      abs: hex(24, 24, 18) },
    { id: 'gummy', g: 'other', en: 'Gummies', zh: '软糖', k: 'bear 小熊',
      fig: c(24, 15, 8) + c(16.5, 8.5, 3) + c(31.5, 8.5, 3) + p('M16 21.5C11 26 12 39 17 42.5H31C36 39 37 26 32 21.5') +
        dot(21, 14, 1.2) + dot(27, 14, 1.2) + el(24, 32.5, 4.5, 5.5),
      abs: c(16.5, 16.5, 7.5) + c(31.5, 16.5, 7.5) + c(16.5, 31.5, 7.5) + c(31.5, 31.5, 7.5) },
    { id: 'gummy-pectin', g: 'other', en: 'Pectin Gummies', zh: '果胶软糖', k: 'vegan gummy 素食软糖 fruit',
      fig: p('M13 22C13 13 18 10 24 10S35 13 35 22V34A6 6 0 0 1 29 40H19A6 6 0 0 1 13 34Z') + p('M19 20C19 17 21 15.5 23 15.5') + leaf(24, 10, 32, 3, 0.42),
      abs: rc(10, 12, 28, 28, 10) + p('M24 12L32 4') },
    { id: 'powder', g: 'other', en: 'Powder', zh: '粉剂', k: 'scoop 勺',
      fig: p('M6 20H27V31A6 6 0 0 1 21 37H12A6 6 0 0 1 6 31Z') + l(27, 24.5, 43, 24.5) + p('M8.5 20C10 12.5 23 12.5 24.5 20'),
      abs: dot(24, 11, 3) + dot(17.5, 23, 3) + dot(30.5, 23, 3) + dot(11, 35, 3) + dot(24, 35, 3) + dot(37, 35, 3) },
    { id: 'stick-pack', g: 'other', en: 'Stick Packs', zh: '条包', k: 'sachet 小袋 single serve on the go',
      fig: rot(20, rc(16, 5, 16, 38, 2.5) + l(16, 11, 32, 11) + l(16, 37, 32, 37) + l(21, 20, 27, 20) + l(21, 25, 27, 25)),
      abs: rot(20, rc(16, 5, 16, 38) + l(16, 14, 32, 14)) },
    { id: 'liquid', g: 'other', en: 'Liquid Drops', zh: '滴剂', k: 'dropper 滴管 tincture',
      fig: rc(19.5, 4, 9, 11, 4) + l(16, 15, 32, 15) + p('M19.5 15V29L24 35.5L28.5 29V15') + l(19.5, 24, 28.5, 24) + dot(24, 41.5, 1.8),
      abs: drop(24, 5, 13.5) },
    { id: 'spray', g: 'other', en: 'Oral Spray', zh: '喷雾', k: 'mist',
      fig: rc(9, 20, 16, 23, 3.5) + rc(13, 12, 8, 8, 1.5) + p('M13 12V8H23') + dot(29, 8, 1.4) + dot(34, 5, 1.4) + dot(34, 11, 1.4) + dot(40, 3.5, 1.4) + dot(40, 8, 1.4) + dot(40, 12.5, 1.4),
      abs: dot(9, 24, 3.4) + l(17, 24, 40, 24) + l(16, 18, 38, 9) + l(16, 30, 38, 39) },

    // ---------- 工艺与特性 ----------
    { id: 'easy-to-swallow', g: 'tech', en: 'Easy to Swallow', zh: '易吞咽',
      fig: rc(13, 5, 22, 11, 5.5) + l(24, 5, 24, 16) + arrow(24, 22, 24, 41, 5) + p('M13 24C13 32 16.5 36 16.5 43') + p('M35 24C35 32 31.5 36 31.5 43'),
      abs: p('M10 9L24 22L38 9') + p('M10 25L24 38L38 25') },
    { id: 'fast-acting', g: 'tech', en: 'Fast Acting', zh: '快速起效', k: 'stopwatch 秒表 quick',
      fig: c(24, 27, 14.5) + l(24, 12.5, 24, 7) + l(19.5, 6, 28.5, 6) + l(24, 27, 30.5, 20.5) + l(35.5, 14.5, 38, 12),
      abs: p('M8 10L22 24L8 38') + p('M25 10L39 24L25 38') },
    { id: 'time-release', g: 'tech', en: 'Time Release', zh: '缓释', k: 'clock 钟 extended sustained',
      fig: c(24, 24, 17) + p('M24 12.5V24L32 28.5'),
      abs: c(8.5, 24, 3.5) + c(20.5, 24, 5.5) + c(36, 24, 8) },
    { id: 'liposomal', g: 'tech', en: 'Liposomal Delivery', zh: '脂质体技术', k: 'liposome',
      fig: c(24, 24, 7) + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => rot(a, c(24, 7.5, 2.2) + l(24, 9.7, 24, 14.5))).join(''),
      abs: c(24, 24, 17.5) + c(24, 24, 10) + dot(24, 24, 3.2) },
    { id: 'micronized', g: 'tech', en: 'Micronized', zh: '微粉化', k: 'fine particle 超细',
      fig: c(12.5, 24, 7.5) + arrow(23, 24, 30, 24, 3.5) + dot(35, 14, 1.6) + dot(41, 18, 1.6) + dot(35.5, 22, 1.6) + dot(41, 26.5, 1.6) + dot(35.5, 30.5, 1.6) + dot(41, 34.5, 1.6),
      abs: c(13, 24, 8) + dot(30, 17, 2.6) + dot(39, 24, 2.6) + dot(30, 31, 2.6) },
    { id: 'enteric-coated', g: 'tech', en: 'Enteric Coated', zh: '肠溶包衣', k: 'acid resistant 耐胃酸',
      fig: shield(24, 24, 1.1) + rot(-45, rc(14.5, 19.5, 19, 9, 4.5) + l(24, 19.5, 24, 28.5), 24, 23),
      abs: shield(24, 24, 1.1) + dot(24, 23, 3.4) },
    { id: 'standardized-extract', g: 'tech', en: 'Standardized Extract', zh: '标准化提取物', k: 'herbal 草本 extract 萃取',
      fig: leaf(15, 40, 15, 12, 0.5) + l(15, 40, 15, 20) + c(32, 13, 4) + c(40, 27, 4) + l(41.5, 9, 30.5, 31),
      abs: p('M12 40V22A12 12 0 0 1 24 10') + c(33, 14, 4.5) + c(33, 32, 4.5) },
    { id: 'cold-pressed', g: 'tech', en: 'Cold Pressed', zh: '冷压', k: 'snowflake 雪花 unrefined',
      fig: rays(24, 24, 0, 18, 6) + [0, 60, 120, 180, 240, 300].map((a) => rot(a, p('M20 10L24 14L28 10'))).join(''),
      abs: rays(24, 24, 0, 19, 6, -90) },

    // ---------- 包装 ----------
    { id: 'pill-bottle', g: 'pack', en: 'Bottle', zh: '瓶装', k: 'count 粒数',
      fig: rc(13, 16, 22, 26, 4) + rc(16, 6, 16, 10, 2.5) + rc(13, 23, 22, 12, 0) + l(19, 6, 19, 16) + l(24, 6, 24, 16) + l(29, 6, 29, 16),
      abs: rc(12, 16, 24, 26) + rc(17, 6, 14, 10) },
    { id: 'dropper-bottle', g: 'pack', en: 'Dropper Bottle', zh: '滴管瓶', k: 'amber glass 棕色玻璃',
      fig: rc(20, 4, 8, 8, 3.5) + rc(17.5, 12, 13, 5, 1.5) + p('M19 17V20C15 22 13 25 13 29V39A3 3 0 0 0 16 42H32A3 3 0 0 0 35 39V29C35 25 33 22 29 20V17') + l(13, 30, 35, 30),
      abs: p('M18 6H30V16L37 24V42H11V24L18 16Z') },
    { id: 'blister-pack', g: 'pack', en: 'Blister Pack', zh: '泡罩板装', k: '铝塑',
      fig: rc(8, 6, 32, 36, 3.5) + [14, 24, 34].map((y) => [17, 31].map((x) => el(x, y, 4.6, 3)).join('')).join(''),
      abs: rc(8, 6, 32, 36) + c(17, 17, 4) + c(31, 17, 4) + c(17, 31, 4) + c(31, 31, 4) },
    { id: 'pouch', g: 'pack', en: 'Resealable Pouch', zh: '自封袋', k: 'bag 袋装',
      fig: p('M12 6H36L39.5 39A3 3 0 0 1 36.5 42H11.5A3 3 0 0 1 8.5 39Z') + l(11.3, 13, 36.7, 13) + l(21, 6, 27, 6) + c(24, 28, 5),
      abs: p('M12 6H36L40 42H8Z') + l(11, 16, 37, 16) },
    { id: 'tub', g: 'pack', en: 'Tub', zh: '桶装', k: 'jar 罐 powder',
      fig: rc(9, 15, 30, 27, 4) + rc(7, 6, 34, 9, 2.5) + l(15, 25, 33, 25) + l(15, 31, 27, 31),
      abs: rc(9, 16, 30, 26) + l(6, 9, 42, 9) },
    { id: 'safety-sealed', g: 'pack', en: 'Safety Sealed', zh: '安全封口', k: 'tamper evident 防拆',
      fig: p('M17 21V15A7 7 0 0 1 31 15V21') + rc(11, 21, 26, 21, 4) + c(24, 30, 2.6) + l(24, 32.5, 24, 36.5),
      abs: rc(10, 21, 28, 21) + p('M16 21V15A8 8 0 0 1 32 15V21') },
  ]);
})();
