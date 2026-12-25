// Dónde acaba cada cigarrillo. Busca el reparto con menos coste: tamaño parecido, cortes naturales.
const HABLA = /^\s*(—|–|-|«|“|"|‘|')/;
const GANCHO = /([?!…]|\.\.\.)["”»’)]*\s*$/;
function bordes(L) {
  // Precio de cortar justo antes del bloque i
  return L.map((b, i) => {
    if (!i) return 0; const a = L[i - 1];
    if (a.head || a.corte && !b.head) return a.head ? 9 : .02;
    if (b.head) return b.num ? .04 : 0;
    if (b.cap) return 0; if (b.corte) return .5; if (b.cont) return 1.25;
    if (a.img && !a.w) return .6;
    const da = HABLA.test(a.t), db = HABLA.test(b.t); let c = da && db ? .95 : da || db ? .5 : .32;
    if (GANCHO.test(a.t)) c -= .1; if (a.w && a.w < 14 && !da) c -= .12; return c;
  });
}
// Reparto óptimo en exactamente K cigarrillos (o en los que salgan, si K es 0)
function reparte(L, P, T, K) {
  const n = L.length, W = [0], H = [0]; L.forEach((b, i) => { W.push(W[i] + b.w + (b.img ? 40 : 0)); H.push(H[i] + (b.head && !(i && L[i - 1].head) ? (b.num ? .03 : .3) : 0)); });
  const coste = (i, j) => { const r = (W[j] - W[i] - T) / T; return (r > 0 ? 3.4 * r * r + (r > .25 ? r : 0) : 2.1 * r * r + (r < -.55 ? .6 : 0)) + Math.max(0, H[j] - H[i + 1]); };
  const B = K ? 9 : 0, D = 2 * B + 1, C = new Float64Array((n + 1) * D).fill(1e9), A = new Int32Array((n + 1) * D);
  const cen = j => K ? Math.round(W[j] / W[n] * K) - B : 0; C[K ? B : 0] = 0;
  for (let j = 1; j <= n; j++) {
    const pj = j < n ? P[j] : 0; if (pj > 5) continue; const cj = cen(j);
    for (let i = j - 1; i >= 0; i--) {
      if ((W[j] - W[i] - T) / T > .6 && i < j - 1) break; const co = pj + coste(i, j), ci = cen(i);
      for (let d = 0; d < D; d++) { const e = K ? cj + d - 1 - ci : 0; if (e < 0 || e >= D) continue; const c = C[i * D + e] + co; if (c < C[j * D + d]) { C[j * D + d] = c; A[j * D + d] = i * D + e; } }
    }
  }
  let x = n * D + (K ? K - cen(n) : 0); if (C[x] >= 1e9) return null;
  const r = []; while (x >= D) { const y = A[x]; r.unshift([y / D | 0, x / D | 0]); x = y; } return r;
}
// LOS TÍTULOS EN MAYÚSCULAS, en inglés, pasan a Títulos Normales
const calma = (s, l) => l !== 'en' || /[a-z]/.test(s) || !/[A-Z]{3}/.test(s) ? s : s.toLowerCase().replace(/[a-z’']+/g, (w, i) => i && /^(a|an|the|of|in|on|at|to|and|or|but|for|with|by|from|was|is)$/.test(w) ? w : /^[ivxlc]+$/.test(w) && w !== 'i' ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1));
const corta = (s, n) => s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, '').replace(/[\s,;:.¿¡(«“—-]+$/, '') + '…';
function lia(B) {
  const L = B.bloques; L.forEach((b, i) => { b.num = !!b.head && NUM.test(b.t); b.pega = i > 0 && !!L[i - 1].head; });
  const P = bordes(L), W = L.reduce((a, b) => a + b.w, 0);
  // Cajetillas enteras siempre que se pueda: se ajusta el tamaño hasta que salgan 20 justos por paquete
  const caj = Math.max(1, Math.round(W / 1250 / 20)), quiero = caj * 20, t = W / quiero;
  const R = (t >= 850 && t <= 1650 && reparte(L, P, t, quiero)) || reparte(L, P, t < 850 ? W / Math.max(1, Math.round(W / 1250)) : 1250, 0), T = t;
  // Título de cada uno: el del capítulo donde empieza
  let cap = B.titulo, sub = '', num = '', k = 0; const C = [];
  for (const [i, j] of R) {
    const pon = b => { if (b.cap) { cap = b.cap; sub = num = ''; } if (!b.head) return; if (b.num) { num = b.t.replace(/[^\dIVXLCDM]/g, ''); return; } num = ''; if (norma(b.t) === norma(B.titulo) || /^(by|por|de)\s/i.test(b.t)) return; if (/^(cap[ií]tulo|chapter)\s+\S+$/i.test(cap) && b.pega) { sub = b.t; return; } sub = ''; const m = /^((?:cap[ií]tulo|chapter|part|parte|libro|book)\s+[\wÁÉÍÓÚáéíóúñ]+)[.:\-–—\s]+(.{4,})$/i.exec(b.t); if (m) { cap = m[1]; sub = m[2]; } else cap = b.t; };
    let q = i; while (q < j && (L[q].head || !L[q].w)) pon(L[q++]); if (q < j && L[q].cap) pon(L[q]);
    const w = L.slice(i, j).reduce((a, b) => a + b.w, 0);
    // Si el capítulo empieza un poco más abajo (dedicatorias, prólogos cortos), manda el capítulo
    if (!L[i].head && !L[i].cap && !k) for (let x = q, s = 0; x < j && s < w * .4; s += L[x++].w) if (L[x].head && !L[x].num) { while (x < j && L[x].head) pon(L[x++]); break; }
    const pr = L.slice(i, j).find(b => !b.head && b.w > 5) || L[i];
    C.push({ i, j, cap: corta(calma(cap, B.lang.slice(0, 2)), 64) + (num ? ' · ' + num : ''), sub: corta(calma(sub, B.lang.slice(0, 2)), 70), abre: corta(pr.t, 58), w, min: Math.max(1, Math.round(w / 250)), n: ++k });
    for (; q < j; q++) pon(L[q]);
  }
  const packs = []; for (let i = 0; i < C.length; i += 20) packs.push(C.slice(i, i + 20));
  // Un resto muy pequeño no merece cajetilla propia… pero se deja: es el final del libro
  return { cigs: C, packs, palabras: W, T };
}
// Bloques i..j como XHTML, cerrando y reabriendo las cajas que los contenían
function html(L, i, j) {
  let o = '', ab = []; const tag = e => { const t = (e.localName || 'div').toLowerCase(), k = /^(ul|ol|dl|blockquote)$/.test(t) ? t : 'div', c = e.getAttribute('class'); return [k, `<${k}${c ? ` class="${atr(c)}"` : ''}>`]; };
  for (let x = i; x < j; x++) {
    const b = L[x], w = b.wrap; let k = 0; while (k < ab.length && k < w.length && ab[k][0] === w[k]) k++;
    while (ab.length > k) o += `</${ab.pop()[1]}>`; for (; k < w.length; k++) { const [t, a] = tag(w[k]); o += a; ab.push([w[k], t]); }
    let inner = b.inner; while (x + 1 < j && L[x + 1].cont) inner += L[++x].inner;
    o += b.tag === 'hr' ? '<hr/>' : `${b.open}${inner}</${b.tag}>\n`;
  }
  while (ab.length) o += `</${ab.pop()[1]}>`; return o;
}
