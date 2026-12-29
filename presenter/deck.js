// "Deck" style: one presenter, one topic. Card 1 is already in hand; points appear one by one while the presenter
// points at them; next cards are pulled in from the screen edges; ends with dusting hands + follow request.
const DH=660,DY=1300,DS=1.06,DFY=1985;let DECK=[];
function deckCard(d,M,no){
  const [c,x]=mk(CW,DH);x.beginPath();x.roundRect(0,0,CW,DH,44);x.clip();
  x.fillStyle=lg(x,0,0,0,DH,'#ffffff','#f1f5fc');x.fillRect(0,0,CW,DH);x.fillStyle=lg(x,0,0,CW,0,M.accent,M.dark);x.fillRect(0,0,CW,104);
  x.fillStyle='#fff';x.textBaseline='middle';x.font=fnt(52);x.fillText(d.tag,46,57);const tw=x.measureText(d.tag).width;
  if(no){x.font=fnt(38);x.fillStyle='#ffffff3a';x.beginPath();x.roundRect(68+tw,26,96,54,27);x.fill();x.fillStyle='#fff';x.textAlign='center';x.fillText(no,116+tw,56);x.textAlign='left'}
  let y=122;x.textBaseline='top';x.fillStyle='#0e1630';
  if(d.big){x.font=fnt(180);x.fillStyle=M.accent;x.fillText(d.big,50,y-16);const w=x.measureText(d.big).width;x.fillStyle='#0e1630';x.font=fnt(54);const L=wrap(x,d.title,Math.max(300,CW-w-235));let yy=y+94-L.length*29;L.forEach(l=>{x.fillText(l,w+78,yy);yy+=58});y+=190}
  else{x.font=fnt(74);wrap(x,d.title,CW-230).forEach(l=>{x.fillText(l,50,y);y+=76});y+=20}
  x.fillStyle='#e4eaf5';x.fillRect(0,DH-56,CW,56);x.fillStyle='#4b5675';x.textBaseline='middle';x.font=fnt(28,600);x.fillText(d.source,46,DH-26);
  const n=d.points.length,gap=(DH-62-y)/n,fs=n>2?42:48;
  const pts=d.points.map((p,i)=>{const [q,z]=mk(CW,DH),cy=y+gap*(i+.5);z.font=fnt(fs,600);const L=wrap(z,p.text,590),lh=fs*1.06;
    z.beginPath();z.arc(84,cy,30,0,TAU);z.fillStyle=M.accent;z.fill();z.fillStyle='#fff';z.textAlign='center';z.textBaseline='middle';z.font=fnt(40);
    if(d.cross){z.strokeStyle='#fff';z.lineWidth=8;z.lineCap='round';z.beginPath();z.moveTo(73,cy-11);z.lineTo(95,cy+11);z.moveTo(95,cy-11);z.lineTo(73,cy+11);z.stroke()}else z.fillText(i+1,84,cy+4);
    z.textAlign='left';z.font=fnt(fs,600);z.fillStyle='#16203f';L.forEach((l,k)=>z.fillText(l,134,cy+4+(k-(L.length-1)/2)*lh));
    return{c:q,y:cy,h:Math.min(gap-8,L.length*lh+30),r:134+Math.max(...L.map(l=>z.measureText(l).width))}});
  return{c,pts,accent:M.accent};
}
function drawDeckCard(c,i,x,y,rot,T){const D=DECK[i],K=JOB.deck.cards[i];c.save();c.translate(x,y);c.rotate(rot);
  c.save();c.shadowColor='rgba(10,15,40,.42)';c.shadowBlur=46;c.shadowOffsetY=22;c.drawImage(D.c,-CW/2,-DH/2);c.restore();c.translate(-CW/2,-DH/2);
  D.pts.forEach((p,k)=>{const P=K.points[k],u=back((T-P.a+.12)/.4),next=K.points[k+1],on=ss((T-P.a+.1)/.25)*(1-(next?ss((next.a-.1-T)/-.25):0));
    if(T<P.a-.12){el(c,84,p.y,24,24,'#d5dceb');c.fillStyle='#e3e8f3';c.beginPath();c.roundRect(134,p.y-13,330,26,13);c.fill();return}
    if(on>0){c.globalAlpha=.16*on;c.fillStyle=D.accent;c.beginPath();c.roundRect(36,p.y-p.h/2-4,p.r-6,p.h+8,30);c.fill();c.globalAlpha=1}
    c.save();c.globalAlpha=cl(u);c.translate(84,p.y);c.scale(.6+.4*u,.6+.4*u);c.translate(-84,-p.y);c.drawImage(p.c,0,0);c.restore()});c.restore()}

