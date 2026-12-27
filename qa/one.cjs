'use strict';
// QA only. Keep game state untouched and use its own events. Accelerate countdowns in this frame.
module.exports = async function(frame,{touch=false,log=console.log,branch=0}={}) {
  const loc = s => frame.locator(s);
  const press = s => loc(s)[touch?'tap':'click']({timeout:9000});
  const action = fn => press('[onclick*="'+fn+'"]');
  const fill = (s,v) => loc(s).fill(v,{timeout:9000});
  const shown = (s,t=12000) => loc(s).waitFor({state:'visible',timeout:t});
  const expect = (s,hasText,t=12000) => loc(s).filter({hasText}).waitFor({state:'visible',timeout:t});
  const login = async (id,pw) => {
    await fill('#userid',id); await fill('#password',pw); await action('handleLogin()');
  };
  await shown('#intro-screen');
  await frame.evaluate(() => {
    const set=window.setTimeout.bind(window), interval=window.setInterval.bind(window);
    window.setTimeout=(fn,ms,...args)=>set(fn,ms===60000 ? 15000 : Math.ceil(ms/5),...args);
    window.setInterval=(fn,ms,...args)=>interval(fn,ms===150 ? 30 : ms,...args);
  });
  await action('startGame()');
  await login('0628','leisongran0628');
  await shown('#main-menu-screen');
  if(branch===1) {
    for(let i=0;i<3;i++){await action('triggerMenuTrap()'); await action('restoreMainMenu()');}
    await action('openCommsSystem()');
    await press('#btn-admin-memos');
    for(const s of ['1102','3344','0015']){await fill('#admin-search-query',s); await action('handleAdminSearch()');}
    await action("closeSubSystem('comms-system-screen')");
  }
  await action('openForensicSystem()');
  await fill('#forensic-query','9527');
  await action('handleForensicSearch()');
  await fill('#auth-code-input','1982');
  await action('verifyAuthCode()');
  await action("closeSubSystem('forensic-system-screen')");
  await action('triggerMenuTrap()');
  if(branch===1) for(let i=0;i<3;i++) await action('submitICAC()');
  for(const id of [2,4,9,13,15,17]) await press('#icac-cb-'+id);
  await action('submitICAC()');
  await expect('#game-clear-screen','刘思维');
  log('K1 ICAC accepted');
  await action('returnFromClear()');
  await expect('#main-menu-notice','新邮件提醒');
  await frame.goto(frame.url(),{waitUntil:'domcontentloaded'})
  await press('#continue-investigation')
  await login('0628','leisongran0628')
  await expect('#main-menu-notice','新邮件提醒')
  log('continued from K1 checkpoint after a clean reload')
  await frame.evaluate(() => {
    const set=window.setTimeout.bind(window), interval=window.setInterval.bind(window);
    window.setTimeout=(fn,ms,...args)=>set(fn,ms===60000 ? 15000 : Math.ceil(ms/5),...args);
    window.setInterval=(fn,ms,...args)=>interval(fn,ms===150 ? 30 : ms,...args);
  })
  await action('openCommsSystem()');
  await press('#email-item-99');
  await expect('#final-letter-container','1987年1月20日',25000);
  await press('#new-mail-btn');
  await expect('#final-reply-container','1988年',15000);
  await expect('#final-miss-you-text','张呈，我好想你。',45000);
  await press('#miss-you-overlay button');
  log('K1 letter, reply and timed epilogue visible');
  await action("closeSubSystem('comms-system-screen')");
  await action('logoutToLoginScreen()');
  await login('9527','');
  await shown('#zhangcheng-letter-screen');
  const scans=loc('#zhangcheng-letter-screen img');
  if(await scans.count()!==3) throw Error('Missing K1 scans');
  for(let i=0;i<3;i++) {
    const image=scans.nth(i);
    await image.scrollIntoViewIfNeeded({timeout:7000});
    await image.evaluate(el=>el.decode());
  }
  await action('logoutFromZhangCheng()');
  await shown('#credits-screen');
  await shown('#final-shutdown-btn');
  log('K1 all three scans decoded, credits and shutdown reached');
  if(!await frame.evaluate(()=>!!localStorage.getItem('xiaolishi:kpd1:v1')))throw Error('Missing first-game checkpoint')
  // Parent tests the postMessage exit independently.
  return {ending:'ICAC',reply:true,scans:3,credits:true};
};
