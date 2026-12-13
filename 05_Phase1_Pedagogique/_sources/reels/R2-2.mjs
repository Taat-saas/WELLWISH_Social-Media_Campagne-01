// R2-2 · « Pourquoi tes visiteurs partent sans te contacter » — Pilier 02 (orange)
import { PILIERS, ctaEnd, a, anim, scene, kinetic, captions, page, browser, ticker, RED, GREEN } from '../lib.mjs';
const P = PILIERS[2];
export const meta = { id: 'R2-2', voice: 'voice/R2-2.mp3', total: 36.4, cta: { t: 29.5, file: 'voice/cta/R2-2.mp3' }, music: '../mus/web.mp3', musicOff: 45, cover: 3.6,
  sfx: [['whoosh', .05, .5], ['tick', .5, .4], ['tick', 1.2, .4], ['impact', 1.6, .45], ['whoosh', 4.55, .45], ['clicks', 6.2, .5], ['notif', 7.4, .5], ['notif', 9.9, .5], ['notif', 11.5, .5], ['whoosh', 13.6, .5], ['sigh', 14.3, .5], ['whoosh', 16.45, .45], ['success', 18.0, .45], ['success', 20.4, .45], ['success', 22.6, .45], ['whoosh', 25.45, .45], ['whoosh', 29.3, .45], ['button', 30.9, .5], ['notif', 33.4, .55]] };
const S = [0, 4.6, 13.5, 16.5, 25.5, 29.3];

const caps = captions([
  ['Suivons un visiteur.', 4.84, 5.95], ['Il cherche ton numéro…', 6.12, 7.3], ['… il est caché en bas de page.', 7.38, 8.8],
  ['Il veut un délai… <span>rien</span>.', 8.9, 10.4], ['Il hésite…', 10.49, 11.35], ['et aucun avis client pour le rassurer.', 11.41, 13.4],
  ['Chaque frein, c\'est un visiteur', 13.69, 14.9], ['qui part <span>chez un concurrent</span>.', 14.9, 16.45],
  ['Trois corrections simples :', 16.68, 17.8], ['un bouton de contact visible sur chaque écran,', 17.93, 20.2],
  ['les réponses aux questions qu\'on te pose au téléphone,', 20.28, 22.45], ['et des <span>preuves</span> : avis, réalisations, garanties.', 22.53, 25.4],
  ['Un site qui convertit, c\'est un site', 25.62, 27.1], ['qui enlève les doutes, <span>un par un</span>.', 27.1, 29.1],
]);

const counter = (lbl, vals, x, col) => `<div style="position:absolute;left:${x}px;top:360px;width:400px;height:300px;background:#fff;border-radius:30px;box-shadow:0 16px 40px #12152B18;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;${anim(a('popIn', .15, .45, 'pop'))}">
  <span class="mark">${lbl}</span><b style="font:800 130px Bricolage;letter-spacing:-.04em;color:${col}">${ticker(vals)}</b></div>`;
const s0 = scene(S[0], S[1], `
  ${counter('Visites', [['120', .2], ['480', .5], ['1 250', .8], ['2 400', 1.1]], 90, '#12152B')}${counter('Messages', [['0', .2]], 590, RED)}
  <div style="position:absolute;top:340px;left:0;right:0;text-align:center"><span class="stamp" style="opacity:1">exemple</span></div>
  <div style="position:absolute;top:760px;left:0;right:0">${kinetic('Des visites… mais *aucun* message ?', 1.5, P, { size: 100, step: .1 })}</div>`);

