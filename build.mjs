#!/usr/bin/env node
/**
 * Zero-dependency bundler for Keepsake Calendar Studio.
 * Combines src/index.html, src/styles.css, src/app.js, and src/samples/*.jpg
 * into a single self-contained, offline-ready HTML file.
 *
 * Usage: node build.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(root, 'src');
const samplesDir = path.join(srcDir, 'samples');

const VERSION = '1.4';
const OUT_FILE = path.join(root, `Keepsake-Calendar-Studio-v${VERSION}.html`);
const INDEX_FILE = path.join(root, 'index.html');

const html = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(srcDir, 'styles.css'), 'utf8');
const js = fs.readFileSync(path.join(srcDir, 'app.js'), 'utf8');

const sampleFiles = fs
  .readdirSync(samplesDir)
  .filter((name) => /\.(jpe?g|png|webp)$/i.test(name))
  .sort();

const sampleURLs = sampleFiles.map((name) => {
  const ext = path.extname(name).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
  const data = fs.readFileSync(path.join(samplesDir, name)).toString('base64');
  return `data:${mime};base64,${data}`;
});

const samplesJson = JSON.stringify(sampleURLs);

let bundle = html;
const replaceOnce = (source, token, value) => {
  const index = source.indexOf(token);
  if (index === -1) {
    throw new Error(`Missing template placeholder: ${token}`);
  }
  return source.slice(0, index) + value + source.slice(index + token.length);
};

bundle = replaceOnce(bundle, '/* __INLINE_CSS__ */', css.trim());
bundle = replaceOnce(bundle, '/* __INLINE_JS__ */', js.trim());
bundle = replaceOnce(bundle, '__SAMPLE_URLS__', samplesJson);
bundle = bundle.replaceAll('__VERSION__', VERSION);

fs.writeFileSync(OUT_FILE, bundle, 'utf8');
fs.writeFileSync(INDEX_FILE, bundle, 'utf8');

const totalKB = (Buffer.byteLength(bundle, 'utf8') / 1024).toFixed(1);
const codeKB = ((Buffer.byteLength(bundle, 'utf8') - Buffer.byteLength(samplesJson, 'utf8')) / 1024).toFixed(1);
const samplesKB = (Buffer.byteLength(samplesJson, 'utf8') / 1024).toFixed(1);

console.log(`Built ${path.basename(OUT_FILE)} & index.html (${totalKB} KB total: ${codeKB} KB app + ${samplesKB} KB samples)`);
