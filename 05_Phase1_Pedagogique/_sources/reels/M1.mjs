// M1 · Motion Post « Une donnée, une saisie » — Pilier 01 (sans voix)
import { PILIERS, ctaEnd, a, anim, scene, kinetic, page, typed, dataFlow } from '../lib.mjs';
const P = PILIERS[1];
export const meta = { id: 'M1', voice: 'voice/silence.mp3', total: 13, music: '../mus/app.mp3', musicOff: 70, cover: 6.2,
  sfx: [['typing', .6, .35], ['whoosh', 2.6, .45], ['success', 3.4, .4], ['impact', 4.8, .4], ['whoosh', 7.4, .45], ['button', 8.9, .5], ['notif', 9.3, .5]] };
const outs = [['Devis', 140, 1050], ['Facture', 400, 1160], ['CRM', 680, 1160], ['Planning', 940, 1050]];
const s0 = scene(0, 7.5, `
  <div style="position:absolute;left:240px;top:420px;width:600px;text-align:center;background:#fff;border-radius:28px;padding:30px;font:700 48px Geist;box-shadow:0 18px 40px #12152B1f;${anim(a('popIn', .2, .45, 'pop'))}">${typed('Martin & Fils', .6, 12)}</div>
  ${dataFlow(2.6, P, outs.map(([, x, y]) => `M540 560 C 540 760, ${x} 760, ${x} ${y - 40}`), { n: 2, dur: 1.2, h: 1400 })}
  ${outs.map(([l, x, y], i) => `<div style="position:absolute;left:${x - 115}px;top:${y - 30}px;width:230px;text-align:center;background:${P.soft};color:${P.deep};border-radius:18px;padding:16px 0;font:700 36px Geist;${anim(a('popIn', 3.2 + i * .15, .4, 'pop'))}">${l} ✓</div>`).join('')}
  <div style="position:absolute;top:1320px;left:0;right:0">${kinetic('Une donnée. *Une saisie.* Partout.', 4.6, P, { size: 92, step: .12 })}</div>`);
const s1 = ctaEnd(7.6, P, 'connecter tes outils et *automatiser* tes saisies', 1.3, 12.5);
export const html = () => page(P, `${s0}${s1}`);
