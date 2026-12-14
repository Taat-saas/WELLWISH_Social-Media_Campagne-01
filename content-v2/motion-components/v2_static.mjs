// V2 — visuels fixes des pilotes : carrousel WELL INSIGHT, stories semaine 1, couvertures « hook »
import { chromium } from 'playwright';
import fs from 'node:fs';
import { SERIES, BRAND, G } from './lib.mjs';
const OUT = 'edu/out/v2'; fs.mkdirSync(OUT, { recursive: true });
const hl = (s, S) => s.replace(/ ([?!:;])/g, ' $1').replace(/\*([^*]+)\*/g, `<mark style="background:${S.a};color:${S.ink}">$1</mark>`);
const motif = (S, h) => ({
  tape: `<div style="position:absolute;left:0;right:0;top:0;height:22px;background:repeating-linear-gradient(-45deg,${S.a} 0 22px,#12152B 22px 44px)"></div><div style="position:absolute;left:0;right:0;bottom:0;height:22px;background:repeating-linear-gradient(-45deg,${S.a} 0 22px,#12152B 22px 44px)"></div>`,
  grid: `<div style="position:absolute;inset:0;background-image:linear-gradient(${S.a}1f 2px,transparent 2px),linear-gradient(90deg,${S.a}1f 2px,transparent 2px);background-size:60px 60px"></div>`,
  split: `<div style="position:absolute;inset:0;background:linear-gradient(90deg,#EEF0F5 50%,${S.soft} 50%)"></div>`,
  blueprint: `<div style="position:absolute;inset:0;background-image:linear-gradient(${S.a}26 1.5px,transparent 1.5px),linear-gradient(90deg,${S.a}26 1.5px,transparent 1.5px);background-size:120px 120px"></div>`,
  quote: `<div style="position:absolute;right:30px;top:${h > 1500 ? 200 : 120}px;font:800 460px/1 Bricolage;color:${S.a}1c">”</div><div style="position:absolute;left:0;top:0;bottom:0;width:18px;background:${S.a}"></div>`,
  dots: `<div style="position:absolute;inset:0;background-image:radial-gradient(${S.a}55 3px,transparent 3.5px);background-size:52px 52px;mask-image:linear-gradient(#000,transparent 55%)"></div>`,
})[S.motif];
const badge = (k, pil, top, dark) => { const S = SERIES[k]; return `<div style="position:absolute;top:${top}px;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:10px">
  <span style="display:flex;border-radius:999px;overflow:hidden;box-shadow:0 8px 22px #12152B22"><b style="background:${G(BRAND)};color:#fff;font:800 28px Bricolage;letter-spacing:.04em;padding:9px 16px 9px 22px">WELL</b><b style="background:${S.a};color:${S.ink};font:800 28px Bricolage;letter-spacing:.04em;padding:9px 22px 9px 14px">${S.icon} ${k}</b></span>
  ${pil ? `<span style="font:500 21px GeistMono;letter-spacing:.12em;text-transform:uppercase;color:${dark ? '#B9C2E8' : '#585C78'}">${pil}</span>` : ''}</div>`; };
const shell = (k, w, h, inner, pil) => { const S = SERIES[k]; return `<!doctype html><html><head><meta charset="utf-8"><style>@import url(../../src/ds.css);*{margin:0;padding:0;box-sizing:border-box}
  html,body{width:${w}px;height:${h}px;overflow:hidden;background:${S.bg};font-family:Geist;color:${S.dark ? '#fff' : '#12152B'}}
  mark{padding:0 12px;border-radius:14px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
  h1{font:800 100px/1.02 Bricolage;letter-spacing:-.035em}h2{font:800 74px/1.05 Bricolage;letter-spacing:-.03em}
  .card{background:#fff;color:#12152B;border-radius:30px;padding:40px;box-shadow:0 14px 34px #12152B18}
  .kick{font:600 26px GeistMono;letter-spacing:.14em;text-transform:uppercase;color:#585C78;margin-bottom:20px}</style></head>
  <body>${motif(S, h)}${badge(k, pil, h > 1500 ? 118 : 64, S.dark)}${inner}</body></html>`; };

// ——— Carrousel WELL INSIGHT V2-S01-C1 (1080×1350) ———
const I = SERIES.INSIGHT, help = 'construire un site qui *travaille* pour toi';
const arg = (n, t, d) => `<div style="position:absolute;left:90px;right:90px;top:250px;bottom:170px;display:flex;flex-direction:column;justify-content:center">
  <p class="kick">Argument ${n} / 3</p><h2>${hl(t, I)}</h2><div class="card" style="margin-top:44px;border-left:12px solid ${I.a}"><p style="font:600 42px/1.3 Geist">${d}</p></div></div>`;
