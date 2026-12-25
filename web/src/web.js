// Página suelta
{ const d = document.getElementById('sb'), r = d.attachShadow({ mode: 'open' }); r.append(Object.assign(document.createElement('style'), { textContent: CSS_SB })); window.SB = monta(r, { base: location.origin + location.pathname, asset: f => f, arriba: () => scrollTo(0, 0) }); }
