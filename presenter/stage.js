// Original 2D character animation drawn on canvas. renderFrame(T) is deterministic, so frames can be rendered in parallel.
const W=1080,H=1920,TAU=Math.PI*2;
const cv=document.getElementById('c'),X=cv.getContext('2d');
let JOB,LOGO,BGS={},CARDS=[],DHAKA,DHAKA2;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
const ss=x=>{x=cl(x);return x*x*(3-2*x)},eo=x=>1-(1-cl(x))**3;
const back=x=>{x=cl(x);const c=1.3;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const mix=(a,b,t)=>{const o={};for(const k in a)o[k]=lerp(a[k],b[k],t);return o};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const lg=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const fnt=(s,w=800)=>`${w} ${s}px B, BD, sans-serif`;
function el(c,x,y,rx,ry,f,r=0){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),r,0,TAU);c.fillStyle=f;c.fill()}
function path(c,d,f,s,lw=3){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=lw;c.lineCap=c.lineJoin='round';c.stroke(p)}return p}

/* ---------- Dhaka cloth pattern ---------- */
function dhaka(base,cols,u=12){
  const n=8,[c,x]=mk(u*n,u*n);x.fillStyle=base;x.fillRect(0,0,u*n,u*n);
  const m=["01000001","12100000","23210010","12100121","01000010","00010000","00121000","10010001"];
  m.forEach((r,j)=>[...r].forEach((v,i)=>{if(v!='0'){x.fillStyle=cols[v-1];x.fillRect(i*u,j*u,u,u)}}));
  x.fillStyle='rgba(255,255,255,.07)';for(let j=0;j<u*n;j+=3)x.fillRect(0,j,u*n,1);
  return X.createPattern(c,'repeat');
}

/* ---------- Backgrounds ---------- */
const MOOD={
  good:{sky:['#3f9be8','#a9dcff','#fff0cf'],m:'#7d9fd0',m2:'#5a7fb8',hill:['#5fae63','#3c8a4f'],path:['#f0dcc0','#d9b48c'],accent:'#0f9d58',dark:'#0a6b3c',sun:'#fff4c2'},
  warn:{sky:['#2b2f55','#6d5a80','#e0957a'],m:'#5e6291',m2:'#464a78',hill:['#4b6b5e','#2f4b48'],path:['#b99f98','#8d7374'],accent:'#d62839',dark:'#8f1424',sun:'#ffc9a0'},
  proud:{sky:['#1c6fe0','#6fc0ff','#ffe6a8'],m:'#6f93d6',m2:'#4d72b8',hill:['#58b35c','#2f8f4c'],path:['#f4e0c2','#dcb68a'],accent:'#0038a0',dark:'#c8102e',sun:'#fff0a8'}};
function makeBG(M){
  const [c,x]=mk(W,H),hz=935;
  x.fillStyle=lg(x,0,0,0,hz,...M.sky);x.fillRect(0,0,W,hz+5);
  const g=x.createRadialGradient(780,560,10,780,560,420);g.addColorStop(0,M.sun);g.addColorStop(.18,M.sun+'cc');g.addColorStop(1,M.sun+'00');x.fillStyle=g;x.fillRect(0,0,W,hz);
  // Himalaya
  const range=(pts,f,snow)=>{x.beginPath();x.moveTo(-10,hz);pts.forEach(p=>x.lineTo(...p));x.lineTo(W+10,hz);x.fillStyle=f;x.fill();
    if(snow)pts.forEach((p,i)=>{if(i%2==0||!pts[i+1]||!pts[i-1])return;const [a,b,d]=[pts[i-1],p,pts[i+1]],k=.5;
      const L=[lerp(b[0],a[0],k),lerp(b[1],a[1],k)],R=[lerp(b[0],d[0],k),lerp(b[1],d[1],k)];
      x.beginPath();x.moveTo(...b);x.lineTo(...L);const n=5;for(let j=1;j<n;j++)x.lineTo(lerp(L[0],R[0],j/n),lerp(L[1],R[1],j/n)+(j%2?-34:22));x.lineTo(...R);x.closePath();x.fillStyle='#ffffffee';x.fill();
      x.beginPath();x.moveTo(...b);x.lineTo(...R);x.lineTo(lerp(b[0],R[0],.35)-14,lerp(b[1],R[1],.75));x.closePath();x.fillStyle='#8fb0dc77';x.fill()})};
  range([[-10,760],[120,560],[250,720],[420,470],[600,740],[730,600],[850,735],[980,540],[1090,720]],M.m,1);
  range([[-10,850],[150,780],[330,860],[520,790],[700,870],[900,790],[1090,850]],M.m2);
  // Perth skyline (generic towers), right
  [[690,120,54],[748,180,50],[802,250,58],[864,205,48],[916,290,56],[976,170,52],[1032,220,60]].forEach(([a,h,w],i)=>{
    x.fillStyle=lg(x,a,0,a+w,0,'#7fb3da','#3f6e9e');x.fillRect(a,hz-h,w,h);
    if(i==4){x.fillStyle='#3f6e9e';x.fillRect(a+w/2-3,hz-h-50,6,50)}if(i==2)path(x,`M${a} ${hz-h} L${a+w} ${hz-h-34} V${hz-h} Z`,'#5b8fbd');
    for(let r=0;r<h/18-1;r++)for(let q=0;q<4;q++){x.fillStyle=rnd(i*99+r*7+q)>.45?'#fff3c2bb':'#ffffff33';x.fillRect(a+7+q*(w-14)/4,hz-h+10+r*18,(w-14)/4-4,9)}});
  // stupa, left
  {const s=205,b=hz;path(x,`M${s-150} ${b} V${b-26} H${s-120} V${b-48} H${s+120} V${b-26} H${s+150} V${b} Z`,'#f3ead9');
   path(x,`M${s-108} ${b-48} C${s-108} ${b-165} ${s+108} ${b-165} ${s+108} ${b-48} Z`,lg(x,s-108,0,s+108,0,'#ffffff','#d5ccc0'));
   x.fillStyle='#e8b93c';x.fillRect(s-34,b-182,68,50);
   for(const k of[-1,1]){path(x,`M${s+k*16-10} ${b-158} q10 -9 20 0 q-10 7 -20 0`,'#fff','#222',2);el(x,s+k*16,b-158,3.5,4,'#123');}
   path(x,`M${s-2} ${b-150} q8 4 1 9`,null,'#a12',2.5);
   path(x,`M${s-32} ${b-182} L${s-7} ${b-272} H${s+7} L${s+32} ${b-182} Z`,lg(x,s-30,0,s+30,0,'#ffd766','#c98f1e'));
   for(let i=1;i<7;i++)path(x,`M${s-32+i*3.6} ${b-182-i*13} H${s+32-i*3.6}`,null,'#a8731388',2.5);
   path(x,`M${s-16} ${b-272} H${s+16} L${s} ${b-306} Z`,'#e8b93c');}
  // lawn + river + path
  x.fillStyle=lg(x,0,hz,0,H,...M.hill);x.fillRect(0,hz,W,H-hz);
  x.fillStyle='#69b7e2';x.fillRect(600,hz,480,16);x.fillStyle='#ffffff66';x.fillRect(640,hz+5,170,2);x.fillRect(880,hz+9,140,2);
  for(let i=0;i<26;i++){const a=(i/25)*W,r=18+rnd(i)*20;if(Math.abs(a-540)<70)continue;el(x,a,hz+14,r*1.3,r*.7,i%2?'#3c8a4fcc':'#2f7a45cc')}
  const vx=540,vy=880;x.save();x.beginPath();x.moveTo(490,hz+8);x.lineTo(590,hz+8);x.lineTo(1330,H);x.lineTo(-250,H);x.closePath();x.fillStyle=lg(x,0,hz,0,H,...M.path);x.fill();x.clip();
  x.strokeStyle='#7a4a2a44';for(let i=-9;i<=9;i++){x.lineWidth=3;x.beginPath();x.moveTo(vx+i*6,hz);x.lineTo(vx+i*122,H+10);x.stroke()}
  for(let i=1;i<22;i++){const y=vy+1040/(i*.55+.45);if(y<hz+8)break;x.lineWidth=cl((y-vy)/170,1,5);x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}
  x.restore();
  // marigolds along the path
  for(let i=0;i<11;i++){const s=.12+i*i*.0095;for(const k of[-1,1]){const y=vy+1040*s*.93,a=540+k*(790*s*.98+26*s);
    for(let j=0;j<7;j++){const q=a+(rnd(i*31+j+k)-.5)*110*s+k*48*s,z=y-rnd(i*17+j)*76*s;el(x,q,z+10*s,24*s,18*s,'#2d7d3f');}
    for(let j=0;j<7;j++){const q=a+(rnd(i*13+j+k)-.5)*120*s+k*48*s,z=y-20*s-rnd(i*7+j)*76*s;el(x,q,z,17*s,16*s,j%3?'#ff9f1c':'#ffc93c');el(x,q,z,8*s,7*s,'#e87a00')}}}
  const [b,bx]=mk(W,H);bx.filter='blur(9px)';bx.drawImage(c,-14,-14,W+28,H+28);
  return [c,b];
}
function flags(c,T){
  const col=['#1f6fd6','#ffffff','#e0223a','#23a455','#ffcb2e'];
  [[-30,150,1110,250,120,0],[-30,330,1110,90,150,2]].forEach(([x0,y0,x1,y1,sag,o])=>{
    const P=u=>[lerp(x0,x1,u),lerp(y0,y1,u)+sag*4*u*(1-u)+Math.sin(T*1.1+o+u*4)*5];
    c.beginPath();for(let i=0;i<=30;i++)c.lineTo(...P(i/30));c.strokeStyle='#5b4636';c.lineWidth=3;c.stroke();
    const n=13;for(let i=0;i<n;i++){const a=P((i+.12)/n),b=P((i+.88)/n),s=Math.sin(T*2.6+i*.9+o)*12,h=72;
      c.beginPath();c.moveTo(...a);c.lineTo(...b);c.quadraticCurveTo(b[0]+s*.2,b[1]+h/2,b[0]+s,b[1]+h);c.quadraticCurveTo((a[0]+b[0])/2+s,(a[1]+b[1])/2+h+s*.5,a[0]+s,a[1]+h);c.quadraticCurveTo(a[0]+s*.2,a[1]+h/2,...a);
      c.fillStyle=col[(i+o)%5];c.fill();c.fillStyle='#00000018';for(let l=0;l<3;l++)c.fillRect(a[0]+12+s*.5,(a[1]+b[1])/2+20+l*14,b[0]-a[0]-24,3)}});
}

