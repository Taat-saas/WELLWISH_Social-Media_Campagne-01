// V2-S02-R6 · WELL INSIGHT · Le coût caché des copier-coller
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, RED, GREEN } from '../lib.mjs';
import { title, card, notif, centerIcon, label, tagIllus, red, kinAt } from './_w2.mjs';
const S = SERIES.INSIGHT, W = words('V2-S02-R6'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S02-R6', voice: 'voice/V2-S02-R6.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/app.mp3', musicOff: 120, cover: 2.6,
  sfx: [['clicks', T('Copier'), .4], ['clicks', T('coller'), .4], ['clicks', T('facture'), .4], ['clicks', T('compta'), .4], ['whoosh', T('Chaque copier-coller') - .15, .45], ['impact', T('additionne'), .45],
    ['whoosh', T('Fais le calcul') - .15, .45], ['tick', T('le temps'), .4], ['tick', T('multiplié'), .4], ['tick', T('multiplié', 2), .4], ['sigh', T('erreur'), .45], ['whoosh', T('La règle') - .15, .45], ['success', T('circuler'), .5],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Fais ton calcul'), .55]] };
const caps = captions(autoCaps(W, { until: CT, hl: ["jusqu'à ce qu'on les additionne."] }));
const hop = (ic, txt, t, y) => card(S, `${ic} ${txt}`, '', t, 220, y, { w: 640 });
const arr = (t, y) => `<div style="position:absolute;top:${y}px;left:0;right:0;text-align:center;font:800 46px Bricolage;color:${S.a};${anim(a('fadeIn', t, .3))}">↓ copier-coller</div>`;
const s0 = scene(0, T('Chaque copier-coller') - .2, `${title('Le coût caché des <span style="color:' + S.a + '">copier-coller</span>', .05, 300, 80)}
  ${hop('📋', 'Tableau', T('tableau'), 520)}${arr(T('coller'), 640)}${hop('📄', 'Devis', T('devis'), 710)}${arr(T('Puis'), 830)}${hop('🧾', 'Facture', T('facture'), 900)}${arr(T('Puis', 2), 1020)}${hop('📒', 'Logiciel de compta', T('compta'), 1090)}`);
const s1 = scene(T('Chaque copier-coller') - .2, T('Fais le calcul') - .2, `${kinAt(kinetic('Quelques secondes… *jusqu\'à* ce qu\'on les additionne', T('Chaque copier-coller'), S, { size: 84, step: .09 }), 420)}${centerIcon('⏳', T('additionne'), 880, 220)}`);
const f = (txt, t, y, b) => `<div style="position:absolute;left:120px;right:120px;top:${y}px;text-align:center;font:800 ${b ? 58 : 50}px/1.15 Bricolage;color:${b ? S.a : '#12152B'};${anim(a('popIn', t, .4, 'pop'))}">${txt}</div>`;
const s2 = scene(T('Fais le calcul') - .2, T('Et ce n\'est') - .2, `${kinAt(kinetic('Fais *ton* calcul', T('Fais le calcul'), S, { size: 96, step: .12 }), 320)}
  <div style="position:absolute;left:100px;right:100px;top:500px;height:600px;border-radius:34px;background:#fff;box-shadow:0 20px 50px #12152B1f"></div>
  ${f('⏱ Temps d\'une ressaisie', T('le temps'), 560)}${f('× ressaisies par dossier', T('multiplié'), 700)}${f('× dossiers par semaine', T('multiplié', 2), 840)}${f('= ton temps perdu', T('semaine'), 980, true)}`);
const s3 = scene(T('Et ce n\'est') - .2, T('La règle') - .2, `${kinAt(kinetic('Chaque ressaisie = un *risque* d\'erreur', T('Et ce n\'est'), S, { size: 86, step: .09 }), 380)}
  ${card(S, '🔢 Un chiffre inversé', '', T('chiffre'), 110, 760, { w: 860, ko: true })}${card(S, '📮 Une adresse mal recopiée', '', T('adresse'), 110, 900, { w: 860, ko: true })}`);
const s4 = scene(T('La règle') - .2, CT - .25, `${kinAt(kinetic('Une info, une seule *saisie*', T('La règle'), S, { size: 92, step: .1 }), 380)}${centerIcon('🔁', T('circuler'), 700, 220)}
  ${label('puis elle circule toute seule entre tes outils', T('circuler'), 980, '#12152B', 46)}`);
const s5 = ctaV2(CT, S, 'connecter tes *outils*', ['💬', 'Dis-nous ton résultat en commentaire'], T('Fais ton calcul') - CT, END);
export const html = () => pageV2('INSIGHT', 'WebApps, IA & automatisation', `${s0}${s1}${s2}${s3}${s4}${s5}${caps}`);
