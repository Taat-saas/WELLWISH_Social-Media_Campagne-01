// Comparatif des deux options de couleurs par pilier (images fixes).
import { chromium } from 'playwright';
import fs from 'node:fs';
import { PILIERS, CSS, kinetic, checklist, pillarTag, signoff, captions } from './lib.mjs';
const BRAND = { a: '#315CFF', b: '#7C3AED', soft: '#F2EEFF', deep: '#5B21B6', ink: '#fff' };
const TXT = {
  1: ['Excel n\'est pas un *logiciel* de gestion', ['Note tes 3 tâches répétitives', 'Compte les fichiers', 'Centralise']],
  2: ['Le test des *5 secondes*', ['Ce que tu fais', 'Pour qui', 'Quoi faire ensuite']],
  3: ['Être bon ne suffit pas. Il faut être *trouvé.*', ['Fiche Google complète', 'Contenus utiles', 'Site rapide']],
  4: ['Publier n\'est pas une *stratégie*', ['Attirer', 'Rassurer', 'Convertir']],
  5: ['Le CA flatte, la *marge* décide', ['Prix − achat', '− commission − livraison', '− pub − retours']],
};
const html = (n, opt) => {
  const base = PILIERS[n];
  // A : tout en bleu/violet WELLWISH ; B : couleur du pilier pour le fond pédagogique, WELLWISH pour l'étiquette et le bouton
  const P = opt === 'A' ? { ...base, ...BRAND } : base;
  const C = opt === 'A' ? P : { ...base, ...BRAND };
  const [t, items] = TXT[n];
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS(P)}</style></head><body>
  <div class="bgdots"></div><div class="blob" style="width:900px;height:900px;left:-420px;top:-380px;background:${P.soft}"></div>
  ${pillarTag({ ...C, n: base.n, nom: base.nom }, 0)}
  <div style="position:absolute;top:330px;left:0;right:0">${kinetic(t, 0, P, { size: 104 })}</div>
  <div style="position:absolute;top:760px;left:120px;right:60px">${checklist(items, 0, P, .1)}</div>
  ${signoff(0, C, 'Enregistre ce Reel')}</body></html>`;
};
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
fs.mkdirSync('edu/out/demo', { recursive: true });
for (const opt of ['A', 'B']) for (const n of [1, 2, 3, 4, 5]) {
  const f = `${process.cwd()}/edu/reels/_demo.html`; fs.writeFileSync(f, html(n, opt));
  await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => document.getAnimations().forEach(a => { a.pause(); a.currentTime = 9000; }));
  await p.screenshot({ path: `edu/out/demo/${opt}${n}.jpg`, type: 'jpeg', quality: 85 });
}
await b.close();
