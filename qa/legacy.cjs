const assert=require('node:assert/strict')
module.exports=async function(browser,touch,root){
 const dirs=['one','two','autumn','exchange','stage']
 const context=await browser.newContext({viewport:touch?{width:390,height:844}:{width:1440,height:900},isMobile:touch,hasTouch:touch})
 const p=await context.newPage()
 p.setDefaultTimeout(20000)
 p.on('pageerror',e=>console.log("browser error",e.message.slice(0,125)))
 const l=async n=>{
   await p.waitForFunction(n=>document.querySelector('iframe')?.contentWindow?.location.pathname.endsWith(n),n)
   const f=await p.locator('iframe').elementHandle().then(h=>h.contentFrame())
   await f.waitForLoadState('domcontentloaded')
   return f
 }
 const press=async (f,s)=>{
   let a=f.locator(s).first();await a.waitFor({state:'visible'});await a.scrollIntoViewIfNeeded()
   if(!touch)return a.click()
   if(f===p)return a.tap()
   const [x,y]=await a.evaluate(n=>{let b=n.getBoundingClientRect();return [b.left+b.width*.5,b.top+b.height*.5]})
   assert(390-y>=0&&390-y<=390&&x>0&&x<844,s+" target not visible")
   await p.touchscreen.tap(390-y,x)
 }
 const comeBack=async()=>{await press(p,'#back');await press(p,'#yes');await l('shelf.html')}
 const visit=async dir=>{
   const f=await l('shelf.html')
   await f.locator('#loading').waitFor({state:'hidden'})
   await f.locator('#slider').evaluate((s,i)=>{s.value=i;s.dispatchEvent(new Event('input',{bubbles:true}))},dirs.indexOf(dir))
   await p.waitForTimeout(520)
   await press(f,'.book[aria-current=true]')
   await p.waitForTimeout(460)
   await press(f,'#intro[open] .go')
   const scene=await l('/'+dir+'/index.html')
   const a=await scene.evaluate(()=>[innerWidth,innerHeight,document.querySelectorAll('#landscape-prompt[open],body.needsRotation').length])
   if(touch)assert.deepEqual(a,[844,390,0])
   console.log('entered',dir,a)
   return scene
 }
 const base='https://shj88286-rgb.github.io/'
 await p.goto(base+'Private/life-exchange/',{waitUntil:'load'})
 const close=p.locator('[data-a="windowed"]')
 if(await close.isVisible())await close.click()
 await p.locator('[data-a="start"]').click()
 await p.waitForFunction(()=>!!localStorage.getItem('life.survey.2.run'))
 await p.goto(base+'lingyangri/',{waitUntil:'domcontentloaded'})
 // Test fixture for a prior unlock, written only in this empty profile at the original site.
 await p.evaluate(()=>localStorage.setItem('adoption-day-old-account-v1','true'))
 await p.goto(base+'xiaolishi-stage-play/',{waitUntil:'domcontentloaded'})
 const source=require('node:fs').readFileSync(__dirname+'/stage.cjs','utf8').match(/const fixture='([^']+)'/)[1]
 const save=require('node:zlib').gunzipSync(Buffer.from(source,'base64')).toString('utf8')
 await p.evaluate(data=>localStorage.setItem('stages.folio.kln.001',data),save)
 await p.goto(root,{waitUntil:'domcontentloaded'})
 const life=await visit('exchange')
 await life.locator('[data-a="continue"]:enabled').waitFor()
 await press(life,'[data-a="continue"]')
 await life.locator('[data-a="next"]').first().waitFor()
 console.log('continued original life save')
 await comeBack()
 const stage=await visit('stage')
 await stage.locator('#stage [data-go=resume]:enabled').waitFor()
 assert.equal(await stage.evaluate(()=>JSON.parse(localStorage.getItem('stages.folio.kln.001')).log.length),21)
 console.log('old stage 21 entries available')
 await comeBack()
 const a=await visit('autumn')
 for(const s of ['#game-cover','#start-game','#notice-read','#confirm-start'])await press(a,s)
 await a.locator('#login-button').waitFor()
 assert(await a.locator('#choose-old-account').evaluate(e=>!e.hidden))
 console.log('old account restored')
 await comeBack()
 const two=await visit('two')
 await press(two,'[onclick*="openStartGame()"]')
 await two.locator('#intro-screen').waitFor()
 await comeBack()
 const one=await visit('one')
 await press(one,'[onclick*="startGame()"]')
 await one.locator('#userid').waitFor()
 await comeBack()
 console.log('PASS 5 titles and returns in',touch?'portrait':'desktop')
 await context.close()
}