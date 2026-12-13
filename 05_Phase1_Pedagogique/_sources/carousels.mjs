// Carrousels éducatifs (1080×1350, PNG) — node edu/carousels.mjs [C1 C2 …]
import { chromium } from 'playwright';
import fs from 'node:fs';
import { PILIERS, BRAND, G } from './lib.mjs';

const C = {
  C1: { p: 1, help: 'choisir et construire *l\'outil* qu\'il te faut', pages: [
    { t: 'cover', title: 'Site internet ou *WebApp* ?', sub: 'Pas la même mission.' },
    { t: 'text', kick: 'Le site internet', title: 'Il présente, attire et *convainc.*', items: ['Vitrine de ton activité', 'Blog et contenus', 'Prise de contact'], ic: '🌐' },
    { t: 'text', kick: 'La WebApp', title: 'Elle fait *travailler.*', items: ['Comptes utilisateurs', 'Données et actions', 'Automatisations'], ic: '⚙️' },
    { t: 'table', title: 'Côte à côte', cols: ['', 'Site', 'WebApp'], rows: [['Pour qui ?', 'Visiteurs, prospects', 'Équipe, clients connectés'], ['Objectif', 'Être trouvé, convaincre', 'Gérer, produire, suivre'], ['Exemples', 'Vitrine, blog', 'Espace client, outil de gestion']] },
    { t: 'steps', title: 'Laquelle te *faut-il* ?', items: ['Qui l\'utilise ?', 'Pour faire quoi ?', 'Avec quelles données ?'], foot: 'Les réponses te disent si tu as besoin d\'une vitrine, d\'un outil… ou des deux.' },
    { t: 'cta' }] },
  C2: { p: 2, help: 'créer un site clair, qui donne *envie* de te contacter', pages: [
    { t: 'cover', title: '5 erreurs qui rendent ta page d\'accueil *inefficace*', sub: 'Et comment les corriger.' },
    { t: 'err', n: 1, title: 'Un slogan vague', why: '« Solutions innovantes » ne dit pas ce que tu vends.', fix: 'Dis ce que tu fais, pour qui, où.' },
    { t: 'err', n: 2, title: 'Pas d\'action visible', why: 'Le visiteur ne sait pas quoi faire ensuite.', fix: 'Un bouton clair en haut : « Demander un devis ».' },
    { t: 'err', n: 3, title: 'Trop de texte', why: 'Sans hiérarchie, personne ne lit.', fix: 'Un titre, une phrase, des blocs courts.' },
    { t: 'err', n: 4, title: 'Pas pensé mobile', why: 'Une grande partie des visites se fait sur téléphone.', fix: 'Teste ta page sur ton propre smartphone.' },
    { t: 'err', n: 5, title: 'Aucune preuve', why: 'Sans avis ni réalisations, on doute.', fix: 'Montre des avis, des exemples, tes garanties.' },
    { t: 'cta' }] },
  C3: { p: 3, help: 'travailler ta *visibilité* sur Google', pages: [
    { t: 'cover', title: 'Ta fiche Google Business : *6 points* à vérifier', sub: 'Gratuit, et souvent la première chose que voit un client.' },
    { t: 'pair', items: [['1', 'Catégorie exacte', 'Choisis celle qui décrit vraiment ton métier.'], ['2', 'Horaires à jour', 'Jours fériés et congés compris.']] },
    { t: 'pair', items: [['3', 'Photos réelles', 'Ton lieu, ton équipe, ton travail.'], ['4', 'Description claire', 'Ce que tu fais, pour qui, où.']] },
    { t: 'pair', items: [['5', 'Réponses aux avis', 'Aux bons comme aux moins bons.'], ['6', 'Publications', 'Une actualité de temps en temps.']] },
    { t: 'check', title: 'Ta checklist', items: ['Catégorie exacte', 'Horaires à jour', 'Photos réelles', 'Description claire', 'Réponses aux avis', 'Publications régulières'] },
    { t: 'cta' }] },
  C4: { p: 4, help: 'bâtir une stratégie de contenu qui a du *sens*', pages: [
    { t: 'cover', title: 'Attirer, rassurer, *convertir*', sub: 'La méthode en 3 étapes.' },
    { t: 'text', kick: 'Le problème', title: 'Des posts *sans rôle.*', items: ['Une promo, une citation, une photo…', 'Beaucoup d\'efforts', 'Peu de clients'], ic: '🌀' },
    { t: 'text', kick: '1 · Attirer', title: 'Être *utile.*', items: ['Réponds aux questions de ton client', 'Conseils, erreurs à éviter, tutos'], ic: '🧲' },
    { t: 'text', kick: '2 · Rassurer', title: 'Montrer des *preuves.*', items: ['Réalisations, coulisses', 'Méthode, avis'], ic: '🤝' },
    { t: 'text', kick: '3 · Convertir', title: 'Proposer, au bon *moment.*', items: ['Une offre claire', 'Un appel à l\'action simple'], ic: '🎯' },
    { t: 'table', title: 'Ta grille', cols: ['Rôle', 'Objectif', 'Exemple'], rows: [['Attirer', 'Être découvert', 'Un conseil'], ['Rassurer', 'Gagner la confiance', 'Une réalisation'], ['Convertir', 'Passer à l\'action', 'Une offre']] },
    { t: 'cta' }] },
  C5: { p: 5, help: 'développer ta boutique en ligne, en gardant l\'œil sur tes *marges*', pages: [
    { t: 'cover', title: 'Calcule la vraie *rentabilité* d\'un produit', sub: 'Le chiffre d\'affaires ne dit pas tout.' },
    { t: 'text', kick: 'Pourquoi', title: 'Le CA *flatte.*', items: ['Il ne montre pas tes coûts', 'Un produit qui se vend bien peut ne rien rapporter'], ic: '🪞' },
    { t: 'formula', title: 'La *formule*', lines: ['Prix de vente', '− coût d\'achat', '− commission', '− livraison', '− publicité', '− retours & emballages', '= marge réelle'] },
    { t: 'sim', title: 'Exemple', rows: [['Prix', '30,00 €'], ['Achat', '− 10,00 €'], ['Commission', '− 4,50 €'], ['Livraison', '− 6,00 €'], ['Publicité', '− 5,00 €'], ['Retours', '− 2,00 €'], ['Marge', '2,50 €']] },
    { t: 'steps', title: '3 *leviers*', items: ['Le prix', 'Les coûts', 'La publicité'], foot: 'Agis produit par produit, et coupe ce qui ne rapporte rien.' },
    { t: 'cta' }] },
};

