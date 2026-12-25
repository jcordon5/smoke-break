// Todo el dibujo de la cajetilla. Sirve igual para la web y para la tinta electrónica.
const SA = '"SB Sans","Arial Narrow",Arial,sans-serif', SE = '"SB Serif",Georgia,serif';
const fs = (px, w = 800) => `${w} ${px}px ${SA}`, fr = (px, w = 700) => `${w} ${px}px ${SE}`;
const lienzo = (w, h, k = 1) => { const c = document.createElement('canvas'); c.width = w * k; c.height = h * k; const x = c.getContext('2d', { willReadFrequently: k === 1 }); x.scale(k, k); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); return [c, x]; };
const TR = {}; let LOGO = null;
function trama(x, n) {
  if (!TR[n]) { const [s, f] = { cork: [9, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 9, 9); g.fillStyle = '#000'; [[2, 2, 1.1], [6.5, 5, .9], [3, 7.3, .8]].forEach(p => { g.beginPath(); g.arc(...p, 0, 7); g.fill(); }); }], fib: [6, g => { g.fillStyle = '#000'; [[1.5, 1.5], [4.5, 4.5]].forEach(p => { g.beginPath(); g.arc(...p, .75, 0, 7); g.fill(); }); }], pin: [10, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 10, 10); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-2, 12); g.lineTo(12, -2); g.moveTo(-2, 2); g.lineTo(2, -2); g.moveTo(8, 12); g.lineTo(12, 8); g.stroke(); }] }[n]; const c = document.createElement('canvas'); c.width = c.height = s * 4; const g = c.getContext('2d'); g.scale(4, 4); f(g); TR[n] = c; }
  const p = x.createPattern(TR[n], 'repeat'); p.setTransform(new DOMMatrix().scale(.25)); return p;
}
function letra(x, X, Y, w, s, sem, col) {
  x.strokeStyle = col; x.lineWidth = 2.5 * s; x.lineCap = x.lineJoin = 'round'; x.beginPath(); let c = X, j = sem * 5 + 2; const e = X + w;
  while (c < e - 14 * s) { const q = 10.5 * s, n = Math.min(2 + (j * 7) % 4, Math.max(1, (e - c) / q | 0)); let a = c, b = Y; x.moveTo(a, b); for (let i = 0; i < n; i++) { const u = ((j + i * 3) % 5 === 1 ? 15 : 8) * s, d = (j + i) % 7 === 3 ? 7 * s : 0; x.bezierCurveTo(a + q * .55, b - u * .2, a + q * .75, b - u, a + q * .45, b - u); a += q * .45; b -= u; x.bezierCurveTo(a - q * .35, b, a - q * .2, b + u + d, a + q * .55, b + u); a += q * .55; b += u; } c += n * q + 8 * s; j++; } x.stroke();
}
function humoTinta(x, X, Y, h, lin, s, col = '#000') {
  const k = h * .52; x.strokeStyle = col; x.lineCap = 'round'; [-7, 0, 7].forEach((d, i) => { x.beginPath(); for (let t = 0; t < 27; t++) x.lineTo(X + d * s * (.25 + t / 26) + Math.sin(t / 26 * 5.2 + i * .5) * (5 + t * 1.05) * s, Y - k * t / 26); x.lineWidth = (3.4 - i * .7) * s; x.stroke(); });
  const tx = X + Math.sin(5.2) * 32 * s, ty = Y - k - 9 * s, st = (h - k - 10 * s) / Math.max(1, lin); for (let i = 0; i < lin; i++) { const w = (150 - i * 26) * s; letra(x, tx - w / 2 + (i % 2 ? 12 : -8) * s, ty - i * st, w, s, i, col); }
}
function renglones(x, t, w) { const o = []; let l = ''; for (const p of t.split(/\s+/)) { const n = l ? l + ' ' + p : p; if (l && x.measureText(n).width > w) { o.push(l); l = p; } else l = n; } if (l) o.push(l); return o; }
// Texto equilibrado que se encoge hasta caber
function cabe(x, t, X, Y, w, h, tam, fuente, lh = 1.02, al = 'center') {
  let L, z; for (z of tam) { x.font = fuente(z); L = renglones(x, t, w); if (L.length * z * lh <= h && L.every(l => x.measureText(l).width <= w)) break; }
  let a = w * .4, b = w; for (let i = 0; i < 8 && L.length > 1; i++) { const m = (a + b) / 2, r = renglones(x, t, m); if (r.length > L.length || r.some(l => x.measureText(l).width > m)) a = m; else b = m; } if (L.length > 1) L = renglones(x, t, b);
  x.textAlign = al; x.textBaseline = 'alphabetic'; const H = L.length * z * lh; L.forEach((l, i) => x.fillText(l, X, Y - H / 2 + i * z * lh + z * .79)); return { H, z, n: L.length };
}
const caja = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
function bandeja(x, fum, W = 460, w = 440) {
  const ox = (W - w) / 2, r = w / 440 * 27.5, p = w / 440 * 58.5, dy = p * .866, hh = dy * 2 + 2 * r + 30; x.save(); x.translate(ox, 4);
  x.fillStyle = '#000'; caja(x, 2, 2, w - 4, hh, 16); x.fill(); x.fillStyle = trama(x, 'pin'); caja(x, 8, 8, w - 16, hh - 12, 11); x.fill(); x.fillStyle = '#000'; caja(x, 11, 11, w - 22, hh - 18, 9); x.fill(); let i = 0;
  [7, 6, 7].forEach((n, f) => { const x0 = w / 2 - (n - 1) * p / 2, y = 2 + hh / 2 + (f - 1) * dy; for (let c = 0; c < n; c++) { i++; x.beginPath(); if (i <= fum) { x.arc(x0 + c * p, y, r - 3, 0, 7); x.setLineDash([3, 5]); x.strokeStyle = '#777'; x.lineWidth = 1.6; x.stroke(); x.setLineDash([]); } else { x.fillStyle = '#fff'; x.arc(x0 + c * p, y, r, 0, 7); x.fill(); x.beginPath(); x.arc(x0 + c * p, y, r - 5, 0, 7); x.fillStyle = trama(x, 'fib'); x.fill(); x.strokeStyle = '#000'; x.lineWidth = 1.8; x.stroke(); } } }); x.restore();
}
function cigTinta(x, X, Y, w, h = 26) {
  const f = 66; x.lineWidth = 2.6; x.strokeStyle = '#000'; x.fillStyle = '#fff'; x.fillRect(X + f, Y, w - f, h); x.strokeRect(X + f, Y, w - f, h); x.fillStyle = trama(x, 'cork'); caja(x, X, Y, f, h, 3); x.fill(); x.stroke(); x.lineWidth = 2; x.beginPath(); x.moveTo(X + f + 7, Y); x.lineTo(X + f + 7, Y + h); x.stroke();
  const e = X + w, punta = () => { x.beginPath(); x.moveTo(e, Y); [[15, 0], [20, 5], [16, 11], [22, 16], [17, h]].forEach(p => x.lineTo(e + p[0], Y + p[1])); x.lineTo(e, Y + h); x.closePath(); }; punta(); x.fillStyle = '#fff'; x.fill(); x.save(); x.clip(); x.lineWidth = 1.5; for (let i = -10; i < 34; i += 6) { x.beginPath(); x.moveTo(e + i, Y); x.lineTo(e + i + 9, Y + h); x.stroke(); } x.restore(); punta(); x.lineWidth = 2.4; x.stroke(); x.fillStyle = '#000'; x.fillRect(e - 5, Y, 8, h);
}
function tapa(x, o) {
  const w = 480, h = 800; x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.fillStyle = trama(x, 'pin'); x.fillRect(0, 0, w, 128); x.fillStyle = '#fff'; x.fillRect(0, 126, w, 5); x.fillStyle = '#000'; x.fillRect(0, 128, w, 1.4);
  x.fillStyle = '#fff'; x.beginPath(); x.arc(240, 318, 172, 0, 7); x.fill(); x.strokeStyle = '#000'; x.lineWidth = 2.5; x.beginPath(); x.arc(240, 318, 164, 0, 7); x.stroke(); humoTinta(x, 262, 300, 112, 3, 1.12);
  x.lineWidth = 3.4; x.fillStyle = '#fff'; x.fillRect(224, 304, 32, 108); x.strokeRect(224, 304, 32, 108); x.beginPath(); [[224, 313], [229, 304], [235, 309], [242, 302], [248, 308], [256, 305], [256, 317], [224, 317]].forEach(p => x.lineTo(...p)); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#000'; x.fillRect(224, 313, 32, 7); x.fillStyle = trama(x, 'cork'); x.fillRect(224, 372, 32, 48); x.strokeRect(224, 372, 32, 48);
  x.fillStyle = '#000'; x.fillRect(0, 408, w, 104); x.fillStyle = '#fff'; x.fillRect(0, 408, w, 5); x.fillRect(0, 507, w, 5); if (LOGO) { const k = 430 / LOGO.width; x.drawImage(LOGO, 25, 460 - LOGO.height * k / 2, 430, LOGO.height * k); }
  x.fillStyle = '#fff'; cabe(x, o.sub.toUpperCase(), 240, 538, 440, 34, [25, 22, 19, 16, 14], z => fs(z, 700));
  if (o.num) { x.font = fs(26); const m = x.measureText(o.num).width; x.fillStyle = '#000'; x.fillRect(18, 15, m + 22, 36); x.fillStyle = '#fff'; x.textAlign = 'left'; x.fillText(o.num, 29, 42); }
  x.fillStyle = '#fff'; x.fillRect(14, 566, w - 28, 218); x.fillStyle = '#000'; cabe(x, o.warn.toUpperCase(), 240, 675, 424, 196, [68, 62, 56, 50, 46, 42, 38], z => fs(z), 1);
}
function portadilla(x, o) {
  x.fillStyle = '#fff'; x.fillRect(0, 0, 460, 716); bandeja(x, o.pos); x.fillStyle = '#000'; x.textAlign = 'center'; x.font = fs(23, 700); x.fillText(o.cuenta, 230, 218);
  const n = o.cap.length, r = cabe(x, o.cap, 230, o.sub ? 335 : 370, 424, 178, [66, 58, 50, 44, 38, 34, 30], z => fr(z), 1.03); if (o.sub) cabe(x, o.sub, 230, 335 + r.H / 2 + 52, 400, 84, [28, 25, 22], z => fr(z, 450), 1.18);
  const L = 118 + Math.min(6, o.min) * 39; humoTinta(x, 20 + L, 632, 122, 3, .84); cigTinta(x, 12, 640, L); x.fillStyle = '#000'; x.textAlign = 'left'; x.font = fs(28); x.fillText(o.min + ' min', 12, 700);
}
function colilla(x, M, o) { const n = M.length, s = Math.floor(460 / n), W = 460, h = 92 + n * s; x.fillStyle = '#fff'; x.fillRect(0, 0, W, h); x.fillStyle = '#000'; x.fillRect(0, 0, W, 3); x.textAlign = 'center'; x.font = fr(38); x.fillText(o.a, W / 2, 46); x.font = fs(21, 600); x.fillText(o.b, W / 2, 74); const ox = (W - n * s) / 2 | 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (M[j][i]) x.fillRect(ox + i * s, 90 + j * s, s, s); }
const altoColilla = M => 92 + M.length * Math.floor(460 / M.length);
function vacia(x, o) { x.fillStyle = '#fff'; x.fillRect(0, 0, 460, 716); bandeja(x, 20); x.fillStyle = '#000'; const r = cabe(x, o.a, 230, 340, 424, 200, [66, 60, 54, 48], z => fr(z), 1.03); cabe(x, o.b, 230, 340 + r.H / 2 + 60, 410, 90, [27, 24], z => fs(z, 600), 1.25); x.lineWidth = 7; x.strokeRect(13.5, 592.5, 433, 114); cabe(x, o.c.toUpperCase(), 230, 650, 400, 92, [34, 31, 28, 25], z => fs(z), 1.05); }
async function png(c) {
  const { width: w, height: h } = c, d = c.getContext('2d').getImageData(0, 0, w, h).data, r = new Uint8Array((w + 1) * h); for (let y = 0, i = 0, k = 0; y < h; y++) { k++; for (let x = 0; x < w; x++, i += 4) r[k++] = Math.min(3, (d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11 + 42) / 85 | 0) * 85; }
  const tr = (t, b) => { const o = new Uint8Array(b.length + 12), v = new DataView(o.buffer); v.setUint32(0, b.length); o.set(bytes(t), 4); o.set(b, 8); v.setUint32(b.length + 8, crc32(o.subarray(4, b.length + 8))); return o; }, H = new Uint8Array(13), v = new DataView(H.buffer); v.setUint32(0, w); v.setUint32(4, h); H.set([8, 0, 0, 0, 0], 8);
  return new Uint8Array(await new Blob([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), tr('IHDR', H), tr('IDAT', await encoge(r, 'deflate')), tr('IEND', new Uint8Array())]).arrayBuffer());
}
