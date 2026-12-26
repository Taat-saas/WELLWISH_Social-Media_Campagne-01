import { chromium } from 'playwright'; import fs from 'fs';
import { pageV2, SERIES } from '/home/claude/ww/edu/lib.mjs';
const C = [['PROD-TRACKNPROFIT', 'Tracknprofit', `<span style="display:inline-flex;align-items:center;gap:18px"><b style="width:88px;height:88px;border-radius:24px;background:#fff;display:grid;place-items:center;font-size:52px">📈</b><b style="font:800 78px Bricolage;color:#fff">TracknProfit</b></span>`, 'Ton <span style="background:#7C5CFF;padding:0 16px;border-radius:16px;white-space:nowrap">vrai profit</span>, enfin visible', '_tnp_screen.png'],
  ['PROD-INZO', 'inzo', `<span style="display:inline-flex;align-items:baseline"><b style="font:800 96px Bricolage;color:#fff;letter-spacing:-.04em">inzo</b><i style="width:22px;height:22px;border-radius:50%;background:#C8662B;margin-left:6px"></i></span>`, 'Tes locations, <span style="background:#C8662B;padding:0 16px;border-radius:16px;white-space:nowrap">en direct</span>', '_inzo_screen.png']];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
for (const [id, name, logo, hook, scr] of C) {
  const body = `<div style="position:absolute;top:290px;left:0;right:0;text-align:center">${logo}</div>
<div style="position:absolute;top:440px;left:60px;right:60px;text-align:center;font:800 92px/1.04 Bricolage;color:#fff;letter-spacing:-.03em">${hook}</div>
<div style="position:absolute;left:290px;top:760px;width:500px;height:760px;border-radius:56px;background:#0B0E24;border:3px solid #3A4170;padding:14px;box-shadow:0 40px 90px #000a"><div style="width:100%;height:100%;border-radius:42px;overflow:hidden;background:url(${scr}) center top / 100% auto no-repeat"></div></div>
<div style="position:absolute;top:1560px;left:0;right:0;text-align:center;font:600 28px GeistMono;letter-spacing:.1em;color:#B9C2E8">NOS RÉALISATIONS · UNE CRÉATION WELLWISH</div>`;
  fs.writeFileSync('/home/claude/ww/edu/reels/_cov.html', pageV2('LAB', 'Nos réalisations · ' + name, body));
  await p.goto('file:///home/claude/ww/edu/reels/_cov.html'); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `/home/claude/ww/edu/out/v2/${id}_couverture.png` }); }
await b.close(); console.log('ok');