/* ---------- News card ---------- */
const CW=880,CH=620;
function wrap(c,s,w){const o=[];let u='';for(const k of s.split(' ')){const t=u?u+' '+k:k;if(c.measureText(t).width<=w||!u)u=t;else{o.push(u);u=k}}return o.concat(u)}
function makeCard(d,M){
  const [c,x]=mk(CW,CH);x.beginPath();x.roundRect(0,0,CW,CH,44);x.clip();
  x.fillStyle=lg(x,0,0,0,CH,'#ffffff','#f3f6fc');x.fillRect(0,0,CW,CH);
  x.fillStyle=lg(x,0,0,CW,0,M.accent,M.dark);x.fillRect(0,0,CW,116);
  x.fillStyle='#fff';x.font=fnt(58);x.textBaseline='middle';x.fillText(d.tag,46,64);
  x.save();x.beginPath();x.arc(CW-72,58,46,0,TAU);x.fillStyle='#fff';x.fill();x.drawImage(LOGO,CW-116,14,88,88);x.restore();
  let y=140;x.textBaseline='top';x.fillStyle='#0e1630';
  if(d.big){x.font=fnt(190);x.fillStyle=M.accent;x.fillText(d.big,58,y-18);const w=x.measureText(d.big).width;x.fillStyle='#0e1630';let s=60;x.font=fnt(s);let L=wrap(x,d.title,CW-w-150);let yy=y+100-L.length*s*.52;L.forEach(l=>{x.fillText(l,w+88,yy);yy+=s*1.04});y+=202}
  else{x.font=fnt(78);wrap(x,d.title,CW-132).forEach(l=>{x.fillText(l,68,y);y+=80});y+=22}
  x.font=fnt(46,600);const n=d.points.length,gap=Math.min(82,(CH-66-y)/n);
  d.points.forEach((p,i)=>{const cy=y+gap*(i+.5);x.beginPath();x.arc(93,cy,25,0,TAU);x.fillStyle=M.accent;x.fill();x.strokeStyle='#fff';x.lineWidth=7;x.lineCap=x.lineJoin='round';x.beginPath();
    if(d.cross){x.moveTo(84,cy-9);x.lineTo(102,cy+9);x.moveTo(102,cy-9);x.lineTo(84,cy+9)}else{x.moveTo(81,cy+1);x.lineTo(90,cy+10);x.lineTo(106,cy-9)}x.stroke();
    x.fillStyle='#1d2747';x.textBaseline='middle';x.fillText(p,135,cy+4)});
  x.fillStyle='#e6ebf5';x.fillRect(0,CH-58,CW,58);x.fillStyle='#4b5675';x.font=fnt(29,600);x.fillText(d.source,46,CH-27);
  const [b,z]=mk(CW,CH);z.beginPath();z.roundRect(0,0,CW,CH,44);z.clip();z.fillStyle=M.accent;z.fillRect(0,0,CW,CH);z.drawImage(LOGO,CW/2-220,CH/2-220,440,440);
  return [c,b];
}
function drawCard(c,i,x,y,s,rot,spin){
  const f=Math.cos(spin);c.save();c.translate(x,y);c.rotate(rot);c.scale(s*(Math.abs(f)<.03?.03:Math.abs(f)),s);
  c.shadowColor='rgba(10,15,40,.42)';c.shadowBlur=46*s;c.shadowOffsetY=22*s;c.drawImage(CARDS[i][f>=0?0:1],-CW/2,-CH/2);c.restore();
}

/* ---------- Characters (feet at 0,0, y up is negative, about 1500 tall) ---------- */
const SK={l:'#e9b184',m:'#d99a6c',d:'#b87548',line:'#8a4f2c'};
const EX={ // brow inner/outer (+ = down), eye opening, lower-lid squint, mouth curve/width, base opening, cheek blush
  neutral:{bi:0,bo:0,e:1,q:0,c:.45,w:40,o:0,k:.25},
  happy:{bi:-7,bo:-5,e:.98,q:.42,c:1.05,w:52,o:.12,k:.7},
  worried:{bi:-20,bo:9,e:1.12,q:0,c:-.75,w:34,o:0,k:.1},
  stern:{bi:15,bo:-6,e:.86,q:.18,c:-.5,w:36,o:0,k:.05},
  excited:{bi:-20,bo:-17,e:1.2,q:.28,c:1.2,w:58,o:.4,k:.9}};
