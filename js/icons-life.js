// 人群场景类 icon：人群、运动、日常场景、季节与环境。画主图 / A+ 里“适合谁、什么时候用”的场景。
(function () {
  const ICN = window.ICN;
  const { c, dot, p, l, el, rc, rot, leaf, heart, star, rays, arrow, arc, txt } = ICN.g;
  const n = (v) => +(+v).toFixed(2);
  const around = ICN.shapes.around;
  const ELF = (x, y, rx, ry, deg) => el(x, y, rx, ry, deg).replace('<ellipse', '<ellipse data-f');
  // 人形：WOMAN 裙装、MAN 方肩；(x,y) 是头的中心，k 缩放
  const WOMAN = (x, y, k) => c(x, y, n(4.5 * k)) +
    p('M' + n(x - 5 * k) + ' ' + n(y + 7 * k) + 'H' + n(x + 5 * k) + 'L' + n(x + 9.5 * k) + ' ' + n(y + 23 * k) + 'H' + n(x - 9.5 * k) + 'Z') +
    l(x - 4 * k, y + 23 * k, x - 4 * k, y + 32 * k) + l(x + 4 * k, y + 23 * k, x + 4 * k, y + 32 * k);
  const MAN = (x, y, k) => c(x, y, n(4.5 * k)) + rc(n(x - 7 * k), n(y + 7 * k), n(14 * k), n(15 * k), n(3 * k)) +
    l(x - 3.5 * k, y + 22 * k, x - 3.5 * k, y + 32 * k) + l(x + 3.5 * k, y + 22 * k, x + 3.5 * k, y + 32 * k);
  // 抽象人形：圆点头 + 肩膀弧
  const PA = (x, y, k) => dot(x, y, n(4 * k)) +
    p('M' + n(x - 8 * k) + ' ' + n(y + 19 * k) + 'V' + n(y + 15 * k) + 'A' + n(8 * k) + ' ' + n(8 * k) + ' 0 0 1 ' + n(x + 8 * k) + ' ' + n(y + 15 * k) + 'V' + n(y + 19 * k));
  const CRESCENT = (x, y, r) => p('M' + n(x) + ' ' + n(y - r) + 'A' + r + ' ' + r + ' 0 1 0 ' + n(x + r * 0.85) + ' ' + n(y + r * 0.55) +
    'A' + n(r * 0.8) + ' ' + n(r * 0.8) + ' 0 0 1 ' + n(x) + ' ' + n(y - r) + 'Z');

  ICN.GROUPS.life = [
    { id: 'people', name: '人群' },
    { id: 'sport', name: '运动' },
    { id: 'daily', name: '日常场景' },
    { id: 'season', name: '季节与环境' },
  ];

  ICN.addIcons('life', [
    // ---------- 人群 ----------
    { id: 'for-women', g: 'people', en: 'For Women', zh: '女性适用', k: 'woman women female 女性',
      fig: WOMAN(24, 9, 1),
      abs: c(24, 17, 9) + l(24, 26, 24, 42) + l(18, 35, 30, 35) },
    { id: 'for-men', g: 'people', en: 'For Men', zh: '男性适用', k: 'man men male 男性',
      fig: MAN(24, 9, 1),
      abs: c(20, 28, 10) + l(27, 21, 38, 10) + p('M30 10H38V18') },
    { id: 'for-couples', g: 'people', en: 'For Couples', zh: '情侣 / 夫妻', k: 'couple 夫妻 情侣 his and hers',
      fig: WOMAN(15, 10, 0.85) + MAN(33, 10, 0.85),
      abs: PA(15, 13, 1) + PA(33, 13, 1) },
    { id: 'whole-family', g: 'people', en: 'Whole Family', zh: '全家适用', k: 'family 家庭 全家',
      fig: MAN(12, 9, 0.8) + WOMAN(35, 9, 0.8) + c(24, 24, 3.2) + l(24, 28, 24, 35) + p('M24 35L21 42M24 35L27 42M20 30.5H28'),
      abs: PA(12, 11, 1) + PA(36, 11, 1) + PA(24, 24, 0.7) },
    { id: 'for-babies', g: 'people', en: 'For Babies', zh: '婴幼儿', k: 'baby infant toddler 婴儿 宝宝',
      fig: c(24, 25, 14) + p('M24 11C24 7 28 6 29.5 9') + p('M17 23Q19 25 21 23') + p('M27 23Q29 25 31 23') + c(24, 32, 3) + l(19.5, 32, 28.5, 32),
      abs: c(24, 26, 13) + p('M24 13Q24 7 29 8') + dot(24, 31, 3) },
    { id: 'for-teens', g: 'people', en: 'For Teens', zh: '青少年', k: 'teen teenager 青少年 student',
      fig: c(24, 14, 6) + arc(24, 14, 9.5, 180, 360) + rc(12.5, 12, 4, 8, 2) + rc(31.5, 12, 4, 8, 2) + p('M10 42V37A8 8 0 0 1 18 29H30A8 8 0 0 1 38 37V42'),
      abs: dot(24, 15, 5) + arc(24, 15, 10, 180, 360) + p('M10 42A14 14 0 0 1 38 42') },
    { id: 'pregnancy', g: 'people', en: 'Pregnancy', zh: '孕妈', k: 'pregnant 孕妇 maternity 孕期',
      fig: c(23, 8, 4.2) + p('M21 14C19 22 19 31 20 42') + p('M25 14C27 18 25.5 21 24 22.5C32 23 35.5 31 28 35.5V42'),
      abs: dot(22, 9, 4) + l(20, 16, 20, 42) + arc(21, 29, 9.5, -80, 80) },
    { id: 'adults-50-plus', g: 'people', en: 'Adults 50+', zh: '50 岁以上', k: '50+ seniors 中老年 mature',
      fig: c(24, 11, 6) + p('M12 29A12 12 0 0 1 36 29') + txt('50+', 24, 37.5, 9),
      abs: rc(7, 7, 34, 34, 10) + txt('50+', 24, 24, 13) },
    { id: 'office-workers', g: 'people', en: 'Busy Professionals', zh: '上班族', k: 'office worker desk 白领 办公',
      fig: c(13, 10, 4.5) + p('M13 16V30H21V41') + p('M13 21L24 25') + p('M19 26H42M38 26V41') + p('M26 26L29 16H39L37 26'),
      abs: rc(11, 10, 26, 18, 2) + p('M7 33H41L38 38H10Z') },
    { id: 'students', g: 'people', en: 'Students', zh: '学生', k: 'student study 学生 graduation 学习',
      fig: p('M6 18L24 11L42 18L24 25Z') + p('M14 21.5V31C14 34 19 36 24 36S34 34 34 31V21.5') + l(38, 19.5, 38, 30) + dot(38, 31.5, 1.8),
      abs: p('M7 21L24 14L41 21L24 28Z') + l(35, 24, 35, 36) },
    { id: 'athletes', g: 'people', en: 'For Athletes', zh: '运动员', k: 'athlete 运动员 medal 奖牌 sport',
      fig: c(24, 31, 10) + star(24, 31, 5, 2.2, 5) + p('M18 23L13 6H20L24 17L28 6H35L30 23'),
      abs: c(24, 31, 10) + p('M18 23L13 6M30 23L35 6') + dot(24, 31, 3) },
    { id: 'for-dogs', g: 'people', en: 'For Dogs', zh: '狗狗适用', k: 'dog 狗 pet 宠物 canine',
      fig: p('M16 14H32C36 14 38 18 38 22V30C38 37 32 41 24 41S10 37 10 30V22C10 18 12 14 16 14Z') +
        p('M14 15C8 15 6 22 8 31C11 29 13 25 14 21') + p('M34 15C40 15 42 22 40 31C37 29 35 25 34 21') +
        dot(19, 24, 1.6) + dot(29, 24, 1.6) + dot(24, 31, 2.4) + p('M21 36Q24 38 27 36'),
      abs: dot(24, 32, 6.5) + dot(13, 22, 3.2) + dot(20, 14, 3.2) + dot(28, 14, 3.2) + dot(35, 22, 3.2) },
    { id: 'for-cats', g: 'people', en: 'For Cats', zh: '猫咪适用', k: 'cat 猫 pet 宠物 feline',
      fig: p('M11 30V15L9 6L18 11H30L39 6L37 15V30C37 37 31 41 24 41S11 37 11 30Z') + dot(18, 25, 1.8) + dot(30, 25, 1.8) + p('M22 30H26L24 32.5Z') +
        l(6, 31, 15, 32) + l(6, 35, 15, 34.5) + l(33, 32, 42, 31) + l(33, 34.5, 42, 35),
      abs: p('M10 38V10L18 17H30L38 10V38Z') + dot(18, 27, 2.5) + dot(30, 27, 2.5) },
    { id: 'caregivers', g: 'people', en: 'Caregivers', zh: '照护者', k: 'care caregiver 照护 love hand 爱心',
      fig: heart(24, 17, 0.6) + p('M6 31H13C16 31 18 33 21 33H29A2 2 0 0 1 29 37H20') + p('M6 40H14L24 42L41 35A2.5 2.5 0 0 0 38 31L29 34'),
      abs: heart(24, 16, 0.55) + p('M8 33Q24 45 40 33') },

    // ---------- 运动 ----------
    { id: 'running', g: 'sport', en: 'Running', zh: '跑步', k: 'run running 跑步 cardio 有氧',
      fig: c(29, 8, 4) + l(27, 13, 22, 26) + p('M26 16L33 21L37 18M26 16L19 19L15 15') + p('M22 26L30 32L28 41M22 26L16 34L8 33'),
      abs: dot(33, 12, 5) + l(8, 20, 24, 20) + l(13, 28, 29, 28) + l(8, 36, 24, 36) },
    { id: 'cycling', g: 'sport', en: 'Cycling', zh: '骑行', k: 'bike cycling 骑车 自行车',
      fig: c(12, 32, 8) + c(36, 32, 8) + p('M12 32L19 21H31L36 32M19 21L24 32H12M24 32L31 21') + l(16, 17, 22, 17) + l(19, 17, 19, 21) + p('M31 21L29 15H34'),
      abs: c(12, 31, 8) + c(36, 31, 8) + p('M12 31L22 17L36 31') },
    { id: 'swimming', g: 'sport', en: 'Swimming', zh: '游泳', k: 'swim 游泳 pool water',
      fig: c(34, 15, 4) + p('M8 23Q15 13 24 17L30 21') + p('M6 31Q10 27 14 31T22 31T30 31T38 31T42 30') + p('M6 38Q10 34 14 38T22 38T30 38T38 38T42 37'),
      abs: dot(33, 13, 4.5) + p('M6 24Q12 18 18 24T30 24T42 24M6 33Q12 27 18 33T30 33T42 33') },
    { id: 'yoga', g: 'sport', en: 'Yoga', zh: '瑜伽', k: 'yoga 瑜伽 tree pose flexibility',
      fig: c(24, 7.5, 3.6) + l(24, 12, 24, 28) + p('M24 16L16 9M24 16L32 9') + l(24, 28, 24, 42) + p('M24 28L32 32L24 35.5'),
      abs: dot(24, 8, 4) + p('M14 15L24 22L34 15') + l(24, 22, 24, 42) + p('M24 31L32 27') },
    { id: 'weightlifting', g: 'sport', en: 'Weightlifting', zh: '举重', k: 'barbell 杠铃 lifting gym 健身',
      fig: l(6, 9, 42, 9) + rc(7, 4, 4, 10, 1) + rc(37, 4, 4, 10, 1) + c(24, 15, 3.8) + l(24, 19, 24, 31) + p('M24 22L15 9M24 22L33 9') + p('M24 31L18 42M24 31L30 42'),
      abs: l(6, 24, 42, 24) + rc(9, 15, 5, 18, 1.5) + rc(34, 15, 5, 18, 1.5) + rc(15, 18, 4, 12, 1.5) + rc(29, 18, 4, 12, 1.5) },
    { id: 'hiking', g: 'sport', en: 'Hiking', zh: '徒步', k: 'hike 徒步 outdoor trail 登山',
      fig: c(22, 8, 4) + l(22, 13, 20, 26) + rc(12, 13, 6, 11, 2) + p('M20 26L26 33L25 42M20 26L15 34L14 42') + p('M21.5 17L29 22') + l(30, 15, 33, 42),
      abs: p('M6 38L19 16L27 28L33 20L42 38Z') + dot(19, 9, 3) },
    { id: 'walking', g: 'sport', en: 'Walking', zh: '散步', k: 'walk 步行 daily steps 走路',
      fig: c(24, 8, 4) + l(24, 13, 23, 27) + p('M23 27L29 34L29 42M23 27L18 35L15 41') + p('M24 17L30 24M24 17L18 23'),
      abs: ELF(17, 31, 4, 7, -10) + ELF(31, 16, 4, 7, 10) },
    { id: 'stretching', g: 'sport', en: 'Stretching', zh: '拉伸', k: 'stretch 拉伸 flexibility 柔韧',
      fig: c(21, 9, 4) + p('M22 14Q28 22 24 30') + p('M23 17Q16 9 10 12') + p('M25 20L31 25') + p('M24 30L18 42M24 30L30 42'),
      abs: dot(20, 9, 4) + p('M22 15Q29 23 24 31') + p('M22 18Q15 11 9 14') + l(18, 42, 24, 31) + l(30, 42, 24, 31) },
    { id: 'boxing', g: 'sport', en: 'Boxing', zh: '拳击', k: 'boxing glove 拳击 手套 hiit',
      fig: p('M14 20C14 11 20 7 28 8C35 9 38 14 38 21V27C38 31 35 33 31 33H18C15.5 33 14 31 14 29Z') + rc(16, 33, 20, 8, 2) +
        p('M14 22C10 22 9 27 13 29'),
      abs: rc(12, 8, 24, 25, 9) + rc(15, 34, 18, 7, 1.5) },
    { id: 'soccer', g: 'sport', en: 'Soccer', zh: '足球', k: 'soccer football 足球 team sports',
      fig: c(24, 24, 17) + ICN.g.poly(24, 24, 6, 5) + around(5, (a, r) => {
        const t = r - Math.PI / 2;
        return l(n(24 + 6 * Math.cos(t)), n(24 + 6 * Math.sin(t)), n(24 + 17 * Math.cos(t)), n(24 + 17 * Math.sin(t)));
      }),
      abs: c(24, 24, 16) + ICN.g.poly(24, 24, 6.5, 5) },
    { id: 'basketball', g: 'sport', en: 'Basketball', zh: '篮球', k: 'basketball 篮球 ball',
      fig: c(24, 24, 17) + l(7, 24, 41, 24) + l(24, 7, 24, 41) + p('M12 12Q20 24 12 36') + p('M36 12Q28 24 36 36'),
      abs: c(24, 24, 16) + l(8, 24, 40, 24) + p('M14 11Q22 24 14 37') },
    { id: 'jump-rope', g: 'sport', en: 'Jump Rope', zh: '跳绳', k: 'jump rope 跳绳 cardio',
      fig: c(24, 8, 4) + l(24, 13, 24, 27) + p('M24 17L16 23M24 17L32 23') + p('M24 27L19 35M24 27L29 35') + p('M16 23C9 46 39 46 32 23'),
      abs: arc(24, 26, 15, 180, 360) + l(9, 26, 9, 35) + l(39, 26, 39, 35) + dot(24, 34, 4.5) },
    { id: 'golf', g: 'sport', en: 'Golf', zh: '高尔夫', k: 'golf 高尔夫 flag',
      fig: l(20, 7, 20, 37) + p('M20 7L33 12L20 17') + el(24, 38, 14, 3.2) + c(33, 31, 2.6),
      abs: p('M14 6L27 36H33') + dot(37.5, 36, 3) },
    { id: 'tennis', g: 'sport', en: 'Tennis', zh: '网球', k: 'tennis racket 网球 球拍 pickleball',
      fig: rot(-35, el(20, 18, 10, 12) + l(15, 10, 15, 26) + l(20, 7, 20, 29) + l(25, 10, 25, 26) + l(11, 14, 29, 14) + l(10, 19, 30, 19) + l(12, 24, 28, 24), 20, 18) +
        l(27, 27.5, 37, 40) + c(37, 10, 4),
      abs: el(20, 18, 10, 12, -35) + l(27, 27.5, 37, 40) + dot(37, 10, 3.5) },

    // ---------- 日常场景 ----------
    { id: 'screen-time', g: 'daily', en: 'Screen Time', zh: '长时间看屏幕', k: 'phone 手机 screen 屏幕 blue light',
      fig: rc(13, 5, 20, 38, 4) + l(20, 9, 26, 9) + c(23, 38, 1.4) + l(36, 14, 41, 12) + l(36, 21, 42, 21) + l(36, 28, 41, 30),
      abs: rc(14, 6, 20, 36, 4) + l(19, 35, 29, 35) },
    { id: 'gaming', g: 'daily', en: 'Gaming', zh: '电竞游戏', k: 'gamer gaming 游戏 电竞 controller',
      fig: p('M15 14H33C38 14 41 20 42 28C43 34 38 37 35 33L31 28H17L13 33C10 37 5 34 6 28C7 20 10 14 15 14Z') + l(14, 18, 14, 25) + l(10.5, 21.5, 17.5, 21.5) +
        c(34, 19, 1.6) + c(30.5, 22.5, 1.6),
      abs: rc(6, 14, 36, 18, 9) + dot(15, 23, 2.6) + dot(33, 23, 2.6) },
    { id: 'reading', g: 'daily', en: 'Reading & Study', zh: '阅读学习', k: 'book 书 read 阅读 study',
      fig: p('M24 12C19 9 12 8 6 9V37C12 36 19 37 24 40C29 37 36 36 42 37V9C36 8 29 9 24 12Z') + l(24, 12, 24, 40),
      abs: p('M6 12L24 18L42 12V36L24 42L6 36Z') + l(24, 18, 24, 42) },
    { id: 'commuting', g: 'daily', en: 'Commuting', zh: '通勤', k: 'car 汽车 drive commute 开车',
      fig: p('M10 24L14 13H34L38 24') + rc(7, 24, 34, 11, 3) + c(14, 29.5, 2) + c(34, 29.5, 2) + rc(10, 35, 6, 5, 1) + rc(32, 35, 6, 5, 1),
      abs: p('M8 31L13 17H35L40 31Z') + dot(15, 37, 3) + dot(33, 37, 3) },
    { id: 'air-travel', g: 'daily', en: 'Air Travel', zh: '出行旅行', k: 'plane 飞机 travel 旅行 flight',
      fig: p('M24 5C26 5 27 8 27 11V19L41 27V31L27 27V36L32 40V42L24 40L16 42V40L21 36V27L7 31V27L21 19V11C21 8 22 5 24 5Z'),
      abs: p('M6 26L42 10L32 40L24 28Z') + l(24, 28, 42, 10) },
    { id: 'bedtime', g: 'daily', en: 'Bedtime', zh: '睡前', k: 'bed 床 night 夜晚 sleep routine',
      fig: p('M6 38V13M6 30H42V38M42 30V24C42 21 40 19 37 19H20V30') + rc(9, 21, 8, 6, 3) + txt('z', 31, 10, 7) + txt('z', 37, 5.5, 5),
      abs: l(6, 14, 6, 38) + l(6, 30, 42, 30) + l(42, 30, 42, 38) + rc(10, 21, 8, 6, 3) + l(21, 24, 38, 24) },
    { id: 'meditation', g: 'daily', en: 'Meditation', zh: '冥想', k: 'meditate 冥想 mindfulness 正念 lotus',
      fig: c(24, 9, 4.5) + l(24, 14, 24, 26) + p('M24 17L15 24L13 31M24 17L33 24L35 31') + p('M8 34C14 29 34 29 40 34C34 38 14 38 8 34Z'),
      abs: p('M24 12C29 18 29 28 24 34C19 28 19 18 24 12Z') + p('M24 34C17 34 10 30 8 22C16 22 21 27 24 34Z') + p('M24 34C31 34 38 30 40 22C32 22 27 27 24 34Z') },
    { id: 'cooking', g: 'daily', en: 'Home Cooking', zh: '做饭', k: 'cook 做饭 kitchen 厨房 pot',
      fig: p('M9 20H39V34A6 6 0 0 1 33 40H15A6 6 0 0 1 9 34Z') + l(7, 20, 41, 20) + l(6, 25, 9, 25) + l(39, 25, 42, 25) +
        p('M18 15Q16 12 18 9T18 4M24 15Q22 12 24 9T24 4M30 15Q28 12 30 9T30 4'),
      abs: p('M10 22H38V32A8 8 0 0 1 30 40H18A8 8 0 0 1 10 32Z') + dot(18, 12, 2.4) + dot(24, 9, 2.4) + dot(30, 12, 2.4) },
    { id: 'outdoors', g: 'daily', en: 'Outdoor Life', zh: '户外活动', k: 'outdoor 户外 sun 阳光 nature',
      fig: c(15, 14, 5) + rays(15, 14, 8, 11, 8) + p('M6 40Q16 28 28 34T42 30V40Z') + l(33, 32, 33, 24) + c(33, 20, 4.5),
      abs: arc(24, 34, 9, 180, 360) + l(6, 34, 42, 34) + [210, 240, 270, 300, 330].map((d) => { const r = (d * Math.PI) / 180; return l(n(24 + 13 * Math.cos(r)), n(34 + 13 * Math.sin(r)), n(24 + 18 * Math.cos(r)), n(34 + 18 * Math.sin(r))); }).join('') },
    { id: 'night-shift', g: 'daily', en: 'Night Shift', zh: '夜班熬夜', k: 'night shift 夜班 熬夜 late night',
      fig: rc(8, 16, 18, 26, 1) + rc(12, 20, 4, 4) + rc(18, 20, 4, 4) + rc(12, 28, 4, 4) + rc(18, 28, 4, 4) + l(17, 36, 17, 42) + CRESCENT(33, 13, 8),
      abs: rc(8, 18, 16, 24) + CRESCENT(33, 14, 8) },
    { id: 'gardening', g: 'daily', en: 'Gardening', zh: '园艺', k: 'garden 园艺 plant 种植 watering',
      fig: p('M7 22H23V36A2 2 0 0 1 21 38H9A2 2 0 0 1 7 36Z') + p('M23 27L31 19L33 21') + p('M10 22Q15 14 20 22') + dot(34, 25, 1.2) + dot(36, 29, 1.2) +
        l(36, 42, 36, 33) + leaf(36, 35, 30, 30, 0.45) + leaf(36, 33, 42, 27, 0.45) + l(28, 42, 42, 42),
      abs: leaf(24, 40, 12, 22, 0.45) + leaf(24, 34, 36, 18, 0.45) + l(24, 40, 24, 30) + l(14, 42, 34, 42) },
    { id: 'self-care', g: 'daily', en: 'Self-Care', zh: '自我关爱', k: 'bath 泡澡 self care 放松 spa',
      fig: p('M6 24H42V30A8 8 0 0 1 34 38H14A8 8 0 0 1 6 30Z') + l(12, 38, 10, 42) + l(36, 38, 38, 42) + p('M10 24V12A4 4 0 0 1 18 12') + c(24, 18, 3) + c(31, 14, 2.2) + c(34, 20, 2.6),
      abs: p('M7 26H41V30A8 8 0 0 1 33 38H15A8 8 0 0 1 7 30Z') + dot(20, 17, 3) + dot(27, 12, 2.2) + dot(31, 19, 2.6) },
    { id: 'social-life', g: 'daily', en: 'Social Life', zh: '社交聚会', k: 'social 社交 friends 朋友 chat',
      fig: rc(6, 8, 22, 15, 4) + p('M11 23L10 28L16 23') + rc(20, 20, 22, 15, 4) + p('M37 35L38 40L32 35') + l(11, 15.5, 23, 15.5) + l(25, 27.5, 37, 27.5),
      abs: rc(6, 9, 22, 14, 7) + rc(20, 25, 22, 14, 7) },
    { id: 'busy-schedule', g: 'daily', en: 'Busy Schedule', zh: '忙碌日程', k: 'busy 忙碌 schedule 日程 calendar time',
      fig: p('M23 36H9A3 3 0 0 1 6 33V13A3 3 0 0 1 9 10H27A3 3 0 0 1 30 13V23') + l(6, 18, 30, 18) + l(13, 7, 13, 13) + l(23, 7, 23, 13) +
        c(33, 33, 9) + p('M33 28V33L36.5 35'),
      abs: rc(7, 9, 20, 20, 3) + c(32, 32, 9) + dot(32, 32, 2.4) },

    // ---------- 季节与环境 ----------
    { id: 'spring', g: 'season', en: 'Spring', zh: '春季', k: 'spring 春天 blossom 花',
      fig: around(5, (a) => rot(a, el(24, 15, 5.5, 8.5))) + dot(24, 24, 3),
      abs: p('M14 13L19 19L24 11L29 19L34 13V23A10 10 0 0 1 14 23Z') + l(24, 33, 24, 42) },
    { id: 'summer', g: 'season', en: 'Summer', zh: '夏季', k: 'summer 夏天 sun 太阳 heat',
      fig: c(24, 24, 8) + rays(24, 24, 12, 17, 12),
      abs: dot(24, 24, 7) + rays(24, 24, 12, 18, 8) },
    { id: 'autumn', g: 'season', en: 'Autumn', zh: '秋季', k: 'fall autumn 秋天 maple leaf 枫叶',
      fig: p('M24 6L27 14L33 11L32 19L40 18L35 25L39 29L30 30L31 36L24 33L17 36L18 30L9 29L13 25L8 18L16 19L15 11L21 14Z') + l(24, 33, 24, 43),
      abs: star(24, 22, 16, 8, 5) + l(24, 30, 24, 42) },
    { id: 'winter', g: 'season', en: 'Winter', zh: '冬季', k: 'winter 冬天 snow 雪 cold',
      fig: rays(24, 24, 0, 18, 6) + around(6, (a) => rot(a, p('M20 11L24 15L28 11'))),
      abs: rays(24, 24, 4, 17, 6) + around(6, (a, r) => dot(n(24 + 17 * Math.cos(r - Math.PI / 2)), n(24 + 17 * Math.sin(r - Math.PI / 2)), 2.4)) },
    { id: 'cold-weather', g: 'season', en: 'Cold Weather', zh: '天冷', k: 'cold 寒冷 temperature 温度 thermometer',
      fig: p('M15 28V9A4 4 0 0 1 23 9V28A7 7 0 1 1 15 28Z') + dot(19, 33, 3.4) + l(19, 30, 19, 16) + rays(34, 14, 0, 7, 6),
      abs: p('M16 29V10A4 4 0 0 1 24 10V29A7 7 0 1 1 16 29Z') + dot(20, 34, 3.4) + dot(35, 14, 3) },
    { id: 'allergy-season', g: 'season', en: 'Allergy Season', zh: '花粉季', k: 'pollen 花粉 allergy 过敏 seasonal',
      fig: around(5, (a) => rot(a, el(17, 25.5, 2.6, 4.5), 17, 31)) + c(17, 31, 2) + l(17, 36, 17, 43) +
        dot(29, 22, 1.5) + dot(34, 14, 1.5) + dot(39, 23, 1.5) + dot(30, 8, 1.5) + dot(40, 6, 1.2) + dot(36, 31, 1.2),
      abs: dot(15, 32, 5.5) + dot(28, 21, 2.2) + dot(35, 12, 2.2) + dot(39, 25, 2.2) + dot(28, 7, 1.8) },
    { id: 'jet-lag', g: 'season', en: 'Jet Lag', zh: '倒时差', k: 'jet lag 时差 time zone travel',
      fig: c(19, 27, 13) + p('M19 19V27L25 30') + p('M31 14L42 6L38 17L35 14Z'),
      abs: arc(24, 24, 16, -60, 240) + p('M24 15V24H31') + dot(32, 10, 2.6) },
    { id: 'high-altitude', g: 'season', en: 'High Altitude', zh: '高海拔', k: 'altitude 高原 mountain 山 oxygen',
      fig: p('M6 40L18 18L26 30L31 23L42 40Z') + arrow(35, 18, 35, 6, 4.5),
      abs: p('M6 40L20 14L34 40') + p('M27 28L32 21L42 40') },
  ]);
})();
