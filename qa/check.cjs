const {chromium}=require('playwright-core');
const mobile=process.argv[2]==='mobile';
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME,headless:true});try{
const p=await b.newPage({viewport:mobile?{width:390,height:844}:{width:1366,height:768},isMobile:mobile,hasTouch:mobile});
for(const path of ['Private/life-exchange/','lingyangri/','xiaolishi-stage-play/']){
const r=await p.goto('https://shj88286-rgb.github.io/'+path,{waitUntil:'domcontentloaded',timeout:24000});console.log('PLAY',path,r.status(),await p.title(),await p.evaluate(()=>[innerWidth,innerHeight,document.body.innerText.slice(0,100)]));if(!r.ok())process.exitCode=1;}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})