// (icon, 风格, 选项) → SVG 字符串。图形区固定 64×64，标签排在下方。
(function () {
  const ICN = (window.ICN = window.ICN || {});
  const f = (v) => +(+v).toFixed(2);
  let uid = 0;

  // glyph: 用 icon 的哪套图形（fig 具象 / abs 抽象）；sw: 线宽（48 网格单位）
  ICN.STYLES = [
    { id: 'minimal', name: '极简', glyph: 'fig', sw: 1.5, cap: 'round', join: 'round', frame: 'ring',
      font: 'inter-400', upper: false, size: 6.2, ls: 0 },
    { id: 'formal', name: '正式', glyph: 'fig', sw: 2, cap: 'round', join: 'round', frame: 'disc',
      font: 'archivo-narrow-700', upper: true, size: 6.4, ls: 0.07, rule: true },
    { id: 'round', name: '圆润粗线', glyph: 'abs', sw: 2.6, cap: 'round', join: 'round', frame: 'none',
      font: 'inter-700', upper: true, size: 5.6, ls: 0.06 },
    { id: 'abstract', name: '抽象', glyph: 'abs', sw: 1.25, cap: 'round', join: 'round', frame: 'none',
      font: 'inter-400', upper: false, size: 6.2, ls: 0 },
    { id: 'bold', name: '加粗抽象', glyph: 'abs', sw: 4, cap: 'butt', join: 'miter', frame: 'none',
      font: 'inter-700', upper: false, size: 6.6, ls: 0 },
  ];
  ICN.getStyle = (id) => ICN.STYLES.find((s) => s.id === id) || ICN.STYLES[0];

  // scale: 图形在外框里的缩放；slash: “不含”斜线的半长；cy: 图形中心
  ICN.FRAMES = {
    none: { name: '无外框', scale: 1.3, slash: 29, cy: 32 },
    ring: { name: '细圆环', scale: 1, slash: 0, cy: 32 },
    disc: { name: '实心圆反白', scale: 1, slash: 25, cy: 32 },
    seal: { name: '双环印章（带环形字）', scale: 0.7, slash: 0, cy: 32 },
    shield: { name: '盾形', scale: 0.78, slash: 21, cy: 29.5 },
    square: { name: '圆角方框', scale: 0.95, slash: 26, cy: 32 },
  };

  function glyph(markup, paint, sw, st, cy, scale) {
    return '<g transform="translate(' + f(32 - 24 * scale) + ' ' + f(cy - 24 * scale) + ') scale(' + scale + ')" fill="none" stroke="' + paint +
      '" stroke-width="' + f(sw) + '" stroke-linecap="' + st.cap + '" stroke-linejoin="' + st.join + '">' +
      markup.replace(/data-f/g, 'fill="' + paint + '" stroke-width="' + f(Math.max(0, sw - 1.5)) + '"') + '</g>';
  }
  function slashD(cy, half) {
    const d = half / Math.SQRT2;
    return 'M' + f(32 - d) + ' ' + f(cy + d) + 'L' + f(32 + d) + ' ' + f(cy - d);
  }
  function stroke(d, paint, w, cap) {
    return '<path d="' + d + '" fill="none" stroke="' + paint + '" stroke-width="' + f(w) + '" stroke-linecap="' + cap + '"/>';
  }
  const MASK_BOX = ' maskUnits="userSpaceOnUse" x="-8" y="-8" width="80" height="80"';
  const WHITE = '<rect x="-8" y="-8" width="80" height="80" fill="#fff"/>';

  // 64×64 图形区
  function drawArt(icon, st, o) {
    const frameId = ICN.FRAMES[o.frame] ? o.frame : st.frame;
    const fr = ICN.FRAMES[frameId];
    const sw = o.sw || st.sw;
    const color = o.color || '#000000';
    const markup = icon[o.glyph === 'fig' || o.glyph === 'abs' ? o.glyph : st.glyph] || icon.fig || '';
    const fsw = Math.min(sw, 5);              // 外框线宽
    const gsw = sw * fr.scale;                // 图形线条的实际粗细
    let half = fr.slash;
    if (frameId === 'ring') half = 32 - fsw;
    if (frameId === 'seal') half = 21 - fsw * 0.35;
    const sd = slashD(fr.cy, half);
    const gapW = gsw + 2 * Math.max(1.6, gsw * 0.45);
    const id = 'm' + ++uid;
    let out = '';

    if (frameId === 'disc') {
      // 图形从实心圆里镂空（用 mask，透明底导出也是真镂空）
      let m = WHITE + glyph(markup, '#000', sw, st, fr.cy, fr.scale);
      if (icon.no) m += stroke(sd, '#fff', gapW, 'butt') + stroke(sd, '#000', gsw, st.cap);
      return '<mask id="' + id + '"' + MASK_BOX + '>' + m + '</mask><circle cx="32" cy="32" r="32" fill="' + color + '" mask="url(#' + id + ')"/>';
    }

    const gl = glyph(markup, color, sw, st, fr.cy, fr.scale);
    if (icon.no) {
      out += '<mask id="' + id + '"' + MASK_BOX + '>' + WHITE + stroke(sd, '#000', gapW, 'butt') + '</mask>' +
        '<g mask="url(#' + id + ')">' + gl + '</g>' + stroke(sd, color, gsw, st.cap);
    } else out += gl;

    const line = ' fill="none" stroke="' + color + '" stroke-width="' + f(fsw) + '" stroke-linejoin="' + st.join + '"';
    if (frameId === 'ring') out += '<circle cx="32" cy="32" r="' + f(32 - fsw / 2) + '"' + line + '/>';
    else if (frameId === 'square') out += '<rect x="' + f(fsw / 2) + '" y="' + f(fsw / 2) + '" width="' + f(64 - fsw) + '" height="' + f(64 - fsw) + '" rx="13"' + line + '/>';
    else if (frameId === 'shield') out += '<path d="M32 ' + f(1 + fsw / 2) + 'L58 9V29C58 45 46 56 32 62.5C18 56 6 45 6 29V9Z"' + line + '/>';
    else if (frameId === 'seal') {
      out += '<circle cx="32" cy="32" r="' + f(32 - fsw / 2) + '"' + line + '/>' +
        '<circle cx="32" cy="32" r="21" fill="none" stroke="' + color + '" stroke-width="' + f(fsw * 0.7) + '"/>';
      const font = ICN.getFont('archivo-narrow-700');
      const mid = (21 + 32 - fsw) / 2 + 0.2;           // 文字带的中线半径
      let size = Math.min(5.6, (32 - fsw - 21) * 0.62);
      const ls = 0.12;
      const top = (o.sealTop || o.labelText || icon.en).toUpperCase();
      const bottom = (o.sealBottom || '').toUpperCase();
      const maxArc = mid * (bottom ? 2.5 : 3.6);
      const w = ICN.measure(font, top, size, ls);
      if (w > maxArc) size *= maxArc / w;
      const cap = ICN.capHeight(font) * size;
      out += '<g fill="' + color + '">' + ICN.arcText(font, top, 32, 32, mid - cap / 2, mid, size, ls, false);
      if (bottom) {
        let bs = Math.min(size, 5.2);
        const bw = ICN.measure(font, bottom, bs, ls);
        if (bw > mid * 2.3) bs *= (mid * 2.3) / bw;
        const bcap = ICN.capHeight(font) * bs;
        out += ICN.arcText(font, bottom, 32, 32, mid + bcap / 2, mid, bs, ls, true);
        [0, 180].forEach((a) => { out += '<circle cx="' + f(32 + mid * Math.cos((a * Math.PI) / 180)) + '" cy="32" r="0.9"/>'; });
      } else {
        [72, 90, 108].forEach((a) => {
          out += '<circle cx="' + f(32 + mid * Math.cos((a * Math.PI) / 180)) + '" cy="' + f(32 + mid * Math.sin((a * Math.PI) / 180)) + '" r="0.95"/>';
        });
      }
      out += '</g>';
    }
    return out;
  }

  function wrap(font, text, size, ls, maxW) {
    const words = text.split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = '';
    words.forEach((w) => {
      const t = cur ? cur + ' ' + w : w;
      if (cur && ICN.measure(font, t, size, ls) > maxW) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  // o: { color, sw, frame, label, labelText, font, upper('auto'|true|false), pad, square, bg, px, sealBottom }
  ICN.render = function (icon, styleId, o) {
    o = o || {};
    const st = ICN.getStyle(styleId);
    const color = o.color || '#000000';
    const pad = o.pad == null ? 6 : o.pad;
    let body = drawArt(icon, st, o);
    let contentW = 64, contentH = 64, labelSvg = '';

    if (o.label) {
      const font = ICN.getFont(o.font && o.font !== 'auto' ? o.font : st.font);
      const upper = o.upper == null || o.upper === 'auto' ? st.upper : o.upper;
      let text = o.labelText || icon.en;
      if (upper) text = text.toUpperCase();
      const size = st.size, ls = upper ? Math.max(st.ls, 0.05) : st.ls;
      const lines = wrap(font, text, size, ls, 90);
      const widths = lines.map((t) => ICN.measure(font, t, size, ls));
      contentW = Math.max(64, Math.ceil(Math.max.apply(null, widths.concat(0))));
      let y = 64 + 6.5;
      if (st.rule) { labelSvg += '<rect x="' + f(contentW / 2 - 7) + '" y="' + f(y) + '" width="14" height="0.9"/>'; y += 5; }
      const cap = ICN.capHeight(font) * size;
      let d = '';
      lines.forEach((t, i) => { d += ICN.textPath(font, t, contentW / 2 - widths[i] / 2, y + cap + i * size * 1.32, size, ls); });
      labelSvg = '<g fill="' + color + '">' + labelSvg + '<path d="' + d + '"/></g>';
      contentH = y + cap + (lines.length - 1) * size * 1.32 + size * 0.28;
    }

    let W = contentW + pad * 2, H = contentH + pad * 2;
    if (o.square) W = H = Math.max(W, H);
    const ox = (W - contentW) / 2, oy = (H - contentH) / 2;
    const k = o.px ? o.px / Math.max(W, H) : 0;
    const svg = '<svg xmlns="http://www.w3.org/2000/svg"' + (k ? ' width="' + Math.round(W * k) + '" height="' + Math.round(H * k) + '"' : '') +
      ' viewBox="0 0 ' + f(W) + ' ' + f(H) + '">' +
      (o.bg ? '<rect width="' + f(W) + '" height="' + f(H) + '" fill="' + o.bg + '"/>' : '') +
      '<g transform="translate(' + f(ox) + ' ' + f(oy) + ')"><g transform="translate(' + f((contentW - 64) / 2) + ' 0)">' + body + '</g>' + labelSvg + '</g></svg>';
    return { svg: svg, w: W, h: H, pxW: Math.round(W * k), pxH: Math.round(H * k) };
  };
})();
