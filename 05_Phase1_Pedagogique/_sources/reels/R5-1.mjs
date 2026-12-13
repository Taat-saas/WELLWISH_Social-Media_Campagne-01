// R5-1 · « Chiffre d'affaires n'est pas bénéfice » — Pilier 05 (jaune) — chiffres : simulation
import { PILIERS, ctaEnd, a, anim, scene, kinetic, captions, page, stamp } from '../lib.mjs';
const P = PILIERS[5];
export const meta = { id: 'R5-1', voice: 'voice/R5-1.mp3', total: 34.3, cta: { t: 26.9, file: 'voice/cta/R5-1.mp3' }, music: '../mus/ecom.mp3', musicOff: 20, cover: 2.6,
  sfx: [['whoosh', .05, .5], ['cash', 1.4, .45], ['whoosh', 3.5, .45], ['button', 4.9, .5], ['clicks', 7.9, .5], ['clicks', 10.2, .5], ['clicks', 12.15, .5], ['clicks', 13.9, .5], ['clicks', 16.15, .5], ['impact', 17.9, .5], ['sigh', 19.3, .4], ['whoosh', 20.45, .45], ['success', 23.3, .45], ['whoosh', 26.7, .45], ['button', 28.3, .5], ['notif', 31.2, .55]] };
const S = [0, 3.5, 17.0, 20.45, 26.7];

const caps = captions([
  ['Prenons une simulation :', 3.63, 4.75], ['un produit vendu 30 €.', 4.85, 6.5],
  ['On retire le coût d\'achat : 10 €.', 6.67, 8.6], ['La commission de la plateforme : 4,50 €.', 8.7, 11.15], ['La livraison : 6 €.', 11.26, 12.8],
  ['La publicité : 5 €.', 12.94, 14.6], ['Les retours et les emballages : 2 €.', 14.7, 16.9], ['Il reste… <span>2,50 €</span>.', 17.05, 19.1],
  ['Moins de 10 %.', 19.28, 20.4], ['Le chiffre d\'affaires flatte,', 20.59, 22.0], ['<span>la marge décide</span>.', 22.05, 23.2],
  ['Calcule-la produit par produit,', 23.29, 24.9], ['et coupe ce qui ne rapporte rien.', 24.98, 26.5],
]);

const s0 = scene(S[0], S[1], `
  <div style="position:absolute;top:380px;left:0;right:0;text-align:center;font-size:200px;${anim(a('popIn', .1, .5, 'pop'))}">💸</div>
  <div style="position:absolute;top:700px;left:0;right:0">${kinetic('Tu vends beaucoup… mais tu gagnes *combien ?*', .3, P, { size: 96, step: .09 })}</div>`);

// Cascade : barre de 30 € grignotée par chaque coût (largeur proportionnelle, 1 € = 26 px)
const K = 17, L0 = 380, costs = [['Achat', 10, 7.96], ['Commission', 4.5, 10.18], ['Livraison', 6, 12.14], ['Publicité', 5, 13.9], ['Retours & emballages', 2, 16.16]];
let rest = 30;
const rows = costs.map(([l, v, t]) => { const x = (rest - v) * K; rest -= v;
  return `<div style="position:relative;height:84px;margin-top:22px"><span style="position:absolute;left:${L0 + x}px;width:${v * K}px;height:84px;border-radius:14px;background:#12152B;${anim(a('fadeRight', t, .4))}"></span>
    <b style="position:absolute;left:0;width:${L0 - 20}px;top:4px;font:700 34px/1.1 Geist;${anim(a('fadeIn', t, .3))}">− ${String(v).replace('.', ',')} €<br><span style="font-weight:500;font-size:28px;color:#585C78">${l}</span></b></div>`; }).join('');
const s1 = scene(S[1], S[2], `
  <div style="position:absolute;top:300px;left:0;right:0;text-align:center">${stamp('Simulation', 3.7)}</div>
  <div style="position:absolute;top:400px;left:90px;width:900px">
    <div style="display:flex;align-items:center;${anim(a('fadeRight', 4.9, .5))}"><b style="width:${L0}px;font:800 52px Bricolage">Prix : 30 €</b><div style="height:110px;width:${30 * K}px;border-radius:18px;background:${P.a}"></div></div>
    <div style="position:absolute;left:${L0}px;top:0;width:${2.5 * K}px;height:110px;border-radius:18px;box-shadow:0 0 0 6px #12B76A;${anim(a('popIn', 17.0, .4, 'pop'))}"></div>
    ${rows}</div>`);

const s2 = scene(S[2], S[3], `
  <div style="position:absolute;top:300px;left:0;right:0;text-align:center">${stamp('Simulation', 17.1)}</div>
  <div style="position:absolute;top:420px;left:0;right:0;text-align:center"><span style="display:inline-block;font:800 260px Bricolage;letter-spacing:-.05em;background:${P.a};color:#12152B;border-radius:40px;padding:10px 50px;${anim(a('popIn', 17.9, .5, 'pop'))}">2,50 €</span></div>
  <div style="position:absolute;top:820px;left:0;right:0;text-align:center;font:800 80px Bricolage;${anim(a('popIn', 19.3, .45, 'pop'))}">&lt; 10 % de marge</div>`);

const s3 = scene(S[3], S[4], `
  <div style="position:absolute;top:340px;left:0;right:0">${kinetic('Le CA *flatte.* La marge *décide.*', 20.6, P, { size: 104, step: .12 })}</div>
  <div style="position:absolute;top:720px;left:90px;right:90px;background:#fff;border-radius:28px;padding:34px;box-shadow:0 14px 34px #12152B18;font:600 40px/1.5 GeistMono;${anim(a('zoomIn', 23.3, .5, 'pop'))}">
    <span class="mark" style="color:${P.deep}">Ta formule, produit par produit</span><br>prix − achat − commission<br>− livraison − pub − retours</div>`);
const s4 = ctaEnd(26.9, P, 'développer ta boutique en ligne, en gardant l\'œil sur tes *marges*', 4.6, 33.2);

export const html = () => page(P, `${s0}${s1}${s2}${s3}${s4}${caps}`);
