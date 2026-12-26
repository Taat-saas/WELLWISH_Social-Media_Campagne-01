// V2 — semaine 2 (production du 26/12) : carrousels C1–C3, stories, couvertures « hook »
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
const sticker = (txt, top = 1180) => `<div style="position:absolute;left:150px;right:150px;top:${top}px;height:300px;border:5px dashed #8A8FA8;border-radius:40px;display:grid;place-items:center;text-align:center;font:600 30px GeistMono;color:#8A8FA8;background:#ffffff99">${txt}</div>`;

// C1 — WELL INSIGHT · 4 signes que ton entreprise a dépassé ses outils
const I = SERIES.INSIGHT;
const sign = (n, ic, t, why, fix) => wrap(`<p class="kick">Signe ${n} / 4</p><div style="font-size:120px;line-height:1">${ic}</div><h2 style="margin-top:20px">${hl(t, I)}</h2>
  <div class="card" style="margin-top:36px;border-left:12px solid ${I.a}"><p style="font:600 38px/1.3 Geist">${why}</p><p style="font:700 36px/1.3 Geist;color:${I.deep};margin-top:22px">→ ${fix}</p></div>`);
const C1 = ['INSIGHT', 'WebApps, IA & automatisation', 'V2-S02-C1', [
  wrap(`<p class="kick">Décryptage</p><h1>${hl('4 signes que ton entreprise a *dépassé ses outils*', I)}</h1><p style="font:600 42px/1.3 Geist;color:#585C78;margin-top:40px">Combien en coches-tu ?</p>`, 240),
  sign(1, '⌨️', 'Tu ressaisis la *même info* partout', 'Le client dans le devis, puis la facture, puis le tableau de suivi.', 'Une seule saisie, qui circule entre tes outils.'),
  sign(2, '🧠', 'Les infos clés sont dans *une seule tête*', 'Quand cette personne est absente, tout s\'arrête ou ralentit.', 'Un espace partagé où l\'équipe trouve seule.'),
  sign(3, '🔎', 'Tu cherches *plus* que tu ne fais', 'E-mails, dossiers, messages : retrouver la bonne version prend du temps.', 'Un seul endroit, rangé par client ou par dossier.'),
  sign(4, '🔌', 'Tes outils *ne se parlent pas*', 'Chaque logiciel vit dans son coin, et c\'est toi qui fais le lien.', 'Des outils connectés qui s\'échangent les infos.'),
  wrap(`<p class="kick">Ton score</p><h2>${hl('Combien de signes as-tu *cochés* ?', I)}</h2><div class="card" style="margin-top:40px;font:600 40px/1.7 Geist">☐ Je ressaisis la même info<br>☐ Les infos sont dans une seule tête<br>☐ Je cherche plus que je ne fais<br>☐ Mes outils ne se parlent pas</div>
    <p style="font:700 40px/1.3 Geist;color:${I.deep};margin-top:36px">2 ou plus ? Il est temps d'en parler.</p>`),
  ctaPage(I, 'choisir et *connecter* les bons outils', ['💬 Ton score en commentaire', '💾 Enregistre']),
]];

// C2 — WELL INSIGHT · Pourquoi personne ne commente tes posts
const reason = (n, ic, t, why, fix) => wrap(`<p class="kick">Raison ${n} / 4</p><div style="font-size:120px;line-height:1">${ic}</div><h2 style="margin-top:20px">${hl(t, I)}</h2>
  <div class="card" style="margin-top:36px;border-left:12px solid ${I.a}"><p style="font:600 38px/1.3 Geist">${why}</p><p style="font:700 36px/1.3 Geist;color:${I.deep};margin-top:22px">→ La parade : ${fix}</p></div>`);
