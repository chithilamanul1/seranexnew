const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'frontend', 'out');

if (!fs.existsSync(src)) {
  console.log('[copy-out] frontend/out does not exist yet. Skipping.');
  process.exit(0);
}

const targets = [
  path.join(__dirname, '..', 'out'),
  path.join(__dirname, '..', 'dist'),
  path.join(__dirname, '..', 'build')
];

for (const target of targets) {
  try {
    fs.cpSync(src, target, { recursive: true });
    console.log(`[copy-out] Copied frontend/out to ${target}`);
  } catch (err) {
    console.warn(`[copy-out] Warning copying to ${target}:`, err.message);
  }
}
