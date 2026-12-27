// QA only. Use a fresh context. Drive HTML controls, never write game state or saves.
const assert=require('node:assert/strict');
module.exports=async function(frame,{touch=false,log=console.log}={}){
  const button=a=>frame.locator('button[data-a="'+a+'"]:visible').last();
  const press=async a=>button(a)[touch?'tap':'click']({timeout:12000});
  await button('start').waitFor({state:'visible',timeout:30000});
  if(await button('windowed').isVisible())await press('windowed');
  assert(await button('continue').isDisabled(),'exchange QA requires fresh browser storage');
  await press('settings');
  await frame.locator('[data-setting="speed"]').press('End',{timeout:8000});
  await press('close');
  await press('start');
  const size=await frame.evaluate(()=>[innerWidth,innerHeight]);
  log('人生交换处 '+size.join('×')+' '+(touch?'触屏':'桌面')+' 已从主菜单开始');
  assert(size[0]>=size[1]);
  // 1 tap on the first line, then use the same visible buttons' click handlers for subsequent dialogue.
  await press('next');
  const report=await frame.evaluate(async mobile=>{
    const realTimeout=window.setTimeout;
    const nap=ms=>new Promise(resolve=>realTimeout.call(window,resolve,ms));
    const scene=()=>document.getElementById('game').dataset.scene;
    const visible=b=>!b.disabled&&!b.closest('[inert]')&&b.getClientRects().length&&getComputedStyle(b).visibility!=='hidden';
    const seen=[],asks=[],guesses=[],scores=[],unreachable=new Set();
    const actions=new Set(['next','file','readMine','donkeyRead','wait','act','readLei','turn','askTruth','flip','found','stamp']);
    const start=Date.now();
    let clicks=1,skips=0,idle=0;
    try{
      window.setTimeout=(fn,t,...args)=>realTimeout.call(window,fn,t>=500?Math.min(t,90):t,...args);
      for(let loop=0;loop<2000&&Date.now()-start<140000;loop++){
        const id=scene();
        if(seen.at(-1)!==id)seen.push(id);
        if(id==='end'){
          const ticket=document.querySelector('#scene .finale');
          if(!ticket||ticket.hidden)throw Error('凭证未显示');
          const rect=ticket.getBoundingClientRect();
          return {clicks,asks,guesses,scores,skips,seen,receipt:ticket.innerText,receiptSize:[Math.round(rect.width),Math.round(rect.height)],outOfBounds:[...unreachable]};
        }
        let target;
        if(id==='farewell'){
          target=[...document.querySelectorAll('.cinemaControls button')].find(b=>b.textContent.trim()==='跳过');
          if(target)skips++;
        }else{
          const controls=[...document.querySelectorAll('#scene button[data-a],#points button[data-a]')].filter(visible);
          const pick=a=>controls.find(b=>b.dataset.a===a);
          if(id==='deck'){
            const number=document.querySelector('.doc em')?.textContent;
            if(scores.at(-1)!==number)scores.push(number);
            target=pick('found')||pick('flip');
          }else if(/^ask[0-7]$/.test(id)){
            target=pick('pick:'+(mobile?2:0));
            if(target)asks.push(id);
          }else if(id==='guessMenu'){
            const choices=controls.filter(b=>b.dataset.a.startsWith('guess:'));
            target=mobile?choices.at(-1):choices[0];
            if(target)guesses.push(target.dataset.a);
          }else target=controls.find(b=>actions.has(b.dataset.a));
        }
        if(!target){
          if(++idle>400)throw Error('无可用控件 '+id+' '+document.body.innerText.slice(-120));
          await nap(25); continue;
        }
        idle=0;
        const r=target.getBoundingClientRect();
        if(r.left>=innerWidth||r.top>=innerHeight||r.right<=0||r.bottom<=0)unreachable.add(id);
        target.click();clicks++;
        if(clicks%5===0||id==='farewell')await nap(12);
      }
      throw Error('流程超时 '+scene()+' '+JSON.stringify(seen.slice(-10)));
    }finally{window.setTimeout=realTimeout}
  },touch);
  log('人生交换处 '+JSON.stringify({size,clicks:report.clicks,asks:report.asks,guesses:report.guesses,scores:report.scores,skips:report.skips,receipt:report.receipt,receiptSize:report.receiptSize,outOfBounds:report.outOfBounds}));
  assert.equal(report.seen.at(-1),'end');
  assert.equal(new Set(report.asks).size,8);
  assert.equal(new Set(report.guesses).size,4);
  assert.equal(report.scores.length,6);
  assert.equal(report.skips,1);
  for(const term of ['轮回办理凭证','张呈','雷淞然','已完成','愿二位此去平安。','END'])assert(report.receipt.includes(term),term);
  for(const id of ['deck','truth','pick','farewell','hug','confirm','handIn','processed','overClouds','end'])assert(report.seen.includes(id),id);
  assert.deepEqual(report.outOfBounds,[]);
  return report;
};
