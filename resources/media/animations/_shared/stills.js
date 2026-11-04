const {chromium}=require('playwright');const path=require('path');
(async()=>{const dir=path.resolve(process.argv[2]);const ts=process.argv.slice(3).map(Number);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1760,height:720}});
p.on('pageerror',e=>{console.error('ERR',e.message)});p.on('console',m=>console.log('console',m.text()));
await p.goto('file://'+dir+'/index.html?render');await p.evaluate(()=>document.fonts.ready);
const s=await p.$('#stage');
if(process.env.KEEPOUT)await p.evaluate(()=>{const r=document.createElementNS('http://www.w3.org/2000/svg','rect');for(const[k,v]of Object.entries({x:1440,y:600,width:320,height:120,fill:'red',opacity:0.25}))r.setAttribute(k,v);document.getElementById('stage').appendChild(r);});
for(const t of ts){await p.evaluate(t=>window.__seek(t),t);await s.screenshot({path:`/tmp/claude-0/-home-user-digitaltwin-mooc/0580ebbb-4553-596f-bea6-98a8ac277338/scratchpad/shots/a-${t}.png`});}
await b.close();})();
