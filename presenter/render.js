// node render.js job.json outdir [t1,t2,...]   (times = stills only)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const job=JSON.parse(fs.readFileSync(process.argv[2])),out=process.argv[3],st=process.argv[4];fs.mkdirSync(out,{recursive:true});
 const all=st?st.split(',').map(Number):[...Array(job.N).keys()].map(i=>i/job.fps),n=Math.min(st?2:4,all.length);
 await Promise.all([...Array(n).keys()].map(async w=>{const b=await chromium.launch();try{const p=await b.newPage();p.on('pageerror',e=>console.error('PAGE',e.message));await p.goto('file://'+path.join(__dirname,'stage.html'));await p.evaluate(j=>init(j),job);
  for(let i=w;i<all.length;i+=n)fs.writeFileSync(`${out}/${st?'s'+all[i].toFixed(2):String(i).padStart(5,'0')}.jpg`,Buffer.from(await p.evaluate(t=>frame(t),all[i]),'base64'))}finally{await b.close()}}))})().catch(e=>{console.error(e);process.exit(1)});
