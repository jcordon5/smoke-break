// El cigarrillo suelto (texto plano con marcas), el enlace que lo lleva dentro y el EPUB final.
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const de64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
// \x01…\x02 marca la cursiva
function plano(b) {
  if (b.p != null) return b.p; const d = new DOMParser().parseFromString('<body>' + b.inner, 'text/html').body;
  const f = n => n.nodeType === 3 ? n.data.replace(/[\x01\x02]/g, '') : n.nodeType !== 1 ? '' : /^(IMG|RT|RP)$/.test(n.nodeName) || (n.nodeName === 'SUP' && n.querySelector('a')) ? '' : n.nodeName === 'BR' ? '\n' : /^(I|EM|CITE)$/.test(n.nodeName) ? '\x01' + [...n.childNodes].map(f).join('') + '\x02' : [...n.childNodes].map(f).join('');
  return b.p = f(d).trim();
}
// Lista de párrafos: '# ' título, '*' corte de escena
function hojas(B, c) { const o = []; for (let i = c.i; i < c.j; i++) { const b = B.bloques[i]; let t = b.corte ? '*' : plano(b); if (!t) continue; if (b.cont && o.length) { o[o.length - 1] += ' ' + t; continue; } if (b.head) t = '# ' + t.replace(/[\x01\x02]/g, ''); o.push(t); } return o; }
const rotulo = c => c.sub ? c.cap + '. ' + c.sub : c.cap;
// El cigarrillo entero viaja en la propia dirección. Para el QR, con otro alfabeto y hasta donde quepa
const MODULOS = 153, colaQR = base => { const v = (MODULOS - 17) / 4, bits = capQR(v) * 8 - 20 - 8 * (base.length + 2) - 17; return Math.floor((bits / 5.5 - 1) * 2 / 3) - 2; };
async function enlace(base, B, R, c, paraQR) {
  const l = idioma(B.lang), sello = l === 'es' ? 'S' : 'E', P = await prensaDe(l), una = s => s.replace(/\s+/g, ' ').trim(), txt = hojas(B, c).join('\n\n').replace(/\n{3,}/g, '\n\n').replace(/\0/g, ''), cab = (corto, min) => [corto, c.n, R.cigs.length, min, una(B.titulo).slice(0, 80), una(B.autor).slice(0, 60), una(rotulo(c)).slice(0, 110), ''].join('\n');
  const sella = (u, d) => { const k = crc32(d), o = new Uint8Array(u.length + 2); o[0] = k >> 8; o[1] = k; o.set(u, 2); return o; }; let d = bytes(cab(0, c.min) + txt), tope = paraQR ? colaQR(base) : 1 / 0, r = P.mete(d, tope), entero = true;
  for (let margen = 12; !r.o; margen += 12) { entero = false; const n0 = bytes(cab(0, c.min)).length; let k = r.van.findIndex(x => x > tope - margen), t = new TextDecoder().decode(d.slice(n0, k)).replace(/\ufffd+$/, ''); const f = Math.max(...['. ', '.\n', '? ', '! ', '?\n', '!\n', '.”', '.»', '…'].map(x => t.lastIndexOf(x))); t = f > t.length * .93 ? t.slice(0, f + 1) : t.replace(/\s+\S*$/, '') + '…'; const x = P.mete(bytes(cab(1, Math.max(1, Math.round(palabras(t) / 250))) + t), tope); if (x.o) { d = bytes(cab(1, Math.max(1, Math.round(palabras(t) / 250))) + t); r = x; } }
  const u = sella(r.o, d); return paraQR ? { pre: base + '#' + sello, cola: b41(u) + 'Z', entero } : base + '#c=' + sello + b64(u);
}
const ENLACE = /#(?:c=([SE])([\w-]+)|([SE])([0-9A-Z.\/:+-]+)Z)$/;
async function abreEnlace(h) {
  const m = ENLACE.exec(h); if (!m) return null; const l = (m[1] || m[3]) === 'S' ? 'es' : 'en', u = m[1] ? de64(m[2]) : de41(m[4]), P = await prensaDe(l), d = P.saca(u.subarray(2)), k = crc32(d); if ((k & 65535) !== (u[0] << 8 | u[1])) throw Error('roto');
  const t = new TextDecoder().decode(d).split('\n'); return { calada: t[0] === '1', n: +t[1] || 1, total: +t[2] || 1, min: +t[3] || 1, titulo: t[4], autor: t[5], rot: t[6], lang: l, hojas: t.slice(7).join('\n').split('\n\n') };
}
// Regalos: ya vienen cortados
function deJson(j) {
  const B = { titulo: j.t, autor: j.a, lang: j.l, css: [], imgs: new Map(), bloques: [], extra: [], rel: j.r }, cigs = [];
  j.c.forEach(([cap, sub, ps], n) => { const i = B.bloques.length; for (const p of ps) { const h = p[0] === '#', t = h ? p.slice(2) : p, k = p === '*'; B.bloques.push({ tag: h ? 'h2' : k ? 'hr' : 'p', open: h ? '<h2>' : '<p>', inner: esc(t).replace(/\n/g, '<br/>').replace(/\x01/g, '<em>').replace(/\x02/g, '</em>'), p: t, t: t.replace(/[\x01\x02]/g, ''), w: k ? 0 : palabras(t), wrap: [], ids: [], head: h ? 2 : 0, corte: k }); } const w = B.bloques.slice(i).reduce((a, b) => a + b.w, 0); cigs.push({ i, j: B.bloques.length, cap, sub, w, min: Math.max(1, Math.round(w / 250)), n: n + 1, abre: '' }); });
  const packs = []; for (let i = 0; i < cigs.length; i += 20) packs.push(cigs.slice(i, i + 20)); return [B, { cigs, packs, palabras: cigs.reduce((a, c) => a + c.w, 0) }];
}
const nomFich = t => t.normalize('NFC').replace(/[\\/:*?"<>|\x00-\x1f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80).replace(/[. ]+$/, '') || 'Smoke Break';
const portadaDe = (B, R, k) => { const T = TX[idioma(B.lang)]; return { warn: T.warn[(k + (B.rel ? 0 : 0)) % T.warn.length], sub: B.rel || B.titulo, num: R.packs.length > 1 ? `${k + 1} / ${R.packs.length}` : '' }; };
async function epub(B, R, base, avance = () => {}) {
  const l = idioma(B.lang), T = TX[l], F = [], sp = [], L = B.bloques, x = s => atr(s), clave = 'smokebreak-' + crc32(bytes(B.titulo + B.autor + R.palabras)).toString(16);
  const pon = (n, d, st) => F.push([n, d, st]), hoja = (n, t, b) => { pon(n, `<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${x(B.lang)}" lang="${x(B.lang)}"><head><title>${x(t)}</title><link rel="stylesheet" type="text/css" href="s.css"/></head><body>${b}</body></html>`); };
  const dib = async (n, w, h, f, ...a) => { const [c, g] = lienzo(w, h); f(g, ...a); pon(n, await png(c), true); }, im = (f, a = '') => `<div class="sbi"><img src="${f}" alt="${x(a)}"/></div>`;
  // Destinos de los enlaces internos
  const refs = new Set(), todo = [...L, ...B.extra]; for (const b of todo) for (const m of b.inner.matchAll(/@@(.*?)@@/g)) refs.add(m[1].replace(/&amp;/g, '&')); const don = new Map(); let k = 0;
  const marca = (b, f) => { let s = ''; for (const i of b.ids || []) if (refs.has(i) && !don.has(i)) { const id = 'z' + ++k; don.set(i, f + '#' + id); s += `<span id="${id}"></span>`; } if (s) return { ...b, inner: s + b.inner }; return b; };
  const num = c => 'c' + String(c.n).padStart(3, '0') + '.xhtml', LL = L.slice(); R.cigs.forEach(c => { for (let i = c.i; i < c.j; i++) LL[i] = marca(L[i], num(c)); }); const EX = B.extra.map(b => marca(b, 'notas.xhtml'));
  const fija = h => h.replace(/ href="@@(.*?)@@"/g, (m, i) => { const d = don.get(i.replace(/&amp;/g, '&')); return d ? ` href="${d}"` : ''; });
  const nav = []; let hecho = 0;
  for (let p = 0; p < R.packs.length; p++) {
    const P = R.packs[p], np = 'p' + (p + 1), po = portadaDe(B, R, p); await dib(np + '.png', 480, 800, tapa, po); hoja(np + '.xhtml', `${T.pack} ${p + 1}`, im(np + '.png', po.warn)); sp.push(np + '.xhtml'); const hijos = [];
    for (let i = 0; i < P.length; i++) {
      const c = P[i], id = String(c.n).padStart(3, '0'); await dib('o' + id + '.png', 460, 716, portadilla, { pos: 20 - P.length + i + 1, cuenta: (i + 1) + T.of + P.length, cap: c.cap, sub: c.sub || (c.abre ? (l === 'es' ? '«' + c.abre + '»' : '“' + c.abre + '”') : ''), min: c.min });
      const E = await enlace(base, B, R, c, true).catch(e => { console.warn(e); return null; }), M = E && qr(E.pre, E.cola); let q = ''; if (M) { await dib('q' + id + '.png', 460, altoColilla(M), colilla, M, { a: T.fuego, b: T.escan[+!E.entero] }); q = '<div class="sbi sbq"><img src="q' + id + '.png" alt=""/></div>'; }
      hoja(num(c), rotulo(c), im('o' + id + '.png', rotulo(c)) + q + '<div class="sbf">' + fija(html(LL, c.i, c.j)) + '</div>'); sp.push(num(c)); hijos.push([num(c), `${c.n}. ${rotulo(c)}`]); avance(++hecho / R.cigs.length); if (hecho % 3 === 0) await new Promise(r => setTimeout(r));
    }
    const ult = p === R.packs.length - 1; await dib('v' + (p + 1) + '.png', 460, 716, vacia, ult ? { a: R.packs.length > 1 || !B.rel ? T.fin3 : T.fin1, b: T.fin4, c: T.adv } : { a: T.fin1, b: T.fin2(p + 2), c: T.warn[(p + 1) % T.warn.length] }); hoja('v' + (p + 1) + '.xhtml', T.vacia, im('v' + (p + 1) + '.png', T.vacia)); sp.push('v' + (p + 1) + '.xhtml'); nav.push([np + '.xhtml', `${T.pack} ${p + 1}`, hijos]);
  }
  if (EX.length) { hoja('notas.xhtml', T.notas, fija(html(EX, 0, EX.length))); sp.push('notas.xhtml'); nav.push(['notas.xhtml', T.notas, []]); }
  for (const [o, n] of B.imgs) { const d = await B.z.read(o); if (d) pon(n, d, true); }
  const css = B.css.map(c => c[1]).join('\n').replace(/@charset[^;]*;|@import[^;]*;/gi, '').replace(/@font-face\s*{[^}]*}/gi, '').replace(/url\([^)]*\)/gi, 'none');
  pon('s.css', css + '\n.sbi{margin:0;padding:0;text-align:center;text-indent:0}.sbi img{max-width:100%}.sbf{page-break-before:always}.sbq{page-break-before:always}' + (B.css.length ? '' : 'p{margin:0;text-indent:1.2em;text-align:justify}h2{text-align:center;margin:1em 0}hr{border:0;margin:1em 0}'));
  hoja('nav.xhtml', B.titulo, '<nav epub:type="toc"><ol>' + nav.map(([f, t, h]) => `<li><a href="${f}">${x(t)}</a>${h.length ? '<ol>' + h.map(([a, b]) => `<li><a href="${a}">${x(b)}</a></li>`).join('') + '</ol>' : ''}</li>`).join('') + '</ol></nav>');
  let or = 0; const np = (f, t, h = []) => `<navPoint id="n${++or}" playOrder="${or}"><navLabel><text>${x(t)}</text></navLabel><content src="${f}"/>${h.map(a => np(...a)).join('')}</navPoint>`;
  pon('toc.ncx', `<?xml version="1.0" encoding="utf-8"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="${clave}"/><meta name="dtb:depth" content="2"/></head><docTitle><text>${x(B.titulo)}</text></docTitle><navMap>${nav.map(a => np(...a)).join('')}</navMap></ncx>`);
  const mt = { png: 'image/png', css: 'text/css', xhtml: 'application/xhtml+xml', ncx: 'application/x-dtbncx+xml', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', svg: 'image/svg+xml', webp: 'image/webp' }, id = f => 'x' + f.replace(/\W/g, '_');
  const opf = `<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="u"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="u">${clave}</dc:identifier><dc:title>${x(B.titulo)}</dc:title>${B.autor ? `<dc:creator>${x(B.autor)}</dc:creator>` : ''}<dc:language>${x(B.lang)}</dc:language><meta property="dcterms:modified">${new Date().toISOString().slice(0, 19)}Z</meta><meta name="cover" content="xp1_png"/></metadata><manifest>${F.map(([f]) => `<item id="${id(f)}" href="${f}" media-type="${mt[f.split('.').pop()] || 'application/octet-stream'}"${f === 'p1.png' ? ' properties="cover-image"' : f === 'nav.xhtml' ? ' properties="nav"' : ''}/>`).join('')}</manifest><spine toc="xtoc_ncx">${sp.map(f => `<itemref idref="${id(f)}"/>`).join('')}</spine></package>`;
  return zip([['mimetype', 'application/epub+zip', true], ['META-INF/container.xml', '<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="O/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>'], ['O/content.opf', opf], ...F.map(([n, d, s]) => ['O/' + n, d, s])], 'application/epub+zip');
}
