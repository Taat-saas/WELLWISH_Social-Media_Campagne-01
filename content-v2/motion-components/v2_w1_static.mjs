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


// ——— Semaine 1 V2 (production du 18/12) : carrousels C2, C3, C4 + couvertures des Reels / Motion Post ———
const wrap = (inner, top = 250, bottom = 170) => `<div style="position:absolute;left:90px;right:90px;top:${top}px;bottom:${bottom}px;display:flex;flex-direction:column;justify-content:center">${inner}</div>`;
const ctaPage = (S, help, chips) => `<div style="position:absolute;left:90px;right:90px;top:250px;bottom:120px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center">
   <p style="font:600 40px Geist;color:#585C78">Chez WELLWISH, on t'aide à</p><h2 style="margin-top:16px">${hl(help, S)}</h2>
   <div style="margin-top:56px;background:${G(BRAND)};color:#fff;font:800 60px Bricolage;padding:26px 56px;border-radius:999px">wellwish.fr →</div>
   <p style="font:600 28px GeistMono;letter-spacing:.14em;color:#585C78;margin-top:16px">LIEN EN BIO · OU ÉCRIS-NOUS EN MESSAGE</p>
   <div style="margin-top:50px;display:flex;gap:18px;font:700 34px Geist">${chips.map(x => `<span style="background:#fff;border:4px solid #12152B;border-radius:999px;padding:16px 30px;box-shadow:6px 6px 0 ${S.a}">${x}</span>`).join('')}</div>
   <img src="../../assets/logo/WELLWISH_logo-horizontal_gradient.svg" style="height:54px;margin-top:60px"/></div>`;
const num = (S, n) => `<b style="width:76px;height:76px;border-radius:20px;background:${S.a};color:${S.ink};display:grid;place-items:center;font:800 40px Bricolage;flex:none">${n}</b>`;

// C2 — WELL INSIGHT · Les 5 tâches qui mangent le temps d'un dirigeant
const I = SERIES.INSIGHT;
const task = (n, ic, t, why, fix) => wrap(`<p class="kick">Tâche ${n} / 5</p><div style="font-size:120px;line-height:1">${ic}</div><h2 style="margin-top:20px">${hl(t, I)}</h2>
  <div class="card" style="margin-top:36px;border-left:12px solid ${I.a}"><p style="font:600 38px/1.3 Geist">${why}</p>
  <p style="font:700 36px/1.3 Geist;color:${I.deep};margin-top:22px">→ ${fix}</p></div>`);
const C2 = ['INSIGHT', 'WebApps, IA & automatisation', 'V2-S01-C2', [
  wrap(`<p class="kick">Décryptage</p><h1>${hl('Les 5 tâches qui *mangent le temps* d\'un dirigeant', I)}</h1><p style="font:600 42px/1.3 Geist;color:#585C78;margin-top:40px">Et la piste pour chacune.</p>`, 240),
  task(1, '⌨️', 'Ressaisir les *mêmes infos*', 'Le devis, puis la facture, puis le tableau de suivi : trois fois la même donnée.', 'Une saisie unique, partagée entre tes outils.'),
  task(2, '📞', 'Relancer *de mémoire*', 'Devis sans réponse, factures impayées : la relance dépend de ta disponibilité.', 'Des relances programmées, avec un rappel.'),
  task(3, '🔎', 'Chercher *le bon document*', 'E-mails, dossiers, clés USB : la bonne version est toujours ailleurs.', 'Un seul espace, rangé par client.'),
  task(4, '🗓️', 'Jongler avec *le planning*', 'Messages, appels, changements de dernière minute : tout passe par toi.', 'Un planning partagé que l\'équipe consulte seule.'),
  task(5, '💬', 'Répondre aux *mêmes questions*', 'Horaires, tarifs, délais : la même réponse, dix fois par semaine.', 'Une FAQ claire sur ton site, des réponses types.'),
  ctaPage(I, 'reprendre du temps en *automatisant* l\'essentiel', ['💬 Écris-nous', '💾 Enregistre']),
]];

