// V2-S02-R1 · WELL PROBLEM · Immobilier · le site d'agence où l'on ne trouve pas les biens
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, RED, GREEN } from '../lib.mjs';
import { title, card, step, centerIcon, label, page, chip, row, red, kinAt } from './_w2.mjs';
const S = SERIES.PROBLEM, W = words('V2-S02-R1'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S02-R1', voice: 'voice/V2-S02-R1.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/web.mp3', musicOff: 20, cover: 2.6,
  sfx: [['whoosh', .05, .45], ['tick', T('trois-pièces'), .4], ['tick', T('balcon'), .4], ['tick', T('quartier'), .4], ['whoosh', T('Premier') - .15, .45], ['clicks', T('Trois clics'), .45], ['sigh', T('repart'), .45],
    ['impact', T('Le problème'), .45], ['whoosh', T('Trois réflexes') - .15, .45], ['button', T('Un', 2), .45], ['button', T('Deux'), .45], ['button', T('Trois', 3), .45], ['success', T('geste'), .5],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Envoie-nous'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 2.2, until: CT, hl: ["on ne les trouve pas."] }));
const s0 = scene(0, T('Premier') - .2, `${title('Le site d\'agence où l\'on ne trouve <span style="color:' + S.a + '">pas les biens</span>', .1, 330, 78)}${centerIcon('🏠', T('cherche'), 600, 200)}
  ${row(chip('Trois-pièces', T('trois-pièces')) + chip('Balcon', T('balcon')) + chip('Son quartier', T('quartier')), 860)}`);
const hero = `<b style="display:block;text-align:center;font:800 48px/1.1 Bricolage;color:#12152B;${anim(a('fadeUp', T('slogan'), .4))}">L'immobilier, notre passion</b>
  <div style="margin:30px auto 0;width:480px;height:250px;border-radius:22px;background:linear-gradient(160deg,#DDE3F0,#B9C2E8);display:grid;place-items:center;font-size:150px;${anim(a('popIn', T('façade'), .4, 'pop'))}">🏢</div>`;
const s1 = scene(T('Premier') - .2, T('Le problème') - .2, `${page(T('Premier'), hero, { y: 330, h: 480, url: 'www.agence-exemple.fr' })}
  ${card(S, '🏘️ Les biens ? 3 clics plus loin', '', T('Les biens'), 110, 850, { w: 860, ko: true })}${card(S, '🔍 Les filtres ? Absents', 'ou ils ne gardent pas la recherche', T('Les filtres'), 110, 990, { w: 860, ko: true })}
  ${red('↩ Il repart sur un portail d\'annonces', T('repart'), 1200, 50)}`);
const s2 = scene(T('Le problème') - .2, T('Trois réflexes') - .2, `${kinAt(kinetic('Le problème : on ne les *trouve* pas', T('Le problème'), S, { size: 90, step: .1 }), 420)}${centerIcon('🔎', T('trouve'), 820, 240)}`);
const s3 = scene(T('Trois réflexes') - .2, CT - .25, `${kinAt(kinetic('3 *réflexes*', T('Trois réflexes'), S, { size: 96, step: .12 }), 320)}
  ${step(S, '1', 'Recherche dès le 1er écran', '', T('Un', 2), 520)}${step(S, '2', 'Des filtres simples', 'type · budget · secteur, gardés en mémoire', T('Deux'), 690)}${step(S, '3', '« Demander une visite »', 'un bouton sur chaque fiche, en un geste', T('Trois', 3), 880)}`);
const s4 = ctaV2(CT, S, 'créer un site où tes biens se *trouvent tout seuls*', ['🔗', 'Envoie-nous le lien de ton site'], T('Envoie-nous') - CT, END);
export const html = () => pageV2('PROBLEM', 'Immobilier · Sites, UX & conversion', `${s0}${s1}${s2}${s3}${s4}${caps}`);
