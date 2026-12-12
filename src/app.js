'use strict';

const $ = (id) => document.getElementById(id);

/* ============================================================================
 * Icons & Static Configuration
 * ========================================================================== */
const iconPaths = {
  album: '<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M12 14l2-3 2 2 2-3M3 7h4M3 12h4M3 17h4"/>',
  undo: '<path d="M8 5 3 10l5 5M4 10h9a6 6 0 0 1 0 12" transform="translate(1 -2)"/>',
  redo: '<path d="m16 5 5 5-5 5m4-5h-9a6 6 0 0 0 0 12" transform="translate(-1 -2)"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2.2c-1.4 1-1.7 1.2-1.7 2.7m0 2.1v.8"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  frame: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m5.5 16 4.8-5 3.3 3 2.7-2.5 2.2 2"/><circle cx="15.5" cy="8.5" r="1"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  move: '<path d="M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',
  slide: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 12h12m-9-3-3 3 3 3m6-6 3 3-3 3"/>',
  sparkles: '<path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3ZM5 17l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Zm14-1 .6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5Z"/>',
  shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>'
};

document.querySelectorAll('[data-icon]').forEach((el) => {
  el.innerHTML = '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">' + iconPaths[el.dataset.icon] + '</svg>';
});

const layoutDefs = [
  {
    id: 'feature',
    label: 'Left',
    title: 'Spotlight on left',
    svg: '<rect x="2" y="2" width="20" height="24" rx="1.5"/><rect x="25" y="2" width="13" height="10.5" rx="1.5"/><rect x="25" y="15.5" width="13" height="10.5" rx="1.5"/>'
  },
  {
    id: 'right',
    label: 'Right',
    title: 'Spotlight on right',
    svg: '<rect x="2" y="2" width="13" height="10.5" rx="1.5"/><rect x="2" y="15.5" width="13" height="10.5" rx="1.5"/><rect x="18" y="2" width="20" height="24" rx="1.5"/>'
  },
  {
    id: 'top',
    label: 'Top',
    title: 'Spotlight at top',
    svg: '<rect x="2" y="2" width="36" height="13" rx="1.5"/><rect x="2" y="18" width="16.5" height="8" rx="1.5"/><rect x="21.5" y="18" width="16.5" height="8" rx="1.5"/>'
  },
  {
    id: 'bottom',
    label: 'Bottom',
    title: 'Spotlight at bottom',
    svg: '<rect x="2" y="2" width="16.5" height="8" rx="1.5"/><rect x="21.5" y="2" width="16.5" height="8" rx="1.5"/><rect x="2" y="13" width="36" height="13" rx="1.5"/>'
  },
  {
    id: 'grid',
    label: 'Grid',
    title: 'Grid',
    svg: '<rect x="2" y="2" width="16.5" height="10.5" rx="1.5"/><rect x="21.5" y="2" width="16.5" height="10.5" rx="1.5"/><rect x="2" y="15.5" width="16.5" height="10.5" rx="1.5"/><rect x="21.5" y="15.5" width="16.5" height="10.5" rx="1.5"/>'
  },
  {
    id: 'rows',
    label: 'Rows',
    title: 'Rows',
    svg: '<rect x="2" y="2" width="36" height="6.5" rx="1.5"/><rect x="2" y="10.75" width="36" height="6.5" rx="1.5"/><rect x="2" y="19.5" width="36" height="6.5" rx="1.5"/>'
  },
  {
    id: 'columns',
    label: 'Columns',
    title: 'Columns',
    svg: '<rect x="2" y="2" width="10" height="24" rx="1.5"/><rect x="15" y="2" width="10" height="24" rx="1.5"/><rect x="28" y="2" width="10" height="24" rx="1.5"/>'
  }
];

const validLayouts = new Set(layoutDefs.map((d) => d.id));

const monthNames = Array.from({ length: 12 }, (_, i) =>
  new Intl.DateTimeFormat('en-AU', { month: 'long' }).format(new Date(2027, i, 1))
);
const pageNames = ['Cover', ...monthNames];

const sliders = [
  ['zoom', 'Photo zoom', 100, 400],
  ['brightness', 'Brightness', 50, 150],
  ['contrast', 'Contrast', 50, 150],
  ['saturation', 'Saturation', 0, 200]
];

const bgSwatches = [
  ['#fffef8', 'Ivory'],
  ['#ffffff', 'White'],
  ['#e6dbc4', 'Sand'],
  ['#223b30', 'Forest']
];

const LOW_DPI = 150;
const SOFT_DPI = 200;
const SNAP_TOL = 0.012;
const MOBILE_SAFE_PIXELS = 16_000_000;

/* ============================================================================
 * Application State
 * ========================================================================== */
let state = {
  width: 12,
  height: 12,
  format: '1',
  month: '',
  layout: 'feature',
  spacing: 1.5,
  radius: 0,
  border: 0,
  bg: '#fffef8',
  caption: '',
  captionPos: 'bottom',
  frames: [],
  manual: false
};

const assets = new Map();
const past = [];
const future = [];
const samples = [];

let nextId = 1;
let selected = null;
let mode = 'move';
let tab = 'layout';
let busy = false;
let drag = null;
let pinch = null;
let scheduled = 0;
let rangeStart = null;
let wheelStart = null;
let wheelTimer = 0;
let pair = null;
let dirty = false;
let snapGuides = { v: [], h: [] };
let draggingThumbId = null;
const activePointers = new Map();

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

/* ============================================================================
 * UI Initialization
 * ========================================================================== */
function populatePageSelect(selectEl) {
  selectEl.replaceChildren();
  selectEl.add(new Option('Choose page…', ''));
  for (const name of pageNames) {
    selectEl.add(new Option(name, name));
  }
}

populatePageSelect($('month'));
populatePageSelect($('exportMonthSelect'));

for (const def of layoutDefs) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'layout';
  btn.dataset.layout = def.id;
  btn.title = def.title;
  btn.setAttribute('aria-pressed', 'false');
  btn.innerHTML = '<svg aria-hidden="true" viewBox="0 0 40 28">' + def.svg + '</svg><span>' + def.label + '</span>';
  btn.onclick = () => {
    if (busy) return;
    change(() => {
      state.layout = def.id;
      layoutFrames(state.frames, state.layout, { smartFit: false });
      state.manual = false;
      pair = null;
    });
  };
  $('layoutGrid').append(btn);
}

for (const [key, name, min, max] of sliders) {
  $('sliders').insertAdjacentHTML(
    'beforeend',
    '<div class="row"><label for="' + key + '">' + name + '</label><output id="' + key + 'Val" class="value"></output></div>' +
    '<input type="range" id="' + key + '" min="' + min + '" max="' + max + '" title="Double-click to reset to 100%">'
  );
}

for (const [k, label] of [['x', 'Left'], ['y', 'Top'], ['w', 'Width'], ['h', 'Height']]) {
  $('coords').insertAdjacentHTML(
    'beforeend',
    '<label>' + label + ' (%)<input class="field" id="coord' + k + '" type="number" min="0" max="100" step="0.1"></label>'
  );
}

for (const [col, label] of bgSwatches) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'swatch';
  b.style.background = col;
  b.dataset.color = col;
  b.title = b.ariaLabel = label;
  b.onclick = () => change(() => { state.bg = col; });
  $('swatches').append(b);
}
$('swatches').insertAdjacentHTML(
  'beforeend',
  '<label class="customColor" title="Custom background colour">+<input id="color" type="color" aria-label="Custom background colour"></label>'
);

function notice(msg) {
  $('notice').textContent = msg;
  $('notice').hidden = !msg;
}

function active() {
  return state.frames.find((f) => f.id === selected);
}

function snap() {
  return JSON.stringify(state);
}

function remember(before) {
  if (before !== snap()) {
    past.push(before);
    if (past.length > 40) past.shift();
    future.length = 0;
    dirty = state.frames.length > 0;
    prune();
    scheduleDraftSave();
  }
}

function prune() {
  const used = new Set(state.frames.map((f) => f.id));
  for (const entry of [...past, ...future]) {
    for (const f of JSON.parse(entry).frames) used.add(f.id);
  }
  for (const [id, a] of assets) {
    if (!used.has(id)) {
      URL.revokeObjectURL(a.url);
      assets.delete(id);
    }
  }
}

function change(fn) {
  const before = snap();
  fn();
  remember(before);
  sync();
}

function restore(from, to) {
  if (!from.length || busy || drag || pinch) return;
  pair = null;
  to.push(snap());
  state = JSON.parse(from.pop());
  dirty = state.frames.length > 0;
  if (!active()) {
    selected = null;
    tab = 'layout';
  }
  scheduleDraftSave();
  sync();
}

function baseFrame(id) {
  return {
    id,
    x: 0,
    y: 0,
    w: 1,
    h: 1,
    zoom: 100,
    panX: 0.5,
    panY: 0.5,
    turn: 0,
    brightness: 100,
    contrast: 100,
    saturation: 100
  };
}

function isFrameDefault(f) {
  return (
    f.zoom === 100 &&
    Math.abs(f.panX - 0.5) < 0.001 &&
    Math.abs(f.panY - 0.5) < 0.001 &&
    f.turn === 0 &&
    f.brightness === 100 &&
    f.contrast === 100 &&
    f.saturation === 100
  );
}

/* ============================================================================
 * Geometry, Layouts & Print DPI
 * ========================================================================== */
