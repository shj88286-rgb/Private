'use strict';
const rowIndex=new Map(),labels={},menuIndex=new Map();
S.forEach((n,i)=>{
 if(n.copyOf==null)rowIndex.set(n.r,i);
 if(n.opts)menuIndex.set(n.menu,n);
});
const ix=r=>{if(!rowIndex.has(r))throw Error('无效跳转行 '+r);return rowIndex.get(r)};
const hasBeen=k=>labels[k]!=null&&trail.includes(labels[k]);
const names=['','人生若只如初箭','减速','召唤任意人的父母'],ord=['','一','二','三'];
const skillTitle=i=>ord[i]+'技能 · '+names[i];
for(let [label,startRow] of Object.entries({welcome:73,inside:179,band:160,breakfast:169,train:213,rule:241,slowok:358,slowfail:382,finish:546,memStart:1222,memPose:1994,memWalletShow:2126,memHeadsKept:1645,memPortraitKept:2049,albumStart:2994})){
 labels[label]=S.findIndex(n=>n.r>=startRow)
}
// 所有选择从当前存档路径推导。重选会截断旧路径，不会带入另一路线的线索。
function picked(menu,choice,path=trail){
 const key=menuIndex.get(menu),to=key.opts[choice][1];
 return path.some((v,i)=>v===to&&i>0&&S[path[i-1]].menu===menu)
}
function offered(n,path=trail){
 const seen=i=>picked(n.menu,i,path);
 if(n.menu===3114)return [0,1].every(i=>picked(3087,i,path))&&picked(3087,2,path)?[1]:[0,1];
 if(n.menu===798&&[0,1,2].every(seen))return [3];
 return n.opts.map((_,i)=>i).filter(i=>!(n.menu===798&&i===3)&&!(n.once&&seen(i)))
}
function branch(n,path=trail){
 if(n.type==='clue')return ix(offered(menuIndex.get(1008),path).length?1005:n.doneRow);
 if(n.condition){const [id,choice,skip]=n.condition;if(!picked(id,choice,path))return ix(skip)}
 if(n.echo)return ix(n.echo[picked(2968,2,path)?2:picked(2968,1,path)?1:0]);
 if(!n.nextRow)return null;
 return ix(n.nextRow)
}
function next(){const n=current();if(!n||n.opts||n.type==='finale')return;const d=branch(n);if(d!=null&&!cinema.depart(n,d))go(d)}
function chooseAnswer(j){
 const n=current();
 if(!n?.opts||!offered(n).includes(j))return;
 go(n.opts[j][1])
}
const shotMap=[
 [73,'hall'],[180,'office'],[181,'sky'],[188,'office'],[293,'hall'],[322,'office'],
 [658,'court'],[694,'path'],[712,'shop'],[724,'path'],[1222,'street'],[1226,'academy'],[1252,'case'],[1261,'academy'],
 [1285,'street'],[1290,'academy'],[1309,'arches'],[1324,'shop'],[1335,'glass'],[1340,'arches'],[1378,'academy'],
 [1483,'glass'],[1494,'academy'],[2077,'hallway'],[2098,'academy'],[2104,'path'],[2333,'sky'],
 [2367,'ferry'],[2388,'barber'],[2475,'station'],[2518,'lane'],[2550,'home'],[2829,'tape'],[2887,'home'],[2901,'bowls'],[2920,'pork'],[2947,'room'],[2961,'door'],
 [3006,'flowers'],[3151,'pork'],[3176,'homeEvening'],[3251,'homeNight'],[3340,'tapeNight'],[3369,'homeNight'],[3372,'flowersNight'],[3401,'roomNight'],[3408,'room'],[3421,'home'],[3432,'stationMorning'],[3455,'bus'],
 [3524,'office'],[3649,'bench'],[3664,'shop'],[3671,'bench'],[3678,'dorm'],[4234,'dormSun'],[4413,'avenue'],[4539,'officeSun'],[4739,'officePrint'],[4750,'entrySun'],[4830,'backstage'],[4868,'lamp']
];
function prepareScenes(){
 let pos=0;
 const effects={[-92]:'ding',114.01:'rustle',120:'door',121:'bump',122:'introPull',124:'introFeather',148:'door',149:'rattle',160:'introTape',169:'introBread',179:'introWalk',189:'introPages',
 199:'introGild',217:'introRelease',254:'introPat',293:'introRewind',297:'introPull',318:'introCatch',358:'introSlowWing',440:'introSummon',452:'introReturn',483:'introReturn',491:'introReturn',505:'introSummon',517:'introReturn',
 546:'yes',554:'ding',564:'introDrawer',566:'introChair',569:'paper',599:'paper',639:'introBag',649:'yes',658:'introCourt',684:'introRim',712:'introShop',724:'introShade',726:'introFan',730:'introFanFast',733:'introBottle',759:'introSneak',
 873:'introBread',889:'introRun',954:'introFeather',1004:'yes',1070:'paper',1129:'paper',1193:'introBow',1205:'introReverseBall',
 1224:'memBus',1252:'memCase',1309:'memRegister',1324:'memBottles',1487:'memComb',1536:'memEaves',
 1632:'shutter',1717:'memTwang',1719:'memHeart',1725:'memPulse',1759:'memFocus',1870:'memResonance',1882:'memPulse',
 1913:'memEcho',1923:'memEcho',1929:'memEcho',1951:'memShutter',1984:'memShutter',
 2046:'shutter',2074:'memDrift',2123:'memWallet',2126:'memReveal',2140:'memTurn',2149:'memStow',2153:'paper',2254:'memPages',2317:'memPen',2333:'flash',2356:'memMatch',
 2450:'memWallet',2478:'memBus',2548:'memRun',2552:'introFan',2581:'memCandy',2614:'crisp',2736:'memPage',2775:'memPage',2801:'memPage',2841:'tapeHiss',2845:'memPage',2852:'memShutter',2883:'memLever',
 3073:'paper',3081:'memTurn',3176:'memWipe',3257:'crisp',3421:'memCase',3444:'coachHorn',3455:'memBus',3500:'memPage',3524:'memDrift',
 3587:'memCoins',3599:'door',3678:'introBreeze',3688:'memCandy',3773:'basins',3826:'memCandy',3897:'crisp',3902:'crisp',
 3934:'introFanTwice',3943:'introFanOnce',4004:'memPage',4091:'introFanOnce',4095:'introFanOnce',4106:'introFan',
 4389:'introWrite',4395:'ding',4403:'introGem2',4541:'memShut',4539:'memDrift',4572:'memTurn',4699:'introWrite',4741:'applause',4834:'close',4861:'memRun',4868:'door'};
 for(const n of S){
  const i=n.r;
  if(i<shotMap[pos][0])pos=0;
  while(pos+1<shotMap.length&&i>=shotMap[pos+1][0])pos++;
  n.stage=shotMap[pos][1];
  // 先从门边看见来往的爱神，抬头才看见完整的白翅膀人群。
  if(i<0||i===73){n.stage=i< -70||i===73?'sky':'hall';n.extra=i>=-68&&i<0?'pair':'arrival'}
  else if(i===79)n.extra='pair';
  else if(i>=86&&i<=101)n.extra='many';else if(i===105)n.extra='pair';
  if(i===134)n.extra='fire';
  if(i===148)n.actor='back';
  if(i>=579&&i<=589)n.extra='recording';
  n.mem=i>=1222&&i<2339;
  n.rain=i>=1222&&i<1536||i>=1943&&i<=1968||i===1984||i===1985;
  if(i>=1757&&i<=1796)n.shot='finder';
  if(i>=1943&&i<=1968||i===1984||i===1985)n.shot='memory';
  if(i>=2077&&i<2098)n.shot='walk';
  if(i>=2126&&i<=2139)n.photo='wallet';
  if(i>=1634&&i<=1645)n.photo='heads';
  if(i>=2777&&i<=2797)n.photo='heads';
  if(i>=4729&&i<=4737)n.photo='heads';
  if(effects[i])n.fx=effects[i];
  if(i>=3048&&i<3649)n.score='album';
  if(i>=4455&&i<4586||i>=4739)n.score='last';
  if([2994,3004,3349,3353,3842,3850,4888].includes(i))n.instant=true;
  if(i===2961)n.cueReady='album';
  if(i===4403)n.cueReady='last';
  if(n.spells){n.skillIds=[1,2,3];n.locked=[2];n.type='select'}
 }
}
prepareScenes();

;
// 入职日。白翼与配饰用独立曲线勾绘。画面中的位置固定，拍摄、回看和续玩使用同一幅底片。
const arrivalArt=(()=>{
 const tau=Math.PI*2;
 const paths=new Map(),P=s=>{if(!paths.has(s))paths.set(s,new Path2D(s));return paths.get(s)};
 function paint(g,d,fill,stroke,width=1){
   let p=typeof d==='string'?P(d):d;
   if(fill){g.fillStyle=fill;g.fill(p)}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(p)}
 }
 function oval(g,x,y,rx,ry,fill,stroke,width){
   const p=new Path2D();p.ellipse(x,y,rx,ry,0,0,tau);paint(g,p,fill,stroke,width)
 }
 function ramp(g,x,y,u,v,...stops){
   const a=g.createLinearGradient(x,y,u,v);stops.forEach((c,i)=>a.addColorStop(i/(stops.length-1),c));return a
 }
 const ink='#a57987';
 const plume=[
   'M9 6 C24 -66 107 -46 165 -117 C164 -79 141 -38 106 -19 Q65 9 9 6Z',
   'M8 9 C43 -41 105 -8 161 -76 C158 -30 110 3 64 13 Q30 17 8 9Z',
   'M10 13 C48 -19 91 10 150 -39 C141 -1 91 26 52 23 Q22 22 10 13Z',
   'M10 14 C31 -6 88 28 135 -9 C124 24 72 39 40 31 Q20 26 10 14Z',
   'M8 10 C30 17 72 39 112 18 C94 44 60 49 35 36 C22 30 16 24 8 10Z',
   'M12 7 Q45 43 82 35 C67 55 26 49 12 7Z',
   'M6 2 Q17 25 53 41 C26 50 8 27 6 2Z'
 ];
 const shaft=[
   'M31 -11 Q136 -45 160 -103','M38 1 Q130 -13 155 -64','M39 9 Q110 11 143 -30',
   'M38 20 Q94 31 128 -3','M32 25 Q71 49 105 22','M29 31 Q49 48 75 38'
 ];
 const scallops=[
   'M23 -8 C35 -39 99 -34 133 -79 C134 -51 101 -27 81 -19 Q50 -7 23 -8Z',
   'M26 -8 Q68 -11 119 -49 C110 -20 80 -7 46 -3Z',
   'M21 -3 Q78 -10 105 -24 Q89 3 41 4 L21 -3Z',
   'M21 -3 Q60 10 88 -5 C73 16 40 18 21 -3Z',
   'M16 -1 Q34 13 71 9 C61 23 30 20 16 -1Z',
   'M9 0 Q30 19 54 17 Q33 31 9 0Z',
   'M6 2 Q17 20 39 24 Q19 33 6 2Z'
 ];
 const shoulder='M4 9 C-1 -9 14 -32 37 -39 C49 -43 53 -40 70 -46 Q92 -51 108 -63 C108 -48 97 -40 89 -35 Q94 -35 98 -37 Q92 -23 73 -20 L82 -20 Q74 -7 57 -7 L64 -5 Q54 5 43 3 L48 7 Q39 15 30 12 L35 16 Q13 23 4 9Z';
 const upper='M6 6 Q4 -17 27 -28 C37 -34 53 -33 68 -40 Q66 -31 53 -26 L59 -27 Q56 -19 44 -18 L50 -18 Q45 -10 35 -10 L39 -8 Q34 -1 25 -2 Q28 1 28 1 Q17 10 6 6Z';
 function half(g,tone){
   const outline=tone===0?'#ae8291':'#9c7687';
   const base=tone===0?'#f6dce4':tone===1?'#e8d8e7':'#e0dfed';
   const low=tone===1?'#c8b5d6':'#d9b5c5';
   const white='#fffcf7';
   const wash=ramp(g,16,18,144,-54,low,base,'#fff8f4',white,'#fffdf5');
   for(const d of plume)paint(g,d,null,outline,2.9);
   for(let j=plume.length-1;j>=0;j--){
     paint(g,plume[j],wash,'#b792a2',1.12);
     if(shaft[j]){
       paint(g,shaft[j],null,'#cfb0be8a',.92);
       g.save();g.translate(0,-1.3);paint(g,shaft[j],null,'#fffffff0',1.05);g.restore()
     }
   }
   const barbs=['M156 -83 L151 -80 M151 -73 L144 -69 M146 -65 L142 -63','M139 -32 L133 -31 M133 -27 L128 -26','M122 -1 L116 -1 M116 3 L109 2','M95 23 L90 21'];
   for(const d of barbs)paint(g,d,null,'#d6b7bd9c',.88);
   g.save();g.translate(.8,4);
   for(const d of scallops)paint(g,d,'#caaecc42');
   g.restore();
   const pearl=ramp(g,21,2,119,-31,base,'#fff7f1','#fffef9');
   for(let j=scallops.length-1;j>=0;j--)paint(g,scallops[j],pearl,'#c3a1b0',1.05);
   g.save();g.translate(1.3,3.6);paint(g,shoulder,'#b58ba951');g.restore();
   paint(g,shoulder,ramp(g,37,-35,53,12,'#fffff8','#fffbf7','#fff5f2',base),outline,1.55);
   paint(g,upper,ramp(g,28,-30,49,6,'#fffefa','#fff5f5',base),'#dec0ca',1);
   paint(g,'M12 -9 Q15 -23 33 -26 M27 -31 Q34 -36 53 -37 M54 -37 Q77 -39 94 -51',null,'#fffffa',3.1);
   paint(g,'M21 -13 Q23 -15 26 -15 M29 -20 L34 -22 M68 -26 Q75 -27 80 -33',null,'#e6c9ce',1.2);
   paint(g,'M99 -54 Q141 -77 161 -108 M135 -47 Q148 -57 157 -70',null,'#ffffff',1.9)
 }
 const heart='M0 13 C-7 6 -19 -1 -13 -11 C-9 -16 -3 -14 0 -9 C3 -14 10 -16 14 -10 C19 0 7 7 0 13Z';
 function insignia(g,v){
   const metal=ramp(g,0,-20,0,19,'#b47247','#ffe6a4','#ffefaf','#e8a45d','#9d5532');
   g.save();g.translate(0,9);g.scale(.96,.96);
   if(v%3===1){
    for(let d of [1,-1]){
      g.save();g.scale(d,1);
      paint(g,'M4 5 Q5 31 23 44 L26 33 L36 33 Q20 20 14 3Z',ramp(g,0,7,22,38,'#a8456f','#f3a0b0','#f7bdc3'),'#994462',1.45);
      paint(g,'M1 1 C27 -22 39 -13 31 11 Q28 25 1 1Z',ramp(g,0,-10,0,16,'#ffd2ce','#f18ea3','#c85376'),'#93465d',1.8);
      paint(g,'M6 3 Q25 -3 27 7 Q23 13 6 3Z','#b54a6d','#ed95a4',1.2);
      g.restore()
    }
   }
   g.scale(.89,.89);paint(g,heart,metal,'#99523c',2.1);g.scale(.7,.7);
   paint(g,heart,ramp(g,-6,-10,7,12,'#ffbab6','#eb6686','#b43958'),'#b0614f',1.4);
   oval(g,-6,-7,3.4,2.4,'#fff8d8');g.restore()
 }
 function quiver(g,flip){
   g.save();g.scale(flip,1);g.translate(1,6);g.rotate(.54);
   const gold=ramp(g,-8,0,8,0,'#ad5b34','#ffdc85','#fff5bf','#ebb260','#9f4c35');
   for(const [x,ang,y] of [[-5,-.088,-86],[5,.071,-101],[.3,-.01,-111]]){
     g.save();g.translate(x,1);g.rotate(ang);
     paint(g,'M0 -16 L0 '+y,null,'#925c47',4);
     paint(g,'M0 -16 L0 '+y,null,'#ffebad',2);
     g.translate(0,y);g.rotate(Math.PI);g.scale(.57,.57);
     paint(g,heart,'#f07b94','#924963',2.75);oval(g,6,5,3,1.6,'#ffe4c0');g.restore()
   }
   paint(g,'M-11 -54 L11 -54 L8 44 Q0 52 -8 44Z',ramp(g,-11,0,11,0,'#85395a','#e39995','#ad526e','#85395a'),'#793e59',1.7);
   for(let y of [-54,-45,42]){g.fillStyle=gold;g.fillRect(-12,y-2,24,4);g.strokeStyle='#8a5246';g.lineWidth=1;g.strokeRect(-12,y-2,24,4)}
   g.restore()
 }
 // 只看得到报到队伍的背面。光环、发梢与衣领共用头部的倾角。
 const hairTints=[
   ['#fff9eb','#ffecd1','#ebc3a5','#c58c81','#a06d67'],
   ['#fff2ed','#ffd4c2','#e5a38e','#bb7276','#965f62'],
   ['#fff9fc','#f8e9ed','#dbbdd0','#b18da8','#8f6c88'],
   ['#fff1db','#f4c296','#d2906b','#ad6458','#8f5554'],
   ['#fffaf5','#fff7e9','#edd9dc','#b999ac','#977489'],
   ['#f9e4dd','#ddb4a8','#b27d79','#884f57','#744455']
 ];
 function halo(g,v,lean){
   g.save();g.translate(lean*3,v%4===2?-81:-77);g.rotate(.079*lean);
   g.shadowBlur=7;g.shadowColor='#ffed9ab0';
   oval(g,0,0,33,7.7,null,'#c17a52',6.5);g.shadowBlur=0;
   oval(g,0,0,33,7.7,null,ramp(g,-31,0,31,0,'#fac271','#fffede','#ffbb66','#ffecaa','#ffe28a'),4.3);
   oval(g,-17,-6.6,7,.96,'#fffef9');g.restore()
 }
 function curls(g,v,bend){
   const [shine,light,base,shade,edge]=hairTints[v%hairTints.length];
   const style=v%4,sign=bend<0?-1:1;
   g.save();g.translate(14*bend,-71);g.rotate(bend*.23);g.scale(sign,1);
   halo(g,v,1);
   const crown=ramp(g,-5,-52,9,53,shine,light,light,base,shade);
   if(style===2){
     for(let side of [-1,1]){
       g.save();g.scale(side,1);g.translate(39,-32);
       oval(g,0,0,19.8,20,ramp(g,-3,-20,8,15,shine,light,base),edge,1.75);
       paint(g,'M-12 -6 Q-7 -21 6 -14 Q-4 -13 -12 -6Z',shine);
       paint(g,'M10 -11 Q23 8 0 14 M-11 -11 Q-15 2 -1 8',null,shade,1.15);
       oval(g,-5,12,10,5,'#f4a4aa','#a66474',1.1);g.restore()
     }
   }
   const bob='M-51 0 C-54 -32 -37 -51 -8 -53 C19 -58 45 -44 50 -16 Q53 10 59 30 Q61 41 49 43 L49 38 Q43 50 24 50 L27 44 Q17 53 -6 51 Q-24 52 -32 43 L-31 48 Q-47 46 -52 37 L-52 42 Q-62 39 -57 26Z';
   const crop='M-52 -3 C-54 -34 -33 -52 -7 -52 Q28 -57 45 -30 Q54 -16 51 1 Q50 12 57 19 Q53 24 46 22 Q46 30 50 33 Q43 38 36 35 Q30 45 17 43 L20 39 Q10 48 -1 46 Q-14 46 -25 39 L-23 44 Q-35 43 -40 34 Q-47 36 -51 31 Q-47 28 -47 23 Q-53 23 -57 18 Q-51 16 -52 -3Z';
   const cloud='M-47 -23 C-47 -39 -34 -48 -21 -46 Q-8 -59 10 -51 Q29 -52 36 -40 Q53 -34 51 -16 Q61 -7 55 9 Q59 26 44 30 Q41 44 24 43 Q14 53 -1 46 Q-11 53 -25 43 Q-46 44 -46 29 Q-61 24 -55 6 Q-62 -14 -47 -23Z';
   const outline=style===1?bob:style===3?cloud:crop;
   paint(g,outline,crown,edge,1.9);
   g.save();g.clip(P(outline));
   if(style===3){
     paint(g,'M-47 -23 Q-33 -33 -28 -20 M-54 7 Q-42 -5 -36 10 M-46 29 Q-35 31 -34 19 M-25 43 Q-14 33 -26 30 M24 43 Q14 34 24 28 M44 30 Q34 31 34 19 M55 8 Q46 3 44 12 M51 -17 Q36 -22 37 -7',null,shade,1.2);
     paint(g,'M-35 -22 Q-25 -41 -13 -30 M-9 -38 Q7 -48 14 -34 M23 -27 Q36 -35 41 -25',null,shine,3.6);
   }else{
     paint(g,'M-49 23 Q-38 20 -39 5 M-40 34 Q-29 29 -29 14 M-19 43 Q-11 34 -12 19 M7 46 Q19 34 15 12 M30 38 Q39 27 34 9 M45 27 Q50 14 43 3',null,shade,1.1);
     paint(g,'M-42 -8 Q-39 -35 -12 -43 Q-31 -34 -33 -12 L-36 -16Z M15 -44 Q39 -36 43 -11 L37 -18 L36 -14 Q31 -35 15 -44Z',shine);
     if(style===1)paint(g,'M-52 45 Q-43 24 -46 -5 M-28 48 Q-19 28 -21 11 M21 49 Q29 33 26 9 M49 42 Q44 26 46 11',null,shade,1.2);
   }
   g.globalAlpha=.64;
   paint(g,'M-54 -10 Q-20 -30 48 -15 Q23 -15 19 -10 L19 -14 Q-5 -14 -18 -8 L-16 -13 Q-27 -12 -38 -4 L-37 -9 L-54 0Z',shine);
   paint(g,'M-52 22 Q-38 31 -19 29 Q4 42 27 26 Q41 30 56 16 L59 58 L-61 58Z',shade+'75');
   g.restore();
   if(!style){
     paint(g,'M-9 -47 Q-24 -70 -34 -58 Q-32 -73 -15 -63 Q-5 -60 -4 -49',light,edge,1.6);
     paint(g,'M-6 -49 Q4 -66 17 -60 Q6 -59 1 -46',light,edge,1.4)
   }
   if(style===1||style===2){
     g.save();g.translate(style===1?0:-37,style===1?23:-7);g.rotate(style===1?-.045:-.34);g.scale(style===1?.64:.33,style===1?.61:.33);insignia(g,1);g.restore()
   }
   g.restore()
 }
 function uniform(g,v,turn){
   const trim=['#dc7896','#cc7896','#ac8cb8','#da8891'][v%4], hem='#a97888';
   const linen=ramp(g,-52,13,51,45,'#dabccb','#fff3ec','#fffdf6','#fcecf0','#dbbfd2');
   for(let side of [-1,1]){
     g.save();g.scale(side,1);g.translate(0,side*turn*24);
     paint(g,'M8 72 L32 69 L31 103 Q36 110 31 123 Q16 136 9 120Z','#f9ded1',hem,1.6);
     paint(g,'M8 102 Q19 108 32 101 L33 123 Q24 140 11 128 Q6 124 8 102Z','#fff6ec',hem,1.6);
     oval(g,21,126,13.2,9.2,'#c98282',hem,1.7);
     paint(g,'M10 120 Q20 113 32 120 L34 125 Q22 121 9 127Z','#eaa69f',hem,1.1);
     oval(g,56,56,10,13,'#fbdbca',hem,1.5);
     paint(g,'M25 -16 Q64 -8 69 47 Q61 57 42 55 L29 36Z',linen,hem,1.8);
     paint(g,'M44 48 Q57 50 68 42',null,'#dfae71',2.3);
     g.restore()
   }
   paint(g,'M-34 -17 Q-42 -7 -40 18 Q-38 49 -56 86 Q-30 103 -4 96 Q19 105 58 87 Q39 47 40 17 Q43 -13 26 -18Z',linen,hem,2.1);
   paint(g,'M-28 36 Q-27 67 -42 91 L-30 95Z M4 53 L9 98 L-1 96Z M29 39 L30 95 L43 92Z','#ca9db641');
   paint(g,'M-53 80 Q-26 96 -2 89 Q25 98 55 81',null,'#e5b674',2.5);
   paint(g,'M-32 25 L41 27 L42 39 Q0 46 -40 38 L-40 24Z',trim,hem,1.5);
   paint(g,'M-43 -17 Q-28 -31 -5 -27 Q28 -31 44 -16 L36 8 Q14 2 0 21 Q-20 2 -38 8Z',trim,hem,1.6);
   paint(g,'M-38 -8 Q0 -7 0 10 Q6 -5 38 -5',null,'#ffe7af',1.5)
 }
 function littleBow(g,d){
   g.save();g.translate(56*d,55);g.scale(d,1);g.rotate(-.48);
   const curve='M11 -57 Q25 -28 2 -9 Q-5 -1 3 10 Q22 32 10 57';
   paint(g,'M11 -57 L-7 0 L10 57',null,'#ad7486',1.2);
   paint(g,curve,null,'#a75e46',6.2);paint(g,curve,null,'#ffc978',3.7);paint(g,curve,null,'#ffefa4',1.1);
   oval(g,1,1,7,9,'#ffe1cd','#b88084',1.45);
   g.restore()
 }
 function set(g,x,y,s,angle,pose,turn,v){
   g.save();g.translate(x,y);g.rotate(.65*angle);g.scale(s,s);
   uniform(g,v,turn);
   curls(g,v,turn);
   if(v%3===0||v%5===1){
     const side=v%2===0?-1:1;
     g.save();g.translate(side*36,20);g.rotate(-side*.08);quiver(g,side);g.restore()
   }
   if(v%3!==2)littleBow(g,v%2===0?1:-1);
   for(let side of [-1,1]){
     g.save();
     g.translate(7*side,7);
     g.scale(side*(1+side*turn)*.78,.8);
     g.rotate(pose+side*(v%3-1)*.067);
     g.translate(1,0);half(g,v%3);g.restore()
   }
   g.translate(0,7);g.scale(.76,.76);insignia(g,v);g.restore()
 }
 const cast=[
   [186,414,.84,-.13,-.05,-.17,6],[378,346,.76,.14,.08,.25,1],[585,363,.73,-.1,.1,.17,8],
   [786,330,.63,.08,.09,-.19,3],[966,367,.7,-.1,.14,.28,4],[1198,336,.78,.09,.2,-.16,9],[1404,390,.87,-.12,-.06,-.23,2],
   [8,530,1.21,-.11,.05,.15,5],[298,492,1.04,.13,.21,-.16,4],[535,478,1.11,-.17,.11,.16,0],
   [863,462,1.02,.08,-.04,-.21,7],[1101,476,.94,-.14,.06,.2,2],[1347,498,1.18,-.08,.1,.2,0],[1617,553,1.16,.17,.08,-.13,11],
   [108,649,1.61,-.12,.04,.09,0],[403,624,1.49,.12,.14,-.17,5],[733,584,1.52,-.09,.02,.09,4],[1070,645,1.5,.15,.13,.22,9],[1472,629,1.55,-.1,-.02,-.2,6],
   [-64,950,2.23,-.14,.09,.17,3],[1634,932,2.33,.14,-.12,-.1,4]
 ];
 function loose(g,x,y,a,s){
   g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
   paint(g,'M-28 10 Q-24 -3 -14 -7 L-14 -3 L-10 -9 Q7 -17 30 -10 Q20 -8 16 -5 Q8 4 0 6 L-5 5 L-3 7 Q-12 14 -28 10Z',ramp(g,0,-10,0,10,'#fffef9','#fff9f2','#e5c8d6'),'#b4889d',1.2);
   paint(g,'M-37 13 Q-10 -3 17 -8',null,'#c39baa',1.6);paint(g,'M-37 12 Q-11 -4 18 -9',null,'#fffaf6',1.35);g.restore()
 }
 function grain(c){
   // 与照片的印刷网点对齐，仅覆盖有羽翼的部分。
   const paper=document.createElement('canvas');paper.width=paper.height=16;
   const q=paper.getContext('2d',{willReadFrequently:true});
   oval(q,4,4,1.25,1.25,'#98507426');oval(q,12,12,1.25,1.25,'#98507426');
   oval(q,4,12,1.1,1.1,'#72447316');oval(q,12,4,1.1,1.1,'#72447316');
   c.save();c.globalCompositeOperation='source-atop';c.fillStyle=c.createPattern(paper,'repeat');c.fillRect(0,0,1600,900);c.restore()
 }
 function draw(g,phase){
   g.lineJoin=g.lineCap='round';
   const rows=phase===2?[[1040,448,1.12,.14,.14,.24,3],[1306,485,.85,-.17,.16,-.27,4]]:phase===1?[cast[0],cast[3],cast[4],cast[5],cast[8],cast[11],cast[12],cast[14],cast[18]]:cast;
   const cell=document.createElement('canvas'),c=cell.getContext('2d',{willReadFrequently:true});c.lineJoin=c.lineCap='round';
   let batch=-1;
   for(const r of rows){
     let [x,y,s,a,p,t,v]=r;
     let ratio=s<.76?1.25:s<1.24?1.6:s<1.84?2.15:3.24;
     if(batch!==ratio){cell.width=Math.ceil(558*ratio);cell.height=Math.ceil(430*ratio);batch=ratio;c.lineJoin=c.lineCap='round'}
     c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cell.width,cell.height);
     c.setTransform(ratio,0,0,ratio,279*ratio,268*ratio);
     set(c,0,0,1,a,p,t,v);
     g.save();g.globalAlpha=s<.8?.96:1;
     g.shadowBlur=3.5*s+1.4;g.shadowColor='#75406556';g.shadowOffsetY=s*6;g.shadowOffsetX=-1.75*s;
     g.drawImage(cell,x-279*s,y-268*s,558*s,430*s);g.restore();
   }
   if(phase===0){
     loose(g,147,235,-.45,1.11);loose(g,626,239,.96,.65);loose(g,1315,211,-.21,.94);
     loose(g,641,615,-.21,1.04);loose(g,349,346,1.04,.62);loose(g,1267,715,1.22,1.2)
   }else if(phase===1){
     loose(g,587,487,.35,1.1);loose(g,881,641,-.4,1.08);loose(g,1318,271,-1.2,.98)
   }else{loose(g,794,542,-.7,.89);loose(g,1179,630,.78,.74)}
   grain(g)
 }
 let stored,mode;
 return function(g,w,h,n){
   if(n.stage!=='hall'||!['many','pair'].includes(n.extra))return;
   const phase=n.extra==='pair'?2:n.type==='clock'?1:0;
   if(!stored||phase!==mode){
     stored=document.createElement('canvas');stored.width=1920;stored.height=1080;
     const c=stored.getContext('2d',{willReadFrequently:true});c.scale(1.2,1.2);draw(c,phase);mode=phase
   }
   const span=Math.max(w,h*16/9),height=span*9/16;
   g.drawImage(stored,(w-span)/2,(h-height)*.42,span,height)
 }
})();

