'use strict';
module.exports=async function(frame,{touch=false,log=console.log,branch=0}={}) {
  const loc = s => frame.locator(s);
  const hit = l => l[touch?'tap':'click']({timeout:9000});
  const press = s => hit(loc(s));
  const action = fn => press('[onclick*="'+fn+'"]');
  const row = (s,hasText) => hit(loc(s).filter({hasText}));
  const fill = (s,v) => loc(s).fill(v,{timeout:9000});
  const show = (s,t=12000) => loc(s).waitFor({state:'visible',timeout:t});
  const close = id => action("closeApp('win-"+id+"')");
  const dialogue = async () => {
    await show('#dialogue-screen');
    // Run every dialogue click listener, including each line's own skip/next logic.
    await frame.evaluate(()=>{
      const panel=document.getElementById('dialogue-screen');
      for(let n=0;n<1000;n++){
        if(currentLineIndex>=activeDialogueArray.length ||
          activeDialogueArray[currentLineIndex]?.special==='reality-morph') return;
        panel.click();
      }
      throw Error('Dialogue did not finish');
    });
  };
  let total=0;
  async function clue(id) {
    await action("triggerClue('"+id+"')");
    await press('#notification-toast');
    await dialogue();
    await press('#start-treatment-btn');
    await show('#desktop-screen');
    const count=await loc('#anchor-count-text').textContent({timeout:3000});
    if(count.trim()!==(++total)+' / 10') throw Error(id+' '+count);
    log('K2 '+count+' '+id);
  }
  async function prompt(code) {await fill('#prompt-input',code);await press('#prompt-ok');}
  await action('openStartGame()');
  await press('#intro-screen');
  await dialogue();
  await press('#start-treatment-btn');
  await action('openMemo()');
  await row('#memo-list > div','复诊');
  await clue('risperidone');
  await action('promptMemoRecovery()');
  await prompt('BWR-8704');
  await clue('snow');
  await close('memo');
  await press('.desktop-icon[onclick*="win-settings"]');
  await press('[onclick*="setSaveMode(\'save\')"]');
  await hit(loc('.save-slot').first());
  await frame.waitForFunction(()=>JSON.parse(localStorage.getItem('kpd2_save_1'))?.anchors===2)
  await frame.goto(frame.url(),{waitUntil:'domcontentloaded'})
  await action('btnLoadClick()')
  await hit(loc('.save-slot').first());
  await show('#desktop-screen')
  if((await loc('#anchor-count-text').textContent()).trim()!=='2 / 10')throw Error('Missing saved anchors')
  log('restored slot 1, two anchors after reloading')
  await action('openMinesweeper()');
  await action("msMenu('account')");
  await action('msSwitchAccount()');
  await action('doMsLogin()');
  await action("msMenu('stats')");
  await clue('jiulong');
  await close('minesweeper');
  await action('openMessenger()');
  await row('.contact-item','小林');
  await clue('mirror');
  await close('messenger');
  await action('openBBS()');
  await row('#bbs-table-body tr','档案室大扫除');
  await clue('photo');
  await press('#bbs-back-btn');
  await row('#bbs-table-body tr','自己买一个蛋糕');
  await clue('jan31');
  await close('bbs');
  await action('openArchive()');
  await fill('#archive-search-input','9527');
  await action('searchArchive()');
  await row('#archive-list-container > div','1987-T-041');
  await fill('#archive-unlock-input','88-ADM-1124');
  await action('unlockArchive()');
  await clue('martyr');
  await close('archive');
  await action('openApproval()');
  await action("openApprovalDetail('07-FIN-0120')");
  await fill('#fin-pwd','19870123');
  await action('unlockFIN()');
  await clue('pension');
  await press('#agent-view-cb');
  await prompt('9527');
  await action("openApprovalDetail('87-HR-0123')");
  await clue('gastritis');
  await press('#nav-executed');
  await fill('#approval-search-input','遗物');
  await action('searchApproval()');
  await row('#approval-search-results > div','陈年涉案遗物');
  await fill('#log-pwd','9527');
  await action('unlockLOG()');
  await clue('badge');
  await close('approval');
  await row('#notification-toast','最终疗程');
  await dialogue();
  await hit(loc('.choice-btn').nth(branch));
  if(branch===0){
    await action('closeReturnNews()');
    await press('#prompt-ok');
    for(const key of ['Memo','Messenger','BBS','Archive','Approval']){
      await action('open'+key+'()');
      await close(key.toLowerCase());
    }
    await press('#messenger-final-toast');
    await action('showEpilogueConfirm()');
    await press('#prompt-ok');
  } else {
    await press('#prompt-ok');
    await dialogue();
  }
  const ending=branch===0?'花团锦簇的谎言':'生命的底色';
  await loc('#dialogue-container').filter({hasText:ending}).waitFor({state:'visible',timeout:18000});
  log('K2 branch '+branch+' reached '+ending);
  return {ending,anchors:total};
};
