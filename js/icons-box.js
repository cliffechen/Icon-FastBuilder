// 方框徽章类：不是 icon，是排版模板。竖向方框里叠放几行文字（可带分隔线、实心块反白、圆圈、图标）。
// box.shape: outline 描边 / solid 实心反白 / double 双线框；box.r: 圆角；blocks 从上往下排：
//   text  { slot, font, size, up(默认大写), ls(字距 em), lines(最多几行), lead(行距), mt(上间距) }
//   rule  { full: 贯穿到边框 / w: 短线宽度 }
//   icon  { d: 图形直径 }      circle { d, slot, font, size, lines }（圆里放文字，没文字就放图标）
//   fill  { rb: 下圆角, pt, pb, blocks }（实心块，里面的内容反白）
// def: 没填文字时用的示例文字；icon: 默认图标
(function () {
  const ICN = window.ICN;
  const BC = 'barlow-condensed-700', IB = 'inter-700', IR = 'inter-400', AN = 'archivo-narrow-700';

  ICN.GROUPS.box = [
    { id: 'text', name: '纯文字' },
    { id: 'icon', name: '带图标 / 圆圈' },
  ];

  ICN.addIcons('box', [
    { id: 'box-divider', g: 'text', en: 'Text Box + Divider', zh: '方框 + 分隔线',
      k: 'made in usa box divider 方框 分隔线', def: { main: 'Made in USA', small: 'Globally Sourced Ingredients' },
      box: { shape: 'outline', r: 7, pt: 5.5, pb: 5.5, blocks: [
        { t: 'text', slot: 'main', font: IB, size: 12.5, up: 1, lines: 2, lead: 0.2 },
        { t: 'rule', full: 1, mt: 4.2 },
        { t: 'text', slot: 'small', font: BC, size: 8.2, lines: 3, mt: 3.8 },
      ] } },
    { id: 'box-split', g: 'text', en: 'Split Box', zh: '上实心 + 下描边',
      k: 'iso lab verified split 上下 分段 反白', def: { main: 'ISO 17025', sub: 'Lab Verified' },
      box: { shape: 'outline', r: 7, pb: 5, blocks: [
        { t: 'fill', rb: 5, pt: 5.5, pb: 5.5, blocks: [
          { t: 'text', slot: 'main', font: IB, size: 15, up: 1, lines: 2, lead: 0.22 },
        ] },
        { t: 'text', slot: 'sub', font: IB, size: 8.6, up: 1, lines: 2, lead: 0.2, mt: 4.6 },
      ] } },
    { id: 'box-solid', g: 'text', en: 'Solid Box', zh: '实心方块反白',
      k: 'gmp certified solid 实心 反白', def: { main: 'GMP', sub: 'Certified', small: 'Manufactured in Facility' },
      box: { shape: 'solid', r: 7, pt: 6, pb: 6, blocks: [
        { t: 'text', slot: 'main', font: BC, size: 27, up: 1, lines: 2, lead: 0.12 },
        { t: 'text', slot: 'sub', font: IR, size: 7.4, up: 1, ls: 0.04, lines: 2, mt: 1.8 },
        { t: 'rule', mt: 3.6 },
        { t: 'text', slot: 'small', font: BC, size: 7.4, up: 1, lines: 2, lead: 0.3, mt: 3.6 },
      ] } },
    { id: 'box-band', g: 'text', en: 'Header Band Box', zh: '顶部色条 + 大字',
      k: 'band header 0g sugar 色条 大字 数字', def: { top: 'Per Serving', main: '0g', sub: 'Added Sugar' },
      box: { shape: 'outline', r: 7, pb: 6, blocks: [
        { t: 'fill', rb: 0, pt: 3.8, pb: 3.6, blocks: [
          { t: 'text', slot: 'top', font: IB, size: 6.4, up: 1, ls: 0.08, lines: 1 },
        ] },
        { t: 'text', slot: 'main', font: IB, size: 24, lines: 2, lead: 0.15, mt: 5.5 },
        { t: 'text', slot: 'sub', font: BC, size: 8.6, up: 1, lines: 2, lead: 0.25, mt: 2.6 },
      ] } },
    { id: 'box-double', g: 'text', en: 'Double Line Box', zh: '双线框',
      k: 'double frame premium 双线 边框', def: { main: 'Premium Quality', sub: 'Small Batch Made' },
      box: { shape: 'double', r: 4, pt: 4.8, pb: 4.8, blocks: [
        { t: 'text', slot: 'main', font: AN, size: 12, up: 1, ls: 0.02, lines: 2, lead: 0.24 },
        { t: 'rule', w: 14, mt: 3.8 },
        { t: 'text', slot: 'sub', font: IR, size: 5.6, up: 1, ls: 0.12, lines: 2, lead: 0.4, mt: 3.8 },
      ] } },
    { id: 'box-circle', g: 'icon', en: 'Box + Circle Mark', zh: '方框 + 圆圈字',
      k: 'contents certified circle 圆圈 认证 方框', def: { top: 'Contents', main: 'Certified', mid: 'Pure' },
      box: { shape: 'outline', r: 0, pt: 6.5, pb: 6.5, blocks: [
        { t: 'text', slot: 'top', font: IB, size: 7, up: 1, ls: 0.02, lines: 2, lead: 0.25 },
        { t: 'text', slot: 'main', font: BC, size: 11.5, up: 1, lines: 2, lead: 0.15, mt: 1.4 },
        { t: 'circle', slot: 'mid', d: 36, font: BC, size: 15, up: 1, lines: 2, lead: 0.12, mt: 4.5 },
      ] } },
    { id: 'box-circle-icon', g: 'icon', icon: 'lab-tested', en: 'Box + Circle Icon', zh: '方框 + 圆圈图标',
      k: 'tested circle icon 圆圈 图标 方框', def: { top: 'Purity', main: 'Tested' },
      box: { shape: 'outline', r: 0, pt: 6.5, pb: 6.5, blocks: [
        { t: 'text', slot: 'top', font: IB, size: 7, up: 1, ls: 0.02, lines: 2, lead: 0.25 },
        { t: 'text', slot: 'main', font: BC, size: 11.5, up: 1, lines: 2, lead: 0.15, mt: 1.4 },
        { t: 'circle', slot: 'mid', d: 36, font: BC, size: 15, up: 1, lines: 2, lead: 0.12, mt: 4.5 },
      ] } },
    { id: 'box-icon', g: 'icon', icon: 'non-gmo', en: 'Icon Box', zh: '图标 + 文字（描边）',
      k: 'icon box outline 图标 方框', def: { main: 'Non-GMO', sub: 'Clean Ingredients' },
      box: { shape: 'outline', r: 7, pt: 6.5, pb: 6, blocks: [
        { t: 'icon', d: 25 },
        { t: 'text', slot: 'main', font: IB, size: 9.4, up: 1, lines: 2, lead: 0.22, mt: 5 },
        { t: 'text', slot: 'sub', font: BC, size: 7, up: 1, lines: 2, lead: 0.3, mt: 1.8 },
      ] } },
    { id: 'box-solid-icon', g: 'icon', icon: 'vegan', en: 'Solid Icon Box', zh: '图标 + 文字（实心反白）',
      k: 'icon solid 图标 实心 反白', def: { main: 'Vegan', sub: '100% Plant-Based' },
      box: { shape: 'solid', r: 7, pt: 6.5, pb: 6, blocks: [
        { t: 'icon', d: 25 },
        { t: 'text', slot: 'main', font: IB, size: 9.4, up: 1, lines: 2, lead: 0.22, mt: 5 },
        { t: 'text', slot: 'sub', font: BC, size: 7, up: 1, lines: 2, lead: 0.3, mt: 1.8 },
      ] } },
  ]);

  // 每个模板用到哪些文字位、要不要图标（右侧面板据此显示输入框）
  ICN.ICONS.filter((i) => i.box).forEach((tpl) => {
    const slots = [], walk = (bs) => bs.forEach((b) => {
      if (b.slot && slots.indexOf(b.slot) < 0) slots.push(b.slot);
      if (b.t === 'icon' || b.t === 'circle') tpl.usesIcon = true;
      if (b.blocks) walk(b.blocks);
    });
    walk(tpl.box.blocks);
    tpl.slots = slots;
  });
})();
