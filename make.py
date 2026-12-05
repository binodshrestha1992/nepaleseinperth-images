from PIL import Image, ImageDraw, ImageFont
import textwrap, sys
B="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; R="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
RED=(200,16,46); BLUE=(0,56,147); CREAM=(250,246,238); DARK=(20,28,48)
posts=[
("NEPAL CRICKET","Game day: Nepal vs Uganda","After a loss to Italy, Nepal need a win in the World Cup Qualifier Play-off","nepal"),
("AUSTRALIA VISA","A$1,500 extra on some onshore visas","Applies to many student, graduate and family visas lodged in Australia since 28 Nov","aus"),
("FOREIGN EMPLOYMENT","Nepal to end 'free visa, free ticket'","Government plans employer accreditation and online job applications","nepal"),
("WORKING HOLIDAY","Second visa now needs 120 days","Register for an invitation first. New rules from 1 March 2027","aus"),
("DIASPORA","350 Nepali health workers, 35 countries","6th NRNA Global Health Conference held in Dhanusha","world"),
("WORK RIGHTS","Same rights at work, whatever your visa","Free help: Fair Work Ombudsman. Interpreter: 131 450","aus"),
("STUDY ABROAD","Stricter German visa process in Kathmandu","From 7 December: bring every document and pay fees in NPR","world"),
("AVIATION","Nepal pushes to exit EU Air Safety List","Nepali airlines have been on the list since 2012","nepal"),
("DIASPORA","Foreign Minister at Doha Forum","Qatar hosts one of the biggest Nepali worker communities","world"),
("RECOVERY","Bhote Koshi survivors still need homes","2,522 households confirmed so far, likely over 4,000","nepal"),
("WEATHER","Snow forecast across Karnali","Plus: Nepal plans 7-day and AI-based weather forecasts","nepal"),
("EDUCATION","TU launches paid internships","Rs 900 to Rs 1,500 a day for students, bachelor's to PhD","nepal"),
("CRICKET","No Nepali players on IPL 2027 list","10 registered; none made the final auction list","nepal"),
("BUSINESS","Rs 2 million deal on Shark Tank Nepal","Maike Thekuwa gives 10% at a Rs 20 million valuation","nepal"),
("COMMUNITY","Where's the best momo in Perth?","Steamed, fried, jhol or chilli? Tell us below","aus"),
]
def mountains(d,y,col):
    pts=[(0,1080),(0,y+120),(180,y),(300,y+90),(470,y-60),(640,y+80),(780,y+10),(920,y+100),(1080,y+30),(1080,1080)]
    d.polygon(pts,fill=col)
    for (x,yy) in [(180,y),(470,y-60),(780,y+10)]:
        d.polygon([(x,yy),(x-40,yy+40),(x+40,yy+40)],fill=(255,255,255))
def fit(d,text,font,size,w,maxlines):
    while size>30:
        f=ImageFont.truetype(font,size); 
        chars=max(8,int(w/(size*0.6)))
        lines=textwrap.wrap(text,chars)
        if len(lines)<=maxlines and all(d.textlength(l,font=f)<=w for l in lines): return f,lines,size
        size-=4
    return f,lines,size
for i,(cat,head,sub,theme) in enumerate(posts,1):
    im=Image.new("RGB",(1080,1080),CREAM); d=ImageDraw.Draw(im)
    accent= RED if theme=="nepal" else (BLUE if theme=="aus" else (0,120,110))
    d.rectangle([0,0,1080,22],fill=RED); d.rectangle([0,22,1080,34],fill=BLUE)
    # decorative
    if theme=="nepal": mountains(d,860,(210,222,236))
    elif theme=="aus":
        d.ellipse([800,800,1220,1220],fill=(250,214,150)); d.rectangle([0,960,1080,1080],fill=(214,226,240))
    else:
        for r in range(5): d.ellipse([760+r*30,780+r*30,1300-r*30,1320-r*30],outline=(190,215,210),width=6)
    f=ImageFont.truetype(B,34); tw=d.textlength(cat,font=f)
    d.rounded_rectangle([80,110,80+tw+48,170],radius=30,fill=accent); d.text((104,118),cat,font=f,fill="white")
    hf,lines,s=fit(d,head,B,104,920,4); y=230
    for l in lines: d.text((80,y),l,font=hf,fill=DARK); y+=int(s*1.15)
    d.rectangle([80,y+20,220,y+30],fill=RED); y+=70
    sf,sl,ss=fit(d,sub,R,46,900,4)
    for l in sl: d.text((80,y),l,font=sf,fill=(60,66,84)); y+=int(ss*1.3)
    ff=ImageFont.truetype(B,32); d.text((80,1000),"NepaleseInPerth",font=ff,fill=RED)
    d.text((80+d.textlength("NepaleseInPerth  ",font=ff),1000),"| 6 Dec 2026",font=ImageFont.truetype(R,32),fill=DARK)
    im.save(sys.argv[1]+f"/post-{i:02d}.png")
