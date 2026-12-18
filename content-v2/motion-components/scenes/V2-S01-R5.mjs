// V2-S01-R5 · WELL TIPS · Artisans · « Fuite d'eau à 22 h : est-ce qu'on te trouve ? »
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, typed, RED, GREEN } from '../lib.mjs';
import { title, card, step, centerIcon, label } from './_w1.mjs';
const S = SERIES.TIPS, W = words('V2-S01-R5'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S01-R5', voice: 'voice/V2-S01-R5.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/web.mp3', musicOff: 15, cover: 2.2,
  sfx: [['impact', .05, .45], ['typing', T('plombier urgence') - .3, .5], ['whoosh', T('Trois réflexes') - .1, .45], ['button', T('fiche Google'), .5], ['button', T('numéro cliquable'), .5],
    ['button', T('avis récents'), .5], ['success', T('Bonus'), .45], ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Enregistre'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 1.6, until: CT, hl: ['Trois réflexes', 'personne ne recopie un numéro.'] }));
const search = (t) => `<div style="position:absolute;left:110px;right:110px;top:820px;background:#fff;border-radius:999px;box-shadow:0 20px 50px #12152B26;padding:30px 40px;display:flex;align-items:center;gap:22px;font:600 42px Geist;${anim(a('popIn', t, .4, 'pop'))}">🔍 <span>${typed('plombier urgence + ta ville', T('plombier urgence') - .3, 20)}</span></div>`;
const s0 = scene(0, T('Trois réflexes') - .2, `${title(`💧 Fuite d'eau, <span style="color:#315CFF">22 h</span>`, .05, 330, 92)}
  ${centerIcon('📱', T('Ton futur client'), 520, 200)}${search(T('tape'))}
  <div style="position:absolute;top:1000px;left:0;right:0;text-align:center;font:800 62px Bricolage;${anim(a('popIn', T('Est-ce'), .4, 'pop'))}">Il tombe <span style="background:${S.a};padding:0 14px;border-radius:14px">sur toi</span> ?</div>`);
const fiche = (t) => `<div style="position:absolute;left:150px;right:150px;top:520px;background:#fff;border-radius:30px;box-shadow:0 24px 60px #12152B22;padding:30px 34px;${anim(a('zoomIn', t, .45, 'pop'))}">
  <b style="font:800 44px Bricolage">Plomberie Exemple</b><p style="font:600 28px Geist;color:#585C78;margin-top:6px">Exemple illustratif</p>
  ${[['📍 Zone : ta ville + 20 km', T('zone')], ['🕘 Horaires réels', T('horaires')], ['🚨 Urgences 7j/7', T('mention urgence')]].map(([x, tt]) => `<p style="font:700 34px Geist;margin-top:18px;${anim(a('fadeRight', tt, .35))}">${x}</p>`).join('')}</div>`;
const s1 = scene(T('Trois réflexes') - .2, T('Deux') - .2, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Réflexe 1 : une fiche Google *complète*', T('Trois réflexes'), S, { size: 74, step: .08 })}</div>${fiche(T('fiche Google'))}`);
const s2 = scene(T('Deux') - .2, T('Trois', 2) - .2, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Réflexe 2 : un numéro *cliquable*', T('Deux'), S, { size: 76, step: .08 })}</div>
  <div style="position:absolute;left:0;right:0;top:560px;text-align:center"><span style="display:inline-block;background:${GREEN};color:#fff;border-radius:999px;padding:34px 60px;font:800 60px Bricolage;box-shadow:0 20px 50px #12B76A55;${anim(a('popIn', T('numéro cliquable'), .4, 'pop'))}">📞 Appeler</span></div>
  ${card(S, '📍 Sur ta fiche', '', T('Sur ta fiche'), 120, 800, { w: 400 })}${card(S, '🌐 Sur ton site', '', T('sur ton site'), 560, 800, { w: 400 })}${card(S, '⬆️ En haut de page', '', T('tout en haut'), 120, 960, { w: 840 })}`);
const star = '<span style="color:#FFC83D">★★★★★</span>';
const s3 = scene(T('Trois', 2) - .2, CT - .25, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Réflexe 3 : des avis *récents*', T('Trois', 2), S, { size: 76, step: .08 })}</div>
  ${card(S, `${star} il y a 2 jours`, '« Intervention rapide, propre. » · avis fictif', T('avis récents'), 120, 520, { w: 840 })}
  ${card(S, '💬 Réponse du pro', '« Merci, à bientôt ! »', T('réponds à chacun'), 220, 720, { w: 740, ok: true })}
  ${step(S, '+', 'Bonus : une page par service', 'dépannage · installation · rénovation', T('Bonus'), 920)}
  ${label('Aucune position n\'est garantie', T('Aucune position'), 1150, '#585C78', 36)}`);
const s4 = ctaV2(CT, S, 'être trouvé quand tes clients en ont *besoin*', ['💾', 'Enregistre, et vérifie ta fiche aujourd\'hui'], T('Enregistre') - CT, END);
export const html = () => pageV2('TIPS', 'Artisans · SEO & visibilité', `${s0}${s1}${s2}${s3}${s4}${caps}`);
