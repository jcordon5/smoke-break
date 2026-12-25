(() => {
const CSS_SB = ":host{all:initial}\n*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}\n.sb{--feo:#4a412a;--hondo:#332d1c;--noche:#14110b;--papel:#f3efe4;--aviso:#ffd21e;--brasa:#ff6a1f;--sa:\"SB Sans\",\"Arial Narrow\",Arial,sans-serif;--se:\"SB Serif\",Georgia,serif;position:relative;min-height:100dvh;background:var(--feo);color:var(--papel);font:500 19px/1.4 var(--sa);overflow-x:clip;-webkit-font-smoothing:antialiased}\nbutton{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}\n:focus-visible{outline:3px solid var(--aviso);outline-offset:4px}\n[hidden]{display:none!important}\n.cab{position:absolute;z-index:5;inset:0 0 auto;display:flex;align-items:center;justify-content:space-between;padding:22px clamp(20px,4vw,56px)}\n.marca img{display:block;height:38px}.der{display:flex;gap:22px;font:700 17px var(--sa);letter-spacing:.03em}.der button{padding:8px 2px;opacity:.6}.der button[aria-pressed=true],.der .x{opacity:1}\n.cta{display:inline-flex;align-items:center;justify-content:center;min-height:62px;padding:0 34px;background:var(--aviso);color:#000;font:800 24px/1 var(--sa);letter-spacing:.005em;position:relative;overflow:hidden;transition:transform .16s,background .2s}.cta:hover{background:#ffe05c}.cta:active{transform:translateY(2px)}.cta i{position:absolute;inset:0;background:rgba(0,0,0,.16);transform:scaleX(var(--p,0));transform-origin:left}.cta span{position:relative;font-variant-numeric:tabular-nums}\n.llano{min-height:48px;padding:0 4px;font:700 19px var(--sa);border-bottom:2px solid currentColor}\n/* Entrada */\n.hero{position:relative;min-height:min(100dvh,980px);display:grid;grid-template-columns:minmax(0,1.42fr) minmax(320px,1fr);align-items:end;gap:clamp(20px,4vw,70px);padding:clamp(200px,29vh,320px) clamp(20px,4vw,56px) 48px}\n.cartel{position:relative;background:#fff;color:#000;border:clamp(9px,1.15vw,17px) solid #000;padding:clamp(20px,2.6vw,42px) clamp(18px,2.4vw,40px) clamp(22px,2.8vw,44px);animation:cae .7s cubic-bezier(.2,.9,.25,1) both}\n.cartel h1{font:800 clamp(40px,min(5.7vw,10.4vh),104px)/.95 var(--sa);text-transform:uppercase;letter-spacing:-.025em;text-wrap:balance}\n.pie{display:flex;flex-wrap:wrap;align-items:center;gap:20px 32px;margin-top:30px}.pie p{font-size:22px;line-height:1.3;max-width:19em}.priv{font-size:16px!important;opacity:.72;width:100%;max-width:none!important}\n@keyframes cae{from{transform:translateY(-40px) rotate(-1.6deg);opacity:0}}\n.reposa{position:absolute;left:7%;bottom:calc(100% + clamp(9px,1.15vw,17px));width:min(430px,64%);height:25px}\n.reposa b{position:absolute;inset:0;display:block;background:linear-gradient(#0000,#0000 38%,rgba(0,0,0,.34)),linear-gradient(90deg,#c58a48 0 25%,#8b5a24 25% 25.7%,#d9a765 25.7% 26.6%,#fbf8f0 26.6%);border-radius:3px 0 0 3px;transform-origin:left;right:var(--q,0%)}\n.reposa b:after{content:\"\";position:absolute;left:100%;top:1px;bottom:1px;width:26px;border-radius:0 9px 7px 0;background:repeating-linear-gradient(98deg,#8d8a84 0 3px,#b9b5ac 3px 5px,#6d6a65 5px 7px);box-shadow:inset 7px 0 6px -2px #ff5a12,inset 3px 0 1px #ffd58a}\n.humo{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:3}\n.vitrina{position:relative;display:grid;place-items:center;align-self:center;height:540px}\n/* Cajetilla en 3D */\n.pq{--e:1;position:relative;width:calc(300px*var(--e));height:calc(500px*var(--e));perspective:1500px;flex:none}\n.pq>.g{position:absolute;left:0;top:0;width:300px;height:500px;transform-origin:0 0;scale:var(--e);transform-style:preserve-3d}\n.gi{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(var(--rx,-24deg)) rotateY(var(--ry,-27deg));transition:transform .5s cubic-bezier(.2,.8,.3,1)}\n.gi *{position:absolute;transform-style:preserve-3d}\n.gi canvas{width:300px;display:block;left:0;top:0}\n.ca{background:#0b0a08}.fr{left:0;width:300px;transform:translateZ(60px);overflow:hidden}.la{width:120px;top:0;height:100%}.lz{left:90px;transform:rotateY(-90deg) translateZ(150px);background:linear-gradient(90deg,#14120d,#231f16)}.ld{left:90px;transform:rotateY(90deg) translateZ(150px);background:#080705}.at{left:0;width:300px;height:100%;transform:translateZ(-60px) rotateY(180deg);background:#0b0a08}\n.lz em{inset:0;display:grid;place-items:center;font:700 21px var(--sa);color:var(--papel);writing-mode:vertical-rl;transform:rotate(180deg);opacity:.85;text-align:center;padding:14px 0}\n.cu{left:0;top:80px;width:300px;height:420px}.fo{left:0;top:-46px;width:300px;height:120px;background:#050403;transform:rotateX(90deg)}\n.ta{left:0;top:0;width:300px;height:80px;transform-origin:50% 100% -60px;transition:transform .9s cubic-bezier(.3,1.25,.4,1)}.ta .te{left:0;top:-60px;width:300px;height:120px;background:#17140e;transform:rotateX(90deg)}\n.pq.ab .ta{transform:rotateX(118deg)}\n.ci{width:37px;height:176px;top:26px;margin-left:-18.500px;transform:translate3d(var(--x),var(--y,60px),var(--z));transition:transform .38s cubic-bezier(.2,1.2,.4,1),opacity .3s;cursor:pointer}\n.pq.ab .ci{--y:0px}.pq.ab .ci:hover{--y:-16px}.pq.ab .ci.el{--y:-66px}.ci.no{visibility:hidden}\n.ci u{inset:0;border-radius:2px;background:radial-gradient(circle at 30% 20%,#b87b3c 1.1px,#0000 1.6px) 0 0/9px 7px,radial-gradient(circle at 70% 70%,#dda768 1px,#0000 1.5px) 3px 2px/11px 9px,linear-gradient(90deg,#7c4c1d,#d2965090 22%,#e2ab68 38%,#c58746 62%,#6d4117)}\n.ci s{left:0;top:-18.500px;width:37px;height:37px;border-radius:50%;background:radial-gradient(#cfc8b8 .8px,#0000 1.2px) 0 0/4px 4px,#f7f3ea;border:2px solid #c98f4d;transform:rotateX(90deg)}\n/* Estanco */\n.estanco{background:var(--hondo);padding:56px clamp(20px,4vw,56px) 90px}.balda+.balda{margin-top:64px}.balda h2{font:800 34px/1 var(--sa);margin-bottom:26px}\n.fila{display:flex;flex-wrap:wrap;gap:34px 40px;align-items:flex-end}\n.caj{width:172px;text-align:left;display:block;position:relative}.caj .c{display:block;position:relative;transition:transform .3s cubic-bezier(.2,1,.3,1);box-shadow:9px 9px 0 #0b0a08}.caj:hover .c{transform:translate(-4px,-10px) rotate(-1.5deg)}.caj canvas{display:block;width:172px}.caj b{display:block;margin-top:22px;font:700 21px/1.12 var(--se);text-wrap:balance}.caj small{display:block;font-size:16px;opacity:.75;margin-top:5px}\n.uno{position:relative}.caj .en{color:var(--aviso);opacity:1;font-weight:700}.tir{position:absolute;right:-4px;top:-38px;font-size:15px;font-weight:700;opacity:.6;padding:8px 0}.tir:hover{opacity:1}\n/* Prospecto */\n.como{background:var(--hondo);padding:56px clamp(20px,4vw,56px) 0}.estanco+.como{padding:0 clamp(20px,4vw,56px) 80px}.prosp{background:#fff;color:#000;border:10px solid #000;padding:clamp(24px,3vw,44px)}.prosp h2{font:800 34px/1 var(--sa);margin-bottom:34px}.prosp ol{list-style:none;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px clamp(20px,3vw,48px)}.prosp canvas{display:block;width:200px;max-width:100%;margin-bottom:20px}.prosp b{display:block;font:700 25px/1.1 var(--se)}.prosp li span{display:block;font-size:18px;line-height:1.35;margin-top:8px;max-width:17em}.prosp p{margin-top:32px;padding-top:18px;border-top:3px solid #000;font-weight:700;font-size:18px}\n/* Liado */\n.liado{position:fixed;inset:0;z-index:20;background:var(--feo);display:grid;place-items:end start}.liado canvas{position:absolute;inset:0;width:100%;height:100%}.liado div{position:relative;padding:clamp(20px,4vw,56px)}.liado strong{display:block;font:800 clamp(100px,18vw,270px)/.78 var(--sa);font-variant-numeric:tabular-nums;letter-spacing:-.03em}.liado span{display:block;font:500 clamp(22px,2.6vw,34px)/1.2 var(--se);margin-top:22px;max-width:16em}\n/* Cartón */\n.carton{min-height:100dvh;display:grid;grid-template-columns:minmax(0,1fr) minmax(360px,1fr);grid-template-rows:1fr auto;gap:0 clamp(20px,5vw,80px);padding:110px clamp(20px,4vw,56px) 40px}\n.ficha{align-self:center}.ficha h1{font:700 clamp(40px,5.4vw,88px)/1 var(--se);letter-spacing:-.02em;text-wrap:balance}.ficha .au{font:450 24px/1.3 var(--se);margin-top:16px;opacity:.85}\n.cifras{display:flex;gap:34px;margin:34px 0 38px}.cifras b{display:block;font:800 54px/.95 var(--sa);font-variant-numeric:tabular-nums}.cifras span{font-size:18px;opacity:.8}\n.acc{display:flex;flex-wrap:wrap;gap:18px 30px;align-items:center}\n.mesa{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;min-width:0}.mesa .pq{margin-top:96px}\n.dice{width:min(420px,100%);min-height:176px;margin-top:52px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px}.dice b{font:700 25px/1.15 var(--se);text-wrap:balance}.dice span{opacity:.8;font-size:18px}.dice .cta{margin-top:12px;min-height:54px}\n.tiras{grid-column:1/-1;display:flex;gap:16px;overflow-x:auto;padding:16px 4px 14px;margin-top:24px;scrollbar-width:thin;scrollbar-color:var(--papel) transparent}.tiras button{flex:none;opacity:.55;transition:.2s;border:3px solid transparent}.tiras button[aria-current=true]{opacity:1;border-color:var(--aviso)}.tiras canvas{display:block;width:62px}\n/* Fumar */\n.fumar{position:relative;background:var(--noche);min-height:100dvh;--b:clamp(150px,27vh,270px)}.fumar canvas{position:fixed;left:0;top:0;width:100%;pointer-events:none;z-index:2}\n.pitillo{position:relative;width:min(100%,720px);margin:0 auto;padding-top:var(--b);animation:sube 1s cubic-bezier(.2,.8,.2,1) both}@keyframes sube{from{translate:0 60vh}}\n.hoja{background:linear-gradient(90deg,rgba(38,26,8,.42),rgba(38,26,8,.1) 5%,rgba(255,255,255,.35) 24%,rgba(255,255,255,0) 60%,rgba(38,26,8,.12) 94%,rgba(38,26,8,.5)),#f4f0e6;color:#1b1710;padding:76px clamp(26px,9.500%,74px) 70px;font:430 21px/1.62 var(--se)}\n.hoja p{text-indent:1.4em;hyphens:auto}.hoja h2+p,.hoja hr+p,.hoja p:first-child{text-indent:0}.hoja h2{font:700 34px/1.1 var(--se);margin:1.1em 0 .8em;text-wrap:balance}.hoja h2:first-child{margin-top:0}.hoja hr{border:0;height:2.6em;background:radial-gradient(circle,#1b1710 2.4px,#0000 3px) center/26px 100% no-repeat}\n.boqui{height:calc(100dvh - var(--b));min-height:420px;color:#241505;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;padding:30px 24px;background:linear-gradient(90deg,rgba(45,22,2,.66),rgba(45,22,2,.12) 14%,rgba(255,236,200,.3) 30%,rgba(255,236,200,0) 62%,rgba(45,22,2,.2) 88%,rgba(45,22,2,.7)),radial-gradient(circle,#a5692c 1.8px,#0000 2.4px) 0 0/19px 15px,radial-gradient(circle,#eec58c 1.6px,#0000 2.2px) 7px 5px/23px 19px,#cf9450;border-top:5px solid #b98a35;box-shadow:inset 0 9px 0 #cf9450,inset 0 13px 0 #e9c777}\n.boqui img{filter:brightness(0);height:64px;opacity:.9}.boqui .cta{background:#17110a;color:var(--papel)}.boqui .cta:hover{background:#000}.boqui .llano{font-size:20px}\n.arr{position:fixed;z-index:4;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;padding:18px clamp(18px,3vw,40px);font:700 17px var(--sa);font-variant-numeric:tabular-nums}.arr{text-shadow:0 0 9px #14110b,0 0 5px #14110b}.arr button{padding:8px 0;text-shadow:inherit}\n/* Te lo pasan */\n.pase{min-height:100dvh;background:var(--noche);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;padding:0 24px clamp(40px,11vh,120px);position:relative}.pase .reposa{position:relative;left:auto;bottom:auto;width:min(620px,72vw);height:38px;margin-bottom:54px}.pase .reposa b:after{width:34px}.pase h1{font:800 clamp(34px,5.2vw,68px)/1 var(--sa);text-wrap:balance;max-width:11em}.pase p{font:450 22px/1.35 var(--se);margin:20px 0 32px;max-width:26em;text-wrap:balance}\n.dicho{position:fixed;z-index:40;left:50%;bottom:34px;translate:-50% 0;background:#000;color:#fff;border:4px solid #fff;outline:8px solid #000;padding:15px 24px;font:800 22px/1.15 var(--sa);max-width:min(92vw,560px);width:max-content;text-align:center;animation:cae .35s both}\n.cae{position:fixed;inset:0;z-index:30;display:grid;place-items:center;background:var(--aviso);color:#000;border:18px solid #000;font:800 clamp(40px,7.5vw,110px)/1 var(--sa);text-align:center;pointer-events:none}\n@media(max-height:900px) and (min-width:861px){.mesa .pq{--e:.82;margin-top:70px}.vitrina .pq{--e:.92}}\n@media(max-width:860px){.cartel h1{font-size:min(11.6vw,64px)}.hero{grid-template-columns:minmax(0,1fr);padding-top:216px;gap:0;padding-bottom:20px}.vitrina{height:510px;margin-top:20px}.vitrina .pq{--e:.8}.pie p{font-size:20px}.pie .cta{width:100%}.cab{padding-top:16px}.marca img{height:32px}.estanco{padding-top:44px}.fila{gap:40px 26px}.caj,.caj canvas{width:146px}.caj{width:146px}.carton{grid-template-columns:minmax(0,1fr);grid-template-rows:none;padding-top:88px}.ficha{order:0}.cifras{margin:22px 0 24px;gap:26px}.cifras b{font-size:42px}.mesa .pq{--e:.86;margin-top:86px}.acc .cta{width:100%}.hoja{font-size:19.500px;line-height:1.58}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n@media(max-width:860px){.prosp ol{grid-template-columns:minmax(0,1fr)}.prosp li{display:grid;grid-template-columns:104px minmax(0,1fr);gap:0 20px;align-content:center}.prosp canvas{width:104px;margin:0;grid-row:1/3;align-self:center}.prosp b{align-self:end}.como{padding-top:44px}}\n/* Instalada en el móvil: hueco para la barra de estado */\n.cab,.arr{margin-top:env(safe-area-inset-top)}.hero,.carton{border-top:env(safe-area-inset-top) solid transparent}.estanco,.como:last-child,.pase{border-bottom:env(safe-area-inset-bottom) solid transparent}.dicho{margin-bottom:env(safe-area-inset-bottom)}\n";
const BASE_SB = "https://jcordon5.github.io/smoke-break/";
// ZIP de ida y vuelta con lo que ya trae el navegador.
const T = (() => { const t = new Uint32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[i] = c >>> 0; } return t; })();
const crc32 = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
const pasa = async (b, s) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
const encoge = (b, f = 'deflate-raw') => pasa(b, new CompressionStream(f));
const infla = (b, f = 'deflate-raw') => pasa(b, new DecompressionStream(f));
const bytes = x => typeof x === 'string' ? new TextEncoder().encode(x) : x;

async function unzip(buf) {
  const d = new DataView(buf), u = new Uint8Array(buf); let e = buf.byteLength - 22;
  while (e >= 0 && d.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw Error('noepub');
  let p = d.getUint32(e + 16, true); const F = new Map();
  for (let i = d.getUint16(e + 10, true); i--;) {
    const nl = d.getUint16(p + 28, true), n = new TextDecoder().decode(u.subarray(p + 46, p + 46 + nl));
    F.set(n, { m: d.getUint16(p + 10, true), c: d.getUint32(p + 20, true), o: d.getUint32(p + 42, true) });
    p += 46 + nl + d.getUint16(p + 30, true) + d.getUint16(p + 32, true);
  }
  const read = async n => {
    const f = F.get(n); if (!f) return null;
    const s = f.o + 30 + d.getUint16(f.o + 26, true) + d.getUint16(f.o + 28, true), b = u.subarray(s, s + f.c);
    return f.m ? infla(b) : b;
  };
  return { names: [...F.keys()], has: n => F.has(n), read, text: async n => { const b = await read(n); return b && new TextDecoder().decode(b); } };
}

async function zip(files, type) {
  const out = [], dir = []; let o = 0;
  for (const [name, data, store] of files) {
    const b = bytes(data), n = bytes(name), z = store ? b : await encoge(b), m = store ? 0 : 8;
    const h = new DataView(new ArrayBuffer(30)), c = new DataView(new ArrayBuffer(46)), k = crc32(b);
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x800, true); h.setUint16(8, m, true); h.setUint16(12, 0x5b99, true);
    h.setUint32(14, k, true); h.setUint32(18, z.length, true); h.setUint32(22, b.length, true); h.setUint16(26, n.length, true);
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x800, true); c.setUint16(10, m, true); c.setUint16(14, 0x5b99, true);
    c.setUint32(16, k, true); c.setUint32(20, z.length, true); c.setUint32(24, b.length, true); c.setUint16(28, n.length, true); c.setUint32(42, o, true);
    out.push(h, n, z); dir.push(c, n); o += 30 + n.length + z.length;
  }
  const L = dir.reduce((a, x) => a + (x.byteLength ?? x.length), 0), f = new DataView(new ArrayBuffer(22));
  f.setUint32(0, 0x06054b50, true); f.setUint16(8, files.length, true); f.setUint16(10, files.length, true); f.setUint32(12, L, true); f.setUint32(16, o, true);
  return new Blob([...out, ...dir, f], { type });
}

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