function limb(c,a,b,d,w0,w1,w2,f){ // tapered two-bone sleeve
  const seg=(p,q,r0,r1)=>{const t=Math.atan2(q[1]-p[1],q[0]-p[0]),n=[Math.sin(t),-Math.cos(t)];c.beginPath();c.moveTo(p[0]+n[0]*r0,p[1]+n[1]*r0);c.lineTo(q[0]+n[0]*r1,q[1]+n[1]*r1);c.arc(...q,r1,t-Math.PI/2,t+Math.PI/2);c.lineTo(p[0]-n[0]*r0,p[1]-n[1]*r0);c.arc(...p,r0,t+Math.PI/2,t-Math.PI/2);c.fill()};
  c.fillStyle=f;seg(a,b,w0,w1);seg(b,d,w1,w2);
}
function ik(s,t,l1,l2,side){let dx=t[0]-s[0],dy=t[1]-s[1],d=Math.hypot(dx,dy),m=(l1+l2)*.998;if(d>m){dx*=m/d;dy*=m/d;d=m}d=Math.max(d,Math.abs(l1-l2)+6);
  const a=Math.atan2(dy,dx),k=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),e=a+side*k;return[[s[0]+Math.cos(e)*l1,s[1]+Math.sin(e)*l1],[s[0]+dx,s[1]+dy]]}
function hand(c,p,ang,side,mode,sc=1){c.save();c.translate(...p);c.rotate(ang);c.scale(side*sc,sc);
  // local: wrist at 0,0, fingers toward +y, thumb toward -x (body side)
  const g=lg(c,-24,0,28,0,SK.l,SK.d);
  if(mode=='open'||mode=='relax'){
    path(c,'M-19 -10 C-26 14 -28 30 -24 46 C-14 58 16 58 24 44 C27 26 23 6 18 -10 Z',g);
    const F=mode=='open'?[[-17,98,-6],[-5,108,-2],[8,104,3],[19,92,8]]:[[-16,78,2],[-5,84,1],[7,82,0],[17,74,-1]];
    F.forEach(([x,l,t])=>{c.lineCap='round';c.lineWidth=14.5;c.strokeStyle=SK.m;c.beginPath();c.moveTo(x,42);c.lineTo(x+t,l-6);c.stroke();c.lineWidth=1.6;c.strokeStyle=SK.line+'66';c.beginPath();c.moveTo(x+7,48);c.lineTo(x+t+7,l-10);c.stroke()});
    c.lineWidth=16;c.strokeStyle=SK.l;c.beginPath();c.moveTo(-18,16);c.quadraticCurveTo(-36,30,mode=='open'?-44:-32,mode=='open'?44:56);c.stroke();
  }else path(c,'M-20 -10 C-32 14 -32 44 -18 56 C-4 64 20 62 26 46 C32 28 24 4 18 -10 Z',g);
  c.restore()}
function thumb(c,p,side){c.save();c.translate(...p);c.scale(side,1);c.lineCap='round';c.lineWidth=27;c.strokeStyle='#0002';c.beginPath();c.moveTo(12,12);c.lineTo(-25,4);c.stroke();c.lineWidth=25;c.strokeStyle=SK.m;c.beginPath();c.moveTo(12,6);c.quadraticCurveTo(-6,-5,-25,-3);c.stroke();el(c,-28,-4,8.5,7,'#f6cfae');c.restore()}