const PAGES = [
  `<div style="position:absolute;left:90px;right:90px;top:240px;bottom:170px;display:flex;flex-direction:column;justify-content:center"><p class="kick">Décryptage</p><h1>${hl('Pourquoi un beau site peut ne rapporter *aucun client*', I)}</h1><p style="font:600 42px/1.3 Geist;color:#585C78;margin-top:40px">3 raisons, et l'ordre qui marche.</p></div>`,
  `<div style="position:absolute;left:90px;right:90px;top:250px;bottom:170px;display:flex;flex-direction:column;justify-content:center"><p class="kick">La thèse</p><h2 style="font-size:96px">Le design attire l'œil.</h2><h2 style="font-size:96px;margin-top:20px">${hl('Le *message* déclenche l\'action.', I)}</h2></div>`,
  arg(1, 'On ne comprend pas *ce que tu fais*', 'Un visuel superbe ne remplace pas une phrase claire : quoi, pour qui, où.'),
  arg(2, 'Rien ne dit *quoi faire* ensuite', 'Pas de bouton visible, pas de prochaine étape : le visiteur admire… et repart.'),
  arg(3, 'Personne ne le *trouve*', 'Un site invisible sur Google ne reçoit que les visiteurs que tu lui envoies toi-même.'),
  `<div style="position:absolute;left:90px;right:90px;top:250px;bottom:170px;display:flex;flex-direction:column;justify-content:center"><p class="kick">La méthode</p><h2>${hl('Le bon *ordre*', I)}</h2>
   <div style="display:flex;flex-direction:column;gap:20px;margin-top:40px">${['Un message clair', 'Un parcours simple', 'De la visibilité', 'Un design au service des trois premiers'].map((x, i) => `<div class="card" style="display:flex;align-items:center;gap:24px;padding:26px 30px"><b style="width:76px;height:76px;border-radius:20px;background:${I.a};color:#fff;display:grid;place-items:center;font:800 42px Bricolage;flex:none">${i + 1}</b><span style="font:700 42px Geist">${x}</span></div>`).join('')}</div></div>`,
  `<div style="position:absolute;left:90px;right:90px;top:250px;bottom:120px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center">
   <p style="font:600 40px Geist;color:#585C78">Chez WELLWISH, on t'aide à</p><h2 style="margin-top:16px">${hl(help, I)}</h2>
   <div style="margin-top:56px;background:${G(BRAND)};color:#fff;font:800 60px Bricolage;padding:26px 56px;border-radius:999px">wellwish.fr →</div>
   <p style="font:600 28px GeistMono;letter-spacing:.14em;color:#585C78;margin-top:16px">LIEN EN BIO</p>
   <div style="margin-top:50px;display:flex;gap:18px;font:700 34px Geist">${['💾 Enregistre', '🔁 Partage-le'].map(x => `<span style="background:#fff;border:4px solid #12152B;border-radius:999px;padding:16px 30px;box-shadow:6px 6px 0 ${I.a}">${x}</span>`).join('')}</div>
   <img src="../../assets/logo/WELLWISH_logo-horizontal_gradient.svg" style="height:54px;margin-top:60px"/></div>`,
];

