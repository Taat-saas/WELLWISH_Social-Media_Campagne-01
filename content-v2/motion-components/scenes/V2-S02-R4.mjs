// V2-S02-R4 · WELL PROBLEM · Transport · les bons de livraison papier qui se perdent
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, RED, GREEN } from '../lib.mjs';
import { title, card, notif, centerIcon, label, tagIllus, red, kinAt } from './_w2.mjs';
const S = SERIES.PROBLEM, W = words('V2-S02-R4'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S02-R4', voice: 'voice/V2-S02-R4.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/app.mp3', musicOff: 80, cover: 2.6,
  sfx: [['whoosh', .05, .45], ['tick', T('taché'), .4], ['tick', T('manque'), .4], ['tick', T('signé'), .4], ['phone_buzz', T('appelle'), .45], ['sigh', T('chauffeur'), .4],
    ['impact', T('Le mécanisme'), .45], ['whoosh', T('La méthode') - .15, .45], ['notif', T('fait signer'), .45], ['notif', T('ajoute'), .45], ['notif', T('arrive'), .45], ['notif', T('prévenu'), .45], ['success', T('facturation'), .5],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Écris-nous'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 1.8, until: CT, hl: ['elle voyage avec le camion.'] }));
const s0 = scene(0, T('Le mécanisme') - .2, `${title('Les bons de livraison <span style="color:' + S.a + '">papier</span>', .1, 330, 84)}${centerIcon('🧾', T('pile'), 525, 140)}
  ${card(S, '☕ Un bon taché', '', T('taché'), 110, 680, { w: 860, ko: true })}${card(S, '❓ Un bon qui manque', '', T('manque'), 110, 800, { w: 860, ko: true })}${card(S, '✍️ Un bon pas signé', '', T('signé'), 110, 920, { w: 860, ko: true })}
  ${notif('📞', '« Ma livraison est bien arrivée ? »', T('appelle'), 1060, { bg: RED, l: 110, r: 110 })}
  ${label('Retrouver le bon… ou rappeler le chauffeur', T('Pour répondre'), 1200, '#12152B', 40)}`);
const s1 = scene(T('Le mécanisme') - .2, T('La méthode') - .2, `${kinAt(kinetic('La preuve voyage avec le *camion*', T('Le mécanisme'), S, { size: 90, step: .1 }), 420)}${centerIcon('🚚', T('voyage'), 820, 240)}`);
const s2 = scene(T('La méthode') - .2, CT - .25, `${kinAt(kinetic('Le bon de livraison *numérique*', T('La méthode'), S, { size: 86, step: .1 }), 320)}
  <div style="position:absolute;top:500px;left:0;right:0;text-align:center">${tagIllus()}</div>
  ${notif('✍️', 'Signature sur le téléphone', T('fait signer'), 570, { bg: S.a, l: 120, r: 120 })}${notif('📷', 'Photo ajoutée', T('ajoute'), 690, { bg: S.a, l: 120, r: 120 })}
  ${notif('📥', 'Bon reçu au bureau, tout de suite', T('arrive'), 810, { bg: S.a, l: 120, r: 120 })}${notif('🔔', 'Client prévenu automatiquement', T('prévenu'), 930, { bg: S.a, l: 120, r: 120 })}
  ${notif('✓', 'Facturation qui part plus vite', T('facturation'), 1050, { l: 120, r: 120 })}`);
const s3 = ctaV2(CT, S, 'numériser tes *bons de livraison*', ['💬', 'Écris-nous « LIVRAISON » en message'], T('Écris-nous') - CT, END);
export const html = () => pageV2('PROBLEM', 'Transport · WebApps & automatisation', `${s0}${s1}${s2}${s3}${caps}`);
