// 工作台：状态、画廊、右侧面板、导出、本地自动保存
(function () {
  const ICN = window.ICN;
  const KEY = 'icon-fastbuilder-v1';
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  const COLORS = ['#000000', '#3b4a2b', '#1f3a5f', '#0f766e', '#7a2e2e', '#b08d3c', '#6b4fa0', '#d9480f', '#ffffff'];

  const DEFAULTS = {
    type: 'attr', group: 'all', q: '', style: 'minimal', active: null,
    color: '#000000', label: true, font: 'auto', upper: 'auto', sealBottom: '',
    px: 1024, bg: 'white', bgColor: '#2f2f2f', pad: 6, square: true, previewBg: 'white', batchStyles: 'current',
    ringTop: '', ringBottom: '', ringMid: '', ringIcon: '', ringScale: 1,   // 环绕文字
    boxTop: '', boxMain: '', boxSub: '', boxSmall: '', boxMid: '', boxIcon: '', boxFont: 'auto',   // 方框徽章
    perStyle: {},   // 风格 id -> { sw, frame, glyph }
    labels: {},     // icon id -> 自定义标签文字
  };
  let state = Object.assign({}, DEFAULTS);
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved) state = Object.assign(state, saved);
  } catch (e) { /* 本地存储不可用就用默认值 */ }
  const checked = new Set();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 忽略 */ }
  }
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  const byId = (id) => ICN.ICONS.find((i) => i.id === id);
  const BOX_KEYS = ['boxTop', 'boxMain', 'boxSub', 'boxSmall', 'boxMid'];
  function styleOpt(styleId) {
    const st = ICN.getStyle(styleId), o = state.perStyle[styleId] || {};
    return { sw: o.sw || st.sw, frame: ICN.FRAMES[o.frame] ? o.frame : st.frame, glyph: o.glyph || st.glyph };
  }
  // 渲染选项。full=true 用于预览和导出（带标签、留白、底色）
  function opts(icon, styleId, full) {
    const so = styleOpt(styleId);
    const o = { color: state.color, sw: so.sw, frame: so.frame, glyph: so.glyph, labelText: state.labels[icon.id] || '', sealBottom: state.sealBottom,
      ringTop: state.ringTop.trim(), ringBottom: state.ringBottom.trim(), ringMid: state.ringMid.trim(), ringIcon: state.ringIcon, ringScale: state.ringScale,
      boxTop: state.boxTop.trim(), boxMain: state.boxMain.trim(), boxSub: state.boxSub.trim(), boxSmall: state.boxSmall.trim(), boxMid: state.boxMid.trim(), boxIcon: state.boxIcon,
      font: icon.box ? state.boxFont : state.font, upper: state.upper === 'auto' ? 'auto' : state.upper === 'yes' };
    if (!full) return Object.assign(o, { pad: 3 });
    return Object.assign(o, {
      label: state.label,
      pad: state.pad, square: state.square,
    });
  }
  const bgFill = () => (state.bg === 'white' ? '#ffffff' : state.bg === 'custom' ? state.bgColor : null);
  function exportRender(icon, styleId) {
    return ICN.render(icon, styleId, Object.assign(opts(icon, styleId, true), { px: state.px, bg: bgFill() }));
  }

  function filtered() {
    const q = state.q.trim().toLowerCase();
    return ICN.ICONS.filter((i) =>
      i.type === state.type &&
      (state.group === 'all' || i.g === state.group) &&
      (!q || (i.en + ' ' + i.zh + ' ' + (i.k || '') + ' ' + i.id).toLowerCase().indexOf(q) >= 0));
  }

  // ---------- 画廊 ----------
  function renderGallery() {
    const list = filtered();
    const groups = ICN.GROUPS[state.type];
    let html = '';
    groups.forEach((grp) => {
      const items = list.filter((i) => i.g === grp.id);
      if (!items.length) return;
      html += '<h3>' + esc(grp.name) + '（' + items.length + '）</h3>';
      items.forEach((i) => {
        html += '<button class="cell' + (i.id === state.active ? ' on' : '') + '" data-id="' + i.id + '">' +
          '<input type="checkbox" title="勾选后可批量导出"' + (checked.has(i.id) ? ' checked' : '') + '>' +
          '<span class="art">' + ICN.render(i, state.style, opts(i, state.style, false)).svg + '</span>' +
          '<span class="en">' + esc(i.en) + '</span><span class="zh">' + esc(i.zh) + '</span></button>';
      });
    });
    const gal = $('#gallery');
    gal.innerHTML = html || '<div class="empty">没有匹配的 icon</div>';
    gal.classList.toggle('picking', checked.size > 0);
    // 颜色很浅（比如白色）时画廊换深色底，不然看不见
    const n = parseInt(state.color.slice(1), 16);
    gal.classList.toggle('dark', (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) > 200);
    const nRing = ICN.ICONS.filter((i) => i.ring).length, nBox = ICN.ICONS.filter((i) => i.box).length;
    $('#count').textContent = '共 ' + (ICN.ICONS.length - nRing - nBox) + ' 个 icon + ' + nRing + ' 个环绕模板 + ' + nBox + ' 个方框徽章 × ' + ICN.STYLES.length + ' 种风格，当前列表 ' + list.length + ' 个';
    renderBatchInfo();
  }
  function renderBatchInfo() {
    const n = checked.size || filtered().length;
    const k = state.batchStyles === 'all' ? ICN.STYLES.length : 1;
    $('#checkedInfo').textContent = checked.size ? '已勾选 ' + checked.size + ' 个' : '';
    $('#batchHint').textContent = (checked.size ? '导出已勾选的 ' + n + ' 个' : '未勾选时导出当前列表全部 ' + n + ' 个') + '，共 ' + n * k + ' 张 PNG';
  }

  // ---------- 右侧 ----------
  function renderPanel() {
    const icon = byId(state.active);
    if (!icon) return;
    $('#curName').textContent = icon.en;
    $('#curZh').textContent = icon.zh;
    $('#variants').innerHTML = ICN.STYLES.map((st) =>
      '<button data-style="' + st.id + '"' + (st.id === state.style ? ' class="on"' : '') + '><span class="art">' +
      ICN.render(icon, st.id, opts(icon, st.id, false)).svg + '</span>' + st.name + '</button>').join('');
    const r = ICN.render(icon, state.style, Object.assign(opts(icon, state.style, true), { bg: state.bg === 'custom' ? state.bgColor : null }));
    $('#preview').innerHTML = r.svg;
    $('#previewWrap').className = 'preview-wrap bg-' + state.previewBg;
    const k = state.px / Math.max(r.w, r.h);
    $('#sizeInfo').textContent = '导出 ' + Math.round(r.w * k) + ' × ' + Math.round(r.h * k) + ' px';

    const so = styleOpt(state.style);
    $('#frame').value = so.frame;
    $('#glyph').value = so.glyph;
    $('#bgColorRow').hidden = state.bg !== 'custom';
    $('#sw').value = so.sw;
    $('#swOut').textContent = so.sw;
    const ring = icon.ring, box = !!icon.box, tpl = !!ring || box;
    $('#sealRow').hidden = tpl || so.frame !== 'seal';
    $('#frameRow').hidden = $('#labelCheck').hidden = $('#labelTextRow').hidden = tpl;
    $('#ringRows').hidden = !ring;
    $('#boxRows').hidden = !box;
    $('#fontRow').hidden = box;
    $('#ringScaleOut').textContent = Math.round(state.ringScale * 100) + '%';
    $('#textTitle').textContent = ring ? '环绕文字' : box ? '徽章文字' : '文字标签';
    if (box) {
      const def = icon.def || {}, user = BOX_KEYS.some((k) => state[k].trim());
      $$('#boxRows [data-slot]').forEach((row) => {
        const slot = row.dataset.slot;
        row.hidden = icon.slots.indexOf(slot) < 0;
        row.querySelector('textarea').placeholder = user ? '' : def[slot] || '';
      });
      $('#boxIconRow').hidden = !icon.usesIcon;
      $('#boxIcon').options[0].textContent = '模板默认（' + ((byId(icon.icon) || {}).en || '无') + '）';
    }
    if (ring) {
      const def = icon.def || {};
      $('[data-set="ringTop"]').placeholder = def.top || '';
      $('[data-set="ringBottom"]').placeholder = state.ringTop.trim() ? '' : def.bottom || '';
      $('[data-set="ringMid"]').placeholder = def.mid || '';
      $('#ringMidRow').hidden = ring !== 'center';
      $('#ringIconRow').hidden = ring === 'center' || ring === 'split' || ring === 'split-border';
      $('#ringIcon').options[0].textContent = '模板默认（' + ((byId(icon.center) || {}).en || '—') + '）';
    }
    const lt = $('#labelText');
    if (document.activeElement !== lt) lt.value = state.labels[icon.id] || '';
    lt.placeholder = icon.en;
    if (document.activeElement !== $('#hex')) $('#hex').value = state.color;
    $$('.swatch').forEach((b) => b.classList.toggle('on', b.dataset.color === state.color));
  }
  function renderTabs() {
    $$('#typeTabs button').forEach((b) => b.classList.toggle('on', b.dataset.type === state.type));
    $$('#styleTabs button').forEach((b) => b.classList.toggle('on', b.dataset.style === state.style));
    const sel = $('#group');
    sel.innerHTML = '<option value="all">全部分组</option>' +
      ICN.GROUPS[state.type].map((g) => '<option value="' + g.id + '">' + esc(g.name) + '</option>').join('');
    if (!ICN.GROUPS[state.type].some((g) => g.id === state.group)) state.group = 'all';
    sel.value = state.group;
  }
  function ensureActive() {
    const list = filtered();
    if (!byId(state.active)) state.active = (list[0] || ICN.ICONS[0]).id;
  }
  function refresh(what) {
    ensureActive();
    if (what !== 'panel') renderGallery();
    renderPanel();
    save();
  }

  // ---------- 初始化控件 ----------
  if (!ICN.TYPES.some((t) => t.id === state.type)) state.type = 'attr';
  $('#typeTabs').innerHTML = ICN.TYPES.map((t) => '<button data-type="' + t.id + '">' + t.name + '</button>').join('');
  $('#styleTabs').innerHTML = ICN.STYLES.map((s) => '<button data-style="' + s.id + '">' + s.name + '</button>').join('');
  $('#frame').innerHTML = Object.keys(ICN.FRAMES).map((id) => '<option value="' + id + '">' + ICN.FRAMES[id].name + '</option>').join('');
  const fontOpts = ICN.FONTS.map((f) => '<option value="' + f.id + '">' + f.name + '</option>').join('');
  $('#font').innerHTML = '<option value="auto">跟随风格</option>' + fontOpts;
  $('#boxFont').innerHTML = '<option value="auto">模板默认（粗体 + 窄体混排）</option>' + fontOpts;
  $('#swatches').innerHTML = COLORS.map((c) => '<button class="swatch" data-color="' + c + '" style="background:' + c + '" title="' + c + '"></button>').join('');
  $('#search').value = state.q;
  $('#ringIcon').innerHTML = $('#boxIcon').innerHTML = '<option value="">模板默认</option><option value="none">不要图标</option>' +
    ICN.TYPES.filter((t) => t.id !== 'ring' && t.id !== 'box').map((t) => '<optgroup label="' + t.name + '">' +
      ICN.ICONS.filter((i) => i.type === t.id).map((i) => '<option value="' + i.id + '">' + esc(i.en + '（' + i.zh + '）') + '</option>').join('') +
      '</optgroup>').join('');

  // data-set 控件：值直接写进 state
  $$('[data-set]').forEach((el) => {
    const key = el.dataset.set, type = el.dataset.type;
    if (type === 'bool') el.checked = !!state[key]; else el.value = state[key];
    el.addEventListener(el.tagName === 'SELECT' || type === 'bool' ? 'change' : 'input', () => {
      state[key] = type === 'bool' ? el.checked : type === 'num' ? +el.value : el.value;
      if (key === 'batchStyles') { renderBatchInfo(); save(); return; }
      refresh(key === 'color' || key === 'font' || key === 'upper' || key.indexOf('ring') === 0 || key.indexOf('box') === 0 ? 'all' : 'panel');
    });
  });

  $('#typeTabs').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    state.type = b.dataset.type;
    state.group = 'all';
    state.active = null;
    renderTabs();
    refresh();
  });
  function setStyle(id) {
    state.style = id;
    renderTabs();
    refresh();
  }
  $('#styleTabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setStyle(b.dataset.style); });
  $('#variants').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setStyle(b.dataset.style); });
  $('#group').addEventListener('change', (e) => { state.group = e.target.value; refresh(); });
  $('#search').addEventListener('input', (e) => { state.q = e.target.value; refresh(); });

  $('#gallery').addEventListener('click', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell) return;
    const id = cell.dataset.id;
    if (e.target.tagName === 'INPUT') {
      if (e.target.checked) checked.add(id); else checked.delete(id);
      $('#gallery').classList.toggle('picking', checked.size > 0);
      renderBatchInfo();
      return;
    }
    state.active = id;
    $$('.cell.on').forEach((c) => c.classList.remove('on'));
    cell.classList.add('on');
    refresh('panel');
  });
  $('#btnCheckAll').addEventListener('click', () => { filtered().forEach((i) => checked.add(i.id)); renderGallery(); });
  $('#btnCheckNone').addEventListener('click', () => { checked.clear(); renderGallery(); });

  $('#swatches').addEventListener('click', (e) => {
    const b = e.target.closest('.swatch');
    if (!b) return;
    state.color = b.dataset.color;
    $('[data-set="color"]').value = state.color;
    refresh();
  });
  $('#hex').addEventListener('input', (e) => {
    let v = e.target.value.trim();
    if (v[0] !== '#') v = '#' + v;
    if (!/^#[0-9a-f]{6}$/i.test(v)) return;
    state.color = v.toLowerCase();
    $('[data-set="color"]').value = state.color;
    refresh();
  });
  function setStyleOpt(key, val) {
    state.perStyle[state.style] = Object.assign({}, state.perStyle[state.style], { [key]: val });
    refresh();
  }
  $('#frame').addEventListener('change', (e) => setStyleOpt('frame', e.target.value));
  $('#glyph').addEventListener('change', (e) => setStyleOpt('glyph', e.target.value));
  $('#sw').addEventListener('input', (e) => setStyleOpt('sw', +e.target.value));
  $('#ringScaleReset').addEventListener('click', () => { state.ringScale = 1; $('[data-set="ringScale"]').value = 1; refresh(); });
  $('#swReset').addEventListener('click', () => { delete state.perStyle[state.style]; refresh(); });
  $('#labelText').addEventListener('input', (e) => {
    const v = e.target.value.trim();
    if (v) state.labels[state.active] = v; else delete state.labels[state.active];
    refresh('panel');
  });

  // ---------- 导出 ----------
  const fileBase = (icon, styleId) => icon.id + '_' + styleId;
  $('#btnCopy').addEventListener('click', () => {
    const icon = byId(state.active);
    ICN.copyPNG(exportRender(icon, state.style)).then(() => toast('已复制，可直接粘贴到 Canva'), (err) => toast(err.message || '复制失败'));
  });
  $('#btnPNG').addEventListener('click', () => {
    const icon = byId(state.active);
    ICN.toPNGBlob(exportRender(icon, state.style)).then((b) => ICN.download(b, fileBase(icon, state.style) + '.png'), (err) => toast(err.message));
  });
  $('#btnSVG').addEventListener('click', () => {
    const icon = byId(state.active);
    ICN.download(new Blob([exportRender(icon, state.style).svg], { type: 'image/svg+xml' }), fileBase(icon, state.style) + '.svg');
  });
  $('#btnZip').addEventListener('click', async () => {
    const icons = checked.size ? ICN.ICONS.filter((i) => checked.has(i.id)) : filtered();
    const styles = state.batchStyles === 'all' ? ICN.STYLES.map((s) => s.id) : [state.style];
    const jobs = [];
    icons.forEach((icon) => styles.forEach((sid) => {
      jobs.push({ name: (styles.length > 1 ? sid + '/' : '') + fileBase(icon, sid) + '.png', render: () => exportRender(icon, sid) });
    }));
    if (!jobs.length) return toast('没有可导出的 icon');
    const btn = $('#btnZip');
    btn.disabled = true;
    try {
      const blob = await ICN.zipPNGs(jobs, (done, total) => { btn.textContent = '生成中 ' + done + ' / ' + total; });
      ICN.download(blob, 'icons_' + (styles.length > 1 ? 'all-styles' : state.style) + '_' + jobs.length + '.zip');
      toast('已导出 ' + jobs.length + ' 张 PNG');
    } catch (err) {
      toast(err.message || '导出失败');
    }
    btn.disabled = false;
    btn.textContent = '批量导出 ZIP';
  });

  ICN.app = { state: state, exportRender: exportRender, byId: byId, refresh: refresh };
  renderTabs();
  refresh();
})();
