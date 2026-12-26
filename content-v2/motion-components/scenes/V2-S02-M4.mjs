// V2-S02-M4 · WELL TIPS · Motion Post · Une photo produit = un usage
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2 } from '../lib.mjs';
import { notif, label, kinAt } from './_w2.mjs';
const S = SERIES.TIPS, W = words('V2-S02-M4'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S02-M4', voice: 'voice/V2-S02-M4.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/ecom.mp3', musicOff: 20, cover: 2.4,
  sfx: [['whoosh', .05, .45], ['button', T('À quoi'), .45], ['button', T('Quelle'), .45], ['button', T('Comment'), .45], ['impact', T('Une photo'), .45], ['success', T('photos'), .45],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Revois'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 3.5, until: CT }));
const tile = (ic, txt, t, x) => `<div style="position:absolute;left:${x}px;top:560px;width:270px;height:330px;border-radius:30px;background:#fff;box-shadow:0 18px 44px #12152B22;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center;padding:0 18px;${anim(a('popIn', t, .4, 'pop'))}"><span style="font-size:110px">${ic}</span><b style="font:800 34px/1.15 Bricolage;color:#12152B">${txt}</b></div>`;
const s0 = scene(0, CT - .25, `${kinAt(kinetic('1 photo = 1 *usage*', .1, S, { size: 92, step: .1 }), 320)}
  ${tile('👀', 'À quoi ça ressemble ?', T('À quoi'), 85)}${tile('📏', 'Quelle taille ?', T('Quelle'), 405)}${tile('🖐️', 'Comment on l\'utilise ?', T('Comment'), 725)}
  ${label('Ton client ne peut pas toucher : <b style="color:#12152B">tes photos le font pour lui</b>', T('Ton client'), 980, '#585C78', 44)}`);
const s1 = ctaV2(CT, S, 'développer ta *boutique* en ligne', ['🛍️', 'Revois ta fiche la plus vendue'], T('Revois') - CT, END);
export const html = () => pageV2('TIPS', 'E-commerce & marques', `${s0}${s1}${caps}`);
