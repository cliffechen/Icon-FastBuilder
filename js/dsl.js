// 画 icon 用的小工具：全部返回 SVG 片段字符串，坐标在 48×48 网格内（中心 24,24，安全区 6..42）。
// 片段不带颜色和线宽，由 render.js 统一套；带 data-f 的元素渲染成实心。
(function () {
  const ICN = (window.ICN = window.ICN || {});
  const n = (v) => +(+v).toFixed(2);
  const g = (ICN.g = {});
  const rad = (deg) => (deg * Math.PI) / 180;

  g.c = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>';
  g.dot = (x, y, r) => '<circle data-f cx="' + x + '" cy="' + y + '" r="' + (r || 1.8) + '"/>';
  g.p = (d) => '<path d="' + d + '"/>';
  g.pf = (d) => '<path data-f d="' + d + '"/>';
  g.l = (x1, y1, x2, y2) => '<path d="M' + n(x1) + ' ' + n(y1) + 'L' + n(x2) + ' ' + n(y2) + '"/>';
  g.el = (x, y, rx, ry, deg) =>
    '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"' +
    (deg ? ' transform="rotate(' + deg + ' ' + x + ' ' + y + ')"' : '') + '/>';
  g.rc = (x, y, w, h, r) =>
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (r ? ' rx="' + r + '"' : '') + '/>';
  g.rot = (deg, m, cx, cy) =>
    '<g transform="rotate(' + deg + ' ' + (cx == null ? 24 : cx) + ' ' + (cy == null ? 24 : cy) + ')">' + m + '</g>';

  // 叶片：从叶柄 (bx,by) 到叶尖 (tx,ty)，w 控制胖瘦
  g.leaf = (bx, by, tx, ty, w) => {
    w = w == null ? 0.45 : w;
    const dx = tx - bx, dy = ty - by, mx = (bx + tx) / 2, my = (by + ty) / 2;
    const px = -dy * w, py = dx * w;
    return g.p('M' + n(bx) + ' ' + n(by) + 'Q' + n(mx + px) + ' ' + n(my + py) + ' ' + n(tx) + ' ' + n(ty) +
      'Q' + n(mx - px) + ' ' + n(my - py) + ' ' + n(bx) + ' ' + n(by) + 'Z');
  };
  // 水滴：尖端 (cx,ty)，下方圆半径 r
  g.drop = (cx, ty, r) => {
    const cy = ty + r * 1.7;
    return g.p('M' + cx + ' ' + ty + 'C' + cx + ' ' + n(ty + r * 0.55) + ' ' + n(cx + r) + ' ' + n(cy - r * 0.75) + ' ' + n(cx + r) + ' ' + n(cy) +
      'A' + r + ' ' + r + ' 0 1 1 ' + n(cx - r) + ' ' + n(cy) +
      'C' + n(cx - r) + ' ' + n(cy - r * 0.75) + ' ' + cx + ' ' + n(ty + r * 0.55) + ' ' + cx + ' ' + ty + 'Z');
  };
  // 心形：k=1 时宽 36
  g.heart = (cx, cy, k) => {
    k = k || 1;
    const X = (x) => n(cx + (x - 24) * k), Y = (y) => n(cy + (y - 24) * k), r = n(9.2 * k);
    return g.p('M' + X(24) + ' ' + Y(40) + 'C' + X(10) + ' ' + Y(30) + ' ' + X(6) + ' ' + Y(22) + ' ' + X(6) + ' ' + Y(16) +
      'A' + r + ' ' + r + ' 0 0 1 ' + X(24) + ' ' + Y(13) + 'A' + r + ' ' + r + ' 0 0 1 ' + X(42) + ' ' + Y(16) +
      'C' + X(42) + ' ' + Y(22) + ' ' + X(38) + ' ' + Y(30) + ' ' + X(24) + ' ' + Y(40) + 'Z');
  };
  g.shield = (cx, cy, k) => {
    k = k || 1;
    const X = (x) => n(cx + (x - 24) * k), Y = (y) => n(cy + (y - 24) * k);
    return g.p('M' + X(24) + ' ' + Y(6) + 'L' + X(38) + ' ' + Y(11) + 'V' + Y(23) + 'C' + X(38) + ' ' + Y(32) + ' ' + X(31) + ' ' + Y(38) + ' ' + X(24) + ' ' + Y(42) +
      'C' + X(17) + ' ' + Y(38) + ' ' + X(10) + ' ' + Y(32) + ' ' + X(10) + ' ' + Y(23) + 'V' + Y(11) + 'Z');
  };
  // 正多边形 / 星形
  g.poly = (cx, cy, r, sides, rotDeg) => {
    let d = '';
    for (let i = 0; i < sides; i++) {
      const a = rad((rotDeg == null ? -90 : rotDeg) + (360 / sides) * i);
      d += (i ? 'L' : 'M') + n(cx + r * Math.cos(a)) + ' ' + n(cy + r * Math.sin(a));
    }
    return g.p(d + 'Z');
  };
  g.hex = (cx, cy, r, rotDeg) => g.poly(cx, cy, r, 6, rotDeg == null ? -90 : rotDeg);
  g.star = (cx, cy, R, r, points, rotDeg) => {
    points = points || 5;
    let d = '';
    for (let i = 0; i < points * 2; i++) {
      const a = rad((rotDeg == null ? -90 : rotDeg) + (180 / points) * i), rr = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + n(cx + rr * Math.cos(a)) + ' ' + n(cy + rr * Math.sin(a));
    }
    return g.p(d + 'Z');
  };
  // 四角星闪光
  g.spark = (cx, cy, r) => {
    const k = r * 0.14;
    return g.p('M' + cx + ' ' + n(cy - r) + 'Q' + n(cx + k) + ' ' + n(cy - k) + ' ' + n(cx + r) + ' ' + cy +
      'Q' + n(cx + k) + ' ' + n(cy + k) + ' ' + cx + ' ' + n(cy + r) + 'Q' + n(cx - k) + ' ' + n(cy + k) + ' ' + n(cx - r) + ' ' + cy +
      'Q' + n(cx - k) + ' ' + n(cy - k) + ' ' + cx + ' ' + n(cy - r) + 'Z');
  };
  // 放射线
  g.rays = (cx, cy, r1, r2, count, rotDeg) => {
    let d = '';
    for (let i = 0; i < count; i++) {
      const a = rad((rotDeg == null ? -90 : rotDeg) + (360 / count) * i);
      d += 'M' + n(cx + r1 * Math.cos(a)) + ' ' + n(cy + r1 * Math.sin(a)) + 'L' + n(cx + r2 * Math.cos(a)) + ' ' + n(cy + r2 * Math.sin(a));
    }
    return g.p(d);
  };
  // 带箭头的线，箭头在 (x2,y2)
  g.arrow = (x1, y1, x2, y2, h) => {
    h = h || 5;
    const a = Math.atan2(y2 - y1, x2 - x1), s = rad(140);
    return g.p('M' + n(x1) + ' ' + n(y1) + 'L' + n(x2) + ' ' + n(y2) +
      'M' + n(x2 + h * Math.cos(a + s)) + ' ' + n(y2 + h * Math.sin(a + s)) + 'L' + n(x2) + ' ' + n(y2) +
      'L' + n(x2 + h * Math.cos(a - s)) + ' ' + n(y2 + h * Math.sin(a - s)));
  };
  // 圆弧：从 a0 顺时针到 a1（度，0 = 右，90 = 下）
  g.arc = (cx, cy, r, a0, a1) => {
    const A = rad(a0), B = rad(a1);
    return g.p('M' + n(cx + r * Math.cos(A)) + ' ' + n(cy + r * Math.sin(A)) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' +
      n(cx + r * Math.cos(B)) + ' ' + n(cy + r * Math.sin(B)));
  };
  // 实心文字，(cx,cy) 是大写字母的视觉中心；data-t：只填色不描边，粗线风格里字也不会糊
  g.txt = (s, cx, cy, size, fontId) => {
    const font = ICN.getFont(fontId || 'archivo-narrow-700');
    const w = ICN.measure(font, s, size, 0.02);
    return '<path data-t d="' + ICN.textPath(font, s, cx - w / 2, cy + (ICN.capHeight(font) * size) / 2, size, 0.02) + '"/>';
  };

  // icon 大类（顶栏的切换按钮）
  ICN.TYPES = [
    { id: 'attr', name: '属性标识' },
    { id: 'func', name: '功能表达' },
    { id: 'organ', name: '人体器官' },
    { id: 'form', name: '产品形态' },
    { id: 'use', name: '服用建议' },
    { id: 'adv', name: '产品优势' },
    { id: 'ingr', name: '成分原料' },
    { id: 'life', name: '人群场景' },
    { id: 'wire', name: '线框几何' },
    { id: 'circ', name: '圆圈符号' },
    { id: 'ring', name: '环绕文字' },
    { id: 'box', name: '方框徽章' },
  ];
  ICN.GROUPS = {};
  // 复用已有 icon 的图形：ICN.ref('sleep', 'fig')
  ICN.ref = (id, set) => {
    const it = ICN.ICONS.find((i) => i.id === id);
    if (!it) throw new Error('找不到 icon: ' + id);
    return it[set || 'fig'];
  };

  ICN.ICONS = [];
  ICN.addIcons = function (type, list) {
    list.forEach((it) => { it.type = type; ICN.ICONS.push(it); });
  };
})();
