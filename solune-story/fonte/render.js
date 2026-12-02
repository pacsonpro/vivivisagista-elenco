const { chromium } = require('playwright');
const path=require('path');
(async()=>{
  const mode=process.argv[2]||'preview';
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto('file://'+path.resolve('story.html'));
  await p.evaluate(()=>document.fonts.ready);
  await p.waitForTimeout(500);
  const el=await p.$('#stage');
  if(mode==='preview'){
    for(const t of [0.8,2.6,4.2,6.0,8.6,10.3,12,14.9]){
      await p.evaluate(t=>renderAt(t),t);
      await el.screenshot({path:`prev_${t}.png`});
    }
  } else {
    const fps=30, N=15*fps;
    require('fs').mkdirSync('frames',{recursive:true});
    for(let i=0;i<N;i++){
      await p.evaluate(t=>renderAt(t),i/fps);
      await el.screenshot({path:`frames/f${String(i).padStart(4,'0')}.png`});
    }
  }
  await b.close();
})();