function contentArea(W, H) {
  const text = (state.caption || '').trim();
  if (!text) return { x: 0, y: 0, w: W, h: H, capH: 0 };
  const capH = Math.min(H * 0.095, Math.max(H * 0.068, Math.min(W, H) * 0.078));
  if (state.captionPos === 'top') {
    return { x: 0, y: capH, w: W, h: H - capH, capH };
  }
  return { x: 0, y: 0, w: W, h: H - capH, capH };
}

function rect(f, W, H) {
  const area = contentArea(W, H);
  const s = (state.spacing / 100) * Math.min(W, H);
  const innerW = Math.max(1e-6, area.w - s);
  const innerH = Math.max(1e-6, area.h - s);
  const dx = Math.min(s / 2, f.w * innerW * 0.23);
  const dy = Math.min(s / 2, f.h * innerH * 0.23);
  return {
    x: area.x + s / 2 + f.x * innerW + dx,
    y: area.y + s / 2 + f.y * innerH + dy,
    w: Math.max(1e-6, f.w * innerW - 2 * dx),
    h: Math.max(1e-6, f.h * innerH - 2 * dy)
  };
}

function sourceBox(f, a, w, h) {
  const odd = f.turn % 2;
  const iw = odd ? a.h : a.w;
  const ih = odd ? a.w : a.h;
  const scale = Math.max(w / iw, h / ih) * (f.zoom / 100);
  return {
    iw,
    ih,
    scale,
    overflowX: Math.max(0, iw * scale - w),
    overflowY: Math.max(0, ih * scale - h)
  };
}

function frameDPI(f, a) {
  if (!f || !a) return 300;
  const r = rect(f, state.width, state.height);
  const g = sourceBox(f, a, r.w * 300, r.h * 300);
  if (!Number.isFinite(g.scale) || g.scale <= 0) return 300;
  return Math.round(300 / g.scale);
}

function getLowDpiFrames() {
  const results = [];
  for (const f of state.frames) {
    const a = assets.get(f.id);
    if (!a) continue;
    const dpi = frameDPI(f, a);
    if (dpi < LOW_DPI) results.push({ frame: f, asset: a, dpi });
  }
  return results;
}

function computeSlots(n, layout) {
  if (!n) return [];
  const slots = Array.from({ length: n }, () => ({ x: 0, y: 0, w: 1, h: 1 }));
  const place = (i, x, y, w, h) => Object.assign(slots[i], { x, y, w, h });

  function grid(start, count, x, y, w, h, cols) {
    const rows = Math.ceil(count / cols);
    for (let r = 0; r < rows; r++) {
      const cells = Math.min(cols, count - r * cols);
      for (let c = 0; c < cells; c++) {
        place(start + r * cols + c, x + (c * w) / cells, y + (r * h) / rows, w / cells, h / rows);
      }
    }
  }

  if (n === 1) return slots;

  if (['right', 'top', 'bottom', 'columns'].includes(layout)) {
    const base = computeSlots(n, layout === 'columns' ? 'rows' : 'feature');
    return base.map((s) => {
      if (layout === 'right') return { x: 1 - s.x - s.w, y: s.y, w: s.w, h: s.h };
      return { x: s.y, y: layout === 'bottom' ? 1 - s.x - s.w : s.x, w: s.h, h: s.w };
    });
  }

  if (layout === 'feature') {
    const lead = n === 2 ? 0.59 : n < 6 ? 0.61 : 0.48;
    place(0, 0, 0, lead, 1);
    grid(1, n - 1, lead, 0, 1 - lead, 1, Math.max(1, Math.round(Math.sqrt((n - 1) * 0.45))));
    return slots;
  }

  if (layout === 'rows') {
    const rows = Math.min(n, Math.max(3, Math.round(Math.sqrt(n))));
    let done = 0;
    for (let r = 0; r < rows; r++) {
      const count = Math.ceil((n - done) / (rows - r));
      for (let c = 0; c < count; c++) {
        place(done + c, c / count, r / rows, 1 / count, 1 / rows);
      }
      done += count;
    }
    return slots;
  }

  grid(0, n, 0, 0, 1, 1, Math.ceil(Math.sqrt(n)));
  return slots;
}

function assignSlotsSmart(frames, slots) {
  const area = contentArea(state.width, state.height);
  const slotOrder = slots
    .map((s, i) => ({ i, ar: (s.w * area.w) / Math.max(1e-6, s.h * area.h) }))
    .sort((a, b) => a.ar - b.ar);

  const frameOrder = frames
    .map((f, i) => {
      const a = assets.get(f.id);
      const ar = a ? ((f.turn % 2 ? a.h : a.w) / Math.max(1, f.turn % 2 ? a.w : a.h)) : 1;
      return { i, ar };
    })
    .sort((a, b) => a.ar - b.ar);

  for (let k = 0; k < frames.length; k++) {
    const f = frames[frameOrder[k].i];
    const s = slots[slotOrder[k].i];
    Object.assign(f, { x: s.x, y: s.y, w: s.w, h: s.h });
  }
}

function layoutFrames(frames, layout, { smartFit = false } = {}) {
  const n = frames.length;
  if (!n) return;
  const slots = computeSlots(n, layout);
  if (smartFit && n > 1 && frames.every((f) => assets.has(f.id))) {
    assignSlotsSmart(frames, slots);
  } else {
    for (let i = 0; i < n; i++) {
      Object.assign(frames[i], slots[i]);
    }
  }
}

function swapFrameIds(idA, idB) {
  if (idA === idB || busy) return false;
  const idxA = state.frames.findIndex((f) => f.id === idA);
  const idxB = state.frames.findIndex((f) => f.id === idB);
  if (idxA === -1 || idxB === -1) return false;
  change(() => {
    const a = state.frames[idxA];
    const b = state.frames[idxB];
    state.frames[idxA] = { ...b, x: a.x, y: a.y, w: a.w, h: a.h };
    state.frames[idxB] = { ...a, x: b.x, y: b.y, w: b.w, h: b.h };
    pair = null;
  });
  return true;
}

/* ============================================================================
 * Canvas Rendering
 * ========================================================================== */
function roundedRectPath(ctx, x, y, w, h, r) {
  const rad = clamp(r, 0, Math.min(w, h) / 2);
  ctx.beginPath();
  if (rad <= 0.1) {
    ctx.rect(x, y, w, h);
    return;
  }
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, rad);
  } else {
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }
}

function bgLuminance(hex) {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || '#fffef8');
  if (!m) return 1;
  const r = parseInt(m[1], 16) / 255;
  const g = parseInt(m[2], 16) / 255;
  const b = parseInt(m[3], 16) / 255;
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function adjust(ctx, w, h, f) {
  if (f.brightness === 100 && f.contrast === 100 && f.saturation === 100) return;
  const data = ctx.getImageData(0, 0, w, h);
  const p = data.data;
  const b = f.brightness / 100;
  const c = f.contrast / 100;
  const s = f.saturation / 100;
  const offset = 128 * (1 - c);
  for (let i = 0; i < p.length; i += 4) {
    const lum = 0.2126 * p[i] + 0.7152 * p[i + 1] + 0.0722 * p[i + 2];
    for (let j = 0; j < 3; j++) {
      p[i + j] = ((p[i + j] - lum) * s + lum) * b * c + offset;
    }
  }
  ctx.putImageData(data, 0, 0);
}

function drawTile(ctx, f, a, r, W, H, full) {
  const w = Math.max(1, Math.round(r.w));
  const h = Math.max(1, Math.round(r.h));
  const key = [w, h, f.turn, f.zoom, f.panX, f.panY, f.brightness, f.contrast, f.saturation].join('|');
  let tile = a.tile;
  if (full || !tile || a.key !== key) {
    tile = document.createElement('canvas');
    tile.width = w;
    tile.height = h;
    const t = tile.getContext('2d', { willReadFrequently: true });
    const { iw, ih, scale, overflowX, overflowY } = sourceBox(f, a, w, h);
    t.imageSmoothingQuality = 'high';
    t.translate(-overflowX * f.panX + (iw * scale) / 2, -overflowY * f.panY + (ih * scale) / 2);
    t.rotate((f.turn * Math.PI) / 2);
    t.drawImage(a.img, (-a.w * scale) / 2, (-a.h * scale) / 2, a.w * scale, a.h * scale);
    t.setTransform(1, 0, 0, 1, 0, 0);
    adjust(t, w, h, f);
    if (!full) {
      a.tile = tile;
      a.key = key;
    }
  }

  const cr = (state.radius / 100) * Math.min(W, H);
  const bw = state.border > 0 ? Math.max(1, (state.border / 100) * Math.min(W, H)) : 0;

  ctx.save();
  if (cr > 0.1) {
    roundedRectPath(ctx, r.x, r.y, r.w, r.h, cr);
    ctx.clip();
  }
  ctx.drawImage(tile, r.x, r.y, r.w, r.h);
  ctx.restore();

  if (bw > 0) {
    const lightBg = bgLuminance(state.bg) > 0.85;
    ctx.save();
    roundedRectPath(ctx, r.x + bw / 2, r.y + bw / 2, Math.max(1, r.w - bw), Math.max(1, r.h - bw), Math.max(0, cr - bw / 2));
    ctx.lineWidth = bw;
    ctx.strokeStyle = '#fffef9';
    ctx.stroke();
    if (lightBg) {
      roundedRectPath(ctx, r.x + 0.5, r.y + 0.5, Math.max(1, r.w - 1), Math.max(1, r.h - 1), cr);
      ctx.lineWidth = Math.max(1, Math.min(W, H) * 0.0012);
      ctx.strokeStyle = 'rgba(35, 62, 50, 0.18)';
      ctx.stroke();
    }
    ctx.restore();
  }

  if (full) {
    tile.width = 1;
    tile.height = 1;
  }
}