function hand2(c,p,ang,side,mode){ // pointing / flat hands
  if(mode!='point')return hand(c,p,ang,side,mode=='flat'?'open':'grip');
  c.save();c.translate(...p);c.rotate(ang);c.scale(side,1);const g=lg(c,-26,0,28,0,SK.l,SK.d);
  c.lineCap='round';c.lineWidth=19;c.strokeStyle=SK.line;c.beginPath();c.moveTo(-9,44);c.lineTo(-10,104);c.stroke();c.lineWidth=16;c.strokeStyle='#edb98d';c.beginPath();c.moveTo(-9,40);c.lineTo(-10,104);c.stroke();el(c,-10,106,5,6,'#f9dcc4');
  path(c,'M-20 -10 C-30 14 -30 34 -22 50 C-14 66 22 68 28 48 C32 28 24 4 18 -10 Z',g,SK.line+'88',2);
  for(const x of[4,14,23])path(c,`M${x-5} 60 q-2 -16 1 -26`,null,SK.line+'88',2.5);
  c.lineWidth=16;c.strokeStyle=SK.line+'99';c.beginPath();c.moveTo(-20,14);c.quadraticCurveTo(-32,32,-6,42);c.stroke();c.lineWidth=13;c.strokeStyle=SK.l;c.stroke();c.restore()}
function arm2(c,S,side,t,ang,mode,kk=1){const s=[side*S.sx,S.sy],d=Math.hypot(t[0]-s[0],t[1]-s[1]),k=lerp(cl(d/445,.6,1.4),cl(d/405,1,1.45),kk),[e,h]=ik(s,t,226*k,232*k,side>0?-1:1);
  limb(c,[s[0]+2,s[1]+5],[e[0]+2,e[1]+6],[h[0],h[1]+5],50,41,33,'#0002');limb(c,s,e,h,48,39,31,lg(c,s[0]-50,0,s[0]+50,0,...(side<0?S.sl:[...S.sl].reverse())));
  const a=Math.atan2(h[1]-e[1],h[0]-e[0]);c.save();c.translate(...h);c.rotate(a);path(c,'M-16 -31 L2 -30 L2 30 L-16 31 Z',S.cuff);c.restore();
  hand2(c,h,ang==null?a-Math.PI/2:ang,side,mode);return h}

function cardPos(i,T){const K=JOB.deck.cards[i];let x=540,y=DY+Math.sin(T*2.1)*4,r=Math.sin(T*1.5)*.008;
  if(i){const u=eo((T-K.in)/.62);x+=K.dir*1010*(1-u);r+=K.dir*.07*(1-u)}
  const q=cl((T-K.out)/.42);if(q>0){x+=K.outDir*1080*q*q;r+=K.outDir*.16*q;y-=60*q*q}return{x,y,r}}
