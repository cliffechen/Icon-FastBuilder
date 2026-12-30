// 圆圈符号：一个圆圈 + 圈里一个简单符号（地球、星号、箭头这一类），圆圈和符号同一粗细，适合做品牌小标、一排并列的标志。
// 圆圈画在图形里（own: 1），所以“细圆环”外框会自动换成无外框，不会出现两层圈。
(function () {
  const ICN = window.ICN;
  const { c, dot, p, l, el, rc, rot, leaf, drop, heart, shield, hex, star, spark, rays, arc } = ICN.g;
  const n = (v) => +(+v).toFixed(2);

  ICN.GROUPS.circ = [
    { id: 'arrow', name: '箭头' },
    { id: 'mark', name: '符号' },
    { id: 'nature', name: '自然' },
    { id: 'sci', name: '地球与科学' },
    { id: 'care', name: '人与关怀' },
  ];

  const R = c(24, 24, 18);
  // 箭头：箭头两翼与箭杆成 135°（斜箭头的两翼正好是横竖两笔）
  const head = (x, y, a, h) => {
    const s = (3 * Math.PI) / 4;
    return p('M' + n(x + h * Math.cos(a + s)) + ' ' + n(y + h * Math.sin(a + s)) + 'L' + n(x) + ' ' + n(y) + 'L' + n(x + h * Math.cos(a - s)) + ' ' + n(y + h * Math.sin(a - s)));
  };
  const ah = (x1, y1, x2, y2, h) => l(x1, y1, x2, y2) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), h || 7);
  // 顺时针圆弧（a0 → a1，度），终点带箭头
  const arcA = (cx, cy, r, a0, a1, h) => {
    const B = (a1 * Math.PI) / 180;
    return arc(cx, cy, r, a0, a1) + head(cx + r * Math.cos(B), cy + r * Math.sin(B), B + Math.PI / 2, h || 5.5);
  };
  const curve = (fn, N) => { let d = ''; for (let i = 0; i <= N; i++) { const q = fn(i / N); d += (i ? 'L' : 'M') + n(q[0]) + ' ' + n(q[1]); } return p(d); };
  const lemn = (a) => curve((t) => { const u = t * 2 * Math.PI, s = Math.sin(u), q = 1 + s * s; return [24 + (a * Math.cos(u)) / q, 24 + (1.3 * a * s * Math.cos(u)) / q]; }, 80);

  const list = [
    // ---------- 箭头 ----------
    { id: 'circ-arrow-dr', g: 'arrow', en: 'Discover More', zh: '了解更多', k: 'arrow 箭头 down right 右下 more',
      s: ah(18, 18, 30, 30, 10) },
    { id: 'circ-arrow-ur', g: 'arrow', en: 'Boost', zh: '提升', k: 'arrow 箭头 up right 右上 boost',
      s: ah(18, 30, 30, 18, 10) },
    { id: 'circ-arrow-r', g: 'arrow', en: 'Go Forward', zh: '向前', k: 'arrow 箭头 right 向右 next',
      s: ah(14, 24, 33, 24, 8) },
    { id: 'circ-arrow-up', g: 'arrow', en: 'Increase', zh: '提高', k: 'arrow 箭头 up 向上 increase',
      s: ah(24, 34, 24, 14, 8) },
    { id: 'circ-arrow-down', g: 'arrow', en: 'Reduce', zh: '降低', k: 'arrow 箭头 down 向下 reduce lower',
      s: ah(24, 14, 24, 34, 8) },
    { id: 'circ-renew', g: 'arrow', en: 'Renew', zh: '焕新', k: 'renew 焕新 refresh 刷新 restore',
      s: arcA(24, 24, 10, -30, 250, 5.5) },
    { id: 'circ-recycle', g: 'arrow', en: 'Recycle', zh: '循环', k: 'recycle 循环 cycle 回收',
      s: arcA(24, 24, 10, 195, 340, 5) + arcA(24, 24, 10, 15, 160, 5) },
    { id: 'circ-two-way', g: 'arrow', en: 'Two-Way', zh: '双向', k: 'exchange 交换 two way 双向 balance',
      s: ah(14, 19.5, 34, 19.5, 6) + ah(34, 28.5, 14, 28.5, 6) },
    { id: 'circ-expand', g: 'arrow', en: 'Expand', zh: '扩展', k: 'expand 扩展 grow 放大',
      s: ah(21, 27, 32, 16, 7) + ah(27, 21, 16, 32, 7) },
    { id: 'circ-focus', g: 'arrow', en: 'Focus', zh: '聚焦', k: 'focus 聚焦 converge 集中',
      s: ah(11, 24, 19.5, 24, 6) + ah(37, 24, 28.5, 24, 6) + dot(24, 24, 2) },
    { id: 'circ-fast', g: 'arrow', en: 'Fast', zh: '快速', k: 'fast 快速 speed chevron',
      s: p('M15 16L22 24L15 32') + p('M25 16L32 24L25 32') },
    { id: 'circ-trend', g: 'arrow', en: 'Growth', zh: '增长', k: 'growth 增长 trend 趋势 up',
      s: p('M13 31L20 24L25 28') + ah(25, 28, 34, 18, 6.5) },

    // ---------- 符号 ----------
    { id: 'circ-asterisk', g: 'mark', en: 'Key Ingredient', zh: '核心成分', k: 'asterisk 星号 key highlight',
      s: rays(24, 24, 0, 9.5, 6, -90) },
    { id: 'circ-plus', g: 'mark', en: 'Plus', zh: '加强', k: 'plus 加 more add',
      s: l(24, 14, 24, 34) + l(14, 24, 34, 24) },
    { id: 'circ-check', g: 'mark', en: 'Approved', zh: '认可', k: 'check 对勾 approved ok yes',
      s: p('M15 24.5L21.5 31L33 17.5') },
    { id: 'circ-cross', g: 'mark', en: 'Free From', zh: '不含', k: 'cross 叉 free from no',
      s: l(17, 17, 31, 31) + l(31, 17, 17, 31) },
    { id: 'circ-star', g: 'mark', en: 'Premium', zh: '优选', k: 'star 星 premium best',
      s: star(24, 24.8, 11, 4.6, 5) },
    { id: 'circ-heart', g: 'mark', en: 'Care', zh: '关爱', k: 'heart 心 care love',
      s: heart(24, 23.6, 0.5) },
    { id: 'circ-spark', g: 'mark', en: 'Shine', zh: '闪耀', k: 'spark 闪光 shine glow',
      s: spark(24, 24, 11) },
    { id: 'circ-infinity', g: 'mark', en: 'Lasting', zh: '持久', k: 'infinity 无限 lasting 持久',
      s: lemn(12) },
    { id: 'circ-percent', g: 'mark', en: 'Percent', zh: '百分比', k: 'percent 百分 100%',
      s: l(31, 15, 17, 33) + c(17.5, 17.5, 3) + c(30.5, 30.5, 3) },
    { id: 'circ-equal', g: 'mark', en: 'Equal', zh: '均衡', k: 'equal 等号 balance fair',
      s: l(15, 20, 33, 20) + l(15, 28, 33, 28) },
    { id: 'circ-core', g: 'mark', en: 'Core', zh: '核心', k: 'core 核心 dot center',
      s: c(24, 24, 8.5) + dot(24, 24, 3) },
    { id: 'circ-bolt', g: 'mark', en: 'Energy', zh: '能量', k: 'energy 能量 bolt 闪电',
      s: p('M26 12L16 26H24L22 36L32 22H24Z') },

    // ---------- 自然 ----------
    { id: 'circ-leaf', g: 'nature', en: 'Natural', zh: '天然', k: 'leaf 叶 natural 天然',
      s: leaf(15.5, 32.5, 32.5, 15.5, 0.42) + l(15.5, 32.5, 25, 23) },
    { id: 'circ-sprout', g: 'nature', en: 'Plant-Based', zh: '植物基', k: 'sprout 嫩芽 plant 植物',
      s: l(24, 35, 24, 21) + leaf(24, 25, 14.5, 17, 0.45) + leaf(24, 21, 33.5, 13.5, 0.45) },
    { id: 'circ-drop', g: 'nature', en: 'Hydrate', zh: '补水', k: 'drop 水滴 hydrate water',
      s: drop(24, 13, 7.5) },
    { id: 'circ-wave', g: 'nature', en: 'Flow', zh: '流动', k: 'wave 波浪 flow water',
      s: p('M13 20Q18.5 15 24 20T35 20') + p('M13 28Q18.5 23 24 28T35 28') },
    { id: 'circ-flame', g: 'nature', en: 'Metabolism', zh: '代谢', k: 'flame 火 burn metabolism warm',
      s: p('M24 12C29 18 33 22 33 27.5A9 9 0 0 1 15 27.5C15 23 18 21 19 17C21 20 22.5 21.5 23.5 21.5C24 18.5 24 15 24 12Z') },
    { id: 'circ-snow', g: 'nature', en: 'Cooling', zh: '清凉', k: 'snow 雪花 cool cold',
      s: rays(24, 24, 0, 11, 6, -90) + [-90, -30, 30, 90, 150, 210].map((d) => {
        const a = (d * Math.PI) / 180, x = 24 + 7 * Math.cos(a), y = 24 + 7 * Math.sin(a);
        return [a + 0.8, a - 0.8].map((b) => l(x, y, x + 3.6 * Math.cos(b), y + 3.6 * Math.sin(b))).join('');
      }).join('') },
    { id: 'circ-mountain', g: 'nature', en: 'Peak', zh: '高峰', k: 'mountain 山 peak altitude',
      s: p('M11 32L20 18.5L26.5 28L30 23L37 32Z') },
    { id: 'circ-sun', g: 'nature', en: 'Daylight', zh: '日光', k: 'sun 太阳 vitamin d daylight',
      s: c(24, 24, 5.5) + rays(24, 24, 9.5, 13, 8) },
    { id: 'circ-moon', g: 'nature', en: 'Night', zh: '夜间', k: 'moon 月亮 night sleep',
      s: p('M21.92 14.06A10 10 0 1 0 32.46 27.24A8.5 8.5 0 0 1 21.92 14.06Z') },
    { id: 'circ-flower', g: 'nature', en: 'Botanical', zh: '植萃', k: 'flower 花 botanical 植物',
      s: [0, 72, 144, 216, 288].map((d) => rot(d, el(24, 17, 3.6, 5))).join('') + c(24, 24, 2.4) },
    { id: 'circ-seed', g: 'nature', en: 'Origin', zh: '源头', k: 'seed 种子 origin source',
      s: rot(30, el(24, 24, 6.5, 10.5) + p('M24 14.5Q21 24 24 33.5')) },

    // ---------- 地球与科学 ----------
    { id: 'circ-globe', g: 'sci', en: 'Planet Care', zh: '地球关爱', k: 'globe 地球 planet world global',
      s: el(24, 24, 8, 18) + l(6, 24, 42, 24) + p('M8.4 15Q24 18.5 39.6 15') + p('M8.4 33Q24 29.5 39.6 33'),
      a: el(24, 24, 8.5, 18) + l(6, 24, 42, 24) + p('M8.6 14.5Q24 18.5 39.4 14.5') + p('M8.6 33.5Q24 29.5 39.4 33.5') },
    { id: 'circ-atom', g: 'sci', en: 'Science', zh: '科学', k: 'atom 原子 science',
      s: el(24, 24, 11.5, 4.2) + el(24, 24, 11.5, 4.2, 60) + el(24, 24, 11.5, 4.2, -60) + dot(24, 24, 1.8),
      a: el(24, 24, 11.5, 4.5, 60) + el(24, 24, 11.5, 4.5, -60) },
    { id: 'circ-dna', g: 'sci', en: 'Cellular', zh: '细胞基因', k: 'dna 基因 cell gene',
      s: curve((t) => [24 + 6 * Math.sin(t * 2 * Math.PI), 13 + 22 * t], 40) + curve((t) => [24 - 6 * Math.sin(t * 2 * Math.PI), 13 + 22 * t], 40) +
        [0.125, 0.375, 0.625, 0.875].map((t) => { const x = 6 * Math.sin(t * 2 * Math.PI) * 0.75; return l(24 - x, 13 + 22 * t, 24 + x, 13 + 22 * t); }).join(''),
      a: curve((t) => [24 + 6.5 * Math.sin(t * 2 * Math.PI), 13 + 22 * t], 40) + curve((t) => [24 - 6.5 * Math.sin(t * 2 * Math.PI), 13 + 22 * t], 40) },
    { id: 'circ-molecule', g: 'sci', en: 'Molecule', zh: '分子', k: 'molecule 分子 hexagon',
      s: hex(22, 26, 6.5) + l(27.6, 22.75, 31, 19) + c(32.8, 17, 2.4) },
    { id: 'circ-flask', g: 'sci', en: 'Lab Tested', zh: '实验室检测', k: 'flask 烧瓶 lab tested',
      s: p('M20 13H28M21 13V21L14 32.5A2 2 0 0 0 15.8 35H32.2A2 2 0 0 0 34 32.5L27 21V13') + l(16.7, 28, 31.3, 28) },
    { id: 'circ-capsule', g: 'sci', en: 'Supplement', zh: '补充剂', k: 'capsule 胶囊 supplement pill',
      s: rot(-45, rc(19, 12, 10, 24, 5) + l(19, 24, 29, 24)) },
    { id: 'circ-shield', g: 'sci', en: 'Protect', zh: '防护', k: 'shield 盾 protect immune',
      s: shield(24, 24, 0.55) + p('M20.5 24L23 26.5L27.5 21.5'), a: shield(24, 24, 0.6) },
    { id: 'circ-target', g: 'sci', en: 'Targeted', zh: '靶向', k: 'target 靶 targeted precise',
      s: c(24, 24, 10) + c(24, 24, 5) + dot(24, 24, 1.6), a: c(24, 24, 9.5) + dot(24, 24, 3.2) },
    { id: 'circ-microbiome', g: 'sci', en: 'Microbiome', zh: '菌群', k: 'microbiome 菌群 probiotic 益生菌',
      s: c(19, 19.5, 4.5) + c(29.5, 21, 3.5) + c(23.5, 30.5, 4) + dot(30, 30, 1.3) + dot(17, 27, 1.1),
      a: c(18.5, 19, 4.5) + c(30.5, 21, 3.5) + c(24, 31.5, 4) },
    { id: 'circ-clock', g: 'sci', en: 'Timed', zh: '定时', k: 'clock 时钟 time timed',
      s: p('M24 14V24L30.5 28') + rays(24, 24, 13, 15, 4), a: p('M24 13V24L31 28') },
    { id: 'circ-pin', g: 'sci', en: 'Sourced', zh: '产地', k: 'pin 定位 origin sourced location',
      s: p('M24 35C24 35 16 27 16 21.5A8 8 0 0 1 32 21.5C32 27 24 35 24 35Z') + c(24, 21.5, 3) },

    // ---------- 人与关怀 ----------
    { id: 'circ-person', g: 'care', en: 'People Care', zh: '关爱人群', k: 'person 人 people care',
      s: c(24, 17.5, 4.5) + p('M15 34A9 9 0 0 1 33 34') },
    { id: 'circ-people', g: 'care', en: 'Community', zh: '社群', k: 'people 人群 community family',
      s: c(19, 18.5, 3.8) + c(30, 19.5, 3.2) + p('M11.5 33A7.5 7.5 0 0 1 26.5 33') + p('M26.5 28A6.5 6.5 0 0 1 36.5 32.5') },
    { id: 'circ-smile', g: 'care', en: 'Happy', zh: '好心情', k: 'smile 笑脸 happy mood',
      s: dot(19.5, 20.5, 1.7) + dot(28.5, 20.5, 1.7) + p('M17 27Q24 34 31 27') },
    { id: 'circ-support', g: 'care', en: 'Support', zh: '呵护', k: 'support 呵护 hand care heart',
      s: p('M13 27Q24 37 35 27') + heart(24, 19.5, 0.3) },
    { id: 'circ-eye', g: 'care', en: 'Vision', zh: '视觉', k: 'eye 眼 vision',
      s: p('M12 24Q24 12 36 24Q24 36 12 24Z') + c(24, 24, 4) },
    { id: 'circ-home', g: 'care', en: 'Home', zh: '居家', k: 'home 家 house',
      s: p('M14 23L24 14L34 23M17.5 20.5V34H30.5V20.5') + p('M22 34V28H26V34') },
    { id: 'circ-scale', g: 'care', en: 'Fair Share', zh: '公平分享', k: 'scale 天平 fair share balance',
      s: l(24, 14, 24, 34) + l(19, 34, 29, 34) + l(14, 18, 34, 18) + l(14, 18, 11, 26) + l(14, 18, 17, 26) + p('M10.5 26A3.5 3.5 0 0 0 17.5 26Z') +
        l(34, 18, 31, 26) + l(34, 18, 37, 26) + p('M30.5 26A3.5 3.5 0 0 0 37.5 26Z'),
      a: l(24, 14, 24, 34) + l(18, 34, 30, 34) + l(13, 18, 35, 18) + p('M9.5 26A3.5 3.5 0 0 0 16.5 26') + p('M31.5 26A3.5 3.5 0 0 0 38.5 26') },
  ];

  ICN.addIcons('circ', list.map((it) => ({ id: it.id, g: it.g, en: it.en, zh: it.zh, k: it.k, own: 1, fig: R + it.s, abs: R + (it.a || it.s) })));
})();