function drawCaption(ctx, W, H) {
  const text = (state.caption || '').trim();
  if (!text) return;
  const area = contentArea(W, H);
  const capY = state.captionPos === 'top' ? 0 : H - area.capH;
  const maxWidth = W * 0.9;
  let fontSize = Math.round(area.capH * 0.44);
  const family = '"Iowan Old Style", Baskerville, "Palatino Linotype", Georgia, serif';

  ctx.save();
  ctx.font = fontSize + 'px ' + family;
  const measured = ctx.measureText(text).width;
  if (measured > maxWidth && measured > 0) {
    fontSize = Math.max(10, Math.floor(fontSize * (maxWidth / measured)));
    ctx.font = fontSize + 'px ' + family;
  }
  ctx.fillStyle = bgLuminance(state.bg) < 0.45 ? '#fffef8' : '#233e32';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, W / 2, capY + area.capH / 2);
  ctx.restore();
}

function renderInto(canvas, full = false) {
  const W = canvas.width;
  const H = canvas.height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = state.bg;
  ctx.fillRect(0, 0, W, H);

  if (state.frames.length) {
    for (const f of state.frames) {
      const a = assets.get(f.id);
      if (a) drawTile(ctx, f, a, rect(f, W, H), W, H, full);
    }
  } else if (!full) {
    const frames = Array.from({ length: 3 }, (_, i) => baseFrame(i));
    layoutFrames(frames, state.layout);
    frames.forEach((f, i) => {
      const r = rect(f, W, H);
      if (samples[i]) {
        drawTile(ctx, f, samples[i], r, W, H, false);
      } else {
        ctx.fillStyle = ['#899f91', '#e5cc92', '#98a78a'][i];
        ctx.fillRect(r.x, r.y, r.w, r.h);
      }
    });
  }

  drawCaption(ctx, W, H);
}

function paint() {
  scheduled = 0;
  const c = $('canvas');
  const box = c.getBoundingClientRect();
  if (!box.width || !box.height) return;
  const d = Math.min(window.devicePixelRatio || 1, 1.6, 1100 / Math.max(box.width, box.height));
  const w = Math.max(1, Math.round(box.width * d));
  const h = Math.max(1, Math.round(box.height * d));
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
  renderInto(c);
  selection();
}

function repaint() {
  if (!scheduled) scheduled = requestAnimationFrame(paint);
}

function markFrame(outline, frame) {
  outline.hidden = !frame;
  if (!frame) return;
  const { width, height } = $('canvas');
  if (!width || !height) return;
  const box = rect(frame, width, height);
  Object.assign(outline.style, {
    left: (100 * box.x) / width + '%',
    top: (100 * box.y) / height + '%',
    width: (100 * box.w) / width + '%',
    height: (100 * box.h) / height + '%'
  });
}

function renderDpiBadges() {
  const layer = $('dpiBadges');
  layer.replaceChildren();
  const { width, height } = $('canvas');
  if (!width || !height || !state.frames.length) return;
  for (const f of state.frames) {
    const a = assets.get(f.id);
    if (!a) continue;
    const dpi = frameDPI(f, a);
    if (dpi >= LOW_DPI) continue;
    const box = rect(f, width, height);
    const pill = document.createElement('span');
    pill.className = 'dpiPill';
    pill.textContent = '⚠ ' + dpi + ' DPI';
    pill.style.left = Math.min(99, (100 * (box.x + box.w)) / width - 0.8) + '%';
    pill.style.top = Math.max(1, (100 * box.y) / height + 1) + '%';
    layer.append(pill);
  }
}

function renderSnapGuides() {
  const layer = $('snapGuides');
  layer.replaceChildren();
  const { width, height } = $('canvas');
  if (!width || !height || (!snapGuides.v.length && !snapGuides.h.length)) return;
  const area = contentArea(width, height);
  const s = (state.spacing / 100) * Math.min(width, height);
  const innerW = area.w - s;
  const innerH = area.h - s;

  for (const x of snapGuides.v) {
    const el = document.createElement('div');
    el.className = 'snapLine v';
    el.style.left = (100 * (area.x + s / 2 + x * innerW)) / width + '%';
    layer.append(el);
  }
  for (const y of snapGuides.h) {
    const el = document.createElement('div');
    el.className = 'snapLine h';
    el.style.top = (100 * (area.y + s / 2 + y * innerH)) / height + '%';
    layer.append(el);
  }
}

function selection() {
  markFrame($('outline'), pair ? null : active());
  $('outline').querySelectorAll('.knob').forEach((el) => { el.hidden = mode === 'slide'; });
  for (const [i, id] of ['pair1', 'pair2'].entries()) {
    markFrame($(id), state.frames.find((f) => f.id === pair?.[i]));
  }
  renderDpiBadges();
  renderSnapGuides();
}

/* ============================================================================
 * Swap, Selection & UI Sync
 * ========================================================================== */
function chooseForSwap(id) {
  const index = pair.indexOf(id);
  if (index >= 0) pair.splice(index, 1);
  else if (pair.length < 2) pair.push(id);
  else pair[1] = id;
  sync();
}

function startPair(ids = []) {
  pair = ids;
  selected = null;
  tab = 'layout';
  mode = 'move';
  sync();
}

$('pairMode').onclick = () => {
  if (pair) {
    pair = null;
    sync();
  } else {
    startPair();
  }
};

$('swap').onclick = () => {
  if (pair?.length !== 2 || busy) return;
  if (swapFrameIds(pair[0], pair[1])) {
    $('pairHint').textContent = 'Photos swapped.';
  }
};

function tray() {
  const t = $('tray');
  const ids = state.frames.map((f) => f.id).join();
  if (t.dataset.ids !== ids) {
    t.replaceChildren();
    for (const f of state.frames) {
      const a = assets.get(f.id);
      const b = document.createElement('button');
      const img = document.createElement('img');
      b.type = 'button';
      b.className = 'thumb';
      b.dataset.id = f.id;
      b.title = a.name + ' (drag onto another thumbnail to swap)';
      b.draggable = true;
      img.src = a.url;
      img.alt = '';
      b.append(img);
      b.onclick = () => (pair ? chooseForSwap(f.id) : pick(f.id));

      b.addEventListener('dragstart', (e) => {
        draggingThumbId = f.id;
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(f.id));
      });
      b.addEventListener('dragover', (e) => {
        if (draggingThumbId === null || draggingThumbId === f.id) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        b.classList.add('dragTarget');
      });
      b.addEventListener('dragleave', () => b.classList.remove('dragTarget'));
      b.addEventListener('drop', (e) => {
        b.classList.remove('dragTarget');
        if (draggingThumbId === null || draggingThumbId === f.id) return;
        e.preventDefault();
        e.stopPropagation();
        const fromId = draggingThumbId;
        draggingThumbId = null;
        if (swapFrameIds(fromId, f.id)) {
          $('pairHint').textContent = 'Photos swapped.';
        }
      });
      b.addEventListener('dragend', () => {
        draggingThumbId = null;
        t.querySelectorAll('.dragTarget').forEach((el) => el.classList.remove('dragTarget'));
      });

      t.append(b);
    }
    t.dataset.ids = ids;
  }

  for (const b of t.children) {
    const id = Number(b.dataset.id);
    const f = state.frames.find((fr) => fr.id === id);
    const a = assets.get(id);
    const dpi = f && a ? frameDPI(f, a) : 300;
    b.classList.toggle('lowDpi', dpi < LOW_DPI);
    b.ariaLabel = (pair ? 'Select for swap: ' : 'Edit ') + a.name + (dpi < LOW_DPI ? ' (low print resolution)' : '');
    b.setAttribute('aria-pressed', pair ? pair.includes(id) : id === selected);
  }
}

function pick(id) {
  selected = id;
  tab = id ? 'photo' : 'layout';
  mode = 'move';
  sync();
}

