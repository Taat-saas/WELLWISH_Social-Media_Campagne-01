import { chromium } from 'playwright'; import fs from 'fs';
import { pageV2 } from '/home/claude/ww/edu/lib.mjs';
const [id, title, hi, hiBg, hiFg, img, name, screen, sector] = process.argv.slice(2);
const body = `<div style="position:absolute;top:300px;left:60px;right:60px;text-align:center;font:800 88px/1.05 Bricolage;color:#fff;letter-spacing:-.03em">${title}<br>ce qu'on te <span style="background:${hiBg};color:${hiFg};padding:0 16px;border-radius:16px;white-space:nowrap">${hi}</span></div>
<div style="position:absolute;left:310px;top:600px;width:460px;height:900px;border-radius:60px;background:#0B0E24;border:3px solid #3A4170;padding:14px;box-shadow:0 40px 90px #000a"><div style="width:100%;height:100%;border-radius:46px;overflow:hidden;background:url(${screen}) center / cover"></div></div>
<div style="position:absolute;left:40px;top:1180px;width:330px;transform:rotate(-4deg)"><img src="${img}" style="width:330px;display:block;filter:drop-shadow(6px 0 0 #fff) drop-shadow(-6px 0 0 #fff) drop-shadow(0 6px 0 #fff) drop-shadow(0 -6px 0 #fff) drop-shadow(0 18px 30px #0008)"><div style="position:absolute;left:30px;bottom:-16px;padding:9px 20px;border-radius:999px;background:#fff;font:800 28px Bricolage;color:${hiFg}">${name}</div></div>
<div style="position:absolute;top:1570px;left:0;right:0;text-align:center;font:600 28px GeistMono;letter-spacing:.1em;color:#B9C2E8">SÉRIE MÉTIERS · EXEMPLE ILLUSTRATIF</div>`;
fs.writeFileSync('/home/claude/ww/edu/reels/_cov.html', pageV2('LAB', `Métiers · ${sector}`, body, '.sbadge{display:none!important}'));
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file:///home/claude/ww/edu/reels/_cov.html'); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `/home/claude/ww/edu/out/v2/${id}_couverture.png` }); await b.close(); console.log('ok');
