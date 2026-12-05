from PIL import Image, ImageDraw, ImageFont
import sys, math
B="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; R="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
date=sys.argv[2]
im=Image.new("RGB",(1080,1080),(18,24,58)); d=ImageDraw.Draw(im)
d.rectangle([0,0,1080,22],fill=(200,16,46)); d.rectangle([0,22,1080,34],fill=(0,56,147))
import random; random.seed(date)
for _ in range(120):
    x,y=random.randint(0,1080),random.randint(40,1080); r=random.choice([1,1,2,3]); d.ellipse([x-r,y-r,x+r,y+r],fill=(255,240,200))
cx,cy=540,600
for rad in (300,240): d.ellipse([cx-rad,cy-rad,cx+rad,cy+rad],outline=(240,190,90),width=3)
signs=["Mesh","Brish","Mithun","Karkat","Simha","Kanya","Tula","Brischik","Dhanu","Makar","Kumbha","Meen"]
f=ImageFont.truetype(B,26)
for i,s in enumerate(signs):
    a=math.radians(i*30-90); x=cx+270*math.cos(a); y=cy+270*math.sin(a)
    w=d.textlength(s,font=f); d.text((x-w/2,y-14),s,font=f,fill=(250,230,180))
    a2=math.radians(i*30-75); d.line([cx+240*math.cos(a2),cy+240*math.sin(a2),cx+300*math.cos(a2),cy+300*math.sin(a2)],fill=(240,190,90),width=2)
d.ellipse([cx-90,cy-90,cx+90,cy+90],fill=(240,190,90))
for k in range(12):
    a=math.radians(k*30); d.line([cx+100*math.cos(a),cy+100*math.sin(a),cx+130*math.cos(a),cy+130*math.sin(a)],fill=(240,190,90),width=6)
t=ImageFont.truetype(B,84); s="Aajako Rashifal"; d.text(((1080-d.textlength(s,font=t))/2,90),s,font=t,fill="white")
t2=ImageFont.truetype(R,40); s="Daily horoscope · "+date; d.text(((1080-d.textlength(s,font=t2))/2,200),s,font=t2,fill=(250,230,180))
ff=ImageFont.truetype(B,32); s="NepaleseInPerth"; d.text(((1080-d.textlength(s,font=ff))/2,1000),s,font=ff,fill=(240,190,90))
im.save(sys.argv[1])