function sync() {
  const n = state.frames.length;
  const f = active();
  const lowDpiList = getLowDpiFrames();

  $('saveLayout').disabled = busy || !n;
  $('openLayout').disabled = busy;
  $('projectLabel').textContent = state.month ? state.month + ' layout' : 'Editable layout';

  if (n < 2) pair = null;
  $('pairMode').disabled = n < 2 || busy;
  $('pairMode').textContent = pair ? 'Cancel selection' : 'Select two photos';
  $('pairMode').setAttribute('aria-pressed', !!pair);
  $('swap').disabled = pair?.length !== 2 || busy;
  $('pairHint').textContent = pair
    ? ['Choose the first photo.', 'Choose the second photo.', 'Two photos selected.'][pair.length]
    : (n >= 2 ? 'Or drag thumbnails onto each other to swap.' : '');

  $('sheet').classList.toggle('pairing', !!pair);
  $('sheet').classList.toggle('sliding', !!f && mode === 'slide' && !pair);
  $('sheet').classList.toggle('dragging', !!drag);

  if (!f && tab === 'photo') tab = 'layout';
  $('add').disabled = busy;
  $('export').disabled = !n || busy;
  $('undo').disabled = !past.length || busy;
  $('redo').disabled = !future.length || busy;
  $('fitShapes').disabled = n < 2 || busy;
  $('shuffleLayout').disabled = n < 2 || busy;

  $('count').textContent = n + (n === 1 ? ' photo' : ' photos');
  $('addhint').hidden = !!n;
  $('layoutPanel').hidden = tab !== 'layout';
  $('photoPanel').hidden = tab !== 'photo';
  $('photoTab').disabled = !f;
  $('layoutTab').setAttribute('aria-pressed', tab === 'layout');
  $('photoTab').setAttribute('aria-pressed', tab === 'photo');

  $('month').value = state.month;
  $('ratio').value = state.format;
  $('custom').hidden = state.format !== 'custom';
  $('inW').value = state.width;
  $('inH').value = state.height;

  $('spacing').value = state.spacing;
  $('spacingVal').value = state.spacing + '%';
  $('radius').value = state.radius;
  $('radiusVal').value = state.radius ? state.radius + '%' : 'Square';
  $('border').value = state.border;
  $('borderVal').value = state.border ? state.border + '%' : 'None';

  $('color').value = state.bg;
  document.querySelectorAll('.swatch').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.color === state.bg);
  });

  if (document.activeElement !== $('caption')) {
    $('caption').value = state.caption;
  }
  const hasCaption = !!(state.caption || '').trim();
  $('captionPosWrap').hidden = !hasCaption;
  $('capBottom').setAttribute('aria-pressed', state.captionPos !== 'top');
  $('capTop').setAttribute('aria-pressed', state.captionPos === 'top');

  document.querySelectorAll('#layoutGrid .layout').forEach((btn) => {
    btn.setAttribute('aria-pressed', !state.manual && btn.dataset.layout === state.layout);
  });

  const activeLayoutDef = layoutDefs.find((d) => d.id === state.layout);
  $('stageTitle').textContent = state.month ? state.month + ' photo page' : 'Photo page';
  $('previewTag').textContent = n
    ? (state.manual ? 'Free arrangement' : (activeLayoutDef ? activeLayoutDef.title : 'Layout'))
    : 'Sample preview';

  $('dimensions').textContent =
    state.width + ' × ' + state.height + ' in  ·  ' +
    Math.round(state.width * 300) + ' × ' + Math.round(state.height * 300) + ' px';

  if (lowDpiList.length) {
    $('dpiSummary').hidden = false;
    $('dpiSummary').textContent =
      '⚠ ' + lowDpiList.length + (lowDpiList.length === 1 ? ' low-res photo' : ' low-res photos');
  } else {
    $('dpiSummary').hidden = true;
  }

  const ar = state.width / state.height;
  $('sheet').style.setProperty('--ratio', ar);
  $('sheet').style.setProperty('--sheetmax', Math.min(115, 62 * ar) + 'vh');
  $('sheet').style.setProperty('--mobilemax', Math.min(110, 53 * ar) + 'vh');

  if (f) {
    const a = assets.get(f.id);
    $('photoName').textContent = a.name;
    const dpi = frameDPI(f, a);
    const meter = $('dpiMeter');
    meter.hidden = false;
    meter.className = 'dpiMeter' + (dpi < LOW_DPI ? ' low' : dpi < SOFT_DPI ? ' soft' : '');
    if (dpi < LOW_DPI) {
      meter.textContent = '⚠ ~' + dpi + ' DPI · May print blurry — use a smaller frame or less zoom.';
    } else if (dpi < SOFT_DPI) {
      meter.textContent = '~' + dpi + ' DPI · Acceptable, slightly soft up close.';
    } else {
      meter.textContent = '✓ ~' + dpi + ' DPI · Crisp print quality';
    }

    $('move').setAttribute('aria-pressed', mode === 'move');
    $('slide').setAttribute('aria-pressed', mode === 'slide');
    $('editHint').textContent = mode === 'slide'
      ? 'Drag to pan, scroll or pinch to zoom. Double-click photo for Move.'
      : 'Drag to move (Alt disables snap). Pull corners to resize (Shift locks shape). Double-click to Slide.';
    $('resetPhoto').disabled = isFrameDefault(f);

    for (const [k] of sliders) {
      $(k).value = f[k];
      $(k + 'Val').value = f[k] + '%';
    }
    for (const k of ['x', 'y', 'w', 'h']) {
      $('coord' + k).value = Number((f[k] * 100).toFixed(1));
    }
  } else {
    $('dpiMeter').hidden = true;
  }

  tray();
  repaint();
}

/* ============================================================================
 * Control Event Bindings
 * ========================================================================== */
function bindRange(id, mutate, resetValue = null) {
  const el = $(id);
  el.oninput = () => {
    if (rangeStart === null) rangeStart = snap();
    mutate(Number(el.value));
    sync();
  };
  el.onchange = () => {
    if (rangeStart !== null) {
      remember(rangeStart);
      rangeStart = null;
      sync();
    }
  };
  if (resetValue !== null) {
    el.ondblclick = () => change(() => mutate(resetValue));
  }
}

bindRange('spacing', (v) => { state.spacing = v; }, 1.5);
bindRange('radius', (v) => { state.radius = v; }, 0);
bindRange('border', (v) => { state.border = v; }, 0);
for (const [k] of sliders) {
  bindRange(k, (v) => { if (active()) active()[k] = v; }, 100);
}

$('color').onchange = (e) => change(() => { state.bg = e.target.value; });

let captionBefore = null;
$('caption').onfocus = () => { captionBefore = snap(); };
$('caption').oninput = (e) => {
  state.caption = e.target.value;
  sync();
};
$('caption').onblur = () => {
  if (captionBefore !== null) {
    remember(captionBefore);
    captionBefore = null;
    sync();
  }
};
$('capBottom').onclick = () => change(() => { state.captionPos = 'bottom'; });
$('capTop').onclick = () => change(() => { state.captionPos = 'top'; });

$('fitShapes').onclick = () => {
  if (state.frames.length < 2 || busy) return;
  change(() => {
    if (state.manual) {
      const existingSlots = state.frames.map((f) => ({ x: f.x, y: f.y, w: f.w, h: f.h }));
      assignSlotsSmart(state.frames, existingSlots);
    } else {
      layoutFrames(state.frames, state.layout, { smartFit: true });
    }
    pair = null;
  });
  notice('Matched portrait and landscape photos to best-fitting frames.');
};

$('shuffleLayout').onclick = () => {
  const n = state.frames.length;
  if (n < 2 || busy) return;
  change(() => {
    const slots = state.frames.map((f) => ({ x: f.x, y: f.y, w: f.w, h: f.h }));
    const order = slots.map((_, i) => i);
    // Fisher-Yates shuffle guaranteed to change at least one slot
    let same = true;
    for (let attempt = 0; attempt < 6 && same; attempt++) {
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      same = order.every((v, i) => v === i);
    }
    if (same) {
      const first = order.shift();
      order.push(first);
    }
    for (let i = 0; i < n; i++) {
      Object.assign(state.frames[i], slots[order[i]]);
    }
    pair = null;
  });
};

$('month').onchange = (e) => change(() => { state.month = e.target.value; });

$('ratio').onchange = (e) => change(() => {
  state.format = e.target.value;
  if (state.format !== 'custom') {
    state.width = 12;
    state.height = 12 / Number(state.format);
  }
});

for (const [id, k] of [['inW', 'width'], ['inH', 'height']]) {
  $(id).onchange = (e) => {
    const v = e.target.valueAsNumber;
    if (v >= 2 && v <= 16) {
      change(() => { state[k] = Math.round(v * 100) / 100; });
    } else {
      notice('Enter a page size between 2 and 16 inches.');
      sync();
    }
  };
}

$('layoutTab').onclick = () => { tab = 'layout'; sync(); };
$('photoTab').onclick = () => { tab = 'photo'; sync(); };
for (const m of ['move', 'slide']) {
  $(m).onclick = () => { mode = m; sync(); };
}

$('rotate').onclick = () => change(() => {
  const f = active();
  if (!f) return;
  f.turn = (f.turn + 1) % 4;
  const x = f.panX;
  f.panX = 1 - f.panY;
  f.panY = x;
});

$('matchRatio').onclick = () => {
  const f = active();
  if (!f) return;
  const a = assets.get(f.id);
  if (!a) return;
  change(() => {
    const area = contentArea(state.width, state.height);
    const s = (state.spacing / 100) * Math.min(state.width, state.height);
    const innerW = Math.max(0.1, area.w - s);
    const innerH = Math.max(0.1, area.h - s);
    const odd = f.turn % 2;
    const natAR = (odd ? a.h : a.w) / Math.max(1, odd ? a.w : a.h);
    const cx = f.x + f.w / 2;
    const cy = f.y + f.h / 2;
    const curPhysW = f.w * innerW;
    const curPhysH = f.h * innerH;
    const curArea = curPhysW * curPhysH;
    let newPhysW = Math.sqrt(curArea * natAR);
    let newPhysH = newPhysW / natAR;
    let nw = newPhysW / innerW;
    let nh = newPhysH / innerH;
    if (nw > 1) {
      nh = nh / nw;
      nw = 1;
    }
    if (nh > 1) {
      nw = nw / nh;
      nh = 1;
    }
    f.w = clamp(nw, 0.05, 1);
    f.h = clamp(nh, 0.05, 1);
    f.x = clamp(cx - f.w / 2, 0, 1 - f.w);
    f.y = clamp(cy - f.h / 2, 0, 1 - f.h);
    f.panX = 0.5;
    f.panY = 0.5;
    state.manual = true;
  });
};

$('front').onclick = () => change(() => {
  const i = state.frames.indexOf(active());
  if (i < 0) return;
  state.frames.push(state.frames.splice(i, 1)[0]);
  state.manual = true;
});

