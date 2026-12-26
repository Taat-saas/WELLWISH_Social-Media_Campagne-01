// V2-S02-M3 · WELL TIPS · Motion Post · Demande un avis juste après la prestation
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, RED } from '../lib.mjs';
import { card, notif, kinAt } from './_w2.mjs';
const S = SERIES.TIPS, W = words('V2-S02-M3'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S02-M3', voice: 'voice/V2-S02-M3.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/web.mp3', musicOff: 160, cover: 2.4,
  sfx: [['whoosh', .05, .45], ['success', T('Juste'), .45], ['tick', T('satisfait'), .4], ['sigh', T('oublié'), .45], ['notif', T('Envoie-lui'), .45], ['button', T('réponds'), .45],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Demande'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 2, until: CT }));
const s0 = scene(0, CT - .25, `${kinAt(kinetic('Demande ton avis *aussitôt*', .1, S, { size: 90, step: .1 }), 320)}
  ${notif('✓', 'Prestation terminée', T('Juste'), 580, { bg: S.a })}${notif('😊', 'Ton client est satisfait', T('satisfait'), 700, { bg: S.a })}
  ${card(S, '📅 Une semaine plus tard : il a oublié', '', T('Une semaine'), 110, 830, { w: 860, ko: true })}
  ${notif('🔗', 'Lien direct vers ta fiche Google', T('Envoie-lui'), 1000)}${notif('💬', 'Une réponse à chaque avis', T('réponds'), 1120)}`);
const s1 = ctaV2(CT, S, 'soigner ta *visibilité*', ['⭐', 'Demande ton prochain avis aujourd\'hui'], T('Demande') - CT, END);
export const html = () => pageV2('TIPS', 'SEO & visibilité', `${s0}${s1}${caps}`);
