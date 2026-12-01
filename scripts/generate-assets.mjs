// Generates the static images in public/ from the sources in scripts/assets/:
//   - og-image.png          link preview for LinkedIn, WhatsApp, etc. (1200x630)
//   - apple-touch-icon.png  home screen icon on iOS (180x180)
//   - favicon.ico           fallback favicon for old browsers and crawlers (32x32)
//
// It uses the locally installed Chrome in headless mode to take screenshots.
// Usage: pnpm assets   (set CHROME_PATH if Chrome is not in the default location)

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const sources = join(root, 'scripts', 'assets');
const output = join(root, 'public');

const DEFAULT_CHROME_PATHS = {
  win32: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  linux: '/usr/bin/google-chrome',
};

const chrome = process.env.CHROME_PATH ?? DEFAULT_CHROME_PATHS[process.platform];
if (!chrome || !existsSync(chrome)) {
  throw new Error('Chrome not found. Set the CHROME_PATH environment variable.');
}

/** Renders a local file with headless Chrome and saves a PNG screenshot. */
function screenshot(sourceFile, outFile, width, height) {
  // Throwaway profile so the run never touches the user's real Chrome profile
  const profile = mkdtempSync(join(tmpdir(), 'chrome-assets-'));
  try {
    execFileSync(chrome, [
      '--headless',
      '--disable-gpu',
      '--hide-scrollbars',
      `--user-data-dir=${profile}`,
      '--default-background-color=00000000', // transparent background
      '--virtual-time-budget=5000', // give web fonts time to load
      `--window-size=${width},${height}`,
      `--screenshot=${outFile}`,
      pathToFileURL(sourceFile).href,
    ]);
  } finally {
    rmSync(profile, { recursive: true, force: true });
  }
  console.log(`✓ ${outFile}`);
}

/** SVGs without width/height don't scale to the window, so render them inside a sized <img>. */
function screenshotSvg(svgFile, outFile, size) {
  const wrapper = join(tmpdir(), `svg-wrapper-${size}.html`);
  writeFileSync(
    wrapper,
    `<!doctype html><body style="margin:0"><img src="${pathToFileURL(svgFile).href}" ` +
      `style="display:block;width:${size}px;height:${size}px"></body>`,
  );
  try {
    screenshot(wrapper, outFile, size, size);
  } finally {
    rmSync(wrapper);
  }
}

/** Wraps a single PNG into an .ico container (ICO files can embed PNG data directly). */
function pngToIco(pngFile, icoFile, size) {
  const png = readFileSync(pngFile);

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: 1 = icon
  header.writeUInt16LE(1, 4); // number of images

  const entry = Buffer.alloc(16);
  entry.writeUInt8(size, 0); // width
  entry.writeUInt8(size, 1); // height
  entry.writeUInt8(0, 2); // palette size (0 = no palette)
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(png.length, 8); // image data size
  entry.writeUInt32LE(header.length + entry.length, 12); // image data offset

  writeFileSync(icoFile, Buffer.concat([header, entry, png]));
  console.log(`✓ ${icoFile}`);
}

screenshot(join(sources, 'og-image.html'), join(output, 'og-image.png'), 1200, 630);
screenshotSvg(join(sources, 'apple-touch-icon.svg'), join(output, 'apple-touch-icon.png'), 180);

const faviconPng = join(tmpdir(), 'favicon-32.png');
screenshotSvg(join(output, 'favicon.svg'), faviconPng, 32);
pngToIco(faviconPng, join(output, 'favicon.ico'), 32);
rmSync(faviconPng);
