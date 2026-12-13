import subprocess,re,sys
for f in sys.argv[1:]:
    r=subprocess.run(['ffmpeg','-i',f'voice/{f}.mp3','-af','silencedetect=n=-32dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]
    d=float(re.search(r'Duration: (\d+):(\d+):([\d.]+)',r).group(3))+60*int(re.search(r'Duration: (\d+):(\d+)',r).group(2))
    s=[0.0]+en; e=st+[d]; segs=[(round(a,2),round(b,2)) for a,b in zip(s,e) if b-a>0.08]
    print(f, ' '.join(f'{a}-{b}' for a,b in segs))
