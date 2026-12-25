// Abre un EPUB y lo convierte en una tira de bloques (párrafos, títulos, imágenes) lista para cortar.
const INLINE = new Set('a i em b strong span small sup sub br img u s cite q code abbr big tt font ruby rt rp svg'.split(' '));
const CAJA = new Set('div section article main header footer aside blockquote ul ol dl figure center nav table tbody thead tr body'.split(' '));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const atr = s => esc(s).replace(/"/g, '&quot;');
const palabras = t => (t.match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)*/gu) || []).length;
const NUM = /^[\s.\-–—*[\]()]*(\d+|[IVXLCDM]+)[\s.\-–—*[\]()]*$/;
const SALTA = /cover|cubierta|portad|title|titul|(^|\W|_)info|copyright|legal|cr[eé]dit|colo(ph|f)|sinops|synops|toc|(^|\W|_)nav|[ií]ndice|contents|imprint|autor|about|also.?by|newsletter|wrap0/i;
const EXTRA = /(^|\W|_)not[ae]s?(\W|_|\d|$)|footnote|endnote|agradec|acknowledg/i;

function lee(txt, tipo) {
  const e = document.createElement('textarea');
  txt = txt.replace(/^\uFEFF/, '').replace(/&([a-z]\w*);/gi, (m, n) => /^(amp|lt|gt|quot|apos)$/.test(n) ? m : (e.innerHTML = m, e.value));
  let d = new DOMParser().parseFromString(txt, tipo || 'application/xhtml+xml');
  if (!tipo && d.querySelector('parsererror')) d = new DOMParser().parseFromString(txt, 'text/html');
  return d;
}
const une = (base, rel) => { const p = base.split('/').slice(0, -1); for (const x of decodeURIComponent(rel.split('#')[0]).split('/')) x === '..' ? p.pop() : x && x !== '.' && p.push(x); return p.join('/'); };
const nom = e => (e.localName || '').toLowerCase();

