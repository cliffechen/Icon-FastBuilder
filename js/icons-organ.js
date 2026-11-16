// 人体器官类 icon：一个器官一张图，标签写成 “xx Health”。能复用功能类图形的直接引用（ICN.ref）。
(function () {
  const ICN = window.ICN;
  const { c, dot, p, l, el, rc, rot, leaf, drop, heart, shield, poly, hex, star, spark, rays, arrow, arc, txt } = ICN.g;
  const R = ICN.ref;

  ICN.GROUPS.organ = [
    { id: 'core', name: '内脏' },
    { id: 'move', name: '骨骼肌肉' },
    { id: 'head', name: '头面与感官' },
    { id: 'skin', name: '皮肤毛发' },
    { id: 'repro', name: '生殖泌尿' },
    { id: 'micro', name: '血液与细胞' },
  ];

  ICN.addIcons('organ', [
    // ---------- 内脏 ----------
    { id: 'organ-heart', g: 'core', en: 'Heart Health', zh: '心脏', k: 'cardiac anatomical',
      fig: p('M22 17C17 12 8.5 14.5 8.5 23C8.5 31.5 16.5 38.5 26 43.5C34 38.5 40 31 39 23C38.5 17.5 34 14.5 29 16') +
        p('M29 16V10.5A4.5 4.5 0 0 0 20 10.5V15') + l(22.5, 6.5, 22.5, 3) + l(27, 6.5, 27, 3) + p('M14.5 15V6.5') +
        p('M29 13C32.5 10.5 36.5 10 40.5 11.5') + p('M29 16C26 23 30.5 30 25.5 37'),
      abs: R('heart-health', 'abs') },
    { id: 'organ-lungs', g: 'core', en: 'Lung Health', zh: '肺', k: 'respiratory',
      fig: R('respiratory', 'fig'), abs: R('respiratory', 'abs') },
    { id: 'organ-liver', g: 'core', en: 'Liver Health', zh: '肝脏',
      fig: R('liver', 'fig'), abs: R('liver', 'abs') },
    { id: 'organ-kidney', g: 'core', en: 'Kidney Health', zh: '肾脏',
      fig: R('kidney', 'fig'), abs: R('kidney', 'abs') },
    { id: 'organ-stomach', g: 'core', en: 'Stomach Health', zh: '胃',
      fig: R('digestion', 'fig'), abs: R('digestion', 'abs') },
    { id: 'organ-intestine', g: 'core', en: 'Gut & Colon Health', zh: '肠道', k: 'intestine colon bowel',
      fig: p('M10 43V12A5 5 0 0 1 15 7H33A5 5 0 0 1 38 12V37') +
        p('M17 17H30A3.5 3.5 0 0 1 30 24H18A3.5 3.5 0 0 0 18 31H30A3.5 3.5 0 0 1 30 38H24V43'),
      abs: p('M8 10H34A6 6 0 0 1 34 22H14A6 6 0 0 0 14 34H40') },
    { id: 'organ-pancreas', g: 'core', en: 'Pancreas Health', zh: '胰腺', k: 'insulin',
      fig: p('M5 20C5 14 11 11.5 17 14C24 17 32 16 38 18.5C43 20.5 44 26 40 28.5C34 31.5 27 29 21 31.5C13 35 5 29 5 20Z') +
        p('M10 21C18 24 28 22.5 38 24'),
      abs: p('M6 18C16 10 32 26 42 18') + p('M6 30C16 22 32 38 42 30') },
    { id: 'organ-gallbladder', g: 'core', en: 'Gallbladder Health', zh: '胆囊', k: 'bile',
      fig: p('M21.5 15C15.5 21 12.5 28 13.5 34A10.5 8.5 0 0 0 34.5 34C35.5 28 32.5 21 26.5 15Z') + p('M21.5 15C21.5 10 24 7.5 29 5.5') + p('M26.5 15C26.5 12 29 10 33 9'),
      abs: drop(24, 5, 12) + dot(24, 28, 3.2) },
    { id: 'organ-spleen', g: 'core', en: 'Spleen Health', zh: '脾脏',
      fig: rot(25, el(24, 24, 10.5, 17) + p('M20.5 12C27 19 27 29 22 36')),
      abs: rot(25, el(24, 24, 11, 17)) },
    { id: 'organ-bladder', g: 'core', en: 'Bladder Health', zh: '膀胱',
      fig: R('bladder', 'fig'), abs: R('bladder', 'abs') },
    { id: 'organ-thyroid', g: 'core', en: 'Thyroid Health', zh: '甲状腺',
      fig: R('thyroid', 'fig'), abs: R('thyroid', 'abs') },
    { id: 'organ-adrenal', g: 'core', en: 'Adrenal Health', zh: '肾上腺', k: 'cortisol',
      fig: p('M27 19C35 19 39 24.5 39 31C39 38 35 43 28 43C21 43 18 38.5 21 34.5C23 32 23 29 21 26.5C18 23 21 19 27 19Z') + p('M17 15L27 5L37 15Q27 10 17 15Z'),
      abs: c(24, 31, 11) + p('M12 15L24 5L36 15') },

    // ---------- 骨骼肌肉 ----------
    { id: 'organ-bone', g: 'move', en: 'Bone Health', zh: '骨骼',
      fig: R('bone-health', 'fig'), abs: R('bone-health', 'abs') },
    { id: 'organ-joint', g: 'move', en: 'Joint Health', zh: '关节', k: 'knee',
      fig: R('joint-health', 'fig'), abs: R('joint-health', 'abs') },
    { id: 'organ-spine', g: 'move', en: 'Spine Health', zh: '脊柱', k: 'back 背 vertebra',
      fig: rc(16.5, 4.5, 13, 6, 2.5) + rc(18.5, 13, 13, 6, 2.5) + rc(19.5, 21.5, 13, 6, 2.5) + rc(18.5, 30, 13, 6, 2.5) + rc(16, 38.5, 13, 5.5, 2.5),
      abs: l(15, 8, 29, 8) + l(19, 18.7, 33, 18.7) + l(19, 29.3, 33, 29.3) + l(15, 40, 29, 40) },
    { id: 'organ-muscle', g: 'move', en: 'Muscle Health', zh: '肌肉', k: 'biceps',
      fig: R('muscle-function', 'fig'), abs: R('muscle-function', 'abs') },
    { id: 'organ-cartilage', g: 'move', en: 'Cartilage Health', zh: '软骨',
      fig: R('cartilage', 'fig'), abs: R('cartilage', 'abs') },

    // ---------- 头面与感官 ----------
    { id: 'organ-brain', g: 'head', en: 'Brain Health', zh: '大脑',
      fig: R('brain-health', 'fig'), abs: R('brain-health', 'abs') },
    { id: 'organ-eye', g: 'head', en: 'Eye Health', zh: '眼睛',
      fig: R('vision', 'fig'), abs: R('vision', 'abs') },
    { id: 'organ-ear', g: 'head', en: 'Ear Health', zh: '耳朵',
      fig: R('hearing', 'fig'), abs: R('hearing', 'abs') },
    { id: 'organ-nose', g: 'head', en: 'Nasal Health', zh: '鼻', k: 'sinus',
      fig: R('sinus', 'fig'), abs: R('sinus', 'abs') },
    { id: 'organ-tooth', g: 'head', en: 'Teeth Health', zh: '牙齿', k: 'dental',
      fig: R('oral-health', 'fig'), abs: R('oral-health', 'abs') },
    { id: 'organ-mouth', g: 'head', en: 'Oral Health', zh: '口腔', k: 'lips 唇 mouth',
      fig: p('M5 23C11 14.5 19.5 14 24 17.5C28.5 14 37 14.5 43 23C36 35.5 12 35.5 5 23Z') + p('M5 23C14 26 34 26 43 23'),
      abs: p('M5 24Q24 8 43 24Q24 40 5 24Z') + l(5, 24, 43, 24) },
    { id: 'organ-throat', g: 'head', en: 'Throat Health', zh: '咽喉', k: 'trachea 气管',
      fig: rc(18.5, 6, 11, 34, 5.5) + l(18.5, 14, 29.5, 14) + l(18.5, 21, 29.5, 21) + l(18.5, 28, 29.5, 28) +
        p('M12 5C12 16 8.5 22 8.5 43') + p('M36 5C36 16 39.5 22 39.5 43'),
      abs: l(15, 6, 15, 42) + l(33, 6, 33, 42) + l(15, 17, 33, 17) + l(15, 31, 33, 31) },

    // ---------- 皮肤毛发 ----------
    { id: 'organ-skin', g: 'skin', en: 'Skin Health', zh: '皮肤', k: 'dermis 真皮',
      fig: l(5, 12, 43, 12) + p('M5 21Q14.5 16 24 21T43 21') + l(5, 37, 43, 37) + p('M31 31C31 21 29 13 32 4.5') + c(31, 32, 2.6) + dot(13, 29.5, 1.5) + dot(21, 31.5, 1.5) + dot(40, 29, 1.5),
      abs: R('skin-health', 'abs') },
    { id: 'organ-hair', g: 'skin', en: 'Hair & Scalp Health', zh: '头发与毛囊', k: 'follicle',
      fig: l(5, 17, 18.5, 17) + l(29.5, 17, 43, 17) + p('M18.5 17C18.5 29 17 36 24 41C31 36 29.5 29 29.5 17') + l(24, 36, 24, 4) + dot(24, 36.5, 2.4),
      abs: R('hair-health', 'abs') },
    { id: 'organ-nail', g: 'skin', en: 'Nail Health', zh: '指甲',
      fig: R('nail-health', 'fig'), abs: R('nail-health', 'abs') },

    // ---------- 生殖泌尿 ----------
    { id: 'organ-uterus', g: 'repro', en: 'Uterine Health', zh: '子宫', k: 'ovary 卵巢 womb',
      fig: p('M16.5 12.5C20 16 28 16 31.5 12.5C34 21 29.5 30 27.5 34V43H20.5V34C18.5 30 14 21 16.5 12.5Z') +
        p('M16.5 12.5C13 8.5 8.5 9.5 7.5 13.5') + p('M31.5 12.5C35 8.5 39.5 9.5 40.5 13.5') + c(7, 17.5, 3.8) + c(41, 17.5, 3.8),
      abs: p('M8 8C8 20 16 24 24 24C32 24 40 20 40 8') + l(24, 24, 24, 42) },
    { id: 'organ-prostate', g: 'repro', en: 'Prostate Health', zh: '前列腺',
      fig: R('prostate', 'fig'), abs: R('prostate', 'abs') },
    { id: 'organ-urinary', g: 'repro', en: 'Urinary Tract Health', zh: '泌尿系统',
      fig: R('urinary-tract', 'fig'), abs: R('urinary-tract', 'abs') },

    // ---------- 血液与细胞 ----------
    { id: 'organ-vessel', g: 'micro', en: 'Blood Vessel Health', zh: '血管', k: 'artery vein 动脉',
      fig: p('M5 15C17 15 31 11 43 11') + p('M5 35C17 35 31 31 43 31') + el(15, 25, 5.2, 3.6, -8) + el(30, 22, 5.2, 3.6, -8) + dot(40, 21, 1.8),
      abs: l(5, 15, 43, 15) + l(5, 33, 43, 33) + dot(15, 24, 3.4) + dot(31, 24, 3.4) },
    { id: 'organ-blood', g: 'micro', en: 'Blood Health', zh: '血液', k: 'red blood cell',
      fig: R('blood-building', 'fig'), abs: R('blood-building', 'abs') },
    { id: 'organ-cell', g: 'micro', en: 'Cell Health', zh: '细胞',
      fig: p('M24 6C33 5 42 12 42 23C42 34 35 42 25 42C14 42 6 35 6 25C6 15 13 7 24 6Z') + c(27, 22, 6.5) + dot(27, 22, 2) + el(14.5, 29, 3.6, 2, 35) + dot(17, 15, 1.5) + dot(31, 35, 1.5),
      abs: c(24, 24, 17) + c(28, 21, 6) },
    { id: 'organ-mitochondria', g: 'micro', en: 'Mitochondrial Health', zh: '线粒体',
      fig: R('cellular-energy', 'fig'), abs: R('cellular-energy', 'abs') },
    { id: 'organ-dna', g: 'micro', en: 'DNA Health', zh: 'DNA',
      fig: R('dna', 'fig'), abs: R('dna', 'abs') },
    { id: 'organ-nerve', g: 'micro', en: 'Nerve Health', zh: '神经',
      fig: R('nerve-support', 'fig'), abs: R('nerve-support', 'abs') },
    { id: 'organ-immune-cell', g: 'micro', en: 'Immune Cell Health', zh: '免疫细胞', k: 'white blood cell 白细胞',
      fig: c(24, 24, 9.5) + rays(24, 24, 9.5, 15, 10) + [0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a) => rot(a, c(24, 7, 2))).join('') + dot(21, 22, 1.6) + dot(27, 26, 1.6),
      abs: c(24, 24, 8) + rays(24, 24, 13, 19, 6) },
    { id: 'organ-microbiome', g: 'micro', en: 'Gut Microbiome', zh: '肠道菌群', k: 'probiotic flora',
      fig: R('gut-health', 'fig'), abs: R('gut-health', 'abs') },
  ]);
})();
