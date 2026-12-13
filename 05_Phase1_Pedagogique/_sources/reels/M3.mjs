// M3 · Motion Post « Être bon ne suffit pas. Il faut être trouvé. » — Pilier 03 (sans voix)
import { PILIERS, ctaEnd, a, anim, scene, kinetic, page, result } from '../lib.mjs';
const P = PILIERS[3];
export const meta = { id: 'M3', voice: 'voice/silence.mp3', total: 13.5, music: '../mus/ads.mp3', musicOff: 80, cover: 7.0,
  sfx: [['whoosh', .1, .45], ['tick', 2.4, .5], ['tick', 2.8, .5], ['tick', 3.2, .5], ['tick', 3.6, .5], ['tick', 4.0, .5], ['success', 4.6, .5], ['whoosh', 7.9, .45], ['button', 9.4, .5], ['notif', 9.8, .5]] };
const icons = ['🏗️', '💬', '🔑', '📍', '⚡'];
const s0 = scene(0, 8.0, `
  <div style="position:absolute;top:290px;left:0;right:0">${kinetic('Être bon ne suffit pas. Il faut être *trouvé.*', .1, P, { size: 84, step: .08 })}</div>
  <div style="position:absolute;top:560px;left:90px;right:90px;display:flex;justify-content:space-between">${icons.map((ic, i) => `<span style="width:150px;height:150px;border-radius:36px;display:grid;place-items:center;font-size:70px;background:#fff;box-shadow:0 12px 30px #12152B14;${anim(a('popIn', 2.4 + i * .4, .35, 'pop'), a('fillGreen', 2.6 + i * .4, .3))}">${ic}</span>`).join('')}</div>
  <div style="position:absolute;top:790px;left:90px;right:90px;height:640px">
    <div style="position:absolute;left:0;right:0;top:0">${result('Concurrent A', 'www.concurrent-a.fr', .5)}</div>
    <div style="position:absolute;left:0;right:0;top:170px">${result('Concurrent B', 'www.concurrent-b.fr', .6)}</div>
    <div style="position:absolute;left:0;right:0;top:340px">${result('Concurrent C', 'www.concurrent-c.fr', .7)}</div>
    <div style="position:absolute;left:0;right:0;top:510px;z-index:3;${anim('rise 1.2s cubic-bezier(.34,1.3,.64,1) 4.6s both')}">${result('Ton entreprise', 'www.ton-site.fr', .9)}</div></div>
  <div style="position:absolute;top:1480px;left:0;right:0;text-align:center"><span class="stamp" style="opacity:1">Aucune position n'est garantie</span></div>
  <style>@keyframes rise{to{transform:translateY(-510px) scale(1.04)}}@keyframes fillGreen{to{background:${P.soft}}}</style>`);
const s1 = ctaEnd(8.1, P, 'travailler ta *visibilité* sur Google', 1.3, 13);
export const html = () => page(P, `${s0}${s1}`);
