// V2-S01-M3 · WELL TIPS · Motion Post · « Ton numéro est-il cliquable ? » (voix de Léa)
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, RED, GREEN } from '../lib.mjs';
const S = SERIES.TIPS, W = words('V2-S01-M3'), T = (p, n) => at(W, p, n);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end, OUT = T('Un lien') - .15;
export const meta = { id: 'V2-S01-M3', voice: 'voice/V2-S01-M3.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/web.mp3', musicOff: 45, cover: 2.6,
  sfx: [['whoosh', .05, .45], ['clicks', T('sélectionner'), .4], ['clicks', T('copier'), .4], ['clicks', T('coller'), .4], ['sigh', T('abandonne'), .45], ['whoosh', OUT, .45], ['success', T('réglé'), .5],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Vérifie'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 3, until: CT, hl: ['il abandonne.'] }));
const phone = (inner, t, extra = '') => `<div style="position:absolute;left:290px;top:520px;width:500px;height:700px;border-radius:60px;background:#12152B;padding:22px;${anim(a('popIn', t, .45, 'pop'), extra)}"><div style="width:100%;height:100%;border-radius:42px;background:#fff;padding:40px 34px;position:relative">${inner}</div></div>`;
const bad = `<b style="font:800 40px Bricolage">Contact</b><p style="font:600 30px Geist;color:#585C78;margin-top:18px">Appelez-nous :</p>
  <p style="font:700 40px GeistMono;margin-top:10px"><span style="--c:#315CFF44;border-radius:8px;${anim(a('fillBox', T('sélectionner'), .5))}">01 23 45 67 89</span></p>
  ${[['Copier', T('copier')], ['Coller', T('coller')]].map(([x, tt], i) => `<span style="position:absolute;left:${40 + i * 180}px;top:300px;background:#12152B;color:#fff;font:700 28px Geist;border-radius:14px;padding:12px 20px;${anim(a('popIn', tt, .3, 'pop'))}">${x}</span>`).join('')}
  <div style="position:absolute;left:0;right:0;bottom:70px;text-align:center;font:800 54px Bricolage;color:${RED};${anim(a('popIn', T('abandonne'), .4, 'pop'))}">✗ Abandon</div>`;
const good = `<b style="font:800 40px Bricolage">Contact</b><p style="font:600 30px Geist;color:#585C78;margin-top:18px">Une question ?</p>
  <div style="margin-top:40px;background:${GREEN};color:#fff;border-radius:999px;padding:30px;text-align:center;font:800 50px Bricolage;${anim(a('popIn', T('lien'), .4, 'pop'), a('pulse', T('réglé'), 1, 'ease-in-out', '3 both'))}">📞 Appeler</div>
  <p style="font:600 26px GeistMono;color:#585C78;margin-top:24px;text-align:center;${anim(a('fadeUp', T('tel'), .4))}">&lt;a href="tel:…"&gt;</p>
  <div style="position:absolute;left:0;right:0;bottom:70px;text-align:center;font:800 54px Bricolage;color:${GREEN};${anim(a('popIn', T('réglé'), .4, 'pop'))}">✓ 1 geste</div>`;
const s0 = scene(0, CT - .25, `<div style="position:absolute;top:300px;left:0;right:0;${anim(a('scOut', OUT, .3, 'in', 'forwards'))}">${kinetic('Ton numéro est-il *cliquable* ?', .1, S, { size: 88, step: .1 })}</div>
  <div style="position:absolute;top:300px;left:0;right:0">${kinetic('Un lien « tel » = *réglé*', T('Un lien'), S, { size: 88, step: .1 })}</div>
  ${phone(bad, T('Sur mobile'), a('scOut', OUT, .35, 'in', 'forwards'))}<div style="position:absolute;inset:0;${anim(a('fadeIn', OUT + .1, .3))}">${phone(good, OUT + .1)}</div>`);
const s1 = ctaV2(CT, S, 'créer un site qui donne *envie* de te contacter', ['📱', 'Vérifie le tien maintenant'], T('Vérifie') - CT, END);
export const html = () => pageV2('TIPS', 'Sites, UX & conversion', `${s0}${s1}${caps}`);
