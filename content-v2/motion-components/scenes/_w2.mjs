// Briques communes semaine 2 (production du 26/12)
import { a, anim, RED, GREEN } from '../lib.mjs';
export { title, card, notif, step, icon, centerIcon, label, tagIllus } from './_w1.mjs';
// maquette de page web simple (cadre navigateur)
export const page = (t, inner, { y = 520, h = 560, url = 'www.ton-site.fr', exit } = {}) => `<div style="position:absolute;left:110px;right:110px;top:${y}px;height:${h}px;border-radius:30px;background:#fff;box-shadow:0 24px 60px #12152B26;overflow:hidden;${anim(a('popIn', t, .45, 'pop'), ...(exit ? [a('scOut', exit, .35, 'in', 'forwards')] : []))}">
  <div style="height:56px;background:#EEF0F5;display:flex;align-items:center;gap:10px;padding:0 22px"><i style="width:14px;height:14px;border-radius:50%;background:#F04438"></i><i style="width:14px;height:14px;border-radius:50%;background:#FFC83D"></i><i style="width:14px;height:14px;border-radius:50%;background:#12B76A"></i><span style="margin-left:14px;font:500 22px GeistMono;color:#585C78">${url}</span></div>
  <div style="padding:34px 40px;position:relative;height:${h - 56}px">${inner}</div></div>`;
export const chip = (txt, t, { bg = '#12152B', fg = '#fff' } = {}) => `<span style="display:inline-block;margin:8px;padding:16px 28px;border-radius:999px;background:${bg};color:${fg};font:700 36px Geist;${anim(a('popIn', t, .35, 'pop'))}">${txt}</span>`;
export const row = (html, y) => `<div style="position:absolute;top:${y}px;left:60px;right:60px;text-align:center">${html}</div>`;
export const red = (txt, t, y, size = 56) => `<div style="position:absolute;top:${y}px;left:60px;right:60px;text-align:center;font:800 ${size}px/1.1 Bricolage;color:${RED};${anim(a('popIn', t, .4, 'pop'))}">${txt}</div>`;
export const green = (txt, t, y, size = 52) => `<div style="position:absolute;top:${y}px;left:60px;right:60px;text-align:center;font:800 ${size}px/1.1 Bricolage;color:${GREEN};${anim(a('popIn', t, .4, 'pop'))}">${txt}</div>`;
export const kinAt = (html, y = 300) => `<div style="position:absolute;top:${y}px;left:0;right:0">${html}</div>`;
