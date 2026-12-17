// dijklab.dev: de levende pixelscène van het geheime lab in de dijk.
{
const W=480,H=256,PI=Math.PI;
const cv=document.getElementById('scene'),X=cv.getContext('2d');
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const hsh=n=>{const s=Math.sin(n*12.9898)*43758.5453;return s-Math.floor(s)};
function r(x,y,w,h,c){X.fillStyle=c;X.fillRect(Math.round(x),Math.round(y),w,h)}

/* 3x5 pixelfont */
const F={A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',H:'55755',I:'72227',J:'11152',K:'55655',L:'44447',M:'57755',N:'65555',O:'25552',P:'65644',Q:'25563',R:'65655',S:'34216',T:'72222',U:'55557',V:'55552',W:'55775',X:'55255',Y:'55222',Z:'71247','0':'75557','1':'26227','2':'61247','3':'61216','4':'55711','5':'74616','6':'34757','7':'71222','8':'75757','9':'75716','!':'22202','?':'61202','.':'00002',',':'00024','-':'00700',':':'02020',"'":'22000','/':'11244','<':'12421','>':'42124','+':'02720','=':'07070','#':'77777',' ':'00000'};
function txt(s,x,y,c,k=1){s=String(s).toUpperCase();for(const ch of s){const g=F[ch];if(g)for(let i=0;i<5;i++){const b=+g[i];for(let j=0;j<3;j++)if(b&(4>>j))r(x+j*k,y+i*k,k,k,c)}x+=4*k}}
const tw=(s,k=1)=>String(s).length*4*k-k;

/* kleur */
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const L=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f),K=a=>`rgb(${a.map(Math.round)})`;
const C={nt:hx('#0b1030'),nb:hx('#1d2452'),yt:hx('#3d8fe0'),yb:hx('#bfe8ff'),eve:hx('#f2925a'),morn:hx('#f6a2a8'),gt:hx('#5a6476'),gb:hx('#a3abb8'),wn:hx('#123a6b'),wd:hx('#2b86c9'),wg:hx('#4b6577'),wh:[255,255,255]};

/* ---------- tijd en seizoen ---------- */
const tOver=null,sOver=null;let t=0,flagA=0,lang='nl';try{if(localStorage.getItem('dijklab-lang')=='en')lang='en'}catch(e){}
const EN={'HO HO, WAAR GA JIJ HEEN?':'HEY, WHERE DO YOU THINK YOU ARE GOING?','INDRINGER GESIGNALEERD!':'INTRUDER DETECTED!','BUILD MISLUKT. KOFFIE?':'BUILD FAILED. COFFEE?','BUILD GESLAAGD!':'BUILD SUCCEEDED!','> COMPILEREN':'> COMPILING','DE GEWONE, GRAAG':'THE USUAL, PLEASE','EEN OLIEBOL GRAAG':'ONE OLIEBOL, PLEASE','EEN KOFFIE GRAAG':'ONE COFFEE, PLEASE','EEN IJSJE GRAAG':'ONE ICE CREAM, PLEASE','EEN KOM SOEP GRAAG':'A BOWL OF SOUP, PLEASE','GRIJS, MAAR DROOG':'GREY, BUT DRY','HET WAAIT HIER HARD!':'WINDY OUT HERE!','HOUD JE KOFFIE VAST!':'HOLD ON TO YOUR COFFEE!','IK ZIE NIKS!':"I CAN'T SEE A THING!",'WAAR IS HET LAB?':'WHERE IS THE LAB?','JAAA!':'YESSS!','HET WERKT!':'IT WORKS!','TAART!':'CAKE!','KOFFIE':'COFFEE','IJSJES':'ICES','SOEP':'SOUP','KWAK. VERTEL ME JE BUG.':'QUACK. TELL ME YOUR BUG.','PAASEI!':'EASTER EGG!','JIHAA!':'YEEHAW!','FEEST IN DE POLDER!':'PARTY IN THE POLDER!','PARAPLU VERGETEN!':'FORGOT MY UMBRELLA!','HOLLANDS WEERTJE':'TYPICAL DUTCH WEATHER','PASJE?':'BADGE?','NIKS TE ZIEN HIER':'NOTHING TO SEE HERE','DOORLOPEN, AUB':'MOVE ALONG, PLEASE','PIZZA VOOR HET LAB!':'PIZZA FOR THE LAB!','PAKKETJE: INHOUD ???':'PARCEL: CONTENTS ???','TOET!':'HONK!','TOEEEET!':'HOOOONK!','TOK TOK TOK':'CHUG CHUG CHUG','TRING TRING!':'RING RING!','PROJECT ZEEMEEUW':'PROJECT SEAGULL','FASE 2: ???':'PHASE 2: ???','ALS DIT WERKT...':'IF THIS WORKS...','OPERATIE PANNENKOEK':'OPERATION PANCAKE','DE EEND WEET MEER':'THE DUCK KNOWS MORE','SSST!':'SHHH!','IDEE #137':'IDEA #137','V0.0.1-GEHEIM':'V0.0.1-SECRET','QUANTUM KAASSCHAAF':'QUANTUM CHEESE SLICER','WAT ALS... NEE.':'WHAT IF... NO.','DOSSIER DIJKGRAAF':'FILE: DIKE REEVE','CODENAAM: HARING':'CODENAME: HERRING','AI + MOLEN = ?':'AI + WINDMILL = ?','NOG NIET KLAAR':'NOT DONE YET','EUREKA... BIJNA':'EUREKA... ALMOST','SNEEUWBALLEN!':'SNOWBALL FIGHT!','IJSKOUD!':'FREEZING!','TOEGANG GEWEIGERD':'ACCESS DENIED','GEHEIM!':'CLASSIFIED!','U HEEFT GEEN PASJE':'YOU HAVE NO BADGE','WAS DAT DE SERVER?':'WAS THAT THE SERVER?','DONDER!':'THUNDER!','WIE HEEFT MIJN KOFFIE?':'WHO TOOK MY COFFEE?','HET WERKT! MAAR WAAROM?':'IT WORKS! BUT WHY?','NOG EEN BUGJE...':'JUST ONE MORE BUG...','DEPLOY OP VRIJDAG?':'DEPLOY ON FRIDAY?','HET IS ALTIJD DNS':"IT'S ALWAYS DNS",'TABS > SPATIES':'TABS > SPACES','IK RUIK SILICIUM':'I SMELL SILICON','WIE BRAK MAIN?':'WHO BROKE MAIN?','FRISSE NEUS HALEN':'GETTING SOME FRESH AIR','VIJF MINUUTJES PAUZE':'FIVE MINUTE BREAK','HOOR JE DAT ZOEMEN?':'HEAR THAT HUMMING?','NIKS GEZIEN, NIKS GEHOORD':'SAW NOTHING, HEARD NOTHING','HET LAB? WELK LAB?':'THE LAB? WHAT LAB?','IS DE EEND AL TERUG?':'IS THE DUCK BACK YET?','WERKT OP MIJN MACHINE':'WORKS ON MY MACHINE','IK HEB EEN IDEE!':'I HAVE AN IDEA!','NIET VERDER VERTELLEN':"DON'T TELL ANYONE",'WIE SCHREEF DIT? O, IK':'WHO WROTE THIS? OH, ME','HET IS GEEN BUG, HET IS EEN FEATURE':"IT'S NOT A BUG, IT'S A FEATURE",'KAN DIT IN DE CLOUD?':'CAN WE PUT IT IN THE CLOUD?','NOG EVEN DE DIJK CHECKEN':'JUST CHECKING THE DIKE','RUBBER EEND HEEFT GELIJK':'THE RUBBER DUCK IS RIGHT','ZONNEBRIL OP!':'SUNGLASSES ON!','LEKKER WEERTJE!':'LOVELY WEATHER!'};
const tx=s=>lang=='en'?(EN[s]||s):s;
const ENW={nacht:'night',ochtend:'morning',middag:'afternoon',avond:'evening',winter:'winter',lente:'spring',zomer:'summer',herfst:'autumn',zon:'sunny',bewolkt:'cloudy',regen:'rain',storm:'storm',onweer:'thunderstorm',sneeuw:'snow',mist:'fog'};
function applyLang(){document.documentElement.lang=lang;document.querySelectorAll('[data-en]').forEach(e=>{if(!e.dataset.nl)e.dataset.nl=e.textContent;e.textContent=lang=='en'?e.dataset.en:e.dataset.nl});document.getElementById('scene').setAttribute('aria-label',lang=='en'?'Pixel scene of a secret lab built into a dike, with the sea, a car park, staff walking around, a windmill and weather that follows the seasons.':'Pixelscène van een geheim lab dat in een dijk is gebouwd, met zee, een parkeerplaats, rondlopende medewerkers, een molen en weer dat met de seizoenen meebeweegt.');try{localStorage.setItem('dijklab-lang',lang)}catch(e){}}
const SEAS=['winter','winter','lente','lente','lente','zomer','zomer','zomer','herfst','herfst','herfst','winter'];
function month(){return sOver??new Date().getMonth()}
function season(){return SEAS[month()]}
function sunT(){const now=new Date(),m=month(),doy=sOver==null?Math.floor((now-new Date(now.getFullYear(),0,0))/864e5):m*30.4+15;const len=12+4.3*Math.cos((doy-172)/365*2*PI);const dst=-now.getTimezoneOffset()/60-1;const noon=12.67+(dst>0?1:0);return{rise:noon-len/2,set:noon+len/2,noon,len}}
function hour(){if(tOver!=null)return tOver;const d=new Date();return d.getHours()+d.getMinutes()/60+d.getSeconds()/3600}
function sunState(){const s=sunT(),h=hour();let e;if(h>=s.rise&&h<=s.set)e=Math.sin(PI*(h-s.rise)/s.len);else{const nl=24-s.len,dh=((h-s.set)%24+24)%24;e=-Math.sin(PI*dh/nl)}return{e,h,s,d:cl(e*2.6+.08,0,1),du:cl(1-Math.abs(e)*3.5,0,1),morn:h<s.noon}}
function dagdeel(h){return h<6?'nacht':h<12?'ochtend':h<18?'middag':h<23?'avond':'nacht'}

/* ---------- weer ---------- */
const WX={zon:{cl:.12,rain:0,snow:0,fog:0,wind:.2,storm:0},bewolkt:{cl:.75,rain:0,snow:0,fog:0,wind:.35,storm:0},regen:{cl:.9,rain:.55,snow:0,fog:.05,wind:.4,storm:0},storm:{cl:1,rain:1,snow:0,fog:0,wind:1,storm:1},onweer:{cl:1,rain:.8,snow:0,fog:0,wind:.6,storm:.9},sneeuw:{cl:.85,rain:0,snow:.75,fog:.1,wind:.25,storm:0},mist:{cl:.45,rain:0,snow:0,fog:.85,wind:.05,storm:0}};
const SW={winter:{zon:2,bewolkt:2.5,sneeuw:3,mist:1.5,regen:1},lente:{zon:3.5,bewolkt:2,regen:3,mist:.5,storm:1},zomer:{zon:5.5,bewolkt:1.5,regen:1,onweer:2},herfst:{bewolkt:2,regen:3,storm:2.5,mist:1.5,zon:1}};
let wName='zon',wT=0,rainbow=0;const cur={...WX.zon};
function nextWeather(force){const w=SW[season()];let tot=0;const ent=Object.entries(w).filter(([k])=>k!=wName||force);for(const[,v]of ent)tot+=v;let x=Math.random()*tot;for(const[k,v]of ent){x-=v;if(x<=0){setWeather(k);return}}setWeather(ent[0][0])}
function setWeather(k){if((wName=='regen'||wName=='onweer')&&k=='zon')rainbow=5400;wName=k;wT=rnd(4,8)*3600|0}
let cover=0;

/* ---------- staat ---------- */
const stars=[...Array(50)].map(()=>({x:rnd(0,W)|0,y:rnd(2,54)|0,p:rnd(0,6)}));
const clouds=[...Array(14)].map((_,i)=>({x:rnd(-30,W),y:rnd(4,40)|0,v:rnd(.02,.05),w:pick([18,24,30,36]),o:i}));
const gulls=[...Array(3)].map(()=>({x:rnd(0,W),y:rnd(24,50),v:rnd(.2,.35),p:rnd(0,6)}));
const lamps=[20,84,148,212,276,340,404,468];
const reeds=[...Array(24)].map(()=>rnd(0,W)|0);
const parts=[],bubbles=[],people=[],inside=[],dcars=[],rcars=[];
let celX=-99,celY=-99,celTaps=[],shipX=80,millA=0,millBoost=0,flash=0,bolt=null,compT=0,party=0,door=0,duckX=300,duckV=.07,skX=40,skV=.6,nextArrive=300,nextIdea=600,camDir=1;
const SPOTS=[{x:2,yb:184,a:18},{x:2,yb:196,a:18},{x:34,yb:184,a:18},{x:34,yb:196,a:50},{x:66,yb:184,a:50},{x:66,yb:196,a:50}],spotCar=[null,null,null,null,null,null];
const LOTMOVE=['up','lane','aisleUp','in','out','aisleDown','lane2','down'];
const lotBusy=o=>rcars.some(c=>c!==o&&LOTMOVE.includes(c.state));

const SHOUT=['WIE HEEFT MIJN KOFFIE?','HET WERKT! MAAR WAAROM?','NOG EEN BUGJE...','DEPLOY OP VRIJDAG?','HET IS ALTIJD DNS','TABS > SPATIES','IK RUIK SILICIUM','WIE BRAK MAIN?','FRISSE NEUS HALEN','VIJF MINUUTJES PAUZE','HOOR JE DAT ZOEMEN?','NIKS GEZIEN, NIKS GEHOORD','HET LAB? WELK LAB?','IS DE EEND AL TERUG?','WERKT OP MIJN MACHINE','IK HEB EEN IDEE!','NIET VERDER VERTELLEN','STROOPWAFEL?','WIE SCHREEF DIT? O, IK','GIT PUSH --FORCE?!','HET IS GEEN BUG, HET IS EEN FEATURE','KAN DIT IN DE CLOUD?','NOG EVEN DE DIJK CHECKEN','RUBBER EEND HEEFT GELIJK'];
const WSHOUT={zon:['ZONNEBRIL OP!','LEKKER WEERTJE!'],bewolkt:['GRIJS, MAAR DROOG'],regen:['PARAPLU VERGETEN!','HOLLANDS WEERTJE'],storm:['HET WAAIT HIER HARD!','HOUD JE KOFFIE VAST!'],onweer:['WAS DAT DE SERVER?','DONDER!'],sneeuw:['SNEEUWBALLEN!','IJSKOUD!'],mist:['IK ZIE NIKS!','WAAR IS HET LAB?']};
const IDEAS=['PROJECT ZEEMEEUW','FASE 2: ???','EXPERIMENT 42','ALS DIT WERKT...','OPERATIE PANNENKOEK','DE EEND WEET MEER','SSST!','IDEE #137','V0.0.1-GEHEIM','QUANTUM KAASSCHAAF','PROJECT ####','#### ### ####','WAT ALS... NEE.','PLAN B: PLAN A','DOSSIER DIJKGRAAF','CODENAAM: HARING','STROOPWAFEL 2.0','?!?','AI + MOLEN = ?','NOG NIET KLAAR','EUREKA... BIJNA'];
const LOOKS=()=>({shirt:pick(['#ff6b4a','#4aa3df','#5ac46b','#9b6bd6','#f2c94c','#e84a8a','#2ec4b6','#f5f5f5']),hair:pick(['#2b1d0e','#6b4423','#e8c170','#c0392b','#111111','#b8b8b8']),skin:pick(['#f1c27d','#e0ac69','#8d5524','#c68642','#ffdbac']),coat:Math.random()<.3,item:pick(['laptop','koffie','niks','niks','eend'])});

function P(x,y,vx,vy,life,c,g=0,w=1,h=w,k=''){parts.push({x,y,vx,vy,life,max:life,c,g,w,h,k})}
function say(o,text,life=160,force){if(o.look&&!force&&bubbles.filter(b=>b.o.look).length>=3)return;for(let i=bubbles.length-1;i>=0;i--)if(bubbles[i].o===o)bubbles.splice(i,1);bubbles.push({o,text,life})}

/* ---------- mensen en auto's ---------- */
function person(look,x,y,path,then,extra={}){const p={look,x,y,d:1,path:[...path],then,v:rnd(.22,.32),step:0,wait:0,...extra};people.push(p);return p}
function breakPath(){const pts=[];const n=1+(Math.random()*3|0);for(let i=0;i<n;i++){const k=Math.random();if(k<.3)pts.push([rnd(110,370),rnd(178,200)]);else if(k<.55)pts.push([413,201,'kiosk']);else if(k<.7)pts.push([439,200,'bank']);else{pts.push([240,201],[240,221],[rnd(10,470),221],[240,221],[240,201])}}return pts}
function exitLab(w){door=1;const goHome=w.car&&(Math.random()<.3||(night()&&Math.random()<.7));if(goHome){const c=w.car;const ax=SPOTS[c.spot].a+6;person(w.look,240,172,[[240,200],[ax,200],[ax,c.yb+1]],'car',{car:c})}else{const p=person(w.look,240,172,[[240,185],...breakPath(),[240,185],[240,171]],'enter',{car:w.car,brk:true});if(Math.random()<.5)p.shoutAt=rnd(100,600)|0}}
function night(){return sunState().d<.15}
function spawnArrival(){if(lotBusy()||rcars.some(c=>c.state=='arrive'))return;const free=spotCar.map((c,i)=>c?-1:i).filter(i=>i>=0);if(!free.length)return;const i=pick(free);const c={x:W+10,yb:210,d:-1,state:'arrive',spot:i,v:rnd(.4,.55),c:pick(['#e84a4a','#f2c94c','#4aa3df','#f5f5f5','#5ac46b','#ff8c42','#9b6bd6','#30343f']),ty:'auto'};spotCar[i]=c;rcars.push(c)}
function spawnThrough(){const lane=Math.random()<.5;const ty=Math.random()<.08?'bus':Math.random()<.12?'trekker':Math.random()<.18?(night()?'pizza':'busje'):'auto';rcars.push({x:lane?-20:W+20,yb:lane?217:210,d:lane?1:-1,state:'drive',v:ty=='auto'?rnd(.4,.65):ty=='bus'?.35:ty=='trekker'?.14:.45,c:pick(['#e84a4a','#f2c94c','#4aa3df','#f5f5f5','#5ac46b','#ff8c42','#9b6bd6']),ty,stop:(ty=='pizza'||ty=='busje')?240:null})}
function spawnDike(){const lane=Math.random()<.5;dcars.push({x:lane?-16:W+16,yb:lane?96:92,d:lane?1:-1,v:rnd(.3,.5),c:pick(['#e84a4a','#f2c94c','#4aa3df','#f5f5f5','#5ac46b']),ty:Math.random()<.25?'fiets':'auto'})}
for(const i of [0,3,4,5]){const c={x:SPOTS[i].x,yb:SPOTS[i].yb,d:i%2?1:-1,state:'parked',spot:i,c:pick(['#e84a4a','#f2c94c','#4aa3df','#f5f5f5','#5ac46b','#30343f']),ty:'auto'};spotCar[i]=c;rcars.push(c);inside.push({look:LOOKS(),car:c,t:rnd(200,2400)|0})}
for(let i=0;i<6;i++)inside.push({look:LOOKS(),car:null,t:rnd(100,1500)|0});
for(let i=0;i<3;i++)person(LOOKS(),rnd(120,360),rnd(180,200),[...breakPath(),[240,185],[240,171]],'enter',{brk:true});
for(let i=0;i<4;i++){spawnThrough();rcars[rcars.length-1].x=rnd(0,W)}
for(let i=0;i<3;i++){spawnDike();dcars[dcars.length-1].x=rnd(0,W)}

/* ---------- lucht en zee ---------- */
function sky(ss){
  const{d,du,morn}=ss,ov=cur.cl*.85;
  for(let i=0;i<8;i++){const f=i/7;let c=L(L(C.nt,C.yt,d),L(C.nb,C.yb,d),f);c=L(c,morn?C.morn:C.eve,du*f*.85);c=L(c,L(L([20,24,40],C.gt,d),L([40,44,60],C.gb,d),f),ov*.75);r(0,i*8,W,8,K(c))}
  const dark=1-d;
  if(dark>.3)for(const s of stars){X.globalAlpha=cl((dark-.3)*1.4*(.6+.4*Math.sin(t/30+s.p))*(1-ov),0,1);r(s.x,s.y,1,1,'#fff')}X.globalAlpha=1;
  const{h,s}=ss;let f,sun=h>=s.rise&&h<=s.set;if(sun)f=(h-s.rise)/s.len;else{const nl=24-s.len;f=(((h-s.set)%24+24)%24)/nl}
  const sx=16+f*448,sy=56-Math.sin(f*PI)*48;celX=sx;celY=sy;X.globalAlpha=1-ov*.85;
  if(sun){r(sx-3,sy-4,6,8,'#ffe066');r(sx-4,sy-3,8,6,'#ffe066');r(sx-2,sy-3,4,6,'#fff3a8');for(let k=0;k<8;k++){const a=k*PI/4+t/200;r(sx+Math.cos(a)*7,sy+Math.sin(a)*7,1,1,'#ffe066')}}
  else{r(sx-3,sy-4,6,8,'#eef0ff');r(sx-4,sy-3,8,6,'#eef0ff');r(sx-1,sy-4,5,7,K(L(C.nt,C.yt,d)));r(sx-3,sy-1,1,1,'#c9cce0')}
  X.globalAlpha=1;
  if(rainbow>0&&d>.4&&cur.rain<.1){X.globalAlpha=Math.min(1,rainbow/600)*.55*(1-cur.cl);['#ff4d4d','#ff9b2f','#ffe066','#5cff7a','#4aa3ff','#7a5cff'].forEach((c,k)=>{const R=86-k;for(let x=-R;x<=R;x++){const y=70-Math.sqrt(R*R-x*x);if(y<58)r(330+x,y,1,1,c)}});X.globalAlpha=1}
  const n=Math.round(cur.cl*14),cc=L(L([60,66,96],[255,255,255],d),L([70,74,90],[150,156,168],d),Math.min(1,cur.rain+cur.storm));
  for(const c of clouds){if(c.o>=n)continue;const x=c.x|0,y=c.y,col=K(c.o%3?cc:L(cc,[0,0,0],.08));r(x+4,y,c.w-10,3,col);r(x,y+3,c.w,4,col);r(x+c.w/2-3,y-2,7,2,col);if(cur.rain>.3)r(x+2,y+7,c.w-4,1,K(L(cc,[0,0,0],.25)))}
  if(bolt){let x=bolt.x,y=10;for(let i=0;i<9;i++){const nx=x+Math.round(rnd(-4,4));r(Math.min(x,nx),y,Math.abs(nx-x)+1,6,'#fffbe0');x=nx;y+=6}}
}
function sea(ss){
  const d=ss.d,base=L(L(C.wn,C.wd,d),C.wg,cur.cl*.6),hi=K(L(base,C.wh,.32)),bc=K(base);
  r(0,58,W,26,bc);r(0,58,W,1,K(L(base,C.wh,.18)));
  for(let y=61;y<84;y+=3){const sp=(y-54)*.012*(1+cur.wind*2),off=((t*sp*(y%2?1:-1)+y*7)%18+18)%18,len=2+(y>74)+Math.round(cur.wind*2);for(let k=-1;k<W/18+1;k++)r(k*18+off,y,len,1,hi)}
  const x=Math.round(shipX),b=Math.round(Math.sin(t/25)*.7+cur.wind*Math.sin(t/9)),y=76+b;
  r(x,y-4,40,3,'#2b2d3a');r(x+40,y-4,2,2,'#2b2d3a');r(x+1,y-1,38,1,'#b8322f');
  const cc=['#e84a4a','#4aa3df','#f2c94c','#5ac46b','#ff8c42'];for(let i=0;i<5;i++)r(x+3+i*5,y-7,4,3,cc[i]);for(let i=0;i<4;i++)r(x+5+i*5,y-10,4,3,cc[(i+2)%5]);
  r(x+29,y-11,7,7,'#f0f0f0');r(x+30,y-10,5,1,'#3a6ea5');r(x+31,y-14,3,3,'#e84a4a');
  if(cur.storm<.5)for(const g of gulls){const gx=g.x|0,gy=(g.y+Math.sin(t/30+g.p)*3)|0,fl=Math.floor(t/10+g.p)%2,gc=d>.3?'#f5f5f5':'#9aa3c0';r(gx,gy+fl,1,1,gc);r(gx+1,gy+1,1,1,gc);r(gx+2,gy+fl,1,1,gc)}
  r(0,84,W,4,'#4a4d57');for(let x=0;x<W;x+=6){r(x,84,1,2,'#33363f');r(x+3,86,1,2,'#33363f')}
  if(cur.wind>.6)for(let x=0;x<W;x+=4)if(hsh(x+Math.floor(t/5))>.55)r(x,83+Math.round(Math.sin(x*.3+t*.15)),2,1,'#e6f6ff');
}
function dikeRoad(){
  r(0,88,W,9,'#3b3d4a');r(0,88,W,1,'#8e909c');r(0,96,W,1,'#8e909c');for(let x=4;x<W;x+=14)r(x,92,7,1,'#e8e2c8');
  for(const lx of lamps){r(lx,80,1,17,'#2a2c36');r(lx-1,79,3,1,'#2a2c36')}
}
const WID={auto:13,fiets:6,trekker:12,bus:30,busje:16,pizza:8};
function veh(o){
  const yb=Math.round(o.yb),d=o.d,x=Math.round(o.x),ty=o.ty,wid=WID[ty];
  const M=(dx,dy,w,h,c)=>r(d>0?x+dx:x+wid-dx-w,yb+dy,w,h,c);
  if(ty=='auto'){M(3,-6,7,2,o.c);M(4,-5,2,1,'#bfe6ff');M(7,-5,2,1,'#bfe6ff');M(0,-4,13,3,o.c);M(0,-2,13,1,'rgba(0,0,0,.25)');M(2,-1,2,1,'#111');M(9,-1,2,1,'#111');M(12,-4,1,1,'#fff6c2');M(0,-4,1,1,'#c0392b');if(cover>.3&&o.state=='parked')M(3,-7,7,1,'#f4f8ff')}
  else if(ty=='fiets'){M(0,-2,2,2,'#222');M(4,-2,2,2,'#222');M(1,-3,4,1,o.c);M(2,-7,2,4,'#4aa3df');M(2,-9,2,2,'#f1c27d')}
  else if(ty=='trekker'){M(0,-5,4,4,'#222');M(1,-4,2,2,'#666');M(9,-3,3,3,'#222');M(3,-4,8,2,'#2e8b3a');M(3,-9,4,5,'#2e8b3a');M(4,-8,2,2,'#bfe6ff');M(10,-6,1,2,'#555')}
  else if(ty=='bus'){M(0,-9,30,8,'#f2c230');M(0,-2,30,1,'#b8901f');for(let i=0;i<6;i++)M(2+i*4,-8,3,3,'#bfe6ff');M(28,-8,2,4,'#bfe6ff');M(3,-1,3,1,'#111');M(23,-1,3,1,'#111')}
  else if(ty=='busje'){M(0,-8,11,7,'#f5f5f5');M(11,-6,5,5,'#f5f5f5');M(12,-5,3,2,'#bfe6ff');M(2,-6,7,3,'#e84a4a');M(5,-5,1,1,'#fff');M(2,-1,3,1,'#111');M(11,-1,3,1,'#111')}
  else if(ty=='pizza'){M(0,-2,2,2,'#222');M(6,-2,2,2,'#222');M(1,-4,6,2,'#e84a4a');M(0,-8,4,4,'#d9a441');M(4,-9,2,5,'#30343f');M(4,-11,2,2,'#e84a4a')}
}

/* ---------- dijk en lab ---------- */
const WIN1=[102,130,158,186,272,300,328,356],WIN2=[102,130,158,186,262,290,318,346];
const ROOM1=['chem','server','board','blinds','tesla','server','plants','board'],ROOM2=['dev','coffee','printer','dev','blinds','robot','ducks','dev'];
const lit=[...Array(16)].map(()=>Math.random()<.8);
const sheep=[{x:10,d:1},{x:40,d:-1},{x:70,d:1},{x:400,d:1},{x:440,d:-1},{x:465,d:1}].map(o=>({...o,y:118+(Math.random()*40|0),w:0}));
function slope(){
  r(0,97,W,73,'#4f9e43');for(let x=0;x<W;x+=10)r(x,97,5,73,'#56a849');r(0,97,W,1,'#6cbf5c');
  for(const s of sheep){const x=s.x|0,y=s.y;r(x,y,6,3,'#f4f4f0');r(x+1,y-1,4,1,'#f4f4f0');r(s.d>0?x+6:x-2,y,2,2,'#222');r(x+1,y+3,1,1,'#222');r(x+4,y+3,1,1,'#222')}
  if(cover>0){X.globalAlpha=cover*.85;r(0,97,W,73,'#f2f6ff');X.globalAlpha=1}
}
function roofStuff(){
  const rw=Math.round(Math.abs(Math.cos(t/60))*9)+1;r(124,100,2,12,'#7d838c');r(125-rw/2,97,rw,4,'#d0d4da');r(125-rw/2,97,rw,1,'#eef0f2');r(124,96,2,1,'#ff5c5c');
  for(const sx of [170,318]){r(sx,98,6,14,'#7d838c');r(sx-1,97,8,2,'#5d636c');r(sx+1,101,4,1,'#f2c230')}
  for(const kx of [208,248]){r(kx,106,20,6,'#5d636c');r(kx+2,104,16,3,'#9fd6ff');r(kx+5,103,10,1,'#bfe6ff')}
  for(let i=0;i<3;i++){r(276+i*11,104,9,6,'#2a4d8f');r(276+i*11,104,9,1,'#4f7bc4')}
  r(364,66,1,46,'#8e939c');for(let y=70;y<112;y+=4)r(362,y,5,1,'#8e939c');r(363,64,3,2,t%50<25?'#ff3b3b':'#5a1f1f');
  r(110,78,1,34,'#ccc');r(109,77,3,1,'#f2c230');const fw=cur.wind,fd=flagA>0?Math.round((60-Math.abs(flagA-60))/60*22):0;for(let i=0;i<12;i++){const yo=Math.round(Math.sin(t/(8-fw*4)+i*.7)*(.5+fw)*(i/11));for(let j=0;j<9;j++)r(111+i,79+fd+yo+j,1,1,flagCol(i,j))}
  if(cover>.2){X.globalAlpha=cover;r(169,97,8,1,'#fff');r(317,97,8,1,'#fff');r(208,103,20,1,'#fff');r(248,103,20,1,'#fff');X.globalAlpha=1}
}
function flagCol(i,j){if(lang=='nl')return j<3?'#ae1c28':j<6?'#f4f4f4':'#21468b';
  if(j==4||i==5||i==6)return'#c8102e';if(j==3||j==5||i==4||i==7)return'#f4f4f4';
  const a=Math.abs(j-i*.73),b=Math.abs(j-(8-i*.73));if(a<.5||b<.5)return'#c8102e';if(a<1.1||b<1.1)return'#f4f4f4';return'#012169'}
function room(kind,x,y,i){
  const ix=x+1,iy=y+1;r(x,y,22,16,'#3a3f4a');
  const bg={chem:'#1f2a3a',server:'#141821',board:'#2a2f3d',blinds:'#d8d0b8',tesla:'#120f1f',plants:'#241a33',dev:'#20283a',coffee:'#3a2a24',printer:'#1f2a3a',robot:'#1f2333',ducks:'#1b3a5a'}[kind];
  r(ix,iy,20,14,bg);
  if(kind=='chem'){r(ix,iy+11,20,1,'#6b5a45');[[3,'#6cff8a'],[9,'#ff7eb6'],[15,'#ffe066']].forEach(([fx,c],k)=>{r(ix+fx,iy+5,1,3,'#cfe8e8');r(ix+fx-1,iy+8,3,3,c);const b=Math.floor(t/(compT>0?3:8)+k*2)%5;r(ix+fx,iy+4-b,1,1,c)})}
  if(kind=='server'){for(const k of [2,8,14]){r(ix+k,iy+1,4,12,'#2b3240');for(let j=0;j<5;j++)for(const m of [1,2]){const v=hsh(i*31+k*7+j*3+m+Math.floor(t/(compT>0?2:14)));r(ix+k+m,iy+2+j*2,1,1,v>.75?'#ff9b2f':v>.3?'#5cff7a':'#1d4d2a')}}}
  if(kind=='board'){r(ix+2,iy+2,16,9,'#f4f4ec');r(ix+2,iy+11,16,1,'#999');const ph=['E=?','?+!','A>B','42','X=?','#?#','1+1'];txt(ph[(Math.floor(t/900)+i)%ph.length],ix+4,iy+4,i%2?'#3a6ea5':'#c0392b')}
  if(kind=='blinds'){for(let j=0;j<14;j+=2)r(ix,iy+j,20,1,'#b9b09a');txt('???',ix+4,iy+5,'#8a7f68')}
  if(kind=='tesla'){r(ix+9,iy+6,2,8,'#8a6b3a');for(let j=0;j<4;j++)r(ix+8,iy+7+j*2,4,1,'#c7a35c');r(ix+8,iy+3,4,3,'#b8bcc6');if(compT>0||hsh(Math.floor(t/4)+i)>.7){let sx=ix+10,sy=iy+4;for(let k=0;k<5;k++){sx+=Math.round(rnd(-2,2));sy+=Math.round(rnd(-1,2));if(sx>ix&&sx<ix+20&&sy>iy&&sy<iy+14)r(sx,sy,1,1,k%2?'#fff':'#c79bff')}}}
  if(kind=='plants'){r(ix,iy,20,1,'#ff5cf0');for(let k=0;k<4;k++){r(ix+2+k*5,iy+10,4,3,'#8a5a3c');r(ix+3+k*5,iy+5+(k%2),2,5,'#5ac46b');r(ix+2+k*5,iy+6,1,1,'#7ee08a')}}
  if(kind=='dev'){r(ix,iy+10,20,1,'#6b5a45');r(ix+9,iy+3,9,6,'#0e1622');for(let k=0;k<4;k++)r(ix+10,iy+4+k,(hsh(k+i+Math.floor(t/20))*7+1)|0,1,['#5cff7a','#7fd3ff','#ffe066','#ff7eb6'][k]);r(ix+13,iy+9,2,1,'#555');r(ix+3,iy+4,3,2,['#e0ac69','#8d5524','#ffdbac'][i%3]);r(ix+3,iy+3,3,1,'#2b1d0e');r(ix+2,iy+6,5,4,['#ff6b4a','#4aa3df','#9b6bd6'][i%3])}
  if(kind=='coffee'){r(ix+12,iy+3,6,8,'#555');r(ix+13,iy+4,4,2,'#222');r(ix+14,iy+9,2,2,'#fff');if(t%40<30)r(ix+14+(t>>4)%2,iy+7-(t>>3)%3,1,1,'#ddd');r(ix+4,iy+4,2,2,'#f1c27d');r(ix+3,iy+6,4,5,'#f5f5f5');r(ix+7,iy+7,1,1,'#fff')}
  if(kind=='printer'){r(ix+3,iy+1,14,1,'#666');r(ix+3,iy+1,1,12,'#666');r(ix+16,iy+1,1,12,'#666');r(ix+3,iy+12,14,1,'#666');const hgt=1+Math.floor(t/50)%8,nx=ix+7+Math.round(Math.sin(t/6)*3);r(ix+7,iy+12-hgt,6,hgt,'#ff8c1a');r(nx,iy+10-hgt,3,1,'#ccc');r(nx+1,iy+2,1,Math.max(1,8-hgt),'#999')}
  if(kind=='robot'){r(ix+2,iy+11,6,2,'#777');const a=Math.sin(t/40)*.8;const jx=ix+5+Math.round(Math.cos(-PI/2+a)*6),jy=iy+11+Math.round(Math.sin(-PI/2+a)*6);for(let k=0;k<6;k++)r(ix+5+(jx-ix-5)*k/6,iy+11+(jy-iy-11)*k/6,2,2,'#f2c230');for(let k=0;k<5;k++)r(jx+k,jy+Math.round(k*.3),1,1,'#f2c230');r(jx+5,jy,3,3,'#5ff7ff');txt('?',ix+15,iy+8,'#ff6b4a')}
  if(kind=='ducks'){r(ix,iy+6,20,8,'#2b86c9');r(ix,iy+6,20,1,'#7fd3ff');for(let k=0;k<3;k++){const dx=ix+2+k*6,dy=iy+4+Math.round(Math.sin(t/20+k));r(dx,dy+1,4,2,'#ffd93b');r(dx+2,dy,2,1,'#ffd93b');r(dx+4,dy+1,1,1,'#ff8c1a')}}
  for(const[a,b]of[[0,0],[21,0],[0,15],[21,15]])r(x+a,y+b,1,1,'#a3a9b1');
  r(x-1,y+16,24,1,'#c3c8cf');
}
function facade(){
  r(94,108,292,4,'#3f7d36');r(96,112,288,58,'#a3a9b1');r(96,112,288,3,'#c3c8cf');r(96,140,288,2,'#8f959d');
  for(let x=96;x<384;x+=24)r(x,115,1,25,'#979da5');
  WIN1.forEach((x,k)=>room(ROOM1[k],x,119,k));WIN2.forEach((x,k)=>room(ROOM2[k],x,146,k+8));
  r(208,117,60,18,'#1a1d26');r(208,117,60,1,'#30343f');sign();
  r(224,143,32,3,'#3a3f4a');r(226,146,28,24,'#3a3f4a');r(228,148,24,22,'#ffe2a8');r(232,150,3,8,'#c9a86a');r(244,152,4,6,'#8fd3ff');
  const o=Math.round(door*11);X.fillStyle='rgba(150,205,235,.85)';X.fillRect(228-o,148,12,22);X.fillRect(240+o,148,12,22);r(239-o,148,1,22,'#7d838c');r(240+o,148,1,22,'#7d838c');
  r(214,146,12,24,'#a3a9b1');r(254,146,7,24,'#a3a9b1');r(226,146,2,24,'#3a3f4a');r(252,146,2,24,'#3a3f4a');
  r(256,156,3,4,'#30343f');r(257,157,1,1,t%30<15?'#5cff7a':'#1d4d2a');
  r(256,143,5,3,'#dfe2e6');r(camDir>0?261:255,144,1,1,'#222');r(258,142,1,1,t%40<20?'#ff3b3b':'#5a1f1f');
  r(214,152,8,8,'#f2c230');r(215,153,6,6,'#1b1b2a');txt('!',216,154,'#f2c230');
  r(96,166,288,4,'#222');for(let x=96;x<384;x+=6)r(x,166,3,4,'#f2c230');
  r(239,109,3,3,compT>0&&t%12<6?'#ff9b2f':'#7a4a1a');
  if(month()==11)for(let x=98;x<384;x+=5)r(x,113,1,1,['#ff4d4d','#5cff7a','#ffe066','#4aa3ff'][(x/5+Math.floor(t/30))%4|0]);
  if(cover>.2){X.globalAlpha=cover;r(96,112,288,1,'#fff');r(208,116,60,1,'#fff');r(224,142,32,1,'#fff');X.globalAlpha=1}
}
function sign(){txt('DIJKLAB',211,121,compT>0&&t%20<10?'#ffffff':'#5ff7ff',2);r(262,131,2,2,t%60<30?'#ff3b3b':'#5a1f1f')}

/* ---------- grond ---------- */
function tree(x,base){const se=season();r(x+3,base-6,2,6,'#6b4a2b');
  if(se=='winter'){r(x+1,base-10,1,4,'#6b4a2b');r(x+6,base-11,1,5,'#6b4a2b');r(x+3,base-12,2,6,'#6b4a2b');if(cover>.2){r(x+1,base-11,1,1,'#fff');r(x+6,base-12,1,1,'#fff');r(x+3,base-13,2,1,'#fff')}return}
  const c={lente:['#f7a8c8','#fbd0e0'],zomer:['#3f8f3a','#4fa548'],herfst:['#d9822b','#f2b43c']}[se];r(x,base-13,8,7,c[0]);r(x+1,base-14,6,1,c[0]);r(x+2,base-12,3,2,c[1])}
function ground(){
  r(0,170,96,33,'#4a4c57');for(const x of [2,34,66]){for(const y of [175,186,197])r(x-1,y,15,1,'#d9d9d9');r(x-1,175,1,23,'#d9d9d9')}r(0,170,96,1,'#5d606b');
  r(96,170,288,33,'#b9b4aa');for(let x=96;x<384;x+=8)r(x,170,1,33,'#aaa498');for(let y=178;y<203;y+=8)r(96,y,288,1,'#aaa498');
  r(384,170,96,33,'#74bf55');
  if(cover>0){X.globalAlpha=cover*.9;r(384,170,96,33,'#f2f6ff');X.globalAlpha=cover*.5;r(96,170,288,33,'#f2f6ff');r(0,170,96,6,'#f2f6ff');X.globalAlpha=1}
  r(98,178,14,24,'#d8d0c0');r(97,176,16,2,'#c4553a');r(100,182,10,6,'#9fd6ff');r(104,185,2,2,'#e0ac69');r(104,184,2,1,'#223');r(103,187,4,1,'#223');
  r(92,193,2,10,'#ddd');const open=rcars.some(c=>c.state=='up'||c.state=='down');
  if(open){for(let i=0;i<14;i++)r(93,192-i,1,1,i%4<2?'#e33':'#fff')}else{for(let i=0;i<13;i++)r(80+i,199,1,1,i%4<2?'#e33':'#fff')}
  for(const tx of [128,346]){r(tx-2,182,12,4,'#8a8f99');tree(tx,182)}
  for(let i=0;i<4;i++)r(278+i*5,186,1,4,'#888');r(277,186,18,1,'#888');for(let i=0;i<3;i++){r(276+i*6,191,2,2,'#222');r(280+i*6,191,2,2,'#222');r(277+i*6,190,4,1,['#e84a4a','#4aa3df','#5ac46b'][i])}
  if(month()==11){for(let j=0;j<14;j++){const w=2+Math.floor(j*.8)*2;r(304-w/2,172+j,w,1,'#2e7d32')}r(303,186,2,3,'#6b4a2b');r(303,170,2,2,'#ffe066');for(let k=0;k<7;k++){const lx=299+hsh(k)*10|0,ly=175+k*1.6|0;r(lx,ly,1,1,['#ff4d4d','#ffe066','#4aa3ff'][(k+Math.floor(t/25))%3])}}
  if(cover>.45){r(170,192,8,7,'#f8faff');r(171,186,6,6,'#f8faff');r(172,183,4,3,'#f8faff');r(173,184,1,1,'#222');r(175,184,1,1,'#222');r(176,185,2,1,'#ff8c1a');r(171,189,6,1,'#e84a4a');r(172,181,4,2,'#222')}
  const kt=kiosk();
  r(398,184,30,17,'#f5f0e6');for(let i=0;i<34;i+=4)r(396+i,178,2,5,'#e84a4a');for(let i=2;i<34;i+=4)r(396+i,178,2,5,'#fff');r(402,187,22,6,'#3a2a24');r(411,188,2,2,'#e0ac69');r(410,190,4,3,'#f5f5f5');r(396,193,34,2,'#c9c3b5');
  r(398,195,30,6,'#e7e0d2');txt(tx(kt),413-tw(tx(kt))/2,196,'#3a2a24');
  r(432,196,14,2,'#8a5a3c');r(432,193,14,1,'#8a5a3c');r(433,198,1,3,'#555');r(444,198,1,3,'#555');
  mill();
}
function kiosk(){return{winter:month()==11?'OLIEBOL':'KOFFIE',lente:'KOFFIE',zomer:'IJSJES',herfst:'SOEP'}[season()]}
function mill(){
  const cx=462,base=200,top=158;
  for(let y=top;y<base;y++){const w=Math.round(8+(y-top)/(base-top)*7);r(cx-w/2,y,w,1,'#6e5a48');r(cx-w/2,y,1,1,'#5a4838')}
  r(cx-10,base-16,20,1,'#3f3226');r(cx-2,base-7,4,7,'#3b2a1e');r(cx-1,top+10,2,2,'#2a2018');r(cx-5,top-4,10,4,'#3f3a36');r(cx-3,top-6,6,2,'#3f3a36');
  if(cover>.2){X.globalAlpha=cover;r(cx-5,top-6,10,2,'#fff');X.globalAlpha=1}
  const hy=top-2;for(let s=0;s<4;s++){const a=millA+s*PI/2,ca=Math.cos(a),sa=Math.sin(a);for(let k=2;k<=24;k++){const x=cx+ca*k,y=hy+sa*k;r(x,y,1,1,'#3b2a1e');if(k>6)for(let m=1;m<=3;m++)r(x-sa*m,y+ca*m,1,1,(k+m)%3?'#efe6d2':'#cfc4ac')}}r(cx-1,hy-1,2,2,'#222');
}
function road(){
  r(0,203,W,15,'#3b3d4a');r(0,203,W,1,'#8e909c');r(0,217,W,1,'#8e909c');for(let x=4;x<W;x+=14)if(x<220||x>256)r(x,210,7,1,'#e8e2c8');
  for(let x=228;x<254;x+=4)r(x,204,2,13,'#f0f0f0');
  if(cover>0){X.globalAlpha=cover*.35;r(0,203,W,15,'#f2f6ff');X.globalAlpha=1}
  r(0,218,W,4,'#c9c3b5');for(let x=0;x<W;x+=8)r(x,218,1,4,'#b5ae9f');
}
function frozen(){return season()=='winter'&&(cover>.15||wName=='zon'||wName=='mist')}
function ditch(){
  const fr=frozen();r(0,222,W,2,'#4c7f3a');r(0,224,W,5,fr?'#cfe6f5':'#3a86c8');r(0,228,W,1,fr?'#a9cde6':'#2f6fa8');
  for(let x=0;x<W;x+=11)if(hsh(x+Math.floor(t/20))>.6)r(x,225,2,1,fr?'#fff':'#a9dcff');
  if(season()!='winter')for(const x of reeds){r(x,220,1,4,'#3e7d2e');r(x,219,1,2,'#7b4a2a')}
  if(fr){const x=Math.round(skX),d=skV>0?1:-1,M=(dx,dy,w,h,c)=>r(d>0?x+dx:x+5-dx-w,215+dy,w,h,c),ph=Math.floor(t/12)%2;M(1,0,3,2,'#e84a4a');M(1,2,3,2,'#f1c27d');M(4,4,2,1,'#e84a4a');M(1,4,3,4,'#2c3e66');M(ph*2,8,3,1,'#2c3e66');M(1,9,4,1,'#aaa')}
  else{const dx=Math.round(duckX),db=Math.round(Math.sin(t/20));r(dx,224+db,5,2,'#ffd93b');r(dx+3,222+db,3,2,'#ffd93b');r(dx+6,223+db,1,1,'#ff8c1a');r(dx+5,222+db,1,1,'#222')}
}
const pick2=(n,a)=>a[Math.floor(hsh(n*3.7)*a.length)];
function field(){
  const se=season();r(0,229,W,27,'#74bf55');
  if(se=='lente'){const cols=['#e63946','#ffd23f','#ff7eb6','#ff8c1a'];for(let i=0;i<4;i++){const y=231+i*6;r(0,y+4,W,2,'#7a5a3c');for(let x=1+(i%2);x<W;x+=3){const sw=Math.sin(t/40+x*.3+i)*(1+cur.wind)>.7?1:0;r(x,y+1,1,3,'#3f8f3a');r(x-1+sw,y,2,2,cols[i])}}}
  else if(se=='zomer'){for(let x=0;x<W;x+=2){const sw=Math.round(Math.sin(t/30+x*.2)*cur.wind*1.5);r(x+sw,230+(x*7%5),1,3,'#5aa63f');if(hsh(x)>.85)r(x,233+(x%9),1,1,pick2(x,['#fff','#ffe066','#ff7eb6','#4aa3ff']))}}
  else{for(let i=0;i<4;i++){r(0,231+i*6,W,3,se=='herfst'?'#7a5a3c':'#6b5444');r(0,234+i*6,W,3,se=='herfst'?'#8a6a48':'#7c6553')}if(se=='herfst')for(let k=0;k<9;k++){const x=20+k*53;r(x,240,4,3,'#ff8c1a');r(x+1,239,1,1,'#3f8f3a')}}
  if(cover>0){X.globalAlpha=cover*.9;r(0,229,W,27,'#f2f6ff');X.globalAlpha=1}
}
function dev(o){
  const x=Math.round(o.x),y=Math.round(o.y)-10,d=o.d,lk=o.look,M=(dx,dy,w,h,c)=>r(d>0?x+dx:x+5-dx-w,y+dy,w,h,c);
  M(1,0,3,1,lk.hair);M(1,1,1,1,lk.hair);M(2,1,2,2,lk.skin);M(1,2,1,1,lk.skin);M(3,1,1,1,'#1a1a1a');
  if(lk.coat){M(1,3,3,5,'#f4f4f4');M(2,3,1,2,lk.shirt)}else M(1,3,3,4,lk.shirt);
  M(0,4,1,2,lk.coat?'#f4f4f4':lk.skin);M(4,4,1,2,lk.skin);
  const fr=o.wait>0?0:Math.floor(o.step/2.5)%2;if(fr){M(1,7,1,3,'#2c3e66');M(3,7,1,2,'#2c3e66')}else{M(1,7,1,2,'#2c3e66');M(3,7,1,3,'#2c3e66')}
  if(cur.rain>.3&&!o.umb)o.umb=Math.random()<.6?pick(['#e84a4a','#4aa3df','#f2c230','#30343f']):'none';if(cur.rain<.1)o.umb=null;
  if(o.umb&&o.umb!='none'){M(2,-4,1,4,'#333');M(-1,-5,7,1,o.umb);M(0,-6,5,1,o.umb)}
  else if(lk.item=='laptop'){M(4,5,2,1,'#c9ccd1');M(5,3,1,2,o.wait>0?'#8fe3ff':'#9aa3ad')}
  else if(lk.item=='koffie'){M(5,4,1,2,'#fff');M(5,4,1,1,'#6b3e1e')}
  else if(lk.item=='eend'){M(5,4,2,2,'#ffd93b');M(7,5,1,1,'#ff8c1a')}
  if(season()=='winter'&&!lk.coat)M(1,3,3,1,'#c0392b');
}
let SK=1;
function bRect(b){
  const o=b.o,ax=Math.round(o.bx?o.bx():o.x+3),ay=Math.round(o.by?o.by():o.y-11),big=!!b.big;
  const k=big?2:SK,pad=big?5:3,ic=b.big=='idea'?16:0,w=tw(tx(b.text),k)+pad*2+ic,h=5*k+pad*2+(b.prog?6:0)+(big?2:0);
  const lo=SK==2&&w<280?98:2,hi=SK==2&&w<280?382:W-2,bx=Math.max(lo,Math.min(hi-w,ax-w/2)),by=Math.max(1,ay-h-(big?8:3));
  return{ax,ay,w,h,bx,by,k,pad,ic}
}
function bubbles2(){
  const placed=[],list=[...bubbles].sort((a,b)=>(b.big?1:0)-(a.big?1:0));
  for(const b of list){const q=bRect(b);for(let n=0;n<6;n++){const hit=placed.find(p=>q.bx<p.bx+p.w+2&&q.bx+q.w+2>p.bx&&q.by<p.by+p.h+2&&q.by+q.h+2>p.by);if(!hit)break;q.by=hit.by-q.h-3}if(q.by<1)continue;placed.push(q);bubble(b,q)}
}
function bubble(b,q){
  const{ax,ay,w,h,bx,by,k,pad,ic}=q;
  if(!b.big){
    r(bx,by,w,h,'#1b1b2a');r(bx+1,by+1,w-2,h-2,'#fffdf5');
    if(ay-3>by+h+2)r(ax,by+h,1,ay-3-by-h,'#1b1b2a');else{r(ax-1,by+h-1,3,1,'#fffdf5');r(ax-1,by+h,3,1,'#1b1b2a');r(ax,by+h+1,1,1,'#1b1b2a');r(ax,by+h,1,1,'#fffdf5')}
    txt(tx(b.text),bx+3,by+3,'#1b1b2a',k);return}
  const st={idea:['#ffe066','#1b1b2a','#1b1b2a'],term:['#0b0f14','#5cff7a','#5cff7a'],ok:['#5cff7a','#0b3a1a','#0b3a1a'],fail:['#ff5c5c','#3a0b0b','#fff']}[b.big];
  const pop=Math.min(1,(b.max-b.life)/10),sc=pop<1?1:0;
  r(bx+2,by+2,w,h,'rgba(0,0,0,.45)');r(bx,by,w,h,st[1]);r(bx+2,by+2,w-4,h-4,st[0]);
  if(b.big=='idea'){r(ax-2,by+h+2,4,3,st[0]);r(ax-2,by+h+2,4,1,st[1]);r(ax,by+h+7,2,2,st[0]);const lx=bx+pad,ly=by+pad-1;r(lx+2,ly,6,7,'#fff6c8');r(lx+1,ly+1,8,5,'#fff6c8');r(lx+3,ly+7,4,3,'#999');r(lx+3,ly+1,2,2,'#fff');if(t%40<20){r(lx-2,ly+1,1,1,'#fff');r(lx+11,ly+1,1,1,'#fff')}}
  else{r(ax-2,by+h,5,2,st[1]);r(ax-1,by+h+2,3,2,st[1]);r(ax,by+h+4,1,2,st[1])}
  let text=tx(b.text);if(b.big=='term'&&t%30<15)text+='_';
  txt(text,bx+pad+ic,by+pad+1,st[2],k);
  if(b.prog){const p=b.prog(),pw=w-pad*2;r(bx+pad,by+h-pad-4,pw,4,'#1d4d2a');r(bx+pad,by+h-pad-4,Math.round(pw*p),4,'#5cff7a')}
}
function sayBig(o,text,kind,life,prog){for(let i=bubbles.length-1;i>=0;i--)if(bubbles[i].o===o)bubbles.splice(i,1);bubbles.push({o,text,life,max:life,big:kind,prog})}

/* ---------- licht in het donker ---------- */
function glow(a){
  if(a<.04)return;X.globalAlpha=a;
  for(const lx of lamps){r(lx-1,79,3,1,'#ffe9a0');X.fillStyle='rgba(255,214,110,.1)';for(let j=0;j<17;j++)X.fillRect(lx-j/2|0,80+j,j+1,1)}
  for(const o of [...rcars,...dcars]){if(o.ty=='fiets'||o.state=='parked')continue;const wid=WID[o.ty],x=Math.round(o.x),yb=Math.round(o.yb),d=o.d;X.fillStyle='rgba(255,240,170,.28)';X.fillRect(d>0?x+wid:x-16,yb-5,16,3);r(d>0?x+wid-1:x,yb-4,1,1,'#fff6c2');r(d>0?x:x+wid-1,yb-4,1,1,'#ff4040');if(o.ty=='bus')for(let i=0;i<6;i++)r(x+2+i*4,yb-8,3,3,'#ffe08a')}
  WIN1.forEach((x,k)=>{if(lit[k]){room(ROOM1[k],x,119,k);X.fillStyle='rgba(255,220,140,.18)';X.fillRect(x+1,120,20,14)}});
  WIN2.forEach((x,k)=>{if(lit[k+8]){room(ROOM2[k],x,146,k+8);X.fillStyle='rgba(255,220,140,.18)';X.fillRect(x+1,147,20,14)}});
  sign();X.fillStyle='rgba(255,226,168,.5)';X.fillRect(228,148,24,22);r(239,109,3,3,compT>0&&t%12<6?'#ff9b2f':'#7a4a1a');r(363,64,3,2,t%50<25?'#ff3b3b':'#5a1f1f');r(124,96,2,1,'#ff5c5c');
  r(100,182,10,6,'#ffe08a');r(402,187,22,6,'#ffcf7a');r(461,168,2,2,'#ffe08a');
  if(month()==11){for(let x=98;x<384;x+=5)r(x,113,1,1,['#ff4d4d','#5cff7a','#ffe066','#4aa3ff'][(x/5+Math.floor(t/30))%4|0]);for(let k=0;k<7;k++){const lx=299+hsh(k)*10|0,ly=175+k*1.6|0;r(lx,ly,1,1,['#ff4d4d','#ffe066','#4aa3ff'][(k+Math.floor(t/25))%3])}r(303,170,2,2,'#ffe066')}
  const sx=Math.round(shipX);r(sx+30,67,5,1,'#ffe08a');r(sx+41,73,1,1,'#5cff7a');r(sx+32,62,1,1,'#ff4040');
  X.globalAlpha=1;
}

/* ---------- frame ---------- */
function draw(){
  const ss=sunState();
  X.setTransform(1,0,0,1,0,0);
  const sh=(compT>0&&compT<60)||flash>8?Math.round(rnd(-1,1)):0;X.translate(0,sh);
  sky(ss);sea(ss);dikeRoad();for(const o of dcars)veh(o);slope();roofStuff();facade();ground();
  const back=[...rcars.filter(c=>c.yb<203).map(o=>({y:o.yb,f:()=>veh(o)})),...people.filter(p=>p.y<203).map(o=>({y:o.y,f:()=>dev(o)}))].sort((a,b)=>a.y-b.y);for(const l of back)l.f();
  road();
  const front=[...rcars.filter(c=>c.yb>=203).map(o=>({y:o.yb,f:()=>veh(o)})),...people.filter(p=>p.y>=203).map(o=>({y:o.y,f:()=>dev(o)}))].sort((a,b)=>a.y-b.y);for(const l of front)l.f();
  ditch();field();
  for(const p of parts){X.globalAlpha=Math.max(0,Math.min(1,p.life/p.max*1.5));r(p.x,p.y,p.w,p.h,p.c)}X.globalAlpha=1;
  if(cur.fog>.02){for(let i=0;i<6;i++){const y=60+i*32,a=cur.fog*(.18+i*.06);X.fillStyle=`rgba(214,220,228,${a})`;X.fillRect(0,y,W,40);for(let k=0;k<5;k++){const fx=((k*130+t*.1*(i%2?1:-1))%(W+120)+W+120)%(W+120)-120;X.fillRect(fx,y+6,90,10)}}}
  const dark=1-ss.d,ov=dark*.58+cur.cl*.1+cur.storm*.08;if(ov>.01){X.fillStyle=`rgba(8,12,40,${ov})`;X.fillRect(0,0,W,H)}
  glow(Math.min(1,dark*1.4+cur.fog*.4+cur.storm*.3));
  drawFw();
  if(flash>0){X.fillStyle=`rgba(255,255,255,${flash/12})`;X.fillRect(0,0,W,H)}
  SK=cv.getBoundingClientRect().width/W<1.9?2:1;bubbles2();
}

/* ---------- update ---------- */
function step(o){if(!o.path.length)return true;const[tx,ty]=o.path[0],dx=tx-o.x,dy=ty-o.y,dist=Math.hypot(dx,dy);if(dist<.6){o.x=tx;o.y=ty;const p=o.path.shift();if(p[2]=='kiosk'){o.wait=rnd(200,420)|0;if(Math.random()<.5)o.later=pick(['EEN '+({winter:month()==11?'OLIEBOL':'KOFFIE',lente:'KOFFIE',zomer:'IJSJE',herfst:'KOM SOEP'}[season()])+' GRAAG','DE GEWONE, GRAAG'])}if(p[2]=='bank')o.wait=rnd(300,600)|0;return!o.path.length}if(Math.abs(dx)>.1)o.d=dx>0?1:-1;o.x+=dx/dist*o.v;o.y+=dy/dist*o.v;o.step+=o.v;return false}
const labO={bx:()=>240,by:()=>108},guard={bx:()=>105,by:()=>178},shipO={bx:()=>shipX+20,by:()=>60},duckO={bx:()=>duckX+3,by:()=>219};
document.addEventListener('dijklab:login',e=>{const n=e.detail.clicks;say(guard,pick(['PASJE?','NIKS TE ZIEN HIER','DOORLOPEN, AUB','HO HO, WAAR GA JIJ HEEN?']),140);if(n%5==0){sayBig(labO,'INDRINGER GESIGNALEERD!','fail',200);people.forEach(o=>{o.wait=Math.max(o.wait,80)})}});
function compile(){compT=480;sayBig(labO,'> COMPILEREN','term',479,()=>1-compT/480);for(let k=0;k<16;k++)lit[k]=true}
function update(){
  t++;if(flagA>0){flagA--;if(flagA==60){lang=lang=='nl'?'en':'nl';applyLang()}}
  if(--wT<=0)nextWeather();const tg=WX[wName];for(const k in cur)cur[k]+=(tg[k]-cur[k])*.0016;
  if(rainbow>0)rainbow--;
  if(cur.snow>.3)cover=Math.min(1,cover+.00045*cur.snow);else cover=Math.max(0,cover-(season()=='winter'?.00006:.0004));
  if(cur.storm>.5&&Math.random()<.0025*cur.storm){flash=12;bolt={x:rnd(20,460)}}if(flash>0)flash--;else bolt=null;
  millA+=.012+cur.wind*.05+millBoost;millBoost*=.985;
  shipX+=.06;if(shipX>W+10)shipX=-50;
  for(const c of clouds){c.x+=c.v*(1+cur.wind*5);if(c.x>W+10){c.x=-c.w-10;c.y=rnd(4,40)|0}}
  for(const g of gulls){g.x+=g.v;if(g.x>W+5){g.x=-5;g.y=rnd(24,52)}}
  for(const s of sheep){if(s.w>0){s.w--;continue}s.x+=s.d*.03;if(Math.random()<.004)s.w=rnd(100,400)|0;if(Math.random()<.002||s.x<2||s.x>474||(s.x>86&&s.x<90)||(s.x>388&&s.x<392))s.d*=-1}
  duckX+=duckV;if(duckX<6||duckX>470||Math.random()<.002)duckV*=-1;
  skX+=skV;if(skX<4||skX>470)skV*=-1;
  if(Math.random()<.008)spawnDike();
  for(const o of dcars)o.x+=o.v*o.d;for(let i=dcars.length-1;i>=0;i--)if(dcars[i].x<-30||dcars[i].x>W+30)dcars.splice(i,1);
  if(Math.random()<(night()?.003:.007))spawnThrough();
  if(--nextArrive<=0){nextArrive=(night()?rnd(2400,5000):rnd(700,1600))|0;spawnArrival()}
  const zebra=people.some(p=>p.x>222&&p.x<258&&p.y>200&&p.y<220);
  for(const o of rcars){
    if(o.state=='drive'||o.state=='arrive'){
      if(o.hold>0){o.hold--;continue}
      let blocked=false;for(const q of rcars)if(q!==o&&Math.abs(q.yb-o.yb)<2&&(q.state=='drive'||q.state=='arrive')){const gap=(q.x-o.x)*o.d;if(gap>0&&gap<WID[o.d>0?o.ty:q.ty]+5){blocked=true;break}}
      const nx=o.x+(o.d>0?WID[o.ty]:0);if(zebra&&((o.d>0&&nx>212&&nx<228)||(o.d<0&&nx>254&&nx<270)))blocked=true;
      if(o.stop!=null&&Math.abs(o.x+WID[o.ty]/2-o.stop)<1){o.stop=null;o.hold=220;say({bx:()=>o.x+6,by:()=>o.yb-10},o.ty=='pizza'?'PIZZA VOOR HET LAB!':'PAKKETJE: INHOUD ???',220)}
      if(!blocked)o.x+=o.v*o.d;
      if(o.state=='arrive'&&o.x<=80){o.x=80;o.state='up'}}
    else if(o.state=='up'){o.yb-=.25;if(o.yb<=202){o.yb=202;o.state='lane'}}
    else if(o.state=='lane'){const sp=SPOTS[o.spot];o.d=-1;o.x-=.35;if(o.x<=sp.a){o.x=sp.a;o.state='aisleUp'}}
    else if(o.state=='aisleUp'){const sp=SPOTS[o.spot];o.yb-=.2;if(o.yb<=sp.yb){o.yb=sp.yb;o.state='in'}}
    else if(o.state=='in'){const sp=SPOTS[o.spot];o.d=sp.x>o.x?1:-1;o.x+=o.d*.25;if(Math.abs(o.x-sp.x)<.3){o.x=sp.x;o.state='parked';const ax=sp.a+6;person(LOOKS(),ax,o.yb+1,[[ax,200],[240,200],[240,171]],'enter',{car:o});if(Math.random()<.3)say(guard,'PASJE?',120)}}
    else if(o.state=='waitOut'){if(!lotBusy(o)&&!rcars.some(c=>c.state=='arrive'&&c.x<140))o.state='out'}
    else if(o.state=='out'){const sp=SPOTS[o.spot];o.d=sp.a>o.x?1:-1;o.x+=o.d*.25;if(Math.abs(o.x-sp.a)<.3){o.x=sp.a;o.state='aisleDown'}}
    else if(o.state=='aisleDown'){o.yb+=.2;if(o.yb>=202){o.yb=202;o.state='lane2'}}
    else if(o.state=='lane2'){o.d=1;o.x+=.35;if(o.x>=80){o.x=80;o.state='down'}}
    else if(o.state=='down'){o.yb+=.25;if(o.yb>=217){o.yb=217;o.state='drive';o.d=1;o.v=.5;spotCar[o.spot]=null}}
  }
  for(let i=rcars.length-1;i>=0;i--)if(rcars[i].x<-40||rcars[i].x>W+40)rcars.splice(i,1);
  let nearDoor=false;
  for(let i=people.length-1;i>=0;i--){const o=people[i];
    if(Math.abs(o.x-240)<10&&o.y<182)nearDoor=true;
    if(o.wait>0){o.wait--;if(o.later&&o.wait%97==0){say(o,o.later,140);o.later=null}continue}
    if(o.shoutAt!=null&&--o.shoutAt<=0){o.shoutAt=null;say(o,Math.random()<.35?pick(WSHOUT[wName]):pick(SHOUT),170)}
    if(o.brk&&Math.random()<.0012){o.wait=rnd(80,200)|0;if(Math.random()<.5)say(o,Math.random()<.3?pick(WSHOUT[wName]):pick(SHOUT),o.wait)}
    if(step(o)){people.splice(i,1);for(let j=bubbles.length-1;j>=0;j--)if(bubbles[j].o===o)bubbles.splice(j,1);
      if(o.then=='enter')inside.push({look:o.look,car:o.car,t:rnd(900,3000)|0});
      if(o.then=='car'&&o.car)o.car.state='waitOut'}
  }
  door+=((nearDoor?1:0)-door)*.08;
  for(let i=inside.length-1;i>=0;i--){if(--inside[i].t<=0)exitLab(inside.splice(i,1)[0])}
  if(inside.length+people.length<6&&Math.random()<.01)spawnArrival();
  const pp=people.find(p=>Math.abs(p.x-258)<80);if(pp)camDir=pp.x>258?1:-1;
  if(t%200==0){const k=Math.random()*16|0;lit[k]=night()?Math.random()<.6:Math.random()<.85}
  if(--nextIdea<=0){nextIdea=rnd(900,1800)|0;const ix=rnd(140,340);sayBig({bx:()=>ix,by:()=>104},pick(IDEAS),'idea',260)}
  if(t%7200==1200)compile();
  if(compT>0){compT--;if(compT==1){const fail=Math.random()<.15;sayBig(labO,fail?'BUILD MISLUKT. KOFFIE?':'BUILD GESLAAGD!',fail?'fail':'ok',240);if(!fail){people.filter(p=>p.brk).slice(0,3).forEach(p=>say(p,pick(['JAAA!','HET WERKT!','TAART!','HIGH FIVE!']),140));for(let i=0;i<40;i++)P(240,108,rnd(-.8,.8),rnd(-1.6,-.6),rnd(50,80)|0,pick(['#ff5c8a','#ffd23f','#5cff7a','#41bdf5']),.03)}}}
  const sr=compT>0?.5:.04+cur.cl*.02;for(const vx of [172,320])if(Math.random()<sr)P(vx+rnd(-1,2),96,rnd(-.05,.15)+cur.wind*.35,rnd(-.3,-.12),rnd(70,130)|0,pick(['#e6e6ea','#cfd2d8','#f4f4f6']),0,2);
  if(cur.rain>.05)for(let i=0;i<cur.rain*7;i++)P(rnd(-20,W+80),-2,-.4-cur.wind*1.2,3.6,80,'rgba(190,215,255,.7)',0,1,2);
  if(cur.snow>.05&&Math.random()<cur.snow*2.2)for(let i=0;i<2;i++)P(rnd(-20,W+40),-2,-.15-cur.wind*.5+rnd(-.1,.1),rnd(.35,.6),500,'#fff',0,1,1,'s');
  if(season()=='herfst'&&cur.wind>.3&&Math.random()<cur.wind*.3)P(-4,rnd(110,220),rnd(.6,1.4)*cur.wind*1.5,rnd(-.2,.2),400,pick(['#d9822b','#f2b43c','#a8452f']),.002,2,1);
  if(party>0){party--;if(party>90&&(Math.random()<.045||rockets.length==0&&Math.random()<.2))launch();if(party>90&&Math.random()<.004)for(let i=0;i<4;i++)launch(i*12)}
  updFw();
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;if(p.k=='s')p.x+=Math.sin(t/30+i)*.1;if(--p.life<=0||p.y>H)parts.splice(i,1)}
  for(let i=bubbles.length-1;i>=0;i--)if(--bubbles[i].life<=0)bubbles.splice(i,1);
}

