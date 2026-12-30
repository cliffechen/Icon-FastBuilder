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
    card: { name: '卡片（描边）', card: 'line' },
    cardFill: { name: '卡片（实心反白）', card: 'fill' },
  };

  function glyph(markup, paint, sw, st, cy, scale) {
    return '<g transform="translate(' + f(32 - 24 * scale) + ' ' + f(cy - 24 * scale) + ') scale(' + scale + ')" fill="none" stroke="' + paint +
      '" stroke-width="' + f(sw) + '" stroke-linecap="' + st.cap + '" stroke-linejoin="' + st.join + '">' +
      markup.replace(/data-f/g, 'fill="' + paint + '" stroke-width="' + f(Math.max(0, sw - 1.5)) + '"').replace(/data-t/g, 'fill="' + paint + '" stroke="none"') + '</g>';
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
    let frameId = ICN.FRAMES[o.frame] ? o.frame : st.frame;
    if (icon.own && frameId === 'ring') frameId = 'none';   // 图形自带圆圈：不再套一层细圆环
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


  // ---------- 环绕文字 ----------
  // 中心图形（可带“不含”斜线）；knock=true 时画成黑色，供 mask 镂空
  function centerGlyph(icon, st, o, scale, paint, knock, cy) {
    if (!icon) return '';
    if (cy == null) cy = 32;
    const markup = icon[o.glyph === 'fig' || o.glyph === 'abs' ? o.glyph : st.glyph] || icon.fig || '';
    const sw = o.sw || st.sw, gsw = sw * scale;
    const gl = glyph(markup, paint, sw, st, cy, scale);
    if (!icon.no) return gl;
    const sd = slashD(cy, 22.3 * scale);
    const gapW = gsw + 2 * Math.max(1.4, gsw * 0.45);
    if (knock) return gl + stroke(sd, '#fff', gapW, 'butt') + stroke(sd, '#000', gsw, st.cap);
    const id = 'm' + ++uid;
    return '<mask id="' + id + '"' + MASK_BOX + '>' + WHITE + stroke(sd, '#000', gapW, 'butt') + '</mask>' +
      '<g mask="url(#' + id + ')">' + gl + '</g>' + stroke(sd, paint, gsw, st.cap);
  }
  const advSum = (font, s, size) => font.stringToGlyphs(s).reduce((a, g) => a + (g.advanceWidth || 0), 0) * size / font.unitsPerEm;

  // o: ringTop / ringBottom / ringMid / ringIcon（'' = 模板默认，'none' = 不要图标）/ ringScale（文字大小倍数）
  function drawRing(tpl, st, o) {
    const L = tpl.ring, def = tpl.def || {};
    const paint = L === 'disc' ? '#000' : o.color || '#000000';
    const sw = o.sw || st.sw;
    const lw = Math.max(0.6, Math.min(sw, 5) * 0.7);            // 圆圈和分隔线的粗细
    const font = ICN.getFont(o.font && o.font !== 'auto' ? o.font : st.font);
    const user = !!(o.ringTop || o.ringBottom);
    let top = (user ? o.ringTop : def.top) || '', bottom = (user ? o.ringBottom : def.bottom) || '';
    let mid = o.ringMid || def.mid || '';
    if (o.upper !== false) { top = top.toUpperCase(); bottom = bottom.toUpperCase(); mid = mid.toUpperCase(); }
    const border = L === 'border' || L === 'double' || L === 'split-border';
    const split = L === 'split' || L === 'split-border';
    const capK = ICN.capHeight(font), ls = 0.14;
    let R = border || L === 'disc' ? 25.4 : 27, size = 5.4;
    if (L === 'double') { R = 25.8; size = 5; }
    // 字号缩放：字母外沿贴着原位置不动，字变大就往圆心方向长
    const edge = R + (capK * size) / 2, inner0 = R - (capK * size) / 2;
    const place = (sz) => edge - (capK * sz) / 2;
    size *= Math.min(1.6, Math.max(0.5, o.ringScale || 1));
    R = place(size);
    let out = '';
    const ring = (r, w) => '<circle cx="32" cy="32" r="' + f(r) + '" fill="none" stroke="' + paint + '" stroke-width="' + f(w) + '"/>';
    if (border) out += ring(32 - lw / 2, lw);
    if (L === 'disc') out += ring(29.6, Math.max(0.5, lw * 0.6));

    let cap;
    if (L === 'full') {
      // 整圈连续文字：上下两段用圆点隔开，太短就重复，字距自动撑满一圈
      const parts = [top, bottom].filter(Boolean);
      if (parts.length) {
        const unit = parts.join(' • ') + ' • ';
        const circ = 2 * Math.PI * R;
        const k = Math.max(1, Math.floor(circ / (ICN.measure(font, unit, size, 0.1) * 1.1)));
        const s = unit.repeat(k).replace(/ $/, '');
        const n = font.stringToGlyphs(s).length;
        let sz = size;
        const need = advSum(font, s, sz) + 0.06 * sz * n;
        if (need > circ) { sz *= circ / need; R = place(sz); }
        const lsFull = (2 * Math.PI * R - advSum(font, s, sz)) / (sz * n);
        cap = capK * sz;
        out += '<g fill="' + paint + '">' + ICN.arcText(font, s, 32, 32, R - cap / 2, R, sz, lsFull, false) + '</g>';
        out += ring(R - cap / 2 - 2.4, lw * 0.75);
      } else cap = capK * size;
    } else {
      const maxArc = R * (Math.PI - (split ? 0.62 : 0.56));
      let sz = size;
      [top, bottom].forEach((s) => { const w = ICN.measure(font, s, sz, ls); if (w > maxArc) sz *= maxArc / w; });
      R = place(sz);
      cap = capK * sz;
      out += '<g fill="' + paint + '"' + (split ? ' transform="rotate(-30 32 32)"' : '') + '>' +
        ICN.arcText(font, top, 32, 32, R - cap / 2, R, sz, ls, false) +
        ICN.arcText(font, bottom, 32, 32, R + cap / 2, R, sz, ls, true);
      if (!split && top && bottom) {
        const dr = Math.max(0.8, sz * 0.16);
        out += '<circle cx="' + f(32 - R) + '" cy="32" r="' + f(dr) + '"/><circle cx="' + f(32 + R) + '" cy="32" r="' + f(dr) + '"/>';
      }
      out += '</g>';
      if (split) {
        const h = border ? 32 - lw : R + cap / 2 + 1.5;
        out += '<path d="M' + f(32 - h) + ' 32H' + f(32 + h) + '" transform="rotate(-30 32 32)" fill="none" stroke="' + paint +
          '" stroke-width="' + f(lw) + '" stroke-linecap="' + st.cap + '"/>';
      }
    }

    if (L === 'double') out += ring(R - cap / 2 - 2.6, lw * 0.75);
    const room = Math.min(1, (R - cap / 2) / inner0);       // 字变大后中心区域变小，图标跟着缩
    if (L === 'center') {
      if (mid) {
        const maxW = 2 * (R - cap / 2 - 4) * 0.82;
        let ms = 14;
        const w0 = ICN.measure(font, mid, ms, 0.02);
        if (w0 > maxW) ms *= maxW / w0;
        const w = ICN.measure(font, mid, ms, 0.02);
        out += '<path fill="' + paint + '" d="' + ICN.textPath(font, mid, 32 - w / 2, 32 + (capK * ms) / 2, ms, 0.02) + '"/>';
      }
    } else if (!split) {
      const icon = o.ringIcon === 'none' ? null : ICN.ICONS.find((i) => i.id === (o.ringIcon || tpl.center) && !i.ring && !i.box);
      const scale = ({ icon: 0.72, border: 0.66, double: 0.54, full: 0.6, disc: 0.64 }[L] || 0.66) * room;
      out += centerGlyph(icon, st, o, scale, paint, L === 'disc');
    }

    if (L === 'disc') {
      const id = 'm' + ++uid;
      return '<mask id="' + id + '"' + MASK_BOX + '>' + WHITE + out + '</mask><circle cx="32" cy="32" r="32" fill="' + (o.color || '#000000') + '" mask="url(#' + id + ')"/>';
    }
    return out;
  }

  // ---------- 方框徽章 ----------
  // 把文字分成 1..maxLines 行，挑能用最大字号的那种（大不了多少时少分行）。用户手动换行就照用户的
  function fitLines(font, text, maxW, size, maxLines, ls) {
    const manual = text.split('\n').map((s) => s.trim()).filter(Boolean);
    const m = (t) => ICN.measure(font, t, size, ls);
    const cands = [];
    if (manual.length > 1) cands.push(manual);
    else {
      const words = (manual[0] || '').split(/\s+/).filter(Boolean);
      const split = (from, n) => {          // words[from..] 分成 n 行，最长行最短
        if (n === 1) return { lines: [words.slice(from).join(' ')], w: m(words.slice(from).join(' ')) };
        let best = null;
        for (let i = from + 1; i <= words.length - n + 1; i++) {
          const head = words.slice(from, i).join(' '), rest = split(i, n - 1);
          const w = Math.max(m(head), rest.w);
          if (!best || w < best.w) best = { lines: [head].concat(rest.lines), w: w };
        }
        return best;
      };
      for (let n = 1; n <= Math.min(maxLines, words.length); n++) cands.push(split(0, n).lines);
    }
    let best = null;
    cands.forEach((lines) => {
      const w = Math.max.apply(null, lines.map(m));
      const sz = w > maxW ? (size * maxW) / w : size;
      if (!best || sz > best.size * 1.04) best = { lines: lines, size: sz };
    });
    return best;
  }
  // 圆角矩形，上下两组圆角可以不同
  function rrect(x, y, w, h, rt, rb) {
    const A = (r, ex, ey) => (r ? 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(ex) + ' ' + f(ey) : '');
    return 'M' + f(x + rt) + ' ' + f(y) + 'H' + f(x + w - rt) + A(rt, x + w, y + rt) + 'V' + f(y + h - rb) + A(rb, x + w - rb, y + h) +
      'H' + f(x + rb) + A(rb, x, y + h - rb) + 'V' + f(y + rt) + A(rt, x + rt, y) + 'Z';
  }

  // o: boxTop / boxMain / boxSub / boxSmall / boxMid / boxIcon（'' = 模板默认，'none' = 不要图标）
  function drawBox(tpl, st, o) {
    const B = tpl.box, def = tpl.def || {}, W = B.w || 54;
    const color = o.color || '#000000';
    const lw = Math.max(0.6, Math.min(3.5, (o.sw || st.sw) * 0.75));
    const r = (B.r || 0) * (st.id === 'round' ? 1.5 : 1);
    const dg = lw + 1.2, dw = Math.max(0.5, lw * 0.6);     // 双线框：内框离外框的距离、内框线宽
    const inset = lw * 0.4 + (B.shape === 'double' ? dg + dw : 0);
    const PX = (B.shape === 'double' ? 3 : 4.4) + lw * 0.3 + inset;     // 文字离左右边框的距离
    const KEYS = { top: 'boxTop', main: 'boxMain', sub: 'boxSub', small: 'boxSmall', mid: 'boxMid' };
    const user = Object.keys(KEYS).some((k) => o[KEYS[k]]);
    const val = (slot) => ((user ? o[KEYS[slot]] : def[slot]) || '').trim();
    const iconId = o.boxIcon === 'none' ? null : o.boxIcon || tpl.icon;
    const icon = iconId ? ICN.ICONS.find((i) => i.id === iconId && !i.ring && !i.box) : null;
    const solid = B.shape === 'solid';
    let ink = '', holes = '', fills = '', y = (B.pt || 0) + inset;
    const put = (svg, knock) => { if (knock) holes += svg; else ink += svg; };
    const paintOf = (knock) => (knock ? '#000' : color);
    const shiftX = (svg) => (W === 64 ? svg : '<g transform="translate(' + f(W / 2 - 32) + ' 0)">' + svg + '</g>');

    // 排一段文字，cx/maxW 决定水平位置；返回 { h, draw(y) }
    function textBox(b, s, maxW) {
      const font = ICN.getFont(o.font && o.font !== 'auto' ? o.font : b.font);
      const up = o.upper === true ? true : o.upper === false ? false : !!b.up;
      if (up) s = s.toUpperCase();
      const ls = b.ls || 0;
      let fit = fitLines(font, s, maxW, b.size, b.lines || 2, ls);
      if (fit.size < b.size * 0.75) fit = fitLines(font, s, maxW, b.size, (b.lines || 2) + 2, ls);   // 字太长缩得太小时，允许多分两行
      const sz = fit.size, cap = ICN.capHeight(font) * sz;
      const lower = /[a-z]/.test(s);
      const pitch = lower ? sz * 1.16 : cap + sz * (b.lead == null ? 0.3 : b.lead);
      const desc = lower && /[gjpqy,]/.test(fit.lines[fit.lines.length - 1]) ? sz * 0.22 : 0;
      return {
        h: cap + (fit.lines.length - 1) * pitch + desc,
        draw: (y0, knock) => {
          let d = '';
          fit.lines.forEach((t, i) => { d += ICN.textPath(font, t, W / 2 - ICN.measure(font, t, sz, ls) / 2, y0 + cap + i * pitch, sz, ls); });
          put('<path fill="' + paintOf(knock) + '" d="' + d + '"/>', knock);
        },
      };
    }
    function layout(blocks, knock) {
      blocks.forEach((b) => {
        if (b.t === 'text') {
          const s = val(b.slot);
          if (!s) return;
          y += b.mt || 0;
          const tb = textBox(b, s, W - 2 * PX);
          tb.draw(y, knock);
          y += tb.h;
        } else if (b.t === 'rule') {
          y += b.mt || 0;
          const x0 = b.full ? 0 : b.w ? W / 2 - b.w / 2 : PX, x1 = W - x0;
          const rw = b.w ? Math.min(lw, 2) : lw;
          put('<path d="M' + f(x0) + ' ' + f(y + rw / 2) + 'H' + f(x1) + '" stroke="' + paintOf(knock) + '" stroke-width="' + f(rw) + '"/>', knock);
          y += rw;
        } else if (b.t === 'icon') {
          if (!icon) return;
          y += b.mt || 0;
          put(shiftX(centerGlyph(icon, st, o, b.d / 36, paintOf(knock), knock, y + b.d / 2)), knock);
          y += b.d;
        } else if (b.t === 'circle') {
          y += b.mt || 0;
          const cy = y + b.d / 2, rr = b.d / 2 - lw / 2;
          put('<circle cx="' + f(W / 2) + '" cy="' + f(cy) + '" r="' + f(rr) + '" fill="none" stroke="' + paintOf(knock) + '" stroke-width="' + f(lw) + '"/>', knock);
          const s = val(b.slot);
          if (s) {
            const tb = textBox(b, s, b.d * 0.7);
            tb.draw(cy - tb.h / 2, knock);
          } else if (icon) put(shiftX(centerGlyph(icon, st, o, (b.d * 0.6) / 36, paintOf(knock), knock, cy)), knock);
          y += b.d;
        } else if (b.t === 'fill') {
          const y0 = y;
          y += b.pt || 0;
          layout(b.blocks, true);
          y += b.pb || 0;
          fills += '<path d="' + rrect(0, y0, W, y - y0, y0 < 0.01 ? r : b.rb || 0, b.rb || 0) + '"/>';
        }
      });
    }
    layout(B.blocks, solid);
    const H = Math.max(24, y + (B.pb || 0) + inset);
    if (solid) fills = '<path d="' + rrect(0, 0, W, H, r, r) + '"/>' + fills;
    else {
      const line = ' fill="none" stroke="' + color + '" stroke-width="' + f(lw) + '"';
      const ri = Math.max(0, r - lw / 2);
      ink += '<path d="' + rrect(lw / 2, lw / 2, W - lw, H - lw, ri, ri) + '"' + line + '/>';
      if (B.shape === 'double') {
        ink += '<path d="' + rrect(dg + dw / 2, dg + dw / 2, W - 2 * dg - dw, H - 2 * dg - dw, Math.max(0, r - dg), Math.max(0, r - dg)) +
          '" fill="none" stroke="' + color + '" stroke-width="' + f(dw) + '"/>';
      }
    }
    let out = '';
    if (fills) {
      const id = 'm' + ++uid;
      out += '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-8" y="-8" width="80" height="' + f(H + 16) + '">' +
        '<rect x="-8" y="-8" width="80" height="' + f(H + 16) + '" fill="#fff"/>' + holes + '</mask>' +
        '<g fill="' + color + '" mask="url(#' + id + ')">' + fills + '</g>';
    }
    return { svg: out + ink, w: W, h: H };
  }

  // ---------- 卡片：图标在左上，大写文字在左下（文字里用 | 手动换行） ----------
  function drawCard(icon, st, o, mode) {
    const color = o.color || '#000000';
    const sw = o.sw || st.sw;
    const lw = Math.max(0.5, Math.min(sw * 0.55, 2.6));
    const W = 96, PX = 7.5, r = 5.5, S = 0.5;               // S: 图标缩放（48 网格 → 24 宽）
    const font = ICN.getFont(o.font && o.font !== 'auto' ? o.font : st.font === 'inter-700' ? 'inter-700' : 'inter-400');
    const upper = o.upper == null || o.upper === 'auto' ? true : o.upper;
    let text = o.labelText || icon.en;
    if (upper) text = text.toUpperCase();
    let size = 7.4;
    const ls = upper ? 0.02 : 0, maxW = W - PX * 2;
    let lines = text.indexOf('|') >= 0 ? text.split('|').map((t) => t.trim()).filter(Boolean) : wrap(font, text, size, ls, maxW);
    if (lines.length > 3) { size = 6.2; lines = wrap(font, text.replace(/\|/g, ' '), size, ls, maxW); }
    const widest = Math.max.apply(null, lines.map((t) => ICN.measure(font, t, size, ls)).concat(1));
    if (widest > maxW) size *= maxW / widest;
    const cap = ICN.capHeight(font) * size, lh = size * 1.2;
    const textH = cap + (lines.length - 1) * lh;
    const H = Math.max(PX + 24 + 14 + cap + lh + PX, PX + 24 + 14 + textH + PX);   // 一行和两行的卡片一样高
    const ink = mode === 'fill' ? '#000' : color;
    // 图标：先按 64 区居中画，再平移到左上角
    const art = '<g transform="translate(' + f(PX + 12 - 32) + ' ' + f(PX + 12 - 32) + ')">' +
      centerGlyph(icon, st, o, S, ink, mode === 'fill', 32) + '</g>';
    let d = '';
    lines.forEach((t, i) => { d += ICN.textPath(font, t, PX, H - PX - textH + cap + i * lh, size, ls); });
    const txt = '<path d="' + d + '" fill="' + ink + '"/>';
    if (mode === 'fill') {
      const id = 'm' + ++uid;
      return { w: W, h: H, svg: '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-8" y="-8" width="' + (W + 16) + '" height="' + f(H + 16) + '">' +
        '<rect x="-8" y="-8" width="' + (W + 16) + '" height="' + f(H + 16) + '" fill="#fff"/>' + art + txt + '</mask>' +
        '<path d="' + rrect(0, 0, W, H, r + lw / 2, r + lw / 2) + '" fill="' + color + '" mask="url(#' + id + ')"/>' };
    }
    return { w: W, h: H, svg: '<path d="' + rrect(lw / 2, lw / 2, W - lw, H - lw, r, r) + '" fill="none" stroke="' + color + '" stroke-width="' + f(lw) + '"/>' + art + txt };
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
    let body, contentW = 64, contentH = 64, labelSvg = '';
    if (icon.box) {
      const b = drawBox(icon, st, o);
      body = b.svg; contentW = b.w; contentH = b.h;
    } else if (!icon.ring && ICN.FRAMES[o.frame] && ICN.FRAMES[o.frame].card) {
      const b = drawCard(icon, st, o, ICN.FRAMES[o.frame].card);
      body = b.svg; contentW = b.w; contentH = b.h;
    } else body = icon.ring ? drawRing(icon, st, o) : drawArt(icon, st, o);
    const flat = icon.box || (!icon.ring && ICN.FRAMES[o.frame] && ICN.FRAMES[o.frame].card);

    if (o.label && !icon.ring && !flat) {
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
      '<g transform="translate(' + f(ox) + ' ' + f(oy) + ')"><g transform="translate(' + f(flat ? 0 : (contentW - 64) / 2) + ' 0)">' + body + '</g>' + labelSvg + '</g></svg>';
    return { svg: svg, w: W, h: H, pxW: Math.round(W * k), pxH: Math.round(H * k) };
  };
})();
