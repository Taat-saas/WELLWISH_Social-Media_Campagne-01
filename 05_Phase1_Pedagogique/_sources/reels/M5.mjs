// M5 · Motion Post « Le CA flatte, la marge décide » — Pilier 05 (sans voix) — simulation
import { PILIERS, ctaEnd, a, anim, scene, kinetic, page, ticker, stamp } from '../lib.mjs';
const P = PILIERS[5];
export const meta = { id: 'M5', voice: 'voice/silence.mp3', total: 13.5, music: '../mus/ecom.mp3', musicOff: 80, cover: 6.6,
  sfx: [['cash', .4, .45], ['clicks', 1.8, .5], ['clicks', 2.4, .5], ['clicks', 3.0, .5], ['clicks', 3.6, .5], ['clicks', 4.2, .5], ['impact', 4.8, .5], ['whoosh', 7.9, .45], ['button', 9.4, .5], ['notif', 9.8, .5]] };
const s0 = scene(0, 8.0, `
  <div style="position:absolute;top:290px;left:0;right:0;text-align:center">${stamp('Simulation', .2)}</div>
  <div style="position:absolute;top:380px;left:0;right:0;text-align:center;font:600 46px Geist;color:#585C78;${anim(a('fadeUp', .3, .4))}">Vendu</div>
  <div style="position:absolute;top:460px;left:0;right:0;display:flex;justify-content:center">
    <div style="background:${P.a};border-radius:44px;padding:30px 70px;font:800 230px Bricolage;letter-spacing:-.05em;color:#12152B;${anim(a('popIn', .4, .5, 'pop'), 'squeeze 3s ease-in-out 1.8s both')}">${ticker([['30 €', .4], ['20 €', 1.8], ['15,50 €', 2.4], ['9,50 €', 3.0], ['4,50 €', 3.6], ['2,50 €', 4.2]])}</div></div>
  <div style="position:absolute;top:800px;left:90px;right:90px;display:flex;flex-wrap:wrap;justify-content:center;gap:16px">
    ${[['Achat', 1.8], ['Commission', 2.4], ['Livraison', 3.0], ['Pub', 3.6], ['Retours', 4.2]].map(([l, t]) => `<span style="background:#12152B;color:#fff;font:700 38px Geist;padding:14px 26px;border-radius:999px;${anim(a('popIn', t, .35, 'pop'))}">− ${l}</span>`).join('')}</div>
  <div style="position:absolute;top:1100px;left:0;right:0">${kinetic('Le CA *flatte.* La marge *décide.*', 4.8, P, { size: 96, step: .12 })}</div>
  <style>@keyframes squeeze{to{transform:scale(.82)}}</style>`);
const s1 = ctaEnd(8.1, P, 'développer ta boutique en ligne, en gardant l\'œil sur tes *marges*', 1.3, 13);
export const html = () => page(P, `${s0}${s1}`);
