// Menyiapkan folder build dari app-config/ (nama, versi, ikon) dan index.html
import fs from 'fs';
const cfg = JSON.parse(fs.readFileSync('app.json', 'utf8'));
for (const k of ['appName', 'appId', 'versionName', 'versionCode']) {
  if (cfg[k] === undefined || cfg[k] === '') throw new Error(`app.json: "${k}" belum diisi`);
}
if (!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(cfg.appId)) throw new Error('appId tidak valid. Contoh: com.dikzz.documentspro (huruf kecil, angka, titik)');
if (!Number.isInteger(cfg.versionCode) || cfg.versionCode < 1) throw new Error('versionCode harus angka bulat >= 1 dan naik di setiap rilis');

fs.mkdirSync('www', { recursive: true });
fs.copyFileSync('index.html', 'www/index.html');

fs.writeFileSync('capacitor.config.json', JSON.stringify({ appId: cfg.appId, appName: cfg.appName, webDir: 'www' }, null, 2));

fs.mkdirSync('assets', { recursive: true });
const map = [
  ['icon.png', 'icon-only.png'],
  ['icon-foreground.png', 'icon-foreground.png'],
  ['icon-background.png', 'icon-background.png'],
  ['splash.png', 'splash.png'],
  ['splash.png', 'splash-dark.png'],
];
for (const [from, to] of map) {
  if (!fs.existsSync(from)) throw new Error('File ikon tidak ditemukan: ' + from);
  fs.copyFileSync(from, 'assets/' + to);
}
const apk = `${cfg.appName.replace(/[^A-Za-z0-9]+/g, '-')}-v${cfg.versionName}.apk`;
console.log(`Siap: ${cfg.appName} v${cfg.versionName} (code ${cfg.versionCode}) -> ${apk}`);
if (process.env.GITHUB_ENV) fs.appendFileSync(process.env.GITHUB_ENV, `APK_NAME=${apk}\n`);
