// R3-2 · « SEO ou SEA : la différence en 40 secondes » — Pilier 03 (vert)
import { PILIERS, ctaEnd, a, anim, scene, kinetic, captions, page, result } from '../lib.mjs';
const P = PILIERS[3];
export const meta = { id: 'R3-2', voice: 'voice/R3-2.mp3', total: 37.8, cta: { t: 30.1, file: 'voice/cta/R3-2.mp3' }, music: '../mus/ads.mp3', musicOff: 50, cover: 4.6,
  sfx: [['whoosh', .05, .5], ['impact', 3.1, .45], ['whoosh', 5.15, .45], ['cash', 7.8, .5], ['button', 8.5, .5], ['whoosh', 10.7, .5], ['whoosh', 11.6, .45], ['tick', 14.4, .5], ['tick', 15.0, .5], ['tick', 15.6, .5], ['success', 17.6, .45], ['whoosh', 18.6, .45], ['button', 19.6, .5], ['button', 22.1, .5], ['whoosh', 25.1, .45], ['success', 26.9, .5], ['whoosh', 29.9, .45], ['button', 31.5, .5], ['notif', 35.2, .55]] };
const S = [0, 5.1, 11.5, 18.5, 25.0, 29.9];

const caps = captions([
  ['Le SEA, c\'est la <span>publicité</span> sur Google :', 5.32, 7.7], ['tu paies, tu apparais tout de suite.', 7.79, 9.5],
  ['Tu arrêtes de payer… <span>tu disparais</span>.', 9.61, 11.4], ['Le SEO, c\'est le <span>référencement naturel</span> :', 11.69, 14.1],
  ['tu travailles ton site et tes contenus.', 14.19, 15.9], ['Les résultats viennent plus lentement,', 15.97, 17.5], ['mais <span>ils restent</span>.', 17.57, 18.5],
  ['Image simple :', 18.67, 19.45], ['le SEA, c\'est louer un panneau publicitaire.', 19.5, 21.9], ['Le SEO, c\'est construire ta boutique dans une rue passante.', 21.99, 24.95],
  ['La bonne stratégie ? Souvent <span>les deux</span> :', 25.18, 26.85], ['la pub pour démarrer vite, le référencement pour durer.', 26.92, 29.7],
]);

const s0 = scene(S[0], S[1], `
  <div style="position:absolute;top:380px;left:0;right:0;display:flex;justify-content:center;gap:40px">
    <b style="font:800 190px Bricolage;color:${P.a};${anim(a('popIn', .05, .4, 'pop'))}">SEO</b><b style="font:800 190px Bricolage;color:#12152B;${anim(a('popIn', .5, .4, 'pop'))}">SEA</b></div>
  <div style="position:absolute;top:720px;left:0;right:0">${kinetic('La différence en *40 secondes*', 3.1, P, { size: 92, step: .1 })}</div>`);

const label = (txt, t, dark) => `<div style="position:absolute;top:300px;left:0;right:0;text-align:center"><span style="display:inline-block;font:800 74px Bricolage;padding:14px 44px;border-radius:999px;background:${dark ? '#12152B' : P.a};color:#fff;${anim(a('popIn', t, .4, 'pop'))}">${txt}</span></div>`;
const s1 = scene(S[1], S[2], `${label('SEA = publicité', 5.3, true)}
  <div style="position:absolute;top:470px;left:90px;right:90px;display:flex;flex-direction:column;gap:20px">
    <div style="${anim(a('fadeIn', 8.4, .2), a('drift', 10.75, .6, 'in', 'forwards'))}">${result('Ton annonce', 'www.ton-site.fr', 8.4, { sponsor: true })}</div>
    ${result('Résultat naturel', 'www.autre-site.fr', 6.0)}${result('Résultat naturel', 'www.autre-site.fr', 6.2)}</div>
  <div style="position:absolute;top:1060px;left:0;right:0;display:flex;justify-content:center;gap:40px;font:800 60px Bricolage">
    <span style="${anim(a('popIn', 7.8, .4, 'pop'))}">💶 Tu paies → visible</span></div>
  <div style="position:absolute;top:1170px;left:0;right:0;display:flex;justify-content:center;font:800 60px Bricolage;color:#F04438">
    <span style="${anim(a('popIn', 9.7, .4, 'pop'))}">⛔ Tu arrêtes → invisible</span></div>`);

const brick = (i, t) => `<span style="width:150px;height:70px;border-radius:12px;background:${i % 2 ? P.a : P.deep};${anim(a('dropIn', t, .45, 'pop'))};--r:0deg"></span>`;
const s2 = scene(S[2], S[3], `${label('SEO = naturel', 11.7)}
  <div style="position:absolute;top:520px;left:0;right:0;display:flex;flex-direction:column-reverse;align-items:center;gap:12px">
    ${[0, 1, 2, 3].map(r => `<div style="display:flex;gap:12px">${[0, 1, 2, 3].map(c => brick(r + c, 14.2 + r * .7 + c * .12)).join('')}</div>`).join('')}</div>
  <div style="position:absolute;top:1080px;left:0;right:0;text-align:center;font:800 64px Bricolage;${anim(a('popIn', 17.6, .4, 'pop'))}">⏳ Plus lent… <span style="color:${P.deep}">mais ça reste</span></div>`);

const half = (ic, t1, t2, t, dark) => `<div style="flex:1;background:${dark ? '#12152B' : '#fff'};color:${dark ? '#fff' : '#12152B'};border-radius:30px;padding:44px 30px;text-align:center;box-shadow:0 16px 40px #12152B1a;${anim(a('popIn', t, .5, 'pop'))}">
  <div style="font-size:150px">${ic}</div><b style="display:block;font:800 52px Bricolage;margin-top:16px">${t1}</b><p style="font:600 34px Geist;margin-top:10px;opacity:.8">${t2}</p></div>`;
const s3 = scene(S[3], S[4], `
  <div style="position:absolute;top:340px;left:70px;right:70px;display:flex;gap:30px">
    ${half('🪧', 'SEA', 'Louer un panneau', 19.55, true)}${half('🏪', 'SEO', 'Construire ta boutique', 22.05)}</div>`);

const s4 = scene(S[4], S[5], `
  <div style="position:absolute;top:360px;left:0;right:0">${kinetic('Souvent… *les deux.*', 25.2, P, { size: 110, step: .12 })}</div>
  <div style="position:absolute;top:640px;left:90px;right:90px;display:flex;flex-direction:column;gap:26px;font:700 48px Geist">
    <div style="background:#12152B;color:#fff;border-radius:24px;padding:28px 34px;${anim(a('slideIn', 26.9, .45, 'pop'))}">🚀 La pub pour démarrer vite</div>
    <div style="background:${P.a};color:#fff;border-radius:24px;padding:28px 34px;${anim(a('slideIn', 28.2, .45, 'pop'))}">🌱 Le référencement pour durer</div></div>`);
const s5 = ctaEnd(30.1, P, 'choisir le bon *équilibre* entre référencement et publicité', 5.0, 36.7);

export const html = () => page(P, `${s0}${s1}${s2}${s3}${s4}${s5}${caps}`);
