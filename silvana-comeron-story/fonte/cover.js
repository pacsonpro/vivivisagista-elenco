const { chromium } = require('playwright'); const path=require('path');
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
  await p.goto('file://'+path.resolve('story.html')); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(400);
  await p.evaluate(()=>{ renderAt(14.9);
    for(const id of ['name','semi','cta','chains','glare','divL','divR','divLeaf']) document.getElementById(id).style.display='none';
    document.getElementById('cam').style.transform='none';
    const m=document.getElementById('mark'); m.style.top='0px';
    m.style.transformOrigin='540px 790px'; m.style.transform='translateY(170px) scale(1.08)';
  });
  await (await p.$('#stage')).screenshot({path:'capa-destaque.png'}); await b.close();
})();
