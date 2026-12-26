// Rendu d'un contenu pédagogique : node edu/render.mjs R1-1 [--stills 1,5,12]
// → edu/out/<id>_silent.mp4 + <id>_cover.png ; le mixage est fait par edu/mix.py
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
const id = process.argv[2], stills = (process.argv.find(x => x.startsWith('--stills=')) || '').slice(9);
const dir = path.resolve('edu'), mod = await import(`${dir}/reels/${id}.mjs`);
const FPS = 25, M = mod.meta;
fs.mkdirSync(`${dir}/out`, { recursive: true });
const file = `${dir}/reels/_${id}.html`; fs.writeFileSync(file, mod.html());
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const p = await b.newPage({ viewport: { width: M.size?.[0] || 1080, height: M.size?.[1] || 1920 } });
await p.goto('file://' + file); await p.evaluate(() => document.fonts.ready);
const seek = t => p.evaluate(x => document.getAnimations().forEach(a => { a.pause(); a.currentTime = x; }), t * 1000);
if (stills) {
  for (const t of stills.split(',').map(Number)) { await seek(t); await p.screenshot({ path: `${dir}/out/${id}_t${t}.jpg`, type: 'jpeg', quality: 80 }); }
} else {
  const cdp = await p.context().newCDPSession(p);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', `${dir}/out/${id}_silent.mp4`]);
  for (let i = 0; i < Math.round(M.total * FPS); i++) {
    await seek(i / FPS);
    const buf = Buffer.from((await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 92, optimizeForSpeed: true })).data, 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await seek(M.cover); await p.screenshot({ path: `${dir}/out/${id}_cover.png` });
}
await b.close(); console.log('ok', id);
