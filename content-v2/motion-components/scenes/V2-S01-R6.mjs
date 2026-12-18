// V2-S01-R6 · WELL LEARN · Auto-école · « L'automatisation expliquée simplement »
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, GREEN } from '../lib.mjs';
import { title, card, notif, centerIcon, label, tagIllus } from './_w1.mjs';
const S = SERIES.LEARN, W = words('V2-S01-R6'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S01-R6', voice: 'voice/V2-S01-R6.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/app.mp3', musicOff: 70, cover: 5.6,
  sfx: [['riser', .05, .35], ['impact', T('quand ceci'), .45], ['whoosh', T('Prenons') - .1, .45], ['notif', T('un SMS'), .45], ['notif', T('un rappel'), .45], ['notif', T('les élèves'), .45],
    ['whoosh', T('Chaque automatisation') - .1, .45], ['button', T('déclencheur'), .5], ['button', T('une action'), .5], ['whoosh', T('Pour choisir') - .1, .45], ['success', T('pour l\'humain'), .45],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Dis-nous'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 3.8, until: CT, hl: ['un déclencheur… et une action.'] }));
const rule = (t, a1, a2, y = 620) => `<div style="position:absolute;left:90px;right:90px;top:${y}px;display:flex;align-items:center;gap:20px;${anim(a('popIn', t, .45, 'pop'))}">
  <div style="flex:1;background:${S.soft};border:4px solid ${S.a};border-radius:28px;padding:26px;text-align:center"><p style="font:600 28px GeistMono;letter-spacing:.1em;color:${S.deep}">QUAND</p><b style="font:800 44px/1.1 Bricolage">${a1}</b></div>
  <b style="font:800 70px Bricolage;color:${S.a}">→</b>
  <div style="flex:1;background:#fff;border:4px solid ${GREEN};border-radius:28px;padding:26px;text-align:center"><p style="font:600 28px GeistMono;letter-spacing:.1em;color:${GREEN}">ALORS</p><b style="font:800 44px/1.1 Bricolage">${a2}</b></div></div>`;
const s0 = scene(0, T('Prenons') - .2, `${title('Automatiser 😰 ?', .05, 360, 110)}${rule(T('quand ceci'), 'ceci se produit', 'fais cela', 640)}
  ${label('C\'est tout.', T('fais cela') + .6, 1000, '#12152B', 60)}`);
const ev = (q, r, t, tr, y) => `<div style="position:absolute;left:80px;right:80px;top:${y}px;display:flex;gap:16px;align-items:stretch;${anim(a('slideIn', t, .45, 'pop'))}">
  <div style="flex:1;background:${S.soft};border-radius:22px;padding:20px 24px;font:700 32px/1.2 Geist">⚡ ${q}</div>
  <div style="flex:1;background:#fff;border-radius:22px;padding:20px 24px;font:700 32px/1.2 Geist;box-shadow:0 12px 30px #12152B18;${anim(a('fadeRight', tr, .4))}">✓ ${r}</div></div>`;
const s1 = scene(T('Prenons') - .2, T('Chaque automatisation') - .2, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Exemple : une *auto-école*', T('Prenons'), S, { size: 80, step: .1 })}</div>
  <div style="position:absolute;top:450px;left:0;right:0;text-align:center">${tagIllus()}</div>
  ${ev('Un élève réserve une leçon', 'SMS de confirmation', T('Quand un élève'), T('un SMS'), 530)}
  ${ev('La leçon a lieu demain', 'Rappel envoyé la veille', T('Quand la leçon'), T('un rappel'), 720)}
  ${ev('Un moniteur annule', 'Élèves en attente prévenus', T('Quand un moniteur'), T('les élèves'), 910)}
  ${centerIcon('🚗', T('Quand un élève'), 1100, 110, a('bob', T('Quand un élève') + .5, 1.2, 'ease-in-out', 'infinite'))}`);
const s2 = scene(T('Chaque automatisation') - .2, T('Pour choisir') - .2, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('À *retenir*', T('Chaque automatisation'), S, { size: 96, step: .12 })}</div>
  ${rule(T('déclencheur'), 'Déclencheur', 'Action', 520)}
  ${card(S, '✍️ Une tâche déjà faite à la main', 'toujours de la même façon', T('on décrit'), 120, 820, { w: 840 })}
  ${card(S, '🤖 Un outil la fait à ta place', '', T('un outil'), 120, 1000, { w: 840, ok: true })}`);
const s3 = scene(T('Pour choisir') - .2, CT - .25, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Quoi *automatiser* ?', T('Pour choisir'), S, { size: 90, step: .1 })}</div>
  ${notif('✓', 'Une tâche répétitive', T('répétitive'), 540, { bg: GREEN })}${notif('✓', 'Des règles claires', T('règles claires'), 670, { bg: GREEN })}${notif('✓', 'Pas de jugement à porter', T('demande pas'), 800, { bg: GREEN })}
  <div style="position:absolute;top:980px;left:0;right:0;text-align:center;font:800 60px Bricolage;${anim(a('popIn', T('Le reste'), .4, 'pop'))}">Le reste ? <span style="color:${S.a}">L'humain</span> 🤝</div>`);
const s4 = ctaV2(CT, S, 'automatiser tes tâches *répétitives*', ['💬', 'Laquelle ferais-tu en premier ?'], T('Dis-nous') - CT, END);
export const html = () => pageV2('LEARN', 'Auto-école · WebApps & automatisation', `${s0}${s1}${s2}${s3}${s4}${caps}`);
