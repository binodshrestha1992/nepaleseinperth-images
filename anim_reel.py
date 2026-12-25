# Usage: python3 anim_reel.py OUT.mp4 spec.json [--no-voice]
# Frame-by-frame MOTION-GRAPHICS reel (1080x1920, 30 fps): animated text, counters, donut charts,
# check-lists, moving background shapes, fade/slide transitions. All visuals are original (drawn with PIL),
# narration = Piper TTS Nepali voice (OpenSLR 43, CC BY-SA 4.0), music = original generated pad (voice.py).
# spec: {"scenes":[
#   {"type":"title","tag":"WORK RIGHTS","title":"...","say":"..."},
#   {"type":"counter","prefix":"$","value":3.18,"decimals":2,"suffix":" billion","label":"...","say":"..."},
#   {"type":"donut","pct":66,"big":"2 / 3","label":"...","say":"..."},
#   {"type":"checklist","title":"...","items":["..",".."],"say":"..."},
#   {"type":"cta","text":"...","note":"small print","say":"..."}]}
from PIL import Image, ImageDraw, ImageFont
import sys, os, json, math, subprocess, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import voice
FB="/usr/share/fonts/truetype/freefont/FreeSansBold.ttf"; FR="/usr/share/fonts/truetype/freefont/FreeSans.ttf"
W,H,FPS=1080,1920,30
RED=(200,16,46); BLUE=(0,56,147); NAVY=(14,22,48); GOLD=(246,196,83); WHITE=(255,255,255); MINT=(64,190,140)
out,src=sys.argv[1:3]; S=json.load(open(src)); VOICED="--no-voice" not in sys.argv
tmp=tempfile.mkdtemp()
_fc={}
def F(path,size):
    k=(path,size)
    if k not in _fc: _fc[k]=ImageFont.truetype(path,size)
    return _fc[k]
def clamp(x): return max(0.0,min(1.0,x))
def ease(x): x=clamp(x); return 1-(1-x)**3
def back(x):
    x=clamp(x); c=1.70158; return 1+(c+1)*(x-1)**3+c*(x-1)**2
def wrap(d,s,f,w):
    lines=[]; cur=""
    for wd in s.split():
        t=(cur+" "+wd).strip()
        if d.textlength(t,font=f)<=w or not cur: cur=t
        else: lines.append(cur); cur=wd
    return lines+[cur]
def text_c(d,y,s,f,fill,w=900,lh=1.3):
    for l in wrap(d,s,f,w):
        d.text(((W-d.textlength(l,font=f))/2,y),l,font=f,fill=fill); y+=int(f.size*lh)
    return y
def lerp(a,b,t): return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))
LOGO=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"logo.png")).convert("RGBA")
LOGO_S=LOGO.resize((130,130),Image.LANCZOS); _lc={}
def logo_at(sz):
    if sz not in _lc: _lc[sz]=LOGO.resize((sz,sz),Image.LANCZOS)
    return _lc[sz]
BG=Image.new("RGB",(W,H))
_d=ImageDraw.Draw(BG)
for y in range(H): _d.line([(0,y),(W,y)],fill=lerp((10,18,52),(28,44,110),y/H))
def background(t):
    im=BG.copy(); d=ImageDraw.Draw(im,"RGBA")
    for i,(cx,cy,r,sp,col) in enumerate([(200,300,260,0.25,(200,16,46,40)),(900,700,320,0.18,(246,196,83,28)),(300,1500,380,0.12,(0,120,255,30)),(850,1650,200,0.3,(255,255,255,18))]):
        x=cx+80*math.sin(t*sp+i); y=cy+60*math.cos(t*sp*1.3+i)
        d.ellipse([x-r,y-r,x+r,y+r],fill=col)
    d.rectangle([0,0,W,24],fill=RED); d.rectangle([0,24,W,36],fill=BLUE)
    f=F(FB,40); s="NepaleseInPerth"; d.text(((W-d.textlength(s,font=f))/2,1830),s,font=f,fill=GOLD)
    im.paste(LOGO_S,(W-170,60),LOGO_S)
    return im
def layer(): im=Image.new("RGBA",(W,H),(0,0,0,0)); return im,ImageDraw.Draw(im)
def scene_title(sc,t,d):
    f=F(FB,46); tw=d.textlength(sc["tag"],font=f); y=520-120*(1-ease(t/0.5))
    d.rounded_rectangle([(W-tw)/2-34,y,(W+tw)/2+34,y+84],radius=42,fill=RED); d.text(((W-tw)/2,y+14),sc["tag"],font=f,fill=WHITE)
    words=sc["title"].split(); fT=F(FB,104); lines=wrap(d,sc["title"],fT,940); y=700; k=0
    for l in lines:
        x=(W-d.textlength(l,font=fT))/2
        for wd in l.split():
            p=ease((t-0.35-0.12*k)/0.35);
            if p>0: d.text((x,y+40*(1-p)),wd,font=fT,fill=WHITE+(int(255*p),))
            x+=d.textlength(wd+" ",font=fT); k+=1
        y+=int(104*1.25)
    p=ease((t-0.6-0.12*k)/0.5); d.rectangle([W/2-160*p,y+30,W/2+160*p,y+42],fill=GOLD)
