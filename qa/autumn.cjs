// QA script, Playwright Frame in an isolated browser context, no storage writes or script hooks.
const assert = require('node:assert/strict');
module.exports = async function(frame, {touch=false, log=console.log}={}) {
  const el = sel => frame.locator(sel).first();
  const visible = (sel,timeout=24000) => el(sel).waitFor({state:'visible',timeout});
  const click = async (sel,timeout=24000) => {
    const a=typeof sel==='string' ? el(sel) : sel;
    await a[touch?'tap':'click']({timeout});
  };
  const fill = (sel,text) => el(sel).fill(text,{timeout:16000});
  const sleep = ms => new Promise(r=>setTimeout(r,ms));
  const layout = async name => {
    const dims=await frame.evaluate(()=>[innerWidth,innerHeight,document.documentElement.scrollWidth]);
    log('领养日 '+name+' '+dims.join('/'));
    assert(dims[0]>=dims[1],'expected a landscape frame at '+name);
  };
  await visible('#game-cover');
  await layout('封面');
  await click('#game-cover');
  await click('#start-game');
  await click('#notice-read');
  await click('#confirm-start');
  await click('#login-button');
  await click('#blog-module');
  await click('#blog-first-entry');
  await click('#blog-site-link');
  await visible('a.admin-entry');
  await layout('孤儿院官网');
  await click('a.admin-entry');
  await fill('#admin-login [name=account]','19900002008');
  await fill('#admin-login [name=passcode]','qygey1975');
  await click('#admin-login button[type=submit]');
  await click('.admin-welcome a[href="#search"]');
  await fill('#record-search [name=name]','雷淞然');
  await click('#record-search button');
  await click('#record-results a[href="#lei-zheming"]');
  await click('a[href="#lei-zheming/placement"]');
  await click('.admin-file-end a[href="#lei-zheming"]');
  await visible('a[href="#lei-zheming/placement"]');
  log('领养日 安置记录已读');
  await click('.game-site-return a');
  await click('#blog-site-link');
  await fill('#site-query','纸飞机');
  await click('.site-search button[type=submit]');
  await click('a[href*="article=paper-plane"]');
  await click('a[href*="hospital.html#project"]');
  await visible('a[href="#patient-login"]:visible');
  await layout('儿童医院');
  await click('a[href="#patient-login"]:visible');
  await click('#hospital-forgot-password');
  await click('#hospital-recover');
  await click('#hospital-reset-confirmation button[value=confirm]');
  await click('.hospital-recovery-actions a[href="#patient-login"]');
  await fill('#hospital-login [name=patient]','雷淞然');
  await fill('#hospital-login [name=passcode]','06283716');
  await click('#hospital-login button[type=submit]');
  await click('a[href="#report"]');
  await click('#hospital-preview');
  if(await frame.evaluate(()=>navigator.pdfViewerEnabled === false)) await click('#hospital-download');
  await click('.hospital-pdf-actions a[href="#health"]');
  await visible('.first-play-last',30000);
  assert.equal((await el('.first-play-last').textContent()).trim(),'明天。');
  log('领养日 一周目结尾已显示');
  // Scroll to the last line via the game's own scrollable credits.
  await el('.first-play-last').scrollIntoViewIfNeeded({timeout:10000});
  await el('.first-play-ending').waitFor({state:'detached',timeout:110000});
  await fill('#pp-account','城南旧章');
  await fill('#pp-password','zhangcheng0131');
  await click('#login-button');
  await click('.second-skip',45000);
  await click('.six-mission[open] button',30000);
  await layout('二周目');
  // Deterministic reply positions from the story script. Desktop plays all 30 rounds.
  // Touch follows the built-in optional early route to the final conversation.
  const positions=[2,1,0,2,1,1,0,2,1,0,0,2,1,0,2,2,1,0,2,1,1,0,2,1,0,0,2,1,0,2];
  let count=0;
  for(let i=0;i<positions.length;i++){
    if(i===16) {
      await visible('.six-milestone[open] .six-keep-chatting');
      log('领养日 达成安心值 '+await el('.six-milestone[open] .six-milestone-score').textContent());
      if(touch){ await click('.six-milestone[open] footer button:first-child'); i=29; }
      else await click('.six-milestone[open] .six-keep-chatting');
    }
    await visible('.six-replies button');
    const round=(await el('.six-round').textContent()).replace(/\s+/g,'');
    assert.equal(round,'第'+(Math.floor(i/5)+1)+'天·第'+(i%5+1)+'轮');
    const reply=frame.locator('.six-replies button').nth(positions[i]);
    const previous=await reply.elementHandle({timeout:6000});
    await click(reply);
    await previous.waitForElementState('hidden',{timeout:9000});
    await previous.dispose();
    count++;
  }
  log('领养日 已完成 '+count+' 轮对话，等待片尾');
  const start=Date.now(),seen=new Set();
  while(Date.now()-start<390000){
    if(await el('.second-ending-continue:visible:enabled').isVisible()) await click('.second-ending-continue:visible:enabled',5000);
    const step=await frame.evaluate(()=>['.ending-file-card','.ending-show-title','.second-play-screen video','.ending-screen-title','.ending-credit-roll','.ending-home-button'].find(sel=>document.querySelector(sel)?.getClientRects().length));
    if(step&&!seen.has(step)) {seen.add(step);log('领养日 '+step+' '+Math.round((Date.now()-start)/1000)+'s');}
    if(step==='.ending-home-button') break;
    await sleep(470);
  }
  assert(seen.has('.second-play-screen video')&&seen.has('.ending-credit-roll')&&seen.has('.ending-home-button'),'ending incomplete: '+Array.from(seen));
  await click('.ending-home-button');
  await visible('#game-cover');
  log('领养日 两周目通过，已从片尾返回封面');
  return {rounds:count,endingSteps:[...seen]};
};