const C2 = ['INSIGHT', 'Marketing & contenu', 'V2-S02-C2', [
  wrap(`<p class="kick">Décryptage</p><h1>${hl('Pourquoi personne ne *commente* tes posts', I)}</h1><p style="font:600 42px/1.3 Geist;color:#585C78;margin-top:40px">4 raisons, et la parade pour chacune.</p>`, 240),
  reason(1, '❓', 'Tu ne poses *aucune question*', 'Sans invitation, ton audience lit… et passe au post suivant.', 'termine par une question simple, à laquelle on répond en un mot.'),
  reason(2, '🪞', 'Ton post parle de *toi*, pas d\'eux', 'Tes nouveautés intéressent moins que leurs problèmes.', 'pars d\'une situation que ton client reconnaît.'),
  reason(3, '🧩', '*Trop d\'idées* dans un seul post', 'Quand tout est dit, il ne reste rien à ajouter.', 'une idée par post, développée jusqu\'au bout.'),
  reason(4, '🔇', 'Tu ne réponds pas aux *commentaires*', 'Un commentaire sans réponse décourage le suivant.', 'réponds à chacun, surtout dans la première heure.'),
  wrap(`<p class="kick">À retenir</p><h2>${hl('Un post qui fait *réagir*', I)}</h2><div class="card" style="margin-top:40px;font:600 40px/1.7 Geist">✓ Une question à la fin<br>✓ Le problème de ton client<br>✓ Une seule idée<br>✓ Une réponse à chaque commentaire</div>`),
  ctaPage(I, 'créer des contenus qui *font réagir*', ['💬 Dis-le en commentaire', '💾 Enregistre']),
]];

// C3 — WELL TIPS · Nom, adresse, téléphone identiques partout
const Tp = SERIES.TIPS;
const C3 = ['TIPS', 'SEO & visibilité', 'V2-S02-C3', [
  wrap(`<p class="kick">Checklist</p><h1>${hl('Nom, adresse, téléphone : *identiques* partout ?', Tp)}</h1><p style="font:600 42px/1.3 Geist;color:#585C78;margin-top:40px">Le détail qui compte pour Google.</p>`, 240),
  wrap(`<p class="kick">Pourquoi c'est important</p><div style="font-size:120px;line-height:1">🔍</div><h2 style="margin-top:20px">${hl('Google *compare* tes infos d\'un site à l\'autre', Tp)}</h2>
    <div class="card" style="margin-top:36px;border-left:12px solid ${Tp.a}"><p style="font:600 38px/1.3 Geist">Quand ton nom, ton adresse ou ton numéro changent d'une page à l'autre, il ne sait plus lequel croire.</p><p style="font:700 36px/1.3 Geist;color:#12152B;margin-top:22px">→ Des infos cohérentes rassurent Google… et tes clients.</p></div>`),
  wrap(`<p class="kick">Où vérifier</p><h2>${hl('Les *4 endroits* à contrôler', Tp)}</h2><div style="display:flex;flex-direction:column;gap:26px;margin-top:40px">${[['1', 'Ta fiche Google', 'nom, adresse, numéro, horaires'], ['2', 'Ton site', 'pied de page et page Contact'], ['3', 'Tes réseaux sociaux', 'Instagram, Facebook, LinkedIn'], ['4', 'Les annuaires', 'Pages Jaunes et annuaires de ton métier']].map(([n, t, d]) => `<div class="card" style="display:flex;gap:26px;align-items:center;padding:30px 36px">${num(Tp, n)}<div><b style="font:800 46px/1.1 Bricolage">${t}</b><p style="font:600 32px/1.3 Geist;color:#585C78;margin-top:6px">${d}</p></div></div>`).join('')}</div>`),
  wrap(`<p class="kick">Les erreurs fréquentes</p><h2>${hl('Ce qui *sème le doute*', Tp)}</h2><div style="display:flex;flex-direction:column;gap:26px;margin-top:40px">${[['🏚️', 'Une ancienne adresse', 'restée sur un annuaire après un déménagement'], ['📵', 'Un numéro différent', 'le portable ici, le fixe là'], ['✂️', 'Un nom abrégé', '« Ets Martin » d\'un côté, « Martin & Fils » de l\'autre']].map(([ic, t, d]) => `<div class="card" style="display:flex;gap:26px;align-items:center;padding:30px 36px;border-left:12px solid #F04438"><span style="font-size:70px">${ic}</span><div><b style="font:800 46px/1.1 Bricolage">${t}</b><p style="font:600 32px/1.3 Geist;color:#585C78;margin-top:6px">${d}</p></div></div>`).join('')}</div>
    <p style="font:500 26px GeistMono;letter-spacing:.1em;color:#585C78;margin-top:24px;text-align:center">EXEMPLES ILLUSTRATIFS</p>`),
  wrap(`<p class="kick">Ta checklist</p><h2>${hl('Coche quand c\'est *identique*', Tp)}</h2><div class="card" style="margin-top:40px;font:600 40px/1.7 Geist">☐ Le même nom, écrit pareil<br>☐ La même adresse, au même format<br>☐ Le même numéro de téléphone<br>☐ Les mêmes horaires<br>☐ Fiche Google · site · réseaux · annuaires</div>`),
  ctaPage(Tp, 'être *trouvé* sur Google', ['💾 Enregistre la checklist', '💬 Écris-nous']),
]];

