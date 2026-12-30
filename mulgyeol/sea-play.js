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
let liner,poll,boatLights,lighthouseGlow;let root,layer,c,bar,menu,toast,launch,close,notice,source;
let veil;
const cross='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M6 18L18 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function miniature(i){
 const x=[0,288,557,840][i%4],y=[34,299,565,831,1095][Math.floor(i/4)];
 return '<span class="miniature" aria-hidden="true" style="--x:'+x/842*100+'%;--y:'+y/1122*100+'%"></span>'
}
function button(parent,label,fn,cls=''){let b=el('button',parent,cls);b.textContent=label;b.onclick=fn;return b}
function note(msg){clearTimeout(notice);toast.textContent=msg;toast.hidden=false;notice=setTimeout(()=>toast.hidden=true,3200)}
let effects,foam,drop,loadingDrop,lastTap=0,castTimer;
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
 case 'drop':
  if(drop){const s=a.createBufferSource(),v=a.createGain();s.buffer=drop;s.playbackRate.value=.96+rand()*.07;v.gain.value=.85;s.connect(v).connect(a.destination);s.start();return}
  sound(0,2600,330,.33,.54);sound(.015,230,80,.16,.19,'sine');sound(.07,330,930,.085,.1,'sine');sound(.13,880,1580,.08,.045,'sine');break;
 case 'cast':sound(0,450,3800,.23,.26);sound(.09,6300,950,.41,.09);break;
 case 'shutter':sound(0,3500,400,.07,.3);sound(.085,1700,430,.08,.23);break;
 case 'boat':sound(0,104,96,.85,.065,'triangle');sound(.02,350,1200,.95,.23);break;
 case 'rail':for(let i=0;i<4;i++)sound(i*.15,1100,140,.11,.2);break;
 case 'gull':sound(0,1050,1720,.13,.042,'triangle');sound(.115,1700,700,.35,.032,'triangle');break;
 case 'prize':sound(0,420,990,.09,.065,'sine');sound(.09,760,1430,.115,.058,'sine');break;
 case 'paper':sound(0,900,4300,.15,.1);sound(.07,3300,750,.23,.14);break;
 default:sound(0,980,300,.035,.13);sound(0,320,155,.044,.065,'sine')
 }
}
D.addEventListener('click',e=>{
 const b=e.target.closest?.('button');
 if(!e.isTrusted||!b||b.disabled||performance.now()-lastTap<75)return;
 lastTap=performance.now();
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
  tools.hidden=!open;rail.classList.toggle('expanded',open);more.setAttribute('aria-expanded',String(open));
  if(open)hideHint()
 }
 expand(false);
 D.addEventListener('pointerdown',e=>{if(!tools.hidden&&!rail.contains(e.target))expand(false)},true);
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
 mail.id='mgShout';mail.title='유리병 보관함';mail.setAttribute('aria-label',mail.title);
 mail.innerHTML='<img src="data:image/webp;base64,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" alt="" aria-hidden="true" style="width:28px;height:28px;object-fit:contain;display:block;margin:auto;pointer-events:none">';
 launch=button($('#camera'),'',home,'icon glass launch');
 arrangeRail(mail);
 launch.title='바다에서 놀기';launch.setAttribute('aria-label',launch.title);launch.insertAdjacentHTML('afterbegin',helm('Launch'));
 veil=el('div',root,'veil');veil.hidden=true;veil.onclick=stop;
 menu=el('section',root,'panel');menu.setAttribute('role','dialog');bar=el('div',root,'bar');toast=el('div',root,'toast');
 close=button(root,'',()=>stop(),'exit');close.innerHTML=cross;close.setAttribute('aria-label','체험 종료');close.title='체험 종료';
 for(let n of [menu,bar,toast,close])n.hidden=true;
 D.addEventListener('keydown',e=>{if(e.key==='Escape'&&result){e.preventDefault();return}
 if(e.key==='Escape'&&(mode||!menu.hidden)){
  if(!menu.hidden&&menu.querySelector('.detail'))menu.querySelector('.back').click();else stop()
 }});
 D.addEventListener('fullscreenchange',()=>{if(!D.fullscreenElement&&mode==='rest')stop()});
}
function stop(){
 clearTimeout(castTimer);
 scope.cleanup?.();scope.cleanup=null;
 veil.hidden=true;result?.remove();result=null;bend=0;aimX=.5;menu.classList.remove('helmMenu','journal');bar.className='bar';pullSide=0;root.querySelector('.tidal')?.remove();delete bar.dataset.step;mode='';loop=()=>{};clearInterval(poll);clearTimeout(timer);audio?.close();audio=null;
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
 ['바다 탐험',0,[['유람선 운전',()=>ride('boat')],['보물 찾기',dig],['생물 관찰',watch],['사진 찍기',photo],['망원경',()=>ride('scope')],['먹이 주기',feed],['불꽃놀이',()=>fire(false)]]],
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
 button(deck,'',hub[1],'hub').innerHTML=miniature(hub[2]??16)+'<span>'+hub[0]+'</span>'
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
 lever.oninput=()=>speed=Number(lever.value);
 button(box,'정지',()=>{lever.value=0;speed=0;turn(0)});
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
 a.href='/mulgyeol/'+k+'/';a.innerHTML=miniature([16,1,0,4,15,1,5,6,3,8,19,15,2][i])+'<span>'+v+'</span>'+(visited?'<span class="passportSeal" aria-hidden="true"><i>물결지도</i><b>방문 완료</b><i>★ 해안 여행 ★</i></span>':'');a.title=visited?'방문 완료':'아직 방문하지 않은 해안';a.setAttribute('aria-label',v+' · '+a.title)
 });
 const sunrise=Object.values(regions).filter(v=>book.stamps.includes(v+' 일출'));
 text('전국 일출  '+sunrise.length+' / 13 · '+(sunrise.join(' · ')||'해 뜨는 시각에 방문해 보세요'));
 el('h3',menu,'').textContent='체험 스탬프';
 const stamps=el('div',menu,'grid');
 for(const name of ['월미도 관람차','광안리 불꽃쇼','해운대 드론쇼','제부도 바닷길','시화 조개 채집','제주 돌고래','전국 일출','영종도 도착','갈매기 친구','풍선 명사수','낚시 성공','해변 탐험가','소원을 담은 별']){
 const ok=book.stamps.includes(name),stamp=el('div',stamps,'stamp'+(ok?' done':''));
 stamp.setAttribute('aria-label',name+' · '+(ok?'완료':'미완료'));
 const mark=el('span',stamp,'missionMark');el('small',mark,'').textContent=ok?'물결지도 · MISSION':'아직 도착 전';el('strong',mark,'').textContent=name;el('small',mark,'').textContent=ok?'★ 완료 ★':'도전해 보세요'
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
function illustration(parent,name){
 const canvas=plate(name);
 const img=el('img',parent,'specimen');img.alt=name;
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
 const head=el('div',menu,'cover');head.innerHTML=miniature(title==='여행 여권'?7:8)+'<div><b>'+caption+'</b><small>물결지도　·　'+regions[region]+'</small></div><strong>'+amount+' / '+total+'</strong>';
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
 function detail(name,tile){
  const offset=menu.scrollTop,treasure=shells.includes(name),f=best.get(name);
  const card=el('div',menu,'detail'),back=menu.querySelector('.back');
  const hidden=[tabs,content,menu.querySelector('.cover'),menu.querySelector('progress')];
  hidden.forEach(n=>n.hidden=true);
  const head=el('div',card,'exhibit');
  el('small',head,'').textContent=(name==='초대형 참다랑어'?'✦ 전설 · 초대형':(rare.includes(name)?'희귀 · ':'')+(treasure?'해변 보물':'바다 생물')+'　'+String((treasure?shells:illustrations).indexOf(name)+1).padStart(2,'0'));
  if(tile.classList.contains('missing')){head.classList.add('locked');lockMark(head)}
  illustration(head,name);
  el('h2',card,'').textContent=name;
  if(treasure){
   text(book.finds.includes(name)?'해변에서 발견한 보물이에요.':'보물 찾기에서 갯벌 사이로 살짝 드러나는 보물을 찾아보세요.',card);
   button(card,'보물 찾기',dig,'primary go')
  }else{
   const locations=Object.keys(regions).filter(k=>name==='황금참돔'||legendary[k]===name||species[k].split(' ').includes(name));
   if(name==='초대형 참다랑어')text('제주 바다에서 극히 드물게 입질해요. 힘이 매우 강해 줄을 끊고 달아나기 쉬워요.',card);
   if(f){
    text('개인 최고 기록 · '+f.place,card);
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
 button(content,index?'보물 찾기':'바다낚시',index?dig:fish,'primary go').insertAdjacentHTML('afterbegin',icon(index));
 if(!index){
  const ports=el('details',content,'portBook');
  const rows=Object.entries(species).map(([key,stock])=>[key,stock.split(' ')[0]]);
  el('summary',ports,'').textContent='지역 한정 어종　'+rows.filter(([k,n])=>book.fish.some(f=>f.name===n&&f.place===regions[k])).length+' / '+rows.length;
  for(const [key,n] of rows){
   const got=book.fish.some(f=>f.name===n&&f.place===regions[key]);
   const a=el('a',ports,got?'collected':'');a.href='/mulgyeol/'+key+'/';
   a.textContent=(got?'✓  ':'○  ')+regions[key]+'　'+n+(key===region?' · 현재':'　›');
   if(key===region)a.removeAttribute('href');
  }
 }
 const list=el('div',content,'catalog');
 const found=n=>index?book.finds.includes(n):best.has(n);
 const local=n=>species[region].split(' ').includes(n);
 const endemic=n=>Object.values(species).some(row=>row.split(' ')[0]===n);
 const score=n=>Number(local(n))*8+Number(endemic(n))*4+Number(found(n));
 for(const name of [...(index?shells:names)].sort((a,b)=>score(b)-score(a))){
 const tile=button(list,'',()=>detail(name,tile),'tile'+(found(name)?'':' missing')+(name==='초대형 참다랑어'?' legendaryFish':''));
 if(!found(name))lockMark(tile);illustration(tile,name);el('b',tile,'').textContent=(rare.includes(name)?'✦ ':'')+name;
 const f=best.get(name);
 el('small',tile,'').textContent=name==='초대형 참다랑어'?(f?'전설 · '+f.cm+' cm':'전설 · 제주 극희귀'):f?f.cm+' cm · '+f.kg+' kg':index?(found(name)?'채집 완료':rare.includes(name)?'희귀 보물':'미발견'):rare.includes(name)?'전국 · 희귀':local(name)?endemic(name)?'이곳 한정':'이곳에서 출현':regions[Object.keys(species).find(k=>species[k].split(' ').includes(name))]+(endemic(name)?' 한정':' 등')
 }
 }
 ;['어종','보물','사진','순위'].forEach((title,i)=>button(tabs,title,()=>show(i)));show(0)
}
let crank,pullSide=0,rig,shaft,tip,castAt=0,bend=0,aimX=.5,result,wake,seat={},rodSets=[];
const rodStyles=[['바다',0x142d3d,0x296475,0xde9955,0xffb853],['노을',0x8c2937,0xe86152,0x472738,0xffd582],['청록',0x075762,0x35bcae,0x255f57,0xc3f5dc],['골드',0x463820,0xb88c37,0x352f2b,0xffdd75],['라벤더',0x4d3979,0x9674c6,0x453c63,0xe8ceff]];
let rodChoice=0,baitChoice='새우';
const regionalBait={incheon:'지렁이',masian:'지렁이',sihwa:'새우',daebudo:'지렁이',jebudo:'새우',anmyeondo:'지렁이',ganghwa:'지렁이',busan:'떡밥',haeundae:'떡밥',sokcho:'새우',mokpo:'새우',yeosu:'새우',jeju:'떡밥'};
function buildDetails(group,hull,box,rod){
 rodSets=[];
 rodStyles.forEach(([name,dark,light,grip,trim],styleIndex)=>{
 rig=group('fishing-tackle-'+styleIndex,()=>{
 rod(0x162a39,0,-.6,0,0,.47,0,.044);
 rod(grip,0,-.4,0,0,.21,0,.046);
 for(let y of [-.35,-.29,.16,.22,.44])rod(trim,0,y,0,0,y+.022,0,.05);
 rod(dark,0,.32,0,-.09,.32,.1,.019);
 rod(light,-.09,.19,.1,-.09,.39,.1,.085);
 for(let y of [.22,.34])rod(trim,-.09,y,.1,-.09,y+.035,.1,.092);
 rod(trim,-.15,.29,.1,-.24,.29,.1,.016);
 });
 crank=group('reel-handle',()=>{
  rod(trim,0,0,0,0,-.12,0,.018);hull(dark,0,-.13,0,.038,.056,.038)
 });
 crank.position.set(-.24,.29,.1);crank.visible=true;rig.add(crank);
 shaft=[];
 const segment=.43;
 for(let j=0;j<7;j++){
 const part=group('rod-section',()=>{
 const r=.028-j*.0028;
 rod(j%2?light:dark,0,0,0,0,segment,0,r*(styleIndex===3?1.18:styleIndex===4?.86:1));
 rod(trim,0,segment-.035,0,0,segment,0,r+.004);
 rod(0xabc9ca,0,segment,0,-.045,segment,.01,.008)
 });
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
 mountOnCamera(rig);
 const a=clamp((t-castAt)/.65,0,1),s=clamp(camera.aspect,.42,1.6);
 rig.translateX(.54*s);rig.translateY(-.84+.05*sin(2*t));rig.translateZ(-1.34);
 rig.rotateZ(.08*s+(1-aimX)*.27*s);rig.rotateX(result?-.25+.06*sin(t*2):-.88+.43*sin(pi*a)+.16*bend);
 shaft.forEach((part,i)=>{
  const flex=.28+i*.21;
  part.rotation.x=-(.023+.15*bend)*flex;
  part.rotation.z=-pullSide*(.042+.084*bend)*flex*s
 });
 rig.updateMatrixWorld(true);tip.set(0,.43,0).applyMatrix4(shaft[6].matrixWorld).project(camera)
}
function measure(parent,f){
 const stats=el('div',parent,'stats');
 for(const [name,value,unit] of [['길이',f.cm,'cm'],['무게',f.kg,'kg']]){
 const field=el('div',stats,'');el('small',field,'').textContent=name;el('strong',field,'').textContent=value;field.append(unit)
 }
}
// The line ends at the mouth. Scale the body in map coordinates and let the tail lag behind the lift.
function showCatch(f,origin,age){
 const fish=plate(f.name),rise=clamp(age/1.06,0,1),ease=1-(1-rise)**3;
 const small=h<390,room=Math.min(h*(small?.45:.48),w*.66);
 const length=room*(.36+.64*clamp((f.cm-12)/96,0,1));
 const crab=f.name==='꽃게'||f.name==='문어',squid=f.name==='오징어';
 const aspect=fish.height/fish.width;
 const pivot=crab?[.5,.12]:squid?[.92,.08]:[.046,.54];
 const swing=.15*sin(4.2*age)*Math.exp(-age*.42)+.045*sin(age*2.2);
 const twitch=sin(15*age)*(.16*Math.exp(-age*.7)+.038*Math.pow(Math.max(0,sin(age*2.4)),4));
 const tx=w*(1+tip.x)/2,ty=h*(1-tip.y)/2;
 const targetX=clamp(tx+swing*room*.38,w*.12,w*.88);
 const targetY=clamp(ty+h*.23,h*.18,h*.68);
 const x=origin.x*w*(1-ease)+targetX*ease;
 const y=origin.y*h*(1-ease)+targetY*ease-sin(rise*pi)*h*.045+sin(age*2.8)*2;
 c.save();c.lineWidth=1.4;c.strokeStyle='#f2ffffe6';c.shadowColor='#001e38';c.shadowBlur=3;
 c.beginPath();c.moveTo(tx,ty);c.lineTo(x,y);c.stroke();
 c.strokeStyle='#dce5eb';c.lineWidth=2;c.beginPath();c.arc(x+2,y+2,5,-.7,pi*1.45);c.stroke();
 dot(x,y-4,2.4,'#ffb553');
 c.save();c.translate(x,y);c.rotate((crab?0:squid?-2.28:1.46)+swing+twitch);
 const size=length*(.34+.66*ease);
 c.scale(size/ fish.width,size/fish.width);
 c.translate(-fish.width*pivot[0],-fish.height*pivot[1]);
 c.shadowColor='#052e4640';c.shadowBlur=6;c.shadowOffsetY=4;
 if(crab||squid)c.drawImage(fish,0,0);
 else{
  const joint=Math.round(fish.width*.72);
  c.drawImage(fish,0,0,joint+1,fish.height,0,0,joint+1,fish.height);
  c.shadowBlur=0;c.shadowOffsetY=0;c.translate(joint,fish.height*.5);c.rotate(-twitch*.98);
  c.drawImage(fish,joint,0,fish.width-joint,fish.height,0,-fish.height*.5,fish.width-joint,fish.height)
 }
 c.restore();c.shadowBlur=0;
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
}
function landed(f,first,record,origin){
 result=el('section',root,'landed');bar.hidden=toast.hidden=close.hidden=true;const gesture=root.querySelector('.castGestureHint');if(gesture)gesture.hidden=true;
 const dialog=result,at=now();
 dialog.setAttribute('role','dialog');dialog.setAttribute('aria-label','낚시 결과');
 const data=el('div',dialog,'');
 el('small',data,'').textContent=f.place+'  ·  '+(f.name==='초대형 참다랑어'?'✦ 전설의 초대형 어종':first?'도감 첫 등록':record?'개인 최고 기록':'낚시 성공');
 el('strong',data,'').textContent=f.name;
 el('span',data,'').textContent=f.cm+' cm   ·   '+f.kg+' kg';
 const dismiss=button(dialog,'닫기',null,'primary');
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
  bend=.29+.10*sin(age*6)*Math.exp(-age*.6)+.09*f.cm/108;
  aimX=.5;showCatch(f,origin,age);
  if(age>.95&&dismiss.disabled){
   dialog.classList.add('shown');dismiss.disabled=false;dismiss.focus({preventScroll:true});foley('prize')
  }
 };
 loop()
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
 else dot(x,y-26,2.2,'#ffeaa2');c.restore()
}
let w,h,coords,gate,bottleWorld=null,bottleVector=null;
function point(e){const r=layer.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,2*pi);c.fillStyle=color;c.fill()}
function line(x,y,X,Y,color,width=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function label(t,x,y){c.font='bold 16px sans-serif';c.textAlign='center';c.strokeStyle='#092933';c.lineWidth=4;c.strokeText(t,x,y);c.fillStyle='white';c.fillText(t,x,y)}
const species={
 incheon:'숭어 농어 고등어',masian:'망둥어 농어 전갱이',sihwa:'삼치 고등어 전갱이',daebudo:'광어 농어 고등어',
 jebudo:'꽃게 농어 전갱이',anmyeondo:'가자미 전갱이 농어',ganghwa:'우럭 농어 고등어',busan:'감성돔 전갱이 고등어',
 haeundae:'벵에돔 고등어 전갱이',sokcho:'오징어 고등어 전갱이',mokpo:'문어 농어 전갱이',yeosu:'참돔 농어 고등어',jeju:'돌돔 전갱이 고등어'
};
// Game ranges in cm and weight coefficients. Each coast has one signature species.
const sizes={숭어:[21,83,11],망둥어:[12,29,16],삼치:[33,108,7],광어:[24,97,12],꽃게:[12,23,51],
 가자미:[16,54,13],우럭:[17,62,22],감성돔:[24,64,23],벵에돔:[16,51,24],오징어:[18,59,5],
 문어:[24,88,7],참돔:[24,92,18],돌돔:[20,72,24],농어:[27,105,10],전갱이:[14,44,13],고등어:[20,52,13],황금참돔:[55,108,18],'초대형 참다랑어':[130,220,16]};
function fish(){
 warmDrop();
 loadArt();
 start('fish');D.body.classList.add('seaFishing');
 const picker=el('div',root,'rodPicker');picker.setAttribute('role','group');picker.setAttribute('aria-label','낚싯대 디자인 선택');
 const rodRow=el('div',picker,'rodRow');rodRow.setAttribute('role','group');rodRow.setAttribute('aria-label','낚싯대 색상');
 rodStyles.forEach(([name],i)=>{const b=button(rodRow,name,()=>{rodChoice=i;rodRow.querySelectorAll('button').forEach((item,j)=>item.setAttribute('aria-pressed',String(j===i)))},'rodOption rodOption'+i);b.setAttribute('aria-pressed',String(i===rodChoice))});
 const baitRow=el('div',picker,'baitRow');baitRow.setAttribute('role','group');baitRow.setAttribute('aria-label','미끼 선택');
 el('span',baitRow,'baitLabel').textContent='미끼';
 for(const bait of ['새우','지렁이','떡밥']){const b=button(baitRow,bait,()=>{baitChoice=bait;baitRow.querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===b)))},'baitOption');b.setAttribute('aria-pressed',String(bait===baitChoice))}
 const gestureHint=el('div',root,'castGestureHint');gestureHint.setAttribute('aria-hidden','true');gestureHint.innerHTML='<span class="castGestureArrow">↑</span><span>위로 밀어 던지기</span>';
 const pool=species[region].split(' ');
 const phase=()=>$('#phase')?.textContent.trim()||'';
 bar.classList.add('angler');bar.hidden=false;
 const caption=el('div',bar,'fishingTitle'),status=el('strong',caption,''),reading=el('span',caption,'');
 status.setAttribute('aria-live','polite');
 const dial=el('div',bar,'reelDial');
 dial.innerHTML='<svg viewBox="0 0 140 140" aria-hidden="true"><circle class="track" cx="70" cy="70" r="57"/><circle class="charge" cx="70" cy="70" r="57" pathLength="100"/><circle class="safeArc" cx="70" cy="70" r="47" pathLength="100"/><g class="needle"><circle cx="70" cy="23" r="5"/></g></svg>';
 const hint=el('div',bar,'fishingHint');
 const assign=(node,value)=>{if(node.textContent!==value)node.textContent=value};
 function display(title,sub,value=''){
  assign(status,title);assign(hint,sub);assign(reading,value);
  dial.hidden=bar.dataset.step!=='fight'
 }
 let cast,activePointer,castGesture,lastClick=0,noise;
 const clock=()=>performance.now()/1000;
 function ready(msg){
  cast=null;activePointer=null;castGesture=null;bend=0;pullSide=0;aimX=.5;picker.hidden=false;gestureHint.hidden=false;bar.dataset.step='ready';
  display(msg?'아, 놓쳤어요!':regions[region]+' 한정 · '+pool[0],msg?msg+' · 아래에서 위로 밀어 다시 던져요':'화면 아래에서 바다 쪽으로 밀어 던지세요',msg?'':pool.filter(n=>book.fish.some(f=>f.name===n&&f.place===regions[region])).length+' / 3종');
  bar.classList.toggle('fishingFailed',!!msg);toast.hidden=true
 }
 ready();
 // A splash at the float, a short drag click when line runs off the spool.
 function cue(kind){
  if(book.muted||!window.AudioContext)return;
  try{
   if(!audio){
    audio=new AudioContext();
    noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);
    const samples=noise.getChannelData(0);
    for(let i=0;i<samples.length;i++)samples[i]=rand()*2-1
   }
   const click=kind==='click',nibble=kind==='nibble';
   const at=audio.currentTime,len=click?.041:nibble?.16:.48;
   const src=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();
   src.buffer=noise;f.type='bandpass';f.frequency.setValueAtTime(click?3000:1800,at);
   f.frequency.exponentialRampToValueAtTime(click?1200:300,at+len);
   g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(click?.055:nibble?.075:.32,at+.008);
   g.gain.exponentialRampToValueAtTime(.0001,at+len);
   src.connect(f).connect(g).connect(audio.destination);src.start(at,rand()*.3);src.stop(at+len);
   if(click){
    const drag=!cast.held,step=drag?.022:.033+cast.tension*.00013;
    for(let i=0;i<(drag?4:2);i++){
     const t=at+i*step,pawl=audio.createOscillator(),gain=audio.createGain();
     pawl.type='triangle';pawl.frequency.setValueAtTime((drag?2840:1630)+rand()*150,t);
     pawl.frequency.exponentialRampToValueAtTime(drag?910:420,t+.014);
     gain.gain.setValueAtTime(i?.045:.085,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.021);
     pawl.connect(gain).connect(audio.destination);pawl.start(t);pawl.stop(t+.024)
    }
   }
  }catch{}
 }
 function throwLine(x,y){
  const n=rand(),preferred=/밀물|만조/.test(phase())?0:1,dark=hour<6||hour>=19;
  const prime=(dark?.45:.32)+(preferred===0?.08:0);
  const name=legendary[region]&&n<.005?legendary[region]:n<(weather.rain?.04:.018)?'황금참돔':n<prime?pool[0]:pool[n<prime+(1-prime)*(preferred?.36:.65)?1:2];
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
  cast={x,y,start,bite:start+wait,nibbles,window:legendaryCatch?.85:2.55-power*.91,name,cm,kg,power,legendaryCatch,
   length,left:length,current:preferred?1:-1,tension:43,held:false,phase:rand()*pi*2};
  aimX=x;castAt=now();toast.hidden=true;picker.hidden=true;gestureHint.hidden=true;bar.classList.remove('fishingFailed');bar.dataset.step='wait';warmDrop();foley('cast');haptic(13);
  const thrown=cast;clearTimeout(castTimer);
  castTimer=setTimeout(()=>{if(cast===thrown&&!D.hidden){foley('drop');haptic(18)}},560);
  display('입질 기다리는 중','찌가 깊이 잠길 때 한 번 누르세요','0:00')
 }
 function hook(t){
  const f=cast;
  f.hooked=t;f.last=t;f.change=t+1.55;f.sprinting=false;
  f.force=0;f.held=true;f.heading=rand()<.5?-1:1;f.sway=0;
  bar.dataset.step='fight';toast.hidden=true;
  haptic([28,26,42]);cue('strike')
 }
 function release(e){
  if(castGesture&&castGesture.id===e.pointerId){
   const start=castGesture;castGesture=null;const [x,y]=point(e);
   if(start.y-y>=Math.max(40,h*.1))throwLine(clamp(x/w,.08,.92),clamp(y/h,.43,.71));
   else note('화면 아래에서 바다 쪽으로 밀어 던져 주세요');
   return
  }
  if(activePointer!==e.pointerId)return;
  activePointer=null;if(cast)cast.held=false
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
  activePointer=e.pointerId;layer.setPointerCapture(e.pointerId);cast.held=true
 };
 layer.onpointerup=release;
 layer.onpointercancel=layer.onlostpointercapture=e=>{if(castGesture?.id===e.pointerId)castGesture=null;if(activePointer===e.pointerId){activePointer=null;if(cast)cast.held=false}};
 function land(f){
  const record={month:month(),name:f.name,cm:f.cm,kg:f.kg,place:regions[region]};
  const same=book.fish.filter(item=>item.name===f.name);
  book.fish.unshift(record);save();add('stamps','낚시 성공');
  cast=null;activePointer=null;castGesture=null;bend=0;pullSide=0;
  haptic([22,40,30]);foley('drop');landed(record,!same.length,same.every(item=>item.cm<f.cm),{x:aimX,y:.73});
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
   if(f.sprinting){f.heading*=-1;haptic([18,34,Math.round(20+f.power*28)])}
   f.change=t+(f.sprinting?(f.legendaryCatch?1.5:.9)+rand()*.75+f.power*.5:(f.legendaryCatch?.8:1.65)+rand()*1.55)
  }
  f.force+=((f.sprinting?1:0)-f.force)*(1-Math.exp(-dt*5));
  f.sway+=(f.heading*(.25+.75*f.force)-f.sway)*(1-Math.exp(-dt*1.9));
  pullSide+=(f.sway-pullSide)*(1-Math.exp(-dt*9));
  const pull=f.force*(11+stamina*21+f.power*9+(f.legendaryCatch?12:0));
  f.tension+=dt*((f.held?24+8*f.power:-29)+pull+5*sin(5*t+f.phase));
  if(f.tension>=100)return ready('줄이 끊어졌어요');
  if(f.tension<=0)return ready('줄이 느슨해졌어요');
  const safe=f.tension>=22&&f.tension<=78;
  const reel=f.held&&safe?(3.8-f.power*.42+.5*(1-stamina))*(1-.58*f.force)*(f.legendaryCatch?.78:1):0;
  if(reel>0)crank.rotation.x-=dt*reel*2.4;
  const run=f.force*(.45+stamina*.77+f.power*.18);
  f.left=Math.min(f.length*1.2,f.left+dt*(run-reel));
  if(f.left<=0)return land(f);
  bend=clamp(.07+f.tension/118+.035*sin(12*t),0,.98);
  const danger=!safe;
  if(danger&&!f.danger)haptic([28,30,18]);
  f.danger=danger;
  if(reel>0&&t>(f.tick||0)){haptic(8);f.tick=t+.31-.12*f.power}
  dial.style.setProperty('--progress',Math.max(0,100*(1-f.left/f.length)).toFixed(1));
  dial.style.setProperty('--angle',(f.tension*3-150).toFixed(1)+'deg');
  dial.classList.toggle('danger',danger);
  dial.classList.toggle('winding',reel>0);
  const state=f.tension>78?'풀어요':f.tension<22?'감아요':f.sprinting?'버텨요':f.held?'감는 중':'눌러 감기';
  display(state,'흰 점을 초록 구간에 유지',Math.max(.1,f.left).toFixed(1)+' m');
  if((reel>0||f.sprinting)&&t-lastClick>(f.sprinting?.072:.14-.055*f.power)){
   lastClick=t;
   if(audio?.state==='suspended')audio.resume();
   cue('click')
  }
 }
 loop=()=>{
  if(!cast||result)return;
  const f=cast,t=clock(),age=t-f.start,hit=t>=f.bite;
  let dip=0;
  if(f.hooked){
   fight(f,t);if(!cast)return
  }else if(hit){
   if(t>f.bite+f.window)return ready('챔질이 늦었어요');
   if(!f.signalled){
    f.signalled=true;haptic([32,55,48]);toast.hidden=true;cue('strike');bar.dataset.step='strike';
    display('지금 챔질하세요!','화면을 한 번 누르세요','입질')
   }
   dip=Math.min(1,(t-f.bite)*6);bend=.22+.08*sin(20*t)
  }else{
   const bite=f.nibbles.find(b=>age>=b&&age-b<1.55);
   if(bite!==undefined){
    if(bite!==f.lastNibble){f.lastNibble=bite;cue('nibble')}
    dip=.38*sin((age-bite)*pi*1.9)**4;
   }
   bend=.05+dip*.26;
   const sec=Math.floor(age);
   display(bite!==undefined?'잔입질 · 기다리세요':'입질 기다리는 중','찌가 깊이 잠길 때 한 번 누르세요',Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'))
  }
  const drift=f.current*.044*sin(age*.095)+.008*sin(age*.74);
  const near=f.hooked?clamp(1-f.left/f.length,0,1):0;
  const x=clamp(w*(f.x+drift+near*(.53-f.x)+(f.hooked?.155*f.sway+.024*sin(t*4):0)),22,w-22);
  const y=clamp(h*(f.y+near*(.73-f.y))+sin(age*2.9)*2.6+sin(age*1.4)*2+(f.hooked?sin(t*7)*4:0),h*.39,h*.75);
  if(f.hooked)aimX=x/w;
  floatAt(x,y,age,hit,dip)
 }
}
function shuffle(list){
 const a=[...list];
 for(let n=a.length-1;n>0;n--){const i=Math.floor(rand()*(n+1));[a[n],a[i]]=[a[i],a[n]]}
 return a
}
function dig(cards=false){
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
 const ground=g.createLinearGradient(0,0,0,H);
 ground.addColorStop(0,'#746d60');ground.addColorStop(.38,'#a09079');ground.addColorStop(.7,'#b29b7d');ground.addColorStop(1,'#76675b');
 g.fillStyle=ground;g.fillRect(0,0,W,H);
 // Shallow channels, damp silt and glints give the flat a layered surface.
 for(let j=0;j<18;j++){
  const x=rand()*W,y=rand()*H,len=150+rand()*360;
  g.save();g.translate(x,y);g.rotate((rand()-.5)*.38);
  g.beginPath();g.moveTo(-len,0);g.bezierCurveTo(-len*.35,-25,len*.25,28,len,0);
  g.strokeStyle='rgba(68,103,99,.18)';g.lineWidth=13+rand()*22;g.lineCap='round';g.stroke();
  g.strokeStyle='rgba(220,239,219,.23)';g.lineWidth=1.5;g.stroke();g.restore()
 }
 for(let i=0;i<230;i++){
  const x=rand()*W,y=rand()*H,a=20+rand()*145,b=a*(.1+.25*rand()),r=rand()*.45-.25;
  oval(x,y,a,b,'#eee2c838',r);oval(x,y-3,a,b,'#63574635',r);
  if(i%3===0){
   oval(x,y-1,a*.93,b*.84,'#789392',r);
   oval(x,y+3,a*.75,b*.6,'#a3bbb6',r);
   for(let k=0;k<11;k++)oval(x+(rand()-.5)*a,y+(rand()-.5)*b,rand()*14,.8,'#eafffdbb',r)
  }
 }
 for(let i=0;i<41000;i++){
  const x=rand()*W,y=rand()*H,r=rand()**4*2+.3;
  oval(x,y,r*1.6,r,pick(['#4e3d344d','#f6e4b559','#372b2526','#fff4db45']))
 }
 const holes=[];
 for(let x=45;x<W;x+=128)for(let y=40;y<H;y+=116){
  const X=x+rand()*51,Y=y+rand()*42;
  holes.push({x:X,y:Y});oval(X,Y+3,15,6,'#e8d7b45c');oval(X,Y,12,5.5,'#6555489c');oval(X,Y,7,3,'#382d27c7');
  for(let j=0;j<10;j++){const a=rand()*pi*2,d=14+rand()*17;oval(X+cos(a)*d,Y+sin(a)*d*.72,3,2,'#72604f88')}
 }
 for(let i=0;i<490;i++){
  const x=rand()*W,y=rand()*H,r=rand()*6+2;
  oval(x,y+2,r*1.3,r*.76,'#4b393586');oval(x,y,r*1.2,r*.8,pick(['#b6a796','#a38d70','#d2b791','#756f67']));oval(x-1,y-2,r*.76,r*.32,'#ffefd660')
 }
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
  if(!a||!target||!visible||Math.hypot(x-a[0],y-a[1])>10||Math.hypot(x+X-target.x,y+Y-target.y+8)>27)return;
  foley('prize');haptic(24);const name=target.name;add('finds',name);score++;foundUntil=now()+1.5;visible=false;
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
  const x=target.x-X,y=target.y-Y,img=plate(target.name),scale=(found?82:46)/Math.max(img.width,img.height);
  c.save();c.translate(x,y);c.beginPath();c.ellipse(0,3,20,7,0,0,pi*2);c.fillStyle='#30271e77';c.fill();
  c.beginPath();c.rect(-55,-100,110,103);c.clip();
  c.translate(0,(1-v)*44-(found?31:8));c.rotate(.06*sin(age*4));
  c.shadowColor='#2b211c88';c.shadowBlur=8;c.shadowOffsetY=4;
  c.drawImage(img,-img.width*scale/2,-img.height*scale/2,img.width*scale,img.height*scale);c.restore()
 }
}
function build(v,Group,make,shape,sphere,box,rod,kit){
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
    box(0x63899c,x,y+.04,side*width*.49,len*.88,.42,.06);
    for(let k=-10;k<=10-i*2;k++)box(0xf8f9f4,x+k*1.05,y+.05,side*width*.5,.07,.54,.07);
    rod(0xe7efed,x-len*.43,y+.68,side*width*.46,x+len*.43,y+.68,side*width*.46,.035)
   }
  }
  hull(0xf8faf7,-3.4,6.35,0,7.5,.68,2.4);
  box(0xd65d4a,-6.2,7.05,0,3.1,1.5,2.65);hull(0x213c5b,-6.2,7.87,0,1.8,.3,1.55);
  rod(0xeaf3f3,4.5,5.5,0,4.5,8.5,0,.07);
  for(let side of [-1,1])for(let z=-1;z<=1;z++)hull(0xef914d,-8+z*3,3.65,side*3.36,.95,.28,.38)
 });
 lighthouseGlow=new Group();lighthouseGlow.name='lighthouse-sea-glow';v.add(lighthouseGlow);
 for(const [x,z] of window.__lighthousePositions||[]){
  const geom=new kit.Geometry();geom.setAttribute('position',new kit.Attribute(new Float32Array([-70,0,-70,70,0,-70,70,0,70,-70,0,70]),3));geom.setIndex([0,2,1,0,3,2]);
  const material=new kit.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock:{value:0}},vertexShader:'varying vec2 p; void main(){p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 p; uniform float clock; void main(){float r=length(p); float a=atan(p.x,p.y); float sweep=sin(clock*.28)*1.15; float delta=atan(sin(a-sweep),cos(a-sweep)); float beam=exp(-delta*delta*8.)*smoothstep(8.,22.,r)*(1.-smoothstep(28.,70.,r)); gl_FragColor=vec4(1.,.87,.57,beam*.19);}' });
  const glow=new kit.Mesh(geom,material);glow.position.set(x,0,z);glow.renderOrder=3;glow.userData.showResource=true;lighthouseGlow.add(glow)
 }

 const animals=window.coastalFauna.school(kit,v);
 model=animals;buildDetails(group,hull,box,rod);
 return animals
}
let scenic=false,focusX=0,focusKind=-1,bx,bz,yaw,speed,strength,zoom,preview=0,previewAnimal=false,photoFocusTime=0;
function wildlife(t){
 const linerPeriod=region==='jeju'?300:1800,linerDuration=90;
 liner.visible=t%linerPeriod<linerDuration;
 if(liner.visible){let p=t%linerPeriod/linerDuration;liner.position.set(-120+240*p,sea,region==='jeju'?88:108);liner.scale.setScalar(Math.min(1,p*9,(1-p)*9))}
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
  if(g.visible)g.swim(t,u,focusX,sea,demo);
 });
 if(previousRain&&!weather.rain&&hour>=6&&hour<18&&sin(Math.floor(t/600)*781)>.05)rainbow=t+90;if(weather.rain||hour<6||hour>=18)rainbow=0;previousRain=!!weather.rain
}
function watch(){start('watch');preview=now();action('촬영',()=>shot=true)}
function photo(){
 start('photo');preview=now();scenic=false;photoFocusTime=0;
 action('사진 저장',()=>{shot=true})
}
function capture(){
 shot=false;const out=D.createElement('canvas');out.width=source.width;out.height=source.height;const ctx=out.getContext('2d');
 ctx.drawImage(source,0,0);ctx.drawImage(layer,0,0,out.width,out.height);
 try{
 const a=D.createElement('a');a.download='물결지도-'+regions[region]+'.jpg';a.href=out.toDataURL('image/jpeg',.94);a.click();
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
 if(id==='boat')bridge();
 if(id==='rail'){layer.onpointerdown=e=>yaw=clamp(yaw+(point(e)[0]/w-.5)*1.6,-2,2);adjust(true)}
 if(['disco','swing'].includes(id)){adjust(false)}
 if(id==='scope')scope();

}
let lastTime=0;
function camera(base,t,dt){
 let time=t-started;
 const look=(x,y,z,a,b,d,f=56,roll=0)=>{
 cam.position.set(x,y,z);cam.aspect=source.clientWidth/source.clientHeight;cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(a,b,d);cam.rotateZ(roll);cam.updateMatrixWorld();return cam};
 switch(mode){
 case 'dig':case 'fish':case 'feed':return look(0,sea+10,31,0,sea+1,65,64);
 case 'fire':return look(0,sea+6,44,0,sea+28,144,57);
 case 'photo':if(scenic)return base;
 case 'watch':{const x=focusX-(focusKind===4||focusKind===2?1.7:0),d=focusKind===1?22:focusKind===4?10:16;return look(x-2,sea+d*.42,54-d,x,sea+(focusKind===1?1.8:.55),54,62)}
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
 const approach=clamp(1-u,0,1);gull(f.x+approach*w*.54,f.y-180*approach**2,now())}}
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
 const header=el('div',menu,'cover');header.innerHTML=miniature(id)+'<div><b>'+subtitle+'</b><small>물결지도　·　'+regions[region]+'</small></div>';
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
 ['#52ffca','#84beff','#ff80af'],['#ff6078','#ffb53a','#fff6d2']
 ];
 const labels=['국화','하트','별','버드나무','겹꽃','연발'];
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
 let noise,master;
 function prepare(){
 if(muted||!window.AudioContext)return;
 if(audio){if(audio.state==='suspended')audio.resume().catch(()=>{});return}
 try{
 audio=new AudioContext();master=audio.createGain();master.gain.value=.37;master.connect(audio.destination);
 noise=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);
 const d=noise.getChannelData(0);for(let j=0;j<d.length;j++)d[j]=rand()*2-1
 }catch{muted=true;toggle()}
 }
 function effect(x,launch,mini=false){
 if(muted||!audio)return;
 const a=audio,t=a.currentTime,pan=a.createStereoPanner();pan.pan.value=x*1.6-.8;pan.connect(master);
 function hiss(delay,len,hz,to,volume,attack){
 const src=a.createBufferSource(),g=a.createGain(),filter=a.createBiquadFilter(),at=t+delay;
 src.buffer=noise;filter.type=launch?'bandpass':'lowpass';filter.Q.value=launch?2:.65;
 filter.frequency.setValueAtTime(hz,at);filter.frequency.exponentialRampToValueAtTime(to,at+len);
 g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(volume,at+attack);g.gain.exponentialRampToValueAtTime(.0001,at+len);
 src.connect(filter).connect(g).connect(pan);src.start(at,rand()*.17);src.stop(at+len)
 }
 if(launch){hiss(0,.83,550,5400,.46,.27);hiss(0,.19,350,130,.8,.01);return}
 hiss(0,mini?.3:.64,mini?5200:3500,350,mini?.23:.98,.005);
 if(!mini){
 hiss(.012,1.7,640,65,1.2,.06);hiss(.17,1.46,310,90,.42,.09);
 const osc=a.createOscillator(),g=a.createGain();
 osc.frequency.setValueAtTime(139,t);osc.frequency.exponentialRampToValueAtTime(34,t+.36);
 g.gain.setValueAtTime(.42,t);g.gain.exponentialRampToValueAtTime(.0001,t+.56);osc.connect(g).connect(pan);osc.start();osc.stop(t+.56);
 for(let j=0;j<8;j++)hiss(.25+rand()*.86,.08,6500,1700,.11,.003)
 }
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
 effect(X,true);style.textContent=labels[type]
 }
 function explode(x,y,type,when,small=false,col){
 const willow=type===3,shape=type===1||type===2,colors=palettes[type],trails=[];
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
 }else if(willow){dx=cos(a)*(.5+rand()*.52);dy=-.18+sin(a)*.79}
 else if(type===4){const size=j%3===0?.48:1;dx=cos(a)*size;dy=sin(a)*size}
 const scale=shape?.974+rand()*.052:1-rand()*.14;
 trails.push({dx:dx*scale,dy:dy*scale,life:(small?.66:willow?2.5:1.58)*(.81+rand()*.38),
  color:col||(type===4?colors[j%3===0?1:0]:shape?colors[0]:pick(colors)),phase:rand()*8})
 }
 bursts.push({x,y,t:when,trails,type,radius,small,played:false,color:col||colors[0],duration:small?.86:willow?3.1:2});
 if(!small){
 const count=shape?3:type===5?8:5;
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
 const [x,y]=held,type=sequence++%6,t=now();next=t+.38;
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
 const rows=await remote('/flares?to='+region);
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
 if(!b.played){effect(b.x,false,b.small);b.played=true}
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
 const decay=willow?2.45:3.9,gravity=willow?.245:b.small?.51:.19;
 const stretch=u=>1-Math.exp(-decay*u);
 const u=stretch(age),drop=gravity*age*age;
 for(const p of b.trails){
 if(age>p.life)continue;
 const f=age/p.life,alpha=(1-f)**.8*(.86+.14*sin(age*23+p.phase));
 const dx=R*p.dx,dy=R*p.dy;
 const x=X+dx*u,y=Y+dy*u+R*drop;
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
const MG_BAD=["하지마", "하지말", "그만해", "없애", "폐지", "항의", "민원", "신고", "대통령", "국회", "선거", "투표", "정당", "좌파", "우파", "빨갱이", "수구", "탄핵", "시위", "집회", "여론", "조작", "가짜뉴스", "논란", "사건사고", "씨발", "시발", "씨팔", "시팔", "병신", "븅신", "개새끼", "개새", "새끼", "좆", "지랄", "염병", "엿먹", "꺼져", "닥쳐", "미친놈", "미친년", "또라이", "돌아이", "찌질", "한심", "역겨", "바보", "멍청", "죽어", "혐오", "fuck", "shit", "bitch", "쓰레기", "최악", "엉망", "형편없", "쓸모없", "허접", "구려", "구리다", "후져", "후지다", "노잼", "재미없", "돈아깝", "사기꾼", "불매", "보이콧", "망해라", "망했", "닫아라", "짜증나", "열받", "화나네", "광고", "홍보", "할인", "쿠폰", "특가", "세일", "판매", "구매하세요", "주문하세요", "가입하세요", "무료체험", "수익", "돈벌", "부업", "재테크", "투자", "리딩방", "오픈채팅", "카톡", "카카오톡", "텔레그램", "인스타", "구독", "팔로우", "클릭", "링크", "홈페이지", "연락주세요", "문의주세요", "디엠", "대출", "코인", "주식리딩", "주민번호", "계좌", "전화번호", "http", "www", "닷컴", "쩜컴"],MG_CHO=["ㅅㅂ", "ㅆㅂ", "ㄲㅈ", "ㅂㅅ", "ㄱㅅㄲ", "ㅅㄲ", "ㅈㄹ", "ㅁㅊ", "ㄷㅊ", "ㅈㄴ", "ㅇㅅㄲ", "ㅅㅂㄹ"],MG_NEG=["구려", "쓰레기", "최악", "별로", "엉망", "허접", "후져", "노잼", "재미없", "쓸모없", "형편없", "사기", "망", "짜증", "비난", "욕", "싫", "별로야", "안좋", "못하", "엉터리", "조잡", "촌스"],MG_SVC=["물결지도", "이사이트", "사이트", "이앱", "서비스", "여기", "이거", "이것"];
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
window.showSeaBottle=()=>{
 if(!root||mode||!menu.hidden||D.hidden||$('#driftingMail')||!navigator.userAgent.includes('MulgyeolAndroid/'))return;
 const b=button(root,'',()=>{b.remove();bottleWorld=null;location.assign('/mulgyeol/mailbox?found')});
 b.id='driftingMail';b.setAttribute('aria-label','떠내려온 편지 열기');
 bottleWorld={x:-16+rand()*32,z:43+rand()*14,phase:rand()*pi*2,region};
 b.innerHTML='<span class="driftBubble">편지가 떠왔어요</span><svg viewBox="0 0 76 48" aria-hidden="true"><defs><linearGradient id="driftGlass" x2="0" y2="1"><stop stop-color="#d8ffef" stop-opacity=".82"/><stop offset="1" stop-color="#36a996" stop-opacity=".75"/></linearGradient></defs><ellipse cx="39" cy="39" rx="34" ry="5" fill="#73d6ce" fill-opacity=".2"/><path d="M5 39q11-5 24 0t25 0t15 0" fill="none" stroke="#d9fff6" stroke-opacity=".58" stroke-width="1"/><g transform="rotate(-9 39 27)"><path d="M14 22h8l4-5h31q6 0 6 6v9q0 6-6 6H26l-4-5h-8z" fill="url(#driftGlass)" stroke="#d0fff3" stroke-width="1.3"/><path d="M7 23h8v9H7z" fill="#b58758" stroke="#815d3e"/><path d="M29 23h20v10H29z" fill="#fff4d3" opacity=".9"/><path d="M30 23l9 6 9-6" fill="none" stroke="#ba9071" stroke-width=".8"/><path d="M27 19h26" stroke="white" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/></g><path d="M12 41q12 3 23 0m12 1q9 2 17-1" fill="none" stroke="#e8fffd" stroke-opacity=".42" stroke-width="1"/></svg>';
 const check=setInterval(()=>{if(!b.isConnected||mode||!menu.hidden||region!==bottleWorld?.region){b.remove();bottleWorld=null;clearInterval(check)}},400);
 setTimeout(()=>{b.remove();bottleWorld=null},23000)
};
function positionSeaBottle(rendered,Vector,t){
 const b=$('#driftingMail');if(!b||!bottleWorld)return;
 bottleVector??=new Vector();const q=bottleWorld;
 bottleVector.set(q.x+.8*sin(t*.22+q.phase),sea+.25+.12*sin(t*1.4+q.phase),q.z+.5*cos(t*.18+q.phase)).project(rendered);
 const inView=bottleVector.z>=-1&&bottleVector.z<=1&&Math.abs(bottleVector.x)<.94&&Math.abs(bottleVector.y)<.92;
 b.style.visibility=inView?'visible':'hidden';if(inView){b.style.left=((bottleVector.x+1)*50)+'%';b.style.top=((1-bottleVector.y)*50)+'%'}
}
function letters(){
 feature('유리병 편지',9,'파도에 실어 보내는 안부');
 const intro=el('div',menu,'bottleIntro');
 intro.innerHTML='<strong>다른 해안에 안부를 띄워요</strong><p>짧은 편지를 보내고, 도착한 편지에 답장하며 이야기를 나눌 수 있어요.</p>';
 if(navigator.userAgent.includes('MulgyeolAndroid/')){
  if(!book.letters.length){stop();location.assign('/mulgyeol/mailbox');return}
  button(menu,'유리병 보관함 열기',()=>location.assign('/mulgyeol/mailbox'),'bottleOpen');
 }else{
  const availability=el('div',menu,'bottleAvailability');
  const hint=el('p',availability,'bottleStatus');hint.textContent='유리병 편지는 안드로이드 앱에서 이용할 수 있어요. 현재 출시 준비 중이에요.';
  if(api)fetch(api+'/account/config').then(r=>r.json()).then(config=>{
   if(!config.released||!availability.isConnected)return;
   hint.textContent='물결지도 앱에서 편지를 보내고 답장을 확인해 보세요.';
   const store='https://play.google.com/store/apps/details?id=com.mulgyeolmap.android';
   const open=button(availability,'',()=>location.assign(/Android/i.test(navigator.userAgent)?'intent://mailbox#Intent;scheme=mulgyeol;package=com.mulgyeolmap.android;S.browser_fallback_url='+encodeURIComponent(store)+';end':store),'bottlePlay');
   open.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d2ff" d="M4.2 2.6c-.5.3-.8.9-.8 1.6v15.6c0 .7.3 1.3.8 1.6L13.6 12z"/><path fill="#00f076" d="M4.2 2.6 13.6 12l3.6-3.4L6.4 1.9c-.8-.5-1.6-.2-2.2.7z"/><path fill="#ffce00" d="M17.2 8.6 13.6 12l3.6 3.4 3.1-1.8c1-.6 1-2.2 0-2.8z"/><path fill="#ff3a44" d="M4.2 21.4c.6.9 1.4 1.2 2.2.7l10.8-6.7L13.6 12z"/></svg><span><small>Google Play</small><b>앱에서 유리병 열기</b></span><span class="bottleArrow" aria-hidden="true">→</span>';
  }).catch(()=>{})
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
 book.sounds=toggles.map(b=>b.checked);save();start('rest');restExit();end=now()+min*60;timer=setTimeout(stop,min*60000);
 if(!D.fullscreenElement&&root.parentElement.requestFullscreen)root.parentElement.requestFullscreen().then(()=>root.dataset.full='yes').catch(()=>{});
 audio=new AudioContext();const a=audio,buf=a.createBuffer(1,a.sampleRate*4,a.sampleRate),data=buf.getChannelData(0);
 for(let j=0;j<data.length;j++)data[j]=rand()*2-1;

 function noise(freq,volume,dest=a.destination){
 let s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=buf;s.loop=true;f.frequency.value=freq;g.gain.value=volume;s.connect(f).connect(g).connect(dest);s.start();return g.gain}
 const surf=a.createStereoPanner();surf.connect(a.destination);const foam=noise(2550,0,surf);
 const waves=noise(650,0),thunder=noise(100,0);if(toggles[2].checked)noise(4700,.055);
 function tone(hz,to,len,volume){const osc=a.createOscillator(),g=a.createGain(),t=a.currentTime;osc.frequency.value=hz;osc.frequency.linearRampToValueAtTime(to,t+len);g.gain.value=0;g.gain.linearRampToValueAtTime(volume,t+.1);g.gain.exponentialRampToValueAtTime(.0001,t+len);osc.connect(g).connect(a.destination);osc.start();osc.stop(t+len)}
 let gullAt=4,hornAt=16;
 loop=t=>{if(now()>end)return stop();
 if(toggles[0].checked){
 const swell=.5+.5*sin(t*.84+.7*sin(t*.31));
 waves.setTargetAtTime(.045+.16*swell,a.currentTime,.28);
 foam.setTargetAtTime(.055*swell**4,a.currentTime,.45);
 surf.pan.setTargetAtTime(.63*sin(t*.33),a.currentTime,.25)
 }
 if(toggles[1].checked&&t>gullAt){tone(1300,690,.64,.028);gullAt=t+10+rand()*20}
 if(toggles[4].checked&&t>hornAt){tone(123,119,3,.055);tone(184,179,3,.025);hornAt=t+60}
 if(toggles[3].checked)thunder.setTargetAtTime(.55*Math.exp(-(t%42)),a.currentTime,.22);
 }
 }]))
}
function paint(){
 if(!root)return;launch.style.display=$('#menuToggle')?.getAttribute('aria-expanded')==='false'||window.__coastWatch?'none':'';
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
 loop(u);if(shot)capture()
}
function frame(v,base,U,r,B,Camera,Vector,Group,make,shape,sphere,box,rod,locations,sunrise,kit){
 coords=locations;
 if(scene!==v){
 if(!root)mount();else stop();
 scene=v;gate=undefined;previousRain=false;rainbow=0;region=v.name;cam=new Camera(56,1,.25,1700);
 model=build(v,Group,make,shape,sphere,box,rod,kit);add('stamps',regions[region]);receive()
 }
 const t=now(),dt=clamp(t-lastTime,0,.12);lastTime=t;sea=U;weather=r;hour=B;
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
window.seaPlay={frame,paint,placeSpeech,close:()=>{if(!result)stop()},get fireworks(){return mode==='fire'},get perspective(){return ['fire','watch','photo','scope','boat','rail','ferry','swing','disco','rest','dig','fish','feed'].includes(mode)}}
})();