// QR con corrección L: un tramo en bytes y otro, opcional, de letras y números (que ocupa menos). Devuelve una matriz de 0/1.
const QE = [7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30], QB = [1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25];
const crudo = v => { let r = (16 * v + 128) * v + 64; if (v > 1) { const n = (v / 7 | 0) + 2; r -= (25 * n - 10) * n - 55; if (v > 6) r -= 36; } return r; }, capQR = v => (crudo(v) >> 3) - QE[v - 1] * QB[v - 1];
const ALN = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
function qr(txt, cola = '') {
  const D = new TextEncoder().encode(txt), G = (a, b) => { let r = 0; for (let i = 7; i >= 0; i--) { r = (r << 1) ^ ((r >>> 7) * 0x11d); r ^= ((b >>> i) & 1) * a; } return r; };
  let v = 1, cap; const nc = v => v < 10 ? 9 : v < 27 ? 11 : 13; for (; v <= 40; v++) { cap = capQR(v); if (D.length * 8 + 4 + (v < 10 ? 8 : 16) + (cola ? 4 + nc(v) + Math.ceil(cola.length * 5.5) : 0) <= cap * 8) break; } if (v > 40) return null;
  const bits = [], pon = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push(x >>> i & 1); }; pon(4, 4); pon(D.length, v < 10 ? 8 : 16); D.forEach(b => pon(b, 8)); if (cola) { pon(2, 4); pon(cola.length, nc(v)); for (let i = 0; i < cola.length; i += 2) i + 1 < cola.length ? pon(ALN.indexOf(cola[i]) * 45 + ALN.indexOf(cola[i + 1]), 11) : pon(ALN.indexOf(cola[i]), 6); } pon(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0); for (let p = 0xec; bits.length < cap * 8; p ^= 0xec ^ 0x11) pon(p, 8);
  const dat = []; for (let i = 0; i < bits.length; i += 8) dat.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  const ne = QE[v - 1], nb = QB[v - 1], tot = crudo(v) >> 3, cortos = nb - tot % nb, lc = tot / nb | 0;
  const gen = Array(ne).fill(0); gen[ne - 1] = 1; for (let i = 0, r = 1; i < ne; i++) { for (let j = 0; j < ne; j++) { gen[j] = G(gen[j], r); if (j + 1 < ne) gen[j] ^= gen[j + 1]; } r = G(r, 2); }
  const bl = []; for (let i = 0, k = 0; i < nb; i++) { const d = dat.slice(k, k += lc - ne + (i < cortos ? 0 : 1)), e = Array(ne).fill(0); for (const b of d) { const f = b ^ e.shift(); e.push(0); gen.forEach((c, j) => e[j] ^= G(c, f)); } if (i < cortos) d.push(null); bl.push(d.concat(e)); }
  const fin = []; for (let i = 0; i < bl[0].length; i++) for (const b of bl) if (b[i] !== null) fin.push(b[i]);
  const n = v * 4 + 17, M = Array.from({ length: n }, () => Array(n).fill(0)), F = M.map(r => r.slice()), s = (x, y, b) => { if (x >= 0 && y >= 0 && x < n && y < n) { M[y][x] = +b; F[y][x] = 1; } };
  for (let i = 0; i < n; i++) { s(6, i, i % 2 === 0); s(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); s(cx + x, cy + y, d !== 2 && d !== 4); }
  const al = []; if (v > 1) { const k = (v / 7 | 0) + 2, st = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (k * 2 - 2)) * 2; al.push(6); for (let p = n - 7; al.length < k; p -= st) al.splice(1, 0, p); }
  al.forEach((x, i) => al.forEach((y, j) => { if ((!i && !j) || (!i && j === al.length - 1) || (i === al.length - 1 && !j)) return; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) s(x + a, y + b, Math.max(Math.abs(a), Math.abs(b)) !== 1); }));
  const fmt = m => { const d = 8 | m; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); const b = (d << 10 | r) ^ 0x5412, t = i => b >>> i & 1; for (let i = 0; i <= 5; i++) s(8, i, t(i)); s(8, 7, t(6)); s(8, 8, t(7)); s(7, 8, t(8)); for (let i = 9; i < 15; i++) s(14 - i, 8, t(i)); for (let i = 0; i < 8; i++) s(n - 1 - i, 8, t(i)); for (let i = 8; i < 15; i++) s(8, n - 15 + i, t(i)); s(8, n - 8, 1); };
  fmt(0); if (v > 6) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = v << 12 | r; for (let i = 0; i < 18; i++) { const a = n - 11 + i % 3, c = i / 3 | 0, t = b >>> i & 1; s(a, c, t); s(c, a, t); } }
  let i = 0; for (let r = n - 1; r >= 1; r -= 2) { if (r === 6) r = 5; for (let w = 0; w < n; w++) for (let j = 0; j < 2; j++) { const x = r - j, up = ((r + 1) & 2) === 0, y = up ? n - 1 - w : w; if (!F[y][x] && i < fin.length * 8) { M[y][x] = fin[i >> 3] >>> (7 - (i & 7)) & 1; i++; } } }
  const K = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => ((x / 3 | 0) + (y / 2 | 0)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
  const pena = () => { let p = 0, osc = 0; for (let y = 0; y < n; y++) for (const h of [0, 1]) { let run = 0, c = -1; for (let x = 0; x < n; x++) { const m = h ? M[x][y] : M[y][x]; if (m === c) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else { c = m; run = 1; } } } for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { osc += M[y][x]; if (x && y && M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) p += 3; } return p + Math.floor(Math.abs(osc * 20 - n * n * 10) / (n * n)) * 10; };
  const xor = k => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!F[y][x] && !K[k](x, y)) M[y][x] ^= 1; };
  let mej = 0, mp = 1e9; for (let k = 0; k < 8; k++) { xor(k); fmt(k); const p = pena(); if (p < mp) { mp = p; mej = k; } xor(k); } xor(mej); fmt(mej); return M;
}

