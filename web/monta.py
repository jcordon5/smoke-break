#!/usr/bin/env python3
# Builds everything: the web page (docs/, served by GitHub Pages) and the CrossPoint plugin.
#   python3 web/monta.py [base url]     then     node web/packs.mjs [base url]
import json,os,shutil,sys
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(D); L=lambda f:open(f'{D}/src/{f}').read()
BASE=sys.argv[1] if len(sys.argv)>1 else 'https://jcordon5.github.io/smoke-break/'
com='\n'.join(L(f+'.js') for f in ('zip','libro','corte','qr','textos','arte','prensa','lia','app'))
css=f'const CSS_SB = {json.dumps(L("estilo.css"),ensure_ascii=False)};\n'
S,P=R+'/docs',R+'/smoke-break.crosspoint-plugin'; A=[(D+'/logo.png','logo.png'),*[(f'{D}/regalo-{n}.json',f'regalo-{n}.json') for n in('en','es','jekyll')],*[(f'{D}/fuentes/{n}',n) for n in('bricolage.woff2','newsreader.woff2')],*[(f'{D}/sabe-{l}.txt',f'sabe-{l}.txt') for l in('en','es')]]
for d in(S,P):
    for a,b in A: shutil.copy(a,f'{d}/{b}')
js='(() => {\n'+css+com+'\n'+L('web.js')+'\n})();'
open(S+'/index.html','w').write('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Smoke Break</title><meta name="description" content="Any book, rolled into five-minute cigarettes for your e-reader."><meta name="theme-color" content="#4a412a"><link rel="icon" href="icon.png"><link rel="manifest" href="app.webmanifest"><link rel="apple-touch-icon" href="icon-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Smoke Break"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta property="og:title" content="Smoke Break"><meta property="og:description" content="Any book, rolled into five-minute cigarettes for your e-reader."><meta property="og:image" content="'+BASE+'og.png"><meta name="twitter:card" content="summary_large_image"><style>html{background:#4a412a}body{margin:0}</style></head><body><div id="sb"></div><script src="smoke.js"></script></body></html>'); open(S+'/smoke.js','w').write(js)
# Installable, and works offline
json.dump(dict(name='Smoke Break',short_name='Smoke Break',start_url='./',scope='./',display='standalone',background_color='#4a412a',theme_color='#4a412a',icons=[dict(src=f'icon-{n}.png',sizes=f'{n}x{n}',type='image/png',purpose=p) for n,p in((192,'any'),(512,'any'),(512,'maskable'))]),open(S+'/app.webmanifest','w'))
open(S+'/sw.js','w').write(L('sw.js').replace('FICHEROS',json.dumps(['./','smoke.js','app.webmanifest','icon.png','icon-180.png',*[b for _,b in A]])))
open(P+'/plugin.js','w').write('(() => {\n'+css+f'const BASE_SB = {json.dumps(BASE)};\n'+com+'\n'+L('plugin.js')+'\n})();')
# Gifts offered on the reader itself
v=json.load(open(P+'/device.json')); v['browse']['url']=BASE+'gifts-en.json'; v['browse']['lists'][1]['url']=BASE+'gifts-es.json'
json.dump(v,open(P+'/device.json','w'),ensure_ascii=False,indent=2)
J=dict(title='Dr Jekyll and Mr Hyde',about='Robert Louis Stevenson, 20 × 5 min',id='jekyll',file=BASE+'packs/jekyll.epub')
for l,t,a in(('en','Smoke Break No. 1','20 short stories, 5 min each'),('es','Smoke Break Nº 1','20 cuentos cortos, 5 min cada uno')):
    json.dump([dict(title=t,about=a,id=l,file=f'{BASE}packs/{l}.epub'),J],open(f'{S}/gifts-{l}.json','w'),ensure_ascii=False)
print(BASE,{f:os.path.getsize(P+'/'+f)//1024 for f in sorted(os.listdir(P))})