;
// 桌面端和移动端共用分段预读。长篇场景不用全解码后再进入标题。
const sprites={},loading=new Map(),backCache=new Set();
const stills=new Set(['entry','office','sky',...S.map(({stage,shot,extra})=>backdrop({stage,shot,extra}))]);
function needImage(key,priority='auto'){
 if(!assets[key])return Promise.resolve(null);
 if(loading.has(key))return loading.get(key);
 if(sprites[key]?.naturalWidth)return Promise.resolve(sprites[key]);
 const pic=sprites[key]=new Image();
 pic.decoding='async';pic.fetchPriority=priority;
 const work=new Promise(resolve=>{
   pic.onload=async()=>{try{if(pic.decode)await pic.decode()}catch{}resolve(pic)};
   pic.onerror=()=>{console.warn('图片未载入',key);resolve(null)};
   pic.src=assets[key];
 }).then(ok=>{
   loading.delete(key);
   if(!ok){delete sprites[key];return null}
   if(stills.has(key)){
    backCache.add(key);
    if(backCache.size>6)for(const old of backCache){
     if(old==='entry'||old===key||active&&old===backdrop(current()))continue;
     backCache.delete(old);delete sprites[old];break
    }
   }
   if(active&&key===backdrop(current())){
    tickScene();
    if(key==='entry'&&current().type==='chat'&&current().chat===1&&!photo){const pic=document.querySelector('.wingDetail img');if(pic)pic.src=snapshot()}
   }
   return pic
 });
 loading.set(key,work);return work
}
function preload(){
 return Promise.all(['sky','entry','letter','heart'].map(id=>needImage(id,'high')))
}
const runIdle=fn=>window.requestIdleCallback?requestIdleCallback(fn,{timeout:900}):setTimeout(fn,60);
function warmScene(n){
 const r=n.r;
 if(r>=2961&&r<=3004)needImage('flowers','high');
 if(r>=3390&&r<=3403)needImage('room','high');
 const id=portraitForScene(n);if(id){needImage(id,'high');needImage(eyeLayer(id),'high')}
 needImage(backdrop(n),'high');
 if(n.photo)needImage(printKey(n));
 const slide=shotMap.find(x=>x[0]>r&&x[0]-r<45);
 let next=slide&&backdrop({stage:slide[1]});
 if(next&&!sprites[next])runIdle(()=>{if(active&&Math.abs(current().r-r)<48)needImage(next,'low')});
 for(const [lo,hi,name] of [[86,141,'mentor'],[86,141,'mentorEyes'],[635,740,'leiEyes'],[4805,4838,'mentorStage'],[635,740,'zhangEyes'],[2356,2393,'leiElder'],[2356,2393,'elderEyes'],[170,201,'bowIcon'],[190,272,'bow'],[635,740,'leiShirt'],[635,740,'zhang9527'],[727,738,'zhang'],[3530,3686,'zhang9527'],[4830,4888,'zhangWhite'],[4830,4888,'zhangEyes'],[1248,1380,'zhangBlue'],[1540,1634,'printheads'],[1992,2049,'printNew'],[2104,2126,'printWallet'],[2126,2140,'printVerso'],[4540,4562,'mentorPlain']]){
   if(r>=lo&&r<=hi&&!sprites[name])needImage(name,'low')
 }
 if(n.cueReady&&config.music)runIdle(()=>warmMusic(n.cueReady))
}
// 照片场景和侧门点击区共用同一套取景参数。背景锚点不会随说话人、字数或页码改变。
const framing={
 album:[.50,.578,.50],
 entry:[.495,.51,.51],office:[.43,.68,.595],sky:[.50,.54,.52],sun:[.46,.48,.44],
 court:[.50,.36,.34],path:[.40,.656,.582],hall:[.52,.48,.44],
 academy:[.50,.388,.367],arches:[.48,.52,.45],street:[.5,.812,.69],
 glass:[.50,.48,.46],case:[.46,.55,.46],shop:[.4,.44,.42]
};
function backdrop(n){
 if(n.r===3004&&typeof gameGlassVisible==='function'&&gameGlassVisible())return 'flowers';
 if(n.stage==='hallway')return 'hall';
 if(n.shot==='window'||n.shot==='comb')return 'arches';
 if(n.shot==='register')return 'arches';
 if(n.shot==='store')return 'shop';
 if(n.shot==='walk')return 'hall';
 if(n.shot==='dusk')return 'bench';
 if(n.shot==='corridor')return 'sun';
 if(n.shot==='clouds')return 'sky';
 if(n.shot==='pillar'||n.moment==='整理头发')return 'arches';
 if(n.stage==='school')return ({shop:'shop',sleep:'path'})[n.extra]||'court';
 return ({tree:'path',hall:'entry',luggage:'case'})[n.stage]||n.stage;
}
function paintScene(g,w,h,n){
 const key=backdrop(n), photo=sprites[key], data={};
 const pic=photo&&photo.naturalWidth!==0?photo:null;
 if(!pic||pic.naturalWidth===0)return data;
 g.imageSmoothingEnabled=true;
 g.imageSmoothingQuality='high';
 const [ax,ay,at]=framing[key==='bench'?'path':key.startsWith('office')?'office':key]||[.5,.5,.5];
 let focus=ax,zoom=1;
 if(n.extra==='breakfast'){focus=.32;zoom=1.15}
 if(n.shot==='scanLeft'||n.shot==='scanRight'){focus=n.shot==='scanLeft'?.17:.83;zoom=1.6}
 if(n.extra==='sleep'&&n.stage==='school'){focus=.72;zoom=1.28}
 if(n.extra==='court'&&n.stage==='school')zoom=1.25;
 if(n.shot==='window'){const p=n.moment?1:flags.slide||0;focus=.18+.64*p;zoom=1.56}
 if(n.shot==='comb')zoom=1.4;
 if(n.shot==='finder')zoom=1.14;
 if(n.shot==='memory'){zoom=1.19;focus=.37}
 const iw=pic.naturalWidth||1600,ih=pic.naturalHeight||900;
 const k=Math.max(w/iw,h/ih)*zoom;
 const bw=Math.ceil(iw*k),bh=Math.ceil(ih*k);
 const bx=Math.max(w-bw,Math.min(0,Math.round(.5*w-bw*focus)));
 // 日景和晚景共用一个机位。在下沿给长椅保留空间，让它位于文字区上方。
 const by=Math.max(h-bh,Math.min(0,Math.round(h*at-bh*ay)));
 g.drawImage(pic,bx,by,bw,bh);
 arrivalArt(g,w,h,n);
 if(n.mem)memoryScene(g,w,h,bx,by,bw,bh,n);
 if(n.type==='door')data.door={x:bx+bw*.405,y:by+bh*.13,w:bw*.179,h:bh*.748};
 return data
}

let photo='',preparedCard='',preparedRatio=0;
const crowdFrame=S.find(s=>s.type==='camera');
function prepareCard(ratio){
 if(preparedCard&&preparedRatio===ratio)return preparedCard;
 if(!sprites.entry?.naturalWidth)return '';
 try{
  // 在小画布上重用实景和白翅膀层，不回读屏幕 GPU 缓冲。裁切与相机内框一致。
  const p=document.createElement('canvas');
  const w=1440,h=Math.round(w/ratio);
  p.width=Math.round(w*.72);p.height=Math.round(h*.71);
  const ctx=p.getContext('2d',{willReadFrequently:true});
  ctx.translate(-w*.14,-h*.06);
  paintScene(ctx,w,h,crowdFrame);
  preparedCard=p.toDataURL('image/jpeg',.93);preparedRatio=ratio;
  return preparedCard
 }catch{return ''}
}
function snapshot(){
 const scene=el('world'),atCamera=current()?.type==='camera'&&scene?.width&&scene?.height;
 const key=saveID+'.snapshot.aspect';
 let ratio=atCamera?scene.width/scene.height:Number(read(key,1.91));
 if(!Number.isFinite(ratio)||ratio<.25||ratio>3.5)ratio=1.91;
 if(atCamera)store(key,ratio);
 if(!sprites.entry?.naturalWidth)return assets.entry;
 return photo=prepareCard(ratio)||assets.entry
}
function tickScene(){
 if(!active||!current())return;
 const canvas=el('world');if(!canvas)return;
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return;
 const n=current(),key=backdrop(n);
 if(!sprites[key]?.naturalWidth){needImage(key,'high');return}
 const f=Math.min(2,window.devicePixelRatio||1,1920/w,1280/h);
 const cw=Math.round(w*f),ch=Math.round(h*f);
 const stamp=[cw,ch,key,n.rain,n.shot,n.stage==='hall'?n.extra:'',n.type==='door',n.type==='clock'].join('|');
 if(canvas._scene===stamp)return;
 if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
 const result=paintScene(canvas.getContext('2d'),cw,ch,n);
 const hit=el('hit-door'),a=result.door;
 if(hit&&a)hit.style.cssText='left:'+a.x/cw*100+'%;top:'+a.y/ch*100+'%;width:'+a.w/cw*100+'%;height:'+a.h/ch*100+'%';
 canvas._scene=stamp;
 if(n.r===86||n.type==='camera')runIdle(()=>{
  if(active&&el('world')===canvas&&[86,88].includes(current()?.r))prepareCard(canvas.width/canvas.height)
 })
}
function leafStage(n){
 const host=page.querySelector('.scene');
 const show=n.r>=4455&&n.r<4509;
 let leaf=el('sunLeaf');
 if(!show){leaf?.remove();return}
 if(!leaf){
   leaf=document.createElement('div');leaf.id='sunLeaf';
   leaf.innerHTML='<svg viewBox="0 0 62 39"><path fill="#e9a842" stroke="#ab6133" d="M6 27 Q13 1 55 6 Q38 42 6 27"/><path d="M1 32 Q25 17 50 8 M15 24L20 14M24 20L38 21M33 16L36 10" fill="none" stroke="#fff2a6" stroke-width="1.6"/></svg>';
   host.insertBefore(leaf,el('front'))
 }
 const t=Math.min(1,Math.max(0,(n.r-4455)/46));
 const k=n.r>4501?1:.2+.66*(1-Math.pow(1-t,1.6));
 leaf.style.transform='translate3d('+(40+7*Math.sin(k*6))+'cqw,'+(53*k)+'cqh,0) rotate('+(k*228)+'deg)';
 leaf.style.transitionDuration=config.motion?(n.r>4471?'4.8s':'2.2s'):'0s'
}

;
const $=s=>document.querySelector(s), el=id=>document.getElementById(id);
const img=(k,cls='',alt='')=>'<img src="'+assets[k]+'" alt="'+alt+'" class="'+cls+'" draggable="false">';
function btn(key,body,cls='key',more=''){
  return '<button type="button" data-do="'+key+'" class="'+cls+'" '+more+'>'+body+'</button>'
}
function pane(heading,body,cls='',close=''){
 return '<section class="frame '+cls+'"><div class="caption">'+img('letter')+'<b>'+heading+'</b><i></i>'+(close?btn(close,'×','x','aria-label="关闭"'):'')+'</div><div class="paper">'+body+'</div></section>'
}
function coverHTML(){
  const opts=[['start','start','开始游戏'],[saved?'loadOK':'load','load','继续游戏'],['set','settings','游戏设置']];
  let mini='<div class="caps">'+img('label','mono')+'<i></i>'+['－','□','×'].map((s,i)=>btn(['min','wide','exit'][i],s,'x','aria-label="'+['最小化','全屏','关闭'][i]+'"')).join('')+'</div>';
  return img('cover','splash','爱神丘比特实习录')+
  '<div class="titlebox">'+mini+'<div class="insignia">'+['halo','wings','heart','shine'].map(k=>img(k,k)).join('')+'</div>'+
  '<div class="word">'+img('word','','爱神丘比特实习录')+img('sub')+'</div><div class="keys">'+opts.map(([a,b,c],j)=>btn(b,img(a,'',c)+img('cursor','pointer'),'picBtn',(j===1&&!saved?'disabled ':'')+'aria-label="'+c+'"')).join('')+'</div></div>'
}
function topHUD(){
 return '<nav>'+img('label','mono','CUPID.EXE')+'<i></i>'+
 btn('log','回看','mini')+btn('auto',automatic?'手动':'自动','mini'+(automatic?' pressed':''),'id="auto"')+
 btn('settings','设置','mini')+btn('home','主页','mini quit')+'</nav>'
}
function center(s){return '<div class="center">'+s+'</div>'}
function caption(){
 return '<div class="talk" role="button" tabindex="0" aria-label="继续对话"><div id="castLine" aria-hidden="true"></div><div id="namePlate" class="tag empty"><span aria-hidden="true">♥</span><b id="nameText"></b></div><div id="speech" aria-live="polite"></div><span class="more" aria-hidden="true">▼</span></div>'
}
// 教学和实战使用同一张弓。选择分支按宝石编号映射，位置不随可选数量改变。
function spellPicker(n){
 const lesson=n.type==='gem';
 const ids=lesson?[n.gem]:(n.skillIds||[1,2,3]);
 const hits=ids.map((id,j)=>{
   const locked=!lesson&&n.locked?.includes(id),seen=!lesson&&!offered(n).includes(j);
   const name=lesson?n.label+'，'+skillTitle(id):n.opts[j][0];
   const label='<i aria-hidden="true"><strong>'+ord[id]+'技能</strong>'+names[id]+(locked?'<small>未解锁</small>':'')+'</i>';
   return btn(lesson?'gem':'choose-'+j,'<span aria-hidden="true"></span>'+label,'gem g'+id+(locked?' unavailable':''),'aria-label="'+name+'" data-spell="'+id+'"'+(seen?' disabled aria-disabled="true"':''))
 }).join('');
 return '<div class="tint"></div>'+bowHTML('inspect',hits)+(lesson?'':'<div class="spellPrompt">'+n.q+'</div>')
}
function bowHTML(mode,ring=''){
 return '<div class="bow '+mode+'" id="bow"><svg viewBox="0 0 160 160" aria-hidden="true"><path id="cord" d="M43 9L43 80L43 150" /></svg>'+img('bow','gold','实习丘比特专属弓箭')+
 (mode==='firing'||mode==='aim'?img('arrow','arrow'):'')+ring+'</div>'
}
const printNames={heads:'两个后脑勺',portrait:'初次见面',wallet:'钱包里的旧照片',back:'相纸背面'};
function photoButton(body,cls,name){return btn('viewPrint',body,cls,'aria-label="放大查看'+name+'"')}
function photoContent(n){
 let p=img(printKey(n),'printImage',printNames[n.photo]);
 if(n.photo==='back')p+='<span class="inscribed">'+n.body.map(w=>'<span>'+w.replace('，','，<br>')+'</span>').join('')+'</span>';
 return p
}
function printCard(n,small){
 return photoButton(photoContent(n),'printCard'+(n.photo!=='heads'?' keepsake':'')+(small?' insert':''),printNames[n.photo])
}
function savePrintButton(n){
 let name=printNames[n.photo],ext=n.photo==='heads'?'.png':'.jpg';
 return '<a class="mini exportPrint" href="'+assets[printKey(n)]+'" download="'+name+ext+'" aria-label="下载'+name+'">下载照片</a>'
}
function savedPrintLinks(){
 const archived=[];
 if(hasBeen('memHeadsKept'))archived.push(savePrintButton({photo:'heads'}).replace('下载照片','两个后脑勺 ↓'));
 if(hasBeen('memPortraitKept'))archived.push(savePrintButton({photo:'portrait'}).replace('下载照片','初次见面 ↓'));
 if(hasBeen('memWalletShow')&&trail.some(i=>S[i].photo==='wallet'))archived.push(savePrintButton({photo:'wallet'}).replace('下载照片','钱包旧照 ↓'));
 return archived.join('')
}

