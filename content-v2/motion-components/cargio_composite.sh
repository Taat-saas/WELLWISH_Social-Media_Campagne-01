# usage: composite.sh <base.mp4> <out.mp4> "<B t0 t1;A t0 t1;...>"  — incruste les écrans réels (clips/clip_X.mp4) dans le téléphone (x=566,y=400)
base=$1; out=$2; spec=$3; cd /home/claude/cargio
inputs="-i $base -loop 1 -i mask.png"; fc=""; prev="[0:v]"; k=2; n=0
IFS=';' read -ra parts <<< "$spec"
for p in "${parts[@]}"; do read id t0 t1 <<< "$p"; dur=$(python3 -c "print($t1-$t0)")
  inputs="$inputs -i clip_$id.mp4"
  fc="$fc[$k:v]tpad=stop_mode=clone:stop_duration=30,trim=duration=$dur,setpts=PTS-STARTPTS+$t0/TB,format=rgba[c$n];[c$n][m$n]alphamerge[v$n];"
  fc="$fc${prev}[v$n]overlay=566:400:enable='between(t,$t0,$t1)':eof_action=pass[o$n];"; prev="[o$n]"; k=$((k+1)); n=$((n+1)); done
ms=""; for i in $(seq 0 $((n-1))); do ms="$ms[m$i]"; done
fc="[1:v]format=gray,split=$n$ms;$fc"
ffmpeg -loglevel error -y $inputs -filter_complex "${fc%;}" -map "${prev}" -map 0:a -c:v libx264 -preset veryfast -crf 19 -c:a copy -movflags +faststart $out
