// V2-S02-M2 · WELL TIPS · Motion Post · Publie quand ta cible est connectée
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, RED } from '../lib.mjs';
import { card, notif, label, tagIllus, kinAt } from './_w2.mjs';
const S = SERIES.TIPS, W = words('V2-S02-M2'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end, OUT = T('Ouvre') - .15;
export const meta = { id: 'V2-S02-M2', voice: 'voice/V2-S02-M2.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/media.mp3', musicOff: 20, cover: 2.4,
  sfx: [['whoosh', .05, .45], ['sigh', T('rien'), .45], ['whoosh', OUT, .45], ['tick', T('statistiques'), .4], ['success', T('connectée'), .5], ['button', T('Publie'), .45], ['button', T('garde'), .45],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Regarde'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 4.4, until: CT }));
const H = [18, 26, 34, 30, 44, 58, 52, 40, 62, 96, 88, 54];
const bars = `<div style="position:absolute;left:130px;right:130px;top:560px;height:440px;border-radius:30px;background:#fff;box-shadow:0 20px 50px #12152B1f;padding:40px 40px 70px;display:flex;align-items:flex-end;gap:16px;${anim(a('popIn', T('Ouvre'), .4, 'pop'))}">
  ${H.map((h, i) => `<i style="flex:1;height:${h * 3}px;border-radius:10px 10px 4px 4px;background:${h > 80 ? S.a : '#E3E6EE'};${anim(a('growUp', T('statistiques') + i * .05, .4))}"></i>`).join('')}
  <span style="position:absolute;left:40px;right:40px;bottom:22px;display:flex;justify-content:space-between;font:500 22px GeistMono;color:#585C78"><b>matin</b><b>midi</b><b>soir</b></span></div>`;
const s0 = scene(0, CT - .25, `${kinAt(kinetic('Publie quand ta cible est *connectée*', .1, S, { size: 84, step: .09 }), 320)}
  <div style="${anim(a('scOut', OUT, .3, 'in', 'forwards'))}">${card(S, '🌙 Le meilleur post… publié quand personne ne regarde', '', T('publié'), 110, 620, { w: 860, ko: true })}</div>
  <div style="position:absolute;inset:0;${anim(a('fadeIn', OUT + .1, .3))}">${bars}<div style="position:absolute;top:1010px;left:0;right:0;text-align:center">${tagIllus()}</div>
  ${notif('⏰', 'Publie à ces heures-là', T('Publie'), 1070, { bg: S.a })}${notif('🔁', 'Garde le même rythme', T('garde'), 1190, { bg: S.a })}</div>`);
const s1 = ctaV2(CT, S, 'bâtir ta stratégie de *contenu*', ['📊', 'Regarde tes statistiques aujourd\'hui'], T('Regarde') - CT, END);
export const html = () => pageV2('TIPS', 'Marketing & contenu', `${s0}${s1}${caps}`, '@keyframes growUp{from{transform:scaleY(0);transform-origin:bottom}to{transform:scaleY(1);transform-origin:bottom}}');
