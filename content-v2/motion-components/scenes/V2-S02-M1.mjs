// V2-S02-M1 · WELL TIPS · Motion Post · Tape ton nom sur Google : le test en 30 secondes
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, typed } from '../lib.mjs';
import { notif, label, kinAt } from './_w2.mjs';
const S = SERIES.TIPS, W = words('V2-S02-M1'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S02-M1', voice: 'voice/V2-S02-M1.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/web.mp3', musicOff: 140, cover: 2.4,
  sfx: [['whoosh', .05, .45], ['typing', T('tape'), .35], ['button', T('Ta fiche'), .45], ['button', T('Tes horaires'), .45], ['button', T('Ton site'), .45], ['success', T('Trente'), .5],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Fais le test'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 1.8, until: CT }));
const bar = `<div style="position:absolute;left:110px;right:110px;top:560px;height:120px;border-radius:999px;background:#fff;box-shadow:0 16px 40px #12152B22;display:flex;align-items:center;gap:22px;padding:0 40px;font:600 40px Geist;color:#12152B;${anim(a('popIn', T('tape') - .1, .4, 'pop'))}">🔍 <span>${typed('Nom de ton entreprise', T('tape'), 16)}</span></div>`;
const s0 = scene(0, CT - .25, `${kinAt(kinetic('Le test Google en *30 secondes*', .1, S, { size: 90, step: .1 }), 320)}${bar}
  ${notif('?', 'Ta fiche apparaît ?', T('Ta fiche'), 760, { bg: S.a })}${notif('?', 'Tes horaires sont à jour ?', T('Tes horaires'), 880, { bg: S.a })}${notif('?', 'Ton site s\'affiche bien sur mobile ?', T('Ton site'), 1000, { bg: S.a })}
  ${label('30 s… et tu sais par où commencer', T('Trente'), 1150, '#12152B', 46)}`);
const s1 = ctaV2(CT, S, 'être *trouvé*', ['🔍', 'Fais le test maintenant'], T('Fais le test') - CT, END);
export const html = () => pageV2('TIPS', 'SEO & visibilité', `${s0}${s1}${caps}`);
