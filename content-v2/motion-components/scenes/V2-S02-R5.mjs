// V2-S02-R5 · WELL PROBLEM · Cabinet libéral · le site où l'on ne trouve pas les domaines d'intervention
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, RED, GREEN } from '../lib.mjs';
import { title, step, centerIcon, page, chip, row, red, kinAt } from './_w2.mjs';
const S = SERIES.PROBLEM, W = words('V2-S02-R5'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S02-R5', voice: 'voice/V2-S02-R5.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/web.mp3', musicOff: 100, cover: 2.6,
  sfx: [['whoosh', .05, .45], ['tick', T('avocat'), .4], ['tick', T('expert-comptable'), .4], ['whoosh', T('Page') - .15, .45], ['sigh', T('Rien'), .45], ['clicks', T('repart'), .4],
    ['impact', T('Le problème'), .45], ['whoosh', T('Trois réflexes') - .15, .45], ['button', T('Un', 2), .45], ['button', T('Deux'), .45], ['button', T('Trois', 2), .45],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Envoie-nous'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 4.8, until: CT, hl: ['Rien ne le dit.'] }));
const s0 = scene(0, T('Page') - .2, `${title('On ne sait pas ce que fait <span style="color:' + S.a + '">ton cabinet</span>', .1, 330, 82)}${centerIcon('⚖️', .4, 600, 200)}
  ${row(chip('Avocat · droit du travail', T('avocat')) + chip('Expert-comptable', T('expert-comptable')), 860)}`);
const lines = [0, 1, 2, 3].map(i => `<i style="display:block;height:20px;border-radius:10px;background:#E3E6EE;margin-top:18px;width:${[100, 92, 96, 70][i]}%"></i>`).join('');
const site = `<b style="display:block;font:800 52px Bricolage;color:#12152B;${anim(a('fadeUp', T('Cabinet'), .4))}">Cabinet</b>
  <div style="margin-top:24px;height:200px;border-radius:20px;background:linear-gradient(160deg,#DDE3F0,#B9C2E8);display:grid;place-items:center;font-size:120px;${anim(a('popIn', T('photo'), .4, 'pop'))}">🏢</div>
  <div style="${anim(a('fadeUp', T('texte'), .4))}">${lines}</div>`;
const s1 = scene(T('Page') - .2, T('Le problème') - .2, `${page(T('Page'), site, { y: 330, h: 560, url: 'www.cabinet-exemple.fr' })}
  ${red('Ce que tu fais ? Rien ne le dit.', T('Rien'), 960, 58)}${red('↩ Il repart chez un confrère', T('repart'), 1100, 50)}`);
const s2 = scene(T('Le problème') - .2, T('Trois réflexes') - .2, `${kinAt(kinetic('Tes domaines sont dans ta *tête*, pas sur ton site', T('Le problème'), S, { size: 84, step: .09 }), 420)}${centerIcon('💭', T('tête'), 880, 220)}`);
const s3 = scene(T('Trois réflexes') - .2, CT - .25, `${kinAt(kinetic('3 *réflexes*', T('Trois réflexes'), S, { size: 96, step: .12 }), 320)}
  ${step(S, '1', 'Une page par domaine', '', T('Un', 2), 520)}${step(S, '2', 'Les situations traitées', 'avec les mots de tes clients', T('Deux'), 690)}${step(S, '3', 'Un bouton de contact', 'sur chaque page', T('Trois', 2), 880)}`);
const s4 = ctaV2(CT, S, 'créer un site qui dit *clairement* ce que tu fais', ['🔗', 'Envoie-nous ton site'], T('Envoie-nous') - CT, END);
export const html = () => pageV2('PROBLEM', 'Professions libérales · Sites, UX & conversion', `${s0}${s1}${s2}${s3}${s4}${caps}`);
