const fs = require('fs');
const path = require('path');

const out = path.join(__dirname, '..', 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const name of ['index.html', 'styles.css', 'app.js', 'manifest.webmanifest']) {
  const source = path.join(__dirname, '..', name);
  if (fs.existsSync(source)) {
    fs.copyFileSync(source, path.join(out, name));
  }
}

console.log('Built Eagle Eye into dist/');