const TX = {
  en: { warn: ['Reading seriously harms your ignorance', 'Reading kills time', 'Just one more is never just one more', 'Your phone may miss you', 'Contains 20 unfinished thoughts', 'Highly addictive. Do start.', 'Keep within reach of children', 'Quitting now ruins a perfectly good ending', 'People may ask what you are reading', 'Reading in bed causes one last chapter'],
    lema: 'Five minutes at a time.', baja: 'Any book, rolled into cigarettes.', elige: 'Roll a book', suelta: 'Drop it. I’ll roll.', priv: 'EPUB in, tobacco out. It never leaves this browser.', casa: 'On the house', mio: 'Your tobacconist', liando: 'Rolling', cig: ['cigarette', 'cigarettes'], caj: ['pack', 'packs'], h: 'h', horas: 'hours', min: 'min', enciende: 'Light it', baja2: 'Download EPUB', envia: 'Send to my reader', enviando: 'Sending', listo: 'It’s on your reader', bajado: 'Rolled and ready', otro: 'Roll another', atras: 'Back', apaga: 'Stub it out', pasa: 'Pass it on', copiado: 'Link copied. The cigarette is inside it.', sig: 'One more', tira: 'Throw away', seguro: 'Off the reader too?', enlector: 'On your reader', eTira: 'The reader didn’t let go of it. Try again.', sobrecito: 'Someone passed you a cigarette', calada: 'Someone passed you a few drags', liatu: 'Roll your own', queda: n => n < 1 ? 'last drag' : n + ' min left', dela: (n, t) => `No. ${n} of ${t}`, pack: 'Pack', of: ' OF ', sub1: '20 SHORT STORIES', fuego: 'Got a light?', escan: ['Scan it and pass it to a friend.', 'Scan it. A friend gets a few drags.'], fin1: 'That was the last one.', fin2: n => `Pack ${n} is right behind it. Turn the page.`, fin3: 'You smoked the whole book.', fin4: 'Roll another at Smoke Break.', adv: 'Quitting now may cause sudden free time', vacia: 'Empty pack', notas: 'Notes', eDrm: 'This one is locked by the shop (DRM). It won’t burn.', eNo: 'That doesn’t look like an EPUB.', eVacio: 'There’s no text in there to smoke.', eEnv: 'It didn’t reach the reader. Try again.', guarda: 'Save it', eLink: 'It went out. Try again.',
    como: 'How to smoke a book', pasos: [['Roll it', 'Pick an EPUB. You get packs of twenty, five minutes each.'], ['Light it', 'Right here. It burns as you scroll.'], ['Take it with you', 'Download the EPUB and put it on any e-reader.'], ['Pass it on', 'Here, with a link. On the reader, each one opens with a QR code.']], paso3: 'Send it to your reader. It’s in the library, like any other book.', ios: 'On an iPhone: Share, then Add to Home Screen.' },
  es: { warn: ['Leer perjudica gravemente la ignorancia', 'Leer mata el tiempo', 'Uno más nunca es solo uno más', 'Su móvil puede echarle de menos', 'Contiene 20 pensamientos a medias', 'Crea adicción. Empiece cuanto antes.', 'Manténgase al alcance de los niños', 'Dejarlo ahora arruina un buen final', 'Pueden preguntarle qué está leyendo', 'Leer en la cama provoca un último capítulo'],
    lema: 'De cinco en cinco minutos.', baja: 'Cualquier libro, liado en cigarrillos.', elige: 'Liar un libro', suelta: 'Suéltalo, que lo lío.', priv: 'Entra un EPUB, sale tabaco. Nunca sale de este navegador.', casa: 'Invita la casa', mio: 'Tu estanco', liando: 'Liando', cig: ['cigarrillo', 'cigarrillos'], caj: ['cajetilla', 'cajetillas'], h: 'h', horas: 'horas', min: 'min', enciende: 'Encender', baja2: 'Descargar EPUB', envia: 'Mandar a mi lector', enviando: 'Mandando', listo: 'Ya está en tu lector', bajado: 'Liado y listo', otro: 'Liar otro', atras: 'Volver', apaga: 'Apagarlo', pasa: 'Pasárselo a alguien', copiado: 'Enlace copiado. El cigarrillo va dentro.', sig: 'Otro más', tira: 'Tirar', seguro: '¿Del lector también?', enlector: 'En tu lector', eTira: 'El lector no lo ha soltado. Prueba otra vez.', sobrecito: 'Te han pasado un cigarrillo', calada: 'Te han pasado unas caladas', liatu: 'Líate el tuyo', queda: n => n < 1 ? 'última calada' : n + ' min', dela: (n, t) => `Nº ${n} de ${t}`, pack: 'Cajetilla', of: ' DE ', sub1: '20 CUENTOS CORTOS', fuego: '¿Tienes fuego?', escan: ['Escanéalo y pásaselo a alguien.', 'Escanéalo y pásale unas caladas a alguien.'], fin1: 'Era el último.', fin2: n => `La cajetilla ${n} va justo detrás. Pasa la página.`, fin3: 'Te has fumado el libro entero.', fin4: 'Líate otro en Smoke Break.', adv: 'Dejarlo ahora puede causar tiempo libre repentino', vacia: 'Cajetilla vacía', notas: 'Notas', eDrm: 'Este lleva el candado de la tienda (DRM). No arde.', eNo: 'Eso no parece un EPUB.', eVacio: 'Ahí no hay texto que fumar.', eEnv: 'No ha llegado al lector. Prueba otra vez.', guarda: 'Guardarlo', eLink: 'Se ha apagado. Prueba otra vez.',
    como: 'Cómo se fuma un libro', pasos: [['Líalo', 'Elige un EPUB. Salen cajetillas de veinte, a cinco minutos cada uno.'], ['Enciéndelo', 'Aquí mismo. Arde según bajas.'], ['Llévatelo', 'Descarga el EPUB y mételo en cualquier lector.'], ['Pásalo', 'Aquí, con un enlace. En el lector, cada uno empieza con un QR.']], paso3: 'Mándalo a tu lector. Está en la biblioteca, como un libro más.', ios: 'En el iPhone: Compartir y Añadir a pantalla de inicio.' }
};
const idioma = l => /^es/i.test(l || '') ? 'es' : 'en';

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