$('resetPhoto').onclick = () => change(() => {
  const f = active();
  if (!f) return;
  Object.assign(f, {
    zoom: 100,
    panX: 0.5,
    panY: 0.5,
    turn: 0,
    brightness: 100,
    contrast: 100,
    saturation: 100
  });
});

$('replacePhoto').onclick = () => {
  if (!active() || busy) return;
  $('replaceFile').click();
};

$('replaceFile').onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  const f = active();
  if (!file || !f || busy) return;
  busy = true;
  sync();
  const url = URL.createObjectURL(file);
  try {
    const img = await decode(url);
    const id = nextId++;
    assets.set(id, { file, url, img, name: file.name, w: img.naturalWidth, h: img.naturalHeight });
    const before = snap();
    f.id = id;
    f.zoom = 100;
    f.panX = 0.5;
    f.panY = 0.5;
    f.turn = 0;
    selected = id;
    remember(before);
    notice('Replaced photo with ' + file.name + '.');
  } catch {
    URL.revokeObjectURL(url);
    notice('Could not open ' + file.name + '. Save it as JPEG or PNG and try again.');
  } finally {
    busy = false;
    sync();
  }
};

function removeSelected() {
  if (!active() || busy) return;
  change(() => {
    state.frames = state.frames.filter((f) => f.id !== selected);
    selected = null;
    tab = 'layout';
    if (!state.manual) layoutFrames(state.frames, state.layout);
  });
}

$('remove').onclick = removeSelected;

for (const k of ['x', 'y', 'w', 'h']) {
  $('coord' + k).onchange = (e) => {
    const v = e.target.valueAsNumber / 100;
    if (!Number.isFinite(v)) {
      sync();
      return;
    }
    change(() => {
      const f = active();
      if (!f) return;
      if (k === 'x' || k === 'y') f[k] = clamp(v, 0, 1 - f[k === 'x' ? 'w' : 'h']);
      else f[k] = clamp(v, 0.01, 1 - f[k === 'w' ? 'x' : 'y']);
      state.manual = true;
    });
  };
}

$('undo').onclick = () => restore(past, future);
$('redo').onclick = () => restore(future, past);
$('showGuide').onchange = (e) => { $('guide').hidden = !e.target.checked; };
$('help').onclick = () => $('guideDialog').showModal();
$('closeHelp').onclick = () => $('guideDialog').close();

/* ============================================================================
 * Photo Import
 * ========================================================================== */
function decode(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

async function addFiles(files) {
  if (busy || !files.length) return;
  pair = null;
  busy = true;
  sync();
  notice('Opening photos…');
  const imported = [];
  const failed = [];
  for (const file of files) {
    const url = URL.createObjectURL(file);
    try {
      const img = await decode(url);
      const id = nextId++;
      assets.set(id, { file, url, img, name: file.name, w: img.naturalWidth, h: img.naturalHeight });
      imported.push(baseFrame(id));
    } catch {
      URL.revokeObjectURL(url);
      failed.push(file.name);
    }
  }
  const wasEmpty = state.frames.length === 0;
  const before = snap();
  for (const f of imported) {
    if (state.manual) {
      const off = 0.12 + (state.frames.length % 6) * 0.055;
      Object.assign(f, { x: off, y: off, w: 0.45, h: 0.45 });
    }
    state.frames.push(f);
  }
  if (imported.length && !state.manual) {
    layoutFrames(state.frames, state.layout, { smartFit: wasEmpty });
  }
  remember(before);
  busy = false;
  if (imported.length) {
    selected = imported[0].id;
    tab = 'layout';
    mode = 'move';
  }
  sync();
  notice(
    failed.length
      ? 'Could not open ' + failed.join(', ') + '. Save those photos as JPEG or PNG and add them again. HEIC support depends on your browser.'
      : ''
  );
}

$('add').onclick = () => $('files').click();
$('files').onchange = (e) => {
  const files = [...e.target.files];
  e.target.value = '';
  addFiles(files);
};

for (const event of ['dragover', 'drop']) {
  window.addEventListener(event, (e) => {
    if (![...e.dataTransfer.types].includes('Files')) return;
    e.preventDefault();
    document.body.classList.toggle('dragover', event === 'dragover');
    if (event === 'drop') addFiles([...e.dataTransfer.files]);
  });
}

window.addEventListener('dragleave', (e) => {
  if (!e.relatedTarget) document.body.classList.remove('dragover');
});

/* ============================================================================
 * Canvas Pointer, Snap, Pinch, Wheel & Keyboard Interaction
 * ========================================================================== */
function pos(e) {
  const b = $('canvas').getBoundingClientRect();
  return { x: (e.clientX - b.left) / b.width, y: (e.clientY - b.top) / b.height };
}

function hitFrame(p) {
  const c = $('canvas');
  const W = c.width;
  const H = c.height;
  return [...state.frames].reverse().find((f) => {
    const r = rect(f, W, H);
    return p.x * W >= r.x && p.x * W <= r.x + r.w && p.y * H >= r.y && p.y * H <= r.y + r.h;
  });
}

function snapTargets(excludeId) {
  const vx = [0, 0.5, 1];
  const hy = [0, 0.5, 1];
  for (const f of state.frames) {
    if (f.id === excludeId) continue;
    vx.push(f.x, f.x + f.w / 2, f.x + f.w);
    hy.push(f.y, f.y + f.h / 2, f.y + f.h);
  }
  return { vx, hy };
}

function findBestSnap(edges, targets) {
  let bestDelta = Infinity;
  let bestGuide = null;
  for (const edge of edges) {
    for (const target of targets) {
      const diff = target - edge;
      if (Math.abs(diff) <= SNAP_TOL && Math.abs(diff) < Math.abs(bestDelta)) {
        bestDelta = diff;
        bestGuide = target;
      }
    }
  }
  return bestGuide === null ? { delta: 0, guide: null } : { delta: bestDelta, guide: bestGuide };
}

function pointerDist(a, b) {
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}

function down(e) {
  if (busy || (e.pointerType === 'mouse' && e.button !== 0)) return;

  activePointers.set(e.pointerId, { clientX: e.clientX, clientY: e.clientY });

  // Two-finger pinch-to-zoom on touch screens
  if (activePointers.size === 2 && !pair && active()) {
    if (drag) {
      remember(drag.before);
      drag = null;
    }
    snapGuides = { v: [], h: [] };
    const pts = [...activePointers.values()];
    const f = active();
    pinch = {
      dist: Math.max(10, pointerDist(pts[0], pts[1])),
      startZoom: f.zoom,
      before: snap()
    };
    e.preventDefault();
    return;
  }

  if (drag || pinch) return;

  const p = pos(e);
  const handle = e.target.dataset.h;
  const c = $('canvas');
  let f = active();

  if (!handle) {
    f = hitFrame(p);
    if (pair) {
      if (f) chooseForSwap(f.id);
      e.preventDefault();
      return;
    }
    if (!f) {
      pick(null);
      return;
    }
    if (e.shiftKey && state.frames.length >= 2) {
      startPair(selected && selected !== f.id ? [selected, f.id] : [f.id]);
      e.preventDefault();
      return;
    }
    if (selected !== f.id) mode = 'move';
    selected = f.id;
    tab = 'photo';
    sync();
  }

  if (!f) return;
  e.preventDefault();
  c.focus({ preventScroll: true });
  drag = { id: e.pointerId, p, orig: { ...f }, before: snap(), handle, el: e.target };
  try {
    e.target.setPointerCapture(e.pointerId);
  } catch {
    // Ignore synthetic or unsupported pointer capture
  }
}

function motion(e) {
  if (activePointers.has(e.pointerId)) {
    activePointers.set(e.pointerId, { clientX: e.clientX, clientY: e.clientY });
  }

  if (pinch && activePointers.size === 2) {
    const f = active();
    if (!f) return;
    const pts = [...activePointers.values()];
    const dist = pointerDist(pts[0], pts[1]);
    f.zoom = clamp(Math.round(pinch.startZoom * (dist / pinch.dist)), 100, 400);
    sync();
    return;
  }

  if (!drag || e.pointerId !== drag.id) return;
  const p = pos(e);
  const d = drag;
  const o = d.orig;
  const f = active();
  if (!f) return;

  const c = $('canvas');
  const W = c.width;
  const H = c.height;
  const area = contentArea(W, H);
  const s = (state.spacing / 100) * Math.min(W, H);
  const innerW = Math.max(1, area.w - s);
  const innerH = Math.max(1, area.h - s);
  const dx = ((p.x - d.p.x) * W) / innerW;
  const dy = ((p.y - d.p.y) * H) / innerH;
  snapGuides = { v: [], h: [] };

  if (d.handle) {
    const right = o.x + o.w;
    const bottom = o.y + o.h;
    const minW = Math.min(0.035, o.w);
    const minH = Math.min(0.035, o.h);

    if (e.shiftKey) {
      // Aspect-ratio locked resize anchored at the opposite corner
      const physRatio = (o.w * innerW) / Math.max(1e-6, o.h * innerH);
      const rawW = d.handle.includes('w') ? o.w - dx : o.w + dx;
      const rawH = d.handle.includes('n') ? o.h - dy : o.h + dy;
      const maxW = d.handle.includes('w') ? right : 1 - o.x;
      const maxH = d.handle.includes('n') ? bottom : 1 - o.y;
      const scaleW = rawW / Math.max(1e-6, o.w);
      const scaleH = rawH / Math.max(1e-6, o.h);
      const useW = Math.abs(scaleW - 1) >= Math.abs(scaleH - 1);
      let nw = useW ? rawW : (rawH * innerH * physRatio) / innerW;
      let nh = (nw * innerW) / (physRatio * innerH);
      const maxScale = Math.min(maxW / Math.max(1e-6, o.w), maxH / Math.max(1e-6, o.h));
      const minScale = Math.max(minW / Math.max(1e-6, o.w), minH / Math.max(1e-6, o.h));
      const k = clamp(nw / Math.max(1e-6, o.w), minScale, maxScale);
      nw = o.w * k;
      nh = o.h * k;
      f.w = nw;
      f.h = nh;
      f.x = d.handle.includes('w') ? right - nw : o.x;
      f.y = d.handle.includes('n') ? bottom - nh : o.y;
    } else {
      const targets = e.altKey ? null : snapTargets(f.id);
      if (d.handle.includes('w')) {
        let nx = clamp(o.x + dx, 0, right - minW);
        if (targets) {
          const hit = findBestSnap([nx], targets.vx);
          if (hit.guide !== null) {
            nx = clamp(nx + hit.delta, 0, right - minW);
            snapGuides.v.push(hit.guide);
          }
        }
        f.x = nx;
        f.w = right - nx;
      } else {
        let nr = clamp(o.x + o.w + dx, o.x + minW, 1);
        if (targets) {
          const hit = findBestSnap([nr], targets.vx);
          if (hit.guide !== null) {
            nr = clamp(nr + hit.delta, o.x + minW, 1);
            snapGuides.v.push(hit.guide);
          }
        }
        f.w = nr - o.x;
      }

      if (d.handle.includes('n')) {
        let ny = clamp(o.y + dy, 0, bottom - minH);
        if (targets) {
          const hit = findBestSnap([ny], targets.hy);
          if (hit.guide !== null) {
            ny = clamp(ny + hit.delta, 0, bottom - minH);
            snapGuides.h.push(hit.guide);
          }
        }
        f.y = ny;
        f.h = bottom - ny;
      } else {
        let nb = clamp(o.y + o.h + dy, o.y + minH, 1);
        if (targets) {
          const hit = findBestSnap([nb], targets.hy);
          if (hit.guide !== null) {
            nb = clamp(nb + hit.delta, o.y + minH, 1);
            snapGuides.h.push(hit.guide);
          }
        }
        f.h = nb - o.y;
      }
    }
    state.manual = true;
  } else if (mode === 'slide') {
    const r = rect(f, W, H);
    const g = sourceBox(f, assets.get(f.id), r.w, r.h);
    if (g.overflowX > 0.1) f.panX = clamp(o.panX - ((p.x - d.p.x) * W) / g.overflowX, 0, 1);
    if (g.overflowY > 0.1) f.panY = clamp(o.panY - ((p.y - d.p.y) * H) / g.overflowY, 0, 1);
  } else {
    let nx = clamp(o.x + dx, 0, 1 - o.w);
    let ny = clamp(o.y + dy, 0, 1 - o.h);
    if (!e.altKey) {
      const targets = snapTargets(f.id);
      const sx = findBestSnap([nx, nx + o.w / 2, nx + o.w], targets.vx);
      if (sx.guide !== null) {
        nx = clamp(nx + sx.delta, 0, 1 - o.w);
        snapGuides.v.push(sx.guide);
      }
      const sy = findBestSnap([ny, ny + o.h / 2, ny + o.h], targets.hy);
      if (sy.guide !== null) {
        ny = clamp(ny + sy.delta, 0, 1 - o.h);
        snapGuides.h.push(sy.guide);
      }
    }
    f.x = nx;
    f.y = ny;
    if (f.x !== o.x || f.y !== o.y) state.manual = true;
  }

  repaint();
}

function end(e) {
  activePointers.delete(e.pointerId);
  if (pinch && activePointers.size < 2) {
    remember(pinch.before);
    pinch = null;
    sync();
    return;
  }
  if (!drag || e.pointerId !== drag.id) return;
  snapGuides = { v: [], h: [] };
  remember(drag.before);
  drag = null;
  sync();
}

$('sheet').addEventListener('pointerdown', down);
$('sheet').addEventListener('pointermove', motion);
for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  $('sheet').addEventListener(ev, end);
}

