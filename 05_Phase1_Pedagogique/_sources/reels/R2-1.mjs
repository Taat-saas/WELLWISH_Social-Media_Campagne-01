// R2-1 · « Le test des 5 secondes » — Pilier 02 (orange)
import { PILIERS, ctaEnd, a, anim, scene, kinetic, captions, checklist, signoff, page, browser, ticker, stamp, character, bubble, RED, GREEN } from '../lib.mjs';
const P = PILIERS[2];
export const meta = { id: 'R2-1', voice: 'voice/R2-1.mp3', total: 39.5, cta: { t: 32.2, file: 'voice/cta/R2-1.mp3' }, sfx: [['whoosh',.05,.5],['tick',.2,.4],['tick',1.2,.4],['tick',2.2,.4],['tick',3.2,.4],['whoosh',3.9,.45],['sigh',8.1,.5],['whoosh',10.1,.5],['impact',10.6,.45],['notif',13.2,.5],['whoosh',14.65,.45],['button',18.75,.5],['button',19.69,.5],['button',20.26,.5],['whoosh',21.35,.45],['typing',22.3,.35],['success',23.0,.45],['button',25.4,.5],['whoosh',27.9,.45],['whoosh',32.0,.45],['button',33.6,.5],['notif',36.3,.55]], music: '../mus/web.mp3', musicOff: 20, cover: 2.6 };
const S = [0, 3.95, 9.9, 14.7, 21.4, 27.95, 32.0];

const caps = captions([
  ['Souvent, il lit :', 4.34, 5.6], ['« Solutions innovantes pour votre réussite. »', 5.69, 7.9],
  ['Et il ne sait toujours pas <span>ce que tu vends</span>.', 8.03, 9.85],
  ['Conséquence : il repart.', 10.07, 11.75], ['Pas parce que ton offre est mauvaise,', 11.84, 13.1], ['mais parce qu\'elle <span>n\'est pas claire</span>.', 13.1, 14.65],
  ['Fais le test des <span>3 questions</span>.', 14.85, 16.4], ['En haut de ta page, un inconnu doit comprendre :', 16.5, 18.65],
  ['ce que tu fais,', 18.75, 19.6], ['pour qui,', 19.69, 20.2], ['et quoi faire ensuite.', 20.26, 21.35],
  ['Exemple :', 21.54, 22.15], ['Clair, concret, <span>actionnable</span>.', 26.07, 27.9],
  ['Un bon site ne cherche pas à impressionner.', 28.09, 30.2], ['Il cherche à être <span>compris</span>.', 30.31, 31.8],
]);

const timer = (t) => `<div style="position:absolute;right:120px;top:250px;width:150px;height:150px;border-radius:50%;background:#fff;box-shadow:0 14px 34px #12152B22;display:grid;place-items:center;z-index:5;${anim(a('popIn', t, .4, 'pop'))}">
  <svg width="150" height="150" viewBox="0 0 100 100" style="position:absolute;transform:rotate(-90deg)"><circle cx="50" cy="50" r="42" fill="none" stroke="${P.soft}" stroke-width="9"/><circle cx="50" cy="50" r="42" fill="none" stroke="${P.a}" stroke-width="9" pathLength="1" style="stroke-dasharray:1;${anim(a('draw', t, 4.6, 'lin'))}"/></svg>
  <b style="font:800 60px Bricolage;position:relative">${ticker([['5', t], ['4', t + 1], ['3', t + 2], ['2', t + 3], ['1', t + 4]])}</b></div>`;

const vague = `<div style="height:300px;border-radius:20px;background:linear-gradient(135deg,#E6E8F0,#F4F5F9);display:grid;place-items:center;text-align:center;padding:30px">
  <b style="font:800 54px/1.1 Bricolage;color:#585C78;letter-spacing:-.02em">Solutions innovantes pour votre réussite</b></div>
  <div style="display:flex;gap:20px;margin-top:40px">${[1, 2, 3].map(() => '<div style="flex:1;height:180px;border-radius:18px;background:#F0F1F6"></div>').join('')}</div>
  <p style="margin-top:40px;height:18px;width:90%;border-radius:9px;background:#EEF0F5"></p><p style="margin-top:18px;height:18px;width:70%;border-radius:9px;background:#EEF0F5"></p>`;

const s0 = scene(S[0], S[1], `
  ${timer(.2)}
  <div style="position:absolute;top:520px;left:0;right:0">${kinetic('Un visiteur arrive. Il a *5 secondes.*', .15, P, { size: 104, step: .1 })}</div>
  <div style="position:absolute;top:900px;left:0;right:0">${kinetic('Qu\'est-ce qu\'il comprend ?', 2.9, P, { size: 76, step: .08 })}</div>`);

