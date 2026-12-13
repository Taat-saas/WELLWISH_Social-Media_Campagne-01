# Mixage d'un contenu pédagogique : voix Léa + musique (ducking) + bruitages, puis −11,5 LUFS.
# usage : python3 edu/mix.py R1-1   (lit edu/reels/<id>.sfx.json : [["nom", t, gain], ...])
import json, subprocess, sys, re
id = sys.argv[1]; E = 'edu'
meta = json.loads(subprocess.check_output(['node', '-e', f"import('./{E}/reels/{id}.mjs').then(m=>console.log(JSON.stringify(m.meta)))"]))
import os
fx = meta.get('sfx') or json.load(open(f'{E}/reels/{id}.sfx.json'))
tot = meta['total']
ins = ['-i', f'{E}/out/{id}_silent.mp4', '-i', f"{E}/{meta['voice']}", '-stream_loop', '-1', '-ss', str(meta.get('musicOff', 0)), '-i', f"{E}/{meta['music']}"]
flt = [f"[1:a]aresample=48000,adelay=150|150,apad=whole_dur={tot}[v0]", "[v0]asplit[vo][sc]",
       f"[2:a]aresample=48000,loudnorm=I=-14:TP=-2,volume=0.32,afade=t=in:d=0.5,atrim=0:{tot}[m]",
       "[m][sc]sidechaincompress=threshold=0.03:ratio=8:attack=15:release=350[md]"]
lab = []
cta = meta.get('cta')
if cta:  # voix de l'appel à l'action, posée à cta.t
    ins += ['-i', f"{E}/{cta['file']}"]; ms = int(cta['t'] * 1000)
    flt[0] = f"[1:a]aresample=48000,adelay=150|150[va];[3:a]aresample=48000,adelay={ms}|{ms}[vb];[va][vb]amix=inputs=2:duration=longest:normalize=0,apad=whole_dur={tot}[v0]"
off = 4 if cta else 3
for k, (n, t, g) in enumerate(fx):
    ins += ['-i', f'sfx/{n}.mp3']; ms = int(t * 1000)
    flt.append(f"[{k+off}:a]aresample=48000,volume={g},adelay={ms}|{ms}[f{k}]"); lab.append(f'[f{k}]')
flt.append(f"[md][vo]{''.join(lab)}amix=inputs={2+len(lab)}:duration=first:normalize=0,afade=t=out:st={tot-0.6}:d=0.6,loudnorm=I=-11.5:TP=-1:LRA=9[a]")
out = f'{E}/out/{id}_Reel_1080x1920.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(flt), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', str(tot), '-movflags', '+faststart', out], check=True)
r = subprocess.run(['ffmpeg', '-i', out, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
print(out, re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1], 'LUFS')
li = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]); g = -11.5 - li
if abs(g) > .3:
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', out, '-c:v', 'copy', '-af', f'volume={g:.2f}dB,alimiter=limit=0.89:level=false', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out + '.tmp.mp4'], check=True)
    subprocess.run(['mv', out + '.tmp.mp4', out], check=True)
    r = subprocess.run(['ffmpeg', '-i', out, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    print('corrigé :', re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1], 'LUFS')
