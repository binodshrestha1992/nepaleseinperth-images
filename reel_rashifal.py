# Usage: python3 reel_rashifal.py OUT.mp4 "<Nepali date>" rashifal.json
# Makes a ~48s 1080x1920 animated rashifal reel (original graphics, silent track).
from PIL import Image, ImageDraw, ImageFont
import sys, json, subprocess, tempfile
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import voice, os, random, textwrap
FB="/usr/share/fonts/truetype/freefont/FreeSansBold.ttf"; FR="/usr/share/fonts/truetype/freefont/FreeSans.ttf"
out,date,src=sys.argv[1:4]; texts=json.load(open(src))
names=["मेष","वृष","मिथुन","कर्कट","सिंह","कन्या","तुला","वृश्चिक","धनु","मकर","कुम्भ","मीन"]
syms="♈♉♊♋♌♍♎♏♐♑♒♓"
W,H=1080,1920; GOLD=(240,190,90); CREAM=(250,236,200)
tmp=tempfile.mkdtemp()
def base(seed):
    im=Image.new("RGB",(W,H),(18,24,58)); d=ImageDraw.Draw(im); random.seed(seed)
    for _ in range(140):
        x,y=random.randint(0,W),random.randint(0,H); r=random.choice([1,1,2,3]); d.ellipse([x-r,y-r,x+r,y+r],fill=(150,160,200))
    d.rectangle([0,0,W,22],fill=(200,16,46)); d.rectangle([0,22,W,34],fill=(0,56,147))
    d.text(((W-d.textlength("NepaleseInPerth",font=ImageFont.truetype(FB,40)))/2,1800),"NepaleseInPerth",font=ImageFont.truetype(FB,40),fill=GOLD)
    return im,d
def c(d,y,s,f,fill): d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=fill)
def wrap(d,s,f,w):
    words=s.split(); lines=[]; cur=""
    for wd in words:
        t=(cur+" "+wd).strip()
        if d.textlength(t,font=f)<=w: cur=t
        else: lines.append(cur); cur=wd
    return lines+[cur]
slides=[]
im,d=base("intro"); c(d,700,"आजको राशिफल",ImageFont.truetype(FB,120),"white"); c(d,880,date,ImageFont.truetype(FR,60),CREAM); c(d,1000,"तपाईंको राशि कुन हो? 👇".replace(" 👇",""),ImageFont.truetype(FR,52),GOLD)
p=f"{tmp}/s00.png"; im.save(p); slides.append(p)
sym=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",260)
for i in range(12):
    im,d=base(i); c(d,420,syms[i],sym,GOLD); c(d,780,names[i],ImageFont.truetype(FB,130),"white")
    f=ImageFont.truetype(FR,64); y=1000
    for l in wrap(d,texts[i],f,900): c(d,y,l,f,CREAM); y+=86
    p=f"{tmp}/s{i+1:02d}.png"; im.save(p); slides.append(p)
im,d=base("outro"); c(d,780,"शुभ दिन! 🙏".replace(" 🙏",""),ImageFont.truetype(FB,120),"white"); c(d,960,"Follow NepaleseInPerth",ImageFont.truetype(FB,60),GOLD); c(d,1050,"मनोरञ्जनका लागि मात्र",ImageFont.truetype(FR,50),CREAM)
p=f"{tmp}/s13.png"; im.save(p); slides.append(p)
fade=0.5
NARR=["आजको राशिफल। "+date]+[names[k]+' राशि: '+texts[k] for k in range(12)]+["शुभ दिन! नेपालीज इन पर्थलाई फलो गर्नुहोस्।"]
VOICED="--no-voice" not in sys.argv
dur=[]; wavs=[]
for k,t in enumerate(NARR):
    if VOICED:
        w=f"{tmp}/n{k:02d}.wav"; d0=voice.tts(t,w); wavs.append(w); dur.append(max(3.0,d0+1.0))
    else: dur.append(3.5 if k in (0,len(NARR)-1) else 5.0)
offs=[0.0]
for k in range(1,len(dur)): offs.append(offs[-1]+dur[k-1]-fade)
total=offs[-1]+dur[-1]
aud=f"{tmp}/audio.m4a"
voice.build_audio(total,[(offs[k]+0.3,w) for k,w in enumerate(wavs)],aud,music=True)
args=["ffmpeg","-y","-loglevel","error"]
for s_,t in zip(slides,dur): args+=["-loop","1","-t",f"{t:.2f}","-i",s_]
args+=["-i",aud]
fc=""; prev="[0:v]"
for k in range(1,len(slides)):
    lab=f"[v{k}]"; fc+=f"{prev}[{k}:v]xfade=transition=fade:duration={fade}:offset={offs[k]:.2f}{lab};"; prev=lab
fc+=f"{prev}format=yuv420p[vout]"
args+=["-filter_complex",fc,"-map","[vout]","-map",f"{len(slides)}:a","-r","30","-c:v","libx264","-preset","veryfast","-crf","23","-c:a","aac","-shortest","-movflags","+faststart",out]
subprocess.run(args,check=True)