const hl = (s, P) => s.replace(/\*([^*]+)\*/g, `<mark style="background:${G(P)};color:${P.ink}">$1</mark>`);
const css = (P) => `@import url(../../src/ds.css);*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;overflow:hidden;background:#FCFAF8;font-family:Geist,sans-serif;color:#12152B}
.dots{position:absolute;inset:0;background-image:radial-gradient(${P.a}22 2px,transparent 2.5px);background-size:44px 44px;mask-image:linear-gradient(#000,transparent 60%)}
.blob{position:absolute;border-radius:50%;background:${P.soft}}
.tag{position:absolute;top:70px;left:80px;display:flex;gap:14px;align-items:center;font:500 22px GeistMono;letter-spacing:.12em;text-transform:uppercase}
.tag b{background:${G(BRAND)};color:#fff;padding:8px 16px;border-radius:999px;font-weight:500}.tag span{color:#585C78}
.num{position:absolute;top:70px;right:80px;font:600 24px GeistMono;color:#585C78}
.sw{position:absolute;right:80px;bottom:70px;font:700 28px Geist;color:${P.deep === '#8A6A00' ? '#12152B' : P.deep};display:flex;align-items:center;gap:10px}
.logo{position:absolute;left:80px;bottom:72px;height:34px}
.main{position:absolute;left:80px;right:80px;top:200px;bottom:170px;display:flex;flex-direction:column;justify-content:center}
h1{font:800 104px/1.02 Bricolage;letter-spacing:-.035em}h2{font:800 76px/1.04 Bricolage;letter-spacing:-.03em}
mark{padding:0 12px;border-radius:14px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.kick{font:600 26px GeistMono;letter-spacing:.14em;text-transform:uppercase;color:#585C78;margin-bottom:22px}
.sub{font:600 44px/1.25 Geist;color:#585C78;margin-top:40px}
ul{list-style:none;display:flex;flex-direction:column;gap:22px;margin-top:50px}
li{display:flex;gap:22px;align-items:center;font:700 44px/1.2 Geist}
li:before{content:"";width:22px;height:22px;border-radius:6px;background:${P.a};flex:none}
.ic{position:absolute;right:80px;top:200px;font-size:150px}
table{width:100%;border-collapse:separate;border-spacing:0 14px;margin-top:40px}
td,th{padding:26px 22px;font:700 34px/1.2 Geist;text-align:left;background:#fff}
th{font:700 28px GeistMono;text-transform:uppercase;letter-spacing:.08em;background:${P.a};color:${P.ink}}
th:first-child,td:first-child{border-radius:18px 0 0 18px}th:last-child,td:last-child{border-radius:0 18px 18px 0}
td:first-child{color:#585C78}
.step{display:flex;align-items:center;gap:28px;background:#fff;border-radius:26px;padding:30px;box-shadow:0 12px 30px #12152B14;font:700 48px Geist}
.step b{width:90px;height:90px;border-radius:24px;background:${P.a};color:${P.ink};display:grid;place-items:center;font:800 50px Bricolage;flex:none}
.foot{font:600 38px/1.3 Geist;color:#585C78;margin-top:40px}
.card{background:#fff;border-radius:30px;padding:40px;box-shadow:0 14px 34px #12152B18}
.chk li:before{content:"✓";width:58px;height:58px;border-radius:16px;display:grid;place-items:center;color:${P.ink};font:800 34px Geist}
.stamp{display:inline-block;font:600 22px GeistMono;letter-spacing:.12em;text-transform:uppercase;color:#585C78;border:3px solid #C9CDE3;border-radius:10px;padding:6px 14px;background:#fff}`;