function head(c,p,woman){
  const E=p.ex,lx=p.look[0]*15,ly=p.look[1]*9;
  c.save();c.translate(0,-1318);c.translate(0,130);c.rotate(p.tilt);c.translate(0,-130);
  if(woman){ // hair behind
    path(c,'M-128 20 C-150 -110 -80 -176 0 -176 C80 -176 150 -110 128 20 C126 70 104 96 80 100 L-80 100 C-104 96 -126 70 -128 20 Z','#1d1215');
    el(c,-lx*.5+8,-178,62,48,lg(c,0,-226,0,-130,'#3a2529','#150c0e'));path(c,'M-38 -190 q44 -30 88 4 M-34 -172 q40 -20 82 6',null,'#57383d',4);
    for(let i=0;i<7;i++){const a=Math.PI*(1.02+i*.16);el(c,-lx*.5+8+Math.cos(a)*64,-166+Math.sin(a)*48,13,13,i%2?'#ff9f1c':'#ffc93c');el(c,-lx*.5+8+Math.cos(a)*64,-166+Math.sin(a)*48,5,5,'#d96a00')}
  }
  // ears
  for(const s of[-1,1]){el(c,s*(woman?112:117)-lx*.3,14,17,29,SK.m);el(c,s*(woman?113:118)-lx*.3,14,9,18,SK.d);
    if(woman){const a=Math.sin(p.t*3+s)*.12+p.walk*.1*Math.sin(p.ph);c.save();c.translate(s*114-lx*.3,42);c.rotate(a);el(c,0,8,11,11,'#f2b91d');el(c,0,8,5,5,'#c8102e');path(c,'M-15 20 Q0 10 15 20 L11 38 Q0 46 -11 38 Z',lg(c,-15,0,15,0,'#ffe07a','#c98a10'));for(const k of[-8,0,8])el(c,k,47,3.6,5,'#f2b91d');c.restore()}}
  const j=woman?[106,46,137]:[114,60,144];
  const face=`M${-j[0]-4} -34 C${-j[0]-6} 46 ${-j[1]-34} ${j[2]-26} ${-j[1]*.55} ${j[2]-5} Q0 ${j[2]+7} ${j[1]*.55} ${j[2]-5} C${j[1]+34} ${j[2]-26} ${j[0]+6} 46 ${j[0]+4} -34 C${j[0]} -140 ${-j[0]} -140 ${-j[0]-4} -34 Z`;
  const g=c.createRadialGradient(-24+lx,-10,20,0,10,165);g.addColorStop(0,'#f3c299');g.addColorStop(.55,SK.l);g.addColorStop(1,'#c98658');path(c,face,g);
  c.save();c.clip(new Path2D(face));
  for(const s of[-1,1]){const b=c.createRadialGradient(s*68+lx,54+ly,2,s*68+lx,54+ly,40);b.addColorStop(0,`rgba(232,92,74,${.5*E.k})`);b.addColorStop(1,'rgba(232,92,74,0)');c.fillStyle=b;c.fillRect(-140,0,280,130)}
  if(!woman){path(c,`M-130 -60 L-108 -60 Q-104 -10 -110 26 L-130 26 Z M130 -60 L108 -60 Q104 -10 110 26 L130 26 Z`,'#221715');
    const b=lg(c,0,50,0,150,'#5a3a2c00','#5a3a2c44');c.fillStyle=b;c.fillRect(-130,50,260,110)}
  c.restore();
  c.save();c.translate(lx,ly);
  // eyes
  const bl=p.blink,op=E.e*(1-bl);
  for(const s of[-1,1]){const ex=s*47,ey=0,rx=woman?26:24,ry=20*op;
    if(op>.12){c.save();c.beginPath();c.moveTo(ex-rx,ey+3);c.quadraticCurveTo(ex-s*2,ey-ry*1.65,ex+rx,ey+(s>0?-1:3));c.quadraticCurveTo(ex,ey+ry*1.35*(1-E.q*.7),ex-rx,ey+3);c.closePath();c.fillStyle='#fffaf5';c.fill();c.clip();
      const ix=ex+p.look[0]*7+p.gaze[0]*8,iy=ey-1+p.look[1]*4+p.gaze[1]*7;el(c,ix,iy,14.5,15.5,'#4a2614');el(c,ix,iy,12,13,lg(c,0,iy-13,0,iy+13,'#2a120a','#7a4424'));el(c,ix,iy,6.6,7,'#0d0605');el(c,ix+5,iy-6,4.4,4.4,'#fff');el(c,ix-5,iy+5,2,2,'#ffffffaa');
      c.fillStyle='#5a2a1a33';c.fillRect(ex-30,ey-ry-14,60,14+ry*.35);c.restore()}
    c.beginPath();if(woman&&s<0){c.moveTo(ex-rx-9,ey-5);c.lineTo(ex-rx-1,ey+3)}else c.moveTo(ex-rx-1,ey+3);c.quadraticCurveTo(ex-s*2,ey+4-(ry*1.65+4)*(op>.12?1:-.35),ex+rx+1,ey+3);if(woman&&s>0)c.lineTo(ex+rx+9,ey-5);c.strokeStyle='#23120e';c.lineWidth=woman?7:5.5;c.lineCap=c.lineJoin='round';c.stroke();
    if(E.q>.1&&op>.12)path(c,`M${ex-19} ${ey+22-E.q*6} Q${ex} ${ey+28-E.q*8} ${ex+19} ${ey+22-E.q*6}`,null,SK.line+'44',2.2);
    // brow
    const bi=-44+E.bi,bo=-42+E.bo,t=woman?8:13;c.beginPath();c.moveTo(s*20,bi+t*.4);c.quadraticCurveTo(s*46,Math.min(bi,bo)-12-t*.3+Math.abs(E.bi-E.bo)*.25,s*80,bo+4);c.quadraticCurveTo(s*46,Math.min(bi,bo)-10+t*.8+Math.abs(E.bi-E.bo)*.25,s*21,bi+t*1.35);c.closePath();c.fillStyle='#1f1311';c.fill();c.strokeStyle='#1f1311';c.lineWidth=2.5;c.stroke();
  }
  if(E.bi>8)for(const s of[-1,1])path(c,`M${s*7} -44 q${s*-3} 10 ${s} 19`,null,SK.line+'88',3);
  if(E.bi<-15&&E.c<0)for(const k of[0,1])path(c,`M-26 ${-82+k*12} q26 ${8-k*2} 52 0`,null,SK.line+'55',3);
  // nose
  path(c,'M-15 44 Q-21 56 -9 58 Q0 64 9 58 Q21 56 15 44',null,SK.line+'bb',3.6);el(c,-3,42,7,10,'#ffffff33');
  if(woman)el(c,17,50,4,4,'#ffd23f');
  // mouth
  const o=cl(Math.max(p.mouth,E.o*.75)),w=E.w*(1-.16*p.mouth),cy=90,k=E.c,cr=cy-k*11,up=cy+k*7-o*7,lo=cy+k*12+o*46;
  if(o>.07){const mp=`M${-w} ${cr} Q0 ${up*2-cr} ${w} ${cr} Q${w*.62} ${lo+3} 0 ${lo} Q${-w*.62} ${lo+3} ${-w} ${cr} Z`,m=path(c,mp,'#5c1218');c.save();c.clip(m);el(c,0,lo+6,w*.55,15,'#e0626a');c.beginPath();c.moveTo(-w,cr-5);c.quadraticCurveTo(0,up*2-cr-3,w,cr-5);c.lineTo(w,cr+9);c.quadraticCurveTo(0,up*2-cr+19,-w,cr+9);c.fillStyle='#fff';c.fill();c.restore();path(c,mp,null,woman?'#c2263a':'#a5573f',woman?7:4.5)}
  else path(c,`M${-w} ${cr} Q0 ${cy*2+k*14-cr} ${w} ${cr}`,null,woman?'#c2263a':'#8f4430',woman?8:6);
  if(k>.5)for(const s of[-1,1])path(c,`M${s*(w+6)} ${cr-9} q${s*7} 9 ${s*2} 18`,null,SK.line+'88',3);
  if(woman){el(c,0,-42,7.5,7.5,'#c8102e')}
  c.restore();
  if(woman){
    const px=lx*.8;const hp=s=>`M${px} -138 C${s*62} -138 ${s*116} -104 ${s*122} 22 C${s*108} -14 ${s*100} -44 ${s*78} -70 C${s*54} -92 ${s*22} -100 ${px} -112 Z`;
    for(const s of[-1,1]){path(c,hp(s),lg(c,0,-140,0,20,'#46292e','#1a0f12'),'#1a0f12',2);path(c,`M${px+s*16} -128 C${s*66} -122 ${s*98} -88 ${s*110} -30`,null,'#6d474c66',5)}
    path(c,'M-124 -20 C-136 -120 -70 -170 0 -170 C70 -170 136 -120 124 -20 C112 -96 66 -136 0 -138 C-66 -136 -112 -96 -124 -20 Z','#22161a');
    path(c,`M${px*.6} -166 Q${px} -130 ${px} -92`,null,'#f2b91d',5);el(c,px,-86,13,13,'#f2b91d');el(c,px,-86,6.5,6.5,'#d3142f');for(const k of[-8,0,8])el(c,px+k,-70,3,4,'#f2b91d');
  }else{ // Dhaka topi
    const d='M-124 -52 C-128 -100 -118 -140 -104 -160 C-70 -206 -40 -222 -8 -218 C40 -212 86 -196 108 -166 C122 -142 128 -98 124 -52 C70 -82 -70 -82 -124 -52 Z';
    c.save();c.translate(-lx*.25,0);path(c,d,'#b3202f');c.save();c.clip(new Path2D(d));c.translate(-8,-60);c.rotate(-.05);c.scale(.62,.62);c.fillStyle=DHAKA;c.fillRect(-260,-320,520,360);c.restore();
    path(c,d,lg(c,-124,0,124,0,'#0000','#ffffff18','#00000055'));path(c,'M-104 -160 C-50 -140 40 -146 108 -166',null,'#3a080f88',5);path(c,'M-104 -158 C-50 -138 40 -144 108 -164',null,'#ffffff33',2);path(c,'M-124 -53 C-70 -83 70 -83 124 -53',null,'#4a0d15',6);
    // crossed-khukuri style badge
    c.save();c.translate(0,-112);for(const s of[-1,1]){c.save();c.scale(s,1);c.rotate(.75);path(c,'M-3 16 L-3 2 Q-12 -10 0 -28 Q9 -12 4 2 L4 16 Z','#f4f6fa','#76808f',1.6);c.restore()}el(c,0,2,5,5,'#ffd23f');c.restore();c.restore();
  }
  c.restore();
}
function neck(c,w){path(c,`M${-w} -1215 L${-w-4} -1150 Q0 -1040 ${w+4} -1150 L${w} -1215 Z`,lg(c,0,-1215,0,-1120,'#a8683f',SK.m))}

