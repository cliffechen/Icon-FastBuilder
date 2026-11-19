// 线框几何：细线 3D 线框体（球、柱、环、多面体、曲面），偏品牌 / 科技感的抽象 logo。
// fig = 透明线框（背面的线也画出来，最适合极简细线 + 卡片外框）；abs = 只画看得见的轮廓，线少、加粗也不糊。
(function () {
  const ICN = window.ICN;
  const { c, dot, p, l, el, rc, rot, drop, rays, arrow, arc } = ICN.g;
  const n = (v) => +(+v).toFixed(2);
  const RAD = Math.PI / 180;

  ICN.GROUPS.wire = [
    { id: 'sphere', name: '球体' },
    { id: 'stack', name: '层叠与柱体' },
    { id: 'ring', name: '环与螺旋' },
    { id: 'poly', name: '多面体与晶体' },
    { id: 'wave', name: '曲面与波纹' },
  ];

  // ---------- 线框小工具 ----------
  const E = (cx, cy, rx, ry, deg) => el(n(cx), n(cy), n(rx), n(ry), deg);
  const lowE = (cx, cy, rx, ry) => p('M' + n(cx - rx) + ' ' + n(cy) + 'A' + n(rx) + ' ' + n(ry) + ' 0 0 0 ' + n(cx + rx) + ' ' + n(cy));   // 前面那半个椭圆
  const upE = (cx, cy, rx, ry) => p('M' + n(cx - rx) + ' ' + n(cy) + 'A' + n(rx) + ' ' + n(ry) + ' 0 0 1 ' + n(cx + rx) + ' ' + n(cy));
  const K = 0.3;   // 俯视角：圆在透视里压成 ry = rx * K
  // 纬线（deg 为纬度）与经线（deg 为相对正面的转角）
  const lat = (cx, cy, R, deg) => { const a = deg * RAD, rx = R * Math.cos(a); return E(cx, cy - R * Math.sin(a) * Math.sqrt(1 - K * K), rx, rx * K); };
  const mer = (cx, cy, R, deg) => { const rx = Math.abs(R * Math.sin(deg * RAD)); return rx < 0.3 ? l(cx, cy - R, cx, cy + R) : E(cx, cy, rx, R); };
  const line = (pts, close) => p('M' + pts.map((q) => n(q[0]) + ' ' + n(q[1])).join('L') + (close ? 'Z' : ''));
  const seg = (a, b) => l(a[0], a[1], b[0], b[1]);
  const curve = (fn, t0, t1, N) => { const pts = []; for (let i = 0; i <= N; i++) pts.push(fn(t0 + ((t1 - t0) * i) / N)); return line(pts); };
  // 圆柱：wire=true 时底面整圈（透明线框），否则只画前半圈
  const cyl = (cx, top, bot, rx, ry, wire) =>
    E(cx, top, rx, ry) + l(cx - rx, top, cx - rx, bot) + l(cx + rx, top, cx + rx, bot) + (wire ? E(cx, bot, rx, ry) : lowE(cx, bot, rx, ry));
  // 等轴测立方体，中心 (cx,cy)，上下跨度 ±s
  const cube = (cx, cy, s, wire) => {
    const a = s * 0.866;
    const T = [cx, cy - s], R = [cx + a, cy - s / 2], F = [cx, cy], L = [cx - a, cy - s / 2];
    const dn = (q) => [q[0], q[1] + s];
    let m = line([L, T, R, dn(R), dn(F), dn(L)], true) + line([L, F, R]) + seg(F, dn(F));
    if (wire) m += seg(T, dn(T)) + seg(dn(L), dn(T)) + seg(dn(T), dn(R));
    return m;
  };
  // 八面体晶体
  const octa = (cx, cy, h, w, wire) => {
    const T = [cx, cy - h], B = [cx, cy + h], L = [cx - w, cy], R = [cx + w, cy], F = [cx - w * 0.28, cy + w * 0.3], Bk = [cx + w * 0.28, cy - w * 0.3];
    let m = line([T, R, B, L], true) + line([L, F, R]) + line([T, F, B]);
    if (wire) m += line([L, Bk, R]) + line([T, Bk, B]);
    return m;
  };
  // 二十面体（沿三重轴看：外六边形 + 内三角）
  const icosa = (cx, cy, R, r, wire) => {
    const P = (rr, deg) => [cx + rr * Math.cos(deg * RAD), cy + rr * Math.sin(deg * RAD)];
    const hexPts = [-90, -30, 30, 90, 150, 210].map((d) => P(R, d));
    let m = line(hexPts, true);
    const tri = [-90, 30, 150];
    m += line(tri.map((d) => P(r, d)), true);
    tri.forEach((d) => { m += seg(P(r, d), P(R, d)); if (wire) m += seg(P(r, d), P(R, d - 60)) + seg(P(r, d), P(R, d + 60)); });
    return m;
  };
  // 弹簧线圈
  const coil = (cx, top, bot, rx, ry, turns) =>
    curve((t) => [cx + rx * Math.sin(t * turns * 2 * Math.PI), top + ry + (bot - top - 2 * ry) * t - ry * Math.cos(t * turns * 2 * Math.PI)], 0, 1, Math.round(turns * 36));
  // 双纽线（∞）
  const lemn = (cx, cy, a, sy) => curve((t) => { const s = Math.sin(t), q = 1 + s * s; return [cx + (a * Math.cos(t)) / q, cy + ((sy || 1) * a * s * Math.cos(t)) / q]; }, 0, 2 * Math.PI, 96);
  // 压扁的平面螺线
  const flatSpiral = (cx, cy, r0, r1, turns, ky) =>
    curve((t) => { const r = r0 + (r1 - r0) * t, a = t * turns * 2 * Math.PI; return [cx + r * Math.cos(a), cy + r * ky * Math.sin(a)]; }, 0, 1, Math.round(turns * 48));
  const wave = (x0, x1, y, amp, periods, ph) => curve((t) => [x0 + (x1 - x0) * t, y + amp * Math.sin(t * periods * 2 * Math.PI + (ph || 0))], 0, 1, 48);

  ICN.addIcons('wire', [
    // ---------- 球体 ----------
    { id: 'wire-balance', g: 'sphere', en: 'Balance', zh: '平衡', k: 'balance 平衡 sphere 球 orb',
      fig: c(24, 24, 17) + E(24, 24, 17, 5),
      abs: c(24, 24, 17) + E(24, 24, 17, 6) },
    { id: 'wire-globe', g: 'sphere', en: 'Globally Sourced', zh: '全球甄选', k: 'global 全球 world 地球 sourcing',
      fig: c(24, 24, 17) + lat(24, 24, 17, 0) + lat(24, 24, 17, 38) + lat(24, 24, 17, -38) + mer(24, 24, 17, 0) + mer(24, 24, 17, 55),
      abs: c(24, 24, 17) + E(24, 24, 17, 6) + E(24, 24, 7, 17) },
    { id: 'wire-orbit', g: 'sphere', en: 'Enhanced Absorption', zh: '高吸收', k: 'absorption 吸收 bioavailability orbit 轨道 atom',
      fig: c(24, 24, 6) + E(24, 24, 6, 1.9) + E(24, 24, 18, 6, -28) + E(24, 24, 18, 6, 28),
      abs: dot(24, 24, 3.6) + E(24, 24, 18, 6.5, -30) + E(24, 24, 18, 6.5, 30) },
    { id: 'wire-core', g: 'sphere', en: 'Core Nutrition', zh: '核心营养', k: 'core 核心 nucleus 内核',
      fig: c(24, 24, 17) + E(24, 24, 17, 5.2) + c(24, 24, 8) + E(24, 24, 8, 2.4),
      abs: c(24, 24, 17) + c(24, 24, 7) },
    { id: 'wire-synergy', g: 'sphere', en: 'Synergy', zh: '协同增效', k: 'synergy 协同 combine 复配 two',
      fig: c(17.5, 24, 11) + E(17.5, 24, 11, 3.4) + c(30.5, 24, 11) + E(30.5, 24, 11, 3.4),
      abs: c(17, 24, 11) + c(31, 24, 11) + l(6, 24, 42, 24) },
    { id: 'wire-cells', g: 'sphere', en: 'Cellular Health', zh: '细胞健康', k: 'cell 细胞 cluster',
      fig: c(17, 18, 9) + E(17, 18, 9, 2.8) + c(32, 21, 7) + E(32, 21, 7, 2.2) + c(23, 33.5, 7.5) + E(23, 33.5, 7.5, 2.3),
      abs: c(16, 17, 9) + c(33, 20, 7) + c(24, 35, 6.5) },
    { id: 'wire-dome', g: 'sphere', en: 'Protective Shield', zh: '全面防护', k: 'protect 防护 dome 穹顶 shield immune 免疫',
      fig: arc(24, 32, 17, 180, 360) + E(24, 32, 17, 5) + E(24, 32 - 17 * Math.sin(35 * RAD) * 0.95, 17 * Math.cos(35 * RAD), 17 * Math.cos(35 * RAD) * K) +
        E(24, 32 - 17 * Math.sin(65 * RAD) * 0.95, 17 * Math.cos(65 * RAD), 17 * Math.cos(65 * RAD) * K) + upE(24, 32, 7, 17),
      abs: arc(24, 32, 17, 180, 360) + E(24, 32, 17, 5.5) + upE(24, 32, 7, 17) },
    { id: 'wire-layers-dome', g: 'sphere', en: 'Multi-Layer Protection', zh: '层层守护', k: 'layer 多层 protect 防护 nested',
      fig: arc(24, 33, 17, 180, 360) + arc(24, 33, 12, 180, 360) + arc(24, 33, 7, 180, 360) + E(24, 33, 17, 5),
      abs: arc(24, 33, 17, 180, 360) + arc(24, 33, 9, 180, 360) + E(24, 33, 17, 5.5) },
    { id: 'wire-allround', g: 'sphere', en: '360° Support', zh: '全方位支持', k: '360 all round 全方位 comprehensive',
      fig: c(24, 24, 17) + E(24, 24, 17, 5.2) + E(24, 24, 17, 5.2, 60) + E(24, 24, 17, 5.2, -60),
      abs: c(24, 24, 17) + E(24, 24, 17, 6, 45) + E(24, 24, 17, 6, -45) },
    { id: 'wire-planet', g: 'sphere', en: 'Complete Nutrition', zh: '全面营养', k: 'complete 全面 planet 星球 ring',
      fig: c(24, 24, 11) + E(24, 24, 11, 3.3) + E(24, 24, 18, 5.6, -18),
      abs: c(24, 24, 10) + E(24, 24, 18, 6.5, -18) },
    { id: 'wire-clarity', g: 'sphere', en: 'Mental Clarity', zh: '思维清晰', k: 'clarity 清晰 lens 透镜 bright',
      fig: c(24, 24, 17) + E(24, 24, 17, 5.2) + c(29, 19, 7.5) + c(31.5, 16.5, 3),
      abs: c(24, 24, 17) + c(30, 18, 5.5) },
    { id: 'wire-encapsulated', g: 'sphere', en: 'Encapsulated Nutrients', zh: '微囊包埋', k: 'encapsulated 包埋 liposomal 脂质体 micro',
      fig: c(24, 24, 17) + c(24, 24, 12.5) + c(19.5, 20.5, 3.2) + c(29, 21.5, 2.8) + c(24.5, 29.5, 3.2),
      abs: c(24, 24, 17) + c(24, 24, 10) + dot(24, 24, 3.5) },
    { id: 'wire-burst', g: 'sphere', en: 'Energy Burst', zh: '能量迸发', k: 'energy 能量 burst 爆发 power',
      fig: c(24, 24, 8) + E(24, 24, 8, 2.5) + rays(24, 24, 12.5, 18, 12),
      abs: c(24, 24, 7) + rays(24, 24, 12, 18, 8) },

    // ---------- 层叠与柱体 ----------
    { id: 'wire-stack', g: 'stack', en: 'Layered Formula', zh: '多层配方', k: 'layer 层 stack 叠 formula',
      fig: E(24, 15, 16, 5.5) + E(24, 21, 16, 5.5) + E(24, 27, 16, 5.5) + E(24, 33, 16, 5.5),
      abs: E(24, 11, 17, 3.5) + E(24, 24, 17, 3.5) + E(24, 37, 17, 3.5) },
    { id: 'wire-cylinder', g: 'stack', en: 'Solid Foundation', zh: '稳固根基', k: 'foundation 基础 base cylinder 圆柱',
      fig: cyl(24, 12, 36, 15, 5, true) + E(24, 24, 15, 5),
      abs: cyl(24, 11, 37, 16, 5) },
    { id: 'wire-steps', g: 'stack', en: 'Step-by-Step Results', zh: '循序见效', k: 'gradual 逐步 build 积累 results',
      fig: E(24, 12, 6, 2) + E(24, 18.5, 10, 3) + E(24, 26, 13.5, 4) + E(24, 34.5, 17, 5),
      abs: E(24, 11, 7, 2.5) + E(24, 23, 12, 3.5) + E(24, 36, 17, 4.5) },
    { id: 'wire-growth', g: 'stack', en: 'Growth', zh: '持续增长', k: 'growth 增长 bar chart 柱状 progress',
      fig: cyl(11, 29, 40, 4.5, 1.6, true) + cyl(24, 20, 40, 4.5, 1.6, true) + cyl(37, 9, 40, 4.5, 1.6, true),
      abs: cyl(10, 29, 40, 4, 1.5) + cyl(24, 20, 40, 4, 1.5) + cyl(38, 9, 40, 4, 1.5) },
    { id: 'wire-capsule', g: 'stack', en: 'Capsule', zh: '胶囊', k: 'capsule 胶囊 3d',
      fig: rot(-40, rc(17, 6, 14, 36, 7) + E(24, 24, 7, 2.4) + E(24, 24, 3, 17)),
      abs: rot(-40, rc(16, 6, 16, 36, 8) + l(16, 24, 32, 24)) },
    { id: 'wire-tablet', g: 'stack', en: 'Tablet', zh: '片剂', k: 'tablet 片剂 pill disc',
      fig: cyl(24, 20, 28, 17, 6, true) + l(11, 20, 37, 20),
      abs: cyl(24, 19, 29, 17, 6) },
    { id: 'wire-coins', g: 'stack', en: 'Great Value', zh: '超值', k: 'value 超值 coin 硬币 save',
      fig: E(24, 12, 15, 5) + l(9, 12, 9, 33) + l(39, 12, 39, 33) + lowE(24, 19, 15, 5) + lowE(24, 26, 15, 5) + lowE(24, 33, 15, 5),
      abs: E(24, 12, 17, 6) + l(7, 12, 7, 32) + l(41, 12, 41, 32) + lowE(24, 22, 17, 6) + lowE(24, 32, 17, 6) },
    { id: 'wire-funnel', g: 'stack', en: 'Concentrated Formula', zh: '高浓缩', k: 'concentrate 浓缩 funnel 漏斗 extract',
      fig: E(24, 10, 17, 5) + E(24, 19, 10, 3) + l(7, 10, 21, 28) + l(41, 10, 27, 28) + l(21, 28, 21, 38) + l(27, 28, 27, 38) + E(24, 38, 3, 1),
      abs: E(24, 10, 17, 5.5) + l(7, 10, 21, 28) + l(41, 10, 27, 28) + l(21, 28, 21, 39) + l(27, 28, 27, 39) },
    { id: 'wire-cone', g: 'stack', en: 'Peak Performance', zh: '巅峰表现', k: 'peak 巅峰 performance cone 圆锥',
      fig: E(24, 36, 16, 5) + l(24, 7, 8, 36) + l(24, 7, 40, 36) + E(24, 7 + 29 * 0.45, 16 * 0.45, 5 * 0.45) + E(24, 7 + 29 * 0.72, 16 * 0.72, 5 * 0.72),
      abs: lowE(24, 36, 17, 5.5) + l(24, 6, 7, 36) + l(24, 6, 41, 36) },
    { id: 'wire-hourglass', g: 'stack', en: 'Time Release', zh: '缓释', k: 'time release 缓释 hourglass 沙漏 slow',
      fig: E(24, 8, 13, 3.5) + E(24, 40, 13, 3.5) + p('M11 8C11 18 22 20 22 24C22 28 11 30 11 40') + p('M37 8C37 18 26 20 26 24C26 28 37 30 37 40') + E(24, 34, 9.5, 2.4),
      abs: E(24, 8, 13, 4) + E(24, 40, 13, 4) + p('M11 8C11 18 21.5 20 21.5 24C21.5 28 11 30 11 40') + p('M37 8C37 18 26.5 20 26.5 24C26.5 28 37 30 37 40') },
    { id: 'wire-two-phase', g: 'stack', en: 'Dual-Phase Release', zh: '双相释放', k: 'dual phase 双相 bilayer 双层 release',
      fig: arc(24, 18.5, 13, 180, 360) + E(24, 18.5, 13, 3.5) + arc(24, 29.5, 13, 0, 180) + E(24, 29.5, 13, 3.5),
      abs: arc(24, 18, 14, 180, 360) + l(10, 18, 38, 18) + arc(24, 30, 14, 0, 180) + l(10, 30, 38, 30) },

    // ---------- 环与螺旋 ----------
    { id: 'wire-torus', g: 'ring', en: 'Energy Flow', zh: '能量循环', k: 'flow 循环 torus 圆环 donut energy',
      fig: E(24, 24, 18, 12) + E(24, 24, 14.5, 9) + p('M13 21Q24 32 35 21') + p('M16.5 24Q24 17 31.5 24'),
      abs: E(24, 24, 18, 12.5) + p('M12 20.5Q24 33 36 20.5') + p('M16 24Q24 16 32 24') },
    { id: 'wire-coil', g: 'ring', en: 'Longevity', zh: '长效抗衰', k: 'longevity 长寿 coil 螺旋 spring 弹簧',
      fig: coil(24, 7, 41, 13, 4.5, 4),
      abs: coil(24, 6, 42, 14, 5.5, 3) },
    { id: 'wire-spiral', g: 'ring', en: 'Continuous Support', zh: '持续作用', k: 'continuous 持续 spiral 螺线 sustained',
      fig: flatSpiral(24, 24, 2, 18, 3, 0.42),
      abs: flatSpiral(24, 24, 4, 18, 1.6, 0.6) },
    { id: 'wire-infinity', g: 'ring', en: 'Lasting Effect', zh: '持久有效', k: 'infinity 无限 lasting 持久 long',
      fig: lemn(24, 24, 19, 1.25) + lemn(24, 24, 13.5, 1.25),
      abs: lemn(24, 24, 19, 1.35) },
    { id: 'wire-gyro', g: 'ring', en: 'Adaptive Support', zh: '适应调节', k: 'adaptogen 适应原 gyroscope 陀螺 balance',
      fig: rot(-20, c(24, 24, 15) + E(24, 24, 15, 4.8) + E(24, 24, 5.5, 15) + l(24, 5, 24, 9) + l(24, 39, 24, 43)),
      abs: rot(-20, c(24, 24, 16) + E(24, 24, 16, 6) + l(24, 4, 24, 8)) },
    { id: 'wire-ritual', g: 'ring', en: 'Daily Ritual', zh: '每日坚持', k: 'daily 每日 routine 习惯 rhythm cycle',
      fig: E(24, 26, 18, 7) + c(24, 26, 5) + [0, 51.4, 102.9, 154.3, 205.7, 257.1, 308.6].map((d) => c(n(24 + 18 * Math.cos((d - 90) * RAD)), n(26 + 7 * Math.sin((d - 90) * RAD)), 2)).join(''),
      abs: E(24, 26, 18, 8) + dot(24, 26, 4) + dot(24, 18, 2.8) + dot(42 - 4.5, 31, 2.8) + dot(10.5, 31, 2.8) },
    { id: 'wire-vortex', g: 'ring', en: 'Rapid Absorption', zh: '快速吸收', k: 'fast 快速 absorption 吸收 vortex 漩涡',
      fig: E(24, 9, 17, 4.5) + E(25, 16, 13, 3.6) + E(23.5, 22.5, 9.5, 2.8) + E(25, 28, 6.5, 2) + E(24, 33, 4, 1.3) + p('M24 34.3C24 37 22.5 39 21 41'),
      abs: E(24, 10, 17, 5) + E(25, 22, 10.5, 3.3) + E(23.5, 32, 5, 1.8) + p('M23.5 33.8C23.5 37 22.5 39.5 21 42') },
    { id: 'wire-ripple', g: 'ring', en: 'Deep Hydration', zh: '深层补水', k: 'hydration 补水 ripple 涟漪 water',
      fig: drop(24, 5, 4.5) + E(24, 31, 18, 7) + E(24, 31, 12, 4.6) + E(24, 31, 6, 2.3),
      abs: drop(24, 5, 5) + E(24, 32, 18, 7.5) + E(24, 32, 8, 3) },
    { id: 'wire-target', g: 'ring', en: 'Targeted Support', zh: '精准靶向', k: 'target 靶向 precise 精准 aim',
      fig: E(19, 24, 7, 17) + E(19, 24, 4.6, 11) + E(19, 24, 2.2, 5) + arrow(41, 12, 20.5, 24, 5),
      abs: E(18, 24, 8, 17) + E(18, 24, 3, 6) + arrow(41, 12, 20, 24, 5.5) },

    // ---------- 多面体与晶体 ----------
    { id: 'wire-cube', g: 'poly', en: 'Stable Formula', zh: '稳定配方', k: 'stable 稳定 cube 立方 structure',
      fig: cube(24, 24, 17, true),
      abs: cube(24, 24, 17) },
    { id: 'wire-crystal', g: 'poly', en: 'Purity', zh: '纯净', k: 'pure 纯净 crystal 晶体 clean',
      fig: octa(24, 24, 18, 15, true),
      abs: octa(24, 24, 18, 15) },
    { id: 'wire-pyramid', g: 'poly', en: 'Strength', zh: '强韧', k: 'strength 强韧 pyramid 金字塔 solid',
      fig: seg([24, 6], [7, 31]) + seg([24, 6], [20, 41]) + seg([24, 6], [41, 31]) + line([[7, 31], [20, 41], [41, 31]]) + seg([24, 6], [28, 24]) + line([[7, 31], [28, 24], [41, 31]]),
      abs: line([[24, 6], [7, 31], [20, 41], [41, 31]], true) + seg([24, 6], [20, 41]) },
    { id: 'wire-icosa', g: 'poly', en: 'Advanced Formula', zh: '进阶配方', k: 'advanced 进阶 geodesic 多面体 science',
      fig: icosa(24, 24, 18, 9, true),
      abs: icosa(24, 24, 18, 8.5) },
    { id: 'wire-prism', g: 'poly', en: 'Full Spectrum', zh: '全谱', k: 'full spectrum 全谱 prism 棱柱',
      fig: line([[7, 38], [29, 38], [18, 18]], true) + line([[19, 30], [41, 30], [30, 10]], true) + seg([18, 18], [30, 10]) + seg([29, 38], [41, 30]) + seg([7, 38], [19, 30]),
      abs: line([[7, 38], [29, 38], [18, 18]], true) + line([[18, 18], [30, 10], [41, 30], [29, 38]]) },
    { id: 'wire-hexprism', g: 'poly', en: 'Mineral Rich', zh: '富含矿物', k: 'mineral 矿物 hexagonal 六棱柱 column',
      fig: (() => {
        const P = (d, y) => [24 + 13 * Math.cos(d * RAD), y + 4.5 * Math.sin(d * RAD)], ds = [0, 60, 120, 180, 240, 300];
        return line(ds.map((d) => P(d, 10)), true) + line(ds.map((d) => P(d, 38)), true) + ds.map((d) => seg(P(d, 10), P(d, 38))).join('');
      })(),
      abs: (() => {
        const P = (d, y) => [24 + 14 * Math.cos(d * RAD), y + 5 * Math.sin(d * RAD)], ds = [0, 60, 120, 180, 240, 300];
        return line(ds.map((d) => P(d, 10)), true) + line([0, 60, 120, 180].map((d) => P(d, 37))) + [0, 60, 120, 180].map((d) => seg(P(d, 10), P(d, 37))).join('');
      })() },
    { id: 'wire-tetra', g: 'poly', en: 'Triple Action', zh: '三效合一', k: 'triple 三重 tetrahedron 四面体 3 in 1',
      fig: line([[24, 7], [8, 34], [26, 41], [40, 32]], true) + seg([24, 7], [26, 41]) + seg([8, 34], [40, 32]),
      abs: line([[24, 7], [8, 34], [26, 41], [40, 32]], true) + seg([24, 7], [26, 41]) },
    { id: 'wire-gem', g: 'poly', en: 'Premium Quality', zh: '优质之选', k: 'premium 优质 gem 宝石 diamond',
      fig: p('M14 11H34L42 20L24 41L6 20Z') + l(6, 20, 42, 20) + line([[14, 11], [19, 20], [24, 11], [29, 20], [34, 11]]) + line([[19, 20], [24, 41], [29, 20]]),
      abs: p('M14 11H34L42 20L24 41L6 20Z') + l(6, 20, 42, 20) + line([[17, 20], [24, 41], [31, 20]]) },

    // ---------- 曲面与波纹 ----------
    { id: 'wire-wavemesh', g: 'wave', en: 'Soothing Support', zh: '舒缓', k: 'soothing 舒缓 calm wave 波浪 surface',
      fig: [14, 19, 24, 29, 34].map((y, i) => wave(6, 42, y, 4, 1, i * 0.45)).join(''),
      abs: [14, 24, 34].map((y, i) => wave(6, 42, y, 4, 1, i * 0.7)).join('') },
    { id: 'wire-ribbon', g: 'wave', en: 'Flexibility', zh: '灵活柔韧', k: 'flexible 柔韧 ribbon 丝带 twist',
      fig: wave(6, 42, 24, 8, 1, 0) + wave(6, 42, 24, 8, 1, Math.PI) +
        [10.5, 15, 19.5, 28.5, 33, 37.5].map((x) => { const t = (x - 6) / 36, y = 8 * Math.sin(t * 2 * Math.PI); return l(x, 24 + y, x, 24 - y); }).join(''),
      abs: wave(6, 42, 24, 9, 1, 0) + wave(6, 42, 24, 9, 1, Math.PI) + l(15, 15, 15, 33) + l(33, 15, 33, 33) },
    { id: 'wire-plane', g: 'wave', en: 'Mind-Body Balance', zh: '身心平衡', k: 'mind body 身心 balance 平衡 grounded',
      fig: c(24, 16, 9) + E(24, 16, 9, 2.7) + line([[6, 38], [16, 30], [42, 30], [32, 38]], true) + l(11, 34, 37, 34) + l(19, 38, 29, 30),
      abs: c(24, 15, 9) + line([[6, 38], [16, 30], [42, 30], [32, 38]], true) },
    { id: 'wire-rhythm', g: 'wave', en: 'Natural Rhythm', zh: '自然节律', k: 'rhythm 节律 circadian sleep cycle wave',
      fig: c(24, 24, 17) + E(24, 24, 17, 5.2) + wave(7, 41, 24, 7, 1, Math.PI),
      abs: c(24, 24, 17) + wave(7, 41, 24, 7, 1, Math.PI) },
    { id: 'wire-bowl', g: 'wave', en: 'Gentle on Stomach', zh: '温和不刺激', k: 'gentle 温和 stomach 肠胃 bowl 碗',
      fig: E(24, 18, 17, 5) + arc(24, 18, 17, 0, 180) + E(24, 26, Math.sqrt(17 * 17 - 64), 4.4) + lowE(24, 18, 6.5, 17),
      abs: E(24, 17, 17, 5.5) + arc(24, 17, 17, 0, 180) },
    { id: 'wire-drop', g: 'wave', en: 'Pure Essence', zh: '纯净精华', k: 'essence 精华 drop 水滴 liquid',
      fig: drop(24, 7, 11) + E(24, 25.7, 11, 3.3) + p('M24 7C24 13.5 29.5 19 29.5 25.7C29.5 32 27 36.7 24 36.7'),
      abs: drop(24, 6, 11.5) + E(24, 25.6, 11.5, 3.8) },
    { id: 'wire-shell', g: 'wave', en: 'Natural Harmony', zh: '自然和谐', k: 'harmony 和谐 golden 黄金比例 spiral shell 贝壳',
      fig: curve((t) => { const a = t * 6 * Math.PI, r = 17.5 * Math.exp(0.14 * (a - 6 * Math.PI)); return [24 + r * Math.cos(a), 24 + r * Math.sin(a)]; }, 0, 1, 220),
      abs: curve((t) => { const a = t * 4.5 * Math.PI, r = 17.5 * Math.exp(0.17 * (a - 4.5 * Math.PI)); return [24 + r * Math.cos(a), 24 + r * Math.sin(a)]; }, 0, 1, 170) },
  ]);
})();