// C3 — WELL LEARN · Le glossaire du digital en 10 mots
const L = SERIES.LEARN;
const def = (w, d, ex) => `<div class="card" style="border-top:12px solid ${L.a}"><b style="font:800 54px Bricolage">${w}</b><p style="font:600 34px/1.3 Geist;margin-top:12px">${d}</p><p style="font:500 28px/1.3 Geist;color:#585C78;margin-top:12px">Ex. : ${ex}</p></div>`;
const pair = (n, a, b) => wrap(`<p class="kick">Mots ${n} et ${n + 1} / 10</p><div style="display:flex;flex-direction:column;gap:34px">${def(...a)}${def(...b)}</div>`);
const C3 = ['LEARN', 'Tous piliers', 'V2-S01-C3', [
  wrap(`<p class="kick">Leçon</p><h1>${hl('Le glossaire du digital en *10 mots*', L)}</h1><p style="font:600 42px/1.3 Geist;color:#585C78;margin-top:40px">Pour comprendre ton agence, ton développeur… et ne plus hocher la tête au hasard.</p>`, 240),
  pair(1, ['Nom de domaine', 'L\'adresse de ton site, que tu loues chaque année.', 'monentreprise.fr'], ['Hébergement', 'L\'espace où ton site est stocké et tourne en permanence.', 'un serveur loué à un hébergeur']),
  pair(3, ['Responsive', 'Un site qui s\'adapte à l\'écran : ordinateur, tablette, téléphone.', 'le menu devient un bouton sur mobile'], ['SEO', 'Le travail pour être trouvé sur Google sans payer chaque clic.', 'tes pages, ta fiche Google, tes avis']),
  pair(5, ['CRM', 'Le carnet d\'adresses intelligent de tes clients et prospects.', 'qui a demandé un devis, quand relancer'], ['API', 'Une porte qui permet à deux logiciels d\'échanger des informations.', 'ton site qui écrit dans ton agenda']),
  pair(7, ['Automatisation', 'Une tâche répétitive faite par un outil : quand ceci arrive, fais cela.', 'un rappel envoyé la veille d\'un rendez-vous'], ['No-code', 'Créer un outil sans écrire de code, avec des briques prêtes à l\'emploi.', 'un formulaire relié à un tableau']),
  pair(9, ['Taux de conversion', 'La part des visiteurs qui font l\'action voulue.', 'appeler, demander un devis, acheter'], ['Cloud', 'Tes fichiers et logiciels accessibles en ligne, de partout.', 'un agenda partagé avec l\'équipe']),
  ctaPage(L, 'y voir clair dans *ton projet digital*', ['💬 Pose ta question', '💾 Enregistre']),
]];

// C4 — WELL TIPS · Ta page Contact en 6 points
const Tp = SERIES.TIPS;
const tip = (n, t, d) => `<div class="card" style="display:flex;gap:26px;align-items:flex-start">${num(Tp, n)}<div><b style="font:800 50px/1.1 Bricolage">${t}</b><p style="font:600 34px/1.3 Geist;color:#585C78;margin-top:10px">${d}</p></div></div>`;
const tips2 = (a, b) => wrap(`<p class="kick">À vérifier</p><div style="display:flex;flex-direction:column;gap:34px">${tip(...a)}${tip(...b)}</div>`);
const C4 = ['TIPS', 'Sites, UX & conversion', 'V2-S01-C4', [
  wrap(`<p class="kick">Checklist</p><h1>${hl('Ta page Contact en *6 points*', Tp)}</h1><p style="font:600 42px/1.3 Geist;color:#585C78;margin-top:40px">La page la plus importante… et souvent la plus négligée.</p>`, 240),
  tips2(['1', 'Un numéro cliquable', 'Sur mobile, on appelle en un geste. Pas de copier-coller.'], ['2', 'Un formulaire court', 'Nom, contact, besoin. Le reste se demande ensuite.']),
  tips2(['3', 'Ta zone d\'intervention', 'Villes, département, rayon : on sait tout de suite si tu viens.'], ['4', 'Tes horaires réels', 'Et ce qui se passe en dehors : messagerie, urgence, rappel.']),
  tips2(['5', 'Un délai de réponse', '« Réponse sous 24 h ouvrées » rassure plus qu\'un long texte.'], ['6', 'Une preuve', 'Un avis, une réalisation, une garantie, juste à côté du formulaire.']),
  wrap(`<p class="kick">Ta checklist</p><h2>${hl('Coche ce que ta page a *déjà*', Tp)}</h2><div class="card" style="margin-top:40px;font:600 40px/1.7 Geist">${['Numéro cliquable', 'Formulaire court', 'Zone d\'intervention', 'Horaires réels', 'Délai de réponse', 'Une preuve'].map(x => `☐ ${x}`).join('<br>')}</div>`),
  ctaPage(Tp, 'créer un site qui donne *envie de te contacter*', ['💬 Écris-nous', '💾 Enregistre']),
]];

