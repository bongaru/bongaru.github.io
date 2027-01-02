(()=>{
'use strict';
const D=document,$=s=>D.querySelector(s),el=(tag,parent,cls)=>{const n=D.createElement(tag);n.className=cls;parent.append(n);return n};
const regions={incheon:'월미도',masian:'마시안',sihwa:'시화방조제',daebudo:'대부도',jebudo:'제부도',anmyeondo:'안면도',ganghwa:'동막해변',busan:'광안리',haeundae:'해운대',sokcho:'속초항',mokpo:'목포항',yeosu:'여수',jeju:'제주항'};
let region,scene,cam,boat,sea=0,weather={},hour=12,mode='',started=0,loop=()=>{},audio,timer,shot=false,active='',end=0,model,previousRain=false,rainbow=0;
const now=()=>Date.now()/1000,sin=Math.sin,cos=Math.cos,pi=Math.PI,rand=Math.random,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),pick=a=>a[Math.floor(rand()*a.length)],month=()=>new Date(Date.now()+32400000).toISOString().slice(0,7);
let book={stamps:[],fish:[],finds:[],letters:[],photos:[]};
try{Object.assign(book,JSON.parse(localStorage.seaBook||'{}'))}catch{}
function save(){try{localStorage.seaBook=JSON.stringify(book)}catch{note('저장 공간이 부족해요')}}
function add(key,item){if(item&&!book[key].includes(item)){book[key].push(item);save()}}
let squidFleet,liner,poll,boatLights,lighthouseGlow;let root,layer,c,bar,menu,toast,launch,close,notice,source;
let veil,restWeather=null;
const cross='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M6 18L18 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function miniature(i){
 const x=[0,288,557,840][i%4],y=[34,299,565,831,1095][Math.floor(i/4)];
 return '<span class="miniature" aria-hidden="true" style="--x:'+x/842*100+'%;--y:'+y/1122*100+'%"></span>'
}
function button(parent,label,fn,cls=''){let b=el('button',parent,cls);b.textContent=label;b.onclick=fn;return b}
function note(msg){clearTimeout(notice);toast.textContent=msg;toast.hidden=false;notice=setTimeout(()=>toast.hidden=true,3200)}
const waveVolume={waiting:.45,bite:.16};
let mix,cruiseMix,lastSplash=0;
let effects,foam,drop,loadingDrop,lastTap=0,castTimer,fishingWaves=null,fishingSoundCleanup=null;
function haptic(pattern){if(book.haptic!==false&&!D.hidden)navigator.vibrate?.(pattern)}
function unlock(){
 if(!window.AudioContext)return;
 try{
  effects??=new AudioContext();
  if(effects.state==='suspended')effects.resume().catch(()=>{});
  if(!foam){
   foam=effects.createBuffer(1,effects.sampleRate,effects.sampleRate);
   const s=foam.getChannelData(0);for(let i=0;i<s.length;i++)s[i]=Math.random()*2-1
  }
 }catch{}
}
function warmDrop(){
 unlock();
 if(!effects||drop||loadingDrop||book.muted)return;
 loadingDrop=fetch('/mulgyeol/float78.mp3').then(r=>r.arrayBuffer()).then(b=>effects.decodeAudioData(b)).then(buf=>drop=buf).catch(()=>{}).finally(()=>loadingDrop=null)
}
function foley(kind){
 if((book.muted&&!['tap','paper'].includes(kind))||D.hidden)return;
 unlock();if(!effects||!foam)return;
 const a=effects;
 function sound(delay,hz,end,duration,volume,type='noise'){
  const t=a.currentTime+delay,g=a.createGain(),filter=a.createBiquadFilter(),src=type==='noise'?a.createBufferSource():a.createOscillator();
  if(type==='noise'){src.buffer=foam;filter.type='bandpass';filter.Q.value=.85}else src.type=type;
  const freq=type==='noise'?filter.frequency:src.frequency;
  freq.setValueAtTime(hz,t);freq.exponentialRampToValueAtTime(end,t+duration);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+Math.min(.015,duration*.12));g.gain.exponentialRampToValueAtTime(.0001,t+duration);
  if(type==='noise')src.connect(filter).connect(g);else src.connect(g);
  g.connect(a.destination);src.start(t);src.stop(t+duration+.01)
 }
 switch(kind){
 case 'snap':
  sound(0,7800,1300,.065,.42);sound(.008,1240,185,.14,.12,'triangle');sound(.11,410,95,.19,.16);break;
 case 'slack':
  for(let i=0;i<6;i++){sound(i*.035+i*i*.009,2450-i*240,510,.055,.105-i*.009);sound(i*.035+i*i*.009,950-i*90,310,.04,.022,'triangle')}break;
 case 'escape':
  sound(0,1550,220,.29,.34);sound(.105,2600,440,.31,.21);sound(.16,260,95,.19,.12,'sine');sound(.31,600,1080,.1,.04,'sine');break;
 case 'hook':
  sound(0,310,4850,.13,.21);sound(.05,180,63,.18,.18,'sine');sound(.025,3900,910,.09,.22);break;
 case 'run':
  sound(0,650,3400,.22,.095);sound(.14,2300,1200,.29,.06);break;
 case 'reel':
 case 'drag':{
  const pulling=kind==='drag';
  for(let i=0;i<(pulling?4:2);i++){
   const d=i*(pulling?.016:.026),hz=(pulling?2600:1460)+rand()*130;
   sound(d,hz*1.65,670,.031,.058);sound(d,hz,hz*.42,.024,.027,'triangle')
  }break
 }
 case 'nibble':sound(0,510,880,.063,.038,'sine');sound(.03,1280,570,.1,.055);break;
 case 'strike':
  for(const d of [0,.19]){sound(d,2800,1100,.10,.18);sound(d,1350,1230,.24,.095,'sine');sound(d+.012,2690,2450,.16,.035,'sine')}
  sound(0,1900,245,.36,.39);sound(.06,350,95,.18,.15,'sine');break;
 case 'drop':
  if(drop){const s=a.createBufferSource(),v=a.createGain();s.buffer=drop;s.playbackRate.value=.96+rand()*.07;v.gain.value=.85;s.connect(v).connect(a.destination);s.start();return}
  sound(0,2600,330,.33,.54);sound(.015,230,80,.16,.19,'sine');sound(.07,330,930,.085,.1,'sine');sound(.13,880,1580,.08,.045,'sine');break;
 case 'cast':sound(0,450,3800,.23,.26);sound(.09,6300,950,.41,.09);break;
 case 'splash':
  sound(0,950,370,.32,.37);sound(.04,3700,850,.42,.17);
  for(let i=0;i<5;i++)sound(.055+i*.036,420+rand()*650,1650,.065,.022,'sine');break;
 case 'bubble':
  sound(0,390,1090,.085,.102,'sine');sound(.054,680,1630,.068,.054,'sine');break;
 case 'shutter':sound(.012,5600,1300,.045,.42);sound(.094,4200,750,.06,.43);sound(0,3500,400,.07,.3);sound(.085,1700,430,.08,.23);break;
 case 'boat':sound(0,104,96,.85,.065,'triangle');sound(.02,350,1200,.95,.23);break;
 case 'rail':for(let i=0;i<4;i++)sound(i*.15,1100,140,.11,.2);break;
 case 'gull':sound(0,1050,1720,.13,.042,'triangle');sound(.115,1700,700,.35,.032,'triangle');break;
 case 'prize':sound(0,420,990,.09,.065,'sine');sound(.09,760,1430,.115,.058,'sine');break;
 case 'paper':sound(0,900,4300,.15,.1);sound(.07,3300,750,.23,.14);break;
 default:sound(0,980,300,.035,.13);sound(0,320,155,.044,.065,'sine')
 }
}
D.addEventListener('click',e=>{
 const b=e.target.closest?.('button,[role=button],a[href]');
 if(!e.isTrusted||!b||b.disabled||performance.now()-lastTap<75)return;
 lastTap=performance.now();
 if(!b.classList.contains("shutter"))foley("bubble");
 haptic(9)
},true);
D.addEventListener('visibilitychange',()=>{if(D.hidden){clearTimeout(castTimer);effects?.suspend().catch(()=>{})}});
function soundSettings(){
 page('소리와 진동');
 for(const [label,key] of [['놀이 효과음','muted'],['진동','haptic']]){
  const btn=button(menu,'',()=>{book[key]=key==='muted'?!book[key]:book[key]===false;save();update();if(key==='haptic')haptic(16)},'feedbackSwitch');
  function update(){const on=key==='muted'?!book[key]:book[key]!==false;btn.textContent=label+'　 '+(on?'켜짐':'꺼짐');btn.setAttribute('aria-pressed',String(on))}
  update()
 }
 text('진동은 지원하는 기기에서만 작동해요. 힐링 모드의 자연음은 별도로 선택할 수 있어요.')
}

function arrangeRail(mail){
 const rail=$('#camera'),zoom=$('#plus').parentElement;
 zoom.classList.add('mapZoom');
 const reset=$('#resetCoast');if(reset)zoom.append(reset);
 const more=button(rail,'',()=>expand(!rail.classList.contains('expanded')),'icon glass mapMore');
 more.type='button';more.title='지도 도구';more.setAttribute('aria-label','지도 도구 더보기');
 more.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
 const tools=el('section',rail,'mapOptions');tools.setAttribute('aria-label','지도 도구');
 if(navigator.userAgent.includes('MapSettings/1')){
  const settings=button(tools,'',()=>location.assign('/mulgyeol/app-settings'),'icon glass');
  settings.type='button';settings.title=settings.dataset.label='앱 설정';settings.setAttribute('aria-label','앱 설정');
  settings.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/></svg>'
 }
 function regroup(){
  for(const item of Array.from(rail.children)){
   if([mail,launch,more,zoom,tools].includes(item)||item.id==='mgShoutEntry')continue;
   if(item.id==='resetCoast'){zoom.append(item);continue}
   if(item.tagName!=='BUTTON')continue;
   item.dataset.label=item.id==='mgShare'?'공유하기':item.id==='spots'?'명소 보기':item.title||item.getAttribute('aria-label')||'도구';
   tools.append(item)
  }
 }
 regroup();new MutationObserver(regroup).observe(rail,{childList:true});
 function expand(open){
  D.querySelector('.mgAppBottom .mapToggle')?.setAttribute('aria-expanded',String(open));
  tools.hidden=!open;rail.classList.toggle('expanded',open);more.setAttribute('aria-expanded',String(open));
  if(open)hideHint()
 }
 expand(false);
 D.addEventListener('pointerdown',e=>{if(!tools.hidden&&!rail.contains(e.target)&&!e.target.closest?.(".mgAppBottom .mapToggle"))expand(false)},true);
 D.addEventListener('keydown',e=>{if(e.key==='Escape'&&!tools.hidden){expand(false);more.focus()}});
 rail.addEventListener('click',e=>{if(!more.contains(e.target))expand(false)});
 let hint;
 function hideHint(){hint?.remove();hint=null}
 const seen=()=>{try{return Number(localStorage.bottlePromptUntil)>Date.now()}catch{return true}};
 const snooze=days=>{try{localStorage.bottlePromptUntil=Date.now()+days*864e5}catch{}hideHint()};
 mail.addEventListener('click',()=>snooze(30));
 setTimeout(async()=>{
  if(seen()||!navigator.userAgent.includes('MulgyeolAndroid/')||!api)return;
  const cfg=await fetch(api+'/account/config').then(res=>res.json()).catch(()=>null);
  if(!cfg?.enabled||seen()||D.hidden||mode||!menu.hidden||!tools.hidden||!mail.getClientRects().length||D.querySelector('dialog[open]'))return;
  hint=el('span',mail,'bottleHint');hint.textContent='다른 해안에 편지를 띄워보세요';
  hint.setAttribute('aria-hidden','true');try{localStorage.bottlePromptUntil=Date.now()+3*864e5}catch{}
  setTimeout(hideHint,7200)
 },6500);
 const panel=$('#panel');
 function space(){
  const map=$('#map').getBoundingClientRect(),p=panel.getBoundingClientRect();
  if(!map.height||!p.height||!panel.contains($('#expand')))return;
  const base=rail.offsetParent?.getBoundingClientRect()||map;
  const gap=Math.max(10,Math.round(base.bottom-p.top+12));
  rail.style.setProperty('--rail-bottom',gap+'px');
  rail.classList.toggle('shortRail',p.top-map.top<410)
 }
 const observer=new ResizeObserver(space);observer.observe(panel);observer.observe($('#map'));if(rail.offsetParent)observer.observe(rail.offsetParent);space()
}

