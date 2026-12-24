import fs from 'node:fs/promises';
import path from 'node:path';

const srcDir = path.resolve('deployment/subwork-privacy');
const distDir = path.resolve('dist');
await fs.mkdir(path.join(distDir, 'privacy'), { recursive: true });
await fs.copyFile(path.join(srcDir, 'root.html'), path.join(distDir, 'privacy/index.html'));
for (const loc of ['zh-CN', 'en', 'th', 'ja', 'ko', 'ms', 'id', 'vi']) {
  await fs.mkdir(path.join(distDir, loc, 'privacy'), { recursive: true });
  await fs.copyFile(path.join(srcDir, `${loc}.html`), path.join(distDir, loc, 'privacy/index.html'));
}
console.log('Restored 9 SUBwork App Store privacy pages into dist/.');
