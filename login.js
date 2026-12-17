// dijklab.dev: de loginknop die nooit werkt. Er wordt niets verstuurd of opgeslagen.
{
const btn=document.getElementById('loginBtn'),toast=document.getElementById('toast'),dlg=document.getElementById('login');
const body=dlg.querySelector('.lbody'),title=dlg.querySelector('h2');
const en=()=>document.documentElement.lang=='en';
const T=(nl,eng)=>en()?eng:nl;
const pick=a=>a[Math.floor(Math.random()*a.length)];
let clicks=0,timers=[],lastToast=-1;
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const clear=()=>{timers.forEach(clearTimeout);timers=[]};

const TOASTS=[
  ['Verboden toegang!','Access denied!'],
  ['Dacht je nou echt dat je kon inloggen?','Did you really think you could log in?'],
  ['Wachtwoord vergeten? Wij ook.','Forgot your password? So did we.'],
  ['Alleen toegang voor badeendjes.','Rubber ducks only.'],
  ['Probeer het na de volgende springvloed nog eens.','Try again after the next spring tide.'],
  ['Fout 418: ik ben een theepot.','Error 418: I\'m a teapot.'],
  ['Je naam staat niet op de lijst.','Your name is not on the list.'],
  ['De portier zegt nee.','The guard says no.'],
  ['Inloggen kan alleen met een stroopwafel.','Login requires one (1) stroopwafel.'],
  ['Het lab is gesloten wegens geheimhouding.','The lab is closed for reasons of secrecy.'],
  ['Netjes geprobeerd. Je IP is doorgestuurd naar de eend.','Nice try. Your IP has been forwarded to the duck.'],
  ['Login tijdelijk onderwater.','Login temporarily under water.']
];
function showToast(nl,eng){
  if(!nl){let i;do{i=Math.floor(Math.random()*TOASTS.length)}while(i==lastToast);lastToast=i;[nl,eng]=TOASTS[i]}
  toast.textContent=T(nl,eng);toast.hidden=false;toast.classList.remove('shake');void toast.offsetWidth;toast.classList.add('shake');
  clearTimeout(showToast.t);showToast.t=setTimeout(()=>{toast.hidden=true},2800);
}

function open(head,html){clear();dlg.querySelector('.lclose').setAttribute('aria-label',T('Sluiten','Close'));title.textContent=head;body.replaceChildren(...html);if(!dlg.open)dlg.showModal()}
function close(ms=0){later(()=>{if(dlg.open)dlg.close()},ms)}
function el(tag,props={},kids=[]){const e=document.createElement(tag);for(const k in props){if(k=='text')e.textContent=props[k];else if(k=='cls')e.className=props[k];else e.setAttribute(k,props[k])}e.append(...kids);return e}
function fields(){
  return[el('label',{text:T('Gebruikersnaam','Username')},[el('input',{type:'text',autocomplete:'off',spellcheck:'false'})]),
         el('label',{text:T('Geheime code','Secret code')},[el('input',{type:'password',autocomplete:'new-password'})])]
}
const msg=()=>el('p',{cls:'lmsg','aria-live':'polite'});

/* 1. de knop die wegrent */
function runaway(){
  const area=el('div',{cls:'run'}),go=el('button',{type:'button',cls:'lgo',text:T('Inloggen','Log in')}),m=msg();
  area.append(go);open(T('Inloggen bij het lab','Log in to the lab'),[...fields(),area,m]);
  let dodges=0;
  const flee=()=>{dodges++;const w=area.clientWidth-go.offsetWidth,h=area.clientHeight-go.offsetHeight;go.style.left=Math.round(Math.random()*w)+'px';go.style.top=Math.round(Math.random()*h)+'px';
    if(dodges==6)m.textContent=T('De knop heeft geen zin in je.','The button is not in the mood.');
    if(dodges==12){go.remove();m.textContent=T('De knop is gevlucht. Hij komt niet meer terug.','The button has fled. It will not be back.');close(2200)}};
  area.addEventListener('pointermove',e=>{const r=go.getBoundingClientRect();if(Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2))<70)flee()});
  go.addEventListener('pointerdown',e=>{e.preventDefault();flee()});
  go.addEventListener('click',()=>{m.textContent=T('Met het toetsenbord? Slim. Maar nee.','Using the keyboard? Clever. Still no.');close(1800)});
}
/* 2. typen geeft meteen een fout */
function typeError(){
  const m=msg();open(T('Inloggen bij het lab','Log in to the lab'),[...fields(),el('button',{type:'button',cls:'lgo static',text:T('Inloggen','Log in')}),m]);
  let done=false;
  body.addEventListener('keydown',e=>{if(done||e.key=='Tab'||e.key=='Escape')return;e.preventDefault();done=true;
    const k=e.key.length==1?e.key:'?';
    m.classList.add('err');
    m.textContent=pick([T(`Ongeldig teken: '${k}'. Alleen geheime tekens toegestaan.`,`Invalid character: '${k}'. Only secret characters allowed.`),
      T('Toetsenbord niet herkend. Is dit wel een lab-toetsenbord?','Keyboard not recognised. Is this a lab-issued keyboard?'),
      T('Fout 0xD1JK: te veel letters in een te klein veld.','Error 0xD1JK: too many letters in too small a field.')]);
    close(2000)});
  body.querySelector('.lgo').addEventListener('click',()=>{m.classList.add('err');m.textContent=T('Je moet wel iets invullen. Of toch niet. Nee.','You have to fill something in. Or not. No.');close(2000)});
}
/* 3. wachtwoordeisen die steeds gekker worden */
function rules(){
  const list=el('ul',{cls:'rules'}),go=el('button',{type:'button',cls:'lgo static',text:T('Inloggen','Log in')}),m=msg();
  open(T('Inloggen bij het lab','Log in to the lab'),[...fields(),go,list,m]);
  const R=[['Minstens 12 tekens','At least 12 characters'],['Minstens één hoofdletter','At least one capital letter'],['Moet de naam van een molen bevatten','Must contain the name of a windmill'],['Moet rijmen op "dijk"','Must rhyme with "dike"'],['Mag alleen bij hoogwater worden ingetypt','May only be typed at high tide'],['Mag niet je wachtwoord zijn','Must not be your password']];
  let n=0;
  go.addEventListener('click',()=>{if(n<R.length){const li=el('li',{text:T(...R[n])});list.append(li);n++}
    if(n==R.length){go.disabled=true;m.classList.add('err');m.textContent=T('Te veel pogingen. De dijk gaat dicht.','Too many attempts. The dike is closing.');close(2200)}});
}
/* 4. eindeloos laden */
function progress(){
  const bar=el('div',{cls:'bar'},[el('span')]),m=msg();open(T('Verbinden met het lab','Connecting to the lab'),[bar,m]);
  const fill=bar.firstChild,steps=[[10,T('Pasje scannen...','Scanning badge...')],[35,T('Vingerafdruk vergelijken met de eend...','Comparing fingerprint with the duck...')],[62,T('Dijkgraaf om toestemming vragen...','Asking the dike reeve for permission...')],[88,T('Bijna...','Almost...')],[99,T('Nog heel even...','Just a moment longer...')]];
  steps.forEach(([p,s],i)=>later(()=>{fill.style.width=p+'%';m.textContent=s},400+i*900));
  later(()=>{m.classList.add('err');m.textContent=T('Time-out: de portier is koffie halen.','Time-out: the guard went for coffee.')},6000);close(8000);
}
/* 5. captcha waar alles geheim is */
function captcha(){
  const grid=el('div',{cls:'grid'}),m=msg();
  open(T('Bewijs dat je geen robot bent','Prove you are not a robot'),[el('p',{text:T('Selecteer alle vakjes met een geheim.','Select all squares containing a secret.')}),grid,m]);
  let n=0;
  for(let i=0;i<9;i++){const b=el('button',{type:'button',text:'?','aria-label':T('vakje','square')+' '+(i+1)});grid.append(b);
    b.addEventListener('click',()=>{b.textContent='###';b.disabled=true;n++;if(n==3){m.classList.add('err');m.textContent=T('Fout. Alles is geheim. Ook dat vakje.','Wrong. Everything is secret. That square too.');close(2200)}})}
}
/* 6. heel even lijkt het te lukken */
function almost(){
  const m=msg();open(T('Welkom!','Welcome!'),[el('p',{cls:'big',text:T('Toegang verleend.','Access granted.')}),m]);
  later(()=>{m.textContent=T('...','...')},900);
  later(()=>{m.classList.add('err');m.textContent=T('Grapje. Natuurlijk niet.','Just kidding. Of course not.')},1700);close(3200);
}

btn.addEventListener('click',()=>{
  clicks++;document.dispatchEvent(new CustomEvent('dijklab:login',{detail:{clicks}}));
  if(clicks==1)return showToast();
  if(clicks==2)return runaway();
  if(clicks==8)return almost();
  const r=Math.random();
  if(r<.35)showToast();else if(r<.53)runaway();else if(r<.68)typeError();else if(r<.8)rules();else if(r<.9)progress();else captcha();
});
dlg.addEventListener('close',clear);
dlg.querySelector('.lclose').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
}
