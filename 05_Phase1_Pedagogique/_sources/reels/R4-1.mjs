// R4-1 · « Publier tous les jours n'est pas une stratégie » — Pilier 04 (violet)
import { PILIERS, ctaEnd, a, anim, scene, kinetic, captions, page, post } from '../lib.mjs';
const P = PILIERS[4];
export const meta = { id: 'R4-1', voice: 'voice/R4-1.mp3', total: 37.5, cta: { t: 30.4, file: 'voice/cta/R4-1.mp3' }, music: '../mus/media.mp3', musicOff: 20, cover: 2.8,
  sfx: [['whoosh', .05, .5], ['whoosh', 3.2, .45], ['button', 3.5, .5], ['button', 4.9, .5], ['button', 6.1, .5], ['sigh', 9.1, .45], ['whoosh', 9.85, .45], ['tick', 12.75, .5], ['tick', 13.45, .5], ['tick', 14.25, .5], ['whoosh', 15.2, .45], ['success', 16.3, .4], ['success', 19.6, .4], ['success', 23.1, .4], ['whoosh', 24.9, .45], ['impact', 27.6, .45], ['whoosh', 30.2, .45], ['button', 31.8, .5], ['notif', 34.5, .55]] };
const S = [0, 3.2, 9.85, 15.2, 24.9, 30.2];

const caps = captions([
  ['Une promo lundi, une citation mardi,', 3.39, 5.6], ['une photo d\'équipe mercredi…', 5.6, 7.4], ['beaucoup d\'efforts, et <span>peu de clients</span>.', 7.59, 9.7],
  ['Le problème : chaque post doit avoir <span>un rôle</span>.', 10.0, 12.6], ['Attirer, rassurer, ou convertir.', 12.74, 15.0],
  ['Attirer : des contenus utiles', 15.39, 17.0], ['qui répondent aux questions de ton client.', 17.0, 18.6], ['Rassurer : des preuves, des coulisses, des réalisations.', 18.79, 22.0],
  ['Convertir : une offre claire, au bon moment.', 22.17, 24.8], ['Avant de publier, pose-toi une seule question :', 25.06, 27.4],
  ['à quoi sert ce post dans le <span>parcours de mon client</span> ?', 27.54, 30.0],
]);

const s0 = scene(S[0], S[1], `<div style="position:absolute;top:500px;left:0;right:0">${kinetic('Publier tous les jours ≠ avoir une *stratégie.*', .1, P, { size: 104, step: .1 })}</div>`);

const posts = [['Promo -20 %', '🏷️', 3.5, 90, 330], ['Citation du jour', '💭', 4.9, 400, 330], ['Photo d\'équipe', '📸', 6.1, 710, 330],
  ['Meme', '😂', 6.6, 90, 640], ['Nouveau produit', '📦', 7.0, 400, 640], ['Bonne semaine !', '☀️', 7.4, 710, 640]];
const s1 = scene(S[1], S[2], `
  ${posts.map(([l, ic, t, x, y], i) => `<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${(i % 3 - 1) * 4}deg)">${post(l, t, P, { icon: ic, bg: '#fff' })}</div>`).join('')}
  <div style="position:absolute;top:1010px;left:90px;right:90px;display:flex;justify-content:space-around;font:800 56px Bricolage">
    <span style="${anim(a('popIn', 7.6, .4, 'pop'))}">💪 Efforts</span><span style="color:#F04438;${anim(a('popIn', 9.0, .4, 'pop'))}">👥 Clients ?</span></div>`);

const col = (n, ttl, ic, t) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:20px;${anim(a('fadeUp', t, .45))}"><b style="width:100%;text-align:center;background:${P.a};color:#fff;font:800 44px Bricolage;padding:20px 0;border-radius:22px">${n}. ${ttl}</b><span style="font-size:110px">${ic}</span></div>`;
const s2 = scene(S[2], S[3], `
  <div style="position:absolute;top:320px;left:0;right:0">${kinetic('Chaque post a *un rôle.*', 10.1, P, { size: 100, step: .12 })}</div>
  <div style="position:absolute;top:620px;left:60px;right:60px;display:flex;gap:24px">${col(1, 'Attirer', '🧲', 12.75)}${col(2, 'Rassurer', '🤝', 13.45)}${col(3, 'Convertir', '🎯', 14.25)}</div>`);

const role = (ttl, txt, t) => `<div style="background:#fff;border-radius:28px;padding:30px 36px;box-shadow:0 14px 34px #12152B18;${anim(a('slideIn', t, .5, 'pop'))}"><b style="font:800 48px Bricolage;color:${P.deep}">${ttl}</b><p style="font:600 38px/1.25 Geist;margin-top:10px">${txt}</p></div>`;
const s3 = scene(S[3], S[4], `
  <div style="position:absolute;top:320px;left:80px;right:80px;display:flex;flex-direction:column;gap:30px">
    ${role('🧲 Attirer', 'Des contenus utiles qui répondent aux questions de ton client', 15.4)}
    ${role('🤝 Rassurer', 'Des preuves, des coulisses, des réalisations', 18.8)}
    ${role('🎯 Convertir', 'Une offre claire, au bon moment', 22.2)}</div>`);

const s4 = scene(S[4], S[5], `
  <div style="position:absolute;top:420px;left:80px;right:80px;background:#fff;border:4px solid #12152B;border-radius:36px;padding:50px 40px;box-shadow:12px 12px 0 ${P.a};text-align:center;${anim(a('popIn', 25.1, .5, 'pop'))}">
    <span class="mark">Avant de publier</span><p style="font:800 62px/1.12 Bricolage;letter-spacing:-.02em;margin-top:20px">À quoi sert ce post dans le parcours de mon client ?</p></div>`);
const s5 = ctaEnd(30.4, P, 'bâtir une stratégie de contenu qui a du *sens*', 4.1, 36.4);

export const html = () => page(P, `${s0}${s1}${s2}${s3}${s4}${s5}${caps}`);
