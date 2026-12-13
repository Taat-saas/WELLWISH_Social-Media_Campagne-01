// R3-1 · « Pourquoi tes concurrents sont sur Google, et pas toi » — Pilier 03 (vert)
import { PILIERS, ctaEnd, a, anim, scene, kinetic, captions, page, browser, typed, result, checklist, stamp } from '../lib.mjs';
const P = PILIERS[3];
export const meta = { id: 'R3-1', voice: 'voice/R3-1.mp3', total: 38.4, cta: { t: 32.1, file: 'voice/cta/R3-1.mp3' }, music: '../mus/ads.mp3', musicOff: 20, cover: 4.2,
  sfx: [['whoosh', .05, .5], ['impact', 2.8, .45], ['whoosh', 4.95, .45], ['typing', 6.1, .4], ['button', 7.65, .5], ['button', 7.85, .5], ['button', 8.05, .5], ['sigh', 9.8, .45], ['whoosh', 11.5, .45], ['tick', 14.4, .55], ['tick', 15.7, .55], ['tick', 17.65, .55], ['tick', 18.65, .55], ['tick', 20.1, .55], ['notif', 21.4, .5], ['whoosh', 26.4, .45], ['success', 28.0, .5], ['whoosh', 31.9, .45], ['button', 33.5, .5], ['notif', 35.7, .55]] };
const S = [0, 5.0, 11.5, 21.1, 26.4, 31.9];

const caps = captions([
  ['Un client tape « électricien près de chez moi ».', 5.14, 7.5], ['Trois noms apparaissent.', 7.63, 8.65], ['Le tien n\'y est pas.', 8.75, 9.65],
  ['Pour lui, <span>tu n\'existes pas</span>.', 9.77, 11.3], ['Google s\'appuie sur plusieurs leviers.', 11.63, 13.35], ['Les principaux :', 13.45, 14.25],
  ['un site bien structuré,', 14.34, 15.55], ['des contenus qui répondent aux vraies questions,', 15.64, 17.5], ['les bons mots-clés,', 17.6, 18.5],
  ['une fiche Google complète,', 18.6, 19.95], ['et un site rapide.', 20.04, 21.0],
  ['Aucun de ces leviers ne garantit la première place.', 21.26, 23.65], ['Mais ensemble, ils augmentent <span>tes chances</span> d\'être vu.', 23.74, 26.3],
  ['Par où commencer ?', 26.51, 27.4], ['Ta <span>fiche Google Business</span> :', 27.54, 28.85], ['c\'est gratuit,', 28.92, 29.65], ['et c\'est souvent ce qu\'un client voit en premier.', 29.73, 31.7],
]);

const s0 = scene(S[0], S[1], `
  <div style="position:absolute;top:400px;left:0;right:0">${kinetic('Tes concurrents ne sont pas *meilleurs.*', .15, P, { size: 100, step: .1 })}</div>
  <div style="position:absolute;top:800px;left:0;right:0">${kinetic('Juste plus *visibles.*', 2.8, P, { size: 100, step: .12 })}</div>`);

const search = `<div style="display:flex;align-items:center;gap:16px;border:3px solid #E3E7EF;border-radius:999px;padding:18px 28px;font:500 36px Geist">🔍 <span>${typed('électricien près de chez moi', 6.1, 24)}</span></div>
  <div style="display:flex;flex-direction:column;gap:20px;margin-top:34px">
    ${result('Élec Service — Dépannage 7j/7', 'www.concurrent-a.fr', 7.65)}${result('Martin Électricité', 'www.concurrent-b.fr', 7.85)}${result('Volt & Co', 'www.concurrent-c.fr', 8.05)}
    ${result('Ton entreprise ?', '—', 9.0, { ghost: true })}</div>`;
const s1 = scene(S[1], S[2], `${browser(5.05, P, search, { y: 300, h: 1050, url: 'google.fr' })}
  <div style="position:absolute;top:250px;left:0;right:0;text-align:center">${stamp('Exemple fictif', 5.3)}</div>`);

const lev = (ic, txt, t, i) => `<div style="display:flex;align-items:center;gap:24px;background:#fff;border-radius:24px;padding:22px 28px;box-shadow:0 12px 30px #12152B14;font:700 42px Geist;${anim(a('slideIn', t, .45, 'pop'))}"><b style="width:76px;height:76px;border-radius:22px;background:${P.a};display:grid;place-items:center;font-size:38px;flex:none">${ic}</b>${txt}</div>`;
const s2 = scene(S[2], S[3], `
  <div style="position:absolute;top:310px;left:0;right:0">${kinetic('Les *5* leviers principaux', 11.7, P, { size: 90, step: .1 })}</div>
  <div style="position:absolute;top:520px;left:90px;right:90px;display:flex;flex-direction:column;gap:22px">
    ${lev('🏗️', 'Un site bien structuré', 14.34)}${lev('💬', 'Des contenus utiles', 15.64)}${lev('🔑', 'Les bons mots-clés', 17.6)}${lev('📍', 'Une fiche Google complète', 18.6)}${lev('⚡', 'Un site rapide', 20.04)}</div>`);

const s3 = scene(S[3], S[4], `
  <div style="position:absolute;top:400px;left:90px;right:90px;text-align:center;background:#fff;border:4px solid #12152B;border-radius:30px;padding:40px;font:800 60px/1.1 Bricolage;letter-spacing:-.02em;${anim(a('popIn', 21.3, .5, 'pop'))}">Aucune position<br>n'est garantie.</div>
  <div style="position:absolute;top:780px;left:0;right:0">${kinetic('Mais ensemble, ils augmentent tes *chances.*', 23.8, P, { size: 84, step: .09 })}</div>`);

const card = `<div style="font:800 48px Bricolage">Ton entreprise</div><p style="font:500 30px Geist;color:#585C78;margin:8px 0 26px">Électricien · ★★★★★</p>
  ${checklist(['Catégorie exacte', 'Horaires à jour', 'Photos réelles', 'Avis avec réponses'], 28.0, P, .45)}`;
const s4 = scene(S[4], S[5], `
  <div style="position:absolute;top:290px;left:0;right:0;text-align:center;font:800 64px Bricolage;letter-spacing:-.03em;${anim(a('popIn', 26.5, .4, 'pop'))}">Commence ici 👇</div>
  ${browser(27.5, P, card, { y: 420, h: 820, url: 'Fiche Google Business' })}
  <div style="position:absolute;top:1260px;left:0;right:0;text-align:center"><span style="display:inline-block;background:${P.a};color:#fff;font:800 44px Bricolage;padding:14px 34px;border-radius:999px;${anim(a('popIn', 28.9, .4, 'pop'))}">Gratuit</span></div>`);
const s5 = ctaEnd(32.1, P, 'travailler ta *visibilité* sur Google', 3.55, 37.3);

export const html = () => page(P, `${s0}${s1}${s2}${s3}${s4}${s5}${caps}`);
