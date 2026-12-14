// Planche du système graphique V2 : une image par série
import { chromium } from 'playwright';
import fs from 'node:fs';
import { pageV2, SERIES, kinetic, checklist } from './lib.mjs';
const EX = {
  PROBLEM: ['Les réservations *perdues* pendant le coup de feu', 'Sites, UX & conversion'],
  LEARN: ['C\'est quoi une *API* ?', 'WebApps, IA & automatisation'],
  TRANSFORM: ['Avant / *après*', 'Marketing & contenu'],
  LAB: ['Démo : le formulaire qui *travaille seul*', 'WebApps, IA & automatisation'],
  INSIGHT: ['Pourquoi un beau site peut ne *rien* rapporter', 'Sites, UX & conversion'],
  TIPS: ['Un post = *une idée*', 'Marketing & contenu'],
};
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
fs.mkdirSync('edu/out/v2', { recursive: true });
for (const [k, [t, pil]] of Object.entries(EX)) {
  const S = SERIES[k];
  const html = pageV2(k, pil, `<div style="position:absolute;top:420px;left:0;right:0">${kinetic(t, 0, S, { size: 104 })}</div>
    <div style="position:absolute;top:900px;left:140px;right:100px">${checklist(['Un problème réel', 'Une méthode', 'Une solution'], 0, S, .1)}</div>`);
  fs.writeFileSync('edu/reels/_sb.html', html);
  await p.goto('file://' + process.cwd() + '/edu/reels/_sb.html'); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => document.getAnimations().forEach(a => { a.pause(); a.currentTime = 9000; }));
  await p.screenshot({ path: `edu/out/v2/serie_${k}.jpg`, type: 'jpeg', quality: 85 });
}
await b.close();
