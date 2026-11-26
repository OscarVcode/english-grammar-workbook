import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { join } from 'node:path';

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, combined, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0; // filter None
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }
  const compressed = deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function drawWorkbookIcon(size) {
  const buf = Buffer.alloc(size * size * 4);
  const navy = [27, 42, 74, 255];
  const spine = [43, 65, 112, 255];
  const paper = [250, 248, 245, 255];
  const rule = [212, 204, 188, 255];
  const amber = [180, 83, 9, 255];
  const white = [255, 255, 255, 255];

  const setPixel = (x, y, c) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const idx = (y * size + x) * 4;
    buf[idx] = c[0];
    buf[idx + 1] = c[1];
    buf[idx + 2] = c[2];
    buf[idx + 3] = c[3];
  };

  const inRoundedRect = (x, y, rx, ry, rw, rh, rad) => {
    if (x < rx || x >= rx + rw || y < ry || y >= ry + rh) return false;
    const cx = x < rx + rad ? rx + rad : x > rx + rw - rad ? rx + rw - rad : x;
    const cy = y < ry + rad ? ry + rad : y > ry + rh - rad ? ry + rh - rad : y;
    const dx = x - cx;
    const dy = y - cy;
    return dx * dx + dy * dy <= rad * rad;
  };

  const margin = Math.round(size * 0.17);
  const bookW = size - margin * 2;
  const bookH = size - margin * 2;
  const spineW = Math.round(size * 0.11);
  const rad = Math.round(size * 0.06);

  const lineX1 = margin + spineW + Math.round(size * 0.07);
  const lineX2 = margin + bookW - Math.round(size * 0.07);
  const lineH = Math.max(3, Math.round(size * 0.028));
  const y1 = Math.round(size * 0.32);
  const y2 = Math.round(size * 0.44);
  const y3 = Math.round(size * 0.56);
  const y4 = Math.round(size * 0.68);

  const badgeCx = Math.round(size * 0.71);
  const badgeCy = Math.round(size * 0.69);
  const badgeR = Math.round(size * 0.1);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let color = navy;
      if (inRoundedRect(x, y, margin, margin, bookW, bookH, rad)) {
        if (x < margin + spineW) {
          color = spine;
        } else {
          color = paper;
          if (
            x >= lineX1 &&
            x <= lineX2 &&
            ((y >= y1 && y < y1 + lineH) ||
              (y >= y2 && y < y2 + lineH) ||
              (y >= y3 && y < y3 + lineH && x <= lineX2 - Math.round(size * 0.08)) ||
              (y >= y4 && y < y4 + lineH && x <= lineX2 - Math.round(size * 0.14)))
          ) {
            color = y >= y4 ? navy : rule;
          }
        }
      }

      const dx = x - badgeCx;
      const dy = y - badgeCy;
      if (dx * dx + dy * dy <= badgeR * badgeR) {
        color = amber;
        // Draw crisp checkmark inside badge
        const nx = dx / badgeR;
        const ny = dy / badgeR;
        const seg1 = Math.abs(ny - (nx + 0.18)) < 0.18 && nx >= -0.45 && nx <= -0.05;
        const seg2 = Math.abs(ny - (-nx + 0.08)) < 0.18 && nx >= -0.05 && nx <= 0.48;
        if (seg1 || seg2) {
          color = white;
        }
      }
      setPixel(x, y, color);
    }
  }

  return encodePng(size, size, buf);
}

const outDir = join(process.cwd(), 'public', 'icons');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'icon-192.png'), drawWorkbookIcon(192));
writeFileSync(join(outDir, 'icon-512.png'), drawWorkbookIcon(512));
writeFileSync(join(outDir, 'apple-touch-icon.png'), drawWorkbookIcon(180));
console.log('Generated PWA icons in public/icons/');
