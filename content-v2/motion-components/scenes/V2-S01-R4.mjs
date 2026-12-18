// V2-S01-R4 · WELL PROBLEM · Garage · « Elle est prête, ma voiture ? »
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, ticker, RED, GREEN } from '../lib.mjs';
import { title, card, notif, centerIcon, label, tagIllus } from './_w1.mjs';
const S = SERIES.PROBLEM, W = words('V2-S01-R4'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S01-R4', voice: 'voice/V2-S01-R4.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/app.mp3', musicOff: 40, cover: 2.6,
  sfx: [['phone_buzz', .05, .5], ['phone_buzz', T('plusieurs fois'), .45], ['clicks', T('pose ses outils'), .4], ['sigh', T("n'avance pas"), .4], ['whoosh', T('Le problème') - .1, .45],
    ['impact', T("l'information"), .45], ['whoosh', T('La méthode') - .1, .45], ['notif', T('véhicule reçu'), .45], ['notif', T('diagnostic'), .45], ['notif', T('devis à valider'), .45], ['success', T('véhicule prêt'), .5],
    ['button', T('en un clic'), .5], ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Compte ces appels'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 2.6, until: CT, hl: ["l'information qui reste bloquée", "faire sortir l'information toute seule."] }));
const phone = (t) => `<div style="position:absolute;left:400px;top:560px;width:280px;height:280px;border-radius:50%;background:${S.soft};display:grid;place-items:center;font-size:140px;${anim(a('popIn', t, .4, 'pop'), a('shake', t + .2, .5, 'ease-in-out', 'infinite'))}">📞
  <b style="position:absolute;right:-6px;top:-6px;min-width:90px;height:90px;padding:0 16px;border-radius:45px;background:${RED};color:#fff;font:800 48px Bricolage;display:grid;place-items:center">${ticker([['1', t + .2], ['2', T('plusieurs fois')], ['3', T('pour chaque')], ['4', T('pour chaque') + .5], ['5', T('pour chaque') + 1]])}</b></div>`;
const s0 = scene(0, T('Le mécanicien') - .2, `${title('« Elle est prête, <span style="color:' + S.a + '">ma voiture</span> ? »', .1, 330, 80)}${phone(.3)}
  <div style="position:absolute;top:960px;left:0;right:0"><div style="text-align:center"><span class="stamp" style="opacity:1">Garage</span></div></div>
  ${label('Plusieurs fois par jour… pour chaque véhicule', T('plusieurs fois'), 1050, '#12152B', 46)}`);
const s1 = scene(T('Le mécanicien') - .2, T('Le problème') - .2, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Pendant ce temps, l\'atelier *s\'arrête*', T('Le mécanicien'), S, { size: 78, step: .09 })}</div>
  ${card(S, '🔧 Pose ses outils', '', T('pose ses outils'), 100, 560, { w: 880 })}${card(S, '🗂️ Cherche le dossier', '', T('cherche le dossier'), 100, 720, { w: 880 })}${card(S, '📞 Rappelle le client', '', T('rappelle le client'), 100, 880, { w: 880 })}
  <div style="position:absolute;top:1080px;left:0;right:0;text-align:center;font:800 58px Bricolage;color:${RED};${anim(a('popIn', T("n'avance pas"), .4, 'pop'))}">La réparation n'avance pas</div>`);
const s2 = scene(T('Le problème') - .2, T('La méthode') - .2, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Le vrai *problème*', T('Le problème'), S, { size: 92, step: .12 })}</div>
  <div style="position:absolute;top:520px;left:140px;right:140px;display:flex;align-items:center;justify-content:space-between">
    <div style="text-align:center;${anim(a('popIn', T("l'information"), .4, 'pop'))}"><span style="font-size:150px">🏭</span><b style="display:block;font:800 40px Bricolage">Atelier</b><span style="font:600 30px Geist;color:#585C78">l'info est ici</span></div>
    <div style="font:800 110px Bricolage;color:${RED};${anim(a('popIn', T('bloquée'), .4, 'pop'))}">🚧</div>
    <div style="text-align:center;${anim(a('popIn', T('Le client', 3), .4, 'pop'))}"><span style="font-size:150px">🙋</span><b style="display:block;font:800 40px Bricolage">Client</b><span style="font:600 30px Geist;color:#585C78">aucune visibilité</span></div></div>
  <div style="position:absolute;top:1010px;left:80px;right:80px;text-align:center;font:800 58px/1.1 Bricolage;${anim(a('popIn', T('alors il appelle'), .4, 'pop'))}">Sans info… <span style="color:${RED}">il appelle</span></div>`);
const stp = (ic, txt, t, y, ok) => notif(ic, txt, t, y, { bg: ok ? GREEN : S.a, l: 120, r: 120 });
const s3 = scene(T('La méthode') - .2, CT - .25, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('L\'info sort *toute seule*', T('La méthode'), S, { size: 84, step: .1 })}</div>
  <div style="position:absolute;top:470px;left:0;right:0;text-align:center">${tagIllus()}</div>
  ${stp('🚗', 'SMS · Véhicule reçu', T('véhicule reçu'), 540)}${stp('🔍', 'SMS · Diagnostic terminé', T('diagnostic'), 660)}
  ${stp('📄', 'Devis à valider · <u>Valider en ligne</u>', T('devis à valider'), 780)}${stp('✓', 'SMS · Votre véhicule est prêt !', T('véhicule prêt'), 900, true)}
  <div style="position:absolute;top:1060px;left:80px;right:80px;display:flex;justify-content:space-around;font:800 40px Bricolage;${anim(a('fadeUp', T('Résultat'), .4))}"><span>📉 Moins d'appels</span><span>😌 Clients rassurés</span></div>
  <div style="position:absolute;top:1140px;left:0;right:0;text-align:center;font:800 44px Bricolage;color:${GREEN};${anim(a('fadeUp', T('un atelier qui'), .4))}">🔧 Un atelier qui avance</div>`);
const s4 = ctaV2(CT, S, 'informer tes clients *automatiquement*', ['📞', 'Compte ces appels demain, et écris-nous'], T('Compte ces appels') - CT, END);
export const html = () => pageV2('PROBLEM', 'Garage · WebApps & automatisation', `${s0}${s1}${s2}${s3}${s4}${caps}`);