const offer=S[0].body;
const onboardingChats=S.filter(n=>n.type==='chat').map(n=>n.messages.map(([name,text],j)=>({name,me:name==='你',image:text==='[照片]',text,wait:n.chat===2?Math.max(610,text.length*96):Math.max(930,text.length*102)})));
function chatText(n,seen){return onboardingChats[n.chat].slice(0,seen).map(msg=>msg.name+'　'+msg.text).join('\n')}
function chatPanel(n){
 const content=onboardingChats[n.chat].map((msg,j)=>{
  const body=msg.image?photoButton('<img alt="门口的白翅膀" src="'+(photo||snapshot())+'">','wingDetail','报到照片'):msg.text;
  return '<div id="message'+j+'" class="msg'+(msg.me?' me':'')+(msg.image?' photoBubble':'')+'"'+(j?' hidden':'')+'><b>'+msg.name+'</b><span>'+body+'</span></div>'
 }).join('');
 const log='<div id="chatLog" class="chatLog'+(n.chat===1?' photoLog':'')+'" role="log" aria-live="polite">'+content+'</div>';
 return center(pane(n.title,log+'<div class="chatAction">'+btn('next',n.button,'key pink','id="chatNext" hidden')+'</div>','chat'+(n.chat===2?' lastChat':'')))
}
function description(n){
 if(n.type==='chat')return chatText(n);
 if(n.photo==='back')return [n.text,...n.body].join('　');
 if(n.text)return [n.recording||n.title||n.time,n.text].filter(Boolean).join('　');
 return [n.title||n.heading,n.q,n.body?.join('　'),n.label].filter(Boolean).join('　')||'请选择'
}
function rowsHTML(n){
 if(!n.body?.length)return '';
 return '<div class="sixRows">'+n.body.map((s,j)=>{
  let fields=s.split('　　');
   if(n.r===4586&&fields[0]==='当前身份')fields[1]=fields[1].replace('饰','<span class="actorMark">饰</span>');
  if(n.r===4710)s=s.replace('业务熟练','<em>业务熟练</em>');
  if(fields.length===2)return '<div class="kv"><b>'+fields[0]+'</b><span>'+fields[1]+'</span></div>';
  if(n.r===599){let [at,line]=s.split('　');return '<div class="kv"><b>'+at+'</b><span>'+line+'</span></div>'}
  return '<div class="prose'+(s.length<19?' short':'')+(n.note&&j===n.body.length-1?' postscript':'')+'">'+s+'</div>'
 }).join('')+'</div>'
}
const confirmKey=(s,k='next')=>btn(k,s,'key pink goSix');
function panel(n){
 const [section,...sub]=n.title.split('　/　'),title=section,head=sub.join('　/　');
 const icon=n.r===201?img('bowIcon','giftIcon','爱神之弓'):n.r===257||n.r===1695?img('arrow','arrowIcon'):'';
 const fields=rowsHTML(n);
 const passage=icon+(head?'<h3>'+head+'</h3>':'')+(n.r===738?
  '<div class="cadetRecord"><div class="cadetPrint">'+img('zhang','cadetPrintImg','张呈的警服照，编号 9527')+'</div>'+fields+'</div>':fields);
 const label=n.type==='clue'?n.button.split('　｜　')[offered(menuIndex.get(1008)).length?0:1]:n.button;
 return center(pane(title,passage+confirmKey(label),'sixPanel'+(n.body.length>5?' wideForm':'')+(n.note?' noteForm':'')))
}
function optionPanel(n){
 const available=offered(n);
 const pieces=n.q.split('　/　');
 const title=n.heading||((pieces.length>1||n.q.length<=10&&!n.q.endsWith('？'))?n.q:'');
 let head=title||'请选择';
 if(n.menu===1008)head+='　'+(4-available.length)+'/4';
 let q=n.q!==title?n.q:'';
 const options=available.map(j=>btn('choose-'+j,(n.compact?'':'<b>'+'ABCD'[j]+'</b>')+'<span>'+n.opts[j][0]+'</span>','key option','data-option="'+j+'"')).join('');
 return center(pane(head,(q?'<h3>'+q+'</h3>':'')+rowsHTML(n)+'<div class="answers">'+options+'</div>','sixPanel choice'+(n.compact?' paired':'')+(n.menu===798?' errands':'')))
}
// 核对时继续显示被核对的人。录音、合声和其他人物只使用文字。
function portraitForScene(n){
 if(n.r>=124&&n.r<=126)return 'mentor';
 return activePortrait(n)
}
function activePortrait(n){
 const {r:i,who:w}=n;
 if(!['line','progress'].includes(n.type)||n.extra==='recording'||!w||w.includes('录音')||w.includes('＆'))return '';
 if(w==='丘比特'||w==='？？？'&&[115,121,123].includes(i)||w==='雷淞然'&&i>=4830){
  if(i>=4836)return 'mentorStage';
  return i>=4562&&i<4759?'mentorPlain':'mentor'
 }
 if(w==='雷淞然'||(w==='？？？'&&i>=727&&i<=731))return n.section>=23&&n.section<=33?'leiElder':'leiShirt';
 if(w==='张呈'){
  // 校门初遇、在校训练均为 9527，只有剧场外才是现实中的张呈。
  if(n.section===45)return 'zhangWhite';
  return i>=1222&&i<2099?'zhangBlue':'zhang9527'
 }
 return ''
}
// 沿用《人生交换处调查录》的闭眼素材与节奏。舞台装和素衣的眼睛位置相同。
function eyeLayer(id){
 if(!id)return '';
 if(id.startsWith('mentor'))return 'mentorEyes';
 return id==='leiElder'?'elderEyes':id.startsWith('zhang')?'zhangEyes':'leiEyes'
}
function holdEyes(n){return (n.r>=727&&n.r<=731||n.r>=1866&&n.r<=1877)&&activePortrait(n)==='leiShirt'}

function extraHTML(n){
 let h=n.rain?'<canvas aria-hidden="true" id="rainfall" width="520" height="260"></canvas>':'';
 if(n.extra==='recording')h+='<div class="tint"></div><div class="audio">'+img('phone')+'<b>'+S[ix(579)].recording+'</b><div class="levels">'+Array.from({length:26},(_,j)=>'<i style="animation-delay:-'+(.04*j%1)+'s;height:'+(16+Math.floor(80*Math.abs(Math.sin(j*2.7))))+'%"></i>').join('')+'</div></div>';
 if(n.type==='clock')h+='<div class="clock" id="clock">'+n.time+'</div>';
 if(n.type==='progress')h+='<div class="meter"><strong>'+S[ix(461)].title+'</strong>召唤进度　'+n.pct+'%<div><b style="width:'+n.pct+'%"></b></div></div>';
 if(n.timer)h+='<div class="clock snapTime">'+n.timer+'</div>';
 if(n.shot==='finder')h+='<div class="viewfinder finderFilm"><i></i><i></i><i></i><i></i>'+(n.shot==='finder'?'<span>●　02</span>':'')+'</div>';
 if(n.photo&&n.type==='line')h+='<div class="strip">'+printCard(n,true)+(n.title?'<span class="printTitle">'+n.title+'</span>':'')+'</div>';
 if(n.r===134)h+='<div class="sparkBurst">'+[0,1,2,3,4,5,6,7].map(i=>'<i style="--ang:'+i*45+'deg"></i>').join('')+'</div>';
 if(n.r>=2333&&n.r<2365)h+='<div class="sixMist"></div>';
 return h
}
function slowUI(n){
 const practice=n.type==='timed';
 return center('<div class="slowControl">'+(practice?'<div class="practiceTime" id="seconds">3</div>':'')+
  '<div class="slowLabel">'+n.title+'</div>'+btn(practice?'slow':'next','<i aria-hidden="true"></i>'+n.label,'key pink slowKey','id="slow"')+'</div>')
}
function keepsake(n){
 const body=n.photo==='back'?n.text:n.body[0];
 return center('<div class="souvenir">'+printCard(n,false)+'<div class="printSide">'+pane(n.title,'<p>'+body+'</p>'+confirmKey(n.button)+(n.photo==='portrait'?savePrintButton(n):''),'sixPanel')+'</div></div>')
}
// 片尾逐行显示，长句只在标点后断行。时间从点击最后一次减速算起。
const breakAt=rollText[3].lastIndexOf('，')+1;
const creditLine=t=>[t.slice(0,t.indexOf('　')),t.slice(t.indexOf('　')+1)];
const endRoll=[
 [5500,'heading',rollText[0]],
 [6900,'thanks',rollText[1]],
 [9300,'thanks',rollText[2]],
 [11000,'thanks',rollText[3].slice(0,breakAt)],
 [13000,'thanks',rollText[3].slice(breakAt)],
 [15500,'makers',...creditLine(rollText[4])],
 [16700,'makers',...creditLine(rollText[5])]
];
function lastPage(n){
 const lines=endRoll.map(([ms,style,text,name])=>{
  const row=name?'<b>'+text+'</b><span>'+name+'</span>':text;
  return '<div class="rollRow '+style+'" aria-hidden="true">'+row+'</div>'
 }).join('');
 return '<div class="closingLine" id="lastPage"><div role="status" id="lastWords">'+n.title+'</div>'+
 '<div class="credits" aria-live="polite" aria-atomic="false">'+lines+'</div>'+
 '<button id="creditsHome" data-do="cover" type="button" disabled>返回主页</button></div>'
}
function front(n){
 if(n.type==='cast'||n.r===217)return bowPull.view(n);
 if([128,4580,4586,4594].includes(n.r)){
  const id=n.r===128?'mentor':'mentorPlain';
  return '<div class="checkPortrait">'+img(id,'','丘比特')+'</div><div class="checkPanel">'+panel(n)+'</div>'
 }
 const h=extraHTML(n);
 switch(n.type){
 case 'line':case 'clock':case 'progress':return h;
 case 'letter':return center(pane(n.title.split('　·　')[0],'<div class="headnote">'+img('letter')+'<h2>'+n.title.split('　·　')[1]+'</h2></div>'+offer.map((p,i)=>'<p class="para p'+i+'">'+p+'</p>').join('')+confirmKey(n.button),'offer'));
 case 'chat':return chatPanel(n);
 case 'camera':return h+center(confirmKey(n.label,'photo'));
 case 'door':return '<button data-do="open" id="hit-door" aria-label="'+n.label+'"><span aria-hidden="true"></span></button>';
 case 'gem':case 'select':return h+spellPicker(n);
 case 'choice':return h+optionPanel(n);
 case 'action':return h+center(confirmKey(n.label));
 case 'panel':case 'clue':return h+panel(n);

 case 'timed':case 'slowScene':return slowUI(n);
 case 'keepsake':return keepsake(n);
 case 'finale':return lastPage(n);
 default:throw Error('未配置的画面 '+n.r)
 }
}

