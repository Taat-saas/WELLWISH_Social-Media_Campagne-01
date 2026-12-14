// V2-S05-R1 · WELL LEARN · « C'est quoi une API ? Expliqué avec un serveur de restaurant »
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, RED } from '../lib.mjs';
const S = SERIES.LEARN, W = words('V2-S05-R1'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S05-R1', voice: 'voice/V2-S05-R1.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/app.mp3', musicOff: 85, cover: 3.1,
  sfx: [['whoosh', .05, .45], ['impact', T('Mais'), .4], ['whoosh', T('Imagine') - .1, .45], ['button', T('Toi'), .5], ['button', T('La cuisine'), .5], ['button', T('le serveur'), .5],
    ['whoosh', T('Tu passes'), .45], ['success', T('rapporte'), .45], ['whoosh', T("L'API, c'est") - .1, .45], ['tick', T('ce qu\'on peut'), .5], ['tick', T('et comment'), .5],
    ['whoosh', T('Exemple') - .1, .45], ['notif', T('envoie'), .45], ['success', T('créneau'), .45], ['sigh', T('recopier'), .4], ['whoosh', T('À retenir') - .1, .45],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Enregistre'), .55]] };

const caps = captions(autoCaps(W, { skipUntil: 3.9, until: CT, hl: ['le serveur', 'deux logiciels de', 'à la main', 'une API derrière'] }));
const actor = (ic, name, role, t, x) => `<div style="position:absolute;left:${x}px;top:600px;width:300px;text-align:center;${anim(a('popIn', t, .45, 'pop'))}">
  <div style="height:260px;border-radius:34px;background:#fff;box-shadow:0 16px 40px #12152B1c;display:grid;place-items:center;font-size:130px">${ic}</div>
  <b style="display:block;margin-top:16px;font:800 46px Bricolage">${name}</b><span style="font:600 30px Geist;color:${S.deep}">${role}</span></div>`;
const flyer = (txt, t0, dir) => `<div style="position:absolute;top:${dir > 0 ? 520 : 940}px;left:0;font:700 34px Geist;background:${dir > 0 ? S.a : '#12B76A'};color:#fff;padding:12px 24px;border-radius:999px;white-space:nowrap;${anim(`fly${dir > 0 ? 'R' : 'L'} 2.2s cubic-bezier(.45,0,.55,1) ${t0}s both`)}">${txt}</div>`;
const s0 = scene(0, T('Imagine') - .2, `
  <div style="position:absolute;top:360px;left:0;right:0;text-align:center;font:800 330px Bricolage;letter-spacing:-.05em;color:${S.a};${anim(a('popIn', .1, .5, 'pop'))}">API</div>
  <div style="position:absolute;top:800px;left:0;right:0">${kinetic('Tout le monde en parle. Mais c\'est *quoi* ?', 1.0, S, { size: 90, step: .1 })}</div>`);
const s1 = scene(T('Imagine') - .2, T("L'API, c'est") - .2, `
  <div style="position:absolute;top:330px;left:0;right:0">${kinetic('Imagine un *restaurant*', T('Imagine'), S, { size: 88, step: .12 })}</div>
  ${actor('🙋', 'Toi', 'le client', T('Toi'), 50)}${actor('🤵', 'Le serveur', '?', T('le serveur'), 390)}${actor('👨‍🍳', 'La cuisine', 'un logiciel', T('La cuisine'), 730)}
  ${flyer('📝 ta commande', T('Tu passes'), 1)}${flyer('🍝 ton plat', T('il te rapporte'), -1)}
  <div style="position:absolute;top:1100px;left:0;right:0;text-align:center;font:700 44px Geist;color:#585C78;${anim(a('fadeUp', T('Tu ne vas pas'), .4))}">Tu ne vas jamais en cuisine 🚫</div>
  <style>@keyframes flyR{0%{opacity:0;transform:translateX(120px)}10%{opacity:1}90%{opacity:1}100%{opacity:0;transform:translateX(760px)}}@keyframes flyL{0%{opacity:0;transform:translateX(760px)}10%{opacity:1}90%{opacity:1}100%{opacity:0;transform:translateX(120px)}}</style>`);
const s2 = scene(T("L'API, c'est") - .2, T('Exemple') - .2, `
  <div style="position:absolute;top:330px;left:0;right:0">${kinetic('L\'API, c\'est *ce serveur*', T("L'API, c'est"), S, { size: 96, step: .12 })}</div>
  <div style="position:absolute;top:580px;left:110px;right:110px;background:#fff;border-radius:34px;padding:44px;box-shadow:0 20px 50px #12152B1f;border-top:14px solid ${S.a};${anim(a('zoomIn', T('Une porte'), .5, 'pop'))}">
    <span class="mark" style="color:${S.deep}">📘 Définition</span>
    <p style="font:800 52px/1.15 Bricolage;margin-top:16px">Une porte d'entrée qui permet à <span style="color:${S.a}">deux logiciels</span> de se parler.</p>
    <div style="margin-top:30px;display:flex;flex-direction:column;gap:16px;font:700 38px Geist">
      <div style="${anim(a('fadeRight', T("ce qu'on peut"), .4))}">✓ Ce qu'on peut demander</div><div style="${anim(a('fadeRight', T('et comment'), .4))}">✓ Comment le demander</div></div></div>`);
const app = (ic, name, x, t) => `<div style="position:absolute;left:${x}px;top:560px;width:330px;height:330px;border-radius:34px;background:#fff;box-shadow:0 16px 40px #12152B1c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;${anim(a('popIn', t, .45, 'pop'))}"><span style="font-size:120px">${ic}</span><b style="font:800 40px/1.1 Bricolage;text-align:center">${name}</b></div>`;
const bubble2 = (txt, t, y, c) => `<div style="position:absolute;left:150px;right:150px;top:${y}px;text-align:center;background:${c};color:#fff;font:700 32px Geist;padding:16px;border-radius:20px;${anim(a('popIn', t, .4, 'pop'))}">${txt}</div>`;
const s3 = scene(T('Exemple') - .2, T('À retenir') - .2, `
  <div style="position:absolute;top:330px;left:0;right:0">${kinetic('Exemple *concret*', T('Exemple'), S, { size: 90, step: .12 })}</div>
  ${app('🌐', 'Ton site de réservation', 70, T('ton site'))}${app('📒', 'Ton agenda', 680, T('ton agenda', 1))}
  ${bubble2('→ « Mardi 20 h, libre ? »', T('envoie'), 930, S.a)}${bubble2('← « ✓ Créneau disponible »', T('créneau'), 1030, '#12B76A')}
  <div style="position:absolute;top:1160px;left:110px;right:110px;text-align:center;background:#FFEDEA;border:4px dashed ${RED};border-radius:26px;padding:26px;font:700 42px Geist;${anim(a('popIn', T('Sans API'), .45, 'pop'))}">Sans API ✍️ quelqu'un recopie à la main</div>`);
const s4 = scene(T('À retenir') - .2, CT - .25, `
  <div style="position:absolute;top:470px;left:110px;right:110px;background:#fff;border-radius:34px;padding:50px 44px;box-shadow:12px 12px 0 ${S.a};border:4px solid #12152B;text-align:center;${anim(a('popIn', T('À retenir'), .5, 'pop'))}">
    <span class="mark" style="color:${S.deep}">À retenir</span>
    <p style="font:800 62px/1.12 Bricolage;margin-top:18px">Deux outils « connectés » ? Il y a presque toujours une <span style="background:${S.a};color:#fff;padding:0 12px;border-radius:12px">API</span> derrière.</p></div>`);
const s5 = ctaV2(CT, S, 'faire *parler* tes outils entre eux', ['💾', 'Enregistre pour la prochaine fois'], T('Enregistre') - CT, END);
export const html = () => pageV2('LEARN', 'WebApps, IA & automatisation', `${s0}${s1}${s2}${s3}${s4}${s5}${caps}`);
