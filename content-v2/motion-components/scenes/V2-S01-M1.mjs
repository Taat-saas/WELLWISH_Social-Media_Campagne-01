// V2-S01-M1 · WELL TIPS · « Un post = une idée » — Motion Post sans voix
import { SERIES, ctaV2, a, anim, scene, kinetic, pageV2 } from '../lib.mjs';
const S = SERIES.TIPS;
export const meta = { id: 'V2-S01-M1', voice: 'voice/silence.mp3', total: 14.5, music: '../mus/media.mp3', musicOff: 30, cover: 7.6,
  sfx: [['whoosh', .1, .45], ['notif', 1.2, .4], ['notif', 1.5, .4], ['notif', 1.8, .4], ['notif', 2.1, .4], ['sigh', 2.8, .4], ['whoosh', 4.0, .45], ['button', 4.4, .5], ['button', 4.7, .5], ['button', 5.0, .5], ['button', 5.3, .5], ['success', 6.0, .45], ['whoosh', 8.9, .45], ['button', 10.4, .5], ['notif', 10.9, .5]] };
const msgs = [['🏷️ -20 % ce week-end', '#FF5C47', 0], ['🕘 Nouveaux horaires', '#315CFF', 1], ['✨ Nouveau service', '#12B76A', 2], ['🤝 On recrute !', '#7C3AED', 3]];
// AVANT : un seul post qui dit tout (illisible)
const crammed = `<div style="position:absolute;left:190px;top:470px;width:700px;height:700px;background:#fff;border-radius:34px;box-shadow:0 24px 60px #12152B22;padding:40px;overflow:hidden;${anim(a('popIn', .2, .5, 'pop'), a('shake', 2.6, .5, 'ease-in-out', '2 both'), a('scOut', 3.9, .35, 'in', 'forwards'))}">
  ${msgs.map(([m, c, i]) => `<div style="font:800 ${58 - i * 6}px Bricolage;color:${c};transform:rotate(${(i % 2 ? 3 : -4)}deg);margin:${i ? 26 : 0}px 0 0 ${i * 30}px;${anim(a('popIn', 1.1 + i * .3, .3, 'pop'))}">${m}</div>`).join('')}
  <p style="font:500 22px Geist;color:#585C78;margin-top:30px;${anim(a('fadeIn', 2.2, .3))}">Et aussi : livraison offerte, concours, nouvelle carte, avis clients, horaires des fêtes…</p></div>
  <div style="position:absolute;top:1230px;left:0;right:0;text-align:center;font:800 64px Bricolage;color:#F04438;${anim(a('popIn', 2.8, .4, 'pop'), a('scOut', 3.9, .35, 'in', 'forwards'))}">4 messages = 0 retenu</div>`;
// APRÈS : 4 posts, une idée chacun
const split = msgs.map(([m, c, i]) => `<div style="position:absolute;left:${i % 2 ? 560 : 120}px;top:${i < 2 ? 470 : 920}px;width:400px;height:400px;border-radius:30px;background:#fff;box-shadow:0 18px 44px #12152B1c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:20px;border-top:16px solid ${c};${anim(a('zoomIn', 4.4 + i * .3, .45, 'pop'))}">
  <span style="font-size:90px">${m.split(' ')[0]}</span><b style="font:800 46px/1.1 Bricolage">${m.split(' ').slice(1).join(' ')}</b></div>`).join('');
const s0 = scene(0, 9.0, `
  <div style="position:absolute;top:290px;left:0;right:0">${kinetic('Ton post essaie de *tout* dire ?', .1, S, { size: 92, step: .1 })}</div>
  ${crammed}${split}
  <div style="position:absolute;top:1400px;left:0;right:0">${kinetic('Un post = *une idée.*', 6.0, S, { size: 110, step: .14 })}</div>`);
const s1 = ctaV2(9.1, S, 'publier des contenus *clairs* et réguliers', ['💾', 'Enregistre et teste la règle'], 1.3, 14);
export const html = () => pageV2('TIPS', 'Marketing & contenu', `${s0}${s1}`);