;
// 用同一套断句规则生成页码，保证手机、电脑以及中途读档的页界一致。
const pageCuts=new Map();
function pagesOf(text){
 const limit=48;
 if(text.length<=limit)return [text];
 if(pageCuts.has(text))return pageCuts.get(text);
 // 先保留完整句子，长句才考虑逗号。一起比较前后页，避开短尾页与成对符号。
 const letters=Array.from(text),len=letters.length,cost=[0],prev=[];
 const stop=/[。！？；]/,close=/[」』”’）】》]/;
 let depth=0;
 for(let end=1;end<=len;end++){
  const last=letters[end-1],next=letters[end]||'';
  if(/[「『“‘（【《]/.test(last))depth++;
  if(close.test(last))depth=Math.max(0,depth-1);
  let penalty=0;
  if(end<len){
   if(/[。，、：；？！…—」』”’）】》]/.test(next)||/[「『“‘（【《]/.test(last))penalty=50000;
   else if(stop.test(last)||close.test(last)&&stop.test(letters[end-2]))penalty=0;
   else if(last==='，'||last==='…')penalty=900;
   else if(last==='、'||last==='：')penalty=2900;
   else penalty=26000;
   if(depth)penalty+=9500
  }
  cost[end]=Infinity;
  for(let a=Math.max(0,end-limit);a<end;a++){
   const count=end-a;
   const value=cost[a]+1600+penalty+(count-32)**2*.43+Math.max(0,14-count)**2*9;
   if(value<cost[end]){cost[end]=value;prev[end]=a}
  }
 }
 const parts=[];
 for(let end=len;end>0;end=prev[end])parts.unshift(letters.slice(prev[end],end).join(''));
 pageCuts.set(text,parts);
 return parts
}
const page=el('page'),popup=el('popup'),toast=el('toast'),desk=el('desk');
// 直达试看片段单独存档，不能影响主游戏的阅读进度。
const quickStart=typeof location==='undefined'?'':new URLSearchParams(location.search).get('peek');
const excerpt=['wings','photo','wallet','album'].includes(quickStart);
const saveID='cupid.intern.six.1'+(excerpt?'.preview.'+quickStart:'');
function read(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch(e){return f}}
const saveNotice='当前浏览器只能在本次打开期间保留进度。关闭页面后进度会丢失。';
let durable=true;
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){if(durable)tip(saveNotice);durable=false}}
// 旧存档的下标不能直接用于新剧本。沿用原设置、照片和黄昏停留记录。
const routeKey=saveID+'.polished';
function migrateRoute(path){
 if(!Array.isArray(path)||!path.length)return null;
 const mapped=[];
 for(const id of path){
  if(!Number.isInteger(id)||!Array.isArray(legacyMap[id]))return null;
  mapped.push(...legacyMap[id])
 }
 const end=legacyResume[path[path.length-1]];
 if(end!=null)mapped.push(end);
 return mapped.length?mapped:null
}
let saved=read(routeKey,null)??migrateRoute(read(saveID,null));
if(!Array.isArray(saved)||!saved.length||saved.some(i=>!Number.isInteger(i)||!S[i]))saved=null;
if(saved&&S[saved[saved.length-1]]?.type==='finale')saved=saved.slice(0,-1);
if(!saved||!Array.isArray(saved)||!saved.length||saved.some(x=>!Number.isInteger(x)||!S[x]))saved=null;
let config=Object.assign({music:true,sfx:true,motion:!window.matchMedia('(prefers-reduced-motion: reduce)').matches,speed:30},read(saveID+'.settings',{}));
let active=false,automatic=false,since=0,trail=[],shown=0,full='',intro='',flags={},lock=false,ready=false;
let ac,tipTimer,deadline=0,at=null,hold=0,held,overlay='',oldFocus,willFlash=false;
const current=()=>S[trail[trail.length-1]];
const gameGlassVisible=()=>active&&current()?.r===3004&&flags.glassGone;
// 在首次触摸之前准备好本地 MP3，避免超长媒体地址。背景音乐不属于短音效队列。
const theme=el('theme'),musicRetry=el('musicRetry');
let musicGesture=false, musicMode='media', tapeBlob, pendingMusic=false, musicTimer=0, songSource=null, songBuffer=null, decodeJob=null;
let songEpoch=0,songOffset=0,startedAt=0,musicError=false,pageAway=false;
// 两种音频引擎共用黑屏静默状态，切回标签页也不能提前恢复。
function onBlackout(){return active&&current()?.type==='finale'&&!flags.roll}
function musicWanted(){return !!(config.music&&musicGesture&&!document.hidden&&!pageAway&&!onBlackout()&&scoreMix.allowed())}
let score='theme';
const tapes=new Map();
function prepareTape(name){
 if(tapes.has(name))return tapes.get(name);
 const tag=el(name+'Bytes'), track={url:assets[name+'Track']||'audio/'+name+'.mp3',blob:null};
 tapes.set(name,track);
 if(!tag||!tag.textContent||typeof atob!=='function')return track;
 const b64=tag.textContent.trim();
 try{
  const bytes=new Uint8Array(Math.floor(b64.length/4)*3-(b64.endsWith('==')?2:b64.endsWith('=')?1:0));
  for(let p=0,n=0;p<b64.length;p+=32768){
    const s=atob(b64.slice(p,p+32768));
    for(let j=0;j<s.length;j++)bytes[n++]=s.charCodeAt(j)
  }
  track.blob=new Blob([bytes],{type:'audio/mpeg'});
  track.url=URL.createObjectURL(track.blob);
 }catch{track.url='data:audio/mpeg;base64,'+b64}
 tag.textContent='';
 return track
}
function initTape(){
 const t=prepareTape('theme');
 if(!theme)return;
 tapeBlob=t.blob;
 if(theme.getAttribute('src')!==t.url)theme.src=t.url;
 theme.loop=true;
 theme.addEventListener('error',()=>{if(theme.error&&musicMode==='media'&&musicWanted()) useBuffer()});
 theme.addEventListener('ended',()=>{if(musicWanted()&&musicMode==='media'){theme.currentTime=0;syncTheme()}});
}
// 一段场景使用同一个配乐标记。重画、翻页和查看照片时均保持播放位置。
function warmMusic(name){
 if(!config.music||tapes.has(name))return;
 const t=prepareTape(name);
 if(!t.blob&&/^https?:$/.test(location.protocol)){
  const hint=document.createElement('link');hint.rel='prefetch';hint.href=t.url;hint.as='audio';document.head.append(hint)
 }
}
function setScore(name='theme'){
 if(score===name||!theme)return;
 const t=prepareTape(name);
 pauseTheme();showRetry(false);
 score=name;songOffset=0;songBuffer=null;decodeJob=null;musicMode='media';
 tapeBlob=t.blob;theme.src=t.url;
 syncTheme()
}
function primeAudio(){
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return null;
  if(!ac||ac.state==='closed'){ac=new Audio();sounds.clear()}
  if(ac.state==='suspended'||ac.state==='interrupted'){const r=ac.resume();if(r&&r.catch)r.catch(()=>{})}
  return ac
 }catch{return null}
}
function showRetry(on){
 musicError=on;
 if(musicRetry)musicRetry.hidden=!on
}
function stopSong(){
 if(!songSource)return;
 songOffset=(songOffset+Math.max(0,songSource.context.currentTime-startedAt))%songBuffer.duration;
 try{songSource.stop()}catch{}
 try{songSource.disconnect()}catch{}
 songSource=null
}
function pauseTheme(){
 songEpoch++;clearTimeout(musicTimer);pendingMusic=false;
 if(theme&&typeof theme.pause==='function')theme.pause();
 stopSong();
 if(!config.music)showRetry(false)
}
function songFailed(token){
 if(token!==songEpoch||!musicWanted())return;
 pauseTheme();showRetry(true)
}
function bytesForDecode(blob){
 if(!blob)return Promise.reject(Error('no bytes'));
 if(blob.arrayBuffer)return blob.arrayBuffer();
 return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsArrayBuffer(blob)})
}
function decodeTrack(ctx){
 if(songBuffer)return Promise.resolve(songBuffer);
 if(!decodeJob){
  let decoder=ctx;
  try{const Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext;
      if(Offline)decoder=new Offline(2,1,24000)}catch{}
  const blob=tapeBlob,url=prepareTape(score).url;
  const source=blob?bytesForDecode(blob):fetch(url,{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('无法读取音频');return r.arrayBuffer()});
  const decode=c=>source.then(original=>new Promise((resolve,reject)=>{
    const p=c.decodeAudioData(original.slice(0),resolve,reject);if(p&&p.then)p.then(resolve,reject)
  }));
  const job=decode(decoder).catch(e=>{if(decoder!==ctx)return decode(ctx);throw e}).then(data=>{
   if(!data||!data.duration)throw Error('audio');
   if(decodeJob===job){songBuffer=data;decodeJob=null}
   return data
  }).catch(e=>{if(decodeJob===job)decodeJob=null;throw e});
  decodeJob=job;
 }
 return decodeJob
}
function playBuffer(){
 if(!musicWanted()||songSource||pendingMusic)return;
 const token=++songEpoch,ctx=primeAudio();
 if(!ctx||(!tapeBlob&&!/^https?:$/.test(location.protocol))){songFailed(token);return}
 pendingMusic=true;
 musicTimer=setTimeout(()=>songFailed(token),14000);
 decodeTrack(ctx).then(buffer=>{
   if(token!==songEpoch||!musicWanted())return;
   clearTimeout(musicTimer);pendingMusic=false;
   const player=ctx.createBufferSource();player.buffer=buffer;player.loop=true;
   player.connect(scoreMix.connect()||ctx.destination);startedAt=ctx.currentTime;
   player.start(0,songOffset%buffer.duration);songSource=player;
   showRetry(false);
   musicTimer=setTimeout(()=>{if(token===songEpoch&&ctx.state!=='running')songFailed(token)},1600)
 }).catch(()=>songFailed(token))
}
function useBuffer(){
 if(musicMode!=='media'||!musicWanted())return;
 songOffset=Math.max(0,Number(theme.currentTime)||0);
 musicMode='buffer';pauseTheme();playBuffer()
}
function checkMusic(token,last){
 clearTimeout(musicTimer);
 musicTimer=setTimeout(()=>{
   if(token!==songEpoch||musicMode!=='media'||!musicWanted())return;
   if(theme.readyState<3&&!theme.error&&theme.networkState===2){checkMusic(token,last);return}
   if(theme.paused||theme.error||Math.abs((theme.currentTime||0)-last)<.035){useBuffer();return}
   pendingMusic=false;showRetry(false);checkMusic(token,theme.currentTime)
 },3000)
}
function syncTheme(gesture=false){
 if(gesture)musicGesture=true;
 if(!theme||typeof theme.play!=='function')return;
 if(!musicWanted()){pauseTheme();return}
 if(musicError)return;
 if(gesture&&(!ac||ac.state!=='running'))primeAudio();
 scoreMix.connect();
 if(musicMode==='buffer'){playBuffer();return}
 if(pendingMusic)return;
 if(theme.error){useBuffer();return}
 if(!theme.paused)return;
 pendingMusic=true;const token=++songEpoch;
 checkMusic(token,theme.currentTime||0);
 try{
   const p=theme.play();
   if(p&&p.then)p.then(()=>{if(token===songEpoch)pendingMusic=false}).catch(()=>{if(token===songEpoch)useBuffer()});
   else pendingMusic=false
 }catch{if(token===songEpoch)useBuffer()}
}
function retrySong(){
 pauseTheme();showRetry(false);musicMode='media';
 if(theme.error&&theme.load)theme.load();
 syncTheme(true)
}
if(musicRetry&&typeof musicRetry.addEventListener==='function')musicRetry.addEventListener('click',e=>{e.stopPropagation();retrySong()});
if(typeof window.getComputedStyle==='function'){
 desk.addEventListener('touchend',e=>{
  if(!musicGesture&&config.music&&!e.target.closest('[data-do="music"]'))syncTheme(true)
 },{capture:true,passive:true})
}
// 离线音效。短波形、共振和滤波噪声在首个交互后按需生成。
const sounds=new Map(),playing=new Set();
function sampleFX(name){
 if(name.startsWith('intro'))return introFoley.sample(name);
 if(name.startsWith('mem'))return memoryFoley.sample(name);
 const rate=24000;
 const lengths={alarm:1.42,birds:1.49,coachHorn:1.24,crisp:.285,basins:.96,porcelain:.76,tapeHiss:1.32,tap:.066,page:.089,paper:.258,choice:.176,shutter:.235,tick:.13,clock:.69,door:.66,close:.28,bump:.223,rattle:.34,applause:.94,draw:.346,shoot:.39,flash:.67,slow:.715,fail:.235,yes:.42,ding:.67,chat:.23,land:.86,ball:.52};
 const samples=new Float32Array(Math.ceil(rate*(lengths[name]||.21)));
 let seed=132419;function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 function add(start,time,fn){
   let s=Math.round(rate*start),count=Math.min(samples.length-s,Math.round(rate*time));
   for(let i=0;i<count;i++){
     let u=i/count,t=i/rate;
     samples[s+i]+=fn(t,u)*Math.min(1,t/.0014,(count-i)/rate/.006)
   }
 }
 function pulse(a,d,h,z,v,decay=4,rough=0){
   let ph=0;
   add(a,d,(t,u)=>{let f=h*(z/h)**u;
     ph+=6.2831853*f/rate*(1+rough*Math.sin(70*t));
     return v*Math.exp(-decay*u)*(Math.sin(ph)+.17*Math.sin(2.019*ph))
   })
 }
 function air(a,d,vol,low=.32,top=.06,fade=6,rise=.008){
   let p=0,q=0;
   add(a,d,(t,u)=>{let x=random()*2-1;p+=low*(x-p);q+=top*(x-q);
    return (p-q)*vol*Math.min(1,t/rise)*Math.exp(-fade*u)})
 }
 function knock(a,d,v,f){
   air(a,d*.55,v*.79,.78,.12,6,.001);pulse(a,d,f,f*.69,v,5.6);pulse(a,d*.74,f*2.3,f*1.61,v*.36)
 }
 switch(name){
 case 'alarm':
   for(let start of [0,.67])for(let j=0;j<4;j++){
    const t=start+j*.108;
    pulse(t,.077,2070,2064,.047,1.4);pulse(t,.077,4120,4110,.009,2)
   }break;
 case 'birds':
   for(let [t,f] of [[.06,2858],[.212,2580],[.79,2420],[1.03,2207]]){
    pulse(t,.072,f,1.47*f,.022,1.84,.05);pulse(t+.069,.133,f*1.48,f*.84,.021,2.2,.065)
   }break;
 case 'coachHorn':
   for(let d of [.08,.55])for(let base of [411,495]){
    pulse(d,.31,base,base*.996,.032,1.36);
    pulse(d+.01,.31,base*2,base*1.99,.016,1.8);
    pulse(d+.14,.43,base*.99,base*.978,.009,3.3)
   }break;
 case 'crisp':
   for(let t of [.003,.024,.068,.112]){air(t,.074,.21,.91,.25,5,.0005);knock(t,.052,.042,664+t*1308)}break;
 case 'porcelain':
   air(0,.236,.094,.67,.25,3,.03);knock(.112,.054,.072,377);
   for(let f of [1195,2455,3112])pulse(.121,.54,f,f,.05,6);break;
 case 'basins':
   for(let t of [0,.121,.218,.44,.72]){
    knock(t,.08,.035,530);pulse(t,.216,1301+t*320,1291+t*320,.025,4.6);pulse(t,.19,825,823,.013,4)
   }break;
 case 'tapeHiss':
   knock(.003,.063,.093,412);knock(.058,.078,.117,256);air(.092,1.22,.064,.88,.095,2.67,.034);
   pulse(.123,1.11,116,111,.011,2.96,.02);break;
 case 'bell':for(const t of [0,.087]){pulse(t,.10,1700,1690,.063,2);pulse(t,.10,2560,2550,.04,3)}break;
 case 'tap':knock(0,.047,.124,760);knock(.031,.032,.064,1080);break;
 case 'page':air(0,.076,.177,.49,.124,4,.002);pulse(.002,.05,610,310,.052,5);break;
 case 'paper':air(0,.147,.258,.57,.106,2.8,.032);air(.077,.162,.215,.33,.066,3,.013);knock(.17,.067,.085,243);break;
 case 'choice':pulse(0,.112,505,875,.143,4.8);pulse(.044,.12,964,930,.094);break;
 case 'shutter':knock(0,.072,.21,316);air(.008,.083,.27,.69,.13,4,.001);knock(.101,.127,.15,495);knock(.136,.061,.08,206);break;
 case 'tick':knock(0,.077,.16,968);pulse(.001,.119,1550,1500,.034);break;
 case 'clock':for(let j=0;j<6;j++)knock(.15*j-.008*j*j,.056,.108,j%2?1130:838);break;
 case 'door':knock(0,.088,.21,462);knock(.056,.083,.14,260);air(.116,.476,.184,.24,.024,2.45,.063);pulse(.131,.461,404,223,.074,2.6,.104);pulse(.15,.44,202,136,.041,3,.07);break;
 case 'close':knock(0,.214,.236,158);air(0,.116,.22,.37,.035);knock(.08,.116,.104,513);break;
 case 'rattle':for(let i=0;i<4;i++)knock([0,.052,.181,.24][i],.082,.141,[565,311,520,282][i]);break;
 case 'bump':knock(0,.183,.27,205);pulse(.016,.2,346,79,.126);break;
 case 'applause':air(.01,.883,.087,.21,.014,1.8,.052);for(let i=0;i<76;i++){let a=random()*.78;air(a,.045+random()*.052,.127*(1-a),.58,.092,5,.0012)}break;
 case 'draw':air(.02,.308,.152,.27,.043,1.7,.056);for(let i=0;i<6;i++)knock(i*.049,.055,.055,270+i*64);pulse(.034,.3,162,458,.051,1.9,.014);break;
 case 'shoot':pulse(0,.223,391,105,.183,4.7,.033);air(.016,.334,.355,.44,.087,3.9,.062);pulse(.044,.201,1736,393,.056,3.91);break;
 case 'flash':air(0,.62,.185,.38,.05,2.72,.11);for(let i=0;i<14;i++){let a=random()*.388,f=995+random()*1721;pulse(a,.241,f,f*1.034,.038,5)}break;
 case 'slow':air(.001,.663,.209,.263,.026,3.4,.035);pulse(0,.64,1045,87,.138,2.8);pulse(.04,.67,519,68,.097,2.9);break;
 case 'fail':pulse(0,.206,291,119,.161);knock(.079,.11,.104,211);break;
 case 'yes':pulse(0,.339,965,998,.15,5);pulse(.014,.359,2013,2022,.042,5);air(.001,.23,.119,.64,.082,5);break;
 case 'ding':for(let d of [0,.222]){pulse(d,.418,1156,1154,.181,4.8);pulse(d,.239,2460,2452,.035)}break;
 case 'chat':pulse(0,.158,465,1011,.142,3);pulse(.048,.151,952,1110,.076);break;
 case 'land':air(.008,.847,.139,.195,.04,2.5,.125);pulse(.243,.245,1904,2266,.051,1.63,.018);break;
 case 'ball':knock(.012,.193,.181,182);knock(.306,.181,.147,194);break;
 default:air(.003,.193,.205,.56,.088,3.5,.016);break;
 }
 for(let i=0;i<samples.length;i++)samples[i]=Math.tanh(samples[i]*1.3);
 return samples
}
function stopFX(){
 for(let node of playing){try{node.stop()}catch{}}
 playing.clear()
}
function fx(name){
 if(!name||!config.sfx||document.hidden||pageAway)return;
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio)return;
 try{
   if(!ac||ac.state==='closed'){ac=new Audio();sounds.clear()}
   if(ac.state==='suspended'||ac.state==='interrupted')ac.resume().catch(()=>{});
   if(!sounds.has(name)){
     const samples=sampleFX(name),b=ac.createBuffer(1,samples.length,24000);
     b.getChannelData(0).set(samples);sounds.set(name,b)
   }
   const src=ac.createBufferSource();src.buffer=sounds.get(name);
   src.connect(ac.destination);src.onended=()=>{playing.delete(src);src.disconnect()};
   playing.add(src);src.start(0)
 }catch(e){/* 音频不可用时保留正常操作 */}
}
function sceneFX(n){
 if(cinema.isMutedFX(n))return;
 if(n.extra==='recording'){stopFX();return}
 if(n.type==='timed')flags.seconds=3;
 if(n.mem?memoryFoley.cue(n):introFoley.cue(n))return;
 if(n.r===3599){fx('door');fx('introCourt');return}
 if(n.fx==='door'){if(n.actor){fx('close');fx('applause')}else fx('door');return}
   if(n.fx)return fx(n.fx);
 if(n.type==='notice'&&n.title.includes('失败'))return fx('fail');
 fx(({letter:'paper',clock:'clock',info:'paper',graduate:'yes',rule:'paper',file:'paper',timed:'tick',found:'yes',clue:'yes',wishes:'paper',peek:'paper',end:'flash'})[n.type])
}
function tapFX(k){
 const n=current();
 if(k==='viewPrint'||(k==='dismiss'&&overlay==='viewPrint'))return;
 if(active&&popup.hidden&&n){
   if(n.mem&&memoryFoley.action(k,n))return;
   if((!n.mem||n.type==='select'||n.type==='gem')&&introFoley.action(k,n))return
 }
 if(k==='loose'||k==='music'||k==='sfx'||k==='open'||k==='photo'||k==='slow'||k==='gem')return;
 if(k==='next'||k==='slide'||k==='flipPrint'||k==='keepPrint'||k==='photoNext')return;
 if(k.startsWith('choose-')&&current()?.type==='select'){
   const n=current(),id=(n.skillIds||[1,2,3])[Number(k.slice(7))];
   return fx(n.locked?.includes(id)?'fail':'yes')
 }
 if(k==='start'||k==='new')return fx('choice');
 if(k==='load'||k==='log'||k==='review')return fx('paper');
 if(k.startsWith('choose-')||k.startsWith('pair-')||['wing','gold','mentor','you'].includes(k))return fx('choice');
 fx('tap')
}
function tip(message){toast.textContent=message;toast.hidden=false;clearTimeout(tipTimer);tipTimer=setTimeout(()=>toast.hidden=true,2100)}
function flash(){
 const f=el('flash');f.className='';void f.offsetWidth;f.className='flash'
}
function cover(){
 active=false;cinema.reset();scoreMix.home();
 stopFX();rainSound(false);
 gaze=null;automatic=false;lock=false;page.inert=false;overlay='';popup.hidden=true;popup.innerHTML='';
 for(let k of ['on','busy'])desk.classList.remove(k);desk.classList.remove('curtain','creditsOn');
 page.innerHTML=coverHTML();
}
function start(path=[ix(-100)]){
 cinema.reset();el('front')?.classList.remove('lookAgain');
 const bookmark=path===saved?sessionOffset:null;
 const resume=Array.isArray(bookmark)&&bookmark[0]===path.length&&bookmark[1]===path[path.length-1]?bookmark[2]:0;
 active=true;automatic=false;trail=path.slice();desk.classList.add('on');dismiss();render(resume)
}
function go(i){
 if(!Number.isInteger(i)||!S[i])throw Error('未找到下一段');
 const prev=current();
 trail.push(i);render(0,prev?.r);
 // 仅在剧情推进至师徒绑定成功时响一次，读档、回看不重播。
 if(prev?.extra==='fire'&&S[i].r===136)fx('introBinding')
}
// 对话分页与消息共用当前位置书签。重选时从头播放，继续游戏时静默补齐已读的气泡。
function rememberOffset(value){
 sessionOffset=[trail.length,trail[trail.length-1],value];
 if(durable)store(sheetKey,sessionOffset)
}
function beginChat(n,seen){
 const list=onboardingChats[n.chat];
 flags.seen=Number.isInteger(seen)&&seen>=1&&seen<=list.length?seen:1;
 for(let i=1;i<flags.seen;i++)el('message'+i).hidden=false;
 updateChat(0)
}
function updateChat(elapsed){
 const list=onboardingChats[current().chat],log=el('chatLog');
 const done=flags.seen>=list.length;
 flags.chatDue=done?null:elapsed+list[flags.seen].wait;
 el('chatNext').hidden=!done;
 log.classList.toggle('complete',done);
 log.scrollTop=log.scrollHeight;
 rememberOffset(flags.seen)
}
function revealMessage(now=performance.now()){
 if(!active||!popup.hidden||document.hidden||pageAway||current().type!=='chat'||flags.chatDue==null)return false;
 const list=onboardingChats[current().chat],j=flags.seen;
 const bubble=el('message'+j);
 if(!bubble||!list[j])return false;
 bubble.hidden=false;
 flags.seen++;
 if(!list[j].me&&(current().chat!==2||j===1))fx('chat');
 updateChat(Math.max(0,now-since));
 return true
}
// 每页的文字在剧本中定好，同一段在手机或电脑上都停在同一个字。
const sheetKey=routeKey+'.page';
let sessionOffset=read(sheetKey,null);
// 姓名牌沿用剧本原名。榕树下尚未报姓名的三句对白来自雷淞然。
let gaze=null;
const eyeDelay=(a,b)=>a+Math.random()*(b-a);
function resetBlink(){
 if(!gaze||gaze.fixed)return;
 gaze.slot.classList.remove('shut');
 gaze.closed=false;
 gaze.due=performance.now()+eyeDelay(780,1190)
}
function setPortrait(n){
 const id=portraitForScene(n),slot=el('castLine'),img=id?sprites[id]:null;
 if(!img){
  if(slot.hasAttribute('data-eye')){
   slot.replaceChildren();slot.classList.remove('shut');delete slot.dataset.eye;slot.style.removeProperty('--eye-image')
  }
  gaze=null;return
 }
 const fixed=holdEyes(n);
 if(gaze?.slot===slot&&gaze.id===id&&gaze.fixed===fixed&&slot.firstElementChild===img)return;
 const layer=eyeLayer(id);
 if(slot.firstElementChild!==img)slot.replaceChildren(img);
 slot.dataset.eye=layer;slot.style.setProperty('--eye-image','url("'+sprites[layer].src+'")');
 slot.classList.toggle('shut',fixed);
 gaze={id,slot,layer,fixed,closed:fixed,due:performance.now()+eyeDelay(780,1190)}
}
function tickEyes(now){
 const g=gaze;
 if(!g||g.fixed||!config.motion||now<g.due)return;
 const ready=sprites[g.layer]?.naturalWidth&&sprites[g.id]?.naturalWidth;
 if(!ready){g.due=now+650;return}
 g.closed=!g.closed;g.slot.classList.toggle('shut',g.closed);
 g.due=now+(g.closed?(g.id==='leiElder'?eyeDelay(165,205):eyeDelay(120,160)):eyeDelay(2700,5300))
}
function setTitle(n){
 const name=n.type==='progress'?'丘比特':n.who||'';
 const tag=el('namePlate');
 tag.className='tag'+(name==='你'?' mine':'')+(!name?' empty':'')+(name.length>4?' joint':'');
 tag.setAttribute('aria-hidden',name?'false':'true');
 el('nameText').textContent=name;
 setPortrait(n)
}
function revealLetters(count){
 const sp=el('speech');
 shown=count;
 if(current().r===3413&&count>=8)cineFoley.stop('typing');
 sp.textContent=full.slice(0,shown);
 sp.dataset.rest=full.slice(shown)
}
function openSheet(num){
 flags.page=num;
 full=flags.pages[num];
 shown=0;deadline=0;since=performance.now();
 const sp=el('speech');
 sp.parentElement.classList.toggle('typing',!!config.speed);
 if(!config.speed||current().instant)finishText();
 else revealLetters(0);
 rememberOffset(num)
}
function render(resumePage=0,previousRow=null){
 const n=current();
 flags={};
 warmScene(n);
 scoreMix.enter(n,previousRow,previousRow!==null);
 lock=false;since=performance.now();
 saved=n.type==='finale'?trail.slice(0,-1):trail.slice();store(routeKey,saved);
 const isTalk=['line','progress','clock'].includes(n.type);
 shown=0;full='';deadline=0;
 if(!isTalk){automatic=false;gaze=null}
 if(!el('world'))page.innerHTML=topHUD()+'<div class="scene"><canvas id="world"></canvas><div id="front"></div></div>';
 el('auto').textContent=automatic?'手动':'自动';el('auto').classList.toggle('pressed',automatic);
 el('auto').disabled=!isTalk;
 const sceneEl=page.querySelector('.scene');
 desk.classList.remove('curtain','creditsOn');sceneEl.className='scene state-'+n.type+(isTalk?' readable':'')+(n.r<0?' isPrologue':'');
 if(isTalk){
  // 相邻对白复用同一个对话框，不重复挂载姓名牌、文字区、翻页标记。
  if(!el('speech'))el('front').innerHTML='<div id="sceneEffects"></div>'+caption();
  const layer=el('sceneEffects'),artwork=front(n);
  if(layer._content!==artwork){layer.innerHTML=artwork;layer._content=artwork}
  setTitle(n);
  flags.pages=pagesOf(n.text??description(n));
  openSheet(Number.isInteger(resumePage)&&resumePage>=0&&resumePage<flags.pages.length?resumePage:0)
 }else el('front').innerHTML=front(n);
 if(n.type==='finale'){
   desk.classList.add('curtain');pauseTheme();showRetry(false);stopFX();
   flags.rows=Array.from(el('lastPage').querySelectorAll('.rollRow'));flags.index=0
 }
 if(n.type==='chat')beginChat(n,resumePage);
 if(n.type==='letter'||n.type==='chat')page.querySelector('.paper').scrollTop=0;
 if(n.type==='timed'&&el('slow'))el('slow').focus({preventScroll:true});
 if(config.motion&&(n.fx==='flash'||n.fx==='shutter'||willFlash))flash();
 willFlash=false;if(n.type!=='finale')sceneFX(n);tickScene();rainSound(n.rain);if(n.rain)weatherTick(performance.now(),true);leafStage(n);
 cinema.enter(n,previousRow,previousRow!==null);
 // 读档可能要重新合成照片。等面板就绪后再计算消息间隔和练习时间。
 if(n.type==='chat'||n.type==='timed')since=performance.now()
}
function finishText(){
 const speech=el('speech');if(!speech)return;
 revealLetters(full.length);
 speech.parentElement.classList.remove('typing');
 deadline=performance.now()+Math.max(1280,full.length*96)
}
function advance(){
 if(!active||!popup.hidden||lock||!el('speech'))return;
 if(shown<full.length){finishText();return}
 if(flags.page+1<flags.pages.length){openSheet(flags.page+1);return}
 next()
}

// 与剧情共用前台时钟，页面隐藏时保留当前位置和下一行的等待时间。
function rollCredits(dt){
 if(flags.done)return;
 if(dt>=4300&&!flags.faded){
   flags.faded=true;el('lastWords').classList.add('fading')
 }
 if(dt<endRoll[0][0])return;
 if(!flags.roll){
   flags.roll=true;desk.classList.add('creditsOn');el('lastWords').hidden=true;
   syncTheme()
 }
 while(flags.index<flags.rows.length&&dt>=endRoll[flags.index][0]){
   const line=flags.rows[flags.index++];
   line.setAttribute('aria-hidden','false')
 }
 if(dt>=19400){
   flags.done=true;el('creditsHome').disabled=false
 }
}
function moveFrame(t){
 cinema.frame(t);
 if(!active||!popup.hidden||document.hidden||pageAway||lock&&!full)return;
 const n=current(),dt=t-since;
 if(n.type==='finale'){rollCredits(dt);return}
 tickEyes(t);
 if(n.rain)weatherTick(t);
 
 if(n.type==='chat'){
   if(flags.chatDue!=null&&dt>=flags.chatDue)revealMessage(t);
   return;
 }

 if(n.type==='timed'){
  if(dt>=3000){fx('fail');go(labels.slowfail);return}
  const seconds=Math.max(1,Math.ceil((3000-dt)/1000));
  if(seconds!==flags.seconds){flags.seconds=seconds;fx('tick')}
  el('seconds').textContent=seconds
 }
 if(n.type==='clock'&&dt<1650){
  let final=n.clock*10+540,v=config.motion?Math.floor(final-10*(1-Math.min(1,dt/690))):final;
  el('clock').textContent=String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');
 }
 if(!full)return;
 if(shown<full.length){
  let count=config.speed?Math.max(0,Math.floor(dt/config.speed)):full.length;
  if(count>=full.length){finishText()}
  else if(count>shown){revealLetters(count)}
 }else if((automatic||n.type==='progress')&&deadline&&t>=deadline)advance();
}
function loop(t){moveFrame(t);requestAnimationFrame(loop)}
function closePopup(){popup.innerHTML='';popup.hidden=true;overlay='';page.inert=false}
function dismiss(){
 if(popup.hidden)return;const now=performance.now();
 if(active){since+=now-hold;deadline+=now-hold}
 closePopup();resetBlink();cinema.syncBeds();
 if(active)rainSound(current()?.rain);
 if(oldFocus&&oldFocus.isConnected)oldFocus.focus({preventScroll:true})
}
function pref(){
 return '<div class="settings">'+
 '<div>文字速度</div><div class="row">'+[55,30,0].map((s,i)=>btn('speed-'+s,['慢','标准','即时'][i],'key'+(config.speed===s?' pink':''))).join('')+'</div>'+
 ['music','sfx','motion'].map((k,j)=>'<div>'+['背景音乐','游戏音效','界面动效'][j]+'</div>'+btn(k,config[k]?'开':'关','key'+(config[k]?' pink':''))).join('')+'</div>'+
 '<div class="row">'+btn('wide',document.fullscreenElement?'退出全屏':'全屏')+btn('dismiss','确定','key pink')+'</div>'
}

let logEnd=0;
function historyHTML(kind){
 const choices=kind==='review',chapters=kind==='chapters',pictures=kind==='pictures',seen=new Set(),log=[];
 const end=Math.min(logEnd||trail.length,trail.length),begin=Math.max(0,end-48);
 const links=savedPrintLinks();
 const tabs=[['log','对白'],['review','回顾分支'],['chapters','章节目录'],...(links?[['pictures','纪念照']]:[])];
 const top=tabs.map(([action,label])=>btn(action,label,'mini'+(kind===action?' pink':''),kind===action?'aria-pressed="true"':'')).join('');
 if(pictures)log.push('<div class="albumLinks">'+links+'</div>');
 else{
  const all=choices||chapters;
  if(!all&&begin>0)log.push(btn('older-'+begin,'查看更早的对话','mini logNav'));
  for(let j=all?0:begin;j<(all?trail.length:end);j++){
   const n=S[trail[j]],last=j===trail.length-1;
   if(chapters){
    if(!seen.has(n.section)){
     seen.add(n.section);log.push(btn('jump-'+j,String(n.section).padStart(2,'0')+'　'+n.chapter,'mini chapterLink'))
    }
    continue
   }
   if(choices&&!n.opts)continue;
   const msg=last&&n.type==='chat'?chatText(n,flags.seen):last&&flags.pages?flags.pages.slice(0,flags.page+1).join(''):description(n);
   const ans=n.opts?.find(o=>o[1]===trail[j+1]),who=n.opts?'选项':n.who;
   log.push('<div class="item">'+(who?'<b>'+who+'</b>':'')+'<div>'+msg+(ans?'<br>▶ '+ans[0]:'')+'</div>'+(!last?btn('jump-'+j,n.opts?'重选':'回到这里','mini'):'')+'</div>')
  }
  if(!all&&end<trail.length)log.push(btn('newer-'+Math.min(trail.length,end+48),'查看后续对话','mini logNav'))
 }
 return '<div class="bookmarks">'+top+'</div><div class="records">'+(log.join('')||'<p>还没有做过选择。</p>')+'</div>'+btn('dismiss','返回','key pink')
}
function modal(kind,scrollEnd=0,fromTop=false){
 logEnd=scrollEnd;
 if(popup.hidden){resetBlink();hold=performance.now();oldFocus=document.activeElement}
 page.inert=true;overlay=kind;
 let title='提示',html='',cls='alert';
 switch(kind){
  case 'viewPrint':{
   const n=current(),arrival=n.type==='chat',vertical=!arrival&&n.photo!=='heads';
   title=arrival?'报到照片':printNames[n.photo];cls='viewer';
   const picture=arrival?'<img class="printImage" alt="办事处门口的白翅膀" src="'+(photo||snapshot())+'">':photoContent(n);
   html=btn('dismiss',picture,'pictureZoom'+(vertical?' keepsake':''),'aria-label="收起照片"');break
  }
  case 'confirm':title='开始游戏';html='<p>重新开始会覆盖当前进度。</p><div class="row">'+btn('dismiss','取消')+btn('new','重新开始','key pink')+'</div>';break;
  case 'home':title='返回封面';html='<p>'+(durable?'本次进度已保留，可在封面继续。':saveNotice)+'</p><div class="row">'+btn('dismiss','取消')+btn('cover','返回封面','key pink')+'</div>';break;
  case 'settings':title='游戏设置';html=pref();break;
  case 'log':case 'review':case 'chapters':case 'pictures':
   title=({log:'对话回看',review:'回顾分支',chapters:'回到已读章节',pictures:'纪念照'})[kind];
   cls='history';html=historyHTML(kind);break;
  case 'min':case 'exit':title='CUPID.EXE';html=img('heart','stamp')+btn('dismiss',kind==='min'?'还原窗口':'重新打开','key pink');break
 }
 popup.className=kind;popup.innerHTML=pane(title,html,cls,'dismiss');popup.hidden=false;
 rainSound(false);cinema.syncBeds();
 if(kind==='log'&&!fromTop)$('.records').scrollTop=$('.records').scrollHeight;
 popup.querySelector('button').focus({preventScroll:true})
}
async function fullscreen(){
 try{
 if(document.fullscreenElement)await document.exitFullscreen();
 else if(document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen();try{if(screen.orientation?.lock)await screen.orientation.lock('landscape')}catch{}}
 else throw Error('No fullscreen');
 if(overlay==='settings')modal('settings')
 }catch(e){tip('当前浏览器未开放全屏，已按窗口适配')}
}