def scene_counter(sc,t,d):
    p=ease(t/1.8); v=sc["value"]*p; s=f'{sc.get("prefix","")}{v:,.{sc.get("decimals",0)}f}'
    fN=F(FB,190); d.text(((W-d.textlength(s,font=fN))/2,600),s,font=fN,fill=GOLD)
    fs=F(FB,80); q=ease((t-0.4)/0.5); suf=sc.get("suffix","").strip()
    d.text(((W-d.textlength(suf,font=fs))/2,830+30*(1-q)),suf,font=fs,fill=WHITE+(int(255*q),))
    r=ease((t-1.0)/0.6); fl=F(FB,64)
    y=1040+40*(1-r)
    for l in wrap(d,sc["label"],fl,900):
        d.text(((W-d.textlength(l,font=fl))/2,y),l,font=fl,fill=WHITE+(int(255*r),)); y+=84
    # small rising bars
    for i in range(7):
        h=(80+i*55)*ease((t-0.1*i)/1.2); x=210+i*100
        d.rounded_rectangle([x,1650-h,x+70,1650],radius=12,fill=(246,196,83,90+i*20))
def scene_donut(sc,t,d):
    cx,cy,R=W/2,760,300; p=ease((t-0.2)/1.6)
    d.ellipse([cx-R,cy-R,cx+R,cy+R],outline=(255,255,255,60),width=70)
    if p>0: d.arc([cx-R,cy-R,cx+R,cy+R],start=-90,end=-90+360*sc["pct"]/100*p,fill=RED,width=70)
    fB=F(FB,150); s=sc["big"]; q=back((t-0.6)/0.5)
    if q>0:
        fz=F(FB,max(10,int(150*q))); d.text((cx-d.textlength(s,font=fz)/2,cy-fz.size*0.62),s,font=fz,fill=WHITE)
    r=ease((t-1.2)/0.6); fl=F(FB,66); y=1170+40*(1-r)
    for l in wrap(d,sc["label"],fl,900):
        d.text(((W-d.textlength(l,font=fl))/2,y),l,font=fl,fill=WHITE+(int(255*r),)); y+=86
def scene_checklist(sc,t,d,dur):
    fT=F(FB,84); p=ease(t/0.5); d.text(((W-d.textlength(sc["title"],font=fT))/2,330-40*(1-p)),sc["title"],font=fT,fill=GOLD+(int(255*p),))
    n=len(sc["items"]); gap=min(1.6,(dur-1.5)/max(n,1)); fi=F(FB,58); y=560
    for i,it in enumerate(sc["items"]):
        st=0.6+gap*i; q=ease((t-st)/0.45)
        if q<=0: y+=250; continue
        x0=W+40-(W-60)*q  # slide in from the right
        d.rounded_rectangle([x0,y,x0+960,y+210],radius=36,fill=(255,255,255,int(34*q)))
        cx,cy=x0+100,y+105; d.ellipse([cx-52,cy-52,cx+52,cy+52],fill=MINT)
        c=ease((t-st-0.3)/0.4)  # draw the tick progressively
        if c>0:
            a=(cx-26,cy+2); b=(cx-6,cy+24); e=(cx+30,cy-22)
            if c<0.4: d.line([a,(a[0]+(b[0]-a[0])*c/0.4,a[1]+(b[1]-a[1])*c/0.4)],fill=WHITE,width=12)
            else:
                k=(c-0.4)/0.6; d.line([a,b,(b[0]+(e[0]-b[0])*k,b[1]+(e[1]-b[1])*k)],fill=WHITE,width=12,joint="curve")
        ly=y+105-len(wrap(d,it,fi,720))*35
        for l in wrap(d,it,fi,720): d.text((x0+190,ly),l,font=fi,fill=WHITE); ly+=70
        y+=250
def mountain_icon(d,x,y,s,a):
    d.polygon([(x,y+s),(x+s*0.35,y+s*0.25),(x+s*0.55,y+s*0.55),(x+s*0.72,y+s*0.1),(x+s,y+s)],fill=(210,222,236,a))
    d.polygon([(x+s*0.72,y+s*0.1),(x+s*0.62,y+s*0.3),(x+s*0.72,y+s*0.26),(x+s*0.82,y+s*0.3)],fill=(255,255,255,a))