function legsMan(c,p){
  const o=[-1,1].map(s=>({s,f:Math.sin(p.ph+(s>0?Math.PI:0))*p.walk,l:Math.max(0,Math.cos(p.ph+(s>0?Math.PI:0)))*54*p.walk})).sort((a,b)=>a.f-b.f);
  for(const {s,f,l} of o){const x=s*66,y=f*28-l,k=1+f*.09,ky=-335-l*.75+f*8,kx=s*(70+l*.12),a=y-44;
    c.save();c.translate(x+s*5,y);c.scale(k,k);path(c,'M-38 -4 C-42 -44 -26 -62 0 -62 C26 -62 42 -44 38 -4 C34 8 -34 8 -38 -4 Z',lg(c,0,-60,0,6,'#4a4a55','#0f0f14'));path(c,'M-22 -40 Q0 -52 22 -40',null,'#ffffff44',4);path(c,'M-38 -3 C-34 8 34 8 38 -3',null,'#000',5);c.restore();
    path(c,`M${s*2} -690 L${s*142} -690 C${s*150} -540 ${kx+s*66} ${ky-40} ${kx+s*48} ${ky+60} C${x+s*44} ${a-120} ${x+s*36} ${a-60} ${x+s*34} ${a} Q${x} ${a+14} ${x-s*30} ${a} C${x-s*34} ${a-80} ${kx-s*46} ${ky+60} ${kx-s*52} ${ky-20} C${s*8} -480 ${s*4} -560 ${s*2} -690 Z`,lg(c,s>0?0:-140,0,s>0?140:0,0,s>0?'#cfc4ad':'#f6efdf',s>0?'#efe6d2':'#d6cbb4'));
    for(let i=0;i<4;i++){const q=a-22-i*30;path(c,`M${x-28} ${q} q28 ${12-i} 56 -4`,null,'#a8997a88',4)}
    path(c,`M${kx-20} ${ky-10} q24 20 50 4`,null,'#a8997a66',4);
  }
}
function man(c,p){
  const sw=Math.sin(p.ph)*p.walk,by=-Math.abs(Math.cos(p.ph))*12*p.walk+Math.sin(p.t*2.1)*2.5;
  legsMan(c,p);c.save();c.translate(sw*7,by);
  // daura skirt
  const h1=sw*16,h2=Math.sin(p.ph*2+.6)*9*p.walk;
  path(c,`M-126 -800 C-138 -680 -176 -540 ${-196+h1} -424 Q-120 ${-398+h2} ${-20+h1} -412 Q90 ${-396-h2} ${196+h1} -424 C176 -540 138 -680 126 -800 Z`,lg(c,-190,0,190,0,'#efe6d1','#fffaf0','#fbf4e4','#d5c9b0'));
  path(c,`M44 -800 C70 -660 84 -540 ${92+h1} -404`,null,'#b7a98a',5);
  for(const [a,b] of[[-84,-140],[-34,-62],[118,150]])path(c,`M${a} -720 Q${(a+b)/2-6} -570 ${b+h1} -424`,null,'#c9bc9f88',5);
  path(c,`M${-194+h1} -436 Q-120 ${-410+h2} ${-20+h1} -424 Q90 ${-408-h2} ${194+h1} -436`,null,'#c9bc9f',3);
  neck(c,46);
  // daura torso
  path(c,'M-58 -1162 C-90 -1140 -140 -1136 -168 -1106 C-170 -1010 -148 -940 -126 -780 L126 -780 C148 -940 170 -1010 168 -1106 C140 -1136 90 -1140 58 -1162 Q0 -1106 -58 -1162 Z',lg(c,-160,0,160,0,'#efe6d1','#fffaf0','#f6eedb','#d9cdb4'));
  path(c,'M-60 -1166 Q-52 -1118 6 -1108 L74 -960 L64 -780',null,'#b7a98a',6);path(c,'M60 -1166 Q50 -1128 6 -1108',null,'#b7a98a',6);
  path(c,'M-60 -1172 Q0 -1100 60 -1172 L56 -1148 Q0 -1078 -56 -1148 Z','#fffaf0','#b7a98a',3);
  const tie=(x,y,r)=>{c.save();c.translate(x,y);c.rotate(r+sw*.08);path(c,'M0 0 Q-26 -20 -34 -2 Q-22 10 0 0 Q26 -20 34 -2 Q22 10 0 0 Z','#f1e7cf','#a8997a',2.6);path(c,'M0 2 q-6 28 -14 46 M0 2 q8 26 10 50',null,'#cdbf9e',6);el(c,0,0,6,6,'#d9cba9');c.restore()};
  tie(38,-1040,.2);tie(64,-862,.1);
  waistcoat(c,sw);
  if(p.pocket)pocketMan(c);else{}
  head(c,p,false);c.restore();return{sw,by};
}
function waistcoat(c,sw){for(const s of[-1,1]){c.save();c.scale(s,1);path(c,`M62 -1164 C98 -1144 142 -1138 164 -1112 C158 -1070 146 -1030 152 -980 C150 -900 150 -800 ${166+s*sw*5} -688 Q124 -672 ${88+s*sw*5} -684 C92 -820 98 -930 84 -1000 C76 -1060 62 -1110 62 -1164 Z`,lg(c,60,0,166,0,s<0?'#3a3f52':'#2b2f40',s<0?'#262a38':'#171a26'));
    path(c,'M62 -1162 C62 -1110 76 -1060 84 -1000 C98 -930 92 -820 88 -686',null,'#59607a',4);for(const y of[-960,-890,-820])el(c,99,y,5.5,5.5,'#c9a24a');c.restore()}
  c.save();c.translate(-126,-975);path(c,'M-18 0 L-14 -22 L-2 -12 L8 -26 L18 0 Z',DHAKA2);path(c,'M-21 0 H21',null,'#59607a',5);c.restore();}