;
// 回忆里的动作由文字表现。同一场景沿用原来的取景位置，只有观察和回溯会切换镜头。
function printKey(n){
 return ({heads:'printheads',portrait:'printNew',wallet:'printWallet',back:'printVerso'})[n.photo]
}
function memoryScene(g,w,h,bx,by,bw,bh,n){
 g.save();
 if(n.stage==='album'&&n.signatureVisible){
   g.save();g.translate(bx,by);g.scale(bw/1600,bh/900);
   g.translate(771,517);g.rotate(-.071);g.translate(105,-275);g.rotate(.046);
   g.font='15px "Cupid Pixel"';g.fillStyle='#533a35';g.textAlign='right';
   g.fillText('九龍分局《殉職同袍紀念冊》編印小組',349,352);
   g.restore()
 }
 if(n.rain&&n.stage!=='luggage'){g.fillStyle='rgba(151,183,221,.092)';g.fillRect(0,0,w,h)}
 if(n.shot==='window'||n.shot==='comb'){
   const p=n.shot==='comb'?1:n.moment?1:flags.slide||0;
   const ww=Math.ceil(Math.max(w,h*16/9)*1.31),hh=Math.ceil(ww*9/16);
   g.globalAlpha=.73-.46*p;
   g.drawImage(sprites.glass,Math.round((w-ww)*(.17+.7*p)),Math.round((h-hh)*.5),ww,hh)
 }
 if(n.shot==='memory'||n.moment){g.fillStyle='rgba(255,213,140,.18)';g.fillRect(0,0,w,h)}
 g.restore()
}
// 所有降雨粒子绘在对话框下方的单独小画布。图形只在需要时更新。
let lastDrop=0;
function weatherTick(t,force=false){
 const n=current(),layer=el('rainfall');
 if(!active||!n?.rain||!layer||(!force&&(!config.motion||t-lastDrop<55)))return;
 lastDrop=t;
 const ctx=layer.getContext('2d');
 if(!ctx||!ctx.clearRect)return;
 const w=layer.width,h=layer.height;
 ctx.clearRect(0,0,w,h);
 const at=config.motion?t/1000:0;
 for(let j=0;j<103;j++){
  let y=((j*877.21+at*(85+j%9*8))%(h+15))-8;
  let x=((j*371.49-y*.19+w)%w)|0;
  ctx.fillStyle=j%4?'#fffdee65':'#fffff9a8';
  ctx.fillRect(x,y|0,1,j%3+2);
  if(j%3===0)ctx.fillRect(x-1,(y|0)+2,1,3);
 }

}
// 由滤波噪声和不等距的短水滴组成。音效开关、后台和暂停菜单控制同一音源。
let rainfall=null,rainBuffer=null;
function rainSound(enable){
 const on=enable&&active&&!pageAway&&config.sfx&&!document.hidden&&popup.hidden;
 if(!on){
  if(rainfall){
   let {src,gain}=rainfall;rainfall=null;
   try{
    const now=src.context.currentTime;
    gain.gain.cancelScheduledValues(now);gain.gain.setValueAtTime(gain.gain.value,now);
    gain.gain.linearRampToValueAtTime(0,now+((config.sfx&&!document.hidden) ? .5 : .025));
    src.stop(now+.53)
   }catch{try{src.stop()}catch{}}
  }
  return
 }
 if(rainfall)return;
 const ctx=primeAudio();if(!ctx)return;
 try{
  if(!rainBuffer){
   const rate=24000,len=rate*8;
   rainBuffer=ctx.createBuffer(1,len,rate);
   const b=rainBuffer.getChannelData(0);let mid=0,bass=0,treble=0;
   for(let i=0;i<len;i++){
    const a=Math.random()*2-1;
    bass+=.024*(a-bass);mid+=.33*(a-mid);treble+=.67*(a-treble);
    b[i]=(.61*(mid-bass)+.105*(treble-mid))*(.86+.14*Math.sin(i*6.283185*3/len))
   }
   for(let j=0;j<369;j++){
    const start=Math.floor(Math.random()*len),rate=.18+Math.random()*.65,vol=.025+Math.random()*.071;
    for(let i=0;i<690;i++)b[(i+start)%len]+=vol*Math.exp(-i/120)*Math.sin(i*(rate+i*.00003))*(Math.random()+.25)
   }
  }
  const src=ctx.createBufferSource(),gain=ctx.createGain();src.buffer=rainBuffer;src.loop=true;
  src.connect(gain);gain.connect(ctx.destination);
  gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(.17,ctx.currentTime+1.22);
  src.onended=()=>{src.disconnect();gain.disconnect()};src.start();
  rainfall={src,gain}
 }catch{/* 静音设备不影响翻页 */}
}

;
// 入职与外勤。只在动作落点触发，不挂在逐字显示、普通翻页和自动播放事件上。
const introFoley=(()=>{
 const field={
  654:'Drawer',658:'Chair',760:'Summon',772:'Bag',792:'Wind',794:'Court',824:'Sneak',826:'Rim',
  870:'Shop',886:'Shade',890:'Fan',898:'FanFast',904:'Bottle',958:'Splash',962:'Pat',
  1024:'Bread',1050:'Bag',1053:'Cloth',1115:'Pat',1149:'Run',1163:'Pages',1247:'Feather',
  1311:'Pen',1423:'Write',1489:'Breeze',1503:'Cap',1509:'Page',1521:'Book',1605:'Bow',
  1623:'Rewind',1625:'ReverseBall'
 };
 const labelled={inside:'Walk',band:'Tape',train:'Bow',rule:'Desk',slowok:'SlowWing'};
 const play=tag=>{fx('intro'+tag);return true};
 function cue(n){
   if(!n||n.extra==='recording'||n.mem)return false;
   if(n.seq)return field[n.seq]?play(field[n.seq]):false;
   if(n.type==='clock')return play(['Departure','LastPair','Empty'][n.clock]);
   if(n.extra==='fire')return true; // 烟花旁白不响，等绑定成功的提示框出现。
   if(n.type==='info')return true;
   if(n.type==='notice'&&n.result==='召唤成功')return play('Summon');
   if(n.type==='notice'&&n.result==='召唤已取消')return play('Return');
   if(n.type!=='line')return false;
   if(n.fx==='bump'&&n.stage==='hall')return play('Catch');
   if(n.fx==='rustle')return play('Behind');
   if(n.fx==='flash'&&n.extra==='memory')return play('Rewind');
   if(n.extra==='bow'&&n.fx==='yes')return play('Gild');
   if(n.who)return false;
   if(n.extra==='many'&&n.text.includes('白色翅膀'))return play('Flock');
   if(n.extra==='drop'&&n.text.includes('阵亡'))return play('Feather');
   if(n.extra==='doorway'&&n.text.includes('往回拉'))return play('Pull');
   for(let id in labelled)if(n===S[labels[id]])return play(labelled[id]);
   if(n===S[labels.inside+1])return play('FlyBy');
   if(n===S[labels.finish+1])return play('Book');
   if(n===S[labels.train+3])return play('Chair');
   if(n.text.includes('第三次翻开')||n.text.includes('翻了两页'))return play('Pages');
   if(n.text.includes('门把手缓缓'))return play('Pull');
   if(n.text.includes('大步流星'))return play('Walk');
   if(n.text.includes('拍大腿'))return play('Pat');
   return false
 }
 function action(key,n){
   if(!n||n.extra==='recording')return false;
   if(key==='gem'&&n.gem)return play('Gem'+n.gem);
   if(n.type==='select'&&key.startsWith('choose-')){
     let gem=(n.skillIds||[1,2,3])[Number(key.slice(7))];
     if(!gem||n.locked?.includes(gem))return false;
     return play('Gem'+gem)
   }
   if(n.mem)return false;
   if(key==='wing'||key==='gold'){
     if(!flags[key])play(key==='wing'?'Feather':'Brass');
     return true
   }
   if(key==='next'&&n.type==='action'){
     if(n.label==='松开弓弦')return play('Release');
     if(n.label?.includes('解除召唤'))return play('Return')
   }
   return false
 }
 // 离线单声道合成，时长由实际物理层决定。首轮按需生成，复用 play.js 的缓存和音效开关。
 function sample(name){
   const id=name.slice(5),rate=24000,tau=Math.PI*2,buf=new Float32Array(rate*3);
   let end=0,seed=596839;
   const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   const band=f=>1-Math.exp(-tau*f/rate);
   let ceiling=.28,room=.13;
   function layer(at,len,process){
     const start=Math.round(at*rate),n=Math.min(buf.length-start,Math.round(len*rate));
     end=Math.max(end,start+n);
     for(let i=0;i<n;i++)buf[start+i]+=process(i/rate,i/n)*Math.min(1,i/16,(n-1-i)/85)
   }
   // 取两级低通之差，摩擦由细小的间歇振动调制。
   function air(at,len,amp,lo,hi,rise=.04,decay=2.7,flutter=0){
     let a=0,b=0,c=0,d=0,l=band(lo),h=band(hi),f=rand()*6.28;
     layer(at,len,(t,u)=>{
       const x=2*rand()-1;
       a+=h*(x-a);b+=l*(x-b);c+=h*(a-b-c);d+=l*(c-d);
       const v=flutter?1+.23*Math.sin(f+tau*t*flutter)+.12*Math.sin(t*flutter*12.1):1;
       return (c-d)*amp*v*Math.min(1,u/rise)*Math.exp(-u*decay)*(1-u*u)
     })
   }
   function mode(at,len,hz,to,amp,decay=5,wble=0){
     let p=0,k=Math.log(to/hz),omega=tau*hz/rate;
     layer(at,len,(t,u)=>{
       p+=omega*Math.exp(k*u)*(1+wble*Math.sin(89*t));
       return amp*Math.sin(p)*Math.exp(-u*decay)
     })
   }
   function knock(a,f,v,d=.13){
     air(a,d*.43,.61*v,410,4600,.027,6);
     mode(a,d,f*1.15,.78*f,.53*v,7);
     mode(a+.003,d*.68,2.25*f,1.91*f,.26*v,5);
     mode(a+.004,d,3.82*f,3.04*f,.09*v,8)
   }
   function glass(a,f,v,d=.53){
     air(a,.024,v*.84,1600,8200,.048,7);
     for(let [k,g,t] of [[1,.58,1],[1.009,.15,.94],[1.57,.25,.71],[2.374,.14,.53],[3.482,.074,.26]]){
       mode(a,d*t,f*k,f*k*.997,v*g,5.4)
     }
   }
   function crackle(a,d,v,num,lo=1450){
     for(let i=0;i<num;i++){
       const pos=rand(),k=.35+.65*rand();
       air(a+d*pos,.013+.038*rand(),v*k*(1-.62*pos),lo,5400+2000*rand(),.025,4)
     }
   }
   function flap(a,d,v){
     air(a,d*.86,v*1.6,75,530,.24,3.8,16);
     air(a+.032*d,d*.8,v*.4,370,2190,.24,4.1,28);
     for(let i=0;i<8;i++)air(a+(.038*i+.015*rand())*d,d*(.18+rand()*.23),v*(.14-.008*i),1150+i*94,6300,.24,3.2);
     air(a+d*.49,d*.48,v*.48,110,960,.21,3.4,20)
   }
   function flock(count,power,spread){
     for(let j=0;j<count;j++){
       const d=.38+rand()*.21,t=j===0?.02:rand()*spread;
       const v=power*(.46+.54*rand())*(1-.21*t);
       flap(t,d,v);
       flap(t+d*.64,d*.88,v*.61)
     }
   }
   function step(a,v){
     knock(a,144,v,.149);knock(a+.057,296,v*.56,.109);
     air(a+.018,.16,v*.41,440,2930,.13,3.4)
   }
   function leaf(a,v){
     air(a,.225,.68*v,460,3370,.31,2.5,42);
     crackle(a,.147,v*.29,17);knock(a+.142,303,v*.37,.082)
   }
   function ticks(){
     for(let j=0;j<6;j++){
       const t=.15*j-.008*j*j;
       knock(t,j%2?1020:816,.122,.061);mode(t+.004,.054,2450,2410,.016)
     }
   }
   function breeze(v,d){
     air(.016,d,v,95,590,.32,2.3,3);
     air(.02,d,.26*v,660,3120,.3,2,8);
     for(let j=0;j<17;j++)air(.02+rand()*d*.77,.14+rand()*.22,v*.075,860,4200,.31,3,15)
   }
   function cicadas(a,d,v){
     for(let i=0;i<3;i++){
       let hz=3860+rand()*1310,phase=rand()*5;
       layer(a+.085*i,d-.08*i,(t,u)=>{
         let wave=.58+.42*Math.sin(t*28+phase),chirp=.45+.55*Math.cos(t*192+phase);
         return v*wave*chirp*Math.sin(Math.PI*u)*(.51*Math.sin(hz*t*tau+.75*Math.sin(t*184))+.46*(rand()-.5))
       })
     }
   }
   switch(id){
    case 'Flock':flock(6,.38,.99);air(.042,1.5,.29,120,830,.18,3);ceiling=.33;room=.24;break;
    case 'Departure':ticks();flock(4,.285,.59);break;
    case 'LastPair':ticks();flap(.114,.43,.23);flap(.4,.51,.167);break;
    case 'Empty':ticks();air(.432,.74,.084,310,1490,.23,3,14);ceiling=.17;break;
    case 'Feather':flap(.01,.39,.23);air(.123,.26,.053,1700,6120,.21,2.8);ceiling=.164;break;
    case 'Behind':air(0,.29,.31,180,1390,.13,2.6,15);crackle(.035,.15,.095,19,800);flap(.24,.4,.237);knock(.419,351,.146,.088);break;
    case 'Catch':knock(.006,147,.46,.25);knock(.047,513,.19,.088);mode(.024,.15,762,282,.062,4,.05);flap(.069,.22,.274);flap(.184,.22,.17);ceiling=.337;break;
    case 'Pull':knock(.004,438,.186,.064);mode(.041,.199,288,518,.051,2.2,.035);air(.038,.245,.22,185,1290,.18,2.4,17);knock(.167,201,.167,.132);break;
    case 'Tape':for(let a of [0,.246]){crackle(a,.125,.232,28);air(a,.171,.18,1420,6900,.12,2.5,118);mode(a,.074,1186,1843,.037,3,.09);knock(a+.143,384,.128,.06)}break;
    case 'Bread':air(.006,.47,.174,730,3750,.22,2.5,39);crackle(.01,.173,.147,22);crackle(.263,.152,.11,17);knock(.292,239,.124);break;
    case 'Walk':case 'Run':for(let j=0;j<4;j++)step(.009+j*(id==='Run'?.165:.252),.285*(1-j*.17));room=.28;break;
    case 'FlyBy':flock(2,.212,.57);breeze(.26,1.194);room=.33;ceiling=.188;break;
    case 'Pages':leaf(.002,.274);leaf(.143,.269);leaf(.297,.212);break;
    case 'Page':leaf(.002,.238);break;
    case 'Book':leaf(.002,.21);knock(.148,161,.305,.19);air(.13,.166,.206,113,1650,.124,5);break;
    case 'Desk':knock(.009,321,.294,.086);knock(.152,299,.251,.086);break;
    case 'Pat':knock(.008,178,.214,.123);air(.007,.151,.28,198,2677,.042,4.5);air(.113,.08,.118,499,3140);break;
    case 'Chair':mode(.038,.239,242,159,.056,2.9,.12);air(0,.336,.33,142,828,.15,2.7,38);knock(.23,169,.243);break;
    case 'Bow':air(.004,.357,.139,166,2030,.29,2.3,28);mode(.02,.364,148,493,.081,2,.017);for(let j=0;j<7;j++)knock(.04*j+.01,254+j*32,.065,.049);break;
    case 'Release':mode(.001,.356,337,224,.161,5,.027);mode(.002,.33,685,440,.073,6);air(.002,.126,.14,287,3018);break;
    case 'Brass':glass(.01,1119,.165,.32);knock(.018,430,.11,.085);break;
    case 'Binding':
     // 一下清脆的玻璃铃，敲击声与高频先收，留下轻短的余响。
     air(0,.017,.094,2100,8200,.045,6);
     mode(0,.57,1328,1326,.22,4.7);
     mode(.001,.49,1333,1331,.05,5.2);
     mode(.001,.24,2847,2845,.057,5.7);
     mode(.002,.11,4610,4604,.031,6.3);
     ceiling=.305;room=.085;break;
    case 'Gem1':air(0,.305,.16,760,4037,.45,1.85);glass(.092,1334,.177,.583);mode(.006,.26,463,1293,.066,3.3);break;
    case 'Gem2':glass(.002,1031,.167,.622);mode(.019,.47,926,171,.096,3);knock(.17,556,.116,.093);knock(.417,310,.092,.142);break;
    case 'Gem3':glass(.009,824,.147,.57);glass(.117,826,.141,.592);air(.079,.306,.095,440,1952,.3,2.5);break;
    case 'Gild':case 'Summon':flap(.009,.61,.233);glass(.117,id==='Gild'?1334:824,.167,.76);air(.086,.688,.195,161,1988,.25,2.9);glass(.214,2041,.069,.51);room=.22;break;
    case 'Return':air(.003,.374,.282,372,2039,.32,2.83);mode(.01,.26,915,126,.104);knock(.255,238,.154,.094);break;
    case 'Rewind':air(.006,.854,.349,186,1210,.48,2.31,6);mode(.012,.711,182,974,.084,2.6);glass(.365,1334,.156,.732);for(let j=0;j<6;j++)knock(.034+j*.12-j*j*.009,419+j*129,.094,.073);room=.27;break;
    case 'SlowWing':air(.3,.77,.178,84,565,.29,2.34,8);air(.396,.779,.067,666,1840,.23,2.6,13);ceiling=.105;break;
    case 'Drawer':knock(.004,485,.15,.068);knock(.051,195,.23,.106);air(.06,.503,.418,85,942,.212,1.86,26);mode(.105,.289,247,127,.074,2.33,.091);knock(.446,160,.325,.161);knock(.493,354,.132,.075);break;
    case 'Bag':air(0,.411,.329,218,2335,.12,2.72,76);for(let j=0;j<22;j++)knock(.035+j*.0107,835-j*15,.057,.022);glass(.264,1643,.069,.137);break;
    case 'Wind':breeze(.45,1.2);glass(.037,1447,.143,.56);room=.19;break;
    case 'Court':breeze(.297,1.61);cicadas(0,1.82,.037);mode(.212,.197,2127,2301,.048,1.65,.011);mode(.215,.193,2248,2286,.025,2.3);step(.548,.133);step(.757,.097);room=.265;ceiling=.18;break;
    case 'Shade':cicadas(.01,1.538,.031);breeze(.257,1.625);ceiling=.146;break;
    case 'Sneak':step(0,.183);mode(.043,.157,963,1607,.086,3.23,.106);mode(.098,.118,1628,1183,.047,2.62,.03);knock(.297,168,.259,.184);break;
    case 'Rim':for(let j=0;j<2;j++){let a=j*.277;knock(a,162,.311-j*.06,.23);mode(a,.221,165,148,.11,5);glass(a+.006,617,.092,.343);mode(a,.22,391,364,.054)}knock(.661,154,.182,.24);room=.23;break;
    case 'Shop':glass(.005,1883,.117,.168);glass(.069,2499,.09,.138);knock(.19,635,.241,.087);mode(.193,.091,320,760,.15,5.81);air(.202,.667,.258,1526,6759,.035,4.06);crackle(.26,.365,.091,49);glass(.49,1292,.174,.337);break;
    case 'Fan':case 'FanFast':case 'FanOnce':case 'FanTwice':{
      const strokes=id==='FanOnce'?1:id==='FanTwice'?2:3,fast=id==='FanFast';
      for(let j=0;j<strokes;j++)flap(.01+j*(fast?.19:.347),fast?.194:.309,.21);
      ceiling=.142;break
    }
    case 'Bottle':glass(.004,1282,.143,.325);air(.034,.33,.145,350,2559,.22,2.59,21);for(let j=0;j<13;j++)mode(.075+rand()*.27,.034,580+rand()*862,1578,.025,4.71);break;
    case 'Splash':air(.012,.269,.294,715,4750,.12,4.29);crackle(.052,.3,.156,47,613);for(let j=0;j<27;j++)mode(.017+rand()*.26,.047,770+rand()*1294,2182,.037);break;
    case 'Cloth':air(.002,.316,.363,143,1313,.23,2.37,12);air(.16,.387,.22,243,1980,.31,3.25,20);break;
    case 'Pen':case 'Cap':knock(0,710,.195,.061);knock(.031,489,.148,.078);mode(.011,.069,id==='Pen'?422:967,id==='Pen'?868:430,.113);break;
    case 'Write':for(let j=0;j<7;j++)air(j*.052+Math.floor(j/3)*.059,.042+.056*rand(),.211,946,4710,.212,2.73,92);ceiling=.159;break;
    case 'Breeze':breeze(.294,1.374);ceiling=.167;break;
    case 'ReverseBall':for(let j=0;j<3;j++){let t=.008+j*.257;air(t,.221,.223,86,892,.54,1.28);mode(t+.058,.175,118,235,.123,1.84);knock(t+.156,151,.19,.085)}crackle(.332,.62,.084,68,1384);breeze(.24,1.17);break;
    default:return new Float32Array(1)
   }
   // 三次早期反射，不循环反馈，给木门和金属件留出残响尾部。
   const n=Math.min(buf.length,end+Math.round(.097*rate));let max=0;
   for(let i=n-1;i>=0;i--){
     const early=(buf[i-541]||0)*.77+(buf[i-1063]||0)*.49-(buf[i-1913]||0)*.33;
     buf[i]+=room*early;max=Math.max(max,Math.abs(buf[i]))
   }
   const gain=Math.min(4,ceiling/(max||1));
   const out=new Float32Array(n);
   for(let i=0;i<n;i++)out[i]=buf[i]*gain*Math.min(1,i/29,(n-i-1)/180);
   return out
 }
 return {cue,action,sample}
})();