/* ---------- klikken ---------- */
function pos(e){const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height]}
function hit(mx,my){
  if(Math.abs(mx-celX)<=11&&Math.abs(my-celY)<=11)return['cel'];
  for(const o of people)if(mx>=o.x-2&&mx<=o.x+8&&my>=o.y-12&&my<=o.y+2)return['p',o];
  for(const o of [...rcars,...dcars])if(mx>=o.x-1&&mx<=o.x+WID[o.ty]+2&&my>=o.yb-10&&my<=o.yb+1)return['c',o];
  if(mx>=106&&mx<=126&&my>=74&&my<=112)return['flag'];
  if(mx>96&&mx<384&&my>108&&my<170)return['lab'];
  if(mx>96&&mx<114&&my>176&&my<203)return['guard'];
  if(mx>shipX-2&&mx<shipX+44&&my>58&&my<80)return['ship'];
  if(mx>436&&my>130&&my<202)return['mill'];
  if(!frozen()&&mx>duckX-3&&mx<duckX+10&&my>218&&my<230)return['duck'];
  return null;
}
cv.addEventListener('mousemove',e=>{cv.style.cursor=hit(...pos(e))?'pointer':'default'});
cv.addEventListener('click',e=>{const h=hit(...pos(e));if(!h)return;const[k,o]=h;
  if(k=='cel'){const now=performance.now();celTaps=celTaps.filter(x=>now-x<1500);celTaps.push(now);for(let i=0;i<8;i++){const a=i/8*2*PI;sparks.push({x:celX,y:celY,vx:Math.cos(a)*.7,vy:Math.sin(a)*.7,life:14,max:14,c:'#fff3b0',g:0,dr:.9})}if(celTaps.length>=3){celTaps=[];startParty()}}
  if(k=='p'){o.wait=Math.max(o.wait,160);say(o,Math.random()<.3?pick(WSHOUT[wName]):pick(SHOUT),170,1)}
  if(k=='c')say({bx:()=>o.x+6,by:()=>o.yb-10},o.ty=='fiets'?'TRING TRING!':o.ty=='trekker'?'TOK TOK TOK':o.ty=='pizza'?'PIZZA!':'TOET!',90);
  if(k=='flag'&&flagA==0){flagA=120;sayBig({bx:()=>117,by:()=>76},lang=='nl'?'ENGLISH, PLEASE!':'NEDERLANDS, GRAAG!','ok',150)}
  if(k=='lab')say(labO,pick(['TOEGANG GEWEIGERD','GEHEIM!','NIKS TE ZIEN HIER','U HEEFT GEEN PASJE']),140);
  if(k=='guard')say(guard,pick(['PASJE?','NIKS TE ZIEN HIER','DOORLOPEN, AUB']),120);
  if(k=='ship')say(shipO,'TOEEEET!',120);
  if(k=='mill'){millBoost=Math.min(.35,millBoost+.06);say({bx:()=>462,by:()=>130},'WHOOSH!',80)}
  if(k=='duck')say(duckO,'KWAK. VERTEL ME JE BUG.',170);
});

