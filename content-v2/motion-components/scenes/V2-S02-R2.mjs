// V2-S02-R2 · WELL PROBLEM · Beauté · réserver en ligne : le parcours qui décourage
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, RED, GREEN } from '../lib.mjs';
import { title, card, step, notif, centerIcon, label, red, kinAt } from './_w2.mjs';
const S = SERIES.PROBLEM, W = words('V2-S02-R2'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S02-R2', voice: 'voice/V2-S02-R2.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/web.mp3', musicOff: 60, cover: 2.6,
  sfx: [['whoosh', .05, .45], ['phone_buzz', T('numéro'), .4], ['sigh', T('fermé'), .4], ['clicks', T('création'), .4], ['typing', T('mot de passe'), .35], ['notif', T('confirmation'), .4], ['sigh', T('abandonne'), .5],
    ['impact', T('Chaque étape'), .45], ['whoosh', T('La méthode') - .15, .45], ['button', T('Choisir'), .45], ['button', T('choisir', 2), .45], ['button', T('laisser'), .45], ['success', T('immédiate'), .5],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Compte'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 3.5, until: CT, hl: ["c'est une cliente qui s'en va."] }));
const s0 = scene(0, T('Sur le site') - .2, `${title('Réserver en ligne : le parcours qui <span style="color:' + S.a + '">décourage</span>', .1, 330, 80)}${centerIcon('💅', T('soin'), 620, 220)}
  ${label('Dimanche soir, depuis son canapé', T('dimanche'), 900, '#12152B', 50)}`);
const s1 = scene(T('Sur le site') - .2, T('Chaque étape') - .2, `${card(S, '📞 Un numéro de téléphone', 'fermé le dimanche', T('numéro'), 110, 330, { w: 860, ko: true })}
  ${label('Ou alors…', T('Ou alors'), 520, '#585C78', 40)}
  ${card(S, '1 · Créer un compte', '', T('création'), 110, 600, { w: 860, ko: true })}${card(S, '2 · Choisir un mot de passe', '', T('mot de passe'), 110, 720, { w: 860, ko: true })}
  ${card(S, '3 · Confirmer son e-mail', '', T('confirmation'), 110, 840, { w: 860, ko: true })}${card(S, '4 · Enfin… choisir le soin', '', T('enfin'), 110, 960, { w: 860, ko: true })}
  ${red('✗ Elle abandonne avant le calendrier', T('abandonne'), 1120, 52)}`);
const s2 = scene(T('Chaque étape') - .2, T('La méthode') - .2, `${kinAt(kinetic('Chaque étape en trop = une *cliente* qui s\'en va', T('Chaque étape'), S, { size: 86, step: .09 }), 440)}${centerIcon('🚪', T('va'), 860, 220)}`);
const s3 = scene(T('La méthode') - .2, CT - .25, `${kinAt(kinetic('*3 étapes*, pas plus', T('La méthode'), S, { size: 96, step: .12 }), 320)}
  ${step(S, '1', 'Le soin', '', T('Choisir'), 500)}${step(S, '2', 'Le créneau', '', T('choisir', 2), 650)}${step(S, '3', 'Nom + numéro', '', T('laisser'), 800)}
  ${notif('✓', 'Pas de compte obligatoire', T('Pas de compte'), 980)}${notif('✓', 'Confirmation immédiate', T('confirmation', 2), 1100)}`);
const s4 = ctaV2(CT, S, 'mettre en place une réservation en ligne *simple*', ['💬', 'Compte tes étapes, et écris-nous'], T('Compte') - CT, END);
export const html = () => pageV2('PROBLEM', 'Beauté · Sites, UX & conversion', `${s0}${s1}${s2}${s3}${s4}${caps}`);
