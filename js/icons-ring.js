// 环绕文字类：不是 icon，是排版模板。文字沿圆排列，中心放库里任意一个 icon（或大字 / 分隔线）。
// ring: 版式；center: 默认中心 icon；def: 没填文字时用的示例文字
(function () {
  const ICN = window.ICN;

  ICN.GROUPS.ring = [
    { id: 'icon', name: '环绕 + 中心图标' },
    { id: 'plain', name: '环绕 + 分隔线 / 大字' },
  ];

  ICN.addIcons('ring', [
    { id: 'ring-icon', g: 'icon', ring: 'icon', center: 'organic', en: 'Ring Text + Icon', zh: '上下环绕 + 图标',
      k: 'circle text badge 环形 文字', def: { top: 'Naturally Sweetened', bottom: 'No Artificial Flavors' } },
    { id: 'ring-border', g: 'icon', ring: 'border', center: 'lab-tested', en: 'Ring Text + Outline', zh: '外圈 + 图标',
      k: 'circle outline 圆圈', def: { top: 'Third Party Tested', bottom: 'Purity & Potency' } },
    { id: 'ring-double', g: 'icon', ring: 'double', center: 'premium-quality', en: 'Double Ring Seal', zh: '双圈印章',
      k: 'seal stamp 印章 双环', def: { top: 'Premium Quality', bottom: 'Made in USA' } },
    { id: 'ring-full', g: 'icon', ring: 'full', center: 'pure', en: 'Full Circle Text', zh: '整圈连续文字',
      k: 'rotating spinning 旋转 整圈', def: { top: 'Clean Ingredients', bottom: 'No Fillers' } },
    { id: 'ring-disc', g: 'icon', ring: 'disc', center: 'plant-based', en: 'Solid Coin', zh: '实心圆反白',
      k: 'coin solid 实心 反白', def: { top: 'Plant Based', bottom: 'Vegan Friendly' } },
    { id: 'ring-split', g: 'plain', ring: 'split', en: 'Diagonal Split', zh: '斜线分隔',
      k: 'split line 斜线 分隔', def: { top: 'Unflavored', bottom: 'Unsweetened' } },
    { id: 'ring-split-border', g: 'plain', ring: 'split-border', en: 'Diagonal Split + Outline', zh: '斜线分隔 + 外圈',
      k: 'split line circle 斜线 外圈', def: { top: 'Gluten Free', bottom: 'Dairy Free' } },
    { id: 'ring-center', g: 'plain', ring: 'center', en: 'Ring Text + Big Word', zh: '环绕 + 中心大字',
      k: 'big text number 大字 数字 100%', def: { top: 'Plant Based', bottom: 'Cruelty Free', mid: '100%' } },
  ]);
})();
