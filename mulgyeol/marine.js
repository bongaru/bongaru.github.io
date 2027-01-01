/* Local axes: nose +X, back +Y. One indexed skin per animal. */
(()=>{
'use strict';
const {PI,sin,cos,abs,pow}=Math,tau=2*PI,clamp=x=>Math.max(0,Math.min(1,x));
function animal(K,scene,i){
 const shark=i===-1,fish=i>=4,whale=i===1,gold=i===0,lateral=fish||shark;
 const root=new K.Group(),body=new K.Group();
 root.name=shark?'bukhangi':'sea-life-'+i;root.visible=false;scene.add(root);root.add(body);
 const colors=new Map(),rgb=h=>{if(!colors.has(h))colors.set(h,new K.Color(h));return colors.get(h)};
 const dorsal=rgb(gold?0xcd6908:whale?0x172e42:shark?0x234258:fish?[0x10426b,0x0e746e,0x2a4164][i%3]:0x194462);
 const side=rgb(gold?0xffcd55:whale?0x466678:shark?0x648dac:fish?0x82cbd7:0x71b9cc);
 const belly=rgb(gold?0xfff3bb:whale?0xbbd2d8:0xe0f4f4),dark=rgb(0x0b2030);
 const blend=(a,b,t)=>a.clone().lerp(b,clamp(t));
 const coords=[],tints=[],index=[];
 function vertex(x,y,z,c){coords.push(x,y,z);tints.push(c.r,c.g,c.b)}
 function tube(rows,n,sample,reverse=false){
  const start=coords.length/3;
  for(let j=0;j<rows;j++)for(let k=0;k<n;k++){
   const a=start+j*n+k,b=start+j*n+(k+1)%n;
   sample(j,tau*k/n);
   if(j)reverse?index.push(a-n,a,b-n,b-n,a,b):index.push(a-n,b-n,a,b-n,b,a);
  }
 }
 // Stations from caudal peduncle to rostrum: x, centre, height, beam.
 const stations=[[-2.25,0,.035,.045],[-2.04,0,.098,.085],[-1.74,0,.13,.11],[-1.28,0,.225,.185],
 ...(whale?[[-.45,.02,.45,.36],[.45,0,.61,.54],[1.12,-.04,.56,.56],[1.89,-.08,.4,.44],[2.27,-.03,.23,.29],[2.43,.01,.03,.045]]:
 fish?[[-.68,.01,.38,.17],[.21,.02,.5,.21],[.94,.02,.47,.22],[1.62,0,.35,.19],[2.08,0,.18,.12],[2.28,.03,.03,.03]]:
 shark?[[-.6,0,.39,.33],[.32,0,.55,.45],[1.1,-.01,.54,.48],[1.72,.01,.39,.41],[2.18,.04,.18,.24],[2.46,.045,.018,.032]]:
 [[-.45,.01,.37,.305],[.44,.035,.48,.385],[1.19,.04,.44,.385],[1.57,.05,.35,.318],[1.81,0,.21,.216],[1.92,-.07,.113,.137],[2.3,-.05,.079,.105],[2.41,-.03,.025,.03]])];
 const sections=[];
 for(let j=0;j<stations.length-1;j++)for(let k=0;k<4;k++){
  const t=k/4;
  sections.push(stations[j].map((b,h)=>{
   const a=stations[Math.max(0,j-1)][h],c=stations[j+1][h],d=stations[Math.min(stations.length-1,j+2)][h];
   return b+t*.5*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
  }))
 }
 sections.push(stations.at(-1));
 const rings=fish?20:36;
 tube(sections.length,rings,(j,a)=>{
  const [x,cy,ry,rz]=sections[j],h=cos(a),s=sin(a);
  const line=fish?0:.16*sin(x*2)-.18;
  let c=blend(side,dorsal,.25+h*.98);
  c=blend(c,belly,(line-h)*(whale?1.7:4.5));
  if(fish&&h>.2&&x<1.34)c=blend(c,dark,.55*sin(x*17+h*4));
  if(fish&&abs(h)<.08)c=rgb(i%2?0xfce397:0xf6ffff);
  if(whale&&h<-.34&&x>0)c=blend(c,dorsal,.32*(1+cos(16*a)));
  if(!lateral&&!whale&&x>.4)c=blend(c,dorsal,.85-abs(h+.06)*7);
  if(j===0||j===sections.length-1)vertex(x,cy,0,c);
  else vertex(x,cy+ry*h,rz*s,c);
 });
 function bead(x,y,z,l,h,w,c){
  tube(7,10,(j,a)=>{const b=PI*j/6;vertex(x-l*cos(b),y+h*sin(b)*cos(a),z+w*sin(b)*sin(a),c)})
 }
 // Tapered hydrofoils. A section carries sweep, lift, span, chord and thickness.
 function fin(rows,vertical,c=dorsal){
  tube(rows.length,12,(j,a)=>{
   const [x,y,z,l,w]=rows[j],r=w*sin(a);
   vertex(x+l*cos(a),y+(vertical?0:r),z+(vertical?r:0),blend(c,side,.29*(1+sin(a))))
  },vertical?rows.at(-1)[1]>rows[0][1]:rows.at(-1)[2]<rows[0][2])
 }
 const top=shark?1.28:whale?.61:fish?.77:.94;
 const dx=whale?-.88:fish?.42:0;
 fin([[dx,.24,0,.48,.08],[dx,.435-(whale?.1:0),0,.38,.065],[dx-.09,top*.76,0,.205,.042],[dx-.22,top*.93,0,.085,.022],[dx-.34,top,0,.004,.003]],true);
 if(lateral)fin([[-1.07,.2,0,.22,.04],[-1.17,.37,0,.08,.02],[-1.26,.4,0,.003,.002]],true);
 for(const q of [-1,1]){
  const spread=whale?1.95:fish?.57:shark?1.34:1.03;
  fin([[.72,-.1,q*(fish?.12:.29),.33,.09],[.54,-.17,q*spread*.52,.28,.07],[.26,-.26,q*spread*.76,.19,.047],[whale?-.32:-.08,-.36,q*spread,.01,.005]],false,whale?belly:dorsal);
  if(lateral){
   const height=q*(shark&&q>0?1.04:.68);
   fin([[-2.08,0,0,.15,.063],[-2.22,height*.32,0,.21,.05],[-2.41,height*.71,0,.125,.027],[shark&&q>0?-2.93:-2.65,height,0,.004,.003]],true,fish&&i%2?rgb(0xe7a631):dorsal)
  }else fin([[-2.08,0,0,.15,.078],[-2.22,0,.29*q,.33,.067],[-2.3,.03,.59*q,.24,.052],[-2.52,.105,.88*q,.112,.025],[-2.73,.14,q,.005,.003]],false);
  const ex=whale?1.05:fish?1.69:shark?1.73:1.49,ey=whale?-.12:.066,ez=whale?.545:fish?.175:shark?.397:.329;
  const r=fish?.104:whale?.045:.068;
  bead(ex,ey,q*ez,r*1.22,r,r*.57,dark);bead(ex+.02,ey+.018,q*(ez+r*.53),.016,.016,.009,rgb(0xffffff));
  if(shark||fish)for(let j=0;j<(fish?1:5);j++){
   const x=fish?1.31:.57+j*.103;
   fin([[x-.055,-.23,0.43*q,.005,.005],[x,-.04,.476*q,.019,.012],[x-.02,.157,.45*q,.006,.006]].map(([x,y,z,l,w])=>[x,y,fish?z*.43:z,l,w]),true,dark)
  }
  if(whale)for(let j=0;j<9;j++)bead(1.33+.11*j,.26-.023*j,q*(.388-.017*j),.037,.035,.04,side);
  // Curved mouth follows the changing width of the snout.
  const lip=sections.filter(a=>a[0]>(whale?1:shark?1.48:fish?1.87:1.56));
  tube(lip.length,6,(j,a)=>{
   const [x,y,h,w]=lip[j],f=j/(lip.length-1),b=shark?-.65:whale?-.12:.14*cos(f*PI)-.29;
   vertex(x,y+h*b+.014*cos(a),q*w*Math.sqrt(1-b*b)+.014*sin(a),dark)
  })
 }
 if(whale)bead(.75,.547,0,.098,.019,.06,dark);
 const geometry=new K.Geometry(),pos=new K.Attribute(new Float32Array(coords),3);
 geometry.setAttribute('position',pos);geometry.setAttribute('color',new K.Attribute(new Float32Array(tints),3));
 geometry.setIndex(index);geometry.computeVertexNormals();geometry.computeBoundingSphere();geometry.boundingSphere.radius+=1;
 body.add(new K.Mesh(geometry,new K.Material({vertexColors:true,side:2,roughness:fish?.29:.41,metalness:fish?.18:.035})));
 const normal=geometry.attributes.normal,rest=normal.array.slice(),axis=lateral?2:1;
 // Transform bind-pose slices around a travelling spinal wave, including normals.
 const slices=new Map();
 for(let k=0;k<coords.length;k+=3){
  const x=Math.round(coords[k]*48)/48;
  if(!slices.has(x))slices.set(x,[]);
  slices.get(x).push(k)
 }
 function bend(t,force){
  for(const [x,keys] of slices){
   const u=clamp((1-x)/4),phase=t-u*4.3,A=force*u*u,offset=A*sin(phase);
   const angle=force*u*(4.3*u*cos(phase)-2*sin(phase))*.25,c=cos(angle),s=sin(angle);
   for(const k of keys){
    const h=k+axis;
    pos.array[k]=coords[k]-coords[h]*s;pos.array[h]=coords[h]*c+offset;
    normal.array[k]=rest[k]*c-rest[h]*s;normal.array[h]=rest[h]*c+rest[k]*s;
   }
  }
  pos.needsUpdate=normal.needsUpdate=true
 }
 const drops=new K.Geometry(),points=new K.Attribute(new Float32Array(72*3),3);
 drops.setAttribute('position',points);
 const foam=new K.Points(drops,new K.PointsMaterial({color:0xe2ffff,size:fish?.052:whale?.16:.092,transparent:true,opacity:.8,depthWrite:false}));
 foam.frustumCulled=false;root.add(foam);
 function splash(age,size,drift,mist=false){
  foam.visible=age>=0&&age<1;if(!foam.visible)return;
  foam.material.opacity=.9*(1-age*age);
  for(let k=0;k<72;k++){
   const a=k*2.39996,h=.5+.49*sin(k*31),r=size*(.25+age*(1.1+h));
   points.setXYZ(k,drift+r*cos(a)*(mist?.28:1),.07+(mist?age*(1+h)*size:4*age*(1-age)*h*size*(k%3?.08:1)),r*sin(a)*(mist?.28:.69))
  }
  points.needsUpdate=true
 }
 if(shark){
  body.scale.setScalar(1.84);
  return (t,y)=>{
   const p=t%42,a=-2.4+p*.32,edge=clamp(Math.min(p,15-p)/2);
   root.visible=edge>0;if(!root.visible)return;
   root.position.set(27*cos(a),y,32+11*sin(a));
   root.rotation.y=Math.atan2(-11*cos(a),-27*sin(a));
   body.position.y=-.67-4*(1-edge)+.29*sin(t*1.65);
   body.rotation.set(.17+.12*sin(t),.04*sin(t*4),.071*cos(t*1.65));
   bend(t*4.6+.38*sin(t*2),.66);splash((p*2)%1,.65,-.4-1.7*((p*2)%1));
   foam.visible=foam.visible&&edge>.9
  }
 }
 const scale=whale?2.45:fish?.33+.14*(i%3)/2:gold?1.5:1.27;
 body.scale.setScalar(scale);
 // Short, ballistic jumps while waiting for a bite. Local x points toward the head.
 if(fish)root.breach=(age,x,y,z,dir,height)=>{
  const duration=Math.sqrt(8*height/9.81),u=age/duration;
  root.visible=age>=0&&age<duration+.52;
  if(!root.visible)return;
  const p=Math.min(1,u),speed=4.8;
  root.position.set(x+dir*speed*duration*p,y,z+.68*p);
  body.visible=u<=1;
  body.position.y=4*height*u*(1-u)-.12;
  body.rotation.set(.36*sin(p*PI),dir>0?-.12:PI+.12,Math.atan2(4*height*(1-2*p),duration*speed),'YXZ');
  bend(age*21+i,.55-.26*sin(PI*p));
  const entering=u>=1;
  splash((entering?age-duration:age)/.52,entering?.83:.48,entering?0:-dir*speed*age)
 };
 root.swim=(t,u,x,y,demo)=>{
  body.visible=true;
  const n=fish?i-4:i===3?1:0,duration=demo?10:whale?32:fish?18:gold?30:40;
  const elapsed=u*duration,cycle=duration/(whale?(demo?1:3):fish?(demo?4:7):(demo?3:8));
  const clock=elapsed/cycle-n*(fish?.081:.18),beat=Math.floor(clock),p=clock-beat;
  const leap=whale?beat%3===1||demo:fish?(beat+i)%4!==0:(beat+i)%3!==0;
  const span=whale?.42:fish?.38:.49,a=(p-.51)/span+.5;
  const high=leap?(whale?4.8:fish?.95:2.65)*(.93+.16*sin(beat*3+i)):scale*.085;
  const deep=scale*(.57+.18*cos(6*p)),arc=high*4*a*(1-a);
  const depth=Math.max(-deep,arc);
  const edge=clamp(Math.min(u,1-u)*14);
  const turn=tau*u*(fish?3:2)+n*.41;
  const z=54+sin(turn)*(fish?1.6:3)+(fish?(n%3-1)*1.3:n*3);
  root.position.set(x-(fish?(n%2)*1.7+.4*n:n*3.8)+.6*sin(turn+.6),y,z);
  body.position.y=depth-(1-edge)*scale*2.6;
  root.userData.airborne=leap&&body.position.y>0;
  const drive=sin(tau*p),pitch=Math.atan2(high*4*(1-2*a),span*(demo?48:80)*cycle/duration)*clamp((arc+deep)/deep);
  body.rotation.set((whale?.81:fish?.26:.31)*sin(p*5+i)*clamp(depth/high)+.12*sin(turn),-.32*cos(turn),pitch+.067*drive,'YXZ');
  bend(elapsed*(fish?14:whale?2.7:5.8)+.57*drive+i,(fish?.68:whale?.44:.56)*(1-.56*clamp(depth/high)));
  const age=(a>=1?a-1:a)*span*cycle/(fish?.46:whale?1.55:.83);
  splash(age,scale*(a>=1?1.53:.82),-age*(fish?1.25:whale?4:2.8));
  if(whale&&!leap&&p>.42&&p<.64)splash((p-.42)/.22,2.9,1.7,true);
  if(edge<.94)foam.visible=false
 };
 return root
}
window.coastalFauna={shark:(K,v,ticks)=>ticks.push(animal(K,v,-1)),school:(K,v)=>Array.from({length:10},(_,i)=>animal(K,v,i))};
})();