function tracks(){ // keyframed hand targets in screen space: f(T) -> [x,y]
  const D=JOB.deck,R=[],L=[],n=D.cards.length,eL=i=>T=>{const p=cardPos(i,T);return[p.x-CW/2+4,p.y-30-p.r*CW/2]},eR=i=>T=>{const p=cardPos(i,T);return[p.x+CW/2-4,p.y-30+p.r*CW/2]};
  const tip=(i,k)=>T=>{const p=cardPos(i,T),q=DECK[i].pts[k],tap=Math.max(0,Math.sin((T-D.cards[i].points[k].a)*7))*12,r=1.22,l=112*DS;return[p.x-CW/2+q.r+34+tap+Math.sin(r)*l,p.y-DH/2+q.y+4-Math.cos(r)*l]};
  L.push({t:-9,d:.1,f:eL(0),m:'grip',th:1});R.push({t:-9,d:.1,f:eR(0),m:'grip',th:1,back:1});
  D.cards.forEach((K,i)=>{
    if(i){const d=K.dir,P=d>0?R:L,Q=d>0?L:R,lead=T=>{const p=cardPos(i,T);return[cl(p.x-d*(CW/2-34),d>0?800:-60,d>0?1130:280),p.y-30]};
      Q.push({t:K.in-.3,d:.16,f:d>0?eL(i-1):eR(i-1),m:'grip',th:1});P.push({t:K.in-.3,d:.28,f:lead,m:'grip',th:1});
      L.push({t:K.in+.3,d:.32,f:eL(i),m:'grip',th:1});}
    const up=T=>[985,868+Math.sin(T*3)*8];
    R.push({t:i?K.in+.38:K.points[0].a-.72,d:.34,f:up,m:'point',a:2.98,kk:0});
    K.points.forEach((p,k)=>R.push({t:p.a-.32,d:.32,f:tip(i,k),m:'point',a:1.22}));
  });
  const e=D.cards[n-1].out;L.push({t:e-.12,d:.12,f:eL(n-1),m:'grip',th:1});R.push({t:e-.1,d:.2,f:eR(n-1),m:'grip'});
  const br=(s)=>T=>[540+s*(40+10*Math.cos((T-D.dust)*TAU*2.6)),1128+s*46*Math.sin((T-D.dust)*TAU*2.6)];
  L.push({t:D.dust-.25,d:.25,f:br(-1),m:'flat',a:-2.72});R.push({t:D.dust-.25,d:.25,f:br(1),m:'flat',a:2.72});
  for(const [P,s] of[[L,-1],[R,1]])P.push({t:D.ask,d:.35,f:T=>[540+s*250,1225+Math.max(0,Math.sin((T-D.ask)*8))*22],m:'point',a:s*.22});
  return{L:L.sort((a,b)=>a.t-b.t),R:R.sort((a,b)=>a.t-b.t)};
}
let TR=null;
function key(tr,T){let i=0;while(i+1<tr.length&&T>=tr[i+1].t)i++;const k=tr[i],p=tr[i-1]||k,u=ss((T-k.t)/k.d),A=p.f(T),B=k.f(T),q=u>.45?k:p;
  const a=k.a!=null&&p.a!=null?lerp(p.a,k.a,u):q.a;return{p:[lerp(A[0],B[0],u),lerp(A[1],B[1],u)],m:q.m,a,kk:lerp(p.kk??1,k.kk??1,u),th:q.th,back:q.back}}
