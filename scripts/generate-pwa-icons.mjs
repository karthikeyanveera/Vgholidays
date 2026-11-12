import fs from "fs";
import path from "path";
import zlib from "zlib";

function createPng(width, height, r, g, b) {
  // Simple solid color PNG generator with CRC32 & zlib
  function crc32(buf) {
    let table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c;
    }
    let crc = -1;
    for (let i = 0; i < buf.length; i++) {
      crc = (crc >>> 8) ^ table[(crc ^ buf[i]) & 0xff];
    }
    return (crc ^ -1) >>> 0;
  }

  function makeChunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, "ascii");
    const crcBuf = Buffer.alloc(4);
    const combined = Buffer.concat([typeBuf, data]);
    crcBuf.writeUInt32BE(crc32(combined), 0);
    return Buffer.concat([len, combined, crcBuf]);
  }

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8; // bit depth
  ihdrData[9] = 2; // RGB color type
  ihdrData[10] = 0; // compression
  ihdrData[11] = 0; // filter
  ihdrData[12] = 0; // interlace
  const ihdr = makeChunk("IHDR", ihdrData);

  // IDAT - Scanlines with filter byte 0
  const rowSize = 1 + width * 3;
  const rawData = Buffer.alloc(rowSize * height);
  for (let y = 0; y < height; y++) {
    const rowOffset = y * rowSize;
    rawData[rowOffset] = 0; // filter None
    for (let x = 0; x < width; x++) {
      // create a subtle border or center circle effect
      const dx = x - width / 2;
      const dy = y - height / 2;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const isInner = dist < (width * 0.42);
      const isBorder = dist < (width * 0.46) && dist >= (width * 0.42);
      
      const pxOffset = rowOffset + 1 + x * 3;
      if (isInner) {
        // Brand dark brown center (#2B2410)
        rawData[pxOffset] = 0x2B;
        rawData[pxOffset + 1] = 0x24;
        rawData[pxOffset + 2] = 0x10;
      } else if (isBorder) {
        // White rim
        rawData[pxOffset] = 0xFF;
        rawData[pxOffset + 1] = 0xFF;
        rawData[pxOffset + 2] = 0xFF;
      } else {
        // Yellow background (#F5B700)
        rawData[pxOffset] = r;
        rawData[pxOffset + 1] = g;
        rawData[pxOffset + 2] = b;
      }
    }
  }

  const compressedData = zlib.deflateSync(rawData);
  const idat = makeChunk("IDAT", compressedData);
  const iend = makeChunk("IEND", Buffer.alloc(0));

  return Buffer.concat([sig, ihdr, idat, iend]);
}

const outDir = path.resolve(process.cwd(), "public/icons");
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Brand Yellow is #F5B700: 245, 183, 0
const icon192 = createPng(192, 192, 245, 183, 0);
fs.writeFileSync(path.join(outDir, "icon-192.png"), icon192);

const icon512 = createPng(512, 512, 245, 183, 0);
fs.writeFileSync(path.join(outDir, "icon-512.png"), icon512);

console.log("Successfully generated icon-192.png and icon-512.png in public/icons/");
