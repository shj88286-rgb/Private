// QA rev 7
'use strict'
const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const touch=process.argv[2]==='mobile'
const i=Number(process.argv[3])
const dirs=['one','two','autumn','exchange','stage']
const dir=dirs[i]
const root='https://shj88286-rgb.github.io/Private/xiaolishi/'
const log=(...a)=>console.log(new Date().toISOString().slice(11,19),dir,...a)
const method=touch?'tap':'click'
async function test(browser){
 const c=await browser.newContext({viewport:touch?{width:844,height:390}:{width:1366,height:768},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'})
 const p=await c.newPage()
 p.setDefaultTimeout(16000)
 const bad=[],urls=new Set()
 p.on('pageerror',e=>{log('EXCEPTION',e.message.slice(0,160));bad.push(e.message)})
 p.on('dialog',d=>{log('Dialog',d.type(),d.message().slice(0,50));d.accept().catch(()=>{})})
 p.on('response',r=>{urls.add(r.url());if(r.status()>=400){log('HTTP',r.status(),r.url().slice(0,160));if(!r.url().endsWith('/favicon.ico'))bad.push(r.url())}})
 c.on('page',pp=>{log('unexpected popup');bad.push('popup')})
 const waitFrame=async slug=>{
   await p.waitForFunction(slug=>document.querySelector('iframe')?.contentWindow?.location.pathname.includes('/xiaolishi/'+slug),slug,{timeout:32000})
   const f=await p.locator('iframe').elementHandle().then(x=>x.contentFrame())
   await f.waitForLoadState('domcontentloaded')
   return f
 }
 const book='.book[aria-current=true]'
 async function shelf(){
   const f=await waitFrame('shelf.html')
   await f.locator('#loading').waitFor({state:'hidden'})
   await f.locator(book).first().waitFor({state:'visible'})
   return f
 }
 try{
   let loaded=false
   for(let n=0;n<24;n++){
     const test=await c.request.get(root+"?deploy="+Date.now(),{failOnStatusCode:false});if(test.status()===200){loaded=true;break}await p.waitForTimeout(5000)
   }
   assert(loaded,"Pages not yet available")
   if(i===0||i===4){
     for(let attempt=0;attempt<32;attempt++){
       let doc=await c.request.get(root+'stage/index.html?versionProbe='+Date.now())
       if((await doc.text()).includes('ac2b7d5ac11998e21c3e'))break
       await p.waitForTimeout(4300)
     }
   }
   const main=await p.goto(root,{waitUntil:'domcontentloaded',timeout:45000})
   assert.equal(main.status(),200)
   const s=await shelf()
   if(touch){
     await p.setViewportSize({width:390,height:844})
     await p.waitForTimeout(400)
     const dims=await s.evaluate(()=>[innerWidth,innerHeight])
     log('portrait screen landscape view',dims)
     assert.deepEqual(dims,[844,390])
     await p.setViewportSize({width:844,height:390})
     await p.waitForTimeout(300)
   }
   await s.locator('#slider').evaluate((el,i)=>{el.value=String(i);el.dispatchEvent(new Event('input',{bubbles:true}))},i)
   await s.waitForFunction(i=>document.querySelector('.go')&&document.querySelector('#slider').value==i,i)
   await p.waitForTimeout(680)
   log('cover files',await s.evaluate(()=>performance.getEntriesByType('resource').filter(e=>e.name.includes('/cover-')).length));log('shelf loaded',urls.size,await s.locator('#slider').getAttribute('aria-valuetext'))
   assert(!Array.from(urls).some(u=>dirs.some(d=>u.startsWith(root+d+'/'))))
   await s.locator(book).first()[method]()
   await s.locator('#intro[open] .go')[method]()
   let f=await waitFrame(dir+'/index.html')
   const dims=await f.evaluate(()=>[innerWidth,innerHeight,document.documentElement.scrollWidth])
   log('ingame',dims)
   assert(dims[0]>dims[1])
   assert.equal(p.url(),root+'#'+dir)
   if(i===4){
     const updated=await f.evaluate(()=>document.documentElement.innerHTML.includes('ac2b7d5ac11998e21c3e'))
     if(!updated)await f.goto(f.url()+'?version=ac2b7d5a')
     if(!touch)await f.goto(root+'stage/index.html?boot=2')
   }
   if(i===0||i===4)log('updated build',await f.evaluate(()=>!!document.querySelector('#continue-investigation')||!!(document.getElementById('room')&&!document.getElementById('turnDevice'))))
   if(i===2) await f.evaluate(()=>{const t=window.setTimeout;window.setTimeout=(fn,ms,...a)=>t(fn,ms>500?Math.max(260,ms/4):ms,...a)})
   const result=await require('./'+dir+'.cjs')(f,{touch,log,branch:(i===1?!touch:touch)?1:0})
   log('SUCCESS ROUTE',JSON.stringify(result??'OK').slice(0,360))
   if(i===0)await f.locator('#final-shutdown-btn')[method]()
   else{
     await p.locator('#back')[method]()
     await p.locator('#yes')[method]()
   }
   const s2=await shelf()
   assert.equal(await s2.locator('#slider').inputValue(),String(i))
   const offsite=Array.from(urls).filter(u=>u.startsWith('http')&&!u.startsWith(root)&&!u.endsWith('/favicon.ico'))
   log('returned to collection, assets',urls.size,'offsite',offsite.map(x=>x.slice(0,100)).slice(0,6),'errors',bad.length)
   assert.equal(offsite.length,0)
   assert.equal(bad.length,0)
 }catch(err){
   for(const f of p.frames().slice(0,3)) try{log('ERROR STATE',f.url().slice(0,140),await f.evaluate(()=>[innerWidth,innerHeight,document.body?.innerText.slice(-180)]))}catch{}
   throw err
 }finally{await c.close()}
}
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-webgl']})
 try{if(i===5)await require('./legacy.cjs')(b,touch,root);else await test(b)}finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,2000));process.exitCode=1})
