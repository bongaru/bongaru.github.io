/* Wolmido park. Reuse the map's camera, real cabin transform, sky, tide and weather. */
(() => {
'use strict';
let instance;
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const icon=(path)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
const closeIcon=icon('M6 6l12 12M6 18L18 6');
function mount(canvas,cam,wheel,map){
 const dialog=document.createElement('dialog');
 dialog.id='wm-park';
 document.body.append(dialog);
 let state='',down=null,controls,returnFocus,closing=false,finishCloseTimer=0,fadeTimer=0;
 const controller=new AbortController(),on=(node,type,fn)=>node.addEventListener(type,fn,{signal:controller.signal});
 function close(immediate=false){
  if(!state||closing)return;
  const wasRide=state==='ride';
  if(!wasRide||immediate){
   if(dialog.open)dialog.close();
   controls?.dispose();state='';controls=null;
   document.body.classList.remove('wm-active');
   if(wasRide)map.stop();
   dialog.replaceChildren();returnFocus?.focus({preventScroll:true});return
  }
  // Cover the camera and layout switch, then reveal the correctly sized map.
  closing=true;dialog.classList.add('wm-leaving');
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  finishCloseTimer=setTimeout(()=>{
   controls?.dispose();controls=null;state='';
   document.body.classList.remove('wm-active');map.stop();
   if(dialog.open)dialog.close();
   dialog.replaceChildren();dialog.classList.remove('wm-leaving');
   const cover=document.createElement('div');cover.className='wm-return-cover';document.body.append(cover);
   requestAnimationFrame(()=>requestAnimationFrame(()=>cover.classList.add('wm-return-visible')));
   fadeTimer=setTimeout(()=>{cover.remove();closing=false;returnFocus?.focus({preventScroll:true})},reduce?30:260);
  },reduce?0:180)
 }
 function open(type){
  if(state||closing||window.__coastWatch)return;
  returnFocus=document.activeElement;
  state=type;
  document.body.classList.add('wm-active');
  window.scrollTo(0,0);
  dialog.className='wm-'+type;
  dialog.setAttribute('aria-label',type==='ride'?'월미도 관람차 창가':'월미짱랜드 인형뽑기');
  controls=type==='ride'?ride(dialog,wheel):claw(dialog);
  dialog.querySelector('.wm-exit').onclick=()=>close();
  const info=dialog.querySelector('.wm-info');
  if(info)info.onclick=()=>{
   const item=document.querySelector('.mgPinItem[data-id="wolmi-jjangland"]');
   if(item){close();item.click()}
  };
  dialog.showModal();
  if(type==='ride')map.start();
  controls.ready?.();
 }
 on(dialog,'close',()=>{if(!dialog.open&&state)close()});
 on(dialog,'cancel',ev=>{ev.preventDefault();close()});
 on(dialog,'keydown',ev=>{
  if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();close();return}
  ev.stopPropagation(); controls?.key?.(ev)
 });
 on(dialog,'keyup',ev=>controls?.key?.(ev));
 // Solve the orthographic ray against both faces of the actual wheel.
 function hit(ev){
  if(state||map.busy()||window.__coastWatch||document.querySelector('dialog[open]'))return false;
  const rect=canvas.getBoundingClientRect(),x=(ev.clientX-rect.left)/rect.width*2-1,y=1-(ev.clientY-rect.top)/rect.height*2;
  const p=map.point(-11,10.9,-21.9),u=map.point(-10,10.9,-21.9).sub(p),v=map.point(-11,11.9,-21.9).sub(p),w=map.point(-11,10.9,-20.9).sub(p);
  const det=u.x*v.y-u.y*v.x;
  if(Math.abs(det)<1e-9)return false;
  for(let d=-1.5;d<=1.51;d+=.5){
   let dx=x-p.x-w.x*d,dy=y-p.y-w.y*d;
   if(Math.hypot((dx*v.y-dy*v.x)/det,(dy*u.x-dx*u.y)/det+.45)<10.15)return true;
  }
  return false;
 }
 on(canvas,'pointerdown',ev=>{down=ev.isPrimary&&ev.button===0&&hit(ev)?[ev.clientX,ev.clientY,ev.pointerId]:null});
 on(canvas,'pointermove',ev=>{
  if(down&&Math.hypot(ev.clientX-down[0],ev.clientY-down[1])>6)down=null;
  if(ev.pointerType==='mouse'&&!ev.buttons){
   const over=hit(ev);
   canvas.style.cursor=over?'pointer':'';
   canvas.title=over?'관람차 탑승':'';
  }
 });
 on(canvas,'pointercancel',()=>down=null);
 on(canvas,'pointerup',ev=>{
  const ok=down&&down[2]===ev.pointerId&&Math.hypot(ev.clientX-down[0],ev.clientY-down[1])<7;
  down=null;if(ok&&hit(ev))open('ride')
 });
 function avoid(card){
  if(state||map.busy()||!card.offsetWidth)return;
  const p=map.point(-11,10.9,-21.9),top=map.point(-11,21,-21.9);
  const x=(1+p.x)*canvas.clientWidth/2,y=(1-p.y)*canvas.clientHeight/2;
  const cx=parseFloat(card.style.left),cy=parseFloat(card.style.top),w=card.offsetWidth/2,h=card.offsetHeight;
  const radius=cam.zoom*canvas.clientWidth*10/(cam.right-cam.left),margin=Math.max(radius,59);
  if(Math.abs(cx-x)>w+radius+8||cy-h*1.12>y+radius||cy-h*.12<(1-top.y)*canvas.clientHeight/2-36)return;
  card.style.top=Math.max(cy,h*1.12+65)+'px';
  if(x-w*2-margin>16)card.style.left=(x-w-margin-12)+'px';
  else if(x+w*2+margin<canvas.clientWidth-64)card.style.left=(x+w+margin+12)+'px';
  else if((1-top.y)*canvas.clientHeight/2>h+110)card.style.top=(h*1.12+66)+'px';
  else if(y+radius+h<canvas.clientHeight-104)card.style.top=(y+radius+1.12*h+12)+'px';
 }
 instance={open,avoid,frame:t=>controls?.frame?.(t),get playing(){return state==='claw'},
  dispose(){clearTimeout(finishCloseTimer);clearTimeout(fadeTimer);document.querySelector('.wm-return-cover')?.remove();closing=false;close(true);controller.abort();canvas.style.cursor='';canvas.title='';dialog.remove();instance=null}};
 const entry=new URLSearchParams(location.search).get('park');
 if(['ride','claw'].includes(entry)&&!location.search.match(/drone|fireworks/)){
  const target=instance;setTimeout(()=>{if(instance===target)open(entry)},600)
 }
 return instance
}
function ride(root,wheel){
 root.innerHTML=`
 <div class="wm-cabin">
  <div class="wm-glass"></div><div class="wm-rail"></div>
  <div class="wm-cap"><i></i><span>월미도 관람차</span><b></b></div>
  <button class="wm-exit" aria-label="관람차에서 내려 지도 보기">${closeIcon}내리기</button>
  <div class="wm-dash"><div class="wm-presets">
   <button data-view="pier">학공연장</button><button data-view="sea" aria-pressed="true">바다</button><button data-view="light">등대</button>
  </div><button class="wm-pause" aria-label="잠시 멈추기"></button></div>
  <div class="wm-tip">창을 드래그해서 둘러보세요</div>
 </div>`;
 const glass=root.querySelector('.wm-glass'),meter=root.querySelector('.wm-cap b'),pause=root.querySelector('.wm-pause');
 // Board the first ascending gondola just above mid-height.
 const offset=Math.round((.36-wheel.rotation.z)*18/(Math.PI*2))*Math.PI/9;
 wheel.userData.riding=true;
 let target='sea',yaw=0,tilt=-.21,angle=0,pitch=-.21,drag=null,last=performance.now();
 const buttons=[...root.querySelectorAll('[data-view]')];
 function aim(where){
  target=where;
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.view===where));
 }
 for(const b of buttons)b.onclick=()=>aim(b.dataset.view);
 function halt(v){
  wheel.userData.paused=v;
  pause.innerHTML=icon(v?'M7 4l12 8L7 20Z':'M8 5v14M16 5v14');
  pause.setAttribute('aria-label',v?'다시 움직이기':'잠시 멈추기');
 }
 halt(false);pause.onclick=()=>halt(!wheel.userData.paused);
 glass.onpointerdown=e=>{
  drag=[e.clientX,e.clientY,angle,pitch];
  glass.setPointerCapture(e.pointerId)
 };
 glass.onpointermove=e=>{
  if(!drag)return;
  aim(null);yaw=clamp(drag[2]+(e.clientX-drag[0])*2/innerWidth,-1.24,1.24);
  tilt=clamp(drag[3]+(e.clientY-drag[1])*1.45/innerHeight,-.91,.46)
 };
 glass.onlostpointercapture=()=>drag=null;
 return {
  key(e){
   if(e.type!=='keydown'||!e.key.startsWith('Arrow'))return;
   e.preventDefault();aim(null);
   yaw=clamp(yaw+({ArrowLeft:.075,ArrowRight:-.075}[e.key]||0),-1.24,1.24);
   tilt=clamp(tilt+({ArrowUp:.06,ArrowDown:-.06}[e.key]||0),-.91,.46)
  },
  frame(camera){
   const now=performance.now(),dt=clamp((now-last)/1000,0,.1);last=now;
   const a=wheel.rotation.z+offset,x=-11+9.1*Math.cos(a),y=10.23+9.1*Math.sin(a),z=-20.52;
   if(target){
    const [tx,ty,tz]=target==='light'?[22,6,16]:target==='pier'?[-40,5.6,7.4]:[-5,0,35];
    yaw=Math.atan2(tx-x,tz-z);
    tilt=Math.atan2(ty-y,Math.hypot(tx-x,tz-z))-.024
   }
   const ease=1-Math.exp(-dt*(drag?21:4.6));
   angle+=(yaw-angle)*ease;pitch+=(tilt-pitch)*ease;
   camera.position.set(x,y,z);
   camera.lookAt(x+Math.sin(angle),y+Math.tan(pitch),z+Math.cos(angle));
   const text=y.toFixed(1)+' m';if(meter.textContent!==text)meter.textContent=text
  },
  dispose(){wheel.userData.riding=false;wheel.userData.paused=false}
 }
}
window.WolmiPark={mount,open:t=>instance?.open(t),frame:cam=>instance?.frame(cam)};
function claw(root){
 const names=['분홍 문어','아기 고래','꽃게','흰 토끼','꼬마 펭귄','노랑 별','바다표범','치즈 고양이'];
 const colors=['#ff95b8','#63cbff','#ff835f','#fffaf4','#4676a6','#ffcf54','#c4e8eb','#ffba68'];
 function toy(i){
  const c=colors[i];
  const skin=[
   '<path d="M-23 2 C-26-32 26-32 23 2Q33 15 20 12Q19 25 9 15Q0 28-9 15Q-21 24-20 12Q-33 15-23 2Z"/>',
   '<path d="M-24 0C-19-25 10-19 16-5Q20 0 22-1Q20-10 29-12Q34 0 26 5C16 23-29 21-24 0Z"/><path fill="#f6feff" stroke="none" d="M-22 6Q-7 13 21 7Q4 24-18 12Z"/><path d="M-7-16q-4-13-11-6m11 6q4-13 11-6" fill="none" stroke="#3688af"/>',
   '<path d="M-17 0Q-37-4-29-19L-24-12L-19-17Q-14-9-20-6M17 0Q37-4 29-19L24-12L19-17Q14-9 20-6M-23 13l8-6M23 13l-8-6M-14 17l4-7M14 17l-4-7"/><ellipse rx="21" ry="15"/>',
   '<path d="M-16-11Q-25-38-13-35Q-7-35-5-15H4Q7-38 15-34Q22-33 16-11C37 29-37 29-16-11Z"/><path d="M-14-16l-2-12M12-16l3-12" stroke="#ffafbd" stroke-width="4"/>',
   '<path d="M-20 2Q-31 19-18 14Q0 27 18 14Q31 19 20 2C22-31-22-31-20 2Z"/><path fill="#fff" stroke="none" d="M0-8C-23-22-24 18 0 17C24 18 23-22 0-8Z"/>',
   '<path d="M-5-20Q0-31 5-20L10-11L22-9Q32-8 23 1L15 7L17 19Q17 27 7 21L0 17L-10 22Q-18 26-16 16L-15 7L-24 0Q-31-9-21-9L-10-11Z"/>',
   '<ellipse rx="23" ry="18"/><ellipse fill="#fff" stroke="none" cy="5" rx="10" ry="7"/><path d="M-14 4L-27 2M14 4L27 2M-14 7L-26 10M14 7L26 10"/>',
   '<path d="M-22-3L-21-23L-8-15Q0-18 8-15L21-23L22-3C29 26-29 26-22-3Z"/><path d="M-5-14l1 5M0-15v6M5-14l-1 5" stroke="#d97b47" stroke-width="3"/>'
  ][i];
  return `<g id="wm-plush-${i}" fill="${c}" stroke="#29375d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${skin}
  <g transform="translate(${i===1?-6:0} 0)">
  <g stroke="none" fill="#273256"><circle cx="-8" cy="-2" r="2.35"/><circle cx="8" cy="-2" r="2.35"/></g>
  <g fill="#ff7995" opacity=".8" stroke="none"><ellipse cx="-13" cy="3" rx="3.5" ry="2"/><ellipse cx="13" cy="3" rx="3.5" ry="2"/></g>
  ${i===4?'<path fill="#ffc356" d="M-4 1H4L0 5Z"/>':i===0?'<circle cy="3" r="3" fill="#ff4f7b"/>':'<path d="M-3 2Q0 6 3 2" fill="none" stroke-width="1.9"/>'}</g></g>`
 }
 root.innerHTML=`
 <section class="wm-machine">
  <div class="wm-title"><div><small>월미짱랜드</small><h2>바다 인형뽑기</h2></div><button class="wm-info">장소 정보</button><button class="wm-exit" aria-label="닫고 지도 보기">${closeIcon}</button></div>
  <div class="wm-window"><svg class="wm-tank" viewBox="0 0 360 288" role="img" aria-label="집게와 바다 인형 여덟 개, 왼쪽에 상품 출구">
   <defs>
    <linearGradient id="wm-aqua" x2="0" y2="1"><stop stop-color="#0b649c"/><stop offset=".67" stop-color="#48c7df"/><stop offset="1" stop-color="#89ede0"/></linearGradient>
    <linearGradient id="wm-steel"><stop stop-color="#6d8daf"/><stop offset=".34" stop-color="white"/><stop offset="1" stop-color="#8eb4da"/></linearGradient>
    ${names.map((_,i)=>toy(i)).join('')}
   </defs>
   <rect width="360" height="288" fill="url(#wm-aqua)"/>
   <g fill="none" stroke="#c9faff" stroke-width="1.4" opacity=".48">${Array.from({length:19},(_,j)=>`<circle cx="${j*173%350+6}" cy="${j*51%179+35}" r="${2+j*j%8}"/>`).join('')}</g>
   <g fill="#ecfeff" opacity=".65">${Array.from({length:13},(_,j)=>`<path transform="translate(${(j*73+24)%348},${(j*59+29)%160+33})" d="M-4 0Q0 0 0-6Q0 0 4 0Q0 0 0 6Q0 0-4 0"/>`).join('')}</g>
   <path d="M0 216Q45 198 90 215T180 215T270 215T360 215V288H0Z" fill="#12a9be"/>
   <path d="M0 235Q45 217 90 234T180 234T270 234T360 234V288H0Z" fill="#0c8cad"/>
   <rect x="0" y="12" width="360" height="10" fill="url(#wm-steel)" stroke="#234b6d" stroke-width="2"/>
   <g fill="#ffd270" stroke="#433a62" stroke-width="2.5"><rect x="77" y="196" width="9" height="96" rx="4"/><rect x="77" y="267" width="295" height="25" rx="4"/></g>
   <path d="M0 209H77V288H0Z" fill="#06406c"/><path d="M25 223l12 10 12-10M25 234l12 10 12-10" stroke="#8cf3ef" fill="none" stroke-width="4"/>
   <text x="38" y="267" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">출구</text>
   <path id="wm-beam" stroke="#ecffff" stroke-width="1.5" stroke-dasharray="4 5"/>
   <g id="wm-pile"></g><g id="wm-caught"></g>
   <g id="wm-hook" stroke="#223855" stroke-width="2.6" stroke-linejoin="round">
    <path id="wm-wire" stroke="#163954" stroke-width="5"/>
    <rect x="-20" y="-8" width="40" height="18" rx="6" fill="#ffce57"/>
    <g id="wm-grip">
     <path id="wm-left" d="M-9 0L-27 15L-26 27L-12 33L-18 23L-18 18L0 5Z" fill="url(#wm-steel)"/>
     <path id="wm-right" d="M9 0L27 15L26 27L12 33L18 23L18 18L0 5Z" fill="url(#wm-steel)"/>
     <rect x="-16" y="-11" width="32" height="21" rx="7" fill="#ff8b89"/><circle r="5" fill="#fff4b5"/>
    </g>
   </g>
   <path d="M27 0L0 59M48 0L0 106M360 137L312 249" stroke="white" opacity=".1" stroke-width="13"/>
  </svg></div>
  <div class="wm-status"><span role="status" aria-live="polite"></span><b></b></div>
  <div class="wm-play"><button data-dir="-1" aria-label="왼쪽으로 이동">${icon('M15 5l-7 7 7 7')}</button><button data-dir="1" aria-label="오른쪽으로 이동">${icon('M9 5l7 7-7 7')}</button><button class="wm-drop">뽑기</button></div>
  <div class="wm-collection" aria-label="뽑은 인형">${names.map((name,i)=>`<svg viewBox="-34 -35 68 68" role="img" aria-label="${name}"><use href="#wm-plush-${i}"/></svg>`).join('')}</div>
 </section>`;
 const find=q=>root.querySelector(q),tank=find('.wm-tank'),pile=find('#wm-pile'),caught=find('#wm-caught'),drop=find('.wm-drop'),status=find('.wm-status span');
 const slots=[...root.querySelectorAll('.wm-collection svg')];
 let toys=[],x=186,goal=x,dir=0,elapsed=0,hold=0,busy=false,raf=0,stamp=0,drag=false,won=0,aim=0,pick=null;
 const translate=(el,x,y,r=0)=>el.setAttribute('transform','translate('+x+' '+y+') rotate('+r+')');
 const use=i=>'<use href="#wm-plush-'+i+'"/>';
 const ease=t=>(t=clamp(t,0,1),t*t*(3-2*t));
 function reset(){
  won=0;drop.textContent='뽑기';
  const ids=[0,1,2,3,4,5,6,7];
  for(let i=7;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
  slots.forEach(s=>s.classList.remove('won'));
  toys=ids.map((id,i)=>({id,x:120+66*(i%4)+(Math.random()-.5)*10,y:i<4?196:244,r:Math.random()*22-11}));
  pile.innerHTML=toys.map(t=>`<g transform="translate(${t.x} ${t.y}) rotate(${t.r})">${use(t.id)}</g>`).join('');
  toys.forEach((t,i)=>t.el=pile.children[i]);status.textContent='집게를 움직여 인형을 골라요';
  find('.wm-status b').textContent='0 / 8';
 }
 function grab(){
  if(busy)return;
  if(!toys.length){reset();return}
  busy=true;dir=0;elapsed=0;aim=goal;
  pick=toys.find(t=>Math.abs(aim-t.x)<=21);
  drop.disabled=true;status.textContent='집게가 내려가요…'
 }
 function push(n){if(!busy){dir=n;hold=0;goal=clamp(goal+n*10,100,335)}}
 function point(e){
  if(!drag||busy)return;
  const r=tank.getBoundingClientRect();goal=clamp((e.clientX-r.left)*360/r.width,100,335)
 }
 tank.onpointerdown=e=>{tank.setPointerCapture(e.pointerId);drag=true;point(e)};
 tank.onpointermove=point;tank.onlostpointercapture=()=>drag=false;
 for(const b of root.querySelectorAll('[data-dir]')){
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);push(+b.dataset.dir)};
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>dir=0;
  b.onclick=e=>{if(!e.detail){push(+b.dataset.dir);dir=0}}
 }
 drop.onclick=grab;
 const clear=()=>dir=0;window.addEventListener('blur',clear);
 function loop(now){
  const dt=clamp((now-stamp)/1000,0,.07);stamp=now;
  let y=55,closing=0;
  if(!busy){
   hold+=dt;if(dir&&hold>.14)goal=clamp(goal+dir*dt*144,100,335);
   x+=(goal-x)*(1-Math.exp(-dt*22));
  }else{
   elapsed+=dt;const t=elapsed;
   const bottom=pick?pick.y-23:219;
   if(t<.22)x+=(aim-x)*ease(t/.22);
   else x=aim;
   y+=(bottom-55)*(ease((t-.22)/.69)-ease((t-1.18)/.7));
   closing=ease((t-.91)/.24)-ease((t-(pick?2.68:1.88))/.2);
   if(pick&&t>1.13){
    if(!caught.firstChild){caught.innerHTML=use(pick.id);pick.el.remove();status.textContent=names[pick.id]+' 이동 중…'}
    x+=(38-aim)*ease((t-1.91)/.75);
    const fall=clamp((t-2.73)/.46,0,1);
    translate(caught,x,y+23+fall*fall*247,Math.sin(t*8)*6);
    if(t>3.19){
     const i=pick.id;slots[i].classList.add('won');won++;
     toys.splice(toys.indexOf(pick),1);
     find('.wm-status b').textContent=won+' / 8';
     caught.replaceChildren();status.textContent=toys.length?names[i]+' 뽑기 성공!':'모든 인형을 모았어요!';
     if(!toys.length)drop.textContent='한 판 더';
     busy=false;drop.disabled=false;goal=aim;pick=null
    }
   }else if(!pick&&t>2.11){
    busy=false;drop.disabled=false;status.textContent='아쉬워요! 인형 중앙을 겨눠 봐요'
   }
  }
  translate(find('#wm-hook'),x,17);translate(find('#wm-grip'),0,y-17);
  find('#wm-wire').setAttribute('d','M0 2V'+(y-17));
  find('#wm-left').setAttribute('transform','rotate('+(14-29*closing)+' -9 0)');
  find('#wm-right').setAttribute('transform','rotate('+(-14+29*closing)+' 9 0)');
  find('#wm-beam').setAttribute('d',busy?'':('M'+x+' 71V267'));
  raf=requestAnimationFrame(loop)
 }
 reset();
 return {ready(){raf=requestAnimationFrame(loop)},key(e){
  const d={ArrowLeft:-1,ArrowRight:1}[e.key];
  if(d){e.preventDefault();if(e.type==='keyup')dir=0;else if(!e.repeat)push(d)}
  if(e.code==='Space'){e.preventDefault();if(e.type==='keydown'&&!e.repeat)grab()}
 },dispose(){cancelAnimationFrame(raf);window.removeEventListener('blur',clear)}}
}
})();
