# Usage: python3 reel_points.py OUT.mp4 spec.json
# spec: {"tag":"VISA UPDATE","title":"...","points":["...","..."],"cta":"..."}  (Nepali or English; 3-6 points)
# Makes a 30-45s 1080x1920 animated explainer reel from original graphics, silent track.
from PIL import Image, ImageDraw, ImageFont
import sys, json, subprocess, tempfile
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import voice
FB="/usr/share/fonts/truetype/freefont/FreeSansBold.ttf"; FR="/usr/share/fonts/truetype/freefont/FreeSans.ttf"
out,src=sys.argv[1:3]; S=json.load(open(src))
W,H=1080,1920; RED=(200,16,46); BLUE=(0,56,147); CREAM=(250,246,238); DARK=(20,28,48)
tmp=tempfile.mkdtemp()
def base():
    im=Image.new("RGB",(W,H),CREAM); d=ImageDraw.Draw(im)
    d.rectangle([0,0,W,30],fill=RED); d.rectangle([0,30,W,46],fill=BLUE)
    d.polygon([(0,H),(0,1650),(250,1500),(420,1620),(640,1440),(860,1600),(1080,1520),(1080,H)],fill=(210,222,236))
    f=ImageFont.truetype(FB,44); d.text(((W-d.textlength("NepaleseInPerth",font=f))/2,1820),"NepaleseInPerth",font=f,fill=RED)
    return im,d
def wrap(d,s,f,w):
    words=s.split(); lines=[]; cur=""
    for wd in words:
        t=(cur+" "+wd).strip()
        if d.textlength(t,font=f)<=w: cur=t
        else: lines.append(cur); cur=wd
    return lines+[cur]
def block(d,y,s,size,font,fill,w=920):
    f=ImageFont.truetype(font,size)
    for l in wrap(d,s,f,w): d.text(((W-d.textlength(l,font=f))/2,y),l,font=f,fill=fill); y+=int(size*1.3)
    return y
slides=[]
im,d=base(); f=ImageFont.truetype(FB,46); tw=d.textlength(S["tag"],font=f)
d.rounded_rectangle([(W-tw)/2-30,560,(W+tw)/2+30,640],radius=40,fill=RED); d.text(((W-tw)/2,572),S["tag"],font=f,fill="white")
block(d,720,S["title"],96,FB,DARK); p=f"{tmp}/s0.png"; im.save(p); slides.append(p)
for i,pt in enumerate(S["points"],1):
    im,d=base(); n=ImageFont.truetype(FB,160); s=str(i); d.ellipse([W/2-120,420,W/2+120,660],fill=BLUE)
    d.text(((W-d.textlength(s,font=n))/2,440),s,font=n,fill="white")
    block(d,760,pt,72,FB,DARK); p=f"{tmp}/s{i}.png"; im.save(p); slides.append(p)
im,d=base(); block(d,760,S["cta"],80,FB,DARK); block(d,1100,"Follow NepaleseInPerth",56,FB,RED); p=f"{tmp}/sz.png"; im.save(p); slides.append(p)
fade=0.5
NARR=[S["title"]]+[f'{k}. '+pt for k,pt in enumerate(S['points'],1)]+[S["cta"]]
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
    lab=f"[v{k}]"; fc+=f"{prev}[{k}:v]xfade=transition=slideleft:duration={fade}:offset={offs[k]:.2f}{lab};"; prev=lab
fc+=f"{prev}format=yuv420p[vout]"
args+=["-filter_complex",fc,"-map","[vout]","-map",f"{len(slides)}:a","-r","30","-c:v","libx264","-preset","veryfast","-crf","23","-c:a","aac","-shortest","-movflags","+faststart",out]
subprocess.run(args,check=True)
