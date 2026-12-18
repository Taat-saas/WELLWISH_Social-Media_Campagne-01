// V2-S01-R7 · WELL PROBLEM · Fleuriste / commerce · « Les commandes des fêtes sur des post-it »
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, RED, GREEN } from '../lib.mjs';
import { title, card, notif, centerIcon, label, tagIllus } from './_w1.mjs';
const S = SERIES.PROBLEM, W = words('V2-S01-R7'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S01-R7', voice: 'voice/V2-S01-R7.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/ecom.mp3', musicOff: 25, cover: 8.4,
  sfx: [['phone_buzz', T('téléphone'), .45], ['notif', T('message arrive'), .45], ['impact', T('notées'), .4], ['whoosh', T('Chez un fleuriste') - .1, .45], ['sigh', T('ça coince'), .4],
    ['whoosh', T('Le mécanisme') - .1, .45], ['whoosh', T('La méthode') - .1, .45], ['button', T('Un formulaire'), .5], ['cash', T("l'acompte"), .45], ['success', T('la liste du jour'), .45],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Écris-nous'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 1.6, until: CT, hl: ['personne n\'a la vue d\'ensemble.', 'un seul endroit pour toutes les commandes.'] }));
const postit = (txt, t, x, y, rot, c = '#FFE97A') => `<div style="position:absolute;left:${x}px;top:${y}px;width:280px;height:260px;background:${c};--r:${rot}deg;transform:rotate(${rot}deg);box-shadow:0 14px 30px #12152B26;padding:24px;font:700 34px/1.25 'Caveat',Geist;color:#12152B;${anim(a('dropIn', t, .45, 'pop'))}">${txt}</div>`;
const s0 = scene(0, T('Chez un fleuriste') - .2, `${title('🎄 Période des fêtes', .05, 330, 84)}
  ${card(S, '📞 Téléphone', '', T('téléphone'), 90, 500, { w: 280 })}${card(S, '🚶 Au comptoir', '', T('une cliente'), 400, 500, { w: 290 })}${card(S, '💬 Instagram', '', T('message arrive'), 720, 500, { w: 280 })}
  ${postit('Bouquet · 24/12<br>Mme ?? · 10h ou 11h', T('notées'), 110, 760, -6)}${postit('Chocolats<br>retrait demain ?', T('notées') + .3, 400, 800, 4, '#FFD2C2')}${postit('Composition table<br>acompte ✗', T('notées') + .6, 690, 760, -3, '#CDEFFF')}`);
const s1 = scene(T('Chez un fleuriste') - .2, T('Le mécanisme') - .2, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Là où ça *coince*', T('Chez un fleuriste'), S, { size: 90, step: .1 })}</div>
  <div style="position:absolute;top:450px;left:0;right:0;text-align:center;font:600 40px Geist;color:#585C78;${anim(a('fadeUp', T('Chez un fleuriste'), .4))}">💐 Fleuriste · 🍫 Chocolatier · 🥘 Traiteur</div>
  ${card(S, '🍂 Un post-it qui tombe', '', T('post-it qui tombe'), 120, 580, { w: 840, ko: true })}${card(S, '🕘 Une heure de retrait mal notée', '', T('une heure'), 120, 740, { w: 840, ko: true })}${card(S, '💶 Un acompte oublié', '', T('un acompte'), 120, 900, { w: 840, ko: true })}`);
const s2 = scene(T('Le mécanisme') - .2, T('La méthode') - .2, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Le *mécanisme*', T('Le mécanisme'), S, { size: 96, step: .12 })}</div>
  <div style="position:absolute;top:540px;left:90px;right:90px;display:flex;justify-content:space-between">${['📞 Carnet 1', '🚶 Carnet 2', '💬 Carnet 3'].map((x, i) => `<div style="width:270px;height:200px;border-radius:24px;background:#fff;box-shadow:0 14px 34px #12152B1c;display:grid;place-items:center;font:800 38px Bricolage;${anim(a('popIn', T('chaque canal') + i * .2, .4, 'pop'))}">${x}</div>`).join('')}</div>
  <div style="position:absolute;top:880px;left:80px;right:80px;text-align:center;font:800 58px/1.1 Bricolage;${anim(a('popIn', T('personne'), .4, 'pop'))}">Personne n'a la <span style="color:${RED}">vue d'ensemble</span></div>`);
const s3 = scene(T('La méthode') - .2, CT - .25, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Un seul *endroit*', T('La méthode'), S, { size: 92, step: .12 })}</div>
  <div style="position:absolute;left:150px;right:150px;top:500px;background:#fff;border-radius:32px;box-shadow:0 26px 64px #12152B26;padding:32px;${anim(a('zoomIn', T('Un formulaire'), .45, 'pop'))}">
    <div style="display:flex;justify-content:space-between;align-items:center"><b style="font:800 42px Bricolage">Commander pour les fêtes</b></div><div style="margin:10px 0 6px">${tagIllus()}</div>
    ${[['🕘 Créneau de retrait : 24/12 · 10:00', T('créneau de retrait')], ['💳 Acompte réglé à la commande', T("l'acompte")], ['📞 Commande téléphone saisie ici aussi', T('On la saisit')]].map(([x, tt]) => `<p style="font:700 32px Geist;margin-top:18px;${anim(a('fadeRight', tt, .35))}">${x}</p>`).join('')}</div>
  ${notif('🖨️', 'Liste du jour · 24/12 · prête à imprimer', T('la liste du jour'), 1010, { bg: GREEN })}`);
const s4 = ctaV2(CT, S, 'centraliser tes *commandes*', ['💬', 'Écris-nous avant tes prochaines fêtes'], T('Écris-nous') - CT, END);
export const html = () => pageV2('PROBLEM', 'Commerce · WebApps & automatisation', `${s0}${s1}${s2}${s3}${s4}${caps}`);