const obstacle = (txt, t, y) => `<div style="position:absolute;left:40px;right:40px;top:${y}px;display:flex;align-items:center;gap:18px;background:#FFF4F2;border:3px dashed ${RED};border-radius:20px;padding:20px 24px;font:700 38px Geist;${anim(a('popIn', t, .4, 'pop'))}"><b style="width:56px;height:56px;border-radius:50%;background:${RED};color:#fff;display:grid;place-items:center;flex:none">✕</b>${txt}</div>`;
const cursor = `<svg width="70" height="70" viewBox="0 0 24 24" style="position:absolute;left:600px;top:160px;z-index:9;${anim(a('fadeIn', 5.0, .2), 'cur 8s ease-in-out 5.2s both')}"><path d="M4 2l16 9-7 2-3 7z" fill="#12152B" stroke="#fff" stroke-width="1.5"/></svg>`;
const s1 = scene(S[1], S[2], `
  ${browser(4.7, P, `<div style="height:190px;border-radius:18px;background:#F0F1F6"></div><div style="display:flex;gap:16px;margin-top:24px">${[1, 2].map(() => '<div style="flex:1;height:120px;border-radius:16px;background:#F4F5F9"></div>').join('')}</div>
    ${obstacle('Numéro caché en bas de page', 7.4, 380)}${obstacle('Aucun délai, aucune info', 9.9, 520)}${obstacle('Aucun avis client', 11.5, 660)}`, { y: 300, h: 1000 })}${cursor}
  <style>@keyframes cur{0%{transform:translate(0,0)}25%{transform:translate(-160px,520px)}50%{transform:translate(-80px,650px)}75%{transform:translate(-200px,780px)}100%{transform:translate(220px,820px)}}</style>`);

const s2 = scene(S[2], S[3], `
  <div style="position:absolute;top:420px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:60px">
    <div style="font:800 64px Bricolage;padding:30px 40px;background:#fff;border-radius:26px;box-shadow:0 14px 34px #12152B18;${anim(a('popIn', 13.7, .4, 'pop'))}">Ton site</div>
    <div style="font:800 90px Bricolage;color:${P.a};${anim(a('fadeRight', 14.2, .5))}">→</div>
    <div style="font:800 64px Bricolage;padding:30px 40px;background:#12152B;color:#fff;border-radius:26px;${anim(a('popIn', 14.9, .4, 'pop'))}">Un concurrent</div></div>
  <div style="position:absolute;top:760px;left:0;right:0">${kinetic('Chaque frein = un visiteur *perdu.*', 13.8, P, { size: 92, step: .1 })}</div>`);

const fix = (n, txt, t) => `<div style="display:flex;align-items:center;gap:26px;background:#fff;border-radius:26px;padding:28px 32px;box-shadow:0 14px 34px #12152B18;font:700 44px/1.15 Geist;${anim(a('slideIn', t, .5, 'pop'))}"><b style="width:84px;height:84px;border-radius:24px;background:${P.a};color:#fff;display:grid;place-items:center;font:800 46px Bricolage;flex:none">${n}</b><span>${txt}</span><b style="margin-left:auto;color:${GREEN};font-size:54px;${anim(a('popIn', t + .5, .3, 'pop'))}">✓</b></div>`;
const s3 = scene(S[3], S[4], `
  <div style="position:absolute;top:310px;left:0;right:0">${kinetic('*3* corrections simples', 16.7, P, { size: 96, step: .1 })}</div>
  <div style="position:absolute;top:540px;left:80px;right:80px;display:flex;flex-direction:column;gap:30px">
    ${fix(1, 'Un bouton de contact visible partout', 17.95)}${fix(2, 'Les réponses aux questions fréquentes', 20.3)}${fix(3, 'Des preuves : avis, réalisations, garanties', 22.55)}</div>`);

const s4 = scene(S[4], S[5], `
  <div style="position:absolute;top:420px;left:0;right:0">${kinetic('Un site qui convertit enlève les *doutes.*', 25.7, P, { size: 96, step: .1 })}</div>`);
const s5 = ctaEnd(29.5, P, 'construire un site pensé pour la *prise de contact*', 4.25, 35.3);

export const html = () => page(P, `${s0}${s1}${s2}${s3}${s4}${s5}${caps}`);
