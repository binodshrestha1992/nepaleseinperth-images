# Usage: python3 horo.py OUT.png "शीर्ष मिति" rashifal.json   (json: list of 12 strings in order Mesh..Meen)
from PIL import Image, ImageDraw, ImageFont
import sys, json, random
FB="/usr/share/fonts/truetype/freefont/FreeSansBold.ttf"; FR="/usr/share/fonts/truetype/freefont/FreeSans.ttf"
out,date,src=sys.argv[1],sys.argv[2],sys.argv[3]
texts=json.load(open(src))
names=["मेष","वृष","मिथुन","कर्कट","सिंह","कन्या","तुला","वृश्चिक","धनु","मकर","कुम्भ","मीन"]
syms="♈♉♊♋♌♍♎♏♐♑♒♓"
W,H=1080,1350
im=Image.new("RGB",(W,H),(18,24,58)); d=ImageDraw.Draw(im)
random.seed(date)
for _ in range(90):
    x,y=random.randint(0,W),random.randint(40,H); r=random.choice([1,1,2]); d.ellipse([x-r,y-r,x+r,y+r],fill=(120,130,170))
d.rectangle([0,0,W,18],fill=(200,16,46)); d.rectangle([0,18,W,28],fill=(0,56,147))
GOLD=(240,190,90); CREAM=(250,236,200)
def ctext(y,s,f,fill):
    d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=fill)
ctext(50,"आजको राशिफल",ImageFont.truetype(FB,76),"white")
ctext(150,date,ImageFont.truetype(FR,38),CREAM)
fn=ImageFont.truetype(FB,34); ft=ImageFont.truetype(FR,28); fs=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",34)
def wrap(s,f,w):
    words=s.split(); lines=[]; cur=""
    for wd in words:
        t=(cur+" "+wd).strip()
        if d.textlength(t,font=f)<=w: cur=t
        else: lines.append(cur); cur=wd
    lines.append(cur); return lines
cw,ch=470,160; x0=[50,560]; y0=225
for i in range(12):
    col,row=i%2,i//2; x=x0[col]; y=y0+row*(ch+12)
    d.rounded_rectangle([x,y,x+cw,y+ch],radius=18,fill=(30,40,86),outline=(70,80,130),width=2)
    d.text((x+20,y+14),syms[i],font=fs,fill=GOLD)
    d.text((x+66,y+12),names[i],font=fn,fill=GOLD)
    ty=y+62
    for l in wrap(texts[i],ft,cw-40)[:3]:
        d.text((x+20,ty),l,font=ft,fill=CREAM); ty+=34
ctext(1298,"NepaleseInPerth  ·  मनोरञ्जनका लागि मात्र",ImageFont.truetype(FB,28),GOLD)
im.save(out)
