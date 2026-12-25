// QR en modo bytes, corrección L. Devuelve una matriz de 0/1.
const QE = [7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30], QB = [1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25];
function qr(txt) {
  const D = new TextEncoder().encode(txt), G = (a, b) => { let r = 0; for (let i = 7; i >= 0; i--) { r = (r << 1) ^ ((r >>> 7) * 0x11d); r ^= ((b >>> i) & 1) * a; } return r; };
  const crudo = v => { let r = (16 * v + 128) * v + 64; if (v > 1) { const n = (v / 7 | 0) + 2; r -= (25 * n - 10) * n - 55; if (v > 6) r -= 36; } return r; };
  let v = 1, cap; for (; v <= 40; v++) { cap = (crudo(v) >> 3) - QE[v - 1] * QB[v - 1]; if (D.length * 8 + 4 + (v < 10 ? 8 : 16) <= cap * 8) break; } if (v > 40) return null;
  const bits = [], pon = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push(x >>> i & 1); }; pon(4, 4); pon(D.length, v < 10 ? 8 : 16); D.forEach(b => pon(b, 8)); pon(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0); for (let p = 0xec; bits.length < cap * 8; p ^= 0xec ^ 0x11) pon(p, 8);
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
