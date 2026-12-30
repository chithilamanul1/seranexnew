const fs = require('fs');
const path = require('path');

const scratchDir = path.join(__dirname, '..', 'scratch');
const targetDir = path.join(__dirname, '..', 'frontend', 'public', 'design');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

function findAndCopy(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      findAndCopy(fullPath);
    } else if (/\.(webp|png|jpg|jpeg|svg)$/i.test(entry.name)) {
      const dest = path.join(targetDir, entry.name);
      fs.copyFileSync(fullPath, dest);
      console.log(`Copied ${entry.name} (${fs.statSync(fullPath).size} bytes)`);
    }
  }
}

findAndCopy(scratchDir);
console.log('Finished copying assets to frontend/public/design/');
