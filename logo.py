# Original NepaleseInPerth badge logo (drawn with PIL). Usage: python3 logo.py logo.png
from PIL import Image, ImageDraw, ImageFont
import sys
FB="/usr/share/fonts/truetype/freefont/FreeSansBold.ttf"
S=1200; im=Image.new("RGBA",(S,S),(0,0,0,0)); d=ImageDraw.Draw(im)
RED=(200,16,46); BLUE=(0,56,147); NAVY=(14,22,48); GOLD=(246,196,83); W=(255,255,255)
d.ellipse([0,0,S,S],fill=RED); d.ellipse([40,40,S-40,S-40],fill=W); d.ellipse([62,62,S-62,S-62],fill=NAVY)
# sun (Perth sunset) and Himalaya peaks
d.ellipse([700,250,900,450],fill=GOLD)
peaks=[(150,760),(380,420),(470,520),(600,300),(760,560),(860,470),(1050,760)]
d.polygon(peaks,fill=W)
d.polygon([(380,420),(330,500),(420,480)],fill=(210,220,240)); d.polygon([(600,300),(540,410),(640,380)],fill=(210,220,240))
# Swan River wave
for i,c in enumerate([BLUE,(40,110,210)]):
    y=780+i*45; d.chord([150,y-60,1050,y+80],0,180,fill=c)
def ctext(y,s,sz,col):
    f=ImageFont.truetype(FB,sz); d.text(((S-d.textlength(s,font=f))/2,y),s,font=f,fill=col)
ctext(175,"NEPALESE",108,W)
ctext(905,"IN PERTH",110,GOLD)
im.save(sys.argv[1])