function armhole(c,sw){c.save();const q=new Path2D();for(const s of[-1,1])q.addPath(new Path2D(`M${s*50} -1200 L${s*138} -1200 C${s*128} -1120 ${s*112} -1080 ${s*122} -960 L${s*50} -960 Z`));c.clip(q);waistcoat(c,sw);c.restore();for(const s of[-1,1])path(c,`M${s*136} -1131 C${s*128} -1100 ${s*112} -1070 ${s*122} -960`,null,'#0b0d16',4)}
function pocketMan(c){path(c,'M100 -776 L152 -776 L156 -704 Q128 -694 100 -702 Z','#1b1e2b','#59607a',3);path(c,'M98 -778 H154',null,'#6d7592',7)}
function cholo(c,sw){
  // cholo
  path(c,'M-46 -1158 C-80 -1138 -122 -1132 -146 -1102 C-146 -1010 -132 -920 -114 -800 L114 -800 C132 -920 146 -1010 146 -1102 C122 -1132 80 -1138 46 -1158 Q0 -1070 -46 -1158 Z',lg(c,-146,0,146,0,'#a5152c','#d12a42','#b81c34','#7a0c1e'));
  path(c,'M-48 -1160 Q-36 -1096 8 -1080 L62 -930 L60 -800',null,'#f2b91d',8);path(c,'M48 -1160 Q38 -1104 8 -1080',null,'#f2b91d',8);
  path(c,'M-90 -1000 Q-60 -960 -84 -890',null,'#00000022',8);
  // pote + tilhari
  for(let k=0;k<3;k++){for(let i=0;i<=22;i++){const u=i/22,x=lerp(-48+k*3,48-k*3,u),y=-1146+k*4+4*u*(1-u)*(74+k*15);el(c,x,y,4.6,4.6,k==1?'#ffd23f':'#1fae62')}}
  path(c,'M-9 -1046 h18 v44 q-9 8 -18 0 Z',lg(c,-9,0,9,0,'#ffe07a','#c98a10'),'#a26c08',2);for(const y of[-1034,-1022,-1010])path(c,`M-9 ${y} h18`,null,'#a26c08',2);
  // Dhaka shawl
  const sh='M66 -1152 C96 -1142 128 -1132 148 -1100 C146 -1000 134 -900 120 -800 L58 -800 C76 -920 78 -1040 66 -1152 Z';path(c,sh,'#a81d2c');c.save();c.clip(new Path2D(sh));c.scale(.6,.6);c.fillStyle=DHAKA2;c.fillRect(60,-1960,240,700);c.restore();path(c,sh,lg(c,60,0,150,0,'#0000','#0004'),'#f2b91d',4);
  // braid
  const bx=-108;for(let i=-3;i<11;i++){const y=-1168+i*31,x=bx+(i<0?-i*6:0)+Math.sin(i*.45)*7+sw*i*1.1;for(const s of[-1,1])el(c,x+s*9,y,17-i*.35,20,lg(c,x-20,y,x+20,y,'#4a2d32','#160c0e'),s*.55)}
  {const x=bx+Math.sin(5)*7+sw*12,y=-822;path(c,`M${x-13} ${y-14} h26 v14 h-26 Z`,'#f2b91d');path(c,`M${x-12} ${y} L${x-20+sw*8} ${y+66} L${x+20+sw*8} ${y+66} L${x+12} ${y} Z`,'#d3142f');}
}
function armholeW(c,sw){c.save();const q=new Path2D();for(const s of[-1,1])q.addPath(new Path2D(`M0 -1300 L${s*116} -1300 L${s*116} -1160 C${s*110} -1100 ${s*98} -1060 ${s*110} -985 L0 -985 Z`));c.clip(q);cholo(c,sw);c.restore();for(const s of[-1,1])path(c,`M${s*114} -1128 C${s*108} -1090 ${s*99} -1060 ${s*110} -985`,null,'#4a071266',4)}
function woman(c,p){
  const sw=Math.sin(p.ph)*p.walk,by=-Math.abs(Math.cos(p.ph))*11*p.walk+Math.sin(p.t*2.1+1)*2.5;
  for(const s of[-1,1]){const f=Math.sin(p.ph+(s>0?Math.PI:0))*p.walk,l=Math.max(0,Math.cos(p.ph+(s>0?Math.PI:0)))*20*p.walk;c.save();c.translate(s*58,f*24-l);path(c,'M-32 -2 C-36 -40 -20 -56 0 -56 C20 -56 36 -40 32 -2 Q0 8 -32 -2 Z',lg(c,0,-56,0,4,'#e24a5c','#8e1022'));el(c,0,-24,8,6,'#f2b91d');c.restore()}
  c.save();c.translate(sw*8,by);
  const h=sw*26,h2=Math.sin(p.ph*2)*8*p.walk;
  const sk=`M-122 -800 C-160 -700 -186 -400 ${-206+h} -44 Q-100 ${-18+h2} ${h} -24 Q110 ${-18-h2} ${206+h} -44 C186 -400 160 -700 122 -800 Z`;
  path(c,sk,lg(c,-200,0,200,0,'#0c6b4c','#17966b','#128059','#084a36'));c.save();c.clip(new Path2D(sk));
  // hem band in Dhaka cloth
  c.save();c.translate(h,0);const hem=new Path2D(`M-260 -150 Q0 ${-112+h2} 260 -150 L260 0 L-260 0 Z`);c.fillStyle='#a81d2c';c.fill(hem);c.save();c.clip(hem);c.scale(.8,.8);c.fillStyle=DHAKA;c.fillRect(-330,-220,660,230);c.restore();path(c,`M-260 -152 Q0 ${-114+h2} 260 -152`,null,'#f2b91d',9);c.restore();
  for(let i=0;i<6;i++){const a=-26+i*15,b=-74+i*36;path(c,`M${a} -760 C${a} -520 ${b} -320 ${b+h} -10`,null,i%2?'#ffffff1c':'#00000038',i%2?6:8)}
  path(c,`M-100 -740 C-130 -500 -150 -260 ${-158+h} -20 M108 -740 C134 -500 150 -260 ${160+h} -20`,null,'#00000022',10);
  for(let r=0;r<5;r++)for(const s of[-1,1])for(let q=0;q<2;q++){const y=-660+r*105,x=s*(74+q*46+r*8)+h*(r/6);el(c,x,y,5,5,'#f2b91d');for(let z=0;z<4;z++)el(c,x+Math.cos(z*TAU/4)*9,y+Math.sin(z*TAU/4)*9,3.4,3.4,'#ffdf7e')}
  c.restore();
  neck(c,38);
  cholo(c,sw);
  // patuka sash
  path(c,'M-120 -838 Q0 -812 120 -838 L130 -738 Q0 -708 -130 -738 Z',lg(c,0,-838,0,-715,'#ffe9a6','#f4c64e','#d99a1f'));for(const k of[0,1,2])path(c,`M${-122-k*2} ${-814+k*24} Q0 ${-786+k*26} ${122+k*2} ${-814+k*24}`,null,'#b97c1488',4);
  c.save();c.translate(-78,-770);c.rotate(sw*.09);path(c,'M-12 0 L-30 150 L4 156 L10 0 Z M4 0 L18 122 L44 114 L20 0 Z','#f0bd42','#b97c14',2.5);path(c,'M-26 124 L4 130 M18 98 L42 92',null,'#c8102e',7);c.restore();el(c,-74,-774,22,19,'#ffdc7a');path(c,'M-88 -778 q14 10 28 2',null,'#b97c14',3);
  head(c,p,true);c.restore();return{sw,by};
}
function pocketWoman(c){path(c,'M62 -806 Q94 -812 122 -820 L128 -740 Q96 -726 64 -724 Z',lg(c,0,-820,0,-726,'#ffe09a','#e0a52b'));path(c,'M62 -806 Q94 -812 122 -820',null,'#b97c14',4)}
const ST={man:{f:man,sx:152,sy:-1088,sl:['#f4ecd9','#d9cdb4'],cuff:'#c9bc9f',pk:[127,-792],pf:pocketMan},woman:{f:woman,sx:132,sy:-1084,sl:['#bf2038','#86101f'],cuff:'#f2b91d',pk:[96,-816],pf:pocketWoman}};

