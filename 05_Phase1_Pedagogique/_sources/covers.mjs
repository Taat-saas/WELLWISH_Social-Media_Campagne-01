// Couvertures « hook » des Reels et Motion Posts (1080×1920, texte dans la zone 4:5 / 3:4 recadrée par la grille)
import { chromium } from 'playwright';
import fs from 'node:fs';
import { PILIERS, BRAND, G, sheetIcon } from './lib.mjs';

const V = (txt, size = 230) => `<div style="font-size:${size}px;line-height:1">${txt}</div>`;
const chip = (txt, P) => `<div style="font:800 180px Bricolage;letter-spacing:-.05em;background:${P.a};color:${P.ink};padding:10px 50px;border-radius:44px">${txt}</div>`;
const COV = {
  'R1-1': [1, 'Excel n\'est pas un *logiciel de gestion*', `<div style="position:relative">${sheetIcon(300)}<span style="position:absolute;right:-30px;top:-20px;width:120px;height:120px;border-radius:50%;background:#F04438;color:#fff;font:800 70px Bricolage;display:grid;place-items:center">✕</span></div>`],
  'R1-2': [1, 'Combien d\'heures perds-tu à *ressaisir* ?', V('⌨️'), 'Simulation : 6 h 40 / semaine'],
  'R2-1': [2, 'Le test des *5 secondes*', V('⏱️'), 'Ton site le passe ?'],
  'R2-2': [2, 'Des visites… mais *aucun* message ?', V('📭')],
  'R3-1': [3, 'Pourquoi eux… et pas toi sur *Google* ?', V('🔍')],
  'R3-2': [3, 'Lequel choisir *pour toi* ?', `<div style="display:flex;gap:30px">${chip('SEO', PILIERS[3])}<div style="font:800 180px Bricolage;letter-spacing:-.05em;background:#12152B;color:#fff;padding:10px 50px;border-radius:44px">SEA</div></div>`, 'La différence en 40 secondes'],
  'R4-1': [4, 'Publier tous les jours ≠ *stratégie*', V('📣')],
  'R4-2': [4, 'Audience ≠ *clientèle*', V('👥'), 'La confusion qui coûte cher'],
  'R5-1': [5, '30 € vendus… *2,50 €* gagnés ?', V('🧾'), 'Simulation'],
  'R5-2': [5, 'Une seule marketplace = *un seul pilier*', V('🏛️')],
  'M1': [1, 'Une donnée. *Une saisie.*', V('🔁')],
  'M2': [2, 'Ton site passe le *test* ?', V('⏱️'), '5 secondes · 3 questions'],
  'M3': [3, 'Être bon ne suffit pas. Il faut être *trouvé.*', V('📍')],
  'M4': [4, 'À quoi sert *ce post* ?', V('🎯')],
  'M5': [5, 'Le CA flatte, la *marge* décide', V('💸'), 'Simulation'],
};
const hl = (s, P) => s.replace(/ ([?!:;=≠])/g, '\u00a0$1').replace(/\*([^*]+)\*/g, `<mark style="background:${G(P)};color:${P.ink}">$1</mark>`);
const html = (id, [p, hook, vis, sub]) => { const P = PILIERS[p]; const fs2 = hook.length > 34 ? 112 : hook.length > 24 ? 128 : 150;
  return `<!doctype html><html><head><meta charset="utf-8"><style>@import url(../../src/ds.css);*{margin:0;padding:0;box-sizing:border-box}
  html,body{width:1080px;height:1920px;overflow:hidden;background:#FCFAF8;font-family:Geist;color:#12152B}
  mark{padding:0 14px;border-radius:18px;-webkit-box-decoration-break:clone;box-decoration-break:clone}</style></head><body>
  <div style="position:absolute;inset:0;background-image:radial-gradient(${P.b || P.a}22 2px,transparent 2.5px);background-size:44px 44px"></div>
  <div style="position:absolute;width:1000px;height:1000px;border-radius:50%;background:${P.soft};left:-380px;top:120px"></div>
  <div style="position:absolute;width:760px;height:760px;border-radius:50%;background:${P.soft};right:-300px;bottom:180px"></div>
  <div style="position:absolute;top:360px;left:0;right:0;display:flex;justify-content:center;gap:16px;align-items:center;font:500 28px GeistMono;letter-spacing:.12em;text-transform:uppercase">
    <b style="background:${G(BRAND)};color:#fff;padding:10px 20px;border-radius:999px;font-weight:500">PILIER ${P.n}</b><span style="color:#585C78">${P.nom}</span></div>
  <div style="position:absolute;top:470px;left:0;right:0;height:380px;display:flex;justify-content:center;align-items:center">${vis}</div>
  <div style="position:absolute;top:890px;left:70px;right:70px;text-align:center;font:800 ${fs2}px/1.02 Bricolage;letter-spacing:-.04em">${hl(hook, P)}</div>
  ${sub ? `<div style="position:absolute;top:1330px;left:0;right:0;text-align:center"><span style="display:inline-block;font:600 34px GeistMono;letter-spacing:.06em;color:#585C78;background:#fff;border:3px solid #C9CDE3;border-radius:14px;padding:10px 24px">${sub}</span></div>` : ''}
  <img src="../../assets/logo/WELLWISH_logo-horizontal_gradient.svg" style="position:absolute;bottom:400px;left:50%;transform:translateX(-50%);height:52px"/>
  </body></html>`; };

const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
fs.mkdirSync('edu/out/covers', { recursive: true });
for (const [id, c] of Object.entries(COV)) {
  const f = `${process.cwd()}/edu/reels/_cov.html`; fs.writeFileSync(f, html(id, c));
  await pg.goto('file://' + f); await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: `edu/out/covers/${id}_couverture.png` });
}
await b.close(); console.log('ok', Object.keys(COV).length);