;
// 警校报到日。仅在画面发生具体动作时发声，沿用播放器的缓存、停止和静音逻辑。
const memoryFoley=(()=>{
  // 用剧情节点匹配动作。文案和分页变动时，音效仍落在相应动作上。
  const events={
    1264:'Case',1267:'Candy',1292:'Case',1426:'Case',1446:'Cloth',1535:'Comb',
    1564:'SetDown',1579:'Lever',1581:'Ratchet',1590:'Books',1619:'Pages',1625:'Splash',
    1653:'Cloth',1656:'Wipe',1686:'Draw',1741:'SetDown',1995:'Lever',2000:'Run',
    2078:'Case',2096:'Run',2191:'Cloth',2240:'Leaves',2288:'Bottle'
  };
  function play(id){if(!id)return false;fx('mem'+id);return true}
  function cue(n){
    if(!n?.mem)return false;
    if(n.fx==='shutter')return play('Shutter');
    if(n.fx==='bump'&&n.text?.includes('皮箱'))return play('Books');
    if(n.fx)return false;
    if(events[n.r])return play(events[n.r]);
    if(n.type==='line'&&!n.who){
      if(n.shot==='bus')return play('Bus');
      if(n.bookPage)return play('Page');
      return false
    }
    if(n.kind==='finish')return play('Match');
    if(n.type==='notice'&&n.title?.startsWith('目标已处于心动状态')){
      // 初次检测已在文字中弹过弦，其他检测只提示“心动”，不发射箭矢。
      return play(n.button==='查看详情'?'Resonance':n.moment?'Echo':
        (typeof trail!=='undefined'&&S[trail.at(-2)]?.kind==='aim'?'Resonance':'Heart'))
    }
    if(n.kind==='aim'&&n.moment)return play('Rewind');
    if(n.kind==='camera')return play('Focus');
    if(n.kind==='result'&&n.title==='检测结果')return play('Pulse');
    return false
  }
  function action(key,n){
    if(!n?.mem)return false;
    if(key==='photoNext'){
      if(n.photo==='wallet')return play('Turn');
      if(n.photo==='back'||n.button==='保存照片'||n.button==='收好照片')return play('Stow');
      return true
    }
    if(key==='choose-0'&&n.menu===1987)return true; // 重播只保留同一声快门和两句旁白
    if(n.kind==='aim'&&key.startsWith('arrow-'))return true;
    if(key!=='next')return false;
    if(n.type==='action'&&['查看心动之箭使用说明','整理本次委托记录'].includes(n.label))return play('Pages');
    if(n.type==='action'&&n.label==='取出心动之箭')return play('Draw');
    if(n.kind==='form'&&n.step==='reason')return play('Pen');
    if(n.kind==='towel')return play('Wipe');
    return false
  }

  // 每个事件合成一条短样本，使用阻尼共振、摩擦噪声和独立的接触瞬态。
  // 同一事件的多个声音共享采样时钟，不依赖页面计时器。
  function sample(name){
    const id=name.slice(3),rate=24000,tau=2*Math.PI;
    let seed=187661;for(let i=0;i<id.length;i++)seed=Math.imul(seed^id.charCodeAt(i),16777619);
    const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    const out=new Float32Array(rate*2.75);
    let used=0;
    function layer(t,d,v,fn,attack=.002,tail=.012){
      const at=Math.max(0,Math.round(t*rate)),len=Math.min(out.length-at,Math.round(d*rate));
      used=Math.max(used,at+len);
      const a=1/(attack*rate),b=1/(tail*rate);
      for(let i=0;i<len;i++)out[at+i]+=v*Math.min(1,i*a,(len-1-i)*b)*fn(i/rate,i/len)
    }
    function ring(t,d,h,v,end=h,decay=6,attack=.0015){
      let ph=0;
      layer(t,d,v,(s,u)=>{ph+=tau/rate*(h+(end-h)*u);return Math.sin(ph)*Math.exp(-decay*u)},attack)
    }
    // Centre frequency and bandwidth in Hz, with approximately constant loudness at different pitches.
    function brush(t,d,v,h,bw,shape=1,flutter=0){
      const r=Math.exp(-Math.PI*bw/rate),m=2*r*Math.cos(tau*h/rate),r2=r*r;
      const gain=Math.sqrt((1-r2)*((1+r2)*(1+r2)-m*m)/(1+r2));
      let p=0,q=0;
      layer(t,d,v,(s,u)=>{
        const z=(rnd()*2-1)*gain+m*p-r2*q;q=p;p=z;
        let e=shape===0?Math.exp(-6.8*u):Math.pow(Math.sin(Math.PI*u),shape);
        if(flutter)e*=.74+.19*Math.sin(tau*flutter*s)+.07*Math.sin(23.1*flutter*s);
        return z*e
      },shape?.003:.0006)
    }
    function hit(t,h,v){
      ring(t,.148,h,v,h*.69);ring(t,.077,h*2.49,v*.38,h*2.1);
      brush(t,.11,v*.92,322,367,0);brush(t,.043,v*.59,1460,1140,0)
    }
    function metal(t,h,v,d=.24){
      ring(t,d,h,v);ring(t,d*.64,1.635*h,v*.48);ring(t,d*.37,2.32*h,v*.23);
      brush(t,.035,v,3400,2260,0)
    }
    function click(t,v,h=1200){
      brush(t,.039,v,h,800,0);ring(t,.037,h*.49,v*.93,h*.425);ring(t,.023,h*1.824,v*.54);
      brush(t,.021,v*.8,3850,1980,0)
    }
    function rub(t,d,v,f=1400){
      brush(t,d,v,f,1060,1.7,32);brush(t,d,v*.71,f*.43,460,1.32,14);
      brush(t+d*.08,d*.87,v*.49,4350,1900,1.03,73)
    }
    function rustle(t,d,v){
      rub(t,d,v,2070);
      for(let j=0;j<17;j++){
        let stamp=rnd();
        brush(t+stamp*d,.02+rnd()*.036,v*(.31+rnd()*.51)*Math.sin(Math.PI*stamp),1600+2580*rnd(),1760,0)
      }
    }
    function paper(t,d,v){
      brush(t,d,v*.8,510,410,1.6,13);rustle(t,d,v*.68);
      brush(t+d*.66,d*.27,v*.68,930,975,0);brush(t+d*.82,.07,v*.5,2000,1400,0)
    }
    function drop(t,h,v){
      ring(t,.049,h,v,h*1.97,4.6);ring(t+.008,.038,h*1.71,v*.24,h*2.64);
      brush(t,.02,v*.57,1730,1370,0)
    }
    function spray(t,d,v,count){
      brush(t,d*.52,v*.44,996,845,.98,24);brush(t,d,v*.41,3450,1770,1.61,64);
      for(let j=0;j<count;j++){
        const u=rnd();
        drop(t+u*d,570+rnd()*2080,v*(.1+.32*rnd())*(1.12-u*.64))
      }
    }
    function gears(t,d,v){
      for(let j=0,at=0;at<d;j++,at+=.049+rnd()*.006){
        click(t+at,(j%2?.68:1)*v*(1-.35*at/d),j%2?1530:2160)
      }
      brush(t,d,v*.46,650,223,.84,52)
    }
    function shutter(t,v){
      click(t,.14*v,1860);hit(t+.01,264,.189*v);
      brush(t+.01,.074,.087*v,3200,1590,0);click(t+.031,.117*v,3200);
      hit(t+.098,334,.182*v);click(t+.103,.171*v,1170);metal(t+.105,2640,.042*v,.098);
      click(t+.158,.061*v,2420);brush(t+.169,.108,.035*v,600,471,1,50)
    }
    function rewind(t,v){
      brush(t,.376,.083*v,930,790,1.3,28);brush(t+.083,.293,.063*v,2900,1600,1,59);
      ring(t,.339,365,.043*v,1290,.2,.262);click(t+.355,.124*v,1600)
    }
    function string(t,v){
      for(let j=1;j<=5;j++){
        const h=299*j*(1+j*.0017);
        ring(t,.44/Math.sqrt(j),h,.115*v/j,h*.844);
        ring(t+.077,.32/Math.sqrt(j),h*.94,.081*v/j,h*.814);
      }
      brush(t,.073,.072*v,1350,760,0)
    }
    function heart(t,v){
      ring(t,.59,1352,.086*v,1353,5,.008);ring(t,.61,1356,.046*v,1357,5.8,.01);
      ring(t,.23,3567,.028*v);ring(t+.075,.6,676,.077*v,677,4.25,.022)
    }
    switch(id){
      case 'Bus':{
        // 低速经过湿路，柴油机转速和轮胎水声随车头、后轮依次从近处掠过。
        const d=2.58;let ph=0;
        layer(0,d,.096,(s,u)=>{
          const x=2.38*(u-.433),dist=Math.sqrt(.187+x*x);
          ph+=(tau/rate)*(63.6-7*x/dist+1.4*Math.sin(8.6*s));
          return Math.sin(Math.PI*u)**1.2/dist*(.52*Math.sin(ph)+.56*Math.sin(ph*2+.43)+.33*Math.sin(ph*3)+.21*Math.sin(ph*6))
        });
        brush(.025,2.49,.066,217,206,1.8,34);
        brush(.22,1.99,.062,805,787,1.7,17);brush(.29,1.13,.049,2220,1450,1.4,25);
        spray(.734,.37,.131,17);spray(1.307,.445,.16,21);
        for(let t of [.79,1.387]){hit(t,121,.101);hit(t+.057,176,.06)}
        break
      }
      case 'Case':rub(0,.22,.065,570);hit(.12,134,.278);hit(.183,173,.145);metal(.199,899,.067,.17);click(.297,.054);break;
      case 'Coins':rub(0,.343,.079,850);for(let j=0;j<4;j++)metal(.14+j*.054+rnd()*.019,2050+rnd()*1140,.083+rnd()*.036,.221);break;
      case 'Candy':
        for(let [t,d] of [[0,.169],[.138,.227],[.418,.281],[.656,.121]]){
          rustle(t,d,.111);
          for(let j=0;j<14;j++)click(t+rnd()*d,.019+rnd()*.045,2450+1820*rnd())
        }break;
      case 'Register':for(let t of [0,.076,.164,.266,.41])paper(t,.19,.1);hit(.684,305,.145);metal(.687,1248,.097);break;
      case 'Page':paper(0,.248,.12);break;
      case 'Pages':paper(0,.33,.128);paper(.168,.233,.08);break;
      case 'Bottles':metal(.04,1396,.087,.347);metal(.107,1210,.068,.438);ring(.041,.258,388,.086);break;
      case 'Bottle':hit(.032,225,.179);metal(.032,1175,.085,.256);rub(.111,.312,.059);break;
      case 'Cloth':rub(0,.281,.079,683);rub(.137,.336,.055,987);break;
      case 'Wipe':rub(0,.196,.078,970);rub(.191,.164,.069,1170);rub(.367,.227,.043,980);break;
      case 'Comb':for(let j=0;j<2;j++){rub(j*.41,.323,.047,1851);brush(j*.41,.27,.034,849,492,1.86,85)}break;
      case 'Eaves':for(let t of [0,.429,1.04,1.18,1.75])drop(t,875+rnd()*395,.096);break;
      case 'SetDown':hit(.029,248,.19);click(.061,.116);metal(.084,1818,.039,.105);break;
      case 'Lever':click(0,.117);for(let i=0;i<8;i++)click(.041+.019*i,.073,1980-i*115);hit(.217,421,.151);click(.227,.108);break;
      case 'Ratchet':gears(0,1.281,.084);break;
      case 'Books':hit(0,129,.272);metal(.073,1080,.085,.133);for(const [t,h] of [[.172,305],[.268,201],[.386,196]]){paper(t-.093,.247,.115);hit(t,h,.214)}rub(.42,.24,.082,460);break;
      case 'Splash':hit(.028,136,.252);brush(.031,.216,.166,697,399,0);spray(.02,.306,.232,28);spray(.214,.37,.12,25);drop(.598,761,.078);break;
      case 'Shutter':shutter(0,1);break;
      case 'Replay':rewind(0,.69);shutter(.418,.88);break;
      case 'Twang':string(0,1.1);break;
      case 'Resonance':string(.086,.87);heart(.228,.94);break;
      case 'Echo':string(0,.83);heart(.118,.74);break;
      case 'Heart':heart(0,1);break;
      case 'Pulse':for(const t of [0,.202]){ring(t,.204,129,.153,74,5,.013);brush(t,.146,.068,183,133,1.9)}break;
      case 'Focus':gears(0,.188,.075);click(.189,.12);break;
      case 'Draw':rub(0,.22,.083,520);metal(.145,1638,.048,.239);break;
      case 'Rewind':rewind(0,1);break;
      case 'Shower':brush(0,1.12,.073,1830,1154,1.3,49);spray(.126,.556,.124,44);spray(.243,.765,.094,36);break;
      case 'Run':for(let j=0;j<4;j++){const t=j*.209;hit(t,141+j%2*48,.087+.031*j);rub(t+.023,.097,.068,713)}break;
      case 'Drift':brush(.02,1.94,.082,542,316,1.71,7);brush(.28,1.17,.033,2118,1313);ring(.26,1.56,691,.037,656,2,.519);break;
      case 'Wallet':rub(0,.226,.089,610);click(.199,.127,956);rustle(.187,.302,.084);brush(.209,.248,.071,1240,247,1.4,87);break;
      case 'Reveal':rub(0,.377,.122,1090);brush(.049,.217,.046,3334,918,1.6,136);click(.302,.064,1834);break;
      case 'Turn':paper(0,.329,.149);brush(.16,.087,.079,397,310);hit(.279,301,.077);break;
      case 'Stow':rub(0,.275,.091,778);brush(.135,.144,.071,1732,803,1.7,46);hit(.279,262,.093);break;
      case 'Leaves':brush(0,1.52,.061,1541,1282,1.1,14);rustle(.296,.41,.033);rustle(.779,.374,.025);break;
      case 'Shut':brush(.007,.197,.157,274,177);hit(.114,149,.219);paper(.116,.145,.102);break;
      case 'Pen':for(let i=0;i<13;i++){const t=i*.043+(i>6?.086:0);rub(t,.035+rnd()*.038,.077,1811+rnd()*1438);brush(t,.039,.061,723,450,1.45)}break;
      case 'Match':rewind(0,.65);ring(.356,.331,741,.081,598);ring(.418,.333,889,.071,787);metal(.828,1581,.095,.53);break;
      default:return null
    }
    const samples=out.slice(0,used);
    let peak=.001;
    for(let i=0;i<used;i++)peak=Math.max(peak,Math.abs(samples[i]));
    const gain=Math.min(1.45,.32/peak);
    for(let i=0;i<used;i++)samples[i]*=gain*Math.min(1,i/26,(used-1-i)/128);
    return samples
  }
  return {cue,action,sample}
})();

;
// 剧情拟音。单次声音按采样点排定，读档或离开场景时没有待触发的计时器。
const cineFoley=(()=>{
 const rate=24000,tau=2*Math.PI,voices=new Set();
 const seconds={bow:.48,heart:1.24,bell:2.08,observe:.157,glassDish:1.18,tape:2,tick:2,morning:6,typing:.51,applause:1.26,breeze:8};
 const beds=new Set(['tape','morning','breeze']);

 function build(ctx,key){
   const buffer=ctx.createBuffer(1,Math.round(rate*seconds[key]),rate);
   const pcm=buffer.getChannelData(0);
   let seed=720196;
   const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
   // 指定片段内的阻尼振动。振幅在两端回到零，防止手机扬声器爆音。
   function layer(at,len,fn){
     const a=Math.round(at*rate),N=Math.min(pcm.length-a,Math.round(len*rate));
     for(let j=0;j<N;j++)pcm[a+j]+=fn(j/rate,j/N)*Math.min(1,j/10,(N-j-1)/112)
   }
   function mode(at,len,f,end,level,damp=5,attack=.001){
     let phase=0;
     layer(at,len,(t,u)=>{
       phase+=tau/rate*(f+(end-f)*u);
       return Math.sin(phase)*Math.exp(-damp*u)*Math.min(1,t/attack)*level
     })
   }
   function noise(at,len,lo,hi,v,damp=5,rise=.001){
     let p=0,q=0;
     const a=1-Math.exp(-tau*hi/rate),b=1-Math.exp(-tau*lo/rate);
     layer(at,len,(t,u)=>{
       const x=random()*2-1;p+=a*(x-p);q+=b*(x-q);
       return (p-q)*Math.exp(-damp*u)*Math.min(1,t/rise)*v
     })
   }
   function contact(at,f,v){
     noise(at,.034,640,5600,.9*v);
     mode(at,.046,f,f*.7,v);
     mode(at+.003,.025,f*2.3,f*2,v*.35)
   }
   switch(key){
   case 'bow':
     // 松弦后的短促张力衰减、金属余振和擦过耳边的气声。
     noise(0,.086,1600,7100,.17,6);
     noise(.012,.255,380,2600,.136,4,.028);
     for(const [f,v,d] of [[363,.134,.248],[731,.064,.213],[1113,.042,.168],[1862,.03,.134]]){
       let phase=0;
       layer(.002,d,(t,u)=>{
         phase+=tau*f/rate*(.76+.24*Math.exp(-28*t)+.018*Math.sin(247*t)*Math.exp(-15*t));
         return v*Math.sin(phase)*Math.exp(-5*u)
       })
     }
     mode(.014,.444,2114,2106,.027,5,.007);
     mode(.018,.32,2968,2962,.013,6,.007);
     break;
   case 'heart':
     // 每次心跳包含轻重不同的两个瓣膜音，留一点中低频给手机小扬声器。
     for(const [when,gain] of [[.016,1],[.753,.83]]){
       for(const [delay,f,v] of [[0,90,.116],[.173,111,.064]]){
         const at=when+delay;
         mode(at,.22,f,f*.5,v*gain,5,.015);
         mode(at,.166,f*1.97,f*1.23,v*gain*.47,5,.014);
         noise(at,.126,57,359,.22*gain,5,.012)
       }
     }break;
   case 'bell':
     // 车铃的同一只金属碗。第二次经过时高频衰减得更快。
     for(const [at,v] of [[.03,1],[.624,.62]]){
       contact(at,674,.021*v);
       for(const [f,g,d] of [[1274,.039,1.39],[1281,.025,1.22],[2615,.028,.74],[3512,.013,.47],[4789,.007,.26]]){
         const w=v*(f>2000?v:1);
         mode(at+.008,d,f*(1-.008*at),f*.984,g*w,5.3);
         mode(at+.045,d,f*(1-.008*at),f*.984,g*w*.148,5)
       }
     }break;
   case 'observe':
     contact(.001,515,.047);
     noise(.007,.081,156,2437,.036,3,.014);
     contact(.049,780,.022);
     mode(.029,.125,1502,1490,.013,4);
     break;
   case 'glassDish':
     // 包装袋落地、面饼碎裂，再到瓷碟擦碰木柜。
     noise(.002,.18,450,5600,.155,3,.037);
     mode(.06,.125,217,108,.093);
     for(let i=0;i<15;i++){
       const at=.059+random()**2*.25;
       noise(at,.026+random()*.059,1430,8100,.07+random()*.106);
       contact(at,388+random()*970,.013+random()*.019)
     }
     noise(.308,.212,211,2147,.092,3,.045);
     contact(.457,281,.086);contact(.536,339,.042);
     for(const [f,v] of [[1208,.041],[2050,.029],[3108,.021],[4128,.009]]){
       mode(.461,.71,f,f,v,6);mode(.541,.49,f,f,v*.46,6)
     }break;
   case 'breeze':{
     // 林梢的低风声，间歇性的树叶擦响。起止端振幅相接。
     let air=0,low=0,mid=0;
     for(let i=0;i<pcm.length;i++){
       const t=tau*i/pcm.length;
       const wind=.76+.22*Math.sin(2*t)+.09*Math.sin(5*t)+.045*Math.sin(19*t);
       const x=random()*2-1;
       air+=.038*(x-air);low+=.014*(x-low);mid+=.32*(x-mid);
       pcm[i]=wind*((air-low)*.042+(mid-air)*.0065)
     }
     for(const [a,d] of [[.21,1.1],[2.34,1.47],[4.36,.62],[5.74,1.9]]){
       noise(a,d,526,2565,.017,2.5,d*.4);
       for(let j=0;j<27;j++){
         const t=a+d*(.1+.78*random());
         noise(t,.056+.135*random(),1442,3518+1912*random(),.004+.012*random(),4,.025)
       }
     }
     break
   }
   case 'tape':{
     // 两秒整周的马达嗡声，叠加柔和的磁带底噪，不循环播放按键声。
     let lp=0,bass=0;
     const cos=Math.cos;
     for(let i=0;i<pcm.length;i++){
       const t=tau*i/rate;
       const x=random()*2-1;lp+=.63*(x-lp);bass+=.053*(x-bass);
       const hiss=(lp-bass)*.011*(.93+.07*cos(3*t));
       const flutter=.093*Math.sin(t*2)+.04*Math.sin(4.5*t);
       pcm[i]=hiss+.0037*Math.sin(98*t+flutter)+.0018*Math.sin(196*t+flutter)+.0012*Math.sin(369*t+flutter)
     }
     break
   }
   case 'tick':
     for(const [at,f] of [[.055,781],[1.055,688]]){
       contact(at,f,.071);contact(at+.021,f*1.42,.031);
       mode(at,.12,f*2.15,f*2.14,.021,5);
       mode(at+.01,.17,307,291,.013,5)
     }break;
   case 'morning':
     // 机械闹铃有两只音高略异的铃碗，后半段给窗外的鸟声留空。
     for(let j=0;j<6;j++){
       for(let k=0;k<7;k++){
         const at=j+.004+k*.084+random()*.004;
         const f=k%2?1763:1547;
         contact(at,864,.028);
         mode(at,.235,f,f*.998,.038,4);
         mode(at+.002,.203,f*1.018,f*1.016,.017,4);
         mode(at+.003,.145,f*2.72,f*2.71,.009,4)
       }
     }
     for(const [at,f,v] of [[1.69,2405,.022],[1.94,2192,.021],[3.8,2580,.018],[4.08,2319,.019],[4.66,1983,.012],[5.65,2370,.014]]){
       let phase=0;
       layer(at,.197,(t,u)=>{
         phase+=tau/rate*f*(1+.35*Math.sin(Math.PI*u)+.068*Math.sin(99*t)-.1*u);
         return v*Math.sin(phase)*Math.sin(u*Math.PI)**1.5
       })
     }break;
   case 'typing':
     for(const [t,f] of [[.005,754],[.064,668],[.122,781],[.223,642],[.283,718],[.347,683],[.41,804],[.46,734]])contact(t,f,.023);
     break;
   case 'applause':{
     // 直接使用侧门开场的同一个掌声波形，远处的回声只保留较低频。
     const crowd=sampleFX('applause');
     let low=0;
     for(let j=0;j<crowd.length;j++){
       low+=.45*(crowd[j]-low);
       pcm[j]+=.48*low;pcm[j+1248]+=.085*low;pcm[j+2832]+=.043*low
     }
     break
   }
   }
   return buffer
 }

 function stop(key){
   for(const item of voices){
     if(key&&key!==item.key)continue;
     voices.delete(item);
     const {src,gain}=item,now=src.context.currentTime;
     try{
       if(!item.loop||src.context.state!=='running'){src.stop();continue}
       const current=gain.gain.value,duration=key==='breeze'?1.4:.019;
       gain.gain.cancelScheduledValues(now);
       gain.gain.setValueAtTime(current,now);
       gain.gain.linearRampToValueAtTime(0,now+duration);
       src.stop(now+duration+.001)
     }catch{try{src.stop()}catch{}}
   }
 }
 function play(key){
   if(!config.sfx||document.hidden||pageAway||!Object.prototype.hasOwnProperty.call(seconds,key))return;
   const loop=beds.has(key);
   if(loop)for(const v of voices)if(v.key===key&&playing.has(v.src))return;
   try{
     const ctx=primeAudio();if(!ctx)return;
     const name='cine:'+key;
     if(!sounds.has(name))sounds.set(name,build(ctx,key));
     const src=ctx.createBufferSource(),gain=ctx.createGain(),now=ctx.currentTime;
     src.buffer=sounds.get(name);src.loop=loop;
     if(key==='tape'||key==='breeze'){gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(1,now+(key==='breeze'?.73:.072))}
     src.connect(gain);gain.connect(ctx.destination);
     const item={key,src,gain,loop};
     src.onended=()=>{playing.delete(src);voices.delete(item);src.disconnect();gain.disconnect()};
     src.start();voices.add(item);playing.add(src)
   }catch{/* 不支持音频的浏览器仍能推进剧情。 */}
 }
 return {play,stop}
})();

