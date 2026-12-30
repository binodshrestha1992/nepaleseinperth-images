import os
# Usage: python3 carousel.py OUTDIR carousel.json "9 Dec 2026"
# carousel.json: [{"id":"02","cat":"NEPAL ELECTIONS","theme":"nepal|aus|world",
#                  "slides":[{"title":"...","points":["...","..."]}, ...], "source":"Nepal News"}]
# Writes OUTDIR/post-<id>-2.png, -3.png ... (slide 1 is the make.py cover post-<id>.png)
# plus a final "Follow & share" slide. All original graphics, 1080x1080, same style as make.py.
from PIL import Image, ImageDraw, ImageFont
import sys, json, textwrap
B="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; R="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
RED=(200,16,46); BLUE=(0,56,147); CREAM=(250,246,238); DARK=(20,28,48); GREY=(60,66,84)
out,src,DATE=sys.argv[1:4]
def acc(theme): return RED if theme=="nepal" else (BLUE if theme=="aus" else (0,120,110))
def frame(it,k,n):
    im=Image.new("RGB",(1080,1080),CREAM); d=ImageDraw.Draw(im)
    d.rectangle([0,0,1080,22],fill=RED); d.rectangle([0,22,1080,34],fill=BLUE)
    a=acc(it["theme"]); f=ImageFont.truetype(B,30); tw=d.textlength(it["cat"],font=f)
    d.rounded_rectangle([80,90,80+tw+44,144],radius=27,fill=a); d.text((102,97),it["cat"],font=f,fill="white")
    pg=f"{k}/{n}"; fp=ImageFont.truetype(B,30); d.text((1000-d.textlength(pg,font=fp),100),pg,font=fp,fill=GREY)
    # dots
    for i in range(n):
        x=540-(n-1)*18+i*36; c=a if i==k-1 else (200,200,210); d.ellipse([x-8,1040-8,x+8,1040+8],fill=c)
    ff=ImageFont.truetype(B,30); d.text((80,980),"NepaleseInPerth",font=ff,fill=RED)
    d.text((80+d.textlength("NepaleseInPerth  ",font=ff),980),"| "+DATE,font=ImageFont.truetype(R,30),fill=DARK)
    # side accent
    d.rectangle([0,180,14,940],fill=a)
    return im,d,a
def wrapw(d,s,f,w):
    out=[]; cur=""
    for wd in s.split():
        t=(cur+" "+wd).strip()
        if d.textlength(t,font=f)<=w or not cur: cur=t
        else: out.append(cur); cur=wd
    return out+[cur]
for it in json.load(open(src)):
    n=len(it["slides"])+2
    for k,sl in enumerate(it["slides"],2):
        im,d,a=frame(it,k,n)
        size=76
        while size>44:
            ft=ImageFont.truetype(B,size); tl=wrapw(d,sl["title"],ft,900)
            if len(tl)<=3: break
            size-=6
        y=200
        for l in tl: d.text((80,y),l,font=ft,fill=DARK); y+=int(size*1.18)
        d.rectangle([80,y+16,200,y+26],fill=RED); y+=66
        pts=sl.get("points",[])
        for ps in (46,42,38,34,30):
            fpnt=ImageFont.truetype(R,ps)
            h=sum(len(wrapw(d,p,fpnt,800))*int(ps*1.3)+24 for p in pts)
            if y+h<=950: break
        for j,p in enumerate(pts,1):
            lines=wrapw(d,p,fpnt,800)
            d.ellipse([80,y+4,80+ps+14,y+ps+18],fill=a); s=str(j); fn=ImageFont.truetype(B,int(ps*0.7))
            d.text((80+(ps+14)/2-d.textlength(s,font=fn)/2,y+8),s,font=fn,fill="white")
            for l in lines: d.text((170,y),l,font=fpnt,fill=GREY); y+=int(ps*1.3)
            y+=24
        _lg=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"logo.png")).convert("RGBA").resize((120,120)); im.paste(_lg,(920,930),_lg)
        im.save(f"{out}/post-{it['id']}-{k}.png")
    # final slide
    im,d,a=frame(it,n,n)
    ft=ImageFont.truetype(B,80); y=300
    ask=it.get("ask")  # growth rule 30 Dec: "Save this" + one easy comment question
    if ask: y=230
    for l in (["Save this for later"] if ask else ["Found this useful?"]): d.text((540-d.textlength(l,font=ft)/2,y),l,font=ft,fill=DARK); y+=110
    fs=ImageFont.truetype(R,48)
    if ask:
        fq=ImageFont.truetype(B,50)
        for l in wrapw(d,ask,fq,860): d.text((540-d.textlength(l,font=fq)/2,y),l,font=fq,fill=a); y+=66
        y+=10
        for l in ["Tell us in the comments","Follow NepaleseInPerth for more"]:
            d.text((540-d.textlength(l,font=fs)/2,y),l,font=fs,fill=GREY); y+=66
    else:
        for l in ["Share it with friends and follow","NepaleseInPerth for daily updates"]:
            d.text((540-d.textlength(l,font=fs)/2,y),l,font=fs,fill=GREY); y+=66
    btn="Save + Follow" if ask else "Follow + Share"
    d.rounded_rectangle([300,y+40,780,y+140],radius=50,fill=RED); fb=ImageFont.truetype(B,46)
    d.text((540-d.textlength(btn,font=fb)/2,y+64),btn,font=fb,fill="white")
    if it.get("source"):
        fsrc=ImageFont.truetype(R,32); l="Source: "+it["source"]
        for ln in wrapw(d,l,fsrc,880): d.text((540-d.textlength(ln,font=fsrc)/2,y+200),ln,font=fsrc,fill=GREY); y+=42
    _lg=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"logo.png")).convert("RGBA").resize((120,120)); im.paste(_lg,(920,930),_lg)
    im.save(f"{out}/post-{it['id']}-{n}.png")
print("ok")