// Double-click toggles Move <-> Slide on the clicked photo
$('canvas').addEventListener('dblclick', (e) => {
  if (busy || pair) return;
  const f = hitFrame(pos(e));
  if (!f) return;
  selected = f.id;
  tab = 'photo';
  mode = mode === 'slide' ? 'move' : 'slide';
  sync();
});

// Mouse wheel zoom while in Slide mode (or Ctrl+wheel over selected photo)
$('canvas').addEventListener('wheel', (e) => {
  const f = active();
  if (!f || busy || pair) return;
  const over = hitFrame(pos(e));
  if (!over || over.id !== f.id) return;
  if (mode !== 'slide' && !e.ctrlKey && !e.metaKey) return;
  e.preventDefault();
  if (wheelStart === null) wheelStart = snap();
  const factor = e.deltaY < 0 ? 1.07 : 1 / 1.07;
  f.zoom = clamp(Math.round(f.zoom * factor), 100, 400);
  sync();
  clearTimeout(wheelTimer);
  wheelTimer = setTimeout(() => {
    if (wheelStart !== null) {
      remember(wheelStart);
      wheelStart = null;
      sync();
    }
  }, 400);
}, { passive: false });

window.addEventListener('keydown', (e) => {
  if (
    $('guideDialog').open ||
    $('exportDialog').open ||
    $('projectDialog').open ||
    $('saveOptions').open ||
    ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName) ||
    busy
  ) {
    return;
  }

  if (e.key === 'Escape' && pair) {
    pair = null;
    sync();
    return;
  }

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    if (e.shiftKey) restore(future, past);
    else restore(past, future);
    return;
  }

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
    e.preventDefault();
    restore(future, past);
    return;
  }

  const f = active();
  if (!f) return;

  if (e.key === 'Delete' || e.key === 'Backspace') {
    e.preventDefault();
    removeSelected();
    return;
  }

  if (e.target !== $('canvas')) return;
  const directions = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1]
  };
  if (directions[e.key]) {
    e.preventDefault();
    const [x, y] = directions[e.key];
    const step = e.shiftKey ? 0.02 : 0.002;
    change(() => {
      if (mode === 'slide') {
        f.panX = clamp(f.panX - x * step * 3, 0, 1);
        f.panY = clamp(f.panY - y * step * 3, 0, 1);
      } else {
        f.x = clamp(f.x + x * step, 0, 1 - f.w);
        f.y = clamp(f.y + y * step, 0, 1 - f.h);
        state.manual = true;
      }
    });
  }
});

/* ============================================================================
 * Auto-Save Drafts (IndexedDB) & Unsaved-Work Guard
 * ========================================================================== */
const DRAFT_DB = 'keepsake-calendar-studio';
const DRAFT_STORE = 'drafts';
let draftTimer = 0;
let pendingDraft = null;

