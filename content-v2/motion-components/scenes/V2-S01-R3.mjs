// V2-S01-R3 · WELL INSIGHT · Coiffure / institut · « Pourquoi tes clients oublient leur rendez-vous »
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, RED, GREEN } from '../lib.mjs';
import { title, card, notif, step, centerIcon, label } from './_w1.mjs';
const S = SERIES.INSIGHT, W = words('V2-S01-R3'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S01-R3', voice: 'voice/V2-S01-R3.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/brand.mp3', musicOff: 20, cover: 3,
  sfx: [['impact', .1, .4], ['sigh', T('vide'), .4], ['whoosh', T('Pourquoi') - .1, .45], ['notif', T('deux messages'), .4], ['whoosh', T('Dans un salon') - .1, .45],
    ['whoosh', T('Trois réflexes') - .1, .45], ['success', T('confirmation'), .45], ['notif', T('rappel automatique'), .5], ['button', T('lien pour annuler'), .5], ['success', T('Le créneau libéré'), .45],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Écris-nous'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 1.2, until: CT, hl: ['la mémoire du client', 'Trois réflexes changent tout.'] }));
const cal = (t) => `<div style="position:absolute;left:190px;top:520px;width:700px;background:#fff;border-radius:34px;box-shadow:0 30px 70px #12152B2a;padding:34px;${anim(a('zoomIn', t, .5, 'pop'))}">
  <b style="font:800 44px Bricolage">Mardi</b>${['9:00 · Coupe', '10:30 · Couleur', '14:00 · ', '16:00 · Soin'].map((x, i) => `<div style="margin-top:16px;padding:20px 24px;border-radius:18px;font:700 34px Geist;${i === 2 ? `border:4px dashed ${RED};color:${RED};${anim(a('shake', T('vide'), .5, 'ease-in-out', '2 both'))}` : `background:${S.soft}`}">${i === 2 ? '14:00 · personne 🪑' : x}</div>`).join('')}</div>`;
const s0 = scene(0, T('Pourquoi') - .2, `${title(`Un rendez-vous <span style="color:${S.a}">oublié</span>`, .1, 330, 84)}${cal(.5)}
  <div style="position:absolute;top:1160px;left:0;right:0;text-align:center;font:800 58px Bricolage;color:${RED};${anim(a('popIn', T('une recette'), .4, 'pop'))}">= une recette perdue</div>`);
const s1 = scene(T('Pourquoi') - .2, T('Dans un salon') - .2, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Pourquoi ils *oublient* ?', T('Pourquoi'), S, { size: 92, step: .1 })}</div>
  ${centerIcon('🙅', T('Pas par manque'), 520, 160)}${label('Pas par manque de respect', T('Pas par manque'), 700, '#12152B', 48)}
  ${card(S, '📅 Pris il y a 3 semaines', 'entre deux messages', T('a été pris'), 120, 830, { w: 840 })}
  ${card(S, '🔕 Rien ne le rappelle', '', T('rien ne le'), 120, 1020, { w: 840, ko: true })}`);
const s2 = scene(T('Dans un salon') - .2, T('Trois réflexes') - .2, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Au salon, à l\'institut', T('Dans un salon'), S, { size: 84, step: .1 })}</div>
  ${centerIcon('✂️', T('coiffure'), 470, 150)}
  ${card(S, '🗣️ Au comptoir', '', T('au comptoir'), 90, 680, { w: 430 })}${card(S, '📞 Téléphone', '', T('au téléphone'), 560, 680, { w: 430 })}
  ${centerIcon('🧠', T('le seul rappel'), 880, 170, a('bob', T('le seul rappel') + .5, 1, 'ease-in-out', 'infinite'))}
  <div style="position:absolute;top:1080px;left:0;right:0;text-align:center;font:800 56px Bricolage;${anim(a('popIn', T('la mémoire'), .4, 'pop'))}">Seul rappel : <span style="color:${RED}">la mémoire</span></div>`);
const s3 = scene(T('Trois réflexes') - .2, CT - .25, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('3 réflexes qui changent *tout*', T('Trois réflexes'), S, { size: 80, step: .1 })}</div>
  ${step(S, '1', 'Confirmation immédiate', 'dès la prise de rendez-vous', T('message de confirmation') - .4, 520)}
  ${step(S, '2', 'Rappel la veille', 'par SMS ou e-mail, automatique', T('rappel automatique') - .5, 700)}
  ${step(S, '3', 'Annuler ou décaler en 1 clic', 'le créneau se libère à temps', T('lien pour annuler') - .5, 880)}
  ${notif('✓', 'Créneau de 14:00 proposé à la liste d\'attente', T('Le créneau libéré'), 1080, { bg: GREEN })}`);
const s4 = ctaV2(CT, S, 'mettre en place des *rappels* automatiques', ['💬', 'Écris-nous « RAPPEL » en message'], T('Écris-nous') - CT, END);
export const html = () => pageV2('INSIGHT', 'Coiffure · institut · Automatisation', `${s0}${s1}${s2}${s3}${s4}${caps}`);