const body = (pg, P, help) => {
  switch (pg.t) {
    case 'cover': return `<div class="main"><h1>${hl(pg.title, P)}</h1><p class="sub">${pg.sub}</p></div>`;
    case 'text': return `<div class="ic">${pg.ic}</div><div class="main"><p class="kick">${pg.kick}</p><h2>${hl(pg.title, P)}</h2><ul>${pg.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
    case 'table': return `<div class="main"><h2>${hl(pg.title, P)}</h2><table><tr>${pg.cols.map(c => `<th>${c}</th>`).join('')}</tr>${pg.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
    case 'steps': return `<div class="main"><h2>${hl(pg.title, P)}</h2><div style="display:flex;flex-direction:column;gap:26px;margin-top:50px">${pg.items.map((t, i) => `<div class="step"><b>${i + 1}</b>${t}</div>`).join('')}</div><p class="foot">${pg.foot}</p></div>`;
    case 'err': return `<div class="main"><p class="kick">Erreur n° ${pg.n}</p><h2>${pg.title}</h2>
      <div class="card" style="margin-top:50px;border-left:12px solid #F04438"><p style="font:700 26px GeistMono;color:#B42318;letter-spacing:.1em">POURQUOI ÇA BLOQUE</p><p style="font:600 42px/1.25 Geist;margin-top:12px">${pg.why}</p></div>
      <div class="card" style="margin-top:26px;border-left:12px solid #12B76A"><p style="font:700 26px GeistMono;color:#0B7A47;letter-spacing:.1em">LA CORRECTION</p><p style="font:600 42px/1.25 Geist;margin-top:12px">${pg.fix}</p></div></div>`;
    case 'pair': return `<div class="main" style="gap:40px">${pg.items.map(([n, t, d]) => `<div class="card"><div style="display:flex;align-items:center;gap:24px"><b style="width:84px;height:84px;border-radius:22px;background:${P.a};color:${P.ink};display:grid;place-items:center;font:800 46px Bricolage">${n}</b><h2 style="font-size:60px">${t}</h2></div><p style="font:600 40px/1.3 Geist;color:#585C78;margin-top:22px">${d}</p></div>`).join('')}</div>`;
    case 'check': return `<div class="main"><h2>${hl(pg.title, P)}</h2><ul class="chk">${pg.items.map(i => `<li style="--c:${P.a}">${i}</li>`).join('')}</ul></div><style>.chk li:before{background:${P.a}}</style>`;
    case 'formula': return `<div class="main"><h2>${hl(pg.title, P)}</h2><div class="card" style="margin-top:40px;font:600 46px/1.55 GeistMono">${pg.lines.map((l, i) => i === pg.lines.length - 1 ? `<b style="display:block;margin-top:14px;padding-top:14px;border-top:4px solid #12152B">${l}</b>` : `<div>${l}</div>`).join('')}</div></div>`;
    case 'sim': return `<div class="main"><div style="display:flex;justify-content:space-between;align-items:center"><h2>${pg.title}</h2><span class="stamp">Simulation</span></div>
      <div class="card" style="margin-top:36px;padding:20px 40px">${pg.rows.map(([l, v], i) => `<div style="display:flex;justify-content:space-between;padding:18px 0;font:700 44px Geist;${i === pg.rows.length - 1 ? `border-top:4px solid #12152B;margin-top:8px;font-size:54px` : 'border-bottom:2px solid #EEF0F5'}"><span>${l}</span><span ${i === pg.rows.length - 1 ? `style="background:${P.a};color:${P.ink};padding:0 16px;border-radius:12px"` : ''}>${v}</span></div>`).join('')}</div>
      <p class="foot" style="font-size:30px">Chiffres fictifs, pour illustrer le calcul.</p></div>`;
    case 'cta': return `<div class="main" style="align-items:center;text-align:center">
      <p style="font:600 40px Geist;color:#585C78">Chez WELLWISH, on t'aide à</p><h2 style="margin-top:18px">${hl(help, P)}</h2>
      <div style="margin-top:60px;background:${G(BRAND)};color:#fff;font:800 60px Bricolage;padding:26px 56px;border-radius:999px">wellwish.fr →</div>
      <p style="font:600 28px GeistMono;letter-spacing:.14em;color:#585C78;margin-top:18px">LIEN EN BIO</p>
      <div style="margin-top:56px;display:flex;gap:20px;font:700 34px Geist"><span style="background:#fff;border:4px solid #12152B;border-radius:999px;padding:16px 30px;box-shadow:6px 6px 0 ${P.a}">🔔 Abonne-toi</span><span style="background:#fff;border:4px solid #12152B;border-radius:999px;padding:16px 30px;box-shadow:6px 6px 0 ${P.a}">💾 Enregistre</span></div>
      <img src="../../assets/logo/WELLWISH_logo-horizontal_gradient.svg" style="height:56px;margin-top:70px"/></div>`;
  }
};

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(C);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (const id of ids) {
  const { p, pages, help } = C[id], P = PILIERS[p];
  fs.mkdirSync(`edu/out/${id}`, { recursive: true });
  for (const [i, page] of pages.entries()) {
    const last = i === pages.length - 1;
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css(P)}</style></head><body><div class="dots"></div>
      <div class="blob" style="width:760px;height:760px;right:-380px;top:-380px"></div><div class="blob" style="width:520px;height:520px;left:-300px;bottom:-260px;opacity:.6"></div>
      <div class="tag"><b>PILIER ${P.n}</b><span>${P.nom}</span></div><div class="num">${i + 1}/${pages.length}</div>
      ${body(page, P, help)}${last ? '' : `<img class="logo" src="../../assets/logo/WELLWISH_symbole_gradient.svg" onerror="this.remove()"/><div class="sw">${i === 0 ? 'Glisse' : 'Suite'} →</div>`}</body></html>`;
    const f = `${process.cwd()}/edu/reels/_car.html`; fs.writeFileSync(f, html);
    await pg.goto('file://' + f); await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: `edu/out/${id}/${id}_${String(i + 1).padStart(2, '0')}.png` });
  }
  console.log('ok', id, pages.length);
}
await b.close();
