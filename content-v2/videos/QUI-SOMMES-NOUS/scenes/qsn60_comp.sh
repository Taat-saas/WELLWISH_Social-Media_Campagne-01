# $1 = 916|45|169 ; sortie /home/claude/qsn/WELLWISH_QuiSommesNous_<nom>.mp4
set -e; f=$1; case $f in 916) nm=9x16;; 45) nm=4x5;; 169) nm=16x9;; esac
cd /home/claude/ww; INFO=$(node -e "import('./edu/reels/QSN60-$f.mjs').then(m=>{m.html();console.log(m.CLIPS.map(c=>c[0]+' '+c[1].toFixed(2)+' '+c[2].toFixed(2)).join(';'));const P=m.PHONE;console.log(P.x,P.y,P.w,P.h);const [a,b]=m.S6;m.TILES.forEach((t,i)=>console.log(t[0],(a+.25+i*.18).toFixed(2),b.toFixed(2),t[1],t[2],t[3],t[4]))})")
SPEC=$(echo "$INFO" | sed -n 1p); read PX PY PW PH <<< "$(echo "$INFO" | sed -n 2p)"
cd /home/claude/qsn; bash composite.sh /home/claude/ww/edu/out/QSN60-${f}_Reel_1080x1920.mp4 /tmp/st60_${f}_0.mp4 "$SPEC" $PX $PY $PW $PH
k=0; echo "$INFO" | sed -n '3,6p' | while read id t0 t1 x y w h; do n=$((k+1)); bash composite.sh /tmp/st60_${f}_$k.mp4 /tmp/st60_${f}_$n.mp4 "$id $t0 $t1" $x $y $w $h 0.04 < /dev/null; k=$n; done
cp /tmp/st60_${f}_4.mp4 WELLWISH_QuiSommesNous_60s_$nm.mp4; echo done $nm