async function abrir(buf) {
  const z = await unzip(buf), cont = await z.text('META-INF/container.xml');
  if (!cont) throw Error('noepub');
  const enc = await z.text('META-INF/encryption.xml');
  if (enc && [...enc.matchAll(/EncryptionMethod[^>]*Algorithm="([^"]+)"/g)].some(m => !/embedding|pdf\/enc#RC/.test(m[1]))) throw Error('drm');
  const opf = lee(cont, 'application/xml').querySelector('rootfile').getAttribute('full-path'), O = lee(await z.text(opf), 'application/xml');
  const dc = n => [...O.getElementsByTagNameNS('*', n)].map(e => e.textContent.trim()).filter(Boolean);
  const M = new Map(); for (const i of O.getElementsByTagNameNS('*', 'item')) M.set(i.getAttribute('id'), { f: une(opf, i.getAttribute('href')), t: i.getAttribute('media-type') || '', p: i.getAttribute('properties') || '' });
  const B = { titulo: dc('title')[0] || 'Untitled', autor: dc('creator').join(', '), lang: (dc('language')[0] || 'en').slice(0, 5), css: [], imgs: new Map(), bloques: [], extra: [], z };
  const cub = [...O.getElementsByTagNameNS('*', 'meta')].find(m => m.getAttribute('name') === 'cover')?.getAttribute('content');
  B.portada = [...M.values()].find(i => /cover-image/.test(i.p))?.f || M.get(cub)?.f;
  for (const i of M.values()) if (/css/.test(i.t) && z.has(i.f)) B.css.push([i.f, await z.text(i.f)]);
  // Índice: sirve para poner nombre a capítulos que no llevan título dentro
  const toc = new Map(), nav = [...M.values()].find(i => /(^| )nav( |$)/.test(i.p)), ncx = [...M.values()].find(i => /ncx/.test(i.t));
  if (ncx && z.has(ncx.f)) for (const n of lee(await z.text(ncx.f), 'application/xml').getElementsByTagNameNS('*', 'navPoint')) { const s = [...n.children].find(c => nom(c) === 'content')?.getAttribute('src'), l = n.getElementsByTagNameNS('*', 'text')[0]?.textContent.trim(); if (s && l) toc.set(une(ncx.f, s) + '#' + (s.split('#')[1] || ''), l); }
  else if (nav && z.has(nav.f)) for (const a of lee(await z.text(nav.f)).querySelectorAll('nav a[href]')) { const s = a.getAttribute('href'); toc.set(une(nav.f, s) + '#' + (s.split('#')[1] || ''), a.textContent.trim()); }
  const sp = [...O.getElementsByTagNameNS('*', 'itemref')]; let guten = 0;
  for (const r of sp) {
    const it = M.get(r.getAttribute('idref')); if (!it || !z.has(it.f) || it === nav) continue;
    const d = lee(await z.text(it.f)), body = d.body || d.getElementsByTagNameNS('*', 'body')[0]; if (!body) continue;
    const tipo = [body, ...body.querySelectorAll('section')].map(e => e.getAttribute('epub:type') || e.getAttribute('type') || '').join(' '), base = it.f.split('/').pop();
    const w = palabras(body.textContent), h = body.querySelector('h1,h2,h3')?.textContent.trim() || '';
    if (/project gutenberg/i.test(h) && /license/i.test(h)) continue;
    if (w < 600 && (SALTA.test(base) || /cover|titlepage|toc|copyright|colophon|landmarks/.test(tipo)) && !/chapter|preface|part/.test(tipo)) continue;
    const L = tira(body, it.f, B, toc);
    // Cabecera y pie de Project Gutenberg
    const ini = L.findIndex(b => /^\W*START OF (THE|THIS) PROJECT GUTENBERG/i.test(b.t)), fin = L.findIndex(b => /^\W*END OF (THE|THIS) PROJECT GUTENBERG/i.test(b.t));
    if (fin >= 0) L.length = fin; if (ini >= 0) L.splice(0, ini + 1); else if (/project gutenberg/i.test(L[0]?.t || '')) { const k = L.findIndex((b, i) => i && b.head); L.splice(0, k < 0 ? 1 : k); }
    (EXTRA.test(base) || /notes/.test(tipo) || (w < 900 && EXTRA.test(h)) ? B.extra : B.bloques).push(...L);
  }
  // Índices metidos dentro del texto: rachas de líneas cortas que se repiten luego como títulos, o que son solo enlaces
  const tit = new Set(B.bloques.filter(b => b.head).map(b => norma(b.t))), esInd = b => !b.head && b.w && b.w < 60 && (tit.has(norma(b.t)) || /^(<[^>]+>|\s)*<a[^>]*href="@@[^>]*>.*<\/a>(<[^>]+>|\s)*$/.test(b.inner));
  for (let i = 0; i < B.bloques.length; i++) { let j = i, s = 0; while (j < B.bloques.length && (esInd(B.bloques[j]) || !B.bloques[j].w)) s += esInd(B.bloques[j++]) ? 1 : 0; if (s >= 5) { if (i && B.bloques[i - 1].head && B.bloques[i - 1].w < 5) i--; B.bloques.splice(i, j - i); i--; } else i = Math.max(i, j - 1); }
  // Portadilla repetida al principio
  while (B.bloques.length && (norma(B.bloques[0].t) === norma(B.titulo) || /^(by|por)\s/i.test(B.bloques[0].t) || (!B.bloques[0].w && !B.bloques[0].img))) B.bloques.shift();
  while (B.bloques.length && !B.bloques.at(-1).w && !B.bloques.at(-1).img) B.bloques.pop();
  if (B.bloques.reduce((a, b) => a + b.w, 0) < 200) throw Error('vacio');
  return B;
}

function tira(body, file, B, toc) {
  const out = []; let ids = [file + '#'];
  const ser = n => {
    if (n.nodeType === 3) return esc(n.data.replace(/\s+/g, ' '));
    if (n.nodeType !== 1) return '';
    const t = nom(n); if (/^(script|style|head|title|audio|video|iframe|object)$/.test(t)) return '';
    if (n.id) ids.push(file + '#' + n.id);
    const c = n.getAttribute('class'), k = c ? ` class="${atr(c)}"` : '';
    if (t === 'br') return '<br/>';
    if (t === 'img' || t === 'image') { const s = n.getAttribute('src') || n.getAttribute('href') || n.getAttributeNS('http://www.w3.org/1999/xlink', 'href'); if (!s || /^(data|https?):/.test(s)) return ''; const f = une(file, s); if (!B.z.has(f)) return ''; if (!B.imgs.has(f)) B.imgs.set(f, 'i' + (B.imgs.size + 1) + '.' + f.split('.').pop().toLowerCase()); return `<img${k} src="${B.imgs.get(f)}" alt="${atr(n.getAttribute('alt') || '')}"/>`; }
    const x = [...n.childNodes].map(ser).join('');
    if (t === 'a') { const h = n.getAttribute('href'); return h && !/^(https?|mailto):/.test(h) && !/^\w+:/.test(h) ? `<a${k} href="@@${atr((h[0] === '#' ? file : une(file, h)) + '#' + (h.split('#')[1] || ''))}@@">${x}</a>` : h ? `<a${k} href="${atr(h)}">${x}</a>` : x; }
    if (t === 'svg') return x;
    if (t === 'font' || t === 'tt' || t === 'big') return `<span${k}>${x}</span>`;
    return INLINE.has(t) ? `<${t}${k}>${x}</${t}>` : x;
  };
  const suelta = (n, tag, wrap, kids) => {
    const t = (n.textContent || '').replace(/\s+/g, ' ').trim(), c = n.nodeType === 1 && n.getAttribute('class'), st = n.nodeType === 1 && n.getAttribute('style');
    if (n.nodeType === 1 && n.id) ids.push(file + '#' + n.id);
    const inner = (kids || [...n.childNodes]).map(ser).join('').trim(), img = /<img/.test(inner);
    if (!t && !img && tag !== 'hr') return;
    const lab = ids.map(i => toc.get(i)).find(Boolean), hm = /^h([1-6])$/.exec(tag), corto = palabras(t) <= 30;
    const b = { tag, open: `<${tag}${c ? ` class="${atr(c)}"` : ''}${st ? ` style="${atr(st)}"` : ''}>`, inner, t, w: palabras(t), wrap, ids, img, head: hm && t ? +hm[1] : 0, corte: tag === 'hr' || (/^[\s*•·.~—–\-#⁂❦]+$/.test(t) && !!t) };
    if (!b.head && lab && corto && t && (norma(lab).includes(norma(t)) || norma(t).includes(norma(lab)))) b.head = 2;
    if (!b.head && tag !== 'li' && /^(cap[ií]tulo|chapter|parte|part|libro|book)\s+(\d+|[IVXLC]+|[a-záéíóú]+)\.?$/i.test(t)) b.head = 2;
    if (!b.head && lab && !out.some(x => x.head) && !NUM.test(lab)) b.cap = lab;
    if (b.w > 420 && !img && tag === 'p') { out.push(...parte(n, b, ser)); } else out.push(b);
    ids = [];
  };
  const anda = (el, wrap) => {
    if (el.id) ids.push(file + '#' + el.id);
    let run = []; const vacia = () => { if (run.length && run.some(r => r.textContent.trim() || (r.nodeType === 1 && (nom(r) === 'img' || nom(r) === 'svg' || r.querySelector('img,image'))))) suelta({ nodeType: 0, textContent: run.map(r => r.textContent).join('') }, 'p', wrap, run); run = []; };
    for (const n of el.childNodes) {
      if (n.nodeType === 3 || (n.nodeType === 1 && INLINE.has(nom(n)) && ![...n.children].some(c => /^(p|div|h[1-6])$/.test(nom(c))))) { run.push(n); continue; }
      if (n.nodeType !== 1) continue; vacia();
      const t = nom(n); if (/^(script|style)$/.test(t)) continue;
      const hijos = [...n.children].some(c => !INLINE.has(nom(c)));
      if (hijos && !/^(p|h[1-6]|pre)$/.test(t)) anda(n, /^(table|tbody|thead|tr)$/.test(t) ? wrap : [...wrap, n]);
      else suelta(n, /^(p|h[1-6]|li|pre|hr|blockquote|dt|dd)$/.test(t) ? t : t === 'div' ? 'div' : 'p', wrap);
    }
    vacia();
  };
  anda(body, []); return out;
}
const norma = s => s.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
// Un párrafo larguísimo (el Quijote los tiene) se puede partir, pero solo al acabar una frase.
function parte(el, b, ser) {
  const doc = el.ownerDocument, tw = doc.createTreeWalker(el, 4), nodos = []; let n, txt = '';
  while ((n = tw.nextNode())) { nodos.push([txt.length, n]); txt += n.data; }
  const cortes = []; let u = 0;
  for (const m of txt.matchAll(/[.!?…]["”»’)]*\s+(?=[\p{Lu}¿¡—«“"])/gu)) { const p = m.index + m[0].length; if (palabras(txt.slice(u, p)) >= 110 && palabras(txt.slice(p)) >= 60) { cortes.push(p); u = p; } }
  if (!cortes.length) return [b];
  const sitio = p => { let k = nodos.length - 1; while (nodos[k][0] > p) k--; return [nodos[k][1], p - nodos[k][0]]; };
  const lim = [0, ...cortes, txt.length];
  return lim.slice(1).map((p, i) => { const r = doc.createRange(); r.setStart(...(i ? sitio(lim[i]) : [el, 0])); i < lim.length - 2 ? r.setEnd(...sitio(p)) : r.setEnd(el, el.childNodes.length); const t = txt.slice(lim[i], p); return { ...b, inner: [...r.cloneContents().childNodes].map(ser).join(''), t: t.replace(/\s+/g, ' ').trim(), w: palabras(t), ids: i ? [] : b.ids, cont: i > 0, cap: i ? undefined : b.cap }; });
}
