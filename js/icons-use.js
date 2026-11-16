// 服用建议类 icon：冲调方式、服用方式、时间与频次、储存与注意、步骤序号。
(function () {
  const ICN = window.ICN;
  const { c, dot, p, l, el, rc, rot, leaf, drop, heart, shield, poly, hex, star, spark, rays, arrow, arc, txt } = ICN.g;
  const S = ICN.shapes, R = ICN.ref;

  ICN.GROUPS.use = [
    { id: 'mix', name: '冲调方式' },
    { id: 'take', name: '服用方式' },
    { id: 'time', name: '时间与频次' },
    { id: 'store', name: '储存与注意' },
    { id: 'step', name: '步骤序号' },
  ];

  const GLASS = p('M13 9H35L32.5 43H15.5Z') + l(14, 20, 34, 20);           // 水杯
  const GLASS_R = p('M20 17H42L39.5 43H22.5Z') + l(21, 26, 41, 26);        // 靠右下的小水杯，左上留给别的东西
  const DUMBBELL = l(13, 30, 31, 30) + rc(7, 21, 6, 18, 2) + rc(31, 21, 6, 18, 2) + l(3.5, 26, 3.5, 34) + l(40.5, 26, 40.5, 34);
  const NUM = (n) => txt(n, 13.5, 24, 24) + rot(-45, rc(22, 17.5, 24, 13, 6.5) + l(34, 17.5, 34, 30.5), 34, 24);
  const BARS = (n) => Array.from({ length: n }, (_, i) => l(24 - (n - 1) * 5 + i * 10, 9, 24 - (n - 1) * 5 + i * 10, 39)).join('');
  const CAL = (n) => S.calendar + txt(n, 24, 30.5, 13);

  ICN.addIcons('use', [
    // ---------- 冲调方式 ----------
    { id: 'add-scoop', g: 'mix', en: 'Add One Scoop', zh: '加一勺', k: 'scoop 勺 powder 粉',
      fig: R('powder', 'fig'),
      abs: p('M6 16H30A12 12 0 0 1 6 16Z') + l(30, 16, 43, 16) },
    { id: 'scoop-into-water', g: 'mix', en: 'Mix with Water', zh: '加入水中', k: 'scoop water 冲水',
      fig: GLASS_R + rot(28, p('M3 8H16V13A4.5 4.5 0 0 1 11.5 17.5H7.5A4.5 4.5 0 0 1 3 13Z') + l(16, 10.5, 25, 10.5), 10, 12) + dot(27, 21, 1.2) + dot(31, 22, 1.2),
      abs: p('M12 20H36L33 42H15Z') + dot(18, 9, 2.8) + dot(30, 9, 2.8) + dot(24, 13, 2.8) },
    { id: 'shake', g: 'mix', en: 'Shake Well', zh: '摇匀', k: 'shaker 摇杯',
      fig: rot(18, p('M17 16H31L29.5 41H18.5Z') + rc(15, 9.5, 18, 6.5, 2.5) + l(24, 9.5, 24, 6)) + p('M7.5 13C4 20 4 28 7.5 35') + p('M40.5 13C44 20 44 28 40.5 35'),
      abs: rc(16, 9, 16, 30) + p('M8 14C5 21 5 27 8 34') + p('M40 14C43 21 43 27 40 34') },
    { id: 'stir', g: 'mix', en: 'Stir to Dissolve', zh: '搅拌溶解', k: 'spoon 勺 搅',
      fig: GLASS + l(34, 3, 23, 34) + p('M17.5 29C20 26.5 24 27 26 29.5') + p('M18.5 36C22 33.5 27 34 29.5 36.5'),
      abs: p('M24 24A4.5 4.5 0 0 1 33 24A11 11 0 0 1 11 24A15.5 15.5 0 0 1 42 24') },
    { id: 'blend', g: 'mix', en: 'Blend into Smoothies', zh: '加入奶昔', k: 'blender 搅拌机 smoothie juice',
      fig: p('M14 9H34L31 31H17Z') + l(11, 9, 37, 9) + rc(15, 31, 18, 11, 3) + dot(24, 36.5, 1.8) + l(15.5, 18, 32.5, 18) + l(36, 14, 39, 14) + p('M39 12V20'),
      abs: p('M12 8H36L32 30H16Z') + rc(15, 30, 18, 12) },
    { id: 'drops-in-water', g: 'mix', en: 'Add Drops to Water', zh: '滴入水中', k: 'liquid 滴剂',
      fig: drop(24, 3, 4.2) + p('M13 19H35L33 43H15Z') + l(14, 28, 34, 28) + el(24, 34.5, 4.5, 1.6),
      abs: drop(24, 4, 6) + p('M10 30Q17 24 24 30T38 30') + p('M10 40Q17 34 24 40T38 40') },
    { id: 'mix-with-food', g: 'mix', en: 'Mix into Food', zh: '拌入食物', k: 'yogurt 酸奶 oatmeal bowl 碗',
      fig: p('M6 22H42A18 18 0 0 1 6 22Z') + l(16, 43, 32, 43) + l(36, 4, 27, 22) + p('M13 22C14 16 20 15 23 18C26 14 33 16 34 22'),
      abs: p('M6 20H42A18 18 0 0 1 6 20Z') + l(24, 20, 34, 5) },

    // ---------- 服用方式 ----------
    { id: 'take-with-water', g: 'take', en: 'Take with Water', zh: '用水送服', k: 'glass 水杯',
      fig: GLASS_R + rot(-45, rc(3, 6.5, 20, 9, 4.5) + l(13, 6.5, 13, 15.5), 13, 11),
      abs: p('M12 16H36L33 42H15Z') + l(13.5, 27, 34.5, 27) + dot(24, 7, 3.2) },
    { id: 'take-with-food', g: 'take', en: 'Take with Food', zh: '随餐服用', k: 'meal 饭 with meals',
      fig: R('appetite', 'fig'),
      abs: c(24, 24, 12) + l(6, 8, 6, 40) + l(42, 8, 42, 40) },
    { id: 'empty-stomach', g: 'take', en: 'Take on Empty Stomach', zh: '空腹服用', k: 'before meals 饭前', no: 1,
      fig: R('appetite', 'fig'),
      abs: c(24, 24, 12) + l(6, 8, 6, 40) + l(42, 8, 42, 40) },
    { id: 'swallow-whole', g: 'take', en: 'Swallow Whole', zh: '整粒吞服', k: 'do not crush 勿嚼碎',
      fig: R('easy-to-swallow', 'fig'),
      abs: R('easy-to-swallow', 'abs') },
    { id: 'chew', g: 'take', en: 'Chew Thoroughly', zh: '嚼服', k: 'chewable 咀嚼',
      fig: R('tablet-chewable', 'fig'),
      abs: R('appetite', 'abs') },
    { id: 'under-tongue', g: 'take', en: 'Place Under Tongue', zh: '舌下含服', k: 'sublingual',
      fig: p('M6 29C12 21 20 20.5 24 24C28 20.5 36 21 42 29C36 40 12 40 6 29Z') + p('M6 29C14 32 34 32 42 29') + p('M18 34.5C21 32.5 27 32.5 30 34.5') + drop(24, 4, 4),
      abs: p('M6 22A18 18 0 0 0 42 22') + p('M14 26A10 10 0 0 1 34 26') + dot(24, 9, 3.2) },
    { id: 'take-1', g: 'take', en: 'Take 1 Capsule', zh: '每次 1 粒', k: 'one serving 份量',
      fig: NUM('1'), abs: BARS(1) + c(24, 24, 17) },
    { id: 'take-2', g: 'take', en: 'Take 2 Capsules', zh: '每次 2 粒', k: 'two',
      fig: NUM('2'), abs: rc(7, 9, 34, 30, 15) + BARS(2) },
    { id: 'take-3', g: 'take', en: 'Take 3 Capsules', zh: '每次 3 粒', k: 'three',
      fig: NUM('3'), abs: rc(4, 9, 40, 30, 15) + BARS(3) },

    // ---------- 时间与频次 ----------
    { id: 'morning', g: 'time', en: 'Take in the Morning', zh: '早晨服用', k: 'sunrise 日出 am breakfast',
      fig: p('M12 31A12 12 0 0 1 36 31') + l(4, 31, 44, 31) + l(24, 8, 24, 13) + l(9.5, 14.5, 13, 18) + l(38.5, 14.5, 35, 18) + l(4.5, 25, 8.5, 26) + l(43.5, 25, 39.5, 26) + l(14, 38, 34, 38),
      abs: p('M11 30A13 13 0 0 1 37 30') + l(5, 30, 43, 30) + arrow(24, 16, 24, 6, 5) },
    { id: 'daytime', g: 'time', en: 'Take During the Day', zh: '白天服用', k: 'sun noon 中午',
      fig: R('vitality', 'fig'), abs: R('glow', 'abs') },
    { id: 'evening', g: 'time', en: 'Take in the Evening', zh: '晚间服用', k: 'night 夜 pm moon',
      fig: p('M26 8.5A16 16 0 1 0 37.5 31.5A13 13 0 0 1 26 8.5Z') + spark(36.5, 14, 5),
      abs: R('halal', 'abs') },
    { id: 'before-bed', g: 'time', en: 'Take Before Bed', zh: '睡前服用', k: 'bedtime 睡觉 bed 床',
      fig: l(5, 11, 5, 39) + p('M5 30H43V39') + p('M43 30V26A5.5 5.5 0 0 0 37.5 20.5H19V30') + c(11.5, 23.5, 3.6),
      abs: l(6, 10, 6, 38) + p('M6 30H42V38') + dot(15, 21, 3.6) },
    { id: 'before-workout', g: 'time', en: 'Take Before Workout', zh: '运动前服用', k: 'pre workout 训练前',
      fig: DUMBBELL + c(35, 11, 7.5) + p('M35 7V11L38 13'),
      abs: l(10, 30, 38, 30) + l(10, 20, 10, 40) + l(38, 20, 38, 40) + p('M30 6L20 12L30 18') },
    { id: 'after-workout', g: 'time', en: 'Take After Workout', zh: '运动后服用', k: 'post workout 训练后 recovery',
      fig: DUMBBELL + S.check(34, 11, 0.75),
      abs: l(10, 30, 38, 30) + l(10, 20, 10, 40) + l(38, 20, 38, 40) + p('M18 6L28 12L18 18') },
    { id: 'once-daily', g: 'time', en: 'Once Daily', zh: '每日一次', k: 'one a day 1',
      fig: CAL('1'), abs: c(24, 24, 17) + l(24, 14, 24, 34) },
    { id: 'twice-daily', g: 'time', en: 'Twice Daily', zh: '每日两次', k: '2 times morning night',
      fig: CAL('2'), abs: c(24, 24, 17) + l(19, 14, 19, 34) + l(29, 14, 29, 34) },
    { id: 'three-times-daily', g: 'time', en: '3 Times Daily', zh: '每日三次', k: '3',
      fig: CAL('3'), abs: c(24, 24, 18) + l(15.5, 16, 15.5, 32) + l(24, 13, 24, 35) + l(32.5, 16, 32.5, 32) },
    { id: 'day-supply', g: 'time', en: '30-Day Supply', zh: '30 天用量', k: 'servings 份 60 90 month',
      fig: CAL('30'), abs: rc(8, 9, 32, 31) + l(8, 21, 40, 21) },
    { id: 'consistent-use', g: 'time', en: 'Use Daily for Best Results', zh: '坚持每日服用', k: 'consistency 持续 routine',
      fig: S.calendar + S.check(16, 27, 0.5) + S.check(32, 27, 0.5) + S.check(16, 35, 0.5) + S.check(32, 35, 0.5),
      abs: rc(7, 7, 13, 13) + rc(28, 7, 13, 13) + rc(7, 28, 13, 13) + rc(28, 28, 13, 13) },

    // ---------- 储存与注意 ----------
    { id: 'cool-dry-place', g: 'store', en: 'Store in a Cool, Dry Place', zh: '阴凉干燥处保存', k: 'thermometer 温度 storage',
      fig: p('M20 28V9A4 4 0 0 1 28 9V28A8 8 0 1 1 20 28Z') + l(24, 15, 24, 33) + dot(24, 34.5, 3) + l(33, 11, 37, 11) + l(33, 17, 37, 17) + l(33, 23, 37, 23),
      abs: l(24, 6, 24, 28) + c(24, 35, 7) },
    { id: 'refrigerate', g: 'store', en: 'Refrigerate After Opening', zh: '开封后冷藏', k: 'fridge 冰箱 cold',
      fig: rc(11, 4.5, 26, 39, 3.5) + l(11, 18, 37, 18) + l(16, 9.5, 16, 13.5) + l(16, 23, 16, 30),
      abs: R('cold-pressed', 'abs') },
    { id: 'avoid-sunlight', g: 'store', en: 'Keep Away from Sunlight', zh: '避免阳光直射', k: 'light 光 heat', no: 1,
      fig: R('vitality', 'fig'), abs: R('glow', 'abs') },
    { id: 'keep-from-children', g: 'store', en: 'Keep Out of Reach of Children', zh: '请置于儿童接触不到处', k: 'kids child', no: 1,
      fig: R('kids', 'fig'), abs: R('kids', 'abs') },
    { id: 'do-not-exceed', g: 'store', en: 'Do Not Exceed Recommended Dose', zh: '请勿超量服用', k: 'warning 警告 dosage',
      fig: p('M24 6L43 39.5H5Z') + l(24, 18, 24, 28.5) + dot(24, 33.5, 1.9),
      abs: R('allergen-free', 'abs') },
    { id: 'consult-doctor', g: 'store', en: 'Consult Your Physician', zh: '服用前请咨询医生', k: 'doctor pregnant 孕 nursing medication',
      fig: R('doctor-formulated', 'fig'), abs: R('doctor-formulated', 'abs') },
    { id: 'shake-before-use', g: 'store', en: 'Shake Before Use', zh: '使用前摇匀', k: 'liquid bottle',
      fig: p('M20 7H28V13L32 18V40A2.5 2.5 0 0 1 29.5 42.5H18.5A2.5 2.5 0 0 1 16 40V18L20 13Z') + l(16, 26, 32, 26) + p('M9 16C6 22 6 30 9 36') + p('M39 16C42 22 42 30 39 36'),
      abs: rc(17, 8, 14, 32) + p('M9 14C6 21 6 27 9 34') + p('M39 14C42 21 42 27 39 34') },
    { id: 'close-lid', g: 'store', en: 'Keep Lid Tightly Closed', zh: '用后拧紧瓶盖', k: 'cap seal 密封',
      fig: rc(12, 24, 24, 19, 4) + rc(14.5, 16, 19, 8, 2) + p('M13 9A11.5 6 0 0 1 35 9') + p('M31 4.5L35.5 9.5L29 10.5'),
      abs: rc(11, 20, 26, 22) + p('M11 12A13 8 0 0 1 37 12') + dot(37, 12, 3) },
    { id: 'adults-only', g: 'store', en: 'For Adults Only', zh: '仅限成人', k: '18+',
      fig: c(24, 24, 18) + txt('18+', 24, 24, 13),
      abs: c(24, 24, 17) + l(24, 15, 24, 33) + l(15, 24, 33, 24) },

    // ---------- 步骤序号 ----------
    { id: 'step-1', g: 'step', en: 'Step One', zh: '第一步', k: '1',
      fig: txt('1', 24, 24, 28), abs: BARS(1) },
    { id: 'step-2', g: 'step', en: 'Step Two', zh: '第二步', k: '2',
      fig: txt('2', 24, 24, 28), abs: BARS(2) },
    { id: 'step-3', g: 'step', en: 'Step Three', zh: '第三步', k: '3',
      fig: txt('3', 24, 24, 28), abs: BARS(3) },
    { id: 'step-4', g: 'step', en: 'Step Four', zh: '第四步', k: '4',
      fig: txt('4', 24, 24, 28), abs: BARS(4) },
  ]);
})();
