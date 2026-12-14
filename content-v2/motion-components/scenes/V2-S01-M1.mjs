// V2-S01-M1 · WELL TIPS · « Un post = une idée » — Motion Post avec voix de Léa (test du 14/12)
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2 } from '../lib.mjs';
const S = SERIES.TIPS, W = words('V2-S01-M1'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end, OUT = T('La règle') - .1;
export const meta = { id: 'V2-S01-M1', voice: 'voice/V2-S01-M1.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/media.mp3', musicOff: 30, cover: 6.8,
  sfx: [['whoosh', .05, .45], ['notif', T('promo'), .4], ['notif', T('horaires'), .4], ['notif', T('nouveauté'), .4], ['notif', T('recrutement'), .4], ['sigh', T('Résultat'), .4],
    ['whoosh', OUT, .45], ['button', T('un post'), .5], ['button', T('une idée'), .5], ['button', T('Quatre'), .5], ['button', T('quatre', 2), .5], ['success', T('posts'), .45],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Enregistre'), .55]] };

const caps = captions(autoCaps(W, { skipUntil: 2.1, until: CT, hl: ['un post, une idée'] }));
const msgs = [['🏷️ -20 % ce week-end', '#FF5C47', T('promo')], ['🕘 Nouveaux horaires', '#315CFF', T('horaires')], ['✨ Nouveau service', '#12B76A', T('nouveauté')], ['🤝 On recrute !', '#7C3AED', T('recrutement')]];
const crammed = `<div style="position:absolute;left:190px;top:470px;width:700px;height:640px;background:#fff;border-radius:34px;box-shadow:0 24px 60px #12152B22;padding:40px;overflow:hidden;${anim(a('popIn', .3, .5, 'pop'), a('shake', T('Résultat'), .5, 'ease-in-out', '2 both'), a('scOut', OUT, .35, 'in', 'forwards'))}">
  ${msgs.map(([m, c, t], i) => `<div style="font:800 ${58 - i * 6}px Bricolage;color:${c};transform:rotate(${(i % 2 ? 3 : -4)}deg);margin:${i ? 26 : 0}px 0 0 ${i * 30}px;${anim(a('popIn', t, .3, 'pop'))}">${m}</div>`).join('')}
  <p style="font:500 22px Geist;color:#585C78;margin-top:30px;${anim(a('fadeIn', T('recrutement') + .5, .3))}">Et aussi : livraison offerte, concours, nouvelle carte, avis clients, horaires des fêtes…</p></div>
  <div style="position:absolute;top:1170px;left:0;right:0;text-align:center;font:800 64px Bricolage;color:#F04438;${anim(a('popIn', T('ne retient'), .4, 'pop'), a('scOut', OUT, .35, 'in', 'forwards'))}">4 messages = 0 retenu</div>`;
const pt = [T('un post'), T('une idée'), T('Quatre'), T('quatre', 2)];
const split = msgs.map(([m, c], i) => `<div style="position:absolute;left:${i % 2 ? 560 : 120}px;top:${i < 2 ? 500 : 930}px;width:400px;height:400px;border-radius:30px;background:#fff;box-shadow:0 18px 44px #12152B1c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:20px;border-top:16px solid ${c};${anim(a('zoomIn', pt[i], .45, 'pop'))}">
  <span style="font-size:90px">${m.split(' ')[0]}</span><b style="font:800 46px/1.1 Bricolage">${m.split(' ').slice(1).join(' ')}</b></div>`).join('');
const s0 = scene(0, CT - .25, `
  <div style="position:absolute;top:290px;left:0;right:0;${anim(a('scOut', OUT, .3, 'in', 'forwards'))}">${kinetic('Ton post essaie de *tout* dire ?', .1, S, { size: 92, step: .1 })}</div>
  <div style="position:absolute;top:300px;left:0;right:0">${kinetic('Un post = *une idée.*', T('un post'), S, { size: 104, step: .14 })}</div>
  ${crammed}${split}`);
const s1 = ctaV2(CT, S, 'publier des contenus *clairs* et réguliers', ['💾', 'Enregistre et teste la règle'], T('Enregistre') - CT, END);
export const html = () => pageV2('TIPS', 'Marketing & contenu', `${s0}${s1}${caps}`);
