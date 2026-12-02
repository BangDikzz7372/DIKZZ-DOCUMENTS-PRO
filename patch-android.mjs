// Menerapkan versi dari app.json ke proyek Android hasil "cap add android"
import fs from 'fs';
const cfg = JSON.parse(fs.readFileSync('app.json', 'utf8'));
const f = 'android/app/build.gradle';
let g = fs.readFileSync(f, 'utf8');
const before = g;
g = g.replace(/versionCode\s+\d+/, `versionCode ${cfg.versionCode}`).replace(/versionName\s+"[^"]*"/, `versionName "${cfg.versionName}"`);
if (g === before && !g.includes(`versionName "${cfg.versionName}"`)) throw new Error('Gagal menemukan versionCode/versionName di build.gradle');
fs.writeFileSync(f, g);
console.log('Versi diterapkan:', cfg.versionName, cfg.versionCode);
