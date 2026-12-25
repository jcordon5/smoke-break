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
