// R4-2 · « Audience ou clientèle : la confusion qui coûte cher » — Pilier 04 (violet)
import { PILIERS, ctaEnd, a, anim, scene, kinetic, captions, page, ticker, stamp, checklist } from '../lib.mjs';
const P = PILIERS[4];
export const meta = { id: 'R4-2', voice: 'voice/R4-2.mp3', total: 33.7, cta: { t: 27.1, file: 'voice/cta/R4-2.mp3' }, music: '../mus/media.mp3', musicOff: 60, cover: 3.2,
  sfx: [['whoosh', .05, .5], ['tick', .4, .4], ['tick', .8, .4], ['tick', 1.2, .4], ['impact', 1.7, .45], ['whoosh', 4.1, .45], ['button', 4.4, .5], ['button', 6.8, .5], ['whoosh', 10.3, .45], ['sigh', 14.8, .45], ['whoosh', 15.8, .45], ['success', 16.8, .45], ['tick', 18.5, .5], ['tick', 19.3, .5], ['tick', 20.1, .5], ['whoosh', 22.9, .45], ['impact', 23.2, .4], ['whoosh', 26.9, .45], ['button', 28.5, .5], ['notif', 31.0, .55]] };
const S = [0, 4.1, 10.3, 15.8, 22.9, 26.9];

const caps = captions([
  ['Une audience, ce sont des gens qui <span>te regardent</span>.', 4.27, 6.55], ['Une clientèle, ce sont des gens qui <span>t\'achètent</span>.', 6.65, 8.95],
  ['Ce n\'est pas la même chose.', 9.07, 10.2], ['Si tes contenus amusent', 10.51, 11.8], ['mais ne parlent jamais de leurs problèmes,', 11.8, 13.4],
  ['tu attires du public… <span>pas des acheteurs</span>.', 13.48, 15.6], ['La méthode : définis ton <span>client idéal</span>.', 15.96, 18.35],
  ['Son métier, ses blocages, ses questions.', 18.41, 20.7], ['Puis crée des contenus qui y répondent.', 20.79, 22.75],
  ['Mieux vaut 500 abonnés qui ont ton problème,', 23.07, 25.4], ['que 10 000 qui passent.', 25.44, 26.7],
]);

const box = (lbl, vals, x, col) => `<div style="position:absolute;left:${x}px;top:360px;width:400px;height:280px;background:#fff;border-radius:30px;box-shadow:0 16px 40px #12152B18;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;${anim(a('popIn', .1, .45, 'pop'))}"><span class="mark">${lbl}</span><b style="font:800 120px Bricolage;letter-spacing:-.04em;color:${col}">${ticker(vals)}</b></div>`;
const s0 = scene(S[0], S[1], `
  ${box('Abonnés', [['850', .2], ['3 200', .5], ['7 900', .8], ['12 400', 1.1]], 90, '#12152B')}${box('Clients', [['0', .2]], 590, '#F04438')}
  <div style="position:absolute;top:670px;left:0;right:0;text-align:center">${stamp('Exemple', .3)}</div>
  <div style="position:absolute;top:800px;left:0;right:0">${kinetic('Des milliers d\'abonnés… et *zéro* client ?', 1.6, P, { size: 92, step: .09 })}</div>`);

const dots = (n, t, hi = -1) => `<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:18px;width:760px;margin:0 auto">${Array.from({ length: n }, (_, i) =>
  `<span style="width:72px;height:72px;border-radius:50%;background:${i === hi ? P.a : '#D5D8E4'};${anim(a('popIn', t + i * .02, .3, 'pop'))}${i === hi ? 'box-shadow:0 0 0 10px ' + P.soft + ';' : ''}"></span>`).join('')}</div>`;
const s1 = scene(S[1], S[2], `
  <div style="position:absolute;top:320px;left:90px;right:90px;display:flex;flex-direction:column;gap:34px">
    <div style="background:#fff;border-radius:28px;padding:34px;box-shadow:0 14px 34px #12152B18;${anim(a('slideIn', 4.3, .5, 'pop'))}"><b style="font:800 56px Bricolage">👀 Audience</b><p style="font:600 40px Geist;margin-top:10px">Des gens qui te regardent</p></div>
    <div style="background:${P.a};color:#fff;border-radius:28px;padding:34px;${anim(a('slideIn', 6.7, .5, 'pop'))}"><b style="font:800 56px Bricolage">🛒 Clientèle</b><p style="font:600 40px Geist;margin-top:10px">Des gens qui t'achètent</p></div>
    <div style="text-align:center;font:800 70px Bricolage;${anim(a('popIn', 9.1, .4, 'pop'))}">≠</div></div>`);

const s2 = scene(S[2], S[3], `
  <div style="position:absolute;top:340px;left:0;right:0">${dots(40, 10.5)}</div>
  <div style="position:absolute;top:900px;left:0;right:0">${kinetic('Du public… pas des *acheteurs.*', 13.5, P, { size: 92, step: .1 })}</div>`);

const s3 = scene(S[3], S[4], `
  <div style="position:absolute;top:320px;left:0;right:0;text-align:center;font:800 64px Bricolage;${anim(a('popIn', 16.0, .4, 'pop'))}">🎯 Ton client idéal</div>
  <div style="position:absolute;top:470px;left:120px;right:120px;background:#fff;border-radius:30px;padding:40px;box-shadow:0 18px 44px #12152B1c;${anim(a('zoomIn', 16.8, .5, 'pop'))}">
    <span class="mark" style="color:${P.deep}">Fiche persona</span><div style="margin-top:26px">${checklist(['Son métier', 'Ses blocages', 'Ses questions'], 18.4, P, .8)}</div></div>
  <div style="position:absolute;top:1050px;left:0;right:0;text-align:center;font:700 46px Geist;${anim(a('fadeUp', 21.2, .4))}">→ des contenus qui y répondent</div>`);

const s4 = scene(S[4], S[5], `
  <div style="position:absolute;top:340px;left:90px;right:90px;display:flex;gap:30px">
    <div style="flex:1;background:${P.a};color:#fff;border-radius:30px;padding:40px 20px;text-align:center;${anim(a('popIn', 23.1, .45, 'pop'))}"><b style="font:800 110px Bricolage">500</b><p style="font:700 38px Geist;margin-top:10px">qui ont ton problème</p></div>
    <div style="flex:1;background:#fff;border-radius:30px;padding:40px 20px;text-align:center;box-shadow:0 14px 34px #12152B18;${anim(a('popIn', 25.4, .45, 'pop'))}"><b style="font:800 110px Bricolage;color:#8A8FA8">10 000</b><p style="font:700 38px Geist;margin-top:10px;color:#8A8FA8">qui passent</p></div></div>
  <div style="position:absolute;top:780px;left:0;right:0;text-align:center;font:800 120px Bricolage;color:${P.a};${anim(a('popIn', 25.9, .4, 'pop'))}">&gt;</div>`);
const s5 = ctaEnd(27.1, P, 'créer des contenus qui parlent à tes *futurs clients*', 3.9, 32.6);

export const html = () => page(P, `${s0}${s1}${s2}${s3}${s4}${s5}${caps}`);