// Stories semaine 2 (1080×1920, à poster à la main ; zone sticker réservée)
const P = SERIES.PROBLEM, Ti = SERIES.TIPS, In = SERIES.INSIGHT;
const st = (S, kick, h, sub, extra = '', top = 430) => `<div style="position:absolute;left:90px;right:90px;top:${top}px;text-align:center"><p class="kick">${kick}</p><h1 style="font-size:96px">${hl(h, S)}</h1>${sub ? `<p style="font:600 40px/1.3 Geist;color:#585C78;margin-top:34px">${sub}</p>` : ''}</div>${extra}`;
const link = (top = 1280) => `<div style="position:absolute;left:0;right:0;top:${top}px;text-align:center"><span style="display:inline-block;background:${G(BRAND)};color:#fff;font:800 56px Bricolage;padding:24px 54px;border-radius:999px">wellwish.fr →</span><p style="font:600 26px GeistMono;letter-spacing:.12em;color:#8A8FA8;margin-top:18px">ZONE STICKER LIEN</p></div>`;
const POLLS = [['Tu ressaisis la même info dans plusieurs outils ?', '⌨️'], ['Tu passes du temps à *chercher* des documents ?', '🔎'], ['Tu relances tes clients *de mémoire* ?', '🧠'], ['Tes outils *ne se parlent pas* ?', '🔌']];
const STORIES = {
  'V2-S02-ST1a': ['PROBLEM', 'Quiz', st(P, 'Quiz · 01/01', 'Combien d\'étapes pour *réserver* chez toi ?', 'Du premier clic à la confirmation.', sticker('STICKER QUIZ<br>« 1-2 » / « 3-4 » / « 5 et plus »'))],
  'V2-S02-ST1b': ['PROBLEM', 'Quiz', st(P, 'La réponse', 'Au-delà de 3 étapes, *tu perds des clients*.', 'Chaque étape en trop, c\'est une cliente qui s\'en va.', `<div style="position:absolute;left:0;right:0;top:1080px;text-align:center;font:800 60px Bricolage;color:#12152B">On en parle ?</div>${link(1220)}`)],
  'V2-S02-ST2': ['TIPS', 'Conseil rapide', st(Ti, 'Conseil rapide · 03/01', 'Affiche tes disponibilités *en temps réel*', 'Ton client réserve sans attendre ta réponse.', `<div style="position:absolute;left:0;right:0;top:1030px;text-align:center;font-size:150px">🗓️</div>${link(1260)}`)],
  ...Object.fromEntries(POLLS.map(([q, ic], k) => [`V2-S02-ST3${'abcd'[k]}`, ['INSIGHT', 'Auto-diagnostic', st(In, `Auto-diagnostic · ${k + 1}/4`, q, k ? '' : 'Tes outils te font-ils perdre du temps ?', `<div style="position:absolute;left:0;right:0;top:960px;text-align:center;font-size:150px">${ic}</div>${sticker('STICKER SONDAGE<br>« Oui » / « Non »', 1230)}`)]])),
  'V2-S02-ST3e': ['INSIGHT', 'Auto-diagnostic', st(In, 'Ton résultat', '*2 oui* ou plus ?', 'Tes outils te coûtent du temps. On peut t\'aider à les connecter.', `<div style="position:absolute;left:0;right:0;top:1060px;text-align:center;font:800 64px Bricolage;color:#12152B">Écris-nous 💬</div>${link(1220)}`)],
};