// La prensa: aprieta un cigarrillo hasta que cabe en un QR. No es un compresor cualquiera: antes de empezar se lee
// los cuentos de sabe-xx.txt, así que ya sabe el idioma y solo apunta lo que le sorprende (mezcla de contextos y codificación aritmética).
// Solo usa sumas, restas, productos y divisiones, que dan lo mismo bit a bit en cualquier navegador.
// OJO: si cambia una coma de sabe-xx.txt o de aquí, los QR y enlaces ya hechos dejan de abrirse.
let SABE = null; // l => ArrayBuffer con sabe-l.txt; lo pone quien monta la página
const respira = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); });
async function prensa(dic) {
  const N = 1 << 20, K = 9, I = K * 2 + 2, T = Array.from({ length: K }, () => new Float32Array(N).fill(.5)), C = Array.from({ length: K }, () => new Uint8Array(N)), W = new Float32Array(256 * I).fill(.16), V = new Float32Array(2304 * I).fill(.16), A = new Float32Array(32).fill(.75), D = new Int32Array(1 << 18).fill(-1), H = new Uint8Array(1 << 20);
  const ln = x => { let e = 0; while (x > 1.5) { x /= 2; e++; } while (x < .75) { x *= 2; e--; } const z = (x - 1) / (x + 1); let s = 0, t = z; for (let i = 1; i < 24; i += 2) { s += t / i; t *= z * z; } return 2 * s + e * .6931471805599453; };
  const exp = x => { let t = 1, s = 1; x /= 1024; for (let i = 1; i < 8; i++) { t *= x / i; s += t; } for (let i = 0; i < 10; i++) s *= s; return s; };
  const ST = new Float32Array(4097), SQ = new Float32Array(4097); for (let i = 0; i <= 4096; i++) { const p = Math.min(4095.5, Math.max(.5, i)) / 4096; ST[i] = ln(p / (1 - p)); SQ[i] = 1 / (1 + exp((2048 - i) / 170)); }
  const sq = x => { x = Math.min(4094.99, Math.max(1, x * 170 + 2048)); const i = x | 0, f = x - i; return SQ[i] * (1 - f) + SQ[i + 1] * f; }, R = Array.from({ length: 61 }, (_, n) => 1 / (n + 1.5)), mz = (a, k) => { a = Math.imul(a ^ k, 0x9E3779B1); return a ^ a >>> 15; };
  let n = 0, pal = 0, ant = 0, m = -1, ml = 0; const ix = new Int32Array(K), s = new Float32Array(I), b = new Int32Array(K), h = i => n >= i ? H[n - i] : 0;
  // Pasa un byte bit a bit. `bit(p)` recibe la probabilidad de que sea 1 y devuelve el que es
  function pasa(bit) {
    let x = 0; for (let i = 1; i <= 6; i++) b[i] = x = mz(x + h(i) + 1, i * 0x1F35); b[7] = mz(pal, 0x3D4D51CB); b[8] = mz(mz(pal, 77) + ant, 0x2545F491); let c0 = 1, pred = m >= 0 ? H[m] : -1;
    for (let i = 7; i >= 0; i--) {
      for (let k = 0; k < K; k++) { let q = Math.imul(b[k] + Math.imul(c0, 0x2F0B4C47) ^ k, 0x9E3779B1); q = (q ^ q >>> 13) & N - 1; ix[k] = q; const t = ST[T[k][q] * 4096 | 0], c = C[k][q]; s[k * 2] = c ? t : 0; s[k * 2 + 1] = c > 2 ? t * (c > 12 ? 1.4 : .8) : 0; }
      const lm = Math.min(31, ml), va = pred >= 0 && (pred | 256) >> i + 1 === c0, pb = pred >> i & 1, t = va ? ST[A[lm] * 4096 | 0] : 0; s[I - 2] = pb ? t : -t; s[I - 1] = .3;
      const w = c0 * I, v = (Math.min(8, va ? 1 + (lm >> 2) : 0) * 256 + h(1)) * I; let d1 = 0, d2 = 0; for (let k = 0; k < I; k++) { d1 += W[w + k] * s[k]; d2 += V[v + k] * s[k]; }
      const y = bit(Math.min(.9998, Math.max(.0002, sq((d1 + d2) / 2)))), e1 = (y - sq(d1)) * .006, e2 = (y - sq(d2)) * .006; for (let k = 0; k < I; k++) { W[w + k] += e1 * s[k]; V[v + k] += e2 * s[k]; }
      for (let k = 0; k < K; k++) { const q = ix[k], c = C[k][q]; T[k][q] += (y - T[k][q]) * R[c]; if (c < 60) C[k][q] = c + 1; } if (va) { A[lm] += ((y === pb) - A[lm]) * .02; if (y !== pb) { m = pred = -1; ml = 0; } } c0 = c0 << 1 | y;
    }
    const c = c0 & 255; H[n++] = c; if (m >= 0) { m++; ml++; } let z = 0; for (let i = 1; i <= 5; i++) z = Math.imul(z + h(i) + 1, 0x2F0B4C47); z = (z ^ z >>> 15) & (1 << 18) - 1; if (m < 0) { m = D[z]; ml = 0; } D[z] = n;
    if (c >= 65 || c > 47 && c < 58) pal = Math.imul(pal + (c | 32), 0x2F0B4C47) + 1 | 0; else if (pal) { ant = pal; pal = 0; } return c;
  }
  const sabido = c => { let i = 7; return () => c >> i-- & 1; }; let t0 = performance.now(); for (let i = 0; i < dic.length; i++) { pasa(sabido(dic[i])); if (!(i & 127) && performance.now() - t0 > 12) { await respira(); t0 = performance.now(); } }
  const partes = [...T, ...C, W, V, A, D], foto = partes.map(x => x.slice()), n0 = n, m0 = [pal, ant, m, ml], limpia = () => { partes.forEach((x, i) => x.set(foto[i])); n = n0; [pal, ant, m, ml] = m0; };
  return {
    // Devuelve los bytes y, por cada letra, cuántos llevaba; si se pasa de `tope` lo deja ahí
    mete(txt, tope = 1 / 0) {
      limpia(); let a = 0, z = 0xffffffff; const o = [], van = []; for (const c of [...txt, 0]) { let i = 7; pasa(p => { const y = c >> i-- & 1, q = a + Math.floor((z - a) * (p * 65536 | 0) / 65536); if (y) z = q; else a = q + 1; while (a >>> 24 === z >>> 24) { o.push(a >>> 24); a = a << 8 >>> 0; z = (z << 8 | 255) >>> 0; } return y; }); van.push(o.length); if (o.length >= tope) return { van, o: null }; }
      o.push((a >>> 24) + 1); return { van, o: new Uint8Array(o) };
    },
    saca(u) {
      limpia(); let a = 0, z = 0xffffffff, k = 0, x = 0; const sig = () => u[k++] || 0; for (let i = 0; i < 4; i++) x = (x << 8 | sig()) >>> 0; const o = [];
      for (;;) { const c = pasa(p => { const q = a + Math.floor((z - a) * (p * 65536 | 0) / 65536), y = +(x <= q); if (y) z = q; else a = q + 1; while (a >>> 24 === z >>> 24) { a = a << 8 >>> 0; z = (z << 8 | 255) >>> 0; x = (x << 8 | sig()) >>> 0; } return y; }); if (!c) return new Uint8Array(o); o.push(c); if (o.length > 9e4 || k > u.length + 8) throw Error('roto'); }
    }
  };
}
// Se queda con la última que se preparó
const prensaDe = l => prensaDe.l === l ? prensaDe.p : (prensaDe.l = l, prensaDe.p = SABE(l).then(b => prensa(new Uint8Array(b))).catch(e => { prensaDe.l = 0; throw e; }));
// Dos bytes en tres letras de las que un QR guarda en menos sitio y valen en una dirección
const A41 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-./:+';
const b41 = u => { let s = ''; for (let i = 0; i < u.length; i += 2) { const v = i + 1 < u.length ? u[i] << 8 | u[i + 1] : u[i]; s += (i + 1 < u.length ? A41[v / 1681 | 0] : '') + A41[(v / 41 | 0) % 41] + A41[v % 41]; } return s; };
const de41 = s => { const o = []; for (let i = 0; i < s.length; i += 3) { let v = 0; const g = s.slice(i, i + 3); for (const c of g) v = v * 41 + A41.indexOf(c); if (g.length === 3) o.push(v >> 8); o.push(v & 255); } return new Uint8Array(o); };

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

const QUIETO = matchMedia('(prefers-reduced-motion:reduce)').matches;
const el = (t, a = {}, ...h) => { const e = document.createElement(t); for (const k in a) { const v = a[k]; if (v == null || v === false) continue; k.startsWith('on') ? e.addEventListener(k.slice(2), v) : k === 'class' ? e.className = v : k === 'st' ? e.style.cssText = v : e.setAttribute(k, v === true ? '' : v); } e.append(...h.flat().filter(x => x != null)); return e; };
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1), APP = navigator.standalone || matchMedia('(display-mode:standalone)').matches;
const espera = ms => new Promise(r => setTimeout(r, ms));
// Humo de seda: dos cintas que se retuercen. Con texto, las letras suben por él.
const curva = (s, t) => Math.pow(s, 1.25) * (Math.sin(s * 4.2 - t * .9) + .6 * Math.sin(s * 7.3 - t * 1.3 + 1));
function velo(g, X, Y, h, t, o = {}) {
  const { a = .075, amp = 46, n = 18, col = '243,239,228' } = o; g.lineWidth = 1.1;
  for (const f of [0, 2.1]) { const G = g.createLinearGradient(0, Y, 0, Y - h); G.addColorStop(0, `rgba(${col},${a * 1.6})`); G.addColorStop(.3, `rgba(${col},${a})`); G.addColorStop(1, `rgba(${col},0)`); g.strokeStyle = G;
    for (let i = 0; i < n; i++) { const u = i / (n - 1) - .5; g.beginPath(); for (let j = 0; j <= 36; j++) { const s = j / 36, w = 78 * Math.pow(s, 1.1) * Math.sin(s * 5.2 - t * .7 + f); g.lineTo(X + curva(s, t + f * .22) * amp + u * w + f * s * 9, Y - h * s); } g.stroke(); } }
}
function letras(g, X, Y, h, t, txt, o = {}) { const { amp = 46, tam = 21, col = '243,239,228', paso = .02 } = o, L = txt.length, f = t * .045; for (let k = 0; k < 1 / paso; k++) { const b = Math.floor(f / paso) - k, s = f - b * paso; if (s < .1 || s > 1) continue; const c = txt[((b % L) + L) % L]; if (c === ' ') continue; const d = (Math.sin(b * 12.9) * 43758.5) % 1; g.save(); g.globalAlpha = Math.min(1, (s - .1) * 5) * Math.pow(1 - s, .8); g.fillStyle = `rgb(${col})`; g.font = `500 ${tam * (.75 + s * .6)}px ${SE}`; g.textAlign = 'center'; g.translate(X + curva(s, t) * amp + d * 46 * s, Y - h * s); g.rotate(Math.sin(t * .8 + b) * .5 * s + d * .35); g.fillText(c, 0, 0); g.restore(); } }
function ajusta(c, w, h) { const k = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(w * k) || c.height !== Math.round(h * k)) { c.width = Math.round(w * k); c.height = Math.round(h * k); } const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); return g; }