function arm(c,S,side,target,o){ // returns actual hand point
  const s=[side*S.sx,S.sy],[e,h]=ik(s,target,226,232,side>0?-1:1);
  limb(c,[s[0]+2,s[1]+4],[e[0]+2,e[1]+5],[h[0],h[1]+4],50,41,33,'#0002');
  limb(c,s,e,h,48,39,31,lg(c,s[0]-50,0,s[0]+50,0,...(side<0?S.sl:[...S.sl].reverse())));
  const a=Math.atan2(h[1]-e[1],h[0]-e[0]);
  const tx=e[0]*.6+s[0]*.4,ty=e[1]*.8+s[1]*.2;path(c,`M${e[0]-14} ${e[1]-16} q14 12 30 4`,null,'#0000001c',5);
  c.save();c.translate(...h);c.rotate(a);path(c,'M-16 -31 L2 -30 L2 30 L-16 31 Z',S.cuff);c.restore();
  hand(c,h,a-Math.PI/2+(o.rot||0),side,o.mode||'relax',o.sc||1);return h;
}

/* ---------- Scenes ---------- */
const FY=(s,end,fe)=>880+(fe-880)*s/end;
function expr(sc,who,t){let cur=EX[sc.expr[0][1]];for(const [at,n] of sc.expr){const u=ss((t-at)/.45);if(u>0)cur=mix(cur,EX[n],u)}return cur}
function actor(sc,who,t,T){
  const duo=sc.cast.length>1,i=sc.cast.indexOf(who),end=duo?.9:1.06,fe=duo?1960:1985,u=sc.walkEnd>0?cl(t/sc.walkEnd):1;
  const ue=u<.85?u*1.06:lerp(.901,1,eo((u-.85)/.15));
  const s=sc.type=='outro'?end:1/lerp(1/(duo?.3:.34),1/end,ue),walk=sc.type=='outro'?0:1-ss((t-sc.walkEnd+.35)/.35);
  const xe=duo?(i?228:-228):0,x=540+xe*(s/end)*(1),y=FY(s,end,fe);
  const env=JOB.env[who][Math.min(JOB.N-1,Math.round(T*JOB.fps))]||0,seed=who=='man'?0:7;
  const bt=(T+.6+seed*.37)%3.1,blink=bt<.16?Math.sin(bt/.16*Math.PI):0;
  const look=[Math.sin(T*.7+seed)*.35+(duo?(i?-.25:.25):0),Math.sin(T*.9+seed*2)*.2];
  let tilt=Math.sin(T*1.3+seed)*.025+env*.025*Math.sin(T*5),gaze=[0,0];
  if(sc.card){const g=ss((t-sc.pull)/.2)*(1-ss((t-sc.pull-.75)/.3));gaze=[(who==sc.holder?.8:.7*(i?-1:1))*g,.9*g];look[1]+=g*.9;look[0]+=(who==sc.holder?.5:.5)*g;
    if(sc.mood=='warn'&&t>sc.pull+1.3){const q=t-sc.pull-1.3;look[0]+=Math.sin(q*6.5)*.9*Math.exp(-((q-.6)**2)*2.2)}}
  if(sc.mood=='proud'||sc.type=='outro')tilt+=(i?1:-1)*.03;
  return{who,i,s,x,y,p:{t:T+seed,ph:t*TAU*1.02+(i?Math.PI*.9:0),walk,ex:expr(sc,who,t),mouth:env,look,gaze,tilt,blink}};
}
function seam(c,a,sw,by){c.save();c.translate(sw*(a.who=='man'?7:8),by);if(a.who=='man')armhole(c,sw);else{armholeW(c,sw)}head(c,a.p,a.who=='woman');c.restore()}
function drawScene(sc,k,T){
  const t=T-sc.start,M=MOOD[sc.mood],c=X,[bg,bl]=BGS[sc.mood];
  const foc=sc.card?ss((t-sc.pull)/.8):sc.type=='outro'?1:0,z=1+.05*cl(t/Math.max(1,sc.walkEnd||2));
  c.save();c.translate(540,880);c.scale(z,z);c.translate(-540,-880);c.drawImage(bg,0,0);if(foc>0){c.globalAlpha=foc;c.drawImage(bl,0,0);c.globalAlpha=1}c.restore();
  flags(c,T);
  if(sc.mood=='warn'){const g=c.createRadialGradient(540,900,400,540,900,1250);g.addColorStop(0,'#0000');g.addColorStop(1,'#0a0618aa');c.fillStyle=g;c.fillRect(0,0,W,H)}
  const A=sc.cast.map(w=>actor(sc,w,t,T));
  let card=null;
  if(sc.card){const a=A.find(q=>q.who==sc.holder),S=ST[sc.holder],q=t-sc.pull-.42; // hand reaches pocket in .42s
    const P=[a.x+S.pk[0]*a.s,a.y+S.pk[1]*a.s];
    if(q>0){const u1=ss(q/.28),u2=cl((q-.28)/.62),e=back(u2),duo=A.length>1,C=[540,duo?1305:1275];
      const up=[P[0]+10,P[1]+30-95*u1];card={x:lerp(up[0],C[0],e),y:lerp(up[1],C[1],ss(u2))-Math.sin(u2*Math.PI)*60,s:lerp(.075,1,e),rot:lerp(1.45,0,ss(u2))+Math.sin(T*1.5)*.012*u2,spin:TAU*(1-eo(u2)),u2,inP:u2<=0};
      card.y+=Math.sin(T*2.1)*4*u2}}
  for(const a of A){const S=ST[a.who],side=[-1,1];c.save();
    el(c,a.x,a.y+4,215*a.s,34*a.s,'#1a102866');c.translate(a.x,a.y);c.scale(a.s,a.s);
    const loc=(x,y)=>[(x-a.x)/a.s,(y-a.y)/a.s];
    a.p.pocket=true;const {sw,by}=S.f(c,a.p);
    a.thumbs=[];
    if(sc.type=='outro'){const n=ss((t-.1)/.5),bow=0;for(const s of side){const tg=[lerp(s*215,s*17,n),lerp(-660,-905,n)];const e=ik([s*S.sx,S.sy],tg,226,232,s>0?-1:1);
        limb(c,[s*S.sx,S.sy+3],e[0],e[1],49,40,31,lg(c,s*S.sx-50,0,s*S.sx+50,0,...S.sl));a.nm=n}
      seam(c,a,sw,by);
      if(n>.6){c.save();c.translate(0,-905);c.globalAlpha=ss((n-.6)/.3);path(c,'M-48 26 L-40 -24 L40 -24 L48 26 Q0 44 -48 26 Z',S.cuff);path(c,'M-34 -14 C-34 -60 -20 -96 -9 -138 Q-4 -150 0 -140 Q4 -150 9 -138 C20 -96 34 -60 34 -14 Q0 4 -34 -14 Z',lg(c,-34,0,34,0,SK.l,'#f3c299',SK.m,SK.d),SK.line+'99',2.5);path(c,'M0 -138 V-14 M-12 -112 Q-18 -80 -20 -58 M12 -112 Q18 -80 20 -58',null,SK.line+'aa',2.5);path(c,'M-20 -46 Q-6 -66 0 -74 Q6 -66 20 -46',null,SK.line+'88',3);c.restore()}
    }else for(const s of side){const f=Math.sin(a.p.ph+(s<0?Math.PI:0))*a.p.walk; // opposite arm to leg
      let tg=[s*(206-Math.max(0,f)*36)+sw*7,-655-Math.max(0,f)*46+Math.min(0,f)*-24+by],o={mode:'relax',sc:1+Math.max(0,f)*.14,rot:s*.1};
      const pull=sc.card&&a.who==sc.holder&&s>0,duo=A.length>1;
      if(sc.card){
        if(pull){const r=ss((t-sc.pull)/.4);const pk=[S.pk[0]+6,S.pk[1]-22];tg=[lerp(tg[0],pk[0],r)+Math.sin(r*Math.PI)*70,lerp(tg[1],pk[1],r)];if(r>.5)o={mode:'grip',rot:0};
          if(card){const hw=CW/2*card.s*Math.abs(Math.cos(card.spin)),e=loc(card.x+hw*Math.cos(card.rot)*1,card.y+hw*Math.sin(card.rot));const v=card.u2>0?1:0;tg=[lerp(e[0]-(1-card.u2)*4,e[0]+4,card.u2),e[1]-(1-card.u2)*30-45*card.u2];o={mode:'grip',rot:0};}}
        else if(card&&(!duo||(a.who!=sc.holder&&s<0))){const r=ss((card.u2-.45)/.55),e=loc(card.x-CW/2*card.s,card.y-45);tg=[lerp(tg[0],e[0]-4,r),lerp(tg[1],e[1],r)];if(r>.5)o={mode:'grip',rot:0};if(r>.93)a.thumbs.push([-1])}
      }
      // free hand gesture while talking on the walk
      const h=arm(c,S,s,tg,o);if(pull&&card&&card.u2>.25)a.thumbs.push([1,h]);else if(a.thumbs.length&&a.thumbs[a.thumbs.length-1].length==1)a.thumbs[a.thumbs.length-1].push(h);
    }
    if(sc.type!='outro')seam(c,a,sw,by)
    if(sc.card&&a.who==sc.holder&&(!card||card.inP)&&t>sc.pull+.3){if(card){c.restore();drawCard(c,k,card.x,card.y,card.s,card.rot,0);c.save();c.translate(a.x,a.y);c.scale(a.s,a.s)}c.translate(sw*7,by);S.pf(c)}
    c.restore();
  }
  if(sc.mood=='proud'&&sc.card&&t>sc.pull+1){const q=t-sc.pull-1;for(let i=0;i<70;i++){const v=260+rnd(i)*240,y=-60-rnd(i+9)*900+q*v;if(y>H)continue;const x=rnd(i+50)*W+Math.sin(q*2+i)*40;c.save();c.translate(x,y);c.rotate(q*3+i);c.scale(1,Math.cos(q*6+i));c.fillStyle=['#c8102e','#0038a0','#ffd23f','#fff','#23a455'][i%5];c.fillRect(-9,-14,18,28);c.restore()}}
  if(card&&!card.inP){drawCard(c,k,card.x,card.y,card.s,card.rot,card.spin);
    for(const a of A){c.save();c.translate(a.x,a.y);c.scale(a.s,a.s);for(const [s,h] of a.thumbs)thumb(c,h,s);c.restore()}
    // sparkle burst
    const b=(card.u2-.55)/.45;if(sc.mood!='warn'&&b>0&&b<1)for(let i=0;i<18;i++){const an=i/18*TAU,r=lerp(380,640,eo(b));el(c,card.x+Math.cos(an)*r,card.y+Math.sin(an)*r*.8,10*(1-b),10*(1-b),i%2?'#ffd23f':'#fff')}}
  if(sc.type=='outro'){const e=back((t-.15)/.5);c.save();c.translate(540,330);c.scale(Math.max(.01,e),Math.max(.01,e));el(c,0,0,176,176,'#fff');c.drawImage(LOGO,-168,-168,336,336);c.restore();
    const u=ss((t-.5)/.4),y=1500+60*(1-u);c.globalAlpha=u;c.beginPath();c.roundRect(90,y-130,900,270,48);c.fillStyle=lg(c,90,0,990,0,'#c8102e','#0038a0');c.shadowColor='#0007';c.shadowBlur=40;c.fill();c.shadowBlur=0;c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=fnt(74);c.fillText('Follow NepaleseInPerth',540,y-52);c.font=fnt(50,600);c.fillStyle='#ffe08a';c.fillText('Facebook  |  TikTok',540,y+58);c.textAlign='left';c.globalAlpha=1}
}
function captions(T){for(const q of JOB.caps)if(T>=q.a&&T<q.b){const c=X;c.save();c.font=fnt(56);const L=wrap(c,q.t,900),lh=66,y=1722-(L.length-1)*lh/2,w=Math.max(...L.map(l=>c.measureText(l).width));const u=back((T-q.a)/.18);c.translate(540,1722);c.scale(.85+.15*u,.85+.15*u);c.translate(-540,-1722);
  c.beginPath();c.roundRect(540-w/2-34,y-44,w+68,L.length*lh+22,30);c.fillStyle='#0b1230d9';c.fill();c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';L.forEach((l,i)=>c.fillText(l,540,y+i*lh));c.restore();return}}
function renderFrame(T){
  X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.clearRect(0,0,W,H);if(JOB.deck)return drawDeck(T);
  let k=JOB.scenes.findIndex((s,i)=>T<s.end||i==JOB.scenes.length-1);const sc=JOB.scenes[k];drawScene(sc,k,T);
  if(sc.type!='outro'){el(X,980,118,66,66,'#fff');X.drawImage(LOGO,917,55,126,126)}
  captions(T);
  X.fillStyle='#fff';X.font=fnt(40);X.textAlign='center';X.textBaseline='middle';X.shadowColor='#000a';X.shadowBlur=10;X.fillText('NepaleseInPerth',540,1868);X.shadowBlur=0;X.textAlign='left';
  // diagonal brand wipe between scenes
  for(const s of JOB.scenes.slice(1)){const u=(T-s.start+.3)/.6;if(u>0&&u<1){const x=lerp(-1900,1900,u<.5?2*u*u:1-2*(1-u)**2);[['#c8102e',-190],['#0b1230',0],['#ffd23f',1560]].forEach(([f,o],i)=>{X.fillStyle=f;X.beginPath();const a=x+o-(i?500:500),w=i==1?1580:200;X.moveTo(a+260,0);X.lineTo(a+260+w,0);X.lineTo(a+w-260,H);X.lineTo(a-260,H);X.fill()})}}
}
window.init=async job=>{JOB=job;await Promise.all(['600 40px B','800 40px B'].map(f=>document.fonts.load(f)).concat(['600 40px BD','800 40px BD'].map(f=>document.fonts.load(f,'न'))));
  LOGO=new Image();LOGO.src=job.logo;await LOGO.decode();
  DHAKA=dhaka('#b3202f',['#1b1b22','#f6c445','#fff3df']);DHAKA2=dhaka('#f3e3c6',['#b3202f','#1b1b22','#e8871e']);
  if(job.deck){const D=job.deck;for(const m of [...D.cards.map(k=>k.mood),D.endMood])BGS[m]??=makeBG(MOOD[m]);DECK=D.cards.map((k,i)=>deckCard(k,MOOD[k.mood],D.cards.length>1?`${i+1}/${D.cards.length}`:''));return}
  for(const s of job.scenes)BGS[s.mood]??=makeBG(MOOD[s.mood]);CARDS=job.scenes.map(s=>s.card?makeCard(s.card,MOOD[s.mood]):null)};
window.frame=async(T,q=.93)=>{renderFrame(T);const b=await new Promise(r=>cv.toBlob(r,'image/jpeg',q));const a=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode(...a.subarray(i,i+32768));return btoa(s)};
