# usage: comp.sh base out "clip t0 t1 X Y W H radius;..."  (clips = <clip>.mp4 dans /home/claude/prod)
base=$1; out=$2; spec=$3; cd /home/claude/prod
inputs="-i $base"; fc=""; prev="[0:v]"; k=1; n=0
IFS=';' read -ra parts <<< "$spec"
for p in "${parts[@]}"; do read id t0 t1 X Y W H R <<< "$p"; dur=$(python3 -c "print(round($t1-$t0,3))")
  m=mask_${W}x${H}_$R.png; [ -f $m ] || python3 -c "
from PIL import Image, ImageDraw
w,h,r=$W,$H,$R
m=Image.new('L',(w*4,h*4),0); ImageDraw.Draw(m).rounded_rectangle([0,0,w*4-1,h*4-1],r*4,fill=255)
m.resize((w,h),Image.LANCZOS).save('$m')"
  inputs="$inputs -i $id.mp4 -loop 1 -i $m"
  fc="$fc[$k:v]scale=$W:$H,tpad=stop_mode=clone:stop_duration=30,trim=duration=$dur,setpts=PTS-STARTPTS+$t0/TB,format=rgba[c$n];[$((k+1)):v]format=gray,trim=duration=$dur,setpts=PTS-STARTPTS+$t0/TB[m$n];[c$n][m$n]alphamerge[v$n];"
  fc="$fc${prev}[v$n]overlay=$X:$Y:enable='between(t,$t0,$t1)':eof_action=pass[o$n];"; prev="[o$n]"; k=$((k+2)); n=$((n+1)); done
ffmpeg -loglevel error -y $inputs -filter_complex "${fc%;}" -map "${prev}" -map 0:a -c:v libx264 -preset veryfast -crf 19 -c:a copy -movflags +faststart $out < /dev/null