function drawDeck(T){
  TR??=tracks();const D=JOB.deck,c=X,who=D.presenter,S=ST[who],n=D.cards.length;let cur=0;D.cards.forEach((K,i)=>{if(T>=K.in)cur=i});
  const endish=T>=D.dust-.2,m=endish?D.endMood:D.cards[cur].mood,t0=endish?D.dust-.2:D.cards[cur].in,pm=endish?D.cards[n-1].mood:cur?D.cards[cur-1].mood:m,u=ss((T-t0)/.6);
  c.drawImage(BGS[pm][1],0,0);if(pm!=m){c.globalAlpha=u;c.drawImage(BGS[m][1],0,0);c.globalAlpha=1}flags(c,T);
  const dk=(pm=='warn'?1-u:0)+(m=='warn'?u:0);if(dk>0){c.globalAlpha=cl(dk);const g=c.createRadialGradient(540,900,400,540,900,1250);g.addColorStop(0,'#0000');g.addColorStop(1,'#0a0618aa');c.fillStyle=g;c.fillRect(0,0,W,H);c.globalAlpha=1}
  const env=JOB.env[who][Math.min(JOB.N-1,Math.round(T*JOB.fps))]||0,bt=(T+.7)%3.1,blink=bt<.16?Math.sin(bt/.16*Math.PI):0;
  let ex=EX[D.expr[0][1]];for(const [at,e] of D.expr){const q=ss((T-at)/.4);if(q>0)ex=mix(ex,EX[e],q)}
  const look=[Math.sin(T*.7)*.25,Math.sin(T*.9)*.15],gaze=[0,0];
  const hr=key(TR.R,T),hl=key(TR.L,T);
  D.cards.forEach((K,i)=>{if(i){const g=ss((T-K.in+.35)/.2)*(1-ss((T-K.in-.35)/.3));look[0]+=K.dir*1.1*g;gaze[0]+=K.dir*.8*g;look[1]+=.3*g}
    K.points.forEach(p=>{const g=ss((T-p.a+.35)/.2)*(1-ss((T-p.a-.55)/.3));gaze[1]+=.9*g;look[1]+=.7*g;gaze[0]+=.25*g})});
  if(T>D.dust&&T<D.ask){look[1]+=.6;gaze[1]+=.6}
  const p={t:T,ph:0,walk:0,ex,mouth:env,look,gaze,tilt:Math.sin(T*1.3)*.025+env*.02*Math.sin(T*5),blink,pocket:true},a={who,p};
  const loc=q=>[(q[0]-540)/DS,(q[1]-DFY)/DS],body=f=>{c.save();c.translate(540,DFY);c.scale(DS,DS);f();c.restore()};
  let by=0;body(()=>{by=S.f(c,p).by;arm2(c,S,-1,loc(hl.p),hl.a,hl.m,hl.kk);arm2(c,S,1,loc(hr.p),hr.a,hr.m,hr.kk);seam(c,a,0,by)});
  let any=false;const near=x=>D.cards.some((K,i)=>{if((T<K.in&&i)||T>K.out+.45)return 0;const q=cardPos(i,T).x;return Math.min(Math.abs(x-q+CW/2),Math.abs(x-q-CW/2))<42});D.cards.forEach((K,i)=>{if(T<K.in-.02&&i||T>K.out+.45)return;const q=cardPos(i,T);drawDeckCard(c,i,q.x,q.y,q.r,T);any=true});
  if(any){if(hl.th&&near(hl.p[0]))body(()=>thumb(c,loc(hl.p),-1));
    if(hr.back){if(hr.th&&near(hr.p[0]))body(()=>thumb(c,loc(hr.p),1))}else{c.save();c.beginPath();c.rect(0,963,W,H);c.clip();body(()=>{arm2(c,S,1,loc(hr.p),hr.a,hr.m,hr.kk)});c.restore()}}
  // dust puffs
  if(T>D.dust&&T<D.ask+.5)for(let i=0;i<26;i++){const b=D.dust+i*.05,q=(T-b)/.75;if(b>D.ask||q<0||q>1)continue;const an=rnd(i)*TAU,r=30+eo(q)*(70+rnd(i+4)*90);c.globalAlpha=.6*(1-q);el(c,540+Math.cos(an)*r,1060+Math.sin(an)*r*.7-q*30,8+q*22,8+q*20,i%3?'#efe2cc':'#ffffff');c.globalAlpha=1}
  if(T>D.ask){const e=back((T-D.ask)/.4),pu=1+.02*Math.sin((T-D.ask)*8);c.save();c.translate(540,1510);c.scale(Math.max(.01,e)*pu,Math.max(.01,e)*pu);c.shadowColor='#0008';c.shadowBlur=40;c.beginPath();c.roundRect(-460,-130,920,260,56);c.fillStyle=lg(c,-460,0,460,0,'#c8102e','#0038a0');c.fill();c.shadowBlur=0;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.font=fnt(88);c.fillText(D.outro.title||'Follow for more!',0,-42);c.fillStyle='#ffe08a';c.font=fnt(48,600);c.fillText('NepaleseInPerth  |  Facebook + TikTok',0,58);c.restore();
    if(D.outro.joke){const j=back((T-D.ask-.6)/.4);if(j>0){c.save();c.translate(540,1712);c.scale(j,j);c.font=fnt(46);c.textAlign='center';c.textBaseline='middle';const w=c.measureText(D.outro.joke).width;c.beginPath();c.roundRect(-w/2-34,-42,w+68,84,42);c.fillStyle='#fff';c.fill();c.fillStyle='#0e1630';c.fillText(D.outro.joke,0,4);c.restore()}}c.textAlign='left'}
  el(X,980,118,66,66,'#fff');X.drawImage(LOGO,917,55,126,126);
  X.fillStyle='#fff';X.font=fnt(40);X.textAlign='center';X.textBaseline='middle';X.shadowColor='#000a';X.shadowBlur=10;X.fillText('NepaleseInPerth',540,1868);X.shadowBlur=0;X.textAlign='left';
}