/* ---------- vuurwerk ---------- */
const rockets=[],sparks=[];let fwGlow=0,fwGlowC='255,255,255';
const FWC=[['#ff4f6d','#ffb3c1'],['#ffd23f','#fff3b0'],['#5cff7a','#d4ffd9'],['#41bdf5','#c8eeff'],['#ff8c1a','#ffd2a6'],['#c77dff','#ecd3ff'],['#ffffff','#fff6cc']];
function launch(delay=0){rockets.push({x:rnd(60,420),y:96,vx:rnd(-.25,.25),vy:-rnd(1.8,2.15),wait:delay,col:pick(FWC),type:pick(['ring','peony','peony','willow','double','crackle','heart'])})}
function boom(o){const [c1,c2]=o.col,n=o.type=='peony'?90:o.type=='willow'?70:o.type=='heart'?60:80;const sp=o.type=='willow'?1.15:rnd(1.3,1.6);
  for(let i=0;i<n;i++){const a=i/n*2*PI;let vx,vy;
    if(o.type=='ring'){vx=Math.cos(a)*sp;vy=Math.sin(a)*sp*.9}
    else if(o.type=='heart'){const hx=16*Math.sin(a)**3,hy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a));vx=hx/16*sp;vy=hy/16*sp}
    else{const s2=sp*Math.sqrt(Math.random());vx=Math.cos(a)*s2;vy=Math.sin(a)*s2}
    const dbl=o.type=='double'&&i%2;sparks.push({x:o.x,y:o.y,vx:dbl?vx*.55:vx,vy:dbl?vy*.55:vy,life:o.type=='willow'?rnd(90,120)|0:rnd(55,80)|0,max:0,c:dbl?pick(FWC)[0]:(Math.random()<.3?c2:c1),g:o.type=='willow'?.022:.03,dr:o.type=='willow'?.965:.955,tr:o.type=='willow'||o.type=='peony',cr:o.type=='crackle'});sparks[sparks.length-1].max=sparks[sparks.length-1].life}
  for(let i=0;i<10;i++)sparks.push({x:o.x,y:o.y,vx:rnd(-.3,.3),vy:rnd(-.3,.3),life:14,max:14,c:'#ffffff',g:0,dr:.9,big:1});
  fwGlow=1;const h=c1.slice(1);fwGlowC=[0,2,4].map(k=>parseInt(h.substr(k,2),16)).join(',')}
