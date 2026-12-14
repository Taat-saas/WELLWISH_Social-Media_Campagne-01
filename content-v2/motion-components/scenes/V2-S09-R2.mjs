// V2-S09-R2 · WELL LAB · « Démo : le formulaire qui crée la fiche client tout seul » — prototype / simulation
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, typed } from '../lib.mjs';
const S = SERIES.LAB, W = words('V2-S09-R2'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S09-R2', voice: 'voice/V2-S09-R2.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/app.mp3', musicOff: 110, cover: 3.0,
  sfx: [['whoosh', .05, .45], ['typing', T('Sur ce prototype') + .6, .35], ['button', T('son téléphone') + .9, .55], ['whoosh', T('Première') - .1, .45], ['success', T('la fiche client'), .45],
    ['whoosh', T('Deuxième') - .1, .45], ['tick', T('Urgent'), .5], ['tick', T('devis', 2), .5], ['whoosh', T('Troisième') - .1, .45], ['notif', T('un accusé'), .5], ['notif', T("l'équipe"), .5],
    ['whoosh', T('Quatrième') - .1, .45], ['notif', T('un rappel'), .5], ['impact', T('Résultat'), .4], ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Dis-nous'), .55]] };

const caps = captions(autoCaps(W, { skipUntil: 5.2, until: CT, hl: ['toute seule', 'automatiquement', 'aucune demande oubliée'] }));
const proto = `<div style="position:absolute;top:255px;left:0;right:0;text-align:center"><span class="stamp" style="opacity:1;border-color:#22D3EE;color:#67E8F9">⚗ Prototype · simulation</span></div>`;
const s0 = scene(0, T('Sur ce prototype') - .2, `
  <div style="position:absolute;top:420px;left:0;right:0">${kinetic('Un formulaire rempli… et *ensuite* ?', .1, S, { size: 100, step: .1 })}</div>
  <div style="position:absolute;top:820px;left:0;right:0;text-align:center;font:600 46px GeistMono;color:#67E8F9;${anim(a('fadeUp', T('Regardons'), .4))}">&gt; démo étape par étape_</div>`);
const field = (lbl, val, t) => `<div style="margin-top:22px"><span style="font:600 24px GeistMono;color:#585C78">${lbl}</span><div style="margin-top:8px;border:3px solid #E3E7EF;border-radius:14px;padding:16px 20px;font:600 36px Geist;color:#12152B">${typed(val, t, 18)}</div></div>`;
const s1 = scene(T('Sur ce prototype') - .2, T('Première') - .2, `
  <div style="position:absolute;top:360px;left:170px;width:740px;background:#fff;border-radius:30px;padding:40px;box-shadow:0 30px 80px #0008;${anim(a('zoomIn', T('Sur ce prototype'), .5, 'pop'))}">
    <b style="font:800 48px Bricolage;color:#12152B">Demande de devis</b>
    ${field('NOM', 'Camille D.', T('son nom'))}${field('BESOIN', 'Rénovation de cuisine', T('son besoin'))}${field('TÉLÉPHONE', '06 •• •• •• ••', T('son téléphone'))}
    <div style="margin-top:30px;text-align:center;background:#22D3EE;color:#12152B;font:800 40px Bricolage;padding:22px;border-radius:999px;${anim(a('popIn', T('son téléphone') + .9, .35, 'pop'))}">Envoyer ✓</div></div>
  <div style="position:absolute;top:1300px;left:0;right:0;text-align:center;font:600 28px GeistMono;color:#B9C2E8">Données fictives</div>`);
const step = (n, title, body, t, y) => `<div style="position:absolute;left:90px;right:90px;top:${y}px;display:flex;gap:26px;align-items:flex-start;background:#123A5C;border:3px solid #22D3EE66;border-radius:28px;padding:28px 30px;${anim(a('slideIn', t, .5, 'pop'))}">
  <b style="width:86px;height:86px;border-radius:24px;background:#22D3EE;color:#12152B;display:grid;place-items:center;font:800 48px Bricolage;flex:none">${n}</b>
  <div><b style="font:800 44px/1.1 Bricolage;color:#fff">${title}</b><div style="margin-top:12px;font:600 30px Geist;color:#B9C2E8">${body}</div></div></div>`;
const tags = (t) => ['Urgent', 'Devis', 'Question'].map((x, i) => `<span style="display:inline-block;margin-right:12px;padding:6px 18px;border-radius:999px;font:700 28px Geist;${i === 1 ? 'background:#22D3EE;color:#12152B' : 'background:#1B1F41;color:#B9C2E8'};${anim(a('popIn', t + i * .25, .3, 'pop'))}">${x}</span>`).join('');
const s2 = scene(T('Première') - .2, T('Résultat') - .2, `
  ${step(1, 'Fiche client créée', '👤 Camille D. · cuisine · 06 •• · sans copier-coller', T('Première'), 330)}
  ${step(2, 'Demande classée', tags(T('Urgent')), T('Deuxième'), 570)}
  ${step(3, 'Accusé de réception + alerte', '✉️ « Bien reçu, on revient vers vous » · 🔔 équipe prévenue', T('Troisième'), 810)}
  ${step(4, 'Rappel automatique', '⏰ Pas de réponse sous 48 h → rappel', T('Quatrième'), 1050)}`);
const s3 = scene(T('Résultat') - .2, CT - .25, `
  <div style="position:absolute;top:460px;left:90px;right:90px;display:flex;gap:30px">
    <div style="flex:1;text-align:center;background:#123A5C;border-radius:30px;padding:40px 10px;${anim(a('popIn', T('aucune demande'), .45, 'pop'))}"><b style="font:800 140px Bricolage;color:#22D3EE">0</b><p style="font:700 36px Geist">demande oubliée</p></div>
    <div style="flex:1;text-align:center;background:#123A5C;border-radius:30px;padding:40px 10px;${anim(a('popIn', T('plus de ressaisie'), .45, 'pop'))}"><b style="font:800 140px Bricolage;color:#22D3EE">0</b><p style="font:700 36px Geist">ressaisie</p></div></div>
  <div style="position:absolute;top:900px;left:100px;right:100px;text-align:center;font:600 40px/1.3 Geist;color:#B9C2E8;${anim(a('fadeUp', T("C'est un prototype"), .4))}">Prototype : des outils accessibles suffisent pour le construire.</div>`);
const s4 = ctaV2(CT, S, 'automatiser le traitement de tes *demandes*', ['💬', 'Ton étape manuelle en commentaire'], T('Dis-nous') - CT, END);
export const html = () => pageV2('LAB', 'WebApps, IA & automatisation', `${proto}${s0}${s1}${s2}${s3}${s4}${caps}`);