// ——— Stories semaine 1 (1080×1920, zone sticker réservée) ———
const sticker = (txt, top = 1180) => `<div style="position:absolute;left:150px;right:150px;top:${top}px;height:300px;border:5px dashed #8A8FA8;border-radius:40px;display:grid;place-items:center;text-align:center;font:600 30px GeistMono;color:#8A8FA8;background:#ffffff99">${txt}</div>`;
const STORIES = {
  'V2-S01-ST1': ['PROBLEM', 'Sondage', `<div style="position:absolute;left:90px;right:90px;top:430px"><p class="kick" style="text-align:center">Sondage</p><h1 style="text-align:center;font-size:96px">${hl('Comment prends-tu tes *réservations* ?', SERIES.PROBLEM)}</h1>
     <p style="text-align:center;font:600 40px Geist;color:#585C78;margin-top:34px">Rendez-vous, tables, créneaux…</p></div>${sticker('STICKER SONDAGE<br>« 📞 Téléphone » / « 🌐 En ligne »')}`],
  'V2-S01-ST2a': ['INSIGHT', 'Vrai ou faux', `<div style="position:absolute;left:90px;right:90px;top:430px;text-align:center"><p class="kick">Vrai ou faux ?</p><h1 style="font-size:92px">« Un beau site suffit pour avoir des <mark style="background:${SERIES.INSIGHT.a};color:#fff">clients</mark>. »</h1></div>${sticker('STICKER QUIZ<br>« Vrai » / « Faux » (bonne réponse : Faux)')}`],
  'V2-S01-ST2b': ['INSIGHT', 'Vrai ou faux', `<div style="position:absolute;left:90px;right:90px;top:400px;text-align:center"><b style="display:inline-block;background:#F04438;color:#fff;font:800 120px Bricolage;padding:10px 50px;border-radius:30px">FAUX</b>
     <h2 style="margin-top:50px">Le design attire l'œil. Le <mark style="background:${SERIES.INSIGHT.a};color:#fff">message</mark> fait agir.</h2>
     <div class="card" style="margin-top:50px;text-align:left;font:600 40px/1.4 Geist">✓ Un message clair<br>✓ Un bouton visible<br>✓ Être trouvé sur Google</div>
     <p style="font:600 34px Geist;color:#585C78;margin-top:40px">Le décryptage complet est sur notre fil 👉</p></div>`],
  'V2-S01-ST3': ['LAB', 'Coulisses', `<div style="position:absolute;left:90px;right:90px;top:400px"><p class="kick" style="text-align:center;color:#67E8F9">Coulisses</p><h1 style="text-align:center;font-size:92px">${hl('Comment on prépare un *Reel* pédagogique', SERIES.LAB)}</h1>
     <div style="display:flex;flex-direction:column;gap:22px;margin-top:60px">${[['1', 'Un problème réel', '🎯'], ['2', 'Un script court', '✍️'], ['3', 'L\'animation', '🎞️'], ['4', 'La voix et le son', '🎙️']].map(([n, t, ic]) => `<div style="display:flex;align-items:center;gap:24px;background:#123A5C;border:3px solid #22D3EE66;border-radius:26px;padding:24px 28px"><b style="width:72px;height:72px;border-radius:20px;background:#22D3EE;color:#12152B;display:grid;place-items:center;font:800 40px Bricolage">${n}</b><span style="font:700 44px Geist;flex:1">${t}</span><span style="font-size:56px">${ic}</span></div>`).join('')}</div></div>
     ${sticker('STICKER QUESTION<br>« Quel sujet veux-tu en Reel ? »', 1430).replace('#ffffff99', '#1B1F41').replace(/#8A8FA8/g, '#67E8F9')}`],
};

// ——— Couvertures « hook » (1080×1920, texte dans la zone 3:4) ———
const COV = {
  'V2-S01-R1': ['PROBLEM', 'Restauration', 'Le téléphone sonne… *personne* ne décroche', '📞'],
  'V2-S05-R1': ['LEARN', 'WebApps & automatisation', 'C\'est quoi une *API* ?', '🤵'],
  'V2-S09-R2': ['LAB', 'Prototype · simulation', 'Le formulaire qui *travaille seul*', '⚗️'],
  'V2-S01-M1': ['TIPS', 'Marketing & contenu', 'Un post = *une idée*', '✦'],
  'V2-S09-M1': ['TRANSFORM', 'Exemple fictif', 'Avant / *après* : le post illisible', '⇄'],
};
const cover = (k, pil, hook, ic) => { const S = SERIES[k]; const fs2 = hook.length > 30 ? 118 : 140;
  return `<div style="position:absolute;top:460px;left:0;right:0;text-align:center;font-size:220px;line-height:1">${ic}</div>
  <div style="position:absolute;top:780px;left:70px;right:70px;text-align:center"><h1 style="font-size:${fs2}px">${hl(hook, S)}</h1></div>
  <img src="${S.dark ? '../assets_v2/logo_gradient_mot_blanc.svg' : '../../assets/logo/WELLWISH_logo-horizontal_gradient.svg'}" style="position:absolute;bottom:340px;left:50%;transform:translateX(-50%);height:52px"/>`; };

const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
const shot = async (html, path, h) => { await pg.setViewportSize({ width: 1080, height: h }); fs.writeFileSync('edu/reels/_st.html', html);
  await pg.goto('file://' + process.cwd() + '/edu/reels/_st.html'); await pg.evaluate(() => document.fonts.ready); await pg.screenshot({ path }); };
fs.mkdirSync(`${OUT}/V2-S01-C1`, { recursive: true });
for (const [i, p] of PAGES.entries()) await shot(shell('INSIGHT', 1080, 1350, p + `<div style="position:absolute;top:70px;right:80px;font:600 24px GeistMono;color:#585C78">${i + 1}/${PAGES.length}</div>`, 'Sites, UX & conversion'), `${OUT}/V2-S01-C1/V2-S01-C1_${String(i + 1).padStart(2, '0')}.png`, 1350);
for (const [id, [k, lbl, inner]] of Object.entries(STORIES)) await shot(shell(k, 1080, 1920, inner, lbl), `${OUT}/${id}.png`, 1920);
for (const [id, [k, pil, hook, ic]] of Object.entries(COV)) await shot(shell(k, 1080, 1920, cover(k, pil, hook, ic), pil), `${OUT}/${id}_couverture.png`, 1920);
await b.close(); console.log('ok');
