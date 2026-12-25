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