function openDraftDB() {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DRAFT_DB, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(DRAFT_STORE)) {
        req.result.createObjectStore(DRAFT_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function writeDraftRecord(record) {
  try {
    const db = await openDraftDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(DRAFT_STORE, 'readwrite');
      const store = tx.objectStore(DRAFT_STORE);
      if (record) store.put(record, 'latest');
      else store.delete('latest');
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Gracefully ignore storage quota / private-browsing restrictions
  }
}

async function readDraftRecord() {
  try {
    const db = await openDraftDB();
    const record = await new Promise((resolve, reject) => {
      const tx = db.transaction(DRAFT_STORE, 'readonly');
      const req = tx.objectStore(DRAFT_STORE).get('latest');
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return record;
  } catch {
    return null;
  }
}

function scheduleDraftSave() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => {
    if (!state.frames.length) {
      writeDraftRecord(null);
      return;
    }
    const files = state.frames
      .map((f) => {
        const a = assets.get(f.id);
        return a?.file ? { id: f.id, file: a.file } : null;
      })
      .filter(Boolean);
    if (files.length === state.frames.length) {
      writeDraftRecord({
        savedAt: Date.now(),
        state: JSON.parse(snap()),
        files
      });
    }
  }, 1200);
}

async function checkSavedDraft() {
  const draft = await readDraftRecord();
  if (!draft || !draft.state?.frames?.length || !draft.files?.length) return;
  pendingDraft = draft;
  const when = new Intl.DateTimeFormat('en-AU', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(draft.savedAt));
  const count = draft.state.frames.length;
  const label = draft.state.month ? draft.state.month + ' draft' : 'Unfinished draft';
  $('draftText').textContent =
    label + ' from ' + when + ' (' + count + (count === 1 ? ' photo' : ' photos') + ').';
  $('draftBanner').hidden = false;
}

$('restoreDraft').onclick = async () => {
  if (!pendingDraft || busy) return;
  busy = true;
  sync();
  const draft = pendingDraft;
  const staged = [];
  const idMap = new Map();
  try {
    for (const item of draft.files) {
      const url = URL.createObjectURL(item.file);
      const img = await decode(url);
      const newId = nextId++;
      const asset = { file: item.file, url, img, name: item.file.name, w: img.naturalWidth, h: img.naturalHeight };
      staged.push({ newId, asset });
      idMap.set(item.id, newId);
    }
    const before = snap();
    for (const { newId, asset } of staged) assets.set(newId, asset);
    const s = draft.state;
    state = {
      width: s.width ?? 12,
      height: s.height ?? 12,
      format: s.format ?? '1',
      month: s.month ?? '',
      layout: validLayouts.has(s.layout) ? s.layout : 'feature',
      spacing: s.spacing ?? 1.5,
      radius: s.radius ?? 0,
      border: s.border ?? 0,
      bg: s.bg ?? '#fffef8',
      caption: s.caption ?? '',
      captionPos: s.captionPos === 'top' ? 'top' : 'bottom',
      manual: !!s.manual,
      frames: s.frames.map((f) => ({ ...f, id: idMap.get(f.id) })).filter((f) => f.id != null)
    };
    selected = null;
    pair = null;
    mode = 'move';
    tab = 'layout';
    remember(before);
    pendingDraft = null;
    $('draftBanner').hidden = true;
    notice('Restored your saved draft with ' + state.frames.length + (state.frames.length === 1 ? ' photo.' : ' photos.'));
  } catch {
    staged.forEach(({ asset }) => URL.revokeObjectURL(asset.url));
    notice('Could not restore the saved draft.');
  } finally {
    busy = false;
    sync();
  }
};

$('discardDraft').onclick = () => {
  pendingDraft = null;
  $('draftBanner').hidden = true;
  writeDraftRecord(null);
};

window.addEventListener('beforeunload', (e) => {
  if (dirty && state.frames.length > 0) {
    e.preventDefault();
    e.returnValue = '';
  }
});

/* ============================================================================
 * Export JPEG (Pre-Export Check + Mobile Canvas Memory Guard)
 * ========================================================================== */
function isMobileMemoryConstrained() {
  const ua = navigator.userAgent || '';
  const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return iOS || /Android/i.test(ua);
}

function encodeJFIFDpi(bytes, dpi) {
  if (bytes[2] === 255 && bytes[3] === 224 && String.fromCharCode(...bytes.slice(6, 11)) === 'JFIF\0') {
    bytes[13] = 1;
    bytes[14] = (dpi >> 8) & 255;
    bytes[15] = dpi & 255;
    bytes[16] = (dpi >> 8) & 255;
    bytes[17] = dpi & 255;
  }
}

async function runExportJPEG() {
  if (!state.frames.length || busy) return;
  const name = monthLabel(state.month) + '-calendar-collage.jpg';
  busy = true;
  sync();
  const c = document.createElement('canvas');
  try {
    const destination = await chooseDestination(name, 'image/jpeg', '.jpg', 'JPEG image');
    notice('Preparing your print-resolution JPEG…');
    await new Promise((resolve) => setTimeout(resolve, 40));

    let initialDpi = 300;
    const areaSqIn = state.width * state.height;
    if (isMobileMemoryConstrained() && areaSqIn * 300 * 300 > MOBILE_SAFE_PIXELS) {
      initialDpi = Math.max(180, Math.floor(Math.sqrt(MOBILE_SAFE_PIXELS / areaSqIn)));
    }

    const attempts = [...new Set([initialDpi, 240, 200].filter((d) => d <= initialDpi))];
    let blob = null;
    let usedDpi = initialDpi;

    for (const dpi of attempts) {
      c.width = Math.round(state.width * dpi);
      c.height = Math.round(state.height * dpi);
      renderInto(c, true);
      blob = await new Promise((resolve) => c.toBlob((b) => resolve(b), 'image/jpeg', 0.96));
      if (blob) {
        usedDpi = dpi;
        break;
      }
      c.width = 1;
      c.height = 1;
    }

    if (!blob) {
      throw new Error('Browser ran out of memory encoding this page size. Try closing other tabs or choosing a smaller custom page size.');
    }

    const bytes = new Uint8Array(await blob.arrayBuffer());
    encodeJFIFDpi(bytes, usedDpi);
    blob = new Blob([bytes], { type: 'image/jpeg' });

    const result = await saveBlob(blob, name, destination);
    dirty = false;
    const dpiNote = usedDpi < 300 ? ' (exported at ' + usedDpi + ' DPI to fit mobile browser memory limits)' : '';
    notice(result + dpiNote + ' Send the JPEG as an original-quality attachment.');
  } catch (error) {
    notice(error.name === 'AbortError' ? 'Save cancelled.' : 'Could not save the JPEG. ' + error.message);
  } finally {
    c.width = c.height = 1;
    busy = false;
    sync();
  }
}

function handleExportClick() {
  if (!state.frames.length || busy) return;
  const lowRes = getLowDpiFrames();
  const missingMonth = !state.month;
  if (!missingMonth && !lowRes.length) {
    runExportJPEG();
    return;
  }

  $('exportMonthBlock').hidden = !missingMonth;
  if (missingMonth) $('exportMonthSelect').value = '';

  $('exportDpiBlock').hidden = !lowRes.length;
  const list = $('exportDpiList');
  list.replaceChildren();
  for (const { asset, dpi } of lowRes) {
    const li = document.createElement('li');
    li.textContent = asset.name + ' (~' + dpi + ' DPI)';
    list.append(li);
  }

  $('exportDialog').showModal();
}

$('confirmExport').onclick = () => {
  if (!$('exportMonthBlock').hidden && $('exportMonthSelect').value) {
    change(() => { state.month = $('exportMonthSelect').value; });
  }
  $('exportDialog').close();
  runExportJPEG();
};

$('cancelExportCheck').onclick = () => $('exportDialog').close();

/* ============================================================================
 * File Saving & Editable Layout JSON (v1 Backwards-Compatible)
 * ========================================================================== */
const layoutType = 'keepsake-calendar-layout';
const fingerprints = new WeakMap();
let opening = null;

function monthLabel(month) {
  return month || 'Family';
}

async function fingerprint(file) {
  if (!globalThis.crypto?.subtle) return null;
  if (!fingerprints.has(file)) {
    const bytes = await file.arrayBuffer();
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    fingerprints.set(
      file,
      Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
    );
  }
  return fingerprints.get(file);
}

function base64Of(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.slice(reader.result.indexOf(',') + 1));
    reader.onerror = () => reject(new Error('Could not read ' + file.name + '. Select the original file again.'));
    reader.readAsDataURL(file);
  });
}

async function chooseDestination(name, mime, extension, description) {
  if (typeof window.showSaveFilePicker !== 'function') return null;
  try {
    return await window.showSaveFilePicker({
      id: 'keepsake-exports',
      startIn: 'downloads',
      suggestedName: name,
      types: [{ description, accept: { [mime]: [extension] } }]
    });
  } catch (error) {
    if (error.name === 'SecurityError' || error.name === 'NotAllowedError') return null;
    throw error;
  }
}

function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = name;
  link.href = url;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return 'Download requested for ' + name + '.';
}

function shareOrDownload(file) {
  const dialog = $('saveOptions');
  $('saveName').textContent = file.name;
  return new Promise((resolve, reject) => {
    const finish = (value, error) => {
      dialog.oncancel = null;
      for (const id of ['shareFile', 'downloadFile', 'cancelSave']) $(id).onclick = null;
      dialog.close();
      if (error) reject(error);
      else resolve(value);
    };
    const cancel = () => finish(null, new DOMException('Cancelled', 'AbortError'));
    dialog.oncancel = (e) => { e.preventDefault(); cancel(); };
    $('cancelSave').onclick = cancel;
    $('downloadFile').onclick = () => finish(downloadBlob(file, file.name));
    $('shareFile').onclick = async () => {
      try {
        await navigator.share({ files: [file], title: file.name });
        finish('File handed to your chosen destination.');
      } catch (error) {
        if (error.name === 'AbortError') return;
        $('saveName').textContent = 'Sharing is unavailable. Choose Download to save ' + file.name + '.';
      }
    };
    dialog.showModal();
  });
}

async function saveBlob(blob, name, destination) {
  if (destination) {
    const stream = await destination.createWritable();
    try {
      await stream.write(blob);
      await stream.close();
    } catch (error) {
      try { await stream.abort(); } catch {}
      throw error;
    }
    return 'Saved ' + destination.name + '.';
  }
  if (typeof navigator.canShare === 'function' && typeof navigator.share === 'function') {
    const file = new File([blob], name, { type: blob.type });
    if (navigator.canShare({ files: [file] })) return shareOrDownload(file);
  }
  return downloadBlob(blob, name);
}

function projectStatus(message) {
  $('projectStatus').textContent = message;
}

async function saveLayout() {
  if (busy || drag || !state.frames.length) return;
  busy = true;
  sync();
  $('projectTitle').textContent = 'Saving layout';
  projectStatus('Preparing your file…');
  $('missingList').replaceChildren();
  $('relink').hidden = true;
  $('closeProject').hidden = true;
  $('projectDialog').showModal();
  try {
    const { frames, ...page } = state;
    const include = $('includePhotos').checked;
    const name = monthLabel(page.month) + '-calendar-layout' + (include ? '-with-photos' : '') + '.json';
    const destination = await chooseDestination(name, 'application/json', '.json', 'Editable calendar layout');
    const head = JSON.stringify({ type: layoutType, version: 1, page }, null, 2);
    const parts = [head.slice(0, -1), ',\n  "photos": [\n'];
    for (const [i, frame] of frames.entries()) {
      const { id, ...placement } = frame;
      const file = assets.get(id).file;
      projectStatus('Saving ' + (i + 1) + ' of ' + frames.length + ' · ' + file.name);
      const photo = {
        name: file.name,
        size: file.size,
        mime: file.type,
        lastModified: file.lastModified,
        sha256: await fingerprint(file),
        frame: placement
      };
      if (include) photo.base64 = await base64Of(file);
      parts.push(i ? ',\n' : '', JSON.stringify(photo, null, 2));
    }
    parts.push('\n  ]\n}\n');
    const result = await saveBlob(new Blob(parts, { type: 'application/json' }), name, destination);
    dirty = false;
    notice(result + ' ' + (include ? 'Open this file to continue editing.' : 'Keep the original photos with this layout.'));
  } catch (error) {
    notice(error.name === 'AbortError' ? 'Save cancelled.' : 'Could not save this layout. ' + error.message);
  } finally {
    $('projectDialog').close();
    busy = false;
    sync();
  }
}