// Couvertures « hook » des vidéos de la semaine 1
const COV = {
  'V2-S01-R3': ['INSIGHT', 'Coiffure · institut', 'Pourquoi tes clients *oublient* leur rendez-vous', '✂️'],
  'V2-S01-R4': ['PROBLEM', 'Garage', '« Elle est prête, *ma voiture* ? »', '🚗'],
  'V2-S01-R5': ['TIPS', 'Artisans · SEO local', 'Fuite d\'eau à 22 h : *est-ce qu\'on te trouve* ?', '🔧'],
  'V2-S01-R6': ['LEARN', 'Auto-école · automatisation', 'L\'automatisation *expliquée simplement*', '🚦'],
  'V2-S01-R7': ['PROBLEM', 'Fleuriste · commerce', 'Les commandes des fêtes *sur des post-it*', '💐'],
  'V2-S01-M3': ['TIPS', 'Sites, UX & conversion', 'Ton numéro : *cliquable* ?', '📱'],
};
const cover = (k, pil, hook, ic) => { const S = SERIES[k]; const fs2 = hook.length > 34 ? 108 : hook.length > 26 ? 120 : 140;
  return `<div style="position:absolute;top:460px;left:0;right:0;text-align:center;font-size:220px;line-height:1">${ic}</div>
  <div style="position:absolute;top:780px;left:70px;right:70px;text-align:center"><h1 style="font-size:${fs2}px">${hl(hook, S)}</h1></div>
  <img src="../../assets/logo/WELLWISH_logo-horizontal_gradient.svg" style="position:absolute;bottom:340px;left:50%;transform:translateX(-50%);height:52px"/>`; };

const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
const shot = async (html, path, h) => { await pg.setViewportSize({ width: 1080, height: h }); fs.writeFileSync('edu/reels/_st.html', html);
  await pg.goto('file://' + process.cwd() + '/edu/reels/_st.html'); await pg.evaluate(() => document.fonts.ready); await pg.screenshot({ path }); };
const only = process.argv.slice(2);
for (const [k, pil, id, pages] of [C2, C3, C4]) { if (only.length && !only.includes(id)) continue; fs.mkdirSync(`${OUT}/${id}`, { recursive: true });
  for (const [i, p] of pages.entries()) await shot(shell(k, 1080, 1350, p + `<div style="position:absolute;top:70px;right:80px;font:600 24px GeistMono;color:#585C78">${i + 1}/${pages.length}</div>`, pil), `${OUT}/${id}/${id}_${String(i + 1).padStart(2, '0')}.png`, 1350); }
for (const [id, [k, pil, hook, ic]] of Object.entries(COV)) { if (only.length && !only.includes(id)) continue; await shot(shell(k, 1080, 1920, cover(k, pil, hook, ic), pil), `${OUT}/${id}_couverture.png`, 1920); }
await b.close(); console.log('ok');
