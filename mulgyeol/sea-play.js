(()=>{
'use strict';
const D=document,$=s=>D.querySelector(s),el=(tag,parent,cls)=>{const n=D.createElement(tag);n.className=cls;parent.append(n);return n};
const regions={incheon:'월미도',masian:'마시안',sihwa:'시화방조제',daebudo:'대부도',jebudo:'제부도',anmyeondo:'안면도',ganghwa:'동막해변',busan:'광안리',haeundae:'해운대',sokcho:'속초항',mokpo:'목포항',yeosu:'여수',jeju:'제주항'};
let region,scene,cam,plane,boat,sea=0,weather={},hour=12,mode='',started=0,loop=()=>{},audio,timer,shot=false,active='',end=0,model,previousRain=false,rainbow=0;
const now=()=>Date.now()/1000,sin=Math.sin,cos=Math.cos,pi=Math.PI,rand=Math.random,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),pick=a=>a[Math.floor(rand()*a.length)],month=()=>new Date(Date.now()+32400000).toISOString().slice(0,7);
let book={stamps:[],fish:[],finds:[],letters:[],photos:[]};
try{Object.assign(book,JSON.parse(localStorage.seaBook||'{}'))}catch{}
function save(){try{localStorage.seaBook=JSON.stringify(book)}catch{note('저장 공간이 부족해요')}}
function add(key,item){if(item&&!book[key].includes(item)){book[key].push(item);save()}}
let airTarget,liner,poll;let root,layer,c,bar,menu,toast,launch,close,notice,source;
let veil;
const cross='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M6 18L18 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function miniature(i){
 const x=[0,288,557,840][i%4],y=[34,299,565,831,1095][Math.floor(i/4)];
 return '<span class="miniature" aria-hidden="true" style="--x:'+x/842*100+'%;--y:'+y/1122*100+'%"></span>'
}
function button(parent,label,fn,cls=''){let b=el('button',parent,cls);b.textContent=label;b.onclick=fn;return b}
function note(msg){clearTimeout(notice);toast.textContent=msg;toast.hidden=false;notice=setTimeout(()=>toast.hidden=true,3200)}
function mount(){
 source=$('#view');
 let down;
 source.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
 source.addEventListener('pointerup',e=>{
 if(mode||!airTarget||!plane?.visible||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;
 const r=source.getBoundingClientRect();
 if(Math.hypot(e.clientX-r.left-airTarget[0],e.clientY-r.top-airTarget[1])<airTarget[2])ride('air')
 });const host=source.parentElement;
 root=el('div',host,'');root.id='seaZone';
 layer=el('canvas',root,'');c=layer.getContext('2d');
 launch=button(root,'바다에서 놀기',home,'launch');launch.insertAdjacentHTML('afterbegin',helm('Launch'));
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
 veil.hidden=true;result?.remove();result=null;bend=0;aimX=.5;menu.classList.remove('helmMenu','journal');bar.classList.remove('bridge','angler');delete bar.dataset.step;mode='';loop=()=>{};clearInterval(poll);clearTimeout(timer);audio?.close();audio=null;
 if(boat)boat.visible=false;
 root.querySelector('.pyroTools')?.remove();layer.onpointermove=layer.onlostpointercapture=layer.onpointerdown=layer.onpointerup=layer.onpointercancel=null;layer.style.pointerEvents='none';
 D.body.classList.remove('seaPlaying','seaMenu');shot=false;menu.hidden=close.hidden=bar.hidden=toast.hidden=true;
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

 const sets=[
 ['바다 탐험',0,[['바다낚시',fish],['보물 찾기',dig],['생물 관찰',watch],['사진 찍기',photo],['망원경',()=>ride('scope')],['먹이 주기',feed],['불꽃놀이',()=>fire(false)]]],
 ['나의 항해',7,[['여행 여권',passport],['수집 도감',album],['유리병 편지',letters],['별똥별 소원',wish],['힐링 모드',rest],['풍선 터뜨리기',balloons]]]
 ];
 if(region==='incheon')sets.push(['월미도',13,[['창가 좌석',()=>ride('air')],['바다열차',()=>ride('rail')],['영종도행',()=>ride('ferry')],['관람차',()=>{stop();window.WolmiPark?.open('ride');if($('#wm-park')?.open)add('stamps','월미도 관람차')}],['디스코팡팡',()=>ride('disco')],['바이킹',()=>ride('swing')]]]);
 const tabs=el('div',menu,'tabs'),deck=el('div',menu,'wheelDeck');
 function show(k){
 selected=k;
 Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)));
 const [,index,items]=sets[k],n=items.length;
 deck.innerHTML=helm('Menu',n);

 items.forEach(([title,fn],i)=>{
 const angle=i*pi*2/n,b=button(deck,'',fn);
 b.innerHTML=miniature(index+i)+'<span>'+title+'</span>';
 if(title.length>=7)b.lastChild.className='wide';
 b.style.left=50+36.6*sin(angle)+'%';b.style.top=50-36.6*cos(angle)+'%';
 });
 button(deck,'',()=>ride('boat'),'hub').innerHTML=miniature(19)+'<span>유람선 운전</span>'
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
 a.href='/mulgyeol/'+k+'/';a.innerHTML=miniature([16,1,0,4,15,1,5,6,3,8,19,15,2][i])+'<span>'+v+'</span>';a.title=visited?'방문 완료':'아직 방문하지 않은 해안'
 });
 const sunrise=Object.values(regions).filter(v=>book.stamps.includes(v+' 일출'));
 text('전국 일출  '+sunrise.length+' / 13 · '+(sunrise.join(' · ')||'해 뜨는 시각에 방문해 보세요'));
 el('h3',menu,'').textContent='체험 스탬프';
 const stamps=el('div',menu,'grid');
 for(const name of ['월미도 관람차','광안리 불꽃쇼','해운대 드론쇼','제부도 바닷길','시화 조개 채집','제주 돌고래','전국 일출','영종도 도착','갈매기 친구','풍선 명사수','낚시 성공','해변 탐험가','소원을 담은 별']){
 const ok=book.stamps.includes(name);el('div',stamps,'stamp'+(ok?' done':'')).textContent=(ok?'✦ ':'○ ')+name
 }
}
// Keep development previews isolated from the public community database.
const api=D.currentScript?.dataset.seaApi||(['mulgyeolmap.com','www.mulgyeolmap.com'].includes(location.hostname)?'https://mulgyeol-sea.bongarus.workers.dev':'');
async function remote(path,data){
 const res=await fetch(api+path,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{});
 if(!res.ok)throw Error(res.status===429?'rate':'service');
 return res.json()
}
const shells=['소라','가리비','조약돌','진주','불가사리','유리구슬','산호 조각'];
const rare=['황금참돔','진주','유리구슬','황금 돌고래','고래'];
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
 const index=illustrations.indexOf(name);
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
 if(illustrations.includes(name)&&(!atlas.complete||!atlas.naturalWidth))atlas.addEventListener('load',show,{once:true});
 else show()
}
function rankRow(parent,position,name,place,cm,kg){
 const row=el('div',parent,'rank');el('b',row,'').textContent=position+'위';
 if(illustrations.includes(name))illustration(row,name);
 const item=el('div',row,'');item.textContent=name;
 el('small',item,'').textContent=place+(kg?' · '+kg+' kg':'');
 el('strong',row,'').textContent=cm+' cm'
}
function notebook(title,caption,amount,total){
 page(title);menu.classList.add('journal');
 const head=el('div',menu,'cover');head.innerHTML=miniature(title==='여행 여권'?7:8)+'<div><b>'+caption+'</b><small>물결지도　·　'+regions[region]+'</small></div><strong>'+amount+' / '+total+'</strong>';
 const progress=el('progress',menu,'');progress.max=total;progress.value=amount
}
function album(){
 const names=[...new Set(Object.values(species).join(' ').split(' ')),'황금참돔'];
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
  el('small',head,'').textContent=(rare.includes(name)?'희귀 · ':'')+(treasure?'해변 보물':'바다 생물')+'　'+String((treasure?shells:illustrations).indexOf(name)+1).padStart(2,'0');
  illustration(head,name);
  el('h2',card,'').textContent=name;
  if(treasure){
   text(book.finds.includes(name)?'해변에서 발견한 보물이에요.':'보물 찾기에서 모래 위에 반짝이는 곳을 눌러보세요.',card);
   button(card,'보물 찾기',dig,'primary go')
  }else{
   const locations=Object.keys(regions).filter(k=>name==='황금참돔'||species[k].split(' ').includes(name));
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
 for(const src of book.photos)el('img',content,'').src=src;
 button(content,'사진 찍기',photo,'primary');return
 }
 button(content,index?'보물 찾기':'바다낚시',index?dig:fish,'primary go').insertAdjacentHTML('afterbegin',icon(index));
 const list=el('div',content,'catalog');
 const found=n=>index?book.finds.includes(n):best.has(n);
 const local=n=>species[region].split(' ').includes(n);
 const score=n=>Number(found(n))*2+Number(local(n));
 for(const name of [...(index?shells:names)].sort((a,b)=>score(b)-score(a))){
 const tile=button(list,'',()=>detail(name,tile),'tile'+(found(name)?'':' missing'));
 illustration(tile,name);el('b',tile,'').textContent=(rare.includes(name)?'✦ ':'')+name;
 const f=best.get(name);
 el('small',tile,'').textContent=f?f.cm+' cm · '+f.kg+' kg':index?(found(name)?'채집 완료':rare.includes(name)?'희귀 보물':'미발견'):rare.includes(name)?'전국 · 희귀':local(name)?'이곳에서 출현':regions[Object.keys(species).find(k=>species[k].includes(name))]
 }
 }
 ;['어종','보물','사진','순위'].forEach((title,i)=>button(tabs,title,()=>show(i)));show(0)
}
let rig,shaft,tip,castAt=0,bend=0,aimX=.5,result,sprays=[],wake,seat={};
function buildDetails(group,hull,box,rod){
 rig=group('fishing-tackle',()=>{
 rod(0x162a39,0,-.6,0,0,.47,0,.044);
 rod(0xde9955,0,-.4,0,0,.21,0,.046);
 for(let y of [-.35,-.29,.16,.22,.44])rod(0xffce75,0,y,0,0,y+.022,0,.05);
 rod(0x1e3847,0,.32,0,-.09,.32,.1,.019);
 rod(0x133047,-.09,.19,.1,-.09,.39,.1,.085);
 for(let y of [.22,.34])rod(0xf7b355,-.09,y,.1,-.09,y+.035,.1,.092);
 rod(0x94b9b9,-.15,.29,.1,-.24,.29,.1,.016);
 rod(0xe4ad52,-.24,.29,.1,-.24,.17,.1,.018);hull(0x18364a,-.24,.16,.1,.038,.056,.038)
 });
 shaft=[];
 const segment=.43;
 for(let j=0;j<7;j++){
 const part=group('rod-section',()=>{
 const r=.028-j*.0028;
 rod(j%2?0x296475:0x142d3d,0,0,0,0,segment,0,r);
 rod(0xffb853,0,segment-.035,0,0,segment,0,r+.004);
 rod(0xabc9ca,0,segment,0,-.045,segment,.01,.008)
 });
 (j?shaft[j-1]:rig).add(part);part.position.y=j?segment:.47;part.visible=true;shaft.push(part)
 }
 tip=rig.position.clone();
 sprays=model.map((_,i)=>group('sea-spray-'+i,()=>{
 for(let j=0;j<32;j++){
 const a=j*2.4,r=.7+sin(j*52)*.38;
 hull(j%3?0xecfffe:0x92dbef,r*cos(a),.15+.85*Math.abs(sin(4*j)),r*sin(a),.035,.068,.035)
 }
 }));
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
 rig.visible=mode==='fish'&&!result;
 if(!rig.visible)return;
 mountOnCamera(rig);
 const a=clamp((t-castAt)/.65,0,1),s=clamp(camera.aspect,.42,1.6);
 rig.translateX(.54*s);rig.translateY(-.84+.05*sin(2*t));rig.translateZ(-1.34);
 rig.rotateZ(.08*s+(1-aimX)*.27*s);rig.rotateX(-.88+.43*sin(pi*a)+.16*bend);
 shaft.forEach((part,i)=>part.rotation.x=-(.025+.128*bend)*(.5+i*.16));
 rig.updateMatrixWorld(true);tip.set(0,.43,0).applyMatrix4(shaft[6].matrixWorld).project(camera)
}
function measure(parent,f){
 const stats=el('div',parent,'stats');
 for(const [name,value,unit] of [['길이',f.cm,'cm'],['무게',f.kg,'kg']]){
 const field=el('div',stats,'');el('small',field,'').textContent=name;el('strong',field,'').textContent=value;field.append(unit)
 }
}
function landed(f,first,record){
 result=el('dialog',root,'catch');bar.hidden=toast.hidden=close.hidden=true;
 const dialog=result;
 dialog.oncancel=e=>e.preventDefault();
 dialog.setAttribute('closedby','none');
 layer.style.pointerEvents='none';
 result.setAttribute('role','dialog');result.setAttribute('aria-label','낚시 결과');
 const top=el('div',result,'exhibit');
 el('small',top,'').textContent=first?'도감에 첫 등록':record?'개인 최고 기록':'낚시 성공';
 illustration(top,f.name);
 el('h2',result,'').textContent=f.name;
 el('p',result,'').textContent=f.place+' · '+(rare.includes(f.name)?'희귀 어종':'바다낚시');
 measure(result,f);
 // Only an intentional new press on Close can dismiss the catch.
 const dismiss=button(dialog,'닫기',null,'primary dismiss');
 let armed=false;
 dismiss.onpointerdown=e=>{armed=e.isPrimary&&e.button===0};
 dismiss.onpointercancel=()=>armed=false;
 dismiss.onclick=e=>{
  if(dialog!==result||(!armed&&e.detail!==0))return;
  dialog.close();fish()
 };
 dialog.showModal();dismiss.focus({preventScroll:true})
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
 line(x,y-24,x,y+9,'#183149',3);line(x,y-24,x,y-15,'#ff6235',4);
 dot(x,y,8,'#f1ffef');dot(x,y-4,7,'#ee512d');dot(x-2,y-6,2,'#ffdeab');c.restore()
}
let w,h,coords,gate;
function point(e){const r=layer.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,2*pi);c.fillStyle=color;c.fill()}
function line(x,y,X,Y,color,width=2){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function label(t,x,y){c.font='bold 16px sans-serif';c.textAlign='center';c.strokeStyle='#092933';c.lineWidth=4;c.strokeText(t,x,y);c.fillStyle='white';c.fillText(t,x,y)}
const species={
 incheon:'숭어 우럭 광어',sihwa:'고등어 우럭 삼치',jebudo:'망둥어 농어 꽃게',jeju:'돌돔 벵에돔 참돔',sokcho:'문어 가자미 오징어',busan:'감성돔 전갱이 참돔',
 masian:'숭어 망둥어 농어',daebudo:'광어 우럭 꽃게',anmyeondo:'농어 광어 우럭',ganghwa:'망둥어 숭어 꽃게',haeundae:'전갱이 고등어 감성돔',mokpo:'농어 문어 숭어',yeosu:'감성돔 삼치 돌돔'
};
function fish(){
 loadArt();
 start('fish');
 const pool=species[region].split(' ');
 const phase=()=>$('#phase')?.textContent.trim()||'';
 bar.classList.add('angler');bar.hidden=false;
 const caption=el('div',bar,'fishingTitle'),status=el('strong',caption,''),reading=el('span',caption,'');
 status.setAttribute('aria-live','polite');
 const gauge=el('div',bar,'tension'),pin=el('i',gauge,'');
 const hint=el('div',bar,'fishingHint');
 const assign=(node,value)=>{if(node.textContent!==value)node.textContent=value};
 function display(title,sub,value=''){
  assign(status,title);assign(hint,sub);assign(reading,value);
  gauge.hidden=bar.dataset.step!=='fight'
 }
 let cast,activePointer,lastClick=0,noise;
 const clock=()=>performance.now()/1000;
 function ready(msg){
  cast=null;activePointer=null;bend=0;aimX=.5;bar.dataset.step='ready';
  display(phase()+' · '+regions[region],'바다를 눌러 던지세요 · 입질까지 약 1~2분','바다낚시');
  if(msg)note(msg)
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
   const click=kind==='click',nibble=kind==='nibble',castSound=kind==='cast';
   const at=audio.currentTime+(castSound?.56:0),len=click?.041:nibble?.16:.48;
   const src=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();
   src.buffer=noise;f.type='bandpass';f.frequency.setValueAtTime(click?3000:1800,at);
   f.frequency.exponentialRampToValueAtTime(click?1200:300,at+len);
   g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(click?.055:nibble?.075:.32,at+.008);
   g.gain.exponentialRampToValueAtTime(.0001,at+len);
   src.connect(f).connect(g).connect(audio.destination);src.start(at,rand()*.3);src.stop(at+len)
  }catch{}
 }
 function throwLine(x,y){
  const n=rand(),preferred=/밀물|만조/.test(phase())?0:1,dark=hour<6||hour>=19;
  const name=n<(weather.rain?.055:.035)?'황금참돔':n<(dark?.46:.22)?pool[2]:n<.85?pool[preferred]:pool[1-preferred];
  const cm=Math.round(12+rand()**2*64),kg=+(cm**3*.000015).toFixed(2);
  const power=clamp((cm-12)/74+(name==='황금참돔'?.49:['농어','삼치','돌돔','감성돔'].includes(name)?.14:0),0,1);
  const wait=60+rand()*60;
  const nibbles=Array.from({length:2+Math.floor(rand()*3)},(_,i)=>10+(i+rand()*.7)*(wait-19)/4);
  nibbles.push(wait-3-rand()*2);
  const start=clock(),length=12+11*(1-y)+power*8;
  cast={x,y,start,bite:start+wait,nibbles,window:2.55-power*.91,name,cm,kg,power,
   length,left:length,current:preferred?1:-1,tension:43,held:false,phase:rand()*pi*2};
  aimX=x;castAt=now();toast.hidden=true;bar.dataset.step='wait';cue('cast');
  display('입질 기다리는 중','찌가 깊이 잠길 때 한 번 누르세요','0:00')
 }
 function hook(t){
  const f=cast;
  f.hooked=t;f.last=t;f.change=t+1.55;f.sprinting=false;
  f.force=0;f.held=true;f.heading=rand()<.5?-1:1;f.sway=0;
  bar.dataset.step='fight';toast.hidden=true;
  cue('strike')
 }
 function release(e){
  if(activePointer!==e.pointerId)return;
  activePointer=null;if(cast)cast.held=false
 }
 layer.onpointerdown=e=>{
  if(result||!e.isPrimary||e.button!==0||activePointer!=null)return;
  const t=clock();
  if(!cast){
   const [x,y]=point(e);
   if(y<h*.40)return note('바다 쪽을 눌러 던지세요');
   throwLine(clamp(x/w,.08,.92),clamp(y/h,.43,.71));return
  }
  if(!cast.hooked){
   if(t<cast.bite){note('아직이에요. 찌가 쑥 잠길 때까지 기다리세요');return}
   if(t>cast.bite+cast.window)return ready('챔질이 늦었어요. 다시 던져 보세요');
   hook(t)
  }
  activePointer=e.pointerId;layer.setPointerCapture(e.pointerId);cast.held=true
 };
 layer.onpointerup=layer.onpointercancel=layer.onlostpointercapture=release;
 function land(f){
  const record={month:month(),name:f.name,cm:f.cm,kg:f.kg,place:regions[region]};
  const same=book.fish.filter(item=>item.name===f.name);
  book.fish.unshift(record);save();add('stamps','낚시 성공');
  cast=null;activePointer=null;bend=0;
  landed(record,!same.length,same.every(item=>item.cm<f.cm));
  const landedDialog=result;
  if(api)remote('/scores',{from:region,name:f.name,cm:f.cm}).catch(()=>{
   if(result===landedDialog)el('p',result,'').textContent='전국 순위 연결 실패 · 개인 기록에 저장했어요'
  });
 }
 function fight(f,t){
  const dt=clamp(t-f.last,0,.25);f.last=t;
  const stamina=Math.max(.18,1-(t-f.hooked)/(16+f.power*15));
  if(t>=f.change){
   f.sprinting=!f.sprinting;
   if(f.sprinting)f.heading*=-1;
   f.change=t+(f.sprinting?.9+rand()*.75+f.power*.5:1.65+rand()*1.55)
  }
  f.force+=((f.sprinting?1:0)-f.force)*(1-Math.exp(-dt*5));
  f.sway+=(f.heading*(.25+.75*f.force)-f.sway)*(1-Math.exp(-dt*1.9));
  const pull=f.force*(11+stamina*21+f.power*9);
  f.tension+=dt*((f.held?24+8*f.power:-29)+pull+5*sin(5*t+f.phase));
  if(f.tension>=100)return ready('줄이 끊어졌어요. 강하게 당길 때는 손을 떼세요');
  if(f.tension<=0)return ready('줄이 느슨해져 놓쳤어요. 조금 더 일찍 감아 주세요');
  const safe=f.tension>=22&&f.tension<=78;
  const reel=f.held&&safe?(3.8-f.power*.42+.5*(1-stamina))*(1-.58*f.force):0;
  const run=f.force*(.45+stamina*.77+f.power*.18);
  f.left=Math.min(f.length*1.2,f.left+dt*(run-reel));
  if(f.left<=0)return land(f);
  bend=clamp(.07+f.tension/118+.035*sin(12*t),0,.98);
  pin.style.left=f.tension+'%';
  const danger=f.tension>78||f.tension<22;
  gauge.classList.toggle('danger',danger);
  const state=f.tension>78?'손을 떼세요':f.tension<22?'지금 감으세요':f.sprinting?'버티는 중':f.held?'줄 감는 중':'힘이 빠졌어요';
  const advice=danger?(f.tension>78?'줄이 끊어지기 직전이에요':'줄이 느슨해졌어요'):
   f.sprinting?'강하게 당겨요 · 잠시 풀어 주세요':'누르면 감기 · 떼면 풀기 · 초록 구간 유지';
  display(state,advice,Math.max(.1,f.left).toFixed(1)+' m');
  if((f.held||f.sprinting)&&t-lastClick>(f.sprinting?.11:.18)){cue('click');lastClick=t}
 }
 loop=()=>{
  if(!cast||result)return;
  const f=cast,t=clock(),age=t-f.start,hit=t>=f.bite;
  let dip=0;
  if(f.hooked){
   fight(f,t);if(!cast)return
  }else if(hit){
   if(t>f.bite+f.window)return ready('입질을 놓쳤어요. 바다를 눌러 다시 던지세요');
   if(!f.signalled){
    f.signalled=true;toast.hidden=true;cue('strike');bar.dataset.step='strike';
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
function dig(){
 start('dig','모래 언덕을 눌러 보물을 찾아보세요');
 let spots=Array.from({length:12},(_,i)=>({u:.17+i%4*.22,v:.52+Math.floor(i/4)*.17}));
 layer.onpointerdown=e=>{let [x,y]=point(e),s=spots.find(p=>!p.item&&Math.hypot(x-p.x,y-p.y)<33);if(!s)return;
 s.item=rand()<.09?pick(['진주','유리구슬']):pick(shells.filter(n=>!rare.includes(n)));add('finds',s.item);if(region==='sihwa'&&['소라','가리비'].includes(s.item))add('stamps','시화 조개 채집');note(s.item+' 발견!');if(spots.every(p=>p.item))add('stamps','해변 탐험가')};
 loop=t=>{const sand=c.createLinearGradient(0,h*.4,0,h);sand.addColorStop(0,'#a3815a');sand.addColorStop(.14,'#e9c483');sand.addColorStop(1,'#ffe3ab');c.fillStyle=sand;c.beginPath();c.moveTo(0,h*.42);for(let x=0;x<w+8;x+=6)c.lineTo(x,h*.41+sin(x*.03+t)*8);c.lineTo(w,h);c.lineTo(0,h);c.fill();
 for(let i=0;i<430;i++)dot((i*137.53)%w,h*(.445+.54*(sin(87*i)*.5+.5)),i%3*.6+.25,i%2?'#a3754333':'#fff7dc66');
 for(let i=0;i<3;i++){
 c.beginPath();for(let x=0;x<=w+8;x+=6)c.lineTo(x,h*.41+sin(x*.03+t)*8+i*3+3*sin(x*.04+i+t*2));
 c.strokeStyle=['#dcfaff9c','#fffdf1bd','#fffcf475'][i];c.lineWidth=3;c.stroke()
 }
 for(let s of spots){s.x=w*s.u;s.y=h*s.v;if(s.item){
 const d=Math.min(86,w*.215,h*.21);const img=plate(s.item),scale=Math.min(d/img.width,d*.68/img.height);c.drawImage(img,s.x-img.width*scale/2,s.y-img.height*scale/2,img.width*scale,img.height*scale)
 }else{dot(s.x,s.y,Math.min(h*.06,26),'#d1ae75');label('✧',s.x,s.y+5)}}}
}

function build(v,Group,make,shape,sphere,box,rod){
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
  for(let j=0;j<20;j++)hull(j%5<2?0xfffbee:0xe75931,.73+.31*sin(j*pi/10),1.33+.31*cos(j*pi/10),-1.64,.086,.086,.08)
 });
 liner=group('visiting-liner',()=>{
 hull(0x213c5b,0,0,0,17,2.6,3.9);
 for(let i=0;i<4;i++){
 box(0xf8f9fc,-i,2+i*1.2,0,29-i*3,1.4,6-i*.48);
 for(let k=-11;k<12-i*3;k++)for(let side of [-1,1])box(0x497691,k,2.1+i*1.2,side*(3-i*.24),.66,.44,.1)
 }
 box(0xdc6450,-6,7,0,3,2,3);box(0x213c5b,-6,8,0,3.1,.5,3.1)
 });
 const animals=[];
 for(let i=0;i<10;i++){
  const gold=i===0,whale=i===1,fish=i>=4,col=gold?0xf4af35:whale?0x294d65:fish?0x69b7ac:0x568da9;
  animals.push(group('sea-life-'+i,()=>{
   if(fish){
    const back=[0x1d5475,0x206a7a,0x28607a][i%3],fin=i%2?0x7aa6af:0xd6ae5e;
    hull(back,.18,.1,0,2,.61,.49);hull(0xbad9df,.11,-.072,0,2.04,.56,.494);
    hull(0xf8f7df,.24,-.35,0,1.54,.30,.392);
    hull(back,-1.7,.04,0,.84,.19,.17);
    for(let side of [-1,1]){
     hull(fin,-2.58,.39*side,0,.23,.69,.071,.67*side);
     hull(0xf5d698,1.43,.08,.403*side,.157,.15,.07);
     hull(0x10243c,1.45,.09,.453*side,.102,.10,.046);
     hull(0x7c9da0,.78,0,.455*side,.045,.33,.045,.18);
     hull(fin,.31,-.17,.497*side,.47,.097,.036,.28);
     for(let k=0;k<7;k++){
      const x=.58-k*.28;
      hull(0x28576f,x,.36,.414*side*Math.sqrt(1-((x-.18)/2)**2),.047,.205,.038,.28+.22*sin(k))
     }
    }
    hull(back,.1,.64,0,.21,.47,.075,.63);hull(back,-.82,.52,0,.15,.26,.065,.73);
    hull(0x3b5363,1.97,-.12,0,.19,.035,.21,.06);
    return
   }
   hull(col,0,0,0,2.1,.68,.65);hull(0xe1f4ec,.25,-.29,0,1.68,.43,.58);
   hull(col,-1.94,-.07,0,1,.29,.32,.14);
   for(const side of [-1,1])shape(sphere,col,-2.78,-.17,.57*side,.38,.1,.84,0,-.5*side,0);
   if(whale)for(let j=0;j<7;j++)hull(0x8bafbd,.6+j*.15,-.4,0,.046,.21,.52);
   hull(col,-.46,.69,0,.26,.64,.14,.45);
   if(!whale)hull(col,1.91,-.09,0,.68,.2,.23);
   for(let q of [-1,1]){hull(0x132133,1.39,.1,.49*q,.09,.09,.09);hull(col,.21,-.22,.7*q,.4,.13,.7)}
  }))
 }
 model=animals;buildDetails(group,hull,box,rod);
 return animals
}
let focusX=0,bx,bz,yaw,speed,strength,zoom,preview=0;
function wildlife(t){
 liner.visible=t%1800<90;
 if(liner.visible){let p=t%1800/90;liner.position.set(-120+240*p,sea,108);liner.scale.setScalar(Math.min(1,p*9,(1-p)*9))}
 const golden=(t+217)%43200<30,whale=(t+401)%3600<32,dolphin=(t+184)%900<40,fish=(t+67)%240<18;
 let kind=golden?0:whale?1:dolphin?2:fish?4:-1,period=[43200,3600,900,0,240][kind];
 const demo=mode==='watch'&&t-preview<20&&kind===-1;
 if(demo)kind=2;
 const u=demo?(t-preview)/20:kind<0?.5:((t+[217,401,184,0,67][kind])%period)/[30,32,40,0,18][kind];
 focusX=-40+80*u;
 if(!demo&&kind>=0)preview=0;
 active=['황금 돌고래','고래','돌고래','','물고기 떼'][kind]||'';
 if(demo)active='돌고래 · 연습';
 if(region==='jeju'&&kind===2&&!demo&&mode==='watch')add('stamps','제주 돌고래');
 model.forEach((g,i)=>{
  g.visible=mode!=='fish'&&kind>=0&&(kind===i||kind===2&&i===3||kind===4&&i>=5);
  const spray=sprays[i];spray.visible=false;
  if(!g.visible)return;
  const q=u*5-(i-kind)*.37,ang=2*pi*q;
  g.position.set(focusX-(i-kind)*2,sea+sin(ang)*(i===1?6:2.7)+.4,54+3*(i-kind));
  const phase=((q*2)%1+1)%1;
  if(phase<.34){
   const p=phase/.34,k=i===1?3.5:i>=4?.58:1.45;
   spray.visible=true;const r=k*(.45+1.8*p);
   spray.position.set(g.position.x-phase*8,sea+.06,g.position.z);
   spray.scale.set(r,k*(.12+4*p*(1-p)),r)
  }
  g.rotation.z=.66*cos(ang);g.rotation.y=i>=4?.15*sin(ang*4):.055*sin(ang*2);g.scale.setScalar((i===1?2.4:i>=4?.52:1.3)*Math.min(1,u*14,(1-u)*14));
 });
 if(previousRain&&!weather.rain&&sin(Math.floor(t/600)*781)>.05)rainbow=t+90;previousRain=!!weather.rain
}
function watch(){start('watch',active?'지금 출현 · '+active:'돌고래 관찰 연습 · 실제 출현은 공통 시각에 진행돼요');preview=active?0:now();action('촬영',()=>shot=true)}
function photo(){start('photo','현재 풍경을 사진으로 남겨 보세요');layer.style.pointerEvents='none';action('사진 저장',()=>shot=true)}
function capture(){
 shot=false;const out=D.createElement('canvas');out.width=source.width;out.height=source.height;const ctx=out.getContext('2d');
 ctx.drawImage(source,0,0);ctx.drawImage(layer,0,0,out.width,out.height);
 try{
 const a=D.createElement('a');a.download='물결지도-'+regions[region]+'.jpg';a.href=out.toDataURL('image/jpeg',.94);a.click();
 const ratio=out.height/out.width;const small=D.createElement('canvas');small.width=320;small.height=320*ratio;small.getContext('2d').drawImage(out,0,0,320,small.height);
 book.photos=[small.toDataURL('image/jpeg',.74),...book.photos.slice(0,5)];
 if(active&&!active.includes('연습'))add('finds',active);
 if(liner.visible)add('finds','크루즈선');
 if(now()<rainbow)add('finds','무지개');
 if(now()%120<7)add('finds','물고기를 잡는 갈매기');
 if((hour>=20||hour<5)&&now()%600<40)add('finds','야광 플랑크톤');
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
function ride(id){
 if(id==='air'&&!plane?.visible){note('다음 비행까지 '+Math.ceil(300-now()%300)+'초');return}
 start(id);bx=0;bz=58;yaw=0;speed=0;strength=.65;zoom=1;
 if(id==='boat')bridge();
 if(id==='scope'||id==='rail'||id==='air'){layer.onpointerdown=e=>yaw=clamp(yaw+(point(e)[0]/w-.5)*1.6,-2,2);adjust(true)}
 if(['disco','swing'].includes(id)){adjust(false)}
 if(id==='scope')note('좌우를 눌러 시선을 옮기세요');
 if(id==='air')note('창가 좌석 · 착륙 전까지 관람합니다')
}
let lastTime=0;
function camera(base,t,dt){
 let time=t-started;
 const look=(x,y,z,a,b,d,f=56,roll=0)=>{
 cam.position.set(x,y,z);cam.aspect=source.clientWidth/source.clientHeight;cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(a,b,d);cam.rotateZ(roll);cam.updateMatrixWorld();return cam};
 switch(mode){
 case 'dig':case 'fish':case 'feed':return look(0,sea+10,31,0,sea+1,65,64);
 case 'fire':return look(0,sea+6,44,0,sea+28,144,57);
 case 'watch':{const x=focusX;return look(x*.87,sea+9,35,x,sea+1,55,62)}
 case 'scope':return look(0,46,-24,100*sin(yaw),19,100*cos(yaw),30/zoom);
 case 'boat':{
 yaw-=rudder*dt*1.6;meter.textContent=(speed*1.94).toFixed(1);
 const nx=bx+sin(yaw)*speed*dt,nz=bz+cos(yaw)*speed*dt;
 bx=clamp(nx,-46,46);bz=clamp(nz,42,82);
 if(nx!==bx||nz!==bz){
 speed=0;bar.querySelector('input').value=0;note('운항 경계예요. 키를 돌려 방향을 바꿔 주세요')
 }
 boat.visible=true;boat.position.set(bx,sea+.28+.16*sin(t*2),bz);boat.rotation.y=yaw;
 return look(bx-17*sin(yaw),sea+10,bz-17*cos(yaw),bx+5*sin(yaw),sea+1,bz+5*cos(yaw))}
 case 'air':{
 if(!plane?.visible){stop();return base}
 const p=plane.position;return look(p.x,p.y-5,p.z,p.x+115*sin(yaw),0,p.z-148*cos(yaw),62/zoom)}
 case 'rail':{const x=48*sin(time*.16);return look(x,18,-9,x+60*sin(yaw),6,60*cos(yaw),61/zoom)}
 case 'ferry':{let u=Math.min(1,time/55);if(u===1){add('stamps','영종도 도착');stop();note('영종도에 도착했어요');return base}
 return look(-8,sea+5+.25*sin(t),42+172*u,-6,6,243)}
 case 'swing':{const angle=1.03*strength*sin(time*1.6);return look(-11,19+10*(1-cos(angle)),13+10*sin(angle),-11,15+12*sin(angle),55,70)}
 case 'disco':{let a=time*strength*1.7;return look(-10,18+strength*Math.abs(sin(time*4))*3,11,-10+40*sin(a),12,11+40*cos(a),70,.19*strength*sin(time*3))}
 case 'rest':return look(68*sin(time*.036),49,68*cos(time*.036),0,3,11,65);
 default:return base
 }
}
function feed(){
 start('feed','바다를 눌러 먹이를 던져 주세요');let food=[];
 layer.onpointerdown=e=>{let [x,y]=point(e);if(food.length<6)food.push({x,y,t:now()})};
 loop=()=>{food=food.filter(f=>now()-f.t<3.6);for(let f of food){const u=(now()-f.t)/1.8;
 if(u<1)dot(f.x,f.y,5,'#ffe2aa');else add('stamps','갈매기 친구');
 gull(f.x+(1-u)*w*.54,f.y-180*(1-u)**2,now())}}
}
function gull(x,y,t){for(let q of [-1,1]){let dy=14*sin(t*9);line(x,y,x+q*14,y-9+dy*.4,'white',5);line(x+q*14,y-9+dy*.4,x+q*26,y-5+dy,'#d7e2e7',3)}dot(x,y,5,'white');line(x,y,x-9,y+1,'orange',3)}
function balloons(){
 start('pop','20초 동안 풍선을 터뜨리세요');let score=0,list=[];
 layer.onpointerdown=e=>{let [x,y]=point(e);const b=list.find(b=>Math.hypot(x-b.x,y-b.y)<28);if(b){score++;list.splice(list.indexOf(b),1)}};
 loop=t=>{if(t>=20){if(score>=10)add('stamps','풍선 명사수');stop();return note(score+'개 성공!')}
 while(list.length<7)list.push({x:30+rand()*(w-60),y:h+rand()*h*.7,time:t,s:60+rand()*100,col:pick(['#f76579','#ffb649','#34c8b0','#877dea'])});
 for(let b of list){let y=b.y;b.y=b.y-b.s*(t-b.time);b.time=t;line(b.x,y,b.x,y+47,'white',1);dot(b.x,b.y,24,b.col);dot(b.x-7,b.y-9,5,'#ffffffaa')}
 list=list.filter(b=>b.y>-30);label(score+'개 · '+Math.ceil(20-t)+'초',w/2,92)}
}
function feature(title,id,subtitle){
 page(title);menu.classList.add('journal');
 const header=el('div',menu,'cover');header.innerHTML=miniature(id)+'<div><b>'+subtitle+'</b><small>물결지도　·　'+regions[region]+'</small></div>';
 header.style.marginBottom='12px';header.style.borderRadius='14px'
}
function wish(){
 feature('별똥별 소원',10,'오늘 밤, 별에 담는 한마디');const input=el('input',menu,'');input.placeholder='나만 볼 수 있는 소원';input.maxLength=60;
 button(menu,'별 보내기',()=>{if(!input.value.trim())return;book.wish=input.value;save();fire(true)},'primary');if(book.wish)text(book.wish)
}
function fire(wishMode){
 start('fire',wishMode?'소원을 별에 실어 보냈어요':'하늘을 톡 눌러 발사 · 꾹 누르면 연발');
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
 if(bursts.length>42)bursts.splice(0,bursts.length-42)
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
 const b=bursts[j],age=t-b.t;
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
 const f=age/p.life,alpha=Math.min(1,3*(1-f))*(.86+.14*sin(age*23+p.phase));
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
const safe=t=>typeof t==='string'&&t.trim()&&t.length<=90&&!/(https?|www|@|[0-9]|카톡|카카오톡|텔레그램|인스타|전화번호|오픈채팅|[a-z]+(?:com|net|kr)\b|시발|씨발|병신|개새끼|죽어|fuck|섹스)/i.test(t.normalize('NFKC').replace(/[\s\p{P}\p{Cf}]/gu,''))&&!t.normalize('NFKC').includes('@');
function route(from,to,created){
 const [a,b]=coords[from],[x,y]=coords[to],rad=pi/180;
 const d=sin((a-x)*rad/2)**2+cos(a*rad)*cos(x*rad)*sin((b-y)*rad/2)**2;
 const km=Math.round(12742*Math.asin(Math.sqrt(d)));
 const min=Math.max(0,Math.floor((Date.now()-created)/60000));
 return regions[from]+' → '+regions[to]+' · 직선 '+km+' km · '+(min>=60?Math.floor(min/60)+'시간 ':'')+min%60+'분 경과'
}
function letters(){
 feature('유리병 편지',9,'파도에 실어 보내는 안부');
 text(api?'공개 편지는 1분 뒤 선택한 해안에 도착해 7일간 누구나 읽을 수 있어요. 답장도 공개됩니다. 이름과 연락처는 적지 마세요.':'링크를 가진 누구나 읽을 수 있으니 개인정보는 빼주세요.');
 const select=el('select',menu,'');for(let [k,v] of Object.entries(regions))if(k!==region)select.add(new Option(v,k));
 select.setAttribute('aria-label','받을 해안');
 const itinerary=el('div',menu,'route');
 select.onchange=()=>itinerary.textContent=route(region,select.value,Date.now()).split(' · ').slice(0,2).join(' · ');
 select.onchange();
 const input=el('input',menu,'');input.maxLength=90;input.placeholder='90자 이내의 짧은 안부';
 const share=button(menu,'편지 링크 만들기',async()=>{
 if(!safe(input.value))return note('연락처나 부적절한 표현을 확인해 주세요');
 const msg={from:region,to:select.value,t:Math.floor(now()),body:input.value};
 const url=location.origin+'/mulgyeol/'+msg.to+'/#bottle='+encodeURIComponent(JSON.stringify(msg));
 book.letters.unshift(msg);book.letters=book.letters.slice(0,30);save();
 try{await navigator.clipboard.writeText(url);note('편지 링크를 복사했어요')}catch{const field=el('input',menu,'');field.value=url;field.select()}
 },'primary');
 if(api){
 share.classList.remove('primary');
 const send=button(menu,'공개 유리병 띄우기',async()=>{
 if(!safe(input.value)||/\d/.test(input.value))return note('연락처와 숫자를 빼고 작성해 주세요');
 const dst=select.value;
 send.disabled=true;
 try{
 await remote('/bottles',{from:region,to:dst,body:input.value});
 input.value='';note('1분 뒤 '+regions[dst]+'에 공개돼요')
 }catch(e){note(e.message==='rate'?'잠시 후 다시 보내주세요.':'보내지 못했어요. 내용을 확인해 주세요.')}
 finally{send.disabled=false}
 },'primary');
 share.before(send);
 const heading=el('h3',menu,'');heading.textContent=regions[region]+'에 도착한 편지';
 const list=el('div',menu,'');
 async function refresh(){
 if(!list.isConnected||D.hidden)return;
 try{
 const rows=await remote('/bottles?to='+region);
 if(!list.isConnected||list.contains(D.activeElement))return;
 list.replaceChildren();
 if(!rows.length)text('아직 떠내려온 편지가 없어요.',list);
 for(const m of rows){
 const card=el('section',list,'');text(route(m.src,m.dst,m.created),card);text(m.message,card);
 button(card,'답장',()=>{select.value=m.src;select.onchange();input.focus()});
 button(card,'신고',async()=>{
 try{await remote('/report',{id:m.id});card.remove();note('신고한 편지를 숨겼어요');refresh()}
 catch{note('신고를 접수하지 못했어요')}
 })
 }
 }catch{if(!list.childElementCount)text('공개 편지를 불러오지 못했어요',list)}
 }
 refresh();poll=setInterval(refresh,30000)
 }
 if(book.letters.length)el('h3',menu,'').textContent='이 기기의 링크 편지';
 for(let msg of book.letters){
 const card=el('section',menu,'');text(route(msg.from,msg.to,msg.t*1000),card);text(msg.body,card);
 if(msg.to===region)button(card,'답장',()=>{select.value=msg.from;select.onchange();input.focus()});
 button(card,'숨기기',()=>{book.letters=book.letters.filter(m=>m!==msg);save();letters()})
 }
}
function receive(){
 if(!location.hash.startsWith('#bottle='))return;
 try{const {from,to,t,body}=JSON.parse(decodeURIComponent(location.hash.slice(8))),m={from,to,t,body};if(typeof from!=='string')return;if(m.to!==region||!Object.hasOwn(regions,m.from)||!Number.isFinite(m.t)||!safe(m.body))return;
 if(!book.letters.some(l=>l.t===m.t&&l.body===m.body))book.letters.unshift(m);book.letters.length=Math.min(book.letters.length,30);save();history.replaceState(null,'',location.pathname+location.search);letters()}catch{}
}
function rest(){
 feature('바다 소리',11,'소리와 감상 시간을 골라보세요');
 const sounds=['파도','갈매기','비','천둥','뱃고동','비행기'];
 const soundGrid=el('div',menu,'soundGrid');
 const toggles=sounds.map((s,i)=>{
 const l=el('label',soundGrid,'');l.innerHTML=icon([5,5,5,5,15,13][i]);
 if([0,2,3].includes(i))l.querySelector('path').setAttribute('d',i===0?'M2 8Q5 5 8 8T14 8T21 8M2 13Q5 10 8 13T14 13T21 13M2 18Q5 15 8 18T14 18T21 18':i===2?'M5 14A4 4 0 0 1 6 6A6 6 0 0 1 17 8A3 3 0 1 1 18 14ZM7 17L5 21M13 17L11 21M19 17L17 21':'M14 2L4 14H11L9 22L20 9H13Z');
 l.append(s);const b=el('input',l,'');b.type='checkbox';b.checked=book.sounds?.[i]??(i<2);
 if(i===5&&!plane){b.disabled=true;b.checked=false;l.hidden=true}
 return b
 });
 group('자동 종료',[30,60,120].map(min=>[min+'분',()=>{
 book.sounds=toggles.map(b=>b.checked);save();start('rest');end=now()+min*60;timer=setTimeout(stop,min*60000);
 if(!D.fullscreenElement&&root.parentElement.requestFullscreen)root.parentElement.requestFullscreen().then(()=>root.dataset.full='yes').catch(()=>{});
 audio=new AudioContext();const a=audio,buf=a.createBuffer(1,a.sampleRate*4,a.sampleRate),data=buf.getChannelData(0);
 for(let j=0;j<data.length;j++)data[j]=rand()*2-1;
 const pan=a.createStereoPanner();pan.connect(a.destination);
 function noise(freq,volume,dest=a.destination){
 let s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=buf;s.loop=true;f.frequency.value=freq;g.gain.value=volume;s.connect(f).connect(g).connect(dest);s.start();return g.gain}
 const surf=a.createStereoPanner();surf.connect(a.destination);const foam=noise(2550,0,surf);
 const waves=noise(650,0),engine=noise(180,0,pan),thunder=noise(100,0);if(toggles[2].checked)noise(4700,.055);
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
 if(toggles[5].checked&&plane)pan.pan.setTargetAtTime(clamp(plane.position.x/110,-1,1),a.currentTime,.12);
 if(toggles[5].checked)engine.setTargetAtTime(plane?.visible?.33*sin(pi*(now()%300)/30):0,a.currentTime,.4)}
 }]))
}
function paint(){
 if(!root)return;launch.style.display=$('#menuToggle')?.getAttribute('aria-expanded')==='false'||window.__coastWatch?'none':'';
 const W=source.clientWidth,H=source.clientHeight;
 if(w!==W||h!==H){w=W;h=H;layer.width=w;layer.height=h}
 c.clearRect(0,0,w,h);
 const t=now(),u=t-started;
 if(mode==='air'||mode==='rail'||mode==='scope'){
 c.save();c.beginPath();c.rect(0,0,w,h);
 if(mode==='scope')c.arc(w/2,h/2,.46*Math.min(w,h),0,2*pi);
 else c.roundRect(w*.07,h*.07,w*.86,h*.86,mode==='air'?Math.min(w,h)*.3:28);
 c.fillStyle='#122738';c.fill('evenodd');c.restore()
 }
 if(mode==='ferry')label('영종도까지 '+Math.ceil(55-u)+'초',w/2,80);
 if(mode==='watch'&&!shot&&u>3.2)label(active||'다음 물고기 떼까지 '+Math.ceil(240-(t+67)%240)+'초',w/2,h*.2);
 if(['','photo','watch','rest'].includes(mode)){
 if(t<rainbow)for(let j=0;j<7;j++){c.beginPath();c.arc(w*.5,h*.52,w*.31+j*4,pi,2*pi);c.strokeStyle='hsla('+j*44+',90%,68%,.36)';c.lineWidth=4;c.stroke()}
 if((hour>=20||hour<5)&&t%600<40)for(let j=0;j<90;j++)dot((j*123.5)%w,h*(.62+.08*sin(j*71))+4*sin(t+j),1.8,'#49eee5aa');
 if(t%120<7){const p=t%120/7;gull(p*w,h*(.28+.31*sin(p*pi)),t);if(p>.5)line(p*w-9,h*(.28+.31*sin(p*pi))+6,p*w+5,h*(.28+.31*sin(p*pi))+9,'#93dce9',5)}
 }
 loop(u);if(shot)capture()
}
function frame(v,base,U,r,B,Camera,Vector,Group,make,shape,sphere,box,rod,locations,sunrise){
 coords=locations;
 if(scene!==v){
 if(!root)mount();else stop();
 scene=v;gate=undefined;region=v.name;cam=new Camera(56,1,.25,1700);plane=v.getObjectByName('korean-air-plane');
 model=build(v,Group,make,shape,sphere,box,rod);add('stamps',regions[region]);receive()
 }
 const t=now(),dt=clamp(t-lastTime,0,.12);lastTime=t;sea=U;weather=r;hour=B;
 if(window.__coastWatch)add('stamps',regions[region]+(window.__coastWatch==='drone'?' 드론쇼':' 불꽃쇼'));
 if($('#wm-park')?.open)add('stamps','월미도 놀이공원');
 airTarget=null;
 if(plane?.visible&&!mode&&menu.hidden){
 const pt=plane.getWorldPosition(new Vector()),tip=pt.clone();tip.x+=16*plane.scale.x;
 pt.project(base);tip.project(base);
 if(Math.abs(pt.z)<1)airTarget=[w*(pt.x+1)/2,h*(1-pt.y)/2,clamp(Math.abs(tip.x-pt.x)*w*.5,15,82)]
 }
 if(Math.floor(t)!==root.lastStamp){
 root.lastStamp=Math.floor(t);
 if(Number.isFinite(sunrise)&&Math.abs(B*60-sunrise)<5){
 add('stamps',regions[region]+' 일출');
 if(Object.values(regions).every(v=>book.stamps.includes(v+' 일출')))add('stamps','전국 일출')
 }
 }
 if(region==='jebudo'){if(gate===false&&sea< -4.6)add('stamps','제부도 바닷길');gate=sea< -4.6}
 wildlife(t);
 const rendered=camera(base,t,dt);equipment(rendered,t);return rendered
}
window.seaPlay={frame,paint,get fireworks(){return mode==='fire'},get perspective(){return ['fire','watch','scope','boat','air','rail','ferry','swing','disco','rest','dig','fish','feed'].includes(mode)}}
})();