// ---- Tu estanco: los libros se quedan en este navegador
const bd = () => new Promise((s, n) => { const r = indexedDB.open('smoke-break', 1); r.onupgradeneeded = () => r.result.createObjectStore('l', { keyPath: 'id' }); r.onsuccess = () => s(r.result); r.onerror = () => n(r.error); });
const guarda = async (m, f) => { try { const d = await bd(), t = d.transaction('l', m), r = f(t.objectStore('l')); return await new Promise((s, n) => { t.oncomplete = () => s(r.result); t.onerror = t.onabort = () => n(t.error); }); } catch { return null; } };
const mem = { lee: k => { try { return JSON.parse(localStorage.getItem('sb-' + k)); } catch { return null; } }, pon: (k, v) => { try { localStorage.setItem('sb-' + k, JSON.stringify(v)); } catch { } } };

function monta(R0, host) {
  let L = mem.lee('l') || idioma(navigator.language), vista = '', fuera = () => {}; SABE = async l => { const r = await fetch(host.asset('sabe-' + l + '.txt')); if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }; const raiz = el('div', { class: 'sb' }); R0.append(raiz); const T = () => TX[L];
  const pinta = (n, ...h) => { fuera(); fuera = () => {}; vista = n; raiz.replaceChildren(...h); host.arriba(); };
  const bucle = f => { let v = true, t0 = performance.now(); const p = t => { if (!v) return; f((t - t0) / 1000, t); if (!QUIETO) requestAnimationFrame(p); }; requestAnimationFrame(p); return () => { v = false; }; };
  const logo = h => el('img', { src: host.asset('logo.png'), alt: 'Smoke Break' });
  const dicho = t => { raiz.querySelector('.dicho')?.remove(); const d = el('div', { class: 'dicho', role: 'status' }, t); raiz.append(d); setTimeout(() => d.remove(), 4200); };
  const cab = () => el('header', { class: 'cab' }, el('button', { class: 'marca', onclick: () => inicio(), 'aria-label': 'Smoke Break' }, logo()), el('div', { class: 'der' }, ...['en', 'es'].map(l => el('button', { 'aria-pressed': String(l === L), lang: l, onclick: () => { L = l; mem.pon('l', l); inicio(); } }, l === 'en' ? 'English' : 'Español')), host.cierra && el('button', { class: 'x', onclick: host.cierra, 'aria-label': '×' }, '✕')));
  const mini = (o, w) => { const k = w * Math.min(2, devicePixelRatio || 1) / 480, [c, g] = lienzo(480, 800, k); g.imageSmoothingQuality = 'high'; tapa(g, o); return c; };

  function paquete(o, cigs, fum = [], elige) {
    const [src, g] = lienzo(480, 800, 1.6); tapa(g, o); const trozo = (y, h) => { const c = document.createElement('canvas'); c.width = 768; c.height = h * 1.6; c.getContext('2d').drawImage(src, 0, -y * 1.6); return c; };
    const cs = []; let i = 0; const dz = 34, filas = [[7, -1], [6, 0], [7, 1]], orden = []; for (const [n, z] of filas) for (let c = 0; c < n; c++) orden.push([150 + (c - (n - 1) / 2) * 40, z * dz, z]);
    // El primero en fumarse es el de delante a la izquierda
    orden.sort((a, b) => b[1] - a[1] || a[0] - b[0]); orden.forEach(([x, z], k) => { const c = cigs[k]; const b = el('button', { class: 'ci' + (!c || fum.includes(c.n) ? ' no' : ''), st: `--x:${x}px;--z:${z}px`, tabindex: elige && c ? 0 : -1, 'aria-label': c ? rotulo(c) : '', onclick: elige && c ? e => { e.stopPropagation(); elige(c, b); } : null, onmouseenter: elige && c ? () => elige(c, b, true) : null }, el('u'), el('s')); cs.push(b); });
    const gi = el('div', { class: 'gi' }, el('div', { class: 'cu' }, el('div', { class: 'ca at' }), el('div', { class: 'ca la lz' }, el('em', {}, o.sub)), el('div', { class: 'ca la ld' }), el('div', { class: 'fo' }), ...cs.map(c => (c.style.top = '-54px', c)), el('div', { class: 'ca fr', st: 'height:420px' }, trozo(128, 672))), el('div', { class: 'ta' }, el('div', { class: 'ca at' }), el('div', { class: 'ca la lz' }), el('div', { class: 'ca la ld' }), el('div', { class: 'ca te' }), el('div', { class: 'ca fr', st: 'height:80px' }, trozo(0, 128))));
    return el('div', { class: 'pq' }, el('div', { class: 'g' }, gi));
  }
  const mece = (zona, p) => zona.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = zona.getBoundingClientRect(); p.style.setProperty('--ry', -27 + ((e.clientX - r.left) / r.width - .5) * 26 + 'deg'); p.style.setProperty('--rx', -24 - ((e.clientY - r.top) / r.height - .5) * 12 + 'deg'); });

  // ---- Entrada
  const fich = el('input', { type: 'file', accept: '.epub,application/epub+zip', hidden: true, onchange: () => { const f = fich.files[0]; fich.value = ''; if (f) lee1(f); } }); R0.append(fich);
  const regalos = () => (L === 'es' ? ['es', 'jekyll'] : ['en', 'jekyll']); const cajon = {}; const regalo = async n => cajon[n] ||= deJson(await (await fetch(host.asset('regalo-' + n + '.json'))).json());
  async function inicio() {
    const [G, mios0, enL] = await Promise.all([Promise.all(regalos().map(regalo)), guarda('readonly', s => s.getAll()), host.lista ? host.lista().catch(() => []) : []]), t = T();
    // En el lector, el estanco enseña lo que hay de verdad en él, lo haya liado este navegador u otro
    const sueltos = new Set(enL), mios = (mios0 || []).sort((a, b) => b.f - a.f).map(m => { const n = nomFich(m.t) + '.epub'; return { ...m, n: sueltos.delete(n) ? n : null }; }); for (const n of sueltos) { const g = G.find(([B]) => nomFich(B.titulo) + '.epub' === n); mios.push({ t: g ? g[0].titulo : n.replace(/\.epub$/i, ''), l: L, n, g }); }
    const cartel = el('div', { class: 'cartel' }, el('div', { class: 'reposa' }, el('b')), el('h1', {}, t.warn[0])), humo = el('canvas', { class: 'humo', 'aria-hidden': 'true' });
    const pq = paquete({ warn: t.warn[1], sub: t.sub1, num: '' }, G[0][1].packs[0], [1]), vit = el('div', { class: 'vitrina' }, pq);
    const hero = el('section', { class: 'hero' }, humo, el('div', {}, cartel, el('div', { class: 'pie' }, el('button', { class: 'cta', onclick: () => fich.click() }, el('span', {}, t.elige)), el('p', {}, t.baja, ' ', t.lema), el('p', { class: 'priv' }, t.priv))), vit);
    const cj = (B, R, f, x, en) => el('div', { class: 'uno' }, x, el(f ? 'button' : 'div', { class: 'caj', onclick: f }, el('span', { class: 'c' }, mini(portadaDe(B, R, 0), 172)), el('b', {}, B.titulo), R.palabras ? el('small', {}, `${R.packs.length} ${t.caj[+(R.packs.length > 1)]}, ${dura(R.palabras)}`) : null, en ? el('small', { class: 'en' }, t.enlector) : null));
    // Tirar uno que está en el lector pide un segundo toque
    const tirar = m => { const b = el('button', { class: 'tir', onclick: async () => { if (m.n && !b.dataset.s) { b.dataset.s = 1; b.textContent = t.seguro; setTimeout(() => { delete b.dataset.s; b.textContent = t.tira; }, 4000); return; } try { if (m.n) await host.borra(m.n); } catch (e) { console.warn(e); return dicho(t.eTira); } if (m.id) await guarda('readwrite', s => s.delete(m.id)); inicio(); } }, t.tira); return b; };
    const est = el('section', { class: 'estanco' }, mios.length ? el('div', { class: 'balda' }, el('h2', {}, t.mio), el('div', { class: 'fila' }, ...mios.map(m => m.g ? cj(m.g[0], m.g[1], () => carton(...m.g), tirar(m), true) : cj({ titulo: m.t, autor: m.a, lang: m.l }, { packs: Array(m.p || 1), palabras: m.w }, m.b && (() => lee1(new Blob([m.b]), true)), tirar(m), m.n)))) : null, el('div', { class: 'balda' }, el('h2', {}, t.casa), el('div', { class: 'fila' }, ...G.map(([B, R]) => cj(B, R, () => carton(B, R))))));
    const co = como(...G[0]); pinta('inicio', cab(), hero, ...(mios.length ? [est, co] : [co, est])); setTimeout(() => pq.classList.add('ab'), 700); mece(hero, pq);
    const punta = cartel.querySelector('.reposa b'), txt = hojas(...[G[0][0], G[0][1].cigs[0]]).filter(p => p.length > 80).join(' ').replace(/[\x01\x02]/g, '') + ' '; vit.addEventListener('click', () => pq.classList.toggle('ab'));
    fuera = bucle(s => { const h = hero.getBoundingClientRect(); if (h.bottom < 0 && s > 1) return; punta.style.setProperty('--q', Math.min(66, s / 300 * 66) + '%'); const p = punta.getBoundingClientRect(), g = ajusta(humo, h.width, h.height), X = p.right - h.left + 16, Y = p.top - h.top + 4, al = Math.max(180, Y - 6); velo(g, X, Y, al, s + 9); letras(g, X, Y, al, s + 30, txt); });
  }
  // Cómo se fuma: cuatro dibujos y cuatro frases
  function como(B, R) {
    const t = T(), dib = f => { const [c, g] = lienzo(200, 150, 2); g.imageSmoothingQuality = 'high'; f(g); return c; }, D = [
      g => { g.translate(55, 0); g.scale(.1875, .1875); tapa(g, portadaDe(B, R, 0)); },
      g => { humoTinta(g, 164, 106, 92, 3, .7); cigTinta(g, 6, 112, 160); },
      g => { g.fillStyle = '#000'; caja(g, 50, 0, 100, 150, 9); g.fill(); g.fillStyle = '#fff'; g.fillRect(57, 7, 86, 128); g.translate(60, 10); g.scale(.174, .174); portadilla(g, { pos: 1, cuenta: '', cap: R.cigs[0].cap, sub: '', min: R.cigs[0].min }); },
      g => { const M = qr(host.base), s = Math.floor(146 / M.length), o = (200 - s * M.length) / 2, y = (150 - s * M.length) / 2; g.fillStyle = '#000'; M.forEach((f, j) => f.forEach((v, i) => v && g.fillRect(o + i * s, y + j * s, s, s))); }];
    return el('section', { class: 'como' }, el('div', { class: 'prosp' }, el('h2', {}, t.como), el('ol', {}, ...t.pasos.map(([a, b], i) => el('li', {}, dib(D[i]), el('b', {}, a), el('span', {}, i === 2 && host.envia ? t.paso3 : b)))), IOS && !APP && !host.envia ? el('p', {}, t.ios) : null));
  }
  const dura = w => { const m = Math.round(w / 250); return m < 60 ? m + ' min' : Math.round(m / 60) + ' ' + T().h; };

  // ---- Entra un libro
  async function lee1(f, callado) {
    let B, R; try { const buf = await f.arrayBuffer(); B = await abrir(buf.slice(0)); R = lia(B); if (!callado) await guarda('readwrite', s => s.put({ id: B.titulo + '|' + B.autor, t: B.titulo, a: B.autor, l: B.lang, p: R.packs.length, w: R.palabras, b: buf, f: Date.now() })); }
    catch (e) { console.warn(e); return dicho(T()[{ drm: 'eDrm', vacio: 'eVacio' }[e.message] || 'eNo']); }
    if (!callado && !QUIETO) await liado(B, R); carton(B, R);
  }
  // La hoja con el texto de verdad se enrolla, coge boquilla y cae en su cajetilla
  async function liado(B, R) {
    const n = R.cigs.length, ver = Math.min(n, 34), c = el('canvas'), num = el('strong', {}, '0'), caja0 = el('div', { class: 'liado' }, c, el('div', {}, num, el('span', {}, B.titulo))); pinta('liado', caja0);
    const cub = R.packs.map((p, i) => i).slice(0, 12).map(i => { const [c, g] = lienzo(480, 800, .7); tapa(g, portadaDe(B, R, i)); return c; }); const hj = [], W = 300, H = 400; for (let i = 0; i < Math.min(ver, 14); i++) { const [h, g] = lienzo(W, H, 2); g.fillStyle = '#f4f0e6'; g.fillRect(0, 0, W, H); g.fillStyle = '#1b1710'; g.font = `430 12.500px ${SE}`; g.textAlign = 'left'; const t = hojas(B, R.cigs[Math.floor(i / ver * n)]).filter(p => p !== '*').map(p => p.replace(/^# |[\x01\x02]/g, '')); let y = 26; for (const p of t) { for (const l of renglones(g, p, W - 44)) { g.fillText(l, 22, y); y += 17; if (y > H - 8) break; } if (y > H - 8) break; y += 5; } hj.push(h); }
    const du = [], ini = []; let s = 0; for (let k = 0; k < ver; k++) { const d = Math.max(.075, 1.5 * Math.pow(.76, k)); ini.push(s); du.push(d); s += d * (k < 3 ? .86 : .7); } const fin = ini[ver - 1] + du[ver - 1] + .75;
    await new Promise(ok => { const para = bucle(t => {
      const w = innerWidth, h = innerHeight, g = ajusta(c, w, h), mv = w < 760, e = mv ? Math.min(1, w / 420) : Math.min(1.25, h / 800), cx = mv ? w / 2 : w * .56, cy = mv ? h * .26 : h * .36, px = mv ? w * .7 : w * .84, py = h * (mv ? .74 : .92);
      const lle = ini.filter((q, k) => t > q + du[k] * .98).length, tot = Math.round(lle / ver * n), np = Math.ceil(tot / 20); num.textContent = tot; const pw = 168 * e, ph = 280 * e, sm = ph * .16, act = Math.min(R.packs.length - 1, Math.max(0, np - 1)), lleno = tot >= n ? 20 : tot - act * 20;
      const base = py - ph + sm, pinta1 = (i, x, y, ab) => { const c = cub[i % cub.length]; g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 24; g.shadowOffsetY = 10; if (ab) { g.drawImage(c, 0, c.height * .16, c.width, c.height * .84, x - pw / 2, y + sm, pw, ph - sm); g.shadowColor = 'transparent'; } else g.drawImage(c, x - pw / 2, y, pw, ph); g.restore(); };
      for (let p = Math.min(act, 11); p >= 1; p--) pinta1(act - p, px - p * 17 * e, py - ph - p * 7 * e, false);
      { const fw = pw / 7.4; for (let i = 0; i < 7; i++) if (i < Math.ceil(lleno / 20 * 7)) { const x = px - pw / 2 + fw * (.2 + i), F = g.createLinearGradient(x, 0, x + fw, 0); F.addColorStop(0, '#7c4c1d'); F.addColorStop(.36, '#e2ab68'); F.addColorStop(1, '#6d4117'); g.fillStyle = F; g.fillRect(x + 1, py - ph + sm - 30 * e, fw - 2, 40 * e); g.fillStyle = '#f7f3ea'; g.beginPath(); g.ellipse(x + fw / 2, py - ph + sm - 30 * e, fw / 2 - 1, 4 * e, 0, 0, 7); g.fill(); } }
      const cima = base - 20 * e;
      for (let k = ver - 1; k >= 0; k--) { const q = (t - ini[k]) / du[k]; if (q < 0 || q > 1) continue; const im = hj[k % hj.length]; g.save(); const en = Math.min(1, q / .2), ro = Math.min(1, Math.max(0, (q - .16) / .46)), bo = Math.min(1, Math.max(0, (q - .6) / .12)), vu = Math.min(1, Math.max(0, (q - .72) / .28)), r2 = ro * ro * (3 - 2 * ro), v2 = vu * vu, X = cx + (px - cx) * v2, Y = cy + (cima - 26 * e - cy) * v2 - Math.sin(vu * Math.PI) * 90 * e + (1 - en) * (1 - en) * h * .7; g.translate(X, Y); g.scale(e * (1 - v2 * .62), e * (1 - v2 * .62)); g.rotate(-.05 + r2 * .05 - vu * 1.571);
        const qd = H * (1 - r2), rad = 5 + r2 * 10; if (qd > 1) { g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 26; g.shadowOffsetY = 12; g.drawImage(im, 0, 0, W * 2, qd * 2, -W / 2, -H / 2 + r2 * H / 2, W, qd); g.shadowColor = 'transparent'; }
        if (ro > 0) { const y = -H / 2 + r2 * H / 2 + qd, G = g.createLinearGradient(0, y - rad, 0, y + rad); G.addColorStop(0, '#d8d2c2'); G.addColorStop(.35, '#fffdf6'); G.addColorStop(1, '#8f8772'); g.fillStyle = G; g.fillRect(-W / 2, y - rad, W, rad * 2); if (bo > 0) { const bw = 78 * bo, F = g.createLinearGradient(0, y - rad, 0, y + rad); F.addColorStop(0, '#a56b2d'); F.addColorStop(.35, '#e2ab68'); F.addColorStop(1, '#6d4117'); g.fillStyle = F; g.fillRect(W / 2 - bw, y - rad - .5, bw, rad * 2 + 1); } } g.restore(); }
      pinta1(act, px, py - ph, t < ini[ver - 1] + du[ver - 1] + .12);
      if (t > fin) { para(); ok(); } }); fuera = () => { para(); ok(); }; });
    fuera = () => {};
  }

  // ---- El cartón: todas las cajetillas del libro
  const idL = B => B.titulo + '|' + B.autor;
  function carton(B, R, k0, sel) {
    const t = T(), F = mem.lee('f:' + idL(B)) || []; let k = k0 ?? Math.max(0, R.packs.findIndex(p => p.some(c => !F.includes(c.n)))), mesa = el('div', { class: 'mesa' }), act; const tiras = R.packs.length > 1 ? el('nav', { class: 'tiras', 'aria-label': t.caj[1] }, ...R.packs.map((p, i) => el('button', { onclick: () => pon(i), 'aria-label': `${t.pack} ${i + 1}` }, mini(portadaDe(B, R, i), 62)))) : null;
    let liada; // Como app en el iPhone no hay descargas: se guarda desde la hoja de compartir, que pide un toque reciente
    const comparte = async () => { try { await navigator.share({ files: [liada] }); bt.textContent = t.bajado; liada = null; } catch (e) { bt.textContent = t.guarda; if (!/Abort|NotAllowed/.test(e.name)) console.warn(e); } };
    const bt = el('span', {}, host.envia ? t.envia : t.baja2), ba = el('i'), cta = el('button', { class: 'cta', onclick: async () => {
      if (cta.dataset.x) return; if (liada) return comparte(); cta.dataset.x = 1; const p = v => { ba.style.setProperty('--p', v); bt.textContent = `${host.envia ? t.enviando : t.liando} ${Math.round(v * 100)}%`; };
      try { const b = await epub(B, R, host.base, v => p(v * (host.envia ? .5 : 1))), n = nomFich(B.titulo) + '.epub'; if (host.envia) { await host.envia(b, n, v => p(.5 + v * .5)); bt.textContent = t.listo; } else if (IOS && APP && navigator.canShare?.({ files: [new File([b], n, { type: b.type })] })) { liada = new File([b], n, { type: b.type }); await comparte(); } else { const u = URL.createObjectURL(b); el('a', { href: u, download: n }).click(); setTimeout(() => URL.revokeObjectURL(u), 6e4); bt.textContent = t.bajado; } ba.style.setProperty('--p', 0); } catch (e) { console.warn(e); dicho(t.eEnv); bt.textContent = host.envia ? t.envia : t.baja2; ba.style.setProperty('--p', 0); } delete cta.dataset.x; } }, ba, bt);
    const cif = (n, s) => el('div', {}, el('b', {}, String(n)), el('span', {}, s)), m = Math.round(R.palabras / 250);
    const ficha = el('div', { class: 'ficha' }, el('h1', {}, B.titulo), B.autor && el('p', { class: 'au' }, B.autor), el('div', { class: 'cifras' }, cif(R.cigs.length, t.cig[+(R.cigs.length > 1)]), cif(R.packs.length, t.caj[+(R.packs.length > 1)]), m < 60 ? cif(m, 'min') : cif(Math.round(m / 60), t.horas)), el('div', { class: 'acc' }, cta, el('button', { class: 'llano', onclick: () => fich.click() }, t.otro)));
    const pag = el('main', { class: 'carton' }, ficha, mesa, tiras); pinta('carton', cab(), pag);
    function pon(i) {
      k = i; tiras && [...tiras.children].forEach((b, j) => { b.setAttribute('aria-current', String(j === i)); }); tiras && tiras.scrollTo({ left: tiras.children[i].offsetLeft - tiras.clientWidth / 2, behavior: 'smooth' });
      const dice = el('div', { class: 'dice', 'aria-live': 'polite' }), elige = (c, b, solo) => { if (act?.c === c) return solo ? 0 : fuma(B, R, c); act?.b.classList.remove('el'); act = { c, b }; b.classList.add('el'); dice.replaceChildren(el('b', {}, rotulo(c)), el('span', {}, `${t.dela(c.n, R.cigs.length)}, ${c.min} min`), el('button', { class: 'cta', onclick: () => fuma(B, R, c) }, el('span', {}, t.enciende))); };
      act = null; const pq = paquete(portadaDe(B, R, i), R.packs[i], F, elige); mesa.replaceChildren(pq, dice); mece(pag, pq); setTimeout(() => { pq.classList.add('ab'); const c = R.packs[i].find(c => !F.includes(c.n)); if (c) elige(c, pq.querySelectorAll('.ci')[R.packs[i].indexOf(c)]); else dice.append(el('b', {}, t.fin1)); }, 420);
    } pon(k);
  }

  // ---- Fumar: la página es el cigarrillo y arde por arriba
  function fuma(B, R, c) { mundo({ hojas: hojas(B, c), rot: rotulo(c), min: c.min, lang: B.lang, comparte: () => enlace(host.base, B, R, c), hecho: () => { const F = mem.lee('f:' + idL(B)) || []; if (!F.includes(c.n)) mem.pon('f:' + idL(B), [...F, c.n]); }, sig: R.cigs[c.n] && (() => fuma(B, R, R.cigs[c.n])), sale: () => carton(B, R, Math.floor((c.n - 1) / 20)) }); }
  const rico = (e, t) => { let i = false; for (const p of t.split(/([\x01\x02])/)) { if (p === '\x01') i = true; else if (p === '\x02') i = false; else p.split('\n').forEach((l, k) => { if (k) e.append(el('br')); if (l) e.append(i ? el('em', {}, l) : l); }); } return e; };
  function mundo(o) {
    let va; /* El enlace se va preparando mientras lees */ const t = T(), hoja = el('article', { class: 'hoja', lang: o.lang }), ps = []; if (!o.hojas.some(p => p[0] === '#')) hoja.append(el('h2', {}, o.rot)); for (const p of o.hojas) { if (p === '*') { hoja.append(el('hr')); continue; } const e = p[0] === '#' ? el('h2', {}, p.slice(2)) : rico(el('p'), p); hoja.append(e); ps.push(e); }
    const boq = el('footer', { class: 'boqui' }, logo(), o.comparte && el('button', { class: 'cta', onclick: async () => { const u = await (va ||= o.comparte()).catch(e => { console.warn(e); va = null; }); if (!u) return dicho(t.eLink); if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { return await navigator.share({ title: o.rot, url: u }); } catch (e) { if (e.name === 'AbortError') return; } } if (await copia(u, R0)) dicho(t.copiado); } }, el('span', {}, t.pasa)), o.liatu ? el('button', { class: 'cta', onclick: o.liatu }, el('span', {}, t.liatu)) : null, o.sig ? el('button', { class: 'llano', onclick: () => { o.hecho?.(); o.sig(); } }, t.sig) : null, o.sale && el('button', { class: 'llano', onclick: () => { o.hecho?.(); o.sale(); } }, t.apaga));
    setTimeout(() => { if (o.comparte) (va ||= o.comparte()).catch(() => { va = null; }); }, 2500);
    const cv = el('canvas', { 'aria-hidden': 'true' }), que = el('span'), pit = el('div', { class: 'pitillo' }, hoja, boq), pag = el('main', { class: 'fumar' }, cv, el('div', { class: 'arr' }, el('button', { onclick: () => o.sale ? o.sale() : o.liatu() }, t.atras), que), pit); pinta('fumar', pag);
    let corte = 0, ya = -1, vel = 0, hecho = false, ceniza = 14; const P = [], fl = []; let med = [], medido = 0; const ruido = (x, d) => 5.5 * Math.sin(x * .019 + d * .011) + 3.4 * Math.sin(x * .053 - d * .017 + 2) + 1.9 * Math.sin(x * .131 + d * .03) + 1.1 * Math.sin(x * .31 + d * .05);
    fuera = bucle((s, ts) => {
      const w = pag.clientWidth, r = hoja.getBoundingClientRect(), top0 = host.techo?.() || 0, b = parseFloat(getComputedStyle(pit).paddingTop) , alto = b + 90, g = ajusta(cv, w, alto); cv.style.height = alto + 'px'; const d = b - (r.top - top0), pr = Math.min(1, Math.max(0, d / r.height)), dif = ya < 0 ? 0 : d - ya; ya = d; vel = vel * .9 + Math.min(40, Math.max(0, dif)) * .1; que.textContent = t.queda(Math.ceil(o.min * (1 - pr) - .15)); if (pr > .985 && !hecho) { hecho = true; o.hecho?.(); }
      const x0 = r.left, x1 = r.right, enc = Math.min(1, Math.max(0, (s - .55) / 1.1)), Y = x => b + ruido(x, d) + 3, viva = .62 + .13 * Math.sin(s * 2.3) + .07 * Math.sin(s * 7.1) + Math.min(.6, vel * .09); if (enc <= 0) { return; }
      const xe = x0 + (x1 - x0) * enc, pts = []; for (let x = x0; x <= xe; x += 5) pts.push([x, Y(x)]); pts.push([xe, Y(xe)]);
      // Lo quemado deja de existir: en el iPhone la página asoma por encima del lienzo, bajo la hora
      const cor = Math.floor((d - b / 2) / 24) * 24; if (cor !== corte) { corte = cor; hoja.style.clipPath = cor > 0 ? `inset(${cor}px 0 0 0)` : ''; }
      // Tapa lo ya quemado
      g.fillStyle = '#14110b'; g.beginPath(); g.moveTo(x0 - 1, 0); pts.forEach(p => g.lineTo(...p)); g.lineTo(xe, 0); g.fill();
      // Papel chamuscado
      g.save(); g.beginPath(); pts.forEach(p => g.lineTo(p[0], p[1])); g.lineTo(xe, alto); g.lineTo(x0, alto); g.clip(); g.lineJoin = 'round'; for (const [lw, c] of [[84, 'rgba(120,66,14,.10)'], [56, 'rgba(96,48,8,.16)'], [34, 'rgba(62,28,4,.30)'], [18, 'rgba(24,10,2,.62)'], [9, 'rgba(8,4,1,.92)']]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); pts.forEach(p => g.lineTo(...p)); g.stroke(); } g.restore();
      // Ceniza, que crece y se cae
      if (dif > 0) ceniza += dif * .045; if (ceniza > 62) { for (let i = 0; i < 46; i++) fl.push({ x: x0 + Math.random() * (xe - x0), y: b - Math.random() * ceniza, vx: (Math.random() - .5) * 60, vy: Math.random() * 40, r: 1.5 + Math.random() * 5, a: 1, g: Math.random() * 6 }); ceniza = 10; }
      const cen = x => Y(x) - ceniza * (.72 + .28 * Math.sin(x * .027 + 4) * Math.sin(x * .011)) - 3 * Math.sin(x * .19); if (pts.length > 2) { const G = g.createLinearGradient(x0, 0, x1, 0); G.addColorStop(0, '#2b2a27'); G.addColorStop(.28, '#a8a49b'); G.addColorStop(.6, '#837f77'); G.addColorStop(1, '#23221f'); g.fillStyle = G; g.beginPath(); pts.forEach(p => g.lineTo(...p)); for (let i = pts.length - 1; i >= 0; i--) g.lineTo(pts[i][0] + (pts[i][0] < x0 + 12 ? 4 : pts[i][0] > x1 - 12 ? -4 : 0), cen(pts[i][0])); g.closePath(); g.fill(); g.save(); g.clip(); g.lineWidth = 1.6; for (let i = 0; i < 9; i++) { g.strokeStyle = i % 2 ? 'rgba(20,18,15,.34)' : 'rgba(235,230,220,.2)'; g.beginPath(); for (let x = x0; x <= xe; x += 9) g.lineTo(x, Y(x) - i * 7 - 4 - 4 * Math.sin(x * .09 + i * 2.1) - 3 * Math.sin(x * .21 + i)); g.stroke(); } g.restore(); }
      // Brasa
      g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = g.lineJoin = 'round'; const fin1 = Math.min(1, Math.max(0, (r.height + 6 - d) / 120)), trz = 1; for (const [lw, c, a, un] of [[52, '255,66,8', .055, 1], [28, '255,76,12', .11, 1], [12, '255,84,16', .5, 0], [6, '255,122,34', .85, 0], [2.4, '255,208,128', .95, 0]]) { if (un) { g.strokeStyle = `rgba(${c},${a * viva * (.25 + .75 * fin1)})`; g.lineWidth = lw; g.beginPath(); pts.forEach(p => g.lineTo(...p)); g.stroke(); continue; } g.lineCap = 'butt'; for (let i = 0; i < pts.length - 1; i += trz) { const x = pts[i][0], cal = .5 + .5 * Math.sin(x * .033 + s * .5 + d * .02) * Math.sin(x * .087 - s * .83 + 1) + .28 * Math.sin(x * .21 + s * 2.1), v = Math.max(lw < 3 ? 0 : .1, Math.min(1, (cal - (lw < 3 ? .3 : 0)) * (lw < 3 ? 1.25 : 1.1))) * a * viva * 1.35 * fin1; if (v < .02) continue; g.strokeStyle = `rgba(${c},${Math.min(1, v)})`; g.lineWidth = lw * (.6 + .5 * Math.max(0, cal)); g.beginPath(); for (let q = i; q <= Math.min(pts.length - 1, i + trz); q++) g.lineTo(...pts[q]); g.stroke(); } } g.restore(); if (enc < 1) { const G = g.createRadialGradient(xe, b, 0, xe, b, 90); G.addColorStop(0, 'rgba(255,236,170,.95)'); G.addColorStop(.25, 'rgba(255,150,40,.6)'); G.addColorStop(1, 'rgba(255,90,10,0)'); g.fillStyle = G; g.fillRect(xe - 90, b - 90, 180, 180); }
      // Humo y palabras quemadas
      const cx = (x0 + x1) / 2, an = Math.min(1, (x1 - x0) / 600); for (const [f, q] of [[-.3, 0], [.08, 4], [.33, 9]]) velo(g, cx + f * (x1 - x0), b - ceniza * .8, b - 4, s + q, { a: (.028 + Math.min(.035, vel * .006)) * enc, amp: 40 * an, n: 13 });
      if (ts - medido > 900) { medido = ts; med = ps.map(p => [p.offsetTop, p.offsetHeight, p.textContent]); } const loc = d + hoja.offsetTop - b, pi = med.find(m => { const y = d + (hoja.offsetTop || b) - 0; return y >= m[0] && y <= m[0] + m[1]; });
      if (pi && enc === 1 && !QUIETO) { const y = d + hoja.offsetTop, fr = (y - pi[0]) / pi[1], cu = Math.min(9, dif > 0 ? dif * .24 + (Math.random() < .3 ? 1 : 0) : Math.random() < .035 ? 1 : 0) | 0, tx = pi[2]; for (let i = 0; i < cu && P.length < 150; i++) { const u = Math.random(), ch = tx[Math.min(tx.length - 1, Math.max(0, Math.floor((fr + (u - .5) * Math.min(1, 60 / tx.length)) * tx.length)))]; if (ch && ch.trim()) P.push({ c: ch, x: x0 + (x1 - x0) * (.1 + .8 * u), y: b - 4, v: 34 + Math.random() * 46, a: 0, t: 0, f: Math.random() * 7, k: 17 + Math.random() * 9, d: 2.2 + Math.random() * 1.6 }); } }
      const dt = Math.min(.05, (ts - (bucle.u || ts)) / 1000); bucle.u = ts; g.textAlign = 'center'; for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.t += dt; const q = p.t / p.d; if (q >= 1) { P.splice(i, 1); continue; } p.y -= (p.v + vel * 5) * dt; p.x += (Math.sin(p.y * .024 + p.f) * 30 + Math.sin(s * 1.1 + p.f) * 12) * dt; g.save(); g.translate(p.x, p.y); g.rotate(Math.sin(p.f + p.t * 1.7) * .7 * q); g.globalAlpha = Math.min(1, p.t * 5) * Math.pow(1 - q, .9) * Math.min(1, Math.max(0, p.y - 12) / 50); const fr = Math.max(0, 1 - p.t * 2.4); g.fillStyle = `rgb(${243 + 12 * fr | 0},${239 - 100 * fr | 0},${228 - 190 * fr | 0})`; g.font = `500 ${p.k * (1 + q * .35)}px ${SE}`; g.fillText(p.c, 0, 0); g.restore(); }
      for (let i = fl.length - 1; i >= 0; i--) { const p = fl[i]; p.vy += 380 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a -= dt * 1.1; if (p.a <= 0 || p.y > alto) { fl.splice(i, 1); continue; } g.globalAlpha = p.a; g.fillStyle = '#9b978e'; g.beginPath(); g.ellipse(p.x, p.y, p.r, p.r * .55, p.g + p.y * .02, 0, 7); g.fill(); } g.globalAlpha = 1;
    });
  }
  // ---- Alguien te lo pasa
  function pase(c) {
    const t = T(), hu = el('canvas', { class: 'humo', 'aria-hidden': 'true' }), ci = el('div', { class: 'reposa' }, el('b')), pg = el('main', { class: 'pase' }, hu, ci, el('h1', {}, c.calada ? t.calada : t.sobrecito), el('p', {}, `${c.titulo}${c.autor ? ', ' + c.autor : ''}`), el('button', { class: 'cta', onclick: () => { try { history.replaceState(null, '', location.pathname + location.search); } catch { } mundo({ hojas: c.hojas, rot: c.rot, min: c.min, lang: c.lang, liatu: inicio }); } }, el('span', {}, t.enciende))); pinta('pase', pg);
    const tx = c.hojas.filter(p => p[0] !== '#' && p !== '*').join(' ').replace(/[\x01\x02]/g, '') + ' ', pu = ci.querySelector('b'); fuera = bucle(s => { const g = ajusta(hu, pg.clientWidth, pg.clientHeight), h = pg.getBoundingClientRect(), p = pu.getBoundingClientRect(), Y = p.top - h.top; velo(g, p.right - h.left + 20, Y, Y * .95, s + 5, { amp: 60 }); letras(g, p.right - h.left + 20, Y, Y * .95, s + 30, tx, { amp: 60, tam: 25, paso: .017 }); });
  }
  async function copia(u, r) { try { await navigator.clipboard.writeText(u); return true; } catch { const a = el('textarea', { st: 'position:fixed;opacity:0' }); a.value = u; r.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { } a.remove(); if (!ok) prompt('Link', u); return ok; } }
  // Soltar un libro en cualquier parte
  let z; const suelta = e => { if (![...(e.dataTransfer?.types || [])].includes('Files')) return; e.preventDefault(); if (e.type === 'dragover') { if (!z) raiz.append(z = el('div', { class: 'cae' }, T().suelta)); clearTimeout(suelta.t); suelta.t = setTimeout(() => { z?.remove(); z = null; }, 260); } else if (e.type === 'drop') { e.stopPropagation(); clearTimeout(suelta.t); z?.remove(); z = null; const f = e.dataTransfer.files[0]; f && lee1(f); } };
  R0.addEventListener('dragover', suelta); R0.addEventListener('drop', suelta);
  (async () => { const f = async (n, a, d) => { try { const x = new FontFace(n, `url("${host.asset(a)}")`, d); await x.load(); document.fonts.add(x); } catch (e) { console.warn(e); } }; const lg = new Image(); await Promise.all([f('SB Sans', 'bricolage.woff2', { weight: '200 800' }), f('SB Serif', 'newsreader.woff2', { weight: '200 800' }), new Promise(r => { lg.onload = () => { LOGO = lg; r(); }; lg.onerror = r; lg.src = host.asset('logo.png'); })]);
    const mira = async () => { let c = null; try { c = await abreEnlace(location.hash); } catch { } c ? pase(c) : inicio(); }; if (!host.envia) addEventListener('hashchange', () => ENLACE.test(location.hash) && mira()); host.envia ? inicio() : mira(); })();
  return { para: () => fuera(), lee1 };
}