;
// 第一次外勤回溯与「尚未相识」。所有镜头变化都在底图上，文字和命中区保持原位。
const firstLight=(()=>{
 let wind=null, frame=0, veil=null, memory=null;
 const tau=Math.PI*2;
 const clamp=x=>Math.min(1,Math.max(0,x));

 function layer(tag,cls){
  const a=document.createElement(tag);
  a.className=cls;a.setAttribute('aria-hidden','true');
  return a
 }
 function stopWind(){
  cancelAnimationFrame(frame);frame=0;
  if(wind){wind.remove();wind=null}
 }
 function leaveMemory(){
  if(!memory)return;
  memory.classList.remove('flRemember','flLook','flStill');
  memory=null
 }
 function reset(){
  stopWind();leaveMemory();
  if(veil){veil.remove();veil=null}
 }

 // 复用场景已经画好的像素。圆环外侧保持清晰，环内的微小偏移向长椅收束。
 function refract(g,w,h,world,t){
  if(t>1.72||world.width<2||world.height<2)return;
  const f=clamp(t/1.72), cx=.446*w,cy=.499*h;
  const end=Math.hypot(w*.57,h*.53);
  const r=end*(1-f)*(1-.36*f);
  const k=1-.034*Math.sin(Math.PI*f);
  const r0=Math.max(0,r-h*.16),r1=Math.max(r0+1,r+h*.14);
  const mask=g.createRadialGradient(cx,cy,r0,cx,cy,r1);
  mask.addColorStop(0,'rgba(0,0,0,0)');
  mask.addColorStop(.4,'rgba(0,0,0,.71)');
  mask.addColorStop(.55,'rgba(0,0,0,.98)');
  mask.addColorStop(.84,'rgba(0,0,0,.22)');
  mask.addColorStop(1,'rgba(0,0,0,0)');
  g.drawImage(world,cx*(1-k),cy*(1-k),w*k,h*k);
  g.globalCompositeOperation='destination-in';
  g.fillStyle=mask;g.fillRect(0,0,w,h);
  g.globalCompositeOperation='source-over';
  const light=g.createRadialGradient(cx,cy,r0,cx,cy,r1);
  light.addColorStop(0,'rgba(255,247,203,0)');
  light.addColorStop(.44,'rgba(255,247,203,.18)');
  light.addColorStop(.51,'rgba(255,254,224,.36)');
  light.addColorStop(.57,'rgba(255,247,203,.06)');
  light.addColorStop(1,'rgba(255,247,203,0)');
  g.globalAlpha=Math.min(1,(1-f)*5);g.fillStyle=light;g.fillRect(0,0,w,h);g.globalAlpha=1
 }

 // 与黄昏同样的榕树叶弧线，逆着风向由地面翻回树冠，近叶转得更快。
 function leaves(g,w,h,t){
  const pulse=1-Math.exp(-t*1.4);
  g.save();
  for(let i=0;i<11;i++){
   const depth=(i*83%13)/13;
   const s=(t*(.071+depth*.085)+pulse*.18+i*.61803)%1;
   const a=i*5.42+9*s+t*.46;
   const x=w*((.056+i*.385)%1)+h*(.058*Math.sin(a)+.046*Math.cos(a*.62)-.077*s);
   const y=h*(.89-s*.96+.014*Math.sin(a*2));
   const q=(.014+.022*depth)*h;
   const tilt=Math.cos(a+.82*s);
   g.save();g.translate(x,y);g.rotate(-.63+.96*Math.sin(a*.79));
   g.scale(q,q*(.18+.82*Math.abs(tilt)));
   g.globalAlpha=clamp(s*9)*clamp((1-s)*7)*(.62+depth*.36);
   g.fillStyle=tilt<0?'#c28c3c':i%3?'#eeb957':'#c4c369';
   g.beginPath();g.moveTo(-.64,.19);g.quadraticCurveTo(-.35,-.44,.62,-.24);g.quadraticCurveTo(.16,.38,-.64,.19);g.fill();
   g.beginPath();g.moveTo(-.75,.23);g.quadraticCurveTo(-.12,.04,.46,-.18);
   g.lineWidth=.058;g.strokeStyle='#fff3bd';g.stroke();g.restore()
  }
  g.fillStyle='#fff3ad';
  for(let i=0;i<41;i++){
   const s=(i*.433+t*(.053+.009*(i%5))+pulse*.164)%1;
   const x=w*((i*.618+.045*Math.sin(i+7*s)+1)%1),y=(.84-.88*s)*h;
   const r=h*(.0017+.0011*(i%4));
   g.globalAlpha=clamp(s*6)*clamp((1-s)*5)*(.45+.33*Math.cos(i*1.2+t*1.76));
   g.beginPath();g.arc(x,y,r,0,tau);g.fill();
   if(i%4===1){g.globalAlpha*=.16;g.beginPath();g.arc(x,y,r*3,0,tau);g.fill()}
  }
  g.restore()
 }
 function startWind(release){
  if(wind||!config.motion)return;
  const world=el('world'),front=el('front');
  if(!world||!front)return;
  const sheet=wind=layer('canvas','flWind');
  const g=sheet.getContext('2d');
  if(!g){stopWind();return}
  front.before(sheet);
  let elapsed=release?0:2,prev=0;
  function paint(now){
   if(wind!==sheet)return;
   if(!sheet.isConnected||!config.motion){stopWind();return}
   frame=requestAnimationFrame(paint);
   if(document.hidden||!popup.hidden){prev=0;return}
   const dt=prev?now-prev:0;
   if(prev&&dt<(elapsed<1.72?27:41))return;
   prev=now;elapsed+=Math.min(100,dt)*.001;
   const f=Math.min(1,1056/world.width,660/world.height);
   const w=Math.max(1,Math.round(f*world.width)),h=Math.max(1,Math.round(f*world.height));
   if(sheet.width!==w||sheet.height!==h){sheet.width=w;sheet.height=h}
   else g.clearRect(0,0,w,h);
   if(release)refract(g,w,h,world,elapsed);
   leaves(g,w,h,elapsed)
  }
  paint(performance.now())
 }
 function rewind(){
  stopWind();startWind(true);
  needImage('street','high')
 }
 function white(){
  if(!config.motion)return;
  if(veil)veil.remove();
  veil=layer('div','flWhite');page.append(veil)
 }
 function rainComesIn(){
  const whiteSheet=veil;
  if(!whiteSheet)return;
  if(!config.motion){whiteSheet.remove();veil=null;return}
  whiteSheet.classList.add('flRain');
  whiteSheet.addEventListener('animationend',ev=>{
   if(ev.animationName==='flRainIn'&&veil===whiteSheet){whiteSheet.remove();veil=null}
  },{once:true})
 }

 // 与前三次同一个检测框。仅让最后一次结果慢半拍，边沿留一点细金粉。
 function stardust(live){
  const card=el('front')?.querySelector('.sixPanel');
  if(!card)return;
  card.classList.add('flFound');
  if(!live||!config.motion)return;
  card.parentElement.classList.add('flLate');
  const glints=layer('div','flGlints');
  for(let j=0;j<26;j++){
   const dot=document.createElement('i'),edge=j%4;
   const along=((j*38.1966+7)%100).toFixed(2);
   const distance=(.28+((j*29)%17)*.072).toFixed(2)+'em';
   dot.style[edge<2?'top':'left']=along+'%';
   dot.style[['left','right','top','bottom'][edge]]='-'+distance;
   dot.style.animationDelay=(.47+((j*41)%28)*.05).toFixed(2)+'s';
   glints.append(dot)
  }
  card.append(glints)
 }
 function enter(n,prevRow,live){
  const r=n.r;
  if(r>=1204&&r<=1214)startWind(false);
  else if(wind)stopWind();
  if(veil){
   if(r===1222&&live&&prevRow===1214)rainComesIn();
   else{veil.remove();veil=null}
  }
  if(r>=1943&&r<=1962){
   const world=el('world');
   if(!memory||memory!==world){
    leaveMemory();memory=world;
    if(world)world.classList.add('flRemember')
   }
   if(world){
    world.classList.toggle('flStill',!live);
    world.classList.toggle('flLook',r>=1948)
   }
   if(r===1962)stardust(live)
  }else if(memory)leaveMemory()
 }
 return {rewind,white,enter,reset}
})();

;
// 第 41 节与第 45 节。画面始终跟随当前剧本行，回看和跨节读档也能直接复原光线。
const evening=(()=>{
 const limit=n=>Math.max(0,Math.min(1,n));
 const ease=n=>{n=limit(n);return n*n*(3-2*n)};
 const canvas=()=>document.createElement('canvas');
 const tint=(g,stops)=>{for(const [f,c] of stops)g.addColorStop(f,c);return g};
 const fade=(ctx,x,y,w,h,stops)=>{
   ctx.save();ctx.translate(x,y);ctx.scale(w,h);
   ctx.fillStyle=tint(ctx.createRadialGradient(0,0,0,0,0,1),stops);
   ctx.fillRect(-1,-1,2,2);ctx.restore()
 };
 const warmth='255,200,110';
 const gold=a=>'rgba('+warmth+','+a+')';
 const path=(ctx,d,fill)=>{ctx.fillStyle=fill;ctx.fill(new Path2D(d))};
 let popupWatch,host,layer,glow,still,shadeMask,lit,cast,pulse,place='',row=0;
 let lastPaint=0,stamp='',began=0,time=0,lastTick=0,slowed=0,further=0,litAt=0;
 let w=0,h=0,wide=1,baseX=0,baseY=0,visibleSince=null,duration=0,oldTalk=null;
 const assetsForTwo=['leiShirt','leiEyes','zhang9527','zhangEyes'];
 const mote=Array.from({length:66},(_,i)=>{
  const q=n=>Math.sin(n*12.9898+78.233)*43758.5453-Math.floor(Math.sin(n*12.9898+78.233)*43758.5453);
  return {x:q(i+8)*820,y:q(i+130)*462,a:q(i+341),f:q(i+255),size:.42+q(i+569)*1.26}
 });
 // 只统计松弦画面的前台停留。重看不显示数字，也不影响任何分支。
 function count(stop){
  const now=performance.now();
  if(visibleSince!==null){duration+=Math.max(0,now-visibleSince);visibleSince=null}
  if(stop){
   if(duration>0)try{localStorage.setItem(saveID+'.duskMs',String(Math.round(duration)))}catch{}
  }else if(row===4501&&!document.hidden&&popup.hidden)visibleSince=now
 }
 const hidden=()=>count(true);
 const back=()=>{if(row===4501)count(false);lastTick=0};
 function finish(){
  popupWatch?.disconnect();popupWatch=null;count(true);duration=0;
  window.removeEventListener('pagehide',hidden);
  window.removeEventListener('pageshow',back);
  document.removeEventListener('visibilitychange',changeVisibility);
  if(cast){cast.remove();cast=null}
  host?.querySelector('.duskVeil')?.remove();
  page.classList.remove('waitSun');
  const bar=page.querySelector('nav');if(bar)bar.inert=false
 }
 const changeVisibility=()=>document.hidden?hidden():back();
 function reset(){
  if(row===4501)finish();
  if(host)host.classList.remove('keepNight','lightAnswer');
  page.classList.remove('isAvenue','waitSun');
  layer?.remove();pulse?.remove();
  host=layer=glow=still=shadeMask=lit=cast=pulse=oldTalk=null;
  place=stamp='';lastPaint=lastTick=time=slowed=further=litAt=row=0
 }
 function setup(area,kind){
  reset();place=kind;host=area;
  layer=document.createElement('div');layer.className='eveningLight';layer.setAttribute('aria-hidden','true');
  if(kind==='lamp'){still=canvas();lit=canvas();shadeMask=canvas();layer.append(still)}
  glow=canvas();layer.append(glow);
  host.insertBefore(layer,el('sunLeaf')||el('front'));
  page.classList.toggle('isAvenue',kind==='avenue')
 }
 function wave(brief){
  pulse?.remove();if(!config.motion||!host)return;
  const p=pulse=document.createElement('div');
  p.setAttribute('aria-hidden','true');
  p.className='eveningPulse'+(brief?' brief':'');
  p.innerHTML='<i></i><i></i><i></i>';
  p.addEventListener('animationend',e=>{if(e.target===p.lastChild||e.target===p)p.remove()});
  host.append(p)
 }
 function waitForRelease(){
  count(false);
  if(window.MutationObserver){
   popupWatch=new MutationObserver(()=>count(!popup.hidden));
   popupWatch.observe(popup,{attributes:true,attributeFilter:['hidden']})
  }
  document.addEventListener('visibilitychange',changeVisibility);
  window.addEventListener('pagehide',hidden);
  window.addEventListener('pageshow',back);
  page.classList.add('waitSun');
  const bar=page.querySelector('nav');if(bar)bar.inert=true;
  if(oldTalk&&config.motion){
   const ghost=document.createElement('div');
   ghost.className='duskVeil';ghost.setAttribute('aria-hidden','true');
   const text=oldTalk.querySelector('#speech')?.textContent;
   if(text){
    const box=document.createElement('div');box.className='talk';
    const line=document.createElement('div');line.textContent=text;box.append(line);
    ghost.append(box);host.append(ghost);
    ghost.addEventListener('animationend',()=>ghost.remove(),{once:true})
   }
  }
  oldTalk=null;
  const pair=cast=document.createElement('div');
  pair.className='duskCast';pair.setAttribute('aria-hidden','true');
  for(const who of ['leiShirt','zhang9527']){
    const slot=document.createElement('div');slot.className='duoRole';
    for(const name of [who,eyeLayer(who)]){
     const sprite=new Image();sprite.alt='';sprite.src=sprites[name]?.src||assets[name];slot.append(sprite)
    }
    slot.due=performance.now()+(who==='leiShirt'?1740:2890);
    pair.append(slot)
  }
  host.insertBefore(pair,el('front'))
 }
 function measure(){
  const pic=sprites[place],world=el('world');
  if(!pic?.naturalWidth||!world?.width||!world?.height)return false;
  const hash=[world.width,world.height,place,pic.naturalWidth].join('.');
  if(hash===stamp)return true;
  const max=place==='lamp'?1520:980;
  const scale=Math.min(1,max/world.width,980/world.height);
  w=Math.round(world.width*scale);h=Math.round(world.height*scale);stamp=hash;
  for(const c of [glow,still,lit,shadeMask])if(c){c.width=w;c.height=h}
  wide=Math.max(w/860,h/484);
  baseX=(w-860*wide)/2;baseY=(h-484*wide)/2;
  if(place==='lamp')lightPlate(pic);
  lastPaint=0;
  return true
 }
 // 两张光照底片共享同一幅夜路，取景稍向下，让对话框上方也能看见近处路面。
 function lightPlate(pic){
   // 图底的透视线与手扶栏按新照片校准。窄屏和超宽屏以台阶正中、树下路灯为锚点。
   const k=Math.max(w/768,h/432),x=(w-k*768)*.48,y=(h-k*432)*.48;
   const dark=still.getContext('2d'),warm=lit.getContext('2d');
   dark.save();dark.setTransform(k,0,0,k,x,y);dark.imageSmoothingQuality='high';
   dark.drawImage(pic,0,0,768,432);
   dark.globalCompositeOperation='multiply';
   dark.fillStyle=tint(dark.createLinearGradient(0,0,0,432),
     [[0,'#c0bdda'],[.22,'#ddd4ed'],[.41,'#d4cbe9'],[.52,'#ae98bd'],[.6,'#6b6187'],[.86,'#483d62'],[1,'#46395d']]);
   dark.fillRect(0,0,768,432);
   dark.globalCompositeOperation='screen';
   fade(dark,354,72,80,86,[[0,gold(.33)],[.23,gold(.14)],[1,gold(0)]]);
   fade(dark,370,132,82,92,[[0,gold(.22)],[1,gold(0)]]);
   dark.restore();
   warm.save();warm.drawImage(still,0,0);warm.setTransform(k,0,0,k,x,y);
   // 增亮石阶自身的漫反射，再由近至远在两侧矮墙和落叶上叠加反光。
   const bounce=shadeMask.getContext('2d');bounce.clearRect(0,0,w,h);
   bounce.save();bounce.setTransform(k,0,0,k,x,y);
   fade(bounce,333,326,480,135,[[0,'#fff'],[.44,'#ffffffc7'],[.74,'#ffffff66'],[1,'#fff0']]);
   bounce.globalCompositeOperation='source-in';bounce.drawImage(pic,0,0,768,432);bounce.restore();
   warm.globalCompositeOperation='screen';
   warm.save();warm.setTransform(1,0,0,1,0,0);warm.drawImage(shadeMask,0,0);warm.restore();
   fade(warm,372,307,364,92,[[0,gold(.47)],[.52,gold(.33)],[.81,gold(.19)],[1,gold(0)]]);
   fade(warm,330,339,234,143,[[0,'#ffc78249'],[.45,'#ffaf5429'],[1,'#ffb65900']]);
   fade(warm,370,255,211,59,[[0,gold(.28)],[.52,gold(.19)],[1,gold(0)]]);
   fade(warm,117,279,201,94,[[0,gold(.29)],[.64,gold(.14)],[1,gold(0)]]);
   fade(warm,563,265,144,85,[[0,gold(.22)],[.52,gold(.09)],[1,gold(0)]]);
   fade(warm,324,198,195,90,[[0,gold(.10)],[1,gold(0)]]);
   warm.globalCompositeOperation='multiply';warm.globalAlpha=.43;warm.drawImage(shadeMask,0,0,768,432);warm.restore()
 }
 function projectLight(p){
  const ctx=glow.getContext('2d');
  ctx.clearRect(0,0,w,h);
  if(p<=0)return;
  ctx.drawImage(lit,0,0);
  if(p>=1)return;
  const mask=shadeMask.getContext('2d');
  mask.clearRect(0,0,w,h);
  const reach=.112+1.37*(1-Math.pow(1-p,1.68));
  fade(mask,w*.46,h*1.018,w*.72*reach,h*.87*reach,[[0,'#fff'],[.71,'#fff'],[1,'#fff0']]);
  ctx.save();ctx.globalCompositeOperation='destination-in';ctx.drawImage(shadeMask,0,0);ctx.restore()
 }
 function sun(t,heat){
  const g=glow.getContext('2d');
  g.clearRect(0,0,w,h);
  g.save();g.setTransform(wide,0,0,wide,baseX,baseY);
  // 枝叶的投影只落在路面，时间的流速仅改变风、尘埃与海上波光。
  g.save();g.globalCompositeOperation='multiply';
  for(let i=0;i<7;i++){
    const y=310+i*28;
    const x=292-17*i+Math.sin(t*.84+i*.35)*10;
    g.save();g.translate(x,y);g.rotate(-.16);
    fade(g,0,0,208-i*7,7+i,[[0,'#350e372b'],[1,'#43173400']]);g.restore()
  }
  g.restore();
  g.globalCompositeOperation='screen';
  fade(g,443,224,267,243,[[0,gold(.08+heat*.34)],[.4,gold(.05+heat*.21)],[.8,gold(heat*.09)],[1,gold(0)]]);
  fade(g,443,217,70,64,[[0,'rgba(255,250,198,'+heat*.53+')'],[1,gold(0)]]);
  g.save();g.globalAlpha=heat*.55;
  fade(g,265,363,262,146,[[0,gold(.51)],[1,gold(0)]]);
  for(let i=0;i<5;i++){
   g.save();g.translate(442,226);g.rotate(2.22+i*.135+Math.sin(t*.58+i)*.016);
   const d=180+i*42;
   path(g,'M-3 -3L'+d+' -17V17L-3 3Z',tint(g.createLinearGradient(0,0,d,0),[[0,gold(.12)],[.48,gold(.28)],[1,gold(0)]]));
   g.restore()
  }
  g.restore();
  for(let i=0;i<27;i++){
    const x=428+Math.sin(i*45.62)*43+Math.sin(i+t*2.7)*1.2;
    const y=252+i%16*1.22;
    const light=Math.pow(.5+.5*Math.sin(3.1*t+i*2.1),4);
    g.fillStyle='rgba(255,242,179,'+(.58*light+.13*heat)+')';
    g.fillRect(x,y,2+light*7,.85)
  }
  for(const m of mote){
    const a=m.a*.54+.25;
    const x=m.x+Math.sin(m.f*6+t*.63)*16;
    const y=((m.y+460-t*(9+m.a*14))%460+460)%460;
    const alpha=(.5+.5*Math.sin(t*1.8+m.x*13))*(.53+.36*heat);
    g.fillStyle='rgba(255,246,201,'+(a*alpha)+')';
    g.fillRect(x,y,m.size,m.size);
    if(m.a>.75)fade(g,x,y,4,4,[[0,gold(alpha*.45)],[1,gold(0)]])
  }
  g.restore()
 }
 function enter(n,prevRow,live){
  const r=n.r,kind=r>=4413&&r<4539?'avenue':r>=4868&&r<=4905?'lamp':'';
  if(!kind){if(place)reset();return}
  const area=page.querySelector('.scene');
  if(kind!==place||area!==host||!layer?.isConnected||!live)setup(area,kind);
  if(row===4501&&r!==4501)finish();
  row=r;began=performance.now();
  if(kind==='avenue'){
    if(r===4455&&prevRow===4450&&live){slowed=began;if(!pulse?.isConnected)wave(false)}
    else if(r>=4455&&!slowed)slowed=began-8000;
    if(r>=4473&&!further)further=live&&prevRow===4471?began:began-8000;
    if(r>=4484&&r<=4501)for(const key of assetsForTwo)needImage(key,'low');
    if(r===4498)oldTalk=host.querySelector('.talk');
    if(r===4501)waitForRelease()
  }else{
    if(r===4888&&prevRow===4886&&live){litAt=began;host.classList.add('lightAnswer')}
    else if(r>=4888&&!litAt)litAt=began-8000;
    if(r===4905)host.classList.add('keepNight');
    if(r===4905&&live&&stamp)return
  }
  lastPaint=0;tick(began)
 }
 function tick(t){
  if(!place||!host?.isConnected)return;
  if(cast){
   if(popup.hidden!==(visibleSince!==null))count(!popup.hidden);
   for(const slot of cast.children){
    if(!config.motion){slot.classList.remove('shut');continue}
    if(t>=slot.due){
     const blink=slot.classList.toggle('shut');
     slot.due=t+(blink?145:2880+Math.random()*2210)
    }
   }
  }
  if(lastPaint&&t-lastPaint<32)return;
  if(!measure())return;
  const move=config.motion;
  if(place==='lamp'){
   if(lastPaint&&(!move||!litAt||lastPaint>=litAt+890))return;
   projectLight(!litAt?0:move?limit((t-litAt)/890):1)
  }else{
   if(!move&&lastPaint)return;
   const rate=slowed?(1-.88*ease((t-slowed)/2560))*(further?1-.88*ease((t-further)/1790):1):1;
   if(move&&lastPaint&&slowed&&t-slowed>3400&&t-lastPaint<84)return;
   if(lastTick)time+=Math.max(0,Math.min(200,t-lastTick))*.001*rate;
   lastTick=t;
   sun(time,!slowed?0:move?ease((t-slowed)/2840):1)
  }
  lastPaint=t
 }
 return {enter,tick,reset,timePulse(){if(place==='avenue'&&row===4450)wave(false)},finalPulse(){if(place==='lamp'&&row===4900)wave(true)}}
})();

;
// 只处理现有三条录音。HTMLAudio 和 Web Audio 解码回退走同一条音量曲线。
const scoreMix=(()=>{
 let bus=null,media=null,out=1,to=1,glide=null,quiet=false;
 let rev=null,sourceFile=null,revSerial=0,position=0;
 function connect(){
  if(!ac||ac.state==='closed')return null;
  if(!bus||bus.context!==ac){
   bus=ac.createGain();bus.gain.value=out;bus.connect(ac.destination);
   if(!media&&ac.createMediaElementSource&&(location.protocol!=='file:'||tapeBlob)){
    try{media=ac.createMediaElementSource(theme);media.connect(bus);theme.volume=1}catch{}
   }
  }
  return bus
 }
 function apply(value){
  out=value;
  if(!media){try{theme.volume=out}catch{}}
  if(bus)bus.gain.value=out
 }
 function gate(value){
  if(value===quiet)return;
  quiet=value;
  if(quiet){pauseTheme();showRetry(false)}else syncTheme()
 }
 function fade(value,ms=0,reset=false){
  if(!reset&&value===to&&(glide||out===to)&&quiet===(value===0&&!glide))return;
  to=value;
  if(!ms||out===value){glide=null;apply(value);gate(!value);return}
  glide={start:performance.now(),ms,from:out};
  if(value>0)gate(false)
 }
 function tick(t){
  if(!glide)return;
  let x=Math.max(0,Math.min(1,(t-glide.start)/glide.ms));
  apply(glide.from+(to-glide.from)*x*x*(3-2*x));
  if(x>=1){glide=null;apply(to);gate(to===0)}
 }
 function currentTime(){
  return musicMode==='buffer'?(songOffset+(songSource?songSource.context.currentTime-startedAt:0))%(songBuffer?.duration||1e4):theme.currentTime||0
 }
 function seek(sec){
  songOffset=sec;
  try{theme.currentTime=sec}catch{}
 }
 // 录音已经以 160 kb/s CBR 保存。仅解码播放点附近的几秒，缩小手机瞬时内存。
 function primeReverse(){
  if(sourceFile||!config.music)return;
  const rec=prepareTape('theme');
  if(rec.blob)sourceFile=Promise.resolve(rec.blob);
  else if(/^https?:$/.test(location.protocol)){
   sourceFile=fetch(rec.url,{cache:'force-cache'}).then(r=>r.ok?r.blob():null).catch(()=>null)
  }
 }
 function cutReverse(){
  ++revSerial;
  if(rev){try{rev.stop()}catch{}rev=null}
 }
 async function rewind(){
  const at=currentTime(),wasPlaying=musicWanted();
  cutReverse();primeReverse();
  const token=revSerial;
  fade(0);
  if(!wasPlaying)return;
  try{
   const ctx=primeAudio();if(!ctx)return;
   let data=musicMode==='buffer'?songBuffer:null,endTime=at;
   if(!data){
    let src=await sourceFile;if(!src)return;
    const atTime=at>=2.2?at:2.2,begin=Math.max(0,atTime-3.35);
    const chunk=src.slice(566+Math.floor(begin*20000),566+Math.ceil((atTime+.2)*20000));
    const bytes=await bytesForDecode(chunk);
    data=await new Promise((ok,bad)=>{const d=ctx.decodeAudioData(bytes,ok,bad);if(d?.then)d.then(ok,bad)});
    endTime=Math.min(data.duration,atTime-begin)
   }
   if(token!==revSerial||document.hidden||!config.music||!active)return;
   const hz=data.sampleRate,count=Math.min(2*hz,data.length),end=Math.min(data.length-1,Math.floor(endTime*hz));
   const backward=ctx.createBuffer(data.numberOfChannels,count,hz);
   for(let c=0;c<data.numberOfChannels;c++){
    const a=data.getChannelData(c),b=backward.getChannelData(c);
    for(let i=0;i<count;i++)b[i]=a[(end-i+data.length)%data.length]
   }
   let node=ctx.createBufferSource(),amp=ctx.createGain(),t=ctx.currentTime+.1;
   node.buffer=backward;node.connect(amp);amp.connect(ctx.destination);
   amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(.8,t+.18);
   amp.gain.setValueAtTime(.8,t+1.33);amp.gain.linearRampToValueAtTime(0,t+2);
   rev=node;node.onended=()=>{if(rev===node)rev=null;node.disconnect();amp.disconnect()};node.start(t)
  }catch{/* 无法局部解码时，弓弦与雨声仍然能独立播放。 */}
 }
 function enter(n,old,live){
  const r=n.r;
  if(r>=1129&&r<1202)primeReverse();
  if(r>=1222||r<1202||!live){cutReverse();if(r>=1222||r<1129)sourceFile=null}
  if(!live)position=0;
  if(r===4522&&live&&score==='last')position=currentTime();
  const track=n.score||'theme',change=track!==score;
  let level=1,ms=0;
  if(r>=1204&&r<=1214||r>=3004&&r<3048||r>=4522&&r<4586)level=0;
  else if(r>=1943&&r<=1962){level=0;ms=880}
  else if(r===2994||r===3842){level=.64;ms=220}
  else if(r>=3844&&r<=3848){level=.29;ms=450}
  else if(r>=3343&&r<3368){level=.14;ms=680}
  else if(r>=3390&&r<3419){level=0;ms=1650}
  else if(r>=4868&&r<=4900){level=.2;ms=1600}
  else if(r===4905)level=1;
  else if(r===3850)ms=70;
  else if(r===3419)ms=1600;
  else if(r===1222||r===1970||r===3368||r===2996)ms=960;
  else ms=540;
  if(change){
   fade(0);setScore(track);
   if(r===4739&&live&&position>0)seek(position)
  }
  if(live&&old===1214&&r===1222){seek(0);fade(0);return}
  if(live&&old===1202&&r===1204)seek(0);
  if(n.type==='finale'){fade(1,0,true);return}
  if(change&&live&&level)ms=r===3048?450:r===4455?1400:720;
  fade(level,live?ms:0,!live);
  if(!live&&r===1962)fade(1)
 }
 function home(){
  cutReverse();sourceFile=null;position=0;
  if(score!=='theme'){fade(0);setScore()}
  fade(1,0,true)
 }
 return {connect,enter,tick,fade,rewind,cutReverse,home,allowed:()=>!quiet,level:()=>out}
})();

