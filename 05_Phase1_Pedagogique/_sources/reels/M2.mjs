// M2 · Motion Post « Le test des 5 secondes » — Pilier 02 (sans voix)
import { PILIERS, ctaEnd, a, anim, scene, kinetic, page, ticker, browser } from '../lib.mjs';
const P = PILIERS[2];
export const meta = { id: 'M2', voice: 'voice/silence.mp3', total: 13.5, music: '../mus/web.mp3', musicOff: 70, cover: 6.8,
  sfx: [['tick', .5, .4], ['tick', 1.5, .4], ['tick', 2.5, .4], ['tick', 3.5, .4], ['tick', 4.5, .4], ['button', 5.3, .5], ['button', 5.9, .5], ['button', 6.5, .5], ['whoosh', 7.9, .45], ['button', 9.4, .5], ['notif', 9.8, .5]] };
const q = (txt, t, i) => `<div style="display:flex;align-items:center;gap:26px;font:700 56px Geist;${anim(a('fadeRight', t, .4))}"><b style="width:96px;height:96px;border-radius:26px;background:${P.a};color:#fff;display:grid;place-items:center;font:800 54px Bricolage;flex:none">${i}</b>${txt}</div>`;
const s0 = scene(0, 8.0, `
  <div style="position:absolute;top:300px;left:0;right:0">${kinetic('Le test des *5 secondes*', .1, P, { size: 100, step: .12 })}</div>
  <div style="position:absolute;left:390px;top:520px;width:300px;height:300px;border-radius:50%;background:#fff;box-shadow:0 18px 44px #12152B22;display:grid;place-items:center;${anim(a('popIn', .4, .45, 'pop'))}">
    <svg width="300" height="300" viewBox="0 0 100 100" style="position:absolute;transform:rotate(-90deg)"><circle cx="50" cy="50" r="42" fill="none" stroke="${P.soft}" stroke-width="8"/><circle cx="50" cy="50" r="42" fill="none" stroke="${P.a}" stroke-width="8" pathLength="1" style="stroke-dasharray:1;${anim(a('draw', .5, 4.8, 'lin'))}"/></svg>
    <b style="font:800 140px Bricolage;position:relative">${ticker([['5', .5], ['4', 1.5], ['3', 2.5], ['2', 3.5], ['1', 4.5]])}</b></div>
  <div style="position:absolute;top:920px;left:140px;right:80px;display:flex;flex-direction:column;gap:36px">${q('Ce que tu fais ?', 5.3, 1)}${q('Pour qui ?', 5.9, 2)}${q('Et ensuite ?', 6.5, 3)}</div>`);
const s1 = ctaEnd(8.1, P, 'créer un site clair, qui donne *envie* de te contacter', 1.3, 13);
export const html = () => page(P, `${s0}${s1}`);
