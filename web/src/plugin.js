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
