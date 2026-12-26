// Minimalist Japanese envelope (noshibukuro) & mizuhiki emblem icon generator.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const cx = n / 2;
  const cy = n / 2;
  const envW = n * 0.44;
  const envH = n * 0.64;
  const border = Math.max(2, n * 0.025);
  const bandY = cy - n * 0.03;
  const bandHalf = Math.max(2, n * 0.026);
  const knotR = n * 0.068;

  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const dx = Math.abs(px - cx);
      const dy = Math.abs(py - cy);

      let color = 0xf5f3ec; // washi cream background
      const inEnv = dx <= envW / 2 && dy <= envH / 2;
      const onEnvEdge = inEnv && (dx >= envW / 2 - border || dy >= envH / 2 - border);

      if (inEnv) {
        color = onEnvEdge ? 0x2c2a27 : 0xfffef9;
        // Horizontal mizuhiki band
        if (Math.abs(py - bandY) <= bandHalf) {
          color = py < bandY ? 0x9e3b2e : 0xd8d3c8;
        }
        // Center musubikiri knot ring
        const dist = Math.hypot(px - cx, py - bandY);
        if (dist <= knotR && dist >= knotR * 0.45) {
          color = 0x9e3b2e;
        } else if (dist < knotR * 0.45) {
          color = 0xfffef9;
        }
        // Subtle noshi diamond corner mark (top-right inside envelope)
        const nx = (px - (cx + envW * 0.25));
        const ny = (py - (cy - envH * 0.30));
        if (Math.abs(nx) + Math.abs(ny) <= n * 0.055) {
          color = 0x9e3b2e;
        }
      }
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