const s1 = scene(S[1], S[2], `
  ${browser(4.0, P, vague, { y: 300, h: 900 })}
  ${bubble('… donc ils font quoi ?', 8.0, { x: 330, y: 1060, w: 560 })}`);

const s2 = scene(S[2], S[3], `
  <div style="position:absolute;left:0;right:0;top:330px;text-align:center;font:800 200px Bricolage;color:${P.a};${anim(a('popIn', 10.1, .45, 'pop'))}">←</div>
  <div style="position:absolute;left:0;right:0;top:580px;text-align:center;font:800 84px Bricolage;letter-spacing:-.03em;${anim(a('popIn', 10.6, .45, 'pop'))}">Il repart.</div>
  <div style="position:absolute;left:120px;right:120px;top:780px;display:flex;flex-direction:column;gap:26px">
    <div class="pill ok" style="${anim(a('slideIn', 11.9, .5, 'pop'))}"><span class="pi">✓</span>Ton offre est bonne</div>
    <div class="pill ko" style="${anim(a('slideIn', 13.2, .5, 'pop'))}"><span class="pi">✕</span>Ton message est flou</div></div>`);

const q = (txt, t, i) => `<div style="display:flex;align-items:center;gap:26px;font:700 56px Geist;${anim(a('fadeRight', t, .4))}"><b style="width:96px;height:96px;border-radius:26px;background:${P.a};color:#fff;display:grid;place-items:center;font:800 54px Bricolage;flex:none">${i}</b>${txt}</div>`;
const s3 = scene(S[3], S[4], `
  <div style="position:absolute;top:320px;left:0;right:0">${kinetic('Le test des *3 questions*', 14.9, P, { size: 96, step: .1 })}</div>
  <div style="position:absolute;top:620px;left:120px;right:80px;display:flex;flex-direction:column;gap:44px">
    ${q('Ce que tu fais ?', 18.75, 1)}${q('Pour qui ?', 19.69, 2)}${q('Et ensuite ?', 20.26, 3)}</div>`);

const clear = `<div style="padding:10px 6px"><b style="display:block;font:800 60px/1.05 Bricolage;letter-spacing:-.03em">${'Plombier chauffagiste à Lyon'.split(' ').map((w, i) => `<span style="display:inline-block;${anim(a('wordUp', 22.3 + i * .12, .4))}">${w}&nbsp;</span>`).join('')}</b>
  <p style="margin-top:24px;font:600 42px Geist;color:#585C78;${anim(a('fadeUp', 23.8, .4))}">Dépannage en 24 h</p>
  <div style="margin-top:40px;display:inline-block;background:${P.a};color:#fff;font:700 40px Geist;padding:22px 40px;border-radius:999px;${anim(a('popIn', 25.4, .4, 'pop'))}">📞 Appelez-nous</div></div>`;
const tag = (txt, t, x, y) => `<div style="position:absolute;left:${x}px;top:${y}px;display:flex;align-items:center;gap:12px;background:#fff;border-radius:999px;padding:12px 22px 12px 12px;font:700 32px Geist;box-shadow:0 10px 26px #12152B22;z-index:5;${anim(a('popIn', t, .4, 'pop'))}"><b style="width:46px;height:46px;border-radius:50%;background:${GREEN};color:#fff;display:grid;place-items:center">✓</b>${txt}</div>`;
const s4 = scene(S[4], S[5], `
  <div style="position:absolute;top:270px;left:0;right:0;text-align:center">${stamp('Exemple fictif', 21.6)}</div>
  ${browser(21.7, P, clear, { y: 360, h: 640, url: 'www.plombier-exemple.fr' })}
  ${tag('Quoi', 22.9, 640, 330)}${tag('Où, pour qui', 23.6, 600, 990)}${tag('Et ensuite', 25.6, 120, 990)}`);

const s5 = scene(S[5], S[6], `
  <div style="position:absolute;top:420px;left:0;right:0">${kinetic('Être *compris* avant d\'impressionner.', 28.1, P, { size: 100, step: .1 })}</div>`);
const s6 = ctaEnd(32.2, P, 'créer un site clair, qui donne *envie* de te contacter', 4.4, 38.4);

export const html = () => page(P, `${s0}${s1}${s2}${s3}${s4}${s5}${s6}${caps}`);
