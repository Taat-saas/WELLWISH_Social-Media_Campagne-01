# usage: composite.sh <base.mp4> <out.mp4> "<clip t0 t1;...>" x y w h   — incruste les écrans réels (clip_*.mp4 de ce dossier) dans un téléphone
base=$1; out=$2; spec=$3; X=$4; Y=$5; WW=$6; HH=$7; cd /home/claude/qsn
python3 -c "
from PIL import Image, ImageDraw
w,h,r=$WW,$HH,int($WW*${8:-0.092})
m=Image.new('L',(w*4,h*4),0); ImageDraw.Draw(m).rounded_rectangle([0,0,w*4-1,h*4-1],r*4,fill=255)
m.resize((w,h),Image.LANCZOS).save('mask_${WW}x${HH}_${8:-p}.png')"
inputs="-i $base -loop 1 -i mask_${WW}x${HH}_${8:-p}.png"; fc=""; prev="[0:v]"; k=2; n=0
IFS=';' read -ra parts <<< "$spec"
for p in "${parts[@]}"; do read id t0 t1 <<< "$p"; dur=$(python3 -c "print($t1-$t0)")
  inputs="$inputs -i $id.mp4"
  fc="$fc[$k:v]scale=$WW:$HH,tpad=stop_mode=clone:stop_duration=30,trim=duration=$dur,setpts=PTS-STARTPTS+$t0/TB,format=rgba[c$n];[c$n][m$n]alphamerge[v$n];"
  fc="$fc${prev}[v$n]overlay=$X:$Y:enable='between(t,$t0,$t1)':eof_action=pass[o$n];"; prev="[o$n]"; k=$((k+1)); n=$((n+1)); done
ms=""; for i in $(seq 0 $((n-1))); do ms="$ms[m$i]"; done
fc="[1:v]format=gray,split=$n$ms;$fc"
ffmpeg -loglevel error -y $inputs -filter_complex "${fc%;}" -map "${prev}" -map 0:a -c:v libx264 -preset veryfast -crf 19 -c:a copy -movflags +faststart $out