function readLayout(raw) {
  const invalid = () => { throw new Error('This file contains invalid layout settings.'); };
  if (raw?.type !== layoutType) throw new Error('Choose a Keepsake layout JSON file.');
  if (raw.version !== 1 && raw.version !== 2) throw new Error('This layout version is not supported by this editor.');
  const p = raw.page;
  const between = (n, min, max) => Number.isFinite(n) && n >= min && n <= max;
  if (
    !p ||
    !Array.isArray(raw.photos) ||
    !raw.photos.length ||
    !between(p.width, 2, 16) ||
    !between(p.height, 2, 16) ||
    !['1', '1.5', '2', 'custom'].includes(p.format) ||
    !['', ...pageNames].includes(p.month) ||
    !validLayouts.has(p.layout) ||
    typeof p.manual !== 'boolean' ||
    !between(p.spacing, 0, 5) ||
    typeof p.bg !== 'string' ||
    !/^#[0-9a-f]{6}$/i.test(p.bg)
  ) {
    invalid();
  }

  const radius = p.radius == null ? 0 : p.radius;
  const border = p.border == null ? 0 : p.border;
  const caption = p.caption == null ? '' : p.caption;
  const captionPos = p.captionPos == null ? 'bottom' : p.captionPos;
  if (
    !between(radius, 0, 4) ||
    !between(border, 0, 1.5) ||
    typeof caption !== 'string' ||
    !['top', 'bottom'].includes(captionPos)
  ) {
    invalid();
  }

  const page = {
    width: p.width,
    height: p.height,
    format: p.format,
    month: p.month,
    layout: p.layout,
    spacing: p.spacing,
    radius,
    border,
    bg: p.bg,
    caption: caption.slice(0, 80),
    captionPos,
    manual: p.manual
  };

  const entries = raw.photos.map((photo) => {
    const f = photo?.frame;
    if (
      !f ||
      typeof photo.name !== 'string' ||
      !photo.name ||
      !Number.isSafeInteger(photo.size) ||
      photo.size <= 0 ||
      !Number.isSafeInteger(photo.lastModified) ||
      typeof photo.mime !== 'string' ||
      (photo.sha256 != null && !/^[0-9a-f]{64}$/.test(photo.sha256)) ||
      (photo.base64 != null && (typeof photo.base64 !== 'string' || photo.base64.length !== 4 * Math.ceil(photo.size / 3)))
    ) {
      invalid();
    }
    const frame = {};
    for (const [key, min, max] of [
      ['x', -1e-9, 1],
      ['y', -1e-9, 1],
      ['w', 0, 1.000000001],
      ['h', 0, 1.000000001],
      ['panX', 0, 1],
      ['panY', 0, 1],
      ['zoom', 100, 400],
      ['turn', 0, 3],
      ['brightness', 50, 150],
      ['contrast', 50, 150],
      ['saturation', 0, 200]
    ]) {
      if (!between(f[key], min, max)) invalid();
      frame[key] = f[key];
    }
    if (!Number.isInteger(f.turn) || f.w <= 0 || f.h <= 0 || f.x + f.w > 1.00000001 || f.y + f.h > 1.00000001) {
      invalid();
    }
    return { photo, frame, file: null };
  });

  return { page, entries };
}

function showMissing() {
  const list = $('missingList');
  list.replaceChildren();
  const missing = opening.entries.filter((entry) => !entry.file);
  for (const { photo } of missing) {
    const li = document.createElement('li');
    li.textContent = photo.name + ' · ' + (photo.size / 1024 / 1024).toFixed(2) + ' MB';
    list.append(li);
  }
  projectStatus(
    'Choose the original ' +
      (missing.length === 1 ? 'photo' : 'photos') +
      ' listed below. You can select several together, in any order.'
  );
  $('relink').hidden = false;
  $('relink').disabled = false;
  $('closeProject').hidden = false;
}

function finishOpening() {
  opening = null;
  $('projectDialog').close();
  busy = false;
  sync();
}

async function matchOriginals(files) {
  const byName = new Map();
  for (const file of new Set(files)) {
    if (!byName.has(file.name)) byName.set(file.name, []);
    byName.get(file.name).push(file);
  }
  for (const entry of opening.entries) {
    if (entry.file) continue;
    const p = entry.photo;
    const candidates = (byName.get(p.name) || []).filter((f) => f.size === p.size);
    if (p.sha256) {
      for (const f of candidates) {
        const hash = await fingerprint(f);
        if (!hash) throw new Error('Open this editor as a local HTML file or over HTTPS to verify the original photos.');
        if (hash === p.sha256) {
          entry.file = f;
          break;
        }
      }
    } else {
      const exact = candidates.filter((f) => f.lastModified === p.lastModified);
      if (exact.length === 1) entry.file = exact[0];
      else if (candidates.length === 1) entry.file = candidates[0];
    }
  }
}

async function completeOrRelink() {
  if (opening.entries.some((e) => !e.file)) {
    showMissing();
    return;
  }
  const staged = [];
  const frames = [];
  const page = opening.page;
  try {
    for (const { file, frame } of opening.entries) {
      projectStatus('Opening ' + file.name + '…');
      const url = URL.createObjectURL(file);
      const a = { file, url, name: file.name };
      staged.push(a);
      try {
        a.img = await decode(url);
      } catch {
        throw new Error('This browser could not open ' + file.name + '.');
      }
      a.w = a.img.naturalWidth;
      a.h = a.img.naturalHeight;
      frames.push({ ...frame, id: nextId++ });
    }
  } catch (e) {
    staged.forEach((a) => URL.revokeObjectURL(a.url));
    throw e;
  }
  const before = snap();
  frames.forEach((f, i) => assets.set(f.id, staged[i]));
  state = { ...page, frames };
  selected = null;
  pair = null;
  mode = 'move';
  tab = 'layout';
  remember(before);
  dirty = false;
  finishOpening();
  notice('Opened ' + monthLabel(page.month) + ' layout with ' + frames.length + (frames.length === 1 ? ' photo.' : ' photos.'));
}

async function openLayout(file) {
  if (!file || busy || drag) return;
  busy = true;
  sync();
  $('projectTitle').textContent = 'Open layout';
  $('missingList').replaceChildren();
  $('relink').hidden = true;
  $('closeProject').hidden = true;
  projectStatus('Reading ' + file.name + '…');
  $('projectDialog').showModal();
  try {
    let raw;
    try {
      raw = JSON.parse(await file.text());
    } catch {
      throw new Error('Choose a valid Keepsake layout JSON file.');
    }
    opening = readLayout(raw);
    $('projectTitle').textContent = monthLabel(opening.page.month) + ' layout';
    for (const entry of opening.entries) {
      const p = entry.photo;
      if (p.base64 == null) continue;
      const decoded =
        typeof Uint8Array.fromBase64 === 'function'
          ? Uint8Array.fromBase64(p.base64)
          : Uint8Array.from(atob(p.base64), (c) => c.charCodeAt(0));
      const original = new File([decoded], p.name, { type: p.mime, lastModified: p.lastModified });
      if (original.size !== p.size) throw new Error('Incomplete photo in layout: ' + p.name);
      const hash = p.sha256 ? await fingerprint(original) : null;
      if (hash && hash !== p.sha256) throw new Error('Photo data has changed for ' + p.name + '.');
      entry.file = original;
      delete p.base64;
    }
    await matchOriginals(state.frames.map((f) => assets.get(f.id).file));
    await completeOrRelink();
  } catch (error) {
    finishOpening();
    notice('Could not open layout. ' + error.message);
  }
}

$('saveLayout').onclick = saveLayout;
$('openLayout').onclick = () => $('configFile').click();
$('configFile').onchange = (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  openLayout(file);
};
$('closeProject').onclick = finishOpening;
$('projectDialog').addEventListener('cancel', (e) => {
  e.preventDefault();
  if (!$('closeProject').hidden) finishOpening();
});
$('relink').onclick = () => $('originals').click();
$('originals').onchange = async (e) => {
  const files = [...e.target.files];
  e.target.value = '';
  if (!opening || !files.length) return;
  $('relink').disabled = true;
  $('closeProject').hidden = true;
  projectStatus('Matching original photos…');
  try {
    await matchOriginals(files);
    await completeOrRelink();
    if (opening) projectStatus('Still needed below. Choose the original files with these names and contents.');
  } catch (error) {
    finishOpening();
    notice('Could not open layout. ' + error.message);
  }
};

/* ============================================================================
 * Boot
 * ========================================================================== */
$('export').onclick = handleExportClick;
new ResizeObserver(repaint).observe($('sheet'));
sync();
checkSavedDraft();

const sampleURLs = __SAMPLE_URLS__;
sampleURLs.forEach(async (url, i) => {
  try {
    const img = await decode(url);
    samples[i] = { img, w: img.naturalWidth, h: img.naturalHeight };
    repaint();
  } catch {}
});
