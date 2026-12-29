import fs from 'node:fs/promises';
import path from 'node:path';

const srcRoot = path.resolve('deployment/maixon-3d');
const distRoot = path.resolve('dist/3d');
const models = ['dfg604', 'dtf604', 'dtf608'];

const iconFiles = [
  'apple-touch-icon.png',
  'favicon.ico',
  'favicon-32.png',
  'maixon-3d-192.png',
  'maixon-3d-512.png',
  'maixon-3d-maskable-512.png'
];

for (const model of models) {
  const srcDir = path.join(srcRoot, model);
  const outDir = path.join(distRoot, model);
  await fs.mkdir(outDir, { recursive: true });

  for (const file of iconFiles) {
    await fs.copyFile(path.join(srcDir, file), path.join(outDir, file));
  }

  const rawHtml = await fs.readFile(path.join(srcDir, 'index.html'), 'utf8');
  if (!rawHtml.includes('wfPack') || !rawHtml.includes('site.webmanifest')) {
    throw new Error(`3D bundle for ${model} does not match expected Dec 28 release.`);
  }

  // Adjust static icon/manifest <link> hrefs in <head> to subpath-relative paths so /3d/<model>/
  // loads with zero 404 console errors, and keep in-viewer #modelList links same-origin (../<other>/)
  // so switching machines inside an embedded iframe stays same-origin and syncs with the host toolbar
  // while preserving 100% of Dec 28 3D geometry, proportions, animations, and UI.
  let subpathHtml = rawHtml
    .replace('href="/apple-touch-icon.png"', 'href="./apple-touch-icon.png"')
    .replace('href="/favicon.ico"', 'href="./favicon.ico"')
    .replace('href="/favicon-32.png"', 'href="./favicon-32.png"')
    .replace('href="/maixon-3d-192.png"', 'href="./maixon-3d-192.png"')
    .replace('href="/site.webmanifest"', 'href="./site.webmanifest"');

  for (const other of models) {
    if (other === model) continue;
    subpathHtml = subpathHtml.replace(
      `href="https://${other}.guojindigital.com/"`,
      `href="../${other}/"`
    );
  }

  await fs.writeFile(path.join(outDir, 'index.html'), subpathHtml, 'utf8');

  const manifest = JSON.parse(await fs.readFile(path.join(srcDir, 'site.webmanifest'), 'utf8'));
  manifest.id = `/3d/${model}/`;
  manifest.start_url = `/3d/${model}/`;
  manifest.scope = `/3d/${model}/`;
  if (Array.isArray(manifest.icons)) {
    manifest.icons = manifest.icons.map((icon) => ({
      ...icon,
      src: typeof icon.src === 'string' && icon.src.startsWith('/') ? `.${icon.src}` : icon.src
    }));
  }
  await fs.writeFile(path.join(outDir, 'site.webmanifest'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
}

console.log(`Restored ${models.length} MAIXON Dec 28 3D interactive machine bundles into dist/3d/.`);
