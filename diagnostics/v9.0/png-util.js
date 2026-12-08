// Minimal pure-JS PNG encoder using Node's built-in zlib (zero external dependencies)
import zlib from 'node:zlib';

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

export function encodeRGBAtoPNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter None
    rgba.copy(raw, rowStart + 1, y * stride, (y + 1) * stride);
  }
  const compressed = zlib.deflateSync(raw, { level: 6 });

  return Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

// Render a single MSVA snapshot (N x N) into an RGBA buffer using a FIXED symmetric color scale for pressure p:
// p = 0 => pitch black (0,0,0); p > 0 => bright red; p < 0 => bright blue; aligned group S => crisp silver-white/dark-core band
export function renderFrameRGBA(N, press, S, pScale) {
  const out = Buffer.alloc(N * N * 4);
  for (let j = 0; j < N; j++) {
    // Flip y so physical +y (forward) points UP on the image (matching Diagram 1!)
    const physJ = N - 1 - j;
    for (let i = 0; i < N; i++) {
      const idx = physJ * N + i;
      const pNorm = Math.max(-1, Math.min(1, press[idx] / pScale));
      const s = S[idx];

      let r = 0, g = 0, b = 0;
      if (pNorm > 0) {
        const a = Math.pow(pNorm, 0.85);
        r = Math.round(255 * a);
        g = Math.round(28 * a * a);
        b = Math.round(18 * a * a);
      } else if (pNorm < 0) {
        const a = Math.pow(-pNorm, 0.85);
        r = Math.round(28 * a * a);
        g = Math.round(135 * a);
        b = Math.round(255 * a);
      }

      // Overlay aligned group S as a crisp, high-contrast bright ivory/grey coherent band
      if (s > 0.08) {
        const alpha = Math.min(1, s * 1.15);
        const cr = 232, cg = 236, cb = 242;
        r = Math.round(r * (1 - alpha) + cr * alpha);
        g = Math.round(g * (1 - alpha) + cg * alpha);
        b = Math.round(b * (1 - alpha) + cb * alpha);
      }

      const o = (j * N + i) * 4;
      out[o] = r;
      out[o + 1] = g;
      out[o + 2] = b;
      out[o + 3] = 255;
    }
  }
  return out;
}

export function composeStripPNG(frames, N) {
  const gap = 4;
  const count = frames.length;
  const W = count * N + (count - 1) * gap;
  const H = N;
  const strip = Buffer.alloc(W * H * 4);
  // Dark grey divider background
  for (let i = 0; i < W * H; i++) {
    strip[i * 4] = 48;
    strip[i * 4 + 1] = 52;
    strip[i * 4 + 2] = 60;
    strip[i * 4 + 3] = 255;
  }
  for (let f = 0; f < count; f++) {
    const xOff = f * (N + gap);
    const buf = frames[f];
    for (let y = 0; y < H; y++) {
      buf.copy(strip, (y * W + xOff) * 4, y * N * 4, (y + 1) * N * 4);
    }
  }
  return encodeRGBAtoPNG(W, H, strip);
}
