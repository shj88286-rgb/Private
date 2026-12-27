'use strict';
// Run inside an isolated Playwright test context, against an unmodified game.
// Compute real screen coordinates because mobile anthology frames may be rotated.
module.exports=async function(frame,{touch=false,log=console.log}={}){
  const page=frame.page(), el=sel=>frame.locator(sel).first(), pause=ms=>page.waitForTimeout(ms);
  const wait=(cond,timeout=7000)=>frame.waitForFunction(cond,null,{timeout,polling:120});
  const requireOK=(val,msg)=>{if(!val)throw Error('舞台 '+msg)};
  const read=()=>frame.evaluate(()=>JSON.parse(localStorage.getItem('stages.folio.kln.001')));
  const tap=async(x,y)=>{
    let p={x,y},f=frame;
    while(f.parentFrame()){
      const h=await f.frameElement();
      try{
        p=await h.evaluate((e,p)=>{
          const box=e.getBoundingClientRect();
          let m=new DOMMatrix();
          for(let n=e;n;n=n.parentElement){
            const t=getComputedStyle(n).transform;
            if(t!=='none')m=new DOMMatrix(t).multiply(m);
          }
          const {a,b,c,d}=m,w=e.offsetWidth,h=e.offsetHeight;
          const X=p.x+e.clientLeft,Y=p.y+e.clientTop;
          const scaled=(x,y,A,B)=>(A*x+B*y-Math.min(A*w,0)-Math.min(B*h,0))/(Math.abs(A*w)+Math.abs(B*h));
          return {x:box.left+box.width*scaled(X,Y,a,c),y:box.top+box.height*scaled(X,Y,b,d)};
        },p);
      }finally{await h.dispose()}
      f=f.parentFrame();
    }
    return p;
  };
  const rect=async(sel)=>{
    const item=el(sel);await item.waitFor({state:'visible',timeout:6800});
    return item.evaluate(n=>{
      n.scrollIntoView({behavior:'instant',block:'nearest',inline:'nearest'});
      const r=n.getBoundingClientRect();
      return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height};
    })
  };
  const press=async(sel)=>{
    const {x,y}=await rect(sel),p=await tap(x,y);
    if(touch)await page.touchscreen.tap(p.x,p.y);
    else await page.mouse.click(p.x,p.y);
  };
  const sceneReady=async()=>{
    await wait(()=>/中断|失败/.test(document.querySelector('#stageWait b')?.textContent||'')||
      (!document.querySelector('#stageWait')&&document.querySelector('#stage')?.hidden&&
        document.querySelector('#passage')?.hidden&&document.querySelector('#pause')&&
        !document.querySelector('main').classList.contains('swapping')),52000);
    if(await el('#stageWait').isVisible())throw Error(await el('#stageWait b').textContent());
    await wait(()=>JSON.parse(localStorage.getItem('stages.folio.kln.001'))?.at?.length===5);
  };
  await el('#admit').waitFor({state:'visible',timeout:12000});
  const view=await frame.evaluate(()=>({w:innerWidth,h:innerHeight,blocked:document.body.classList.contains('needsRotation'),coarse:matchMedia('(pointer:coarse)').matches}));
  log('舞台 '+JSON.stringify(view));requireOK(view.w>view.h&&!view.blocked,'非横屏或仍有旋转提示');
  requireOK(!await read(),'请在独立的无存档测试上下文运行');
  await press('#admit');
  await el('#sub [data-go=start]').waitFor({state:'visible',timeout:7500});
  const scenes=await el('.lineup').evaluate(n=>[...n.children].map(c=>c.innerText.trim()));
  requireOK(scenes.length===3&&scenes[0].includes('旧警察故事')&&scenes.slice(1).every(s=>s.includes('未完待续')),'场景目录异常');
  await pause(300);await press('#sub [data-go=start]');
  await sceneReady();
  const buffer=await el('#room').evaluate(n=>[n.width,n.height]);
  requireOK(buffer.every(n=>n>0),'画布为空');
  await pause(1300)
  const start=(await read()).at;
  log('舞台进入九龙分局 WebGL '+buffer.join('x')+' 初始 '+JSON.stringify(start));
  // Hold the up direction until the live projected position of the wall clock changes.
  const clock='.pin[data-id="clock"]';
  await el(clock).waitFor({state:'attached',timeout:6000});
  const initial=await el(clock).evaluate(n=>n.style.left);
  const moved=()=>frame.waitForFunction(x=>{
    const n=document.querySelector('.pin[data-id="clock"]');
    return n&&!n.hidden&&Math.abs(parseFloat(n.style.left)-parseFloat(x))>1;
  },initial,{timeout:6000,polling:100});
  if(touch){
    const s=await rect('#stick'),a=await tap(s.x,s.y),b=await tap(s.x,s.y-s.h*.38);
    const cdp=await page.context().newCDPSession(page);
    const finger=(type,point)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:point?[{...point,id:1}]:[]});
    try{
      await finger('touchStart',a);
      await finger('touchMove',b);
      await moved();
    }finally{await finger('touchEnd');await cdp.detach()}
  }else{
    await el('#room').focus();
    await page.keyboard.down('w');
    try{await moved()}finally{await page.keyboard.up('w')}
  }
  await wait(()=>JSON.parse(localStorage.getItem('stages.folio.kln.001')).at[1]>-5.619,6500);
  await pause(1550);
  const walked=(await read()).at;
  requireOK(walked[1]>start[1],'未向前移动');
  const pos=await el(clock).evaluate(n=>({x:parseFloat(n.style.left),y:parseFloat(n.style.top),h:n.hidden}));
  requireOK(!pos.h,'挂钟不在视野中');
  const interact=async(selector)=>{
    await pause(800)
    for(let j=0;j<3;j++){
      if(await el('#memory[aria-hidden=false]').count())break
      const xy=await el(selector).evaluate(n=>[parseFloat(n.style.left),parseFloat(n.style.top)])
      const p=await tap(...xy)
      log('select '+selector+' '+j+' at '+xy)
      if(touch)await page.touchscreen.tap(p.x,p.y);else await page.mouse.click(p.x,p.y);
      await pause(1450)
    }
  }
  await interact(clock)
  await wait(()=>document.querySelector('#memory').getAttribute('aria-hidden')==='false');
  const title=(await el('#title').textContent()).trim();
  requireOK(title==='挂钟','3D 物体命中错误 '+title);
  await pause(400);
  for(let i=0;i<16&&await el('#memory[aria-hidden=false]').count();i++){
    await press('#copy');await pause(110);
  }
  await wait(()=>document.querySelector('#memory').getAttribute('aria-hidden')==='true');
  requireOK((await read()).log.some(m=>m.title==='挂钟'&&m.parts.length>=2),'挂钟没有写入历史');
  log('舞台 '+(touch?'触控摇杆':'W 键')+' 移动 '+(walked[1]-start[1]).toFixed(3)+'，命中挂钟并读完');
  await pause(350);
  await press('#pause');await el('#sub [data-go=cover]').waitFor({state:'visible',timeout:4500});
  await pause(320);await press('#sub [data-go=cover]');
  await el('#stage [data-go=resume]:enabled').waitFor({state:'visible',timeout:4500});
  await pause(350);await press('#stage [data-go=resume]');
  await sceneReady();
  requireOK((await read()).log.some(m=>m.title==='挂钟'&&m.parts.length>=2),'继续后丢失挂钟');
  log('舞台 PASS 菜单返回舞台主界面，继续探索保留物品记录');
  // Replay the pre-epilogue save produced by route.cjs --fixture.
  // Only an isolated empty test context may reach this point. Return to title
  // before replacing storage so pagehide cannot overwrite the new test save.
  await press('#pause');await el('#sub [data-go=cover]').waitFor({state:'visible',timeout:4500});
  await pause(350);await press('#sub [data-go=cover]');
  await el('#stage [data-go=resume]:enabled').waitFor({state:'visible',timeout:4500});
  const checkpoint=require('node:zlib').gunzipSync(Buffer.from(fixture,'base64')).toString('utf8');
  requireOK(JSON.parse(checkpoint).log.length===21,'测试存档不在尾声前');
  await frame.evaluate(data=>localStorage.setItem('stages.folio.kln.001',data),checkpoint);
  log('舞台开始补充验证，载入离线流程产生的 21 条尾声前存档');
  await frame.goto(frame.url(),{waitUntil:'domcontentloaded',timeout:18000});
  await el('#stage [data-go=resume]:enabled').waitFor({state:'visible',timeout:8500});
  await pause(350);await press('#stage [data-go=resume]');
  await sceneReady();
  requireOK((await read()).log.length===21,'未恢复尾声前存档');
  const mirror='.pin[data-id="mirror"]';
  await wait(()=>document.querySelector('.pin[data-id="mirror"]:not([hidden])')?.style.left);
  const m=await el(mirror).evaluate(n=>({x:parseFloat(n.style.left),y:parseFloat(n.style.top)}));
  await interact(mirror)
  await wait(()=>document.querySelector('#memory').getAttribute('aria-hidden')==='false');
  const name=(await el('#title').textContent()).trim();
  requireOK(name==='镜子 · 尾声','尾声未触发，实际物品 '+name);
  await pause(360);
  for(let i=0;i<92&&await el('#memory[aria-hidden=false]').count();i++){
    await press('#copy');await pause(85)
  }
  const finish=await read(),ending=finish.log.at(-1);
  requireOK(finish.log.length===22&&ending.title==='镜子 · 尾声'&&ending.parts.length===16,'结局未完整写入历史');
  requireOK(ending.parts.at(-1).text.includes('忍不住也跟着笑了起来'),'结局最后一段不匹配');
  await wait(()=>document.querySelector('#memory').getAttribute('aria-hidden')==='true',18000);
  log('舞台 PASS 浏览器读档后触发镜子尾声，16 段归档，历史共 22 条');
};
const fixture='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';
