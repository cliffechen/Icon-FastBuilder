// 字体：解析缓存、度量、文字转轮廓、环形排字（导出的图里没有 <text>，不依赖系统字体）
(function () {
  const ICN = (window.ICN = window.ICN || {});

  // 标签可选字体；key 对应 fonts-data.js 里的键名
  ICN.FONTS = [
    { id: 'inter-400', name: 'Inter Regular', key: 'inter-400' },
    { id: 'inter-700', name: 'Inter Bold', key: 'inter-700' },
    { id: 'archivo-narrow-700', name: 'Archivo Narrow Bold（窄体）', key: 'archivo-narrow-700' },
    { id: 'barlow-condensed-700', name: 'Barlow Condensed Bold（窄体）', key: 'barlow-condensed-700' },
  ];

  const cache = {};
  ICN.getFont = function (id) {
    const key = (ICN.FONTS.find((f) => f.id === id) || ICN.FONTS[0]).key;
    if (cache[key]) return cache[key];
    const b64 = ICN.fontData && ICN.fontData[key];
    if (!b64) throw new Error('缺少字体数据: ' + key);
    const bin = atob(b64);
    const buf = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    return (cache[key] = opentype.parse(buf.buffer));
  };

  ICN.capHeight = function (font) {
    const os2 = font.tables && font.tables.os2;
    return (os2 && os2.sCapHeight ? os2.sCapHeight : font.unitsPerEm * 0.7) / font.unitsPerEm;
  };

  // ls: 字间距 (em)
  ICN.measure = function (font, text, size, ls) {
    if (!text) return 0;
    const glyphs = font.stringToGlyphs(text);
    const s = size / font.unitsPerEm;
    let w = 0;
    for (let i = 0; i < glyphs.length; i++) {
      w += (glyphs[i].advanceWidth || 0) * s;
      if (i < glyphs.length - 1) w += font.getKerningValue(glyphs[i], glyphs[i + 1]) * s + (ls || 0) * size;
    }
    return w;
  };

  // 返回 path 的 d；(x, y) 是基线起点
  ICN.textPath = function (font, text, x, y, size, ls) {
    if (!text) return '';
    const glyphs = font.stringToGlyphs(text);
    const s = size / font.unitsPerEm;
    let d = '';
    for (let i = 0; i < glyphs.length; i++) {
      d += glyphs[i].getPath(x, y, size).toPathData(2);
      x += (glyphs[i].advanceWidth || 0) * s;
      if (i < glyphs.length - 1) x += font.getKerningValue(glyphs[i], glyphs[i + 1]) * s + (ls || 0) * size;
    }
    return d;
  };

  // 沿圆排字，返回一串带 transform 的 <path>。
  // R: 基线半径；arcR: 用来把弧长换算成角度的半径；bottom=true 时排在下半圆、字头朝圆心
  ICN.arcText = function (font, text, cx, cy, R, arcR, size, ls, bottom) {
    if (!text) return '';
    const glyphs = font.stringToGlyphs(text);
    const s = size / font.unitsPerEm;
    const adv = glyphs.map((g) => (g.advanceWidth || 0) * s);
    const total = adv.reduce((a, b) => a + b, 0) + (ls || 0) * size * (glyphs.length - 1);
    let pos = -total / 2;
    let out = '';
    glyphs.forEach((g, i) => {
      const deg = (((pos + adv[i] / 2) / arcR) * 180) / Math.PI;
      const d = g.getPath(0, 0, size).toPathData(2);
      if (d) {
        out += '<path d="' + d + '" transform="translate(' + cx + ' ' + cy + ') rotate(' + (bottom ? -deg : deg).toFixed(2) +
          ') translate(' + (-adv[i] / 2).toFixed(2) + ' ' + (bottom ? R : -R).toFixed(2) + ')"/>';
      }
      pos += adv[i] + (ls || 0) * size;
    });
    return out;
  };
})();