// Dentro de la web del propio lector
CrossPoint.registerPlugin(async (caja, api) => {
  const r = caja.attachShadow ? document.createElement('div').attachShadow({ mode: 'open' }) : null; caja.append(r.host);
  r.append(Object.assign(document.createElement('style'), { textContent: CSS_SB + ':host{display:block}.sb.tarj{min-height:0;background:#4a412a;padding:24px;display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:space-between}.tarj img{height:52px}' }));
  const t = TX[idioma(navigator.language)], b = el('button', { class: 'cta', onclick: abre }, el('span', {}, t.elige)); r.append(el('div', { class: 'sb tarj' }, el('img', { src: api.pluginFile('logo.png'), alt: 'Smoke Break' }), b)); let capa, m;
  function abre() {
    if (capa) { capa.hidden = false; document.documentElement.style.overflow = 'hidden'; return; }
    capa = el('div', { st: 'position:fixed;inset:0;z-index:9999;overflow:auto;background:#4a412a' }); const s = capa.attachShadow({ mode: 'open' }); s.append(Object.assign(document.createElement('style'), { textContent: CSS_SB })); document.body.append(capa); document.documentElement.style.overflow = 'hidden';
    m = monta(s, { base: BASE_SB, asset: f => api.pluginFile(f), arriba: () => capa.scrollTo(0, 0), cierra: () => { capa.remove(); m.para(); capa = null; document.documentElement.style.overflow = ''; },
      lista: async () => { const r = await fetch('/api/files?path=' + encodeURIComponent('/Smoke Break')); return r.ok ? (await r.json()).filter(f => f.isEpub).map(f => f.name) : []; },
      borra: async n => { const r = await fetch('/delete', { method: 'POST', body: new URLSearchParams({ path: '/Smoke Break/' + n }) }); if (!r.ok) throw Error(r.status + ' ' + await r.text()); },
      envia: async (blob, n, av) => { await fetch('/mkdir', { method: 'POST', body: new URLSearchParams({ name: 'Smoke Break', path: '/' }) }).catch(() => {}); await new Promise((ok, no) => { const f = new FormData(); f.append('file', blob, n); const x = new XMLHttpRequest(); x.open('POST', '/upload?path=' + encodeURIComponent('/Smoke Break') + '&overwrite=1'); x.upload.onprogress = e => e.lengthComputable && av(e.loaded / e.total); x.onload = () => x.status === 200 ? ok() : no(Error(x.status + ' ' + x.responseText)); x.onerror = () => no(Error('red')); x.send(f); }); } });
  }
});

})();