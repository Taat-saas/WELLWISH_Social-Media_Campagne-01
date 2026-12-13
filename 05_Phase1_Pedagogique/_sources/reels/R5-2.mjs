// R5-2 · « Dépendre d'une seule marketplace, c'est risqué » — Pilier 05 (jaune)
import { PILIERS, ctaEnd, a, anim, scene, kinetic, captions, page } from '../lib.mjs';
const P = PILIERS[5];
export const meta = { id: 'R5-2', voice: 'voice/R5-2.mp3', total: 35.6, cta: { t: 28.1, file: 'voice/cta/R5-2.mp3' }, music: '../mus/ecom.mp3', musicOff: 50, cover: 3.0,
  sfx: [['whoosh', .05, .5], ['impact', 2.6, .45], ['whoosh', 3.9, .45], ['success', 4.4, .45], ['notif', 7.0, .45], ['notif', 7.8, .45], ['notif', 8.6, .45], ['whoosh', 10.5, .45], ['notif', 11.4, .45], ['notif', 12.6, .45], ['notif', 14.1, .45], ['impact', 15.3, .55], ['whoosh', 16.9, .45], ['button', 18.8, .5], ['button', 19.9, .5], ['button', 21.0, .5], ['success', 23.2, .5], ['whoosh', 24.8, .45], ['whoosh', 27.9, .45], ['button', 29.5, .5], ['notif', 32.8, .55]] };
const S = [0, 3.9, 10.5, 16.9, 24.8, 27.9];

const caps = captions([
  ['Les marketplaces apportent du trafic, c\'est vrai.', 4.03, 6.4], ['Mais les règles, les commissions et l\'accès aux clients…', 6.52, 9.1],
  ['… <span>c\'est elles</span> qui les fixent.', 9.2, 10.45], ['Le risque :', 10.61, 11.3], ['un changement d\'algorithme, une hausse de commission,', 11.35, 14.0],
  ['une suspension.', 14.12, 15.1], ['Et tes ventes <span>s\'arrêtent d\'un coup</span>.', 15.22, 16.85], ['La solution : <span>répartir</span>.', 17.01, 18.7],
  ['Plusieurs canaux de vente,', 18.79, 19.85], ['ta propre boutique,', 19.89, 20.85], ['et surtout des contacts clients à toi :', 20.93, 23.1], ['un e-mail, une newsletter.', 23.21, 24.7],
]);

const s0 = scene(S[0], S[1], `
  <div style="position:absolute;top:380px;left:0;right:0;text-align:center;font-size:180px;${anim(a('popIn', .1, .45, 'pop'), a('shake', 1.2, .6, 'ease-in-out', '2 both'))}">🏪</div>
  <div style="position:absolute;top:660px;left:0;right:0">${kinetic('Si ta marketplace suspend ton compte… il te reste *quoi ?*', .3, P, { size: 88, step: .08 })}</div>`);

const rule = (txt, t) => `<div style="display:flex;align-items:center;gap:20px;background:#fff;border-radius:22px;padding:22px 28px;box-shadow:0 12px 30px #12152B14;font:700 42px Geist;${anim(a('slideIn', t, .45, 'pop'))}"><b style="background:#12152B;color:#fff;border-radius:12px;padding:6px 14px;font:600 26px GeistMono">ELLE FIXE</b>${txt}</div>`;
const s1 = scene(S[1], S[2], `
  <div style="position:absolute;top:320px;left:0;right:0;text-align:center"><span style="display:inline-block;background:${P.a};color:#12152B;font:800 56px Bricolage;padding:18px 40px;border-radius:999px;${anim(a('popIn', 4.2, .45, 'pop'))}">✓ Du trafic</span></div>
  <div style="position:absolute;top:520px;left:90px;right:90px;display:flex;flex-direction:column;gap:24px">${rule('Les règles', 7.0)}${rule('Les commissions', 7.8)}${rule('L\'accès aux clients', 8.6)}</div>`);

// Boutique sur un seul pilier qui se fissure
const s2 = scene(S[2], S[3], `
  <div style="position:absolute;top:300px;left:90px;right:90px;display:flex;justify-content:space-between;gap:16px">
    ${['📉 Algorithme', '💸 Commission', '⛔ Suspension'].map((r, i) => `<span style="flex:1;text-align:center;background:#FFF4F2;color:#B42318;border-radius:18px;padding:18px 0;font:700 34px Geist;${anim(a('popIn', [11.4, 12.6, 14.1][i], .4, 'pop'))}">${r}</span>`).join('')}</div>
  <div style="position:absolute;left:340px;top:560px;width:400px;${anim(a('crack', 15.3, .9, 'ease-in', 'forwards'))};transform-origin:50% 100%">
    <div style="font-size:160px;text-align:center">🏪</div>
    <div style="margin:0 auto;width:90px;height:360px;background:${P.a};border-radius:10px;position:relative">
      <svg viewBox="0 0 90 360" width="90" height="360" style="position:absolute;inset:0"><path d="M45 0 L30 90 L58 160 L35 250 L52 360" fill="none" stroke="#12152B" stroke-width="7" pathLength="1" style="stroke-dasharray:1;${anim(a('draw', 14.2, 1.0))}"/></svg></div></div>`);

const pillar = (lbl, t, ic) => `<div style="display:flex;flex-direction:column;align-items:center;gap:12px;${anim(a('fadeUp', t, .5))}"><div style="width:150px;height:330px;background:${P.a};border-radius:14px;display:grid;place-items:center;font-size:64px">${ic}</div><b style="font:700 30px Geist;text-align:center;width:200px">${lbl}</b></div>`;
const s3 = scene(S[3], S[4], `
  <div style="position:absolute;top:290px;left:0;right:0">${kinetic('La solution : *répartir.*', 17.1, P, { size: 96, step: .12 })}</div>
  <div style="position:absolute;top:500px;left:0;right:0;text-align:center"><div style="display:inline-block;width:900px;height:110px;background:#12152B;border-radius:20px;color:#fff;font:800 56px Bricolage;line-height:110px;${anim(a('popIn', 22.9, .5, 'pop'))}">🏪 Ta marque</div></div>
  <div style="position:absolute;top:620px;left:70px;right:70px;display:flex;justify-content:space-between">
    ${pillar('Marketplaces', 18.8, '🛒')}${pillar('Ta boutique', 19.9, '🏬')}${pillar('Contacts e-mail', 21.0, '✉️')}${pillar('Newsletter', 23.2, '📰')}</div>`);

const s4 = scene(S[4], S[5], `
  <div style="position:absolute;top:440px;left:0;right:0">${kinetic('Un *tremplin.* Pas des fondations.', 25.0, P, { size: 108, step: .12 })}</div>`);
const s5 = ctaEnd(28.1, P, 'lancer ta propre boutique en ligne, à côté des *marketplaces*', 4.65, 34.5);

export const html = () => page(P, `${s0}${s1}${s2}${s3}${s4}${s5}${caps}`);
