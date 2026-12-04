// Renders src/app/icon.svg to PNG (192, 512, maskable 512) and a multi-size favicon.ico (16/32/48).
// Usage: node scripts/make-icons.mjs   (needs Playwright's Chromium, already used by the e2e tests)
import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";

const svg = readFileSync("src/app/icon.svg", "utf8");
const browser = await chromium.launch();
const page = await browser.newPage();

async function render(size, { maskable = false } = {}) {
  // Maskable: full-bleed background, mark inside the 80% safe zone.
  const inner = maskable
    ? `<div style="width:${size}px;height:${size}px;background:#0e0e0d;display:flex;align-items:center;justify-content:center"><div style="width:${size * 0.8}px;height:${size * 0.8}px">${svg.replace("<svg ", '<svg width="100%" height="100%" ')}</div></div>`
    : svg.replace("<svg ", `<svg width="${size}" height="${size}" `);
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;background:transparent">${inner}</body></html>`);
  return page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
}

writeFileSync("public/icons/icon-192.png", await render(192));
writeFileSync("public/icons/icon-512.png", await render(512));
writeFileSync("public/icons/icon-maskable-512.png", await render(512, { maskable: true }));

// ICO container with embedded PNGs (supported by all current browsers and by Google Search).
const pngs = [16, 32, 48];
const images = [];
for (const s of pngs) images.push(await render(s));
const header = Buffer.alloc(6 + 16 * images.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = header.length;
images.forEach((img, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(pngs[i], e);
  header.writeUInt8(pngs[i], e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(img.length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += img.length;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([header, ...images]));
await browser.close();
console.log("icons written");
