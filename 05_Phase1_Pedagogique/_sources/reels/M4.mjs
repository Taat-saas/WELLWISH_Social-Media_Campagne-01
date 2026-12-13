// M4 · Motion Post « À quoi sert ce post ? » — Pilier 04 (sans voix)
import { PILIERS, ctaEnd, a, anim, scene, kinetic, page, post } from '../lib.mjs';
const P = PILIERS[4];
export const meta = { id: 'M4', voice: 'voice/silence.mp3', total: 13.5, music: '../mus/media.mp3', musicOff: 80, cover: 6.8,
  sfx: [['whoosh', .1, .45], ['button', 1.8, .5], ['whoosh', 2.6, .45], ['whoosh', 3.6, .45], ['whoosh', 4.6, .45], ['success', 5.4, .45], ['whoosh', 7.9, .45], ['button', 9.4, .5], ['notif', 9.8, .5]] };
const cols = [['Attirer', '🧲', 90], ['Rassurer', '🤝', 400], ['Convertir', '🎯', 710]];
const flying = [['Un conseil', '💡', 0, 2.6], ['Une réalisation', '📸', 1, 3.6], ['Une offre', '🏷️', 2, 4.6]];
const s0 = scene(0, 8.0, `
  <div style="position:absolute;top:290px;left:0;right:0">${kinetic('À quoi sert *ce post* ?', .1, P, { size: 104, step: .12 })}</div>
  ${cols.map(([l, ic, x], i) => `<div style="position:absolute;left:${x}px;top:620px;width:280px;height:620px;border:4px dashed ${P.a};border-radius:30px;display:flex;flex-direction:column;align-items:center;padding-top:24px;gap:12px;${anim(a('fadeUp', 1.8 + i * .15, .4))}"><b style="font:800 42px Bricolage;color:${P.deep}">${l}</b><span style="font-size:60px">${ic}</span></div>`).join('')}
  ${flying.map(([l, ic, c, t]) => `<div style="position:absolute;left:${cols[c][2] + 5}px;top:900px;${anim(`flyIn${c} .9s cubic-bezier(.34,1.3,.64,1) ${t}s both`)}">${post(l, t, P, { icon: ic, bg: '#fff' })}</div>`).join('')}
  <div style="position:absolute;top:1330px;left:0;right:0;text-align:center;font:800 60px Bricolage;${anim(a('popIn', 5.4, .45, 'pop'))}">1 post = <span style="color:${P.a}">1 rôle</span></div>
  <style>${[0, 1, 2].map(c => `@keyframes flyIn${c}{from{transform:translate(${400 - cols[c][2]}px,-420px) rotate(${(c - 1) * 18}deg) scale(.6)}to{transform:none}}`).join('')}</style>`);
const s1 = ctaEnd(8.1, P, 'bâtir une stratégie de contenu qui a du *sens*', 1.3, 13);
export const html = () => page(P, `${s0}${s1}`);
