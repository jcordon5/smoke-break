// Rolls the three gift packs (docs/packs/*.epub) with the same code the page uses.
//   npm i playwright && node web/packs.mjs [base url]
// CHROME=/path/to/chrome uses a browser you already have.
import { chromium } from 'playwright'; import fs from 'fs';
const W = new URL('.', import.meta.url).pathname, BASE = process.argv[2] || 'https://jcordon5.github.io/smoke-break/', O = W + '../docs/packs/'; fs.mkdirSync(O, { recursive: true });
const src = ['zip', 'libro', 'corte', 'qr', 'textos', 'arte', 'prensa', 'lia'].map(f => fs.readFileSync(`${W}src/${f}.js`, 'utf8')).join('\n'), b64 = f => fs.readFileSync(W + f).toString('base64');
const br = await chromium.launch({ executablePath: process.env.CHROME }), F = [['SB Sans', b64('fuentes/bricolage.woff2')], ['SB Serif', b64('fuentes/newsreader.woff2')]], logo = b64('logo.png'), sabe = { en: b64('sabe-en.txt'), es: b64('sabe-es.txt') };
await Promise.all(['en', 'es', 'jekyll'].map(async n => {
  const p = await br.newPage(); p.on('pageerror', e => { console.error(n, e.message); process.exitCode = 1; }); await p.addScriptTag({ content: src });
  const r = await p.evaluate(async ([j, F, logo, base, sabe]) => { SABE = async l => Uint8Array.from(atob(sabe[l]), c => c.charCodeAt(0)).buffer; for (const [n, b] of F) { const x = new FontFace(n, `url(data:font/woff2;base64,${b})`, { weight: '200 800' }); await x.load(); document.fonts.add(x); } const i = new Image(); i.src = 'data:image/png;base64,' + logo; await i.decode(); LOGO = i;
    const [B, R] = deJson(j), u = new Uint8Array(await (await epub(B, R, base)).arrayBuffer()); let s = ''; for (let k = 0; k < u.length; k += 8192) s += String.fromCharCode(...u.subarray(k, k + 8192)); return btoa(s); }, [JSON.parse(fs.readFileSync(`${W}regalo-${n}.json`)), F, logo, BASE, sabe]);
  fs.writeFileSync(O + n + '.epub', Buffer.from(r, 'base64')); console.log(n, fs.statSync(O + n + '.epub').size >> 10, 'KB');
})); await br.close();
