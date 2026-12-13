import sys
from PIL import Image
id=sys.argv[1]; ts=sys.argv[2].split(',')
ims=[Image.open(f'/home/claude/ww/edu/out/{id}_t{t}.jpg').resize((324,576)) for t in ts]
n=len(ims); cols=min(n,5); rows=(n+cols-1)//cols
W=Image.new('RGB',(324*cols,576*rows),'white')
for i,im in enumerate(ims): W.paste(im,((i%cols)*324,(i//cols)*576))
W.save('/tmp/sheet.jpg',quality=82)