function updFw(){fwGlow*=.93;
  for(let i=rockets.length-1;i>=0;i--){const o=rockets[i];if(o.wait>0){o.wait--;continue}o.x+=o.vx;o.y+=o.vy;o.vy+=.03;
    sparks.push({x:o.x+rnd(-.5,.5),y:o.y+2,vx:rnd(-.1,.1),vy:rnd(.1,.4),life:16,max:16,c:'#ffc46b',g:0,dr:.95});
    if(o.vy>-.3||o.y<28){boom(o);rockets.splice(i,1)}}
  for(let i=sparks.length-1;i>=0;i--){const p=sparks[i];p.vx*=p.dr;p.vy=p.vy*p.dr+p.g;p.x+=p.vx;p.y+=p.vy;
    if(p.tr&&p.life%3==0&&p.life>10)sparks.push({x:p.x,y:p.y,vx:0,vy:.05,life:12,max:12,c:p.c,g:.01,dr:.9,dim:1});
    if(p.cr&&p.life<25&&Math.random()<.12)p.c=Math.random()<.5?'#ffffff':'#fff3b0';
    if(--p.life<=0)sparks.splice(i,1)}}
function drawFw(){if(fwGlow>.02){X.fillStyle=`rgba(${fwGlowC},${fwGlow*.16})`;X.fillRect(0,0,W,100)}
  for(const o of rockets)if(!o.wait){r(o.x,o.y,1,2,'#fff4d6')}
  for(const p of sparks){const f=p.life/p.max;if(p.cr&&p.life<25&&Math.random()<.35)continue;X.globalAlpha=Math.max(0,Math.min(1,f*1.6))*(p.dim?.45:1);
    if(p.big){r(p.x-1,p.y-1,3,3,p.c)}else if(f>.4&&!p.dim){r(p.x,p.y,2,2,p.c)}else r(p.x,p.y,1,1,p.c)}
  X.globalAlpha=1}

/* ---------- konami-code ---------- */
function startParty(){if(party>300)return;party=900;for(let i=0;i<5;i++)launch(i*8);people.forEach(o=>{o.wait=180;say(o,pick(['PAASEI!','JIHAA!','FEEST IN DE POLDER!','GG!']),180)})}
const KON=['ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','a','b'];const kbuf=[];
document.addEventListener('keydown',e=>{const k=e.key.length==1?e.key.toLowerCase():e.key;kbuf.push(k);if(kbuf.length>KON.length)kbuf.shift();
  if(kbuf.join()==KON.join()){kbuf.length=0;startParty()}
});
/* ---------- start ---------- */
nextWeather(true);for(const q in cur)cur[q]=WX[wName][q];if(wName=='sneeuw')cover=.5;
for(let i=0;i<120;i++)update();
applyLang();
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let last=performance.now(),acc=0;
function loop(ts){acc+=Math.min(100,ts-last);last=ts;if(!still)while(acc>=16.67){update();acc-=16.67}draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
const sw=document.querySelector('.stage');const centre=()=>{sw.scrollLeft=(sw.scrollWidth-sw.clientWidth)/2};centre();addEventListener('resize',centre);
}