// Couvertures « hook » (dernière image des vidéos)
const COV = {
  'V2-S02-R1': ['PROBLEM', 'Immobilier', 'Le site d\'agence où l\'on ne *trouve pas* les biens', '🏠'],
  'V2-S02-R2': ['PROBLEM', 'Beauté · réservation', 'Réserver en ligne : le parcours qui *décourage*', '💅'],
  'V2-S02-R4': ['PROBLEM', 'Transport · livraison', 'Les bons de livraison *papier* qui se perdent', '🚚'],
  'V2-S02-R5': ['PROBLEM', 'Professions libérales', 'On ne sait pas ce que fait *ton cabinet*', '⚖️'],
  'V2-S02-R6': ['INSIGHT', 'Automatisation', 'Le coût caché des *copier-coller*', '📋'],
  'V2-S02-M1': ['TIPS', 'SEO & visibilité', 'Le test Google en *30 secondes*', '🔍'],
  'V2-S02-M2': ['TIPS', 'Marketing & contenu', 'Publie quand ta cible est *connectée*', '⏰'],
  'V2-S02-M3': ['TIPS', 'Avis clients', 'Demande ton avis *aussitôt*', '⭐'],
  'V2-S02-M4': ['TIPS', 'E-commerce', '1 photo produit = *1 usage*', '📸'],
};
const cover = (k, pil, hook, ic) => { const S = SERIES[k]; const fs2 = hook.length > 34 ? 108 : hook.length > 26 ? 120 : 140;
  return `<div style="position:absolute;top:460px;left:0;right:0;text-align:center;font-size:220px;line-height:1">${ic}</div>
  <div style="position:absolute;top:780px;left:70px;right:70px;text-align:center"><h1 style="font-size:${fs2}px">${hl(hook, S)}</h1></div>
  <img src="../../assets/logo/WELLWISH_logo-horizontal_gradient.svg" style="position:absolute;bottom:340px;left:50%;transform:translateX(-50%);height:52px"/>`; };

const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
const shot = async (html, path, h) => { await pg.setViewportSize({ width: 1080, height: h }); fs.writeFileSync('edu/reels/_st.html', html);
  await pg.goto('file://' + process.cwd() + '/edu/reels/_st.html'); await pg.evaluate(() => document.fonts.ready); await pg.screenshot({ path }); };
const only = process.argv.slice(2), want = (id) => !only.length || only.some(o => id.startsWith(o));
for (const [k, pil, id, pages] of [C1, C2, C3]) { if (!want(id)) continue; fs.mkdirSync(`${OUT}/${id}`, { recursive: true });
  for (const [i, p] of pages.entries()) await shot(shell(k, 1080, 1350, p + `<div style="position:absolute;top:70px;right:80px;font:600 24px GeistMono;color:#585C78">${i + 1}/${pages.length}</div>`, pil), `${OUT}/${id}/${id}_${String(i + 1).padStart(2, '0')}.png`, 1350); }
fs.mkdirSync(`${OUT}/S02`, { recursive: true });
for (const [id, [k, lbl, inner]] of Object.entries(STORIES)) if (want(id)) await shot(shell(k, 1080, 1920, inner, lbl), `${OUT}/S02/${id}.png`, 1920);
for (const [id, [k, pil, hook, ic]] of Object.entries(COV)) if (want(id)) await shot(shell(k, 1080, 1920, cover(k, pil, hook, ic), pil), `${OUT}/${id}_couverture.png`, 1920);
await b.close(); console.log('ok');
