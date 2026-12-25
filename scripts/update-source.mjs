// Created: 2026-12-25
// Updated: 2026-12-25 21:50
// source.json（SideStore のソース）の先頭に新しい版を足す
// 使い方: node scripts/update-source.mjs <タグ> <IPA のパス> <IPA の URL> [説明]
import { readFileSync, statSync, writeFileSync } from 'node:fs';

const [, , tag, ipaPath, downloadURL, notes = ''] = process.argv;
if (!downloadURL) {
  console.error('使い方: node scripts/update-source.mjs <タグ> <IPA のパス> <IPA の URL> [説明]');
  process.exit(1);
}
const version = tag.replace(/^v/, '');
const size = statSync(ipaPath).size;
const date = new Date().toISOString();
const source = JSON.parse(readFileSync('source.json', 'utf8'));
let app = source.apps[0];
if (!app) {
  app = {
    name: 'Chiku Chiku',
    bundleIdentifier: 'com.kiosq911.chikuchiku',
    developerName: 'kiosq911',
    subtitle: 'サボテンのロジックパズル',
    localizedDescription: 'どの行・列・色にも、決まった数のサボテン。隣どうしはチクッ！ 理詰めだけで解けるパズルです。開発中の版です。',
    iconURL: 'https://raw.githubusercontent.com/kiosq911/chiku-chiku/main/icon.png',
    tintColor: '3F8F5C',
    category: 'games',
    versions: [],
    appPermissions: { entitlements: [], privacy: {} },
    permissions: [],
    screenshotURLs: [],
  };
  source.apps.push(app);
}
app.versions = app.versions.filter((v) => v.version !== version);
app.versions.unshift({ version, buildVersion: '1', date, localizedDescription: notes, downloadURL, size, minOSVersion: '16.0' });
Object.assign(app, { version, versionDate: date, versionDescription: notes, downloadURL, size });
writeFileSync('source.json', JSON.stringify(source, null, 2) + '\n');
console.log(`source.json に ${tag}（${size} バイト）を足しました`);