function mount(){
 source=$('#view');
 const host=source.parentElement;
 root=el('div',host,'');root.id='seaZone';
 layer=el('canvas',root,'');c=layer.getContext('2d');
 const mail=button($('#camera'),'',()=>navigator.userAgent.includes('MulgyeolAndroid/')?location.assign('/mulgyeol/mailbox'):letters(),'icon glass');
 mail.id='mgShout';mail.title='윤슬톡';mail.setAttribute('aria-label',mail.title);
 mail.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="rotate(27 32 32)"><path d="M26 12h12v7c0 2 1 3 3 5l4 5v19c0 4-3 7-7 7H26c-4 0-7-3-7-7V29l4-5c2-2 3-3 3-5Z" fill="#b2e8df" stroke="#329e9a" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 12h16v5H24z" fill="#66c4b7" stroke="#329e9a" stroke-width="2"/><path d="M27 7h10v6H27z" fill="#d5a46d" stroke="#9e754d" stroke-width="1.6"/><path d="M23 28c1-3 2-4 4-5M23 33v11" fill="none" stroke="#f5ffff" stroke-width="3" stroke-linecap="round"/><path d="M29 27h8v18h-8z" fill="#fff4d8" stroke="#d6bc89" stroke-width="1.2"/><path d="M30 31h6M30 35h6" fill="none" stroke="#c4a875" stroke-width="1" stroke-linecap="round"/><path d="M25 49c4 2 10 2 14 0" fill="none" stroke="#69c5b9" stroke-width="2" stroke-linecap="round"/></g></svg>';
 launch=button($('#camera'),'',home,'icon glass launch');
 arrangeRail(mail);
 if(navigator.userAgent.includes('MulgyeolAndroid/')){
  D.body.classList.add('mgAndroid');
  const nav=el('nav',host,'mgAppBottom');nav.setAttribute('aria-label','앱 빠른 메뉴');
  const icons={
   play:'<path fill="#45dcc8" d="M8 6h12q4 0 5 8l1 6q0 6-6 1l-3-3h-6l-3 3q-6 5-6-1l1-6q1-8 5-8Z"/><path d="M7 12h6m-3-3v6m8-2h.1m3-3h.1"/>',
   bottle:'<defs><clipPath id="talkCut"><circle cx="14" cy="14" r="14"/></clipPath></defs><image href="/mulgyeol/talk_logo.png?v=talk25" width="28" height="28" clip-path="url(#talkCut)"/>',
   shout:'<path fill="#68e3cf" d="M8 4h12q6 0 6 6v5q0 6-6 6h-7l-7 4 1-4q-5-1-5-6v-5q0-6 6-6Z"/><path stroke-width="3" d="M9 13h.1m5 0h.1m5 0h.1"/>',
   tools:'<path fill="#c2b6ff" d="m3 6 7-3 8 3 7-3v18l-7 3-8-3-7 3Zm7-3v18m8-15v18"/><circle fill="white" cx="16" cy="11" r="6"/><path stroke-width="3" d="m20 16 5 6"/>'
  };
  for(const [label,icon,action] of [
   ['바다에서 놀기','play',()=>launch.click()],
   ['한마디 남기기','shout',()=>{const target=D.querySelector('#mgShoutEntry');if(target)target.click();else location.assign('/mulgyeol/public-shout?'+region)}],
   ['윤슬톡','bottle',()=>mail.click()],
   ['지도 도구','tools',()=>D.querySelector('.mapMore')?.click()]
  ]){const b=button(nav,'',action);b.type='button';b.title=label;b.setAttribute('aria-label',label);b.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true">'+icons[icon]+'</svg>';el('span',b,'dockLabel').textContent=({play:'바다 놀이',bottle:'윤슬톡',shout:'한마디',tools:'지도 도구'})[icon];if(icon==='tools'){b.classList.add('mapToggle');b.setAttribute('aria-expanded','false')}if(icon==='bottle'){const badge=el('span',b,'mgMailCount');badge.hidden=true;const update=n=>{n=Math.max(0,Number(n)||0);badge.hidden=!n;badge.textContent=n>99?'99+':String(n);b.setAttribute('aria-label',label+(n?' · 읽지 않은 답장 '+n+'개':''))};window.__setBottleUnread=update;update(window.__bottleUnread||0)}}

 }
 launch.title='바다에서 놀기';launch.setAttribute('aria-label',launch.title);launch.insertAdjacentHTML('afterbegin',helm('Launch'));
 veil=el('div',root,'veil');veil.hidden=true;veil.onclick=stop;
 menu=el('section',root,'panel');menu.setAttribute('role','dialog');bar=el('div',root,'bar');toast=el('div',root,'toast');
 close=button(root,'',()=>stop(),'exit');close.innerHTML=cross;close.setAttribute('aria-label','체험 종료');close.title='체험 종료';
 for(let n of [menu,bar,toast,close])n.hidden=true;
 D.addEventListener('keydown',e=>{if(D.querySelector('#seaSnapshot,.catchCoasts'))return;
 if(e.key==='Escape'&&result){e.preventDefault();root.querySelector('.fishnetBack')?.click();return}
 if(e.key==='Escape'&&(mode||!menu.hidden)){
  if(!menu.hidden&&menu.querySelector('.detail'))menu.querySelector('.back').click();else stop()
 }});
 D.addEventListener('fullscreenchange',()=>{if(!D.fullscreenElement&&mode==='rest')stop()});
}
function stop(){
 D.querySelector('#seaSnapshot')?.remove();D.body.classList.remove('seaPhoto');mix?.close();mix=null;
 freeSkin();
 restWeather=null;clearTimeout(castTimer);
 fishingSoundCleanup?.();fishingSoundCleanup=null;fishingWaves?.pause();fishingWaves=null;root.querySelector('.fishingSound')?.remove();root.querySelector('.fishingClock')?.remove();D.querySelector('.catchCoasts')?.remove();root.querySelector('.fishTravel')?.remove();
 scope.cleanup?.();scope.cleanup=null;
 veil.hidden=true;root.querySelector('.fishnet')?.remove();result?.remove();result=null;bend=0;aimX=.5;menu.classList.remove('helmMenu','journal');bar.className='bar';root.querySelector('.tidal')?.remove();delete bar.dataset.step;mode='';loop=()=>{};clearInterval(poll);clearTimeout(timer);audio?.close();audio=null;
 if(boat)boat.visible=false;
 root.querySelector('.pyroTools')?.remove();root.querySelector('.rodPicker')?.remove();root.querySelector('.castGestureHint')?.remove();root.querySelector('.wishMessage')?.remove();layer.onpointermove=layer.onlostpointercapture=layer.onpointerdown=layer.onpointerup=layer.onpointercancel=null;layer.style.pointerEvents='none';
 D.body.classList.remove('seaPlaying','seaMenu','seaFishing');shot=false;menu.hidden=close.hidden=bar.hidden=toast.hidden=true;
 launch.hidden=false;bar.replaceChildren();if(D.fullscreenElement===root.parentElement&&root.dataset.full){delete root.dataset.full;D.exitFullscreen().catch(()=>{})}
}
function pinMap(){
 const top=D.querySelector('#map')?.getBoundingClientRect().top;
 if(Number.isFinite(top)&&Math.abs(top)>1)window.scrollBy({top,behavior:'instant'})
}
function start(id,hint){
 stop();pinMap();mode=id;started=now();launch.hidden=true;close.hidden=false;layer.style.pointerEvents='auto';D.body.classList.add('seaPlaying');if(hint)note(hint)
}
function action(label,fn){
 bar.hidden=false;
 if(label==='촬영'||label==='사진 저장'){const b=button(bar,'',fn,'shutter');b.innerHTML=icon(3);b.setAttribute('aria-label',label);return b}
 return button(bar,label,fn,'primary')
}
function page(title){
 stop();pinMap();veil.hidden=false;menu.setAttribute('aria-label',title);D.body.classList.add('seaMenu');menu.replaceChildren();menu.hidden=false;launch.hidden=true;
 const line=el('div',menu,'line');el('h2',line,'').textContent=title;
 if(title!=='바다에서 놀기'){
 const back=button(line,'',home,'back');back.setAttribute('aria-label','체험 목록');
 back.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>'
 }
 const dismiss=button(line,'',stop);dismiss.innerHTML=cross;dismiss.setAttribute('aria-label','닫기');menu.scrollTop=0;
}
function text(t,parent=menu){el('p',parent,'').textContent=t}
function group(title,items){
 el('h3',menu,'').textContent=title;
 const grid=el('div',menu,'grid');for(let [name,fn] of items)button(grid,name,fn)
}
const glyphs=[
'M4 21 15 3Q21 2 21 10V16Q21 21 17 19L16 16 18 17 M6 16a2.5 2.5 0 1 0 .1 0',
'M9 20 3 12C-2 2 25-2 21 12L15 20ZM12 18V5M10 18 6 7M14 18 18 7M8 21h8',
'M2 15Q4 6 11 6L9 3Q14 3 15 6Q20 6 22 11L18 10Q14 9 11 13L13 15 8 14 5 18 6 21 2 20 1 17 3 17ZM17 8h.2',
'M3 7H7L9 4H15L17 7H21V20H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0M18 10h1',
'M2 9 18 3 21 10 4 14ZM6 8 8 13M15 5 17 11M12 12V16M8 21 12 15 16 21',
'M2 8Q8 8 12 14Q13 7 22 5Q16 9 15 15L18 17Q12 18 9 14Z',
'M12 22V13M12 3V6M3 12H6M18 12H21M5 5 8 8M16 8 19 5M16 16 19 19M8 16 5 19M12 10v1',
'M5 3H18Q20 3 20 5V21H5ZM5 3V21M8 17H16M16 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0M8 10H16M12 6V14',
'M2 12Q9 2 17 10L22 7V17L17 14Q10 22 2 12ZM7 11h.4M12 8Q9 12 12 16',
'M15 3 21 9M17 5 12 10 8 10 2 16 8 22 14 16 14 12 19 7M6 13 11 18M16 2 22 8',
'M16 2 18 6 23 7 19 10 20 15 16 13 12 15 13 10 9 7 14 6ZM3 17 8 12M7 21 11 17M2 12 5 9',
'M3 16V12a9 9 0 0 1 18 0V16M3 13H7V20H3ZM17 13H21V20H17Z',
'M12 17C4 15 3 3 12 3S20 15 12 17L10 19H14L12 17Q9 21 12 22M8 9Q8 7 10 6',
'M2 11 10 10 7 3H10L15 10H20Q24 12 20 14H15L10 21H7L10 14 2 13Z',
'M6 3H18Q20 3 20 6V17H4V6Q4 3 6 3ZM4 6H20M4 12H20M12 6V12M8 17 5 21M16 17 19 21M8 15H9M15 15H16',
'M3 12H21L18 18H6ZM6 12V7H18V12M10 7V4H14V7M2 21Q5 19 8 21T14 21 21 21',
'M21 11a9 9 0 1 1-18 0 9 9 0 1 1 18 0M6 22 12 11 18 22M3 11H21M12 2V11M6 5 18 17M18 5 6 17',
'M2 13Q9 17 22 10L19 16Q13 21 5 18ZM6 11V7M11 12V6M16 10V5M8 21H16',
'M2 12Q12 17 22 12L18 19H6ZM4 12 12 3 20 12M12 3V14',
'M12 8a3 3 0 1 1 0-6 3 3 0 1 1 0 6ZM12 8V21M8 11H16M3 14Q4 20 12 21 20 20 21 14M2 17 3 14 6 15M18 15 21 14 22 17'
];
function icon(i){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="'+glyphs[i]+'"/></svg>'}
function helm(id,n=8){
 if(id!=='Drive'){
 const isMenu=id==='Menu',r=isMenu?80:67,stroke=isMenu?2:14;
 let base='<svg aria-hidden="true" viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="'+stroke+'"><circle r="'+r+'"/><circle r="'+(isMenu?32:17)+'"/>';
 if(isMenu)base+='<circle r="72" stroke-width="1.4" stroke-dasharray=".2 4.51"/>';
 for(let i=0;i<n;i++)base+='<path transform="rotate('+360*i/n+')" d="M0 -'+(isMenu?32:17)+'V-92"/>';
 return base+'</svg>'
 }
 const wood='url(#wood'+id+')',gold='url(#gold'+id+')';
 let svg='<svg aria-hidden="true" viewBox="-100 -100 200 200"><defs><linearGradient id="wood'+id+'"><stop stop-color="#562a17"/><stop offset=".27" stop-color="#d79251"/><stop offset=".5" stop-color="#aa5f2f"/><stop offset="1" stop-color="#502310"/></linearGradient><linearGradient id="gold'+id+'" x2=".5" y2="1"><stop stop-color="#fff5c1"/><stop offset=".5" stop-color="#da9e47"/><stop offset=".8" stop-color="#fff0ac"/><stop offset="1" stop-color="#b37336"/></linearGradient></defs>';
 for(let i=0;i<n;i++)svg+='<g transform="rotate('+360*i/n+')"><path fill="'+wood+'" stroke="#472013" d="M-6 0V-22Q-2-34-5-50V-74Q-12-99 0-99T5-74V-50Q2-34 6-22V0Z"/><path stroke="'+gold+'" stroke-width="4" d="M-6-78H6M-6-53H6M-7-23H7"/></g>';
 for(let [r,color,width] of [[66,'#432116',17],[66,gold,15],[66,wood,10],[66,'#fcbe6966',1],[20,gold,6]])svg+='<circle r="'+r+'" fill="'+(r===20?'#0c3248':'none')+'" stroke="'+color+'" stroke-width="'+width+'"/>';
 for(let i=0;i<n;i++)svg+='<circle transform="rotate('+360*i/n+')" cy="-66" r="3" fill="'+gold+'"/>';
 return svg+'<path fill="#ffcf70" d="M0-14 4-3 14 0 4 3 0 14-4 3-14 0-4-3Z"/><circle r="3" fill="#96421b"/></svg>'
}
let selected=0;
function home(){
 loadArt();page('바다에서 놀기');menu.classList.add('helmMenu');
 el('small',menu.querySelector('h2'),'').textContent=regions[region];

 const settings=button(menu.querySelector('.line'),'',soundSettings);
 settings.setAttribute('aria-label','소리와 진동');settings.title='소리와 진동';
 settings.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="18" r="2"/></svg>';
 settings.parentNode.insertBefore(settings,settings.previousElementSibling);
 const sets=[
 ['바다 탐험',0,[['유람선 운전',()=>ride('boat')],['갯벌체험',dig],['생물 관찰',watch],['사진 찍기',photo],['망원경',()=>ride('scope')],['먹이 주기',feed],['불꽃놀이',()=>fire(false)]]],
 ['나의 항해',7,[['여행 여권',passport],['수집 도감',album],['한마디',()=>{stop();const shout=$('#mgShoutEntry');if(shout)shout.click();else location.assign('/mulgyeol/public-shout?'+region)}],['별똥별 소원',wish],['힐링 모드',rest],['풍선 터뜨리기',balloons]]]
 ];
 if(region==='incheon')sets.push(['월미도',13,[['바다열차',()=>ride('rail')],['영종도행',()=>ride('ferry')],['관람차',()=>{stop();window.WolmiPark?.open('ride');if($('#wm-park')?.open)add('stamps','월미도 관람차')}],['디스코팡팡',()=>ride('disco')],['바이킹',()=>ride('swing')]]]);
 const tabs=el('div',menu,'tabs'),deck=el('div',menu,'wheelDeck');
 function show(k){
 selected=k;
 Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)));
 const [,index,allItems]=sets[k];
 const hub=k===0?['바다낚시',fish,0]:k===1?['여행 여권',passport,7]:allItems.find(item=>item[0]==='관람차');
 const items=allItems.filter(item=>item!==hub&&item[0]!==hub[0]),n=items.length;
 deck.innerHTML=helm('Menu',n);

 items.forEach(([title,fn],i)=>{
 const angle=i*pi*2/n,b=button(deck,'',fn);
 b.innerHTML=(title==='유람선 운전'?miniature(19):title==='한마디'?'<svg viewBox="0 0 48 48" width="40" height="40"><path fill="#ec6860" d="M5 21Q5 7 24 7T43 21Q43 35 23 35L12 42 14 33Q5 31 5 21"/><path stroke="white" stroke-width="4" stroke-linecap="round" d="M15 21h.1M24 21h.1M33 21h.1"/></svg>':miniature(index+allItems.indexOf(items[i])+(index===13?1:0)))+'<span>'+title+'</span>';
 if(title.length>=7)b.lastChild.className='wide';
 b.style.left=50+36.6*sin(angle)+'%';b.style.top=50-36.6*cos(angle)+'%';
 });
 button(deck,'',hub[1],'hub'+(hub[0]==='관람차'?' wheelHub':'')).innerHTML=miniature(hub[2]??16)+'<span>'+hub[0]+'</span>'
 }
 sets.forEach(([name],k)=>button(tabs,name,()=>show(k)));
 show(selected%sets.length)
}
let rudder=0,steer,meter;
function bridge(){
 bar.hidden=false;bar.classList.add('bridge');rudder=0;
 steer=button(bar,'',null,'steer');steer.innerHTML=helm('Drive');
 steer.setAttribute('aria-label','조타륜 · 드래그 또는 좌우 방향키');
 const dial=el('div',bar,'dial');meter=el('span',dial,'');el('small',dial,'').textContent='KNOTS';
 const box=el('div',bar,'telegraph');el('span',box,'').textContent='속도';
 const lever=el('input',box,'');lever.type='range';lever.min=0;lever.max=8;lever.step=.25;lever.value=0;lever.setAttribute('aria-label','유람선 속도');
 lever.oninput=()=>mix.drive(speed=Number(lever.value));
 button(box,'정지',()=>{lever.value=0;speed=0;mix.drive(0);turn(0)});
 function turn(value){
 rudder=clamp(value,-1,1);
 steer.firstChild.style.transform='rotate('+rudder*125+'deg)'
 }
 let last;
 const angle=e=>{const r=steer.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
 steer.onpointerdown=e=>{steer.setPointerCapture(e.pointerId);last=angle(e);steer.firstChild.style.transition='none'};
 steer.onpointermove=e=>{
 if(!steer.hasPointerCapture(e.pointerId))return;
 const a=angle(e),d=a-last;last=a;turn(rudder+Math.atan2(sin(d),cos(d))/2.18)
 };
 steer.onlostpointercapture=steer.onkeyup=steer.onblur=()=>{steer.firstChild.style.transition='transform .28s';turn(0)};
 steer.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}};
 note('속도 레버를 올리고 키를 돌려 보세요')
}
function passport(){
 notebook('여행 여권','대한민국 해안 여행',Object.values(regions).filter(v=>book.stamps.includes(v)).length,13);
 text('도장을 누르면 해당 해안으로 이동해요.');
 const grid=el('div',menu,'catalog');
 Object.entries(regions).forEach(([k,v],i)=>{
 const visited=book.stamps.includes(v),a=el('a',grid,'seal'+(visited?' ink':''));
 a.href='/mulgyeol/'+k+'/';a.innerHTML=miniature([16,1,0,4,15,1,5,6,3,8,19,15,2][i])+'<span>'+v+'</span>'+(visited?'<span class="passportSeal" aria-hidden="true"><i>윤슬톡</i><b>방문 완료</b><i>★ 해안 여행 ★</i></span>':'');a.title=visited?'방문 완료':'아직 방문하지 않은 해안';a.setAttribute('aria-label',v+' · '+a.title)
 });
 const sunrise=Object.values(regions).filter(v=>book.stamps.includes(v+' 일출'));
 text('전국 일출  '+sunrise.length+' / 13 · '+(sunrise.join(' · ')||'해 뜨는 시각에 방문해 보세요'));
 el('h3',menu,'').textContent='체험 스탬프';
 text('광안리 불꽃쇼는 매일 오후 9시, 해운대 드론쇼는 매일 오후 8시에 시작해요. 명소 보기에서 다시 보기도 할 수 있어요.');
 const stamps=el('div',menu,'grid');
 for(const name of ['월미도 관람차','광안리 불꽃쇼','해운대 드론쇼','제부도 바닷길','시화 조개 채집','제주 돌고래','전국 일출','영종도 도착','갈매기 친구','풍선 명사수','낚시 성공','해변 탐험가','소원을 담은 별']){
 const ok=book.stamps.includes(name),stamp=el('div',stamps,'stamp'+(ok?' done':''));
 stamp.setAttribute('aria-label',name+' · '+(ok?'완료':'미완료'));
 const mark=el('span',stamp,'missionMark');el('small',mark,'').textContent=ok?'윤슬톡 · MISSION':'체험 전';el('strong',mark,'').textContent=name;el('small',mark,'').textContent=ok?'★ 완료 ★':'도전해 보세요'
 }
}
// Keep development previews isolated from the public community database.
const api=D.currentScript?.dataset.seaApi||(['mulgyeolmap.com','www.mulgyeolmap.com'].includes(location.hostname)?'https://mulgyeol-sea.bongarus.workers.dev':'');
async function remote(path,data){
 const res=await fetch(api+path,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{});
 if(!res.ok)throw Error(res.status===429?'rate':'service');
 return res.json()
}
const shells=['소라','가리비','조약돌','진주','불가사리','유리구슬','산호 조각','꽃게','망둥어'];
const legendary={jeju:'초대형 참다랑어'};
const rare=['초대형 참다랑어','황금참돔','진주','유리구슬','황금 돌고래','고래'];
const pictures=new Map();
const illustrations='숭어 우럭 광어 고등어 삼치 망둥어 농어 꽃게 돌돔 벵에돔 참돔 전갱이 문어 가자미 오징어 감성돔 황금참돔 가리비 소라 불가사리'.split(' ');
// Bounds of the painted specimens, in source pixels. Keep their natural proportions.
const frames=[
 [1,87,284,152],[286,68,276,174],[563,61,270,195],[836,88,286,146],
 [1,374,282,106],[286,348,276,157],[563,349,275,151],[841,319,271,213],
 [1,591,283,201],[285,602,277,180],[563,586,273,200],[838,610,284,166],
 [1,838,283,228],[285,860,277,194],[563,838,270,235],[835,851,287,207],
 [1,1134,284,215],[287,1129,267,230],[567,1112,261,259],[839,1103,283,265]
];
const atlas=new Image();
function loadArt(){
 if(!atlas.src)atlas.src='/mulgyeol/marine-life.webp'
}
function painted(index){
 const [x,y,width,height]=frames[index],canvas=D.createElement('canvas');
 canvas.width=width;canvas.height=height;
 const draw=()=>canvas.getContext('2d').drawImage(atlas,x,y,width,height,0,0,width,height);
 loadArt();
 if(atlas.complete&&atlas.naturalWidth)draw();else atlas.addEventListener('load',draw,{once:true});
 return canvas
}
function plate(name){
 if(pictures.has(name))return pictures.get(name);
 const index=illustrations.indexOf(name==='초대형 참다랑어'?'삼치':name);
 if(index>=0){const img=painted(index);pictures.set(name,img);return img}
 const canvas=D.createElement('canvas');canvas.width=288;canvas.height=176;
 const g=canvas.getContext('2d');g.scale(2,2);
 const path=(d,fill,stroke,width=1.6)=>{
 const p=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(p)}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.lineJoin=g.lineCap='round';g.stroke(p)}
 };
 const oval=(x,y,a,b,color)=>{g.fillStyle=color;g.beginPath();g.ellipse(x,y,a,b,0,0,2*pi);g.fill()};
 const n=shells.indexOf(name);
 oval(72,76,46,3,'#16405518');
 if(n===6){
 for(const d of ['M72 70V19M72 56Q39 54 40 26M72 45Q101 44 101 21M52 49V32M91 42L108 39M72 34L59 20']){path(d,null,'#a93632',11);path(d,null,'#ff8461',8)}
 }else{
 const f=g.createRadialGradient(62,34,1,72,46,34);
 [n===2?['#bbd4c7','#879b99','#404f5e']:n===3?['white','#ffe8d9','#a78eb0']:['#ccffff','#3ad3d6','#125f9d']][0].forEach((v,i)=>f.addColorStop(i/2,v));
 oval(72,46,33,n===2?22:32,f);oval(61,35,7,4,'#ffffffad')
 }
 pictures.set(name,canvas);return canvas
}
function illustration(parent,name,isTreasure=false){
 const canvas=plate(name);
 const img=el('img',parent,'specimen');img.alt=name;
 if(isTreasure){
  if(!shoreArt.src)shoreArt.src='/mulgyeol/shore-life.webp';
  const showTreasure=()=>{const item=treasure(name);img.src=item.dataset.url||(item.dataset.url=item.toDataURL())};
  if(shoreArt.naturalWidth)showTreasure();else shoreArt.addEventListener('load',showTreasure,{once:true});
  return
 }
 const show=()=>{img.src=canvas.dataset.url||(canvas.dataset.url=canvas.toDataURL())};
 if((illustrations.includes(name)||name==='초대형 참다랑어')&&(!atlas.complete||!atlas.naturalWidth))atlas.addEventListener('load',show,{once:true});
 else show()
}
function rankRow(parent,position,name,place,cm,kg){
 const row=el('div',parent,'rank');el('b',row,'').textContent=position+'위';
 if(illustrations.includes(name)||name==='초대형 참다랑어')illustration(row,name);
 const item=el('div',row,'');item.textContent=name;
 el('small',item,'').textContent=place+(kg?' · '+kg+' kg':'');
 el('strong',row,'').textContent=cm+' cm'
}
function notebook(title,caption,amount,total){
 page(title);menu.classList.add('journal');
 const head=el('div',menu,'cover');head.innerHTML=miniature(title==='여행 여권'?7:8)+'<div><b>'+caption+'</b><small>윤슬톡　·　'+regions[region]+'</small></div><strong>'+amount+' / '+total+'</strong>';
 const progress=el('progress',menu,'');progress.max=total;progress.value=amount
}
function lockMark(parent){
 const lock=el('span',parent,'lockMark');lock.setAttribute('aria-label','잠김');lock.setAttribute('role','img');
 lock.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>'
}
function arrow(parent,dir,title,fn){
 const b=button(parent,'',fn,'stepView');b.setAttribute('aria-label',title);
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="'+(dir<0?'m15 6-6 6 6 6':'m9 6 6 6-6 6')+'"/></svg>';return b
}
function album(){
 const names=[...new Set(Object.values(species).join(' ').split(' ')),'황금참돔',...Object.values(legendary)];
 const best=new Map();
 for(const f of book.fish)if(!best.has(f.name)||best.get(f.name).cm<f.cm)best.set(f.name,f);
 notebook('수집 도감','바다 생물 기록',best.size,names.length);
 const tabs=el('div',menu,'tabs'),content=el('div',menu,'');
 function detail(name,tile,treasure){
  const offset=menu.scrollTop,f=best.get(name);
  const card=el('div',menu,'detail'),back=menu.querySelector('.back');
  const hidden=[tabs,content,menu.querySelector('.cover'),menu.querySelector('progress')];
  hidden.forEach(n=>n.hidden=true);
  const head=el('div',card,'exhibit');
  el('small',head,'').textContent=(name==='초대형 참다랑어'?'✦ 전설 · 초대형':(rare.includes(name)?'희귀 · ':'')+(treasure?'해변 보물':'바다 생물')+'　'+String((treasure?shells:illustrations).indexOf(name)+1).padStart(2,'0'));
  if(tile.classList.contains('missing')){head.classList.add('locked');lockMark(head)}
  illustration(head,name,treasure);
  el('h2',card,'').textContent=name;
  if(treasure){
   text(book.finds.includes(name)?'해변에서 '+(book.gathered?.[name]||1)+'회 채집했어요.':'갯벌체험에서 갯벌 사이로 살짝 드러나는 보물을 찾아보세요.',card);
   button(card,'갯벌체험',dig,'primary go')
  }else{
   const locations=Object.keys(regions).filter(k=>name==='황금참돔'||legendary[k]===name||species[k].split(' ').includes(name));
   if(name==='초대형 참다랑어')text('제주 바다에서 극히 드물게 입질해요. 힘이 매우 강해 줄을 끊고 달아나기 쉬워요.',card);
   if(f){
    text('누적 '+book.fish.filter(v=>v.name===name).length+'마리 · 개인 최고 기록'+(f.place?' · '+f.place:''),card);
    measure(card,f)
   }
   el('h3',card,'').textContent='게임에서 만날 수 있는 해안';
   const shores=el('div',card,'shores');
   for(const key of locations){
    const a=el('a',shores,key===region?'current':'');
    a.href='/mulgyeol/'+key+'/';a.textContent=regions[key];
    if(key===region){a.textContent+=' · 현재';a.removeAttribute('href')}
   }
   if(locations.includes(region))button(card,'여기서 낚시하기',fish,'primary go')
  }
  menu.scrollTop=0;
  back.setAttribute('aria-label','도감 목록');back.focus({preventScroll:true});
  back.onclick=()=>{
   card.remove();hidden.forEach(n=>n.hidden=false);menu.scrollTop=offset;
   back.onclick=home;back.setAttribute('aria-label','체험 목록');tile.focus({preventScroll:true})
  }
 }

 function show(index){
 Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 content.replaceChildren();
 const collected=shells.filter(n=>book.finds.includes(n)).length;
 const count=[best.size,collected,book.photos.length,book.fish.filter(f=>f.month===month()).length][index];
 const limit=[names.length,shells.length,6,0][index];
 menu.querySelector('.cover b').textContent=['바다 생물 기록','해변 보물 기록','최근 촬영 사진','이달의 낚시 기록'][index];
 menu.querySelector('.cover strong').textContent=limit?count+' / '+limit:count+'마리';
 const prog=menu.querySelector('progress');prog.hidden=!limit;prog.max=limit||1;prog.value=count;
 if(index===3){
 const rows=el('div',content,'');
 text('이달의 내 기록',rows);
 const top=book.fish.filter(f=>f.month===month()).sort((a,b)=>b.cm-a.cm).slice(0,5);
 if(!top.length)text('첫 물고기를 낚아 기록을 남겨보세요.',rows);
 top.forEach((f,i)=>rankRow(rows,i+1,f.name,f.place,f.cm,f.kg));
 if(api){
 el('h3',rows,'').textContent='전국 최대어 · 이번 달';
 remote('/scores').then(data=>data.length?data.forEach((r,i)=>rankRow(rows,i+1,r.fish,regions[r.coast],r.cm)):text('이번 달 첫 기록을 남겨보세요.',rows)).catch(()=>text('순위를 불러오지 못했어요',rows))
 }
 return
 }
 if(index===2){
 const encounters=book.finds.filter(f=>!shells.includes(f));
 text(encounters.join(' · ')||'생물 관찰에서 출현 장면을 촬영해 보세요.',content);
 if(book.photos.length){
  const rail=el('div',content,'snapshots');
  for(const src of book.photos){const img=el('img',rail,'');img.src=src;img.alt='바다 사진'}
  const nav=el('div',content,'photoNav'),turn=d=>rail.scrollBy({left:d*rail.clientWidth,behavior:'smooth'});
  const prev=arrow(nav,-1,'이전 사진',()=>turn(-1)),counter=el('output',nav,''),next=arrow(nav,1,'다음 사진',()=>turn(1));
  rail.onscroll=()=>{const i=Math.round(rail.scrollLeft/rail.clientWidth);prev.disabled=!i;next.disabled=i===book.photos.length-1;counter.textContent=(i+1)+' / '+book.photos.length};
  rail.onscroll()
 }
 text('사진은 이 브라우저에만 최근 6장까지 보관해요.',content);
 button(content,'사진 찍기',photo,'primary');return
 }
 button(content,index?'갯벌체험':'바다낚시',index?dig:fish,'primary go').insertAdjacentHTML('afterbegin',icon(index));
 if(!index){
  const ports=el('details',content,'portBook');
  const rows=Object.entries(species).map(([key,stock])=>{
   const list=stock.split(' '),caught=new Set(book.fish.filter(f=>f.place===regions[key]).map(f=>f.name));
   return [key,list,list.filter(n=>caught.has(n)).length]
  });
  el('summary',ports,'').textContent='해안별 어종　'+rows.filter(([,list,count])=>count===list.length).length+' / '+rows.length+'곳 완료';
  for(const [key,list,count] of rows){
   const a=el('a',ports,count===list.length?'collected':'');a.href='/mulgyeol/'+key+'/';
   a.textContent=regions[key]+'　'+count+'/'+list.length+'종'+(key===region?' · 현재':'　›');
   const line=el('small',ports,'');line.style.cssText='display:block;padding:4px 10px 12px;line-height:1.6';line.textContent=list.join(' · ');
   if(key===region)a.removeAttribute('href');
  }
 }
 const list=el('div',content,'catalog'),counts=new Map();
 for(const f of book.fish)counts.set(f.name,(counts.get(f.name)||0)+1);
 const found=n=>index?book.finds.includes(n):best.has(n);
 const local=n=>species[region].split(' ').includes(n);
 const endemic=n=>Object.values(species).filter(row=>row.split(' ').includes(n)).length===1;
 const score=n=>Number(local(n))*8+Number(endemic(n))*4+Number(found(n));
 for(const name of [...(index?shells:names)].sort((a,b)=>score(b)-score(a))){
 const tile=button(list,'',()=>detail(name,tile,index===1),'tile'+(found(name)?'':' missing')+(name==='초대형 참다랑어'?' legendaryFish':''));
 if(!found(name))lockMark(tile);illustration(tile,name,index===1);
 if(found(name)){
  const line=el('span',tile,'catchCount');
  el('span',line,'inkStamp').textContent='획득';
  line.append(index?(book.gathered?.[name]||1)+'회':counts.get(name)+'마리')
 }
 el('b',tile,'').textContent=(rare.includes(name)?'✦ ':'')+name;
 const f=best.get(name);
 el('small',tile,'').textContent=name==='초대형 참다랑어'?(f?'전설 · '+f.cm+' cm':'전설 · 제주 극희귀'):f?f.cm+' cm · '+f.kg+' kg':index?(found(name)?'채집 완료':rare.includes(name)?'희귀 보물':'미발견'):rare.includes(name)?'전국 · 희귀':local(name)?endemic(name)?'이곳 한정':'이곳에서 출현':regions[Object.keys(species).find(k=>species[k].split(' ').includes(name))]+(endemic(name)?' 한정':' 등')
 }
 }
 ;['어종','보물','사진','순위'].forEach((title,i)=>button(tabs,title,()=>show(i)));show(0)
}
let crank,rig,shaft,tip,fishingCamera,castAt=0,bend=0,aimX=.5,result,wake,seat={},rodSets=[];
const rodStyles=[['바다',0x142d3d,0x296475,0xde9955,0xffb853],['노을',0x8c2937,0xe86152,0x472738,0xffd582],['청록',0x075762,0x35bcae,0x255f57,0xc3f5dc],['골드',0x463820,0xb88c37,0x352f2b,0xffdd75],['라벤더',0x4d3979,0x9674c6,0x453c63,0xe8ceff],['진주',0x46608a,0xd6f5ff,0x353259,0xffcfba],['오로라',0x392b80,0x28ecc7,0x11223d,0xff76c9]];
let nextBreach=0,breach=null;
const fishingDay=t=>new Date(t+32400000).toISOString().slice(0,10);
function dailyFishing(){
 const day=fishingDay(Date.now());
 if(book.lastVisit!==day){
  book.visitStreak=book.lastVisit===fishingDay(Date.now()-86400000)?(book.visitStreak||1)+1:1;
  book.lastVisit=day;book.pearl=true;save()
 }
 const caught=book.fish.filter(f=>f.caughtAt&&Number.isFinite(Date.parse(f.caughtAt))&&fishingDay(Date.parse(f.caughtAt))===day).length;
 if(caught>=3&&!book.aurora){book.aurora=true;save()}
 return {caught,day}
}
let rodChoice=Number.isInteger(book.rod)&&book.rod>=0&&book.rod<rodStyles.length&&(book.rod<5||book.rod===5&&book.pearl||book.rod===6&&book.aurora)?book.rod:0,baitChoice='새우';
const regionalBait={incheon:'지렁이',masian:'지렁이',sihwa:'새우',daebudo:'지렁이',jebudo:'새우',anmyeondo:'지렁이',ganghwa:'지렁이',busan:'떡밥',haeundae:'떡밥',sokcho:'새우',mokpo:'새우',yeosu:'새우',jeju:'떡밥'};
// One tapered carbon blank and polished guide per articulated section.
function rodBlank(K,parent,r,end,color,trim,i){
 const vertices=[],rgb=[],indices=[],paint=new K.Color();
 const put=(x,y,z,col,light=1)=>{
  vertices.push(x,y,z);paint.setHex(col);rgb.push(paint.r*light,paint.g*light,paint.b*light)
 };
 const band=(along,around,draw)=>{
  const offset=vertices.length/3;
  for(let a=0;a<=along;a++)for(let b=0;b<=around;b++){
   draw(a/along,2*pi*b/around,a,b);
   if(a&&b){const k=offset+a*(around+1)+b;indices.push(k-around-2,k,k-1,k-around-2,k-around-1,k)}
  }
 };
 band(36,16,(u,v,a,b)=>{
  const rad=r*(1-u*.0028/(.028-i*.0028));
  const weave=((a+b)%4<2)?.70:1.13;
  const tint=a===2||a===32||a===34?trim:a>=29?0x101820:color;
  put(rad*cos(v),u*end,rad*sin(v),tint,a<29?weave:1)
 });
 const ring=.026-i*.0025;
 band(16,6,(u,v)=>{
  const a=u*2*pi,R=ring+.004*cos(v);
  put(-.045+R*cos(a),end+.004*sin(v),.01+R*sin(a),0xcad7df)
 });
 const geo=new K.Geometry();
 geo.setAttribute('position',new K.Attribute(new Float32Array(vertices),3));
 geo.setAttribute('color',new K.Attribute(new Float32Array(rgb),3));geo.setIndex(indices);geo.computeVertexNormals();
 const mat=new K.Material({vertexColors:true,metalness:.38,roughness:.24,side:2});
 const mesh=new K.Mesh(geo,mat);parent.add(mesh)
}
function buildDetails(group,hull,box,rod,K){
 rodSets=[];
 rodStyles.forEach(([name,dark,light,grip,trim],styleIndex)=>{
 rig=group('fishing-tackle-'+styleIndex,()=>{
 rod(0x162a39,0,-.6,0,0,.47,0,.044);
 rod(grip,0,-.42,0,0,.21,0,.052);
 for(let j=0;j<17;j++){
  const y=-.4+j*.035;
  rod(j%4===0?0x151f2a:dark,0,y,0,0,y+.006,0,.053)
 }
 rod(dark,0,.17,0,0,.45,0,.047);
 for(const y of [.165,.2,.37,.427,.455])rod(trim,0,y,0,0,y+.011,0,.05);
 rod(0x17232d,0,.32,0,-.092,.27,.09,.027);
 hull(dark,-.118,.24,.094,.094,.098,.078);
 rod(0xb4bfcb,-.118,.28,.094,-.118,.445,.094,.036);
 rod(light,-.118,.31,.094,-.118,.425,.094,.079);
 for(let i=0;i<10;i++){
  const y=.33+.008*i;
  rod(i%2?0x88cdb7:0xc9e3d6,-.118,y,.094,-.118,y+.007,.094,.081)
 }
 for(const y of [.305,.414])rod(trim,-.118,y,.094,-.118,y+.016,.094,.089);
 for(let j=0;j<14;j++){
  const a=j*pi/14,b=(j+1)*pi/14;
  rod(0xd5e1e6,-.118+.112*cos(a),.312+.138*sin(a),.094+.07*sin(a),-.118+.112*cos(b),.312+.138*sin(b),.094+.07*sin(b),.005)
 }
 rod(trim,-.16,.24,.094,-.25,.24,.094,.018);
 });
 crank=group('reel-handle',()=>{
  rod(trim,0,0,0,0,-.12,0,.018);hull(dark,0,-.13,0,.038,.056,.038)
 });
 crank.position.set(-.25,.24,.094);crank.visible=true;rig.add(crank);
 shaft=[];
 const segment=.43;
 for(let j=0;j<7;j++){
 const part=group('rod-section',()=>{
 const r=.028-j*.0028;

 rod(trim,0,segment-.035,0,0,segment,0,r+.004);
 rod(0xc4d2da,0,segment-.07,0,-.019-j*.0025,segment,.01,.004)
 });
 rodBlank(K,part,.028-j*.0028,segment,j%2?light:dark,trim,j);
 (j?shaft[j-1]:rig).add(part);part.position.y=j?segment:.47;part.visible=true;shaft.push(part)
 }
 rodSets.push({rig,shaft,crank});
 });
 ({rig,shaft,crank}=rodSets[rodChoice]);
 tip=rig.position.clone();
 wake=group('wake',()=>{
 for(let q of [-1,1])for(let j=0;j<44;j++){
 const d=j/44;
 hull(j%2?0xcfefef:0x86c9da,q*(1.7+3*d+sin(j*17)*.28),0,-1-12*d,.12+.12*sin(j*2),.048,.29)
 }
 });
 for(const id of ['disco','swing','ferry'])seat[id]=group('seat-'+id,()=>{
 const color=id==='disco'?0xe54872:id==='swing'?0xb96530:0x216489;
 const y=-.63,z=-1.37;
 for(let q of [-1,1]){
 rod(0xb0d2d9,q*.49,-1.08,z,q*.49,y,z,.034);
 if(id==='swing')rod(0xe9b152,q*.89,y,z,q*.89,2,z,.045);
 if(id!=='ferry')rod(0x192e40,q*.32,y,z,q*.32,y,-.92,.047)
 }
 rod(color,-2,y,z,2,y,z,.065);rod(0xf9cd78,-2,y-.075,z,2,y-.075,z,.016);
 for(let i=-7;i<=7;i++){
 if(id==='disco')hull(i%2?0xffc63d:0x77f1eb,i*.19,y,z+.063,.026,.026,.026);
 if(id==='swing')box(0x794629,i*.21,-.925,z-.05,.202,.47,.08);
 if(id==='ferry')rod(0xe2f3f5,i*.3,-1,z,i*.3,y,z,.014)
 }
 })
}
function equipment(camera,t){
 const mountOnCamera=g=>{g.position.copy(camera.position);g.quaternion.copy(camera.quaternion)};
 for(const [id,g] of Object.entries(seat)){g.visible=id===mode;if(g.visible)mountOnCamera(g)}
 wake.visible=mode==='boat'&&speed>0;
 if(wake.visible){
 wake.position.set(bx,sea+.12,bz);wake.rotation.y=yaw;
 wake.scale.set(1,1,.45+speed*.085+.05*sin(t*13))
 }
 rodSets.forEach((set,i)=>set.rig.visible=mode==='fish'&&i===rodChoice);
 if(mode!=='fish')return;
 ({rig,shaft,crank}=rodSets[rodChoice]);
 fishingCamera=camera;mountOnCamera(rig);
 const a=clamp((t-castAt)/.65,0,1),s=clamp(camera.aspect,.42,1.6);
 const motion=fish.motion, lift=motion?Math.min(1.08,motion.lift+(motion.kick||0)):0,side=motion?.side||0;
 rig.translateX((.54-side*.07)*s);rig.translateY(-.84+.22*lift);rig.translateZ(-1.34+.12*lift);
 rig.rotateZ((.08+(1-aimX)*.27-side*.18)*s);
 rig.rotateX(result?-.25:-.88+.43*sin(pi*a)+lift*.51);
 shaft.forEach((part,i)=>{
  const flex=.19+i*.245;
  part.rotation.x=-(.023+.205*bend)*flex;
  part.rotation.z=-side*.028*flex*s;
 });
 rig.updateMatrixWorld(true);tip.set(-.045,.43,.01).applyMatrix4(shaft[6].matrixWorld).project(camera)
}
function measure(parent,f){
 const stats=el('div',parent,'stats');
 for(const [name,value,unit] of [['길이',f.cm,'cm'],['무게',f.kg,'kg']]){
 const field=el('div',stats,'');el('small',field,'').textContent=name;el('strong',field,'').textContent=value;field.append(unit)
 }
}
// The line ends at the mouth. Scale the body in map coordinates and let the tail lag behind the lift.
let catchSkin=null,marineTools;
function freeSkin(){
 if(!catchSkin)return;
 const m=catchSkin.mesh;m.parent?.remove(m);m.geometry.dispose();m.material.map.dispose();m.material.dispose();catchSkin=null
}
function liftFish(img,x,y,length,age,swing,anchor){
 const K=marineTools,cam=fishingCamera;
 if(!K?.CanvasTexture||!cam||!atlas.naturalWidth)return false;
 const N=40,M=14,ratio=img.height/img.width;
 if(!catchSkin){
  const uv=[],indices=[],verts=new K.Attribute(new Float32Array(3*2*(N+1)*(M+1)),3);
  for(const side of [1,-1])for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
   const k=uv.length/2;
   uv.push(i/N,1-j/M);
   if(i&&j)indices.push(k-M-2,k-1,k,k-M-2,k,k-M-1)
  }
  const geo=new K.Geometry();geo.setAttribute('position',verts);geo.setAttribute('uv',new K.Attribute(new Float32Array(uv),2));geo.setIndex(indices);
  const map=new K.CanvasTexture(img);map.colorSpace='srgb';
  const material=new K.Material({map,alphaTest:.38,side:2,roughness:.37,metalness:.045,emissive:0x454545,emissiveMap:map});
  const mesh=new K.Mesh(geo,material);mesh.frustumCulled=false;mesh.renderOrder=8;scene.add(mesh);catchSkin={mesh,verts}
 }
 const {mesh,verts}=catchSkin;
 const motion=matchMedia('(prefers-reduced-motion: reduce)').matches?.12:1;
 const burst=motion*(.75*Math.exp(-age*1.18)+.48*Math.pow(Math.max(0,sin(age*3.8-2)),5)*Math.exp(-age*.15)+.045);
 const beat=age*(21+1.8*sin(age*.9)),roll=burst*sin(beat*.54)*.55;
 const chain=[];let X=0,Y=0,Z=0;
 for(let i=0;i<=N;i++){
  const u=i/N,amp=burst*u*u;
  const yaw=amp*1.3*sin(beat-5*u),pitch=amp*.92*cos(beat-4*u);
  const lateral=[-sin(yaw),cos(yaw),0],normal=[-sin(pitch)*cos(yaw),-sin(pitch)*sin(yaw),cos(pitch)];
  chain.push({X,Y,Z,lateral,normal});
  X+=cos(pitch)*cos(yaw)/N;Y+=cos(pitch)*sin(yaw)/N;Z+=sin(pitch)/N
 }
 const head=chain[Math.round(anchor[0]*N)];
 let k=0;
 for(const side of [1,-1])for(let i=0;i<=N;i++){
  const {X,Y,Z,lateral:l,normal:n}=chain[i],u=i/N;
  for(let j=0;j<=M;j++){
   const v=j/M,dy=(anchor[1]-v)*ratio;
   const thickness=side*.088*Math.sqrt(Math.max(0,1-((u-.39)/.43)**2-((v-.5)/.39)**2));
   verts.setXYZ(k++,X-head.X+dy*l[0]+thickness*n[0],Y-head.Y+dy*l[1]+thickness*n[1],Z-head.Z+dy*l[2]+thickness*n[2])
  }
 }
 verts.needsUpdate=true;mesh.geometry.computeVertexNormals();
 const depth=1.55,px=2*depth*Math.tan(cam.fov*pi/360)/h;
 mesh.position.set((x-w/2)*px,(h/2-y)*px,-depth).applyMatrix4(cam.matrixWorld);
 mesh.quaternion.copy(cam.quaternion);mesh.rotateZ(-pi/2-swing+.11*burst*sin(beat-1));mesh.rotateX(roll);
 mesh.scale.setScalar(length*px);return true
}
function inkJet(seed,x,y,t){
 if(t<0||t>3.3)return;
 const r=Math.min(w,h)*.18,X=w*(.35+.3*seed),Y=h*.33;
 const u=clamp(t/.22,0,1),v=clamp((t-.22)/.15,0,1);
 c.save();c.globalAlpha=clamp((3.3-t)*1.25,0,1);
 c.strokeStyle=c.fillStyle='#080714';c.lineCap='round';
 if(v<1){
  c.lineWidth=3+9*u;
  c.beginPath();c.moveTo(x+(X-x)*v,y+(Y-y)*v);
  c.quadraticCurveTo(x+(X-x)*(v+u)/2,y+(Y-y)*(v+u)/2-r*.31*(u-v),x+(X-x)*u,y+(Y-y)*u);c.stroke()
 }
 if(t>.17){
  const a=t-.17,R=r*(1-Math.exp(-a*18));
  c.translate(X,Y);c.beginPath();
  for(let i=0;i<=96;i++){
   const theta=i*pi/48,rho=R*(.84+.16*sin(7*theta+seed)+.1*cos(13*theta));
   c.lineTo(rho*cos(theta),rho*sin(theta)*.78)
  }
  c.fill();
  for(let i=0;i<29;i++){
   let angle=i*2.4+seed,d=R*(.9+.85*sin(i*17)**2);
   c.beginPath();c.arc(d*cos(angle),d*sin(angle)*.85+a*a*(i%5),R*(.026+.08*(i%4)/3),0,2*pi);c.fill()
  }
  for(let i=0;i<7;i++){
   let dx=R*(i-3)*.19,dy=R*.36;
   let fall=Math.max(0,a-.065*(i%3)),bottom=dy+R*(.6+fall*fall*(.15+.44*sin(i*7+seed)**2));
   c.lineWidth=R*(.065+.07*cos(i*4)**2);
   c.beginPath();c.moveTo(dx,dy);c.quadraticCurveTo(dx+4,dy+R*.28,dx,bottom);c.stroke();
   c.beginPath();c.arc(dx,bottom,c.lineWidth*.71,0,2*pi);c.fill()
  }
 }
 c.restore()
}
function showCatch(f,origin,age,ink){
 const fish=plate(f.name),rise=clamp(age/1.06,0,1),ease=1-(1-rise)**3;
 const small=h<390,room=Math.min(h*(small?.45:.48),w*.66);
 const length=room*(.36+.64*clamp((f.cm-12)/96,0,1));
 const crab=f.name==='꽃게'||f.name==='문어',squid=f.name==='오징어';
 const aspect=fish.height/fish.width;
 const pivot=crab?[.5,.12]:squid?[.96,.08]:[.046,.54];
 const swing=.15*sin(4.2*age)*Math.exp(-age*.42)+.045*sin(age*2.2);
 const twitch=sin(15*age)*(.16*Math.exp(-age*.7)+.038*Math.pow(Math.max(0,sin(age*2.4)),4));
 const tx=w*(1+tip.x)/2,ty=h*(1-tip.y)/2;
 const targetX=w*.5+swing*length*.42;
 const targetY=h*.47-length*(crab?.38*aspect:squid?.55:.44);
 const x=origin.x*w*(1-ease)+targetX*ease;
 const y=origin.y*h*(1-ease)+targetY*ease-sin(rise*pi)*h*.045+sin(age*2.8)*2;
 c.save();c.lineWidth=1.4;c.strokeStyle='#f2ffffe6';c.shadowColor='#001e38';c.shadowBlur=3;
 c.beginPath();c.moveTo(tx,ty);c.lineTo(x,y);c.stroke();
 const size=length;
 if(crab||squid||!liftFish(fish,x,y,length,age,swing,pivot)){
  c.save();c.translate(x,y);c.rotate((crab?0:squid?-.96:1.46)+swing+twitch);
  c.drawImage(fish,-size*pivot[0],-size*aspect*pivot[1],size,size*aspect);c.restore()
 }
 c.shadowBlur=0;
 for(let i=0;i<22;i++){
  const u=age*1.38-i*.018;if(u<0||u>1)continue;
  c.globalAlpha=1-u;dot(origin.x*w+sin(i*19)*u*room*.54,origin.y*h-4*u*(1-u)*room*(.08+.21*(i%5)/5),1+i%3,'#e5ffff')
 }
 for(let i=0;i<5;i++){
  const u=(age*.75+i*.38)%1;
  c.globalAlpha=.86*(1-u)*ease;
  dot(x+sin(i*11)*length*.10,y+size*(crab?aspect*.78:.75)+u*u*room*.7,1.7,'#dcffff')
 }
 c.restore()
 if(ink!=null)inkJet(ink,x,y+length*.61,age-1.05)
}
function catchCard(f){
 const canvas=D.createElement('canvas');canvas.width=960;canvas.height=1080;
 const g=canvas.getContext('2d'),sea=g.createLinearGradient(0,0,220,1080);
 sea.addColorStop(0,'#0f328b');sea.addColorStop(.57,'#166ef1');sea.addColorStop(1,'#092349');
 g.fillStyle=sea;g.fillRect(0,0,960,1080);
 for(let i=0;i<5;i++){
  g.beginPath();g.moveTo(0,510+i*40);g.bezierCurveTo(310,330+i*40,650,760+i*42,960,460+i*36);
  g.lineTo(960,1080);g.lineTo(0,1080);g.fillStyle='#66ebfc24';g.fill()
 }
 g.textAlign='center';
 function label(str,y,size,color='white'){g.fillStyle=color;g.font='bold '+size+'px Pretendard,sans-serif';g.fillText(str,480,y,852)}
 label('윤슬톡    /    바다낚시 게임',96,34,'#bcefff');
 label(f.trophy?'✦  대물 기록  ✦':'오늘의 어획 기록',195,48,'#ffedb6');
 const img=plate(f.name),scale=Math.min(770/img.width,350/img.height);
 g.shadowColor='#0424518c';g.shadowBlur=27;
 g.drawImage(img,(960-img.width*scale)/2,410-img.height*scale/2,img.width*scale,img.height*scale);g.shadowBlur=0;
 label(f.name,706,61);label(f.cm+' cm   ·   '+f.kg+' kg',803,67);
 label(f.place+'    /    '+(f.caughtAt?fishingDay(Date.parse(f.caughtAt)):f.month||''),900,35,'#c7f8ff');
 label('mulgyeolmap.com',1010,30,'#a9d9ff');return canvas
}
function shareCatch(f){
 const canvas=catchCard(f),url=canvas.toDataURL('image/jpeg',.9);
 if(/CatchCard\/1/.test(navigator.userAgent)){
  window.mgCatchImage=url;location.assign('/mulgyeol/share-catch');return
 }
 const download=()=>{const a=D.createElement('a');a.href=url;a.download='윤슬톡-'+f.name+'.jpg';a.click()};
 if(!navigator.canShare||!navigator.share||!window.File){download();return}
 const bytes=Uint8Array.from(atob(url.split(',')[1]),ch=>ch.charCodeAt(0));
 const file=new File([bytes],'mulgyeol.jpg',{type:'image/jpeg'});
 if(!navigator.canShare({files:[file]})){download();return}
 navigator.share({title:'윤슬톡 바다낚시',files:[file]}).catch(e=>{if(e.name!=='AbortError')download()})
}
function landed(f,first,record,origin){
 const ink=f.name==='오징어'&&rand()<.42&&!matchMedia('(prefers-reduced-motion: reduce)').matches?rand():null;
 const mission=dailyFishing();
 result=el('section',root,'landed');bar.hidden=toast.hidden=close.hidden=true;const gesture=root.querySelector('.castGestureHint');if(gesture)gesture.hidden=true;
 const dialog=result,at=now();
 dialog.setAttribute('role','dialog');dialog.setAttribute('aria-label','낚시 결과');
 const data=el('div',dialog,'catchHeadline');data.setAttribute('aria-live','polite');
 D.querySelector('.catchCoasts')?.remove();
 root.querySelector('.fishTravel')?.setAttribute('hidden','');
 if(f.trophy){dialog.classList.add('trophy');const celebration=el('div',dialog,'trophyGlow');celebration.setAttribute('aria-hidden','true');celebration.innerHTML='<i>✦</i><i>✧</i><i>✦</i><i>✧</i><i>✦</i>';const banner=el('div',dialog,'trophyBanner');banner.textContent='✦ 대물이다! 축하해요! ✦';banner.setAttribute('role','status');}
 el('small',data,'').textContent=f.trophy?f.place+'  ·  특별한 대물':f.place+'  ·  '+(f.name==='초대형 참다랑어'?'✦ 전설의 초대형 어종':first?'도감 첫 등록':record?'개인 최고 기록':'낚시 성공');
 el('strong',data,'').textContent=f.name;
 const measures=el('div',data,'catchMeasures');
 for(const [caption,value,unit] of [['길이',f.cm,'cm'],['무게',f.kg,'kg']]){
  const stat=el('div',measures,'');el('span',stat,'').textContent=caption;el('b',stat,'').textContent=value;el('em',stat,'').textContent=unit
 }
 const progress=el('div',dialog,'catchMission');
 progress.textContent=mission.caught===3?'오늘 3마리 달성 · 오로라 낚싯대 사용 가능':'오늘 '+mission.caught+'마리  ·  '+book.visitStreak+'일 연속 출석';
 const actions=el('div',dialog,'landedActions');
 const share=button(actions,'기록 공유',()=>shareCatch(f),'catchShare');share.disabled=true;
 const net=button(actions,'내 어망 확인',()=>openFishnet(dialog),'netButton');net.disabled=true;
 const dismiss=button(actions,'닫기',null,'primary');
 dismiss.disabled=true;
 let armed=false;
 dismiss.onpointerdown=e=>{armed=e.isPrimary&&e.button===0};
 dismiss.onpointercancel=()=>armed=false;
 dismiss.onclick=e=>{
  if(dialog!==result||dismiss.disabled||(!armed&&e.detail!==0))return;
  fish()
 };
 loop=()=>{
  const age=now()-at;
  if(age>.54&&!dialog.splash){dialog.splash=true;foley('nibble');haptic([10,70,16])}
  bend=.29+.09*f.cm/108;
  aimX=.5;showCatch(f,origin,age,ink);
  if(age>.95&&dismiss.disabled){
   dialog.classList.add('shown');dismiss.disabled=false;net.disabled=false;share.disabled=false;dismiss.focus({preventScroll:true});foley('prize')
  }
 };
 loop()
}
function openFishnet(catchDialog){
 const panel=el('section',root,'fishnet');panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label','내 어망');
 catchDialog.hidden=true;
 const heading=el('div',panel,'fishnetHeading');
 const title=el('div',heading,'');el('small',title,'').textContent='나의 바다 기록';el('h2',title,'').textContent='내 어망';
 const back=button(panel,'닫기',()=>{panel.remove();catchDialog.hidden=false;catchDialog.querySelector('.netButton')?.focus()},'fishnetBack');
 const summary=el('p',panel,'fishnetSummary');summary.textContent='지금까지 잡은 물고기 '+book.fish.length+'마리';
 const controls=el('div',panel,'fishnetSort');controls.setAttribute('role','group');controls.setAttribute('aria-label','어망 정렬');
 const list=el('div',panel,'fishnetList');panel.append(back);let sort='date';
 const dates=new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'});
 function render(){
  controls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sort===sort)));
  list.replaceChildren();
  const stamp=f=>Date.parse(f.caughtAt||((f.month||'')+'-01T00:00:00'))||0;
  const rows=book.fish.map((f,i)=>({f,i})).sort((a,b)=>sort==='size'?(Number(b.f.cm)||0)-(Number(a.f.cm)||0)||a.i-b.i:stamp(b.f)-stamp(a.f)||a.i-b.i);
  if(!rows.length){el('p',list,'fishnetEmpty').textContent='아직 잡은 물고기가 없어요. 바다에 낚싯대를 던져 보세요.';return}
  for(const {f} of rows){
   const row=el('article',list,'fishnetItem');illustration(row,f.name);
   const info=el('div',row,'fishnetInfo');el('strong',info,'').textContent=f.name;
   const date=f.caughtAt?new Date(f.caughtAt):null;
   const when=date&&!Number.isNaN(date.getTime())?dates.format(date):f.month?f.month.replace('-', '년 ')+'월 · 날짜 미기록':'날짜 미기록';
   el('small',info,'').textContent=[f.place,when].filter(Boolean).join(' · ');
   const size=el('div',row,'fishnetSize');el('strong',size,'').textContent=f.cm+' cm';el('small',size,'').textContent=f.kg+' kg';button(size,'기록 공유',()=>shareCatch(f),'catchShare');
  }
 }
 for(const [value,label] of [['date','최신순'],['size','크기순']]){const b=button(controls,label,()=>{sort=value;render();list.scrollTop=0});b.dataset.sort=value}
 render();back.focus({preventScroll:true});
}
function floatAt(x,y,t,hit,dip){
 const a=clamp((now()-castAt)/.56,0,1);
 x=x*a+w*(1+tip.x)*.5*(1-a);y=y*a+h*(1-tip.y)*.5*(1-a)-sin(a*pi)*h*.19;
 if(a===1){
 for(let j=0;j<3;j++){
 const u=(t*(hit?1.45:.46)+j/3)%1;
 c.beginPath();c.ellipse(x,y+6,9+36*u,3+11*u,0,0,pi*2);c.strokeStyle='rgba(190,245,255,'+(.7*(1-u))+')';c.lineWidth=1.5;c.stroke()
 }
 }
 const X=w*(1+tip.x)/2,Y=h*(1-tip.y)/2;
 c.save();
 c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo((X+x)/2,(Y+y)/2+28*(1-bend),x,y-10+dip*16);c.strokeStyle='#eefffbcc';c.lineWidth=1.1;c.stroke();
 if(hit||dip>0){
  for(let i=0;i<12;i++){
   const q=(t*2.3+i*.618)%1,spread=hit?1:dip;
   c.globalAlpha=(1-q)*spread;
   dot(x+cos(i*4)*q*45,y-42*q*(1-q)*spread*(1+i%3)+4,1+i%2,'#ddfbff')
  }
 }
 c.globalAlpha=1-dip*.86;
 c.beginPath();c.rect(x-15,y-30,30,37);c.clip();y+=dip*26;
 const night=hour>=19||hour<6;
 line(x,y-27,x,y+12,'#243e4b',2);line(x,y-27,x,y-15,night?'#baff8b':'#ff6b39',3.4);
 c.beginPath();c.ellipse(x,y-3,7.5,11,0,0,2*pi);
 const body=c.createLinearGradient(x-8,y,x+8,y);body.addColorStop(0,'#a43d28');body.addColorStop(.35,'#ff7650');body.addColorStop(.65,'#f95230');body.addColorStop(1,'#8c2e25');c.fillStyle=body;c.fill();
 c.beginPath();c.ellipse(x,y+2,7.3,3.2,0,0,2*pi);c.fillStyle='#f5f6dc';c.fill();
 line(x-5,y-7,x+5,y-7,'#ffdf93',1);dot(x-2.5,y-7,1.6,'#fff8d6');
 if(night){c.save();c.shadowColor='#9dff70';c.shadowBlur=16;dot(x,y-26,4,'#c7ff89');c.shadowBlur=6;dot(x,y-26,2,'#f3ffe0');c.restore()}
 else dot(x,y-26,2.2,'#ffeaa2');c.restore();
 // The float is on a canvas above the 3D scene. Clear its pixels where the
 // projected rod passes so the real rod remains in front of the float and line.
 if(fishingCamera&&rig&&shaft?.length){
  const project=(part,y)=>{const p=tip.clone().set(0,y,0).applyMatrix4(part.matrixWorld).project(fishingCamera);return [w*(1+p.x)/2,h*(1-p.y)/2]};
  let prev=project(rig,-.6);c.save();c.globalCompositeOperation='destination-out';c.strokeStyle='#000';c.lineCap='round';
  for(let i=0;i<shaft.length;i++){
   const next=project(shaft[i],.43);c.lineWidth=Math.max(3.5,Math.min(w,h)*(.022-i*.0021));c.beginPath();c.moveTo(prev[0],prev[1]);c.lineTo(next[0],next[1]);c.stroke();prev=next
  }
  c.restore()
 }
}
let w,h,coords,gate,bottleWorld=null,bottleVector=null;
function point(e){const r=layer.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,2*pi);c.fillStyle=color;c.fill()}
function line(x,y,X,Y,color,width=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function label(t,x,y){c.font='bold 16px sans-serif';c.textAlign='center';c.strokeStyle='#092933';c.lineWidth=4;c.strokeText(t,x,y);c.fillStyle='white';c.fillText(t,x,y)}
const species={
 incheon:'망둥어 숭어 우럭 농어 광어 고등어',
 masian:'망둥어 숭어 우럭 광어 농어 전갱이',
 sihwa:'우럭 삼치 고등어 망둥어 광어 전갱이',
 daebudo:'광어 망둥어 우럭 농어 숭어 고등어',
 jebudo:'망둥어 꽃게 숭어 우럭 농어 전갱이',
 anmyeondo:'우럭 광어 가자미 농어 꽃게 전갱이',
 ganghwa:'망둥어 숭어 농어 우럭 광어 고등어',
 busan:'전갱이 고등어 감성돔 벵에돔 오징어 참돔',
 haeundae:'벵에돔 전갱이 고등어 오징어 감성돔 가자미',
 sokcho:'가자미 오징어 고등어 광어 숭어 전갱이',
 mokpo:'숭어 농어 문어 우럭 광어 전갱이',
 yeosu:'감성돔 참돔 농어 벵에돔 돌돔 고등어',
 jeju:'벵에돔 돌돔 전갱이 고등어 참돔 오징어'
};
// Game ranges in cm and weight coefficients. Coast lists are ordered by typical game frequency.
const sizes={숭어:[21,83,11],망둥어:[12,29,16],삼치:[33,108,7],광어:[24,97,12],꽃게:[12,23,51],
 가자미:[16,54,13],우럭:[17,62,22],감성돔:[24,64,23],벵에돔:[16,51,24],오징어:[18,59,5],
 문어:[24,88,7],참돔:[24,92,18],돌돔:[20,72,24],농어:[27,105,10],전갱이:[14,44,13],고등어:[20,52,13],황금참돔:[55,108,18],'초대형 참다랑어':[130,220,16]};
function chooseCoastalFish(pool,roll,rising,night){
 const weights=[34,23,16,12,9,6];
 if(rising){weights[1]+=3;weights[4]-=3}
 if(night){weights[2]+=4;weights[1]-=4}
 let limit=0;
 for(let i=0;i<pool.length;i++){
  limit+=weights[i];
  if(roll*100<limit)return pool[i]
 }
 return pool[pool.length-1]
}
function ambience(kind){
 const tracks=[],boat=kind==='boat'||kind==='cruise'||kind==='ferry';
 function track(file,volume){
  const a=new Audio('/mulgyeol/'+file+'.mp3');a.loop=true;a.volume=volume;tracks.push(a);return a
 }
 const engine=boat?track('motor',.6):null,waves=boat||kind==='photo'?track('fishing-waves',boat?.22:.42):null;
 const music=kind==='fish'?track('reel',.47):null;
 let fighting=false;
 function sync(){
  for(const a of tracks){
   if(D.hidden||book.muted||a===music&&(!fighting||book.fishingWavesMuted))a.pause();
   else if(a.paused)a.play().catch(()=>{})
  }
 }
 D.addEventListener('visibilitychange',sync);D.addEventListener('pointerdown',sync);
 sync();
 return {sync,drive(speed){
  engine.preservesPitch=false;engine.playbackRate=.79+.065*speed;engine.volume=.32+.075*speed;waves.volume=.15+.025*speed
 },fight(on){
  if(fighting===on)return;
  fighting=on;if(fishingWaves)fishingWaves.volume=on?waveVolume.bite:waveVolume.waiting;
  if(!on)music.currentTime=0;
  sync()
 },pull(held){
  if(fighting&&fishingWaves)fishingWaves.volume=waveVolume.bite*(held ? .5 : 1)
 },close(){
  D.removeEventListener('visibilitychange',sync);D.removeEventListener('pointerdown',sync);
  for(const a of tracks){a.pause();a.removeAttribute('src');a.load()}
 }}
}
function cruise(on){cruiseMix?.close();cruiseMix=on?ambience('cruise'):null}
function fishingAmbience(){
 mix=ambience('fish');
 const sound=new Audio('/mulgyeol/fishing-waves.mp3');fishingWaves=sound;sound.loop=true;sound.volume=waveVolume.waiting;sound.preload='auto';
 const toggle=button(root,'',()=>{book.fishingWavesMuted=!book.fishingWavesMuted;save();update();mix?.sync();if(book.fishingWavesMuted)sound.pause();else play()},'fishingSound');
 function update(){const muted=book.fishingWavesMuted===true;toggle.setAttribute('aria-label',muted?'낚시 배경음 켜기':'낚시 배경음 끄기');toggle.setAttribute('aria-pressed',String(!muted));toggle.title=muted?'낚시 배경음 켜기':'낚시 배경음 끄기';toggle.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3Z'+(muted?'M16 9l5 6m0-6-5 6':'M16 8q4 4 0 8M19 5q7 7 0 14')+'"/></svg>'}
 function play(){if(!book.fishingWavesMuted&&!D.hidden&&fishingWaves===sound)sound.play().catch(()=>{})}
 const resume=()=>play(),visibility=()=>{if(D.hidden)sound.pause();else play()};
 D.addEventListener('pointerdown',resume);D.addEventListener('keydown',resume);D.addEventListener('visibilitychange',visibility);
 fishingSoundCleanup=()=>{D.removeEventListener('pointerdown',resume);D.removeEventListener('keydown',resume);D.removeEventListener('visibilitychange',visibility);sound.pause();sound.removeAttribute('src');sound.load()};
 update();play()
}
function baitArt(g,bait,threaded=false){
 g.save();g.lineCap='round';g.lineJoin='round';
 const dot=(x,y,r,fill)=>{g.beginPath();g.arc(x,y,r,0,2*pi);g.fillStyle=fill;g.fill()};
 const line=(path,color,width)=>{g.lineWidth=width;g.strokeStyle=color;g.stroke(new Path2D(path))};
 if(bait==='떡밥'){
  const mass=new Path2D();
  for(let i=0;i<44;i++){const a=i*pi/22,r=11+1.1*sin(i*7)+.7*cos(i*4);mass.lineTo(r*cos(a),r*.86*sin(a)+1)}
  mass.closePath();const flour=g.createRadialGradient(-4,-4,1,0,2,13);
  flour.addColorStop(0,'#edc07a');flour.addColorStop(.55,'#b87739');flour.addColorStop(1,'#643816');
  g.fillStyle=flour;g.fill(mass);g.lineWidth=1.2;g.strokeStyle='#643714';g.stroke(mass);
  for(let i=1;i<74;i++){
   const a=i*2.4,r=Math.sqrt(i)*1.19;
   dot(cos(a)*r,sin(a)*r*.84+1,.35+(i%5)*.16,['#764224','#e9a74c','#ffdc93','#915125','#bf7940'][i%5])
  }
  line('M-8 1l3 2 2-1 2 2M4-6l-1 3 3 2','#8a4b2477',1);
  dot(-12,9,1.4,'#ae6c32');dot(10,11,1.1,'#d39753')
 }else if(bait==='지렁이'){
  const path=threaded?'M-12 7C-11 -5 -5 -2 0 0S9 2 7 8S-4 13 2 20':'M-9 -8C8 -17 14 -5 0 0S-8 16 8 9';
  line(path,'#66252b',6);line(path,'#cf6651',4.5);line(path,'#f6a077',1.5);
  g.setLineDash([.6,3]);line(path,'#721c2866',4);g.setLineDash([])
 }else{
  line('M-9 -6Q3 -15 9 -4Q15 8 0 10','#99372b',8);
  line('M-9 -6Q3 -15 9 -4Q15 8 0 10','#ff8953',6);
  line('M-7 -5 Q-11 -14 -15 -10 M-7 -4 Q-12 -6 -15 0 M0 10L-6 6M0 10L-7 13','#ea693a',2);
  line('M2 -12L0 -6 M10 -8L5 -4 M13 0L7 0 M11 7L6 4','#ffe0b4',1.6);
  dot(-8,-7,2,'#37211b');dot(-8.5,-7.5,.65,'white')
 }
 g.restore()
}
const baitRigs=new Map();
function baitRig(bait){
 if(baitRigs.has(bait))return baitRigs.get(bait);
 const img=D.createElement('canvas'),g=img.getContext('2d');
 img.width=48*3;img.height=60*3;g.scale(3,3);g.translate(40,5);
 g.lineJoin=g.lineCap='round';
 const steel=path=>{
  const wire=new Path2D(path);
  g.strokeStyle='#142833';g.lineWidth=3;g.stroke(wire);
  g.strokeStyle='#e4f2f5';g.lineWidth=1.1;g.stroke(wire)
 };
 // The bend passes behind the bait. Only the point and barb emerge on this side.
 steel('M0 0a2 2 0 1 1 0 4a2 2 0 1 1 0-4M0 4V21C0 33-16 33-16 21');
 g.save();
 if(bait==='새우'){g.translate(-16,32);g.rotate(-pi/2)}
 else if(bait==='지렁이')g.translate(-16,22);
 else{g.translate(-16,25);g.scale(.84,.84)}
 baitArt(g,bait,true);g.restore();
 const exit=bait==='떡밥'?18:21;
 g.fillStyle='#431e11b8';g.beginPath();g.ellipse(-16,exit,2.7,1.4,0,0,2*pi);g.fill();
 steel('M-16 '+exit+'Q-16 15 -14 11');
 g.fillStyle='#132833';g.fill(new Path2D('M-15.6 11L-12.5 7.5L-12.1 16L-15.2 13Z'));
 g.fillStyle='#f1fbff';g.fill(new Path2D('M-15 12L-13 9L-13.2 13.5Z'));
 baitRigs.set(bait,img);return img
}
function hangingBait(drag){
 if(!tip||!Number.isFinite(tip.x))return;
 const x=w*(1+tip.x)/2,y=h*(1-tip.y)/2;
 const len=clamp(h*.155,38,112),angle=drag;
 const bx=x+len*sin(angle),by=y+len*cos(angle);
 c.save();c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(bx,by);
 c.lineWidth=2.4;c.strokeStyle='#10334688';c.stroke();c.lineWidth=1;c.strokeStyle='#f4ffff';c.stroke();
 c.translate(bx,by);c.rotate(-angle);const k=clamp(w/340,.85,1.35);c.scale(k,k);
 c.shadowColor='#14314388';c.shadowBlur=3;c.shadowOffsetY=2;
 c.drawImage(baitRig(baitChoice),-40,-5,48,60);c.restore()
}
function fish(){
 fish.motion=null;
 warmDrop();
 loadArt();
 nextBreach=now()+6+rand()*8;breach=null;
 start('fish');D.body.classList.add('seaFishing');fishingAmbience();
 const picker=el('div',root,'rodPicker');picker.setAttribute('role','group');picker.setAttribute('aria-label','낚싯대 디자인 선택');
 const mission=dailyFishing();
 const daily=el('div',picker,'dailyCatch');
 daily.textContent=book.visitStreak+'일 출석 · '+(mission.caught>=3?'오늘 3마리 달성!':('오늘 '+mission.caught+'/3마리'))+(book.aurora?' · 오로라 보유':mission.caught?' · 보상 오로라':' · 진주 지급 / 목표 오로라');
 const rodRow=el('div',picker,'rodRow');rodRow.setAttribute('role','group');rodRow.setAttribute('aria-label','낚싯대 색상');
 rodStyles.forEach(([name],i)=>{if(i===6&&!book.aurora)return;const b=button(rodRow,name,()=>{rodChoice=i;book.rod=i;save();rodRow.querySelectorAll('button').forEach((item,j)=>item.setAttribute('aria-pressed',String(j===i)))},'rodOption rodOption'+i);b.setAttribute('aria-pressed',String(i===rodChoice))});
 if(rodChoice>4)rodRow.scrollLeft=rodRow.scrollWidth;
 const baitRow=el('div',picker,'baitRow');baitRow.setAttribute('role','group');baitRow.setAttribute('aria-label','미끼 선택');
 el('span',baitRow,'baitLabel').textContent='미끼';
 for(const bait of ['새우','지렁이','떡밥']){
  const b=button(baitRow,'',()=>{
   baitChoice=bait;haptic(10);
   baitRow.querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===b)))
  },'baitOption');
  const art=el('canvas',b,'');art.width=art.height=96;const g=art.getContext('2d');g.translate(48,48);g.scale(2.9,2.9);baitArt(g,bait);
  b.setAttribute('aria-label',bait+' 미끼');b.title=bait+' 미끼';b.setAttribute('aria-pressed',String(bait===baitChoice))
 }
 const gestureHint=el('div',root,'castGestureHint');gestureHint.setAttribute('aria-hidden','true');gestureHint.innerHTML='<span class="castGestureArrow">↑</span><span>위로 밀어 던지기</span>';
 const pool=species[region].split(' ');
 const phase=()=>$('#phase')?.textContent.trim()||'';
 const mapTime=$('#clock'),timeLabel=el('time',root,'fishingClock');
 timeLabel.setAttribute('aria-label','지도 시각 (한국 시간)');
 const travel=button(root,regions[region],openSpots,'fishTravel');
 travel.setAttribute('aria-label','낚시 지역 이동');
 travel.setAttribute('aria-haspopup','dialog');
 function openSpots(){
  if(mode!=='fish'||result||D.querySelector('.catchCoasts'))return;
  const panel=el('dialog',D.body,'catchCoasts');
  panel.setAttribute('aria-labelledby','catchCoastsTitle');
  const dismiss=()=>{panel.close();panel.remove();if(travel.isConnected)travel.focus({preventScroll:true})};
  panel.oncancel=e=>{e.preventDefault();dismiss()};
  panel.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dismiss()}};
  panel.onclick=e=>{if(e.target===panel)dismiss()};
  const card=el('div',panel,'coastCard'),top=el('div',card,'coastTop');
  const title=el('strong',top,'');title.id='catchCoastsTitle';title.textContent='낚시터 선택';
  button(top,'×',dismiss,'coastX').setAttribute('aria-label','닫기');
  const list=el('div',card,'coastList'),foot=el('div',card,'coastFoot');
  const hint=el('span',foot,'');
  let selected=region;
  const move=button(foot,'이동할 낚시터를 선택하세요',()=>{
   if(mode!=='fish'||result||selected===region||!Object.hasOwn(species,selected))return;
   move.disabled=true;save();location.assign('/mulgyeol/'+selected+'/#fishing')
  },'coastGo');
  move.disabled=true;
  hint.textContent=cast?'이동하면 현재 낚시가 종료돼요.':'지역별 대표 어종을 확인해 보세요.';
  for(const key of [region,...Object.keys(regions).filter(k=>k!==region&&species[k])]){
   const row=button(list,'',()=>{
    selected=key;
    for(const other of list.children)other.setAttribute('aria-pressed',String(other===row));
    move.disabled=key===region;
    move.textContent=move.disabled?'이동할 낚시터를 선택하세요':regions[key]+'에서 낚시하기';
    hint.textContent=cast?'이동하면 현재 낚시가 종료돼요.':'지역별 대표 어종을 확인해 보세요.';
   },'coastChoice');
   row.setAttribute('aria-pressed',String(key===region));
   const copy=el('span',row,'');
   el('b',copy,'').textContent=regions[key];
   if(key===region)el('em',copy,'').textContent='현재 위치';
   el('small',copy,'').textContent=species[key].split(' ').slice(0,3).join('  ·  ');
   el('i',row,'').setAttribute('aria-hidden','true');
  }
  panel.showModal();
 }
 let lastClock='';
 function showClock(){
  const value=mapTime?.value?.slice(0,5)||new Date(Date.now()+32400000).toISOString().slice(11,16);
  if(value!==lastClock){timeLabel.textContent=value;timeLabel.dateTime=value;lastClock=value}
 }
 showClock();
 bar.classList.add('angler');bar.hidden=false;
 const caption=el('div',bar,'fishingTitle'),status=el('strong',caption,''),reading=el('span',caption,'');
 status.setAttribute('aria-live','polite');
 const dial=el('div',bar,'reelDial');
 dial.innerHTML='<svg viewBox="0 0 140 140" aria-hidden="true"><circle class="track" cx="70" cy="70" r="57"/><circle class="charge" cx="70" cy="70" r="57" pathLength="100"/><circle class="safeArc" cx="70" cy="70" r="47" pathLength="100"/><g class="needle"><circle cx="70" cy="23" r="5"/></g></svg>';
 const hint=el('div',bar,'fishingHint');
 const assign=(node,value)=>{if(node.textContent!==value)node.textContent=value};
 function display(title,sub,value=''){
  assign(status,title);assign(hint,sub);assign(reading,value);
  const hide=bar.dataset.step!=='fight';if(dial.hidden!==hide)dial.hidden=hide
 }
 let cast,activePointer,castGesture,lastClick=0;
 const clock=()=>performance.now()/1000;
 function ready(msg){
  mix?.fight(false);cast=null;activePointer=null;castGesture=null;fish.motion=null;bend=0;aimX=.5;picker.hidden=false;gestureHint.hidden=false;bar.dataset.step='ready';
  if(msg){
   const snapped=msg.includes('끊어'),late=msg.includes('챔질');
   foley(snapped?'snap':late?'escape':'slack');
   haptic(snapped?[55,45,16]:late?[15,40,24]:[18,55,10]);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)caption.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(-2px)'},{transform:'none'}],{duration:320});
  }
  display(msg?(msg.includes('챔질')?'앗, 물고기가 달아났어요!':msg.includes('끊어')?'툭! 줄이 끊어졌어요':'줄이 풀려 놓쳤어요'):pool.slice(0,2).join(' · ')+' 등 '+pool.length+'종',msg?(msg.includes('챔질')?'찌가 쑥 잠기면 바로 톡!':msg.includes('끊어')?'빨간 구간에선 잠깐 손을 떼요':'줄이 늘어지기 전에 꾹 눌러요'):'아래에서 위로 쓱 던져 봐요',msg?'':pool.filter(n=>book.fish.some(f=>f.name===n&&f.place===regions[region])).length+' / '+pool.length+'종');
  bar.classList.toggle('fishingFailed',!!msg);toast.hidden=true
 }
 ready();
 function throwLine(x,y){
  const n=rand(),preferred=/밀물|만조/.test(phase())?0:1;
  const name=legendary[region]&&n<.005?legendary[region]:n<(weather.rain?.04:.018)?'황금참돔':chooseCoastalFish(pool,rand(),preferred===0,hour<6||hour>=19);
  const [min,max,factor]=sizes[name];
  const cm=Math.round(min+rand()**1.45*(max-min)),kg=+(cm**3*factor/1e6).toFixed(2);
  const power=clamp((cm-12)/74+(name==='황금참돔'?.49:['농어','삼치','돌돔','감성돔'].includes(name)?.14:0),0,1);
  const legendaryCatch=name===legendary[region];
  const favorite=regionalBait[region]||'새우';
  const order=['새우','지렁이','떡밥'],offset=(order.indexOf(baitChoice)-order.indexOf(favorite)+3)%3;
  const wait=15+105*Math.pow(rand(),offset===0?1.45:offset===1?1:.72);
  const nibbles=Array.from({length:2+Math.floor(rand()*3)},(_,i)=>wait*(.12+(i+rand()*.7)*.16));
  nibbles.push(wait-3-rand()*2);
  const start=clock(),length=12+11*(1-y)+power*8+(legendaryCatch?9:0);
  cast={x,y,start,bite:start+wait,nibbles,window:legendaryCatch?1.2:2.85-power*.82,name,cm,kg,power,legendaryCatch,
   length,left:length,current:preferred?1:-1,tension:43,held:false,phase:rand()*pi*2};
  aimX=x;castAt=now();toast.hidden=true;picker.hidden=true;gestureHint.hidden=true;bar.classList.remove('fishingFailed');bar.dataset.step='wait';warmDrop();foley('cast');haptic(13);
  const thrown=cast;clearTimeout(castTimer);
  castTimer=setTimeout(()=>{if(cast===thrown&&!D.hidden){foley('drop');haptic(18)}},560);
  display('입질 기다리는 중','찌가 깊이 잠길 때 한 번 누르세요','0:00')
 }
 function hook(t){
  const f=cast;
  f.hooked=t;f.last=t;f.change=t+1.55;f.sprinting=false;
  f.load=clamp((f.cm-15)/105,0,1)*.7+.3*clamp(Math.sqrt(f.kg/12),0,1);
  f.startBend=bend;fish.motion={lift:0,side:0,speed:0,slow:matchMedia('(prefers-reduced-motion: reduce)').matches};
  f.force=0;f.held=true;f.heading=rand()<.5?-1:1;f.sway=0;
  mix?.fight(true);bar.dataset.step='fight';toast.hidden=true;
  haptic([34,22,Math.round(34+f.power*36)]);foley('hook')
 }
 function release(e){
  if(castGesture&&castGesture.id===e.pointerId){
   const start=castGesture;castGesture=null;const [x,y]=point(e);
   if(start.y-y>=Math.max(40,h*.1))throwLine(clamp(x/w,.08,.92),clamp(y/h,.43,.71));
   else note('화면 아래에서 바다 쪽으로 밀어 던져 주세요');
   return
  }
  if(activePointer!==e.pointerId)return;
  activePointer=null;if(cast){cast.held=false;mix?.pull(false)}
 }
 layer.onpointerdown=e=>{
  if(result||!e.isPrimary||e.button!==0||activePointer!=null)return;
  const t=clock();
  if(!cast){
   const [x,y]=point(e);
   if(y<h*.64)return note('화면 아래에서 위로 밀어 던져 주세요');
   castGesture={id:e.pointerId,x,y};layer.setPointerCapture(e.pointerId);return
  }
  if(!cast.hooked){
   if(t<cast.bite){note('아직이에요. 찌가 쑥 잠길 때까지 기다리세요');return}
   if(t>cast.bite+cast.window)return ready('챔질이 늦었어요');
   hook(t)
  }
  activePointer=e.pointerId;layer.setPointerCapture(e.pointerId);cast.held=true;mix?.pull(true)
 };
 layer.onpointerup=release;
 layer.onpointercancel=layer.onlostpointercapture=e=>{if(castGesture?.id===e.pointerId)castGesture=null;if(activePointer===e.pointerId)release(e)};
 function land(f){
  const range=sizes[f.name],trophy=!!range&&f.cm>=Math.ceil(range[0]+(range[1]-range[0])*.85);
  const record={month:month(),caughtAt:new Date().toISOString(),name:f.name,cm:f.cm,kg:f.kg,place:regions[region],trophy};
  const same=book.fish.filter(item=>item.name===f.name);
  book.fish.unshift(record);save();add('stamps','낚시 성공');
  mix?.fight(false);cast=null;activePointer=null;castGesture=null;fish.motion=null;bend=0;
  haptic(trophy?[45,55,45,55,90]:[22,40,30]);foley('drop');landed(record,!same.length,same.every(item=>item.cm<f.cm),{x:aimX,y:.73});
  const landedDialog=result;
  if(api&&!f.legendaryCatch)remote('/scores',{from:region,name:f.name,cm:f.cm}).catch(()=>{
   if(result===landedDialog)el('p',result,'').textContent='전국 순위 연결 실패 · 개인 기록에 저장했어요'
  });
 }
 function fight(f,t){
  const dt=clamp(t-f.last,0,.25);f.last=t;
  const stamina=Math.max(.18,1-(t-f.hooked)/(16+f.power*15));
  if(t>=f.change){
   f.sprinting=!f.sprinting;
   if(f.sprinting){f.heading*=-1;foley('run');haptic([18,34,Math.round(20+f.power*28)])}
   f.change=t+(f.sprinting?(f.legendaryCatch?1.5:.9)+rand()*.75+f.power*.5:(f.legendaryCatch?.8:1.65)+rand()*1.55)
  }
  f.force+=((f.sprinting?1:0)-f.force)*(1-Math.exp(-dt*5));
  f.sway+=(f.heading*(.25+.75*f.force)-f.sway)*(1-Math.exp(-dt*1.9));

  const pull=f.force*(11+stamina*21+f.power*9+(f.legendaryCatch?12:0));
  f.tension+=dt*((f.held?24+8*f.power:-29)+pull+5*sin(5*t+f.phase));
  if(f.tension>=100)return ready('줄이 끊어졌어요');
  if(f.tension<=0)return ready('줄이 느슨해졌어요');
  const safe=f.tension>=22&&f.tension<=78;
  const reel=f.held&&safe?(3.8-f.power*.42+.5*(1-stamina))*(1-.58*f.force)*(f.legendaryCatch?.78:1):0;
  if(reel>0)crank.rotation.x-=dt*reel*2.4;else crank.rotation.x+=dt*f.force*2;
  const run=f.force*(.45+stamina*.77+f.power*.18);
  f.left=Math.min(f.length*1.2,f.left+dt*(run-reel));
  if(f.left<=0)return land(f);
  // A quick hook set at the grip followed by a damped response along the blank.
  const m=fish.motion, age=t-f.hooked, taut=f.tension*.01,load=.58*f.load+.42*f.power;
  const kick=(1-Math.exp(-age*24))*Math.exp(-age*3.7);
  const beat=m.slow?0:sin(age*(6+load*3)+f.phase)*(.024+.064*f.force);
  const hold=(f.held?.67:.31)+.17*load-.13*f.force+beat;
  m.lift=clamp(m.lift+(hold-m.lift)*(1-Math.exp(-dt*9)),0,1);
  m.side+=(f.sway+.17*beat-m.side)*(1-Math.exp(-dt*6));
  const target=clamp(.07+load*.31+taut*.36+f.force*(.12+.17*load)+.1*m.lift+beat+.19*kick,.05,1.08);
  // Substep long frames so the tip cannot explode on a slow handset.
  for(let left=Math.min(dt,.12);left>0;left-=1/90){
   const step=Math.min(left,1/90);
   m.speed+=((target-bend)*235-m.speed*20)*step;bend+=m.speed*step
  }
  m.kick=kick*(m.slow?.22:.83);
  const danger=!safe;
  if(danger&&!f.danger)haptic([28,30,18]);
  f.danger=danger;
  if(reel>0&&t>(f.tick||0)){haptic(Math.round(7+9*f.force+4*f.power));f.tick=t+.28-.105*f.power}
  if(t>=(f.nextUI||0)){
  f.nextUI=t+.032;
  dial.style.setProperty('--progress',Math.max(0,100*(1-f.left/f.length)).toFixed(1));
  dial.style.setProperty('--angle',(f.tension*3-150).toFixed(1)+'deg');
  dial.classList.toggle('danger',danger);
  dial.classList.toggle('winding',reel>0);
  const state=f.tension>78?'손 떼요!':f.tension<22?'꾹 감아요':f.sprinting?'버텨요!':f.held?'감는 중':'눌러 감기';
  display(state,'흰 점을 초록 구간에 유지',Math.max(.1,f.left).toFixed(1)+' m');
  }
  if((reel>0||f.sprinting)&&t-lastClick>(f.sprinting?.072:.14-.055*f.power)){
   lastClick=t;
   foley(f.sprinting?'drag':'reel')
  }
 }
 loop=()=>{
  if(result)return;
  showClock();
  if(!cast){hangingBait(castGesture ? .06 : 0);return}
  const f=cast,t=clock(),age=t-f.start,hit=t>=f.bite;
  if(f.bite-t<2||f.hooked||age<1.3)breach=null;
  else if(now()>=nextBreach&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const side=f.x<.5?1:-1;
   breach={start:now(),side,slot:4+Math.floor(rand()*6),z:53+rand()*8,height:.82+rand()*.62};
   nextBreach=now()+16+rand()*28
  }
  let dip=0;
  if(f.hooked){
   fight(f,t);if(!cast)return
  }else if(hit){
   if(t>f.bite+f.window)return ready('챔질이 늦었어요');
   if(!f.signalled){
    mix?.fight(true);f.signalled=true;haptic([85,55,105,70,125]);toast.hidden=true;foley('strike');bar.dataset.step='strike';
    display('왔다! 지금 챔질해요','화면을 바로 한 번 톡!','입질')
   }
   dip=Math.min(1,(t-f.bite)*6);bend=.05+.09*dip
  }else{
   const bite=f.nibbles.find(b=>age>=b&&age-b<1.55);
   if(bite!==undefined){
    if(bite!==f.lastNibble){f.lastNibble=bite;foley('nibble');haptic(9)}
    dip=.38*sin((age-bite)*pi*1.9)**4;
   }
   bend=.05;
   const sec=Math.floor(age);
   display(bite!==undefined?'톡톡… 아직이에요':'뭐가 물어올까요?','찌가 깊이 잠길 때 한 번 누르세요',Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'))
  }
  const drift=f.current*.044*sin(age*.095)+.008*sin(age*.74);
  const near=f.hooked?clamp(1-f.left/f.length,0,1):0;
  const x=clamp(w*(f.x+drift+near*(.53-f.x)+(f.hooked?.155*f.sway+.024*sin(t*4):0)),22,w-22);
  const y=clamp(h*(f.y+near*(.73-f.y))+sin(age*2.9)*2.6+sin(age*1.4)*2+(f.hooked?sin(t*7)*4:0),h*.39,h*.75);
  floatAt(x,y,age,hit,dip);
  if(hit&&!f.hooked){
   const pulse=matchMedia('(prefers-reduced-motion: reduce)').matches?0:(t-f.bite)*2%1;
   c.save();c.lineWidth=3.5;c.strokeStyle='#fffad7';c.shadowColor='#a93112';c.shadowBlur=6;
   c.beginPath();c.arc(x,y,21+17*pulse,0,pi*2);c.stroke();
   const bx=clamp(x,66,w-66),by=clamp(y-82,90,h-80);
   c.fillStyle='#d4431c';c.beginPath();c.roundRect(bx-58,by-18,116,36,18);c.fill();
   c.shadowBlur=0;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.font='21px SeaJua,sans-serif';
   c.fillText('지금 챔질!',bx,by+1);c.restore()
  }
 }
}
function shuffle(list){
 const a=[...list];
 for(let n=a.length-1;n>0;n--){const i=Math.floor(rand()*(n+1));[a[n],a[i]]=[a[i],a[n]]}
 return a
}
const shoreArt=new Image(),mudArt=new Image(),treasures=new Map();
function treasure(name){
 if(!shoreArt.naturalWidth)return plate(name);
 if(!treasures.has(name)){
  const i=shells.indexOf(name),size=shoreArt.naturalWidth/3,img=D.createElement('canvas');
  img.width=img.height=224;
  img.getContext('2d').drawImage(shoreArt,i%3*size,Math.floor(i/3)*size,size,size,0,0,224,224);
  treasures.set(name,img)
 }
 return treasures.get(name)
}
function dig(cards=false){
 if(!shoreArt.src)shoreArt.src='/mulgyeol/shore-life.webp';
 if(!mudArt.src)mudArt.src='/mulgyeol/tidal-flat.webp'
 cards=cards===true;
 loadArt();start('dig');
 const panel=el('div',root,'tidal'),tabs=el('div',panel,'tabs');
 for(const [i,title] of ['갯벌 탐색','짝 맞추기'].entries()){
  const b=button(tabs,title,()=>dig(!!i));b.setAttribute('aria-pressed',String(cards===!!i))
 }
 const info=el('div',panel,'quest');info.setAttribute('aria-live','polite');
 if(cards){
  panel.classList.add('pairs');
  const board=el('div',panel,'pairBoard'),pool=shuffle(illustrations.slice(0,16).concat(shells.slice(0,2),'불가사리')).slice(0,6);
  let first,busy=false,matches=0,turns=0;
  const update=()=>info.textContent='같은 생물 찾기　'+matches+' / 6쌍　·　'+turns+'번 시도';
  update();
  for(const [i,name] of shuffle([...pool,...pool]).entries()){
   const b=button(board,'',flip,'pair');
   b.innerHTML=helm('card');illustration(b,name);
   function hide(){b.classList.remove('open');b.setAttribute('aria-label',(i+1)+'번 카드')}
   hide();
   function flip(){
    if(busy||b.classList.contains('open'))return;
    b.classList.add('open');b.setAttribute('aria-label',name);
    if(!first){first={name,b,hide};return}
    turns++;
    const last=first;first=null;
    if(last.name===name){
     matches++;
     for(const node of [b,last.b]){node.classList.add('matched');node.disabled=true}
    }else{
     busy=true;timer=setTimeout(()=>{hide();last.hide();busy=false},900)
    }
    update();
    if(matches===6){
     add('stamps','생물 짝 맞추기');info.textContent=turns+'번 만에 모두 찾았어요!';
     button(panel,'다시 섞기',()=>dig(true),'primary replay')
    }
   }
  }
  return
 }
 const land=D.createElement('canvas'),W=land.width=1800,H=land.height=1600,g=land.getContext('2d');
 const oval=(x,y,a,b,col,r=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,a,b,r,0,pi*2);g.fill()};
 const holes=[];
 for(let x=45;x<W-90;x+=120)for(let y=40;y<H-80;y+=110){
  holes.push({x:x+rand()*79,y:y+rand()*68,r:5+rand()*7})
 }
 function terrain(){
  g.fillStyle='#96816d';g.fillRect(0,0,W,H);
  if(mudArt.naturalWidth)g.drawImage(mudArt,0,0,W,H);
  for(const {x,y,r} of holes){
   oval(x,y+2,r*1.36,r*.69,'#ffe9c464');oval(x,y,r*1.33,r*.65,'#60412c88');oval(x,y,r,r*.48,'#2d211cc9');
   for(let j=0;j<8;j++){
    const a=rand()*pi*2,d=r*(1.3+rand()*1.5),u=x+cos(a)*d,v=y+sin(a)*d*.68;
    oval(u,v+1,2,1.7,'#35271c88');oval(u,v,2,1.3,'#dbc29f99')
   }
  }
 }
 terrain();if(!mudArt.complete)mudArt.addEventListener('load',terrain,{once:true});
 let X=(W-w)/2,Y=(H-h)/2,target,born=0,down,visible=false,score=0,foundUntil=0,searchFrom;
 const screen=()=>holes.filter(q=>q.x-X>30&&q.x-X<w-30&&q.y-Y>Math.min(h-100,Math.max(120,h*.3))&&q.y-Y<h-35);
 function spawn(t){
  target=pick(screen());if(!target)return;
  const pool=shells.filter(n=>!book.finds.includes(n));
  target.name=pick(pool.length&&rand()<.7?pool:shells);born=t;
  info.textContent='지금 찾을 보물　'+target.name+'　·　'+score+'개 발견'
 }
 const pan=(x,y)=>{X=clamp(x,Math.min(0,(W-w)/2),Math.max(0,W-w));Y=clamp(y,Math.min(0,(H-h)/2),Math.max(0,H-h))};
 layer.onpointerdown=e=>{down=[...point(e),X,Y];layer.setPointerCapture(e.pointerId)};
 layer.onpointermove=e=>{
  if(!down)return;const [x,y]=point(e);pan(down[2]+down[0]-x,down[3]+down[1]-y)
 };
 layer.onpointercancel=()=>down=null;
 layer.onpointerup=e=>{
  const [x,y]=point(e),a=down;down=null;
  if(!a||!target||!visible||Math.hypot(x-a[0],y-a[1])>10||Math.hypot(x+X-target.x,y+Y-target.y+18)>39)return;
  foley('prize');haptic(24);const name=target.name;book.gathered??={};
  book.gathered[name]=(book.gathered[name]??Number(book.finds.includes(name)))+1;
  if(book.finds.includes(name))save();else add('finds',name);score++;foundUntil=now()+1.5;visible=false;
  if(region==='sihwa'&&['소라','가리비'].includes(name))add('stamps','시화 조개 채집');
  if(shells.every(n=>book.finds.includes(n)))add('stamps','해변 탐험가');
  info.textContent=name+' 발견!　·　'+score+'개 채집'
 };
 info.textContent='갯벌을 밀어 보세요 · 살짝 보이는 보물을 톡!';
 loop=t=>{
  pan(X,Y);c.fillStyle='#998472';c.fillRect(0,0,w,h);c.drawImage(land,-X,-Y);
  if(t<1.8)return;
  if(foundUntil&&now()>=foundUntil){
   foundUntil=0;target=null;born=t;
   if(W>w+160||H>h+160){searchFrom=[X,Y];info.textContent='갯벌을 밀어 다른 곳도 살펴보세요'}
   else info.textContent='다음 보물을 찾아보세요'
  }
  if(searchFrom){
   if(Math.hypot(X-searchFrom[0],Y-searchFrom[1])<78)return;
   searchFrom=null
  }
  if(!target&&born&&t-born<1.7)return;
  if(!target||(t-born>5&&now()>foundUntil))spawn(t);
  if(!target)return;
  const age=t-born,found=now()<foundUntil;
  const v=found?1:clamp(Math.min(age,2.5-age)*3,0,1);
  visible=v>.25&&!found;
  if(v<=0)return;
  const x=target.x-X,y=target.y-Y,img=treasure(target.name),scale=(found?112:76)/Math.max(img.width,img.height);
  c.save();c.translate(x,y);c.beginPath();c.ellipse(0,3,20,7,0,0,pi*2);c.fillStyle='#30271e77';c.fill();
  c.beginPath();c.rect(-63,-130,126,133);c.clip();
  c.translate(0,(1-v)*66-(found?56:24));c.rotate(.06*sin(age*4));
  c.shadowColor='#2b211c88';c.shadowBlur=8;c.shadowOffsetY=4;
  c.drawImage(img,-img.width*scale/2,-img.height*scale/2,img.width*scale,img.height*scale);c.restore()
 }
}
function build(v,Group,make,shape,sphere,box,rod,kit){
 marineTools=kit;
 function group(name,draw){const g=new Group();g.name=name;v.add(g);make(g,draw);g.visible=false;return g}
 const hull=(color,x,y,z,a,b,d,r=0)=>shape(sphere,color,x,y,z,a,b,d,0,0,r);
 boat=group('play-boat',()=>{
  hull(0x113653,0,0,0,2,.72,5);box(0xffffff,0,.62,0,3.4,.5,7);box(0xcde8ed,0,1.32,0,2.8,1.1,3);box(0x1c5267,0,1.54,0,2.85,.55,3.1);box(0xffffff,0,2.02,0,3.1,.16,3.4);
  rod(0xfefefe,0,2,0,0,3.4,0,.06);box(0xef6953,.35,3.15,0,.7,.39,.08);
  box(0xb67e4f,0,.89,-2.45,3,.08,1.9);
  for(let j=-5;j<=5;j++)box(0x71432a,j*.255,.94,-2.45,.012,.015,1.85);
  for(let q of [-1,1]){
   box(0xefb14d,q*1.72,.67,0,.04,.12,6.98);
   box(q>0?0xdd4a45:0x4ee2a9,q*1.35,2.16,.7,.2,.17,.27);
   rod(0xe6f2f6,q*1.58,1.34,-3.36,q*1.58,1.34,3.2,.034);
   for(let z=-3;z<=3;z++)rod(0xd8e6de,q*1.58,.86,z,q*1.58,1.34,z,.024);
   for(let z=-1;z<=1;z++)box(0xe9f1f2,q*1.44,1.53,z,.04,.58,.078);
   box(0x254458,q*.97,1.05,-2.83,.82,.26,.5);
   box(0xd8f5f5,q*.97,1.24,-2.83,.82,.13,.5);
  }
  for(let x=-1;x<=1;x++)box(0xf6f6eb,x*.85,1.54,-1.565,.06,.56,.05);
  rod(0xe5f1ee,-1.58,1.34,-3.36,1.58,1.34,-3.36,.032);
  for(let j=0;j<20;j++)hull(j%5<2?0xfffbee:0xe75931,.73+.31*sin(j*pi/10),1.33+.31*cos(j*pi/10),-1.64,.086,.086,.08);
  // Hull trim, a working deck, roof fittings and small nautical details.
  for(let side of [-1,1]){
   box(0xd25b44,side*1.76,.42,-.1,.045,.10,5.8);
   box(0xf0f3ea,side*1.68,.84,1.94,.10,.16,2.5);
   for(let z=-3;z<=3;z+=1.5){
    box(0x284a57,side*1.77,.22,z,.06,.16,.42);
    box(0xe4f3ef,side*1.59,.96,z,.11,.20,.12)
   }
   for(let z=-2.6;z<=2.7;z+=1.3)rod(0xb4c5c4,side*1.59,1.08,z,side*1.59,1.36,z,.018);
   box(0x375963,side*1.42,1.28,.05,.06,.8,2.9);
   box(0xeaf2ed,side*1.44,1.89,.05,.08,.07,2.9);
   for(let j=0;j<14;j++){let a=j*2*pi/14;hull(j%4<2?0xfff6dd:0xe75245,side*1.7,1.18,-1.93+.23*cos(a),.035,.035,.055)}
  }
  box(0x8c644a,0,.94,-2.7,1.3,.09,.52);
  for(let side of [-1,1])rod(0x47616a,side*.54,.94,-2.7,side*.54,.7,-2.7,.035);
  box(0xe6eeee,0,2.12,-.25,2.25,.11,1.8);
  rod(0x99abb0,-.75,2.22,-.6,.75,2.22,-.6,.035);
  hull(0xf4faf3,0,2.27,-.6,.16,.08,.16);
  box(0x183e51,0,.93,2.55,.82,.12,.44);
  rod(0xd4e4df,0,1.04,2.55,0,1.37,2.55,.045);
 });
 boatLights=group('play-boat-night-lights',()=>{
  for(let side of [-1,1]){
   for(let z=-1.12;z<=1.13;z+=.55)box(0xffd986,side*1.46,1.53,z,.045,.43,.42);
   for(let z=-3;z<=3;z+=1.2){
    hull(0xffdd91,side*1.57,1.39,z,.095,.075,.095);
    box(0xffc96b,side*1.71,.91,z,.07,.035,.15)
   }
   hull(side>0?0xff5d4a:0x6bffc1,side*1.36,2.18,.7,.13,.12,.13)
  }
  for(let x of [-.8,0,.8])box(0xffdf9a,x,1.53,-1.59,.55,.42,.035);
  hull(0xffefbb,0,3.45,0,.12,.12,.12)
 });
 boat.add(boatLights);boatLights.position.set(0,0,0);
 liner=group('visiting-liner',()=>{
  // Rounded bow and stepped decks give the distant ship a softer silhouette.
  hull(0x193957,0,.15,0,17,2.2,3.8);hull(0xf1f4f1,1.8,1.45,0,15.1,1.45,3.6);
  box(0x243f59,-2,1.07,0,23,.28,7.5);
  for(let i=0;i<4;i++){
   const x=-1.3-i*.65,y=2.1+i*1.05,len=26-i*3,width=6.9-i*.48;
   hull(0xf6f8f7,x,y,0,len*.52,.72,width*.5);
   for(let side of [-1,1]){
    box(0x38576d,x,y+.04,side*width*.49,len*.88,.42,.06);
    const n=20-i*2;
    for(let k=0;k<n;k++)kit.litBox((k+3*i)%5===0?2:0,0x7496a5,x+(k-(n-1)*.5)*1.05,y+.04,side*(width*.5+.04),.76,.33,.055);
    kit.litBox(3,0xffe5a1,x,y+.62,side*width*.48,len*.84,.072,.075);
    for(let k=-10;k<=10-i*2;k++)box(0xf8f9f4,x+k*1.05,y+.05,side*width*.5,.07,.54,.07);
    rod(0xe7efed,x-len*.43,y+.68,side*width*.46,x+len*.43,y+.68,side*width*.46,.035)
   }
  }
  hull(0xf8faf7,-3.4,6.35,0,7.5,.68,2.4);
  box(0xd65d4a,-6.2,7.05,0,3.1,1.5,2.65);hull(0x213c5b,-6.2,7.87,0,1.8,.3,1.55);
  rod(0xeaf3f3,4.5,5.5,0,4.5,8.5,0,.07);
  kit.litBox(3,0xffedcd,4.5,8.56,0,.28,.28,.28);
  kit.litBox(5,0xf45b48,-6.2,8.24,0,.28,.26,.28);
  for(let side of [-1,1])for(let z=-1;z<=1;z++)hull(0xef914d,-8+z*3,3.65,side*3.36,.95,.28,.38)
 });
 squidFleet=null;
 if(region==='sokcho'){
  // One instanced batch per material for the entire fleet.
  squidFleet=group('sokcho-squid-fleet',()=>{
   for(let row=0;row<3;row++)for(let i=0;i<13;i++){
    const z=87+row*21+sin(i*8+row*3)*8,x=(i-6+row*.31)*10.4+sin(i*3+row)*2.6;
    hull(0x204059,x,.13,z,2.45,.57,.86);
    box(0xf5e3c6,x-.82,.85,z,1.2,.93,1.2);
    rod(0x637486,x,.42,z,x,2.34,z,.065);
    rod(0x637486,x-2,1.58,z,x+2,1.58,z,.055);
    for(let k=-2;k<=2;k++)kit.litBox((row+i)%3?3:0,0xfff4bc,x+k*.81,1.47,z-.24,.49,.39,.45);
    kit.litBox(3,0xffefbd,x,.55,z-.69,3.95,.18,.15);
    for(let k=0;k<5;k++)kit.litBox(3,0xffd574,x+sin(i+k)*.33,.07,z-1.2-k*.86,1.5-k*.26,.032,.16);
   }
  });
 }
 lighthouseGlow=new Group();lighthouseGlow.name='lighthouse-sea-glow';v.add(lighthouseGlow);
 for(const [x,z] of window.__lighthousePositions||[]){
  const geom=new kit.Geometry();geom.setAttribute('position',new kit.Attribute(new Float32Array([-70,0,-70,70,0,-70,70,0,70,-70,0,70]),3));geom.setIndex([0,2,1,0,3,2]);
  const material=new kit.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock:{value:0}},vertexShader:'varying vec2 p; void main(){p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 p; uniform float clock; void main(){float r=length(p); float a=atan(p.x,p.y); float sweep=sin(clock*.28)*1.15; float delta=atan(sin(a-sweep),cos(a-sweep)); float beam=exp(-delta*delta*8.)*smoothstep(8.,22.,r)*(1.-smoothstep(28.,70.,r)); gl_FragColor=vec4(1.,.87,.57,beam*.19);}' });
  const glow=new kit.Mesh(geom,material);glow.position.set(x,0,z);glow.renderOrder=3;glow.userData.showResource=true;lighthouseGlow.add(glow)
 }

 const animals=window.coastalFauna.school(kit,v);
 model=animals;buildDetails(group,hull,box,rod,kit);
 return animals
}
let scenic=false,focusX=0,focusKind=-1,bx,bz,yaw,speed,strength,zoom,preview=0,previewAnimal=false,photoFocusTime=0;
// The Sihwa tidal mesh ends at z=90. Keep the whole pod offshore, even at low tide.
function wildlifeZ(){return region==='sihwa'?104:54}
function wildlife(t){
 const linerPeriod=region==='jeju'?300:1800,linerDuration=90;
 liner.visible=mode!=='fish'&&t%linerPeriod<linerDuration;
 if(liner.visible){let p=t%linerPeriod/linerDuration;liner.position.set(-120+240*p,sea,mode==='fish'?153:region==='sihwa'?141:region==='jeju'?88:108);liner.scale.setScalar(Math.min(1,p*9,(1-p)*9))}
 const golden=(t+217)%43200<30,whale=(t+401)%3600<32,dolphin=(t+184)%900<40,fish=(t+67)%240<18;
 let kind=golden?0:whale?1:dolphin?2:fish?4:-1,period=[43200,3600,900,0,240][kind];
 const observing=mode==='watch'||mode==='photo'&&!scenic;
 let demo=false,u=kind<0?.5:((t+[217,401,184,0,67][kind])%period)/[30,32,40,0,18][kind];
 if((mode==='watch'||mode==='photo')&&kind<0){
  const age=Math.max(0,t-preview);demo=true;kind=[2,4,1][Math.floor(age/15)%3];u=(age%15)/15
 }else if(observing){
  if(kind>=0)preview=t;
  else{
   const age=Math.max(0,t-preview),cycle=age%15;
   if(cycle>=5){
    demo=true;kind=[2,4,1][Math.floor(age/15)%3];u=(cycle-5)/10
   }
  }
 }
 focusKind=kind;const nextFocus=(observing?48:80)*(u-.5);
 if(mode==='photo'&&photoFocusTime){const dt=clamp(t-photoFocusTime,0,.12);focusX+=(nextFocus-focusX)*(1-Math.exp(-dt*1.8))}else focusX=nextFocus;
 photoFocusTime=mode==='photo'?t:0;
 active=['황금 돌고래','고래','돌고래','','물고기 떼'][kind]||'';
 previewAnimal=demo;
 if(demo&&!observing)active+=' · 연습';
 if(region==='jeju'&&kind===2&&!demo&&mode==='watch')add('stamps','제주 돌고래');
 model.forEach((g,i)=>{
  g.visible=mode!=='fish'&&kind>=0&&(kind===i||kind===2&&i===3||kind===4&&i>=5);
  if(g.visible){
   const before=g.userData.airborne;g.swim(t,u,focusX,sea,demo);g.position.z+=wildlifeZ()-54;
   if(mode==='photo'&&before!==undefined&&before!==g.userData.airborne&&t-lastSplash>.32&&!D.querySelector('#seaSnapshot')){
    foley('splash');lastSplash=t
   }
  }
  if(mode==='fish'&&breach&&breach.slot===i&&!result&&bar.dataset.step==='wait'){
   const age=t-breach.start,dir=-breach.side;
   const distance=(breach.z-31)*1.25*clamp(source.clientWidth/source.clientHeight,.42,1.7);
   const x=dir*(distance*.21-2);
   g.breach?.(age,x,sea,breach.z,dir,breach.height);
   if(age>1.75)breach=null
  }
 });
 if(previousRain&&!weather.rain&&hour>=6&&hour<18&&sin(Math.floor(t/600)*781)>.05)rainbow=t+90;if(weather.rain||hour<6||hour>=18)rainbow=0;previousRain=!!weather.rain
}
function watch(){start('watch');preview=now();action('촬영',()=>shot=true)}
function photo(){
 start('photo');D.body.classList.add('seaPhoto');mix=ambience('photo');preview=now();scenic=false;photoFocusTime=0;
 action('촬영',()=>{unlock();shot=true})
}
function capture(){
 shot=false;const out=D.createElement('canvas');out.width=source.width;out.height=source.height;const ctx=out.getContext('2d');
 ctx.drawImage(source,0,0);ctx.drawImage(layer,0,0,out.width,out.height);
 try{
 foley('shutter');
 const url=out.toDataURL('image/jpeg',.94),popup=el('dialog',D.body,'snapshot');
 popup.id='seaSnapshot';popup.setAttribute('aria-label','촬영한 사진');
 const image=el('img',popup,'');image.src=url;image.alt=regions[region]+' 바다 사진';
 const row=el('div',popup,'');
 button(row,'다시 찍기',()=>popup.close());
 button(row,'저장하기',()=>{
  const a=D.createElement('a');a.download='윤슬톡-'+regions[region]+'-'+Date.now()+'.jpg';a.href=url;a.click()
 });
 popup.onclose=()=>popup.remove();popup.showModal();
 const ratio=out.height/out.width;const small=D.createElement('canvas');small.width=320;small.height=320*ratio;small.getContext('2d').drawImage(out,0,0,320,small.height);
 book.photos=[small.toDataURL('image/jpeg',.74),...book.photos.slice(0,5)];
 if(active&&!previewAnimal)add('finds',active);
 if(liner.visible)add('finds','크루즈선');
 if(now()<rainbow)add('finds','무지개');
 if(now()%120<7)add('finds','물고기를 잡는 갈매기');
 save();note('사진을 도감에 담았어요')
 }catch{note('사진을 저장할 수 없어요')}
}
function adjust(isLens){
 const get=()=>isLens?zoom:strength;
 let output;
 function change(n){
 const v=clamp(get()+n*(isLens?.25:.15),isLens?.75:.25,isLens?4:1);
 if(isLens)zoom=v;else strength=v;
 output.textContent=isLens?v+'×':'강도 '+Math.round(v*100)+'%'
 }
 function knob(n){
 const b=action('',()=>change(n));
 const label=(isLens?'배율 ':'강도 ')+(n<0?'낮추기':'높이기');
 b.title=label;b.setAttribute('aria-label',label);
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="'+(isLens?'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15 21 21M7 10H13'+(n>0?'M10 7V13':''):'M5 12H19'+(n>0?'M12 5V19':''))+'"/></svg>'
 }
 knob(-1);output=el('output',bar,'');knob(1);change(0)
}
const sights=[
 ['해변 산책',43,24,51,-12,6,1,44],
 ['해안 전경',0,29,79,0,8,-8,48],
 ['해안선',-45,20,55,4,6,2,45]
];
let sight=0,scopePose=null,scopeFrom=null,scopeMoveAt=0;
function scope(){
 sight=0;scopePose=null;scopeFrom=null;bar.hidden=false;bar.classList.add('scopeNav');
 const move=d=>{if(d&&scopePose){scopeFrom=scopePose.slice();scopeMoveAt=performance.now()/1000}sight=(sight+d+sights.length)%sights.length;zoom=1;title.textContent=region==='incheon'?['영종도','관람차','놀이공원'][sight]:sights[sight][0];pos.textContent=(sight+1)+' / '+sights.length};
 arrow(bar,-1,'이전 풍경',()=>move(-1));
 const info=el('div',bar,''),title=el('strong',info,''),pos=el('small',info,'');
 arrow(bar,1,'다음 풍경',()=>move(1));move(0);
 let x;
 layer.onpointerdown=e=>{x=e.clientX;layer.setPointerCapture(e.pointerId)};
 layer.onpointerup=e=>{if(Math.abs(e.clientX-x)>35)move(e.clientX<x?1:-1)};
 D.addEventListener('keydown',scopeKey);
 function scopeKey(e){
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
 }
 scope.cleanup=()=>D.removeEventListener('keydown',scopeKey)
}
function ride(id){
 start(id);bx=0;bz=58;yaw=0;speed=0;strength=.65;zoom=1;
 if(id==='boat'||id==='ferry')mix=ambience(id);
 if(id==='boat'){bridge();mix.drive(0)}
 if(id==='rail'){layer.onpointerdown=e=>yaw=clamp(yaw+(point(e)[0]/w-.5)*1.6,-2,2);adjust(true)}
 if(['disco','swing'].includes(id)){adjust(false)}
 if(id==='scope')scope();

}
let lastTime=0;
function camera(base,t,dt){
 let time=t-started;
 const look=(x,y,z,a,b,d,f=56,roll=0,near=.25)=>{
 cam.near=near;cam.position.set(x,y,z);cam.aspect=source.clientWidth/source.clientHeight;cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(a,b,d);cam.rotateZ(roll);cam.updateMatrixWorld();return cam};
 switch(mode){
 case 'fish':return look(0,sea+13,15,0,sea+1,72,78);
 case 'dig':case 'feed':return look(0,sea+10,31,0,sea+1,65,64);
 case 'fire':return look(0,sea+6,44,0,sea+28,144,57);
 case 'photo':if(scenic)return base;
 case 'watch':{const x=focusX-(focusKind===4||focusKind===2?1.7:0),d=focusKind===1?22:focusKind===4?10:16;return look(x-2,sea+d*.42,wildlifeZ()-d,x,sea+(focusKind===1?1.8:.55),wildlifeZ(),62,0,d*.42)}
 case 'scope':{
 const options={
 busan:[[24,31,37,-10,7,-5,50],[0,26,39,0,7,-12,57],[-25,26,35,12,7,-5,50]],
 yeosu:[[35,33,40,-8,8,-2,45],[0,29,41,0,8,-8,52],[-32,31,40,9,7,1,46]],
 incheon:[[0,14,32,16,10,104,36],[0,29,79,0,9,-8,48],[-45,20,55,4,6,2,45]]
 };
 const destination=options[region]?.[sight]||sights[sight].slice(1);
 const progress=scopeFrom?clamp((performance.now()/1000-scopeMoveAt)/1.15,0,1):1;
 const ease=progress*progress*(3-2*progress);
 scopePose=destination.map((value,i)=>scopeFrom?scopeFrom[i]+(value-scopeFrom[i])*ease:value);
 if(progress===1)scopeFrom=null;
 const [x,y,z,a,b,d,f]=scopePose;return look(x,sea+y,z,a,sea+b,d,f)
 }
 case 'boat':{
 yaw-=rudder*dt*1.6;meter.textContent=(speed*1.94).toFixed(1);
 const nx=bx+sin(yaw)*speed*dt,nz=bz+cos(yaw)*speed*dt;
 bx=clamp(nx,-46,46);bz=clamp(nz,42,82);
 if(nx!==bx||nz!==bz){
 if(nx!==bx)yaw=-yaw;
 if(nz!==bz)yaw=pi-yaw;
 note('운항 구역 안쪽으로 방향을 바꿨어요')
 }
 boat.visible=true;boatLights.visible=hour>=18||hour<6;boat.position.set(bx,sea+.28+.16*sin(t*2),bz);boat.rotation.y=yaw;
 return look(bx-17*sin(yaw),sea+10,bz-17*cos(yaw),bx+5*sin(yaw),sea+1,bz+5*cos(yaw))}
 case 'rail':{const x=48*sin(time*.16);return look(x,18,-9,x+60*sin(yaw),6,60*cos(yaw),61/zoom)}
 case 'ferry':{let u=Math.min(1,time/55);if(u===1){add('stamps','영종도 도착');stop();note('영종도에 도착했어요');return base}
 return look(-8,sea+5+.25*sin(t),42+172*u,-6,6,243)}
 case 'swing':{const angle=1.03*strength*sin(time*1.6);return look(-11,19+10*(1-cos(angle)),13+10*sin(angle),-11,15+12*sin(angle),55,70)}
 case 'disco':{let a=time*strength*1.7;return look(-10,18+strength*Math.abs(sin(time*4))*3,11,-10+40*sin(a),12,11+40*cos(a),70,.19*strength*sin(time*3))}
 case 'rest':return look(68*sin(time*.036),49,68*cos(time*.036),0,3,11,65);
 default:return base
 }
}
function shrimp(x,y,u,type){
 c.save();const a=Math.min(1,u*3);
 c.translate(w*.54+(x-w*.54)*a,h*.88+(y-h*.88)*a-100*sin(pi*a)+sin(u*16)*2);
 c.rotate(.32+pi*2*a);c.scale(.23,.23);
 if(type==='새우깡'){
  c.fillStyle='#e9bc77';c.strokeStyle='#b48346';c.lineWidth=1.2;c.beginPath();c.roundRect(-13,-4,26,8,4);c.fill();c.stroke();
  for(let j=-8;j<=8;j+=4)line(j,-2,j+2,2,'#f8db9e',1);c.restore();return
 }
 if(type==='작은 물고기'){
  c.beginPath();c.ellipse(0,0,12,4,0,0,2*pi);c.fillStyle='#9ac4cf';c.fill();c.beginPath();c.moveTo(-10,0);c.lineTo(-16,-5);c.lineTo(-16,5);c.closePath();c.fillStyle='#6e9dad';c.fill();dot(7,-1,1,'#183748');c.restore();return
 }
 const shape=(d,color)=>{const path=new Path2D(d);c.fillStyle=color;c.fill(path);c.strokeStyle='#a84f36';c.lineWidth=.85;c.stroke(path)};
 shape('M6 6Q20 7 17 -4Q13 -16 -3 -10L-18 -3L-3 0Q12 -4 6 6Z','#ff9f69');
 shape('M9 4Q-1 1 -4 8L1 9L4 14Z','#ff7250');
 c.strokeStyle='#ffdfbc';c.lineWidth=1.5;
 for(let i=0;i<4;i++){c.beginPath();c.arc(3,0,4+i*.25,-1.85+i*.65,-1.68+i*.65);c.stroke();line(-5+i*3,-1,-8+i*3,4,'#ffcea4',1)}
 for(let i=0;i<3;i++)line(3+i*3,-3+i,4+i*5,-11+i*2,'#ffe3b4',1.1);
 c.beginPath();c.moveTo(-12,-4);c.quadraticCurveTo(-25,-15,-28,-5);c.stroke();
 dot(-8,-6,2,'#341f26');dot(-8.5,-6.6,.65,'white');c.restore()
}
function feed(){
 start('feed','먹이를 고르고 바다를 눌러 던져 주세요');let food=[],chosen='새우';
 bar.hidden=false;bar.classList.add('feedPicker');
 for(const type of ['새우','작은 물고기','새우깡']){const b=button(bar,type,()=>{chosen=type;bar.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b))) });b.setAttribute('aria-pressed',String(type===chosen))}
 layer.onpointerdown=e=>{let [x,y]=point(e);if(food.length<6){foley('gull');food.push({x,y,t:now(),type:chosen})}};
 loop=()=>{food=food.filter(f=>now()-f.t<3.6);for(let f of food){const u=(now()-f.t)/1.8;
 if(u<1)shrimp(f.x,f.y,u,f.type);else add('stamps','갈매기 친구');
 const approach=clamp(1-u,0,1),leave=clamp(u-1,0,1),ease=leave*leave*(3-2*leave);
 gull(f.x+approach*w*.54-ease*w*.62,f.y-180*approach**2-190*ease**2,now(),-1,1,-.18*ease)}}
}
function gull(x,y,t,dir=-1,size=1,bank=0,catchFish=false){
 const beat=t*13,effort=.5+.5*cos(t*2.17),power=Math.min(1,effort*1.45);
 const lift=power*sin(beat),tip=power*sin(beat-.87);
 c.save();c.translate(x,y+lift*.82);c.scale(size*dir,size);c.rotate(bank);
 function fill(color){c.fillStyle=color;c.fill()}
 function shade(y0,y1,a,b){const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 function wing(front){
  c.save();
  const span=front?1:.85;
  c.scale(front?-span:span,1);
  const elbow=-7-6*lift,hand=elbow+2-6*tip,feathers=hand+3-3*tip;
  c.beginPath();c.moveTo(-1,0);
  c.bezierCurveTo(5,elbow*.73,11,elbow-2,16,elbow-2);
  c.quadraticCurveTo(24,hand-2,33,feathers);
  c.lineTo(29,feathers+1);c.quadraticCurveTo(23,hand+4,16,elbow+4);
  c.quadraticCurveTo(9,elbow+6,2,4);
  c.closePath();fill(shade(elbow-2,elbow+9,front?'#fafcfe':'#c5d6e6',front?'#8da7c2':'#7191ae'));
  for(let k=0;k<5;k++){
   const length=34-1.6*k,end=feathers+.86*k,base=elbow+k;
   c.beginPath();c.moveTo(21-k*.47,base);
   c.quadraticCurveTo(29,hand+k*.85,length,end);
   c.quadraticCurveTo(length-3,end+1,21-k*.47,base+1.4);
   fill(k<3?'#223650':'#455e7c');dot(length-.85,end,.48,'#f3fafb')
  }
  c.restore()
 }
 wing(false);
 c.beginPath();c.moveTo(-6,0);c.lineTo(-18,-3);c.quadraticCurveTo(-17,1,-16,3);c.lineTo(-5,3);fill('#c6d7e7');
 c.beginPath();c.moveTo(-15,0);c.bezierCurveTo(-5,-2,3,-3,8,-5);
 c.bezierCurveTo(15,-6,14,2,9,3);c.quadraticCurveTo(3,9,-15,0);fill(shade(-3,6,'#ffffff','#a3bbd2'));
 wing(true);
 c.save();c.translate(10,-2);c.rotate(-bank*.76);
 dot(0,0,3.9,'#f9fcff');dot(1,-.7,.96,'#182738');dot(1.23,-1,.26,'white');
 c.beginPath();c.moveTo(3,-.6);c.quadraticCurveTo(9,-.5,9.2,1.8);c.lineTo(3,1.4);fill('#ffb529');dot(7.5,1.1,.6,'#df5831');
 if(catchFish){
  c.translate(6.5,1.4);c.rotate(.25+.17*sin(t*6));
  c.beginPath();c.ellipse(-1,1,5,1.75,0,0,2*pi);fill(shade(-1,3,'#297695','#f2ffff'));
  c.beginPath();c.moveTo(-5,1);c.lineTo(-9,-1.3);c.lineTo(-9,3.5);fill('#70adc6');dot(2,1,.55,'#143547')
 }
 c.restore();c.restore()
}
function popSound(){
 haptic(28);
 if(book.muted||!window.AudioContext)return;
 try{
  audio??=new AudioContext();
  const t=audio.currentTime,buf=audio.createBuffer(1,Math.floor(audio.sampleRate*.1),audio.sampleRate);
  const samples=buf.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=rand()*2-1;
  const noise=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain(),thump=audio.createOscillator();
  noise.buffer=buf;filter.frequency.setValueAtTime(6800,t);filter.frequency.exponentialRampToValueAtTime(220,t+.06);
  thump.frequency.setValueAtTime(330+rand()*80,t);thump.frequency.exponentialRampToValueAtTime(48,t+.07);
  noise.connect(filter).connect(gain);thump.connect(gain);gain.connect(audio.destination);
  gain.gain.setValueAtTime(.36,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.1);
  noise.start();thump.start();thump.stop(t+.1)
 }catch{}
}
function balloons(){
 start('pop','20초 동안 풍선을 터뜨리세요');let score=0,list=[],bits=[];
 const shape=new Path2D('M0 32 C-10 30 -26 15 -26 -7 C-26 -43 26 -43 26 -7 C26 15 10 30 0 32 M0 31 L-4 37 L4 37 Z');
 layer.onpointerdown=e=>{
  const [x,y]=point(e),b=list.findLast(b=>((x-b.x)/29)**2+((y-b.y)/35)**2<1);
  if(!b)return;
  popSound();score++;list.splice(list.indexOf(b),1);
  for(let j=0;j<14;j++)bits.push({x:b.x,y:b.y,t:now(),a:j*2.4,v:50+rand()*200,col:b.col})
 };
 loop=t=>{
  if(t>=20){if(score>=10)add('stamps','풍선 명사수');stop();return note(score+'개 성공!')}
  while(list.length<7)list.push({base:43+rand()*Math.max(1,w-86),y:h+rand()*h*.55,time:t,s:60+rand()*100,col:pick(['#ed3761','#ffad1e','#04b998','#8a60e8','#208df4'])});
  for(const b of list){
   b.y-=b.s*(t-b.time);b.time=t;b.x=b.base+14*sin(t*1.7+b.s);
   c.save();c.translate(b.x,b.y);c.rotate(.13*sin(t*3+b.s));
   c.beginPath();c.moveTo(0,34);c.bezierCurveTo(9,55,-16,70,cos(t*3)*7,94);c.strokeStyle='#fff9';c.lineWidth=1;c.stroke();
   const fill=c.createRadialGradient(-9,-15,1,0,-3,34);
   fill.addColorStop(0,'#fff9');fill.addColorStop(.42,b.col);fill.addColorStop(.84,b.col);fill.addColorStop(1,'#492443');
   c.fillStyle=b.col;c.fill(shape);c.fillStyle=fill;c.fill(shape);
   c.strokeStyle='#fffe';c.lineWidth=.65;c.stroke(shape);
   c.beginPath();c.ellipse(-12,-17,4,8,.64,0,pi*2);c.fillStyle='#ffffffad';c.fill();
   dot(-17,-6,1.6,'white');c.restore()
  }
  bits=bits.filter(k=>now()-k.t<.42);
  for(const k of bits){const u=now()-k.t;c.save();c.translate(k.x+k.v*u*cos(k.a),k.y+k.v*u*sin(k.a)+360*u*u);c.rotate(k.a+u*18);c.globalAlpha=1-u/.42;c.fillStyle=k.col;c.fillRect(-3,-5,6,10);c.restore()}
  list=list.filter(b=>b.y>-90);label(score+'개 · '+Math.ceil(20-t)+'초',w/2,72)
 }
}
function feature(title,id,subtitle){
 page(title);menu.classList.add('journal');
 const header=el('div',menu,'cover');header.innerHTML=miniature(id)+'<div><b>'+subtitle+'</b><small>윤슬톡　·　'+regions[region]+'</small></div>';
 header.style.marginBottom='12px';header.style.borderRadius='14px'
}
function wish(){
 feature('별똥별 소원',10,'오늘 밤, 별에 담는 한마디');
 const card=el('div',menu,'wishCard'),caption=el('small',card,'');caption.textContent='내가 빈 소원은';
 const words=el('strong',card,'wishWords'),edit=button(card,'',()=>setEditing(true),'wishEdit');edit.setAttribute('aria-label','소원 수정하기');
 edit.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg>';
 const input=el('input',card,'wishInput');input.placeholder='별에 전할 소원을 적어주세요';input.maxLength=60;input.setAttribute('aria-label','소원');
 const send=button(menu,'소원 보내기',()=>{const value=(input.hidden?book.wish:input.value).trim();if(!value){input.focus();return}book.wish=value;save();fire(true)},'primary wishSend');
 function setEditing(on){words.hidden=on;edit.hidden=on;input.hidden=!on;if(on){input.value=book.wish||'';input.focus()}else words.textContent=(book.wish||'')+'이에요';}
 setEditing(!book.wish)
}
function shootWish(){
 const message=el('div',root,'wishMessage');message.textContent=book.wish;message.setAttribute('role','status');
 layer.style.pointerEvents='none';let stamped=false;
 loop=elapsed=>{
  const p=clamp(elapsed/2.1,0,1);
  if(p<1){const x=w*(1.05-.88*p),y=h*(.08+.39*p),tail=Math.min(w,h)*.18;
   c.save();c.globalAlpha=Math.min(1,p*6,(1-p)*5);c.shadowColor='#ffe4a2';c.shadowBlur=18;
   const grad=c.createLinearGradient(x,y,x+tail,y-tail*.44);grad.addColorStop(0,'#fffdf2');grad.addColorStop(1,'#ffe4a200');
   line(x,y,x+tail,y-tail*.44,grad,3);dot(x,y,3.5,'#fffbe5');c.restore()
  }
  if(!stamped&&p>=1){stamped=true;add('stamps','소원을 담은 별')}
 }
}
function fire(wishMode){
 start('fire',wishMode?'':'하늘을 톡 눌러 발사 · 꾹 누르면 연발');
 if(wishMode){shootWish();return}
 const shared=api&&!wishMode,seen=new Set(),shells=[],bursts=[],palettes=[
 ['#ffba47','#fff3b8','#ff855e'],['#ff4b8c','#ffaca0','#ffdf66'],
 ['#5ddaff','#af9cff','#f7feff'],['#ffd67c','#ffb155','#fff6c2'],
 ['#52ffca','#84beff','#ff80af'],['#ff6078','#ffb53a','#fff6d2'],['#ffe358','#fffac9','#ffac45']
 ];
 const labels=['국화','하트','별','버드나무','겹꽃','연발','스마일'];
 let sequence=0,held=null,next=0,lastSent=-10,busy=false,muted=book.muted===true;
 const session=started,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const strip=el('div',root,'pyroTools');
 const indicator=el('i',strip,'');indicator.hidden=!shared;indicator.title='공유 서버 연결 중';
 const style=el('span',strip,'');
 style.textContent=wishMode?'별똥별':'불꽃놀이';
 const sound=button(strip,'',()=>{muted=!muted;book.muted=muted;save();toggle();if(!muted)prepare()});
 function toggle(){
 sound.setAttribute('aria-label',muted?'소리 켜기':'소리 끄기');sound.setAttribute('aria-pressed',String(!muted));
 sound.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 9h4l5-4v14l-5-4H3Z'+(muted?'M16 10l5 5m0-5-5 5':'M16 8q4 4 0 8M19 5q7 7 0 14')+'"/></svg>';
 if(muted&&audio){audio.close();audio=null}
 }
 toggle();
 let noise,master,reports;
 const samples=fetch('/mulgyeol/reports.mp3').then(r=>r.arrayBuffer()).catch(()=>null);
 function prepare(){
 if(muted||!window.AudioContext)return;
 if(audio){if(audio.state==='suspended')audio.resume().catch(()=>{});return}
 try{
 audio=new AudioContext();master=audio.createGain();master.gain.value=.37;master.connect(audio.destination);
 const ctx=audio;
 if(!reports)samples.then(b=>b&&ctx.decodeAudioData(b.slice(0))).then(buf=>reports=buf).catch(()=>{});
 noise=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);
 const d=noise.getChannelData(0);for(let j=0;j<d.length;j++)d[j]=rand()*2-1
 }catch{muted=true;toggle()}
 }
 function effect(x,launch,mini=false,type=0,fly=.65){
 if(muted||!audio||D.hidden)return;
 const a=audio,t=a.currentTime,pan=a.createStereoPanner();pan.pan.value=x*1.6-.8;pan.connect(master);
 function hiss(delay,len,hz,to,volume,attack){
 const src=a.createBufferSource(),g=a.createGain(),filter=a.createBiquadFilter(),at=t+delay;
 src.buffer=noise;filter.type=launch?'bandpass':'lowpass';filter.Q.value=launch?2:.65;
 filter.frequency.setValueAtTime(hz,at);filter.frequency.exponentialRampToValueAtTime(to,at+len);
 g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(volume,at+attack);g.gain.exponentialRampToValueAtTime(.0001,at+len);
 src.connect(filter).connect(g).connect(pan);src.start(at,rand()*.17);src.stop(at+len)
 }
 if(launch){
  hiss(0,fly,720,5100,.31,.14);
  const whistle=a.createOscillator(),gain=a.createGain(),pitch=570+rand()*290;
  whistle.frequency.setValueAtTime(pitch,t);whistle.frequency.exponentialRampToValueAtTime(pitch*2.65,t+fly*.86);
  whistle.frequency.linearRampToValueAtTime(pitch*2.3,t+fly);
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.075,t+.09);gain.gain.linearRampToValueAtTime(.035,t+fly*.8);gain.gain.linearRampToValueAtTime(0,t+fly);
  whistle.connect(gain).connect(pan);whistle.start(t);whistle.stop(t+fly);return
 }
 function report(offset,duration,volume,rate,delay=0){
  if(!reports)return;
  const src=a.createBufferSource(),g=a.createGain();src.buffer=reports;
  src.playbackRate.value=rate*(.95+rand()*.1);
  g.gain.value=volume;src.connect(g).connect(pan);src.start(t+delay,offset,duration)
 }
 if(mini){report(pick([3.61,6.59,7.04]),.36,.39,1+rand()*.65);hiss(0,.12,8500,1800,.17,.002);return}
 report(.265,type===3?2.2:1.64,[1,.68,.76,.98,.83,.69,.75][type],[.91,1.23,1.4,.78,1,1.16,1.32][type]);
 if(type===4||type===6)report(.275,1,.63,1.39,.17);
 if(type===3||type===5)report(2.8,1.48,1.6,1,.26);
 hiss(0,.39,8900,440,.66,.002);
 const sparks=[9,6,14,38,15,23,12][type];
 for(let j=0;j<sparks;j++)hiss(.09+rand()*(type===3?2.3:.88),.035+rand()*.074,8200,1500,.09+rand()*.14,.001)
 }
 function glow(x,y,r,col,alpha){
 if(r<=0||alpha<=.005)return;
 const gradient=c.createRadialGradient(x,y,0,x,y,r);
 gradient.addColorStop(0,col);gradient.addColorStop(.21,col+'92');gradient.addColorStop(1,col+'00');
 c.globalAlpha=clamp(alpha,0,1);c.fillStyle=gradient;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function rocket(x,y,type){
 const margin=Math.min(.26,.19*h/w);
 const X=clamp(x,margin,1-margin),Y=clamp(y,.2,.49);
 shells.push({x:X,y:Y,startX:clamp(.5+(X-.5)*.62+rand()*.1-.05,.15,.85),t:now(),fly:.58+(.5-Y)*.48,type});
 if(shells.length>9)shells.shift();
 effect(X,true,false,type,shells[shells.length-1].fly);style.textContent=labels[type]
 }
 function explode(x,y,type,when,small=false,col){
 const willow=type===3,shape=type===1||type===2||type===6,colors=palettes[type],trails=[];
 const N=small?26:shape?104:willow?85:114;
 const radius=(small?.075:willow?.248:.224)*(1+rand()*.14);
 for(let j=0;j<N;j++){
 const a=2*pi*j/N,angle=2.39996*j+.031*rand(),v=j/N*2-1;
 let dx=cos(angle)*Math.sqrt(1-v*v),dy=v;
 if(type===1){
 dx=sin(a)**3;dy=-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/16-.12
 }else if(type===2){
 const z=j*10/N,k=Math.floor(z),f=z-k,b=k*pi/5-pi/2,d=b+pi/5;
 const r=k%2?.46:1,R=k%2?1:.46;
 dx=(1-f)*r*cos(b)+f*R*cos(d);dy=(1-f)*r*sin(b)+f*R*sin(d)
 }else if(type===6){
  if(j<60){dx=cos(j*pi/30);dy=sin(j*pi/30)}
  else if(j<80){dx=(j<70?-.34:.34)+.07*cos(j*pi/5);dy=-.26+.16*sin(j*pi/5)}
  else{const q=(j-80)/23;dx=(q-.5)*1.18;dy=.16+.39*sin(pi*q)}
 }else if(willow){dx=cos(a)*(.5+rand()*.52);dy=-.18+sin(a)*.79}
 else if(type===4){const size=j%3===0?.48:1;dx=cos(a)*size;dy=sin(a)*size}
 const scale=type===6?1:shape?.974+rand()*.052:1-rand()*.14;
 trails.push({dx:dx*scale,dy:dy*scale,life:(small?.66:willow?2.5:1.58)*(.81+rand()*.38),
  color:col||(type===4?colors[j%3===0?1:0]:shape?colors[0]:pick(colors)),phase:rand()*8})
 }
 bursts.push({x,y,t:when,trails,type,radius,small,played:false,color:col||colors[0],duration:small?.86:willow?3.1:2});
 if(!small){
 const count=type===6?0:shape?3:type===5?8:5;
 for(let j=0;j<count;j++){
 const a=j*2*pi/count+type*.5;
 const spread=shape?.23:.18;
 explode(x+cos(a)*spread*Math.min(w,h)/w,y+sin(a)*spread*Math.min(w,h)/h,0,when+(shape?.78:.31)+j*.092,true,colors[j%3])
 }
 }
 if(bursts.length>72)bursts.splice(0,bursts.length-72)
 }
 function launch(){
 if(!held)return;
 const [x,y]=held,type=sequence++%labels.length,t=now();next=t+.38;
 rocket(x,y,type);
 if(shared&&t-lastSent>=.33){
 lastSent=t;
 const id=crypto.randomUUID();seen.add(id);
 remote('/flares',{from:region,x,y,kind:type,id}).then(r=>seen.add(r.id)).catch(()=>{indicator.className='';indicator.title='이 기기에서만 발사됨'})
 }
 }
 if(shared){
 const read=async()=>{
 if(busy||D.hidden)return;
 busy=true;
 try{
 const rows=await remote('/flares?smile=1&to='+region);
 if(started!==session||mode!=='fire')return;
 indicator.className='connected';indicator.title=regions[region]+' 불꽃놀이 연결됨';
 for(const row of rows.slice(0,8).reverse())if(!seen.has(row.id)){
 seen.add(row.id);rocket(row.x,row.y,row.kind??0)
 }
 if(seen.size>500)seen.delete(seen.values().next().value)
 }catch{indicator.className='';indicator.title='혼자 보기 · 다시 연결 중'}finally{busy=false}
 };
 read();poll=setInterval(read,1200)
 }
 const target=e=>{const [x,y]=point(e);return [clamp(x/w,0,1),clamp(y/h,0,1)]};
 layer.onpointerdown=e=>{
 prepare();toast.hidden=true;layer.setPointerCapture(e.pointerId);held=target(e);launch()
 };
 layer.onpointermove=e=>{if(held&&layer.hasPointerCapture(e.pointerId))held=target(e)};
 layer.onpointerup=layer.onpointercancel=layer.onlostpointercapture=()=>held=null;
 let sendWish=wishMode;
 if(wishMode)prepare();
 loop=elapsed=>{
 const t=now(),s=Math.min(w,h),horizon=h*.735;
 if(held&&t>=next&&!D.hidden)launch();
 c.save();c.globalCompositeOperation='lighter';
 if(sendWish){
 const p=clamp(elapsed/1.15,0,1),x=w*(.87-.53*p),y=h*(.05+.29*p);
 line(x,y,x+w*.11,y-h*.06,'#fffad3',2);glow(x,y,20,'#ffda80',.94);
 if(p===1){sendWish=false;explode(.34,.34,2,t);add('stamps','소원을 담은 별')}
 }
 for(let j=shells.length-1;j>=0;j--){
 const r=shells[j],p=clamp((t-r.t)/r.fly,0,1);
 if(p>=1){explode(r.x,r.y,r.type,t);shells.splice(j,1);continue}
 const px=q=>w*(r.startX+(r.x-r.startX)*q)+sin(q*pi*4)*1.6;
 const py=q=>horizon+(r.y*h-horizon)*(1-(1-q)**1.7);
 for(let k=0;k<25;k++){
 const q=p-k*.014;if(q<=0)break;
 c.globalAlpha=(1-k/25)**2;
 line(px(q),py(q),px(q-.014),py(q-.014),'#ffe4a8',2.4-k*.08);
 dot(px(q)+sin(k*11+t*20)*k*.22,py(q)+rand()*6,1.2,'#ffb851')
 }
 glow(px(p),py(p),18,'#ffaf32',1);dot(px(p),py(p),2.4,'#fffef0');
 glow(r.startX*w,horizon,38,'#ffc569',.84*(1-p))
 }
 for(let j=bursts.length-1;j>=0;j--){
 const b=bursts[j],age=(t-b.t)/1.6;
 if(age<0)continue;
 if(age>b.duration){bursts.splice(j,1);continue}
 if(!b.played){effect(b.x,false,b.small,b.type);b.played=true}
 const X=b.x*w,Y=b.y*h,R=b.radius*s,willow=b.type===3,fade=(1-age/b.duration)**1.35;
 if(!reduced)glow(X,Y,R*1.8,b.color,.25*fade);
 glow(X,Y,R*(.16+age*.65),'#fff5dc',(reduced?.28:1)*Math.exp(-age*7));
 if(!b.small){
 const d=h-horizon;
 for(let k=0;k<64;k++){
 const f=k/64,x=X+sin(k*181.8+t*2.4)*R*(.045+f*.27),y=horizon+d*f;
 c.globalAlpha=fade*(1-f)*(.48+.23*sin(t*7+k));line(x-R*f*.23,y,x+R*f*.23,y,b.color,1+f*3)
 }
 }
 const decay=willow?2.45:3.9,gravity=b.type===6?.07:willow?.245:b.small?.51:.19;
 const stretch=u=>1-Math.exp(-decay*u);
 const u=stretch(age),drop=gravity*age*age;
 for(const p of b.trails){
 if(age>p.life)continue;
 const f=age/p.life,alpha=(1-f)**.8*(.86+.14*sin(age*23+p.phase));
 const dx=R*p.dx,dy=R*p.dy;
 const x=X+dx*u,y=Y+dy*u+R*drop;
 if(b.type===6&&age>.23){
  c.globalAlpha=alpha;dot(x,y,2.15,p.color);c.globalAlpha=alpha*.22;dot(x,y,4.5,p.color);continue
 }
 const tail=Math.max(0,age-(willow?.45:b.small?.12:.29)*(.82+.22*sin(p.phase)));
 const a=stretch(tail),mid=(age+tail)*.5,m=stretch(mid);
 c.globalAlpha=alpha*(willow?.4:.66);c.strokeStyle=p.color;c.lineWidth=b.small?1:willow?1.35:1.15;
 c.beginPath();c.moveTo(X+dx*a,Y+dy*a+R*gravity*tail*tail);
 c.quadraticCurveTo(X+dx*m,Y+dy*m+R*gravity*mid*mid,x,y);c.stroke();
 if(!b.small&&f<.82){
 c.globalAlpha=alpha*.15;c.lineWidth=4;c.stroke();
 c.globalAlpha=alpha*.19;dot(x,y,4.1,p.color);
 const steps=willow?10:4;
 for(let k=1;k<=steps;k++){
 const z=k/steps,q=age-(age-tail)*z;
 c.globalAlpha=alpha*(1-z*.8)*(.7+.29*sin(k*7+p.phase+t*17));
 dot(X+dx*stretch(q)+z*sin(p.phase*k)*2,Y+dy*stretch(q)+R*gravity*q*q+z*3,1.2-.42*z,k%3?p.color:'#ffefce')
 }
 }
 c.globalAlpha=alpha;dot(x,y,(b.small?1.1:1.65)*(1-.42*f),f<.25?'#fff9dc':p.color);
 if(!b.small&&sin(p.phase*52+t*31)>.12){
 const q=tail+(age-tail)*.38;
 c.globalAlpha=alpha*.78;dot(X+dx*stretch(q),Y+dy*stretch(q)+R*gravity*q*q+3,1,'#fff8da')
 }
 }
 }
 c.restore()
 }
}
const MG_BAD=["하지마", "하지말", "그만해", "없애", "폐지", "항의", "민원", "신고", "대통령", "국회", "선거", "투표", "정당", "좌파", "우파", "빨갱이", "수구", "탄핵", "시위", "집회", "여론", "조작", "가짜뉴스", "논란", "사건사고", "씨발", "시발", "씨팔", "시팔", "병신", "븅신", "개새끼", "개새", "새끼", "좆", "지랄", "염병", "엿먹", "꺼져", "닥쳐", "미친놈", "미친년", "또라이", "돌아이", "찌질", "한심", "역겨", "바보", "멍청", "죽어", "혐오", "fuck", "shit", "bitch", "쓰레기", "최악", "엉망", "형편없", "쓸모없", "허접", "구려", "구리다", "후져", "후지다", "노잼", "재미없", "돈아깝", "사기꾼", "불매", "보이콧", "망해라", "망했", "닫아라", "짜증나", "열받", "화나네", "광고", "홍보", "할인", "쿠폰", "특가", "세일", "판매", "구매하세요", "주문하세요", "가입하세요", "무료체험", "수익", "돈벌", "부업", "재테크", "투자", "리딩방", "오픈채팅", "카톡", "카카오톡", "텔레그램", "인스타", "구독", "팔로우", "클릭", "링크", "홈페이지", "연락주세요", "문의주세요", "디엠", "대출", "코인", "주식리딩", "주민번호", "계좌", "전화번호", "http", "www", "닷컴", "쩜컴"],MG_CHO=["ㅅㅂ", "ㅆㅂ", "ㄲㅈ", "ㅂㅅ", "ㄱㅅㄲ", "ㅅㄲ", "ㅈㄹ", "ㅁㅊ", "ㄷㅊ", "ㅈㄴ", "ㅇㅅㄲ", "ㅅㅂㄹ"],MG_NEG=["구려", "쓰레기", "최악", "별로", "엉망", "허접", "후져", "노잼", "재미없", "쓸모없", "형편없", "사기", "망", "짜증", "비난", "욕", "싫", "별로야", "안좋", "못하", "엉터리", "조잡", "촌스"],MG_SVC=["윤슬톡","물결지도", "이사이트", "사이트", "이앱", "서비스", "여기", "이거", "이것"];
const safe=t=>{if(typeof t!=='string'||!t.trim()||t.length>90)return false;const n=t.normalize('NFKC').toLowerCase(),s=n.replace(/[\s\p{P}\p{S}]/gu,'');return !(MG_BAD.some(w=>s.includes(w))||MG_CHO.some(w=>t.toLowerCase().replace(/[\s\p{P}\p{S}]/gu,"").includes(w))||(MG_SVC.some(w=>s.includes(w))&&MG_NEG.some(w=>s.includes(w)))||/(https?:|hxxps?:|www\.|[a-z0-9-]+\.(com|kr|net|io|co|shop|site|xyz|me|tv|gg|ly|app|dev|org|info|biz|online|store)\b)/.test(n)||/@|[0-9]/.test(n))};
function route(from,to,created){
 const [a,b]=coords[from],[x,y]=coords[to],rad=pi/180;
 const d=sin((a-x)*rad/2)**2+cos(a*rad)*cos(x*rad)*sin((b-y)*rad/2)**2;
 const km=Math.round(12742*Math.asin(Math.sqrt(d)));
 const min=Math.max(0,Math.floor((Date.now()-created)/60000));
 return regions[from]+' → '+regions[to]+' · 직선 '+km+' km · '+(min>=60?Math.floor(min/60)+'시간 ':'')+min%60+'분 경과'
}
// Keep only reported IDs for the public lifetime of a bottle, separate from the photo book.
const hiddenBottles=new Set(),hidePrefix='seaHiddenBottle:';
function hideBottle(id){
 hiddenBottles.add(id);
 const card=Array.from(root.querySelectorAll('[data-bottle]')).find(n=>n.dataset.bottle===id);
 if(!card)return;
 const list=card.parentElement;
 card.remove();
 if(!list.childElementCount)text('아직 떠내려온 편지가 없어요.',list)
}
window.addEventListener('storage',e=>{
 if(e.key?.startsWith(hidePrefix)&&e.newValue)hideBottle(e.key.slice(hidePrefix.length))
});
const mailMapHidden=()=>$('#menus')?.inert||$('#menuToggle')?.getAttribute('aria-expanded')==='false';
let lastMailLane=-1;
window.showSeaBottle=()=>{
 if(!root||mode||!menu.hidden||D.hidden||mailMapHidden()||$('#driftingMail')||!navigator.userAgent.includes('MulgyeolAndroid/'))return;
 const b=button(root,'',()=>{b.remove();bottleWorld=null;location.assign('/mulgyeol/mailbox?found')});
 b.style.visibility='hidden';b.id='driftingMail';b.setAttribute('aria-label','바다에 떠 있는 편지 열기');
 const lane=(lastMailLane+1+Math.floor(rand()*(lastMailLane<0?5:4)))%5;
 lastMailLane=lane;
 const q=bottleWorld={x:(lane-2)*7+rand()*3-1.5,z:40+rand()*18,phase:rand()*pi*2,region,
  direction:lane<2?1:lane>2?-1:rand()<.5?1:-1,start:now(),still:matchMedia('(prefers-reduced-motion: reduce)').matches};
 b.style.opacity='0';b.style.pointerEvents='none';
 b.innerHTML='<span class="driftBubble">바다에 편지가 떠 있어요</span><svg viewBox="0 0 76 48" aria-hidden="true"><defs><linearGradient id="driftGlass" x2="0" y2="1"><stop stop-color="#d8ffef" stop-opacity=".82"/><stop offset="1" stop-color="#36a996" stop-opacity=".75"/></linearGradient></defs><ellipse cx="39" cy="39" rx="34" ry="5" fill="#73d6ce" fill-opacity=".2"/><path d="M5 39q11-5 24 0t25 0t15 0" fill="none" stroke="#d9fff6" stroke-opacity=".58" stroke-width="1"/><g transform="rotate(-9 39 27)"><path d="M14 22h8l4-5h31q6 0 6 6v9q0 6-6 6H26l-4-5h-8z" fill="url(#driftGlass)" stroke="#d0fff3" stroke-width="1.3"/><path d="M7 23h8v9H7z" fill="#b58758" stroke="#815d3e"/><path d="M29 23h20v10H29z" fill="#fff4d3" opacity=".9"/><path d="M30 23l9 6 9-6" fill="none" stroke="#ba9071" stroke-width=".8"/><path d="M27 19h26" stroke="white" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/></g><path d="M12 41q12 3 23 0m12 1q9 2 17-1" fill="none" stroke="#e8fffd" stroke-opacity=".42" stroke-width="1"/></svg>';
 const dispose=()=>{clearInterval(check);b.remove();if(bottleWorld===q)bottleWorld=null};
 const check=setInterval(()=>{
  if(!b.isConnected||mailMapHidden()||region!==q.region||bottleWorld!==q)return dispose();
  if(mode||!menu.hidden||now()-q.start>=21.4){
   clearInterval(check);q.leaving=true;b.style.opacity='0';b.style.pointerEvents='none';
   setTimeout(dispose,q.still?180:1550)
  }
 },150);
};
function positionSeaBottle(rendered,Vector,t){
 const b=$('#driftingMail');if(!b||!bottleWorld)return;
 bottleVector??=new Vector();const q=bottleWorld;
 if(q.leaving)return;
 const elapsed=q.still?0:Math.max(0,t-q.start);
 const glide=q.still?0:q.direction*(elapsed*.31+.48*sin(elapsed*.52))+1.05*sin(elapsed*.29+q.phase);
 const swell=q.still?0:.14*sin(elapsed*1.36+q.phase);
 bottleVector.set(q.x+glide,sea+.25+swell,q.z+1.4*cos(elapsed*.19+q.phase)).project(rendered);
 const inView=bottleVector.z>=-1&&bottleVector.z<=1&&Math.abs(bottleVector.x)<.94&&Math.abs(bottleVector.y)<.92;
 const hide=()=>{b.style.opacity='0';b.style.pointerEvents='none'};
 if(!inView||mode||mailMapHidden()||!menu.hidden||!toast.hidden||D.hidden||D.querySelector('dialog[open], #mgCalDlg:not([hidden]), #details:not([hidden]), .mapOptions:not([hidden]), #notice:not([hidden]), #speech:not([hidden]), #shoutDlg:not([hidden]), #facCard:not([hidden]), #masianCard:not([hidden]), #sokchoCard:not([hidden]), #mgCardDlg:not([hidden]), #mgPinList:not([hidden]), #mgPinCard:not([hidden]), #mgVrCard:not([hidden]), #mgMuseumCard:not([hidden])'))return hide();
 if(Array.from(D.querySelectorAll('[aria-modal="true"]')).some(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden'))return hide();
 const frame=root.getBoundingClientRect(),panel=$('#panel')?.getBoundingClientRect();
 const label=b.querySelector('.driftBubble'),half=Math.max(label.offsetWidth,b.offsetWidth)/2+10;
 const bottom=Math.min(frame.bottom,innerHeight,panel?.height?panel.top:Infinity)-frame.top-b.offsetHeight/2-16;
 const top=Math.max(frame.height*.35,80+label.offsetHeight+b.offsetHeight/2);
 if(bottom<top||frame.width<half*2)return hide();
 const x=Math.max(half,Math.min(frame.width-half,(bottleVector.x+1)*frame.width/2));
 const y=Math.min(bottom,(1-bottleVector.y)*frame.height/2);
 if(y<top)return hide();
 b.style.left=x+'px';b.style.top=y+'px';b.style.visibility='visible';b.style.opacity='1';b.style.pointerEvents='auto';
}
function letters(){
 feature('윤슬톡',9,'바다에 편지를 띄우고 닉네임으로 대화해요');
 menu.querySelector('.line .back')?.remove();
 menu.querySelector('.cover small')?.remove();
 const cover=menu.querySelector('.cover');if(cover){const icon=cover.querySelector('svg');if(icon)icon.outerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><g transform="rotate(28 24 24)" stroke="#55718a" stroke-width="2.5" stroke-linejoin="round"><path d="M19 8h10v6l4 4v18c0 3-2 5-5 5h-8c-3 0-5-2-5-5V18l4-4z" fill="#effaf8"/><path d="M19 7h10v5H19z" fill="#e4c59a"/><path d="M19 22h10v12H19z" fill="#fffaf0"/><path d="M19 27h10" stroke="#70bca5"/></g><path d="M7 41q5-3 10 0t10 0t11 0" fill="none" stroke="#8cb7d1" stroke-width="2.5" stroke-linecap="round"/></svg>';}
 const intro=el('div',menu,'bottleIntro');
 intro.innerHTML='<strong>이 바다에 마음을 띄워보세요</strong><p>편지를 보내고, 답장을 받으며 이야기를 나눌 수 있어요.</p>';
 if(navigator.userAgent.includes('MulgyeolAndroid/')){
  if(!book.letters.length){stop();location.assign('/mulgyeol/mailbox');return}
  button(menu,'윤슬톡 열기',()=>location.assign('/mulgyeol/mailbox'),'bottleOpen');
 }else{
  const availability=el('div',menu,'bottleAvailability');
   const referrer=new URLSearchParams({utm_source:'mulgyeol_web',utm_medium:'bottle_popup',utm_campaign:'bottle_letter'});
   const store='https://play.google.com/store/apps/details?id=com.mulgyeolmap.android&referrer='+encodeURIComponent(referrer.toString());
   const open=button(availability,'',()=>location.assign(/Android/i.test(navigator.userAgent)?'intent://mailbox#Intent;scheme=mulgyeol;package=com.mulgyeolmap.android;S.browser_fallback_url='+encodeURIComponent(store)+';end':store),'bottlePlay');
   open.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d2ff" d="M4.2 2.6c-.5.3-.8.9-.8 1.6v15.6c0 .7.3 1.3.8 1.6L13.6 12z"/><path fill="#00f076" d="M4.2 2.6 13.6 12l3.6-3.4L6.4 1.9c-.8-.5-1.6-.2-2.2.7z"/><path fill="#ffce00" d="M17.2 8.6 13.6 12l3.6 3.4 3.1-1.8c1-.6 1-2.2 0-2.8z"/><path fill="#ff3a44" d="M4.2 21.4c.6.9 1.4 1.2 2.2.7l10.8-6.7L13.6 12z"/></svg><b>안드로이드 앱에서 이용하기</b>';
 }
 for(const msg of book.letters){
  const card=el('section',menu,'');text('이 기기에 저장한 링크 편지',card);text(msg.body,card);
  button(card,'숨기기',()=>{book.letters=book.letters.filter(m=>m!==msg);save();letters()})
 }
}
function receive(){
 if(!location.hash.startsWith('#bottle='))return;
 try{const {from,to,t,body}=JSON.parse(decodeURIComponent(location.hash.slice(8))),m={from,to,t,body};if(typeof from!=='string')return;if(m.to!==region||!Object.hasOwn(regions,m.from)||!Number.isFinite(m.t)||!safe(m.body))return;
 if(!book.letters.some(l=>l.t===m.t&&l.body===m.body))book.letters.unshift(m);book.letters.length=Math.min(book.letters.length,30);save();history.replaceState(null,'',location.pathname+location.search);letters()}catch{}
}
function restExit(){
 let idle;
 const wake=()=>{
  clearTimeout(idle);
  close.classList.remove('restIdle');
  idle=setTimeout(()=>close.classList.add('restIdle'),3000);
 };
 close.classList.add('restExit');
 const events=['pointerdown','pointermove','keydown'],options={capture:true,passive:true};
 for(const name of events)D.addEventListener(name,wake,options);
 scope.cleanup=()=>{
  clearTimeout(idle);
  for(const name of events)D.removeEventListener(name,wake,options);
  close.classList.remove('restExit','restIdle');
 };
 wake();
}
function rest(){
 feature('바다 소리',11,'소리와 감상 시간을 골라보세요');
 const sounds=['파도','갈매기','비','천둥','뱃고동'];
 const soundGrid=el('div',menu,'soundGrid');
 const toggles=sounds.map((s,i)=>{
 const l=el('label',soundGrid,'');l.innerHTML=icon([5,5,5,5,15,13][i]);
 if([0,2,3].includes(i))l.querySelector('path').setAttribute('d',i===0?'M2 8Q5 5 8 8T14 8T21 8M2 13Q5 10 8 13T14 13T21 13M2 18Q5 15 8 18T14 18T21 18':i===2?'M5 14A4 4 0 0 1 6 6A6 6 0 0 1 17 8A3 3 0 1 1 18 14ZM7 17L5 21M13 17L11 21M19 17L17 21':'M14 2L4 14H11L9 22L20 9H13Z');
 l.append(s);const b=el('input',l,'');b.type='checkbox';b.checked=book.sounds?.[i]??(i<2);

 return b
 });
 group('자동 종료',[30,60,120].map(min=>[min+'분',()=>{
 book.sounds=toggles.map(b=>b.checked);save();start('rest');restWeather={rain:toggles[2].checked,lightning:toggles[3].checked,next:8+rand()*12,flash:-10};restExit();end=now()+min*60;timer=setTimeout(stop,min*60000);
 if(!D.fullscreenElement&&root.parentElement.requestFullscreen)root.parentElement.requestFullscreen().then(()=>root.dataset.full='yes').catch(()=>{});
 audio=new AudioContext();const a=audio,buf=a.createBuffer(1,a.sampleRate*4,a.sampleRate),data=buf.getChannelData(0);
 for(let j=0;j<data.length;j++)data[j]=rand()*2-1;

 function noise(freq,volume,dest=a.destination){
 let s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=buf;s.loop=true;f.frequency.value=freq;g.gain.value=volume;s.connect(f).connect(g).connect(dest);s.start();return g.gain}
 const thunder=noise(100,0);if(toggles[2].checked)noise(4700,.055);
 // Shuffle the recordings without repeating the previous track.
 if(toggles[0].checked){
  const tracks=[1,2,3,4].map(n=>'/mulgyeol/healing-waves-0'+n+'.mp3');
  const ambience=new Audio();ambience.preload='auto';ambience.volume=.6;
  let index=Math.floor(rand()*tracks.length),closed=false;
  const play=()=>{if(!closed&&!D.hidden&&mode==='rest')ambience.play().catch(()=>{})};
  const next=()=>{if(closed)return;index=(index+1+Math.floor(rand()*(tracks.length-1)))%tracks.length;ambience.src=tracks[index];play()};
  const visibility=()=>{if(D.hidden)ambience.pause();else play()};
  ambience.addEventListener('ended',next);D.addEventListener('visibilitychange',visibility);
  const previousCleanup=scope.cleanup;
  scope.cleanup=()=>{closed=true;ambience.pause();ambience.removeEventListener('ended',next);D.removeEventListener('visibilitychange',visibility);ambience.removeAttribute('src');ambience.load();previousCleanup?.()};
  ambience.src=tracks[index];play()
 }
 function tone(hz,to,len,volume){const osc=a.createOscillator(),g=a.createGain(),t=a.currentTime;osc.frequency.value=hz;osc.frequency.linearRampToValueAtTime(to,t+len);g.gain.value=0;g.gain.linearRampToValueAtTime(volume,t+.1);g.gain.exponentialRampToValueAtTime(.0001,t+len);osc.connect(g).connect(a.destination);osc.start();osc.stop(t+len)}
 let gullAt=8+rand()*12,hornAt=16;
 let gullAudio=null;
 if(toggles[1].checked){
  gullAudio=new Audio('/mulgyeol/healing-seagulls.mp3');gullAudio.preload='none';gullAudio.volume=.38;
  const previousCleanup=scope.cleanup;
  const visibility=()=>{if(D.hidden)gullAudio.pause()};
  D.addEventListener('visibilitychange',visibility);
  scope.cleanup=()=>{D.removeEventListener('visibilitychange',visibility);gullAudio.pause();gullAudio.removeAttribute('src');gullAudio.load();previousCleanup?.()}
 }
 loop=t=>{if(now()>end)return stop();
 if(gullAudio&&t>gullAt){if(!D.hidden){gullAudio.currentTime=0;gullAudio.play().catch(()=>{})}gullAt=t+55+rand()*45}
 if(toggles[4].checked&&t>hornAt){tone(123,119,3,.055);tone(184,179,3,.025);hornAt=t+60}
 if(restWeather?.lightning){if(t>restWeather.next){restWeather.flash=t;restWeather.next=t+18+rand()*30}thunder.setTargetAtTime(.32*Math.exp(-Math.max(0,t-restWeather.flash)*3),a.currentTime,.22)}
 }
 }]))
}
function paintRestWeather(t){
 if(mode!=='rest'||!restWeather)return;
 if(restWeather.rain&&w>0&&h>0){
  c.save();c.lineCap='round';
  // Two quiet depths keep the rain visible without filling the view with long streaks.
  const count=Math.max(32,Math.min(90,Math.round(w*h/5200)));
  for(let layer=0;layer<2;layer++){
   c.strokeStyle=layer?'rgba(219,241,250,.29)':'rgba(210,232,242,.16)';c.lineWidth=layer?.8:.55;c.beginPath();
   const n=layer?Math.round(count*.35):count;
   for(let i=0;i<n;i++){
    const seed=i+layer*131, speed=(layer?235:160)+(seed%7)*8;
    const x=((seed*137.51+t*(layer?9:5))%(w+24))-12;
    const y=((seed*83.73+t*speed)%(h+24))-12;
    const length=(layer?7:5)+(seed%4);
    c.moveTo(x,y);c.lineTo(x-1.2,y+length);
   }
   c.stroke()
  }
  c.restore()
 }
 if(restWeather.lightning){
  const age=t-restWeather.flash;
  if(age>=0&&age<.5){
   const pulse=age<.09?1:age<.16?.16:age<.25?.72:Math.max(0,(.5-age)*2);
   const sky=c.createLinearGradient(0,0,0,h*.58);sky.addColorStop(0,'rgba(221,237,255,'+(.46*pulse)+')');sky.addColorStop(1,'rgba(221,237,255,0)');
   c.save();c.fillStyle=sky;c.fillRect(0,0,w,h*.58);c.restore()
  }
 }
}
function paint(){
 if(!root)return;
 const display=$('#menuToggle')?.getAttribute('aria-expanded')==='false'||window.__coastWatch?'none':'';
 if(launch.style.display!==display)launch.style.display=display;
 const W=source.clientWidth,H=source.clientHeight;
 if(w!==W||h!==H){w=W;h=H;layer.width=w;layer.height=h}
 c.clearRect(0,0,w,h);
 const t=now(),u=t-started;
 if(mode==='rail'||mode==='scope'){
 c.save();c.beginPath();c.rect(0,0,w,h);
 if(mode==='scope'){
  const R=Math.min(w*.48,h*.39);
  c.moveTo(w/2+R,h/2);c.arc(w/2,h/2,R,0,2*pi);
  c.strokeStyle='#cee8fa88';c.lineWidth=2;c.stroke()
 }
 else c.roundRect(w*.07,h*.07,w*.86,h*.86,28);
 c.fillStyle='#122738';c.fill('evenodd');c.restore()
 }
 if(mode==='ferry')label('영종도까지 '+Math.ceil(55-u)+'초',w/2,80);
 if(mode==='watch'&&!shot&&active)label(active,w/2,h*.16);
 if(['','photo','watch','rest'].includes(mode)){
 if(t<rainbow){
  const age=90-(rainbow-t),opacity=Math.min(1,age/9,(rainbow-t)/12);
  const radius=Math.max(w*.55,h*.34),width=Math.max(3,Math.min(w,h)*.012);
  c.save();c.globalAlpha=.23*opacity;c.filter='blur('+Math.max(3,width*.9)+'px)';
  for(let j=0;j<7;j++){c.beginPath();c.arc(w*.54,h*.57,radius+j*width*.68,pi,2*pi);c.strokeStyle=['#aa8fe2','#83a9ed','#7bc6d8','#9bd2b0','#f0d895','#f5bd8e','#ed9ba1'][j];c.lineWidth=width;c.stroke()}
  c.restore()
 }
 if(t%120<7){
  const p=t%120/7,dir=Math.floor(t/120)%2?1:-1;
  const arc=sin(pi*p),travel=(w+108)*p-54;
  gull(dir===1?travel:w-travel,h*(.28+.31*arc*arc),t,dir,.76+.52*arc,.27*sin(2*pi*p),p>.5)
 }
 }
 loop(u);paintRestWeather(u);if(shot)capture()
}
function frame(v,base,U,r,B,Camera,Vector,Group,make,shape,sphere,box,rod,locations,sunrise,kit){
 coords=locations;
 if(scene!==v){
 if(!root)mount();else stop();
 scene=v;gate=undefined;previousRain=false;rainbow=0;region=v.name;cam=new Camera(56,1,.25,1700);
 model=build(v,Group,make,shape,sphere,box,rod,kit);add('stamps',regions[region]);receive();
 if(location.hash==='#fishing'&&species[region]){
  history.replaceState(history.state,'',location.pathname+location.search);
  requestAnimationFrame(()=>{if(!mode)fish()})
 }
 }
 const t=now(),dt=clamp(t-lastTime,0,.12);lastTime=t;sea=U;weather=r;hour=B;
 if(squidFleet){
  squidFleet.visible=(hour>=18||hour<6)&&mode!=='dig';
  squidFleet.position.y=sea+.045*sin(t*1.4)
 }
 if(lighthouseGlow){lighthouseGlow.position.y=sea+.12;lighthouseGlow.visible=(hour>=18||hour<6)&&mode!== 'dig';for(const light of lighthouseGlow.children)light.material.uniforms.clock.value=t}
 if(window.__coastWatch)add('stamps',regions[region]+(window.__coastWatch==='drone'?' 드론쇼':' 불꽃쇼'));
 if($('#wm-park')?.open)add('stamps','월미도 놀이공원');
 if(Math.floor(t)!==root.lastStamp){
 root.lastStamp=Math.floor(t);
 if(Number.isFinite(sunrise)&&Math.abs(B*60-sunrise)<5){
 add('stamps',regions[region]+' 일출');
 if(Object.values(regions).every(v=>book.stamps.includes(v+' 일출')))add('stamps','전국 일출')
 }
 }
 if(region==='jebudo'){if(gate===false&&sea< -4.6)add('stamps','제부도 바닷길');gate=sea< -4.6}
 wildlife(t);
 const rendered=camera(base,t,dt);equipment(rendered,t);positionSeaBottle(rendered,Vector,t);return rendered
}
function placeSpeech(el){
 const ts=performance.now();
 if(el._checkedAt&&ts-el._checkedAt<100)return;
 el._checkedAt=ts;
 const rect=el.getBoundingClientRect();
 const blocked=['#facBtn','#camera','#camera .mapZoom','#camera .mapOptions','#panel','#nolCard','#mapShortcuts'].some(q=>{
  const item=$(q);if(!item||item.hidden)return false;
  const b=item.getBoundingClientRect();
  return b.width&&b.height&&rect.left<b.right+4&&rect.right>b.left-4&&rect.top<b.bottom+4&&rect.bottom>b.top-4&&getComputedStyle(item).visibility!=='hidden'
 });
 el.classList.toggle('speechObscured',blocked)
}
window.seaPlay={get coversScene(){return mode==='dig'&&!root.querySelector('.pairs')&&w<=1800&&h<=1600},cruise,frame,paint,placeSpeech,close:()=>{if(!result)stop()},get fishing(){return mode==='fish'},get fireworks(){return mode==='fire'},get perspective(){return ['fire','watch','photo','scope','boat','rail','ferry','swing','disco','rest','dig','fish','feed'].includes(mode)}}
})();