def scene_rank(sc,t,d):
    # {"type":"rank","items":[{"n":"1","name":"..","sub":".."},...]}  1-2 items per scene
    for i,it in enumerate(sc["items"]):
        st=0.2+1.0*i; q=ease((t-st)/0.5)
        if q<=0: continue
        y=430+i*620; x0=-1000+(1060)*q
        d.rounded_rectangle([x0,y,x0+960,y+540],radius=44,fill=(255,255,255,int(30*q)))
        n=back((t-st-0.2)/0.5)
        if n>0:
            fN=F(FB,max(10,int(150*n))); d.ellipse([x0+50,y+50,x0+250,y+250],fill=RED)
            d.text((x0+150-d.textlength(it["n"],font=fN)/2,y+150-fN.size*0.62),it["n"],font=fN,fill=WHITE)
        mountain_icon(d,x0+700,y+40,210,int(200*q))
        fn=F(FB,72); ly=y+290
        for l in wrap(d,it["name"],fn,860): d.text((x0+60,ly),l,font=fn,fill=GOLD); ly+=86
        fs=F(FB,46)
        for l in wrap(d,it["sub"],fs,860): d.text((x0+60,ly+6),l,font=fs,fill=WHITE); ly+=58
def scene_cta(sc,t,d):
    fT=F(FB,92); p=ease(t/0.6); y=560+60*(1-p)
    for l in wrap(d,sc["text"],fT,920): d.text(((W-d.textlength(l,font=fT))/2,y),l,font=fT,fill=WHITE+(int(255*p),)); y+=118
    s=1+0.05*math.sin(t*5); bw,bh=600*s,130*s; by=1100
    q=back((t-0.5)/0.5)
    if q>0:
        d.rounded_rectangle([W/2-bw*q/2,by,W/2+bw*q/2,by+bh*q],radius=65,fill=RED)
        fb=F(FB,int(56*q)+1); lab="Follow  +  Share"; d.text((W/2-d.textlength(lab,font=fb)/2,by+bh*q/2-fb.size*0.6),lab,font=fb,fill=WHITE)
    if sc.get("note"):
        fn=F(FR,40); y=1350
        for l in wrap(d,sc["note"],fn,900): d.text(((W-d.textlength(l,font=fn))/2,y),l,font=fn,fill=(255,255,255,int(200*ease((t-1)/0.6)))); y+=52
def scene_outro(sc,t,d):
    q=back(t/0.6); sz=max(2,int(560*q)); lg=logo_at(sz); L.paste(lg,((W-sz)//2,560-sz//2+40),lg)
    p=ease((t-0.5)/0.5); a=int(255*p)
    y=text_c(d,960+40*(1-p),"Please follow our page",F(FB,84),WHITE+(a,))
    y=text_c(d,y+20,"NepaleseInPerth",F(FB,96),GOLD+(a,))
    text_c(d,y+30,"Facebook  |  TikTok",F(FB,52),WHITE+(a,))
    p2=ease((t-1.0)/0.5)
    if p2>0: text_c(d,1450,"Daily news, tips and rashifal for Nepalis in Perth",F(FR,46),WHITE+(int(220*p2),))
# --- timing from narration
scenes=S["scenes"]
if not S.get("no_outro"): scenes=scenes+[{"type":"outro","say":"-","say_en":"Please follow Nepalese in Perth for daily news and tips."}]
segs=[]; dur=[]
for k,sc in enumerate(scenes):
    if VOICED:
        w=f"{tmp}/n{k:02d}.wav"; d0=voice.tts(sc.get("say_en",sc["say"]) if voice.LANG=="en" else sc["say"],w); segs.append(w); dur.append(max(3.5,d0+1.2))
    else: dur.append(4.5)
TR=0.4; starts=[0.0]
for k in range(1,len(dur)): starts.append(starts[-1]+dur[k-1])
total=starts[-1]+dur[-1]
aud=f"{tmp}/a.m4a"; voice.build_audio(total,[(starts[k]+0.4,w) for k,w in enumerate(segs)],aud,music=True)
ff=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-i",aud,
    "-c:v","libx264","-preset","veryfast","-crf","22","-pix_fmt","yuv420p","-c:a","aac","-shortest","-movflags","+faststart",out],stdin=subprocess.PIPE)
N=int(total*FPS)
for fi in range(N):
    T=fi/FPS; k=max(i for i in range(len(starts)) if starts[i]<=T); sc=scenes[k]; t=T-starts[k]
    im=background(T); L,d=layer()
    {"title":scene_title,"counter":scene_counter,"donut":scene_donut,"cta":scene_cta,"rank":scene_rank,"outro":scene_outro}.get(sc["type"],lambda s,t,d:None)(sc,t,d)
    if sc["type"]=="checklist": scene_checklist(sc,t,d,dur[k])
    a=min(clamp(t/TR),clamp((dur[k]-t)/TR)) if k not in (0,) else min(1,clamp((dur[k]-t)/TR))
    if a<1: L.putalpha(L.getchannel("A").point(lambda v:int(v*a)))
    im.paste(L,(0,int(60*(1-a))),L)
    ff.stdin.write(im.tobytes())
ff.stdin.close(); ff.wait()
print(out,round(total,1),"s")