;
// 演出时钟只在游戏可见时走。跨行的演出保留原存档路径，不给回看添加空节点。
const cinema=(()=>{
 let step=null,held=0,observationY=0;
 const atRow=()=>current()?.r;
 const isMutedFX=n=>n.r===1222||(n.r>=1943&&n.r<=1962&&n.r!==1951)||(n.r>=4473&&n.r<=4522);
 const voice=k=>cineFoley.play(k);
 function reset(){
  step=null;held=0;
  firstLight.reset();evening.reset();cineFoley.stop();
  el('midnight')?.remove();
  desk.classList.remove('nightfall');
  el('world')?.classList.remove('nightWindow','afterNight')
 }
 function syncBeds(){
  if(!active||!popup.hidden||document.hidden||pageAway||!config.sfx){cineFoley.stop();return}
  const r=atRow();
  for(const [key,from,to] of [['breeze',4413,4471],['tape',3343,3366],['morning',3408,3417]]){
   if(r>=from&&r<=to)voice(key);else cineFoley.stop(key)
  }
 }
 function background(away){
  if(away){
   if(!held)held=performance.now();
   scoreMix.cutReverse();cineFoley.stop()
  }else{
   if(held&&step)step.since+=performance.now()-held;
   held=0;syncBeds()
  }
 }
 function wait(duration,done,part){
  lock=true;step={since:performance.now(),duration,done,part}
 }
 function depart(n,dest){
  const r=n.r,goOn=()=>go(dest);
  if(r===1202){
   const arrow=el('bow');arrow?.classList.add('fired');
   stopFX();scoreMix.rewind();firstLight.rewind();
   wait(430,goOn,ms=>{if(ms>=110&&!flags.shot){flags.shot=true;voice('bow')}});
  }else if(r===1214){
   scoreMix.cutReverse();firstLight.white();
   wait(650,goOn,ms=>{if(ms>=255&&!flags.rainIn){flags.rainIn=true;rainSound(true)}})
  }else if(r===2988||r===3840){
   voice('observe');el('front').classList.add('lookAgain');
   wait(420,()=>{el('front').classList.remove('lookAgain');goOn()})
  }else if(r===3403){
   scoreMix.fade(0,400);
   const shade=document.createElement('div');shade.id='midnight';desk.append(shade);
   desk.classList.add('nightfall');
   wait(2600,()=>{shade.remove();desk.classList.remove('nightfall');cineFoley.stop('tick');goOn()},ms=>{
    if(ms>=580&&!flags.clockStarts){flags.clockStarts=true;voice('tick')}
   })
  }else if(r===4450){
   voice('bow');evening.timePulse();scoreMix.fade(0,500);
   el('front').classList.add('lookAgain');
   wait(510,()=>{el('front').classList.remove('lookAgain');goOn()})
  }else if(r===4900){
   voice('bow');scoreMix.fade(0,365);evening.finalPulse();wait(380,goOn)
  }else{
   if(r===4580)observationY=$('.sixPanel')?.getBoundingClientRect().top||0;
   return false
  }
  return true
 }
 function enter(n,old,live){
  const r=n.r;
  page.querySelector('.glassGlint')?.remove();
  firstLight.enter(n,old,live);evening.enter(n,old,live);
  syncBeds();
  const scene=page.querySelector('.scene'),w=el('world');
  w.classList.toggle('nightWindow',r>=3390&&r<=3403);
  w.classList.toggle('afterNight',r>=3401&&r<=3403);
  if(r===3004&&!live){flags.glassGone=true;tickScene()}
  // 录音两句直接相接，存档恰在第一声时也不要求再点一次。
  if(r===3349){wait(710,()=>next());return}
  // 手册边角的小字显完再让玩家翻页，留出原来的按钮位置。
  if(r===4014&&config.motion){
   const turn=$('.noteForm .goSix');
   if(turn){turn.disabled=true;wait(1650,()=>{turn.disabled=false})}
   return
  }
  if(!live)return;
  switch(r){
   case 1948:voice('heart');break;
   case 1962:wait(770,()=>{scoreMix.fade(1,1300)},ms=>{
    if(ms>=360&&!flags.shine){flags.shine=true;fx('memPulse')}
   });break;
   case 2994:case 3842:scene.classList.add('observeSmile');wait(620);break;
   case 3002:{
    let glint=document.createElement('div');glint.className='glassGlint';
    el('sceneEffects').append(glint);wait(760);break
   }
   case 3004:
    stopFX();wait(1030,()=>{flags.glassGone=true;tickScene()});break;
   case 3009:voice('bell');break;
   case 3029:voice('glassDish');break;
   case 3353:if(old===3349)wait(1130);break;
   case 3413:if(config.speed)voice('typing');break;
   case 3415:cineFoley.stop('typing');break;
   case 3850:scene.classList.add('answerBack');wait(440);break;
   case 4522:wait(710,null,ms=>{
     if(ms>=310&&!flags.applause){flags.applause=true;voice('applause')}
   });break;
   case 4586:{
    const card=$('.sixPanel');
    if(card){
     const rotated=rotatedScreen();
     card.style.setProperty('--from-top',(rotated||!observationY?0:observationY-card.getBoundingClientRect().top)+'px');
     card.classList.add('revealRole')
    }
    wait(config.motion?1550:360);break
   }
   case 4888:wait(480);break
  }
 }
 function frame(t){
  scoreMix.tick(t);
  if(!active||pageAway||document.hidden||!popup.hidden)return;
  evening.tick(t);
  if(current()?.r===1222&&!flags.playAgain&&t-since>=320){
   flags.playAgain=true;scoreMix.fade(1,1450)
  }
  if(!step)return;
  const task=step,ms=t-task.since;
  task.part?.(ms);
  if(ms>=task.duration){
   step=null;lock=false;
   task.done?.()
  }
 }
 return {reset,syncBeds,background,enter,depart,frame,isMutedFX}
})();

;
// 同一张弓、同一套输入。坐标沿用弓图的 160 × 160 画布，箭尾始终搭在弦上。
const bowPull=(()=>{
 const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
 let drag=null;
 function view(n){
  drag=null;
  const ease=n.r===217;
  const ring='<span class="nockCue" aria-hidden="true"><i></i></span><span class="flightWake" aria-hidden="true"></span>';
  const bow=bowHTML('aim',ring).replace('L43 80',ease?'L13 80':'L43 80');
  const text='<span class="pullInfo">'+(ease?'向右推':'向左拉弓')+'，</span>'+n.label;
  return '<div class="tint"></div><div class="sight pullBoard'+(ease?' easing':'')+'">'+bow+
   confirmKey(text,ease?'next':'loose')+'</div>'
 }
 function parts(board){
  if(board._pull)return board._pull;
  return board._pull={
   board, bow:board.querySelector('.bow'), cord:board.querySelector('#cord'),
   arrow:board.querySelector('.arrow'), gold:board.querySelector('.gold'),
   ring:board.querySelector('.nockCue'),wake:board.querySelector('.flightWake'),
   ease:board.classList.contains('easing'), draw:board.classList.contains('easing')?1:0,
   angle:0,sounded:false
  }
 }
 function pose(u,draw,angle,fly=0){
  const bend=clamp(draw),dx=draw*30;
  u.draw=draw;u.angle=angle;
  u.bow.style.transform='rotate('+angle+'deg)';
  const limb=43-3.45*bend;
  u.gold.style.transform='scale('+(1+.05*bend)+','+(1-.035*bend)+')';
  u.cord.setAttribute('d','M'+limb+' '+(9+2.485*bend)+' L'+(43-dx)+' 80 L'+limb+' '+(150-2.45*bend));
  u.ring.style.left=(43-dx)*.625+'%';
  u.arrow.style.left=(30-dx+fly)*.625+'%';
  if(fly>0){
   u.wake.style.width=Math.min(105,fly*.55)+'%';
   u.wake.style.left=(fly+43)*.625+'%';
   u.wake.style.opacity=String(clamp(fly/110)*.78)
  }
 }
 function pull(u,amount,angle){
  if(!u.sounded&&!u.ease&&amount>.12){fx('draw');u.sounded=true}
  pose(u,amount,angle)
 }
 // 拖动直接释放。轻点按钮或按回车时，用短暂的蓄力补完拉弓动作。
 function release(){
  const board=el('front')?.querySelector('.pullBoard');
  if(!board||!active||lock||!popup.hidden)return;
  const u=parts(board),n=current(),start=u.draw,angle=u.angle;
  const duration=n.r===1202?430:u.ease?370:n.blocked?350:410;
  const charge=u.ease?0:(1-start)*98;
  drag=null;board.classList.remove('holding');board.classList.add('released');
  if(n.r===1202)next(); // 原演出接管倒放、弓弦音和换场时钟。
  else{
   lock=true;
   if(!u.ease){
    if(n.blocked){if(!u.sounded)fx('draw')}
    else fx('shoot')
   }
   const finish=()=>{
    if(active&&current()===n&&board.isConnected){lock=false;next()}
   };
   if(config.motion)setTimeout(finish,duration);else finish()
  }
  if(!config.motion)return;
  const t0=performance.now(),reach=160*(board.clientWidth/u.bow.offsetWidth+1);
  function frame(now){
   if(!board.isConnected||current()!==n)return;
   const ms=now-t0;
   if(u.ease){
    const progress=clamp(ms/duration);
    pose(u,start*(1-progress)**2,angle+13*progress);
    u.arrow.style.opacity=String(1-progress)
   }else if(ms<charge){
    pose(u,start+(1-start)*clamp(ms/charge),angle)
   }else if(n.blocked){
    // 心动检测时保持搭箭，不发射。
    const t=ms-charge,ring=Math.exp(-t/110)*Math.sin(t*.066);
    pose(u,1-.22*Math.abs(ring),angle+1.1*ring)
   }else{
    const t=ms-charge;
    const recoil=t<58?1-(t/58)**2:-.18*Math.sin((t-58)*.085)*Math.exp(-(t-58)/68);
    const travel=clamp((t-58)/(duration-charge-94))*reach;
    pose(u,recoil,angle,travel)
   }
   if(ms<duration)requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }
 function reset(){
  if(!drag)return;
  const {u}=drag;drag=null;
  u.board.classList.remove('holding');u.sounded=false;
  pose(u,u.ease?1:0,0)
 }
 function begin(e){
  const board=e.target.closest('.pullBoard');
  if(!board||!ready||!active||lock||!popup.hidden||!e.isPrimary||e.button!==0)return;
  const u=parts(board);
  if(drag)reset();
  if(e.target.closest('button'))return;
  syncTheme(true);e.preventDefault();
  const size=u.bow.offsetWidth;
  drag={u,x:e.clientX,y:e.clientY,size,draw:u.draw,angle:u.angle,pid:e.pointerId,rotated:rotatedScreen()};
  board.setPointerCapture(e.pointerId);
  board.classList.add('holding')
 }
 function move(e){
  if(!drag||drag.pid!==e.pointerId)return;
  const {u,x,y,rotated,draw,size,angle}=drag;
  if(!u.board.isConnected||!popup.hidden||lock||rotated!==rotatedScreen()){reset();return}
  const dx=(rotated?e.clientY-y:e.clientX-x)/size;
  const dy=(rotated?x-e.clientX:e.clientY-y)/size;
  pull(u,clamp(draw-dx/.188),u.ease?0:clamp(angle-dy*76,-18,18))
 }
 function end(e){
  if(!drag||drag.pid!==e.pointerId)return;
  move(e);if(!drag)return;
  const {u}=drag;
  if(u.ease?u.draw<.8:u.draw>.18)release();
  else reset()
 }
 desk.addEventListener('pointerdown',begin);
 desk.addEventListener('pointermove',move);
 desk.addEventListener('pointerup',end);
 for(const name of ['pointercancel','lostpointercapture'])desk.addEventListener(name,e=>{
  if(e.pointerId===drag?.pid)reset()
 });
 window.addEventListener('blur',reset);
 window.addEventListener('orientationchange',reset);
 document.addEventListener('keydown',e=>{
  if(!active||lock||!popup.hidden||e.altKey||e.ctrlKey||e.metaKey)return;
  const board=el('front')?.querySelector('.pullBoard');
  if(!board)return;
  if(e.key==='Escape'){reset();return}
  if(!['ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)||drag)return;
  e.preventDefault();
  const u=parts(board);
  if(u.ease)return;
  syncTheme(true);
  if(e.key==='ArrowLeft')pull(u,clamp(u.draw+.2),u.angle);
  else pull(u,u.draw,clamp(u.angle+(e.key==='ArrowUp'?-3:3),-18,18))
 });
 return {view,release}
})();

;
function act(key,button){
 if(!ready||lock||key==='draw')return;
 if(key!=='music')syncTheme(true);
 if((key==='loose'&&current()?.type==='cast')||(key==='next'&&current()?.r===217))return bowPull.release();
 tapFX(key);
 if(key.startsWith('speed-')){config.speed=Number(key.substring(6));store(saveID+'.settings',config);modal('settings');return}
 if(/^(older|newer)-/.test(key))return modal('log',Number(key.slice(6)),key.startsWith('newer-'));
 if(key.startsWith('jump-')){start(trail.slice(0,Number(key.slice(5))+1));return}
 if(key.startsWith('choose-')){chooseAnswer(Number(key.slice(7)));return}
 switch(key){
  case 'start':return saved?modal('confirm'):start();
  case 'load':if(saved)start(saved);return;
  case 'skipToRain':if(active&&overlay==='log'){dismiss();go(labels.memStart)}return;
  case 'new':photo='';return start();
  case 'viewPrint':case 'min':case 'exit':case 'settings':case 'log':case 'home':case 'review':case 'chapters':case 'pictures':return modal(key);
  case 'cover':return cover();
  case 'wide':return fullscreen();
  case 'dismiss':return dismiss();
  case 'music':case 'sfx':case 'motion':config[key]=!config[key];if(key==='music'){if(!config.music)scoreMix.cutReverse();syncTheme(true)}if(key==='sfx'){if(config.sfx)fx('choice');else stopFX()}store(saveID+'.settings',config);desk.classList.toggle('still',!config.motion);modal('settings');return;
  case 'auto':automatic=!automatic;button.textContent=automatic?'手动':'自动';button.classList.toggle('pressed',automatic);if(automatic)deadline=performance.now()+Math.max(1360,full.length*95);button.blur();return;
  case 'next':if(revealMessage())return;return next();
  case 'open':case 'photo':
   if(key==='photo'){
    if(!sprites.entry?.naturalWidth){lock=true;needImage('entry','high').then(pic=>{lock=false;if(pic){tickScene();act('photo',button)}else tip('照片暂时无法载入，请再试一次。')});return}
    snapshot();fx('shutter')
   }
   return next();
  case 'wing':case 'gold':
   if(flags[key])return;
   flags[key]=true;button.classList.add('done');
   let row=el(key+'Box');row.textContent=row.textContent.replace('□','♥');row.classList.add('seen');
   if(flags.gold&&flags.wing){lock=true;fx('yes');setTimeout(next,460)}return;

  case 'gem':return next();
  case 'slow':if(performance.now()-since>=3000){fx('fail');go(labels.slowfail);return}fx('slow');willFlash=true;return go(labels.slowok)
 }
}
desk.addEventListener('click',e=>{
 if(!ready||lock)return;
 if(active&&current().type==='finale'){
   if(flags.done&&e.target.closest('#creditsHome'))cover();
   return
 }
 let b=e.target.closest('[data-do]');
 if(!b)syncTheme(true);
 if(!popup.hidden){if(e.target===popup)dismiss();else if(b&&popup.contains(b))act(b.dataset.do,b);return}
 if(b){if(!b.disabled)act(b.dataset.do,b);return}
 if(active&&current().type==='chat'){if(!revealMessage()&&current().chat===2)next();return}
 if(e.target.closest('.readable'))advance()
});
document.addEventListener('keydown',e=>{
 if(e.repeat||!ready||lock)return;
 let k=e.key;
 if(!popup.hidden){
  if(k==='Escape'){e.preventDefault();dismiss()}
  if(k==='Tab'){
    let tabbable=popup.querySelectorAll('button:not(:disabled)'),a=tabbable[0],b=tabbable[tabbable.length-1];
    if((e.shiftKey&&e.target===a)||(!e.shiftKey&&e.target===b)){e.preventDefault();(e.shiftKey?b:a).focus()}
  }
  return
 }
 if(active&&current().type==='finale')return;
 if(k==='Escape'&&active){modal('settings');return}
 if(!active)return;
 if(e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&[' ','Enter'].includes(k))return;
 if(current().type==='finale')return;
 if(current().type==='gem'&&/^[123abcABC]$/.test(k)){
  const id='123abc'.indexOf(k.toLowerCase())%3+1;
  if(id===current().gem){e.preventDefault();act('gem')}
  return
 }
 if(current().opts&&/^[1234abcdABCD]$/.test(k)){
  let j='abcd'.indexOf(k.toLowerCase());if(j<0)j=Number(k)-1;
  if(current().type==='select')j=(current().skillIds||[1,2,3]).indexOf(j+1);
  let button=$('[data-do="choose-'+j+'"]');if(button&&!button.disabled)button.click();return
 }
 if(k===' '||k==='Enter'||k==='ArrowRight'){
   e.preventDefault();
   if(revealMessage())return;
   if(el('speech'))advance();
   else {let btn=el('hit-door')||(current().type==='gem'&&$('#bow .gem'))||$('#front .key.pink:not(:disabled)');if(btn&&current().kind!=='finish')btn.click()}
 }
});
// 手机切换应用时可能只派发 pagehide，也可能两种事件都派发，时间差只补一次。
function syncVisibility(){
 const paused=document.hidden||pageAway;
 resetBlink();cinema.background(paused);
 syncTheme();rainSound(active&&current()?.rain);
 if(paused){
  if(at===null)at=performance.now();
  stopFX();return
 }
 if(active&&popup.hidden&&at!==null){
  const dt=performance.now()-at;
  since+=dt;if(deadline)deadline+=dt
 }
 at=null;tickScene()
}
document.addEventListener('visibilitychange',syncVisibility);
window.addEventListener('pagehide',()=>{pageAway=true;syncVisibility()});
window.addEventListener('pageshow',()=>{pageAway=false;syncVisibility()});

function rotatedScreen(){return !!(window.matchMedia&&window.matchMedia('(orientation:portrait) and (max-width:720px), (orientation:portrait) and (any-pointer:coarse), (orientation:portrait) and (pointer:coarse)').matches)}
function updateViewport(){
 if(typeof window.getComputedStyle!=='function')return;
 const root=document.documentElement;
 const screenBox=window.visualViewport;
 const unit=screenBox&&Math.abs(screenBox.scale-1)<.01?screenBox:null;
 const width=unit?unit.width:window.innerWidth,height=unit?unit.height:window.innerHeight;
 if(!width||!height)return;
 root.style.setProperty('--shown-w',Math.floor(width)+'px');
 root.style.setProperty('--shown-h',Math.floor(height)+'px');
 if(active){
  tickScene();
  const messages=el('chatLog');
  if(messages)messages.scrollTop=messages.scrollHeight;
 }
}
if(typeof window.getComputedStyle==='function'){
 updateViewport();
 window.addEventListener('resize',updateViewport);
 window.addEventListener('orientationchange',()=>{requestAnimationFrame(updateViewport);setTimeout(updateViewport,300)});
 window.addEventListener('pageshow',updateViewport);
 if(window.visualViewport)window.visualViewport.addEventListener('resize',updateViewport);
 if(window.ResizeObserver)new ResizeObserver(()=>{if(active)tickScene()}).observe(desk);
 if(document.fonts?.ready)document.fonts.ready.then(()=>{if(active)tickScene()})
}

// 竖持时容器转 90°，触摸向右等价于列表向上滚动。
{
 let dragScroll=null;
 function clearScroll(){dragScroll=null}
 desk.addEventListener('touchstart',e=>{
  clearScroll();if(!rotatedScreen()||e.touches.length!==1)return;
  let target=e.target.closest('.records,.chatLog,.paper');
  if(!target||target.scrollHeight<=target.clientHeight+1)return;
  let t=e.touches[0];
  dragScroll={target,x:t.clientX,top:target.scrollTop,dragging:false}
 },{passive:true});
 desk.addEventListener('touchmove',e=>{
  if(!dragScroll||e.touches.length!==1||!dragScroll.target.isConnected){clearScroll();return}
  let dx=e.touches[0].clientX-dragScroll.x;
  if(!dragScroll.dragging&&Math.abs(dx)<5)return;
  dragScroll.dragging=true;
  if(e.cancelable)e.preventDefault();
  dragScroll.target.scrollTop=dragScroll.top+dx
 },{passive:false});
 for(let k of ['touchcancel','touchend'])desk.addEventListener(k,clearScroll,{passive:true});
 window.addEventListener('resize',clearScroll)
}

initTape();
desk.classList.toggle('still',!config.motion);
cover();
preload();
Promise.resolve().then(()=>{
 ready=true;
 if(excerpt){
   const index=quickStart==='wings'?S.findIndex(n=>n.extra==='many'&&n.type==='line')
     :quickStart==='photo'?labels.memPose:quickStart==='album'?labels.albumStart:labels.memWalletShow;
   if(Number.isInteger(index)&&index>=0)start([index])
 }
 requestAnimationFrame(loop)
});
